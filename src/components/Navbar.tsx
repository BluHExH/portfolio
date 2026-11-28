import { useEffect, useState } from 'react'

const links = [
  { href: '#work', label: 'Capability' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Stack' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={'hf-nav' + (scrolled ? ' on' : '')}>
      <div className="container hf-nav-in">
        <a href="#" className="hf-logo" onClick={() => setOpen(false)}>
          <span className="hf-logo-mark">⚡</span>
          <span>BluHExH</span>
        </a>
        <nav className={'hf-links' + (open ? ' open' : '')}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a className="hf-nav-cta mobile-only" href="#contact" onClick={() => setOpen(false)}>
            Hire me
          </a>
        </nav>
        <div className="hf-nav-right">
          <a className="hf-nav-cta desktop-only" href="#contact">
            Hire me
          </a>
          <button
            className={'hf-burg' + (open ? ' open' : '')}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      <style>{navCss}</style>
    </header>
  )
}

const navCss = `
.hf-nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 50;
  background: rgba(7,7,8,0.55);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: 1px solid transparent;
  transition: background .25s, border-color .25s, box-shadow .25s;
}
.hf-nav.on {
  background: rgba(7,7,8,0.88);
  border-bottom-color: rgba(255,255,255,0.06);
  box-shadow: 0 8px 32px rgba(0,0,0,.35);
}
.hf-nav-in { height: 68px; display: flex; align-items: center; justify-content: space-between; }
.hf-logo { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 16px; z-index: 2; color: #F5F5F3; letter-spacing: -0.02em; }
.hf-logo-mark {
  width: 30px; height: 30px; display: grid; place-items: center;
  background: linear-gradient(135deg,#FF5A1F,#FF8A4C); color: #fff; border-radius: 9px; font-size: 13px;
  box-shadow: 0 4px 14px rgba(255,90,31,.35);
}
.hf-links { display: flex; gap: 26px; align-items: center; }
.hf-links a { font-size: 14px; font-weight: 500; color: #A8A8A6; transition: color .15s; }
.hf-links a:hover { color: #F5F5F3; }
.hf-nav-right { display: flex; align-items: center; gap: 10px; }
.hf-nav-cta {
  background: linear-gradient(135deg,#FF5A1F,#FF7A3D); color: #fff !important;
  font-size: 13.5px; font-weight: 700; padding: 9px 18px; border-radius: 10px;
  box-shadow: 0 4px 16px rgba(255,90,31,.3);
  transition: transform .15s, box-shadow .15s;
}
.hf-nav-cta:hover { transform: translateY(-1px); box-shadow: 0 8px 22px rgba(255,90,31,.4); }
.mobile-only { display: none !important; }
.hf-burg { display: none; width: 40px; height: 40px; position: relative; z-index: 2; }
.hf-burg span {
  display: block; width: 20px; height: 2px; background: #F5F5F3; margin: 5px auto;
  transition: transform .2s, opacity .2s; border-radius: 2px;
}
.hf-burg.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.hf-burg.open span:nth-child(2) { opacity: 0; }
.hf-burg.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
@media (max-width: 800px) {
  .hf-links {
    position: fixed; inset: 0; background: rgba(7,7,8,.97);
    flex-direction: column; justify-content: center; gap: 28px;
    opacity: 0; pointer-events: none; transition: opacity .25s;
  }
  .hf-links.open { opacity: 1; pointer-events: auto; }
  .hf-links a { font-size: 22px; font-weight: 600; color: #F5F5F3; }
  .desktop-only { display: none !important; }
  .mobile-only { display: inline-flex !important; margin-top: 12px; }
  .hf-burg { display: block; }
}
`
