import { useInView } from '../hooks/useInView'

const items = [
  { k: '01', t: 'Product UI', d: 'Dashboards, funnels, admin panels — one coherent system.', s: ['React', 'Next.js'], w: true },
  { k: '02', t: 'Tournament platforms', d: 'Bilingual EN/BN Free Fire product with real flows.', s: ['i18n', 'Vercel'], w: false },
  { k: '03', t: 'Design systems', d: 'Tokens, components, docs teams can actually reuse.', s: ['Tokens', 'A11y'], w: false },
  { k: '04', t: 'Realtime & edge', d: 'Live feeds and edge APIs that stay fast under load.', s: ['Edge', 'WS'], w: false },
  { k: '05', t: 'Ship loop', d: 'Repo → preview → production. Clean deploys, no drama.', s: ['CI', 'Vercel'], w: true },
  { k: '06', t: 'Security tooling', d: 'Local AI scanners and OSINT helpers when needed.', s: ['Python', 'CLI'], w: false },
]

export default function Capabilities() {
  const { ref, inView } = useInView(0.08)
  const vis = inView ? ' visible' : ''

  return (
    <section id="work" className="section" ref={ref}>
      <div className="container">
        <div className={'cp-head reveal' + vis}>
          <div>
            <p className="section-label">Capability</p>
            <h2 className="section-title">What I build</h2>
          </div>
          <p className="section-desc">Complex product surfaces — not templates.</p>
        </div>
        <div className={'cp-grid stagger' + vis}>
          {items.map((x) => (
            <article key={x.k} className={'cp-card' + (x.w ? ' wide' : '')}>
              <div className="cp-top">
                <span className="cp-k">{x.k}</span>
                <div className="cp-s">{x.s.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </article>
          ))}
        </div>
      </div>
      <style>{`
        .cp-head{display:grid;grid-template-columns:1.2fr .8fr;gap:24px;align-items:end;margin-bottom:36px}
        .cp-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:12px}
        .cp-card{grid-column:span 4;padding:24px;border-radius:20px;background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.015));border:1px solid rgba(255,255,255,.07);min-height:190px;display:flex;flex-direction:column;transition:transform .3s cubic-bezier(.16,1,.3,1),border-color .25s,box-shadow .3s;position:relative;overflow:hidden}
        .cp-card.wide{grid-column:span 8}
        .cp-card:hover{transform:translateY(-5px);border-color:rgba(255,90,31,.35);box-shadow:0 24px 60px rgba(0,0,0,.4)}
        .cp-top{display:flex;justify-content:space-between;gap:12px;margin-bottom:16px}
        .cp-k{font-family:var(--mono);font-size:12px;font-weight:700;color:#FF5A1F;background:rgba(255,90,31,.12);width:34px;height:34px;display:grid;place-items:center;border-radius:10px}
        .cp-s{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end}
        .cp-s span{font-size:10.5px;font-weight:650;color:#A8A8A6;padding:4px 9px;border-radius:999px;border:1px solid rgba(255,255,255,.08)}
        .cp-card h3{font-size:18px;font-weight:750;letter-spacing:-.02em;margin-bottom:8px}
        .cp-card p{font-size:14px;line-height:1.6;color:#9A9A98;margin:0}
        @media (max-width:960px){.cp-head{grid-template-columns:1fr}.cp-card,.cp-card.wide{grid-column:span 12;min-height:auto}}
      `}</style>
    </section>
  )
}
