import { useInView } from '../hooks/useInView'

const css = `
.contact-wrap {
  max-width: 920px;
  margin: 0 auto;
}
.contact-card {
  margin-top: 36px;
  padding: 40px 40px;
  border-radius: 24px;
  background:
    radial-gradient(ellipse 80% 60% at 10% 0%, rgba(255,90,31,.14), transparent 55%),
    radial-gradient(ellipse 50% 40% at 100% 100%, rgba(167,139,250,.1), transparent 50%),
    rgba(18,18,22,.85);
  border: 1px solid rgba(255,255,255,.08);
  backdrop-filter: blur(20px);
  box-shadow: 0 32px 80px rgba(0,0,0,.45);
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 32px;
  align-items: center;
}
.contact-card h3 {
  font-size: clamp(26px, 3.5vw, 34px);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 12px;
  line-height: 1.15;
}
.contact-card p {
  color: var(--text-secondary);
  font-size: 15.5px;
  line-height: 1.7;
  margin-bottom: 24px;
}
.contact-actions { display: flex; gap: 12px; flex-wrap: wrap; }
.contact-meta {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.contact-chip {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 14px;
  background: rgba(255,255,255,.03);
  border: 1px solid rgba(255,255,255,.07);
  font-size: 13.5px;
  color: var(--text-secondary);
}
.contact-chip strong { color: var(--text); display: block; font-size: 13px; margin-bottom: 2px; }
.contact-chip span { font-size: 12.5px; color: var(--text-muted); }
.contact-dot {
  width: 36px; height: 36px; border-radius: 10px;
  display: grid; place-items: center;
  background: rgba(255,90,31,.12);
  color: #FF5A1F;
  font-size: 14px;
  flex-shrink: 0;
}
@media (max-width: 720px) {
  .contact-card { grid-template-columns: 1fr; padding: 28px 22px; }
}
`

export default function Contact() {
  const { ref, inView } = useInView(0.12)
  const vis = inView ? ' visible' : ''

  return (
    <section id="contact" className="section" ref={ref}>
      <div className="container contact-wrap">
        <p className={'section-label reveal' + vis}>Contact</p>
        <h2 className={'section-title reveal reveal-delay-1' + vis}>Let’s build something serious</h2>
        <p className={'section-desc reveal reveal-delay-2' + vis}>
          Product sites, platforms, design systems, or tooling — if the scope is real, I’m interested.
        </p>

        <div className={'contact-card reveal reveal-delay-3' + vis}>
          <div>
            <h3>Ready when you are.</h3>
            <p>
              Share the problem, timeline, and constraints. I’ll tell you honestly whether I’m the
              right fit — and how we’d ship it.
            </p>
            <div className="contact-actions">
              <a href="mailto:cyber17official.bd@gmail.com" className="btn btn-primary">
                Email me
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
          <div className="contact-meta">
            <div className="contact-chip">
              <span className="contact-dot">✉</span>
              <div>
                <strong>Email</strong>
                <span>cyber17official.bd@gmail.com</span>
              </div>
            </div>
            <div className="contact-chip">
              <span className="contact-dot">⚡</span>
              <div>
                <strong>Response</strong>
                <span>Usually within 24–48 hours</span>
              </div>
            </div>
            <div className="contact-chip">
              <span className="contact-dot">◎</span>
              <div>
                <strong>Based in</strong>
                <span>Bangladesh · remote-friendly</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{css}</style>
    </section>
  )
}
