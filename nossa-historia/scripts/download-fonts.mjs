import { mkdir, writeFile } from 'node:fs/promises';

const fontsDirectory = new URL('../public/fonts/', import.meta.url);
const licenseDirectory = new URL('../licenses/', import.meta.url);
const stylesheetUrl = 'https://fonts.googleapis.com/css2?family=Caveat:wght@400&family=DM+Sans:wght@400;500;600&family=DM+Serif+Display:ital@0;1&display=swap';

const response = await fetch(stylesheetUrl);
if (!response.ok) throw new Error(`Fonts: HTTP ${response.status}`);

let stylesheet = await response.text();
const fontUrls = new Set(
  Array.from(stylesheet.matchAll(/url\((https:[^)]+)\)/g), match => match[1]),
);

await mkdir(fontsDirectory, { recursive: true });
for (const [index, fontUrl] of [...fontUrls].entries()) {
  const font = await fetch(fontUrl);
  if (!font.ok) throw new Error(`Font ${index}: HTTP ${font.status}`);

  const extension = new URL(fontUrl).pathname.endsWith('.woff2') ? 'woff2' : 'ttf';
  const filename = `font-${index}.${extension}`;
  const contents = new Uint8Array(await font.arrayBuffer());
  await writeFile(new URL(filename, fontsDirectory), contents);
  stylesheet = stylesheet.replaceAll(fontUrl, `./${filename}`);
}

await writeFile(new URL('fonts.css', fontsDirectory), stylesheet);
await mkdir(licenseDirectory, { recursive: true });

for (const family of ['caveat', 'dmsans', 'dmserifdisplay']) {
  const license = await fetch(`https://raw.githubusercontent.com/google/fonts/main/ofl/${family}/OFL.txt`);
  if (!license.ok) throw new Error(`License ${family}: HTTP ${license.status}`);

  await writeFile(new URL(`${family}-OFL.txt`, licenseDirectory), await license.text());
}

console.log(`${fontUrls.size} fontes locais prontas.`);
