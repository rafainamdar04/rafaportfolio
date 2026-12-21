import Image from 'next/image';
import RevealWrapper from '@/app/components/RevealWrapper';
import StarField from '@/app/components/StarField';
import CopyEmailLink from '@/app/components/CopyEmailLink';
import { getProjects, getExperiences, getPosts, urlFor, type Project, type Experience, type Post } from '@/lib/sanity';
import { formatPeriod } from '@/lib/format-period';

function formatPostDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}

// Project cards used to spell out "View project" — an icon-only CTA reads
// faster once you know the pattern, so long as the link target is still
// obvious. GitHub gets its mark; anything else (a live demo, a write-up)
// gets a generic "opens elsewhere" glyph.
function GithubIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}
function ExternalIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
    </svg>
  );
}

export default async function Home() {
  let projects: Project[] = [];
  let experiences: Experience[] = [];
  let posts: Post[] = [];
  try {
    [projects, experiences, posts] = await Promise.all([getProjects(), getExperiences(), getPosts()]);
  } catch (err) {
    console.error('[Sanity] fetch error:', err);
  }

  return (
    <RevealWrapper>
      <main>

        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section className="hero" id="top">
          <StarField />
          <div className="scrim" aria-hidden="true" />
          <div className="wrap">
            <h1 className="name hero-anim hero-anim-d1">Rafa&nbsp;Inamdar</h1>
            <p className="lede hero-anim hero-anim-d2">
              Building models and systems that support <em>decision-making</em> and <em>predictions</em>.
            </p>
            <div className="hero-links hero-anim hero-anim-d3" id="contact">
              <CopyEmailLink email="rafainamdar2@gmail.com" />
              <a className="lnk" href="https://www.linkedin.com/in/rafa-inamdar-477162247/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="lnk" href="https://github.com/rafainamdar04" target="_blank" rel="noreferrer">GitHub</a>
              <a className="lnk" href="#writing">Writing</a>
            </div>
          </div>
        </section>

        {/* ── ABOUT ────────────────────────────────────────────────── */}
        <section className="block" id="about">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="eyebrow">About</p>
              <h2 className="title">I like working through the full arc of a decision.</h2>
            </div>
            <div className="about-grid">
              <p className="about-lead reveal">
                Starting with a question, bringing the right data together, understanding the factors
                that matter, and building something that can help make a prediction or recommendation.
              </p>
              <div className="about-body reveal reveal-d1">
                <p>
                  Working with <strong>enterprise systems</strong> has given me a practical sense of how
                  data, systems, and technical decisions interact in the real world. I bring that
                  perspective into the <strong>models and web apps</strong> I build.
                </p>
                <p>
                  I like keeping busy and trying new things. I paint, cook, bake, craft, and am still
                  picking up more along the way. Good coffee and tea, preferably in generous quantities,
                  keep me fueled. Lately I&apos;ve been learning a new language. I enjoy history,
                  culture, fashion, and whatever else catches my interest. I write too, to give some
                  shape to all the things I&apos;m thinking about.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── WORK ─────────────────────────────────────────────────── */}
        <section className="block" id="work">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="eyebrow">Work</p>
              <h2 className="title">What I&apos;ve built.</h2>
            </div>

            {projects.length === 0 ? (
              <p className="empty">No projects yet — add some in Sanity Studio.</p>
            ) : (
              <div className="projects">
                {projects.map((p, i) => (
                  <article key={p.slug.current} className={`card reveal reveal-d${(i % 4) + 1}`}>
                    {p.coverImage && (
                      <div className="card-shot">
                        <Image
                          src={urlFor(p.coverImage).width(800).height(450).fit('crop').url()}
                          alt={`${p.title} screenshot`}
                          width={800}
                          height={450}
                        />
                      </div>
                    )}
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    {p.link && (
                      <div className="card-go">
                        <a
                          className="cta"
                          href={p.link}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={p.link.includes('github.com') ? `View ${p.title} source on GitHub` : `Visit ${p.title}`}
                        >
                          {p.link.includes('github.com') ? <GithubIcon /> : <ExternalIcon />}
                        </a>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── EXPERIENCE ───────────────────────────────────────────── */}
        <section className="block" id="experience">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="eyebrow">Experience</p>
              <h2 className="title">My work so far.</h2>
            </div>

            {experiences.length === 0 ? (
              <p className="empty">No experiences yet — add some in Sanity Studio.</p>
            ) : (
              <div className="timeline reveal">
                {experiences.map((e, i) => (
                  // A missing end date means the role is current — that's what
                  // fills the timeline node rather than a hard-coded index.
                  <div key={e.slug?.current ?? i} className={`row${e.endDate ? '' : ' now'}`}>
                    <span className="node" />
                    {(e.startDate || e.endDate) && (
                      <p className="when">{formatPeriod(e.startDate, e.endDate)}</p>
                    )}
                    <div className="row-head">
                      {e.coverImage && (
                        <Image
                          src={urlFor(e.coverImage).width(120).height(120).fit('crop').url()}
                          alt={`${e.company} logo`}
                          width={38}
                          height={38}
                          className="row-logo"
                        />
                      )}
                      <div>
                        <h3>{e.position}</h3>
                        <p className="org">{e.company}</p>
                      </div>
                    </div>
                    {e.description && <p className="desc">{e.description}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── WRITING ──────────────────────────────────────────────── */}
        <section className="block" id="writing">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="eyebrow">Writing</p>
              <h2 className="title">Thinking out loud.</h2>
            </div>

            {posts.length === 0 ? (
              <p className="empty">No posts yet — add some in Sanity Studio.</p>
            ) : (
              <div className="reveal">
                {posts.map((post) => (
                  <a
                    key={post.slug.current}
                    className="post"
                    href={post.mediumUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="meta">
                      {post.publishedAt ? formatPostDate(post.publishedAt) : 'Medium'}
                    </span>
                    <div>
                      <p className="headline">{post.title}</p>
                      <p className="dek">{post.excerpt}</p>
                      {post.tags && post.tags.length > 0 && (
                        <div className="tags">
                          {post.tags.map((tag) => (
                            <span key={tag} className="tag">{tag}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <span className="go">Read ↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

      </main>

      <footer>
        <div className="wrap">
          <div className="colophon reveal">
            <span>© {new Date().getFullYear()} Rafa Inamdar</span>
            <span>Next.js · Sanity</span>
          </div>
        </div>
      </footer>
    </RevealWrapper>
  );
}
