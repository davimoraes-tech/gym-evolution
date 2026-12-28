// Atualiza a versão do app no sw.js. Rode antes de cada envio: node ferramentas/versao.mjs
// Sem isso, os celulares que já têm o app continuam na versão antiga.
import fs from 'fs'; import crypto from 'crypto'; import { fileURLToPath } from 'url';
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const html = fs.readFileSync('index.html', 'utf8');
const doHtml = [...html.matchAll(/(?:src|href)="([^":#]+\.(?:js|css))"/g)].map(m => m[1]);
const sw = fs.readFileSync('sw.js', 'utf8'), linha = /^const V = '([^']*)', SHELL = (\[.*?\]),/, m = linha.exec(sw);
if (!m) throw Error('Não achei a versão no começo do sw.js');
const videos = fs.readdirSync('videos').filter(f => f.endsWith('.jpg')).map(f => 'videos/' + f);
const antigos = JSON.parse(m[2]).filter(f => !f.startsWith('videos/') && (f === './' || fs.existsSync(f)));
const lista = [...new Set([...antigos, ...doHtml, ...videos])];
const h = crypto.createHash('sha256'); lista.filter(f => f !== './').forEach(f => h.update(fs.readFileSync(f)));
const v = h.digest('hex').slice(0, 10);
if (v === m[1] && JSON.stringify(lista) === m[2]) console.log('Nada mudou. Versão ' + v);
else { fs.writeFileSync('sw.js', sw.replace(linha, () => `const V = '${v}', SHELL = ${JSON.stringify(lista)},`)); console.log(`Versão ${m[1]} -> ${v}`); }
