// Every finish in one place: name, base colour, roughness and an optional texture pattern.
export const MATERIALS = {
  brick: { name: 'Brick', color: 0xa65a46, tex: 'brick' },
  vinyl: { name: 'Vinyl siding', color: 0xe9ecea, tex: 'siding' },
  wood: { name: 'Wood siding', color: 0xb98253, tex: 'siding' },
  stucco: { name: 'Stucco', color: 0xe6dac6, tex: 'noise' },
  stone: { name: 'Stone', color: 0x96938c, tex: 'stone' },
  concrete: { name: 'Concrete', color: 0xb4b2ac, tex: 'noise' },
  drywall: { name: 'Painted drywall', color: 0xf4f1ea },
  trim: { name: 'Painted trim', color: 0xfafafa, rough: 0.5 },
  door: { name: 'Interior door', color: 0xe9e3d6, rough: 0.5 },
  entry: { name: 'Entry door', color: 0x2f4a43, rough: 0.5 },
  glass: { name: 'Glass', color: 0xa9cbd6, opacity: 0.35, rough: 0.05 },
  roof_asphalt: { name: 'Asphalt shingles', color: 0x4a4a4d, tex: 'shingle' },
  roof_metal: { name: 'Standing seam metal', color: 0x7f8a8d, tex: 'seam', rough: 0.4 },
  roof_tile: { name: 'Clay tile', color: 0xb4623f, tex: 'shingle' },
  roof_slate: { name: 'Slate', color: 0x55616b, tex: 'shingle' },
  roof_flat: { name: 'Roof membrane', color: 0xcfcfca, tex: 'noise' },
  floor_hardwood: { name: 'Hardwood', color: 0xb07a48, tex: 'plank' },
  floor_tile: { name: 'Floor tile', color: 0xdcd8cf, tex: 'tile' },
  floor_carpet: { name: 'Carpet', color: 0xc3b9a8, tex: 'noise' },
  floor_laminate: { name: 'Laminate', color: 0xcaa67a, tex: 'plank' },
  floor_vinyl: { name: 'Luxury vinyl plank', color: 0xa99b8a, tex: 'plank' },
  top_granite: { name: 'Granite', color: 0x55524f, tex: 'noise', rough: 0.25 },
  top_quartz: { name: 'Quartz', color: 0xf0efec, rough: 0.2 },
  'top_butcher-block': { name: 'Butcher block', color: 0xb5814d, tex: 'plank' },
  top_marble: { name: 'Marble', color: 0xe7e6e6, tex: 'noise', rough: 0.2 },
  top_concrete: { name: 'Polished concrete', color: 0x9b9a96, tex: 'noise' },
  cabinet: { name: 'Cabinetry', color: 0x3f5a5c, rough: 0.6 },
  steel: { name: 'Stainless steel', color: 0xb9bdc0, rough: 0.35 },
  grey: { name: 'Enamelled metal', color: 0x8d9397, rough: 0.5 },
  black: { name: 'Black plastic', color: 0x1d1f21, rough: 0.4 },
  porcelain: { name: 'Porcelain', color: 0xffffff, rough: 0.15 },
  fabric: { name: 'Upholstery', color: 0x6f7f8a },
  linen: { name: 'Bedding', color: 0xece8e0 },
  timber: { name: 'Timber', color: 0x8a5f3a, tex: 'plank' },
  felt: { name: 'Billiard felt', color: 0x2c6b4a },
  light: { name: 'Light diffuser', color: 0xfff4d6, emissive: 0xffe9b0 },
  solar: { name: 'Photovoltaic glass', color: 0x1b2b46, rough: 0.15 },
  water: { name: 'Water', color: 0x3f9ec4, opacity: 0.75, rough: 0.05 },
};

// Painted versions of the sidings, and colours for shutters and the front door
export const COLORS = { white: ['White', 0xf3f3ef], cream: ['Cream', 0xe9ddc0], grey: ['Grey', 0xa3a9ab], sage: ['Sage', 0x97a58a], blue: ['Slate blue', 0x6d8496], navy: ['Navy', 0x2b3a52], charcoal: ['Charcoal', 0x43474a], black: ['Black', 0x212325], green: ['Forest green', 0x2f4a3b], red: ['Barn red', 0x8a3228], natural: ['Stained wood', 0x7c5233] };
for (const [k, [n, color]] of Object.entries(COLORS)) {
  for (const b of ['brick', 'vinyl', 'wood', 'stucco']) if (k !== 'natural') MATERIALS[`${b}_${k}`] = { ...MATERIALS[b], name: `${n} ${b === 'brick' ? 'painted brick' : MATERIALS[b].name.toLowerCase()}`, color };
  MATERIALS[`shutter_${k}`] = { name: `${n} shutter`, color, rough: 0.6 }; MATERIALS[`entry_${k}`] = { name: `${n} entry door`, color, rough: 0.45 };
}
