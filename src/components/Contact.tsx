import { useInView } from '../hooks/useInView'

export default function Contact() {
  const { ref, inView } = useInView(0.12)
  const vis = inView ? ' visible' : ''

  return (
    <section id="contact" className="section" ref={ref}>
      <div className="container ct-wrap">
        <p className={'section-label reveal' + vis}>Contact</p>
        <h2 className={'section-title reveal reveal-delay-1' + vis}>
          Let’s build something
          <br />
          <span className="ct-grad">worth shipping</span>
        </h2>
        <p className={'section-desc reveal reveal-delay-2' + vis}>
          Product platforms, design systems, bilingual apps, or tooling — real scope, real delivery.
        </p>

        <div className={'ct-card reveal reveal-delay-3' + vis}>
          <div className="ct-left">
            <h3>Ready when you are.</h3>
            <p>
              Share the problem, timeline, and constraints. I’ll tell you honestly if I’m the right
              fit — and how we’d ship it.
            </p>
            <div className="ct-actions">
              <a href="mailto:cyber17official.bd@gmail.com" className="btn btn-primary">
                Email me →
              </a>
              <a
                href="https://github.com/BluHExH"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="ct-right">
            <div className="ct-chip">
              <span className="ct-ico">✉</span>
              <div>
                <strong>Email</strong>
                <em>cyber17official.bd@gmail.com</em>
              </div>
            </div>
            <div className="ct-chip">
              <span className="ct-ico">⚡</span>
              <div>
                <strong>Response</strong>
                <em>Usually within 24–48 hours</em>
              </div>
            </div>
            <div className="ct-chip">
              <span className="ct-ico">◎</span>
              <div>
                <strong>Based in</strong>
                <em>Bangladesh · remote-friendly</em>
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
.ct-wrap { max-width: 960px; }
.ct-grad {
  background: linear-gradient(120deg, #FF5A1F, #FF9A5C 50%, #A78BFA);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.ct-card {
  margin-top: 40px;
  padding: 36px;
  border-radius: 24px;
  display: grid;
  grid-template-columns: 1.25fr 0.85fr;
  gap: 32px;
  align-items: center;
  background:
    radial-gradient(ellipse 70% 60% at 0% 0%, rgba(255,90,31,.16), transparent 55%),
    radial-gradient(ellipse 50% 50% at 100% 100%, rgba(139,92,246,.1), transparent 50%),
    rgba(14,14,18,.88);
  border: 1px solid rgba(255,255,255,.08);
  box-shadow: 0 32px 90px rgba(0,0,0,.45);
  backdrop-filter: blur(20px);
}
.ct-left h3 {
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 12px;
  line-height: 1.15;
}
.ct-left p {
  color: var(--text-secondary);
  font-size: 15px;
  line-height: 1.7;
  margin-bottom: 24px;
}
.ct-actions { display: flex; gap: 12px; flex-wrap: wrap; }
.ct-right { display: flex; flex-direction: column; gap: 10px; }
.ct-chip {
  display: flex; align-items: center; gap: 12px;
  padding: 14px 16px;
  border-radius: 14px;
  background: rgba(255,255,255,.03);
  border: 1px solid rgba(255,255,255,.07);
}
.ct-ico {
  width: 38px; height: 38px; border-radius: 11px;
  display: grid; place-items: center;
  background: rgba(255,90,31,.12);
  color: #FF5A1F; font-size: 14px; flex-shrink: 0;
}
.ct-chip strong { display: block; font-size: 13px; color: #F6F6F4; margin-bottom: 2px; }
.ct-chip em { font-style: normal; font-size: 12.5px; color: #6A6A68; }
@media (max-width: 720px) {
  .ct-card { grid-template-columns: 1fr; padding: 24px; }
}
`
