export function ProductArt({ type, accent = '#0F5132' }) {
  switch (type) {
    case 'chips':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <path d="M22 14h36l3 52H19l3-52Z" fill={accent} rx="6" />
          <path d="M22 14h36v7H22v-7ZM19 60h42v6H19v-6Z" fill="#1D4ED8" />
          <ellipse cx="40" cy="40" rx="14" ry="11" fill="#FDE047" />
          <path d="M30 40c3-3 6 3 10 0s7 3 10 0" stroke="#B45309" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M31 45c3-2 6 2 9 0s6 2 9 0" stroke="#D97706" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'cookies':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <rect x="14" y="24" width="52" height="32" rx="8" fill="#1E40AF" />
          <rect x="18" y="28" width="44" height="24" rx="5" fill="#2563EB" />
          <circle cx="34" cy="40" r="10" fill="#1F2937" />
          <circle cx="34" cy="40" r="7" fill="#374151" stroke="#F9FAFB" strokeWidth="1.5" strokeDasharray="2 2" />
          <circle cx="48" cy="40" r="10" fill="#111827" />
          <circle cx="48" cy="40" r="6" fill="#F9FAFB" />
          <circle cx="48" cy="40" r="3.5" fill="#1F2937" />
        </svg>
      );
    case 'nuts':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <rect x="23" y="22" width="34" height="44" rx="7" fill="#F59E0B" />
          <rect x="21" y="16" width="38" height="8" rx="3" fill="#1E3A8A" />
          <rect x="23" y="34" width="34" height="20" fill="#FEF3C7" />
          <ellipse cx="35" cy="44" rx="5" ry="3.5" fill="#B45309" transform="rotate(-20 35 44)" />
          <ellipse cx="45" cy="44" rx="5" ry="3.5" fill="#92400E" transform="rotate(20 45 44)" />
        </svg>
      );
    case 'nachos':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <path d="M21 15h38l3 50H18l3-50Z" fill="#DC2626" />
          <path d="M21 15h38v6H21v-6Z" fill="#991B1B" />
          <polygon points="40,26 54,52 26,52" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="38" cy="42" r="2" fill="#B45309" />
          <circle cx="44" cy="46" r="1.8" fill="#B45309" />
          <circle cx="40" cy="36" r="1.5" fill="#B45309" />
        </svg>
      );
    case 'soda':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <rect x="35" y="10" width="10" height="6" rx="2" fill="#DC2626" />
          <path d="M35 16h10l5 12v34a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V28l5-12Z" fill="#3B0D0C" />
          <rect x="30" y="34" width="20" height="16" fill="#DC2626" />
          <path d="M31 43c4-4 8 4 12 0s4-2 6-1" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M34 22v10" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'water':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <rect x="19" y="26" width="13" height="38" rx="4" fill="#38BDF8" fillOpacity="0.85" />
          <rect x="33.5" y="24" width="13" height="40" rx="4" fill="#0EA5E9" />
          <rect x="48" y="26" width="13" height="38" rx="4" fill="#38BDF8" fillOpacity="0.85" />
          <rect x="22" y="21" width="7" height="5" rx="1.5" fill="#0369A1" />
          <rect x="36.5" y="19" width="7" height="5" rx="1.5" fill="#0369A1" />
          <rect x="51" y="21" width="7" height="5" rx="1.5" fill="#0369A1" />
          <rect x="17" y="40" width="46" height="10" rx="2" fill="#FFFFFF" fillOpacity="0.88" />
          <path d="M24 45h32" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'juice':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <path d="M27 24l13-10 13 10v42H27V24Z" fill="#FB923C" />
          <path d="M27 24h26l-13-10-13 10Z" fill="#FED7AA" />
          <rect x="27" y="34" width="26" height="22" fill="#FFFFFF" fillOpacity="0.92" />
          <circle cx="40" cy="45" r="7.5" fill="#F97316" />
          <path d="M40 37.5c2-3 5-3 6-1" stroke="#16A34A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'beer':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <rect x="20" y="34" width="40" height="32" rx="4" fill="#1E3A8A" />
          <rect x="24" y="18" width="9" height="18" rx="2" fill="#B45309" />
          <rect x="35.5" y="18" width="9" height="18" rx="2" fill="#D97706" />
          <rect x="47" y="18" width="9" height="18" rx="2" fill="#B45309" />
          <rect x="24" y="15" width="9" height="4" rx="1" fill="#FACC15" />
          <rect x="35.5" y="15" width="9" height="4" rx="1" fill="#FACC15" />
          <rect x="47" y="15" width="9" height="4" rx="1" fill="#FACC15" />
          <circle cx="40" cy="50" r="9" fill="#FACC15" />
          <path d="M35 50h10M40 45v10" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'flour':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <rect x="22" y="16" width="36" height="50" rx="5" fill="#FACC15" />
          <path d="M22 22h36v6H22v-6Z" fill="#DC2626" />
          <circle cx="40" cy="44" r="11" fill="#FFFFFF" />
          <path d="M34 45c2-5 10-5 12 0" stroke="#D97706" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <rect x="32" y="48" width="16" height="3.5" rx="1.5" fill="#1D4ED8" />
        </svg>
      );
    case 'olive-oil':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <rect x="36" y="10" width="8" height="7" rx="1.5" fill="#CA8A04" />
          <path d="M36 17h8l4 13v32a5 5 0 0 1-5 5H37a5 5 0 0 1-5-5V30l4-13Z" fill="#3F6212" />
          <rect x="32" y="34" width="16" height="20" rx="2" fill="#FEF9C3" />
          <circle cx="38" cy="45" r="3.2" fill="#4D7C0F" />
          <circle cx="43" cy="43" r="2.8" fill="#65A30D" />
        </svg>
      );
    case 'pasta':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <rect x="22" y="16" width="36" height="50" rx="4" fill="#1E3A8A" />
          <rect x="27" y="22" width="26" height="14" rx="2" fill="#EF4444" />
          <rect x="27" y="40" width="26" height="20" rx="3" fill="#FEF08A" />
          <path d="M31 46c2-2 4 2 6 0s4 2 6 0 4 2 6 0" stroke="#CA8A04" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M31 53c2-2 4 2 6 0s4 2 6 0 4 2 6 0" stroke="#B45309" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'rice':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <path d="M23 16h34l3 48a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4l3-48Z" fill="#0F766E" />
          <rect x="26" y="28" width="28" height="26" rx="5" fill="#F0FDFA" />
          <ellipse cx="35" cy="39" rx="4" ry="2" fill="#CBD5E1" transform="rotate(-25 35 39)" />
          <ellipse cx="44" cy="41" rx="4" ry="2" fill="#94A3B8" transform="rotate(20 44 41)" />
          <ellipse cx="39" cy="46" rx="4" ry="2" fill="#CBD5E1" transform="rotate(8 39 46)" />
        </svg>
      );
    case 'coffee':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <path d="M23 16h34l2 48a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4l2-48Z" fill="#78350F" />
          <rect x="22" y="28" width="36" height="22" fill="#FEF3C7" />
          <ellipse cx="40" cy="39" rx="7" ry="9" fill="#451A03" transform="rotate(20 40 39)" />
          <path d="M37 32c2 5 2 9 6 14" stroke="#FEF3C7" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'tea':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <rect x="18" y="24" width="44" height="36" rx="5" fill="#15803D" />
          <rect x="22" y="28" width="36" height="28" rx="3" fill="#DCFCE7" />
          <path d="M32 47c0-9 10-14 17-12-1 8-6 15-17 12Z" fill="#16A34A" />
          <path d="M32 47c4-4 8-7 13-9" stroke="#DCFCE7" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'cocoa':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <rect x="24" y="22" width="32" height="44" rx="6" fill="#7C2D12" />
          <rect x="22" y="17" width="36" height="7" rx="3" fill="#F59E0B" />
          <circle cx="40" cy="44" r="10" fill="#FED7AA" />
          <path d="M34 45c2 4 10 4 12 0" stroke="#7C2D12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="37" cy="41" r="1.5" fill="#7C2D12" />
          <circle cx="43" cy="41" r="1.5" fill="#7C2D12" />
        </svg>
      );
    case 'detergent':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <rect x="33" y="12" width="12" height="7" rx="2" fill="#047857" />
          <path d="M24 24a6 6 0 0 1 6-6h18a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6V24Z" fill="#10B981" />
          <path d="M52 28h5a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-5" stroke="#059669" strokeWidth="5" fill="none" />
          <circle cx="39" cy="43" r="10" fill="#FFFFFF" />
          <circle cx="39" cy="43" r="5" fill="#047857" />
        </svg>
      );
    case 'dishsoap':
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <rect x="36" y="11" width="8" height="6" rx="1.5" fill="#FACC15" />
          <path d="M35 17h10l7 15v29a6 6 0 0 1-6 6H34a6 6 0 0 1-6-6V32l7-15Z" fill="#16A34A" />
          <circle cx="40" cy="45" r="9" fill="#FEF08A" />
          <circle cx="40" cy="45" r="5" fill="#EAB308" />
        </svg>
      );
    case 'paper':
    default:
      return (
        <svg viewBox="0 0 80 80" className="product-svg" aria-hidden="true">
          <rect x="16" y="24" width="23" height="36" rx="6" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
          <rect x="41" y="24" width="23" height="36" rx="6" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
          <ellipse cx="27.5" cy="24" rx="11.5" ry="4" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
          <ellipse cx="52.5" cy="24" rx="11.5" ry="4" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
          <ellipse cx="27.5" cy="24" rx="3.5" ry="1.3" fill="#0369A1" />
          <ellipse cx="52.5" cy="24" rx="3.5" ry="1.3" fill="#0369A1" />
        </svg>
      );
  }
}
