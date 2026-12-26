#!/usr/bin/env node

import { readFile, writeFile } from 'node:fs/promises';

import { Command, InvalidArgumentError } from 'commander';

import { Meta, parse } from 'geojson-precision-ts';

/**
 * Parse a number of decimal places.
 *
 * @param {string} value - Command line value
 * @returns {number} Decimal places
 */
const parsePlaces = value => {
  if (!/^\d+$/.test(value)) {
    throw new InvalidArgumentError('Specify an integer of 0 or more.');
  }
  return Number(value);
};

const program = new Command();

program
  .name('geojson-precision')
  .description('Remove meaningless precision from GeoJSON.')
  .version(Meta.version)
  .argument('<input>', 'Input GeoJSON file')
  .argument('<output>', 'Output GeoJSON file')
  .option('-p, --precision <places>', 'Decimal places of X and Y', parsePlaces, 6)
  .option(
    '-e, --extras-precision <places>',
    'Decimal places of extra coordinates beyond X and Y, such as Z',
    parsePlaces,
    2
  )
  .option('--ignore-point', 'Ignore Points', false)
  .option('--ignore-line-string', 'Ignore LineStrings', false)
  .option('--ignore-polygon', 'Ignore Polygons', false)
  .option('--remove-duplicates', 'Remove consecutive duplicate points', false)
  .action(async (input, output, { precision, extrasPrecision, ...options }) => {
    const geojson = JSON.parse(await readFile(input, 'utf8'));
    await writeFile(output, JSON.stringify(parse(geojson, precision, extrasPrecision, options)));
  });

try {
  await program.parseAsync();
} catch (error) {
  program.error(`error: ${error instanceof Error ? error.message : String(error)}`);
}
