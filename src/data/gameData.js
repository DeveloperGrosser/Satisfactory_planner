/**
 * Satisfactory 1.0 Game Data
 * Contains items, recipes (default + alternate), buildings, and resource nodes.
 * Rates are expressed in items per minute as processed by one building at 100% clock speed.
 */

// ─── BUILDINGS ─────────────────────────────────────────────────────────────────
export const BUILDINGS = {
  Smelter:        { name: "Smelter",        power: 4,   inputs: 1, outputs: 1 },
  Foundry:        { name: "Foundry",        power: 16,  inputs: 2, outputs: 1 },
  Constructor:    { name: "Constructor",    power: 4,   inputs: 1, outputs: 1 },
  Assembler:      { name: "Assembler",      power: 15,  inputs: 2, outputs: 1 },
  Manufacturer:   { name: "Manufacturer",   power: 55,  inputs: 4, outputs: 1 },
  Refinery:       { name: "Refinery",       power: 30,  inputs: 2, outputs: 2 },
  Packager:       { name: "Packager",       power: 10,  inputs: 2, outputs: 2 },
  Blender:        { name: "Blender",        power: 75,  inputs: 4, outputs: 2 },
  ParticleAccelerator: { name: "Particle Accelerator", power: 750, inputs: 2, outputs: 1 },
  QuantumEncoder: { name: "Quantum Encoder", power: 500, inputs: 4, outputs: 2 },
  Converter:      { name: "Converter",      power: 100, inputs: 2, outputs: 2 },
};

// ─── RAW RESOURCES ─────────────────────────────────────────────────────────────
export const RAW_RESOURCES = [
  "Iron Ore",
  "Copper Ore",
  "Limestone",
  "Coal",
  "Caterium Ore",
  "Raw Quartz",
  "Sulfur",
  "Bauxite",
  "Uranium",
  "SAM",
  "Water",
  "Crude Oil",
  "Nitrogen Gas",
  "Ficsonium",
];

