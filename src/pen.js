// A tiny drawing list that renders to SVG for the screen or PDF for print.
export class Pen {
  c = [];
  poly(pts, o = {}) { this.c.push({ k: 'p', pts, w: 0.012, s: '#111', ...o }); }
  line(x1, y1, x2, y2, o) { this.poly([[x1, y1], [x2, y2]], o); }
  rect(x, y, w, h, o) { this.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { close: true, ...o }); }
  circ(x, y, r, o) { this.c.push({ k: 'c', x, y, r, w: 0.012, s: '#111', ...o }); }
  text(x, y, t, o) { this.c.push({ k: 't', x, y, t: String(t), h: 0.1, s: '#111', a: 'middle', ...o }); }
}
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;'), f = (n) => +n.toFixed(4);
// thin = true keeps line weights constant on screen while zooming (used for the live plan)
export function toSVG(cmds, thin) {
  const st = (c) => `fill="${c.f || 'none'}" ${c.w ? `stroke="${c.s}" stroke-width="${thin ? f(c.w * 90) : c.w}"${thin ? ' vector-effect="non-scaling-stroke"' : ''}${c.d ? ` stroke-dasharray="${c.d.map((n) => thin ? n * 60 : n).join(' ')}"` : ''}` : ''}`;
  return cmds.map((c) => c.k === 'p' ? `<path d="M${c.pts.map((p) => f(p[0]) + ' ' + f(p[1])).join('L')}${c.close ? 'Z' : ''}" ${st(c)}/>`
    : c.k === 'c' ? `<circle cx="${f(c.x)}" cy="${f(c.y)}" r="${f(c.r)}" ${st(c)}/>`
    : `<text x="${f(c.x)}" y="${f(c.y)}" font-size="${f(c.h * 1.35)}" text-anchor="${c.a}" fill="${c.s}"${c.b ? ' font-weight="700"' : ''}${c.r ? ` transform="rotate(${c.r} ${f(c.x)} ${f(c.y)})"` : ''}>${esc(c.t)}</text>`).join('');
}
// Vector PDF, one page per sheet. Units are inches, origin top left.
export async function toPDF(sheets, W = 36, H = 24, title = 'Drawings') {
  const objs = [], add = (s) => objs.push(s), enc = (s) => Uint8Array.from(s, (c) => c.charCodeAt(0) & 255);
  const m = document.createElement('canvas').getContext('2d'), width = (t, h, b) => { m.font = `${b ? 700 : 400} 100px Helvetica, Arial, "Liberation Sans"`; return m.measureText(t).width / 100 * h; };
  const n = (v) => (v * 72).toFixed(2), col = (h) => { const x = h.length === 4 ? h.replace(/[0-9a-f]/gi, '$&$&') : h; return [1, 3, 5].map((i) => (parseInt(x.slice(i, i + 2), 16) / 255).toFixed(3)).join(' '); };
  const latin = (t) => t.replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, '-').replace(/[^\x20-\xff]/g, '?'), str = (t) => '(' + t.replace(/[\\()]/g, '\\$&') + ')';
  const body = (cmds) => cmds.map((c) => {
    const Y = (y) => n(H - y);
    if (c.k === 't') { const t = latin(c.t), h = c.h * 1.35, w = width(t, h, c.b), off = c.a === 'middle' ? w / 2 : c.a === 'end' ? w : 0, a = -(c.r || 0) * Math.PI / 180, C = Math.cos(a), S = Math.sin(a);
      return `BT /${c.b ? 'B' : 'F'} ${n(h)} Tf ${col(c.s)} rg ${C.toFixed(4)} ${S.toFixed(4)} ${(-S).toFixed(4)} ${C.toFixed(4)} ${n(c.x - off * C)} ${Y(c.y + off * S)} Tm ${str(t)} Tj ET`; }
    const op = c.w ? (c.f ? 'B' : 'S') : 'f', pre = `${c.w ? `${n(c.w)} w ${col(c.s)} RG [${(c.d || []).map(n).join(' ')}] 0 d ` : ''}${c.f ? col(c.f) + ' rg ' : ''}`;
    if (c.k === 'c') { const k = 0.5523 * c.r, { x, y, r } = c; return `${pre}${n(x + r)} ${Y(y)} m ${n(x + r)} ${Y(y - k)} ${n(x + k)} ${Y(y - r)} ${n(x)} ${Y(y - r)} c ${n(x - k)} ${Y(y - r)} ${n(x - r)} ${Y(y - k)} ${n(x - r)} ${Y(y)} c ${n(x - r)} ${Y(y + k)} ${n(x - k)} ${Y(y + r)} ${n(x)} ${Y(y + r)} c ${n(x + k)} ${Y(y + r)} ${n(x + r)} ${Y(y + k)} ${n(x + r)} ${Y(y)} c h ${op}`; }
    return pre + c.pts.map((p, i) => `${n(p[0])} ${Y(p[1])} ${i ? 'l' : 'm'}`).join(' ') + (c.close ? ' h ' : ' ') + op;
  }).join('\n');
  add('<< /Type /Catalog /Pages 2 0 R /PageMode /UseOutlines /Outlines 5 0 R >>');
  add(`<< /Type /Pages /Count ${sheets.length} /Kids [${sheets.map((_, i) => `${6 + i * 3} 0 R`).join(' ')}] /MediaBox [0 0 ${W * 72} ${H * 72}] /Resources << /Font << /F 3 0 R /B 4 0 R >> >> >>`);
  for (const b of ['Helvetica', 'Helvetica-Bold']) add(`<< /Type /Font /Subtype /Type1 /BaseFont /${b} /Encoding /WinAnsiEncoding >>`);
  add(`<< /Type /Outlines /Count ${sheets.length} /First 8 0 R /Last ${5 + sheets.length * 3} 0 R >>`);
  for (let i = 0; i < sheets.length; i++) {
    const raw = enc(body(sheets[i].pen.c)), z = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()), id = 6 + i * 3;
    add(`<< /Type /Page /Parent 2 0 R /Contents ${id + 1} 0 R >>`); add([`<< /Length ${z.length} /Filter /FlateDecode >>\nstream\n`, z, '\nendstream']);
    add(`<< /Title ${str(latin(`${sheets[i].no} ${sheets[i].title}`))} /Parent 5 0 R /Dest [${id} 0 R /Fit]${i ? ` /Prev ${id - 1} 0 R` : ''}${i < sheets.length - 1 ? ` /Next ${id + 5} 0 R` : ''} >>`);
  }
  add(`<< /Title ${str(latin(title))} /Creator (Dream Home Generator) >>`);
  const parts = [], off = []; let pos = 0; const put = (x) => { const b = typeof x === 'string' ? enc(x) : x; parts.push(b); pos += b.length; };
  put('%PDF-1.5\n%\xe2\xe3\xcf\xd3\n'); objs.forEach((o, i) => { off.push(pos); put(`${i + 1} 0 obj\n`); [].concat(o).forEach(put); put('\nendobj\n'); });
  const x = pos; put(`xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${off.map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer << /Size ${objs.length + 1} /Root 1 0 R /Info ${objs.length} 0 R >>\nstartxref\n${x}\n%%EOF`);
  return new Blob(parts, { type: 'application/pdf' });
}
