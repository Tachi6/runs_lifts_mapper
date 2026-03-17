import { RUNS } from './_runs.js';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const extractor = async () => {
  const result = RUNS.reduce((acc, curr) => {
    acc[curr.properties.grooming] = (acc[curr.properties.grooming] || 0) + 1;

    return acc;
  }, {});

  try {
    const filename = 'extractor_lifts.json';
    const path = join(process.cwd(), filename);

    const content = JSON.stringify(result, null, 2);

    await writeFile(path, content, 'utf-8');

    console.log('File saved');
  } catch (error) {
    console.error(error.message);
  }
};

extractor();
