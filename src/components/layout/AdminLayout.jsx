import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';

const LAST_ROUTE_KEY = 'simponi_last_visited_route';

const menuItems = [
  {
    label: 'Dashboard',
    path: '/admin/pemprov',
    icon: '⌂',
  },
  {
    label: 'Rapor Kabupaten',
    path: '/admin/pemprov/rapor',
    icon: '▦',
  },
  {
    label: 'Manajemen Petugas',
    path: '/admin/pemprov/petugas',
    icon: '♙',
  },
  {
    label: 'Manajemen FAQ',
    path: '/admin/pemprov/faq',
    icon: '?',
  },
  {
    label: 'Ekspor Data',
    path: '/admin/pemprov/ekspor',
    icon: '⇩',
  },
];

export default function AdminLayout({ children }) {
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
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setProfileDropdownOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
    localStorage.removeItem(LAST_ROUTE_KEY);

    try {
      await logout();
    } finally {
      navigate('/login', { replace: true });
    }
  };

  const handleNavigate = (path) => {
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
    navigate(path);
  };

  const isActive = (path) => {
    if (path === '/admin/pemprov') {
      return location.pathname === path;
    }

    return location.pathname.startsWith(path);
  };

  const getInitial = () => {
    return user?.full_name?.charAt(0)?.toUpperCase() || 'A';
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F4F8FC] text-slate-900">
      <div className="flex min-h-screen">
        {/* =====================================================
            SIDEBAR DESKTOP
        ===================================================== */}
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] border-r border-blue-200 bg-gradient-to-b from-[#0F6EE6] via-[#0E69E4] to-[#0A5BD6] text-white shadow-[8px_0_24px_rgba(10,91,214,0.18)] lg:flex lg:flex-col">
          {/* Logo */}
          <div className="flex h-[88px] items-center px-7">
            <button
              type="button"
              onClick={() => handleNavigate('/admin/pemprov')}
              className="text-left"
            >
              <div className="text-xl font-extrabold tracking-tight text-white">
                SIMPONI
              </div>

              <div className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-blue-100">
                Admin Pemprov
              </div>
            </button>
          </div>

          {/* Menu */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <p className="px-4 pb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100/90">
              Menu Utama
            </p>

            <nav className="space-y-1.5">
              {menuItems.map((item) => {
                const active = isActive(item.path);

                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => handleNavigate(item.path)}
                    className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all duration-200 ${
                      active
                        ? 'bg-white text-[#0A5BD6] shadow-[0_10px_24px_rgba(255,255,255,0.22)]'
                        : 'text-blue-50 hover:bg-white hover:text-[#0A5BD6]'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-base ${
                        active
                          ? 'bg-blue-50 text-[#0A5BD6]'
                          : 'bg-white/10 text-white group-hover:bg-blue-50 group-hover:text-[#0A5BD6]'
                      }`}
                    >
                      {item.icon}
                    </span>

                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom profile */}
          <div className="border-t border-white/15 p-4">
            <button
              type="button"
              onClick={() => handleNavigate('/admin/pemprov/profil')}
              className="mb-3 flex w-full items-center gap-3 rounded-2xl bg-white/10 p-3 text-left ring-1 ring-white/10 backdrop-blur-sm transition hover:bg-white/15"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 font-bold text-white ring-1 ring-white/15">
                {getInitial()}
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {user?.full_name || 'Admin Pemprov'}
                </p>

                <p className="truncate text-xs text-blue-100">
                  Profil Admin
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-blue-50 transition hover:bg-white hover:text-[#0A5BD6]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-base text-white">
                ↪
              </span>

              Keluar
            </button>
          </div>
        </aside>

        {/* =====================================================
            MOBILE TOP BAR & DROPDOWN MENU
        ===================================================== */}
        <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-white lg:hidden">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6">
            <button
              type="button"
              onClick={() => handleNavigate('/admin/pemprov')}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F6EE6] to-[#0A5BD6] text-sm font-black text-white">
                S
              </span>

              <div>
                <span className="block text-lg font-extrabold leading-none tracking-tight text-slate-900">
                  SIMPONI
                </span>
                <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.14em] text-[#0164DD]">
                  Admin Pemprov
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 active:scale-95"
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
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-[0_18px_40px_rgba(15,23,42,0.08)] sm:px-6"
              >
                <nav className="space-y-1">
                  {menuItems.map((item) => {
                    const active = isActive(item.path);

                    return (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => handleNavigate(item.path)}
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm transition-colors ${
                          active
                            ? 'bg-slate-100 font-semibold text-slate-900'
                            : 'font-medium text-slate-700 hover:bg-slate-50'
                        }`}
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
                          {user?.full_name || 'Admin Pemprov'}
                        </p>
                        <p className="truncate text-[11px] text-slate-400">
                          Administrator Pemerintah Provinsi
                        </p>
                      </div>
                    </div>

                    <svg
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                        profileDropdownOpen ? 'rotate-180' : ''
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
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="overflow-hidden border-t border-slate-100 bg-slate-50/70"
                      >
                        <div className="space-y-1 p-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleNavigate('/admin/pemprov/profil')
                            }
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

        {/* Backdrop saat dropdown mobile terbuka */}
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
            MAIN CONTENT (pt-16 mencegah konten terpotong header mobile)
        ===================================================== */}
        <main className="min-h-screen min-w-0 flex-1 pt-16 lg:ml-[260px] lg:pt-0">
          {children}
        </main>
      </div>
    </div>
  );
}