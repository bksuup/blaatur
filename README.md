# Blåtur 2027

Static info page for the blåtur. The page content lives in `INFO.md` and is rendered into `template.html`, giving `public/index.html`, which is hosted on GitHub Pages.

## Usage (locally)

1. Install dependencies (once): `npm install`
2. Edit `INFO.md` with the meetup time, location, packing list, etc.
3. Build the page: `npm run build`, then open `public/index.html` to preview it
4. Commit `INFO.md`. `public/` is build output and is not committed.

## Deploy

When you push changes to `INFO.md`, `template.html` (or the build files) to `main`, `.github/workflows/build.yml` builds the page and deploys it to GitHub Pages. So you can edit `INFO.md` directly on GitHub and skip the steps above.

This needs **Settings → Pages → Source** set to **GitHub Actions** (once per repo).

## Markdown tips

- `## Heading` creates a section.
- Lines directly below each other are joined into one line. Leave a blank line between them, or make them a list (`- Tid: 07:00`).
- Tables work well for time and place:

  ```markdown
  | Når   | Hvor                       |
  |-------|----------------------------|
  | 07:00 | Starbucks, Oslo Gardermoen |
  ```

- `- [ ] Sovepose` creates a checkbox item for the packing list.
- `> Husk godt humør` creates a highlighted note.

## Styling

The CSS is in the `<style>` block in `template.html`. The build replaces `<!-- INFO -->` with the rendered `INFO.md`.
