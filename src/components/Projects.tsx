import { useInView } from '../hooks/useInView'

const projects = [
  { name: 'ffbd-tournaments', role: 'Platform', desc: 'Bilingual Free Fire tournament product — design system, registration, production on Vercel.', stack: ['Next.js', 'Tailwind', 'i18n'], url: 'https://github.com/BluHExH/ffbd-tournaments', demo: 'https://ffbd-tournaments.vercel.app', c: '#FF5A1F' },
  { name: 'LocalVulnAI', role: 'Security', desc: 'Offline vulnerability scanner with local LLMs. Human-readable findings, zero cloud.', stack: ['Python', 'Ollama'], url: 'https://github.com/BluHExH/LocalVulnAI', c: '#22D3EE' },
  { name: 'knitout-3d-visualizer', role: '3D', desc: 'Interactive 3D knit structure viewer. Code in, geometry out.', stack: ['TypeScript', 'WebGL'], url: 'https://github.com/BluHExH/knitout-3d-visualizer', demo: 'https://knitout-3d-viz.vercel.app', c: '#A78BFA' },
  { name: 'GitHub-Profile-Builder', role: 'SaaS', desc: 'HEX Forge — AI-assisted developer profile & README platform.', stack: ['React', 'AI'], url: 'https://github.com/BluHExH/GitHub-Profile-Builder-Platform-', c: '#FBBF24' },
  { name: 'HEX-Number-to-location', role: 'OSINT', desc: 'Number → location automation. CLI-first, Termux-ready.', stack: ['Python'], url: 'https://github.com/BluHExH/HEX-Number-to-location', c: '#4ADE80' },
  { name: 'ToolVerse', role: 'Utilities', desc: 'Browser-local tools — PDF, image, JSON, QR. Nothing leaves the device.', stack: ['Next.js', 'pdf-lib'], url: 'https://github.com/BluHExH/ToolVerse', c: '#FB7185' },
]

export default function Projects() {
  const { ref, inView } = useInView(0.08)
  const vis = inView ? ' visible' : ''

  return (
    <section id="cases" className="section" ref={ref}>
      <div className="container">
        <div className={'pg-head reveal' + vis}>
          <div>
            <p className="section-label">Selected work</p>
            <h2 className="section-title">Projects</h2>
          </div>
          <a className="btn btn-secondary" href="https://github.com/BluHExH?tab=repositories" target="_blank" rel="noopener noreferrer">
            All repos →
          </a>
        </div>
        <div className={'pg-grid stagger' + vis}>
          {projects.map((p, i) => (
            <article key={p.name} className="pg-card">
              <div className="pg-banner" style={{ background: `linear-gradient(145deg, ${p.c}40 0%, transparent 55%), #0E0E12` }}>
                <span className="pg-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="pg-role">{p.role}</span>
              </div>
              <div className="pg-body">
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="pg-stack">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                <div className="pg-links">
                  <a href={p.url} target="_blank" rel="noopener noreferrer">Code</a>
                  {p.demo && <a className="live" href={p.demo} target="_blank" rel="noopener noreferrer">Live</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <style>{`
        .pg-head{display:flex;justify-content:space-between;align-items:end;gap:16px;flex-wrap:wrap;margin-bottom:36px}
        .pg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
        .pg-card{border-radius:20px;overflow:hidden;border:1px solid rgba(255,255,255,.07);background:rgba(14,14,18,.85);transition:transform .3s cubic-bezier(.16,1,.3,1),border-color .25s,box-shadow .3s;display:flex;flex-direction:column}
        .pg-card:hover{transform:translateY(-6px);border-color:rgba(255,255,255,.14);box-shadow:0 30px 70px rgba(0,0,0,.5)}
        .pg-banner{height:120px;padding:16px 18px;display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px solid rgba(255,255,255,.05)}
        .pg-num{font-family:var(--mono);font-size:12px;font-weight:700;color:rgba(255,255,255,.4)}
        .pg-role{font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#F0F0EE;background:rgba(0,0,0,.4);padding:4px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.08)}
        .pg-body{padding:18px;display:flex;flex-direction:column;flex:1}
        .pg-body h3{font-size:17px;font-weight:750;letter-spacing:-.02em;margin-bottom:8px}
        .pg-body p{font-size:13.5px;line-height:1.6;color:#9A9A98;margin:0 0 14px;flex:1}
        .pg-stack{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}
        .pg-stack span{font-size:11px;font-weight:600;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);color:#B0B0AE}
        .pg-links{display:flex;gap:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,.06)}
        .pg-links a{font-size:13px;font-weight:700;color:#FF5A1F}
        .pg-links a.live{color:#4ADE80}
        @media (max-width:960px){.pg-grid{grid-template-columns:1fr 1fr}}
        @media (max-width:600px){.pg-grid{grid-template-columns:1fr}}
      `}</style>
    </section>
  )
}
