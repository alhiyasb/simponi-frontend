import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import AdminPemdaLayout from "../../components/admin/AdminPemdaLayout";
import { getReports } from "../../services/api";

function formatDate(date) {
  if (!date) return "-";
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(date));
  } catch {
    return date;
  }
}

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StatusBadge({ value }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-700 sm:gap-2">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
      {value}
    </span>
  );
}

export default function AdminPemdaSelesai() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        setLoading(true);
        setError("");

        const res = await getReports();
        const list = Array.isArray(res) ? res : res?.data || [];

        if (mounted) {
          setReports(list.filter((r) => r.status === "Selesai"));
        }
      } catch (err) {
        if (mounted) {
          setError(err?.message || "Gagal mengambil daftar laporan.");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();

    return () => {
      mounted = false;
    };
  }, []);

  const keyword = search.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!keyword) return reports;

    return reports.filter((r) => {
      return (
        String(r.id ?? "")
          .toLowerCase()
          .includes(keyword) ||
        (r.pelapor_nama || "").toLowerCase().includes(keyword) ||
        (r.lokasi_kabupaten || "").toLowerCase().includes(keyword) ||
        (r.lokasi_kecamatan_desa || "").toLowerCase().includes(keyword)
      );
    });
  }, [reports, keyword]);

  const totalKabupaten = useMemo(() => {
    return new Set(
      reports.map((r) => (r.lokasi_kabupaten || "").trim()).filter(Boolean)
    ).size;
  }, [reports]);

  return (
    <AdminPemdaLayout>
      <div className="relative min-h-[calc(100vh-4rem)] w-full bg-slate-50/70 px-4 py-5 sm:px-6 sm:py-6 lg:min-h-screen lg:px-8 lg:py-8">
        <div className="relative w-full max-w-none">
          {/* HERO HEADER */}
          <Reveal>
            <div className="rounded-2xl border border-white/80 bg-gradient-to-br from-[#155EEF] via-[#2563EB] to-[#08A7E8] p-4 text-white shadow-[0_20px_55px_rgba(21,94,239,0.18)] sm:rounded-[28px] sm:p-6 lg:rounded-[30px] lg:p-8">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
                <div>
                  <h1 className="text-xl font-extrabold tracking-tight sm:text-3xl">
                    Laporan Selesai
                  </h1>
                  <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-blue-50 sm:mt-2 sm:text-sm sm:leading-6">
                    Daftar laporan yang telah selesai ditangani dan siap
                    diarsipkan.
                  </p>
                </div>

                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs backdrop-blur-md sm:px-4 sm:py-2 sm:text-sm">
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-300 sm:h-2.5 sm:w-2.5" />
                  <span className="font-semibold">
                    {reports.length} laporan selesai
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* SUMMARY CARDS */}
          <div className="mt-4 grid grid-cols-3 gap-2.5 sm:mt-6 sm:gap-4">
            <Reveal delay={0.05}>
              <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm sm:rounded-[24px] sm:p-5">
                <p className="truncate text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400 sm:text-[10px] sm:tracking-[0.16em]">
                  Total
                </p>
                <p className="mt-1.5 text-xl font-extrabold text-slate-900 sm:mt-3 sm:text-3xl">
                  {reports.length}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-slate-500 sm:mt-1 sm:text-xs">
                  Laporan selesai
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm sm:rounded-[24px] sm:p-5">
                <p className="truncate text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400 sm:text-[10px] sm:tracking-[0.16em]">
                  Filter Aktif
                </p>
                <p className="mt-1.5 text-xl font-extrabold text-slate-900 sm:mt-3 sm:text-3xl">
                  {keyword ? filtered.length : reports.length}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-slate-500 sm:mt-1 sm:text-xs">
                  Data saat ini
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm sm:rounded-[24px] sm:p-5">
                <p className="truncate text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400 sm:text-[10px] sm:tracking-[0.16em]">
                  Kabupaten
                </p>
                <p className="mt-1.5 text-xl font-extrabold text-slate-900 sm:mt-3 sm:text-3xl">
                  {totalKabupaten}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-slate-500 sm:mt-1 sm:text-xs">
                  Wilayah terdampak
                </p>
              </div>
            </Reveal>
          </div>

          {/* SEARCH */}
          <Reveal delay={0.12} className="mt-4 sm:mt-6">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-sm sm:rounded-[28px] sm:p-5">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Pencarian
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 sm:mt-1 sm:text-sm">
                    Cari berdasarkan nomor, nama pelapor, atau kabupaten.
                  </p>
                </div>

                <div className="relative w-full lg:max-w-md">
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Cari laporan..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-3.5 pr-10 text-sm text-slate-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-100 sm:rounded-2xl sm:px-4 sm:py-3 sm:pr-11"
                  />

                  {search ? (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      aria-label="Hapus pencarian"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-xs text-slate-400 hover:bg-slate-200/70 hover:text-slate-600"
                    >
                      ✕
                    </button>
                  ) : (
                    <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-lg text-slate-400 sm:right-4">
                      ⌕
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          {/* CONTENT LIST */}
          <div className="mt-4 pb-6 sm:mt-6">
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-24 animate-pulse rounded-2xl border border-slate-200 bg-white sm:h-20 sm:rounded-[24px]"
                  />
                ))}
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-xs text-red-600 shadow-sm sm:rounded-[28px] sm:p-8 sm:text-sm">
                {error}
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-xs text-slate-500 shadow-sm sm:rounded-[28px] sm:p-10 sm:text-sm">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-xl text-slate-400 sm:h-14 sm:w-14 sm:text-2xl">
                  —
                </div>
                Tidak ada laporan selesai yang sesuai dengan pencarian.
              </div>
            ) : (
              <>
                {/* DESKTOP TABLE */}
                <Reveal delay={0.14} className="hidden lg:block">
                  <div className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-left text-sm">
                        <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                          <tr>
                            <th className="px-5 py-4">No</th>
                            <th className="px-5 py-4">Pelapor</th>
                            <th className="px-5 py-4">Kabupaten/Kota</th>
                            <th className="px-5 py-4">Tanggal</th>
                            <th className="px-5 py-4">Status</th>
                            <th className="px-5 py-4 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filtered.map((r) => (
                            <tr
                              key={r.id}
                              className="border-t border-slate-100 transition hover:bg-blue-50/50"
                            >
                              <td className="px-5 py-4">
                                <span className="inline-flex rounded-xl bg-slate-100 px-2.5 py-1.5 font-bold text-slate-700">
                                  #{r.id}
                                </span>
                              </td>
                              <td className="px-5 py-4">
                                <div className="flex flex-col">
                                  <span className="font-semibold text-slate-800">
                                    {r.pelapor_nama || "-"}
                                  </span>
                                  <span className="text-xs text-slate-400">
                                    Pelapor
                                  </span>
                                </div>
                              </td>
                              <td className="px-5 py-4 text-slate-700">
                                {r.lokasi_kabupaten || "-"}
                              </td>
                              <td className="px-5 py-4 text-slate-500">
                                {formatDate(r.created_at)}
                              </td>
                              <td className="px-5 py-4">
                                <StatusBadge value={r.status || "Selesai"} />
                              </td>
                              <td className="px-5 py-4 text-right">
                                <Link
                                  to={`/admin/pemda/selesai/${r.id}`}
                                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#155EEF] to-[#08A7E8] px-4 py-2.5 text-xs font-bold text-white shadow-[0_10px_25px_rgba(21,94,239,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(21,94,239,0.24)]"
                                >
                                  Lihat Detail
                                </Link>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </Reveal>

                {/* MOBILE & TABLET CARDS */}
                <div className="space-y-3.5 lg:hidden">
                  {filtered.map((r) => (
                    <motion.div
                      key={r.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                              #{r.id}
                            </span>
                            <span className="text-xs text-slate-400">
                              {formatDate(r.created_at)}
                            </span>
                          </div>
                        </div>

                        <StatusBadge value={r.status || "Selesai"} />
                      </div>

                      <div className="mt-3.5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-3.5 sm:grid-cols-2">
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                            Pelapor
                          </p>
                          <p className="mt-0.5 break-words text-sm font-semibold text-slate-800">
                            {r.pelapor_nama || "-"}
                          </p>
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                            Kabupaten/Kota
                          </p>
                          <p className="mt-0.5 break-words text-sm font-medium text-slate-700">
                            {r.lokasi_kabupaten || "-"}
                          </p>
                        </div>
                      </div>

                      <Link
                        to={`/admin/pemda/selesai/${r.id}`}
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#155EEF] to-[#08A7E8] px-4 py-2.5 text-xs font-bold text-white shadow-[0_8px_20px_rgba(21,94,239,0.18)] transition hover:opacity-95 active:scale-[0.99] sm:text-sm"
                      >
                        <span>Lihat Detail</span>
                        <span>→</span>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </AdminPemdaLayout>
  );
}