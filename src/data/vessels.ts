export type MaterialId = 'teak' | 'calacatta' | 'bronze'

export interface MaterialPalette {
  id: MaterialId
  code: string
  name: string
  subtitle: string
  origin: string
  coordinates: string
  finish: string
  density: string
  acousticRating: string
  deckAllocation: string
  description: string
  swatches: { label: string; hex: string }[]
  image: string
  specs: { label: string; value: string }[]
}

export interface VesselRecord {
  id: string
  hullNumber: string
  name: string
  classLabel: string
  loa: string
  beam: string
  gt: string
  range: string
  speed: string
  iceClass: string
  guests: string
  crew: string
  year: string
  location: string
  coordinates: string
  editorialNote: string
  image: string
  defaultMaterial: MaterialId
  features: string[]
}

export interface BlueprintDeck {
  id: string
  index: string
  title: string
  deckLevel: string
  rangeStart: number
  rangeEnd: number
  frameSpan: string
  area: string
  materialId: MaterialId
  summary: string
  telemetry: { label: string; value: string }[]
  calloutX: number
  calloutY: number
  zonePath: string
}

export interface ExpeditionRoute {
  code: string
  title: string
  region: string
  coordinates: string
  depth: string
  season: string
  distance: string
  note: string
}

export const MATERIAL_PALETTES: Record<MaterialId, MaterialPalette> = {
  teak: {
    id: 'teak',
    code: 'MAT — 01',
    name: 'Burmese Teak',
    subtitle: 'Quarter-sawn heartwood & acoustic joinery',
    origin: 'Certified Aged Stock · Amsterdam Vault',
    coordinates: "52°23'N 04°54'E",
    finish: 'Hand-rubbed matte marine oil · 5% sheen',
    density: '660 kg/m³ · naturally oleoresinous',
    acousticRating: '42 dB STC bulkhead damping',
    deckAllocation: "Owner's Penthouse · Aft Lounges · Sea Terraces",
    description:
      'Milled exclusively from long-grain quarter-sawn billets air-seasoned for forty-two months. Every deck plank and fluted bulkhead aligns across a 4mm caulk datum so sunlight travels unbroken from bow glass to transom.',
    swatches: [
      { label: 'Heartwood Raw', hex: '#7C583B' },
      { label: 'Sun-Weathered', hex: '#A58767' },
      { label: 'Bronze Caulk', hex: '#C59B6D' },
      { label: 'Basalt Shadow', hex: '#1F262C' },
    ],
    image: '/images/interior-teak.jpg',
    specs: [
      { label: 'Grain Axis', value: 'Quarter-Sawn ±2°' },
      { label: 'Plank Thickness', value: '18.0 mm Solid' },
      { label: 'Moisture Target', value: '8.2% Equilibrium' },
      { label: 'Surface Seal', value: 'Zero-VOC Tung Oil' },
    ],
  },
  calacatta: {
    id: 'calacatta',
    code: 'MAT — 02',
    name: 'Honed Calacatta',
    subtitle: 'Book-matched Tuscan marble & mineral spa slabs',
    origin: 'Carrara Basin · Apuan Alps, Italy',
    coordinates: "44°05'N 10°06'E",
    finish: 'Silk-honed mineral seal · anti-slip micro-etch',
    density: '2,720 kg/m³ · honeycomb-backed for sea weight',
    acousticRating: '38 dB thermal-inert chamber shell',
    deckAllocation: 'Beach Club Hammam · Owner Bath · Gallery Plinths',
    description:
      'Extracted sequentially from a single quarry block to preserve continuous gold-bronze and slate veining across multi-deck bulkheads. Engineered onto aerospace aluminum honeycomb cores to reduce superstructure displacement by 62%.',
    swatches: [
      { label: 'Chalk Sea Salt', hex: '#F2F4F3' },
      { label: 'Quartz Mist', hex: '#CBD1D4' },
      { label: 'Slate Vein', hex: '#4B5763' },
      { label: 'Auric Seam', hex: '#C59B6D' },
    ],
    image: '/images/interior-spa-marble.jpg',
    specs: [
      { label: 'Slab Core', value: 'Al-Honeycomb 19 mm' },
      { label: 'Vein Continuity', value: '4-Way Book Match' },
      { label: 'Porosity Guard', value: 'Fluoropolymer Nano' },
      { label: 'Weight Saving', value: '−62% vs Solid' },
    ],
  },
  bronze: {
    id: 'bronze',
    code: 'MAT — 03',
    name: 'Brushed Bronze',
    subtitle: 'Hand-patinated architectural marine alloy',
    origin: 'Zurich Foundry · Bremen Finishing Shop',
    coordinates: "47°22'N 08°32'E",
    finish: 'Directional #4 satin brush · living wax patina',
    density: '8,800 kg/m³ · CuSn8 marine phosphorus alloy',
    acousticRating: 'Non-resonant damped mullion profiles',
    deckAllocation: 'Bridge Lounge · Mullions · Handrails · Lighting Coves',
    description:
      'Salt-air stabilized architectural bronze engineered to deepen subtly across ocean passages. Paired with low-iron smoked glazing and recessed 2400K linear lighting, it eliminates glare during night-watch navigation.',
    swatches: [
      { label: 'Burnished Teak', hex: '#C59B6D' },
      { label: 'Aged Gunmetal', hex: '#343D44' },
      { label: 'Raw Brass', hex: '#9E7B4F' },
      { label: 'Abyssal Patina', hex: '#141B22' },
    ],
    image: '/images/interior-bronze.jpg',
    specs: [
      { label: 'Alloy Spec', value: 'CuSn8 Marine Grade' },
      { label: 'Brush Pitch', value: '180-Grit Linear' },
      { label: 'Salt Spray Test', value: 'ISO 9227 · 2,400h' },
      { label: 'Kelvin Pairing', value: '2400K Low-Glare' },
    ],
  },
}

