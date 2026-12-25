// Longitudinal section, in hundredths of the model's local units.
// Use the same stage centres as the WebGL view so the wipe tracks the shaft.
function SectionProfiles() {
  return (
    <defs>
      <pattern id="pump-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <rect width="8" height="8" fill="#155c96" stroke="none" />
        <path d="M0 0V8" stroke="#b7efff" strokeWidth="2.3" />
      </pattern>
      <pattern id="pump-holes" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="3.9" /><circle cx="18" cy="18" r="3.9" />
      </pattern>
      <g id="pump-screen">
        <path fill="#0f508a" d="M-620 0V90L-614 96H-587V93H-396V99H-350V0" />
        <path fill="url(#pump-holes)" strokeWidth="1.45" d="M-586 0H-395V84H-586Z" />
        <path fill="url(#pump-hatch)" d="M-620 39H-586V91H-398V45H-387V95H-361V70H-350V101H-398V95H-588V97H-620Z" />
        <path d="M-620 20H-601V39M-615 0V20H-601M-601 39V92M-591 38V97M-389 0V46H-376V91M-372 0V64H-354V88M-368 88H-354" />
        <circle cx="-605" cy="66" r="9" /><circle cx="-605" cy="66" r="4" />
      </g>
      <g id="pump-casing">
        <path fill="#10568f" d="M-86 90V98H86V72H68Q40 72 38 43V22H7V44C7 69 -12 81 -45 81H-77V90Z" />
        <path fill="url(#pump-hatch)" d="M-87 86H-78V91H72V74H86V99H-87Z" />
        <path fill="url(#pump-hatch)" d="M-77 69C-33 69 -12 61 -10 38L-9 25H2V40C-2 72 -29 79 -77 79Z" />
        <path fill="url(#pump-hatch)" d="M20 21H39V41Q40 67 72 70V81Q23 81 21 42Z" />
        <path d="M-81 86V96M-72 82H42L51 89M10 42Q11 69 -17 78M35 75Q20 64 17 43M-10 38H-18V29H-9" />
        <path fill="#0e4e88" d="M-17 17V28H-7V34H16V27H46V17Z" />
        <path d="M-6 18V28H16M35 18V26M81 77V96" />
        <path opacity=".7" strokeDasharray="6 5" d="M-75 57Q-37 57 -26 35M47 34Q49 57 82 60" />
      </g>
      <g id="pump-wheel">
        <path fill="#176aa8" d="M-37 17H33V36H18C18 55 29 68 40 82V89H-27V78C-16 65 -11 49 -13 35H-37Z" />
        <path fill="url(#pump-hatch)" d="M-37 17H33V27H4Q-3 62 10 89H0Q-15 56 -7 27H-37Z" />
        <path fill="url(#pump-hatch)" d="M-37 30H-11Q-6 65 -23 83V90H-33V79Q-18 59 -21 37H-37Z" />
        <path d="M33 36H12Q11 59 29 83M-25 80H38M-24 28V18M26 28V18M-30 90H40" />
      </g>
      <g id="pump-head">
        <path fill="#0e4e88" d="M350 35V100H397L420 73H465V80H527L538 71V53H427Q400 53 378 35Z" />
        <path fill="url(#pump-hatch)" d="M350 80H364V91H384V76Q394 64 416 64H464V55H532V72L526 80H470L464 74H418L396 103H350Z" />
        <path d="M350 18H383V29H368V37H350ZM371 37Q395 37 416 52H461V61M373 44Q393 48 396 70M350 64H380L391 58M472 57V74M515 55V80M525 55V79M410 69H462M370 70V92" />
        <path fill="#10568f" d="M359 82H394V77H404V93H394V89H359ZM366 81V90M394 81V90" />
        <path d={"M456 55" + "l3 -5 3 5".repeat(13)} />
      </g>
    </defs>
  );
}

function Part({ name, start, shift }) {
  return (
    <g data-part={name} data-start={start} data-shift={shift} transform={"translate(" + (start + shift) + " 0)"}>
      <use href={"#pump-" + name} />
      <use href={"#pump-" + name} transform="scale(1 -1)" />
    </g>
  );
}

function Dial() {
  return (
    <g data-dial="" transform="translate(230 0) scale(1.12)" fill="none" stroke="#74daff" strokeWidth="1.75">
      <circle r="345" opacity=".2" />
      <circle r="319" opacity=".32" />
      <circle r="289" opacity=".72" />
      <circle r="268" opacity=".8" />
      <circle r="263" fill="#2787cb" fillOpacity=".15" opacity=".5" />
      <circle r="277" strokeWidth="9" strokeDasharray="1.7 7.365" opacity=".55" />
      <circle r="278" strokeWidth="16" strokeDasharray="2 34.39" opacity=".8" />
      <path d="M0 -337V337M-330 0H330" strokeDasharray="27 8 4 8" opacity=".65" />
      <path d="M-144.5 -250.3A289 289 0 0 1 186 -221M144.5 250.3A289 289 0 0 1 -186 221" strokeWidth="3" />
      <g fill="#85eaff">
        <circle cx="-144.5" cy="-250.3" r="6" />
        <circle cx="144.5" cy="250.3" r="6" />
      </g>
    </g>
  );
}

export default function PumpBlueprint({ className }) {
  return (
    <svg viewBox="-1370 -435 2740 870" className={className} aria-hidden="true" fill="none" stroke="#b9ebff" strokeWidth="2.1" strokeLinejoin="round">
      <SectionProfiles />
      <g data-axis="" transform="rotate(-10) translate(42 0)">
        <Dial />
        <g data-profile="" transform="scale(1 1.24)">
          <g data-guides="" stroke="#72d2fb" strokeWidth="1.45" opacity=".72">
            <path d="M-1262 -109H1160M-1262 109H1160" strokeDasharray="21 9 3 9" />
            <path d="M-1220 -99V99M-1197 -99H-1234M-1197 99H-1234M1145 -80V80M1124 -80H1160M1124 80H1160" />
            <path fill="#78d5fe" d="M-1220 -99l-4 16h8ZM-1220 99l-4 -16h8ZM1145 -80l-4 16h8ZM1145 80l-4 -16h8Z" />
          </g>
          <path data-shaft="" d="M-975 -16H940V16H-975Z" fill="#10538d" />
          <Part name="screen" start={0} shift={-575} />
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <Part name="casing" start={(i - 1.5) * 175} shift={240 * i - 438} />
              <Part name="wheel" start={(i - 1.5) * 175} shift={240 * i - 269} />
            </g>
          ))}
          <Part name="head" start={0} shift={575} />
          <path d="M-1300 0H1220" strokeDasharray="44 8 5 8" stroke="#87dafd" strokeWidth="1.6" />
        </g>
      </g>
    </svg>
  );
}
