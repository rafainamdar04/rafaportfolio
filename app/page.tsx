import Image from 'next/image';
import { getHome, getProjects, getExperience, getWriting, formatDate, formatRange } from '@/lib/content';

export default function Page() {
  const home = getHome();
  const projects = getProjects();
  const experience = getExperience();
  const writing = getWriting();
  const { email, linkedin, github, resume } = home.links;

  return (
    <div className="page">
      <div className="mark" aria-hidden="true">RI</div>

      <main>
        <header className="hero">
          <h1>{home.name}</h1>
          <p>{home.does}</p>
          <p className="wants">{home.wants}</p>
          <ul className="links">
            {email && <li><a href={`mailto:${email}`}>{email}</a></li>}
            {linkedin && <li><a href={linkedin}>LinkedIn</a></li>}
            {github && <li><a href={github}>GitHub</a></li>}
            {resume && <li><a href={resume}>Résumé</a></li>}
          </ul>
        </header>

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
    </div>
  );
}
