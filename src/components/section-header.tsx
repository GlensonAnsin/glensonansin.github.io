import { ScrollReveal } from './ui/scroll-reveal';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <ScrollReveal>
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-type">{eyebrow}</p>
        <h2 className="font-display mt-3 text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-fg">{title}</h2>
        {description && <p className="mt-5 text-fg-muted text-base sm:text-lg leading-relaxed">{description}</p>}
      </div>
    </ScrollReveal>
  );
}
