// Teigbuch – Krumen-Analyse (ab 2.8)
// Wertet ein Foto der Anschnittfläche direkt auf dem Gerät aus – ohne Server, ohne Bibliotheken.
// Idee: Poren liegen im Schatten und sind dunkler als die Porenwände. Nach Ausgleich von Licht und Kontrast
// werden die dunklen Stellen als Poren gezählt und vermessen.
// Alle Funktionen arbeiten auf Graustufen (Werte 0…1) und lassen sich ohne Browser-Canvas prüfen (tests/compat.html).

export const CRUMB_SIZE = 240; // Kantenlänge des ausgewerteten Ausschnitts in Pixeln
const MIN_AREA = 6;            // kleinere Flecken sind Bildrauschen

const clamp01 = (v) => Math.max(0, Math.min(1, v));

// RGBA (ImageData.data) → Graustufen 0…1
export function toGray(rgba, w, h) {
  const g = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) g[i] = (0.299 * rgba[i * 4] + 0.587 * rgba[i * 4 + 1] + 0.114 * rgba[i * 4 + 2]) / 255;
  return g;
}

// Summentabelle für schnelle Mittelwerte über Rechtecke
function integral(g, w, h) {
  const s = new Float64Array((w + 1) * (h + 1));
  for (let y = 0; y < h; y++) {
    let row = 0;
    for (let x = 0; x < w; x++) { row += g[y * w + x]; s[(y + 1) * (w + 1) + x + 1] = s[y * (w + 1) + x + 1] + row; }
  }
  return s;
}
function boxMean(s, w, h, x, y, r) {
  const x0 = Math.max(0, x - r), y0 = Math.max(0, y - r), x1 = Math.min(w, x + r + 1), y1 = Math.min(h, y + r + 1);
  const W = w + 1;
  return (s[y1 * W + x1] - s[y0 * W + x1] - s[y1 * W + x0] + s[y0 * W + x0]) / ((x1 - x0) * (y1 - y0));
}
function percentile(arr, p) {
  const a = Float32Array.from(arr).sort();
  return a[Math.min(a.length - 1, Math.max(0, Math.round((a.length - 1) * p)))];
}
// Schwelle nach Otsu (trennt zwei Helligkeitsgruppen bestmöglich)
export function otsu(vals, lo, hi, bins = 64) {
  const hist = new Float64Array(bins), span = hi - lo || 1;
  for (const v of vals) hist[Math.min(bins - 1, Math.max(0, Math.floor(((v - lo) / span) * bins)))]++;
  const total = vals.length;
  let sum = 0;
  for (let i = 0; i < bins; i++) sum += i * hist[i];
  let sB = 0, wB = 0, best = 0, th = bins / 2;
  for (let i = 0; i < bins; i++) {
    wB += hist[i]; if (!wB) continue;
    const wF = total - wB; if (!wF) break;
    sB += i * hist[i];
    const mB = sB / wB, mF = (sum - sB) / wF, between = wB * wF * (mB - mF) ** 2;
    if (between > best) { best = between; th = i + 1; }
  }
  return lo + (th / bins) * span;
}

// Zusammenhängende Poren (4er-Nachbarschaft) → Fläche und Schwerpunkt je Pore
function components(mask, w, h) {
  const lab = new Int32Array(w * h), out = [];
  const stack = new Int32Array(w * h);
  let id = 0;
  for (let i = 0; i < w * h; i++) {
    if (!mask[i] || lab[i]) continue;
    id++;
    let sp = 0, area = 0, sy = 0;
    stack[sp++] = i; lab[i] = id;
    while (sp) {
      const p = stack[--sp], x = p % w, y = (p - x) / w;
      area++; sy += y;
      if (x > 0 && mask[p - 1] && !lab[p - 1]) { lab[p - 1] = id; stack[sp++] = p - 1; }
      if (x < w - 1 && mask[p + 1] && !lab[p + 1]) { lab[p + 1] = id; stack[sp++] = p + 1; }
      if (y > 0 && mask[p - w] && !lab[p - w]) { lab[p - w] = id; stack[sp++] = p - w; }
      if (y < h - 1 && mask[p + w] && !lab[p + w]) { lab[p + w] = id; stack[sp++] = p + w; }
    }
    out.push({ id, area, cy: sy / area });
  }
  return { lab, comps: out };
}

// Gewichtetes Perzentil (Gewicht = Fläche der Pore)
function wPerc(list, p) {
  const s = [...list].sort((a, b) => a.d - b.d), tot = s.reduce((a, x) => a + x.area, 0);
  let acc = 0;
  for (const x of s) { acc += x.area; if (acc >= tot * p) return x.d; }
  return s.length ? s[s.length - 1].d : 0;
}

