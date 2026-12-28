import { motion, useReducedMotion } from "framer-motion";

const spin = "origin-center [transform-box:fill-box] animate-spin motion-reduce:animate-none";

function AlloyWheel({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="17" fill="#05070d" />
      <circle cx={cx} cy={cy} r="16" stroke="#334155" strokeWidth="1" />
      <g className={spin} style={{ animationDuration: "0.7s" }}>
        <circle cx={cx} cy={cy} r="12" fill="#111827" stroke="url(#rim)" strokeWidth="2" />
        {[0, 72, 144, 216, 288].map((angle) => (
          <path
            key={angle}
            d={`M${cx - 1.2} ${cy}L${cx - 3} ${cy - 11}H${cx + 3}L${cx + 1.2} ${cy}Z`}
            fill="url(#rim)"
            transform={`rotate(${angle} ${cx} ${cy})`}
          />
        ))}
        <circle cx={cx} cy={cy} r="3.5" fill="#e2e8f0" />
        <circle cx={cx} cy={cy} r="1.5" fill="#0B6C98" />
      </g>
    </g>
  );
}

// Both drawings face right
function Car() {
  return (
    <svg viewBox="0 0 320 84" fill="none" className="w-44 sm:w-52 h-auto overflow-visible">
      <defs>
        <linearGradient id="paint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fca5a5" />
          <stop offset="0.35" stopColor="#ef4444" />
          <stop offset="0.75" stopColor="#b91c1c" />
          <stop offset="1" stopColor="#5f0f0f" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e0f2fe" />
          <stop offset="0.25" stopColor="#334155" />
          <stop offset="1" stopColor="#020617" />
        </linearGradient>
        <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8fafc" />
          <stop offset="1" stopColor="#64748b" />
        </linearGradient>
        <linearGradient id="beam" x1="0" x2="1">
          <stop offset="0" stopColor="#e0f2fe" stopOpacity="0.55" />
          <stop offset="1" stopColor="#e0f2fe" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="trail" x1="0" x2="1">
          <stop offset="0" stopColor="#ef4444" stopOpacity="0" />
          <stop offset="1" stopColor="#ef4444" stopOpacity="0.8" />
        </linearGradient>
      </defs>

      {/* Ground shadow, tail-light trail and headlight beam */}
      <ellipse cx="140" cy="80" rx="128" ry="4" fill="#000" opacity="0.55" />
      <path d="M-60 45H16V48H-60Z" fill="url(#trail)" />
      <path d="M262 48L320 40V72L262 52Z" fill="url(#beam)" />

      {/* Body, with arches cut out around the wheels */}
      <path
        d="M16 64Q9 62 10 52L13 42Q15 37 24 35L58 30C84 17 106 11 136 11C168 11 186 20 208 33L244 39Q266 44 270 55L271 60Q270 65 261 65H243A22 22 0 0 0 199 65H93A22 22 0 0 0 49 65H28Z"
        fill="url(#paint)"
      />
      {/* Windows */}
      <path d="M70 30C92 19 110 15 132 15L134 31L72 33Z" fill="url(#glass)" />
      <path d="M139 15C164 15 179 21 196 32L141 31Z" fill="url(#glass)" />
      {/* Shoulder line, door seam, handle, mirror and skirt */}
      <path d="M22 43C90 36 180 37 262 49" stroke="#fee2e2" strokeOpacity="0.55" strokeWidth="1.2" />
      <path d="M137 33L134 62" stroke="#5f0f0f" strokeWidth="1" />
      <rect x="112" y="41" width="13" height="2.5" rx="1.25" fill="#fecaca" />
      <path d="M191 30Q203 28 204 34L193 35Z" fill="#7f1d1d" />
      <path d="M96 62H196L194 66H98Z" fill="#05070d" />
      {/* LED lights */}
      <path d="M247 43Q261 46 266 52L248 48Z" fill="#f0f9ff" className="drop-shadow-[0_0_5px_#bae6fd]" />
      <path d="M13 42L32 39L30 43L12 46Z" fill="#fecaca" className="drop-shadow-[0_0_5px_#ef4444]" />

      <AlloyWheel cx={71} cy={63} />
      <AlloyWheel cx={221} cy={63} />
    </svg>
  );
}

