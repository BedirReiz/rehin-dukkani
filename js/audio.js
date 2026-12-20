/* Sesler ve müzik: hepsi tarayıcıda üretilir, ses dosyası yoktur. */
(function (kok) {
'use strict';
let x = null, ana, muz, sonraki = 0, vur = 0; const Z = { ses: 1, muzik: 1 };
const ac = () => { if (x) { if (x.state === 'suspended') x.resume().catch(() => {}); return x; } try { x = new (kok.AudioContext || kok.webkitAudioContext)(); ana = x.createGain(); ana.gain.value = .5; ana.connect(x.destination); muz = x.createGain(); muz.gain.value = .16; muz.connect(x.destination); } catch (e) { x = null; } return x; };
const nota = (f, t, s, g, tip, hed, kay) => { const o = x.createOscillator(), v = x.createGain(); o.type = tip || 'sine'; o.frequency.setValueAtTime(f, t); if (kay) o.frequency.exponentialRampToValueAtTime(kay, t + s); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .008); v.gain.exponentialRampToValueAtTime(.0001, t + s); o.connect(v).connect(hed || ana); o.start(t); o.stop(t + s + .02); };
const hisir = (t, s, g, fr, tip) => { const n = x.createBufferSource(), b = x.createBuffer(1, Math.max(1, x.sampleRate * s), x.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); n.buffer = b; const f = x.createBiquadFilter(), v = x.createGain(); f.type = tip || 'bandpass'; f.frequency.value = fr; v.gain.value = g; n.connect(f).connect(v).connect(ana); n.start(t); };
const S = {
  tik: t => hisir(t, .03, .25, 2600), zil: t => { nota(2093, t, 1.1, .2); nota(3136, t + .01, .8, .1); nota(2637, t + .16, 1, .16); }, para: t => { [1568, 2093, 2637, 3136].forEach((f, i) => nota(f, t + i * .055, .28, .13, 'triangle')); hisir(t, .12, .12, 6000); },
  kagit: t => { hisir(t, .12, .3, 3200); hisir(t + .09, .1, .2, 4200); }, bul: t => { nota(880, t, .14, .14, 'triangle'); nota(1319, t + .08, .3, .14, 'triangle'); }, kotu: t => { nota(220, t, .3, .2, 'triangle', null, 150); nota(165, t + .14, .4, .2, 'triangle', null, 110); },
  cekic: t => { for (const d of [0, .22]) { hisir(t + d, .07, .9, 700); nota(150, t + d, .12, .5, 'sine', null, 70); } }, nadir: t => { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => nota(f, t + i * .085, 1.1, .12, 'triangle')); }, sandik: t => { nota(90, t, .35, .25, 'sawtooth', null, 160); hisir(t + .2, .16, .5, 900); },
  cihaz: t => { for (let i = 0; i < 5; i++) nota(600 + i * 130, t + i * .12, .08, .07, 'square'); }, basari: t => { [784, 988, 1175, 1568].forEach((f, i) => nota(f, t + i * .11, .5, .13, 'triangle')); }, gun: t => { nota(392, t, .9, .14); nota(523, t + .25, .9, .14); nota(659, t + .5, 1.4, .14); }
};
Z.cal = k => { if (!Z.ses || !ac() || !S[k]) return; try { S[k](x.currentTime + .01); } catch (e) { } };
/* Sakin, üretilen müzik: yavaş akorlar ve seyrek melodi */
const AK = [[220, 277.2, 329.6, 415.3], [196, 246.9, 293.7, 370], [174.6, 220, 261.6, 329.6], [164.8, 207.7, 246.9, 293.7], [146.8, 174.6, 220, 261.6], [164.8, 207.7, 246.9, 329.6]], ME = [440, 493.9, 523.3, 587.3, 659.3, 784, 880];
Z.dongu = gizli => { if (!x || gizli || !Z.muzik || x.state !== 'running') return; while (sonraki < x.currentTime + .6) { const t = Math.max(sonraki, x.currentTime + .05), a = AK[Math.floor(vur / 8) % 6]; if (vur % 8 === 0) { nota(a[0] / 2, t, 2.4, .5, 'sine', muz); a.forEach((f, i) => nota(f, t + i * .05, 3, .13, 'triangle', muz)); } if (vur % 8 === 4) { nota(a[0] / 2 * 1.5, t, 1.6, .34, 'sine', muz); a.slice(1).forEach(f => nota(f, t, 1.6, .07, 'triangle', muz)); } if (Math.random() < .26) nota(ME[Math.floor(Math.random() * 7)], t + (vur % 2 ? .06 : 0), .9, .13, 'triangle', muz); vur++; sonraki = t + .42; } };
Z.uyan = ac; Z.sus = () => { if (x && x.state === 'running') x.suspend().catch(() => {}); };
kok.Z = Z;
})(window);
