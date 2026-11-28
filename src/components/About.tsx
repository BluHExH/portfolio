import { useInView } from '../hooks/useInView'

export default function About() {
  const { ref, inView } = useInView(0.12)
  const vis = inView ? ' visible' : ''

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <p className={'section-label reveal' + vis}>About</p>
        <h2 className={'section-title reveal reveal-delay-1' + vis}>
          Engineer first.
          <br />
          Designer when it matters.
        </h2>
        <div className={'ab-grid reveal reveal-delay-2' + vis}>
          <div className="ab-copy">
            <p>
              I go by <strong>BluHExH</strong>. Based in Bangladesh. I build full-stack web products
              and security tooling with the same standard: if it is not production-ready, it is not done.
            </p>
            <p>
              Interfaces that feel intentional — tournament platforms, design systems, dashboards,
              and complex flows that survive real users.
            </p>
            <p>Architecture, polish, and ownership. Not slide decks.</p>
            <div className="ab-actions">
              <a href="#contact" className="btn btn-primary">Start a project</a>
              <a href="https://github.com/BluHExH" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">GitHub</a>
            </div>
          </div>
          <div className="ab-side">
            <div className="ab-stat">
              <div className="ab-n">78+</div>
              <div className="ab-l">Public repositories</div>
            </div>
            <div className="ab-stat">
              <div className="ab-n">EN / BN</div>
              <div className="ab-l">Bilingual product experience</div>
            </div>
            <div className="ab-note">
              <strong>Currently</strong>
              <span>Production web products, tournament platforms, design systems, local-first AI tools.</span>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .ab-grid{margin-top:36px;display:grid;grid-template-columns:1.15fr .85fr;gap:28px;align-items:start}
        .ab-copy p{color:var(--text-secondary);margin-bottom:16px;font-size:16px;line-height:1.8}
        .ab-copy strong{color:var(--text);font-weight:650}
        .ab-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
        .ab-side{display:flex;flex-direction:column;gap:12px}
        .ab-stat{padding:22px;border-radius:18px;background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.015));border:1px solid rgba(255,255,255,.07)}
        .ab-n{font-size:30px;font-weight:800;letter-spacing:-.03em;background:linear-gradient(135deg,#FF5A1F,#FF9A5C);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:4px}
        .ab-l{font-size:13px;color:var(--text-muted)}
        .ab-note{padding:18px 20px;border-radius:18px;border:1px solid rgba(255,90,31,.28);background:linear-gradient(135deg,rgba(255,90,31,.1),rgba(139,92,246,.06));display:flex;flex-direction:column;gap:6px}
        .ab-note strong{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#FF5A1F}
        .ab-note span{font-size:13.5px;line-height:1.6;color:var(--text-secondary)}
        @media (max-width:800px){.ab-grid{grid-template-columns:1fr}}
      `}</style>
    </section>
  )
}
