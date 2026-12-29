// Writes the house as IFC4: a STEP .ifc file, and the same entities as ifcJSON.
import { SCHEMA } from './ifc-schema.js';
import { MATERIALS } from './materials.js';

const E = (v) => ({ enum: v }), I = (v) => ({ int: v }), T = (type, v) => ({ type, v });
const B64 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$';
export function ifcGuid() { // 128 random bits in IFC's 22-character base64
  const b = crypto.getRandomValues(new Uint8Array(16)); let n = 0n;
  b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
  for (const x of b) n = (n << 8n) | BigInt(x);
  let s = ''; for (let i = 0; i < 22; i++) { s = B64[Number(n & 63n)] + s; n >>= 6n; } return s;
}

class Model {
  list = [];
  add(type, a) {
    if (!SCHEMA[type]) throw new Error('Unknown IFC type ' + type);
    const names = SCHEMA[type].split(' ');
    for (const k in a) if (!names.includes(k)) throw new Error(`${type} has no attribute ${k}`);
    if (names[0] === 'GlobalId') a = { GlobalId: ifcGuid(), ...a };
    const e = { id: this.list.length + 1, type, a, names }; this.list.push(e); return e;
  }
}

const num = (x) => { const s = (Math.abs(x) < 1e-9 ? 0 : +x.toFixed(6)).toString(); return /[.e]/.test(s) ? s : s + '.'; };
function str(s) { // STEP string escaping, non-ASCII as \X2\
  let o = ''; for (const ch of String(s)) { const c = ch.codePointAt(0);
    if (ch === "'") o += "''"; else if (ch === '\\') o += '\\\\'; else if (c >= 32 && c < 127) o += ch;
    else o += '\\X2\\' + [...Array(ch.length)].map((_, i) => ch.charCodeAt(i).toString(16).toUpperCase().padStart(4, '0')).join('') + '\\X0\\'; }
  return `'${o}'`;
}
function step(v) {
  if (v === undefined || v === null) return '$';
  if (Array.isArray(v)) return '(' + v.map(step).join(',') + ')';
  if (typeof v === 'number') return num(v);
  if (typeof v === 'boolean') return v ? '.T.' : '.F.';
  if (typeof v === 'string') return str(v);
  if (v.derived) return '*';
  if (v.enum) return `.${v.enum}.`;
  if ('int' in v) return Array.isArray(v.int) ? '(' + v.int.join(',') + ')' : String(v.int);
  if ('v' in v) return `${v.type.toUpperCase()}(${step(v.v)})`;
  return '#' + v.id;
}

