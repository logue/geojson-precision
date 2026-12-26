import { collectShapes, type Shapes } from './geojson';

import type { GeoJSON, Position } from 'geojson';

const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';
const WIDTH = 480;
const HEIGHT = 280;
const PADDING = 24;

type Project = (position: Position) => string;

const allPositions = ({ points, lines, polygons }: Shapes): Position[] => [
  ...points,
  ...lines.flat(),
  ...polygons.flat().flat()
];

/** Fits the positions into the view box, keeping the aspect ratio. North is up. */
function createProjection(positions: Position[]): Project {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [x = 0, y = 0] of positions) {
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  }
  const scale = Math.min(
    (WIDTH - PADDING * 2) / (maxX - minX || Number.EPSILON),
    (HEIGHT - PADDING * 2) / (maxY - minY || Number.EPSILON)
  );
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;

  return ([x = 0, y = 0]) => {
    const px = WIDTH / 2 + (x - centerX) * scale;
    const py = HEIGHT / 2 - (y - centerY) * scale;
    return `${px.toFixed(2)} ${py.toFixed(2)}`;
  };
}

function createPath(className: string, d: string): SVGPathElement {
  const path = document.createElementNS(SVG_NAMESPACE, 'path');
  path.setAttribute('class', className);
  path.setAttribute('d', d);
  return path;
}

function draw(shapes: Shapes, project: Project, name: string): SVGGElement {
  const group = document.createElementNS(SVG_NAMESPACE, 'g');
  group.setAttribute('class', `preview-${name}`);

  const line = (positions: Position[]): string =>
    positions.length > 0 ? `M${positions.map(position => project(position)).join('L')}` : '';

  group.append(
    createPath(
      'preview-area',
      shapes.polygons
        .flat()
        .map(ring => `${line(ring)}Z`)
        .join('')
    ),
    createPath('preview-line', shapes.lines.map(positions => line(positions)).join('')),
    // Zero-length segments with round caps are drawn as dots.
    createPath('preview-point', shapes.points.map(position => `M${project(position)}h0`).join(''))
  );
  return group;
}

/** Draws the data before and after rounding on the same scale. */
export function renderPreview(svg: SVGSVGElement, before: GeoJSON, after: GeoJSON): void {
  const beforeShapes = collectShapes(before);
  const afterShapes = collectShapes(after);
  const positions = [...allPositions(beforeShapes), ...allPositions(afterShapes)];

  svg.setAttribute('viewBox', `0 0 ${WIDTH.toString()} ${HEIGHT.toString()}`);
  if (positions.length === 0) {
    svg.replaceChildren();
    return;
  }

  const project = createProjection(positions);
  svg.replaceChildren(draw(beforeShapes, project, 'before'), draw(afterShapes, project, 'after'));
}
