import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const PACKAGE_SCHEMAS = resolve(__dirname, '../schemas');
const ROOT_SCHEMAS = resolve(__dirname, '../../../schemas');

const read = (dir: string, file: string): unknown =>
  JSON.parse(readFileSync(resolve(dir, file), 'utf8'));

describe('the schemas published at the repository root', () => {
  it('are the schemas the package ships', () => {
    const shipped = readdirSync(PACKAGE_SCHEMAS).filter((f) => f.endsWith('.json')).sort();
    const published = readdirSync(ROOT_SCHEMAS).filter((f) => f.endsWith('.json')).sort();
    expect(published).toEqual(shipped);
    for (const file of shipped) {
      expect(read(ROOT_SCHEMAS, file)).toEqual(read(PACKAGE_SCHEMAS, file));
    }
  });
});
