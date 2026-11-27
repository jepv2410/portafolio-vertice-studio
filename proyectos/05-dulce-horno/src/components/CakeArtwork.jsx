import { useId } from 'react';
import {
  FILLING_OPTIONS,
  FROSTING_OPTIONS,
  SIZE_OPTIONS,
  SPONGE_OPTIONS,
} from '../data/bakeryData';

function EdibleFlowers({ cx, y, scale = 1 }) {
  return (
    <g transform={`translate(${cx}, ${y}) scale(${scale})`}>
      {/* Left warm rose blossom */}
      <g transform="translate(-44, 4)">
        <ellipse cx="-7" cy="2" rx="7" ry="4" fill="#6F8C74" transform="rotate(-22)" />
        <circle cx="0" cy="-3" r="4.8" fill="#E89A8E" />
        <circle cx="4.5" cy="1" r="4.5" fill="#F2B8AE" />
        <circle cx="-4.5" cy="1" r="4.5" fill="#E28476" />
        <circle cx="0" cy="4.5" r="4.2" fill="#F5C6BD" />
        <circle cx="0" cy="0.5" r="2.5" fill="#F6D57C" />
      </g>
      {/* Center chamomile / white blossom */}
      <g transform="translate(8, -2)">
        <ellipse cx="9" cy="4" rx="6.5" ry="3.5" fill="#7D9A82" transform="rotate(20)" />
        <circle cx="0" cy="-4.5" r="3.6" fill="#FFFDF9" stroke="#EEDBC8" strokeWidth="0.6" />
        <circle cx="4.3" cy="-1.2" r="3.6" fill="#FFFDF9" stroke="#EEDBC8" strokeWidth="0.6" />
        <circle cx="2.7" cy="3.7" r="3.6" fill="#FFFDF9" stroke="#EEDBC8" strokeWidth="0.6" />
        <circle cx="-2.7" cy="3.7" r="3.6" fill="#FFFDF9" stroke="#EEDBC8" strokeWidth="0.6" />
        <circle cx="-4.3" cy="-1.2" r="3.6" fill="#FFFDF9" stroke="#EEDBC8" strokeWidth="0.6" />
        <circle cx="0" cy="0" r="2.6" fill="#E6B24C" />
      </g>
      {/* Right terracotta petal spray */}
      <g transform="translate(46, 5)">
        <ellipse cx="6" cy="2" rx="6" ry="3.2" fill="#6E8A73" transform="rotate(16)" />
        <circle cx="0" cy="-2.5" r="4" fill="#D57A6B" />
        <circle cx="3.8" cy="1.2" r="3.8" fill="#E69E91" />
        <circle cx="-3.6" cy="1.2" r="3.8" fill="#C96A5B" />
        <circle cx="0" cy="0.6" r="2" fill="#F7DC91" />
      </g>
    </g>
  );
}

function FreshFruits({ cx, y, scale = 1 }) {
  return (
    <g transform={`translate(${cx}, ${y}) scale(${scale})`}>
      {/* Mint leaves */}
      <ellipse cx="-26" cy="2" rx="9" ry="4.5" fill="#5D8266" transform="rotate(-24 -26 2)" />
      <ellipse cx="26" cy="2" rx="9" ry="4.5" fill="#6E9477" transform="rotate(22 26 2)" />
      {/* Strawberry left */}
      <g transform="translate(-20, -2) rotate(-14)">
        <path d="M0 -10 C6 -10 9 -4 7 4 C5 9 2 11 0 11 C-2 11 -5 9 -7 4 C-9 -4 -6 -10 0 -10 Z" fill="#C93F3C" />
        <circle cx="-2.5" cy="-2" r="0.8" fill="#F8D29B" />
        <circle cx="2.5" cy="-3" r="0.8" fill="#F8D29B" />
        <circle cx="0" cy="3" r="0.8" fill="#F8D29B" />
        <path d="M-5 -9 L0 -6 L5 -9 L2 -12 L0 -9 L-2 -12 Z" fill="#4D7554" />
      </g>
      {/* Strawberry right */}
      <g transform="translate(18, -1) rotate(12)">
        <path d="M0 -9 C5.5 -9 8 -3.5 6.5 3.5 C4.5 8 1.8 10 0 10 C-1.8 10 -4.5 8 -6.5 3.5 C-8 -3.5 -5.5 -9 0 -9 Z" fill="#B93334" />
        <circle cx="-2" cy="-1.5" r="0.75" fill="#F8D29B" />
        <circle cx="2" cy="1.5" r="0.75" fill="#F8D29B" />
        <path d="M-4 -8 L0 -5.5 L4 -8 L1.5 -10.5 L0 -8 L-1.5 -10.5 Z" fill="#4D7554" />
      </g>
      {/* Blueberries */}
      <circle cx="-3" cy="3" r="4.6" fill="#4A557D" />
      <circle cx="-4.3" cy="1.7" r="1.2" fill="#7C89B8" />
      <circle cx="5" cy="4" r="4.2" fill="#3C466B" />
      <circle cx="4" cy="2.8" r="1.1" fill="#707CAD" />
      {/* Raspberry center */}
      <g transform="translate(0, -5)">
        <circle cx="-2.5" cy="0" r="3" fill="#B5385A" />
        <circle cx="2.5" cy="0" r="3" fill="#B5385A" />
        <circle cx="0" cy="-3" r="3" fill="#C94669" />
        <circle cx="0" cy="2" r="2.8" fill="#9E2D4C" />
      </g>
    </g>
  );
}

