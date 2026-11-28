import { useInView } from '../hooks/useInView'

const items = [
  { k: '01', title: 'Multi-surface product UI', desc: 'Dashboards, registration funnels, admin panels, and public marketing — one coherent system with shared tokens and motion.', stack: ['React', 'Next.js', 'Design tokens', 'Motion'], wide: true },
  { k: '02', title: 'Tournament platforms', desc: 'ffbd-tournaments: bilingual Free Fire platform with brackets, flows, and production deploys on Vercel.', stack: ['EN/BN', 'Tailwind', 'Vercel'], wide: false },
  { k: '03', title: 'Design systems', desc: 'Component libraries, spacing scales, and documentation so teams stop reinventing buttons.', stack: ['Tokens', 'Docs', 'A11y'], wide: false },
  { k: '04', title: 'Realtime & data', desc: 'Live feeds, status boards, and edge-cached APIs that stay fast under load.', stack: ['Edge', 'Postgres', 'Websockets'], wide: false },
  { k: '05', title: 'Full delivery loop', desc: 'Repo → CI → preview → production. Observability, rollbacks, and zero-ceremony deploys.', stack: ['GitHub Actions', 'Vercel', 'Monitoring'], wide: true },
  { k: '06', title: 'Security tooling', desc: 'Local AI scanners, OSINT helpers, Termux-first workflows — when the product needs a hard edge.', stack: ['Python', 'Ollama', 'CLI'], wide: false },
]

const process = [
  { t: 'Discover', d: 'Goals, constraints, users, success metrics' },
  { t: 'Architect', d: 'IA, data model, component map, risks' },
  { t: 'Build', d: 'UI + API in tight loops with previews' },
  { t: 'Harden', d: 'Perf, a11y, edge cases, observability' },
  { t: 'Ship', d: 'Production deploy, handoff, iterate' },
]

export default function Capabilities() {
  const { ref, inView } = useInView(0.08)
  const vis = inView ? ' visible' : ''

  return (
    <section id="work" className="section cap" ref={ref}>
      <div className="container">
        <div className={'cap-head reveal' + vis}>
          <div>
            <p className="section-label">Capability matrix</p>
            <h2 className="section-title">
              Not templates.
              <br />
              <span className="cap-grad">Engineered product surfaces.</span>
            </h2>
          </div>
          <p className="section-desc">
            Clients come for interfaces that feel expensive and systems that survive real traffic —
            bilingual platforms, admin complexity, and ship discipline.
          </p>
        </div>

        <div className={'cap-grid stagger' + vis}>
          {items.map((item) => (
            <article key={item.k} className={'cap-card' + (item.wide ? ' wide' : '')}>
              <div className="cap-top">
                <span className="cap-k">{item.k}</span>
                <div className="cap-tags">
                  {item.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <div className="cap-line" />
            </article>
          ))}
        </div>

        <div className={'cap-process reveal reveal-delay-2' + vis}>
          <div className="cap-process-label">Engagement model</div>
          <div className="cap-steps">
            {process.map((p, i) => (
              <div key={p.t} className="cap-step">
                <span className="cap-step-n">0{i + 1}</span>
                <strong>{p.t}</strong>
                <em>{p.d}</em>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{css}</style>
    </section>
  )
}

const css = `
.cap-head { display: grid; grid-template-columns: 1.2fr .8fr; gap: 28px; align-items: end; margin-bottom: 40px; }
.cap-grad { background: linear-gradient(120deg, #FF5A1F, #FF9A5C 40%, #A78BFA); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.cap-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 12px; }
.cap-card { grid-column: span 4; position: relative; padding: 24px; border-radius: 18px; background: linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.015)); border: 1px solid rgba(255,255,255,.07); overflow: hidden; transition: transform .25s cubic-bezier(.22,1,.36,1), border-color .25s, box-shadow .25s; min-height: 210px; display: flex; flex-direction: column; }
.cap-card.wide { grid-column: span 8; }
.cap-card:hover { transform: translateY(-4px); border-color: rgba(255,90,31,.35); box-shadow: 0 24px 60px rgba(0,0,0,.45), 0 0 50px rgba(255,90,31,.08); }
.cap-card::before { content: ""; position: absolute; inset: 0; background: radial-gradient(600px 200px at 0% 0%, rgba(255,90,31,.1), transparent 60%); opacity: 0; transition: opacity .3s; pointer-events: none; }
.cap-card:hover::before { opacity: 1; }
.cap-top { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 16px; align-items: flex-start; }
.cap-k { font-family: var(--mono); font-size: 12px; font-weight: 700; color: #FF5A1F; background: rgba(255,90,31,.12); width: 34px; height: 34px; display: grid; place-items: center; border-radius: 10px; }
.cap-tags { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; }
.cap-tags span { font-size: 10.5px; font-weight: 650; color: #A8A8A6; padding: 4px 9px; border-radius: 999px; border: 1px solid rgba(255,255,255,.08); background: rgba(0,0,0,.2); }
.cap-card h3 { font-size: 19px; font-weight: 750; letter-spacing: -0.02em; margin-bottom: 8px; color: #F5F5F3; }
.cap-card p { font-size: 14px; line-height: 1.65; color: #9A9A98; margin: 0; flex: 1; }
.cap-line { margin-top: 18px; height: 2px; width: 40px; background: linear-gradient(90deg, #FF5A1F, transparent); border-radius: 2px; }
.cap-process { margin-top: 36px; padding: 22px; border-radius: 18px; border: 1px solid rgba(255,255,255,.07); background: rgba(255,255,255,.02); }
.cap-process-label { font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #FF5A1F; margin-bottom: 16px; }
.cap-steps { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
.cap-step { position: relative; padding: 14px 12px; border-radius: 12px; background: rgba(0,0,0,.25); border: 1px solid rgba(255,255,255,.05); }
.cap-step-n { display: block; font-family: var(--mono); font-size: 11px; color: #FF5A1F; margin-bottom: 6px; }
.cap-step strong { display: block; font-size: 14px; margin-bottom: 4px; color: #F0F0EE; }
.cap-step em { font-style: normal; font-size: 12px; color: #7A7A78; line-height: 1.45; }
@media (max-width: 960px) { .cap-head { grid-template-columns: 1fr; } .cap-card, .cap-card.wide { grid-column: span 12; min-height: auto; } .cap-steps { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .cap-steps { grid-template-columns: 1fr; } }
`
