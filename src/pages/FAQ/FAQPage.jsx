
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { getFAQs } from "../../services/api";

export default function FAQPage() {
  const [faqs, setFaqs] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [openFaq, setOpenFaq] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // Mengambil data FAQ dari API
  useEffect(() => {
    let active = true;

    const fetchFAQs = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getFAQs();

        if (active) {
          setFaqs(Array.isArray(result) ? result : []);
        }
      } catch (requestError) {
        if (active) {
          setError(
            requestError.message || "Gagal memuat Pusat Bantuan."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchFAQs();

    return () => {
      active = false;
    };
  }, [reloadKey]);

  // Membuat daftar kategori FAQ
  const categories = useMemo(() => {
    const faqCategories = faqs
      .map((faq) => faq.category)
      .filter(Boolean);

    return ["Semua", ...new Set(faqCategories)];
  }, [faqs]);

  // Filter FAQ berdasarkan kategori dan pencarian
  const filteredFaqs = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("id");

    return faqs.filter((faq) => {
      const faqCategory = faq.category || "";
      const question = faq.question || "";
      const answer = faq.answer || "";

      const matchesCategory =
        category === "Semua" || faqCategory === category;

      const matchesSearch =
        !term ||
        `${question} ${answer} ${faqCategory}`
          .toLocaleLowerCase("id")
          .includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [faqs, search, category]);

  // Mengulang permintaan API
  const handleRetry = () => {
    setLoading(true);
    setError("");
    setReloadKey((key) => key + 1);
  };

  return (
    <div className="min-h-screen bg-[#f5f7f8] text-slate-800">
      <Navbar />

      <main className="mx-auto max-w-[1100px] px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pt-36">

        {/* HEADER FAQ */}
        <section className="rounded-[28px] bg-gradient-to-br from-[#075fd5] to-[#1383fa] px-6 py-10 text-white shadow-lg sm:px-10 sm:py-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
            SIMPONI · Pusat Bantuan
          </p>

          <h1 className="mt-4 max-w-2xl text-3xl font-black tracking-tight sm:text-5xl">
            Ada yang bisa kami bantu?
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-blue-50">
            Temukan jawaban seputar pelaporan, keamanan data,
            tindak lanjut kasus, dan akun SIMPONI.
          </p>

          {/* SEARCH */}
          <label className="mt-8 flex max-w-2xl items-center gap-3 rounded-2xl bg-white px-4 py-3 text-slate-500 shadow-md">
            <span aria-hidden="true">⌕</span>

            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setOpenFaq(null);
              }}
              placeholder="Cari pertanyaan atau kata kunci..."
              aria-label="Cari pertanyaan bantuan"
              className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </label>
        </section>

        {/* DAFTAR FAQ */}
        <section className="mt-8" aria-label="Daftar pertanyaan">

          {/* KATEGORI */}
          <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setCategory(item);
                  setOpenFaq(null);
                }}
                aria-pressed={category === item}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  category === item
                    ? "bg-[#0768e5] text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-[#0768e5]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* LOADING */}
          {loading && (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
              <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent align-middle" />
              <span className="ml-3">
                Memuat pertanyaan...
              </span>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700"
            >
              <p className="font-semibold">
                Pusat Bantuan belum dapat dimuat.
              </p>

              <p className="mt-1 text-sm">{error}</p>

              <button
                type="button"
                onClick={handleRetry}
                className="mt-4 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
              >
                Coba lagi
              </button>
            </div>
          )}

          {/* FAQ ITEMS */}
          {!loading && !error && filteredFaqs.length > 0 && (
            <div className="space-y-3">
              {filteredFaqs.map((faq, index) => {
                const faqId = faq.id ?? index;
                const isOpen = openFaq === faqId;

                return (
                  <article
                    key={faqId}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaq(isOpen ? null : faqId)
                      }
                      className="flex w-full items-center justify-between gap-5 p-5 text-left sm:px-6"
                    >
                      <span>
                        <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.12em] text-[#0768e5]">
                          {faq.category || "Umum"}
                        </span>

                        <span className="font-bold leading-6 text-slate-900">
                          {faq.question || "Pertanyaan belum tersedia"}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-lg text-[#0768e5] transition-transform ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-100 px-5 pb-5 pt-4 text-sm leading-7 text-slate-600 sm:px-6">
                        {faq.answer || "Jawaban belum tersedia."}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* EMPTY STATE */}
          {!loading && !error && filteredFaqs.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
              <p className="text-lg font-bold text-slate-800">
                {faqs.length
                  ? "Pertanyaan tidak ditemukan"
                  : "Belum ada pertanyaan"}
              </p>

              <p className="mt-2 text-sm text-slate-500">
                {faqs.length
                  ? "Coba kata kunci atau kategori lain."
                  : "Silakan hubungi layanan bantuan jika Anda membutuhkan informasi."}
              </p>

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-4 text-sm font-semibold text-blue-700 hover:underline"
                >
                  Hapus pencarian
                </button>
              )}
            </div>
          )}
        </section>

        {/* CONTACT HELP */}
        <section className="mt-10 flex flex-col gap-6 rounded-[24px] border border-blue-100 bg-blue-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-xl font-black text-slate-900">
              Masih butuh bantuan?
            </p>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
              Sampaikan laporan melalui SIMPONI atau hubungi
              tim layanan melalui email.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/pelaporan"
              className="rounded-xl bg-[#0768e5] px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-800"
            >
              Form pelaporan
            </Link>

            <a
              href="mailto:helpdesk@simponi.go.id"
              className="rounded-xl border border-blue-200 bg-white px-5 py-3 text-center text-sm font-bold text-[#075fd5] transition hover:bg-blue-100"
            >
              Email layanan
            </a>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