export const VESSELS: VesselRecord[] = [
  {
    id: 'vallis-95',
    hullNumber: 'VM — 014',
    name: 'M/Y VALLIS 95',
    classLabel: 'Flagship Expedition',
    loa: '95.0 M',
    beam: '14.8 M',
    gt: '3,180 GT',
    range: '7,500 NM',
    speed: '18.4 KT',
    iceClass: 'PC-6',
    guests: '14',
    crew: '28',
    year: '2026',
    location: 'Monaco · Port Hercule',
    coordinates: "43°44'N 07°25'E",
    editorialNote:
      'Steel displacement ice hull married to an acoustically silent hybrid diesel-electric propulsion core.',
    image: '/images/hero-vessel.jpg',
    defaultMaterial: 'teak',
    features: [
      'Triton 3300/6 Submersible Hangar',
      'CAP 437 Certified D-14 Helideck',
      '640 kWh Silent Night-Anchor Battery Bank',
      'Four-Wing Fold-Down Sea Beach Club',
    ],
  },
  {
    id: 'kronos-98',
    hullNumber: 'VM — 017',
    name: 'M/Y KRONOS 98',
    classLabel: 'High-Latitude Explorer',
    loa: '98.4 M',
    beam: '15.2 M',
    gt: '3,420 GT',
    range: '8,200 NM',
    speed: '17.8 KT',
    iceClass: 'PC-5',
    guests: '12',
    crew: '31',
    year: '2027',
    location: 'Sognefjord · Norway',
    coordinates: "61°06'N 06°28'E",
    editorialNote:
      'Reinforced double-skin steel bow engineered for unassisted passages across Greenlandic pack ice.',
    image: '/images/fleet-nordic.jpg',
    defaultMaterial: 'bronze',
    features: [
      'Double-Hull Reinforced Ice Belt',
      'Forward Observation Glass Bridge',
      'Heated Polar Tender Launching Crane',
      'Dedicated Oceanographer Wet Lab',
    ],
  },
  {
    id: 'aurelia-104',
    hullNumber: 'VM — 021',
    name: 'M/Y AURELIA 104',
    classLabel: 'Ocean Sanctuary',
    loa: '104.0 M',
    beam: '16.0 M',
    gt: '4,100 GT',
    range: '9,000 NM',
    speed: '18.0 KT',
    iceClass: 'PC-6',
    guests: '16',
    crew: '34',
    year: '2028',
    location: 'Monaco · Off Cap Ferrat',
    coordinates: "43°41'N 07°20'E",
    editorialNote:
      'Our largest private commission to date — conceived as a serene floating gallery anchored across hemispheres.',
    image: '/images/fleet-monaco.jpg',
    defaultMaterial: 'calacatta',
    features: [
      '310 m² Private Owner Duplex',
      'Saltwater Thermal Plunge & Hammam',
      'Museum-Grade Humidity Controlled Salon',
      'Autonomous Tender & Chase Boat Garage',
    ],
  },
]

