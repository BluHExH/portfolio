import { useEffect, useRef, useState } from 'react'

const FULL_TEXT = [
  'I do not explore for a tagline.',
  '',
  'I open a terminal because something is broken, slow, or unfair — and I want to see the seams.',
  '',
  'Security, for me, is literacy. If you understand a system, you stop treating it like magic and start treating it like engineering.',
  '',
  'I ship tools for cheap laptops and phones on purpose. If it only works on a $2k machine, it is not the kind of open source I care about.',
  '',
  'Local AI, Termux, small scanners, messy first versions. That is the lane.',
  '',
  'If you are reading this while scrolling: thanks for staying. Go break something carefully, then build a better version.',
].join('\n')

function playTypeSound(ctx: AudioContext) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'triangle'
  osc.frequency.value = 1100 + Math.random() * 400
  gain.gain.value = 0.018
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start()
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03)
  osc.stop(ctx.currentTime + 0.035)
}

export default function Explore() {
  const sectionRef = useRef<HTMLElement>(null)
  const audioRef = useRef<AudioContext | null>(null)
  const lastLen = useRef(0)
  const [visibleLen, setVisibleLen] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const total = el.offsetHeight - vh
      const scrolled = -rect.top
      const p = Math.min(1, Math.max(0, scrolled / Math.max(total, 1)))
      const next = Math.floor(p * FULL_TEXT.length)
      setVisibleLen(next)
      if (next !== lastLen.current) {
        const growing = next > lastLen.current
        lastLen.current = next
        if (growing && next > 0 && next % 4 === 0) {
          try {
            if (!audioRef.current) {
              audioRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
            }
            const ctx = audioRef.current
            if (ctx.state === 'suspended') ctx.resume()
            playTypeSound(ctx)
          } catch { /* ignore */ }
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const shown = FULL_TEXT.slice(0, visibleLen)

  return (
    <section id="explore" className="ex-section" ref={sectionRef}>
      <div className="ex-sticky">
        <div className="container ex-inner">
          <div className="ex-term">
            <div className="ex-bar">
              <span className="d r" /><span className="d y" /><span className="d g" />
              <em>notes / why.txt</em>
            </div>
            <pre className="ex-text">
              {shown}
              <span className="ex-caret" />
            </pre>
          </div>
        </div>
      </div>
      <style>{`
        .ex-section{position:relative;height:280vh}
        .ex-sticky{position:sticky;top:0;min-height:100vh;display:flex;align-items:center;padding:90px 0 60px}
        .ex-inner{width:100%;max-width:780px}
        .ex-term{background:rgba(12,12,16,.95);border:1px solid rgba(255,255,255,.08);border-radius:20px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.55);min-height:340px;backdrop-filter:blur(16px)}
        .ex-bar{display:flex;align-items:center;gap:7px;padding:12px 16px;background:rgba(255,255,255,.03);border-bottom:1px solid rgba(255,255,255,.06)}
        .ex-bar .d{width:10px;height:10px;border-radius:50%}
        .d.r{background:#FF5F57}.d.y{background:#FEBC2E}.d.g{background:#28C840}
        .ex-bar em{margin-left:10px;font-style:normal;font-family:var(--mono);font-size:12px;color:#7A7A78}
        .ex-text{margin:0;padding:28px 26px 32px;font-family:var(--mono);font-size:clamp(14px,1.55vw,16px);line-height:1.85;color:#DCDCD8;white-space:pre-wrap;word-break:break-word;min-height:270px}
        .ex-caret{display:inline-block;width:8px;height:1.1em;margin-left:2px;vertical-align:text-bottom;background:#FF5A1F;border-radius:1px;animation:cp 0.9s ease-in-out infinite}
        @keyframes cp{0%,100%{opacity:1}50%{opacity:.2}}
        @media (max-width:600px){.ex-section{height:240vh}.ex-text{padding:18px 16px 22px}}
      `}</style>
    </section>
  )
}
