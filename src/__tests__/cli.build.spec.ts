import { afterAll, beforeAll, describe, expect, it } from 'rstack/test';

import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');
const cliPath = path.join(root, 'bin/geojson-precision.js');

/**
 * Tests for the command, which runs the *built* library.
 * Skipped unless `pnpm run build` has been run first.
 */
describe.skipIf(!existsSync(path.join(root, 'dist/index.es.js')))('CLI', () => {
  let directory = '';
  let input = '';
  let output = '';

  const run = (...options: string[]) =>
    spawnSync(process.execPath, [cliPath, ...options, input, output], { encoding: 'utf8' });
  const readOutput = (): unknown => JSON.parse(readFileSync(output, 'utf8'));

  beforeAll(() => {
    directory = mkdtempSync(path.join(tmpdir(), 'geojson-precision-'));
    input = path.join(directory, 'input.json');
    output = path.join(directory, 'output.json');
    writeFileSync(
      input,
      JSON.stringify({
        type: 'MultiPoint',
        coordinates: [
          [1.23456789, 2, 3.456],
          [1.23456789, 2, 3.456]
        ]
      })
    );
  });

  afterAll(() => {
    rmSync(directory, { recursive: true, force: true });
  });

  it('uses the default precision and keeps duplicates', () => {
    expect(run().status).toBe(0);
    expect(readOutput()).toEqual({
      type: 'MultiPoint',
      coordinates: [
        [1.234568, 2, 3.46],
        [1.234568, 2, 3.46]
      ]
    });
  });

  it('applies the options', () => {
    expect(run('-p', '3', '-e', '0', '--remove-duplicates').status).toBe(0);
    expect(readOutput()).toEqual({ type: 'MultiPoint', coordinates: [[1.235, 2, 3]] });
  });

  it('does not take the input file as the value of a flag', () => {
    expect(run('--ignore-point').status).toBe(0);
    expect(readOutput()).toEqual(JSON.parse(readFileSync(input, 'utf8')));
  });

  it.each([
    [['-p', 'abc'], 'integer of 0 or more'],
    [['-p', '1'], 'extraPrecision must be lower']
  ])('fails with a message for %j', (options, message) => {
    const { status, stderr } = run(...options);

    expect(status).toBe(1);
    expect(stderr).toContain(message);
  });
});
