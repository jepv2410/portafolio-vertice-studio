import { useId } from 'react';

export default function ProductArtwork({ artwork, color, sku, edition }) {
  const uid = useId().replace(/:/g, '');
  const main = color?.hex || '#222222';
  const accent = color?.accentHex || '#F7F5F0';
  const secondary = color?.secondaryHex || '#666666';

  return (
    <svg
      viewBox="0 0 400 300"
      width="400"
      height="300"
      role="img"
      aria-label={`Ilustración editorial de producto ${sku} en color ${color?.name || ''}`}
      style={{ width: '100%', height: '100%' }}
    >
      <defs>
        <pattern
          id={`grid-${uid}`}
          width="18"
          height="18"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 18 0 L 0 0 0 18"
            fill="none"
            stroke="#09090B"
            strokeOpacity="0.14"
            strokeWidth="1.2"
          />
        </pattern>
        <pattern
          id={`dots-${uid}`}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.2" fill="#09090B" fillOpacity="0.14" />
        </pattern>
        <linearGradient id={`glow-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5F5F0" />
          <stop offset="68%" stopColor="#E9E9E2" />
          <stop offset="100%" stopColor="#D6FF4D" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Neo-brutalist Y2K zine backdrop */}
      <rect width="400" height="300" fill={`url(#glow-${uid})`} />
      <rect width="400" height="300" fill={`url(#grid-${uid})`} />
      <polygon points="0,235 400,195 400,300 0,300" fill={`url(#dots-${uid})`} />

      {/* Diagonal punk-zine tape & Y2K star bursts */}
      <polygon points="318,0 400,0 400,82" fill="#09090B" />
      <polygon points="334,0 400,0 400,66" fill="#CCFF00" />
      <path
        d="M362 12 L366 26 L380 30 L366 34 L362 48 L358 34 L344 30 L358 26 Z"
        fill="#09090B"
      />
      <path
        d="M34 218 L37 228 L47 231 L37 234 L34 244 L31 234 L21 231 L31 228 Z"
        fill="#FF1E6E"
      />

      {/* Hard brutalist floor shadow */}
      <ellipse cx="204" cy="244" rx="116" ry="15" fill="#09090B" fillOpacity="0.22" />

      {/* Crosshair registration marks */}
      <g stroke="#09090B" strokeOpacity="0.55" strokeWidth="1.8">
        <line x1="16" y1="268" x2="34" y2="268" />
        <line x1="25" y1="259" x2="25" y2="277" />
        <line x1="366" y1="268" x2="384" y2="268" />
        <line x1="375" y1="259" x2="375" y2="277" />
      </g>

      {/* Product silhouettes */}
      {artwork === 'sneaker-low' && (
        <g transform="translate(52, 92)">
          {/* Outsole */}
          <path
            d="M20 128 C20 136 30 140 50 140 L264 140 C282 140 292 132 292 122 L292 114 L20 114 Z"
            fill="#EDE8DC"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <line x1="22" y1="126" x2="290" y2="126" stroke="#111111" strokeOpacity="0.22" strokeWidth="1.5" />
          {/* Upper */}
          <path
            d="M28 114 L36 52 C38 40 48 34 62 36 L104 48 C118 52 132 42 144 30 L164 40 L212 72 C242 74 282 86 290 114 Z"
            fill={main}
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Suede heel & toe overlays */}
          <path
            d="M28 114 L34 66 L76 74 L70 114 Z"
            fill={secondary}
            stroke="#111111"
            strokeWidth="1.8"
          />
          <path
            d="M226 114 C236 90 264 88 290 114 Z"
            fill={secondary}
            stroke="#111111"
            strokeWidth="1.8"
          />
          {/* Side stripe */}
          <path
            d="M84 98 L178 72 L188 86 L92 110 Z"
            fill={accent}
            stroke="#111111"
            strokeWidth="1.6"
          />
          {/* Laces */}
          <g stroke={accent} strokeWidth="3.2" strokeLinecap="round">
            <line x1="150" y1="44" x2="168" y2="54" />
            <line x1="164" y1="53" x2="182" y2="63" />
            <line x1="178" y1="62" x2="196" y2="72" />
          </g>
        </g>
      )}

      {artwork === 'sneaker-runner' && (
        <g transform="translate(46, 86)">
          {/* Sculpted EVA midsole */}
          <path
            d="M16 130 C24 144 54 146 92 144 L268 140 C292 138 304 128 302 114 L276 106 L32 108 Z"
            fill="#F7F4EC"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M26 134 L294 128 L292 137 L38 144 Z" fill="#111111" />
          {/* Mesh upper */}
          <path
            d="M34 110 L46 46 C50 34 64 32 76 42 C96 58 124 48 142 26 L168 38 L224 72 C256 72 288 86 296 112 Z"
            fill={main}
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Technical cage */}
          <path
            d="M78 108 L114 64 L196 68 L230 108"
            fill="none"
            stroke={secondary}
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M78 108 L114 64 L196 68 L230 108"
            fill="none"
            stroke="#111111"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Heel tab */}
          <rect x="34" y="34" width="14" height="22" rx="4" fill={accent} stroke="#111111" strokeWidth="1.8" />
          <line x1="154" y1="42" x2="178" y2="54" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <line x1="170" y1="52" x2="194" y2="64" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {artwork === 'mule' && (
        <g transform="translate(64, 108)">
          {/* Cork & lug sole */}
          <path
            d="M18 112 L262 112 C272 112 276 122 266 126 L24 126 C14 126 12 116 18 112 Z"
            fill="#C79F70"
            stroke="#111111"
            strokeWidth="2.2"
          />
          <path
            d="M22 126 L262 126 L256 135 L28 135 Z"
            fill="#1D1D1D"
            stroke="#111111"
            strokeWidth="1.8"
          />
          {/* Suede body */}
          <path
            d="M32 112 C28 96 42 86 64 88 C94 90 110 68 124 44 C146 38 228 50 264 98 L264 112 Z"
            fill={main}
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Center seam & strap */}
          <path
            d="M148 44 C172 68 186 90 192 112"
            fill="none"
            stroke={secondary}
            strokeWidth="3"
          />
          <rect
            x="108"
            y="60"
            width="58"
            height="14"
            rx="4"
            transform="rotate(24 137 67)"
            fill={secondary}
            stroke="#111111"
            strokeWidth="1.8"
          />
          <rect
            x="146"
            y="67"
            width="14"
            height="14"
            rx="2"
            transform="rotate(24 153 74)"
            fill={accent}
            stroke="#111111"
            strokeWidth="1.8"
          />
        </g>
      )}

      {(artwork === 'tee-boxy' || artwork === 'tee-heavy') && (
        <g transform="translate(82, 42)">
          {/* Tee silhouette */}
          <path
            d="M78 14 C96 28 140 28 158 14 L194 26 L236 74 L196 104 L178 86 L178 202 L58 202 L58 86 L40 104 L0 74 L42 26 Z"
            fill={main}
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Collar rib */}
          <path
            d="M78 14 C94 34 142 34 158 14 C146 42 90 42 78 14 Z"
            fill={secondary}
            stroke="#111111"
            strokeWidth="1.8"
          />
          {/* Editorial chest graphic */}
          {artwork === 'tee-boxy' ? (
            <g>
              <rect x="82" y="76" width="72" height="44" fill="none" stroke={accent} strokeWidth="2" />
              <line x1="82" y1="92" x2="154" y2="92" stroke={accent} strokeWidth="1.5" />
              <text
                x="118"
                y="88"
                textAnchor="middle"
                fill={accent}
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="700"
                fontSize="10"
                letterSpacing="1.6"
              >
                TRÁNSITO
              </text>
              <text
                x="118"
                y="110"
                textAnchor="middle"
                fill={accent}
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="600"
                fontSize="8"
                letterSpacing="1.4"
              >
                280 GSM · 02
              </text>
            </g>
          ) : (
            <g>
              <circle cx="148" cy="72" r="14" fill="none" stroke={accent} strokeWidth="2" />
              <line x1="138" y1="72" x2="158" y2="72" stroke={accent} strokeWidth="1.8" />
              <line x1="148" y1="62" x2="148" y2="82" stroke={accent} strokeWidth="1.8" />
              <text
                x="88"
                y="74"
                fill={accent}
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="700"
                fontSize="9"
                letterSpacing="1.5"
              >
                10°30&apos;N
              </text>
            </g>
          )}
          {/* Hem stitch */}
          <line x1="60" y1="192" x2="176" y2="192" stroke={accent} strokeOpacity="0.35" strokeDasharray="3 3" strokeWidth="1.2" />
        </g>
      )}

      {artwork === 'longsleeve' && (
        <g transform="translate(54, 42)">
          <path
            d="M108 14 C126 28 166 28 184 14 L222 28 L286 156 L254 170 L214 92 L214 202 L78 202 L78 92 L38 170 L6 156 L70 28 Z"
            fill={main}
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M108 14 C124 34 168 34 184 14 C172 42 120 42 108 14 Z"
            fill={secondary}
            stroke="#111111"
            strokeWidth="1.8"
          />
          {/* Exposed flatlock seams */}
          <line x1="108" y1="36" x2="78" y2="92" stroke={accent} strokeOpacity="0.45" strokeDasharray="4 3" strokeWidth="1.5" />
          <line x1="184" y1="36" x2="214" y2="92" stroke={accent} strokeOpacity="0.45" strokeDasharray="4 3" strokeWidth="1.5" />
          {/* Waffle texture bars */}
          <g stroke={accent} strokeOpacity="0.2" strokeWidth="1.2">
            <line x1="94" y1="74" x2="198" y2="74" />
            <line x1="94" y1="90" x2="198" y2="90" />
            <line x1="94" y1="106" x2="198" y2="106" />
            <line x1="94" y1="122" x2="198" y2="122" />
            <line x1="94" y1="138" x2="198" y2="138" />
          </g>
          <rect x="116" y="76" width="60" height="22" rx="2" fill={secondary} stroke="#111111" strokeWidth="1.5" />
          <text
            x="146"
            y="91"
            textAnchor="middle"
            fill={accent}
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="700"
            fontSize="9"
            letterSpacing="1.2"
          >
            EST. 04
          </text>
        </g>
      )}

      {(artwork === 'cap-5panel' || artwork === 'cap-dad') && (
        <g transform="translate(76, 86)">
          {/* Crown */}
          <path
            d="M34 106 C34 42 78 16 134 16 C188 16 218 46 218 102 L34 106 Z"
            fill={main}
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Panel seams */}
          {artwork === 'cap-5panel' ? (
            <>
              <path d="M52 104 L108 42 L214 78" fill="none" stroke="#111111" strokeWidth="1.8" />
              <rect x="136" y="62" width="44" height="20" rx="2" fill={accent} stroke="#111111" strokeWidth="1.6" />
              <text
                x="158"
                y="76"
                textAnchor="middle"
                fill={main}
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="700"
                fontSize="8.5"
                letterSpacing="1"
              >
                NÓMADA
              </text>
            </>
          ) : (
            <>
              <path d="M128 16 C112 46 108 76 112 104" fill="none" stroke="#111111" strokeWidth="1.6" />
              <path d="M128 16 C158 42 174 72 178 102" fill="none" stroke="#111111" strokeWidth="1.6" />
              <circle cx="128" cy="14" r="5" fill={secondary} stroke="#111111" strokeWidth="1.8" />
              <text
                x="148"
                y="74"
                textAnchor="middle"
                fill={accent}
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="700"
                fontSize="13"
                letterSpacing="2"
              >
                NU.
              </text>
            </>
          )}
          {/* Visor */}
          <path
            d="M150 98 C196 92 240 100 262 118 C236 126 184 122 126 114 Z"
            fill={secondary}
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Strap detail */}
          <rect x="20" y="96" width="24" height="10" rx="3" fill={secondary} stroke="#111111" strokeWidth="1.6" />
        </g>
      )}

      {artwork === 'crossbody' && (
        <g transform="translate(88, 44)">
          {/* Strap */}
          <path
            d="M44 86 C44 10 180 10 180 86"
            fill="none"
            stroke="#111111"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M44 86 C44 10 180 10 180 86"
            fill="none"
            stroke={secondary}
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Bag body */}
          <rect
            x="28"
            y="78"
            width="168"
            height="118"
            rx="16"
            fill={main}
            stroke="#111111"
            strokeWidth="2.4"
          />
          {/* Ripstop front pocket */}
          <rect
            x="44"
            y="104"
            width="136"
            height="74"
            rx="9"
            fill={secondary}
            stroke="#111111"
            strokeWidth="1.8"
          />
          {/* YKK zip line */}
          <line x1="44" y1="118" x2="180" y2="118" stroke="#111111" strokeWidth="2.4" />
          <rect x="148" y="114" width="16" height="8" rx="2" fill={accent} stroke="#111111" strokeWidth="1.4" />
          {/* Woven label */}
          <rect x="58" y="142" width="44" height="20" rx="2" fill={accent} stroke="#111111" strokeWidth="1.4" />
          <text
            x="80"
            y="155"
            textAnchor="middle"
            fill={main}
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="700"
            fontSize="8.5"
            letterSpacing="1"
          >
            3L·NU
          </text>
        </g>
      )}

      {artwork === 'socks' && (
        <g transform="translate(96, 42)">
          {/* Back sock */}
          <g transform="translate(56, 12)">
            <path
              d="M36 0 L92 0 L92 108 L138 148 C148 158 142 178 124 182 L58 176 C42 174 36 160 36 144 Z"
              fill={secondary}
              stroke="#111111"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <line x1="36" y1="22" x2="92" y2="22" stroke={accent} strokeWidth="3" />
            <line x1="36" y1="32" x2="92" y2="32" stroke={accent} strokeWidth="2" />
          </g>
          {/* Front sock */}
          <g transform="translate(0, 0)">
            <path
              d="M36 0 L92 0 L92 112 L138 154 C148 164 142 184 124 188 L58 182 C42 180 36 166 36 150 Z"
              fill={main}
              stroke="#111111"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <line x1="36" y1="22" x2="92" y2="22" stroke={accent} strokeWidth="3.5" />
            <line x1="36" y1="33" x2="92" y2="33" stroke={accent} strokeWidth="2" />
            <text
              x="64"
              y="64"
              textAnchor="middle"
              fill={accent}
              fontFamily="Space Grotesk, sans-serif"
              fontWeight="700"
              fontSize="11"
              letterSpacing="1.6"
            >
              NU
            </text>
          </g>
        </g>
      )}

      {/* Bold industrial spec footer inside artboard */}
      <rect x="76" y="264" width="248" height="24" fill="#09090B" />
      <text
        x="200"
        y="280"
        textAnchor="middle"
        fill="#CCFF00"
        fontFamily="Space Mono, monospace"
        fontSize="10"
        fontWeight="700"
        letterSpacing="1.8"
      >
        {edition}
      </text>
    </svg>
  );
}
