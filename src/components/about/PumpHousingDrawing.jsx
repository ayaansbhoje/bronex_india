// Schematic front elevation. All three views share the same housing geometry.
const housing = "M 83 -181 V -151 Q 83 -137 68 -144 A 164 164 0 1 0 164 0 V -181 Z";
const flow = "M124 -205 V0 A124 124 0 1 1 83 -92";
const fade = "motion-safe:transition-opacity motion-safe:duration-500";
const trace = "motion-safe:transition-[stroke-dashoffset] motion-safe:duration-1000 motion-safe:ease-out";

function BoltCircle({ count, radius, size }) {
  return Array.from({ length: count }, (_, i) => (
    <g key={i} transform={`rotate(${(i + 0.5) * 360 / count}) translate(${radius} 0)`}>
      <circle r={size + 3} fill="#07305b" />
      <circle r={size} fill="#05254c" />
      <path d={`M-${size + 5} 0H${size + 5} M0 -${size + 5}V${size + 5}`} strokeWidth=".7" />
    </g>
  ));
}

function Housing() {
  return (
    <g fill="none" stroke="#b5e6ff" strokeWidth="1.25" strokeLinejoin="round">
      {/* Feet, casing and discharge flange */}
      {[-1, 1].map(side => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path fill="url(#rd-hatch)" d="M68 122V178H142L119 97ZM83 146V169H126L113 119Z" fillRule="evenodd" />
          <path fill="#0d426f" d="M58 178H162V192H58Z M62 192V196H158V192" />
          <path d="M134 178V173H150V178 M138 173V169H146V173 M142 160V202" />
        </g>
      ))}
      <path d={housing} fill="url(#rd-steel)" strokeWidth="2" />
      <path d="M89 -181V-12M96 -181V-84M151 -181V-6M158 -181V0 M83 -161H164 M83 -166H164" />
      <path fill="#0b3c69" d="M74 -181L68 -186H56V-205H191V-186H179L173 -181Z M70 -205V-210H177V-205Z" />
      <path d="M56 -201H191 M56 -190H191 M74 -181H173 M124 -221V-89 M70 -216V-173 M177 -216V-173" strokeDasharray="10 3 2 3" />
      <path d="M66 -205V-186M74 -205V-186M173 -205V-186M181 -205V-186" strokeWidth=".8" />
      <circle r="157" />
      <circle r="149" strokeDasharray="12 4 2 4" strokeWidth=".7" />
      <BoltCircle count={12} radius={147} size={6.5} />
      <circle r="135" strokeWidth="2" />
      <circle r="130" />
      <circle r="127" strokeWidth=".7" />
      <circle r="119" stroke="#74bce6" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} transform={`rotate(${45 * i})`} d="M-4 -118L-9 -82H9L4 -118Z" fill="url(#rd-hatch)" />
      ))}
      <circle r="95" strokeDasharray="5 4" strokeWidth=".8" />
      <circle r="86" fill="#104c7c" strokeWidth="2" />
      <circle r="81" />
      <circle r="70" strokeDasharray="9 3 2 3" strokeWidth=".8" />
      <BoltCircle count={8} radius={70} size={6} />
      <circle r="54" fill="url(#rd-hatch)" />
      <circle r="47" fill="#052a54" strokeWidth="2" />
      <circle r="42" strokeWidth=".8" />
      <path d="M-192 0H200 M0 -181V212" stroke="#89d8ff" strokeDasharray="17 4 3 4" strokeWidth="1" />
    </g>
  );
}

function DieDrawing({ active }) {
  return (
    <g className={fade} opacity={active ? 1 : 0}>
      <g stroke="#81cbfa" fill="none" strokeWidth="1">
        <path d="M-164 4V228 M164 4V228 M-164 220H164 M-170 226L-158 214M158 226L170 214
          M-8 -164H-204 M58 196H-204 M-196 -164V196M-202 -158L-190 -170M-202 202L-190 190"/>
        <path d="M-202 0H-175 M-200 0L-192 0 M-5 215V225 M-77 -154A172 172 0 0 0 -139 102" />
        <path stroke="#d1f3ff" pathLength="1" strokeDasharray="1" strokeDashoffset={active ? 0 : 1}
          className={trace} d="M-105 -106L-186 -187H-284 M38 -29L194 -108H302" />
      </g>
      <circle cx="-105" cy="-106" r="3.5" /><circle cx="38" cy="-29" r="3.5" />
      <text x="-284" y="-198">Bolt circle</text>
      <text x="302" y="-119" textAnchor="end">Inlet bore</text>
    </g>
  );
}

