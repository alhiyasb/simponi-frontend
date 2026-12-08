from __future__ import annotations

from collections import OrderedDict
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html import unescape
from typing import Any
from urllib.request import Request, urlopen
import re
import concurrent.futures

import feedparser
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware


APP_NAME = "SIMPONI News API"

QUERY_KEYS = [
    "pernikahan dini Indonesia",
    "perkawinan anak Indonesia",
    "pencegahan perkawinan anak",
    "dispensasi kawin Indonesia",
    "pernikahan anak di Indonesia",
    "kebijakan pemerintah pernikahan anak",
]

RSS_FEEDS = [
    "https://news.google.com/rss/search?q={query}&hl=id&gl=ID&ceid=ID:id",
]

app = FastAPI(title=APP_NAME)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def clean_text(value: Any) -> str:
    if not value:
        return ""
    text = str(value).replace("\n", " ").replace("\r", " ").strip()
    return " ".join(text.split())


def parse_published_at(value: Any) -> str:
    if not value:
        return ""

    try:
        parsed = parsedate_to_datetime(value)
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=timezone.utc)
        return parsed.astimezone(timezone.utc).isoformat()
    except Exception:
        try:
            dt = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
            if dt.tzinfo is None:
                dt = dt.replace(tzinfo=timezone.utc)
            return dt.astimezone(timezone.utc).isoformat()
        except Exception:
            return ""


def extract_image(entry: dict[str, Any]) -> str:
    media_content = entry.get("media_content") or []
    if isinstance(media_content, list) and media_content:
        first = media_content[0]
        if isinstance(first, dict):
            image = first.get("url") or first.get("href")
            if image:
                return image

    thumbnails = entry.get("media_thumbnail") or []
    if isinstance(thumbnails, list) and thumbnails:
        first = thumbnails[0]
        if isinstance(first, dict):
            image = first.get("url") or first.get("href")
            if image:
                return image

    summary = entry.get("summary") or entry.get("description") or ""
    for pattern in (
        r'<img[^>]+(?:src|data-src)=["\']([^"\']+)["\']',
        r'(?:og:image|twitter:image)[^>]+content=["\']([^"\']+)["\']',
    ):
        match = re.search(pattern, str(summary), flags=re.IGNORECASE)
        if match:
            image = unescape(match.group(1).strip())
            if image.startswith(("http://", "https://")):
                return image

    return ""


def fetch_article_image(url: str) -> str:
    if not url:
        return ""

    try:
        request = Request(
            url,
            headers={
                "User-Agent": "Mozilla/5.0 (compatible; SIMPONI-News/1.0)",
                "Accept": "text/html,application/xhtml+xml",
            },
        )
        with urlopen(request, timeout=3) as response:
            html = response.read(300_000).decode("utf-8", errors="ignore")
    except Exception:
        return ""

    match = re.search(
        r'<meta[^>]+(?:property|name)=["\'](?:og:image|twitter:image)["\'][^>]+content=["\']([^"\']+)["\']',
        html,
        flags=re.IGNORECASE,
    )
    if not match:
        match = re.search(
            r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\'](?:og:image|twitter:image)["\']',
            html,
            flags=re.IGNORECASE,
        )

    if match:
        image = unescape(match.group(1).strip())
        if image.startswith(("http://", "https://")):
            return image

    return ""


def normalize_article(entry: dict[str, Any]) -> dict[str, Any]:
    title = clean_text(entry.get("title"))
    link = clean_text(entry.get("link"))
    if not title or not link:
        return {}

    description = clean_text(
        (entry.get("summary") or entry.get("summary_detail", {}).get("value"))
    )

    source = clean_text(
        (entry.get("source") or {}).get("title")
        or entry.get("author")
        or "Google News"
    )

    published_at = parse_published_at(
        entry.get("published") or entry.get("updated") or entry.get("published_parsed")
    )

    image = extract_image(entry)
    if not image:
        image = fetch_article_image(link)

    return {
        "title": title,
        "link": link,
        "source": source,
        "description": description,
        "published_at": published_at,
        "image": image,
    }


def fetch_google_news(limit: int = 6) -> list[dict[str, Any]]:
    merged: OrderedDict[str, dict[str, Any]] = OrderedDict()

    for query in QUERY_KEYS:
        url = RSS_FEEDS[0].format(query=query.replace(" ", "+"))
        try:
            feed = feedparser.parse(url)
        except Exception:
            continue

        for entry in feed.entries:
            doc = normalize_article(entry)
            if not doc:
                continue

            key = doc["link"]
            if key in merged:
                continue

            title_lower = doc["title"].lower()
            relevant = any(
                keyword in title_lower
                for keyword in [
                    "pernikahan dini",
                    "perkawinan anak",
                    "dispensasi",
                    "marriage",
                    "child marriage",
                    "anak",
                    "pencegahan",
                    "kawin",
                    "nikah",
                    "pernikahan",
                ]
            )
            if not relevant:
                continue

            merged[key] = doc

    items = list(merged.values())
    items.sort(key=lambda item: item.get("published_at") or "", reverse=True)
    top_items = items[:limit]

    def add_article_image(item: dict[str, Any]) -> dict[str, Any]:
        if not item.get("image"):
            item["image"] = fetch_article_image(item.get("link", ""))
        return item

    with concurrent.futures.ThreadPoolExecutor(max_workers=min(limit, 6)) as executor:
        top_items = list(executor.map(add_article_image, top_items))

    return top_items[:limit]


@app.get("/api/v1/news")
def get_news(limit: int = Query(default=6, ge=1, le=12)) -> dict[str, Any]:
    items = fetch_google_news(limit=limit)
    return {
        "items": items,
        "count": len(items),
        "updated_at": datetime.now(timezone.utc).isoformat(),
    }


@app.get("/health")
def healthcheck() -> dict[str, str]:
    return {"status": "ok", "service": APP_NAME}
