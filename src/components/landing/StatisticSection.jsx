import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getNews } from "../../services/api";
import newsImage1 from "../../assets/images/pernikahan-dini.jpeg";
import newsImage2 from "../../assets/images/jabar1.png";
import newsImage3 from "../../assets/images/jabar2.png";
import newsImage4 from "../../assets/images/jabar3.png";
import newsImage5 from "../../assets/images/jabar4.png";
import newsImage6 from "../../assets/images/jabar5.jpg";

const formatDate = (dateString) => {
  if (!dateString) return "Baru-baru ini";

  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(dateString));
  } catch {
    return "Baru-baru ini";
  }
};

const stripHtml = (text = "") =>
  text
    .replace(/<[^>]*>/g, " ")
    .replace(/ /g, " ")
    .replace(/\s+/g, " ")
    .trim();

const newsFallbackImages = [newsImage1, newsImage2, newsImage3, newsImage4, newsImage5, newsImage6];

const getNewsImage = (item, index) => {
  if (item.image) return item.image;
  return newsFallbackImages[index % newsFallbackImages.length];
};

export function NewsCardGrid({ items, loading, error, onRetry }) {
  if (loading) {
    return (
      <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-[0_8px_20px_rgba(15,23,42,0.04)]"
          >
            <div className="h-[175px] animate-pulse bg-neutral-200 sm:h-[190px]" />
            <div className="space-y-3 p-4 sm:p-5">
              <div className="h-3 w-28 animate-pulse rounded bg-neutral-200" />
              <div className="h-5 w-full animate-pulse rounded bg-neutral-200" />
              <div className="h-4 w-full animate-pulse rounded bg-neutral-200" />
              <div className="h-4 w-3/4 animate-pulse rounded bg-neutral-200" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-7 rounded-[12px] border border-[#E5E7EB] bg-[#F9FAFB] p-5 text-center sm:mt-10 sm:p-6">
        <p className="text-sm font-medium text-[#1F2937] sm:text-base">
          Berita sedang tidak dapat dimuat.
        </p>
        <p className="mt-1.5 text-xs text-[#6B7280] sm:mt-2 sm:text-sm">
          Silakan coba beberapa saat lagi.
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-full border border-[#D1D5DB] bg-white px-5 py-2 text-sm font-medium text-[#111827] transition hover:border-[#111827] active:scale-[0.99]"
        >
          Coba lagi
        </button>
      </div>
    );
  }

  return (
    <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <article
          key={`${item.link}-${item.title}`}
          className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-[0_8px_20px_rgba(15,23,42,0.04)] transition duration-200 hover:-translate-y-1 hover:border-[#0071FA] hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)]"
        >
          <div className="relative h-[175px] shrink-0 overflow-hidden sm:h-[190px]">
            <img
              src={getNewsImage(item, index)}
              alt={item.title}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = newsFallbackImages[index % newsFallbackImages.length];
              }}
            />
          </div>

          <div className="flex flex-1 flex-col p-4 sm:p-5">
            <div className="flex items-center gap-1.5 text-xs text-[#6B7280] transition-colors group-hover:text-[#0071FA]">
              <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-xs">
                🗓️
              </span>
              <span className="shrink-0">{formatDate(item.published_at)}</span>
              <span className="mx-0.5 shrink-0">•</span>
              <span className="truncate">{item.source || "Sumber berita"}</span>
            </div>

            <h3
              className="mt-2.5 text-base font-bold leading-[1.45] text-[#111827] transition-colors group-hover:text-[#0071FA] sm:mt-3 sm:text-[17px]"
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {item.title}
            </h3>

            <p
              className="mt-2.5 text-xs leading-[1.6] text-[#6B7280] transition-colors group-hover:text-[#0071FA] sm:mt-3 sm:text-sm"
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {stripHtml(item.description || item.title)}
            </p>

            <div className="mt-auto pt-4 sm:pt-5">
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full border border-[#D1D5DB] px-4 py-2 text-sm font-medium text-[#111827] transition hover:border-[#0071FA] hover:bg-[#DBEAFE] hover:text-[#0071FA] active:scale-[0.99] sm:w-auto"
              >
                Lihat Detail
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function StatisticSection() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const retryNews = () => {
    setLoading(true);
    setError("");
    setReloadKey((key) => key + 1);
  };

  useEffect(() => {
    let cancelled = false;

    getNews({ limit: 3 })
      .then((newsItems) => {
        if (!cancelled) setItems(newsItems);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || "Terjadi kesalahan saat mengambil berita.");
          setItems([]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
          <h2 className="text-2xl font-extrabold leading-tight tracking-[-0.03em] text-[#111827] sm:text-[28px] lg:text-[30px]">
            Berita Terkini Jawa Barat
          </h2>

          <Link
            to="/berita"
            className="inline-flex shrink-0 items-center rounded-full border border-[#D1D5DB] bg-white px-4 py-2 text-xs font-medium text-[#111827] transition hover:border-[#111827] hover:bg-[#F9FAFB] active:scale-[0.99] sm:text-sm"
          >
            Lihat Semua Berita
          </Link>
        </div>

        <NewsCardGrid items={items} loading={loading} error={error} onRetry={retryNews} />
      </div>
    </section>
  );
}