// ─── ITEMS ─────────────────────────────────────────────────────────────────────
// All producible items with display category
export const ITEMS = {
  // Raw resources
  "Iron Ore":         { category: "Raw", tier: 0 },
  "Copper Ore":       { category: "Raw", tier: 0 },
  "Limestone":        { category: "Raw", tier: 0 },
  "Coal":             { category: "Raw", tier: 0 },
  "Caterium Ore":     { category: "Raw", tier: 0 },
  "Raw Quartz":       { category: "Raw", tier: 0 },
  "Sulfur":           { category: "Raw", tier: 0 },
  "Bauxite":          { category: "Raw", tier: 0 },
  "Uranium":          { category: "Raw", tier: 0 },
  "SAM":              { category: "Raw", tier: 0 },
  "Water":            { category: "Raw", tier: 0 },
  "Crude Oil":        { category: "Raw", tier: 0 },
  "Nitrogen Gas":     { category: "Raw", tier: 0 },
  "Ficsonium":        { category: "Raw", tier: 0 },

  // Ingots
  "Iron Ingot":       { category: "Ingots", tier: 1 },
  "Copper Ingot":     { category: "Ingots", tier: 1 },
  "Steel Ingot":      { category: "Ingots", tier: 3 },
  "Caterium Ingot":   { category: "Ingots", tier: 2 },
  "Aluminum Ingot":   { category: "Ingots", tier: 7 },

  // Minerals
  "Concrete":         { category: "Minerals", tier: 1 },
  "Quartz Crystal":   { category: "Minerals", tier: 3 },
  "Silica":           { category: "Minerals", tier: 3 },
  "Copper Powder":    { category: "Minerals", tier: 7 },
  "Alumina Solution": { category: "Minerals", tier: 7 },
  "Aluminum Scrap":   { category: "Minerals", tier: 7 },
  "Ficsite Ingot":    { category: "Minerals", tier: 9 },

  // Standard Parts
  "Iron Plate":       { category: "Standard Parts", tier: 1 },
  "Iron Rod":         { category: "Standard Parts", tier: 1 },
  "Screw":            { category: "Standard Parts", tier: 1 },
  "Reinforced Iron Plate": { category: "Standard Parts", tier: 2 },
  "Copper Sheet":     { category: "Standard Parts", tier: 2 },
  "Modular Frame":    { category: "Standard Parts", tier: 2 },
  "Steel Beam":       { category: "Standard Parts", tier: 3 },
  "Steel Pipe":       { category: "Standard Parts", tier: 3 },
  "Encased Industrial Beam": { category: "Standard Parts", tier: 4 },
  "Heavy Modular Frame": { category: "Standard Parts", tier: 5 },
  "Alclad Aluminum Sheet": { category: "Standard Parts", tier: 7 },
  "Aluminum Casing":  { category: "Standard Parts", tier: 7 },
  "Fused Modular Frame": { category: "Standard Parts", tier: 8 },

  // Industrial Parts
  "Rotor":            { category: "Industrial Parts", tier: 2 },
  "Stator":           { category: "Industrial Parts", tier: 3 },
  "Motor":            { category: "Industrial Parts", tier: 4 },
  "Heat Sink":        { category: "Industrial Parts", tier: 8 },
  "Turbo Motor":      { category: "Industrial Parts", tier: 8 },
  "Cooling System":   { category: "Industrial Parts", tier: 8 },

  // Electronics
  "Wire":             { category: "Electronics", tier: 1 },
  "Cable":            { category: "Electronics", tier: 1 },
  "Quickwire":        { category: "Electronics", tier: 3 },
  "Circuit Board":    { category: "Electronics", tier: 5 },
  "AI Limiter":       { category: "Electronics", tier: 5 },
  "High-Speed Connector": { category: "Electronics", tier: 5 },
  "Computer":         { category: "Electronics", tier: 5 },
  "Supercomputer":    { category: "Electronics", tier: 7 },
  "Radio Control Unit": { category: "Electronics", tier: 7 },
  "Crystal Oscillator": { category: "Electronics", tier: 4 },

  // Petroleum Products
  "Plastic":          { category: "Petroleum", tier: 5 },
  "Rubber":           { category: "Petroleum", tier: 5 },
  "Fuel":             { category: "Petroleum", tier: 5 },
  "Petroleum Coke":   { category: "Petroleum", tier: 5 },
  "Polymer Resin":    { category: "Petroleum", tier: 5 },
  "Heavy Oil Residue": { category: "Petroleum", tier: 5 },
  "Turbofuel":        { category: "Petroleum", tier: 5 },
  "Packaged Water":   { category: "Petroleum", tier: 5 },
  "Packaged Fuel":    { category: "Petroleum", tier: 5 },
  "Packaged Turbofuel": { category: "Petroleum", tier: 5 },

  // Advanced
  "Empty Canister":   { category: "Containers", tier: 5 },
  "Empty Fluid Tank": { category: "Containers", tier: 7 },
  "Pressure Conversion Cube": { category: "Advanced", tier: 8 },
  "Ficsite Trigon":   { category: "Advanced", tier: 9 },

  // Communication
  "Superposition Oscillator": { category: "Communication", tier: 9 },

  // Nuclear
  "Electromagnetic Control Rod": { category: "Nuclear", tier: 8 },
  "Encased Uranium Cell": { category: "Nuclear", tier: 8 },
  "Uranium Fuel Rod":   { category: "Nuclear", tier: 8 },
  "Non-fissile Uranium": { category: "Nuclear", tier: 8 },
  "Plutonium Pellet":   { category: "Nuclear", tier: 8 },
  "Encased Plutonium Cell": { category: "Nuclear", tier: 8 },
  "Plutonium Fuel Rod": { category: "Nuclear", tier: 8 },
  "Uranium Waste":      { category: "Nuclear", tier: 8 },
  "Plutonium Waste":    { category: "Nuclear", tier: 8 },
  "Nitric Acid":        { category: "Nuclear", tier: 8 },
  "Sulfuric Acid":      { category: "Nuclear", tier: 5 },

  // Space Elevator
  "Smart Plating":      { category: "Space Elevator", tier: 2 },
  "Versatile Framework": { category: "Space Elevator", tier: 3 },
  "Automated Wiring":   { category: "Space Elevator", tier: 4 },
  "Modular Engine":     { category: "Space Elevator", tier: 5 },
  "Adaptive Control Unit": { category: "Space Elevator", tier: 5 },
  "Assembly Director System": { category: "Space Elevator", tier: 7 },
  "Magnetic Field Generator": { category: "Space Elevator", tier: 8 },
  "Thermal Propulsion Rocket": { category: "Space Elevator", tier: 8 },
  "Nuclear Pasta":      { category: "Space Elevator", tier: 8 },
  "Biochemical Sculptor": { category: "Space Elevator", tier: 9 },
  "Ballistic Warp Drive": { category: "Space Elevator", tier: 9 },
  "AI Expansion Server": { category: "Space Elevator", tier: 9 },

  // Biomass
  "Black Powder":       { category: "Ammunition", tier: 3 },
  "Smokeless Powder":   { category: "Ammunition", tier: 5 },
  "Gas Filter":         { category: "Equipment", tier: 5 },
  "Iodine Infused Filter": { category: "Equipment", tier: 7 },
  "Fabric":             { category: "Equipment", tier: 3 },

  // Power Slug related
  "Power Shard":        { category: "Advanced", tier: 3 },
  "SAM Fluctuator":     { category: "Advanced", tier: 9 },
  "Reanimated SAM":     { category: "Advanced", tier: 9 },
};

// ─── RECIPES ───────────────────────────────────────────────────────────────────
// Each recipe defines:
//   id: unique identifier
//   name: display name
//   building: building key from BUILDINGS
//   inputs: [ { item, perMin } ]  - consumption rate per building per minute
//   outputs: [ { item, perMin } ] - production rate per building per minute
//   isAlternate: boolean
//   isDefault: boolean - whether this is the primary recipe for its output