function entities(house, notes) {
  const m = new Model(), A = (t, a) => m.add(t, a);
  const { spec } = house;
  const org = A('IfcOrganization', { Name: 'Dream Home Generator' });
  const user = A('IfcPersonAndOrganization', { ThePerson: A('IfcPerson', { FamilyName: 'Homeowner' }), TheOrganization: org });
  const app = A('IfcApplication', { ApplicationDeveloper: org, Version: '2.0', ApplicationFullName: 'Dream Home Generator', ApplicationIdentifier: 'DreamHome' });
  const OwnerHistory = A('IfcOwnerHistory', { OwningUser: user, OwningApplication: app, ChangeAction: E('NOTDEFINED'), CreationDate: I(Math.floor(Date.now() / 1000)) });
  const R = (t, a) => A(t, { OwnerHistory, ...a });
  const pt = (...c) => A('IfcCartesianPoint', { Coordinates: c });
  const O = pt(0, 0, 0), up = A('IfcDirection', { DirectionRatios: [0, 0, 1] });
  const ax = (x, y, z) => A('IfcAxis2Placement3D', { Location: x || y || z ? pt(x, y, z) : O });
  const place = (rel, x, y, z) => A('IfcLocalPlacement', { PlacementRelTo: rel, RelativePlacement: ax(x, y, z) });
  const unit = (t, n) => A('IfcSIUnit', { Dimensions: { derived: true }, UnitType: E(t), Name: E(n) });
  const UnitsInContext = A('IfcUnitAssignment', { Units: [unit('LENGTHUNIT', 'METRE'), unit('AREAUNIT', 'SQUARE_METRE'), unit('VOLUMEUNIT', 'CUBIC_METRE'), unit('PLANEANGLEUNIT', 'RADIAN')] });
  const ctx = A('IfcGeometricRepresentationContext', { ContextType: 'Model', CoordinateSpaceDimension: I(3), Precision: 1e-5, WorldCoordinateSystem: ax(0, 0, 0) });
  const d = { derived: true };
  const body = A('IfcGeometricRepresentationSubContext', { ContextIdentifier: 'Body', ContextType: 'Model', CoordinateSpaceDimension: d, Precision: d, WorldCoordinateSystem: d, TrueNorth: d, ParentContext: ctx, TargetView: E('MODEL_VIEW') });

  const project = R('IfcProject', { Name: 'Dream Home', RepresentationContexts: [ctx], UnitsInContext });
  const site = R('IfcSite', { Name: 'Site', ObjectPlacement: place(null, 0, 0, 0), CompositionType: E('ELEMENT') });
  const building = R('IfcBuilding', { Name: 'Dream Home', Description: `${spec.homeType} style home`, ObjectPlacement: place(site.a.ObjectPlacement, 0, 0, 0), CompositionType: E('ELEMENT') });
  const agg = (RelatingObject, RelatedObjects) => R('IfcRelAggregates', { RelatingObject, RelatedObjects });
  const storeys = house.levels.map((l) => R('IfcBuildingStorey', { Name: l.name, ObjectPlacement: place(building.a.ObjectPlacement, 0, 0, l.z), CompositionType: E('ELEMENT'), Elevation: l.z }));
  agg(project, [site]); agg(site, [building]); agg(building, storeys);

  const val = (v) => typeof v === 'boolean' ? T('IfcBoolean', v) : typeof v === 'number' ? (Number.isInteger(v) ? T('IfcInteger', I(v)) : T('IfcReal', v)) : T('IfcLabel', v);
  const pset = (obj, Name, props) => {
    const HasProperties = Object.entries(props).map(([k, v]) => A('IfcPropertySingleValue', { Name: k, NominalValue: val(v) }));
    if (HasProperties.length) R('IfcRelDefinesByProperties', { RelatedObjects: [obj], RelatingPropertyDefinition: R('IfcPropertySet', { Name, HasProperties }) });
  };
  const { sqft, ceiling, adjust, lot, ...rest } = spec;
  if (house.lot) { const l = house.lot; pset(site, 'DreamHome_Lot', { WidthMetres: l.w, DepthMetres: l.d, FrontSetbackMetres: l.front, SideSetbackMetres: l.side, RearSetbackMetres: l.rear, LotCoveragePercent: l.coverage, Source: 'Entered by owner, not surveyed' }); }
  pset(building, 'DreamHome_Brief', { GrossAreaSquareFeet: sqft, CeilingHeightFeet: ceiling, ...rest });

  const styles = {}, mats = {}, matUse = {};
  const style = (k) => styles[k] ??= (() => { const M = MATERIALS[k], c = [16, 8, 0].map((s) => ((M.color >> s) & 255) / 255);
    return A('IfcSurfaceStyle', { Name: M.name, Side: E('BOTH'), Styles: [A('IfcSurfaceStyleRendering', { SurfaceColour: A('IfcColourRgb', { Red: c[0], Green: c[1], Blue: c[2] }), Transparency: 1 - (M.opacity ?? 1), ReflectanceMethod: E('NOTDEFINED') })] }); })();
  const extrude = (x, y, z, h, SweptArea) => A('IfcExtrudedAreaSolid', { SweptArea, Position: ax(x, y, z), ExtrudedDirection: up, Depth: h });
  const solid = (p, ox, oy, oz) => {
    let s;
    if (p.s === 'box') s = extrude(p.x - ox + p.w / 2, p.y - oy + p.d / 2, p.z - oz, p.h, A('IfcRectangleProfileDef', { ProfileType: E('AREA'), XDim: p.w, YDim: p.d }));
    else if (p.s === 'cyl') s = extrude(p.x - ox, p.y - oy, p.z - oz, p.h, A('IfcCircleProfileDef', { ProfileType: E('AREA'), Radius: p.r }));
    else s = A('IfcPolygonalFaceSet', { Coordinates: A('IfcCartesianPointList3D', { CoordList: p.v.map(([x, y, z]) => [x - ox, y - oy, z - oz]) }), Closed: true, Faces: p.f.map((f) => A('IfcIndexedPolygonalFace', { CoordIndex: I(f.map((i) => i + 1)) })) });
    if (p.m) A('IfcStyledItem', { Item: s, Styles: [style(p.m)] });
    return s;
  };
  const shape = (Items, kind) => A('IfcProductDefinitionShape', { Representations: [A('IfcShapeRepresentation', { ContextOfItems: body, RepresentationIdentifier: 'Body', RepresentationType: kind, Items })] });
  const kindOf = (parts) => parts[0].s === 'mesh' ? 'Tessellation' : 'SweptSolid';
  const origin = (e) => { const p = e.box || e.parts[0]; return p.s === 'mesh' ? [0, 0, house.levels[e.st].z] : [p.x, p.y, p.z]; };

  const contained = house.levels.map(() => []), made = new Map(), fillAt = new Map();
  const make = (e, parentPlacement, base) => {
    const [x, y, z] = origin(e), names = SCHEMA[e.c].split(' ');
    const a = { Name: e.name, ObjectPlacement: place(parentPlacement, x - base[0], y - base[1], z - base[2]), Representation: shape(e.parts.map((p) => solid(p, x, y, z)), kindOf(e.parts)) };
    if (e.pre) a.PredefinedType = E(e.pre);
    if (e.pre === 'USERDEFINED') a.ObjectType = e.tag || e.name;
    if (e.size && names.includes('OverallWidth')) { a.OverallWidth = e.size[0]; a.OverallHeight = e.size[1]; }
    const o = R(e.c, a); made.set(e, o); contained[e.st].push(o);
    const { IsExternal, ...other } = e.props;
    if (IsExternal !== undefined) pset(o, `Pset_${e.c.slice(3)}Common`, { IsExternal });
    pset(o, 'DreamHome_Properties', other);
    (matUse[e.mat || e.parts[0].m] ??= []).push(o);
    return [o, [x, y, z]];
  };
  const filled = new Set(house.els.flatMap((e) => e.voids.map((v) => v.fill)).filter(Boolean));
  for (const e of house.els) {
    if (filled.has(e)) continue;
    const [o, at] = make(e, storeys[e.st].a.ObjectPlacement, [0, 0, house.levels[e.st].z]);
    e.voids.forEach((v, i) => {
      const pad = 0.05, c = { ...v }; // cut slightly past both faces so the void is clean
      if (e.axis === 'x') { c.y -= pad; c.d += 2 * pad; } else if (e.axis === 'y') { c.x -= pad; c.w += 2 * pad; } else { c.z -= pad; c.h += 2 * pad; }
      const op = R('IfcOpeningElement', { Name: `${e.name} opening ${i + 1}`, ObjectPlacement: place(o.a.ObjectPlacement, c.x - at[0], c.y - at[1], c.z - at[2]), Representation: shape([solid({ s: 'box', ...c, x: 0, y: 0, z: 0 }, 0, 0, 0)], 'SweptSolid'), PredefinedType: E('OPENING') });
      R('IfcRelVoidsElement', { RelatingBuildingElement: o, RelatedOpeningElement: op });
      if (v.fill) { const [f] = make(v.fill, op.a.ObjectPlacement, [c.x, c.y, c.z]); R('IfcRelFillsElement', { RelatingOpeningElement: op, RelatedBuildingElement: f }); }
    });
  }
  const rooms = house.levels.map(() => []);
  for (const s of house.spaces) {
    const w = s.x1 - s.x0, dd = s.y1 - s.y0;
    const o = R('IfcSpace', { Name: s.name, LongName: s.name, ObjectPlacement: place(storeys[s.st].a.ObjectPlacement, s.x0, s.y0, s.z - house.levels[s.st].z), Representation: shape([solid({ s: 'box', x: 0, y: 0, z: 0, w, d: dd, h: s.h }, 0, 0, 0)], 'SweptSolid'), CompositionType: E('ELEMENT'), PredefinedType: E('INTERNAL') });
    rooms[s.st].push(o);
    R('IfcRelDefinesByProperties', { RelatedObjects: [o], RelatingPropertyDefinition: R('IfcElementQuantity', { Name: 'Qto_SpaceBaseQuantities', Quantities: [A('IfcQuantityArea', { Name: 'NetFloorArea', AreaValue: s.area }), A('IfcQuantityLength', { Name: 'Height', LengthValue: s.h })] }) });
  }
  rooms.forEach((r, i) => r.length && agg(storeys[i], r));
  const g = house.groundLevel;
  notes.forEach((n, i) => contained[g].push(R('IfcAnnotation', { Name: `Note ${i + 1}`, Description: n.text, ObjectType: 'Markup', ObjectPlacement: place(storeys[g].a.ObjectPlacement, ...n.at) })));
  contained.forEach((c, i) => c.length && R('IfcRelContainedInSpatialStructure', { RelatedElements: c, RelatingStructure: storeys[i] }));
  for (const k in matUse) R('IfcRelAssociatesMaterial', { RelatedObjects: matUse[k], RelatingMaterial: mats[k] ??= A('IfcMaterial', { Name: MATERIALS[k].name }) });
  return m.list;
}

