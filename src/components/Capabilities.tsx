import { useInView } from '../hooks/useInView'

const items = [
  {
    title: 'Complex product UIs',
    desc: 'Multi-page apps with design systems, motion, and production state — not marketing shells.',
    tags: ['React', 'Next.js', 'Design tokens'],
    span: 'wide',
    icon: '01',
  },
  {
    title: 'Tournament & live platforms',
    desc: 'Bilingual EN/BN Free Fire tournament platform with real brackets, registration flows, and Vercel deploys.',
    tags: ['ffbd-tournaments', 'Tailwind', 'i18n'],
    span: 'tall',
    icon: '02',
  },
  {
    title: 'Design systems',
    desc: 'Reusable components, spacing scales, and tokens so teams ship consistently.',
    tags: ['Tokens', 'Components'],
    span: 'normal',
    icon: '03',
  },
  {
    title: 'Performance & polish',
    desc: 'Core Web Vitals, responsive edge cases, accessibility, and micro-interactions that feel expensive.',
    tags: ['CWV', 'A11y', 'Motion'],
    span: 'normal',
    icon: '04',
  },
  {
    title: 'Full-stack delivery',
    desc: 'API design, auth flows, edge functions, CI, and zero-drama production deploys.',
    tags: ['Node', 'Edge', 'CI/CD'],
    span: 'wide',
    icon: '05',
  },
  {
    title: 'Security-minded builds',
    desc: 'OSINT tooling, local AI scanners, Termux workflows — when the product needs a hardened edge.',
    tags: ['Python', 'Ollama', 'OSINT'],
    span: 'normal',
    icon: '06',
  },
]

export default function Capabilities() {
  const { ref, inView } = useInView(0.1)
  const vis = inView ? ' visible' : ''

  return (
    <section id="work" className="section cap-section" ref={ref}>
      <div className="container">
        <p className={'section-label reveal' + vis}>Capability</p>
        <h2 className={'section-title reveal reveal-delay-1' + vis}>
          Built for clients who need
          <br />
          <span className="cap-grad">more than a template</span>
        </h2>
        <p className={'section-desc reveal reveal-delay-2' + vis}>
          Complex interfaces, bilingual products, design systems, and production infrastructure —
          the kind of work that proves engineering depth.
        </p>

        <div className={'cap-bento stagger' + vis}>
          {items.map((item) => (
            <article key={item.title} className={'cap-card cap-' + item.span}>
              <div className="cap-card-top">
                <span className="cap-icon">{item.icon}</span>
                <div className="cap-tags">
                  {item.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <h3 className="cap-title">{item.title}</h3>
              <p className="cap-desc">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
      <style>{css}</style>
    </section>
  )
}

const css = `
.cap-section { position: relative; }
.cap-grad {
  background: linear-gradient(135deg, #FF5A1F, #FF9A5C 50%, #A78BFA);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.cap-bento {
  margin-top: 48px;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 14px;
}
.cap-card {
  grid-column: span 4;
  padding: 26px;
  border-radius: 20px;
  background: rgba(20, 20, 26, 0.7);
  border: 1px solid rgba(255,255,255,0.07);
  backdrop-filter: blur(16px);
  transition: transform .25s cubic-bezier(.22,1,.36,1), border-color .25s, box-shadow .25s;
  display: flex;
  flex-direction: column;
  min-height: 200px;
}
.cap-card:hover {
  transform: translateY(-5px);
  border-color: rgba(255,90,31,0.35);
  box-shadow: 0 24px 50px rgba(0,0,0,.45), 0 0 40px rgba(255,90,31,.08);
}
.cap-wide { grid-column: span 8; }
.cap-tall { grid-column: span 4; min-height: 240px; }
.cap-card-top {
  display: flex; justify-content: space-between; align-items: flex-start;
  margin-bottom: 18px; gap: 12px;
}
.cap-icon {
  font-family: var(--mono);
  font-size: 12px; font-weight: 700;
  color: #FF5A1F;
  background: rgba(255,90,31,.12);
  width: 36px; height: 36px;
  display: grid; place-items: center;
  border-radius: 10px;
}
.cap-tags { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; }
.cap-tags span {
  font-size: 11px; font-weight: 600;
  color: #A8A8A6;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,.08);
  background: rgba(255,255,255,.03);
}
.cap-title {
  font-size: 20px; font-weight: 750; letter-spacing: -0.02em;
  margin-bottom: 10px; color: #F5F5F3;
}
.cap-desc {
  font-size: 14.5px; line-height: 1.65; color: #A8A8A6; margin: 0;
  flex: 1;
}
@media (max-width: 900px) {
  .cap-card, .cap-wide, .cap-tall { grid-column: span 12; min-height: auto; }
}
`
