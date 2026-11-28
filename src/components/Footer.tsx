export default function Footer() {
  return (
    <footer className="ft">
      <div className="container ft-in">
        <a
          className="ft-giant"
          href="https://github.com/BluHExH"
          target="_blank"
          rel="noopener noreferrer"
        >
          BluHExH
        </a>
        <p className="ft-tag">Full-stack · Product UI · Security tooling</p>
        <div className="ft-row">
          <a href="https://github.com/BluHExH" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="mailto:cyber17official.bd@gmail.com">Email</a>
          <a href="#cases">Work</a>
          <a href="#contact">Hire</a>
        </div>
        <p className="ft-copy">© {new Date().getFullYear()} · Built to ship</p>
      </div>
      <style>{css}</style>
    </footer>
  )
}

const css = `
.ft {
  border-top: 1px solid rgba(255,255,255,.06);
  padding: 80px 0 48px;
  background: linear-gradient(180deg, transparent, rgba(255,90,31,.03));
  overflow: hidden;
  position: relative;
}
.ft-in {
  display: flex; flex-direction: column; align-items: center; text-align: center;
}
.ft-giant {
  font-size: clamp(48px, 12vw, 120px);
  font-weight: 900;
  letter-spacing: -0.06em;
  line-height: 0.95;
  background: linear-gradient(180deg, #F6F6F4 20%, rgba(246,246,244,.15));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  transition: opacity .2s;
}
.ft-giant:hover { opacity: .85; }
.ft-tag {
  margin-top: 16px;
  font-size: 13px;
  color: #6A6A68;
  letter-spacing: 0.04em;
}
.ft-row {
  display: flex; gap: 22px; flex-wrap: wrap; justify-content: center;
  margin-top: 28px;
}
.ft-row a {
  font-size: 14px; font-weight: 600; color: #A5A5A3;
  transition: color .15s;
}
.ft-row a:hover { color: #FF5A1F; }
.ft-copy {
  margin-top: 32px;
  font-size: 12px;
  color: #4A4A48;
}
`