function CastingStudy({ active }) {
  return (
    <g className={fade} opacity={active ? 1 : 0}>
      <g fill="none" stroke="url(#rd-heat)" strokeLinecap="butt">
        <path d={flow} strokeWidth="73" opacity=".36" />
        <path d={flow} strokeWidth="54" opacity=".82" pathLength="1" strokeDasharray="1"
          className={trace} strokeDashoffset={active ? 0 : 1} />
        {[-22, -11, 0, 11, 22].map(offset => {
          const r = 124 + offset;
          return (
            <path key={r} d={`M${r} -205 V0 A${r} ${r} 0 1 1 ${r * .669} ${-r * .743}`}
              stroke="#fff1c0" strokeWidth="1.3" opacity=".82" pathLength="1" strokeDasharray="1"
              className={trace} strokeDashoffset={active ? 0 : 1} />
          );
        })}
        <path d="M115 -152L124 -141L133 -152 M-132 29L-125 16L-115 27 M13 114L1 124L13 134"
          stroke="#fff5d1" strokeWidth="3" />
      </g>
      <path d="M125 -117L192 -151H302 M-117 44L-211 95H-301" stroke="#ffd698" fill="none" />
      <circle cx="125" cy="-117" r="4" fill="#fff1bb" />
      <circle cx="-117" cy="44" r="4" fill="#fff1bb" />
      <text x="319" y="-162" textAnchor="end">Metal flow</text>
      <text x="-301" y="84">Cooling zone</text>
    </g>
  );
}

function FitCheck({ active }) {
  return (
    <g className={fade} opacity={active ? 1 : 0}>
      <g fill="#0a345b" stroke="#c6efff" strokeWidth="1.4" strokeLinejoin="round" transform="translate(-86 0)">
        {/* Fixed jaw, graduated beam and movable jaw */}
        <path d="M0 12L-16 -17V-145L-30 -162V-198H-16L0 -169H413V-139H0Z" />
        <path d="M-16 -139H413 M0 -163H410 M-11 -18V-136 M-16 -190V-166" />
        {Array.from({ length: 80 }, (_, i) => (
          <path key={i} d={`M${i * 5 + 7} -139v-${i % 10 === 0 ? 19 : i % 5 === 0 ? 13 : 7}`} strokeWidth=".9" />
        ))}
        <g data-measuring={active} className="translate-x-[260px] data-[measuring=true]:translate-x-[172px]
          motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out">
          <path d="M0 12V-129H-24V-177H0V-195H11L24 -177H92V-129H20V-21Z" fill="#155784" />
          <path d="M-18 -166H84V-139H-18Z M-18 -158H84 M6 -124V-14 M40 -177V-184H67V-177" />
          <circle cx="68" cy="-148" r="6" />
          <path d="M64 -144L72 -152" />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M${i * 6 - 15} -139v-${i % 5 === 0 ? 15 : 8}`} strokeWidth="1" />
          ))}
        </g>
      </g>
      <g stroke="#8feaff" strokeWidth="1.5" fill="none">
        <path d="M-86 17V65 M86 17V65 M-86 55H86 M-75 50L-86 55L-75 60 M75 50L86 55L75 60" />
        <path d="M86 55L176 144H321 M-65 -27L-202 -92H-320" />
        <circle cx="-65" cy="-27" r="13" />
      </g>
      <text x="-320" y="-103">Bolt position</text>
      <text x="321" y="133" textAnchor="end">Flange OD</text>
    </g>
  );
}

export default function PumpHousingDrawing({ stage }) {
  return (
    <div className="relative isolate" aria-hidden="true">
      <div className="absolute -inset-[12%] -z-10 bg-[radial-gradient(ellipse,#12538b_0%,transparent_70%)]" />
      <div className="absolute -inset-[10%] -z-10 [mask-image:radial-gradient(ellipse,black_30%,transparent_72%)]
        [background:linear-gradient(#83c6ff16_1px,transparent_1px)_center/32px_32px,linear-gradient(90deg,#83c6ff16_1px,transparent_1px)_center/32px_32px]" />
      <svg viewBox="-333 -244 680 500" className="mx-auto block w-full max-h-[54svh] max-[801px]:max-h-[min(26svh,62vw)] font-mono text-[16px] max-[1050px]:text-[21px] max-[540px]:text-[23px] fill-[#b7eeff]">
        <defs>
          <pattern id="rd-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
            <path d="M0 0V5" stroke="#9adcff" strokeWidth="1" />
          </pattern>
          <linearGradient id="rd-steel" x2="1" y2="1">
            <stop stopColor="#145387" /><stop offset="1" stopColor="#072d58" />
          </linearGradient>
          <linearGradient id="rd-heat" x1="0" y1="1" x2=".8" y2="0">
            <stop stopColor="#c74036" /><stop offset=".55" stopColor="#ff802d" /><stop offset="1" stopColor="#ffd177" />
          </linearGradient>
        </defs>
        <g className="motion-safe:transition-opacity motion-safe:duration-500" opacity={stage === 1 ? .58 : 1}>
          <Housing />
        </g>
        <DieDrawing active={stage === 0} />
        <CastingStudy active={stage === 1} />
        <FitCheck active={stage === 2} />
      </svg>
    </div>
  );
}
