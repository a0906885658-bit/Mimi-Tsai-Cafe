import React from 'react';

interface CafeIllustrationProps {
  id: string;
  className?: string;
}

export const CatIllustration: React.FC<{ catId: string; className?: string }> = ({
  catId,
  className = '',
}) => {
  switch (catId) {
    case 'orange':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect width="120" height="120" rx="60" fill="#FDF4CA" />
          <circle cx="60" cy="70" r="36" fill="#E89B48" />
          {/* Ears */}
          <polygon points="30,52 24,22 48,38" fill="#E89B48" stroke="#4B3219" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="90,52 96,22 72,38" fill="#E89B48" stroke="#4B3219" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="31,48 28,29 44,39" fill="#F7C7A3" />
          <polygon points="89,48 92,29 76,39" fill="#F7C7A3" />
          {/* Head */}
          <ellipse cx="60" cy="68" rx="34" ry="29" fill="#F2AA5C" stroke="#4B3219" strokeWidth="2.5" />
          {/* Tabby forehead stripes */}
          <path d="M52 44 L54 52 M60 42 L60 51 M68 44 L66 52" stroke="#C46E24" strokeWidth="3" strokeLinecap="round" />
          {/* Cream muzzle */}
          <ellipse cx="60" cy="76" rx="14" ry="10" fill="#FFF7E6" />
          {/* Eyes */}
          <circle cx="46" cy="64" r="4" fill="#352412" />
          <circle cx="74" cy="64" r="4" fill="#352412" />
          <circle cx="47.5" cy="62.5" r="1.3" fill="#FFFFFF" />
          <circle cx="75.5" cy="62.5" r="1.3" fill="#FFFFFF" />
          {/* Nose & smile */}
          <polygon points="57,72 63,72 60,76" fill="#E07A7A" />
          <path d="M53 79 Q60 83 60 76 Q60 83 67 79" fill="none" stroke="#4B3219" strokeWidth="2" strokeLinecap="round" />
          {/* Whiskers */}
          <path d="M22 68 L36 70 M22 75 L36 74 M98 68 L84 70 M98 75 L84 74" stroke="#4B3219" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'tuxedo':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect width="120" height="120" rx="60" fill="#F2E9BF" />
          {/* Ears */}
          <polygon points="30,52 24,22 48,38" fill="#2A2723" stroke="#171400" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="90,52 96,22 72,38" fill="#2A2723" stroke="#171400" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="31,48 28,29 44,39" fill="#E8B5B5" />
          <polygon points="89,48 92,29 76,39" fill="#E8B5B5" />
          {/* Head */}
          <ellipse cx="60" cy="68" rx="34" ry="29" fill="#2A2723" stroke="#171400" strokeWidth="2.5" />
          {/* White tuxedo mask */}
          <path d="M60 56 C48 66 36 74 34 86 C42 94 52 97 60 97 C68 97 78 94 86 86 C84 74 72 66 60 56 Z" fill="#FFFDF7" />
          {/* Eyes */}
          <circle cx="46" cy="63" r="4.2" fill="#D4A938" />
          <circle cx="74" cy="63" r="4.2" fill="#D4A938" />
          <circle cx="46" cy="63" r="2.2" fill="#171400" />
          <circle cx="74" cy="63" r="2.2" fill="#171400" />
          <circle cx="47.5" cy="61.5" r="1.2" fill="#FFFFFF" />
          <circle cx="75.5" cy="61.5" r="1.2" fill="#FFFFFF" />
          {/* Nose & bow */}
          <polygon points="57,72 63,72 60,76" fill="#E39797" />
          <path d="M54 80 Q60 84 60 76 Q60 84 66 80" fill="none" stroke="#2A2723" strokeWidth="2" strokeLinecap="round" />
          {/* Bowtie */}
          <polygon points="48,97 60,102 48,107" fill="#6E5E0C" />
          <polygon points="72,97 60,102 72,107" fill="#6E5E0C" />
          <circle cx="60" cy="102" r="3" fill="#E1D494" />
        </svg>
      );

    case 'calico':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect width="120" height="120" rx="60" fill="#FDF4CA" />
          {/* Ears */}
          <polygon points="30,52 24,22 48,38" fill="#D87D3A" stroke="#352412" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="90,52 96,22 72,38" fill="#3B352F" stroke="#352412" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Head */}
          <ellipse cx="60" cy="68" rx="34" ry="29" fill="#FFFBF2" stroke="#352412" strokeWidth="2.5" />
          {/* Calico patches */}
          <path d="M29 56 Q44 42 54 56 Q46 66 30 66 Z" fill="#E08B46" />
          <path d="M68 42 Q86 45 92 64 Q78 66 68 54 Z" fill="#3B352F" />
          {/* Eyes */}
          <circle cx="46" cy="65" r="4" fill="#352412" />
          <circle cx="74" cy="65" r="4" fill="#352412" />
          <circle cx="47.5" cy="63.5" r="1.3" fill="#FFFFFF" />
          <circle cx="75.5" cy="63.5" r="1.3" fill="#FFFFFF" />
          {/* Blush */}
          <ellipse cx="38" cy="74" rx="4.5" ry="2.5" fill="#F2B5AA" opacity="0.7" />
          <ellipse cx="82" cy="74" rx="4.5" ry="2.5" fill="#F2B5AA" opacity="0.7" />
          {/* Nose & mouth */}
          <polygon points="57,73 63,73 60,77" fill="#E58989" />
          <path d="M54 81 Q60 84 60 77 Q60 84 66 81" fill="none" stroke="#352412" strokeWidth="2" strokeLinecap="round" />
          <path d="M23 70 L36 72 M23 76 L36 75 M97 70 L84 72 M97 76 L84 75" stroke="#352412" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'black':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect width="120" height="120" rx="60" fill="#EAE2CE" />
          {/* Ears */}
          <polygon points="30,52 24,22 48,38" fill="#23201D" stroke="#110E00" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="90,52 96,22 72,38" fill="#23201D" stroke="#110E00" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="31,48 28,29 44,39" fill="#594C42" />
          <polygon points="89,48 92,29 76,39" fill="#594C42" />
          {/* Head */}
          <ellipse cx="60" cy="68" rx="34" ry="29" fill="#23201D" stroke="#110E00" strokeWidth="2.5" />
          {/* Big golden eyes */}
          <circle cx="46" cy="64" r="6.5" fill="#F2CF59" />
          <circle cx="74" cy="64" r="6.5" fill="#F2CF59" />
          <ellipse cx="46" cy="64" rx="2.6" ry="4.5" fill="#110E00" />
          <ellipse cx="74" cy="64" rx="2.6" ry="4.5" fill="#110E00" />
          <circle cx="48" cy="61.5" r="1.6" fill="#FFFFFF" />
          <circle cx="76" cy="61.5" r="1.6" fill="#FFFFFF" />
          {/* Nose & smile */}
          <polygon points="57,74 63,74 60,77" fill="#6E5F55" />
          <path d="M54 81 Q60 84 60 77 Q60 84 66 81" fill="none" stroke="#8C7E72" strokeWidth="2" strokeLinecap="round" />
          {/* Collar */}
          <path d="M40 94 Q60 100 80 94" stroke="#E1D494" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="60" cy="99" r="3.5" fill="#FCE588" stroke="#6E5E0C" strokeWidth="1.5" />
        </svg>
      );

    case 'ragdoll':
    default:
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect width="120" height="120" rx="60" fill="#F7EEC4" />
          {/* Fluffy cheeks */}
          <ellipse cx="60" cy="70" rx="37" ry="30" fill="#FAF6EE" stroke="#5A4E43" strokeWidth="2.5" />
          {/* Brown seal point ears */}
          <polygon points="29,51 22,22 47,38" fill="#7D6857" stroke="#5A4E43" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="91,51 98,22 73,38" fill="#7D6857" stroke="#5A4E43" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Seal point face mask */}
          <ellipse cx="46" cy="65" rx="11" ry="9" fill="#9E8774" opacity="0.55" />
          <ellipse cx="74" cy="65" rx="11" ry="9" fill="#9E8774" opacity="0.55" />
          <ellipse cx="60" cy="74" rx="13" ry="10" fill="#8C7461" opacity="0.45" />
          {/* Blue ragdoll eyes */}
          <circle cx="46" cy="64" r="5" fill="#65A8D8" />
          <circle cx="74" cy="64" r="5" fill="#65A8D8" />
          <circle cx="46" cy="64" r="2.5" fill="#1C2E3F" />
          <circle cx="74" cy="64" r="2.5" fill="#1C2E3F" />
          <circle cx="48" cy="62" r="1.4" fill="#FFFFFF" />
          <circle cx="76" cy="62" r="1.4" fill="#FFFFFF" />
          {/* Nose & mouth */}
          <polygon points="57,72 63,72 60,76" fill="#D98A8A" />
          <path d="M54 79 Q60 83 60 76 Q60 83 66 79" fill="none" stroke="#5A4E43" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};

