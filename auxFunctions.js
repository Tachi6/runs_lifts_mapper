import { LIFTS_IN_NAMES } from './liftsInNames.js';
import { LIFTS_INFO } from './liftsInfo.js';

// Average radius of the Earth in kilometers
const R_METERS = 6371000;

// Convert degrees to radians
const degreesToRadians = (degrees) => degrees * (Math.PI / 180);

const distanceHaversine = (point1, point2) => {
  // Convert to radians
  const radiuslatitudePoint1 = degreesToRadians(point1[0]);
  const radiuslatitudePoint2 = degreesToRadians(point2[0]);
  const latitudeDiference = degreesToRadians(point2[0] - point1[0]);
  const longitudeDiference = degreesToRadians(point2[1] - point1[1]);

  // Haversine Formule (part a)
  const a =
    Math.sin(latitudeDiference / 2) * Math.sin(latitudeDiference / 2) +
    Math.cos(radiuslatitudePoint1) *
      Math.cos(radiuslatitudePoint2) *
      Math.sin(longitudeDiference / 2) *
      Math.sin(longitudeDiference / 2);

  // Haversine Formule (part c)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  const horitzontalDistance = R_METERS * c;
  const verticalDistance = point2[2] - point1[2];

  // Height correction
  const distance3D = Math.sqrt(Math.pow(horitzontalDistance, 2) + Math.pow(verticalDistance, 2));

  return distance3D;
};

export const obtainDistance = (points) => {
  const result = points.reduce((acc, curr, i) => {
    if (i === 0) return acc;

    const distance = distanceHaversine(points[i - 1], curr);

    return acc + distance;
  }, 0);

  return Math.round(result);
};

export const obtainRunDistance = (points) => {
  const pointsDistance = obtainDistance(points);
  const straightDistance = distanceHaversine(points[0], points.at(-1));

  // Validate distance if points are near
  if (straightDistance < 10) {
    return Math.round(pointsDistance * 1.02);
  }

  const sinuosity = pointsDistance / straightDistance;

  return Math.round(pointsDistance * Math.min(1.1, 1 + sinuosity * 0.02));
};

export const obtainLiftName = (name, liftType) => {
  if (!name) return 'Desconocido';

  const nameSplitted = name.split(' ');

  if (LIFTS_IN_NAMES.includes(nameSplitted[0])) {
    nameSplitted.shift();
  }
  nameSplitted.unshift(LIFTS_INFO[liftType].abbreviation);

  return nameSplitted.join(' ');
};

export const parseCoordinates = (coordinates) =>
  coordinates.map((coord) => [coord[1], coord[0], coord[2]]);

export const obtainLiftType = (liftType, occupancy) =>
  liftType === 'chair_lift' && occupancy >= 4 ? 'chair_lift_detachable' : liftType;

export const obtainDuration = (coordinates, liftType) =>
  Math.round(obtainDistance(coordinates) / LIFTS_INFO[liftType].speed);

export const obtainTransitionTime = (liftType) =>
  LIFTS_INFO[liftType].wait + LIFTS_INFO[liftType].prepare;

export const obtainElevation = (coordinates) =>
  Math.round(Math.abs(coordinates[0][2] - coordinates.at(-1)[2]) * 100) / 100;
