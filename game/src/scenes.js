// scenes.js — where things are: the two rooms, their hotspots and walk points.
// One job: layout data. Painting lives in paint.js, behaviour in main.js.

export const CANVAS_W = 960;
export const CANVAS_H = 540;
export const FLOOR_TOP = 398;
export const FLOOR_BOTTOM = 508;

export const WORKSHOP = {
  id: "workshop",
  name: "The Clockmaker's Workshop",
  heroStart: { x: 470, y: 470 },
  hotspots: [
    { id: "window", label: "Look out the Window", x: 88, y: 84, w: 148, h: 172, standX: 170, standY: 462 },
    { id: "cat", label: "Pet Cog the Cat", x: 244, y: 424, w: 96, h: 62, standX: 300, standY: 478 },
    { id: "drawer", label: "Workbench Drawer", x: 326, y: 298, w: 168, h: 74, standX: 410, standY: 452 },
    { id: "clock", label: "The Great Clock", x: 542, y: 78, w: 150, h: 196, standX: 615, standY: 452 },
    { id: "bram", label: "Talk to Bram", x: 704, y: 238, w: 92, h: 196, standX: 660, standY: 462 },
    { id: "door", label: "Tower Stairs Door", x: 832, y: 172, w: 96, h: 262, standX: 880, standY: 466 },
  ],
};

export const BELFRY = {
  id: "belfry",
  name: "The Belfry",
  heroStart: { x: 150, y: 472 },
  hotspots: [
    { id: "stairs", label: "Down to the Workshop", x: 52, y: 296, w: 116, h: 204, standX: 120, standY: 478 },
    { id: "oilcan", label: "Take the Oil Can", x: 182, y: 352, w: 84, h: 80, standX: 240, standY: 472 },
    { id: "bell", label: "The Night Bell", x: 376, y: 52, w: 212, h: 216, standX: 480, standY: 466 },
    { id: "rope", label: "Pull the Bell Rope", x: 602, y: 196, w: 56, h: 240, standX: 630, standY: 474 },
  ],
};

export function hotspotAt(scene, px, py) {
  for (const spot of scene.hotspots) {
    if (px >= spot.x && px <= spot.x + spot.w && py >= spot.y && py <= spot.y + spot.h) return spot;
  }
  return null;
}

export function nearestHotspot(scene, px, py, maxDistance) {
  let best = null;
  let bestDist = maxDistance;
  for (const spot of scene.hotspots) {
    const cx = spot.x + spot.w / 2;
    const cy = spot.y + spot.h / 2;
    const dist = Math.hypot(cx - px, cy - py);
    if (dist < bestDist) {
      bestDist = dist;
      best = spot;
    }
  }
  return best;
}
