// main.js — boots The Clockmaker's Night Bell and runs its heartbeat.
// One job: own the live state and route every click to story, hero and paint.

import { WORKSHOP, BELFRY, hotspotAt, nearestHotspot } from "./scenes.js";
import {
  freshStoryState, bramDialogue, drawerDialogue, oilDrawer, clockDialogue,
  ropeDialogue, windowDialogue, catDialogue, bellDialogue, oilCanDialogue,
} from "./story.js";
import {
  paintWorkshopBackground, paintBelfryBackground,
  drawMira, drawBram, drawCat, drawHotspotGlow,
} from "./paint.js";
import { makeHero, walkHeroTo, stepHero, nudgeHero } from "./hero.js";
import { makeDialogue } from "./dialogue.js";
import { makeInventory, ITEMS } from "./inventory.js";
import { makeInput, keyboardVector } from "./input.js";
import { playClick, playDrawer, playKey, playWind, playBell } from "./sound.js";

const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const statusEl = document.getElementById("status");
const labelEl = document.getElementById("cursor-label");
const titleCard = document.getElementById("title-card");
const winCard = document.getElementById("win-card");
const winText = document.getElementById("win-text");

const state = freshStoryState();
let scene = WORKSHOP;
let background = paintWorkshopBackground(state);
let started = false;
let hoverSpot = null;
let lastFrame = performance.now();

const hero = makeHero(WORKSHOP.heroStart);
const dialogue = makeDialogue(
  document.getElementById("dialogue"),
  document.getElementById("dialogue-speaker"),
  document.getElementById("dialogue-text"),
  statusEl,
);
const inventory = makeInventory(document.getElementById("inventory-strip"), () => playClick());

function repaintBackground() {
  background = scene.id === "workshop" ? paintWorkshopBackground(state) : paintBelfryBackground(state);
}

function gotoScene(next) {
  scene = next;
  hoverSpot = null;
  labelEl.hidden = true;
  canvas.classList.remove("hot");
  hero.x = next.heroStart.x;
  hero.y = next.heroStart.y;
  hero.targetX = hero.x;
  hero.targetY = hero.y;
  hero.walking = false;
  hero.onArrive = null;
  repaintBackground();
}

function say(lines, after) {
  dialogue.say(lines, after);
}

function interactWith(spot) {
  if (dialogue.isOpen()) return;
  const held = inventory.selectedId();

  // Using a carried item on a hotspot.
  if (held === "oilcan" && spot.id === "drawer" && !state.oiledDrawer && !state.hasBrassKey) {
    inventory.clearSelection();
    playDrawer();
    say(oilDrawer(state), repaintBackground);
    return;
  }
  if (held === "brasskey" && spot.id === "clock" && !state.woundClock) {
    inventory.clearSelection();
    playWind();
    say(clockDialogue(state), repaintBackground);
    return;
  }
  if (held) {
    const itemName = ITEMS[held].name;
    say([["Mira", `The ${itemName} won't help with that.`]]);
    inventory.clearSelection();
    return;
  }

  // Forgiving defaults: the story knows what you meant.
  if (spot.id === "drawer" && state.hasOilCan && !state.oiledDrawer && !state.hasBrassKey) {
    playDrawer();
    say(oilDrawer(state), repaintBackground);
    return;
  }
  if (spot.id === "clock" && state.hasBrassKey && !state.woundClock) {
    playWind();
    say(clockDialogue(state), repaintBackground);
    return;
  }

  switch (spot.id) {
    case "bram":
      say(bramDialogue(state));
      break;
    case "drawer": {
      const hadKey = state.hasBrassKey;
      say(drawerDialogue(state), () => {
        if (!hadKey && state.hasBrassKey) {
          inventory.give("brasskey");
          playKey();
          repaintBackground();
        }
      });
      break;
    }
    case "clock":
      say(clockDialogue(state), repaintBackground);
      break;
    case "window":
      say(windowDialogue(state));
      break;
    case "cat":
      say(catDialogue(state));
      break;
    case "door":
      gotoScene(BELFRY);
      say([["Mira", "Up the tower stairs, into the cold belfry air."]]);
      break;
    case "stairs":
      gotoScene(WORKSHOP);
      break;
    case "oilcan": {
      if (state.hasOilCan) {
        say([["Mira", "The crate's empty. The can is already in my pocket."]]);
      } else {
        say(oilCanDialogue(state), () => {
          inventory.give("oilcan");
          playKey();
          repaintBackground();
        });
      }
      break;
    }
    case "bell":
      say(bellDialogue());
      break;
    case "rope": {
      const wasRung = state.bellRung;
      say(ropeDialogue(state), () => {
        if (!wasRung && state.bellRung) {
          playBell();
          repaintBackground();
          const seconds = Math.max(1, Math.round((performance.now() - state.startedAt) / 1000));
          winText.textContent =
            `Bram's clock ticks, the bell rolls over the rooftops, and the Dawn Fair opens on time. ` +
            `You rang in the dawn in ${seconds} seconds and ${state.clicks} clicks.`;
          setTimeout(() => { winCard.hidden = false; }, 900);
        }
      });
      break;
    }
    default:
      break;
  }
}

function onCanvasClick(x, y) {
  if (!started) return;
  state.clicks += 1;
  if (dialogue.isOpen()) {
    dialogue.advance();
    return;
  }
  playClick();
  const spot = hotspotAt(scene, x, y);
  if (spot) {
    walkHeroTo(hero, spot.standX, spot.standY, () => interactWith(spot));
  } else {
    walkHeroTo(hero, x, y, null);
  }
}

const input = makeInput(canvas, labelEl, {
  currentScene: () => scene,
  selectedItemName: () => {
    const id = inventory.selectedId();
    return id ? ITEMS[id].name : null;
  },
  onHover: (spot) => { hoverSpot = spot; },
  onCanvasClick,
  onAdvance: () => { if (dialogue.isOpen()) dialogue.advance(); },
  onUseNearest: () => {
    if (!started || dialogue.isOpen()) return;
    const spot = nearestHotspot(scene, hero.x, hero.y, 240);
    if (spot) walkHeroTo(hero, spot.standX, spot.standY, () => interactWith(spot));
  },
  onCancel: () => inventory.clearSelection(),
});

document.getElementById("dialogue").addEventListener("click", () => dialogue.advance());

document.getElementById("begin-button").addEventListener("click", () => {
  started = true;
  state.startedAt = performance.now();
  titleCard.hidden = true;
  playClick();
  say([
    ["Narrator", "Midnight. The tower clock has stopped, and the Dawn Fair needs its bell."],
    ["Mira", "Bram will know what to do. He's by the great clock."],
  ]);
});

document.getElementById("again-button").addEventListener("click", () => {
  window.location.reload();
});

function frame(now) {
  const dt = Math.min(50, now - lastFrame);
  lastFrame = now;

  if (started && !dialogue.isOpen()) {
    const v = keyboardVector(input.heldKeys());
    if (v.dx !== 0 || v.dy !== 0) nudgeHero(hero, v.dx * 4, v.dy * 3);
  }
  stepHero(hero, dt);

  ctx.drawImage(background, 0, 0);
  if (scene.id === "workshop") {
    drawCat(ctx, 292, 452, now);
    drawBram(ctx, 748, 462, now);
  }
  drawMira(ctx, hero, hero.walking, now);
  if (started && hoverSpot && !dialogue.isOpen()) drawHotspotGlow(ctx, hoverSpot, now);

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A small handle for the maker's own playtests; not used by the game itself.
window.__nightBell = { state, hero, gotoScene, interactWith, scene: () => scene };
