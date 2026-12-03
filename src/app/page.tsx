import { ConnectSection } from "@/components/ConnectSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import {
  COLLABORATIONS,
  CREDENTIALS,
  FOCUS_AREAS,
  SITE_CONFIG,
} from "@/data/portfolio";

export default function HomePage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    jobTitle: SITE_CONFIG.role,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.siteUrl,
    sameAs: [SITE_CONFIG.githubUrl, SITE_CONFIG.linkedinUrl],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <div className="hero-band" id="top">
        <div className="hero-media" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-backdrop.svg"
            alt=""
            className="hero-backdrop-img"
          />
        </div>

        <div className="wrap hero-stage">
          <div className="hero-portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/profile-cutout.png"
              alt="Vyron Mino"
              width={527}
              height={753}
            />
          </div>

          <div className="hero">
            <p className="hero-kicker">
              {SITE_CONFIG.name} · {SITE_CONFIG.role}
            </p>

            <h1 className="hero-title">
              <span className="hero-line-sans">Resilient systems.</span>
              <span className="hero-line-serif">Offensive precision.</span>
            </h1>

            <p className="lead">{SITE_CONFIG.lead}</p>

            <div className="hero-actions">
              <a className="btn primary" href="#work">
                View projects
              </a>
              <a
                className="text-link"
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                className="text-link"
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>

            <p className="building-note">
              Currently building{" "}
              <a
                href={SITE_CONFIG.currentBuild.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {SITE_CONFIG.currentBuild.name}
              </a>
              , {SITE_CONFIG.currentBuild.description}
            </p>
          </div>
        </div>
      </div>

      <div className="wrap">
        <ProjectsSection />

        <section
          id="background"
          className="section-band"
          aria-labelledby="background-heading"
        >
          <p className="section-kicker">Capabilities &amp; track record</p>
          <h2 id="background-heading">Background</h2>

          <div className="background-stack">
            <div>
              <h3 className="subhead">Engineering &amp; security focus</h3>
              <div className="editorial-grid">
                {FOCUS_AREAS.map((area) => (
                  <div key={area.id} className="editorial-item">
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="subhead">Verified credentials</h3>
              <table className="certs">
                <tbody>
                  {CREDENTIALS.map((row) => (
                    <tr key={row.area}>
                      <th scope="row">{row.area}</th>
                      <td>{row.evidence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <h3 className="subhead">Collaboration areas</h3>
              <div className="editorial-grid">
                {COLLABORATIONS.map((item) => (
                  <div key={item.id} className="editorial-item">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ConnectSection />
      </div>
    </>
  );
}