export const RECIPES = [
  // ═══════ SMELTER RECIPES ═══════
  {
    id: "iron-ingot",
    name: "Iron Ingot",
    building: "Smelter",
    inputs: [{ item: "Iron Ore", perMin: 30 }],
    outputs: [{ item: "Iron Ingot", perMin: 30 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "copper-ingot",
    name: "Copper Ingot",
    building: "Smelter",
    inputs: [{ item: "Copper Ore", perMin: 30 }],
    outputs: [{ item: "Copper Ingot", perMin: 30 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "caterium-ingot",
    name: "Caterium Ingot",
    building: "Smelter",
    inputs: [{ item: "Caterium Ore", perMin: 45 }],
    outputs: [{ item: "Caterium Ingot", perMin: 15 }],
    isAlternate: false,
    isDefault: true,
  },

  // ═══════ FOUNDRY RECIPES ═══════
  {
    id: "steel-ingot",
    name: "Steel Ingot",
    building: "Foundry",
    inputs: [
      { item: "Iron Ore", perMin: 45 },
      { item: "Coal", perMin: 45 },
    ],
    outputs: [{ item: "Steel Ingot", perMin: 45 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "alt-solid-steel-ingot",
    name: "Solid Steel Ingot",
    building: "Foundry",
    inputs: [
      { item: "Iron Ingot", perMin: 40 },
      { item: "Coal", perMin: 40 },
    ],
    outputs: [{ item: "Steel Ingot", perMin: 60 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "alt-copper-alloy-ingot",
    name: "Copper Alloy Ingot",
    building: "Foundry",
    inputs: [
      { item: "Copper Ore", perMin: 50 },
      { item: "Iron Ore", perMin: 25 },
    ],
    outputs: [{ item: "Copper Ingot", perMin: 100 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "alt-iron-alloy-ingot",
    name: "Iron Alloy Ingot",
    building: "Foundry",
    inputs: [
      { item: "Iron Ore", perMin: 20 },
      { item: "Copper Ore", perMin: 20 },
    ],
    outputs: [{ item: "Iron Ingot", perMin: 50 }],
    isAlternate: true,
    isDefault: false,
  },

  // ═══════ CONSTRUCTOR RECIPES ═══════
  {
    id: "iron-plate",
    name: "Iron Plate",
    building: "Constructor",
    inputs: [{ item: "Iron Ingot", perMin: 30 }],
    outputs: [{ item: "Iron Plate", perMin: 20 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "iron-rod",
    name: "Iron Rod",
    building: "Constructor",
    inputs: [{ item: "Iron Ingot", perMin: 15 }],
    outputs: [{ item: "Iron Rod", perMin: 15 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "screw",
    name: "Screw",
    building: "Constructor",
    inputs: [{ item: "Iron Rod", perMin: 10 }],
    outputs: [{ item: "Screw", perMin: 40 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "alt-cast-screw",
    name: "Cast Screw",
    building: "Constructor",
    inputs: [{ item: "Iron Ingot", perMin: 12.5 }],
    outputs: [{ item: "Screw", perMin: 50 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "alt-steel-screw",
    name: "Steel Screw",
    building: "Constructor",
    inputs: [{ item: "Steel Beam", perMin: 5 }],
    outputs: [{ item: "Screw", perMin: 260 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "wire",
    name: "Wire",
    building: "Constructor",
    inputs: [{ item: "Copper Ingot", perMin: 15 }],
    outputs: [{ item: "Wire", perMin: 30 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "alt-iron-wire",
    name: "Iron Wire",
    building: "Constructor",
    inputs: [{ item: "Iron Ingot", perMin: 12.5 }],
    outputs: [{ item: "Wire", perMin: 22.5 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "alt-caterium-wire",
    name: "Caterium Wire",
    building: "Constructor",
    inputs: [{ item: "Caterium Ingot", perMin: 15 }],
    outputs: [{ item: "Wire", perMin: 120 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "cable",
    name: "Cable",
    building: "Constructor",
    inputs: [{ item: "Wire", perMin: 60 }],
    outputs: [{ item: "Cable", perMin: 30 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "concrete",
    name: "Concrete",
    building: "Constructor",
    inputs: [{ item: "Limestone", perMin: 45 }],
    outputs: [{ item: "Concrete", perMin: 15 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "copper-sheet",
    name: "Copper Sheet",
    building: "Constructor",
    inputs: [{ item: "Copper Ingot", perMin: 20 }],
    outputs: [{ item: "Copper Sheet", perMin: 10 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "steel-beam",
    name: "Steel Beam",
    building: "Constructor",
    inputs: [{ item: "Steel Ingot", perMin: 60 }],
    outputs: [{ item: "Steel Beam", perMin: 15 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "steel-pipe",
    name: "Steel Pipe",
    building: "Constructor",
    inputs: [{ item: "Steel Ingot", perMin: 30 }],
    outputs: [{ item: "Steel Pipe", perMin: 20 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "quickwire",
    name: "Quickwire",
    building: "Constructor",
    inputs: [{ item: "Caterium Ingot", perMin: 12 }],
    outputs: [{ item: "Quickwire", perMin: 60 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "quartz-crystal",
    name: "Quartz Crystal",
    building: "Constructor",
    inputs: [{ item: "Raw Quartz", perMin: 37.5 }],
    outputs: [{ item: "Quartz Crystal", perMin: 22.5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "silica",
    name: "Silica",
    building: "Constructor",
    inputs: [{ item: "Raw Quartz", perMin: 22.5 }],
    outputs: [{ item: "Silica", perMin: 37.5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "empty-canister",
    name: "Empty Canister",
    building: "Constructor",
    inputs: [{ item: "Plastic", perMin: 30 }],
    outputs: [{ item: "Empty Canister", perMin: 60 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "aluminum-casing",
    name: "Aluminum Casing",
    building: "Constructor",
    inputs: [{ item: "Aluminum Ingot", perMin: 90 }],
    outputs: [{ item: "Aluminum Casing", perMin: 60 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "empty-fluid-tank",
    name: "Empty Fluid Tank",
    building: "Constructor",
    inputs: [{ item: "Aluminum Ingot", perMin: 60 }],
    outputs: [{ item: "Empty Fluid Tank", perMin: 60 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "alt-steel-rod",
    name: "Steel Rod",
    building: "Constructor",
    inputs: [{ item: "Steel Ingot", perMin: 12 }],
    outputs: [{ item: "Iron Rod", perMin: 48 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "copper-powder",
    name: "Copper Powder",
    building: "Constructor",
    inputs: [{ item: "Copper Ingot", perMin: 300 }],
    outputs: [{ item: "Copper Powder", perMin: 50 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "reanimated-sam",
    name: "Reanimated SAM",
    building: "Constructor",
    inputs: [{ item: "SAM", perMin: 120 }],
    outputs: [{ item: "Reanimated SAM", perMin: 30 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "sam-fluctuator",
    name: "SAM Fluctuator",
    building: "Manufacturer",
    inputs: [
      { item: "Reanimated SAM", perMin: 60 },
      { item: "Wire", perMin: 50 },
      { item: "Steel Pipe", perMin: 30 },
    ],
    outputs: [{ item: "SAM Fluctuator", perMin: 10 }],
    isAlternate: false,
    isDefault: true,
  },

  // ═══════ ASSEMBLER RECIPES ═══════
  {
    id: "reinforced-iron-plate",
    name: "Reinforced Iron Plate",
    building: "Assembler",
    inputs: [
      { item: "Iron Plate", perMin: 30 },
      { item: "Screw", perMin: 60 },
    ],
    outputs: [{ item: "Reinforced Iron Plate", perMin: 5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "alt-bolted-iron-plate",
    name: "Bolted Iron Plate",
    building: "Assembler",
    inputs: [
      { item: "Iron Plate", perMin: 90 },
      { item: "Screw", perMin: 250 },
    ],
    outputs: [{ item: "Reinforced Iron Plate", perMin: 15 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "alt-stitched-iron-plate",
    name: "Stitched Iron Plate",
    building: "Assembler",
    inputs: [
      { item: "Iron Plate", perMin: 18.75 },
      { item: "Wire", perMin: 37.5 },
    ],
    outputs: [{ item: "Reinforced Iron Plate", perMin: 5.625 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "modular-frame",
    name: "Modular Frame",
    building: "Assembler",
    inputs: [
      { item: "Reinforced Iron Plate", perMin: 3 },
      { item: "Iron Rod", perMin: 12 },
    ],
    outputs: [{ item: "Modular Frame", perMin: 2 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "alt-bolted-frame",
    name: "Bolted Frame",
    building: "Assembler",
    inputs: [
      { item: "Reinforced Iron Plate", perMin: 7.5 },
      { item: "Screw", perMin: 140 },
    ],
    outputs: [{ item: "Modular Frame", perMin: 5 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "rotor",
    name: "Rotor",
    building: "Assembler",
    inputs: [
      { item: "Iron Rod", perMin: 20 },
      { item: "Screw", perMin: 100 },
    ],
    outputs: [{ item: "Rotor", perMin: 4 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "alt-copper-rotor",
    name: "Copper Rotor",
    building: "Assembler",
    inputs: [
      { item: "Copper Sheet", perMin: 22.5 },
      { item: "Screw", perMin: 195 },
    ],
    outputs: [{ item: "Rotor", perMin: 11.25 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "alt-steel-rotor",
    name: "Steel Rotor",
    building: "Assembler",
    inputs: [
      { item: "Steel Pipe", perMin: 10 },
      { item: "Wire", perMin: 30 },
    ],
    outputs: [{ item: "Rotor", perMin: 5 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "stator",
    name: "Stator",
    building: "Assembler",
    inputs: [
      { item: "Steel Pipe", perMin: 15 },
      { item: "Wire", perMin: 40 },
    ],
    outputs: [{ item: "Stator", perMin: 5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "alt-quickwire-stator",
    name: "Quickwire Stator",
    building: "Assembler",
    inputs: [
      { item: "Steel Pipe", perMin: 16 },
      { item: "Quickwire", perMin: 60 },
    ],
    outputs: [{ item: "Stator", perMin: 8 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "motor",
    name: "Motor",
    building: "Assembler",
    inputs: [
      { item: "Rotor", perMin: 10 },
      { item: "Stator", perMin: 10 },
    ],
    outputs: [{ item: "Motor", perMin: 5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "encased-industrial-beam",
    name: "Encased Industrial Beam",
    building: "Assembler",
    inputs: [
      { item: "Steel Beam", perMin: 24 },
      { item: "Concrete", perMin: 30 },
    ],
    outputs: [{ item: "Encased Industrial Beam", perMin: 6 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "alt-encased-industrial-pipe",
    name: "Encased Industrial Pipe",
    building: "Assembler",
    inputs: [
      { item: "Steel Pipe", perMin: 28 },
      { item: "Concrete", perMin: 20 },
    ],
    outputs: [{ item: "Encased Industrial Beam", perMin: 4 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "circuit-board",
    name: "Circuit Board",
    building: "Assembler",
    inputs: [
      { item: "Copper Sheet", perMin: 15 },
      { item: "Plastic", perMin: 30 },
    ],
    outputs: [{ item: "Circuit Board", perMin: 7.5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "ai-limiter",
    name: "AI Limiter",
    building: "Assembler",
    inputs: [
      { item: "Circuit Board", perMin: 5 },
      { item: "Quickwire", perMin: 100 },
    ],
    outputs: [{ item: "AI Limiter", perMin: 5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "smart-plating",
    name: "Smart Plating",
    building: "Assembler",
    inputs: [
      { item: "Reinforced Iron Plate", perMin: 2 },
      { item: "Rotor", perMin: 2 },
    ],
    outputs: [{ item: "Smart Plating", perMin: 2 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "versatile-framework",
    name: "Versatile Framework",
    building: "Assembler",
    inputs: [
      { item: "Modular Frame", perMin: 2.5 },
      { item: "Steel Beam", perMin: 30 },
    ],
    outputs: [{ item: "Versatile Framework", perMin: 5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "automated-wiring",
    name: "Automated Wiring",
    building: "Assembler",
    inputs: [
      { item: "Stator", perMin: 2.5 },
      { item: "Cable", perMin: 50 },
    ],
    outputs: [{ item: "Automated Wiring", perMin: 2.5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "alclad-aluminum-sheet",
    name: "Alclad Aluminum Sheet",
    building: "Assembler",
    inputs: [
      { item: "Aluminum Ingot", perMin: 30 },
      { item: "Copper Ingot", perMin: 10 },
    ],
    outputs: [{ item: "Alclad Aluminum Sheet", perMin: 30 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "electromagnetic-control-rod",
    name: "Electromagnetic Control Rod",
    building: "Assembler",
    inputs: [
      { item: "Stator", perMin: 6 },
      { item: "AI Limiter", perMin: 4 },
    ],
    outputs: [{ item: "Electromagnetic Control Rod", perMin: 4 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "encased-uranium-cell",
    name: "Encased Uranium Cell",
    building: "Blender",
    inputs: [
      { item: "Uranium", perMin: 50 },
      { item: "Concrete", perMin: 15 },
      { item: "Sulfuric Acid", perMin: 40 },
    ],
    outputs: [
      { item: "Encased Uranium Cell", perMin: 25 },
      { item: "Sulfuric Acid", perMin: 10 },
    ],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "black-powder",
    name: "Black Powder",
    building: "Assembler",
    inputs: [
      { item: "Coal", perMin: 15 },
      { item: "Sulfur", perMin: 15 },
    ],
    outputs: [{ item: "Black Powder", perMin: 30 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "fabric",
    name: "Fabric",
    building: "Assembler",
    inputs: [
      { item: "Polymer Resin", perMin: 30 },
      { item: "Water", perMin: 30 },
    ],
    outputs: [{ item: "Fabric", perMin: 15 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "pressure-conversion-cube",
    name: "Pressure Conversion Cube",
    building: "Assembler",
    inputs: [
      { item: "Fused Modular Frame", perMin: 1 },
      { item: "Radio Control Unit", perMin: 2 },
    ],
    outputs: [{ item: "Pressure Conversion Cube", perMin: 1 }],
    isAlternate: false,
    isDefault: true,
  },

  // ═══════ MANUFACTURER RECIPES ═══════
  {
    id: "heavy-modular-frame",
    name: "Heavy Modular Frame",
    building: "Manufacturer",
    inputs: [
      { item: "Modular Frame", perMin: 10 },
      { item: "Steel Pipe", perMin: 30 },
      { item: "Encased Industrial Beam", perMin: 10 },
      { item: "Screw", perMin: 200 },
    ],
    outputs: [{ item: "Heavy Modular Frame", perMin: 2 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "alt-heavy-encased-frame",
    name: "Heavy Encased Frame",
    building: "Manufacturer",
    inputs: [
      { item: "Modular Frame", perMin: 7.5 },
      { item: "Encased Industrial Beam", perMin: 9.375 },
      { item: "Steel Pipe", perMin: 33.75 },
      { item: "Concrete", perMin: 20.625 },
    ],
    outputs: [{ item: "Heavy Modular Frame", perMin: 2.8125 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "computer",
    name: "Computer",
    building: "Manufacturer",
    inputs: [
      { item: "Circuit Board", perMin: 25 },
      { item: "Cable", perMin: 22.5 },
      { item: "Plastic", perMin: 45 },
      { item: "Screw", perMin: 130 },
    ],
    outputs: [{ item: "Computer", perMin: 2.5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "crystal-oscillator",
    name: "Crystal Oscillator",
    building: "Manufacturer",
    inputs: [
      { item: "Quartz Crystal", perMin: 36 },
      { item: "Cable", perMin: 28 },
      { item: "Reinforced Iron Plate", perMin: 5 },
    ],
    outputs: [{ item: "Crystal Oscillator", perMin: 2 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "high-speed-connector",
    name: "High-Speed Connector",
    building: "Manufacturer",
    inputs: [
      { item: "Quickwire", perMin: 210 },
      { item: "Cable", perMin: 37.5 },
      { item: "Circuit Board", perMin: 3.75 },
    ],
    outputs: [{ item: "High-Speed Connector", perMin: 3.75 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "modular-engine",
    name: "Modular Engine",
    building: "Manufacturer",
    inputs: [
      { item: "Motor", perMin: 2 },
      { item: "Rubber", perMin: 15 },
      { item: "Smart Plating", perMin: 2 },
    ],
    outputs: [{ item: "Modular Engine", perMin: 1 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "adaptive-control-unit",
    name: "Adaptive Control Unit",
    building: "Manufacturer",
    inputs: [
      { item: "Automated Wiring", perMin: 7.5 },
      { item: "Circuit Board", perMin: 7.5 },
      { item: "Heavy Modular Frame", perMin: 1.5 },
      { item: "Computer", perMin: 1.5 },
    ],
    outputs: [{ item: "Adaptive Control Unit", perMin: 1.5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "radio-control-unit",
    name: "Radio Control Unit",
    building: "Manufacturer",
    inputs: [
      { item: "Aluminum Casing", perMin: 40 },
      { item: "Crystal Oscillator", perMin: 1.25 },
      { item: "Computer", perMin: 1.25 },
    ],
    outputs: [{ item: "Radio Control Unit", perMin: 2.5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "supercomputer",
    name: "Supercomputer",
    building: "Manufacturer",
    inputs: [
      { item: "Computer", perMin: 3.75 },
      { item: "AI Limiter", perMin: 3.75 },
      { item: "High-Speed Connector", perMin: 5.625 },
      { item: "Plastic", perMin: 52.5 },
    ],
    outputs: [{ item: "Supercomputer", perMin: 1.875 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "turbo-motor",
    name: "Turbo Motor",
    building: "Manufacturer",
    inputs: [
      { item: "Cooling System", perMin: 7.5 },
      { item: "Radio Control Unit", perMin: 3.75 },
      { item: "Motor", perMin: 7.5 },
      { item: "Rubber", perMin: 45 },
    ],
    outputs: [{ item: "Turbo Motor", perMin: 1.875 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "gas-filter",
    name: "Gas Filter",
    building: "Manufacturer",
    inputs: [
      { item: "Coal", perMin: 37.5 },
      { item: "Rubber", perMin: 15 },
      { item: "Fabric", perMin: 15 },
    ],
    outputs: [{ item: "Gas Filter", perMin: 7.5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "smokeless-powder",
    name: "Smokeless Powder",
    building: "Refinery",
    inputs: [
      { item: "Black Powder", perMin: 20 },
      { item: "Heavy Oil Residue", perMin: 10 },
    ],
    outputs: [{ item: "Smokeless Powder", perMin: 20 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "iodine-infused-filter",
    name: "Iodine-Infused Filter",
    building: "Manufacturer",
    inputs: [
      { item: "Gas Filter", perMin: 3.75 },
      { item: "Quickwire", perMin: 30 },
      { item: "Aluminum Casing", perMin: 3.75 },
    ],
    outputs: [{ item: "Iodine Infused Filter", perMin: 3.75 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "uranium-fuel-rod",
    name: "Uranium Fuel Rod",
    building: "Manufacturer",
    inputs: [
      { item: "Encased Uranium Cell", perMin: 20 },
      { item: "Encased Industrial Beam", perMin: 1.2 },
      { item: "Electromagnetic Control Rod", perMin: 2 },
    ],
    outputs: [{ item: "Uranium Fuel Rod", perMin: 0.4 }],
    isAlternate: false,
    isDefault: true,
  },

  // ═══════ REFINERY RECIPES ═══════
  {
    id: "plastic",
    name: "Plastic",
    building: "Refinery",
    inputs: [{ item: "Crude Oil", perMin: 30 }],
    outputs: [
      { item: "Plastic", perMin: 20 },
      { item: "Heavy Oil Residue", perMin: 10 },
    ],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "rubber",
    name: "Rubber",
    building: "Refinery",
    inputs: [{ item: "Crude Oil", perMin: 30 }],
    outputs: [
      { item: "Rubber", perMin: 20 },
      { item: "Heavy Oil Residue", perMin: 20 },
    ],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "alt-recycled-plastic",
    name: "Recycled Plastic",
    building: "Refinery",
    inputs: [
      { item: "Rubber", perMin: 30 },
      { item: "Fuel", perMin: 30 },
    ],
    outputs: [{ item: "Plastic", perMin: 60 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "alt-recycled-rubber",
    name: "Recycled Rubber",
    building: "Refinery",
    inputs: [
      { item: "Plastic", perMin: 30 },
      { item: "Fuel", perMin: 30 },
    ],
    outputs: [{ item: "Rubber", perMin: 60 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "fuel",
    name: "Fuel",
    building: "Refinery",
    inputs: [{ item: "Crude Oil", perMin: 60 }],
    outputs: [
      { item: "Fuel", perMin: 40 },
      { item: "Polymer Resin", perMin: 30 },
    ],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "residual-fuel",
    name: "Residual Fuel",
    building: "Refinery",
    inputs: [{ item: "Heavy Oil Residue", perMin: 60 }],
    outputs: [{ item: "Fuel", perMin: 40 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "petroleum-coke",
    name: "Petroleum Coke",
    building: "Refinery",
    inputs: [{ item: "Heavy Oil Residue", perMin: 40 }],
    outputs: [{ item: "Petroleum Coke", perMin: 120 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "polymer-resin",
    name: "Residual Plastic",
    building: "Refinery",
    inputs: [
      { item: "Polymer Resin", perMin: 60 },
      { item: "Water", perMin: 20 },
    ],
    outputs: [{ item: "Plastic", perMin: 20 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "residual-rubber",
    name: "Residual Rubber",
    building: "Refinery",
    inputs: [
      { item: "Polymer Resin", perMin: 40 },
      { item: "Water", perMin: 40 },
    ],
    outputs: [{ item: "Rubber", perMin: 20 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "alumina-solution",
    name: "Alumina Solution",
    building: "Refinery",
    inputs: [
      { item: "Bauxite", perMin: 120 },
      { item: "Water", perMin: 180 },
    ],
    outputs: [
      { item: "Alumina Solution", perMin: 120 },
      { item: "Silica", perMin: 50 },
    ],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "aluminum-scrap",
    name: "Aluminum Scrap",
    building: "Refinery",
    inputs: [
      { item: "Alumina Solution", perMin: 240 },
      { item: "Coal", perMin: 120 },
    ],
    outputs: [
      { item: "Aluminum Scrap", perMin: 360 },
      { item: "Water", perMin: 120 },
    ],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "sulfuric-acid",
    name: "Sulfuric Acid",
    building: "Refinery",
    inputs: [
      { item: "Sulfur", perMin: 50 },
      { item: "Water", perMin: 50 },
    ],
    outputs: [{ item: "Sulfuric Acid", perMin: 50 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "turbofuel",
    name: "Turbofuel",
    building: "Refinery",
    inputs: [
      { item: "Fuel", perMin: 22.5 },
      { item: "Compacted Coal", perMin: 15 },
    ],
    outputs: [{ item: "Turbofuel", perMin: 18.75 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "nitric-acid",
    name: "Nitric Acid",
    building: "Blender",
    inputs: [
      { item: "Nitrogen Gas", perMin: 120 },
      { item: "Water", perMin: 30 },
      { item: "Iron Plate", perMin: 10 },
    ],
    outputs: [{ item: "Nitric Acid", perMin: 30 }],
    isAlternate: false,
    isDefault: true,
  },

  // ═══════ BLENDER / ADVANCED RECIPES ═══════
  {
    id: "cooling-system",
    name: "Cooling System",
    building: "Blender",
    inputs: [
      { item: "Heat Sink", perMin: 12 },
      { item: "Rubber", perMin: 12 },
      { item: "Water", perMin: 30 },
      { item: "Nitrogen Gas", perMin: 150 },
    ],
    outputs: [{ item: "Cooling System", perMin: 6 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "fused-modular-frame",
    name: "Fused Modular Frame",
    building: "Blender",
    inputs: [
      { item: "Heavy Modular Frame", perMin: 1.5 },
      { item: "Aluminum Casing", perMin: 75 },
      { item: "Nitrogen Gas", perMin: 37.5 },
    ],
    outputs: [{ item: "Fused Modular Frame", perMin: 1.5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "non-fissile-uranium",
    name: "Non-fissile Uranium",
    building: "Blender",
    inputs: [
      { item: "Uranium Waste", perMin: 37.5 },
      { item: "Silica", perMin: 25 },
      { item: "Nitric Acid", perMin: 15 },
      { item: "Sulfuric Acid", perMin: 15 },
    ],
    outputs: [
      { item: "Non-fissile Uranium", perMin: 50 },
      { item: "Water", perMin: 15 },
    ],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "heat-sink",
    name: "Heat Sink",
    building: "Assembler",
    inputs: [
      { item: "Alclad Aluminum Sheet", perMin: 37.5 },
      { item: "Copper Sheet", perMin: 22.5 },
    ],
    outputs: [{ item: "Heat Sink", perMin: 7.5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "aluminum-ingot",
    name: "Aluminum Ingot",
    building: "Foundry",
    inputs: [
      { item: "Aluminum Scrap", perMin: 90 },
      { item: "Silica", perMin: 75 },
    ],
    outputs: [{ item: "Aluminum Ingot", perMin: 60 }],
    isAlternate: false,
    isDefault: true,
  },

  // ═══════ PACKAGER RECIPES ═══════
  {
    id: "packaged-water",
    name: "Packaged Water",
    building: "Packager",
    inputs: [
      { item: "Water", perMin: 60 },
      { item: "Empty Canister", perMin: 60 },
    ],
    outputs: [{ item: "Packaged Water", perMin: 60 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "packaged-fuel",
    name: "Packaged Fuel",
    building: "Packager",
    inputs: [
      { item: "Fuel", perMin: 40 },
      { item: "Empty Canister", perMin: 40 },
    ],
    outputs: [{ item: "Packaged Fuel", perMin: 40 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "packaged-turbofuel",
    name: "Packaged Turbofuel",
    building: "Packager",
    inputs: [
      { item: "Turbofuel", perMin: 20 },
      { item: "Empty Canister", perMin: 20 },
    ],
    outputs: [{ item: "Packaged Turbofuel", perMin: 20 }],
    isAlternate: false,
    isDefault: true,
  },

  // ═══════ PARTICLE ACCELERATOR ═══════
  {
    id: "nuclear-pasta",
    name: "Nuclear Pasta",
    building: "ParticleAccelerator",
    inputs: [
      { item: "Copper Powder", perMin: 100 },
      { item: "Pressure Conversion Cube", perMin: 0.5 },
    ],
    outputs: [{ item: "Nuclear Pasta", perMin: 0.5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "plutonium-pellet",
    name: "Plutonium Pellet",
    building: "ParticleAccelerator",
    inputs: [
      { item: "Non-fissile Uranium", perMin: 100 },
      { item: "Uranium Waste", perMin: 25 },
    ],
    outputs: [{ item: "Plutonium Pellet", perMin: 30 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "ficsite-ingot-iron",
    name: "Ficsite Ingot (Iron)",
    building: "Converter",
    inputs: [
      { item: "Reanimated SAM", perMin: 24 },
      { item: "Iron Ingot", perMin: 40 },
    ],
    outputs: [{ item: "Ficsite Ingot", perMin: 10 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "ficsite-ingot-aluminum",
    name: "Ficsite Ingot (Aluminum)",
    building: "Converter",
    inputs: [
      { item: "Reanimated SAM", perMin: 30 },
      { item: "Aluminum Ingot", perMin: 60 },
    ],
    outputs: [{ item: "Ficsite Ingot", perMin: 15 }],
    isAlternate: true,
    isDefault: false,
  },
  {
    id: "ficsite-trigon",
    name: "Ficsite Trigon",
    building: "Constructor",
    inputs: [{ item: "Ficsite Ingot", perMin: 10 }],
    outputs: [{ item: "Ficsite Trigon", perMin: 30 }],
    isAlternate: false,
    isDefault: true,
  },

  // Space Elevator advanced parts
  {
    id: "assembly-director-system",
    name: "Assembly Director System",
    building: "Assembler",
    inputs: [
      { item: "Adaptive Control Unit", perMin: 1.5 },
      { item: "Supercomputer", perMin: 0.75 },
    ],
    outputs: [{ item: "Assembly Director System", perMin: 0.75 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "magnetic-field-generator",
    name: "Magnetic Field Generator",
    building: "Manufacturer",
    inputs: [
      { item: "Versatile Framework", perMin: 2.5 },
      { item: "Electromagnetic Control Rod", perMin: 1 },
      { item: "Battery", perMin: 5 },
    ],
    outputs: [{ item: "Magnetic Field Generator", perMin: 1 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "thermal-propulsion-rocket",
    name: "Thermal Propulsion Rocket",
    building: "Manufacturer",
    inputs: [
      { item: "Modular Engine", perMin: 2.5 },
      { item: "Turbo Motor", perMin: 1 },
      { item: "Cooling System", perMin: 3 },
      { item: "Fused Modular Frame", perMin: 1 },
    ],
    outputs: [{ item: "Thermal Propulsion Rocket", perMin: 1 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "encased-plutonium-cell",
    name: "Encased Plutonium Cell",
    building: "Assembler",
    inputs: [
      { item: "Plutonium Pellet", perMin: 10 },
      { item: "Concrete", perMin: 20 },
    ],
    outputs: [{ item: "Encased Plutonium Cell", perMin: 5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "plutonium-fuel-rod",
    name: "Plutonium Fuel Rod",
    building: "Manufacturer",
    inputs: [
      { item: "Encased Plutonium Cell", perMin: 7.5 },
      { item: "Steel Beam", perMin: 4.5 },
      { item: "Electromagnetic Control Rod", perMin: 1.5 },
      { item: "Heat Sink", perMin: 2.5 },
    ],
    outputs: [{ item: "Plutonium Fuel Rod", perMin: 0.25 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "superposition-oscillator",
    name: "Superposition Oscillator",
    building: "QuantumEncoder",
    inputs: [
      { item: "Dark Matter Crystal", perMin: 30 },
      { item: "Crystal Oscillator", perMin: 5 },
      { item: "Alclad Aluminum Sheet", perMin: 45 },
      { item: "Excited Photonic Matter", perMin: 125 },
    ],
    outputs: [{ item: "Superposition Oscillator", perMin: 5 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "biochemical-sculptor",
    name: "Biochemical Sculptor",
    building: "Manufacturer",
    inputs: [
      { item: "Assembly Director System", perMin: 0.5 },
      { item: "Ficsite Trigon", perMin: 40 },
      { item: "Water", perMin: 10 },
    ],
    outputs: [{ item: "Biochemical Sculptor", perMin: 2 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "ballistic-warp-drive",
    name: "Ballistic Warp Drive",
    building: "Manufacturer",
    inputs: [
      { item: "Thermal Propulsion Rocket", perMin: 1 },
      { item: "Singularity Cell", perMin: 5 },
      { item: "Superposition Oscillator", perMin: 2 },
      { item: "Dark Matter Crystal", perMin: 40 },
    ],
    outputs: [{ item: "Ballistic Warp Drive", perMin: 1 }],
    isAlternate: false,
    isDefault: true,
  },
  {
    id: "ai-expansion-server",
    name: "AI Expansion Server",
    building: "Manufacturer",
    inputs: [
      { item: "Magnetic Field Generator", perMin: 1 },
      { item: "Neural-Quantum Processor", perMin: 1 },
      { item: "Superposition Oscillator", perMin: 1 },
      { item: "Excited Photonic Matter", perMin: 25 },
    ],
    outputs: [{ item: "AI Expansion Server", perMin: 1 }],
    isAlternate: false,
    isDefault: true,
  },

  // Battery and related items
  {
    id: "battery",
    name: "Battery",
    building: "Blender",
    inputs: [
      { item: "Sulfuric Acid", perMin: 50 },
      { item: "Alumina Solution", perMin: 40 },
      { item: "Aluminum Casing", perMin: 20 },
    ],
    outputs: [
      { item: "Battery", perMin: 20 },
      { item: "Water", perMin: 30 },
    ],
    isAlternate: false,
    isDefault: true,
  },

  // Power Shard
  {
    id: "power-shard-1",
    name: "Power Shard (Blue)",
    building: "Constructor",
    inputs: [{ item: "Blue Power Slug", perMin: 7.5 }],
    outputs: [{ item: "Power Shard", perMin: 7.5 }],
    isAlternate: false,
    isDefault: true,
  },
];

// Add items that may be referenced but missing from ITEMS
const additionalItems = {
  "Compacted Coal":        { category: "Minerals", tier: 3 },
  "Battery":               { category: "Electronics", tier: 7 },
  "Dark Matter Crystal":   { category: "Advanced", tier: 9 },
  "Excited Photonic Matter": { category: "Advanced", tier: 9 },
  "Singularity Cell":      { category: "Advanced", tier: 9 },
  "Neural-Quantum Processor": { category: "Advanced", tier: 9 },
  "Blue Power Slug":       { category: "Raw", tier: 0 },
  "Uranium Waste":         { category: "Nuclear", tier: 8 },
};

Object.assign(ITEMS, additionalItems);

// ─── HELPER: Build lookup indices ──────────────────────────────────────────────

/** Map item name → list of recipes that produce it */
export function buildRecipeIndex() {
  const index = {};
  for (const recipe of RECIPES) {
    for (const output of recipe.outputs) {
      if (!index[output.item]) index[output.item] = [];
      index[output.item].push(recipe);
    }
  }
  return index;
}

/** Get default recipe for an item */
export function getDefaultRecipe(itemName) {
  const index = buildRecipeIndex();
  const recipes = index[itemName] || [];
  return recipes.find((r) => r.isDefault) || recipes[0] || null;
}

/** Get all recipes that produce an item */
export function getRecipesForItem(itemName) {
  const index = buildRecipeIndex();
  return index[itemName] || [];
}

/** Get all producible (non-raw) items */
export function getProducibleItems() {
  return Object.entries(ITEMS)
    .filter(([name]) => !RAW_RESOURCES.includes(name))
    .filter(([name]) => {
      const index = buildRecipeIndex();
      return index[name] && index[name].length > 0;
    })
    .map(([name, data]) => ({ name, ...data }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** Get all categories of producible items */
export function getCategories() {
  const items = getProducibleItems();
  const cats = [...new Set(items.map((i) => i.category))];
  return cats.sort();
}
