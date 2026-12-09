import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "../../hooks/useAuth";

const LAST_ROUTE_KEY = "simponi_last_visited_route";

const menuItems = [
  {
    label: "Dashboard",
    path: "/admin/pemda",
    icon: "⌂",
  },
  {
    label: "Laporan",
    path: "/admin/pemda/laporan",
    icon: "▦",
  },
  {
    label: "Penanganan",
    path: "/admin/pemda/penanganan",
    icon: "↻",
  },
  {
    label: "Selesai",
    path: "/admin/pemda/selesai",
    icon: "✓",
  },
];

export default function AdminPemdaLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setProfileDropdownOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
    localStorage.removeItem(LAST_ROUTE_KEY);

    try {
      await logout();
    } finally {
      navigate("/login", { replace: true });
    }
  };

  const handleNavigate = (path) => {
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
    navigate(path);
  };

  const isActive = (path) => {
    if (path === "/admin/pemda") {
      return location.pathname === path;
    }

    return location.pathname.startsWith(path);
  };

  const getInitial = () => {
    return user?.full_name?.charAt(0)?.toUpperCase() || "A";
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white text-slate-900">
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      {/* Grid */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.055]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #1683ff 1px, transparent 1px),
            linear-gradient(to bottom, #1683ff 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Blue glow kiri atas */}
      <div className="pointer-events-none fixed -left-32 -top-32 z-0 h-[420px] w-[420px] rounded-full bg-cyan-300/20 blur-[100px]" />

      {/* Blue glow kanan atas */}
      <div className="pointer-events-none fixed right-[-120px] top-[15%] z-0 h-[420px] w-[420px] rounded-full bg-blue-400/15 blur-[110px]" />

      {/* Blue glow bawah */}
      <div className="pointer-events-none fixed bottom-[-180px] left-[35%] z-0 h-[420px] w-[520px] rounded-full bg-sky-300/15 blur-[120px]" />

      <div className="relative z-10 flex min-h-screen">
        {/* =====================================================
            SIDEBAR DESKTOP
        ====================================================== */}

        <motion.aside
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            fixed inset-y-4 left-4 z-40 hidden
            w-[248px]
            overflow-hidden
            rounded-[28px]
            border border-white/80
            bg-white/75
            shadow-[0_20px_60px_rgba(37,99,235,0.10)]
            backdrop-blur-2xl
            lg:flex lg:flex-col
          "
        >
          {/* Sidebar glow */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl" />

          {/* LOGO */}
          <div className="relative flex h-[96px] items-center px-6">
            <button
              type="button"
              onClick={() => handleNavigate("/admin/pemda")}
              className="group text-left"
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="
                    flex h-10 w-10 items-center justify-center
                    rounded-xl
                    bg-gradient-to-br from-[#155EEF] to-[#08A7E8]
                    text-sm font-black text-white
                    shadow-[0_8px_20px_rgba(21,94,239,0.22)]
                    transition duration-300
                    group-hover:scale-105
                  "
                >
                  S
                </div>

                <div>
                  <div className="text-xl font-extrabold tracking-tight text-[#155EEF]">
                    SIMPONI
                  </div>

                  <div className="text-[9px] font-medium uppercase tracking-[0.15em] text-slate-400">
                    Admin Pemda
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* MENU */}
          <div className="relative flex-1 px-4 py-4">
            <p className="mb-3 px-3 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Menu Utama
            </p>

            <nav className="space-y-2">
              {menuItems.map((item, index) => {
                const active = isActive(item.path);

                return (
                  <motion.button
                    key={item.path}
                    type="button"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.08 + index * 0.06,
                    }}
                    onClick={() => handleNavigate(item.path)}
                    className={`
                      group relative flex w-full items-center gap-3
                      overflow-hidden rounded-2xl px-3 py-3
                      text-left text-sm font-medium
                      transition-all duration-300
                      ${
                        active
                          ? "text-white"
                          : "text-slate-600 hover:bg-white/80 hover:text-[#155EEF]"
                      }
                    `}
                  >
                    {active && (
                      <motion.div
                        layoutId="admin-pemda-active-menu"
                        className="
                          absolute inset-0 rounded-2xl
                          bg-gradient-to-r
                          from-[#155EEF]
                          via-[#2563EB]
                          to-[#08A7E8]
                          shadow-[0_10px_25px_rgba(21,94,239,0.20)]
                        "
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}

                    <span
                      className={`
                        relative z-10
                        flex h-9 w-9 shrink-0
                        items-center justify-center
                        rounded-xl text-base
                        transition-all duration-300
                        ${
                          active
                            ? "bg-white/15 text-white"
                            : "bg-blue-50 text-[#155EEF] group-hover:bg-blue-100"
                        }
                      `}
                    >
                      {item.icon}
                    </span>

                    <span className="relative z-10">{item.label}</span>

                    {active && (
                      <span className="relative z-10 ml-auto h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                    )}
                  </motion.button>
                );
              })}
            </nav>
          </div>

          {/* PROFILE + LOGOUT */}
          <div className="relative border-t border-blue-100/70 p-4">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              onClick={() => handleNavigate("/admin/pemda/profil")}
              className="
                mb-3 w-full rounded-2xl
                border border-blue-100/70
                bg-white/65
                p-3
                text-left
                shadow-sm
                backdrop-blur-xl
                transition-all duration-300
                hover:border-blue-200
                hover:bg-blue-50/70
              "
            >
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex h-10 w-10 shrink-0
                    items-center justify-center
                    rounded-xl
                    bg-gradient-to-br from-blue-100 to-cyan-100
                    font-bold text-[#155EEF]
                    ring-1 ring-blue-200/60
                  "
                >
                  {getInitial()}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {user?.full_name || "Admin Pemda"}
                  </p>

                  <p className="truncate text-[11px] text-slate-400">
                    Administrator Pemerintah Daerah
                  </p>
                </div>
              </div>
            </motion.button>

            <button
              type="button"
              onClick={handleLogout}
              className="
                group flex w-full items-center gap-3
                rounded-2xl px-3 py-3
                text-sm font-medium text-slate-500
                transition-all duration-300
                hover:bg-red-50
                hover:text-red-600
              "
            >
              <span
                className="
                  flex h-9 w-9 items-center justify-center
                  rounded-xl
                  bg-slate-100
                  text-base
                  transition
                  group-hover:bg-red-100
                "
              >
                ↪
              </span>

              <span>Keluar</span>
            </button>
          </div>
        </motion.aside>

        {/* =====================================================
            MOBILE NAVBAR & DROPDOWN
        ====================================================== */}

        <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-white lg:hidden">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6">
            <button
              type="button"
              onClick={() => handleNavigate("/admin/pemda")}
              className="flex items-center gap-2.5 text-left"
            >
              <span
                className="
                  flex h-9 w-9 shrink-0 items-center justify-center
                  rounded-xl
                  bg-gradient-to-br from-[#155EEF] to-[#08A7E8]
                  text-sm font-black text-white
                "
              >
                S
              </span>

              <div>
                <span className="block text-lg font-extrabold leading-none tracking-tight text-slate-900">
                  SIMPONI
                </span>
                <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.14em] text-[#155EEF]">
                  Admin Pemda
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileMenuOpen}
              className="
                flex h-10 w-10 items-center justify-center
                rounded-full border border-slate-200
                bg-white text-slate-700
                transition hover:bg-slate-50
                active:scale-95
              "
            >
              {mobileMenuOpen ? (
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-[0_18px_40px_rgba(15,23,42,0.08)] sm:px-6"
              >
                <nav className="space-y-1.5">
                  {menuItems.map((item) => {
                    const active = isActive(item.path);

                    return (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => handleNavigate(item.path)}
                        className={`
                          flex w-full items-center justify-between
                          rounded-xl px-4 py-3 text-left text-sm
                          transition-colors
                          ${
                            active
                              ? "bg-slate-100 font-semibold text-slate-900"
                              : "font-medium text-slate-700 hover:bg-slate-50"
                          }
                        `}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="h-2 w-2 rounded-full bg-[#0071fa]" />
                        )}
                      </button>
                    );
                  })}
                </nav>

                {/* Kartu Profil & Keluar */}
                <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <button
                    type="button"
                    onClick={() => setProfileDropdownOpen((prev) => !prev)}
                    aria-expanded={profileDropdownOpen}
                    className="flex w-full items-center justify-between px-3.5 py-2.5 text-left transition hover:bg-slate-50"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0071fa] text-xs font-bold text-white">
                        {getInitial()}
                      </span>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-800">
                          {user?.full_name || "Admin Pemda"}
                        </p>
                        <p className="truncate text-[11px] text-slate-400">
                          Administrator Pemerintah Daerah
                        </p>
                      </div>
                    </div>

                    <svg
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                        profileDropdownOpen ? "rotate-180" : ""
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

                  <AnimatePresence initial={false}>
                    {profileDropdownOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="overflow-hidden border-t border-slate-100 bg-slate-50/70"
                      >
                        <div className="space-y-1 p-2">
                          <button
                            type="button"
                            onClick={() => handleNavigate("/admin/pemda/profil")}
                            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-white hover:text-[#0071fa]"
                          >
                            <span>Profil Admin</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleLogout}
                            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
                          >
                            <span>Keluar</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Backdrop area luar saat dropdown mobile terbuka */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => {
                setMobileMenuOpen(false);
                setProfileDropdownOpen(false);
              }}
              className="fixed inset-0 top-16 z-30 bg-slate-900/20 lg:hidden"
            />
          )}
        </AnimatePresence>

        {/* =====================================================
            MAIN CONTENT (pt-16 memberi jarak 64px di bawah mobile header)
        ====================================================== */}

        <main className="relative min-h-screen min-w-0 flex-1 pt-16 lg:ml-[280px] lg:pt-0">
          {/* Top blue ambient glow */}
          <div className="pointer-events-none absolute left-[15%] top-[-100px] h-[300px] w-[500px] rounded-full bg-blue-400/10 blur-[100px]" />

          {/* Content */}
          <div className="relative">{children}</div>
        </main>
      </div>
    </div>
  );
}