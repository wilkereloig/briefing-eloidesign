// O Eloi sentado à mesa, embaixo do guarda-sol, mexendo no notebook (Wilker, 2026-12-30: "vamos me colocar sentado numa mesa (…) eu estou mexendo no notebook (…) eu estou vendo a tela").
// Uma pose só: braços e mãos foram desenhados para ela, com o contorno lido em fotos de gente nessa posição. Aqui mora o contorno do que se mexe (dois braços) e o tempo; o resto do desenho é de desenho/ele.mjs.
// Serve no navegador (ele.js) e no node. Medida: a do desenho aprovado (cabeça de 30 a 290).
const G = Math.PI / 180, mix = (a, b, t) => a + (b - a) * t, liga = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };

/* ---- marcador: o mesmo de pincel.mjs, com a semente fixa para a linha não ferver ---- */
const hash = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; }, ruido = (x, s) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hash(i, s) * (1 - u) + hash(i + 1, s) * u; };
export function curva(pts, fechada, passo) {
  const N = pts.length, tr = [], P = i => fechada ? pts[(i + N) % N] : pts[Math.max(0, Math.min(N - 1, i))], d = (a, b) => Math.max(1e-3, Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1])));
  for (let i = 0; i < (fechada ? N : N - 1); i++) {
    const p1 = P(i), p2 = P(i + 1), p0 = p1[2] === 'c' ? p1 : P(i - 1), p3 = p2[2] === 'c' ? p2 : P(i + 2), k = Math.max(2, Math.round(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 4)), a = d(p0, p1), b = d(p1, p2), c = d(p2, p3), m1 = [0, 0], m2 = [0, 0];
    for (const j of [0, 1]) { m1[j] = p0 === p1 || a < .01 ? p2[j] - p1[j] : b * ((p1[j] - p0[j]) / a - (p2[j] - p0[j]) / (a + b) + (p2[j] - p1[j]) / b); m2[j] = p3 === p2 || c < .01 ? p2[j] - p1[j] : b * ((p2[j] - p1[j]) / b - (p3[j] - p1[j]) / (b + c) + (p3[j] - p2[j]) / c); }
    for (let q = 0; q < k; q++) { const t = q / k, t2 = t * t, t3 = t2 * t, h = [2 * t3 - 3 * t2 + 1, t3 - 2 * t2 + t, 3 * t2 - 2 * t3, t3 - t2]; tr.push([h[0] * p1[0] + h[1] * m1[0] + h[2] * p2[0] + h[3] * m2[0], h[0] * p1[1] + h[1] * m1[1] + h[2] * p2[1] + h[3] * m2[1], i + t]); }
  }
  tr.push(fechada ? [tr[0][0], tr[0][1], N] : [pts[N - 1][0], pts[N - 1][1], N - 1]); const out = [tr[0]]; let ac = 0;
  for (let i = 1; i < tr.length; i++) { let [ax, ay, au] = tr[i - 1]; const [bx, by, bu] = tr[i]; let L = Math.hypot(bx - ax, by - ay); while (ac + L >= passo) { const f = (passo - ac) / L; ax += (bx - ax) * f; ay += (by - ay) * f; au += (bu - au) * f; out.push([ax, ay, au]); L = Math.hypot(bx - ax, by - ay); ac = 0; } ac += L; }
  if (!fechada && ac > 1) out.push(tr.at(-1)); return out;
}
const n = v => Math.round(v * 10) / 10, suave = p => { let q = p.at(-1), d = `M${n((q[0] + p[0][0]) / 2)} ${n((q[1] + p[0][1]) / 2)}`; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; d += `Q${n(a[0])} ${n(a[1])} ${n((a[0] + b[0]) / 2)} ${n((a[1] + b[1]) / 2)}`; } return d + 'z'; };
// o terceiro número de cada ponto diz em que trecho do contorno ele nasceu
const tracoP = (pts, w, s, passo = 7) => { const c = curva(pts, false, passo), N = c.length, E = [], D = []; if (N < 2) return []; const g = Math.min(1, w / 9) * 1.05;
  for (let i = 0; i < N; i++) { const a = c[Math.max(0, i - 1)], b = c[Math.min(N - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / l, y = (b[0] - a[0]) / l, k = i * passo, t = ruido(k / 46, s) * 1.1, e = t + w / 2 * (1 + ruido(k / 60, s + 3) * .1) + hash(i, s + 5) * g, f = t - w / 2 * (1 + ruido(k / 60, s + 7) * .1) - hash(i, s + 9) * g; E.push([c[i][0] + x * e, c[i][1] + y * e, c[i][2]]); D.push([c[i][0] + x * f, c[i][1] + y * f, c[i][2]]); }
  const tampa = (p, r) => [-52, -18, 18, 52].map(g => [p[0] + Math.cos(r + g * G) * w * .54, p[1] + Math.sin(r + g * G) * w * .54, p[2]]);
  return [...D, ...tampa(c[N - 1], Math.atan2(c[N - 1][1] - c[N - 2][1], c[N - 1][0] - c[N - 2][0])), ...E.reverse(), ...tampa(c[0], Math.atan2(c[0][1] - c[1][1], c[0][0] - c[1][0]))]; };
const areaP = (pts, s, treme) => curva(pts, true, 10).map((p, i) => [p[0] + ruido(i / 3, s) * treme, p[1] + ruido(i / 3, s + 4) * treme, p[2]]);

/* ---- braço do mouse (esquerda da tela): vem na nossa direção; a mão é vista de frente, por cima do mouse. O último número é quanto o ponto acompanha a mão ---- */
const MOUSE = [[8, 470, 0], [-9, 530, .06], [-18, 572, .34], [-20, 598, .8], [-30, 615, 1], [-50, 630, 1], [-71, 645, 1], [-90, 658, 1], [-103, 673, 1], [-108, 690, 1], [-103, 704, 1], [-92, 707, 1], [-85, 695, 1, 'c'], [-84, 710, 1], [-75, 721, 1], [-64, 720, 1], [-59, 709, 1], [-58, 697, 1, 'c'], [-55, 712, 1], [-46, 722, 1], [-36, 717, 1], [-34, 703, 1], [-38, 686, 1], [-42, 668, 1, 'c'], [-37, 686, 1, 'i'], [-28, 700, 1, 'i'], [-16, 702, 1, 'i'], [-7, 693, 1, 'i'], [-8, 677, 1, 'j'], [-14, 660, 1], [-8, 645, 1], [6, 648, 1], [17, 660, 1], [18, 675, 1], [7, 689, 1], [3, 702, 1], [11, 712, 1], [26, 708, 1], [46, 692, 1], [59, 671, 1], [59, 648, 1], [51, 624, .9], [60, 592, .4], [84, 556, .12], [100, 520, .03], [106, 470, 0]];
const MOUSE_L = [[[-85, 695], [-84, 676], [-77, 661]], [[-58, 697], [-60, 673], [-54, 651]], [[-42, 668], [-43, 650], [-35, 636]]];
/* ---- braço do teclado (direita da tela): cotovelo na mesa, antebraço para dentro, dedos descendo nas teclas ao lado da tampa ---- */
const TECLA = [[574, 470, 0], [600, 532, 0], [614, 572, .02], [606, 602, .05], [580, 616, .16], [546, 624, .5], [514, 629, .85], [488, 634, 1], [468, 650, 1], [456, 668, 1], [447, 686, 1, 4], [435, 698, 1, 4], [422, 696, 1, 4], [417, 684, 1, 4], [424, 660, 1, 'c'], [415, 678, 1, 3], [404, 694, 1, 3], [391, 694, 1, 3], [385, 682, 1, 3], [399, 648, 1, 'c'], [389, 662, 1, 2], [378, 672, 1, 2], [366, 669, 1, 2], [363, 656, 1, 2], [385, 625, 1, 'c'], [376, 634, 1, 1], [363, 639, 1, 1], [354, 630, 1, 1], [359, 616, 1, 1], [376, 600, 1], [394, 590, 1, 'c'], [378, 591, 1], [367, 583, 1], [372, 571, 1], [396, 566, 1], [424, 569, 1], [448, 579, 1], [470, 582, .9], [492, 580, .5], [511, 572, .14], [506, 546, .03], [482, 470, 0]];
const TECLA_L = [[[385, 625], [400, 609], [410, 600]], [[399, 648], [413, 630], [422, 619]], [[424, 660], [435, 643], [442, 632]]];
// o traço é feito uma vez, com a mão parada; cada ponto dele guarda quanto acompanha a mão (w) e cada dedo, e depois só desliza: a linha não ferve. dedo = quanto desce (+) ou levanta (-): 1 a 4 no teclado, i no clique
const parado = l => l.map(([x, y, , e]) => e === 'c' ? [x, y, 'c'] : [x, y]);
const prende = (P, l) => P.map(([x, y, u]) => { const i = Math.min(l.length - 1, Math.floor(u)), a = l[i], b = l[(i + 1) % l.length], f = liga(u - i); return [x, y, mix(a[2] ?? 1, b[2] ?? 1, f), [[a[3], 1 - f], [b[3], f]].filter(([e]) => e && e !== 'c')]; });
const move = (P, [dx, dy], dedo = {}) => suave(P.map(([x, y, w, F]) => { let X = x + dx * w, Y = y + dy * w; for (const [e, q] of F) { const d = (dedo[e] ?? 0) * q; Y += d; if (e !== 'i') X -= d * .45; } return [X, Y]; }));
const monta = (l, lin, n) => ({ a: prende(areaP(parado(l), n + 3, .8), l), c: prende(tracoP(parado(l), 10.5, n + 5), l), l: lin.map((q, j) => prende(tracoP(q, 7, n + 9 + j), q)) }), BRACO = { m: monta(MOUSE, MOUSE_L, 0), k: monta(TECLA, TECLA_L, 40) };

/* ---- tempo: 24 s em volta, sem emenda. Ele olha para quem chegou, volta para a tela, digita, usa o mouse, lê ---- */
export const VOLTA = 24;
const mj = v => { v = Math.max(0, Math.min(1, v)); return v * v * v * (v * (6 * v - 15) + 10); }; // sai e chega sem tranco
const trilha = (l, t) => { let i = 0; while (i < l.length - 1 && l[i + 1][0] <= t) i++; const A = l[i], B = l[i + 1]; if (!B) return A[1]; const q = mj((t - A[0]) / (B[0] - A[0])); return Array.isArray(A[1]) ? A[1].map((v, j) => mix(v, B[1][j], q)) : mix(A[1], B[1], q); };
const RATO = [[0, [0, 0]], [5.9, [0, 0]], [6.7, [-26, -8]], [7.2, [-26, -8]], [8.1, [18, 5]], [8.7, [18, 5]], [9.3, [4, -10]], [9.6, [4, -10]], [10.5, [-18, 3]], [11.3, [-18, 3]], [12.2, [0, 0]], [17.6, [0, 0]], [18.4, [22, -7]], [18.9, [22, -7]], [20, [-24, 2]], [20.5, [-24, 2]], [21.4, [0, 0]], [24, [0, 0]]], CLIQUE = [6.95, 8.35, 8.55, 9.45, 10.8, 18.65, 20.2];
const DIGITA = [[2.2, 5.6], [12.6, 17.2], [21.7, 22.5]]; // de quando a quando ele digita
const T0 = [-2.4, 4.2], OLHA = [[0, [0, 0]], [1.3, [0, 0]], [1.5, T0], [2.6, T0], [2.8, [.4, 4.2]], [3.7, [.4, 4.2]], [3.8, T0], [4.9, T0], [5.05, [.2, 4]], [5.8, [.2, 4]], [6, [-3.4, 4]], [6.9, [-3.4, 4]], [7.4, [-.6, 3.8]], [8.6, [-.6, 3.8]], [9, [-2, 3.4]], [10.4, [-3.2, 4]], [11.2, [-3.2, 4]], [11.4, [-.4, 4.2]], [12.5, [-.4, 4.2]], [12.7, T0], [14, T0], [14.15, [.4, 4.2]], [15.1, [.4, 4.2]], [15.2, T0], [16.3, T0], [16.45, [.2, 4]], [17.5, [.2, 4]], [17.8, [-.8, 3.8]], [18.9, [-.8, 3.8]], [19.8, [-3.4, 4]], [20.6, [-3.4, 4]], [20.8, T0], [22.5, T0], [22.7, [0, 0]], [24, [0, 0]]];
const GIRA = [[0, 0], [1.2, 0], [2, -2.2], [5.6, -1.4], [6.6, -2.8], [8.2, -1.2], [10.6, -2.6], [12.6, -1.4], [15, -2.2], [17.4, -1.2], [20, -2.8], [22.2, -1.8], [23.2, 0], [24, 0]], PISCA = [.7, 1.4, 4.4, 5.95, 8.8, 11.3, 14.1, 16.9, 19.3, 20.7, 22.6, 23.5];
const n2 = v => Math.round(v * 100) / 100, q3 = v => Math.round(v * 3) / 3, ciclo = (t, k, f = 0) => Math.sin(2 * Math.PI * (k * t / VOLTA + f));
// cada dedo tem o seu ritmo; levanta e bate
const dedo = (t, j, forca) => { const b = [3.1, 2.4, 2.9, 1.9][j - 1], x = t * b + j * .37, i = Math.floor(x), f = x - i; return hash(i, 7 + j) > -.25 ? -13 * forca * Math.sin(Math.PI * Math.min(1, f / .62)) ** 1.4 : 0; };
export function quadro(s) {
  const t = ((s % VOLTA) + VOLTA) % VOLTA, R = {}, poe = (id, k, v) => { (R[id] ??= {})[k] = v; }, sopro = ciclo(t, 6);
  const forca = Math.max(...DIGITA.map(([a, b]) => liga((t - a) / .3) * liga((b - t) / .3))), r = trilha(RATO, t), mm = r.map(q3), cl = q3(Math.max(0, ...CLIQUE.map(c => 1 - Math.abs(t - c) / .1)) * 4.5), kk = [ciclo(t, 11) * 3 * forca, ciclo(t, 17, .2) * 2.4 * forca].map(q3), dd = Object.fromEntries([1, 2, 3, 4].map(j => [j, q3(dedo(t, j, forca))]));
  // braços: só repassa a linha quando a mão andou
  const braço = (id, mov, dedos) => { const B = BRACO[id]; poe(id + '-a', 'd', move(B.a, mov, dedos)); poe(id + '-c', 'd', move(B.c, mov, dedos)); B.l.forEach((q, j) => poe(id + '-l' + j, 'd', move(q, mov))); for (const c of ['pele', 'az']) poe(c + '-' + id, 'patternTransform', `translate(${n2(mov[0])} ${n2(mov[1])})`); };
  const chave = { m: [mm, cl].join(), k: [kk, Object.values(dd)].join() };
  const pinta = { m: () => braço('m', mm, { i: cl }), k: () => braço('k', kk, dd) };
  // olho, cabeça e respiração
  const ol = trilha(OLHA, t), pf = Math.max(0, ...PISCA.map(x => 1 - Math.abs(t - x) / .11)), fecha = pf > .55; poe('iris', 'transform', `translate(${n2(ol[0])} ${n2(ol[1])})`); poe('olhos', 'opacity', fecha ? 0 : 1); poe('olhos', 'transform', pf > 0 && !fecha ? `translate(0 ${n2(162 * pf * .9)}) scale(1 ${n2(1 - pf * .9)})` : `translate(0 ${n2(172 * ol[1] * .05)}) scale(1 ${n2(1 - ol[1] * .05)})`); poe('fechado', 'opacity', fecha ? 1 : 0);
  const gi = trilha(GIRA, t), at = trilha(GIRA, Math.max(0, t - .25)) - gi, M = { peito: -sopro * 1.3, cabeca: [12 + trilha(OLHA, Math.max(0, t - .1))[1] * 1.6, gi + sopro * .2], rato: r, sombra: ciclo(t, 3) * .45 + ciclo(t, 5, .3) * .2, 'mecha-e': at * 1.5 + ciclo(t, 5) * .7, 'mecha-d': at * 1.5 + ciclo(t, 5, .16) * .8 };
  return { R, M, chave, pinta };
}
