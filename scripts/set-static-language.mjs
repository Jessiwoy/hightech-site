import { readFile, writeFile } from 'node:fs/promises';

const pages = [
  ['', 'pt-BR'], ['pt', 'pt-BR'], ['pt/servicos', 'pt-BR'],
  ['pt/sobre', 'pt-BR'], ['pt/contato', 'pt-BR'],
  ['en', 'en'], ['en/services', 'en'], ['en/about', 'en'], ['en/contact', 'en'],
];

for (const [route, language] of pages) {
  const file = 'dist/hightech-site/browser/' + (route ? route + '/' : '') + 'index.html';
  const html = await readFile(file, 'utf8');
  await writeFile(file, html.replace(/<html\s+lang="[^"]*"/, '<html lang="' + language + '"'));
}