function BikeWheel({ cx }: { cx: number }) {
  return (
    <g className={spin} style={{ animationDuration: "0.9s" }}>
      <circle cx={cx} cy="56" r="16" stroke="#111827" strokeWidth="2.6" />
      <circle cx={cx} cy="56" r="14" stroke="#64748b" strokeWidth="1.4" />
      {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((angle) => (
        <path key={angle} d={`M${cx - 14} 56H${cx + 14}`} stroke="#94a3b8" strokeWidth="0.35" transform={`rotate(${angle} ${cx} 56)`} />
      ))}
      <circle cx={cx} cy="56" r="2" fill="#cbd5e1" />
    </g>
  );
}

// Leg positions for one turn of the cranks: the foot circles the bottom bracket
// and the knee is solved from the thigh and shin lengths
const HIP = { x: 35, y: 28 };
const THIGH = 19;
const SHIN = 20;

function legFrames(offset: number) {
  return Array.from({ length: 13 }, (_, i) => {
    const turn = (i / 12) * Math.PI * 2 + offset;
    const foot = { x: 44 + 7 * Math.cos(turn), y: 56 + 7 * Math.sin(turn) };
    const dx = foot.x - HIP.x;
    const dy = foot.y - HIP.y;
    const reach = Math.hypot(dx, dy);
    const bend = Math.acos((THIGH ** 2 + reach ** 2 - SHIN ** 2) / (2 * THIGH * reach));
    const angle = Math.atan2(dy, dx) - bend;
    const knee = { x: HIP.x + THIGH * Math.cos(angle), y: HIP.y + THIGH * Math.sin(angle) };
    const at = (point: { x: number; y: number }) => `${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
    return { hip: at(HIP), knee: at(knee), foot: at(foot) };
  });
}

const nearLeg = legFrames(0);
const farLeg = legFrames(Math.PI);

function Limb({ d, color, width }: { d: string[]; color: string; width: number }) {
  return (
    <motion.path
      stroke={color}
      strokeWidth={width}
      d={d[0]}
      initial={{ d: d[0] }}
      animate={{ d }}
      transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
    />
  );
}

function Leg({ frames, shorts, skin }: { frames: typeof nearLeg; shorts: string; skin: string }) {
  return (
    <>
      <Limb d={frames.map((f) => `M44 56L${f.foot}`)} color="#94a3b8" width={1.6} />
      <Limb d={frames.map((f) => `M${f.knee}L${f.foot}`)} color={skin} width={3.6} />
      <Limb d={frames.map((f) => `M${f.hip}L${f.knee}`)} color={shorts} width={5.6} />
      <Limb d={frames.map((f) => `M${f.foot}l4.5 0.8`)} color="#f1f5f9" width={3} />
    </>
  );
}

function Cyclist() {
  return (
    <svg width="66" height="54" viewBox="0 0 96 78" fill="none" strokeLinecap="round" strokeLinejoin="round" className="overflow-visible">
      <ellipse cx="48" cy="74" rx="42" ry="2.5" fill="#000" opacity="0.5" />
      <Leg frames={farLeg} shorts="#334155" skin="#9c7257" />
      <BikeWheel cx={18} />
      <BikeWheel cx={76} />
      {/* Road frame: stays, seat tube, top tube, down tube and curved fork */}
      <path d="M18 56L44 56L37 33L18 56M37 35L64 33L44 56M64 33L67 39" stroke="#0ea5e9" strokeWidth="2.2" />
      <path d="M67 39Q70 50 76 56" stroke="#94a3b8" strokeWidth="1.8" />
      <circle cx="44" cy="56" r="4.5" stroke="#cbd5e1" strokeWidth="1.2" />
      {/* Seat post, saddle, stem and drop bar */}
      <path d="M37 33L36 30M31 29.5Q36 30.5 42 29" stroke="#0f172a" strokeWidth="2.2" />
      <path d="M64 33L63 30L69 29Q74 30 72 35Q70 37 68 35" stroke="#1e293b" strokeWidth="1.8" />
      {/* Back and torso leaning over the bars */}
      <path d="M31.5 27Q35 17 52 13.5Q58 13 59 18Q52 20 46 24Q42 29 39 31Q33 32 31.5 27Z" fill="#dc2626" />
      <path d="M35 24Q42 18 55 16" stroke="#fecaca" strokeWidth="1.2" />
      <path d="M31.5 27Q34 24 38 24L40 30Q34 32 31.5 27Z" fill="#0f172a" />
      {/* Upper arm, forearm and hand on the hoods */}
      <path d="M55 17L60 24" stroke="#b91c1c" strokeWidth="4.6" />
      <path d="M60 24L69 29" stroke="#e2b08c" strokeWidth="3" />
      <circle cx="69.5" cy="29.5" r="1.9" fill="#0f172a" />
      {/* Neck, head with chin and nose, glasses and helmet */}
      <path d="M56 16L60 12" stroke="#d9a47f" strokeWidth="4" />
      <path d="M58 9Q59 5 64 6Q67 8 66 11L68 12.5L66 13.5Q65 17 61 15.5Q58 13 58 9Z" fill="#e2b08c" />
      <path d="M62 10.5L67 10" stroke="#0f172a" strokeWidth="1.6" />
      <path d="M54 10Q55 2 63 2.5Q69 3.5 70 8.5Q63 6.5 54 10Z" fill="#f8fafc" />
      <path d="M58 6Q62 4 66 5.5" stroke="#94a3b8" strokeWidth="0.8" />
      <Leg frames={nearLeg} shorts="#0f172a" skin="#e2b08c" />
      {/* Front lamp and blinking rear light */}
      <path d="M75 34L104 30V46Z" fill="#fef9c3" opacity="0.16" />
      <circle cx="74" cy="34" r="1.8" fill="#fef9c3" />
      <circle cx="30" cy="33" r="1.8" fill="#f87171" className="plane-beacon" />
    </svg>
  );
}

// Small and faint, so it reads as far away
function Aeroplane() {
  return (
    <svg width="30" height="12" viewBox="0 0 30 12" className="overflow-visible">
      <path d="M2 7Q2 5 6 5H23Q28 5 29 6.5Q28 8 23 8H6Q3 8 2 7ZM3 5L1 1H4L8 5ZM13 7L9 11H12L19 7Z" fill="#64748b" />
      <circle cx="2" cy="2" r="1.3" fill="#fff" className="plane-strobe" />
      <circle cx="11" cy="10.5" r="1.3" fill="#4ade80" className="plane-beacon" />
      <circle cx="16" cy="5" r="1.3" fill="#f87171" className="plane-beacon [animation-delay:-0.8s]" />
    </svg>
  );
}

// Rendered before the skyline so the buildings pass in front of it
export function FooterSky() {
  const still = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className="absolute left-0 top-6 pointer-events-none select-none"
      initial={{ x: still ? "80vw" : "-5vw", y: 0 }}
      animate={still ? undefined : { x: ["-5vw", "105vw"], y: [14, -12] }}
      transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
    >
      <Aeroplane />
    </motion.div>
  );
}

export default function FooterTraffic() {
  const still = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {/* Far lane: cyclist heading left */}
      <motion.div
        className="absolute left-0 bottom-9 z-10"
        initial={{ x: still ? "75vw" : "105vw" }}
        animate={still ? undefined : { x: ["105vw", "-15vw"] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        <div className="-scale-x-100">
          <Cyclist />
        </div>
      </motion.div>

      {/* Near lane: car heading right */}
      <motion.div
        className="absolute left-0 bottom-2 z-20"
        initial={{ x: still ? "10vw" : "-240px" }}
        animate={still ? undefined : { x: ["-240px", "110vw"] }}
        transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
      >
        <Car />
      </motion.div>
    </div>
  );
}
