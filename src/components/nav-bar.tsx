import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Menu, X } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import { GhostMark } from './ghost-mark';

const TABS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'projects', label: 'Work', href: '#projects' },
  { id: 'tech-stack', label: 'Skills', href: '#tech-stack' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function NavBar() {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      let current = 'home';
      for (const tab of TABS) {
        const el = document.getElementById(tab.id);
        if (el && window.scrollY >= el.offsetTop - 200) current = tab.id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-3 inset-x-0 z-50 px-3 sm:px-6">
      <nav className="mx-auto max-w-5xl rounded-2xl border border-border bg-bg-elevated/70 backdrop-blur-xl shadow-[0_10px_40px_-20px_rgb(var(--glow)/0.35)]">
        <div className="h-14 px-3 sm:px-4 flex items-center gap-2 sm:gap-3">
          <a href="#home" className="shrink-0 flex items-center gap-2 pr-1" aria-label="Glenson Ansin, home">
            <GhostMark size={22} className="text-accent-type" />
            <span className="font-display text-xl text-fg">Glenson</span>
          </a>

          <div className="flex-1 min-w-0 hidden md:flex items-center justify-center gap-0.5">
            {TABS.map((tab) => {
              const isActive = active === tab.id;
              return (
                <a
                  key={tab.id}
                  href={tab.href}
                  className={`relative px-3 py-1.5 rounded-lg text-sm transition-colors duration-200 ${
                    isActive ? 'text-fg' : 'text-fg-muted hover:text-fg'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-tab"
                      className="absolute inset-0 rounded-lg bg-surface-hover border border-border"
                      transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                    />
                  )}
                  <span className="relative">{tab.label}</span>
                </a>
              );
            })}
          </div>
          <div className="flex-1 md:hidden" />

          <ThemeToggle className="shrink-0" />

          <a
            href="#contact"
            className="hidden sm:inline-flex shrink-0 items-center px-4 py-2 rounded-xl bg-accent-type text-bg text-sm font-semibold hover:opacity-90 transition-opacity duration-200"
          >
            Start a project
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="md:hidden shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-fg-muted hover:text-fg hover:bg-surface-hover transition-colors duration-200"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-border"
            >
              <div className="p-2 flex flex-col">
                {TABS.map((tab) => (
                  <a
                    key={tab.id}
                    href={tab.href}
                    onClick={() => setMenuOpen(false)}
                    className={`px-3 py-2.5 rounded-lg text-sm transition-colors duration-200 ${
                      active === tab.id ? 'text-fg bg-surface-hover' : 'text-fg-muted hover:text-fg hover:bg-surface-hover'
                    }`}
                  >
                    {tab.label}
                  </a>
                ))}
                <a
                  href="/Ansin_Glenson_CV.pdf"
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="mt-1 inline-flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-fg-muted hover:text-fg hover:bg-surface-hover"
                >
                  <Download size={14} />
                  Download resume
                </a>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="mt-1 text-center px-4 py-2.5 rounded-xl bg-accent-type text-bg text-sm font-semibold"
                >
                  Start a project
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
