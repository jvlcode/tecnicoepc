// [x, width, height, roof]
type Building = [number, number, number, ("flat" | "antenna" | "step" | "spire")?];

const WIDTH = 1440;
const GROUND = 190;

const far: Building[] = [
  [0, 90, 96], [96, 60, 132, "antenna"], [170, 100, 84], [290, 70, 150, "spire"], [380, 110, 100],
  [505, 64, 128, "step"], [590, 96, 90], [700, 72, 160, "antenna"], [790, 110, 104], [915, 60, 138],
  [990, 100, 88], [1105, 70, 152, "spire"], [1195, 96, 106], [1305, 62, 134, "antenna"], [1375, 65, 92],
];

const near: Building[] = [
  [28, 74, 70], [118, 56, 112, "step"], [188, 92, 58], [308, 66, 96, "antenna"], [420, 84, 64],
  [530, 58, 104], [622, 90, 54], [738, 62, 92, "step"], [838, 86, 68], [950, 56, 116, "antenna"],
  [1040, 94, 56], [1150, 64, 100], [1240, 80, 66], [1345, 58, 108, "step"],
];

const lights = ["#fde68a", "#fcd34d", "#bae6fd", "#fef9c3", "#fdba74"];
// Different lighting behaviours: slow dimming, switching, flicker and bright pulses
const patterns = ["window-dim", "window-switch", "window-flicker", "window-glow", "window-steady", "window-switch"];

function Windows({ x, width, height, seed }: { x: number; width: number; height: number; seed: number }) {
  const cols = Math.floor((width - 8) / 12);
  const rows = Math.floor((height - 10) / 13);
  const left = x + (width - cols * 12 + 6) / 2;

  return Array.from({ length: cols * rows }, (_, i) => {
    // Fixed pseudo-random pattern, so the city looks the same on every render
    const n = (seed * 31 + i * 17 + (i % cols) * 7 + i * i * 3) % 29;
    const wx = left + (i % cols) * 12;
    const wy = GROUND - height + 8 + Math.floor(i / cols) * 13;
    return (
      <g key={i}>
        <rect x={wx} y={wy} width="6" height="7" rx="1" fill="#1e293b" opacity="0.7" />
        {n < 19 && (
          <rect
            x={wx}
            y={wy}
            width="6"
            height="7"
            rx="1"
            fill={lights[(n + i) % lights.length]}
            className={patterns[(n + seed) % patterns.length]}
            style={{ animationDelay: `-${(seed * 3 + i * 7) % 23}s`, animationDuration: `${3 + ((n + i) % 8)}s` }}
          />
        )}
      </g>
    );
  });
}

function Row({ buildings, fill }: { buildings: Building[]; fill: string }) {
  return buildings.map(([x, width, height, roof], index) => {
    const top = GROUND - height;
    const middle = x + width / 2;
    return (
      <g key={x}>
        {roof === "step" && <rect x={x + width * 0.2} y={top - 12} width={width * 0.6} height="12" fill={fill} />}
        {roof === "spire" && <path d={`M${x + width * 0.25} ${top}L${middle} ${top - 26}L${x + width * 0.75} ${top}Z`} fill={fill} />}
        {roof === "antenna" && (
          <>
            <path d={`M${middle} ${top}V${top - 22}`} stroke="#475569" strokeWidth="2" />
            <circle cx={middle} cy={top - 23} r="2.5" fill="#f87171" className="window-dim" style={{ animationDuration: "2s" }} />
          </>
        )}
        <rect x={x} y={top} width={width} height={height} fill={fill} />
        <path d={`M${x} ${top + 0.5}H${x + width}`} stroke="#38bdf8" strokeOpacity="0.35" />
        <Windows x={x} width={width} height={height} seed={index + width} />
      </g>
    );
  });
}

export default function FooterSkyline() {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${WIDTH} ${GROUND}`}
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-x-0 bottom-16 w-full h-48 pointer-events-none select-none"
    >
      <defs>
        <linearGradient id="farTower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14213d" />
          <stop offset="1" stopColor="#0b1224" />
        </linearGradient>
        <linearGradient id="nearTower" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1e2f4d" />
          <stop offset="1" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="cityGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B6C98" stopOpacity="0" />
          <stop offset="1" stopColor="#0B6C98" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <rect y="80" width={WIDTH} height="110" fill="url(#cityGlow)" />
      {far.map(([x, width, height]) => (
        <rect key={x} x={x} y={GROUND - height} width={width} height={height} fill="#060c1c" />
      ))}
      <g opacity="0.6">
        <Row buildings={far} fill="url(#farTower)" />
      </g>
      <Row buildings={near} fill="url(#nearTower)" />
    </svg>
  );
}
