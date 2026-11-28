import { useEffect, useState } from 'react'

const words = [
  'production web apps',
  'tournament platforms',
  'design systems',
  'security tooling',
  'things that ship',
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
        if (next === full) setTimeout(() => setDel(true), 1600)
      } else {
        const next = full.slice(0, text.length - 1)
        setText(next)
        if (next === '') {
          setDel(false)
          setI((x) => (x + 1) % words.length)
        }
      }
    }, del ? 32 : 62)
    return () => clearTimeout(t)
  }, [text, del, i])

  return (
    <section className="hf-hero">
      <div className="hf-bg" />
      <div className="hf-orb hf-orb-1" />
      <div className="hf-orb hf-orb-2" />
      <div className="hf-orb hf-orb-3" />

      <div className="hf-float hf-left">
        <div className="hf-win">
          <div className="hf-win-bar">
            <span className="t red" />
            <span className="t yel" />
            <span className="t grn" />
            <span className="hf-win-name">deploy.log</span>
          </div>
          <pre className="hf-win-code">{`$ vercel --prod
✓ Built in 14.2s
✓ Edge functions ready
✓ Live · 42 regions`}</pre>
        </div>
      </div>

      <div className="hf-float hf-right">
        <div className="hf-win">
          <div className="hf-win-bar">
            <span className="t red" />
            <span className="t yel" />
            <span className="t grn" />
            <span className="hf-win-name">stack.ts</span>
          </div>
          <pre className="hf-win-code">{`const stack = {
  ui: "Next · React · motion",
  api: "Node · serverless",
  data: "Postgres · edge",
  ship: "Vercel · CI",
}`}</pre>
        </div>
      </div>

      <div className="hf-score">
        <div className="hf-score-top">
          <span className="hf-pulse" />
          <span>shipping velocity</span>
        </div>
        <div className="hf-score-mid">
          <span className="hf-score-n">78+</span>
          <span className="hf-score-pill">repos</span>
        </div>
        <div className="hf-score-bar">
          <i />
        </div>
        <p className="hf-score-note">Full-stack products, not just demos — from idea to production.</p>
      </div>

      <div className="hf-center">
        <div className="hf-badge">
          <span className="hf-badge-dot" />
          Available for client work · Bangladesh
        </div>
        <h1 className="hf-h1">
          I build
          <br />
          <span className="hf-orange">
            {text}
            <span className="hf-cursor">|</span>
          </span>
        </h1>
        <p className="hf-sub">
          BluHExH — full-stack engineer shipping complex web products, bilingual platforms,
          and production UI systems. Clean architecture. Obsessive polish. Real deployments.
        </p>
        <div className="hf-btns">
          <a className="hf-btn-primary" href="#work">
            View capability
          </a>
          <a className="hf-btn-ghost" href="#projects">
            See projects
          </a>
          <a className="hf-btn-ghost" href="#contact">
            Hire me
          </a>
        </div>
        <div className="hf-trust">
          <span>Next.js / React</span>
          <span>TypeScript</span>
          <span>Design systems</span>
          <span>Vercel · Edge</span>
        </div>
      </div>

      <div className="hf-scroll">
        <span />
      </div>

      <style>{heroCss}</style>
    </section>
  )
}

