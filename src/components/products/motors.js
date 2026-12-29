// Dimension tables in the Bronex 50 Hz and 60 Hz print catalogues.
// Sizes are nominal. The ranges span multiple models at each size.
export const motors = [
  {
    size: 4,
    power: "0.37–7.5 kW",
    type: "Rewindable",
    description: "A rewindable motor with a stainless steel shaft and shell. Available in single-phase and three-phase versions for vertical or horizontal installations.",
    specs: {
      "Single-phase power": "0.37–4 kW",
      "Protection": "IP68",
      "Max. water temperature": "35 °C",
      "Max. immersion depth": "250 m",
    },
  },
  {
    size: 6,
    power: "4–45 kW",
    type: "Stainless steel (3S)",
    description: "The smaller of the two stainless steel 3S motors. The 6″ range starts at 4 kW and offers two axial thrust ratings to match the pump load.",
    specs: {
      "Axial thrust": "20 or 26.5 kN",
      "Motor length": "594–1,296 mm",
      "Weight": "38–108 kg",
      "Max. starts per hour": "15–20 by model",
    },
  },
  {
    size: 8,
    power: "30–92 kW",
    type: "Stainless steel (3S)",
    description: "A stainless steel 3S motor for larger borewell pumps. The 8″ range extends to 92 kW, with axial thrust ratings of 45 or 55 kN.",
    specs: {
      "Axial thrust": "45 or 55 kN",
      "Motor length": "948–1,428 mm",
      "Weight": "125–208 kg",
      "Max. starts per hour": "10–15 by model",
    },
  },
  {
    size: 10,
    power: "75–220 kW",
    type: "High temperature",
    description: "The high-temperature motor in the Bronex range. The 10″ series covers pump loads up to 220 kW, with motor length and cable size varying by rating.",
    specs: {
      "Axial thrust": "55 or 75 kN",
      "Motor length": "1,250–1,820 mm",
      "Weight": "200–405 kg",
      "Max. starts per hour": "10",
    },
  },
];

export function motorName(size) {
  return `${size}″ BSP Submersible Motor`;
}

export function specifications(motor, hz) {
  return {
    "Rated power": motor.power,
    "Motor type": motor.type,
    ...(motor.size === 4 ? {
      "Single-phase supply": hz === 50 ? "220–230 V" : "230 V",
      "Three-phase supply": hz === 50 ? "380–415 V" : "230 / 380 / 460 V",
      "Three-phase power": hz === 50 ? "0.55–7.5 kW" : "0.37–7.5 kW",
    } : {
      "Supply voltage": hz === 60 ? "460 V" : motor.size === 10 ? "380 / 400 / 415 V" : "380 V",
    }),
    ...motor.specs,
  };
}
