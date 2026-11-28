import { useInView } from '../hooks/useInView'

const timeline = [
  { year: 'Now', title: 'Product platforms & tools', desc: 'Tournament products, design systems, LocalVulnAI, and production UI work.' },
  { year: '2024–25', title: 'Ship in public', desc: 'Security tooling, OSINT helpers, Termux-first workflows — constraints that force better design.' },
  { year: 'Earlier', title: 'Break → learn → publish', desc: 'Small repos, real experiments. Some abandoned. Some still useful. All public on purpose.' },
]

export default function Experience() {
  const { ref, inView } = useInView(0.12)
  const vis = inView ? ' visible' : ''

  return (
    <section id="experience" className="section" ref={ref}>
      <div className="container">
        <p className={'section-label reveal' + vis}>Timeline</p>
        <h2 className={'section-title reveal reveal-delay-1' + vis}>Path so far</h2>
        <div className={'tl stagger' + vis}>
          {timeline.map((t) => (
            <div key={t.title} className="tl-item">
              <div className="tl-mark" />
              <div className="tl-card">
                <span className="tl-year">{t.year}</span>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .tl{margin-top:40px;position:relative;padding-left:28px;max-width:680px}
        .tl::before{content:"";position:absolute;left:7px;top:10px;bottom:10px;width:2px;background:linear-gradient(to bottom,#FF5A1F,rgba(255,255,255,.08));border-radius:2px}
        .tl-item{position:relative;margin-bottom:14px}
        .tl-mark{position:absolute;left:-28px;top:26px;width:12px;height:12px;border-radius:50%;background:#030304;border:3px solid #FF5A1F;box-shadow:0 0 12px rgba(255,90,31,.4)}
        .tl-card{padding:22px 24px;border-radius:18px;background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.015));border:1px solid rgba(255,255,255,.07);transition:transform .25s,border-color .25s,box-shadow .25s}
        .tl-card:hover{transform:translateX(4px);border-color:rgba(255,90,31,.3);box-shadow:0 16px 40px rgba(0,0,0,.35)}
        .tl-year{font-size:12px;font-weight:750;color:#FF5A1F;letter-spacing:.06em}
        .tl-card h3{font-size:18px;font-weight:750;margin:6px 0 8px;letter-spacing:-.02em}
        .tl-card p{color:var(--text-secondary);font-size:14px;line-height:1.65;margin:0}
      `}</style>
    </section>
  )
}
