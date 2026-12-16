const projects = [
  {
    number: "01",
    name: "Owais Cafe",
    category: "Cafe · Hospitality",
    description:
      "A warm, welcoming online home for a neighborhood cafe and its menu.",
    url: "https://mittechandsolutions-crypto.github.io/Owais-Cafe/",
    theme: "cafe",
    mark: "OC",
    previewTitle: "Good coffee. Good company.",
    previewLabel: "YOUR NEIGHBORHOOD CAFE",
  },
  {
    number: "02",
    name: "Raja Electrician & Solar",
    category: "Electrical · Solar",
    description:
      "A clear, trustworthy service website for electrical and solar solutions.",
    url: "https://rajab-electrician-solar-installatio.vercel.app/",
    theme: "solar",
    mark: "RS",
    previewTitle: "Powering a brighter future.",
    previewLabel: "ELECTRICAL & SOLAR SERVICES",
  },
  {
    number: "03",
    name: "Fine Dine Restaurant",
    category: "Restaurant · Hospitality",
    description:
      "An elegant restaurant experience that brings the atmosphere to the screen.",
    url: "https://fine-dine-restaurant-three.vercel.app/",
    theme: "dining",
    mark: "FD",
    previewTitle: "An evening worth savoring.",
    previewLabel: "A MODERN DINING EXPERIENCE",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="arrow-icon"
    >
      <path
        d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Owais, home">
          owais<span>.</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" />
              WEB DEVELOPER &amp; DIGITAL CREATIVE
            </p>
            <h1>
              Websites with
              <br />
              <span>purpose.</span> Built to
              <br />
              make an impression.
            </h1>
            <p className="hero-description">
              I create thoughtful, modern websites that help businesses show up
              with confidence and connect with the people who matter.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                Explore my work <ArrowIcon />
              </a>
              <a className="text-link" href="#contact">
                Get in touch <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="hero-note" aria-label="Portfolio introduction">
            <div className="note-orbit">
              <span className="orbit-center">O.</span>
              <span className="orbit-dot orbit-dot-one" />
              <span className="orbit-dot orbit-dot-two" />
            </div>
            <p>
              Independent by nature.
              <br />
              Intentional by design.
            </p>
            <span className="note-index">PORTFOLIO — 2026</span>
          </div>
          <span className="hero-index" aria-hidden="true">
            01 / 03
          </span>
        </section>

        <section className="work-section section-shell" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A FEW RECENT PROJECTS</p>
              <h2>
                Selected <span>work</span>
              </h2>
            </div>
            <p className="section-aside">
              Different businesses.
              <br />
              The same care in every detail.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <a
                  className={`project-preview ${project.theme}`}
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${project.name} website`}
                >
                  <div className="preview-topline">
                    <span className="preview-mark">{project.mark}</span>
                    <span className="preview-menu" aria-hidden="true">
                      <i />
                      <i />
                    </span>
                  </div>
                  <div className="preview-copy">
                    <span>{project.previewLabel}</span>
                    <strong>{project.previewTitle}</strong>
                    <span className="preview-cta">
                      DISCOVER MORE <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                  <span className="preview-number">{project.number}</span>
                </a>

                <div className="project-info">
                  <div>
                    <p className="project-category">{project.category}</p>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                  </div>
                  <a
                    className="project-link"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit ${project.name} live website`}
                  >
                    <ArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section section-shell" id="about">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <div className="about-content">
            <h2>
              Good design is more than how it looks. It&apos;s how it <span>feels.</span>
            </h2>
            <div className="about-copy">
              <p>
                I build clean, responsive web experiences with a focus on
                clarity, personality, and the details people remember. From a
                first impression to the final click, every part of a website
                should feel considered.
              </p>
              <a
                className="text-link"
                href="https://github.com/mittechandsolutions-crypto"
                target="_blank"
                rel="noreferrer"
              >
                More on GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div>
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
            <h2>
              Let&apos;s make
              <br />
              something <span>great.</span>
            </h2>
          </div>
          <a
            className="button button-light"
            href="https://github.com/mittechandsolutions-crypto"
            target="_blank"
            rel="noreferrer"
          >
            Find me on GitHub <ArrowIcon />
          </a>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <a className="wordmark" href="#home" aria-label="Owais, back to top">
          owais<span>.</span>
        </a>
        <p>Thoughtfully made on the web.</p>
        <a
          href="https://github.com/mittechandsolutions-crypto"
          target="_blank"
          rel="noreferrer"
        >
          GITHUB <span aria-hidden="true">↗</span>
        </a>
      </footer>
    </>
  );
}
