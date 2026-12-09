import { motion } from 'framer-motion';

import AdminPemdaLayout from '../../components/admin/AdminPemdaLayout';
import { useAuth } from '../../hooks/useAuth';

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function InfoItem({ label, value, children }) {
  return (
    <div className="rounded-xl border border-slate-200/90 bg-slate-50/50 p-3.5 transition hover:border-blue-200 hover:bg-white sm:rounded-2xl sm:p-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
        {label}
      </p>

      {children || (
        <p className="mt-1.5 break-words text-sm font-semibold text-slate-800 sm:mt-2">
          {value || '-'}
        </p>
      )}
    </div>
  );
}

export default function AdminPemdaProfil() {
  const { user } = useAuth();

  const initial = user?.full_name?.charAt(0)?.toUpperCase() || 'A';
  const isActive = user?.is_active !== false;

  return (
    <AdminPemdaLayout>
      <div className="relative min-h-[calc(100vh-4rem)] w-full bg-slate-50/70 lg:min-h-screen">
        {/* =====================================================
            CONTENT
        ====================================================== */}
        <div className="relative w-full max-w-none px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          {/* =================================================
              HEADER
          ================================================== */}
          <Reveal>
            <div className="mb-4 sm:mb-6">
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                Profil Saya
              </h1>

              <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-500 sm:mt-2 sm:text-sm sm:leading-6">
                Informasi identitas dan akun yang sedang digunakan untuk
                mengakses SIMPONI.
              </p>
            </div>
          </Reveal>

          {/* =================================================
              PROFILE HERO
          ================================================== */}
          <Reveal>
            <section
              className="
                relative overflow-hidden
                rounded-2xl
                bg-gradient-to-br
                from-[#155EEF]
                via-[#2563EB]
                to-[#08A7E8]
                p-5
                text-white
                shadow-[0_20px_55px_rgba(21,94,239,0.18)]
                sm:rounded-[28px] sm:p-7
                lg:rounded-[30px] lg:p-9
              "
            >
              {/* Inner glass border */}
              <div
                className="
                  pointer-events-none absolute inset-2
                  rounded-xl
                  border border-white/15
                  bg-white/[0.03]
                  sm:inset-[10px] sm:rounded-[22px]
                "
              />

              {/* Glow */}
              <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl sm:h-72 sm:w-72" />
              <div className="pointer-events-none absolute bottom-[-120px] left-[40%] h-64 w-64 rounded-full bg-cyan-300/10 blur-3xl sm:h-72 sm:w-72" />

              <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
                {/* AVATAR + IDENTITY */}
                <div className="flex min-w-0 items-center gap-4 sm:gap-5 lg:gap-6">
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                      flex h-16 w-16 shrink-0
                      items-center justify-center
                      rounded-2xl
                      border-2 border-white/80
                      bg-white
                      text-2xl font-extrabold
                      text-[#155EEF]
                      shadow-[0_12px_30px_rgba(0,0,0,0.12)]
                      sm:h-24 sm:w-24 sm:rounded-[26px] sm:border-4 sm:text-4xl
                      lg:h-28 lg:w-28 lg:rounded-[30px] lg:text-5xl
                    "
                  >
                    {initial}
                  </motion.div>

                  <div className="min-w-0 flex-1">
                    <h2 className="break-words text-lg font-extrabold leading-snug tracking-tight sm:text-2xl lg:text-3xl">
                      {user?.full_name || 'Admin Pemda'}
                    </h2>

                    <p className="mt-1 text-xs font-medium text-blue-100 sm:mt-1.5 sm:text-sm">
                      Admin Pemerintah Daerah
                    </p>

                    <p className="mt-0.5 break-all text-xs text-blue-100/80 sm:mt-1 sm:text-sm">
                      {user?.email || '-'}
                    </p>
                  </div>
                </div>

                {/* ROLE CARD */}
                <div
                  className="
                    flex shrink-0 items-center justify-between
                    rounded-xl
                    border border-white/15
                    bg-white/10
                    px-4 py-3
                    backdrop-blur-xl
                    sm:rounded-2xl sm:px-5 sm:py-4
                    md:block md:min-w-[190px]
                  "
                >
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-blue-100">
                      Role Sistem
                    </p>
                    <p className="mt-0.5 text-base font-bold sm:mt-1.5 sm:text-lg">
                      Admin Pemda
                    </p>
                  </div>

                  <p className="text-[11px] text-blue-100/90 md:mt-1 md:text-xs">
                    Pemerintah Daerah
                  </p>
                </div>
              </div>
            </section>
          </Reveal>

          {/* =================================================
              ACCOUNT INFORMATION
          ================================================== */}
          <Reveal delay={0.06} className="mt-4 sm:mt-6">
            <section
              className="
                relative overflow-hidden
                rounded-2xl
                border border-slate-200
                bg-white
                p-4
                shadow-sm
                sm:rounded-[28px] sm:p-6
                lg:p-7
              "
            >
              <div className="relative">
                <div className="mb-4 sm:mb-6">
                  <h2 className="text-base font-bold text-slate-900 sm:text-xl">
                    Identitas Pengguna
                  </h2>

                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    Data berikut berasal dari akun autentikasi SIMPONI.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                  <InfoItem label="Nama Lengkap" value={user?.full_name} />

                  <InfoItem label="NIP" value={user?.nip} />

                  <InfoItem label="Email" value={user?.email} />

                  <InfoItem label="Role">
                    <span className="mt-1.5 inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-[#155EEF] sm:mt-2 sm:py-1.5">
                      Admin Pemda
                    </span>
                  </InfoItem>

                  <InfoItem
                    label="Kode Kabupaten"
                    value={user?.kode_kabupaten ?? '-'}
                  />

                  <InfoItem label="Status Akun">
                    <span
                      className={`
                        mt-1.5 inline-flex items-center gap-2
                        rounded-full border
                        px-3 py-1
                        text-xs font-bold
                        sm:mt-2 sm:py-1.5
                        ${
                          isActive
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            : 'border-red-200 bg-red-50 text-red-700'
                        }
                      `}
                    >
                      <span
                        className={`
                          h-1.5 w-1.5 rounded-full
                          ${isActive ? 'bg-emerald-500' : 'bg-red-500'}
                        `}
                      />
                      {isActive ? 'Aktif' : 'Tidak Aktif'}
                    </span>
                  </InfoItem>
                </div>
              </div>
            </section>
          </Reveal>

          {/* =================================================
              INFORMATION NOTE
          ================================================== */}
          <Reveal delay={0.1} className="mt-4 sm:mt-6">
            <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-blue-50/60 p-4 sm:rounded-[24px] sm:p-5">
              <div className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-full bg-blue-300/15 blur-3xl" />

              <div className="relative flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#155EEF] text-xs font-bold text-white shadow-sm sm:h-9 sm:w-9 sm:text-sm">
                  i
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-bold text-blue-950 sm:text-sm">
                    Informasi profil
                  </p>

                  <p className="mt-1 text-xs leading-relaxed text-blue-900/80 sm:text-sm sm:leading-6">
                    Informasi pada halaman ini ditampilkan berdasarkan data akun
                    yang diberikan oleh sistem autentikasi SIMPONI.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </AdminPemdaLayout>
  );
}