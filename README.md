# Lorenzo Benedetti — multipage prototype

**Preview:** unzip the entire archive and open `index.html` in your browser. Keep the folders intact. No server, build command or account required.

## GitHub Pages
Upload the contents of the extracted folder (not the ZIP) to your own repository root. Every section is a separate HTML page, with twelve individual exhibition pages inside `exhibitions/`. The shared stylesheet `style.css` controls the visual identity for all pages. The font is Libre Baskerville, loaded from Google Fonts when online, with local Baskerville/Georgia fallbacks for offline use. The optional JavaScript only handles the filters and mobile menu; all links and content work without it.

If your repository already contains the previous prototype, replace its `index.html`, `style.css` and `app.js` with these versions, then add all remaining HTML pages and folders. Nothing is published by this package itself. The prototype retains a noindex meta tag; remove it from each HTML page once you explicitly decide to publish and want Google indexing.

## Content editing
- Edit each HTML page directly in GitHub or a text editor.
- Add a new exhibition by copying a detail page under `exhibitions/`, editing the content and adding its link to `exhibitions.html`. Add a `data-year` attribute to the archive link for the filter, and put artist names in its optional visually hidden span for searching.
- Add approved installation photographs in `images/` with credits and alt text. Detail pages reference shared files through `../`.

Content carries over from the original prototype: selected records and editorial summaries with public references, not a complete archive. No new biographical claims or exhibitions have been added. Confirm dates and institutional roles before publishing, notably De Appel and the Sound Art Museum. No email has been supplied and no artwork images have been reproduced.
