const items = [
  'Next.js', 'React', 'TypeScript', 'Tailwind', 'Motion',
  'Node', 'Edge Functions', 'Postgres', 'Vercel', 'Design Systems',
  'i18n EN/BN', 'Python', 'Ollama', 'CI/CD', 'WebGL', 'Realtime',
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
          position: relative;
          border-top: 1px solid rgba(255,255,255,.055);
          border-bottom: 1px solid rgba(255,255,255,.055);
          background: linear-gradient(90deg, rgba(255,90,31,.03), rgba(139,92,246,.03), rgba(255,90,31,.03));
          overflow: hidden;
          padding: 16px 0;
        }
        .mq-track {
          display: flex;
          gap: 32px;
          width: max-content;
          animation: mq 40s linear infinite;
        }
        .mq-item {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #7A7A78;
          white-space: nowrap;
        }
        .mq-item i {
          width: 5px; height: 5px; border-radius: 50%;
          background: linear-gradient(135deg,#FF5A1F,#FF8B4A);
          box-shadow: 0 0 8px rgba(255,90,31,.5);
        }
        @keyframes mq {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
