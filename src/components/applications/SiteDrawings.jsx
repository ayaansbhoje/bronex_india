
const flowClasses = "motion-safe:[.challenge-drawing.is-entering_&]:animate-[field-flow_3.6s_.55s_ease-out_backwards]";
// Schematic elevations. Solid outlines show hardware, dashed blue lines show flow.
const paper = "var(--drawing-paper)";
const shade = "var(--drawing-shade)";
const water = "var(--drawing-water)";

function Sheet({ children }) {
  return (
    <svg viewBox="0 0 600 460" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round">
      <g strokeWidth="1" opacity=".32">
        <circle cx="300" cy="226" r="195" />
        <circle cx="300" cy="226" r="186" strokeDasharray="1 6" strokeWidth="4" />
        <path d="M300 12v428M32 226h536" strokeDasharray="18 6 3 6" />
        <path d="M22 46h20m-10-10v20m526-10h20m-10-10v20M22 410h20m-10-10v20m526-10h20m-10-10v20" />
      </g>
      {children}
    </svg>
  );
}

function Base({ y }) {
  return (
    <g transform={"translate(0 " + y + ")"} strokeWidth="1.25">
      <path d="M30 0H570" />
      <path d={"M40 12" + "l12 -12m-2 12".repeat(52)} opacity=".45" />
      <path d="M68 17H532" opacity=".45" />
    </g>
  );
}

function Callout({ x, y, label, right = false }) {
  return (
    <g transform={"translate(" + x + " " + y + ")"} strokeWidth="1.3">
      <path d={right ? "M0 0l32 -32h108" : "M0 0l-32 -32h-74"} />
      <circle r="4" fill={water} stroke={paper} />
      <text x={right ? 140 : -106} y="-41" textAnchor={right ? "end" : "start"}
        stroke="none" fill="currentColor" fontFamily="monospace" fontSize="16" letterSpacing="1">{label}</text>
    </g>
  );
}

function Sprinkler({ x }) {
  return (
    <g transform={"translate(" + x + " 196)"}>
      <path fill={paper} d="M-7 14H7V165H-7Z" />
      <path d="M3 16V163M-3 20V159" strokeWidth="1" />
      <path fill={shade} d="M-12 11H12V27H-12ZM-10 30H10V37H-10ZM-12 141H12V153H-12Z" />
      <path d="M-12 16H12M-12 22H12M-12 146H12M-7 12V27M7 12V27" strokeWidth="1.2" />
      <path fill={paper} d="M-18 -15H18V-8L8 0V11H-8V0L-18 -8ZM-23 -21H23V-15H-23Z" />
      <path d="M-18 -9H18M-8 1H8M-8 6H8M-5 -22V-31H5V-22M-8 -31H8" />
      <path fill={paper} d="M-21 179V154H21V179M-17 154V144H-12M17 154V144H12" />
      <path d="M-21 163H-5V157M21 163H5V157M-22 173H22" />
      {[-1, 1].map(sign => (
        <g key={sign} transform={"scale(" + sign + " 1)"} stroke={water}>
          {[0, 1, 2, 3, 4].map(i => (
            <path key={i} d={`M18 -13 Q${93 + i * 13} ${-94 - i * 29} ${118 + i * 12} ${75 + i * 6}`}
              strokeWidth={i === 3 ? 1.9 : 1.15} opacity={i === 3 ? 1 : .68}
              className={`flow ${flowClasses}`} strokeDasharray={i % 2 ? "6 5 1 5" : "1 5"} />
          ))}
          <path d="M20 -13Q130 -194 174 115" strokeWidth="1.25" opacity=".58" />
        </g>
      ))}
    </g>
  );
}

