import { useEffect, useState, useCallback, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { getMyReports } from "../../services/api";
import { useNavigate } from "react-router-dom";

// ============================================================
// KONFIGURASI STATUS
// ============================================================

const statusConfig = {
  diajukan: {
    label: "Diajukan",
    class: "border-slate-200 bg-slate-50 text-slate-700",
    progress: 25,
  },

  diverifikasi: {
    label: "Diverifikasi",
    class: "border-slate-300 bg-slate-100 text-slate-800",
    progress: 50,
  },

  diproses: {
    label: "Diproses",
    class: "border-red-200 bg-red-50 text-red-700",
    progress: 75,
  },

  selesai: {
    label: "Selesai",
    class: "border-[#0071fa] bg-[#0071fa] text-white",
    progress: 100,
  },

  ditolak: {
    label: "Ditolak",
    class: "border-red-200 bg-red-50 text-red-700",
    progress: 0,
  },

  default: {
    label: "Tidak diketahui",
    class: "border-slate-200 bg-slate-50 text-slate-700",
    progress: 0,
  },
};

// Urutan laporan berdasarkan proses penanganan
const statusOrder = [
  "diajukan",
  "diverifikasi",
  "diproses",
  "selesai",
  "ditolak",
];

// Pilihan filter status beserta warna indikator
const statusOptions = [
  { value: "", label: "Semua Status", dot: "bg-slate-400" },
  { value: "diajukan", label: "Diajukan", dot: "bg-slate-600" },
  { value: "diverifikasi", label: "Diverifikasi", dot: "bg-sky-500" },
  { value: "diproses", label: "Diproses", dot: "bg-red-500" },
  { value: "selesai", label: "Selesai", dot: "bg-[#0071fa]" },
  { value: "ditolak", label: "Ditolak", dot: "bg-rose-600" },
];

const ITEMS_PER_PAGE = 10;

// ============================================================
// HELPER
// ============================================================

function normalizeStatus(status) {
  return String(status || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "_");
}

function getStatusConfig(status) {
  const key = normalizeStatus(status);
  return statusConfig[key] || statusConfig.default;
}

function formatDate(dateString) {
  if (!dateString) return "-";

  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "-";

  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getFirstDefined(...values) {
  for (const value of values) {
    if (value !== undefined && value !== null && value !== "") {
      return String(value).trim();
    }
  }
  return "-";
}

// ============================================================
// KOMPONEN CUSTOM DROPDOWN STATUS
// ============================================================

function StatusDropdown({ value, onChange, counts = {} }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption =
    statusOptions.find((opt) => opt.value === value) || statusOptions[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="relative w-full shrink-0 sm:w-56">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`flex w-full items-center justify-between gap-2.5 rounded-xl border bg-white px-3.5 py-2.5 text-left text-sm transition-all duration-200 sm:rounded-2xl sm:px-4 ${
          isOpen
            ? "border-[#0071fa] ring-4 ring-blue-100"
            : "border-slate-200 hover:border-slate-300"
        }`}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={`h-2.5 w-2.5 shrink-0 rounded-full ${selectedOption.dot}`}
          />
          <span className="truncate font-medium text-slate-800">
            {selectedOption.label}
          </span>
        </div>

        <svg
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#0071fa]" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            role="listbox"
            className="absolute left-0 z-30 mt-2 w-full origin-top rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-[0_20px_50px_rgba(15,23,42,0.14)] sm:w-60"
          >
            <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Filter Status Laporan
            </div>

            <div className="space-y-0.5">
              {statusOptions.map((option) => {
                const isSelected = option.value === value;
                const count = counts[option.value] ?? 0;

                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                      isSelected
                        ? "bg-blue-50/90 font-semibold text-[#0071fa]"
                        : "font-medium text-slate-700 hover:bg-slate-50 active:bg-slate-100"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${option.dot}`}
                      />
                      <span className="truncate">{option.label}</span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          isSelected
                            ? "bg-blue-100 text-[#0071fa]"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {count}
                      </span>

                      {isSelected && (
                        <svg
                          className="h-4 w-4 text-[#0071fa]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================
// HALAMAN TRACKING
// ============================================================

export default function TrackingPage() {
  const navigate = useNavigate();

  const [allReports, setAllReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const initialized = useRef(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // ==========================================================
  // AMBIL DATA LAPORAN
  // ==========================================================

  const doFetchReports = useCallback(async () => {
    setError("");
    setLoading(true);

    try {
      const data = await getMyReports();

      const reportsData = Array.isArray(data)
        ? data
        : data?.data || data?.results || [];

      const sorted = [...reportsData].sort((a, b) => {
        const statusA = statusOrder.indexOf(normalizeStatus(a.status));
        const statusB = statusOrder.indexOf(normalizeStatus(b.status));

        const safeStatusA = statusA === -1 ? 999 : statusA;
        const safeStatusB = statusB === -1 ? 999 : statusB;

        if (safeStatusA !== safeStatusB) {
          return safeStatusA - safeStatusB;
        }

        const dateA = new Date(a.created_at || a.updated_at || 0).getTime();
        const dateB = new Date(b.created_at || b.updated_at || 0).getTime();

        return dateB - dateA;
      });

      setAllReports(sorted);
      setCurrentPage(1);
    } catch (err) {
      console.error("Gagal mengambil laporan:", err);
      setError(err.message || "Gagal memuat daftar laporan.");
    } finally {
      setLoading(false);
    }
  }, []);

  // ==========================================================
  // LOAD PERTAMA KALI
  // ==========================================================

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      doFetchReports();
    }
  }, [doFetchReports]);

  // ==========================================================
  // HITUNG JUMLAH TIAP STATUS UNTUK DROPDOWN
  // ==========================================================

  const statusCounts = useMemo(() => {
    const counts = {
      "": allReports.length,
      diajukan: 0,
      diverifikasi: 0,
      diproses: 0,
      selesai: 0,
      ditolak: 0,
    };

    allReports.forEach((report) => {
      const key = normalizeStatus(report.status);
      if (Object.prototype.hasOwnProperty.call(counts, key)) {
        counts[key] += 1;
      }
    });

    return counts;
  }, [allReports]);

  // ==========================================================
  // FILTER DAN SEARCH
  // ==========================================================

  const filteredReports = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();

    return allReports.filter((report) => {
      const reportId = String(report.id || report.report_id || "").toLowerCase();
      const reportTitle = String(report.title || report.kasus || "Laporan").toLowerCase();
      const reportLocation = String(
        report.location ||
          report.lokasi ||
          report.alamat ||
          report.lokasi_kabupaten ||
          report.lokasi_kecamatan_desa ||
          ""
      ).toLowerCase();
      const reporterName = String(report.pelapor_nama || "").toLowerCase();

      const matchesSearch =
        !keyword ||
        reportId.includes(keyword) ||
        reportTitle.includes(keyword) ||
        reportLocation.includes(keyword) ||
        reporterName.includes(keyword);

      const normalizedReportStatus = normalizeStatus(report.status);
      const matchesStatus = !statusFilter || normalizedReportStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [allReports, searchQuery, statusFilter]);

  // ==========================================================
  // PAGINATION
  // ==========================================================

  const totalPages = Math.ceil(filteredReports.length / ITEMS_PER_PAGE) || 1;

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedReports = filteredReports.slice(
    (safeCurrentPage - 1) * ITEMS_PER_PAGE,
    safeCurrentPage * ITEMS_PER_PAGE
  );

  // ==========================================================
  // DETAIL LAPORAN
  // ==========================================================

  const handleViewDetail = (reportId) => {
    if (!reportId) return;
    navigate(`/tracking/${reportId}`);
  };

  // ==========================================================
  // PERGANTIAN HALAMAN
  // ==========================================================

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  // ==========================================================
  // RINGKASAN STATISTIK
  // ==========================================================

  const summary = [
    {
      label: "Total Laporan",
      value: allReports.length,
      color: "bg-[#0071fa]",
    },
    {
      label: "Diproses",
      value: allReports.filter((report) => normalizeStatus(report.status) === "diproses").length,
      color: "bg-[#0071fa]",
    },
    {
      label: "Selesai",
      value: allReports.filter((report) => normalizeStatus(report.status) === "selesai").length,
      color: "bg-[#0071fa]",
    },
    {
      label: "Menunggu",
      value: allReports.filter((report) =>
        ["diajukan", "diverifikasi"].includes(normalizeStatus(report.status))
      ).length,
      color: "bg-[#0071fa]",
    },
  ];

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white text-slate-800">
      <Navbar />

      <main className="relative mx-auto max-w-[1500px] px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8 lg:pb-20">
        {/* Hero Header */}
        <motion.section
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0071fa] p-5 shadow-[0_20px_50px_rgba(15,23,42,0.08)] sm:rounded-[28px] sm:p-8 lg:rounded-[36px] lg:p-10"
        >
          <div className="relative flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-100 sm:tracking-[0.28em]">
                Tracking Laporan
              </span>

              <h1 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white sm:mt-5 sm:text-4xl md:text-5xl md:tracking-[-0.04em]">
                Pantau perkembangan{" "}
                <span className="text-blue-100">laporan Anda</span>
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:mt-4 sm:text-base sm:leading-7">
                Lihat status, tahapan penanganan, dan perkembangan tindak lanjut
                laporan yang Anda ajukan dengan tampilan yang lebih modern dan
                mudah dipantau.
              </p>
            </div>

            <div className="flex w-full sm:w-auto">
              <button
                type="button"
                onClick={doFetchReports}
                disabled={loading}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0071fa] shadow-[0_12px_25px_rgba(15,23,42,0.12)] transition hover:bg-slate-100 active:scale-[0.99] disabled:opacity-50 sm:w-auto"
              >
                {loading ? "Memuat..." : "Refresh"}
              </button>
            </div>
          </div>
        </motion.section>

        {/* Summary Cards */}
        <section className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 xl:grid-cols-4">
          {summary.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#0071fa] hover:shadow-[0_18px_35px_rgba(15,23,42,0.08)] sm:rounded-[26px] sm:p-5"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-[#0071fa]" />
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500 sm:tracking-[0.22em]">
                {item.label}
              </p>
              <p className="mt-2.5 text-2xl font-black tracking-tight text-slate-900 sm:mt-4 sm:text-3xl">
                {item.value}
              </p>
            </motion.div>
          ))}
        </section>

        {/* Search, Filter & List */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mt-6 sm:mt-8"
        >
          {/* Filter Bar */}
          <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[0_12px_30px_rgba(15,23,42,0.04)] sm:mb-6 sm:rounded-[26px] sm:p-5 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto lg:flex-1">
              <div className="relative w-full sm:flex-1 lg:max-w-[420px]">
                <svg
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 sm:h-5 sm:w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Cari ID, judul, lokasi, pelapor..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-800 outline-none transition focus:border-[#0071fa] focus:ring-4 focus:ring-blue-100 sm:rounded-2xl"
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setCurrentPage(1);
                    }}
                    aria-label="Hapus pencarian"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Custom Status Dropdown */}
              <StatusDropdown
                value={statusFilter}
                onChange={(newValue) => {
                  setStatusFilter(newValue);
                  setCurrentPage(1);
                }}
                counts={statusCounts}
              />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 sm:justify-end sm:text-sm">
              <span className="text-slate-400 lg:hidden">Menampilkan</span>
              <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-700">
                {filteredReports.length} hasil
              </span>
            </div>
          </div>

          {/* Content States */}
          {loading ? (
            <div className="space-y-3.5 sm:space-y-4">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="animate-pulse rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_16px_38px_rgba(15,23,42,0.04)] sm:rounded-[28px] sm:p-5"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-slate-200 sm:h-12 sm:w-12 sm:rounded-2xl" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-3/4 rounded bg-slate-200" />
                      <div className="h-3 w-1/2 rounded bg-slate-200" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center shadow-[0_18px_45px_rgba(239,68,68,0.08)] sm:rounded-[28px] sm:p-6">
              <p className="text-sm text-red-700 sm:text-base">{error}</p>
              <button
                type="button"
                onClick={doFetchReports}
                className="mt-4 rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700 active:scale-[0.99]"
              >
                Coba Lagi
              </button>
            </div>
          ) : filteredReports.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-4 py-10 text-center shadow-[0_18px_40px_rgba(15,23,42,0.03)] sm:rounded-[30px] sm:p-12">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 sm:h-16 sm:w-16">
                <svg
                  className="h-7 w-7 text-slate-700 sm:h-8 sm:w-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>

              <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
                {searchQuery || statusFilter
                  ? "Tidak ada laporan cocok"
                  : "Belum ada laporan"}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 sm:mt-2">
                {searchQuery || statusFilter
                  ? "Coba ubah filter atau kata kunci pencarian."
                  : "Anda belum mengajukan laporan apapun."}
              </p>

              {!searchQuery && !statusFilter && (
                <button
                  type="button"
                  onClick={() => navigate("/pelaporan")}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#0071fa] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(0,113,250,0.18)] transition hover:bg-[#075fd5] active:scale-[0.99] sm:w-auto"
                >
                  Ajukan Laporan Pertama
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-3.5 sm:space-y-4">
              {paginatedReports.map((report, index) => {
                const reportId = report.id || report.report_id;
                const cfg = getStatusConfig(report.status);
                const progress = cfg.progress;
                const location = report.lokasi_kabupaten
                  ? `${report.lokasi_kabupaten}${
                      report.lokasi_kecamatan_desa
                        ? `, ${report.lokasi_kecamatan_desa}`
                        : ""
                    }`
                  : "-";
                const reportTitle = report.title || report.kasus || "Laporan";
                const displayNumber = (safeCurrentPage - 1) * ITEMS_PER_PAGE + index + 1;

                const namaPerempuan = getFirstDefined(
                  report.nama_perempuan,
                  report.nama_korban,
                  report.nama_korban_perempuan,
                  report.calon_mempelai_perempuan,
                  report.nama_pasangan_perempuan,
                  report.perempuan_nama,
                  "-"
                );

                const namaLaki = getFirstDefined(
                  report.nama_laki_laki,
                  report.nama_laki,
                  report.nama_korban_laki,
                  report.calon_mempelai_laki,
                  report.nama_pasangan_laki,
                  report.laki_laki_nama,
                  "-"
                );

                const pendidikanPerempuan = getFirstDefined(
                  report.pendidikan_perempuan,
                  report.pendidikan_korban_perempuan,
                  report.pendidikan_pasangan_perempuan,
                  report.status_pendidikan_perempuan,
                  report.status_pendidikan,
                  "-"
                );

                const pendidikanLaki = getFirstDefined(
                  report.pendidikan_laki,
                  report.pendidikan_laki_laki,
                  report.pendidikan_korban_laki,
                  report.pendidikan_pasangan_laki,
                  report.status_pendidikan_laki,
                  report.status_pendidikan,
                  "-"
                );

                return (
                  <motion.div
                    key={reportId || index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_14px_35px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0071fa] hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)] active:scale-[0.995] sm:rounded-[30px] sm:p-5"
                    onClick={() => handleViewDetail(reportId)}
                  >
                    <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex items-start gap-3 sm:items-center sm:gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0071fa] text-base font-bold text-white shadow-[0_12px_25px_rgba(0,113,250,0.18)] sm:h-12 sm:w-12 sm:rounded-2xl sm:text-lg">
                          {displayNumber}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[10px] uppercase tracking-[0.18em] text-slate-400 sm:tracking-[0.22em]">
                            ID #{reportId || displayNumber}
                          </p>
                          <h2 className="mt-0.5 break-words text-base font-bold leading-snug text-slate-900 sm:mt-1 sm:text-xl">
                            {reportTitle}
                          </h2>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        <span
                          className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] sm:px-3 sm:tracking-[0.2em] ${cfg.class}`}
                        >
                          {cfg.label}
                        </span>
                        <span className="break-words text-xs font-medium text-slate-500 sm:text-sm">
                          {location}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3.5 space-y-2 sm:mt-4">
                      <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-600 sm:gap-2 sm:text-xs">
                        <span className="max-w-full break-words rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 sm:rounded-full">
                          Perempuan: {namaPerempuan}
                        </span>
                        <span className="max-w-full break-words rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 sm:rounded-full">
                          Laki-laki: {namaLaki}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-600 sm:gap-2 sm:text-xs">
                        <span className="max-w-full break-words rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-700 sm:rounded-full">
                          Pendidikan P: {pendidikanPerempuan}
                        </span>
                        <span className="max-w-full break-words rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-700 sm:rounded-full">
                          Pendidikan L: {pendidikanLaki}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 sm:mt-5">
                      <div className="mb-1.5 flex items-center justify-between text-xs text-slate-600 sm:mb-2 sm:text-sm">
                        <span>Progress</span>
                        <span className="font-bold text-slate-800">{progress}%</span>
                      </div>

                      <div className="h-2 rounded-full bg-slate-100 sm:h-2.5">
                        <div
                          className="h-full rounded-full bg-[#0071fa] transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-1 text-xs text-slate-500 sm:mt-4 sm:text-sm">
                      <span>Terakhir diperbarui</span>
                      <span className="font-semibold text-slate-700">
                        {formatDate(report.updated_at || report.created_at)}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => handlePageChange(safeCurrentPage - 1)}
                disabled={safeCurrentPage === 1}
                aria-label="Halaman sebelumnya"
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:text-sm"
              >
                <svg
                  className="h-4 w-4 sm:h-5 sm:w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let pageNum;

                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (safeCurrentPage <= 3) {
                  pageNum = i + 1;
                } else if (safeCurrentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = safeCurrentPage - 2 + i;
                }

                return (
                  <button
                    type="button"
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition sm:px-4 sm:py-2 sm:text-sm ${
                      safeCurrentPage === pageNum
                        ? "bg-[#0071fa] text-white shadow-[0_12px_25px_rgba(0,113,250,0.18)]"
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handlePageChange(safeCurrentPage + 1)}
                disabled={safeCurrentPage === totalPages}
                aria-label="Halaman berikutnya"
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:text-sm"
              >
                <svg
                  className="h-4 w-4 sm:h-5 sm:w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          )}
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}