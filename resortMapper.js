import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { liftsMapperArray } from './liftsMapperArray.js';
import { runsMapperArray } from './runsMapperArray.js';

const argv = process.argv[2];

const data = JSON.parse(argv);

const name = data[0];
const resorts = data.slice(1);

const liftsMapped = liftsMapperArray(resorts);
const runsMapped = runsMapperArray(resorts);

const resortMapped = {
  lifts: liftsMapped,
  runs: runsMapped,
};

try {
  Math.round;
  const filename = `${name}.json`;
  const path = join(process.cwd(), filename);

  const content = JSON.stringify(resortMapped, null, 2);

  await writeFile(path, content, 'utf-8');

  console.log('File saved');
} catch (error) {
  console.error(error.message);
}
