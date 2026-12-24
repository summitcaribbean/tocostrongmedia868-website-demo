export type Iris = { x: number; y: number; r: number; rot: number };
export type Blade = { image: HTMLImageElement | null; focus: readonly [number, number]; fill: string };
type Point = readonly [number, number];

export const BLADES = 8;

/** The eight regions between an iris opening and infinity. Each blade edge runs on from the edge of the opening, as in the badge. */
function regions({ x, y, r, rot }: Iris, reach: number): Point[][] {
  const outer = Math.max(r, 0.01) / Math.cos(Math.PI / BLADES);
  const corner = (index: number): Point => {
    const angle = rot + (index * Math.PI * 2) / BLADES;
    return [x + outer * Math.cos(angle), y + outer * Math.sin(angle)];
  };
  const along = (index: number): Point => {
    const angle = rot + ((index + 0.5) * Math.PI * 2) / BLADES + Math.PI / 2;
    return [Math.cos(angle) * reach, Math.sin(angle) * reach];
  };
  return Array.from({ length: BLADES }, (_, index) => {
    const from = corner(index), to = corner(index + 1), before = along(index - 1), after = along(index);
    return [from, to, [to[0] + after[0], to[1] + after[1]], [from[0] + before[0], from[1] + before[1]]];
  });
}

/** Clips a polygon to the viewport and returns the bounds of what is left. */
function visibleBounds(polygon: Point[], width: number, height: number) {
  let points = polygon;
  const sides: ((point: Point) => number)[] = [([px]) => px, ([px]) => width - px, ([, py]) => py, ([, py]) => height - py];
  for (const inside of sides) {
    const next: Point[] = [];
    points.forEach((point, index) => {
      const previous = points[(index + points.length - 1) % points.length];
      const a = inside(previous), b = inside(point);
      if ((a < 0) !== (b < 0)) {
        const t = a / (a - b);
        next.push([previous[0] + (point[0] - previous[0]) * t, previous[1] + (point[1] - previous[1]) * t]);
      }
      if (b >= 0) next.push(point);
    });
    points = next;
    if (!points.length) return null;
  }
  const xs = points.map(([px]) => px), ys = points.map(([, py]) => py);
  const left = Math.min(...xs), top = Math.min(...ys);
  return { left, top, width: Math.max(...xs) - left, height: Math.max(...ys) - top };
}

export type Placement = { left: number; top: number; width: number; height: number } | null;

/** Lays each photograph into its blade once, at rest, so pictures move rigidly with the blades while the iris works. */
export function placeBlades(rest: Iris, blades: Blade[], width: number, height: number): Placement[] {
  const reach = (width + height) * 2;
  const closed = regions({ ...rest, r: 0 }, reach);
  // Room for the pointer drift and for each photograph's own framing.
  const spare = Math.max(18, width * 0.045);
  return regions(rest, reach).map((polygon, index) => {
    const bounds = visibleBounds(polygon, width, height);
    const swung = visibleBounds(closed[index], width, height);
    const { image, focus } = blades[index];
    if (!bounds || !swung || !image) return null;
    // Large enough to fill the blade both at rest and swung in to the centre.
    const left = Math.min(bounds.left, swung.left) - spare, top = Math.min(bounds.top, swung.top) - spare;
    const shut = { left, top, width: Math.max(bounds.left + bounds.width, swung.left + swung.width) + spare - left,
      height: Math.max(bounds.top + bounds.height, swung.top + swung.height) + spare - top };
    const scale = Math.max(shut.width / image.naturalWidth, shut.height / image.naturalHeight);
    const w = image.naturalWidth * scale, h = image.naturalHeight * scale;
    const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
    return {
      width: w, height: h,
      left: clamp(bounds.left + bounds.width / 2 - w * focus[0], shut.left + shut.width - w, shut.left),
      top: clamp(bounds.top + bounds.height * 0.45 - h * focus[1], shut.top + shut.height - h, shut.top),
    };
  });
}

export function drawIris(context: CanvasRenderingContext2D, now: Iris, rest: Iris, blades: Blade[], places: Placement[],
  width: number, height: number, shift: Point, look: { stroke?: string; line?: number; flat?: boolean } = {}) {
  context.clearRect(0, 0, width, height);
  if (now.r > Math.hypot(width, height)) return;
  const line = look.line ?? Math.max(3, Math.min(7, width / 260));
  regions(now, (width + height) * 2).forEach((polygon, index) => {
    const [from, to, after, before] = polygon;
    context.save();
    context.beginPath();
    polygon.forEach(([px, py], corner) => (corner ? context.lineTo(px, py) : context.moveTo(px, py)));
    context.closePath();
    context.clip();
    context.fillStyle = blades[index].fill;
    context.fillRect(0, 0, width, height);
    const place = places[index];
    const image = blades[index].image;
    if (place && image) {
      context.translate(now.x, now.y);
      context.rotate((now.rot - rest.rot) * 0.2);
      context.translate(-rest.x + shift[0], -rest.y + shift[1]);
      context.drawImage(image, place.left, place.top, place.width, place.height);
    }
    context.restore();

    if (!look.flat) {
    // The neighbouring blade sits on top, so it drops a soft shadow along the shared edge.
    context.save();
    context.beginPath();
    polygon.forEach(([px, py], corner) => (corner ? context.lineTo(px, py) : context.moveTo(px, py)));
    context.closePath();
    context.clip();
    const dx = before[0] - from[0], dy = before[1] - from[1], length = Math.hypot(dx, dy);
    const nx = -dy / length, ny = dx / length;
    const side = (to[0] - from[0]) * nx + (to[1] - from[1]) * ny > 0 ? 1 : -1;
    const depth = Math.min(width, height) * 0.16;
    const shade = context.createLinearGradient(from[0], from[1], from[0] + nx * side * depth, from[1] + ny * side * depth);
    shade.addColorStop(0, 'rgba(0,0,0,.72)');
    shade.addColorStop(1, 'rgba(0,0,0,0)');
    context.fillStyle = shade;
    context.fillRect(0, 0, width, height);
    context.restore();
    }

    context.beginPath();
    context.moveTo(from[0], from[1]);
    context.lineTo(to[0], to[1]);
    context.lineTo(after[0], after[1]);
    context.strokeStyle = look.stroke ?? '#000';
    context.lineWidth = line;
    context.stroke();
  });
}
