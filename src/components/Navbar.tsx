import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';
import type { Theme } from '../hooks/useTheme';
import { personalInfo } from '../data/personal';
import { navItems } from '../data/navigation';

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full border px-3.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'border-[var(--border-strong)]/80 bg-[var(--bg-canvas)]/65 shadow-[0_8px_32px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:bg-[#14161B]/65 dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'border-[var(--border-hairline)]/80 bg-[var(--bg-canvas)]/35 backdrop-blur-md dark:bg-[#14161B]/35'
        }`}
      >
        {/* Brand mark: SYK curved monogram + name */}
        <a
          href="#home"
          className="group flex min-w-0 items-center gap-2 rounded-full pr-1 font-display text-sm font-bold tracking-tight text-[var(--text-primary)] sm:gap-2.5 sm:pr-2 sm:text-base"
        >
          <span className="flex h-8 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/35 bg-[var(--accent-subtle)] font-mono text-[11px] font-semibold text-[var(--accent)] transition-all duration-200 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)] sm:text-xs">
            {personalInfo.initials}
          </span>
          <span className="truncate">{personalInfo.name}</span>
        </a>

        {/* Desktop navigation links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative z-0 inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[var(--accent)]/25 bg-[var(--accent-subtle)]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right actions */}
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="atelier-btn-secondary h-9 w-9 rounded-full bg-transparent p-0 backdrop-blur-sm hover:bg-[var(--accent-subtle)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-[var(--border-hairline)]/80 bg-[var(--bg-canvas)]/80 shadow-xl backdrop-blur-xl dark:bg-[#14161B]/80 md:hidden"
          >
            <ul className="space-y-1 p-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={handleNavClick}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--accent-subtle)] text-[var(--accent)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)]/70 hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
