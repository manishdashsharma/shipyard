#!/usr/bin/env node
import { chmodSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const APPS = ['server', 'client', 'app', 'marketing'];
const DATABASES = ['mongodb', 'postgres'];
const templatesDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'templates');

const usage = `Usage: node scaffold.mjs --dir <path> --name <name> --slug <slug> --description <sentence>
  [--domain example.com] [--owner github-user] [--db mongodb|postgres]
  [--apps server,client,app,marketing] [--staging]

Existing files are never overwritten.`;

const fail = (message) => {
  process.stderr.write(`${message}\n\n${usage}\n`);
  process.exit(1);
};

const readOptions = () => {
  try {
    return parseArgs({
      options: {
        dir: { type: 'string' },
        name: { type: 'string' },
        slug: { type: 'string' },
        description: { type: 'string' },
        domain: { type: 'string' },
        owner: { type: 'string', default: 'your-github-user' },
        db: { type: 'string', default: 'mongodb' },
        apps: { type: 'string', default: 'server,client,marketing' },
        staging: { type: 'boolean', default: false },
      },
    }).values;
  } catch (error) {
    return fail(error.message);
  }
};

const options = readOptions();
for (const key of ['dir', 'name', 'slug', 'description']) {
  if (!options[key]?.trim()) {
    fail(`Missing --${key}`);
  }
  if (/[\r\n]/.test(options[key])) {
    fail(`--${key} must be a single line`);
  }
}
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(options.slug)) {
  fail('--slug must be kebab-case and start with a letter');
}
if (!/^[A-Za-z0-9-]+$/.test(options.owner)) {
  fail('--owner must be a GitHub user or organization name');
}
if (!DATABASES.includes(options.db)) {
  fail(`--db must be one of: ${DATABASES.join(', ')}`);
}
const domain = (options.domain || `${options.slug}.example`).toLowerCase();
if (!/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(domain)) {
  fail('--domain must be a bare domain such as example.com');
}
const apps = options.apps.split(',').map((app) => app.trim()).filter(Boolean);
const unknownApps = apps.filter((app) => !APPS.includes(app));
if (apps.length === 0 || unknownApps.length > 0) {
  fail(`--apps accepts: ${APPS.join(', ')}`);
}

const bundleId = [...domain.split('.').reverse(), 'app']
  .map((part) => part.replace(/-/g, ''))
  .map((part) => (/^[a-z]/.test(part) ? part : `x${part}`))
  .join('.');

const values = {
  NAME: options.name.trim(),
  SLUG: options.slug,
  DESCRIPTION: options.description.trim(),
  DOMAIN: domain,
  OWNER: options.owner,
  OWNER_LOWER: options.owner.toLowerCase(),
  BUNDLE_ID: bundleId,
};

const hasIcons = apps.includes('client') || apps.includes('app');
const hosted = apps.includes('server') || apps.includes('client');
const flags = new Set(
  [...apps, ...(apps.includes('server') ? [options.db] : []), ...(hosted ? ['hosted'] : []), ...(options.staging ? ['staging'] : [])].map(
    (flag) => flag.toUpperCase(),
  ),
);

const environments = [
  { ENV: 'prod', BRANCH: 'main', SUFFIX: '' },
  ...(options.staging ? [{ ENV: 'staging', BRANCH: 'staging', SUFFIX: '-staging' }] : []),
];

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const escapers = {
  '.js': (value) => value.replace(/\\/g, '\\\\').replace(/'/g, "\\'"),
  '.json': (value) => JSON.stringify(value).slice(1, -1),
  '.html': escapeHtml,
};

const applyConditions = (content, path) => {
  let keep = true;
  let open = false;
  const lines = content.split('\n').filter((line) => {
    const condition = line.match(/^__IF_([A-Z]+)__$/);
    if (condition) {
      if (open) {
        throw new Error(`Nested condition in ${path}`);
      }
      open = true;
      keep = flags.has(condition[1]);
      return false;
    }
    if (line === '__END__') {
      open = false;
      keep = true;
      return false;
    }
    return keep;
  });
  if (open) {
    throw new Error(`Unclosed condition in ${path}`);
  }
  return lines.join('\n');
};

const render = (content, path, extraValues) => {
  const known = { ...values, ...extraValues };
  const escape = escapers[extname(path)] || ((value) => value);
  return applyConditions(content, path).replace(/__([A-Z]+(?:_[A-Z]+)*)__/g, (match, key) =>
    key in known ? escape(known[key]) : match,
  );
};

const targetName = (name) => name.replace(/^dot-/, '.').replace(/\.tmpl$/, '');

const listFiles = (from, to) =>
  readdirSync(from, { withFileTypes: true }).flatMap((entry) => {
    const source = join(from, entry.name);
    const target = join(to, targetName(entry.name));
    return entry.isDirectory() ? listFiles(source, target) : [{ source, target }];
  });

const root = resolve(options.dir);
const files = [
  ...listFiles(join(templatesDir, 'root'), root),
  ...(hasIcons ? listFiles(join(templatesDir, 'icons'), root) : []),
  ...(hosted ? listFiles(join(templatesDir, 'deploy'), root) : []),
  ...(apps.includes('server') ? listFiles(join(templatesDir, 'backup'), root) : []),
  ...apps
    .filter((app) => app !== 'server')
    .flatMap((app) => listFiles(join(templatesDir, app), join(root, app))),
]
  .filter(({ source }) => !source.endsWith('.DS_Store'))
  .flatMap(({ source, target }) =>
    target.includes('__ENV__')
      ? environments.map((environment) => ({
          source,
          target: target.replace('__ENV__', environment.ENV),
          extraValues: environment,
        }))
      : [{ source, target }],
  );

const written = [];
const skipped = [];
for (const { source, target, extraValues } of files) {
  const relative = target.slice(root.length + 1);
  if (existsSync(target)) {
    skipped.push(relative);
    continue;
  }
  const content = render(readFileSync(source, 'utf8'), target, extraValues);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
  if (target.endsWith('.sh')) {
    chmodSync(target, 0o755);
  }
  written.push(relative);
}

process.stdout.write(`${JSON.stringify({ root, apps, database: options.db, staging: options.staging, domain, bundleId, written, skipped }, null, 2)}\n`);
