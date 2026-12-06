// paint.js — all the pictures: two painted rooms and three silhouettes.
// One job: draw. Rooms are pre-rendered once; people are drawn each frame.

import { CANVAS_W, CANVAS_H } from "./scenes.js";

function seededDots(ctx, count, color, alpha, size) {
  let seed = 1234567;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  ctx.save();
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  for (let i = 0; i < count; i++) {
    ctx.fillRect(rnd() * CANVAS_W, rnd() * CANVAS_H, size, size);
  }
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function paintWorkshopBackground(state) {
  const c = document.createElement("canvas");
  c.width = CANVAS_W;
  c.height = CANVAS_H;
  const ctx = c.getContext("2d");

  // Wall and floor: indigo night above, lamplit boards below.
  const wall = ctx.createLinearGradient(0, 0, 0, 400);
  wall.addColorStop(0, "#1d2440");
  wall.addColorStop(1, "#2c3358");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, CANVAS_W, 402);
  ctx.fillStyle = "#4a3220";
  ctx.fillRect(0, 402, CANVAS_W, CANVAS_H - 402);
  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  for (let x = 0; x < CANVAS_W; x += 64) {
    ctx.beginPath(); ctx.moveTo(x, 402); ctx.lineTo(x - 18, CANVAS_H); ctx.stroke();
  }
  ctx.fillStyle = "#141b33";
  ctx.fillRect(0, 386, CANVAS_W, 16);

  // Window with moonlit rooftops (left).
  ctx.fillStyle = "#0d1330";
  roundRect(ctx, 88, 84, 148, 172, 60); ctx.fill();
  ctx.fillStyle = "#f6e7b8";
  ctx.beginPath(); ctx.arc(196, 122, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#232c52";
  ctx.beginPath();
  ctx.moveTo(88, 256); ctx.lineTo(88, 216); ctx.lineTo(128, 196); ctx.lineTo(168, 216);
  ctx.lineTo(204, 200); ctx.lineTo(236, 220); ctx.lineTo(236, 256); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffd98a";
  ctx.fillRect(116, 228, 8, 10); ctx.fillRect(186, 232, 8, 10);
  ctx.strokeStyle = "#6b4a26"; ctx.lineWidth = 7;
  roundRect(ctx, 88, 84, 148, 172, 60); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(162, 84); ctx.lineTo(162, 256); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(88, 170); ctx.lineTo(236, 170); ctx.stroke();

  // Shelf of jars and hanging gears (middle wall dressing).
  ctx.fillStyle = "#5a3d22";
  ctx.fillRect(268, 128, 190, 10);
  const jarCols = ["#c96f3b", "#7fae8e", "#d9b45b", "#8e7fc0"];
  jarCols.forEach((col, i) => {
    ctx.fillStyle = col;
    roundRect(ctx, 282 + i * 44, 96, 26, 32, 5); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.fillRect(286 + i * 44, 100, 6, 24);
  });
  ctx.strokeStyle = "#b08a3e"; ctx.lineWidth = 6;
  [[300, 196, 26], [352, 210, 18], [398, 192, 22]].forEach(([gx, gy, gr]) => {
    ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(gx, gy, 5, 0, Math.PI * 2); ctx.fillStyle = "#b08a3e"; ctx.fill();
  });

  // The great clock: the room's focal point.
  const clockCx = 617, clockCy = 176;
  ctx.fillStyle = "#3a2614";
  roundRect(ctx, clockCx - 84, clockCy - 104, 168, 238, 14); ctx.fill();
  ctx.fillStyle = "#54371c";
  roundRect(ctx, clockCx - 76, clockCy - 96, 152, 222, 10); ctx.fill();
  ctx.fillStyle = "#f7ecd2";
  ctx.beginPath(); ctx.arc(clockCx, clockCy - 18, 66, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#8a5f24"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(clockCx, clockCy - 18, 66, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#33240f";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r1 = i % 3 === 0 ? 48 : 54;
    ctx.save();
    ctx.translate(clockCx + Math.sin(a) * r1, clockCy - 18 - Math.cos(a) * r1);
    ctx.rotate(a);
    ctx.fillRect(-2.5, -6, 5, 12);
    ctx.restore();
  }
  // Hands: frozen at midnight until wound.
  const wound = state.woundClock;
  const minuteAngle = wound ? 0.9 : 0;
  const hourAngle = wound ? 0.08 : 0;
  ctx.strokeStyle = "#241708"; ctx.lineWidth = 6; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(clockCx, clockCy - 18);
  ctx.lineTo(clockCx + Math.sin(hourAngle) * 34, clockCy - 18 - Math.cos(hourAngle) * 34); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(clockCx, clockCy - 18);
  ctx.lineTo(clockCx + Math.sin(minuteAngle) * 50, clockCy - 18 - Math.cos(minuteAngle) * 50); ctx.stroke();
  // Pendulum window and winding hole.
  ctx.fillStyle = "#1d1206";
  roundRect(ctx, clockCx - 26, clockCy + 62, 52, 58, 6); ctx.fill();
  ctx.strokeStyle = "#c9973f"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(clockCx, clockCy + 64); ctx.lineTo(clockCx + (wound ? 10 : 0), clockCy + 100); ctx.stroke();
  ctx.fillStyle = "#e5b95a";
  ctx.beginPath(); ctx.arc(clockCx + (wound ? 10 : 0), clockCy + 104, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#120b04";
  ctx.beginPath(); ctx.arc(clockCx, clockCy + 44, 7, 0, Math.PI * 2); ctx.fill();

  // Workbench with the stuck drawer and a lamp.
  ctx.fillStyle = "#6b4a26";
  ctx.fillRect(300, 330, 230, 16);
  ctx.fillStyle = "#54371c";
  ctx.fillRect(308, 346, 214, 74);
  ctx.fillStyle = state.oiledDrawer ? "#7d5a30" : "#644524";
  roundRect(ctx, 326, 354, 168, 52, 5); ctx.fill();
  ctx.strokeStyle = "#2e1d0c"; ctx.lineWidth = 3;
  roundRect(ctx, 326, 354, 168, 52, 5); ctx.stroke();
  ctx.fillStyle = "#d9a441";
  ctx.beginPath(); ctx.arc(410, 380, 8, 0, Math.PI * 2); ctx.fill();
  if (state.hasBrassKey) {
    ctx.fillStyle = "#120b04";
    ctx.fillRect(330, 358, 160, 8);
  }
  // Tools on the bench.
  ctx.strokeStyle = "#cfd6e4"; ctx.lineWidth = 4; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(348, 322); ctx.lineTo(382, 312); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(440, 324); ctx.lineTo(468, 314); ctx.stroke();
  ctx.fillStyle = "#b08a3e";
  ctx.beginPath(); ctx.arc(492, 318, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#3a2614";
  ctx.beginPath(); ctx.arc(492, 318, 4, 0, Math.PI * 2); ctx.fill();
  // Lamp glow.
  const glow = ctx.createRadialGradient(322, 296, 6, 322, 296, 130);
  glow.addColorStop(0, "rgba(255,196,86,0.55)");
  glow.addColorStop(1, "rgba(255,196,86,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(180, 160, 290, 260);
  ctx.fillStyle = "#2e1d0c";
  ctx.fillRect(316, 300, 12, 30);
  ctx.fillStyle = "#ffcf7a";
  ctx.beginPath(); ctx.arc(322, 292, 13, 0, Math.PI * 2); ctx.fill();

  // Rug and the cat's corner.
  ctx.fillStyle = "#7a2f35";
  roundRect(ctx, 220, 446, 250, 52, 12); ctx.fill();
  ctx.strokeStyle = "#d9a441"; ctx.lineWidth = 3;
  roundRect(ctx, 232, 454, 226, 36, 9); ctx.stroke();

  // Tower stairs door (right).
  ctx.fillStyle = "#3a2614";
  roundRect(ctx, 832, 172, 96, 262, 40); ctx.fill();
  ctx.fillStyle = "#54371c";
  roundRect(ctx, 840, 180, 80, 254, 34); ctx.fill();
  ctx.strokeStyle = "#2e1d0c"; ctx.lineWidth = 3;
  [300, 360].forEach((yy) => { ctx.beginPath(); ctx.moveTo(842, yy); ctx.lineTo(918, yy); ctx.stroke(); });
  ctx.fillStyle = "#d9a441";
  ctx.beginPath(); ctx.arc(906, 316, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffd98a";
  ctx.font = "bold 15px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("BELFRY", 880, 212);

  seededDots(ctx, 700, "#000000", 0.05, 2);
  seededDots(ctx, 260, "#ffe9bb", 0.05, 2);
  return c;
}

export function paintBelfryBackground(state) {
  const c = document.createElement("canvas");
  c.width = CANVAS_W;
  c.height = CANVAS_H;
  const ctx = c.getContext("2d");

  const sky = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
  if (state.bellRung) {
    sky.addColorStop(0, "#3d4a86");
    sky.addColorStop(0.6, "#c96f4a");
    sky.addColorStop(1, "#f2b25c");
  } else {
    sky.addColorStop(0, "#0c1233");
    sky.addColorStop(1, "#26305e");
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Stars (or dawn birds) and moon / sun.
  ctx.fillStyle = state.bellRung ? "#2a2138" : "#f6e7b8";
  if (state.bellRung) {
    ctx.beginPath(); ctx.arc(820, 430, 44, 0, Math.PI * 2); ctx.fillStyle = "#ffd98a"; ctx.fill();
    ctx.strokeStyle = "#2a2138"; ctx.lineWidth = 3;
    [[180, 110], [250, 86], [720, 130]].forEach(([bx, by]) => {
      ctx.beginPath();
      ctx.moveTo(bx - 14, by); ctx.quadraticCurveTo(bx - 5, by - 8, bx, by);
      ctx.quadraticCurveTo(bx + 5, by - 8, bx + 14, by);
      ctx.stroke();
    });
  } else {
    let seed = 987654;
    const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
    for (let i = 0; i < 90; i++) ctx.fillRect(rnd() * CANVAS_W, rnd() * 300, 2.4, 2.4);
    ctx.beginPath(); ctx.arc(818, 96, 30, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#0c1233";
    ctx.beginPath(); ctx.arc(832, 88, 26, 0, Math.PI * 2); ctx.fill();
  }

  // Rooftops far below.
  ctx.fillStyle = state.bellRung ? "#4a2c3a" : "#141c40";
  ctx.beginPath();
  ctx.moveTo(0, 470);
  [70, 150, 240, 330, 430, 540, 650, 760, 870, 960].forEach((x, i) => {
    ctx.lineTo(x, i % 2 === 0 ? 424 : 448);
  });
  ctx.lineTo(960, 470); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffd98a";
  [[120, 446], [300, 452], [520, 444], [700, 450], [880, 446]].forEach(([wx, wy]) => ctx.fillRect(wx, wy, 9, 11));

  // Wooden tower frame and floor.
  ctx.fillStyle = "#3a2614";
  ctx.fillRect(0, 470, CANVAS_W, 70);
  ctx.strokeStyle = "rgba(0,0,0,0.4)";
  for (let x = 0; x < CANVAS_W; x += 72) { ctx.beginPath(); ctx.moveTo(x, 470); ctx.lineTo(x - 14, CANVAS_H); ctx.stroke(); }
  ctx.fillStyle = "#54371c";
  ctx.fillRect(30, 0, 26, 470);
  ctx.fillRect(904, 0, 26, 470);
  ctx.fillRect(0, 36, CANVAS_W, 30);
  ctx.save();
  ctx.translate(120, 66); ctx.rotate(0.5); ctx.fillRect(-12, 0, 24, 220); ctx.restore();
  ctx.save();
  ctx.translate(840, 66); ctx.rotate(-0.5); ctx.fillRect(-12, 0, 24, 220); ctx.restore();

  // The Night Bell: the belfry's focal point.
  const bellCx = 482;
  ctx.strokeStyle = "#2e1d0c"; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(bellCx, 66); ctx.lineTo(bellCx, 96); ctx.stroke();
  const bronze = ctx.createLinearGradient(bellCx - 100, 0, bellCx + 100, 0);
  bronze.addColorStop(0, "#7a5518");
  bronze.addColorStop(0.35, "#e5b95a");
  bronze.addColorStop(0.6, "#c9973f");
  bronze.addColorStop(1, "#6e4d14");
  ctx.fillStyle = bronze;
  ctx.beginPath();
  ctx.moveTo(bellCx - 34, 96);
  ctx.bezierCurveTo(bellCx - 86, 130, bellCx - 92, 200, bellCx - 104, 248);
  ctx.lineTo(bellCx + 104, 248);
  ctx.bezierCurveTo(bellCx + 92, 200, bellCx + 86, 130, bellCx + 34, 96);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#5e410e";
  ctx.fillRect(bellCx - 110, 242, 220, 14);
  ctx.fillStyle = "#3a2a08";
  ctx.beginPath(); ctx.arc(bellCx, 268, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillRect(bellCx - 58, 120, 14, 110);

  // Bell rope with a knot.
  ctx.strokeStyle = "#cbb98d"; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(630, 66); ctx.lineTo(630, 400); ctx.stroke();
  ctx.fillStyle = "#a98d55";
  ctx.beginPath(); ctx.arc(630, 408, 11, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#8a6f3c"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(622, 416); ctx.lineTo(618, 438); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(638, 416); ctx.lineTo(642, 438); ctx.stroke();

  // Crates with the oil can.
  ctx.fillStyle = "#6b4a26";
  ctx.fillRect(176, 404, 104, 66);
  ctx.fillStyle = "#7d5a30";
  ctx.fillRect(196, 368, 84, 40);
  ctx.strokeStyle = "#2e1d0c"; ctx.lineWidth = 3;
  ctx.strokeRect(176, 404, 104, 66);
  ctx.strokeRect(196, 368, 84, 40);
  if (!state.hasOilCan) {
    ctx.fillStyle = "#b03a2e";
    roundRect(ctx, 206, 380, 34, 26, 5); ctx.fill();
    ctx.fillStyle = "#7e271c";
    ctx.beginPath(); ctx.moveTo(240, 384); ctx.lineTo(262, 366); ctx.lineTo(266, 372); ctx.lineTo(244, 392); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#f4e9d4";
    ctx.font = "bold 11px Georgia, serif"; ctx.textAlign = "center";
    ctx.fillText("OIL", 223, 398);
  }

  // Stairs down (left) and a pigeon nest (right beam).
  ctx.fillStyle = "#2e1d0c";
  ctx.beginPath();
  ctx.moveTo(52, 500); ctx.lineTo(168, 500); ctx.lineTo(168, 430); ctx.lineTo(52, 470); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#54371c"; ctx.lineWidth = 5;
  [448, 466, 484].forEach((yy, i) => { ctx.beginPath(); ctx.moveTo(56 + i * 8, yy); ctx.lineTo(164, yy - 12); ctx.stroke(); });
  ctx.fillStyle = "#8a6f3c";
  ctx.beginPath(); ctx.ellipse(872, 290, 34, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#cfd6e4";
  ctx.beginPath(); ctx.ellipse(862, 278, 13, 10, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(884, 278, 13, 10, 0.4, 0, Math.PI * 2); ctx.fill();

  seededDots(ctx, 500, "#000000", 0.05, 2);
  return c;
}

export function drawMira(ctx, hero, walking, t) {
  const bob = walking ? Math.abs(Math.sin(t * 0.02)) * 3 : Math.sin(t * 0.002) * 1.2;
  const x = hero.x;
  const feetY = hero.y;
  const h = 118;
  const topY = feetY - h - bob;
  ctx.save();
  ctx.translate(x, 0);
  ctx.scale(hero.facing, 1);
  // Shadow.
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath(); ctx.ellipse(0, feetY + 4, 24, 6, 0, 0, Math.PI * 2); ctx.fill();
  // Legs with a two-step walk cycle.
  const step = walking ? Math.sin(t * 0.02) * 10 : 0;
  ctx.strokeStyle = "#2b2440"; ctx.lineWidth = 9; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(0, feetY - 42 - bob); ctx.lineTo(step, feetY - 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, feetY - 42 - bob); ctx.lineTo(-step, feetY - 2); ctx.stroke();
  // Long rust coat.
  ctx.fillStyle = "#a63d2a";
  ctx.beginPath();
  ctx.moveTo(-17, feetY - 38 - bob);
  ctx.lineTo(-13, topY + 30);
  ctx.quadraticCurveTo(0, topY + 22, 13, topY + 30);
  ctx.lineTo(17, feetY - 38 - bob);
  ctx.quadraticCurveTo(0, feetY - 30 - bob, -17, feetY - 38 - bob);
  ctx.closePath(); ctx.fill();
  // Arm.
  ctx.strokeStyle = "#8e3322"; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(10, topY + 36); ctx.lineTo(18, topY + 62); ctx.stroke();
  // Mustard scarf.
  ctx.fillStyle = "#e0a83c";
  ctx.beginPath(); ctx.ellipse(0, topY + 28, 13, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(4, topY + 30, 8, 20);
  // Head and bun: reads by silhouette.
  ctx.fillStyle = "#f0c8a0";
  ctx.beginPath(); ctx.arc(0, topY + 14, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#2b1d16";
  ctx.beginPath(); ctx.arc(-1, topY + 8, 13, Math.PI, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-11, topY + 2, 6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawBram(ctx, x, feetY, t) {
  const sway = Math.sin(t * 0.0016) * 1.4;
  ctx.save();
  ctx.translate(x + sway, 0);
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath(); ctx.ellipse(0, feetY + 4, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#241a30"; ctx.lineWidth = 10; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-6, feetY - 52); ctx.lineTo(-8, feetY - 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, feetY - 52); ctx.lineTo(8, feetY - 2); ctx.stroke();
  // Long slate coat and leather apron.
  ctx.fillStyle = "#33505e";
  ctx.beginPath();
  ctx.moveTo(-20, feetY - 46);
  ctx.lineTo(-16, feetY - 128);
  ctx.quadraticCurveTo(0, feetY - 136, 16, feetY - 128);
  ctx.lineTo(20, feetY - 46);
  ctx.quadraticCurveTo(0, feetY - 38, -20, feetY - 46);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#7a5a34";
  ctx.fillRect(-11, feetY - 104, 22, 52);
  ctx.strokeStyle = "#33505e"; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(-14, feetY - 122); ctx.lineTo(-22, feetY - 92); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, feetY - 122); ctx.lineTo(22, feetY - 92); ctx.stroke();
  // Head, cap and the great white beard.
  ctx.fillStyle = "#e8b98d";
  ctx.beginPath(); ctx.arc(0, feetY - 146, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f2ede2";
  ctx.beginPath();
  ctx.moveTo(-12, feetY - 142);
  ctx.quadraticCurveTo(0, feetY - 108, 12, feetY - 142);
  ctx.quadraticCurveTo(0, feetY - 132, -12, feetY - 142);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#5e3b1e";
  ctx.beginPath(); ctx.ellipse(0, feetY - 158, 16, 7, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawCat(ctx, x, y, t) {
  const tail = Math.sin(t * 0.003) * 6;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  ctx.beginPath(); ctx.ellipse(0, 26, 30, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#3a3a44"; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(24, 18); ctx.quadraticCurveTo(44, 10 + tail, 40, -8 + tail); ctx.stroke();
  ctx.fillStyle = "#454552";
  ctx.beginPath(); ctx.ellipse(0, 12, 30, 17, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-24, 2, 13, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-34, -6); ctx.lineTo(-32, -18); ctx.lineTo(-24, -9); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-18, -9); ctx.lineTo(-13, -18); ctx.lineTo(-10, -6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffd98a";
  ctx.beginPath(); ctx.arc(-28, 1, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-20, 1, 2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawHotspotGlow(ctx, spot, t) {
  const pulse = 0.35 + Math.sin(t * 0.006) * 0.15;
  ctx.save();
  ctx.strokeStyle = `rgba(255, 200, 90, ${pulse + 0.3})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  roundRect(ctx, spot.x - 3, spot.y - 3, spot.w + 6, spot.h + 6, 10);
  ctx.stroke();
  ctx.restore();
}
