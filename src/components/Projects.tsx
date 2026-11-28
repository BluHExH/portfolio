import { useInView } from '../hooks/useInView'

const projects = [
  {
    name: 'ffbd-tournaments',
    role: 'Product · Platform',
    description:
      'Bangladesh Free Fire tournament platform — bilingual EN/BN, design system, registration surfaces, production on Vercel.',
    stack: ['Next.js', 'Tailwind', 'TypeScript', 'i18n'],
    url: 'https://github.com/BluHExH/ffbd-tournaments',
    demo: 'https://ffbd-tournaments.vercel.app',
    accent: '#FF5A1F',
  },
  {
    name: 'LocalVulnAI',
    role: 'Security · AI',
    description:
      'Offline-first vulnerability scanner powered by local LLMs. Human explanations, no cloud dependency.',
    stack: ['Python', 'Ollama', 'CLI'],
    url: 'https://github.com/BluHExH/LocalVulnAI',
    accent: '#22D3EE',
  },
  {
    name: 'knitout-3d-visualizer',
    role: '3D · Web',
    description:
      'Interactive 3D knit structure viewer. Edit code, watch geometry update live.',
    stack: ['TypeScript', 'WebGL', 'Vite'],
    url: 'https://github.com/BluHExH/knitout-3d-visualizer',
    demo: 'https://knitout-3d-viz.vercel.app',
    accent: '#A78BFA',
  },
  {
    name: 'GitHub-Profile-Builder',
    role: 'SaaS · Tooling',
    description:
      'HEX Forge — AI-assisted profile and README generation platform for developers who ship fast.',
    stack: ['TypeScript', 'React', 'AI'],
    url: 'https://github.com/BluHExH/GitHub-Profile-Builder-Platform-',
    accent: '#FBBF24',
  },
  {
    name: 'HEX-Number-to-location',
    role: 'OSINT · CLI',
    description:
      'Number → location automation for research workflows. Termux-friendly, CLI-first.',
    stack: ['Python', 'OSINT'],
    url: 'https://github.com/BluHExH/HEX-Number-to-location',
    accent: '#4ADE80',
  },
  {
    name: 'ToolVerse',
    role: 'Product · Utilities',
    description:
      'Browser-local utilities suite — PDF, image, JSON, QR. Nothing uploaded. Everything in-client.',
    stack: ['Next.js', 'pdf-lib', 'Tailwind'],
    url: 'https://github.com/BluHExH/ToolVerse',
    accent: '#FB7185',
  },
]

export default function Projects() {
  const { ref, inView } = useInView(0.08)
  const vis = inView ? ' visible' : ''

  return (
    <section id="cases" className="section cases" ref={ref}>
      <div className="container">
        <div className={'cases-head reveal' + vis}>
          <div>
            <p className="section-label">Selected work</p>
            <h2 className="section-title">Case studies & builds</h2>
          </div>
          <a
            className="btn btn-secondary"
            href="https://github.com/BluHExH?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            All repositories →
          </a>
        </div>

        <div className={'cases-grid stagger' + vis}>
          {projects.map((p, idx) => (
            <article key={p.name} className="case-card">
              <div className="case-banner" style={{ background: `linear-gradient(135deg, ${p.accent}33, transparent 60%), #121216` }}>
                <span className="case-idx">{String(idx + 1).padStart(2, '0')}</span>
                <span className="case-role">{p.role}</span>
              </div>
              <div className="case-body">
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <div className="case-stack">
                  {p.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <div className="case-actions">
                  <a href={p.url} target="_blank" rel="noopener noreferrer">
                    Code →
                  </a>
                  {p.demo && (
                    <a className="live" href={p.demo} target="_blank" rel="noopener noreferrer">
                      Live demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <style>{css}</style>
    </section>
  )
}

const css = `
.cases-head { display: flex; justify-content: space-between; align-items: end; gap: 20px; flex-wrap: wrap; margin-bottom: 36px; }
.cases-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.case-card { border-radius: 18px; overflow: hidden; border: 1px solid rgba(255,255,255,.07); background: rgba(16,16,20,.8); transition: transform .25s cubic-bezier(.22,1,.36,1), border-color .25s, box-shadow .25s; display: flex; flex-direction: column; }
.case-card:hover { transform: translateY(-5px); border-color: rgba(255,255,255,.14); box-shadow: 0 28px 60px rgba(0,0,0,.5); }
.case-banner { height: 110px; padding: 16px 18px; display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid rgba(255,255,255,.05); }
.case-idx { font-family: var(--mono); font-size: 12px; font-weight: 700; color: rgba(255,255,255,.5); }
.case-role { font-size: 11px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: #F0F0EE; background: rgba(0,0,0,.35); padding: 4px 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,.08); }
.case-body { padding: 18px 18px 20px; display: flex; flex-direction: column; flex: 1; }
.case-body h3 { font-size: 18px; font-weight: 750; letter-spacing: -0.02em; margin-bottom: 8px; color: #F5F5F3; }
.case-body p { font-size: 13.5px; line-height: 1.6; color: #9A9A98; margin: 0 0 14px; flex: 1; }
.case-stack { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px; }
.case-stack span { font-size: 11px; font-weight: 600; padding: 3px 9px; border-radius: 999px; background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.07); color: #B0B0AE; }
.case-actions { display: flex; gap: 14px; align-items: center; padding-top: 12px; border-top: 1px solid rgba(255,255,255,.06); }
.case-actions a { font-size: 13px; font-weight: 700; color: #FF5A1F; }
.case-actions a.live { color: #4ADE80; border: 1px solid rgba(74,222,128,.3); padding: 2px 10px; border-radius: 999px; }
@media (max-width: 960px) { .cases-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 640px) { .cases-grid { grid-template-columns: 1fr; } }
`
