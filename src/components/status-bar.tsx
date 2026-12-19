import { Mail, Linkedin, Facebook, Github } from 'lucide-react';
import { GhostMark } from './ghost-mark';

const SOCIALS = [
  { label: 'Email', href: 'mailto:ansin.glenson01@gmail.com', icon: Mail },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/glenson-ansin-8862752b3/', icon: Linkedin },
  { label: 'Facebook', href: 'https://www.facebook.com/glenson.ansin', icon: Facebook },
  { label: 'GitHub', href: 'https://github.com/glensonansin', icon: Github },
];

export function StatusBar() {
  return (
    <footer className="relative border-t border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-fg-muted text-sm">
          <GhostMark size={18} className="text-accent-type" />
          <span>
            © {new Date().getFullYear()} Glenson Ansin · Cagayan de Oro, Philippines
          </span>
        </div>

        <div className="flex items-center gap-1">
          {SOCIALS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-fg-subtle hover:text-accent-type hover:bg-surface-hover transition-colors duration-200"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
