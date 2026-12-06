// story.js — the night bell's puzzle state and every line of dialogue.
// One job: remember what Mira has done, and decide what Bram says about it.

export function freshStoryState() {
  return {
    metBram: false,
    knowsKeyInDrawer: false,
    triedDrawer: false,
    oiledDrawer: false,
    hasOilCan: false,
    hasBrassKey: false,
    woundClock: false,
    pulledSlackRope: false,
    pettedCat: 0,
    bellRung: false,
    clicks: 0,
    startedAt: 0,
  };
}

// Bram remembers: each branch below keys off something the player actually did.
export function bramDialogue(state) {
  if (!state.metBram) {
    state.metBram = true;
    state.knowsKeyInDrawer = true;
    return [
      ["Bram the Clockmaker", "Mira! Thank the gears you're awake. The great clock stopped at midnight — and the Dawn Fair needs the tower bell at sunrise."],
      ["Bram the Clockmaker", "The winding key is in my workbench drawer, where hands rest. But the drawer's stuck fast with old oil. Find something slick, child."],
    ];
  }
  if (state.bellRung) {
    return [["Bram the Clockmaker", "Hear that? The whole town's waking. You did that, Mira."]];
  }
  if (state.woundClock) {
    return [["Bram the Clockmaker", "The clock's wound and ticking true. Now the rope in the belfry, Mira — ring us into dawn!"]];
  }
  if (state.hasBrassKey) {
    return [["Bram the Clockmaker", "That's the brass key! Wind the great clock on the wall — then the bell rope will answer."]];
  }
  if (state.oiledDrawer) {
    return [["Bram the Clockmaker", "You oiled the drawer? Clever hands. The key should slide free now — take it."]];
  }
  if (state.pulledSlackRope && !state.hasOilCan) {
    return [["Bram the Clockmaker", "You pulled a slack rope up there, didn't you? The bell can't ring until the clock is wound. Drawer first, Mira."]];
  }
  if (state.hasOilCan) {
    return [["Bram the Clockmaker", "That oil can from the belfry — a drop on the drawer runners and it'll sigh open."]];
  }
  if (state.triedDrawer) {
    return [["Bram the Clockmaker", "Still stuck? Old oil gums it shut. There's a fresh oil can up in the belfry, by the crates."]];
  }
  return [["Bram the Clockmaker", "The drawer, Mira. Where hands rest. And mind the cat — she's guarding nothing, as usual."]];
}

export function drawerDialogue(state) {
  if (state.hasBrassKey) {
    return [["Mira", "Empty now, except for wood shavings and a smell of cedar."]];
  }
  if (state.oiledDrawer) {
    state.hasBrassKey = true;
    return [
      ["Mira", "It slides! And there — the brass winding key, heavy as a promise."],
      ["Narrator", "Mira takes the Brass Winding Key."],
    ];
  }
  state.triedDrawer = true;
  if (state.hasOilCan) {
    return [["Mira", "Stuck fast. The oil can should loosen it — select the can, then use it on the drawer."]];
  }
  return [["Mira", "Stuck fast, and it smells of ancient oil. Something fresh and slick would loosen these runners."]];
}

export function oilDrawer(state) {
  state.oiledDrawer = true;
  return [
    ["Mira", "A drop on each runner... there. Wood remembers how to move."],
    ["Narrator", "The drawer is oiled. Click it again to open it."],
  ];
}

export function clockDialogue(state) {
  if (state.woundClock) {
    return [["Mira", "Ticking steady and true. The hands creep toward dawn."]];
  }
  if (state.hasBrassKey) {
    state.woundClock = true;
    return [
      ["Mira", "The key fits. Turn... turn... and the great clock shudders awake."],
      ["Bram the Clockmaker", "That's the sound! Now the bell rope in the belfry, Mira!"],
    ];
  }
  return [["Mira", "The great clock, stopped at midnight. Its winding hole wants a brass key."]];
}

export function ropeDialogue(state) {
  if (state.bellRung) {
    return [["Mira", "Still humming. The town below is lighting its windows."]];
  }
  if (state.woundClock) {
    state.bellRung = true;
    return [
      ["Mira", "One good pull —"],
      ["Narrator", "The Night Bell rings over the rooftops, and dawn breaks on cue."],
    ];
  }
  state.pulledSlackRope = true;
  return [["Mira", "The rope hangs slack. The bell won't move until the great clock is wound."]];
}

export function windowDialogue(state) {
  if (state.bellRung) {
    return [["Mira", "Dawn over the rooftops, and every chimney already smoking."]];
  }
  return [["Mira", "Moonlight on the rooftops. The Dawn Fair stalls are still dark — no bell, no fair."]];
}

export function catDialogue(state) {
  state.pettedCat += 1;
  if (state.pettedCat === 1) return [["Mira", "Hello, Cog. Guarding the rug again?"]];
  if (state.pettedCat === 2) return [["Mira", "Yes, yes. Very fierce. Very round."]];
  return [["Mira", "Cog has decided I am furniture now."]];
}

export function bellDialogue() {
  return [["Mira", "The Night Bell, cast the year the tower rose. Silent since midnight."]];
}

export function oilCanDialogue(state) {
  state.hasOilCan = true;
  return [
    ["Mira", "A fresh oil can, still full. The belfry keeper won't miss a drop or two."],
    ["Narrator", "Mira takes the Oil Can."],
  ];
}
