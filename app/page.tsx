import Image from 'next/image';
import StarField from '@/app/StarField';
import CopyEmail from '@/app/CopyEmail';
import { getHome, getProjects, getExperience, getWriting, formatDate, formatRange } from '@/lib/content';

export default function Page() {
  const home = getHome();
  const projects = getProjects();
  const experience = getExperience();
  const writing = getWriting();
  const { email, linkedin, github, instagram } = home.links;

  return (
    <>
      <div className="hero-band">
        <StarField />
        <div className="col">
          <div className="mark" aria-hidden="true">RI</div>
          <header className="hero">
            <h1>{home.name}</h1>
            <p>{home.tagline}</p>
            <ul className="links">
              {email && <li><CopyEmail email={email} /></li>}
              {linkedin && <li><a href={linkedin}>LinkedIn</a></li>}
              {github && <li><a href={github}>GitHub</a></li>}
              {instagram && <li><a href={instagram}>Instagram</a></li>}
            </ul>
          </header>
        </div>
      </div>

      <main className="col">
        {projects.length > 0 && (
          <section aria-labelledby="projects">
            <h2 id="projects">Projects</h2>
            <ul className="projects">
              {projects.map((p) => (
                <li key={p.href}>
                  <a className="card" href={p.href} target="_blank" rel="noopener noreferrer">
                    <h3>{p.title}</h3>
                    <p>{p.blurb}</p>
                    {p.result && <p className="result">{p.result}</p>}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {experience.length > 0 && (
          <section aria-labelledby="experience">
            <h2 id="experience">Experience</h2>
            <ul className="exp">
              {experience.map((e) => {
                const range = formatRange(e.start, e.end);
                return (
                  <li key={`${e.org}-${e.title}`}>
                    {range && <p className="meta">{range}</p>}
                    <h3>{e.title}</h3>
                    <p className="org">{e.org}</p>
                    {e.body.length > 0 && (
                      <div className="detail">
                        {e.body.map((para, i) => <p key={i}>{para}</p>)}
                      </div>
                    )}
                    {e.photos.length > 0 && (
                      <div className="photos">
                        {e.photos.map((src) => (
                          <div className="photo" key={src}>
                            <Image src={`/experience/${src}`} alt={e.alt ?? ''} fill sizes="(max-width: 44rem) 100vw, 22rem" />
                          </div>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {writing.length > 0 && (
          <section aria-labelledby="writing">
            <h2 id="writing">Writing</h2>
            <ul className="writing">
              {writing.map((w) => {
                const sub = [w.venue, w.status].filter(Boolean).join(', ');
                return (
                  <li key={w.href}>
                    <a href={w.href} target="_blank" rel="noopener noreferrer">
                      <span className="meta">{formatDate(w.date)}</span>
                      <span className="title">{w.title}</span>
                      {sub && <span className="meta sub">{sub}</span>}
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </main>

      {home.footer && (
        <footer className="col site-footer">
          <p>{home.footer}</p>
        </footer>
      )}
    </>
  );
}
