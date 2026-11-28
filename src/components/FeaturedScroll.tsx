import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    name: 'ffbd-tournaments',
    tag: 'platform',
    language: 'TypeScript',
    description: 'Bilingual Free Fire tournament product — design system, registration surfaces, production on Vercel.',
    points: ['Next.js + Tailwind bilingual UI', 'Live product', 'Built for BD Free Fire community'],
    url: 'https://github.com/BluHExH/ffbd-tournaments',
    demo: 'https://ffbd-tournaments.vercel.app',
    c: '#FF5A1F',
  },
  {
    name: 'LocalVulnAI',
    tag: 'security',
    language: 'Python',
    description: 'Offline scanner with local LLMs. Human explanations, no cloud bill.',
    points: ['Runs on low-end hardware', 'No code leaves the machine', 'Shipped rough, improved in public'],
    url: 'https://github.com/BluHExH/LocalVulnAI',
    c: '#22D3EE',
  },
  {
    name: 'knitout-3d-visualizer',
    tag: '3D',
    language: 'TypeScript',
    description: 'Interactive 3D knit structure viewer — edit code, watch geometry update.',
    points: ['Live 3D preview', 'WebGL', 'Deployed and public'],
    url: 'https://github.com/BluHExH/knitout-3d-visualizer',
    demo: 'https://knitout-3d-viz.vercel.app',
    c: '#A78BFA',
  },
  {
    name: 'HEX-Number-to-location',
    tag: 'OSINT',
    language: 'Python',
    description: 'Number → location automation. CLI-first, Termux-friendly.',
    points: ['CLI first', 'One job done well', 'Practice tooling'],
    url: 'https://github.com/BluHExH/HEX-Number-to-location',
    c: '#4ADE80',
  },
  {
    name: 'GitHub-Profile-Builder',
    tag: 'SaaS',
    language: 'TypeScript',
    description: 'HEX Forge — AI-assisted profile and README generation.',
    points: ['AI-assisted drafts', 'Profile polish', 'Built from real friction'],
    url: 'https://github.com/BluHExH/GitHub-Profile-Builder-Platform-',
    c: '#FBBF24',
  },
]

export default function FeaturedScroll() {
  const sectionRef = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight - window.innerHeight
      if (total <= 0) return
      const scrolled = Math.min(Math.max(-rect.top, 0), total)
      const p = scrolled / total
      setProgress(p)
      setIndex(Math.min(projects.length - 1, Math.floor(p * projects.length)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const p = projects[index]

  return (
    <section id="featured" className="pin-section" ref={sectionRef}>
      <div className="pin-sticky">
        <div className="container pin-inner">
          <div className="pin-stage">
            <div className="pin-side">
              <p className="pin-label">Featured</p>
              <div className wh="pin-steps">
                {projects.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    className={'pin-step' + (i === index ? ' active' : i < index ? ' done' : '')}
                    onClick={() => {
                      const el = sectionRef.current
                      if (!el) return
                      const total = el.offsetHeight - window.innerHeight
                      window.scrollTo({ top: el.offsetTop + (i / projects.length) * total + 2, behavior: 'smooth' })
                    }}
                  >
                    <span className="pin-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="pin-step-name">{item.name}</span>
                  </button>
                ))}
              </div>
              <div className="pin-bar"><i style={{ height: progress * 100 + '%' }} /></div>
            </div>

            <div className="pin-card" key={p.name}>
              <div className="pin-glow" style={{ background: `radial-gradient(ellipse at 30% 0%, ${p.c}33, transparent 60%)` }} />
              <div className="pin-card-top">
                <span className="pin-tag" style={{ color: p.c, borderColor: p.c + '55', background: p.c + '18' }}>{p.tag}</span>
                <span className="pin-lang">{p.language}</span>
              </div>
              <h3 className="pin-name">{p.name}</h3>
              <p className="pin-desc">{p.description}</p>
              <ul className="pin-points">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="pin-actions">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">View code</a>
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Live demo</a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{css}</style>
    </section>
  )
}

const css = `
.pin-section{height:320vh;position:relative}
.pin-sticky{position:sticky;top:0;min-height:100vh;display:flex;align-items:center;padding:100px 0 60px}
.pin-inner{width:100%}
.pin-stage{display:grid;grid-template-columns:280px 1fr;gap:32px;align-items:stretch}
.pin-side{position:relative;padding-right:20px}
.pin-label{font-size:11px;font-weight:750;letter-spacing:.14em;text-transform: intercase;color:#FF5A1F;margin-bottom:18px}
.pin-steps{display:flex;flex-direction:column;gap:6px}
.pin-step{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:12px;text-align:left;color:#6A6A68;transition:background .2s,color .2s}
.pin-step.active{background:rgba(255,90,31,.1);color:#F6F6F4}
.pin-step.done{color:#A5A5A3}
.pin-num{font-family:var(--mono);font-size:11px;font-weight:700;min-width:22px}
.pin-step-name{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pin-bar{position:absolute;right:0;top:40px;bottom:8px;width:3px;background:rgba(255,255,255,.06);border-radius:99px;overflow:hidden}
.pin-bar i{display:block;width:100%;background:linear-gradient(180deg,#FF5A1F,#FF9A5C);border-radius:99px;transition:height .1s linear}
.pin-card{position:relative;padding:36px;border-radius:24px;background:rgba(12,12,16,.9);border:1px solid rgba(255,255,255,.08);box-shadow:0 40px 100px rgba(0,0,0,.5);overflow:hidden;min-height:380px;display:flex;flex-direction:column}
.pin-glow{position:absolute;inset:0;pointer-events:none}
.pin-card-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;position:relative}
.pin-tag{font-size:11px;font-weight:750;letter-spacing:.06em;text-transform:uppercase;padding:4px 12px;border-radius:999px;border:1px solid}
.pin-lang{font-size:12px;font-family:var(--mono);color:#7A7A78}
.pin-name{font-size:clamp(26px,3.5vw,36px);font-weight:800;letter-spacing:-.035em;margin-bottom:14px;position:relative}
.pin-desc{font-size:16px;line-height:1.7;color:#A5A5A3;margin:0 0 20px;max-width:520px;position:relative}
.pin-points{list-style:none;display:flex;flex-direction:column;gap:10px;margin:0 0 28px;position:relative}
.pin-points li{font-size:14px;color:#C8C8C6;padding-left:18px;position:relative}
.pin-points li::before{content:"";position:absolute;left:0;top:8px;width:6px;height:6px;border-radius:50%;background:#FF5A1F}
.pin-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:auto;position:relative}
@media (max-width:900px){
  .pin-section{height:auto}
  .pin-sticky{position:relative;min-height:auto;padding:80px 0}
  .pin-stage{grid-template-columns:1fr}
  .pin-side{display:none}
}
`
