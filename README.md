# My Interactive Desk

An interactive, scroll-animated website that looks like a desk. Click the items on the desk to learn about my interests, hobbies, and careers.

## Customize content
- Edit `script.js` → the `deskData` object holds titles and descriptions for each icon.
- Reposition desk items in `index.html` by tweaking the inline `left`/`top` percentages.
- Tweak visuals in `styles.css` (colors, sizes, wood effect, layout).

## Run locally
This is a static site; you can open `index.html` directly in a browser. For a simple local server:

- PowerShell (Windows):
  - `Start-Process msedge index.html` (or open with your browser of choice)
- Python 3 (cross-platform):
  - `python -m http.server 5173` and open http://localhost:5173

## Add your contact links
Update the final section in `index.html` to include email or social links.

## Notes
- No external JS dependencies; fonts are loaded via Google Fonts.
- Consider adding real SVG icons into `assets/icons/` later for a custom look.
