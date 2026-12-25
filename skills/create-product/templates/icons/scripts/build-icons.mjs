import { existsSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';

const API_URL = 'https://api.iconify.design/solar.json';
const STYLES = ['linear', 'bold'];
const TARGETS = ['client', 'app']
  .map((app) => new URL(`../${app}/src/components/icons/`, import.meta.url))
  .filter((directory) => existsSync(directory));
const NAMES = `add alt-arrow-down alt-arrow-left alt-arrow-right arrow-left arrow-right bell box calendar
camera chart-2 chat-round-dots check check-circle clock-circle close cloud-off danger-triangle devices
document-text download-minimalistic eye eye-closed heart home-2 info-circle letter lock-password logout-2
magnifer map-point menu-dots minus moon pen phone refresh settings share shield-check smartphone star sun-2
tag trash-bin-trash upload-minimalistic user-rounded users-group-rounded wallet`.split(/\s+/);

const TAG_PATTERN = /<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>/g;
const ATTRIBUTE_PATTERN = /([a-zA-Z-]+)="([^"]*)"/g;

const camelCase = (name) => name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());

const readAttributes = (source) =>
  Object.fromEntries(
    [...source.matchAll(ATTRIBUTE_PATTERN)].map(([, name, value]) => [camelCase(name), value]),
  );

const parseBody = (body) => {
  const root = [];
  const stack = [root];
  for (const [, closing, tag, attributes, selfClosing] of body.matchAll(TAG_PATTERN)) {
    if (closing) {
      stack.pop();
    } else {
      const node = { tag, props: readAttributes(attributes), children: [] };
      stack.at(-1).push(node);
      if (!selfClosing) {
        stack.push(node.children);
      }
    }
  }
  return root;
};

const query = NAMES.flatMap((name) => STYLES.map((style) => `${name}-${style}`)).join(',');
const response = await fetch(`${API_URL}?icons=${query}`);
if (!response.ok) {
  throw new Error(`Iconify answered ${response.status}`);
}
const { icons, aliases = {} } = await response.json();

const bodyOf = (key) => (icons[key] || icons[aliases[key]?.parent])?.body;

const output = Object.fromEntries(
  NAMES.map((name) => {
    const linear = bodyOf(`${name}-linear`);
    if (!linear) {
      throw new Error(`Solar has no linear icon called ${name}`);
    }
    const bold = bodyOf(`${name}-bold`);
    return [name, { linear: parseBody(linear), ...(bold && { bold: parseBody(bold) }) }];
  }),
);

await Promise.all(
  TARGETS.map((directory) =>
    writeFile(new URL('solar.json', directory), `${JSON.stringify(output)}\n`),
  ),
);
process.stdout.write(`${NAMES.length} icons written to ${TARGETS.length} app(s)\n`);
