import type { Card, CardEffect, StatusKey } from '../game/types';

type Motif =
  | 'noise'
  | 'fernBlade'
  | 'shield'
  | 'spark'
  | 'boots'
  | 'needle'
  | 'brand'
  | 'breath'
  | 'thread'
  | 'heavyBlade'
  | 'stone'
  | 'rainNeedles'
  | 'glassDagger'
  | 'hushHand'
  | 'waltzShield'
  | 'lantern'
  | 'twinBlades'
  | 'mend'
  | 'starfall'
  | 'alchemy'
  | 'cleanSlash'
  | 'gate'
  | 'splitCrown'
  | 'drum'
  | 'treeShield'
  | 'engine'
  | 'ledger'
  | 'mirror'
  | 'furnace'
  | 'constellation'
  | 'satchel'
  | 'thornArmor'
  | 'eye'
  | 'scroll'
  | 'anchor'
  | 'bleedBlade'
  | 'battery'
  | 'glassHeart'
  | 'banner'
  | 'ritual'
  | 'feather'
  | 'channel'
  | 'memoryCrown'
  | 'orbit'
  | 'palm'
  | 'nerve'
  | 'hex'
  | 'lace'
  | 'hands'
  | 'lamp';

interface ArtMeta {
  motif: Motif;
  ground: string;
  accent?: string;
}

const artPlans: Record<string, ArtMeta> = {
  static_noise: { motif: 'noise', ground: 'broken gray static' },
  strike: { motif: 'fernBlade', ground: 'ruin grass' },
  guard: { motif: 'shield', ground: 'raised field guard' },
  spark: { motif: 'spark', ground: 'white spark over cards' },
  quickstep: { motif: 'boots', ground: 'fast feet and guard dust' },
  venom_pin: { motif: 'needle', ground: 'poison needle' },
  ember_mark: { motif: 'brand', ground: 'burning brand mark' },
  deep_breath: { motif: 'breath', ground: 'calm breath shield' },
  rally: { motif: 'thread', ground: 'rallying gold thread' },
  heavy_arc: { motif: 'heavyBlade', ground: 'wide cutting arc' },
  brace: { motif: 'stone', ground: 'stone brace pillars' },
  needle_rain: { motif: 'rainNeedles', ground: 'needle storm' },
  glass_feint: { motif: 'glassDagger', ground: 'false glass dagger' },
  hush: { motif: 'hushHand', ground: 'silent bleeding sign' },
  iron_waltz: { motif: 'waltzShield', ground: 'spinning iron guard' },
  lantern: { motif: 'lantern', ground: 'lantern drawing cards' },
  redouble: { motif: 'twinBlades', ground: 'repeated crossing cuts' },
  mend: { motif: 'mend', ground: 'quiet field medicine' },
  starfall: { motif: 'starfall', ground: 'falling star thread' },
  alchemy: { motif: 'alchemy', ground: 'pocket potion workbench' },
  clean_cut: { motif: 'cleanSlash', ground: 'single clean cut' },
  mythic_gate: { motif: 'gate', ground: 'mythic open gate' },
  crown_split: { motif: 'splitCrown', ground: 'split crown strike' },
  battle_rhythm: { motif: 'drum', ground: 'combat rhythm drum' },
  barkskin_oath: { motif: 'treeShield', ground: 'bark oath shield' },
  ember_engine: { motif: 'engine', ground: 'ember engine' },
  venom_ledger: { motif: 'ledger', ground: 'poison ledger' },
  mirror_training: { motif: 'mirror', ground: 'training mirror blade' },
  quiet_furnace: { motif: 'furnace', ground: 'banked furnace guard' },
  drawn_constellation: { motif: 'constellation', ground: 'drawn star map' },
  field_medic: { motif: 'satchel', ground: 'healer satchel' },
  thistle_mail: { motif: 'thornArmor', ground: 'thorn armor' },
  focused_pulse: { motif: 'eye', ground: 'focused pulse eye' },
  ashen_script: { motif: 'scroll', ground: 'ash script scroll' },
  anchor_stance: { motif: 'anchor', ground: 'anchored stance' },
  bleeding_edge: { motif: 'bleedBlade', ground: 'bleeding blade edge' },
  sealed_battery: { motif: 'battery', ground: 'sealed energy cell' },
  glass_nerve: { motif: 'glassHeart', ground: 'cracked glass nerve' },
  saffron_banner: { motif: 'banner', ground: 'saffron reward banner' },
  ritual_maths: { motif: 'ritual', ground: 'ritual geometry' },
  soft_landing: { motif: 'feather', ground: 'soft landing feather' },
  open_channel: { motif: 'channel', ground: 'open energy channel' },
  crown_memory: { motif: 'memoryCrown', ground: 'remembering crown' },
  slash_of_fern: { motif: 'fernBlade', ground: 'fern slash' },
  lantern_jab: { motif: 'lantern', ground: 'lantern jab' },
  low_orbit: { motif: 'orbit', ground: 'low orbit strike' },
  spiral_thorn: { motif: 'needle', ground: 'spiral thorn poison' },
  coal_flick: { motif: 'brand', ground: 'coal fire flick' },
  vault_plate: { motif: 'shield', ground: 'vault plate' },
  cairn_wall: { motif: 'stone', ground: 'stacked cairn wall' },
  palm_reading: { motif: 'palm', ground: 'palm and cards' },
  silver_nerve: { motif: 'nerve', ground: 'silver nerve spark' },
  wound_thread: { motif: 'bleedBlade', ground: 'red wound thread' },
  frail_hex: { motif: 'hex', ground: 'frailty hex' },
  keen_angle: { motif: 'glassDagger', ground: 'keen vulnerable angle' },
  dusklace: { motif: 'lace', ground: 'dusklace cut' },
  resin_shell: { motif: 'treeShield', ground: 'resin shell' },
  charcoal_bloom: { motif: 'brand', ground: 'charcoal bloom' },
  nettle_sum: { motif: 'needle', ground: 'nettle poison sum' },
  tide_of_hands: { motif: 'hands', ground: 'tide of drawing hands' },
  last_lamp: { motif: 'lamp', ground: 'last lamp strike' },
};

