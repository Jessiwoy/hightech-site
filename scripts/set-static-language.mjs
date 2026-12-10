import { readFile, writeFile } from 'node:fs/promises';

const pageLocales = [
  ['dist/hightech-site/browser/pt/index.html', 'pt-BR'],
  ['dist/hightech-site/browser/en/index.html', 'en'],
];

for (const [filePath, language] of pageLocales) {
  const html = await readFile(filePath, 'utf8');
  const localizedHtml = html.replace(/<html\s+lang="[^"]*"/, `<html lang="${language}"`);
  await writeFile(filePath, localizedHtml);
}
