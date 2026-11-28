import { useInView } from '../hooks/useInView'

const css = `
.about-grid {
  margin-top: 36px;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 28px;
  align-items: start;
}
.about-copy p {
  color: var(--text-secondary);
  margin-bottom: 16px;
  font-size: 16.5px;
  line-height: 1.8;
}
.about-copy strong { color: var(--text); font-weight: 600; }
.about-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 28px; }
.about-side {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.about-stat {
  padding: 20px 22px;
  border-radius: 16px;
  background: rgba(20,20,26,.75);
  border: 1px solid rgba(255,255,255,.07);
  backdrop-filter: blur(12px);
}
.about-stat-n {
  font-size: 28px; font-weight: 800; letter-spacing: -0.03em;
  background: linear-gradient(135deg,#FF5A1F,#FF9A5C);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  margin-bottom: 4px;
}
.about-stat-l { font-size: 13px; color: var(--text-muted); }
.about-note {
  padding: 18px 20px;
  border-radius: 16px;
  border: 1px solid rgba(255,90,31,.25);
  background: linear-gradient(135deg, rgba(255,90,31,.08), rgba(167,139,250,.05));
  font-size: 14px;
  line-height: 1.65;
  color: var(--text-secondary);
}
.about-note strong { color: var(--text); }
@media (max-width: 800px) {
  .about-grid { grid-template-columns: 1fr; }
}
`

export default function About() {
  const { ref, inView } = useInView(0.12)
  const vis = inView ? ' visible' : ''

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <p className={'section-label reveal' + vis}>About</p>
        <h2 className={'section-title reveal reveal-delay-1' + vis}>
          Engineer first. Designer when it matters.
        </h2>
        <div className={'about-grid reveal reveal-delay-2' + vis}>
          <div className="about-copy">
            <p>
              I go by <strong>BluHExH</strong>. Based in Bangladesh. I build full-stack web products
              and security tooling with the same standard: if it is not production-ready, it is not done.
            </p>
            <p>
              Clients hire me for interfaces that feel intentional — tournament platforms, design
              systems, dashboards, and complex flows that survive real users. I also ship open-source
              security tools because understanding systems is part of how I design better software.
            </p>
            <p>
              You get architecture, polish, and ownership. Not slide decks. Not half-finished MVPs.
            </p>
            <div className="about-actions">
              <a href="#contact" className="btn btn-primary">
                Start a project
              </a>
              <a
                href="https://github.com/BluHExH"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="about-side">
            <div className="about-stat">
              <div className="about-stat-n">78+</div>
              <div className="about-stat-l">Public repositories shipped</div>
            </div>
            <div className="about-stat">
              <div className="about-stat-n">EN / BN</div>
              <div className="about-stat-l">Bilingual product experience</div>
            </div>
            <div className="about-note">
              <strong>Currently:</strong> production web products, Free Fire tournament platforms,
              design systems, and local-first AI security tooling.
            </div>
          </div>
        </div>
      </div>
      <style>{css}</style>
    </section>
  )
}
