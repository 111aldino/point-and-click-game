// input.js — mouse and keyboard, and the label that follows the cursor.
// One job: turn pointing into intentions; main.js decides what they mean.

import { CANVAS_W, CANVAS_H, hotspotAt } from "./scenes.js";

export function makeInput(canvas, labelEl, handlers) {
  const keysDown = new Set();
  let hoverSpot = null;

  function toCanvasCoords(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - rect.left) / rect.width) * CANVAS_W,
      y: ((ev.clientY - rect.top) / rect.height) * CANVAS_H,
      px: ev.clientX - rect.left,
      py: ev.clientY - rect.top,
    };
  }

  canvas.addEventListener("mousemove", (ev) => {
    const p = toCanvasCoords(ev);
    hoverSpot = hotspotAt(handlers.currentScene(), p.x, p.y);
    canvas.classList.toggle("hot", hoverSpot !== null);
    if (hoverSpot) {
      const held = handlers.selectedItemName();
      labelEl.textContent = held ? `Use ${held} on ${hoverSpot.label.replace(/^(Talk to|Look out the|Pet|Take the|Pull the|Down to the) /, "")}` : hoverSpot.label;
      labelEl.hidden = false;
      labelEl.style.left = `${p.px + 14}px`;
      labelEl.style.top = `${p.py + 10}px`;
    } else {
      labelEl.hidden = true;
    }
    handlers.onHover(hoverSpot);
  });

  canvas.addEventListener("mouseleave", () => {
    hoverSpot = null;
    labelEl.hidden = true;
    canvas.classList.remove("hot");
    handlers.onHover(null);
  });

  canvas.addEventListener("click", (ev) => {
    const p = toCanvasCoords(ev);
    handlers.onCanvasClick(p.x, p.y);
  });

  window.addEventListener("keydown", (ev) => {
    const key = ev.key.toLowerCase();
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) ev.preventDefault();
    keysDown.add(key);
    if (key === " " || key === "enter") handlers.onAdvance();
    if (key === "e") handlers.onUseNearest();
    if (key === "escape") handlers.onCancel();
  });
  window.addEventListener("keyup", (ev) => keysDown.delete(ev.key.toLowerCase()));

  return {
    hoverSpot: () => hoverSpot,
    heldKeys: () => keysDown,
  };
}

export function keyboardVector(keysDown) {
  let dx = 0;
  let dy = 0;
  if (keysDown.has("arrowleft") || keysDown.has("a")) dx -= 1;
  if (keysDown.has("arrowright") || keysDown.has("d")) dx += 1;
  if (keysDown.has("arrowup") || keysDown.has("w")) dy -= 1;
  if (keysDown.has("arrowdown") || keysDown.has("s")) dy += 1;
  return { dx, dy };
}
