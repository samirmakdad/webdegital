const N = "#12203F", S = "#1F3160", B = "#86A5F6", P = "#E9EFFE", W = "#FFFFFF";

// Une illustration par métier, dans les couleurs du logo. Même ordre que t.trades.items.
const ART = [
  // restaurant
  <>
    <circle cx="100" cy="60" r="42" fill={W} />
    <circle cx="100" cy="60" r="30" fill={P} />
    <path d="M84 66a16 16 0 0 1 32 0z" fill={B} />
    <circle cx="100" cy="48" r="3" fill={B} />
    <g stroke={B} strokeWidth="4" strokeLinecap="round" fill="none">
      <path d="M40 30v60M33 30v14a7 7 0 0 0 14 0V30M160 90V30c-9 6-10 22-8 32h8" />
    </g>
  </>,
  // clinique
  <>
    <circle cx="100" cy="60" r="43" fill={B} />
    <path d="M90 34h20v16h16v20h-16v16H90V70H74V50h16z" fill={W} />
    <path d="M-900 60h936l7-14 9 28 6-14h0M142 60l6-14 9 28 7-14h936" fill="none" stroke={B} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
  </>,
  // immobilier
  <>
    <circle cx="150" cy="32" r="14" fill={B} />
    <path d="M-900 104h2000v400H-900z" fill={S} />
    <path d="M32 46h36v58H32z" fill={B} />
    <path d="M78 64l28-24 28 24v40H78z" fill={W} />
    <path d="M144 60h30v44h-30z" fill={P} />
    <path d="M99 80h14v24H99zM40 55h7v8h-7zM53 55h7v8h-7zM40 72h7v8h-7zM53 72h7v8h-7zM151 69h6v7h-6zM162 69h6v7h-6zM151 84h6v7h-6zM162 84h6v7h-6z" fill={N} />
  </>,
  // école
  <>
    <path d="M100 18l62 22-62 22-62-22z" fill={B} />
    <path d="M66 54v20c0 8 15 15 34 15s34-7 34-15V54l-34 12z" fill={W} />
    <path d="M154 43v30" stroke={P} strokeWidth="4" strokeLinecap="round" />
    <circle cx="154" cy="79" r="6" fill={P} />
    <path d="M-900 106h2000v400H-900z" fill={S} />
  </>,
  // magasin
  <>
    <path d="M62 44h60l7 62H55z" fill={B} />
    <path d="M78 54V38a14 14 0 0 1 28 0v16" fill="none" stroke={W} strokeWidth="5" strokeLinecap="round" />
    <path d="M124 66h34l5 40h-36z" fill={W} />
    <path d="M133 66v-7a8 8 0 0 1 16 0v7" fill="none" stroke={P} strokeWidth="4" strokeLinecap="round" />
    <path d="M-900 106h2000v400H-900z" fill={S} />
  </>,
];

export default function TradeArt({ index }) {
  return (
    <svg className="mini__visual" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {ART[index]}
    </svg>
  );
}
