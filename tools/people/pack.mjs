// 조각을 줄이고 묶어 people.js를 만든다. node pack.mjs 작업폴더 meshoptimizer경로 결과파일
import { readFileSync as R, writeFileSync } from 'node:fs';
const [, , D, MO, OUT] = process.argv; const { MeshoptSimplifier: S } = await import(MO); await S.ready; S.useExperimentalFeatures = true;
const meta = JSON.parse(R(D + '/out.json', 'utf8')), P = { m: {}, t: {} }; let tot = 0;
for (const n in meta) { const { nv, hair, j } = meta[n], ab = f => { const b = R(f); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length) }, F = new Float32Array(ab(`${D}/${n}.f32`)), U = new Uint8Array(ab(`${D}/${n}.u8`)), I = new Uint32Array(ab(`${D}/${n}.u32`));
  const body = I.slice(0, I.length - hair * 3), hr = I.slice(I.length - hair * 3), at = new Float32Array(nv * 5); for (let i = 0; i < nv; i++) for (let k = 0; k < 5; k++) at[i * 5 + k] = F[i * 8 + 3 + k];
  const red = (src, k, e) => S.simplifyWithAttributes(src, F, 8, at, 5, [.4, .4, .4, 1, 1], null, Math.floor(src.length * k / 3) * 3, e, [])[0];
  const H = n[0] == 'H', hi = red(body, H ? .68 : .6, .02), lo = red(body, H ? .16 : .17, .12), all = [hi, hr, lo], map = new Map(), idx = all.map(a => Uint16Array.from(a, v => { if (!map.has(v)) map.set(v, map.size); return map.get(v) })), m = map.size, buf = Buffer.alloc(m * 24 + (hi.length + hr.length + lo.length) * 2);
  for (const [o, i] of map) { const b = i * 24; for (let k = 0; k < 3; k++) { buf.writeInt16LE(Math.round(F[o * 8 + k] * 15000), b + k * 2); buf.writeInt8(Math.round(F[o * 8 + 3 + k] * 127), b + 8 + k) } for (let k = 0; k < 2; k++) buf.writeUInt16LE(Math.round(Math.min(1, Math.max(0, F[o * 8 + 6 + k])) * 65535), b + 12 + k * 2); for (let k = 0; k < 8; k++) buf[b + 16 + k] = U[o * 8 + k] }
  let o = m * 24; for (const a of idx) for (const v of a) { buf.writeUInt16LE(v, o); o += 2 }
  P.m[n] = { n: m, i: idx.map(a => a.length), j, d: buf.toString('base64') }; for (const s of ['', '_o']) try { P.t[n + s] = 'data:image/webp;base64,' + R(`${D}/${n}${s}.webp`).toString('base64') } catch { } tot += buf.length; console.log(n, nv, '→', m, '삼각형', I.length / 3, '→', (hi.length + hr.length) / 3, lo.length / 3, 'KB', buf.length >> 10) }
writeFileSync(OUT, `// 사람 모델: Microsoft Rocketbox Avatar Library (MIT License, Copyright (c) 2020 Microsoft). tools/people에서 만든다\nwindow.PPL=${JSON.stringify(P)};`); console.log('모양', tot >> 10, 'KB 전체', R(OUT).length >> 10, 'KB');
