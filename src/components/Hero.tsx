import { useEffect, useState } from 'react'

const words = [
  'production platforms',
  'tournament systems',
  'design systems',
  'full-stack products',
  'interfaces that scale',
]

const metrics = [
  { n: '78+', l: 'Public repos' },
  { n: '12+', l: 'Shipped products' },
  { n: 'EN/BN', l: 'Bilingual UX' },
  { n: '24h', l: 'Avg. response' },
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
        if (next === full) setTimeout(() => setDel(true), 1500)
      } else {
        const next = full.slice(0, text.length - 1)
        setText(next)
        if (next === '') {
          setDel(false)
          setI((x) => (x + 1) % words.length)
        }
      }
    }, del ? 28 : 55)
    return () => clearTimeout(t)
  }, [text, del, i])

  return (
    <section className="hx">
      <div className="hx-bg" />
      <div className="hx-grid" />
      <div className="hx-glow hx-g1" />
      <div className="hx-glow hx-g2" />
      <div className="hx-glow hx-g3" />

      <div className="container hx-shell">
        <div className="hx-left">
          <div className="hx-status">
            <i />
            <span>Open for client projects · Remote</span>
            <em>BD timezone</em>
          </div>

          <h1 className="hx-title">
            I engineer
            <br />
            <span className="hx-grad">
              {text}
              <b className="hx-cur">|</b>
            </span>
          </h1>

          <p className="hx-lead">
            BluHExH builds production web systems — tournament platforms, multi-surface dashboards,
            design systems, and security tooling. Architecture, motion, and delivery under one roof.
          </p>

          <div className="hx-cta">
            <a className="hx-btn hx-btn-p" href="#work">
              Explore capability
              <span>→</span>
            </a>
            <a className="hx-btn hx-btn-g" href="#cases">
              Case studies
            </a>
            <a className="hx-btn hx-btn-g" href="#contact">
              Book a call
            </a>
          </div>

          <div className="hx-metrics">
            {metrics.map((m) => (
              <div key={m.l} className="hx-m">
                <strong>{m.n}</strong>
                <span>{m.l}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hx-right">
          <div className="hx-panel hx-panel-main">
            <div className="hx-panel-bar">
              <span className="d r" />
              <span className="d y" />
              <span className="d g" />
              <em>platform · overview</em>
              <i className="hx-live">LIVE</i>
            </div>
            <div className="hx-dash">
              <div className="hx-dash-row">
                <div className="hx-kpi">
                  <span>Active events</span>
                  <b>24</b>
                  <small className="up">+18% wk</small>
                </div>
                <div className="hx-kpi">
                  <span>Registrations</span>
                  <b>3.2k</b>
                  <small className="up">+9%</small>
                </div>
                <div className="hx-kpi">
                  <span>Latency</span>
                  <b>42ms</b>
                  <small>p95</small>
                </div>
              </div>
              <div className="hx-chart">
                {[40, 55, 48, 70, 62, 78, 66, 88, 72, 90, 84, 96].map((h, idx) => (
                  <span key={idx} style={{ height: h + '%' }} />
                ))}
              </div>
              <div className="hx-table">
                <div className="hx-tr head">
                  <span>Module</span>
                  <span>Status</span>
                  <span>Region</span>
                </div>
                {[
                  ['Bracket engine', 'Healthy', 'sin1'],
                  ['Payments', 'Healthy', 'iad1'],
                  ['Realtime feed', 'Degraded', 'hnd1'],
                  ['i18n EN/BN', 'Healthy', 'edge'],
                ].map((row) => (
                  <div className="hx-tr" key={row[0]}>
                    <span>{row[0]}</span>
                    <span className={row[1] === 'Healthy' ? 'ok' : 'warn'}>{row[1]}</span>
                    <span className="mono">{row[2]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="hx-float-card hx-fc1">
            <span className="hx-fc-label">Deploy</span>
            <code>vercel --prod ✓</code>
            <em>14.2s · 42 regions</em>
          </div>
          <div className="hx-float-card hx-fc2">
            <span className="hx-fc-label">Stack</span>
            <div className="hx-chips">
              <i>Next</i>
              <i>TS</i>
              <i>Edge</i>
              <i>Postgres</i>
            </div>
          </div>
        </div>
      </div>

      <style>{css}</style>
    </section>
  )
}

const css = `
.hx{position:relative;min-height:100vh;padding:110px 0 70px;overflow:hidden;display:flex;align-items:center}
.hx-bg{position:absolute;inset:0;background:#050506;z-index:0}
.hx-grid{position:absolute;inset:0;z-index:0;background-image:linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);background-size:56px 56px;mask-image:radial-gradient(ellipse 80% 70% at 50% 40%,#000 20%,transparent 75%)}
.hx-glow{position:absolute;border-radius:50%;filter:blur(90px);pointer-events:none;z-index:0}
.hx-g1{width:520px;height:520px;background:rgba(255,90,31,.2);top:-120px;right:5%}
.hx-g2{width:380px;height:380px;background:rgba(124,58,237,.14);bottom:0;left:-60px}
.hx-g3{width:280px;height:280px;background:rgba(34,211,238,.08);top:40%;left:40%}
.hx-shell{position:relative;z-index:2;display:grid;grid-template-columns:1.05fr .95fr;gap:40px;align-items:center}
.hx-status{display:inline-flex;align-items:center;gap:10px;padding:7px 14px;border-radius:999px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);font-size:12px;color:#B8B8B6;margin-bottom:22px}
.hx-status i{width:8px;height:8px;border-radius:50%;background:#4ADE80;box-shadow:0 0 0 0 rgba(74,222,128,.5);animation:pulse 2s infinite}
.hx-status em{font-style:normal;color:#6E6E6C;margin-left:4px;padding-left:10px;border-left:1px solid rgba(255,255,255,.1)}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(74,222,128,.5)}70%{box-shadow:0 0 0 9px transparent}100%{box-shadow:0 0 0 0 transparent}}
.hx-title{font-size:clamp(40px,5.4vw,64px);font-weight:800;letter-spacing:-.045em;line-height:1.05;margin:0 0 18px;color:#F7F7F5}
.hx-grad{background:linear-gradient(120deg,#FF5A1F 0%,#FF9A5C 45%,#C4B5FD 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hx-cur{display:inline-block;color:#FF5A1F;-webkit-text-fill-color:#FF5A1F;font-weight:400;animation:blink 1s step-end infinite}
@keyframes blink{50%{opacity:0}}
.hx-lead{font-size:16.5px;line-height:1.75;color:#A3A3A1;max-width:500px;margin:0 0 26px}
.hx-cta{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:28px}
.hx-btn{display:inline-flex;align-items:center;gap:8px;padding:13px 20px;border-radius:12px;font-weight:650;font-size:14.5px;transition:transform .2s,box-shadow .2s,background .15s,border-color .15s}
.hx-btn-p{background:linear-gradient(135deg,#FF5A1F,#FF7A3D);color:#fff;box-shadow:0 10px 30px rgba(255,90,31,.4),inset 0 1px 0 rgba(255,255,255,.18)}
.hx-btn-p:hover{transform:translateY(-2px);box-shadow:0 16px 40px rgba(255,90,31,.5)}
.hx-btn-g{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.1);color:#F0F0EE}
.hx-btn-g:hover{border-color:rgba(255,255,255,.22);transform:translateY(-2px);background:rgba(255,255,255,.05)}
.hx-metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:520px}
.hx-m{padding:12px 10px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06)}
.hx-m strong{display:block;font-size:18px;font-weight:800;letter-spacing:-.03em;color:#F5F5F3;margin-bottom:2px}
.hx-m span{font-size:11px;color:#6E6E6C}
.hx-right{position:relative;min-height:480px}
.hx-panel{border-radius:18px;background:rgba(14,14,18,.92);border:1px solid rgba(255,255,255,.08);box-shadow:0 40px 100px rgba(0,0,0,.65),0 0 0 1px rgba(255,255,255,.04);overflow:hidden;backdrop-filter:blur(20px)}
.hx-panel-bar{display:flex;align-items:center;gap:7px;padding:12px 14px;background:rgba(255,255,255,.03);border-bottom:1px solid rgba(255,255,255,.06)}
.hx-panel-bar .d{width:10px;height:10px;border-radius:50%}
.d.r{background:#FF5F57}.d.y{background:#FEBC2E}.d.g{background:#28C840}
.hx-panel-bar em{font-style:normal;font-size:11px;color:#7A7A78;margin-left:8px;font-family:var(--mono)}
.hx-live{margin-left:auto;font-style:normal;font-size:10px;font-weight:800;letter-spacing:.08em;color:#4ADE80;background:rgba(74,222,128,.12);padding:3px 8px;border-radius:6px}
.hx-dash{padding:16px}
.hx-dash-row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px}
.hx-kpi{padding:12px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05)}
.hx-kpi span{display:block;font-size:11px;color:#7A7A78;margin-bottom:4px}
.hx-kpi b{display:block;font-size:22px;font-weight:800;letter-spacing:-.03em;color:#F5F5F3}
.hx-kpi small{font-size:11px;color:#6E6E6C}
.hx-kpi small.up{color:#4ADE80}
.hx-chart{display:flex;align-items:flex-end;gap:6px;height:90px;padding:10px 4px 4px;margin-bottom:14px;border-radius:12px;background:linear-gradient(180deg,rgba(255,90,31,.06),transparent);border:1px solid rgba(255,255,255,.04)}
.hx-chart span{flex:1;border-radius:4px 4px 0 0;background:linear-gradient(180deg,#FF8A4C,#FF5A1F);opacity:.85;min-height:8px}
.hx-table{border-radius:12px;border:1px solid rgba(255,255,255,.05);overflow:hidden}
.hx-tr{display:grid;grid-template-columns:1.4fr 1fr .7fr;gap:8px;padding:9px 12px;font-size:12px;border-bottom:1px solid rgba(255,255,255,.04);color:#C8C8C6}
.hx-tr:last-child{border-bottom:none}
.hx-tr.head{background:rgba(255,255,255,.03);color:#7A7A78;font-size:11px;text-transform:uppercase;letter-spacing:.04em}
.hx-tr .ok{color:#4ADE80}
.hx-tr .warn{color:#FBBF24}
.hx-tr .mono{font-family:var(--mono);color:#8A8A88}
.hx-float-card{position:absolute;padding:12px 14px;border-radius:14px;background:rgba(16,16,20,.92);border:1px solid rgba(255,255,255,.1);box-shadow:0 20px 50px rgba(0,0,0,.5);backdrop-filter:blur(12px);animation:floaty 6s ease-in-out infinite}
.hx-fc1{right:-8px;top:18px;animation-delay:-1s}
.hx-fc2{left:-12px;bottom:30px;animation-delay:-3s}
@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
.hx-fc-label{display:block;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#FF5A1F;margin-bottom:6px}
.hx-float-card code{display:block;font-family:var(--mono);font-size:12px;color:#E8E8E6;margin-bottom:4px}
.hx-float-card em{font-style:normal;font-size:11px;color:#6E6E6C}
.hx-chips{display:flex;flex-wrap:wrap;gap:6px}
.hx-chips i{font-style:normal;font-size:11px;font-weight:600;padding:4px 8px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);color:#C8C8C6}
@media (max-width:980px){
  .hx-shell{grid-template-columns:1fr;gap:32px}
  .hx-right{min-height:auto}
  .hx-float-card{display:none}
  .hx-metrics{grid-template-columns:repeat(2,1fr)}
}
@media (max-width:560px){
  .hx{padding:100px 0 50px}
  .hx-dash-row{grid-template-columns:1fr}
  .hx-cta{flex-direction:column}
  .hx-btn{justify-content:center}
}
`
