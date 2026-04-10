import { RUNS } from './runs.js';
import { obtainRunDistance, parseCoordinates, obtainElevation } from './auxFunctions.js';

export const runsMapperArray = (resortList) => {
  let runs = [];

  resortList.forEach((resort) => {
    const filteredRuns = RUNS.filter((run) => {
      if (!run.properties.ski_area_names.includes(resort)) return false;

      const isDuplicated = runs.some((addedRun) => addedRun.id === run.properties.feature_id);

      return !isDuplicated;
    });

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
        elevation: obtainElevation(coordinates),
        grooming: run.properties.grooming ?? 'classic',
        difficulty: run.properties.difficulty ?? 'easy',
        difficulty_convention: run.properties.difficulty_convention,
        coordinates: coordinates,
      };
    });

    runs = [...runs, ...mappedRuns];
  });

  return runs;
};