// Hauptfunktion: Graustufen-Ausschnitt → Kennwerte, Einordnung, Hinweise und Porenmaske (für die Anzeige)
export function analyzeCrumb(gray, w, h) {
  const n = w * h;
  // 1) Kontrast strecken (2.–98. Perzentil) – gleicht helles/dunkles Foto aus
  const p2 = percentile(gray, 0.02), p98 = percentile(gray, 0.98), sp = Math.max(0.05, p98 - p2);
  const g = new Float32Array(n);
  for (let i = 0; i < n; i++) g[i] = clamp01((gray[i] - p2) / sp);
  // 2) leicht glätten (3×3) gegen Rauschen
  const s1 = integral(g, w, h), sm = new Float32Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) sm[y * w + x] = boxMean(s1, w, h, x, y, 1);
  // 3) Licht ausgleichen: Abstand zum örtlichen Mittel (großes Fenster) – Schatten über dem Laib zählen nicht
  const R = Math.max(8, Math.round(w / 8)), s2 = integral(sm, w, h), d = new Float32Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) d[y * w + x] = sm[y * w + x] - boxMean(s2, w, h, x, y, R);
  // 4) Schwelle: Otsu, aber immer „dunkler als die Umgebung“ und mit Mindestkontrast
  const lo = percentile(d, 0.01), hi = percentile(d, 0.99);
  const th = Math.min(otsu(d, lo, hi), -0.04);
  const mask = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (d[i] < th) mask[i] = 1;
  // 5) Poren vermessen
  const { lab, comps } = components(mask, w, h);
  const keep = new Set();
  const pores = comps.filter((c) => c.area >= MIN_AREA).map((c) => { keep.add(c.id); return { ...c, d: (2 * Math.sqrt(c.area / Math.PI) / w) * 100 }; });
  for (let i = 0; i < n; i++) if (mask[i] && !keep.has(lab[i])) mask[i] = 0;
  const poreA = pores.reduce((a, c) => a + c.area, 0);
  const por = poreA / n;
  const dW = poreA ? pores.reduce((a, c) => a + c.area * c.d, 0) / poreA : 0;   // flächengewichteter Porendurchmesser (% der Bildbreite)
  const d50 = pores.length ? wPerc(pores, 0.5) : 0, d90 = pores.length ? wPerc(pores, 0.9) : 0;
  const big = pores.length ? Math.max(...pores.map((c) => c.area)) / n : 0;  // größte Pore (Anteil am Ausschnitt)
  // 6) Gleichmäßigkeit: Porenanteil in 4×4 Feldern und Streuung der Porengrößen
  const G = 4, cells = [];
  for (let cy = 0; cy < G; cy++) for (let cx = 0; cx < G; cx++) {
    let c = 0, t = 0;
    for (let y = Math.floor((cy * h) / G); y < Math.floor(((cy + 1) * h) / G); y++) for (let x = Math.floor((cx * w) / G); x < Math.floor(((cx + 1) * w) / G); x++) { t++; c += mask[y * w + x]; }
    cells.push(t ? c / t : 0);
  }
  const mean = cells.reduce((a, v) => a + v, 0) / cells.length;
  const cellCV = mean > 0 ? Math.sqrt(cells.reduce((a, v) => a + (v - mean) ** 2, 0) / cells.length) / mean : 0;
  const spread = d50 > 0 ? d90 / d50 : 1;
  // oben (obere 3 Zeilen-Drittel) vs. unten: Unterschied im Porenanteil
  const third = (y0, y1) => { let c = 0, t = 0; for (let y = Math.floor(y0 * h); y < Math.floor(y1 * h); y++) for (let x = 0; x < w; x++) { t++; c += mask[y * w + x]; } return t ? c / t : 0; };
  const top = third(0, 1 / 3), bot = third(2 / 3, 1);
  const grad = mean > 0.02 ? (top - bot) / Math.max(0.05, (top + bot) / 2) : 0;
  // 7) Werte 0–100
  const porScore = clamp01((por - 0.12) / 0.33), sizeScore = clamp01((dW - 1.5) / 8.5);
  const open = Math.round(100 * (0.35 * porScore + 0.65 * sizeScore));
  const even = Math.round(100 * clamp01(1 - 0.5 * clamp01(cellCV / 0.6) - 0.5 * clamp01((spread - 1.8) / 3)));
  return { open, even, por: Math.round(por * 1000) / 1000, d: Math.round(dW * 10) / 10, big: Math.round(big * 1000) / 1000,
    grad: Math.round(grad * 100) / 100, n: pores.length, label: crumbLabel(open, even), hints: crumbHints({ open, even, por, big, grad }), mask };
}

// Einordnung in Worten
export function crumbLabel(open, even) {
  const o = open < 25 ? 'dicht' : open < 45 ? 'fein' : open < 65 ? 'mittel offen' : open < 82 ? 'offen' : 'sehr offen';
  return even < 45 ? `${o}, ungleichmäßig` : even >= 75 ? `${o}, gleichmäßig` : o;
}

// Hinweise – vorsichtig formuliert (ein Foto ist kein Labor)
export function crumbHints({ open, even, por, big, grad }) {
  const h = [];
  if (big > 0.04) h.push({ lvl: 'warn', t: 'Einzelne sehr große Löcher – oft beim Formen eingeschlossene Luft oder zu kurze Gare.' });
  if (grad > 0.5) h.push({ lvl: 'warn', t: 'Oben deutlich offener als unten – typisch für zu kurze Gare oder zu wenig Spannung beim Formen.' });
  else if (grad < -0.5) h.push({ lvl: 'info', t: 'Unten offener als oben – kommt vor, wenn der Teigling sehr weich war oder breit gelaufen ist.' });
  if (open < 25 && even >= 60) h.push({ lvl: 'info', t: 'Dicht und gleichmäßig – ideal für Kasten- und Toastbrot. Für offenere Krume: etwas mehr Wasser, längere Gare, sanfter formen.' });
  if (open >= 65 && even >= 65 && big <= 0.04) h.push({ lvl: 'ok', t: 'Offen und gleichmäßig – sehr schön gelungen.' });
  if (por > 0.55) h.push({ lvl: 'warn', t: 'Sehr viel Hohlraum – kann auf Übergare hindeuten (Krume wirkt dann oft zerrissen).' });
  if (even < 45 && big <= 0.04 && grad <= 0.5) h.push({ lvl: 'info', t: 'Ungleichmäßige Porung – gleichmäßiger wird sie mit ruhigem Formen und ausreichend Stockgare.' });
  return h;
}
