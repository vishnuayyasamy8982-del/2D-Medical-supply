# G0994 - MEDICAL SUPPLY

**Genre:** Emergency  
**Description:** Deliver medical supplies while roads become blocked.  
**Technologies:** HTML5, CSS3, Vanilla JavaScript, HTML5 Canvas  

## Planned 5-Level Progression

1. **Level 1:** Basic medical supply collection and delivery.
2. **Level 2:** Roadblocks and alternative delivery routes.
3. **Level 3:** Moving obstacles and changing road layouts.
4. **Level 4:** Multiple deliveries with countdown constraints.
5. **Level 5:** Advanced emergency delivery challenge with dynamic roadblocks and limited time.

## Project Structure

- `index.html` — Main HTML5 game page and canvas container.
- `style.css` — Core styling, layout, and loading screen styles.
- `css/responsive.css` — Responsive rules for smaller viewports.
- `game.js` — Root module entry point.
- `js/main.js` — Application bootstrap and loading sequence.
- `js/gameEngine.js` — Core canvas and render/update loop foundation.
- `js/player.js` — Player entity module foundation.
- `js/levels.js` — Scalable 5-level configuration registry.
- `js/ui.js` — Loading screen and UI state controller.
- `assets/` — Subfolders for images, sprites, sounds, and backgrounds.

## Running in VS Code

1. Open the `Medical-Supply-G0994` folder in VS Code.
2. Install/use the **Live Server** extension (or run `npx serve` / `python -m http.server`).
3. Right-click `index.html` and select **Open with Live Server**.

## Controls & Verification

- **Move:** `WASD` or `Arrow Keys`
- **Collect / Deliver:** `E`
- **Progression:** Sequential unlocking across all 5 levels saved in `localStorage`.
- **Syntax Check:** All 15 ES6 modules verified with `node --check`.