export function toIFC(house, notes = []) {
  const now = new Date().toISOString().slice(0, 19), lines = entities(house, notes).map((e) => `#${e.id}=${e.type.toUpperCase()}(${e.names.map((n) => step(e.a[n])).join(',')});`);
  return ['ISO-10303-21;', 'HEADER;', "FILE_DESCRIPTION(('ViewDefinition [DesignTransferView_V1.0]'),'2;1');", `FILE_NAME('dream-home.ifc','${now}',('Homeowner'),('Dream Home Generator'),'Dream Home Generator 2.0','Dream Home Generator 2.0','');`, "FILE_SCHEMA(('IFC4'));", 'ENDSEC;', 'DATA;', ...lines, 'ENDSEC;', 'END-ISO-10303-21;', ''].join('\n');
}

// ifcJSON: entities with a globalId sit in "data"; others are nested, unless several entities share them.
export function toIFCJSON(house, notes = []) {
  const list = entities(house, notes), uses = new Map(), lc = (s) => s[0].toLowerCase() + s.slice(1);
  const isRef = (v) => v && v.names;
  const walk = (v) => { if (Array.isArray(v)) v.forEach(walk); else if (isRef(v)) uses.set(v, (uses.get(v) || 0) + 1); };
  list.forEach((e) => Object.values(e.a).forEach(walk));
  const gid = new Map(); list.forEach((e) => { if (e.a.GlobalId) gid.set(e, e.a.GlobalId); else if ((uses.get(e) || 0) !== 1) gid.set(e, ifcGuid()); });
  const conv = (v) => {
    if (Array.isArray(v)) return v.map(conv);
    if (v === null || typeof v !== 'object') return typeof v === 'number' ? +v.toFixed(6) : v;
    if (v.derived) return undefined; if (v.enum) return v.enum; if ('int' in v) return v.int;
    if ('v' in v) return { type: v.type, value: conv(v.v) };
    return gid.has(v) ? { type: v.type, ref: gid.get(v) } : obj(v);
  };
  const obj = (e) => { const o = { type: e.type }; if (gid.has(e)) o.globalId = gid.get(e); for (const n of e.names) { const v = e.a[n]; if (n === 'GlobalId' || v === undefined || v === null) continue; const c = conv(v); if (c !== undefined) o[lc(n)] = c; } return o; };
  return JSON.stringify({ type: 'ifcJSON', version: '0.0.1', schemaIdentifier: 'IFC4', originatingSystem: 'Dream Home Generator 2.0', timeStamp: new Date().toISOString(), data: list.filter((e) => gid.has(e)).map(obj) }, null, 1);
}
