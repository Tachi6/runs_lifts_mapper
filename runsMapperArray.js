import { RUNS } from './runs.js';
import { obtainRunDistance, parseCoordinates } from './auxFunctions.js';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const runsMapper = async (resortList) => {
  let runs = [];

  resortList.forEach((resort) => {
    const filteredRuns = RUNS.filter((run) => run.properties.ski_area_names.includes(resort));

    const mappedRuns = filteredRuns.map((run) => {
      const coordinates = parseCoordinates(run.geometry.coordinates);

      return {
        id: run.properties.feature_id,
        type: 'run',
        sources: run.properties.sources,
        name: run.properties.name || '',
        ski_area_names: run.properties.ski_area_names,
        uses: run.properties.uses,
        length: obtainRunDistance(coordinates),
        grooming: run.properties.grooming ?? 'classic',
        difficulty: run.properties.difficulty ?? 'easy',
        difficulty_convention: run.properties.difficulty_convention,
        coordinates: coordinates,
      };
    });

    runs = [...runs, ...mappedRuns];
  });

  try {
    const filename = 'sellaronda_runs.json';
    const path = join(process.cwd(), filename);

    const content = JSON.stringify(runs, null, 2);

    await writeFile(path, content, 'utf-8');

    console.log('File saved');
  } catch (error) {
    console.error(error.message);
  }
};

runsMapper(['Alta Badia', 'Arabba', 'Marmolada', 'Col Rodella', 'Ciampac', 'Val Gardena']);