const palette: Record<Card['type'], { sky: string; low: string; dark: string; light: string; ink: string }> = {
  attack: { sky: '#5b1c21', low: '#d24b3f', dark: '#21080b', light: '#ffd08a', ink: '#fff0d0' },
  skill: { sky: '#123b5b', low: '#58a7df', dark: '#071723', light: '#d4efff', ink: '#e7f6ff' },
  power: { sky: '#301a5e', low: '#9d69d8', dark: '#120822', light: '#ffe3ff', ink: '#f8e9ff' },
  utility: { sky: '#174b37', low: '#62c984', dark: '#071b13', light: '#ecffd0', ink: '#e9ffe8' },
  status: { sky: '#2f323d', low: '#8d94a6', dark: '#12141b', light: '#f0f2f8', ink: '#ffffff' },
};

const statusColors: Record<StatusKey, string> = {
  strength: '#ffcc61',
  guard: '#88cfff',
  poison: '#83e36d',
  burn: '#ff7a3d',
  bleed: '#ff4b5f',
  weak: '#9aa2b8',
  vulnerable: '#ffd166',
  frail: '#b6d2ff',
  focus: '#c28bff',
  thorn: '#70d98b',
  regen: '#7df5bd',
};

function effects(card: Card) {
  return card.upgradedEffects.length ? card.upgradedEffects : card.effects;
}

function hasStatus(items: CardEffect[], status: StatusKey) {
  return items.some((effect) => effect.kind === 'status' && effect.status === status);
}

function hasKind(items: CardEffect[], kind: CardEffect['kind']) {
  return items.some((effect) => effect.kind === kind);
}

