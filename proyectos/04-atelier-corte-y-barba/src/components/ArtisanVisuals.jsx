export function BrandCrest({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="brand-crest"
    >
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        rx="10"
        stroke="#C59B5F"
        strokeWidth="1.5"
        fill="#1E2924"
      />
      <rect
        x="7"
        y="7"
        width="34"
        height="34"
        rx="7"
        stroke="#C59B5F"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      {/* Crossed artisan shears & straight razor motif */}
      <path
        d="M15 33L31 15M33 33L17 15"
        stroke="#C59B5F"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="15" cy="33" r="3" stroke="#F6F3EC" strokeWidth="1.5" />
      <circle cx="33" cy="33" r="3" stroke="#F6F3EC" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="1.8" fill="#C59B5F" />
    </svg>
  );
}

export function HeroCraftEmblem() {
  return (
    <svg
      viewBox="0 0 380 340"
      fill="none"
      role="img"
      aria-label="Ilustración artesanal de tijeras, navaja y sello de Atelier Corte y Barba"
      className="hero-emblem-svg"
    >
      <defs>
        <linearGradient id="brassStroke" x1="0" y1="0" x2="380" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E1C089" />
          <stop offset="50%" stopColor="#C59B5F" />
          <stop offset="100%" stopColor="#8E6C3B" />
        </linearGradient>
        <radialGradient id="atelierGlow" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#C59B5F" stopOpacity="0.18" />
          <stop offset="70%" stopColor="#1E2924" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#121A17" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="380" height="340" rx="20" fill="#18221E" />
      <rect x="10" y="10" width="360" height="320" rx="14" stroke="url(#brassStroke)" strokeOpacity="0.35" />
      <rect x="18" y="18" width="344" height="304" rx="10" stroke="#C59B5F" strokeOpacity="0.16" strokeDasharray="3 5" />
      <circle cx="190" cy="158" r="118" fill="url(#atelierGlow)" />

      {/* Concentric heritage seal */}
      <circle cx="190" cy="158" r="96" stroke="url(#brassStroke)" strokeWidth="1.2" strokeOpacity="0.65" />
      <circle cx="190" cy="158" r="84" stroke="#C59B5F" strokeWidth="0.9" strokeOpacity="0.3" />

      {/* Vertical ornamental axis */}
      <line x1="190" y1="42" x2="190" y2="66" stroke="#C59B5F" strokeWidth="1.2" />
      <line x1="190" y1="250" x2="190" y2="274" stroke="#C59B5F" strokeWidth="1.2" />

      {/* Classic Barber Shears */}
      <g stroke="url(#brassStroke)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M132 104L246 212" />
        <path d="M248 104L134 212" />
        <circle cx="127" cy="218" r="11" fill="#121A17" />
        <circle cx="253" cy="218" r="11" fill="#121A17" />
        <circle cx="190" cy="158" r="4.5" fill="#C59B5F" stroke="#121A17" strokeWidth="1.5" />
      </g>

      {/* Straight Razor silhouette across lower arc */}
      <path
        d="M148 158H232"
        stroke="#F6F3EC"
        strokeOpacity="0.25"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* Barber Comb */}
      <g transform="translate(152 108)" stroke="#F6F3EC" strokeOpacity="0.72" strokeWidth="1.25">
        <rect x="0" y="0" width="76" height="8" rx="3" fill="#1E2924" stroke="#C59B5F" />
        <line x1="8" y1="8" x2="8" y2="20" />
        <line x1="16" y1="8" x2="16" y2="20" />
        <line x1="24" y1="8" x2="24" y2="20" />
        <line x1="32" y1="8" x2="32" y2="20" />
        <line x1="40" y1="8" x2="40" y2="20" />
        <line x1="48" y1="8" x2="48" y2="20" />
        <line x1="56" y1="8" x2="56" y2="20" />
        <line x1="64" y1="8" x2="64" y2="20" />
      </g>

      {/* Monogram Caption */}
      <text
        x="190"
        y="296"
        textAnchor="middle"
        fill="#E9E2D2"
        fontFamily="Cormorant Garamond, Playfair Display, Georgia, serif"
        fontSize="16"
        letterSpacing="4"
      >
        OFICIO · TIJERA · NAVAJA
      </text>
      <text
        x="190"
        y="314"
        textAnchor="middle"
        fill="#C59B5F"
        fontFamily="DM Sans, sans-serif"
        fontSize="10"
        letterSpacing="2.8"
      >
        EST. PALERMO SOHO · DESDE 2018
      </text>
    </svg>
  );
}

