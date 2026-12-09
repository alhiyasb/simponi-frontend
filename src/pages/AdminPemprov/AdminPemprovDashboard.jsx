import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/layout/AdminLayout';
import { getAdminDashboard } from '../../services/api';

const statusItems = [
  {
    key: 'Diajukan',
    label: 'Diajukan',
    description: 'Menunggu verifikasi',
    icon: '◷',
    accent: 'from-amber-400 to-orange-400',
    soft: 'bg-amber-50 text-amber-700',
  },
  {
    key: 'Diverifikasi',
    label: 'Diverifikasi',
    description: 'Sudah diverifikasi',
    icon: '✓',
    accent: 'from-violet-500 to-indigo-500',
    soft: 'bg-violet-50 text-violet-700',
  },
  {
    key: 'Diproses',
    label: 'Diproses',
    description: 'Sedang ditangani',
    icon: '↻',
    accent: 'from-cyan-500 to-sky-500',
    soft: 'bg-cyan-50 text-cyan-700',
  },
  {
    key: 'Selesai',
    label: 'Selesai',
    description: 'Kasus telah selesai',
    icon: '✓',
    accent: 'from-emerald-500 to-teal-500',
    soft: 'bg-emerald-50 text-emerald-700',
  },
  {
    key: 'Ditolak',
    label: 'Ditolak',
    description: 'Laporan ditolak',
    icon: '×',
    accent: 'from-rose-500 to-red-500',
    soft: 'bg-rose-50 text-rose-700',
  },
];

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SmallStat({ label, value, description, icon, accent }) {
  return (
    <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_8px_24px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_35px_rgba(15,23,42,0.08)] sm:rounded-3xl sm:p-5">
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent}`} />

      <div className="flex items-start justify-between gap-2 sm:gap-4">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400 sm:text-[11px] sm:tracking-[0.14em]">
            {label}
          </p>

          <p className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 sm:mt-3 sm:text-3xl">
            {value}
          </p>

          <p className="mt-1 line-clamp-2 text-[10px] leading-tight text-slate-500 sm:mt-2 sm:text-xs sm:leading-5">
            {description}
          </p>
        </div>

        <div
          className={`hidden h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-base font-bold text-white shadow-lg shadow-slate-200 sm:flex sm:h-11 sm:w-11 sm:text-lg`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default function AdminPemprovDashboard() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    async function loadDashboard() {
      try {
        setIsLoading(true);
        setError('');

        const data = await getAdminDashboard();

        if (mounted) {
          setDashboard(data);
        }
      } catch (err) {
        console.error('Gagal memuat dashboard:', err);

        if (mounted) {
          setError(err?.message || 'Data dashboard tidak dapat dimuat.');
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      mounted = false;
    };
  }, []);

  const byStatus = dashboard?.by_status || {};

  return (
    <AdminLayout>
      <div className="min-h-[calc(100vh-4rem)] bg-[radial-gradient(circle_at_top_left,_rgba(1,100,221,0.16),_transparent_32%),linear-gradient(180deg,#f8fbff_0%,#eff5ff_100%)] lg:min-h-screen">
        <div className="px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          {isLoading && (
            <div className="flex min-h-[420px] items-center justify-center sm:min-h-[500px]">
              <div className="text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-[#0164DD]" />

                <p className="mt-4 text-sm text-slate-500">
                  Memuat dashboard...
                </p>
              </div>
            </div>
          )}

          {!isLoading && error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-4 shadow-sm sm:rounded-3xl sm:p-5">
              <p className="text-sm font-semibold text-red-700 sm:text-base">
                Dashboard gagal dimuat
              </p>

              <p className="mt-1 text-xs text-red-600 sm:text-sm">{error}</p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-3.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-red-500 sm:mt-4 sm:text-sm"
              >
                Coba lagi
              </button>
            </div>
          )}

          {!isLoading && !error && dashboard && (
            <div className="space-y-5 sm:space-y-6">
              {/* HERO BANNER */}
              <Reveal delay={0.04}>
                <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0A5BD6] via-[#0673E3] to-[#53A6FF] p-4 text-white shadow-[0_16px_35px_rgba(1,100,221,0.22)] sm:rounded-[26px] sm:p-6">
                  <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.22),_transparent_52%)]" />
                  <div className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-white/10 sm:h-36 sm:w-36" />
                  <div className="absolute -bottom-12 right-8 h-24 w-24 rounded-full bg-white/10 sm:right-16 sm:h-32 sm:w-32" />

                  <div className="relative z-10 max-w-2xl">
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-blue-100 sm:text-[10px]">
                      Monitoring Provinsi
                    </p>

                    <h1 className="mt-1.5 text-lg font-black leading-snug sm:mt-2 sm:text-xl lg:text-2xl">
                      Pantau Jawa Barat dalam satu dashboard.
                    </h1>

                    <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-blue-100 sm:mt-2 sm:text-sm sm:leading-6">
                      Lihat jumlah laporan, status penanganan, dan akses fitur
                      pengelolaan Admin Pemprov SIMPONI.
                    </p>
                  </div>
                </section>
              </Reveal>

              {/* RINGKASAN */}
              <section>
                <Reveal delay={0.08}>
                  <div className="mb-3 flex items-center justify-between gap-2 sm:mb-4 sm:items-end">
                    <div>
                      <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                        Ringkasan
                      </h2>

                      <p className="mt-0.5 text-xs text-slate-500 sm:mt-1 sm:text-sm">
                        Kondisi laporan secara keseluruhan.
                      </p>
                    </div>

                    <span className="shrink-0 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:px-3 sm:text-[10px] sm:tracking-[0.14em]">
                      Update real-time
                    </span>
                  </div>
                </Reveal>

                <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                  <Reveal delay={0.1}>
                    <SmallStat
                      label="Antrean"
                      value={dashboard.queue ?? 0}
                      description="Menunggu tindak lanjut"
                      icon="◷"
                      accent="from-[#FFB454] via-[#FF8A3D] to-[#FF5F6D]"
                    />
                  </Reveal>
                  <Reveal delay={0.15}>
                    <SmallStat
                      label="Diproses"
                      value={byStatus.Diproses ?? 0}
                      description="Dalam penanganan"
                      icon="↻"
                      accent="from-[#20C6D8] via-[#32B5FF] to-[#1D7AF9]"
                    />
                  </Reveal>
                  <Reveal delay={0.2}>
                    <SmallStat
                      label="Selesai"
                      value={byStatus.Selesai ?? 0}
                      description="Laporan terselesaikan"
                      icon="✓"
                      accent="from-[#10B981] via-[#2CCB94] to-[#10A48D]"
                    />
                  </Reveal>
                </div>
              </section>

              {/* STATUS LAPORAN & WILAYAH KERJA */}
              <section className="grid gap-4 xl:grid-cols-[1.5fr_0.8fr] xl:gap-6">
                <Reveal delay={0.08}>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.05)] sm:rounded-[28px] sm:p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                          Status Laporan
                        </h2>

                        <p className="mt-0.5 text-[11px] text-slate-400 sm:mt-1 sm:text-xs">
                          Distribusi laporan berdasarkan tahapan.
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-4 sm:mt-6 sm:space-y-5">
                      {statusItems.map((status) => {
                        const value = byStatus[status.key] ?? 0;
                        const total = dashboard.total || 0;
                        const percentage =
                          total > 0 ? Math.round((value / total) * 100) : 0;

                        return (
                          <div key={status.key}>
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex min-w-0 items-center gap-3">
                                <div
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${status.accent} text-xs font-bold text-white shadow-md sm:h-10 sm:w-10 sm:text-sm`}
                                >
                                  {status.icon}
                                </div>

                                <div className="min-w-0">
                                  <p className="truncate text-xs font-semibold text-slate-700 sm:text-sm">
                                    {status.label}
                                  </p>

                                  <p className="truncate text-[10px] text-slate-400 sm:text-[11px]">
                                    {status.description}
                                  </p>
                                </div>
                              </div>

                              <div className="shrink-0 text-right">
                                <p className="text-xs font-bold text-slate-800 sm:text-sm">
                                  {value}
                                </p>

                                <p className="text-[10px] text-slate-400">
                                  {percentage}%
                                </p>
                              </div>
                            </div>

                            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 sm:h-2.5">
                              <div
                                className={`h-full rounded-full bg-gradient-to-r ${status.accent} transition-all duration-500`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.12}>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.05)] sm:rounded-[28px] sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                          Wilayah Kerja
                        </h2>

                        <p className="mt-0.5 text-[11px] text-slate-400 sm:mt-1 sm:text-xs">
                          Cakupan monitoring saat ini.
                        </p>
                      </div>

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#EAF3FF] to-[#DCEBFF] text-base text-[#0164DD] sm:h-10 sm:w-10 sm:text-lg">
                        ◫
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#0A5BD6] via-[#0F6EE6] to-[#6AAEFF] p-4 text-white shadow-[0_18px_35px_rgba(1,100,221,0.18)] sm:mt-5 sm:rounded-3xl sm:p-5">
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-blue-100 sm:text-[10px]">
                        Provinsi
                      </p>

                      <p className="mt-1.5 text-lg font-black text-white sm:mt-2 sm:text-2xl">
                        {dashboard.nama_scope || 'Jawa Barat'}
                      </p>

                      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3">
                        <div className="rounded-xl bg-white/12 p-3 ring-1 ring-white/15 backdrop-blur-sm sm:rounded-2xl sm:p-4">
                          <p className="text-xl font-black text-white sm:text-2xl">
                            {dashboard.total ?? 0}
                          </p>

                          <p className="mt-0.5 text-[10px] text-blue-100 sm:mt-1 sm:text-[11px]">
                            Total laporan
                          </p>
                        </div>

                        <div className="rounded-xl bg-white/12 p-3 ring-1 ring-white/15 backdrop-blur-sm sm:rounded-2xl sm:p-4">
                          <p className="text-xl font-black text-white sm:text-2xl">
                            {dashboard.queue ?? 0}
                          </p>

                          <p className="mt-0.5 text-[10px] text-blue-100 sm:mt-1 sm:text-[11px]">
                            Antrean
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </section>

              {/* AKSES CEPAT */}
              <section className="pb-4">
                <Reveal delay={0.12}>
                  <div className="mb-3 sm:mb-4">
                    <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                      Akses Cepat
                    </h2>

                    <p className="mt-0.5 text-xs text-slate-500 sm:mt-1 sm:text-sm">
                      Fitur utama untuk pengelolaan Admin Pemprov.
                    </p>
                  </div>
                </Reveal>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
                  <Reveal delay={0.06}>
                    <button
                      type="button"
                      onClick={() => navigate('/admin/pemprov/rapor')}
                      className="group flex h-full w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_35px_rgba(1,100,221,0.12)] md:block md:rounded-[26px] md:p-5"
                    >
                      <div className="flex shrink-0 items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EAF3FF] to-[#D8E9FF] text-base font-bold text-[#0164DD] md:h-12 md:w-12 md:text-lg">
                          ▦
                        </div>

                        <span className="hidden text-lg text-slate-300 transition group-hover:text-[#0164DD] md:inline">
                          →
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 md:mt-5">
                        <h3 className="text-sm font-bold text-slate-900 sm:text-base md:text-lg">
                          Rapor Kabupaten
                        </h3>

                        <p className="mt-1 text-xs leading-relaxed text-slate-500 md:mt-2 md:text-sm md:leading-6">
                          Pantau performa penanganan laporan setiap
                          kabupaten/kota.
                        </p>
                      </div>

                      <span className="shrink-0 text-base text-slate-300 transition group-hover:text-[#0164DD] md:hidden">
                        →
                      </span>
                    </button>
                  </Reveal>

                  <Reveal delay={0.12}>
                    <button
                      type="button"
                      onClick={() => navigate('/admin/pemprov/petugas')}
                      className="group flex h-full w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_35px_rgba(1,100,221,0.12)] md:block md:rounded-[26px] md:p-5"
                    >
                      <div className="flex shrink-0 items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F5F0FF] to-[#E8E0FF] text-base font-bold text-violet-600 md:h-12 md:w-12 md:text-lg">
                          ♙
                        </div>

                        <span className="hidden text-lg text-slate-300 transition group-hover:text-violet-600 md:inline">
                          →
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 md:mt-5">
                        <h3 className="text-sm font-bold text-slate-900 sm:text-base md:text-lg">
                          Manajemen Petugas
                        </h3>

                        <p className="mt-1 text-xs leading-relaxed text-slate-500 md:mt-2 md:text-sm md:leading-6">
                          Kelola akun Admin Pemda di Jawa Barat.
                        </p>
                      </div>

                      <span className="shrink-0 text-base text-slate-300 transition group-hover:text-violet-600 md:hidden">
                        →
                      </span>
                    </button>
                  </Reveal>

                  <Reveal delay={0.18}>
                    <button
                      type="button"
                      onClick={() => navigate('/admin/pemprov/ekspor')}
                      className="group flex h-full w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_35px_rgba(1,100,221,0.12)] md:block md:rounded-[26px] md:p-5"
                    >
                      <div className="flex shrink-0 items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ECFFF6] to-[#D8FDEB] text-base font-bold text-emerald-600 md:h-12 md:w-12 md:text-lg">
                          ⇩
                        </div>

                        <span className="hidden text-lg text-slate-300 transition group-hover:text-emerald-600 md:inline">
                          →
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 md:mt-5">
                        <h3 className="text-sm font-bold text-slate-900 sm:text-base md:text-lg">
                          Ekspor Data
                        </h3>

                        <p className="mt-1 text-xs leading-relaxed text-slate-500 md:mt-2 md:text-sm md:leading-6">
                          Unduh data laporan untuk kebutuhan evaluasi dan
                          dokumentasi.
                        </p>
                      </div>

                      <span className="shrink-0 text-base text-slate-300 transition group-hover:text-emerald-600 md:hidden">
                        →
                      </span>
                    </button>
                  </Reveal>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}