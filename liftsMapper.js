import { LIFTS } from './lifts.js';
import {
  obtainDuration,
  obtainLiftType,
  obtainLiftName,
  obtainTransitionTime,
  parseCoordinates,
  obtainDistance,
} from './auxFunctions.js';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const liftsMapper = async (resort) => {
  const filteredLifts = LIFTS.filter((lift) => lift.properties.ski_area_names.includes(resort));

  const mappedLifts = filteredLifts.map((lift) => {
    const coordinates = parseCoordinates(lift.geometry.coordinates);
    const liftType = obtainLiftType(lift.properties.lift_type, lift.properties.occupancy);

    return {
      id: lift.properties.feature_id,
      type: 'lift',
      sources: lift.properties.sources,
      name: obtainLiftName(lift.properties.name, liftType),
      ski_area_names: lift.properties.ski_area_names,
      lift_type: liftType,
      length: obtainDistance(coordinates),
      duration: lift.properties.duration || obtainDuration(coordinates, liftType),
      transitionTime: obtainTransitionTime(liftType),
      coordinates: coordinates,
    };
  });

  try {
    Math.round;
    const filename = `${resort.toLowerCase().replaceAll(' ', '_')}_lifts.json`;
    const path = join(process.cwd(), filename);

    const content = JSON.stringify(mappedLifts, null, 2);

    await writeFile(path, content, 'utf-8');

    console.log('File saved');
  } catch (error) {
    console.error(error.message);
  }
};

// Remove routes (index 0 and 1) and join word
const words = process.argv;
words.splice(0, 2);

liftsMapper(words.join(' '));
