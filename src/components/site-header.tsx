import { useRef } from 'react';
import { Menu, Moon, Sun } from 'lucide-react';
import { profile } from '../data/personal-information';
import { useTheme } from '../hooks/use-theme-hook';
import { runTransition, useActiveSection } from '../hooks/interactions';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const sectionIds = links.map((link) => link.href.slice(1));

export function SiteHeader() {
  const active = useActiveSection(sectionIds);
  const { theme, toggleTheme } = useTheme();
  const menuRef = useRef<HTMLElement>(null);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div aria-hidden className="progress absolute inset-x-0 -bottom-px h-0.5 bg-accent" />
      <div className="shell flex h-16 items-center justify-between gap-3">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          {profile.shortName}
        </a>

        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="mr-4 hidden gap-7 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.href.slice(1) ? 'location' : undefined}
                className="nav-link text-[0.95rem] font-medium text-muted hover:text-ink aria-[current]:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              document.documentElement.style.setProperty('--origin-x', `${box.x + box.width / 2}px`);
              document.documentElement.style.setProperty('--origin-y', `${box.y + box.height / 2}px`);
              runTransition('theme', toggleTheme);
            }}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="btn btn-line w-11 px-0"
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
          </button>

          <a href={profile.resume} download className="btn btn-solid hidden sm:inline-flex">
            Download résumé
          </a>

          <button type="button" popoverTarget="site-menu" aria-label="Menu" className="btn btn-line w-11 px-0 md:hidden">
            <Menu size={18} aria-hidden />
          </button>
        </div>
      </div>

      <nav
        id="site-menu"
        ref={menuRef}
        popover="auto"
        aria-label="Main"
        className="menu w-56 rounded-2xl border border-line bg-panel p-2 text-ink shadow-xl"
      >
        {[...links, { label: 'Download résumé', href: profile.resume }].map((link) => (
          <a
            key={link.href}
            href={link.href}
            download={link.href === profile.resume || undefined}
            onClick={() => menuRef.current?.hidePopover()}
            className="block rounded-xl px-4 py-3 font-medium hover:bg-bg"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
