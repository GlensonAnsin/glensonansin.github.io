import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { profile } from '../data/personal-information';

const socials = [
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
  { label: 'Facebook', href: profile.facebook },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: the address stays visible to select by hand
    }
  };

  return (
    <footer id="contact" className="border-t border-line bg-panel py-20 sm:py-28">
      <div className="shell">
        <h2 className="reveal max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">Hiring, or have a project in mind?</h2>
        <p className="mt-5 max-w-xl text-lg text-muted">Email is the best way to reach me.</p>
        <p className="mt-8 font-display text-[clamp(1.25rem,4.6vw,2.75rem)] font-semibold break-all text-accent">
          {profile.email}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-solid">
            <Mail size={17} aria-hidden />
            Send an email
          </a>
          <button type="button" onClick={copyEmail} className="btn btn-line">
            {copied ? <Check size={17} aria-hidden className="word" /> : <Copy size={17} aria-hidden />}
            <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
          </button>
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <ul className="flex flex-wrap gap-6">
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" className="text-link">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-muted">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