export function IrrigationDrawing() {
  return (
    <Sheet>
      <Base y={321} />
      <g strokeWidth="1.25">
        {Array.from({ length: 15 }, (_, i) => (
          <g key={i} transform={`translate(${48 + 36 * i} 321) scale(1 ${.76 + (i % 3) * .11})`}>
            <path d="M0 0V-34M0 -9Q-3 -25 -16 -25Q-12 -14 0 -9M0 -17Q6 -33 15 -33Q13 -22 0 -17M0 -30Q-7 -36 -2 -45Q5 -37 0 -30" fill={shade} />
          </g>
        ))}
      </g>
      <path fill={paper} d="M48 350H526V375H48" />
      <path d="M48 355H522M48 369H522M62 347V378M68 347V378M518 350V375" />
      <Sprinkler x={194} /><Sprinkler x={406} />
      <path className={`flow ${flowClasses}`} d="M36 362H405V234M194 361V234" stroke={water} strokeDasharray="9 7" strokeWidth="2.6" />
      <path d="M130 357l10 5-10 5M321 357l10 5-10 5M190 272l4-9 4 9M402 272l4-9 4 9" stroke={water} />
      <g strokeWidth="1.25">
        <path d="M194 384v32M406 384v32M194 405H406" />
        <path d="M205 402l-11 3 11 3ZM395 402l11 3-11 3Z" fill="currentColor" />
      </g>
      <text x="300" y="427" textAnchor="middle" stroke="none" fill="currentColor" fontFamily="monospace" fontSize="16" letterSpacing="1">LINE SPACING</text>
    </Sheet>
  );
}