const heroCss = `
.hf-hero{position:relative;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:120px 24px 100px;overflow:hidden}
.hf-bg{position:absolute;inset:0;background:radial-gradient(ellipse 90% 55% at 50% -15%,rgba(255,90,31,.14),transparent 58%),#070708;z-index:0}
.hf-orb{position:absolute;border-radius:50%;filter:blur(80px);pointer-events:none;z-index:1}
.hf-orb-1{width:420px;height:420px;background:rgba(255,90,31,.18);top:-80px;right:10%;animation:orbA 12s ease-in-out infinite}
.hf-orb-2{width:320px;height:320px;background:rgba(167,139,250,.12);bottom:10%;left:5%;animation:orbB 14s ease-in-out infinite}
.hf-orb-3{width:240px;height:240px;background:rgba(34,211,238,.08);top:40%;left:40%;animation:orbA 16s ease-in-out infinite reverse}
@keyframes orbA{0%,100%{transform:translate(0,0)}50%{transform:translate(30px,-20px)}}
@keyframes orbB{0%,100%{transform:translate(0,0)}50%{transform:translate(-25px,25px)}}
.hf-center{position:relative;z-index:5;max-width:680px;text-align:left;margin:0 auto}
.hf-badge{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:#C8C8C6;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);padding:6px 14px;border-radius:999px;margin-bottom:22px;backdrop-filter:blur(8px)}
.hf-badge-dot{width:7px;height:7px;border-radius:50%;background:#4ADE80;box-shadow:0 0 0 0 rgba(74,222,128,.5);animation:livePulse 2s infinite}
@keyframes livePulse{0%{box-shadow:0 0 0 0 rgba(74,222,128,.45)}70%{box-shadow:0 0 0 8px rgba(74,222,128,0)}100%{box-shadow:0 0 0 0 rgba(74,222,128,0)}}
.hf-h1{font-family:Inter,system-ui,sans-serif;font-size:clamp(42px,7vw,72px);font-weight:800;letter-spacing:-.045em;line-height:1.04;color:#F5F5F3;margin:0 0 22px}
.hf-orange{background:linear-gradient(135deg,#FF5A1F,#FF9A5C);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;display:inline;min-width:2ch}
.hf-cursor{display:inline-block;color:#FF5A1F;-webkit-text-fill-color:#FF5A1F;font-weight:400;margin-left:2px;animation:hfBlink 1s step-end infinite}
@keyframes hfBlink{50%{opacity:0}}
.hf-sub{font-size:17.5px;line-height:1.75;color:#A8A8A6;max-width:520px;margin:0 0 30px}
.hf-btns{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:28px}
.hf-btn-primary{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#FF5A1F,#FF7A3D);color:#fff;font-weight:600;font-size:15px;padding:14px 24px;border-radius:12px;box-shadow:0 8px 28px rgba(255,90,31,.4),inset 0 1px 0 rgba(255,255,255,.15);transition:transform .2s,box-shadow .2s}
.hf-btn-primary:hover{transform:translateY(-2px);box-shadow:0 14px 36px rgba(255,90,31,.45)}
.hf-btn-ghost{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.03);color:#F5F5F3;font-weight:600;font-size:15px;padding:14px 22px;border-radius:12px;border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(8px);transition:border-color .15s,transform .15s,background .15s}
.hf-btn-ghost:hover{border-color:rgba(255,255,255,.22);transform:translateY(-2px);background:rgba(255,255,255,.05)}
.hf-trust{display:flex;flex-wrap:wrap;gap:8px}
.hf-trust span{font-size:12px;font-weight:600;color:#8A8A88;font-family:var(--mono),ui-monospace,monospace;padding:5px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.02)}
.hf-float{position:absolute;z-index:3;pointer-events:none}
.hf-left{left:max(12px,calc(50% - 580px));top:15%;animation:hfFloat 5.5s ease-in-out infinite}
.hf-right{right:max(12px,calc(50% - 560px));top:26%;animation:hfFloat 6.5s ease-in-out infinite reverse}
@keyframes hfFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
.hf-win{width:250px;background:rgba(16,16,20,.88);border-radius:14px;box-shadow:0 32px 70px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.07);overflow:hidden;text-align:left;backdrop-filter:blur(16px)}
.hf-win-bar{display:flex;align-items:center;gap:6px;padding:11px 13px;background:rgba(28,28,34,.95);border-bottom:1px solid rgba(255,255,255,.06)}
.hf-win-bar .t{width:10px;height:10px;border-radius:50%}
.t.red{background:#FF5F57}.t.yel{background:#FEBC2E}.t.grn{background:#28C840}
.hf-win-name{margin-left:8px;font-size:11px;color:#8A8A8A;font-family:"JetBrains Mono",ui-monospace,monospace}
.hf-win-code{margin:0;padding:15px;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:11.5px;line-height:1.75;color:#C8C8C8;white-space:pre-wrap}
.hf-score{position:absolute;z-index:3;left:max(12px,calc(50% - 540px));bottom:12%;width:230px;background:rgba(18,18,22,.9);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:18px;box-shadow:0 24px 55px rgba(0,0,0,.55);text-align:left;animation:hfFloat 7s ease-in-out infinite;backdrop-filter:blur(16px)}
.hf-score-top{display:flex;align-items:center;gap:8px;font-size:11px;color:#8A8A8A;margin-bottom:8px;font-family:"JetBrains Mono",ui-monospace,monospace;text-transform:uppercase;letter-spacing:.04em}
.hf-pulse{width:7px;height:7px;border-radius:50%;background:#4ADE80;animation:livePulse 2s infinite}
.hf-score-mid{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.hf-score-n{font-size:36px;font-weight:800;letter-spacing:-.04em;color:#F5F5F3}
.hf-score-pill{font-size:11px;font-weight:700;color:#4ADE80;background:rgba(74,222,128,.12);padding:3px 9px;border-radius:999px}
.hf-score-bar{height:5px;background:#262628;border-radius:99px;overflow:hidden;margin-bottom:12px}
.hf-score-bar i{display:block;width:82%;height:100%;background:linear-gradient(90deg,#FF5A1F,#FF9A5C);border-radius:99px}
.hf-score-note{font-size:11.5px;line-height:1.5;color:#6E6E6C;margin:0}
.hf-scroll{position:absolute;bottom:28px;left:50%;transform:translateX(-50%);z-index:5}
.hf-scroll span{display:block;width:22px;height:34px;border:2px solid rgba(255,255,255,.12);border-radius:12px;position:relative}
.hf-scroll span::after{content:"";position:absolute;top:6px;left:50%;width:3px;height:8px;margin-left:-1.5px;background:#FF5A1F;border-radius:2px;animation:hfScroll 1.6s ease-in-out infinite}
@keyframes hfScroll{0%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(12px)}}
@media (max-width:1100px){.hf-float,.hf-score{display:none}}
@media (max-width:600px){.hf-h1{font-size:clamp(36px,10vw,48px)}.hf-btns{flex-direction:column;align-items:stretch}.hf-btn-primary,.hf-btn-ghost{justify-content:center}}
`
