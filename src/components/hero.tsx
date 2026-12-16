import { Download, MapPin } from 'lucide-react';
import { profile } from '../data/personal-information';
import { tiltHandlers } from '../hooks/interactions';
import { RotatingWords } from './rotating-words';

export function Hero() {
  let letter = 0;

  return (
    <section className="shell grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_20rem] lg:gap-16">
      <div>
        <h1
          aria-label={profile.shortName}
          className="text-[clamp(3.25rem,10vw,7rem)] font-extrabold tracking-[-0.035em] leading-[0.95]"
        >
          {profile.shortName.split(' ').map((word) => (
            <span key={word} aria-hidden className="mr-[0.22em] inline-block whitespace-nowrap">
              {[...word].map((char, i) => (
                <span key={i} className="letter inline-block" style={{ animationDelay: `${letter++ * 40}ms` }}>
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <div className="intro">
          <p className="mt-7 text-2xl leading-snug sm:text-3xl">
            <strong className="font-semibold">{profile.role}</strong> building
            <RotatingWords />
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-solid">
              See my work
            </a>
            <a href={profile.resume} download className="btn btn-line">
              <Download size={17} aria-hidden />
              Download résumé
            </a>
            <span className="flex items-center gap-1.5 text-muted sm:ml-3">
              <MapPin size={17} aria-hidden />
              {profile.location}
            </span>
          </div>
        </div>
      </div>

      <figure className="portrait w-full max-w-64 justify-self-start lg:max-w-none">
        <div {...tiltHandlers} className="tilt overflow-hidden rounded-[2rem] border border-line bg-white">
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={525}
            height={720}
            fetchPriority="high"
            className="aspect-[4/5] w-full object-cover object-top"
          />
        </div>
        <figcaption className="mt-4 flex items-center gap-2.5 font-medium">
          <span className="relative flex size-2.5" aria-hidden>
            <span className="absolute size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
            <span className="relative size-full rounded-full bg-emerald-500" />
          </span>
          Open to opportunities
        </figcaption>
      </figure>
    </section>
  );
}
