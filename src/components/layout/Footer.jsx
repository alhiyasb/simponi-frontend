import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0071fa] pt-8 pb-16 text-white shadow-[0_-1px_0_rgba(15,23,42,0.08)] sm:pt-10 sm:pb-12 lg:pt-14 lg:pb-8">
      {/* DECORATION */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-white/10 blur-3xl sm:-top-[150px] sm:-right-[100px] sm:h-[360px] sm:w-[360px]" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          {/* BRAND */}
          <div className="lg:col-span-4">
            <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-3xl">
              SIMPONI
            </h2>

            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-white/80 sm:mt-2.5 sm:text-sm">
              Sistem Informasi Pemerintah Digital untuk pelaporan, monitoring,
              dan pendampingan masyarakat.
            </p>
          </div>

          {/* MENU, LAYANAN, KONTAK DALAM 1 BARIS */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-6 lg:col-span-8 lg:gap-8">
            {/* MENU */}
            <div className="min-w-0">
              <h3 className="text-xs font-semibold text-white sm:text-base lg:text-lg">
                Menu
              </h3>

              <ul className="mt-2 space-y-1.5 text-[11px] leading-snug text-white/80 sm:mt-3 sm:space-y-2.5 sm:text-sm">
                <li>
                  <Link
                    to="/"
                    className="inline-block transition hover:text-white hover:underline"
                  >
                    Beranda
                  </Link>
                </li>

                <li>
                  <Link
                    to="/statistik"
                    className="inline-block transition hover:text-white hover:underline"
                  >
                    Data
                  </Link>
                </li>

                <li>
                  <Link
                    to="/faq"
                    className="inline-block transition hover:text-white hover:underline"
                  >
                    Pusat Bantuan
                  </Link>
                </li>
              </ul>
            </div>

            {/* SERVICES */}
            <div className="min-w-0">
              <h3 className="text-xs font-semibold text-white sm:text-base lg:text-lg">
                Layanan
              </h3>

              <ul className="mt-2 space-y-1.5 text-[11px] leading-snug text-white/80 sm:mt-3 sm:space-y-2.5 sm:text-sm">
                <li>
                  <Link
                    to="/pelaporan"
                    className="inline-block transition hover:text-white hover:underline"
                  >
                    Pelaporan Kasus
                  </Link>
                </li>

                <li>
                  <Link
                    to="/tracking"
                    className="inline-block transition hover:text-white hover:underline"
                  >
                    Tracking Laporan
                  </Link>
                </li>
              </ul>
            </div>

            {/* CONTACT */}
            <div id="kontak" className="min-w-0">
              <h3 className="text-xs font-semibold text-white sm:text-base lg:text-lg">
                Kontak
              </h3>

              <div className="mt-2 space-y-1.5 text-[11px] leading-snug text-white/80 sm:mt-3 sm:space-y-2.5 sm:text-sm">
                <p className="flex items-start gap-1.5 sm:gap-2">
                  <span className="shrink-0" aria-hidden="true">
                    📍
                  </span>
                  <span>Jawa Barat, Indonesia</span>
                </p>
                <p className="flex items-start gap-1.5 sm:gap-2">
                  <span className="shrink-0" aria-hidden="true">
                    ✉
                  </span>
                  <span className="break-all">info@simponi.go.id</span>
                </p>
                <p className="flex items-start gap-1.5 sm:gap-2">
                  <span className="shrink-0" aria-hidden="true">
                    ☎
                  </span>
                  <span>Layanan 24/7</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-white/20 pt-4 text-center text-xs text-white/70 sm:mt-8 sm:flex-row sm:text-left sm:text-sm lg:mt-10 lg:pt-5">
          <p>© 2026 SIMPONI. All Rights Reserved.</p>

          <div className="flex flex-wrap justify-center gap-4 sm:pr-16 lg:pr-0">
            <span className="cursor-pointer transition hover:text-white">
              Privacy Policy
            </span>
            <span className="cursor-pointer transition hover:text-white">
              Terms & Conditions
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}