import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../hooks/interactions';

const words = ['web apps', 'mobile apps', 'Python automations'];
// two full rounds, then it settles on the first phrase
const steps = words.length * 2;

export function RotatingWords() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= steps || prefersReducedMotion()) return;
    const timer = setTimeout(() => setStep(step + 1), 2200);
    return () => clearTimeout(timer);
  }, [step]);

  return (
    <>
      <span className="sr-only">web apps, mobile apps and Python automations</span>
      <span aria-hidden className="block h-[1.4em] overflow-hidden text-accent">
        <span key={step} className="word block">
          {words[step % words.length]}
        </span>
      </span>
    </>
  );
}
