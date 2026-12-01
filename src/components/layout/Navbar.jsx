import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { navigation, profile } from '../../data/content';
import { useTheme } from '../../context/ThemeContext';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line-light/80 bg-canvas-light/85 backdrop-blur-md dark:border-line-dark/80 dark:bg-canvas-dark/85">
      <div className="container-editorial flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 text-ink-light dark:text-ink-dark"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink-light font-serif text-sm text-canvas-light dark:bg-ink-dark dark:text-canvas-dark">
            {profile.initials}
          </span>
          <span className="font-serif text-xl tracking-tight">
            {profile.name}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive
                    ? 'font-medium text-ink-light dark:text-ink-dark'
                    : 'text-muted-light hover:text-ink-light dark:text-muted-dark dark:hover:text-ink-dark'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-light text-ink-light transition-colors hover:border-ink-light dark:border-line-dark dark:text-ink-dark dark:hover:border-ink-dark"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <a
            href={`mailto:${profile.email}`}
            className="pill-primary hidden sm:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-light text-ink-light md:hidden dark:border-line-dark dark:text-ink-dark"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-line-light bg-canvas-light px-5 py-5 md:hidden dark:border-line-dark dark:bg-canvas-dark"
        >
          <div className="flex flex-col gap-3">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `py-1.5 text-base ${
                    isActive
                      ? 'font-medium text-ink-light dark:text-ink-dark'
                      : 'text-muted-light dark:text-muted-dark'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={`mailto:${profile.email}`}
              onClick={() => setMobileOpen(false)}
              className="pill-primary mt-2 w-full"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
