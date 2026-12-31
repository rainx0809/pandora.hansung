// src 폴더의 조각을 번호 순서대로 이어 붙여 index.html 하나를 만든다: node build.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const read = p => readFileSync(new URL(p, import.meta.url), 'utf8');
const parts = readdirSync(new URL('src/js/', import.meta.url)).filter(f => f.endsWith('.js')).sort();
const html = read('src/page-top.html') + parts.map(f => read('src/js/' + f)).join('') + read('src/page-bottom.html');
writeFileSync(new URL('index.html', import.meta.url), html);
console.log(`index.html ${html.length.toLocaleString()}자, 조각 ${parts.length}개`);