export function TankDrawing() {
  return (
    <Sheet>
      <Base y={399} />
      <g strokeWidth="1.4">
        <path d="M195 398L229 193H371L405 398M206 398L239 193M394 398L361 193M262 398L273 205M338 398L327 205M272 398L283 205M328 398L317 205" fill={paper} />
        {[0, 1, 2].map(i => (
          <g key={i} transform={`translate(300 ${229 + i * 56})`}>
            <path d={`M-${70 + i * 9} 0L${79 + i * 9} 56M${70 + i * 9} 0L-${79 + i * 9} 56`} />
            <rect x={-80 - i * 9} y="-3" width={160 + i * 18} height="6" fill={shade} />
          </g>
        ))}
      </g>
      <path d="M179 399v-12h41v12m27 0v-12h40v12m26 0v-12h40v12m27 0v-12h41v12" fill={shade} />
      <path d="M45 373H284Q300 373 300 357V196" strokeWidth="20" />
      <path d="M45 373H284Q300 373 300 357V196" strokeWidth="16" stroke={paper} />
      <path d="M45 373H284Q300 373 300 357V196" strokeWidth="3" stroke={water} strokeDasharray="10 7" className={`flow ${flowClasses}`} />
      <path d="M295 325l5-10 5 10M121 368l10 5-10 5" stroke={water} />
      <path d="M94 360H104V386H94ZM287 252H313V263H287ZM287 296H313V307H287Z" fill={shade} />
      <path d="M180 86L285 53H315L420 86V183L343 219H257L180 183Z" fill={paper} />
      <path d="M185 119H415V180L341 214H259L185 180Z" fill={shade} stroke="none" />
      <path d="M186 119H414M187 124H413" stroke={water} strokeDasharray="14 5" className={`flow ${flowClasses}`} />
      <path d="M180 86H420M180 92H420M180 181H420M180 175H420M257 212H343M278 55V45H322V55ZM286 45V39H314V45" />
      <path d="M210 86L288 53M244 86L294 53M275 86L298 53M325 86L302 53M356 86L306 53M390 86L312 53" strokeWidth="1.1" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} transform={`translate(${188 + i * 28} 0)`} d="M0 92V175M3 92V175M0 94V175" strokeWidth=".95" opacity=".65" />
      ))}
      <path d="M166 181H434V188H166ZM166 181V157H434V181M166 168H434" fill={shade} fillOpacity=".4" />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${184 + 23 * i} 158v22`} />)}
      <path d="M424 399V103Q432 94 440 103V399M440 181H420M440 280H390M440 343H401" />
      <path d={"M424 109" + "h16m-16 10".repeat(29)} strokeWidth="1.1" />
      <path d="M167 120H63M77 120V357M72 135L77 120L82 135M72 343L77 358L82 343" strokeWidth="1.25" />
      <Callout x={395} y={119} label="LEVEL" right />
      <Callout x={187} y={373} label="INLET" />
    </Sheet>
  );
}

function Valve({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={paper}>
      <path d="M-5 0V-39H5V0M-17 -39H17V-43H-17ZM-10 -24H10V-19H-10Z" />
      <path d="M-21 -16L21 16V-16L-21 16ZM-26 -20H-21V20H-26ZM21 -20H26V20H21Z" fill={shade} />
      <circle r="6" />
    </g>
  );
}

function PumpLine({ y }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <path d="M124 0H202M241 -30V-55Q241 -67 253 -67H393Q410 -67 410 -50V-17Q410 0 427 0H553" strokeWidth="26" />
      <path d="M124 0H202M241 -30V-55Q241 -67 253 -67H393Q410 -67 410 -50V-17Q410 0 427 0H553" stroke={paper} strokeWidth="22" />
      <path d="M124 0H202M241 -30V-55Q241 -67 253 -67H393Q410 -67 410 -50V-17Q410 0 427 0H558" className={`flow ${flowClasses}`} stroke={water} strokeWidth="3" strokeDasharray="9 7" />
      <path d="M164 -5l10 5-10 5M353 -72l10 5-10 5M535 -5l10 5-10 5" stroke={water} />
      <path d="M187 -19H193V19H187ZM196 -19H202V19H196ZM391 -42H429V-36H391ZM391 -33H429V-27H391Z" fill={shade} />
      <Valve x={488} y={0} />
      <g transform="translate(438 -53)">
        <path d="M-3 41V15H3V41M-6 31H6V34H-6Z" fill={paper} />
        <circle r="19" fill={paper} />
        <circle r="15" strokeWidth="1" />
        <path d="M-12 1h3M-9 -8l2 2M0 -12v3M9 -8l-9 8M12 1h-3" />
        <circle r="2.5" fill={water} />
      </g>
      <path d="M199 46H403V54H199ZM218 46V32H264V46M307 46V30H375V46" fill={shade} />
      <path d="M246 -18H307V19H246Z" fill={paper} />
      <path d="M280 -28H297V28H280ZM284 -27V27M292 -27V27" fill={shade} />
      <path d="M298 -35H377Q393 -35 393 -18V18Q393 35 377 35H298Z" fill={paper} />
      <path d="M309 -35V35M376 -35V35M381 -34V34M315 -35V-42H352V-35M320 -42V-46H346V-42" />
      <path d={"M313 -30" + "h59m-59 5".repeat(13)} strokeWidth="1.2" />
      <circle cx="241" r="43" fill={paper} />
      <circle cx="241" r="39" fill={shade} />
      <circle cx="241" r="32" fill={paper} />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`translate(241 0) rotate(${i * 45})`}>
          <circle cy="-35.5" r="2" />
          <path d="M-4 -8Q-16 -18 0 -30Q-11 -17 0 -8Z" fill={shade} strokeWidth="1.2" />
        </g>
      ))}
      <circle cx="241" r="10" fill={paper} /><circle cx="241" r="5" />
    </g>
  );
}

export function PlantDrawing() {
  return (
    <Sheet>
      <path d="M42 230H106M106 230V139Q106 124 121 124H144M106 230V321Q106 336 121 336H144" strokeWidth="31" />
      <path d="M42 230H106M106 230V139Q106 124 121 124H144M106 230V321Q106 336 121 336H144" strokeWidth="27" stroke={paper} />
      <path d="M42 230H106M106 230V139Q106 124 121 124H145M106 230V321Q106 336 121 336H145" className={`flow ${flowClasses}`} strokeWidth="3" stroke={water} strokeDasharray="9 7" />
      <path d="M55 210H63V250H55ZM86 156H126V163H86ZM86 297H126V304H86Z" fill={shade} />
      <path d="M101 196l5-10 5 10M101 265l5 10 5-10" stroke={water} />
      <PumpLine y={124} />
      <PumpLine y={336} />
      <Callout x={242} y={108} label="COOLING" />
      <Callout x={242} y={320} label="WASHDOWN" />
      <Base y={390} />
    </Sheet>
  );
}