function hash(input: string) {
  let value = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    value ^= input.charCodeAt(i);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

function fallbackMotif(card: Card): Motif {
  const items = effects(card);
  if (card.type === 'power') return 'ritual';
  if (hasStatus(items, 'poison')) return 'needle';
  if (hasStatus(items, 'burn')) return 'brand';
  if (hasStatus(items, 'bleed')) return 'bleedBlade';
  if (hasStatus(items, 'weak') || hasStatus(items, 'frail')) return 'hex';
  if (hasKind(items, 'block')) return 'shield';
  if (hasKind(items, 'draw')) return 'palm';
  if (hasKind(items, 'energy')) return 'nerve';
  if (hasKind(items, 'heal')) return 'mend';
  return card.type === 'attack' ? 'cleanSlash' : 'scroll';
}

function path(points: string, fill = 'none', stroke = 'currentColor', width = 2, extra = {}) {
  return <path d={points} fill={fill} stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" {...extra} />;
}

function cardStack(x = 61, y = 48, color = '#f8efd1') {
  return (
    <g>
      <rect x={x - 8} y={y - 6} width="18" height="24" rx="2" fill="#1a2030" stroke={color} strokeOpacity="0.45" />
      <rect x={x - 3} y={y - 10} width="18" height="24" rx="2" fill="#27314a" stroke={color} strokeOpacity="0.75" />
      <path d={`M${x + 1} ${y - 3}h9M${x + 1} ${y + 3}h8M${x + 1} ${y + 9}h6`} stroke={color} strokeWidth="1" strokeLinecap="round" />
    </g>
  );
}

function statusMarks(items: CardEffect[]) {
  const marks = items
    .filter((effect) => effect.kind === 'status' && effect.status)
    .slice(0, 3)
    .map((effect) => effect.status as StatusKey);
  return (
    <g>
      {marks.map((status, i) => (
        <g key={`${status}-${i}`} transform={`translate(${77 - i * 12} 62)`}>
          <circle r="5.5" fill={statusColors[status]} opacity="0.92" />
          {status === 'poison' && path('M-2 2C-5-4 0-8 4-2C2 1 0 3-2 2Z', '#173018', '#173018', 0.8)}
          {status === 'burn' && path('M0 4C-5 0-1-4 1-8C2-4 6-2 2 4Z', '#431006', '#431006', 0.8)}
          {status === 'bleed' && path('M0-5C4-1 3 5 0 5S-4-1 0-5Z', '#5e0712', '#5e0712', 0.8)}
          {status === 'weak' && path('M-4-1h8M-2 3h4', 'none', '#2c3240', 1.4)}
          {status === 'vulnerable' && path('M0-5L5 3h-10Z', 'none', '#3a2500', 1.3)}
          {status === 'frail' && path('M-4-4L4 4M4-4L-4 4', 'none', '#1d3750', 1.2)}
        </g>
      ))}
    </g>
  );
}

function baseDefs(id: string, p: (typeof palette)[Card['type']], upgraded?: boolean) {
  return (
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={p.light} stopOpacity="0.28" />
        <stop offset="0.34" stopColor={p.sky} />
        <stop offset="1" stopColor={p.dark} />
      </linearGradient>
      <radialGradient id={`${id}-glow`} cx="52%" cy="42%" r="52%">
        <stop offset="0" stopColor={upgraded ? '#fff4a8' : p.light} stopOpacity="0.78" />
        <stop offset="0.55" stopColor={p.low} stopOpacity="0.2" />
        <stop offset="1" stopColor={p.dark} stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-shadow`}>
        <feDropShadow dx="0" dy="1.5" stdDeviation="1.2" floodColor="#000000" floodOpacity="0.55" />
      </filter>
    </defs>
  );
}

function background(id: string, p: (typeof palette)[Card['type']], meta: ArtMeta, seed: number) {
  const ridge = 58 + (seed % 8);
  return (
    <g>
      <rect width="100" height="84" rx="7" fill={`url(#${id}-sky)`} />
      <circle cx="50" cy="37" r="38" fill={`url(#${id}-glow)`} />
      <path d={`M0 ${ridge}C15 ${ridge - 10} 28 ${ridge + 4} 43 ${ridge - 7}S73 ${ridge + 5} 100 ${ridge - 3}V84H0Z`} fill={p.dark} opacity="0.45" />
      <path d="M5 75C25 66 35 78 53 68S78 66 95 58" stroke={p.light} strokeOpacity="0.12" strokeWidth="1.2" fill="none" />
      <text x="50" y="79" textAnchor="middle" fontSize="5" fill={p.ink} opacity="0.28">{meta.ground}</text>
    </g>
  );
}

function renderMotif(motif: Motif, p: (typeof palette)[Card['type']], seed: number) {
  const rotate = (seed % 17) - 8;
  const blade = (
    <g filter="url(#shadow)">
      {path('M23 66C39 42 50 25 78 11C66 36 53 52 30 72Z', p.light, '#fff7d8', 1.2)}
      {path('M30 68L20 76M32 66L25 58', 'none', '#201006', 3)}
      {path('M40 51L69 21', 'none', '#ffffff', 1.1, { opacity: 0.55 })}
    </g>
  );
  switch (motif) {
    case 'noise':
      return <g>{Array.from({ length: 18 }, (_, i) => path(`M${8 + ((seed + i * 13) % 80)} ${10 + ((seed >> 2) + i * 9) % 60}l${(i % 3 - 1) * 12} ${7 - (i % 4) * 4}`, 'none', i % 2 ? '#ffffff' : '#9aa2b8', 1, { key: i, opacity: 0.5 }))}</g>;
    case 'fernBlade':
      return <g transform={`rotate(${rotate} 50 42)`}>{blade}{path('M22 67C19 51 22 35 33 22M29 50l-11-4M31 42l-12-8M33 34l-7-10', 'none', '#70d98b', 1.8)}</g>;
    case 'shield':
      return <g><path d="M50 12L75 23V42C75 58 63 70 50 76C37 70 25 58 25 42V23Z" fill="#1d5d83" stroke={p.light} strokeWidth="2.4" /><path d="M50 18V68M33 33h34" stroke="#d4efff" strokeWidth="2" opacity="0.8" />{path('M35 55C43 48 57 48 65 55', 'none', '#d4efff', 2)}</g>;
    case 'spark':
      return <g>{cardStack(62, 48, p.light)}{path('M45 10L36 37H50L42 73L68 31H53Z', '#fff4a8', '#ffffff', 1.6)}{path('M24 28l8 5M73 20l-8 8M70 61l-9-5', 'none', '#fff4a8', 2)}</g>;
    case 'boots':
      return <g>{path('M27 58C37 55 39 47 38 34H51C52 48 47 61 34 69Z', '#25354d', p.light, 1.5)}{path('M53 61C64 58 65 50 64 38H77C78 52 73 65 59 72Z', '#25354d', p.light, 1.5)}{path('M20 71C33 63 52 68 78 57', 'none', '#fff4a8', 2, { strokeDasharray: '4 4' })}</g>;
    case 'needle':
      return <g>{path('M28 68L72 16', 'none', '#f0f2f8', 4)}{path('M65 13l10 10M25 72l-6 6', 'none', '#f0f2f8', 2.5)}{path('M54 34C73 35 74 54 61 61C59 50 57 42 54 34Z', '#83e36d', '#eaffc7', 1.2)}{path('M37 58C26 48 31 37 43 33', 'none', '#83e36d', 2)}</g>;
    case 'brand':
      return <g>{path('M34 62h32v9H34Z', '#34120b', '#ffb36a', 1.4)}{path('M40 62V39h20v23', 'none', '#ffb36a', 3)}{path('M50 38C39 31 50 22 52 12C65 25 65 41 50 49C54 40 48 37 50 30C45 34 43 38 50 45', '#ff7a3d', '#ffd08a', 1.2)}</g>;
    case 'breath':
      return <g>{path('M35 38C24 27 35 16 47 27V60C34 61 24 51 35 38Z', '#73add8', '#d4efff', 1.4)}{path('M65 38C76 27 65 16 53 27V60C66 61 76 51 65 38Z', '#73add8', '#d4efff', 1.4)}{path('M20 25C33 16 42 19 49 28M80 25C67 16 58 19 51 28M24 62C39 54 60 54 76 62', 'none', '#e7f6ff', 2)}</g>;
    case 'thread':
      return <g>{path('M22 56C34 28 58 74 78 23', 'none', '#ffd166', 3)}{path('M25 56C34 67 49 64 54 54', 'none', '#ffffff', 1.4)}<circle cx="23" cy="56" r="7" fill="#c99b44" stroke="#fff4a8" /><circle cx="78" cy="23" r="5" fill="#fff4a8" /></g>;
    case 'heavyBlade':
      return <g transform="rotate(-12 50 42)">{path('M16 63C34 30 58 17 90 10C75 37 50 62 24 75Z', '#d7d4c8', '#ffffff', 1.8)}{path('M29 67L18 77M36 60L28 50', 'none', '#1a1010', 5)}</g>;
    case 'stone':
      return <g>{[0, 1, 2].map((i) => <rect key={i} x={25 + i * 16} y={24 + i * 4} width="18" height="45" rx="3" fill={i % 2 ? '#7e8b91' : '#56656b'} stroke="#d4efff" strokeOpacity="0.55" />)}{path('M20 68h60', 'none', '#d4efff', 2)}</g>;
    case 'rainNeedles':
      return <g>{Array.from({ length: 9 }, (_, i) => path(`M${14 + i * 9} ${12 + (i % 3) * 5}l-8 32`, 'none', '#f0f2f8', 2, { key: i }))}{path('M22 66C40 57 58 57 78 66', 'none', '#83e36d', 2)}</g>;
    case 'glassDagger':
      return <g>{path('M49 14L69 34L45 70L32 50Z', '#b6efff', '#ffffff', 1.6, { opacity: 0.82 })}{path('M49 14L45 70M37 47l27-16M45 70l11-34', 'none', '#25435d', 1.1)}{path('M69 20l-5 12l13-4', 'none', '#ffd166', 1.6)}</g>;
    case 'hushHand':
      return <g>{path('M39 67V33C39 27 46 27 46 33V51M46 51V25C46 19 54 19 54 25V51M54 51V31C54 25 62 25 62 31V55C62 68 47 74 39 67Z', '#e7c7a3', '#fff0d0', 1.5)}{path('M32 28h36', 'none', '#ff4b5f', 3)}{path('M70 55C66 63 67 70 73 74', 'none', '#ff4b5f', 2)}</g>;
    case 'waltzShield':
      return <g>{renderMotif('shield', p, seed)}{path('M18 42C30 13 70 13 82 42M82 42C70 71 30 71 18 42', 'none', '#ffd166', 2, { strokeDasharray: '7 4' })}</g>;
    case 'lantern':
    case 'lamp':
      return <g>{path('M38 24h24M42 24l-5 39h26l-5-39M45 20C47 12 53 12 55 20', '#3b250f', '#ffd08a', 1.7)}<circle cx="50" cy="45" r="12" fill="#ffe08a" opacity="0.9" />{cardStack(67, 53, '#fff4a8')}{motif === 'lamp' && path('M25 69C42 50 61 32 82 17', 'none', '#fff4a8', 2.5)}</g>;
    case 'twinBlades':
      return <g>{path('M28 70L70 18M72 70L30 18', 'none', '#f8efd1', 5)}{path('M22 76l12-8M78 76l-12-8', 'none', '#24100d', 4)}{path('M36 50h28', 'none', '#ffcc61', 2)}</g>;
    case 'mend':
      return <g>{path('M28 52C37 31 58 29 71 43C61 45 54 52 49 66C43 57 36 53 28 52Z', '#7df5bd', '#ecffd0', 1.5)}{path('M48 34v28M36 48h26', 'none', '#ffffff', 3)}{path('M22 67C38 72 58 72 78 65', 'none', '#7df5bd', 2)}</g>;
    case 'starfall':
      return <g>{path('M18 18C38 26 54 38 68 61', 'none', '#fff4a8', 2, { strokeDasharray: '5 3' })}<polygon points="70,56 76,69 90,70 79,78 82,92 70,84 58,92 61,78 50,70 64,69" transform="translate(-8 -14)" fill="#fff4a8" stroke="#ffffff" />{path('M39 31l38 39', 'none', '#ff7a3d', 4)}</g>;
    case 'alchemy':
      return <g>{path('M43 17h14M47 17v18L32 65c-3 6 4 11 11 8h14c7 3 14-2 11-8L53 35V17', '#173a35', '#eaffc7', 1.5)}{path('M38 58C47 52 56 62 66 55L70 66H30Z', '#83e36d', '#eaffc7', 1)}{cardStack(69, 47, '#eaffc7')}<circle cx="39" cy="47" r="3" fill="#fff4a8" /></g>;
    case 'cleanSlash':
      return <g>{path('M17 69L83 16', 'none', '#ffffff', 5)}{path('M21 71L80 19', 'none', p.low, 2)}{path('M27 30C44 38 61 37 76 28', 'none', '#ffffff', 1.3, { opacity: 0.5 })}</g>;
    case 'gate':
      return <g>{path('M28 72V31C28 13 72 13 72 31V72', 'none', '#fff4a8', 4)}{path('M37 72V33C37 24 63 24 63 33V72M50 25v47', 'none', '#c28bff', 2)}<circle cx="50" cy="44" r="12" fill="#fff4a8" opacity="0.42" />{cardStack(66, 50, '#fff4a8')}</g>;
    case 'splitCrown':
      return <g>{path('M22 59L29 31L43 48L51 22L61 48L76 31L82 59Z', '#e8c86b', '#fff4a8', 1.6)}{path('M50 22L45 59M54 22L59 59', 'none', '#5b1c21', 2.2)}{path('M26 68L78 15', 'none', '#ffffff', 3)}</g>;
    case 'drum':
      return <g>{path('M31 31C43 24 58 24 70 31V62C58 70 43 70 31 62Z', '#6f1d33', '#ffd08a', 1.6)}{path('M31 31C43 39 58 39 70 31M31 62C43 54 58 54 70 62', 'none', '#ffd08a', 1.4)}{path('M20 22l25 23M80 22L55 45', 'none', '#fff4a8', 2.2)}</g>;
    case 'treeShield':
      return <g>{renderMotif('shield', p, seed)}{path('M50 65V22M50 38C38 35 35 27 31 19M50 43C63 39 66 28 72 21', 'none', '#70d98b', 2.2)}</g>;
    case 'engine':
    case 'furnace':
      return <g>{path('M29 31h42v34H29Z', '#33120b', '#ffb36a', 1.6)}{path('M37 31V21h26v10M38 65v8M62 65v8', 'none', '#ffb36a', 2)}{renderMotif('brand', p, seed)}{motif === 'engine' && <circle cx="74" cy="47" r="8" fill="none" stroke="#ffd08a" strokeWidth="2" strokeDasharray="3 3" />}</g>;
    case 'ledger':
      return <g>{path('M30 18h34c6 0 9 4 9 9v39c-10-5-20-5-31 0c-5-4-9-4-15 0V25c0-4 1-7 3-7Z', '#26321f', '#eaffc7', 1.5)}{path('M43 21v43M50 35h14M50 44h12M50 53h9', 'none', '#eaffc7', 1)}{path('M33 42C45 43 45 57 36 61C36 53 34 48 33 42Z', '#83e36d', '#eaffc7', 1)}</g>;
    case 'mirror':
      return <g>{path('M36 15h28l8 10v32l-22 17l-22-17V25Z', '#b6efff', '#ffffff', 1.6, { opacity: 0.74 })}{path('M42 31l17 17M60 28L39 57', 'none', '#27415d', 1.2)}{path('M25 72L45 52', 'none', '#ffd08a', 4)}</g>;
    case 'constellation':
      return <g>{[20, 36, 55, 72, 82].map((x, i) => <circle key={x} cx={x} cy={24 + ((seed + i * 11) % 36)} r={i % 2 ? 2.8 : 3.8} fill="#fff4a8" />)}{path('M20 35L36 27L55 48L72 31L82 58', 'none', '#fff4a8', 1.4)}{cardStack(35, 52, '#fff4a8')}</g>;
    case 'satchel':
      return <g>{path('M29 37h42v31H29Z', '#5a3828', '#ffd08a', 1.5)}{path('M39 37C40 22 60 22 61 37', 'none', '#ffd08a', 2)}{path('M50 43v18M41 52h18', 'none', '#7df5bd', 3)}</g>;
    case 'thornArmor':
      return <g>{path('M50 14L73 27V59L50 73L27 59V27Z', '#29423a', '#eaffc7', 1.5)}{Array.from({ length: 8 }, (_, i) => path(`M50 42L${50 + Math.cos(i * Math.PI / 4) * 34} ${42 + Math.sin(i * Math.PI / 4) * 30}`, 'none', '#70d98b', 1.8, { key: i }))}</g>;
    case 'eye':
      return <g>{path('M18 42C34 22 66 22 82 42C66 62 34 62 18 42Z', '#2c174f', '#ffe3ff', 1.8)}<circle cx="50" cy="42" r="12" fill="#c28bff" stroke="#ffffff" /><circle cx="50" cy="42" r="5" fill="#120822" />{path('M50 12v12M50 60v12M20 20l10 10M80 20L70 30', 'none', '#ffe3ff', 1.5)}</g>;
    case 'scroll':
      return <g>{path('M28 21h40c-7 5-7 10 0 15v30H28c6-6 6-10 0-15Z', '#d7c3a1', '#fff0d0', 1.4)}{path('M39 33h20M37 43h25M41 53h16', 'none', '#5b1c21', 1.3)}{path('M63 22C77 31 71 44 58 40', 'none', '#ff7a3d', 2)}</g>;
    case 'anchor':
      return <g>{path('M50 18v45M40 27h20M36 63C36 73 64 73 64 63M28 55l8 8l8-8M72 55l-8 8l-8-8', 'none', '#d4efff', 3)}{path('M20 72h60', 'none', '#77b7ff', 2)}</g>;
    case 'bleedBlade':
      return <g>{renderMotif('cleanSlash', p, seed)}{[38, 49, 61].map((x, i) => path(`M${x} ${45 + i * 6}C${x + 6} ${51 + i * 5} ${x + 2} ${62 + i * 3} ${x - 4} ${64 + i * 2}C${x - 8} ${58 + i * 4} ${x - 4} ${51 + i * 4} ${x} ${45 + i * 6}Z`, '#ff4b5f', '#ffb3bd', 0.8, { key: x }))}</g>;
    case 'battery':
      return <g>{path('M36 20h28v8h6v37H30V28h6Z', '#203343', '#d4efff', 1.5)}{path('M42 59L51 41H43L57 25L53 42H61Z', '#fff4a8', '#ffffff', 1)}</g>;
    case 'glassHeart':
      return <g>{path('M50 70C25 50 25 28 40 24C47 22 50 30 50 30S53 22 60 24C75 28 75 50 50 70Z', '#b6efff', '#ffffff', 1.5, { opacity: 0.82 })}{path('M50 30L44 45l12 7l-8 18M39 25l17 27', 'none', '#2c174f', 1.5)}</g>;
    case 'banner':
      return <g>{path('M29 17v59', 'none', '#fff4a8', 3)}{path('M31 18h40l-8 16l8 16H31Z', '#e8c86b', '#fff4a8', 1.4)}{path('M39 29h20M39 39h14', 'none', '#5b1c21', 1.5)}</g>;
    case 'ritual':
      return <g><circle cx="50" cy="43" r="27" fill="none" stroke="#ffe3ff" strokeWidth="1.5" /><polygon points="50,17 73,56 27,56" fill="none" stroke="#ffe3ff" strokeWidth="1.3" /><path d="M35 42h30M43 34h14M40 51h20" stroke="#fff4a8" strokeWidth="1.4" /></g>;
    case 'feather':
      return <g>{path('M25 70C51 62 70 43 76 15C51 20 33 41 25 70Z', '#f0f2f8', '#ffffff', 1.4)}{path('M27 68C45 51 59 34 74 16M36 58l-2-13M48 46l-4-14M58 35l-2-11', 'none', '#77b7ff', 1.2)}</g>;
    case 'channel':
      return <g>{path('M18 42h25M57 42h25', 'none', '#eaffc7', 5)}{path('M43 20h14v44H43Z', '#173a35', '#eaffc7', 1.4)}{path('M34 30C45 41 45 43 34 54M66 30C55 41 55 43 66 54', 'none', '#fff4a8', 2)}</g>;
    case 'memoryCrown':
      return <g>{renderMotif('splitCrown', p, seed)}{cardStack(32, 52, '#fff4a8')}{path('M28 20C17 31 18 52 31 62', 'none', '#ffe3ff', 1.5, { strokeDasharray: '3 3' })}</g>;
    case 'orbit':
      return <g>{path('M20 43C35 24 66 24 80 43C66 62 35 62 20 43Z', 'none', '#fff4a8', 2)}<circle cx="50" cy="43" r="9" fill="#ffcc61" /><circle cx="75" cy="40" r="4" fill="#ffffff" />{path('M33 65L65 23', 'none', '#f8efd1', 3)}</g>;
    case 'palm':
      return <g>{path('M38 68V39C38 33 45 33 45 39V53M45 53V29C45 23 53 23 53 29V53M53 53V36C53 30 61 30 61 36V66', '#e7c7a3', '#fff0d0', 1.4)}{cardStack(65, 45, '#fff4a8')}</g>;
    case 'nerve':
      return <g>{path('M19 62C34 42 45 52 51 23C58 55 70 35 82 61', 'none', '#f0f2f8', 2.2)}{path('M43 15L53 35H45L57 63', 'none', '#fff4a8', 3)}<circle cx="51" cy="23" r="5" fill="#fff4a8" /></g>;
    case 'hex':
      return <g>{path('M50 15L75 29V56L50 70L25 56V29Z', 'none', '#b6d2ff', 2)}{path('M34 34l32 20M66 34L34 54M50 24v38', 'none', '#d4efff', 1.5)}{path('M27 66C39 58 61 58 73 66', 'none', '#9aa2b8', 2)}</g>;
    case 'lace':
      return <g>{path('M20 58C34 22 67 70 82 28', 'none', '#f8efd1', 2.2)}{Array.from({ length: 6 }, (_, i) => <circle key={i} cx={25 + i * 10} cy={56 - ((seed + i * 7) % 28)} r="2.5" fill="#ffe3ff" />)}{path('M25 72L75 18', 'none', '#ffffff', 2)}</g>;
    case 'hands':
      return <g>{renderMotif('palm', p, seed)}{path('M61 68V43C61 37 69 37 69 43V61C69 70 64 74 56 75', '#d9b38f', '#fff0d0', 1.2)}{cardStack(47, 39, '#fff4a8')}</g>;
    default:
      return blade;
  }
}

export default function CardArt({ card, upgraded }: { card: Card; upgraded?: boolean }) {
  const seed = hash(`${card.id}:${card.name}`);
  const p = palette[card.type];
  const id = `art-${card.id.replace(/[^a-z0-9]/gi, '-')}`;
  const items = effects(card);
  const meta = artPlans[card.id] ?? { motif: fallbackMotif(card), ground: card.name.toLowerCase() };

  return (
    <svg className="cardSvgArt" viewBox="0 0 100 84" role="img" aria-label={`${card.name}: ${meta.ground}`}>
      {baseDefs(id, p, upgraded)}
      {background(id, p, meta, seed)}
      <g style={{ color: p.light }} filter={`url(#${id}-shadow)`}>
        {renderMotif(meta.motif, p, seed)}
      </g>
      {hasKind(items, 'draw') && cardStack(16, 51, p.light)}
      {hasKind(items, 'energy') && path('M15 16L21 29H16L24 45', 'none', '#fff4a8', 2.4)}
      {hasKind(items, 'heal') && path('M82 18v16M74 26h16', 'none', '#7df5bd', 3)}
      {hasKind(items, 'block') && <path d="M16 58L25 62L34 58V70C34 76 29 79 25 81C21 79 16 76 16 70Z" fill="#123b5b" stroke="#d4efff" strokeWidth="1.2" />}
      {statusMarks(items)}
      {upgraded && (
        <g>
          <path d="M8 9h18M9 8v18M74 76h18M91 58v18" stroke="#fff4a8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="88" cy="12" r="4" fill="#fff4a8" />
        </g>
      )}
      <rect x="2" y="2" width="96" height="80" rx="6" fill="none" stroke={upgraded ? '#fff4a8' : p.light} strokeOpacity={upgraded ? 0.82 : 0.35} />
    </svg>
  );
}
