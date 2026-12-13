interface DrcLogoProps {
  className?: string;
}

export function DrcLogo({ className = 'w-10 h-10' }: DrcLogoProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label="Defence Repairing Center DRC Logo"
    >
      <defs>
        <path id="drcTopArc" d="M 30,100 A 70,70 0 1,1 170,100" />
        <path id="drcBottomArc" d="M 30,108 A 70,70 0 0,0 170,108" />
        <linearGradient id="drcSwooshGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#65A30D" />
          <stop offset="55%" stopColor="#C8DF48" />
          <stop offset="100%" stopColor="#BEF264" />
        </linearGradient>
      </defs>

      {/* Outer dark medallion + crimson ring */}
      <circle cx="100" cy="100" r="95" fill="#171717" stroke="#DC2626" strokeWidth="5" />

      {/* Circular ring lettering */}
      <text
        fill="#F8FAFC"
        fontSize="14.5"
        fontWeight="700"
        letterSpacing="1.6"
        fontFamily="Outfit, sans-serif"
      >
        <textPath href="#drcTopArc" startOffset="50%" textAnchor="middle">
          ★ DEFENCE REPAIRING CENTER ★
        </textPath>
      </text>

      <text
        fill="#F8FAFC"
        fontSize="14"
        fontWeight="600"
        letterSpacing="1.4"
        fontFamily="Outfit, sans-serif"
      >
        <textPath href="#drcBottomArc" startOffset="50%" textAnchor="middle">
          0325-5470026
        </textPath>
      </text>

      {/* Inner crimson ring */}
      <circle cx="100" cy="100" r="56" fill="#111111" stroke="#DC2626" strokeWidth="2.5" />

      {/* Signature curved orbital swoosh */}
      <path
        d="M 52,116 C 60,72 128,58 148,88 C 158,104 140,130 104,136 C 132,126 144,104 134,90 C 120,72 72,82 58,118 Z"
        fill="url(#drcSwooshGrad)"
      />

      {/* DRC Monogram: D in crimson red, RC in lime-gold */}
      <text
        x="58"
        y="114"
        fontFamily="Outfit, sans-serif"
        fontSize="40"
        fontWeight="800"
        letterSpacing="-1"
      >
        <tspan fill="#DC2626">D</tspan>
        <tspan fill="#C8DF48">RC</tspan>
      </text>
    </svg>
  );
}
