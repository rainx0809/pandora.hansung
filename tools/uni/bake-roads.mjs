// 대학교 안 찻길 자료를 다시 만든다: node tools/uni/bake-roads.mjs  (playwright 필요, 1~3분)
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { writeFileSync, rmSync, existsSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = new URL('../../', import.meta.url), out = new URL('src/js/03f-uni-roads.js', R);
if (!existsSync(out)) writeFileSync(out, 'const UNR={};\n');
execSync('node build.mjs', { cwd: R, env: { ...process.env, BAKE: '1' } });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 300, height: 200 } });
p.on('pageerror', e => console.log(e.message));
await p.addInitScript('window.NOINTRO=1');
if (process.env.THREE) await p.route('**/three.min.js', r => r.fulfill({ path: process.env.THREE }));
await p.goto(new URL('bake.html', R).href, { timeout: 90000 });
await p.waitForFunction(() => window.game, null, { timeout: 400000 });
const B = await p.evaluate(() => { window.requestAnimationFrame = () => 0; return BAKED });
await b.close(); rmSync(new URL('bake.html', R));
// 거의 곧은 점은 뺀다
const thin = q => { if (q.length < 3) return q; const [a, e] = [q[0], q.at(-1)], l = Math.hypot(e[0] - a[0], e[1] - a[1]) || 1; let m = 0, k = 0; q.forEach((p, i) => { const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (e[0] - a[0]) + (p[1] - a[1]) * (e[1] - a[1])) / l / l)), d = Math.hypot(p[0] - a[0] - (e[0] - a[0]) * t, p[1] - a[1] - (e[1] - a[1]) * t); if (d > m) { m = d; k = i } }); return m < .25 ? [a, e] : [...thin(q.slice(0, k + 1)).slice(0, -1), ...thin(q.slice(k))] };
let n = 0; for (const id in B) B[id] = B[id].map(([c, q]) => { const t = thin(q).map(p => p.map(v => +v.toFixed(1))); n += t.length; return [c, t] });
writeFileSync(out, '/* 대학교 안 찻길: 건물을 비켜 차가 지나갈 폭이 남게 다듬고 큰길까지 이은 것. tools/uni/bake-roads.mjs가 만든 파일이니 손으로 고치지 않는다\n   학교: [[등급, [[x,z],...]],...] (1은 차가 못 들어가는 걷는 길) */\nconst UNR=' + JSON.stringify(B) + ';\n');
console.log(Object.keys(B).length, '곳', n, '점');
