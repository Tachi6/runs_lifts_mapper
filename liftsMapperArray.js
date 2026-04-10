import { LIFTS } from './lifts.js';
import {
  obtainDuration,
  obtainLiftType,
  obtainLiftName,
  obtainTransitionTime,
  parseCoordinates,
  obtainDistance,
  obtainElevation,
} from './auxFunctions.js';

export const liftsMapperArray = (resortList) => {
  let lifts = [];

  resortList.forEach((resort) => {
    const filteredLifts = LIFTS.filter((lift) => {
      if (!lift.properties.ski_area_names.includes(resort)) return false;

      const isDuplicated = lifts.some((addedLift) => addedLift.id === lift.properties.feature_id);

      return !isDuplicated;
    });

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
        elevation: obtainElevation(coordinates),
        duration: lift.properties.duration || obtainDuration(coordinates, liftType),
        transitionTime: obtainTransitionTime(liftType),
        coordinates: coordinates,
      };
    });

    lifts = [...lifts, ...mappedLifts];
  });

  return lifts;
};