export const MenuItemIllustration: React.FC<CafeIllustrationProps> = ({
  id,
  className = '',
}) => {
  // Tailored color palettes and shapes per menu item
  const isHot = [
    'vanilla-latte',
    'cocoa-cat',
    'matcha-latte',
    'brown-sugar-latte',
    'honey-tea',
    'caramel-latte',
  ].includes(id);

  const isCold = [
    'iced-americano',
    'boba-milk-tea',
    'peach-soda',
    'strawberry-milk',
    'grape-soda',
    'mango-smoothie',
  ].includes(id);

  const isDessert = [
    'pudding',
    'strawberry-cake',
    'matcha-roll',
    'tiramisu',
    'brownie',
    'fruit-tart',
  ].includes(id);

  if (isHot) {
    const palette: Record<string, { bg: string; liquid: string; foam: string; accent: string }> = {
      'vanilla-latte': { bg: '#FDF4CA', liquid: '#C99B6B', foam: '#FFF9EA', accent: '#6E5E0C' },
      'cocoa-cat': { bg: '#F7EEC4', liquid: '#5C3A28', foam: '#F4DFC8', accent: '#3E2315' },
      'matcha-latte': { bg: '#EEF4DE', liquid: '#6C9448', foam: '#F5FAEA', accent: '#44632A' },
      'brown-sugar-latte': { bg: '#F7E7C8', liquid: '#8C4E24', foam: '#FFF4DE', accent: '#4E2911' },
      'honey-tea': { bg: '#FFF3C4', liquid: '#E2A62B', foam: '#FFE787', accent: '#8F5E06' },
      'caramel-latte': { bg: '#F9E8C9', liquid: '#B87234', foam: '#FFF7E8', accent: '#7D4214' },
    };
    const p = palette[id] || palette['vanilla-latte'];

    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <rect width="120" height="120" rx="16" fill={p.bg} />
        {/* Steam */}
        <path d="M44 34 Q40 24 46 18 M60 30 Q56 20 62 14 M76 34 Q72 24 78 18" stroke={p.accent} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.55" />
        {/* Saucer */}
        <ellipse cx="58" cy="96" rx="38" ry="8" fill="#E8DFC8" stroke="#4B4738" strokeWidth="2" />
        {/* Mug Handle */}
        <path d="M84 54 C99 54 99 78 82 78" fill="none" stroke="#4B4738" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M84 54 C99 54 99 78 82 78" fill="none" stroke="#FFFDF8" strokeWidth="2.5" strokeLinecap="round" />
        {/* Mug Body */}
        <path d="M30 48 L86 48 L82 86 C81 92 73 95 58 95 C43 95 35 92 34 86 Z" fill="#FFFDF8" stroke="#4B4738" strokeWidth="2.5" />
        {/* Drink Top */}
        <ellipse cx="58" cy="48" rx="28" ry="9" fill={p.liquid} stroke="#4B4738" strokeWidth="2" />
        {/* Cat Paw / Latte Art */}
        <circle cx="58" cy="49" r="5" fill={p.foam} />
        <circle cx="50" cy="45" r="2.2" fill={p.foam} />
        <circle cx="58" cy="43" r="2.2" fill={p.foam} />
        <circle cx="66" cy="45" r="2.2" fill={p.foam} />
      </svg>
    );
  }

  if (isCold) {
    const palette: Record<string, { bg: string; drink: string; top: string; boba?: boolean; fizz?: boolean }> = {
      'iced-americano': { bg: '#EFE6D2', drink: '#472B1B', top: '#785038', fizz: false },
      'boba-milk-tea': { bg: '#F7EBD2', drink: '#D8B282', top: '#FFF7E8', boba: true },
      'peach-soda': { bg: '#FFE8DF', drink: '#F5A58E', top: '#FFF6F2', fizz: true },
      'strawberry-milk': { bg: '#FDE4EA', drink: '#F29AB0', top: '#FFF8FA', boba: false },
      'grape-soda': { bg: '#EFE4FA', drink: '#A575CF', top: '#FAF5FF', fizz: true },
      'mango-smoothie': { bg: '#FFF0C7', drink: '#F4AA2A', top: '#FFE89E', fizz: false },
    };
    const p = palette[id] || palette['iced-americano'];

    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <rect width="120" height="120" rx="16" fill={p.bg} />
        {/* Straw */}
        <path d="M68 16 L60 72" stroke="#6E5E0C" strokeWidth="4.5" strokeLinecap="round" />
        {/* Cup */}
        <polygon points="36,36 84,36 77,100 43,100" fill="#FFFFFF" fillOpacity="0.6" stroke="#4B4738" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Liquid */}
        <polygon points="38,46 82,46 76,98 44,98" fill={p.drink} />
        {/* Ice Cubes */}
        <rect x="46" y="48" width="11" height="11" rx="2" fill="#FFFFFF" opacity="0.55" transform="rotate(-12 51 53)" />
        <rect x="61" y="51" width="11" height="11" rx="2" fill="#FFFFFF" opacity="0.55" transform="rotate(14 66 56)" />
        {/* Top foam */}
        <ellipse cx="60" cy="46" rx="22" ry="5" fill={p.top} opacity="0.9" />
        {/* Pearls or Bubbles */}
        {p.boba && (
          <g fill="#2E1C10">
            <circle cx="49" cy="91" r="3.5" />
            <circle cx="57" cy="92" r="3.5" />
            <circle cx="65" cy="91" r="3.5" />
            <circle cx="71" cy="89" r="3.2" />
            <circle cx="53" cy="85" r="3.2" />
            <circle cx="62" cy="85" r="3.2" />
          </g>
        )}
        {p.fizz && (
          <g fill="#FFFFFF" opacity="0.85">
            <circle cx="49" cy="70" r="2.2" />
            <circle cx="68" cy="76" r="2.5" />
            <circle cx="57" cy="83" r="1.8" />
            <circle cx="64" cy="63" r="1.8" />
          </g>
        )}
      </svg>
    );
  }

  if (isDessert) {
    if (id === 'matcha-roll') {
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect width="120" height="120" rx="16" fill="#EEF4DE" />
          <ellipse cx="60" cy="92" rx="40" ry="10" fill="#FFFDF8" stroke="#4B4738" strokeWidth="2" />
          <circle cx="60" cy="64" r="26" fill="#6E994B" stroke="#354D22" strokeWidth="2.5" />
          <circle cx="60" cy="64" r="16" fill="#FFF9EA" />
          <path d="M60 64 C60 56 70 56 70 64 C70 74 52 74 52 62" fill="none" stroke="#6E994B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    }
    if (id === 'strawberry-cake') {
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect width="120" height="120" rx="16" fill="#FDE6EC" />
          <ellipse cx="60" cy="94" rx="40" ry="9" fill="#FFFDF8" stroke="#4B4738" strokeWidth="2" />
          {/* Cake slice */}
          <polygon points="28,84 90,84 86,50 32,56" fill="#FCE588" stroke="#4B4738" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="30" y1="69" x2="88" y2="66" stroke="#FFFFFF" strokeWidth="6" />
          <line x1="30" y1="70" x2="88" y2="67" stroke="#E85A71" strokeWidth="2.5" />
          <path d="M28 56 Q60 46 88 50 L86 58 Q60 54 28 60 Z" fill="#FFFFFF" />
          {/* Strawberry on top */}
          <path d="M52 46 C52 33 68 33 68 46 C68 53 60 56 60 56 C60 56 52 53 52 46 Z" fill="#E63956" stroke="#4B4738" strokeWidth="2" />
          <path d="M55 36 L60 32 L65 36" fill="none" stroke="#4F8A3A" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    }
    if (id === 'tiramisu' || id === 'brownie') {
      const dark = id === 'brownie';
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect width="120" height="120" rx="16" fill="#F5EBDC" />
          <ellipse cx="60" cy="94" rx="40" ry="9" fill="#FFFDF8" stroke="#4B4738" strokeWidth="2" />
          <rect x="30" y="48" width="60" height="38" rx="6" fill={dark ? '#4A2B1B' : '#FFF7E6'} stroke="#3A2215" strokeWidth="2.5" />
          {!dark && <rect x="30" y="64" width="60" height="8" fill="#8C593B" />}
          <path d="M30 48 L90 48 L88 56 L32 56 Z" fill="#59321D" />
          <circle cx="60" cy="43" r="6" fill={dark ? '#D9AE73' : '#FFFDF8'} stroke="#4B4738" strokeWidth="1.8" />
        </svg>
      );
    }
    if (id === 'fruit-tart') {
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect width="120" height="120" rx="16" fill="#FFF3D4" />
          <ellipse cx="60" cy="94" rx="40" ry="9" fill="#FFFDF8" stroke="#4B4738" strokeWidth="2" />
          <polygon points="28,62 92,62 84,86 36,86" fill="#D99B52" stroke="#4B4738" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="60" cy="62" rx="32" ry="8" fill="#FCE588" stroke="#4B4738" strokeWidth="2" />
          <circle cx="48" cy="56" r="7" fill="#E6485D" />
          <circle cx="62" cy="53" r="7" fill="#F4A52B" />
          <circle cx="74" cy="57" r="6" fill="#554996" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <rect width="120" height="120" rx="16" fill="#FDF4CA" />
        <ellipse cx="60" cy="92" rx="38" ry="9" fill="#FFFDF8" stroke="#4B4738" strokeWidth="2" />
        <polygon points="40,46 80,46 86,86 34,86" fill="#FCE588" stroke="#4B4738" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M40 46 Q60 40 80 46 L81 55 Q68 58 60 53 Q50 58 39 55 Z" fill="#7A3E12" />
        <circle cx="60" cy="40" r="6" fill="#FFFDF8" stroke="#4B4738" strokeWidth="1.5" />
      </svg>
    );
  }

  // Cat treats & toys
  if (id === 'cat-churu' || id === 'cat-freeze-dried') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <rect width="120" height="120" rx="16" fill="#FDF4CA" />
        {id === 'cat-churu' ? (
          <g transform="rotate(-18 60 60)">
            <rect x="44" y="22" width="32" height="76" rx="8" fill="#F2AA5C" stroke="#4B4738" strokeWidth="2.5" />
            <rect x="48" y="34" width="24" height="30" rx="4" fill="#FFF9EA" />
            <circle cx="60" cy="49" r="5" fill="#E89B48" />
          </g>
        ) : (
          <>
            <ellipse cx="60" cy="84" rx="34" ry="12" fill="#D4A66A" stroke="#4B4738" strokeWidth="2.5" />
            <rect x="40" y="58" width="14" height="14" rx="3" fill="#F6DFB8" stroke="#4B4738" strokeWidth="2" />
            <rect x="58" y="54" width="15" height="15" rx="3" fill="#EED0A0" stroke="#4B4738" strokeWidth="2" />
            <rect x="50" y="68" width="14" height="14" rx="3" fill="#FAF0DC" stroke="#4B4738" strokeWidth="2" />
          </>
        )}
      </svg>
    );
  }

  if (id === 'cat-teaser') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <rect width="120" height="120" rx="16" fill="#F7EEC4" />
        <line x1="26" y1="96" x2="78" y2="30" stroke="#8C593B" strokeWidth="5" strokeLinecap="round" />
        <path d="M78 30 Q92 38 86 58" fill="none" stroke="#4B4738" strokeWidth="2" />
        <ellipse cx="88" cy="64" rx="7" ry="14" fill="#E89B48" stroke="#4B4738" strokeWidth="2" transform="rotate(-20 88 64)" />
        <ellipse cx="78" cy="68" rx="6" ry="13" fill="#6E994B" stroke="#4B4738" strokeWidth="2" transform="rotate(15 78 68)" />
        <circle cx="84" cy="52" r="4" fill="#FCE588" stroke="#4B4738" strokeWidth="1.5" />
      </svg>
    );
  }

  if (id === 'cat-nip-fish') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <rect width="120" height="120" rx="16" fill="#EFE8D4" />
        <polygon points="84,60 100,44 100,76" fill="#E1D494" stroke="#4B4738" strokeWidth="2.5" strokeLinejoin="round" />
        <ellipse cx="56" cy="60" rx="30" ry="18" fill="#F2B85C" stroke="#4B4738" strokeWidth="2.5" />
        <circle cx="38" cy="56" r="3" fill="#201C03" />
        <path d="M52 50 Q58 60 52 70 M64 52 Q69 60 64 68" fill="none" stroke="#4B4738" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect width="120" height="120" rx="16" fill="#EEF4DE" />
      <rect x="26" y="54" width="68" height="12" rx="6" fill="#A67449" stroke="#4B4738" strokeWidth="2.5" transform="rotate(-24 60 60)" />
      <ellipse cx="78" cy="48" rx="8" ry="5" fill="#6C9448" stroke="#4B4738" strokeWidth="1.8" transform="rotate(-24 78 48)" />
      <ellipse cx="44" cy="70" rx="8" ry="5" fill="#6C9448" stroke="#4B4738" strokeWidth="1.8" transform="rotate(20 44 70)" />
    </svg>
  );
};
