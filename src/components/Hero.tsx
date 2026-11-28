import { useEffect, useState } from 'react'

const words = [
  'production platforms',
  'tournament systems',
  'design systems',
  'interfaces that scale',
]

export default function Hero() {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)

  useEffect(() => {
    const full = words[i]
    const t = setTimeout(() => {
      if (!del) {
        const next = full.slice(0, text.length + 1)
        setText(next)
        if (next === full) setTimeout(() => setDel(true), 1400)
      } else {
        const next = full.slice(0, text.length - 1)
        setText(next)
        if (next === '') {
          setDel(false)
          setI((x) => (x + 1) % words.length)
        }
      }
    }, del ? 26 : 52)
    return () => clearTimeout(t)
  }, [text, del, i])

  return (
    <section className="h">
      <div className="h-mesh" />
      <div className="h-ring h-r1" />
      <div className="h-ring h-r2" />
      <div className="h-ring h-r3" />

      <div className="container h-grid">
        <div className="h-copy">
          <div className="h-pill">
            <span className="h-dot" />
            Available for client work
          </div>

          <h1 className="h-title">
            <span className="h-line">I design &amp; ship</span>
            <span className="h-accent">
              {text}
              <i className="h-caret">|</i>
            </span>
          </h1>

          <p className="h-sub">
            Full-stack product UI — bilingual platforms, dashboards, and systems
            that feel expensive in production.
          </p>

          <div className="h-actions">
            <a className="h-btn h-btn-main" href="#cases">View work</a>
            <a className="h-btn h-btn-ghost" href="#contact">Start a project</a>
          </div>

          <div className="h-stats">
            <div><b>78+</b><span>Repos</span></div>
            <div><b>12+</b><span>Products</span></div>
            <div><b>EN/BN</b><span>Bilingual</span></div>
          </div>
        </div>

        <div className="h-stage">
          <div className="h-card h-card-main">
            <div className="h-card-top">
              <div className="h-dots"><i /><i /><i /></div>
              <span>product.surface</span>
              <em>LIVE</em>
            </div>
            <div className="h-card-body">
              <div className="h-kpis">
                <div className="h-kpi"><span>Events</span><strong>24</strong><small>+18%</small></div>
                <div className="h-kpi"><span>Players</span><strong>3.2k</strong><small>+9%</small></div>
                <div className="h-kpi"><span>p95</span><strong>42ms</strong><small>edge</small></div>
              </div>
              <div className="h-bars">
                {[42,58,50,72,64,80,68,90,74,94,82,98].map((v, idx) => (
                  <span key={idx} style={{ height: v + '%' }} />
                ))}
              </div>
              <div className="h-rows">
                {[['Bracket engine','Healthy'],['Payments','Healthy'],['Realtime','Watch'],['i18n EN/BN','Healthy']].map(([a,b]) => (
                  <div key={a} className="h-row">
                    <span>{a}</span>
                    <span className={b === 'Healthy' ? 'ok' : 'warn'}>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="h-float h-f1">
            <span>Deploy</span>
            <code>vercel --prod ✓</code>
          </div>
          <div className="h-float h-f2">
            <span>Stack</span>
            <div className="h-tags"><i>Next</i><i>TS</i><i>Edge</i></div>
          </div>
        </div>
      </div>

      <style>{css}</style>
    </section>
  )
}

const css = `
.h{position:relative;min-height:100vh;padding:120px 0 80px;overflow:hidden;display:flex;align-items:center}
.h-mesh{position:absolute;inset:0;background:
  radial-gradient(ellipse 80% 50% at 70% 0%,rgba(255,90,31,.16),transparent 55%),
  radial-gradient(ellipse 50% 40% at 10% 80%,rgba(139,92,246,.1),transparent 50%),
  #030304;z-index:0}
.h-ring{position:absolute;border-radius:50%;border:1px solid rgba(255,255,255,.04);pointer-events:none;z-index:0}
.h-r1{width:600px;height:600px;top:-120px;right:-80px}
.h-r2{width:420px;height:420px;top:40px;right:40px;border-color:rgba(255,90,31,.08)}
.h-r3{width:240px;height:240px;bottom:10%;left:8%;border-color:rgba(139,92,246,.1)}
.h-grid{position:relative;z-index:2;display:grid;grid-template-columns:1.05fr .95fr;gap:48px;align-items:center}
.h-pill{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);font-size:12px;color:#B8B8B6;margin-bottom:24px}
.h-dot{width:7px;height:7px;border-radius:50%;background:#4ADE80;box-shadow:0 0 0 0 rgba(74,222,128,.45);animation:p 2s infinite}
@keyframes p{0%{box-shadow:0 0 0 0 rgba(74,222,128,.45)}70%{box-shadow:0 0 0 8px transparent}}
.h-title{font-size:clamp(40px,5.6vw,68px);font-weight:800;letter-spacing:-.045em;line-height:1.05;margin:0 0 20px}
.h-line{display:block;color:#F6F6F4}
.h-accent{display:block;background:linear-gradient(115deg,#FF5A1F 0%,#FF9A5C 40%,#C4B5FD 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;min-height:1.1em}
.h-caret{display:inline;color:#FF5A1F;-webkit-text-fill-color:#FF5A1F;font-weight:400;animation:b 1s step-end infinite}
@keyframes b{50%{opacity:0}}
.h-sub{font-size:17px;line-height:1.7;color:#9A9A98;max-width:440px;margin:0 0 28px}
.h-actions{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:32px}
.h-btn{display:inline-flex;align-items:center;padding:14px 22px;border-radius:14px;font-weight:650;font-size:14.5px;transition:transform .2s,box-shadow .2s,background .15s,border-color .15s}
.h-btn-main{background:linear-gradient(135deg,#FF5A1F,#FF7A3D);color:#fff;box-shadow:0 12px 32px rgba(255,90,31,.4),inset 0 1px 0 rgba(255,255,255,.2)}
.h-btn-main:hover{transform:translateY(-2px);box-shadow:0 18px 40px rgba(255,90,31,.5)}
.h-btn-ghost{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.1);color:#F0F0EE}
.h-btn-ghost:hover{border-color:rgba(255,255,255,.22);transform:translateY(-2px)}
.h-stats{display:flex;gap:28px}
.h-stats div{display:flex;flex-direction:column}
.h-stats b{font-size:22px;font-weight:800;letter-spacing:-.03em;color:#F6F6F4}
.h-stats span{font-size:12px;color:#6A6A68;margin-top:2px}
.h-stage{position:relative;min-height:460px}
.h-card{border-radius:22px;background:rgba(12,12,16,.9);border:1px solid rgba(255,255,255,.08);box-shadow:0 40px 100px rgba(0,0,0,.65),0 0 0 1px rgba(255,255,255,.03);overflow:hidden;backdrop-filter:blur(20px)}
.h-card-top{display:flex;align-items:center;gap:8px;padding:12px 14px;background:rgba(255,255,255,.03);border-bottom:1px solid rgba(255,255,255,.05)}
.h-dots{display:flex;gap:5px}
.h-dots i{width:9px;height:9px;border-radius:50%}
.h-dots i:nth-child(1){background:#FF5F57}
.h-dots i:nth-child(2){background:#FEBC2E}
.h-dots i:nth-child(3){background:#28C840}
.h-card-top span{font-size:11px;color:#7A7A78;font-family:var(--mono);margin-left:6px}
.h-card-top em{margin-left:auto;font-style:normal;font-size:10px;font-weight:800;letter-spacing:.08em;color:#4ADE80;background:rgba(74,222,128,.12);padding:3px 8px;border-radius:6px}
.h-card-body{padding:16px}
.h-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px}
.h-kpi{padding:12px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05)}
.h-kpi span{display:block;font-size:11px;color:#7A7A78;margin-bottom:4px}
.h-kpi strong{display:block;font-size:22px;font-weight:800;letter-spacing:-.03em}
.h-kpi small{font-size:11px;color:#4ADE80}
.h-bars{display:flex;align-items:flex-end;gap:5px;height:88px;padding:8px 4px;margin-bottom:14px;border-radius:12px;background:linear-gradient(180deg,rgba(255,90,31,.07),transparent);border:1px solid rgba(255,255,255,.04)}
.h-bars span{flex:1;border-radius:4px 4px 0 0;background:linear-gradient(180deg,#FF9A5C,#FF5A1F);opacity:.9;min-height:6px}
.h-rows{border-radius:12px;border:1px solid rgba(255,255,255,.05);overflow:hidden}
.h-row{display:flex;justify-content:space-between;padding:10px 12px;font-size:12px;border-bottom:1px solid rgba(255,255,255,.04);color:#C8C8C6}
.h-row:last-child{border-bottom:0}
.h-row .ok{color:#4ADE80}
.h-row .warn{color:#FBBF24}
.h-float{position:absolute;padding:12px 14px;border-radius:14px;background:rgba(14,14,18,.92);border:1px solid rgba(255,255,255,.1);box-shadow:0 20px 50px rgba(0,0,0,.5);backdrop-filter:blur(12px);animation:f 6s ease-in-out infinite}
.h-f1{right:-6px;top:20px}
.h-f2{left:-10px;bottom:36px;animation-delay:-2.5s}
@keyframes f{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
.h-float span{display:block;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#FF5A1F;margin-bottom:6px}
.h-float code{font-family:var(--mono);font-size:12px;color:#E8E8E6}
.h-tags{display:flex;gap:6px}
.h-tags i{font-style:normal;font-size:11px;font-weight:600;padding:4px 8px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);color:#C8C8C6}
@media (max-width:960px){
  .h-grid{grid-template-columns:1fr;gap:36px}
  .h-float{display:none}
  .h-stage{min-height:auto}
}
@media (max-width:560px){
  .h{padding:108px 0 56px}
  .h-kpis{grid-template-columns:1fr}
  .h-actions{flex-direction:column}
  .h-btn{justify-content:center}
}
`
