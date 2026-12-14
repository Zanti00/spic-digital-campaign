import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, Moon, ShieldCheck, Sun, X } from 'lucide-react';
import type { Theme } from '../../hooks/useTheme';
import { useScrollProgressBar } from '../../hooks/useScrollMotion';

export interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { href: '#challenge', label: 'Challenge' },
  { href: '#verify', label: 'Verify' },
  { href: '#cases', label: 'Cases' },
  { href: '#governance', label: 'Laws & Work' },
  { href: '#share', label: 'Share Cards' },
] as const;

// Sticky editorial masthead: borderless at y=0, opaque hairline surface on scroll, accessible mobile drawer.
export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useScrollProgressBar(progressBarRef);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = useCallback((restoreFocus: boolean) => {
    setMenuOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        menuButtonRef.current?.focus();
      });
    }
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstMobileLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key === 'Tab') {
        const drawer = document.getElementById('mobile-nav-drawer');
        const drawerLinks = drawer
          ? Array.from(drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
          : [];
        const focusables = [menuButtonRef.current, ...drawerLinks].filter(
          (el): el is HTMLElement => el !== null,
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleResize = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    mediaQuery.addEventListener('change', handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      mediaQuery.removeEventListener('change', handleResize);
    };
  }, [menuOpen, closeMenu]);

  const showSurface = isScrolled || menuOpen;

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-[200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          showSurface
            ? 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2.5 sm:px-8">
          <a
            href="#top"
            className="transition-interactive inline-flex min-h-[44px] items-center gap-2 font-bold tracking-tight text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
            style={{ fontSize: '1.25rem' }}
          >
            <ShieldCheck
              className="h-5 w-5 shrink-0 text-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <span>SuriAI</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-interactive inline-flex min-h-[44px] items-center rounded-md px-3 text-sm-scale font-medium text-[var(--text-muted)] hover:bg-[var(--bg-tint)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={theme === 'dark'}
              className="transition-interactive inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.97]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => (menuOpen ? closeMenu(false) : setMenuOpen(true))}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="transition-interactive inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.97] md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          id="mobile-nav-drawer"
          aria-hidden={!menuOpen}
          className={`absolute inset-x-0 top-full border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] md:hidden ${
            menuOpen
              ? 'pointer-events-auto visible translate-y-0 opacity-100 transition-[opacity,transform,visibility] duration-[200ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
              : 'pointer-events-none invisible -translate-y-2 opacity-0 transition-[opacity,transform,visibility] duration-[120ms] ease-[cubic-bezier(0.7,0,0.84,0)]'
          }`}
        >
          <nav aria-label="Mobile navigation" className="mx-auto max-w-6xl px-5 py-3">
            <ul className="flex flex-col divide-y divide-[var(--border-hairline)]">
              {NAV_ITEMS.map((item, index) => (
                <li key={item.href}>
                  <a
                    ref={index === 0 ? firstMobileLinkRef : undefined}
                    href={item.href}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => closeMenu(false)}
                    className="transition-interactive flex min-h-[44px] items-center py-2.5 text-body-scale font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[var(--accent-primary)]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </header>

      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => closeMenu(true)}
          className="fixed inset-0 z-30 md:hidden"
          style={{ backgroundColor: 'var(--bg-scrim)' }}
        />
      )}
    </>
  );
}
