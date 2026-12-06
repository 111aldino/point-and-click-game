// hero.js — Mira's feet: click-to-walk movement with an instant first step.
// One job: move the hero toward a target and report arrival.

import { FLOOR_TOP, FLOOR_BOTTOM } from "./scenes.js";

export function makeHero(start) {
  return {
    x: start.x,
    y: start.y,
    targetX: start.x,
    targetY: start.y,
    facing: 1,
    walking: false,
    onArrive: null,
  };
}

export function walkHeroTo(hero, x, y, onArrive) {
  hero.targetX = Math.max(40, Math.min(920, x));
  hero.targetY = Math.max(FLOOR_TOP + 30, Math.min(FLOOR_BOTTOM, y));
  hero.onArrive = onArrive || null;
  hero.walking = true;
  if (hero.targetX !== hero.x) hero.facing = hero.targetX > hero.x ? 1 : -1;
  // Answer at once: take the first step in the same frame as the click.
  stepHero(hero, 16);
}

export function stepHero(hero, dtMs) {
  if (!hero.walking) return;
  const speed = 0.34; // pixels per millisecond: brisk, never a wait
  const dx = hero.targetX - hero.x;
  const dy = hero.targetY - hero.y;
  const dist = Math.hypot(dx, dy);
  const step = speed * dtMs;
  if (dist <= step || dist < 2) {
    hero.x = hero.targetX;
    hero.y = hero.targetY;
    hero.walking = false;
    const arrive = hero.onArrive;
    hero.onArrive = null;
    if (arrive) arrive();
    return;
  }
  hero.x += (dx / dist) * step;
  hero.y += (dy / dist) * step;
  hero.facing = dx >= 0 ? 1 : -1;
}

export function nudgeHero(hero, dx, dy) {
  hero.walking = false;
  hero.onArrive = null;
  hero.x = Math.max(40, Math.min(920, hero.x + dx));
  hero.y = Math.max(FLOOR_TOP + 30, Math.min(FLOOR_BOTTOM, hero.y + dy));
  if (dx !== 0) hero.facing = dx > 0 ? 1 : -1;
  hero.targetX = hero.x;
  hero.targetY = hero.y;
}