export function GalleryArtwork({ variant, title }) {
  return (
    <svg
      viewBox="0 0 360 230"
      fill="none"
      role="img"
      aria-label={title}
      className="gallery-art-svg"
    >
      <defs>
        <linearGradient id={`bg-${variant}`} x1="0" y1="0" x2="360" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16211D" />
          <stop offset="100%" stopColor="#0E1512" />
        </linearGradient>
      </defs>

      <rect width="360" height="230" fill={`url(#bg-${variant})`} />
      <rect x="12" y="12" width="336" height="206" rx="8" stroke="#C59B5F" strokeOpacity="0.28" />

      {/* Subtle architectural grid lines */}
      <path d="M12 174H348" stroke="#C59B5F" strokeOpacity="0.14" />
      <path d="M180 12V218" stroke="#C59B5F" strokeOpacity="0.08" />

      {variant === 'scissor' && (
        <g>
          <circle cx="180" cy="100" r="56" stroke="#C59B5F" strokeOpacity="0.35" strokeDasharray="3 4" />
          <path d="M120 132L236 62" stroke="#E5C690" strokeWidth="3" strokeLinecap="round" />
          <path d="M122 68L236 134" stroke="#C59B5F" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="112" cy="136" r="12" stroke="#F6F3EC" strokeWidth="2" />
          <circle cx="114" cy="64" r="12" stroke="#F6F3EC" strokeWidth="2" />
          <circle cx="176" cy="99" r="4" fill="#C59B5F" />
          <path d="M248 90C266 96 276 112 276 130" stroke="#C59B5F" strokeOpacity="0.45" strokeWidth="1.5" />
        </g>
      )}

      {variant === 'beard' && (
        <g>
          <circle cx="180" cy="98" r="58" fill="#1E2924" stroke="#C59B5F" strokeOpacity="0.4" />
          {/* Sculpted beard geometric contour */}
          <path
            d="M142 84C142 126 160 150 180 154C200 150 218 126 218 84"
            stroke="#E5C690"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M154 96C158 118 168 134 180 138C192 134 202 118 206 96"
            stroke="#C59B5F"
            strokeOpacity="0.65"
            strokeWidth="1.6"
          />
          {/* Mustache curve */}
          <path
            d="M156 90C164 82 174 84 180 90C186 84 196 82 204 90"
            stroke="#F6F3EC"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Steam wisps */}
          <path d="M110 120C106 108 114 98 110 86" stroke="#C59B5F" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M250 120C246 108 254 98 250 86" stroke="#C59B5F" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}

      {variant === 'fade' && (
        <g>
          {/* Architectural graduated fade lines */}
          <rect x="86" y="50" width="188" height="96" rx="12" fill="#1B2622" stroke="#C59B5F" strokeOpacity="0.3" />
          <line x1="108" y1="68" x2="252" y2="68" stroke="#F6F3EC" strokeWidth="3" strokeOpacity="0.9" />
          <line x1="108" y1="82" x2="252" y2="82" stroke="#E5C690" strokeWidth="2.5" strokeOpacity="0.75" />
          <line x1="108" y1="96" x2="252" y2="96" stroke="#C59B5F" strokeWidth="2" strokeOpacity="0.6" />
          <line x1="108" y1="110" x2="252" y2="110" stroke="#C59B5F" strokeWidth="1.4" strokeOpacity="0.4" strokeDasharray="8 4" />
          <line x1="108" y1="124" x2="252" y2="124" stroke="#C59B5F" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="4 6" />
          <path d="M214 58L244 134" stroke="#C59B5F" strokeWidth="1.5" />
        </g>
      )}

      {variant === 'razor' && (
        <g>
          <circle cx="180" cy="96" r="54" stroke="#C59B5F" strokeOpacity="0.3" />
          {/* Straight razor blade and handle */}
          <path
            d="M112 126L182 88L246 112"
            stroke="#E5C690"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M116 128L178 96L172 114L122 136Z"
            fill="#F6F3EC"
            fillOpacity="0.16"
            stroke="#F6F3EC"
            strokeWidth="1.5"
          />
          <circle cx="182" cy="88" r="4" fill="#C59B5F" />
          {/* Warm towel fold lines */}
          <path d="M132 146H228" stroke="#C59B5F" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M148 154H212" stroke="#C59B5F" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      )}

      {variant === 'combo' && (
        <g>
          <rect x="102" y="46" width="156" height="106" rx="53" stroke="#C59B5F" strokeWidth="1.6" fill="#1B2622" />
          <circle cx="152" cy="99" r="24" stroke="#E5C690" strokeWidth="1.6" />
          <circle cx="208" cy="99" r="24" stroke="#F6F3EC" strokeOpacity="0.7" strokeWidth="1.6" />
          <path d="M174 99H186" stroke="#C59B5F" strokeWidth="2" />
          <circle cx="152" cy="99" r="3.5" fill="#C59B5F" />
          <circle cx="208" cy="99" r="3.5" fill="#F6F3EC" />
        </g>
      )}

      {variant === 'botanical' && (
        <g>
          <circle cx="180" cy="98" r="54" fill="#1B2622" stroke="#C59B5F" strokeOpacity="0.35" />
          {/* Apothecary dropper bottle & botanical sprig */}
          <rect x="164" y="78" width="32" height="54" rx="6" stroke="#E5C690" strokeWidth="1.8" fill="#121A17" />
          <rect x="172" y="64" width="16" height="14" rx="2" stroke="#C59B5F" strokeWidth="1.6" />
          <path d="M170 98H190" stroke="#C59B5F" strokeOpacity="0.6" strokeWidth="1.2" />
          <path d="M170 108H190" stroke="#C59B5F" strokeOpacity="0.4" strokeWidth="1.2" />
          <path d="M134 128C136 102 146 86 156 76" stroke="#C59B5F" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M226 128C224 102 214 86 204 76" stroke="#C59B5F" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}

      {/* Editorial footer strip inside frame */}
      <text
        x="26"
        y="200"
        fill="#C59B5F"
        fontFamily="DM Sans, sans-serif"
        fontSize="10"
        letterSpacing="2"
      >
        ATELIER ARCHIVO
      </text>
      <text
        x="334"
        y="200"
        textAnchor="end"
        fill="#E6DFD1"
        fillOpacity="0.7"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="13"
      >
        Palermo Soho
      </text>
    </svg>
  );
}

export function SimulatedNeighborhoodMap() {
  return (
    <svg
      viewBox="0 0 520 340"
      fill="none"
      role="img"
      aria-label="Mapa estilizado de Calle Thames 1842, Palermo Soho"
      className="location-map-svg"
    >
      <rect width="520" height="340" rx="16" fill="#121A17" />

      {/* Subtle park green area */}
      <path d="M366 18H502V112H390L366 86V18Z" fill="#1A2A23" stroke="#C59B5F" strokeOpacity="0.2" />
      <text
        x="434"
        y="66"
        textAnchor="middle"
        fill="#9CB0A5"
        fontFamily="DM Sans, sans-serif"
        fontSize="10"
        letterSpacing="1.5"
      >
        PLAZA SERRANO
      </text>

      {/* City blocks */}
      <g fill="#19231F" stroke="#283731" strokeWidth="1">
        <rect x="28" y="34" width="110" height="72" rx="6" />
        <rect x="166" y="34" width="164" height="72" rx="6" />
        <rect x="28" y="132" width="110" height="78" rx="6" />
        <rect x="166" y="132" width="164" height="78" rx="6" />
        <rect x="358" y="132" width="134" height="78" rx="6" />
        <rect x="28" y="236" width="110" height="72" rx="6" />
        <rect x="166" y="236" width="164" height="72" rx="6" />
        <rect x="358" y="236" width="134" height="72" rx="6" />
      </g>

      {/* Streets */}
      <g stroke="#2C3D36" strokeWidth="14">
        <line x1="0" y1="119" x2="520" y2="119" />
        <line x1="0" y1="223" x2="520" y2="223" />
        <line x1="152" y1="0" x2="152" y2="340" />
        <line x1="344" y1="0" x2="344" y2="340" />
      </g>

      {/* Highlighted main avenue (Calle Thames) */}
      <line x1="0" y1="119" x2="520" y2="119" stroke="#C59B5F" strokeOpacity="0.45" strokeWidth="2.5" strokeDasharray="8 6" />

      {/* Street labels */}
      <text x="64" y="123" fill="#E6DFD1" fontFamily="DM Sans, sans-serif" fontSize="10" fontWeight="600" letterSpacing="1.2">
        CALLE THAMES
      </text>
      <text x="380" y="227" fill="#9CB0A5" fontFamily="DM Sans, sans-serif" fontSize="9.5" letterSpacing="1">
        BORGES
      </text>
      <text
        x="148"
        y="186"
        fill="#9CB0A5"
        fontFamily="DM Sans, sans-serif"
        fontSize="9.5"
        letterSpacing="1"
        transform="rotate(-90 148 186)"
      >
        COSTA RICA
      </text>
      <text
        x="340"
        y="184"
        fill="#9CB0A5"
        fontFamily="DM Sans, sans-serif"
        fontSize="9.5"
        letterSpacing="1"
        transform="rotate(-90 340 184)"
      >
        EL SALVADOR
      </text>

      {/* Atelier Pin */}
      <circle cx="248" cy="119" r="32" fill="#C59B5F" fillOpacity="0.14" />
      <circle cx="248" cy="119" r="18" fill="#C59B5F" fillOpacity="0.24" />
      <path
        d="M248 84C237 84 228 93 228 104C228 119 248 136 248 136C248 136 268 119 268 104C268 93 259 84 248 84Z"
        fill="#C59B5F"
      />
      <circle cx="248" cy="104" r="6.5" fill="#121A17" />

      {/* Floating address tag inside SVG */}
      <g transform="translate(174 146)">
        <rect width="150" height="44" rx="8" fill="#121A17" stroke="#C59B5F" strokeWidth="1.2" />
        <text x="75" y="19" textAnchor="middle" fill="#F6F3EC" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="600">
          Atelier Corte &amp; Barba
        </text>
        <text x="75" y="34" textAnchor="middle" fill="#C59B5F" fontFamily="DM Sans, sans-serif" fontSize="9.5" letterSpacing="0.8">
          THAMES 1842 · TIMBRE 1
        </text>
      </g>

      {/* Subtle compass mark */}
      <g transform="translate(466 286)">
        <circle cx="0" cy="0" r="18" fill="#121A17" stroke="#C59B5F" strokeOpacity="0.45" />
        <path d="M0 -11L4 2H-4L0 -11Z" fill="#C59B5F" />
        <path d="M0 11L4 2H-4L0 11Z" fill="#465951" />
        <text x="0" y="-14" textAnchor="middle" fill="#E6DFD1" fontFamily="DM Sans, sans-serif" fontSize="7.5">
          N
        </text>
      </g>
    </svg>
  );
}
