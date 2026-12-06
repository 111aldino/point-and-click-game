// dialogue.js — the speech box at the foot of the scene.
// One job: show one line at a time, fast, and hand control back when done.

export function makeDialogue(boxEl, speakerEl, textEl, statusEl) {
  let queue = [];
  let current = null;
  let shownChars = 0;
  let timer = null;
  let onDone = null;

  function renderLine() {
    if (!current) return;
    speakerEl.textContent = current[0];
    textEl.textContent = current[1].slice(0, shownChars);
  }

  function tickTypewriter() {
    if (!current) return;
    shownChars = Math.min(current[1].length, shownChars + 3);
    renderLine();
    if (shownChars < current[1].length) {
      timer = setTimeout(tickTypewriter, 12);
    }
  }

  function showNext() {
    clearTimeout(timer);
    if (queue.length === 0) {
      current = null;
      boxEl.hidden = true;
      const done = onDone;
      onDone = null;
      if (done) done();
      return;
    }
    current = queue.shift();
    shownChars = 0;
    boxEl.hidden = false;
    statusEl.textContent = `${current[0]}: ${current[1]}`;
    tickTypewriter();
  }

  return {
    say(lines, done) {
      queue = lines.slice();
      onDone = done || null;
      showNext();
    },
    advance() {
      if (!current) return false;
      if (shownChars < current[1].length) {
        clearTimeout(timer);
        shownChars = current[1].length;
        renderLine();
        return true;
      }
      showNext();
      return true;
    },
    isOpen() {
      return current !== null;
    },
  };
}
