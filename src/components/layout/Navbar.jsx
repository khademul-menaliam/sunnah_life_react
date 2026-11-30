import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Compass,
  BookOpen,
  Utensils,
  Sparkles,
  Coins,
  ShieldCheck,
  User,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  Home,
  MoonStar,
  Clock,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePrayer } from '../../context/PrayerContext';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile, isAdmin, signOut } = useAuth();
  const { currentWaqt } = usePrayer();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const isDark =
      localStorage.getItem('theme') === 'dark' ||
      (!('theme' in localStorage) &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const navLinks = [
    { name: 'Dashboard', path: '/', icon: Home },
    { name: 'Prayers Guide', path: '/prayers', icon: MoonStar },
    { name: 'Salah Tracker', path: '/prayers/tracker', icon: Clock },
    { name: 'Halal Food', path: '/eating', icon: Utensils },
    { name: 'Sunnah & Adhkar', path: '/sunnahs', icon: Sparkles },
    { name: 'Halal Rizq', path: '/income', icon: Coins },
    { name: 'Hadith Library', path: '/hadiths', icon: BookOpen },
    { name: 'Qibla', path: '/qibla', icon: Compass },
  ];

  const tabletGroups = [
    {
      id: 'prayers',
      label: 'Prayers',
      icon: Clock,
      items: navLinks.filter((l) =>
        ['/prayers', '/prayers/tracker', '/sunnahs', '/qibla'].includes(l.path)
      ),
    },
    {
      id: 'lifestyle',
      label: 'Lifestyle',
      icon: Sparkles,
      items: navLinks.filter((l) =>
        ['/eating', '/income', '/hadiths'].includes(l.path)
      ),
    },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/prayers') return location.pathname === '/prayers';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 h-16">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 lg:gap-3 group shrink-0">
            <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition shrink-0">
              <span className="text-lg lg:text-xl">🕌</span>
            </div>
            <div className="whitespace-nowrap">
              <span className="text-base lg:text-lg font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
                Sunnah<span className="text-emerald-600 dark:text-emerald-400">Of Life</span>
              </span>
              <span className="text-[9px] lg:text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block -mt-1">
                Islamic Lifestyle
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Icon-only dock + floating tooltip below on hover) */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-800/70 p-1 rounded-2xl border border-slate-200/70 dark:border-slate-700/60"
          >
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-label={link.name}
                  className={`relative group p-2.5 rounded-xl transition flex items-center justify-center ${
                    active
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-400 shadow-sm ring-1 ring-emerald-500/20'
                      : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-white/80 dark:hover:bg-slate-900/60'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                  <span className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2.5 px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-slate-700 text-white text-[11px] font-bold whitespace-nowrap shadow-lg opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 transition-all duration-150 z-50">
                    <span className="w-2 h-2 rotate-45 bg-slate-900 dark:bg-slate-700 -top-1 left-1/2 -translate-x-1/2 absolute" />
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Tablet / Medium Navigation (Grouped dropdowns to avoid empty middle space) */}
          <nav
            ref={dropdownRef}
            aria-label="Tablet Primary"
            className="hidden md:flex lg:hidden items-center gap-1"
          >
            <Link
              to="/"
              aria-label="Dashboard"
              title="Dashboard"
              className={`p-2 rounded-xl text-xs font-bold transition flex items-center justify-center shrink-0 ${
                isActive('/')
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-800/60'
              }`}
            >
              <Home className="w-4 h-4" />
            </Link>

            {tabletGroups.map((group) => {
              const GroupIcon = group.icon;
              const groupActive = group.items.some((item) => isActive(item.path));
              const isOpen = openDropdown === group.id;
              return (
                <div key={group.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                    aria-expanded={isOpen}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 whitespace-nowrap ${
                      groupActive || isOpen
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <GroupIcon className="w-4 h-4" />
                    {group.label}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="absolute top-full left-0 mt-2 w-48 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-1.5 z-50">
                      {group.items.map((item) => {
                        const ItemIcon = item.icon;
                        const active = isActive(item.path);
                        return (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setOpenDropdown(null)}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                              active
                                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400'
                            }`}
                          >
                            <ItemIcon className="w-4 h-4 shrink-0" />
                            {item.name}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action Icons (Next prayer badge, Dark mode, Auth/Profile, Admin) */}
          <div className="flex items-center gap-1.5 lg:gap-2.5 shrink-0">
            
            {/* Current Waqt / End Time Pill */}
            {currentWaqt && (
              <Link
                to="/prayers/tracker"
                title={
                  currentWaqt.isActive
                    ? `${currentWaqt.name} waqt ends at ${currentWaqt.endTimeFormatted}`
                    : `${currentWaqt.name} starts at ${currentWaqt.endTimeFormatted}`
                }
                className="hidden sm:flex items-center gap-1.5 lg:gap-2 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/60 dark:border-emerald-800/60 px-2.5 lg:px-3 py-1.5 rounded-full text-xs whitespace-nowrap shrink-0 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/50 transition"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="font-bold text-emerald-800 dark:text-emerald-300">
                  {currentWaqt.isActive ? currentWaqt.name : `Next ${currentWaqt.name}`}
                </span>
                <span className="text-[11px] font-semibold text-emerald-600/80 dark:text-emerald-400/80">
                  {currentWaqt.isActive ? 'ends' : 'in'}
                </span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {currentWaqt.remainingFormatted}
                </span>
              </Link>
            )}

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Admin Dashboard Pill */}
            {isAdmin && (
              <Link
                to="/admin"
                className="hidden md:flex items-center gap-1.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 px-3 py-1.5 rounded-xl text-xs font-extrabold hover:bg-amber-500/20 transition whitespace-nowrap shrink-0"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin
              </Link>
            )}

            {/* Auth Dropdown / Buttons */}
            {user ? (
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-slate-800 dark:text-slate-200 text-xs font-bold transition border border-slate-200 dark:border-slate-700 whitespace-nowrap"
                >
                  <User className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span className="max-w-[100px] truncate">{profile?.name || user.email?.split('@')[0]}</span>
                </Link>
                <button
                  onClick={() => signOut()}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1 lg:gap-2 shrink-0">
                <Link
                  to="/login"
                  className="text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:text-emerald-600 px-2 lg:px-3 py-2 transition whitespace-nowrap"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="text-xs font-extrabold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-3 lg:px-3.5 py-2 rounded-xl shadow-sm hover:shadow transition whitespace-nowrap"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-2 shadow-xl">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold transition ${
                  active
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-5 h-5 text-emerald-600" />
                {link.name}
              </Link>
            );
          })}

          {isAdmin && (
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400"
            >
              <ShieldCheck className="w-5 h-5 text-amber-600" />
              Admin Portal
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
