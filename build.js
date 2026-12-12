// Renders INFO.md into template.html and writes the result to public/index.html.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { marked } from "marked";

marked.use({
  renderer: {
    // Tickable task items; the <label> makes the text clickable and names the checkbox for screen readers.
    listitem(item) {
      if (!item.task) return false;
      // first block is the item text (a "paragraph" in loose lists); the rest is e.g. a nested list
      const [first, ...rest] = item.tokens;
      const checked = item.checked ? " checked" : "";
      return `<li><label><input type="checkbox"${checked}> ${this.parser.parseInline(first.tokens)}</label>${this.parser.parse(rest)}</li>\n`;
    },
  },
});

const html = marked.parse(readFileSync("INFO.md", "utf8"));
const template = readFileSync("template.html", "utf8");
if (!template.includes("<!-- INFO -->")) throw new Error("<!-- INFO --> marker not found in template.html");
mkdirSync("public", { recursive: true });
// function replacement so "$" in INFO.md isn't treated as a pattern
writeFileSync("public/index.html", template.replace("<!-- INFO -->", () => html));