export const BLUEPRINT_DECKS: BlueprintDeck[] = [
  {
    id: 'owners-penthouse',
    index: '01',
    title: "Owner's Penthouse",
    deckLevel: 'DECK 04 · FORWARD SUPERSTRUCTURE',
    rangeStart: 0.08,
    rangeEnd: 0.3,
    frameSpan: 'FR-56 — FR-82',
    area: '240 m²',
    materialId: 'teak',
    summary:
      'Full-beam forward sanctuary wrapped in 270° laminated structural glazing, private teak breakfast terrace, and acoustic Burmese teak bulkhead chambers.',
    telemetry: [
      { label: 'ELEVATION', value: '+14.2 M' },
      { label: 'CEILING HEIGHT', value: '2.95 M' },
      { label: 'GLAZING', value: '270° LOW-IRON' },
    ],
    calloutX: 625,
    calloutY: 162,
    zonePath: 'M 445 148 L 690 148 L 728 190 L 445 190 Z',
  },
  {
    id: 'helideck',
    index: '02',
    title: 'Helideck & Bridge',
    deckLevel: 'DECK 05 · COMMERCIAL AVIATION',
    rangeStart: 0.3,
    rangeEnd: 0.54,
    frameSpan: 'FR-18 — FR-52',
    area: '185 m²',
    materialId: 'bronze',
    summary:
      'CAP 437 certified D-14 touch-and-go pad with concealed refueling bunker, paired with an integrated Kongsberg DP2 dynamic positioning command bridge.',
    telemetry: [
      { label: 'ROTOR CLASS', value: 'D-14 / 6.2 T' },
      { label: 'POSITIONING', value: 'DP-2 ACTIVE' },
      { label: 'MAST HEIGHT', value: '+23.4 M' },
    ],
    calloutX: 430,
    calloutY: 122,
    zonePath: 'M 290 112 L 505 112 L 505 148 L 290 148 Z',
  },
  {
    id: 'submersible-hangar',
    index: '03',
    title: 'Submersible Hangar',
    deckLevel: 'DECK 01 · LOWER TECHNICAL BAY',
    rangeStart: 0.54,
    rangeEnd: 0.76,
    frameSpan: 'FR-26 — FR-49',
    area: '160 m²',
    materialId: 'bronze',
    summary:
      'Pressurized starboard launch bay engineered for a Triton 3300/6 three-person submersible alongside a 12-meter enclosed ice-class expedition tender.',
    telemetry: [
      { label: 'DEPTH RATING', value: '1,000 M' },
      { label: 'GANTRY SWL', value: '14.5 T' },
      { label: 'TENDER BAY', value: '12.0 M' },
    ],
    calloutX: 355,
    calloutY: 266,
    zonePath: 'M 278 242 L 486 242 L 486 292 L 278 292 Z',
  },
  {
    id: 'beach-club',
    index: '04',
    title: 'Beach Club & Spa',
    deckLevel: 'DECK 00 · SEA-LEVEL TRANSOM',
    rangeStart: 0.76,
    rangeEnd: 0.96,
    frameSpan: 'FR-00 — FR-24',
    area: '215 m²',
    materialId: 'calacatta',
    summary:
      'Four hydraulic sea-level wings unfold directly over the waterline, revealing a honed Calacatta hammam, cold plunge cistern, and backlit infinity terrace.',
    telemetry: [
      { label: 'FREEBOARD', value: '+0.45 M' },
      { label: 'WING SPAN', value: '19.6 M OPEN' },
      { label: 'POOL VOLUME', value: '42,000 L' },
    ],
    calloutX: 162,
    calloutY: 256,
    zonePath: 'M 72 222 L 266 222 L 266 292 L 96 292 Z',
  },
]

export const EXPEDITION_ROUTES: ExpeditionRoute[] = [
  {
    code: 'RT — 01',
    title: 'Monaco to Balearic Trench',
    region: 'Western Mediterranean',
    coordinates: "43°44'N 07°25'E",
    depth: '2,840 M',
    season: 'May — Sep',
    distance: '640 NM',
    note: 'Sea trials, private owner handover, and twilight anchorage off Cap Ferrat.',
  },
  {
    code: 'RT — 02',
    title: 'Svalbard Pack Ice Loop',
    region: 'High Arctic · Norway',
    coordinates: "78°13'N 15°39'E",
    depth: '1,420 M',
    season: 'Jun — Aug',
    distance: '1,850 NM',
    note: 'PC-6 autonomous cruising through midnight sun fjords and glacial shelves.',
  },
  {
    code: 'RT — 03',
    title: 'Drake Passage Crossing',
    region: 'Antarctic Peninsula',
    coordinates: "58°42'S 63°18'W",
    depth: '3,480 M',
    season: 'Dec — Feb',
    distance: '2,420 NM',
    note: 'Zero-discharge expedition ops with dual submersible dives along tabular bergs.',
  },
]

export const TELEMETRY_WAYPOINTS = [
  { progress: 0, label: 'PORT HERCULE', lat: 43.738, lon: 7.425, depth: 24 },
  { progress: 0.25, label: 'LIGURIAN SEA', lat: 44.12, lon: 8.64, depth: 1180 },
  { progress: 0.5, label: 'SOGNEFJORD', lat: 61.104, lon: 6.468, depth: 1308 },
  { progress: 0.75, label: 'SVALBARD', lat: 78.223, lon: 15.63, depth: 2140 },
  { progress: 1, label: 'DRAKE PASSAGE', lat: -58.704, lon: -63.312, depth: 3480 },
]
