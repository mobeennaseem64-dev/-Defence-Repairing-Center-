interface ServiceSchematicProps {
  type: 'switchgear' | 'fan-winding' | 'generator';
}

export function ServiceSchematic({ type }: ServiceSchematicProps) {
  if (type === 'switchgear') {
    return (
      <div className="w-full h-44 bg-[#0F172A] rounded-lg border border-slate-800 p-4 flex items-center justify-center overflow-hidden">
        <svg
          viewBox="0 0 320 140"
          className="w-full h-full max-w-[290px]"
          aria-hidden="true"
        >
          <rect x="16" y="14" width="288" height="112" rx="6" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
          <line x1="36" y1="36" x2="284" y2="36" stroke="#DC2626" strokeWidth="2.5" />
          <line x1="36" y1="46" x2="284" y2="46" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 3" />
          {[56, 110, 164, 218].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="58" width="38" height="52" rx="3" fill="#0F172A" stroke="#475569" strokeWidth="1.2" />
              <rect x={x + 11} y="70" width="16" height="12" rx="1.5" fill={idx === 0 ? '#DC2626' : '#334155'} />
              <circle cx={x + 19} cy="96" r="3" fill={idx === 0 ? '#EF4444' : '#475569'} />
              <line x1={x + 19} y1="36" x2={x + 19} y2="58" stroke="#94A3B8" strokeWidth="1.2" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (type === 'fan-winding') {
    return (
      <div className="w-full h-44 bg-slate-100 rounded-lg border border-slate-200 p-4 flex items-center justify-center overflow-hidden">
        <svg viewBox="0 0 320 140" className="w-full h-full max-w-[260px]" aria-hidden="true">
          <circle cx="160" cy="70" r="52" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="160" cy="70" r="38" fill="none" stroke="#B91C1C" strokeWidth="5" strokeDasharray="10 6" />
          <circle cx="160" cy="70" r="22" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="160" cy="70" r="8" fill="#0F172A" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="160"
              y1="70"
              x2={160 + 48 * Math.cos((deg * Math.PI) / 180)}
              y2={70 + 48 * Math.sin((deg * Math.PI) / 180)}
              stroke="#94A3B8"
              strokeWidth="1"
              opacity="0.45"
            />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-44 bg-slate-100 rounded-lg border border-slate-200 p-4 flex items-center justify-center overflow-hidden">
      <svg viewBox="0 0 320 140" className="w-full h-full max-w-[280px]" aria-hidden="true">
        <rect x="34" y="24" width="252" height="92" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="52" y="42" width="132" height="56" rx="4" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.2" />
        <path
          d="M66 70 Q84 48 102 70 T138 70 T170 70"
          fill="none"
          stroke="#B91C1C"
          strokeWidth="2.2"
        />
        <circle cx="222" cy="56" r="12" fill="none" stroke="#0F172A" strokeWidth="1.8" />
        <line x1="222" y1="56" x2="229" y2="49" stroke="#B91C1C" strokeWidth="2" />
        <rect x="206" y="82" width="32" height="12" rx="2" fill="#0F172A" />
        <rect x="246" y="82" width="22" height="12" rx="2" fill="#CBD5E1" />
      </svg>
    </div>
  );
}
