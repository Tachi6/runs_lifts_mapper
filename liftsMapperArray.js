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

const liftsMapper = async (resortList) => {
  let lifts = [];

  resortList.forEach((resort) => {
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

    lifts = [...lifts, ...mappedLifts];
  });

  try {
    Math.round;
    const filename = 'sellaronda_lifts.json';
    const path = join(process.cwd(), filename);

    const content = JSON.stringify(lifts, null, 2);

    await writeFile(path, content, 'utf-8');

    console.log('File saved');
  } catch (error) {
    console.error(error.message);
  }
};

liftsMapper(['Alta Badia', 'Arabba', 'Marmolada', 'Col Rodella', 'Ciampac', 'Val Gardena']);
