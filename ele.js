// Dá movimento ao Eloi sentado à mesa (abertura e tela de espera): troca a imagem parada (ele-mesa.svg) pelo mesmo desenho em camadas. Guarda-sol, camiseta, rosto e mesa são pintados uma vez e só deslizam;
// os braços só são repassados quando a mão anda. O desenho é de desenho/ele.mjs; o contorno dos braços e os tempos, de ele-corpo.js.
import { quadro } from './ele-corpo.js';
const im = document.querySelector('.cena .ele'), NS = 'http://www.w3.org/2000/svg';
if (im && !matchMedia('(prefers-reduced-motion:reduce)').matches) (async () => {
  const s = new DOMParser().parseFromString(await (await fetch(im.src)).text(), 'image/svg+xml').documentElement; if (s.nodeName !== 'svg') return;
  const $ = id => s.querySelector('#ev-' + id), VB = s.getAttribute('viewBox').split(' ').map(Number), cx = document.createElement('div'); cx.className = im.className; cx.setAttribute('role', 'img'); cx.setAttribute('aria-label', im.alt); cx.style.cssText = im.getAttribute('style') + `;aspect-ratio:${VB[2]}/${VB[3]};visibility:hidden`;
  const folha = (pai, ...g) => { const v = document.createElementNS(NS, 'svg'); v.setAttribute('viewBox', VB.join(' ')); v.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;overflow:visible'; v.setAttribute('aria-hidden', 'true'); g.forEach(x => v.append(x)); pai.append(v); return v; };
  const def = folha(cx, s.querySelector('defs')); def.style.width = def.style.height = '0';
  const rosto = document.createElement('div'); rosto.style.cssText = 'position:absolute;inset:0'; $('cab').removeAttribute('transform');
  const C = { sombra: folha(cx, $('sombra')), peito: folha(cx, $('peito')), fixo: folha(cx, $('fixo')), k: folha(cx, $('k')), rato: folha(cx, $('rato')), m: folha(cx, $('m')), mangas: folha(cx, $('mangas')) }; cx.append(rosto);
  Object.assign(C, { cabeca: folha(rosto, $('cabeca')), olhos: folha(rosto, $('olhos'), $('fechado')), 'mecha-e': folha(rosto, $('mecha-e')), 'mecha-d': folha(rosto, $('mecha-d')), frente: folha(cx, $('frente')) });
  im.after(cx);
  // cada camada fica do tamanho do seu desenho, para ocupar pouca memória
  const Q = {}, pc = (v, i) => v / VB[i] * 100 + '%'; for (const k in C) { const v = C[k], b = v.getBBox(), m = k === 'm' || k === 'k' ? 26 : 8, q = Q[k] = [b.x - m, b.y - m, b.width + 2 * m, b.height + 2 * m]; v.setAttribute('viewBox', q.join(' ')); Object.assign(v.style, { left: pc(q[0] - VB[0], 2), top: pc(q[1] - VB[1], 3), width: pc(q[2], 2), height: pc(q[3], 3) }); }
  const eixo = (n, q, x, y) => { n.style.transformOrigin = `${(x - q[0]) / q[2] * 100}% ${(y - q[1]) / q[3] * 100}%`; }; eixo(rosto, VB, 272, 312); eixo(C['mecha-e'], Q['mecha-e'], 184, 130); eixo(C['mecha-d'], Q['mecha-d'], 370, 130); eixo(C.sombra, Q.sombra, 560, 880);
  for (const n of [C.sombra, C.peito, C.rato, C.mangas, C.cabeca, C['mecha-e'], C['mecha-d'], rosto, C.frente, C.fixo]) n.style.willChange = 'transform';
  const E = {}, V = {}, W = {}; for (const n of cx.querySelectorAll('[id^="ev-"]')) E[n.id.slice(3)] = n;
  const f = v => v.toFixed(3), tr = (n, q, x, y, fim = '') => { const v = `translate(${f(x / q[2] * 100)}%,${f(y / q[3] * 100)}%)${fim}`; if (n._t !== v) n.style.transform = n._t = v; };
  const pinta = t => { const { R, M, chave, pinta: P } = quadro(t); for (const k in chave) if (W[k] !== chave[k]) { W[k] = chave[k]; P[k](); }
    for (const id in R) for (const k in R[id]) { const v = R[id][k], c = id + k; if (V[c] !== v) E[id]?.setAttribute(k, V[c] = v); }
    tr(C.peito, Q.peito, 0, M.peito); tr(C.mangas, Q.mangas, 0, M.peito); tr(rosto, VB, 0, M.peito + M.cabeca[0], ` rotate(${f(M.cabeca[1])}deg)`); tr(C.rato, Q.rato, ...M.rato); for (const k of ['mecha-e', 'mecha-d', 'sombra']) tr(C[k], Q[k], 0, 0, ` rotate(${f(M[k])}deg)`); };
  pinta(0); requestAnimationFrame(() => requestAnimationFrame(() => { cx.style.visibility = ''; im.remove(); })); // só tira a imagem quando as camadas já estão pintadas
  let t = 0, a = 0, vis = true, id = 0; const anda = h => { id = requestAnimationFrame(anda); const d = h - a; if (d < 15) return; t += Math.min(60, d) / 1000; a = h; pinta(t); }, liga = () => { cancelAnimationFrame(id); a = performance.now(); if (vis && !document.hidden) id = requestAnimationFrame(anda); };
  new IntersectionObserver(e => { vis = e.at(-1).isIntersecting; liga(); }).observe(cx); document.addEventListener('visibilitychange', liga);
  window.eleEm = x => { cancelAnimationFrame(id); pinta(t = x); }; // para conferir quadro a quadro
})();
