const items = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind',
  'Framer Motion',
  'Node',
  'Edge Functions',
  'Postgres',
  'Vercel',
  'Design Systems',
  'i18n EN/BN',
  'Python',
  'Ollama',
  'CI/CD',
  'WebGL',
  'Realtime',
]

export default function Marquee() {
  const loop = [...items, ...items]
  return (
    <div className="mq" aria-hidden>
      <div className="mq-track">
        {loop.map((t, i) => (
          <span key={t + i} className="mq-item">
            <i />
            {t}
          </span>
        ))}
      </div>
      <style>{`
        .mq {
          border-top: 1px solid rgba(255,255,255,.06);
          border-bottom: 1px solid rgba(255,255,255,.06);
          background: rgba(255,255,255,.015);
          overflow: hidden;
          padding: 14px 0;
          mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
        }
        .mq-track {
          display: flex;
          gap: 28px;
          width: max-content;
          animation: mq 38s linear infinite;
        }
        .mq-item {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #8A8A88;
          white-space: nowrap;
        }
        .mq-item i {
          width: 5px; height: 5px; border-radius: 50%;
          background: #FF5A1F; opacity: .7;
        }
        @keyframes mq {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
