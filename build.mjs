// src 폴더의 조각을 번호 순서대로 이어 붙여 index.html 하나를 만든다: node build.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const read = p => readFileSync(new URL(p, import.meta.url), 'utf8');
const parts = readdirSync(new URL('src/js/', import.meta.url)).filter(f => f.endsWith('.js')).sort();
// 로고와 아이콘은 그림 주소로 바꿔 페이지 안에 넣는다
const uri = f => 'data:image/svg+xml,' + encodeURIComponent(read(f)).replace(/%20/g, ' ').replace(/%3D/g, '=').replace(/%2F/g, '/').replace(/%3A/g, ':');
const html = read('src/page-top.html').replace(/@ART:(\w+)@/g, (_, n) => 'data:image/webp;base64,' + readFileSync(new URL(`src/art/${n}.webp`, import.meta.url)).toString('base64')).replaceAll('@LOGO@', () => uri('logo.svg')).replaceAll('@WORD@', () => uri('word.svg')).replaceAll('@ICON@', () => uri('icon.svg')) + parts.map(f => read('src/js/' + f)).join('') + read('src/page-bottom.html');
// BAKE=1: 대학교 길 자료를 다시 굽는 판 (tools/uni/bake-roads.mjs)
const bake = process.env.BAKE && html.replace(/.*\/\*@bake\*\/\n/, () => read('tools/uni/roads-bake.js'));
writeFileSync(new URL(bake ? 'bake.html' : 'index.html', import.meta.url), bake || html);
console.log(`index.html ${html.length.toLocaleString()}자, 조각 ${parts.length}개`);