function Macarons({ cx, y, scale = 1 }) {
  const items = [
    { x: -34, dy: 2, rot: -12, shell: '#E7A39A', cream: '#FFF6EB' },
    { x: -11, dy: -4, rot: 4, shell: '#F1D48A', cream: '#FFF9EC' },
    { x: 14, dy: -3, rot: -6, shell: '#B6C9B9', cream: '#FFF9F2' },
    { x: 35, dy: 3, rot: 14, shell: '#DF8E7F', cream: '#FFF5EB' },
  ];

  return (
    <g transform={`translate(${cx}, ${y}) scale(${scale})`}>
      {items.map((m, idx) => (
        <g key={idx} transform={`translate(${m.x}, ${m.dy}) rotate(${m.rot})`}>
          <ellipse cx="0" cy="-4.5" rx="10" ry="4.5" fill={m.shell} />
          <rect x="-9.5" y="-1.5" width="19" height="3.4" rx="1.6" fill={m.cream} />
          <ellipse cx="0" cy="3.8" rx="9.8" ry="4.1" fill={m.shell} />
          <path d="M-7 -5.5 Q0 -8 7 -5.5" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

function CakeTopper({ cx, y, text }) {
  const shortLabel = text && text.trim().length > 0
    ? text.trim().slice(0, 18)
    : 'Feliz Día';

  return (
    <g transform={`translate(${cx}, ${y})`}>
      <line x1="-18" y1="6" x2="-18" y2="-28" stroke="#C59348" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="18" y1="6" x2="18" y2="-28" stroke="#C59348" strokeWidth="2.4" strokeLinecap="round" />
      <rect
        x="-56"
        y="-56"
        width="112"
        height="34"
        rx="17"
        fill="#FFFBF5"
        stroke="#C59348"
        strokeWidth="2.2"
      />
      <rect
        x="-52"
        y="-52"
        width="104"
        height="26"
        rx="13"
        fill="none"
        stroke="#E8CFA0"
        strokeWidth="1"
      />
      <text
        x="0"
        y="-34"
        textAnchor="middle"
        fill="#7E5724"
        fontSize="11.5"
        fontFamily="Fraunces, Georgia, serif"
        fontStyle="italic"
        fontWeight="600"
      >
        {shortLabel}
      </text>
    </g>
  );
}

function CakeTier({
  x,
  y,
  width,
  height,
  sponge,
  filling,
  frosting,
  idPrefix,
}) {
  const rx = 10;
  const dripCount = Math.max(5, Math.floor(width / 22));
  const step = width / dripCount;
  const drips = Array.from({ length: dripCount }, (_, i) => {
    const dx = x + step * i + step * 0.5;
    const len = 10 + ((i * 7) % 13);
    return { dx, len };
  });

  const spongeStripeY1 = y + height * 0.24;
  const spongeStripeY2 = y + height * 0.62;
  const fillingY = y + height * 0.46;

  return (
    <g>
      <defs>
        <clipPath id={`${idPrefix}-clip`}>
          <rect x={x} y={y} width={width} height={height} rx={rx} />
        </clipPath>
      </defs>

      {/* Main tier body */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={rx}
        fill={frosting.isNaked ? sponge.color : frosting.bodyColor}
        stroke="#E4D2BE"
        strokeWidth="1.2"
      />

      <g clipPath={`url(#${idPrefix}-clip)`}>
        {frosting.isNaked ? (
          <>
            {/* Semi-naked artisan sponge & filling bands */}
            <rect x={x} y={fillingY - 5} width={width} height="10" fill={filling.color} opacity="0.92" />
            <rect x={x} y={y} width={width} height={height} fill={frosting.bodyColor} opacity="0.46" />
            <rect x={x} y={spongeStripeY1} width={width} height="11" fill={sponge.color} opacity="0.58" />
            <rect x={x} y={spongeStripeY2} width={width} height="12" fill={sponge.color} opacity="0.55" />
            <rect x={x} y={fillingY - 3} width={width} height="6" fill={filling.color} opacity="0.88" />
          </>
        ) : (
          <>
            {/* Soft shading + subtle spatula ridges */}
            <rect x={x + width * 0.68} y={y} width={width * 0.32} height={height} fill={frosting.shadeColor} opacity="0.45" />
            <line x1={x} y1={y + height * 0.34} x2={x + width} y2={y + height * 0.34} stroke={frosting.shadeColor} strokeWidth="1" opacity="0.45" />
            <line x1={x} y1={y + height * 0.68} x2={x + width} y2={y + height * 0.68} stroke={frosting.shadeColor} strokeWidth="1" opacity="0.45" />
          </>
        )}

        {/* Top icing glaze + artisan drips */}
        {frosting.dripColor && (
          <g>
            <rect x={x} y={y} width={width} height="14" fill={frosting.dripColor} opacity="0.95" />
            {drips.map((d, idx) => (
              <path
                key={idx}
                d={`M${d.dx - 7} ${y + 11} Q${d.dx - 5} ${y + 12 + d.len} ${d.dx} ${y + 12 + d.len} Q${d.dx + 5} ${y + 12 + d.len} ${d.dx + 7} ${y + 11} Z`}
                fill={frosting.dripColor}
                opacity="0.95"
              />
            ))}
          </g>
        )}

        {/* Highlight sheen on left */}
        <rect x={x + 10} y={y + 8} width="10" height={height - 16} rx="5" fill="#FFFFFF" opacity="0.22" />
      </g>

      {/* Top rim ellipse for dimensional bakery feel */}
      <ellipse
        cx={x + width / 2}
        cy={y + 3}
        rx={width / 2 - 2}
        ry="7"
        fill={frosting.dripColor || frosting.bodyColor}
        stroke="#E4D2BE"
        strokeWidth="0.9"
      />

      {/* Base piped pearls */}
      {Array.from({ length: Math.floor(width / 14) }, (_, idx) => {
        const px = x + 8 + idx * 14;
        return (
          <circle
            key={idx}
            cx={px}
            cy={y + height - 2}
            r="4.2"
            fill={frosting.bodyColor}
            stroke={frosting.shadeColor}
            strokeWidth="0.8"
          />
        );
      })}
    </g>
  );
}

export function CustomCakePreview({
  sizeId,
  spongeId,
  fillingId,
  frostingId,
  extrasIds,
  dedication,
  compact = false,
}) {
  const uid = useId().replace(/:/g, '');
  const size = SIZE_OPTIONS.find((s) => s.id === sizeId) || SIZE_OPTIONS[1];
  const sponge = SPONGE_OPTIONS.find((s) => s.id === spongeId) || SPONGE_OPTIONS[0];
  const filling = FILLING_OPTIONS.find((f) => f.id === fillingId) || FILLING_OPTIONS[0];
  const frosting = FROSTING_OPTIONS.find((f) => f.id === frostingId) || FROSTING_OPTIONS[0];

  const isTwoTier = size.tiers === 2;
  const bottomWidth = size.id === '6' ? 148 : size.id === '12' ? 178 : 196;
  const bottomHeight = size.id === '6' ? 66 : size.id === '12' ? 86 : 74;
  const bottomY = 232 - bottomHeight;
  const bottomX = 160 - bottomWidth / 2;

  const topWidth = 128;
  const topHeight = 58;
  const topY = bottomY - topHeight + 3;
  const topX = 160 - topWidth / 2;

  const crownY = isTwoTier ? topY : bottomY;
  const crownScale = isTwoTier ? 0.85 : size.id === '6' ? 0.88 : 1;

  const hasTopper = extrasIds.includes('topper');
  const hasFruits = extrasIds.includes('frutas');
  const hasMacarons = extrasIds.includes('macarons');
  const hasFlores = extrasIds.includes('flores');

  return (
    <div className={`cake-preview-stage ${compact ? 'cake-preview-stage--compact' : ''}`}>
      <svg
        viewBox="0 0 320 295"
        className="cake-preview-svg"
        role="img"
        aria-label={`Vista previa de torta para ${size.label}, bizcocho de ${sponge.label}, relleno de ${filling.label} y cobertura ${frosting.label}`}
      >
        <defs>
          <radialGradient id={`warmHalo-${uid}`} cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#F5E4D3" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FDF8F3" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm artisan halo */}
        <circle cx="160" cy="150" r="128" fill={`url(#warmHalo-${uid})`} />

        {/* Ceramic Cake Pedestal */}
        <ellipse cx="160" cy="272" rx="92" ry="11" fill="#E9D8C5" opacity="0.7" />
        <path d="M138 242 L182 242 L192 268 Q160 276 128 268 Z" fill="#F6EEE4" stroke="#DECBB6" strokeWidth="1.5" />
        <ellipse cx="160" cy="240" rx="112" ry="14" fill="#FFFDF9" stroke="#DECBB6" strokeWidth="1.6" />
        <ellipse cx="160" cy="238" rx="98" ry="9" fill="#F8EFE4" />

        {/* Topper behind crown */}
        {hasTopper && <CakeTopper cx={160} y={crownY - 2} text={dedication} />}

        {/* Bottom Tier */}
        <CakeTier
          x={bottomX}
          y={bottomY}
          width={bottomWidth}
          height={bottomHeight}
          sponge={sponge}
          filling={filling}
          frosting={frosting}
          idPrefix={`bottom-${uid}`}
        />

        {/* Second Tier for 20 personas */}
        {isTwoTier && (
          <CakeTier
            x={topX}
            y={topY}
            width={topWidth}
            height={topHeight}
            sponge={sponge}
            filling={filling}
            frosting={frosting}
            idPrefix={`top-${uid}`}
          />
        )}

        {/* Extras on cake crown */}
        {hasMacarons && <Macarons cx={160} y={crownY - 3} scale={crownScale} />}
        {hasFlores && <EdibleFlowers cx={160} y={crownY - 1} scale={crownScale} />}
        {hasFruits && <FreshFruits cx={160} y={crownY - 2} scale={crownScale} />}

        {/* Subtle default artisan garnish when no extras selected */}
        {!hasFruits && !hasMacarons && !hasFlores && (
          <g transform={`translate(160, ${crownY - 1})`}>
            <circle cx="-18" cy="1" r="3" fill="#D59A6E" opacity="0.6" />
            <circle cx="0" cy="-2" r="3.6" fill="#C96A5B" opacity="0.65" />
            <circle cx="18" cy="1" r="3" fill="#D59A6E" opacity="0.6" />
          </g>
        )}
      </svg>

      {!compact && (
        <div className="cake-preview-layers-strip" aria-label="Detalle de capas interiores">
          <div className="layer-swatch-card">
            <span className="layer-swatch-title">Corte interior</span>
            <div className="slice-stack" aria-hidden="true">
              <span style={{ backgroundColor: frosting.bodyColor, borderColor: '#DECBB6' }} />
              <span style={{ backgroundColor: sponge.color }} />
              <span style={{ backgroundColor: filling.color }} />
              <span style={{ backgroundColor: sponge.color }} />
              <span style={{ backgroundColor: filling.color }} />
            </div>
            <div className="layer-swatch-labels">
              <span>{sponge.label}</span>
              <span>·</span>
              <span>{filling.label}</span>
            </div>
          </div>

          {dedication && dedication.trim().length > 0 && (
            <div className="dedication-mini-card">
              <span className="dedication-mini-eyebrow">Tarjeta manuscrita</span>
              <p className="dedication-mini-text">“{dedication.trim()}”</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function ReadyCakeArt({ variant }) {
  const presets = {
    'red-velvet': {
      sizeId: '12',
      spongeId: 'red-velvet',
      fillingId: 'mascarpone',
      frostingId: 'buttercream',
      extrasIds: ['frutas'],
    },
    maracuya: {
      sizeId: '6',
      spongeId: 'vainilla',
      fillingId: 'curd-limon',
      frostingId: 'merengue',
      extrasIds: ['flores'],
    },
    chocolate: {
      sizeId: '12',
      spongeId: 'chocolate',
      fillingId: 'ganache',
      frostingId: 'ganache-oscuro',
      extrasIds: ['frutas'],
    },
    limon: {
      sizeId: '6',
      spongeId: 'limon',
      fillingId: 'curd-limon',
      frostingId: 'buttercream',
      extrasIds: ['macarons'],
    },
    'naked-berries': {
      sizeId: '12',
      spongeId: 'vainilla',
      fillingId: 'frutilla',
      frostingId: 'naked',
      extrasIds: ['frutas', 'flores'],
    },
  };

  const cfg = presets[variant] || presets['red-velvet'];

  return (
    <CustomCakePreview
      sizeId={cfg.sizeId}
      spongeId={cfg.spongeId}
      fillingId={cfg.fillingId}
      frostingId={cfg.frostingId}
      extrasIds={cfg.extrasIds}
      dedication=""
      compact
    />
  );
}
