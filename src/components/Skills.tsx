import { useInView } from '../hooks/useInView'

const groups = [
  {
    title: 'Frontend',
    accent: '#FF5A1F',
    items: [
      { name: 'React / Next.js', level: 92 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind / CSS systems', level: 88 },
      { name: 'Motion & interaction', level: 80 },
    ],
  },
  {
    title: 'Product & delivery',
    accent: '#A78BFA',
    items: [
      { name: 'Design systems', level: 86 },
      { name: 'Vercel / CI-CD', level: 88 },
      { name: 'API design', level: 82 },
      { name: 'Performance / a11y', level: 84 },
    ],
  },
  {
    title: 'Systems & security',
    accent: '#22D3EE',
    items: [
      { name: 'Python tooling', level: 90 },
      { name: 'Local AI / Ollama', level: 78 },
      { name: 'OSINT workflows', level: 82 },
      { name: 'Linux / Termux', level: 85 },
    ],
  },
]

export default function Skills() {
  const { ref, inView } = useInView(0.12)
  const vis = inView ? ' visible' : ''

  return (
    <section id="skills" className="section" ref={ref}>
      <div className="container">
        <p className={'section-label reveal' + vis}>Stack</p>
        <h2 className={'section-title reveal reveal-delay-1' + vis}>What powers the work</h2>
        <p className={'section-desc reveal reveal-delay-2' + vis}>
          Chosen for speed, clarity, and production reliability.
        </p>
        <div className={'sk-grid stagger' + vis}>
          {groups.map((g) => (
            <div key={g.title} className="sk-card">
              <div className="sk-head">
                <span className="sk-dot" style={{ background: g.accent, boxShadow: `0 0 16px ${g.accent}66` }} />
                <h3>{g.title}</h3>
              </div>
              <ul className="sk-list">
                {g.items.map((item) => (
                  <li key={item.name}>
                    <div className="sk-row">
                      <span className="sk-name">{item.name}</span>
                      <span className="sk-pct">{item.level}%</span>
                    </div>
                    <div className="sk-bar">
                      <i
                        style={{
                          width: inView ? item.level + '%' : '0%',
                          background: `linear-gradient(90deg, ${g.accent}, ${g.accent}99)`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .sk-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:40px}
        .sk-card{padding:26px;border-radius:20px;background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.015));border:1px solid rgba(255,255,255,.07);transition:transform .3s cubic-bezier(.16,1,.3,1),border-color .25s,box-shadow .3s}
        .sk-card:hover{transform:translateY(-5px);border-color:rgba(255,255,255,.12);box-shadow:0 24px 56px rgba(0,0,0,.45)}
        .sk-head{display:flex;align-items:center;gap:10px;margin-bottom:22px}
        .sk-dot{width:10px;height:10px;border-radius:50%}
        .sk-head h3{font-size:16px;font-weight:750;letter-spacing:-.02em}
        .sk-list{list-style:none;display:flex;flex-direction:column;gap:16px}
        .sk-row{display:flex;justify-content:space-between;margin-bottom:7px}
        .sk-name{font-size:13.5px;color:#C8C8C6;font-weight:500}
        .sk-pct{font-size:12px;font-family:var(--mono);color:#6A6A68}
        .sk-bar{height:5px;background:rgba(255,255,255,.06);border-radius:99px;overflow:hidden}
        .sk-bar i{display:block;height:100%;border-radius:99px;transition:width 1.1s cubic-bezier(.22,1,.36,1)}
        @media (max-width:900px){.sk-grid{grid-template-columns:1fr}}
      `}</style>
    </section>
  )
}
