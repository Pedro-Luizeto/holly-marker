import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { books } from '../public/books.js';

await mkdir('dist', { recursive: true });
await cp('public', 'dist', { recursive: true });
const read = path => readFile(path, 'utf8');
const html = await read('public/index.html');
const css = await read('public/style.css');
const art = await readFile('public/landscape.svg');
const inlineCss = css.replaceAll('./landscape.svg', 'data:image/svg+xml;base64,' + art.toString('base64'));
const styled = html.replace('<link rel="stylesheet" href="./style.css">', '<style>' + inlineCss + '</style>');
await writeFile('dist/index.html', styled);

const modules = ['books', 'quiz', 'legal', 'glossary', 'app'];
const code = (await Promise.all(modules.map(name => read('public/' + name + '.js'))))
  .map(source => source.replace(/^import .*;\s*$/gm, '').replace(/^export /gm, ''))
  .join('\n');
const bible = await Promise.all(books.map(async book => JSON.parse(await read('public/text/' + book.id + '.json'))));
const json = JSON.stringify(bible).replaceAll('<', '\\u003c');
const script = '<script>window.__BIBLE__=' + json + ';</script><script type="module">' + code.replaceAll('</script', '<\\/script') + '</script>';
const standalone = styled.replace('<script type="module" src="./app.js"></script>', () => script);
await writeFile('Holy Marker.html', standalone);
console.log('Build criado em dist/ e edição independente em Holy Marker.html.');
