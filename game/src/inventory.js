// inventory.js — the strip of carried things along the bottom of the screen.
// One job: list Mira's pockets and remember which item is in her hand.

export const ITEMS = {
  oilcan: { id: "oilcan", name: "Oil Can", glyph: "OIL" },
  brasskey: { id: "brasskey", name: "Brass Winding Key", glyph: "KEY" },
};

export function makeInventory(stripEl, onSelect) {
  let held = [];
  let selected = null;

  function render() {
    stripEl.innerHTML = "";
    const label = document.createElement("span");
    label.className = "slot-label";
    label.textContent = "Carrying";
    stripEl.appendChild(label);
    if (held.length === 0) {
      const empty = document.createElement("span");
      empty.className = "slot-label";
      empty.textContent = "— empty pockets —";
      stripEl.appendChild(empty);
    }
    for (const id of held) {
      const item = ITEMS[id];
      const el = document.createElement("div");
      el.className = "inv-item" + (selected === id ? " selected" : "");
      el.dataset.itemId = id;
      el.setAttribute("role", "button");
      el.setAttribute("aria-label", `Use the ${item.name}`);
      const glyph = document.createElement("span");
      glyph.className = "glyph";
      glyph.textContent = item.glyph;
      const name = document.createElement("span");
      name.textContent = item.name;
      el.appendChild(glyph);
      el.appendChild(name);
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        selected = selected === id ? null : id;
        render();
        onSelect(selected);
      });
      stripEl.appendChild(el);
    }
  }

  return {
    give(id) {
      if (!held.includes(id)) held.push(id);
      render();
    },
    take(id) {
      held = held.filter((h) => h !== id);
      if (selected === id) selected = null;
      render();
    },
    has(id) {
      return held.includes(id);
    },
    selectedId() {
      return selected;
    },
    clearSelection() {
      selected = null;
      render();
    },
    render,
  };
}
