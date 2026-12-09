/**
 * Minimal SplitText shim for GSAP Club API used by this prototype.
 * Supports `new SplitText(el, vars)` and `SplitText.create(el, vars)`.
 */

function toElements(target) {
  if (!target) return [];
  if (typeof target === "string") {
    return Array.from(document.querySelectorAll(target));
  }
  if (target instanceof Element) return [target];
  if (typeof target.length === "number") return Array.from(target);
  return [];
}

function wrapMasked(nodes, className, mask) {
  if (!mask) return;
  nodes.forEach((node) => {
    if (node.parentElement?.classList.contains(`${className}-mask`)) return;
    const maskEl = document.createElement("div");
    maskEl.className = `${className}-mask`;
    maskEl.style.display = "block";
    maskEl.style.overflow = "hidden";
    node.parentNode?.insertBefore(maskEl, node);
    maskEl.appendChild(node);
  });
}

function splitElement(element, vars = {}) {
  const type = String(vars.type || "lines");
  const wantChars = type.includes("chars");
  const wantWords = type.includes("words") || wantChars;
  const wantLines = type.includes("lines") || (!wantWords && !wantChars);

  const wordsClass = vars.wordsClass || "word";
  const charsClass = vars.charsClass || "char";
  const linesClass = vars.linesClass || "line";
  const mask = vars.mask;

  const originalHTML = element.innerHTML;
  const text = element.textContent || "";
  element.textContent = "";

  const words = [];
  const chars = [];
  const lines = [];

  if (wantWords) {
    const parts = text.split(/(\s+)/);
    parts.forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        element.appendChild(document.createTextNode(part));
        return;
      }
      const word = document.createElement("div");
      word.className = wordsClass;
      word.style.display = "inline-block";
      if (wantChars) {
        Array.from(part).forEach((ch) => {
          const char = document.createElement("div");
          char.className = charsClass;
          char.style.display = "inline-block";
          char.textContent = ch;
          word.appendChild(char);
          chars.push(char);
        });
      } else {
        word.textContent = part;
      }
      element.appendChild(word);
      words.push(word);
    });
    if (mask === "words" || mask === true || mask === "chars") {
      wrapMasked(words, wordsClass, true);
    }
  } else if (wantLines) {
    const line = document.createElement("div");
    line.className = linesClass;
    line.style.display = "block";
    line.textContent = text.trim();
    element.appendChild(line);
    lines.push(line);
    if (mask === "lines" || mask === true) {
      wrapMasked(lines, linesClass, true);
    }
  }

  return {
    elements: [element],
    words,
    chars,
    lines,
    revert() {
      element.innerHTML = originalHTML;
    },
  };
}

export class SplitText {
  constructor(target, vars = {}) {
    const elements = toElements(target);
    this.elements = elements;
    this.words = [];
    this.chars = [];
    this.lines = [];
    this._parts = elements.map((el) => {
      const part = splitElement(el, vars);
      this.words.push(...part.words);
      this.chars.push(...part.chars);
      this.lines.push(...part.lines);
      return part;
    });
  }

  revert() {
    this._parts.forEach((part) => part.revert());
  }

  static create(target, vars = {}) {
    const instance = new SplitText(target, vars);
    if (typeof vars.onSplit === "function") {
      vars.onSplit(instance);
    }
    return instance;
  }
}

export default SplitText;
