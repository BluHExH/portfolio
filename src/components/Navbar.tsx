import { useEffect, useState } from 'react'

const links = [
  { href: '#work', label: 'Capability' },
  { href: '#cases', label: 'Work' },
  { href: '#skills', label: 'Stack' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={'nx' + (scrolled ? ' on' : '')}>
      <div className="nx-shell">
        <a href="#" className="nx-logo" onClick={() => setOpen(false)}>
          <span className="nx-mark">⚡</span>
          <span className="nx-name">BluHExH</span>
        </a>

        <nav className={'nx-links' + (open ? ' open' : '')}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a className="nx-cta mobile" href="#contact" onClick={() => setOpen(false)}>
            Hire me
          </a>
        </nav>

        <div className="nx-right">
          <a className="nx-cta desk" href="#contact">
            Hire me
          </a>
          <button
            className={'nx-burg' + (open ? ' open' : '')}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <style>{css}</style>
    </header>
  )
}

const css = `
.nx {
  position: fixed; top: 0; left: 0; right: 0; z-index: 60;
  padding: 14px 16px 0;
  transition: padding .3s cubic-bezier(.16,1,.3,1);
}
.nx.on { padding: 10px 16px 0; }
.nx-shell {
  max-width: 1100px; margin: 0 auto;
  height: 58px;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 14px 0 16px;
  border-radius: 999px;
  background: rgba(8,8,10,.55);
  border: 1px solid rgba(255,255,255,.07);
  backdrop-filter: blur(22px) saturate(1.4);
  -webkit-backdrop-filter: blur(22px) saturate(1.4);
  box-shadow: 0 8px 40px rgba(0,0,0,.25);
  transition: background .25s, border-color .25s, box-shadow .25s;
}
.nx.on .nx-shell {
  background: rgba(8,8,10,.82);
  border-color: rgba(255,255,255,.1);
  box-shadow: 0 12px 48px rgba(0,0,0,.4);
}
.nx-logo {
  display: flex; align-items: center; gap: 9px;
  font-weight: 750; font-size: 15px; z-index: 2;
  letter-spacing: -0.02em; color: #F6F6F4;
}
.nx-mark {
  width: 28px; height: 28px; display: grid; place-items: center;
  background: linear-gradient(135deg,#FF5A1F,#FF8B4A);
  color: #fff; border-radius: 9px; font-size: 12px;
  box-shadow: 0 4px 14px rgba(255,90,31,.4);
}
.nx-links { display: flex; gap: 4px; align-items: center; }
.nx-links a {
  font-size: 13.5px; font-weight: 550; color: #A5A5A3;
  padding: 7px 12px; border-radius: 999px;
  transition: color .15s, background .15s;
}
.nx-links a:hover { color: #F6F6F4; background: rgba(255,255,255,.05); }
.nx-right { display: flex; align-items: center; gap: 8px; }
.nx-cta {
  background: linear-gradient(135deg,#FF5A1F,#FF7A3D);
  color: #fff !important;
  font-size: 13px; font-weight: 700;
  padding: 8px 16px !important; border-radius: 999px !important;
  box-shadow: 0 4px 18px rgba(255,90,31,.35);
  transition: transform .15s, box-shadow .15s;
}
.nx-cta:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(255,90,31,.45); }
.nx-cta.mobile { display: none !important; margin-top: 8px; }
.nx-burg {
  display: none; width: 40px; height: 40px; position: relative; z-index: 2;
  border-radius: 12px;
}
.nx-burg span {
  display: block; width: 18px; height: 1.5px; background: #F6F6F4;
  margin: 5px auto; border-radius: 2px;
  transition: transform .25s cubic-bezier(.16,1,.3,1), opacity .2s;
}
.nx-burg.open span:nth-child(1) { transform: translateY(3.25px) rotate(45deg); }
.nx-burg.open span:nth-child(2) { transform: translateY(-3.25px) rotate(-45deg); }
@media (max-width: 820px) {
  .nx-links {
    position: fixed; inset: 0;
    background: rgba(3,3,4,.96);
    flex-direction: column; justify-content: center; gap: 8px;
    opacity: 0; pointer-events: none;
    transition: opacity .3s;
    backdrop-filter: blur(20px);
  }
  .nx-links.open { opacity: 1; pointer-events: auto; }
  .nx-links a { font-size: 22px; font-weight: 650; color: #F6F6F4; padding: 12px 20px; }
  .nx-cta.desk { display: none !important; }
  .nx-cta.mobile { display: inline-flex !important; }
  .nx-burg { display: block; }
}
`
