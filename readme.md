# Stanforde Laze — Static Menu Site

A minimal static site with:
- A landing page that matches your poster artwork and a clickable "MENU"
- A PDF.js-powered viewer that renders your `assets/menu.pdf` on the web page

## File structure
```
standforde-menu/
  index.html         # Landing (poster + clickable MENU)
  menu.html          # Menu viewer (renders the PDF into canvases)
  assets/
    cover.jpg        # Your poster artwork (shown on landing)
    menu.pdf         # Your actual menu PDF
  styles/
    main.css         # Styling for both pages
  scripts/
    menu.js          # PDF rendering logic
```
## How to tweak the clickable hotspot
Open `styles/main.css` and adjust the CSS variables at the top:
- `--hotspot-bottom`: distance from the bottom of the screen
- `--hotspot-width`: how wide the hotspot is
- `--hotspot-height`: how tall the hotspot is

Uncomment the debug lines inside `.hotspot` to see the outline while adjusting.

## Deploy
This site is **static** (no backend). You can drag-and-drop the folder to:
- Netlify (`app.netlify.com`) — New site from folder
- Vercel — Import project as static site
- GitHub Pages — Push to a repo and enable Pages

## Replace the assets
Swap `assets/cover.jpg` with your final poster image.
Swap `assets/menu.pdf` with your final menu PDF.
No other changes required.


## Image-based menu (recommended for cross-browser)
This build exports your PDF pages to `/assets/menu_pages/page-XXX.jpg` and renders them as full-width images.
- No PDF.js needed, works from `file://` or any host.
- To skip/restore the cover, edit `menu.html` and adjust the `MENU_IMAGES` list (first element is the cover).
