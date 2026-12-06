import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Menu, X, User as UserIcon, LogOut, LayoutDashboard } from 'lucide-react';
import SchoolSeal from './SchoolSeal';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@lib/utils';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Register', to: '/register' },
];

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user, logout, isAdmin } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="border-b border-white/10 bg-brand-800/90 backdrop-blur-xl shadow-lg shadow-black/10">
        <div className="mx-auto flex min-h-[72px] w-[90%] max-w-[1120px] items-center justify-between gap-2 py-2">
          <Link to="/" className="school-signature flex min-w-0 items-center gap-2 sm:gap-3">
            <SchoolSeal />
            <span className="school-name font-bold leading-tight tracking-tight">
              Sri Sai Krupa <span className="block text-xs font-medium tracking-wide">Music, Dance &amp; Hobby School</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={location.pathname === link.to ? 'page' : undefined}
                className={cn(
                  'rounded-lg px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white',
                  location.pathname === link.to && 'bg-white/10 text-white'
                )}
              >
                {link.label}
              </Link>
            ))}

            {!isAuthenticated ? (
              <Link
                to="/login"
                aria-current={location.pathname === '/login' ? 'page' : undefined}
                className="ml-2 rounded-lg border border-white/30 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand-800"
              >
                Login
              </Link>
            ) : (
              <div className="relative ml-2">
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="mr-2 inline-flex items-center rounded-lg px-4 py-2 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    <LayoutDashboard className="mr-1.5 h-4 w-4" /> Admin
                  </Link>
                )}
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-label="Account menu"
                  aria-expanded={menuOpen}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  <UserIcon className="h-4.5 w-4.5" />
                </button>
                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-neutral-100 bg-white p-1.5 text-neutral-800 shadow-2xl"
                    >
                      <div className="mb-1 border-b border-neutral-100 px-3 py-2 text-sm font-semibold">
                        {user?.name}
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm hover:bg-brand-50"
                      >
                        My Profile
                      </Link>
                      <Link
                        to="/my-courses"
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm hover:bg-brand-50"
                      >
                        My Courses
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4" /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </nav>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-white/10 md:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    aria-current={location.pathname === link.to ? 'page' : undefined}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/10"
                  >
                    {link.label}
                  </Link>
                ))}
                {!isAuthenticated ? (
                  <Link
                    to="/login"
                    aria-current={location.pathname === '/login' ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg border border-white/30 px-3 py-2 text-left text-sm font-semibold text-white"
                  >
                    Login
                  </Link>
                ) : (
                  <button
                    onClick={handleLogout}
                    className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-red-300"
                  >
                    Logout
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
