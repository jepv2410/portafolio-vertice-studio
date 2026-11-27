function BurgerBase({
  doublePatty = false,
  spicy = false,
  mushrooms = false,
  portobello = false,
  cheeseColor = '#F4B63F',
}) {
  return (
    <g>
      <ellipse cx="100" cy="113" rx="58" ry="10" fill="#0B0908" opacity="0.55" />
      {/* Bottom brioche */}
      <rect x="46" y="96" width="108" height="17" rx="8.5" fill="#C97B3A" />
      <rect x="48" y="96" width="104" height="5" rx="2.5" fill="#DDA05D" opacity="0.6" />
      {/* Lettuce wave */}
      <path
        d="M42 96c6-7 14 2 21-4 7-6 14 3 22-3 8-5 15 3 23-3 8-6 15 3 23-3 7-5 14 3 21-2 4-3 6 4 2 8H44c-4-2-4-4-2-3Z"
        fill="#57A75B"
      />
      {/* Main patty / portobello */}
      {portobello ? (
        <g>
          <path d="M46 84c0-10 24-16 54-16s54 6 54 16c0 7-10 11-54 11S46 91 46 84Z" fill="#6D4B3B" />
          <path d="M56 80c12-4 32-5 44-5s32 1 44 5" stroke="#452D22" strokeWidth="3" strokeLinecap="round" />
          <path d="M62 88h76" stroke="#3D261C" strokeWidth="2.5" strokeDasharray="8 8" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <rect x="44" y="79" width="112" height="16" rx="8" fill="#5B2C1E" />
          <line x1="60" y1="84" x2="72" y2="91" stroke="#2D130C" strokeWidth="3" strokeLinecap="round" />
          <line x1="88" y1="83" x2="100" y2="91" stroke="#2D130C" strokeWidth="3" strokeLinecap="round" />
          <line x1="116" y1="83" x2="128" y2="91" stroke="#2D130C" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {/* Melting cheese */}
      <path
        d="M44 79h112v6c-12 0-16 11-24 11s-12-10-22-10-12 13-20 13-11-12-21-12-13 6-25 4V79Z"
        fill={cheeseColor}
      />
      {/* Optional second patty */}
      {doublePatty && (
        <g>
          <rect x="46" y="64" width="108" height="15" rx="7.5" fill="#4E2418" />
          <line x1="64" y1="68" x2="75" y2="75" stroke="#26100A" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="94" y1="68" x2="105" y2="75" stroke="#26100A" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="124" y1="68" x2="135" y2="75" stroke="#26100A" strokeWidth="2.8" strokeLinecap="round" />
          <path
            d="M48 64h104v4c-10 1-14 9-21 9s-11-7-20-7-12 8-19 8-12-8-22-8-12 5-22 3v-9Z"
            fill={cheeseColor}
            opacity="0.95"
          />
        </g>
      )}
      {/* Mushrooms or spicy jalapeños */}
      {mushrooms && (
        <g fill="#B6957A">
          <ellipse cx="70" cy="74" rx="11" ry="5" />
          <ellipse cx="101" cy="73" rx="12" ry="5" />
          <ellipse cx="131" cy="74" rx="11" ry="5" />
          <ellipse cx="86" cy="76" rx="9" ry="4" fill="#8C6D54" />
          <ellipse cx="117" cy="76" rx="9" ry="4" fill="#8C6D54" />
        </g>
      )}
      {spicy && (
        <g>
          <ellipse cx="68" cy="61" rx="8" ry="4" fill="#49A84C" stroke="#255B27" strokeWidth="2" />
          <ellipse cx="100" cy="60" rx="9" ry="4" fill="#49A84C" stroke="#255B27" strokeWidth="2" />
          <ellipse cx="132" cy="61" rx="8" ry="4" fill="#49A84C" stroke="#255B27" strokeWidth="2" />
          <path d="M52 63c18 5 78 5 96 0" stroke="#D94528" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}
      {/* Top brioche dome */}
      <path
        d={
          doublePatty
            ? 'M45 62C47 36 69 24 100 24s53 12 55 38H45Z'
            : 'M45 76C47 48 69 35 100 35s53 13 55 41H45Z'
        }
        fill="#D6863E"
      />
      <path
        d={
          doublePatty
            ? 'M58 45c8-11 24-16 42-16 14 0 26 3 35 10'
            : 'M58 56c8-11 24-16 42-16 14 0 26 3 35 10'
        }
        stroke="#F2BC79"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.45"
        fill="none"
      />
      {/* Sesame seeds */}
      <g fill="#F8E7C9">
        <ellipse cx="76" cy={doublePatty ? 40 : 51} rx="3.2" ry="1.6" transform={`rotate(-18 76 ${doublePatty ? 40 : 51})`} />
        <ellipse cx="95" cy={doublePatty ? 35 : 46} rx="3.2" ry="1.6" transform={`rotate(8 95 ${doublePatty ? 35 : 46})`} />
        <ellipse cx="116" cy={doublePatty ? 38 : 49} rx="3.2" ry="1.6" transform={`rotate(22 116 ${doublePatty ? 38 : 49})`} />
        <ellipse cx="130" cy={doublePatty ? 47 : 58} rx="3" ry="1.5" transform={`rotate(30 130 ${doublePatty ? 47 : 58})`} />
        <ellipse cx="64" cy={doublePatty ? 49 : 60} rx="3" ry="1.5" transform={`rotate(-28 64 ${doublePatty ? 49 : 60})`} />
      </g>
    </g>
  );
}

function FriesMini({ x = 148, y = 46 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="6" y="4" width="6" height="28" rx="2.5" fill="#F2BE4F" transform="rotate(-10 9 18)" />
      <rect x="14" y="0" width="6" height="32" rx="2.5" fill="#E3A536" />
      <rect x="22" y="3" width="6" height="29" rx="2.5" fill="#F7CC6B" transform="rotate(8 25 18)" />
      <rect x="29" y="8" width="6" height="25" rx="2.5" fill="#E3A536" transform="rotate(14 32 20)" />
      <path d="M2 24h36l-4 32H6L2 24Z" fill="#C74720" />
      <path d="M12 38h16" stroke="#F5EFE6" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
    </g>
  );
}

function DrinkMini({ x = 10, y = 38, liquid = '#C97B2B', straw = '#E85D2A' }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1="22" y1="-8" x2="17" y2="24" stroke={straw} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M6 16h28l-4 46H10L6 16Z" fill="#F5EFE6" opacity="0.16" stroke="#F5EFE6" strokeOpacity="0.35" strokeWidth="1.5" />
      <path d="M8.5 26h23l-3 34H11.5L8.5 26Z" fill={liquid} opacity="0.92" />
      <circle cx="16" cy="36" r="3" fill="#F5EFE6" opacity="0.45" />
      <circle cx="24" cy="44" r="2.5" fill="#F5EFE6" opacity="0.4" />
    </g>
  );
}

const ART_BG = {
  'combo-brasa': 'radial-gradient(circle at 50% 42%, rgba(232,93,42,0.34), rgba(31,26,23,0.95) 74%)',
  'combo-picante': 'radial-gradient(circle at 52% 40%, rgba(226,64,45,0.38), rgba(31,26,23,0.95) 74%)',
  'combo-verde': 'radial-gradient(circle at 50% 42%, rgba(88,184,114,0.28), rgba(31,26,23,0.95) 74%)',
  'burger-casa': 'radial-gradient(circle at 50% 45%, rgba(232,126,42,0.32), rgba(31,26,23,0.95) 74%)',
  'burger-hongos': 'radial-gradient(circle at 50% 45%, rgba(196,149,106,0.28), rgba(31,26,23,0.95) 74%)',
  'burger-diabla': 'radial-gradient(circle at 50% 42%, rgba(235,72,46,0.38), rgba(31,26,23,0.95) 74%)',
  'burger-portobello': 'radial-gradient(circle at 50% 45%, rgba(92,196,126,0.28), rgba(31,26,23,0.95) 74%)',
  'side-papas': 'radial-gradient(circle at 50% 45%, rgba(242,188,75,0.28), rgba(31,26,23,0.95) 74%)',
  'side-aros': 'radial-gradient(circle at 50% 45%, rgba(227,138,54,0.3), rgba(31,26,23,0.95) 74%)',
  'side-tequenos': 'radial-gradient(circle at 50% 45%, rgba(232,116,42,0.3), rgba(31,26,23,0.95) 74%)',
  'drink-papelon': 'radial-gradient(circle at 50% 45%, rgba(222,150,52,0.32), rgba(31,26,23,0.95) 74%)',
  'drink-limonada': 'radial-gradient(circle at 50% 45%, rgba(114,209,138,0.28), rgba(31,26,23,0.95) 74%)',
  'dessert-brownie': 'radial-gradient(circle at 50% 45%, rgba(182,92,58,0.34), rgba(31,26,23,0.95) 74%)',
  'dessert-marquesa': 'radial-gradient(circle at 50% 45%, rgba(204,132,82,0.3), rgba(31,26,23,0.95) 74%)',
};

export function DishArt({ type, compact = false }) {
  const bg = ART_BG[type] || ART_BG['burger-casa'];

  return (
    <div
      className={`dish-art ${compact ? 'dish-art--compact' : ''}`}
      style={{ background: bg }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 130" className="dish-art__svg" focusable="false">
        {/* Subtle ember sparks */}
        <circle cx="28" cy="24" r="2" fill="#E85D2A" opacity="0.65" />
        <circle cx="174" cy="22" r="2.4" fill="#F4B63F" opacity="0.55" />
        <circle cx="162" cy="36" r="1.5" fill="#E85D2A" opacity="0.5" />

        {type === 'combo-brasa' && (
          <g>
            <DrinkMini x={8} y={36} liquid="#B86B24" />
            <FriesMini x={150} y={44} />
            <g transform="translate(0 4) scale(0.92) translate(8 4)">
              <BurgerBase doublePatty />
            </g>
          </g>
        )}

        {type === 'combo-picante' && (
          <g>
            <DrinkMini x={8} y={36} liquid="#95D16B" straw="#F4B63F" />
            <g transform="translate(152 62)">
              <ellipse cx="18" cy="36" rx="18" ry="12" fill="none" stroke="#E09438" strokeWidth="8" />
              <ellipse cx="20" cy="22" rx="16" ry="10" fill="none" stroke="#F0AF4D" strokeWidth="7" />
            </g>
            <g transform="translate(0 4) scale(0.92) translate(8 4)">
              <BurgerBase doublePatty spicy cheeseColor="#F6DA86" />
            </g>
          </g>
        )}

        {type === 'combo-verde' && (
          <g>
            <DrinkMini x={8} y={38} liquid="#8AC76B" straw="#5CC47E" />
            <FriesMini x={150} y={46} />
            <g transform="translate(0 6) scale(0.92) translate(8 4)">
              <BurgerBase portobello cheeseColor="#F2ECE0" />
            </g>
          </g>
        )}

        {type === 'burger-casa' && <BurgerBase />}

        {type === 'burger-hongos' && <BurgerBase mushrooms cheeseColor="#F2E2B6" />}

        {type === 'burger-diabla' && <BurgerBase doublePatty spicy cheeseColor="#F5D378" />}

        {type === 'burger-portobello' && <BurgerBase portobello cheeseColor="#F3EBD8" />}

        {type === 'side-papas' && (
          <g>
            <ellipse cx="100" cy="112" rx="56" ry="10" fill="#0B0908" opacity="0.55" />
            {/* Fries fan */}
            <rect x="64" y="26" width="11" height="58" rx="4" fill="#F2BE4F" transform="rotate(-18 69 55)" />
            <rect x="78" y="18" width="11" height="64" rx="4" fill="#E39D34" transform="rotate(-7 83 50)" />
            <rect x="94" y="15" width="12" height="66" rx="4" fill="#F7CD68" />
            <rect x="111" y="19" width="11" height="62" rx="4" fill="#E39D34" transform="rotate(8 116 50)" />
            <rect x="125" y="28" width="11" height="56" rx="4" fill="#F2BE4F" transform="rotate(18 130 56)" />
            {/* Basket */}
            <path d="M52 62h96l-10 46H62L52 62Z" fill="#3B2B23" stroke="#E85D2A" strokeWidth="2.5" />
            <path d="M62 78h76M66 92h68" stroke="#F5EFE6" strokeOpacity="0.22" strokeWidth="2" />
            {/* Dip ramekin */}
            <ellipse cx="152" cy="96" rx="20" ry="11" fill="#2A221E" stroke="#F5EFE6" strokeOpacity="0.25" strokeWidth="2" />
            <ellipse cx="152" cy="93" rx="15" ry="7" fill="#F3E5C8" />
            <circle cx="150" cy="93" r="2" fill="#57A75B" />
          </g>
        )}

        {type === 'side-aros' && (
          <g>
            <ellipse cx="100" cy="112" rx="58" ry="10" fill="#0B0908" opacity="0.55" />
            <ellipse cx="88" cy="88" rx="40" ry="20" fill="none" stroke="#C97428" strokeWidth="14" />
            <ellipse cx="88" cy="88" rx="40" ry="20" fill="none" stroke="#EDAE4E" strokeWidth="6" strokeDasharray="16 10" opacity="0.65" />
            <ellipse cx="106" cy="64" rx="34" ry="17" fill="none" stroke="#D9842E" strokeWidth="13" />
            <ellipse cx="94" cy="44" rx="26" ry="13" fill="none" stroke="#F0B14C" strokeWidth="11" />
            <ellipse cx="150" cy="98" rx="19" ry="10" fill="#2B221D" />
            <ellipse cx="150" cy="95" rx="14" ry="6.5" fill="#8C2618" />
          </g>
        )}

        {type === 'side-tequenos' && (
          <g>
            <ellipse cx="100" cy="112" rx="60" ry="10" fill="#0B0908" opacity="0.55" />
            <g transform="rotate(-14 96 72)">
              <rect x="46" y="42" width="84" height="17" rx="8.5" fill="#E3A14A" />
              <path d="M58 42l8 17M76 42l8 17M94 42l8 17M112 42l8 17" stroke="#BA7528" strokeWidth="2.2" opacity="0.65" />
            </g>
            <g transform="rotate(-4 100 84)">
              <rect x="44" y="64" width="88" height="18" rx="9" fill="#EDB45F" />
              <path d="M58 64l8 18M78 64l8 18M98 64l8 18M116 64l8 18" stroke="#BF7B2C" strokeWidth="2.2" opacity="0.65" />
            </g>
            <g transform="rotate(8 96 96)">
              <rect x="52" y="84" width="82" height="17" rx="8.5" fill="#DF9A40" />
              <path d="M66 84l8 17M84 84l8 17M102 84l8 17M118 84l6 17" stroke="#B66F24" strokeWidth="2.2" opacity="0.65" />
            </g>
            {/* Guava chipotle dip */}
            <ellipse cx="156" cy="94" rx="21" ry="12" fill="#2A211D" stroke="#F5EFE6" strokeOpacity="0.22" strokeWidth="2" />
            <ellipse cx="156" cy="91" rx="15" ry="7.5" fill="#C93A2B" />
          </g>
        )}

        {type === 'drink-papelon' && (
          <g>
            <ellipse cx="100" cy="114" rx="34" ry="8" fill="#0B0908" opacity="0.55" />
            <line x1="118" y1="12" x2="105" y2="54" stroke="#E85D2A" strokeWidth="5" strokeLinecap="round" />
            <path d="M68 32h64l-8 78H76L68 32Z" fill="#F5EFE6" opacity="0.14" stroke="#F5EFE6" strokeOpacity="0.4" strokeWidth="2" />
            <path d="M72 46h56l-6.5 60H78.5L72 46Z" fill="#B5631E" />
            <path d="M74 46h52v8H74z" fill="#D98B36" opacity="0.65" />
            {/* Ice cubes */}
            <rect x="82" y="54" width="14" height="14" rx="3" fill="#F5EFE6" opacity="0.32" transform="rotate(-12 89 61)" />
            <rect x="103" y="60" width="13" height="13" rx="3" fill="#F5EFE6" opacity="0.28" transform="rotate(14 109 66)" />
            <rect x="88" y="76" width="14" height="14" rx="3" fill="#F5EFE6" opacity="0.24" transform="rotate(8 95 83)" />
            {/* Lime wheel */}
            <circle cx="132" cy="34" r="14" fill="#6CC057" stroke="#3C7D2E" strokeWidth="2.5" />
            <circle cx="132" cy="34" r="10" fill="#B9E789" />
            <path d="M132 24v20M122 34h20" stroke="#6CC057" strokeWidth="1.8" />
          </g>
        )}

        {type === 'drink-limonada' && (
          <g>
            <ellipse cx="100" cy="114" rx="34" ry="8" fill="#0B0908" opacity="0.55" />
            <line x1="82" y1="12" x2="96" y2="54" stroke="#F4B63F" strokeWidth="5" strokeLinecap="round" />
            <path d="M68 32h64l-8 78H76L68 32Z" fill="#F5EFE6" opacity="0.16" stroke="#F5EFE6" strokeOpacity="0.4" strokeWidth="2" />
            <path d="M72 45h56l-6.5 61H78.5L72 45Z" fill="#A5D976" opacity="0.9" />
            {/* Mint leaves */}
            <ellipse cx="94" cy="48" rx="11" ry="5.5" fill="#3D9956" transform="rotate(-24 94 48)" />
            <ellipse cx="110" cy="46" rx="10" ry="5" fill="#4EB66A" transform="rotate(20 110 46)" />
            <rect x="84" y="64" width="13" height="13" rx="3" fill="#F5EFE6" opacity="0.38" transform="rotate(12 90 70)" />
            <rect x="102" y="74" width="13" height="13" rx="3" fill="#F5EFE6" opacity="0.32" transform="rotate(-10 108 80)" />
          </g>
        )}

        {type === 'dessert-brownie' && (
          <g>
            <ellipse cx="100" cy="108" rx="64" ry="12" fill="#2A221E" stroke="#F5EFE6" strokeOpacity="0.18" strokeWidth="2" />
            {/* Brownie block */}
            <polygon points="56,74 144,74 134,102 66,102" fill="#3D1F16" />
            <polygon points="56,74 72,56 128,56 144,74" fill="#542C1F" />
            {/* Vanilla scoop */}
            <circle cx="100" cy="52" r="22" fill="#F6EEDC" />
            <path d="M84 48c4-9 14-14 24-11" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" fill="none" />
            {/* Chocolate drizzle */}
            <path d="M82 54c6-5 10 9 18 3s10-9 18-2" stroke="#2D140D" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M72 72c12 4 44 4 56 0" stroke="#26110B" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        )}

        {type === 'dessert-marquesa' && (
          <g>
            <ellipse cx="100" cy="108" rx="60" ry="11" fill="#2A221E" stroke="#F5EFE6" strokeOpacity="0.18" strokeWidth="2" />
            {/* Layered cake slice */}
            <rect x="58" y="42" width="84" height="58" rx="8" fill="#462519" />
            <rect x="58" y="54" width="84" height="7" fill="#D5B083" />
            <rect x="58" y="70" width="84" height="7" fill="#D5B083" />
            <rect x="58" y="86" width="84" height="6" fill="#D5B083" />
            {/* Top ganache wave */}
            <path d="M58 46c0-5 5-8 10-8h64c5 0 10 3 10 8v4c-8 0-12 6-18 6s-10-5-18-5-10 6-18 6-12-6-18-6-8 4-12 4v-9Z" fill="#2B150E" />
            {/* Hazelnut crumbs */}
            <circle cx="80" cy="40" r="3" fill="#C98F55" />
            <circle cx="96" cy="38" r="3.5" fill="#E0A96D" />
            <circle cx="114" cy="40" r="3" fill="#C98F55" />
            <circle cx="126" cy="42" r="2.4" fill="#E0A96D" />
          </g>
        )}
      </svg>
    </div>
  );
}
