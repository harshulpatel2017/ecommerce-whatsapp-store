import React from 'react';

export function ProductArtwork({ type, accentHex = '#059669', className = 'w-full h-44' }) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 via-white to-slate-100 border border-slate-200/70 overflow-hidden ${className}`}
    >
      <div
        className="absolute -top-8 -right-8 w-28 h-28 rounded-full opacity-15 blur-xl"
        style={{ backgroundColor: accentHex }}
      />
      <div
        className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full opacity-10 blur-xl"
        style={{ backgroundColor: accentHex }}
      />

      <svg viewBox="0 0 160 120" className="w-36 h-28 relative z-10 drop-shadow-sm" fill="none">
        {type === 'headphones' && (
          <g>
            <path
              d="M42 66V54C42 33 59 18 80 18C101 18 118 33 118 54V66"
              stroke={accentHex}
              strokeWidth="8"
              strokeLinecap="round"
            />
            <rect x="30" y="58" width="18" height="34" rx="9" fill={accentHex} />
            <rect x="112" y="58" width="18" height="34" rx="9" fill={accentHex} />
            <rect x="44" y="62" width="7" height="26" rx="3.5" fill="#cbd5e1" />
            <rect x="109" y="62" width="7" height="26" rx="3.5" fill="#cbd5e1" />
          </g>
        )}

        {type === 'speaker' && (
          <g>
            <rect x="52" y="18" width="56" height="84" rx="18" fill={accentHex} />
            <circle cx="80" cy="46" r="14" fill="#0f172a" opacity="0.25" />
            <circle cx="80" cy="46" r="6" fill="#f8fafc" opacity="0.8" />
            <circle cx="80" cy="78" r="16" fill="#0f172a" opacity="0.3" />
            <circle cx="80" cy="78" r="7" fill="#f8fafc" opacity="0.6" />
          </g>
        )}

        {type === 'hub' && (
          <g>
            <rect x="38" y="34" width="84" height="54" rx="16" fill={accentHex} />
            <rect x="46" y="42" width="68" height="38" rx="10" fill="#ffffff" opacity="0.18" />
            <circle cx="80" cy="61" r="9" fill="#ffffff" opacity="0.9" />
            <path d="M66 24C74 18 86 18 94 24" stroke={accentHex} strokeWidth="4" strokeLinecap="round" />
            <path d="M58 18C71 9 89 9 102 18" stroke={accentHex} strokeWidth="3" strokeLinecap="round" opacity="0.5" />
          </g>
        )}

        {type === 'watch' && (
          <g>
            <rect x="64" y="12" width="32" height="24" rx="6" fill="#94a3b8" />
            <rect x="64" y="84" width="32" height="24" rx="6" fill="#94a3b8" />
            <rect x="50" y="30" width="60" height="60" rx="16" fill={accentHex} />
            <rect x="57" y="37" width="46" height="46" rx="11" fill="#0f172a" />
            <path d="M80 49V60L88 65" stroke="#34d399" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="80" cy="60" r="2.5" fill="#f8fafc" />
          </g>
        )}

        {type === 'charger' && (
          <g>
            <rect x="48" y="28" width="64" height="66" rx="14" fill={accentHex} />
            <rect x="62" y="16" width="8" height="12" rx="2" fill="#94a3b8" />
            <rect x="90" y="16" width="8" height="12" rx="2" fill="#94a3b8" />
            <rect x="62" y="46" width="36" height="9" rx="4.5" fill="#ffffff" opacity="0.85" />
            <rect x="62" y="61" width="36" height="9" rx="4.5" fill="#ffffff" opacity="0.55" />
            <text x="80" y="84" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
              65W GaN
            </text>
          </g>
        )}

        {type === 'earbuds' && (
          <g>
            <rect x="44" y="26" width="72" height="68" rx="24" fill={accentHex} />
            <line x1="44" y1="54" x2="116" y2="54" stroke="#ffffff" strokeWidth="2.5" opacity="0.5" />
            <circle cx="80" cy="68" r="4" fill="#34d399" />
            <circle cx="64" cy="41" r="7" fill="#0f172a" opacity="0.3" />
            <circle cx="96" cy="41" r="7" fill="#0f172a" opacity="0.3" />
          </g>
        )}

        {type === 'camera' && (
          <g>
            <rect x="52" y="84" width="56" height="14" rx="7" fill="#64748b" />
            <circle cx="80" cy="54" r="30" fill={accentHex} />
            <circle cx="80" cy="54" r="17" fill="#0f172a" />
            <circle cx="80" cy="54" r="8" fill="#38bdf8" opacity="0.7" />
            <circle cx="76" cy="50" r="2.5" fill="#ffffff" />
          </g>
        )}

        {type === 'lamp' && (
          <g>
            <rect x="42" y="86" width="76" height="12" rx="6" fill={accentHex} />
            <circle cx="96" cy="83" r="12" fill="#34d399" opacity="0.35" />
            <path d="M60 86V38L102 26" stroke={accentHex} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M90 32L116 42" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
}
