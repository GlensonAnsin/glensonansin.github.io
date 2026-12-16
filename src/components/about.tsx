import { profile, skills } from '../data/personal-information';

export function About() {
  const [lead, ...rest] = profile.about;

  return (
    <>
      <section id="about" className="border-t border-line py-20 sm:py-28">
        <div className="shell grid gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
          <h2 className="section-title reveal">About</h2>
          <div className="reveal max-w-2xl">
            <p className="text-2xl leading-snug">{lead}</p>
            {rest.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-lg text-muted">
                {paragraph}
              </p>
            ))}
            <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
              <div>
                <dt className="text-muted">University</dt>
                <dd className="mt-1 font-semibold">{profile.university}</dd>
              </div>
              <div>
                <dt className="text-muted">Based in</dt>
                <dd className="mt-1 font-semibold">{profile.location}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section id="skills" className="border-t border-line py-20 sm:py-28">
        <div className="shell grid gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
          <h2 className="section-title reveal">Skills</h2>
          <dl className="divide-y divide-line">
            {skills.map(({ group, items }) => (
              <div key={group} className="reveal grid gap-3 py-6 first:pt-0 sm:grid-cols-[11rem_1fr]">
                <dt className="pt-1 font-display text-lg font-semibold">{group}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li key={item} className="rounded-full border border-line bg-panel px-3.5 py-1.5 text-[0.95rem] transition duration-200 hover:border-accent hover:bg-accent hover:text-on-accent motion-safe:hover:-translate-y-1">
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
