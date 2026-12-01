import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { CATEGORIES } from '../src/components/ServiceCatalog/categories.mjs';

const services = JSON.parse(
  readFileSync(new URL('../src/data/project-services.json', import.meta.url)),
);

test('every service uses a known category', () => {
  const ids = new Set(CATEGORIES.map((category) => category.id));
  for (const service of services) {
    assert.ok(ids.has(service.category), `${service.id}: ${service.category}`);
  }
});

test('internal /resources detailsUrl values point at existing pages', () => {
  for (const service of services) {
    const url = service.detailsUrl;
    if (!url || !url.startsWith('/resources')) continue;
    const path = url.split('#')[0].replace(/\/$/, '');
    const base = new URL(`../docs${path}`, import.meta.url).pathname;
    assert.ok(
      existsSync(`${base}.md`) || existsSync(`${base}/index.md`),
      `${service.id}: ${url}`,
    );
  }
});
