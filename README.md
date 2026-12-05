# G0994 - MEDICAL SUPPLY

**Genre:** Emergency Action / Top-Down 2D Delivery  
**Description:** Deliver critical medical supplies across a city experiencing roadblocks, moving hazards, and emergency countdowns.  
**Repository:** https://github.com/vishnuayyasamy8982-del/2D-Medical-supply.git

---

## Objectives & Rules

- Navigate the emergency medical delivery worker through city streets and intersections.
- Collect all required medical supplies (**First Aid Kits**, **Medicine Boxes**, **Emergency Injection Boxes**, and **Medical Equipment Boxes**).
- Deliver supplies to the designated hospital zones before the mission timer expires (Levels 4–5).
- Avoid solid buildings, trees, dynamic roadblocks, and moving patrol vehicles.
- Complete each level genuinely to unlock the next stage.

---

## Features

- **5 Progressive Levels** with unique city layouts, delivery zones, and escalating difficulty.
- **Top-Down 2D Canvas Environment** with roads, intersections, sidewalks, hospitals, warehouses, residential/commercial buildings, and trees.
- **Animated Player Character** with directional walking (`walk_up`, `walk_down`, `walk_left`, `walk_right`) and `idle` animations.
- **2D AABB Collision System** with axis-separated resolution for smooth wall/obstacle sliding.
- **Dynamic Roadblocks & Moving Obstacles** including fallen trees, broken vehicles, construction barriers, police barricades, and patrol vehicles.
- **Advanced Emergency HUD** with live mission timer, health bar, supply counters, delivery progress bar, and notifications.
- **Procedural Web Audio** with SFX, background music, mute toggles, and master volume control.
- **Persistent Progression** saved in `localStorage` with best completion times and a Reset Progress option.

---

## Level Descriptions

1. **Level 1 – FIRST RESPONSE (EASY):** Collect 2 First Aid Kits, 2 Medicine Boxes, and 1 Emergency Injection Box, and deliver all 5 to Main Hospital.
2. **Level 2 – BLOCKED ROUTES (EASY–MEDIUM):** Navigate around dynamic roadblocks to collect 7 supplies and deliver them to Emergency Medical Center.
3. **Level 3 – DANGER ON THE ROAD (MEDIUM):** Dodge moving patrol vehicles and sliding barriers while collecting and delivering 8 supplies.
4. **Level 4 – CRITICAL DEADLINE (HARD):** Deliver 10 supplies to North Hospital and South Hospital within a 120-second countdown.
5. **Level 5 – CITYWIDE MEDICAL EMERGENCY (VERY HARD):** Collect 14 supplies and deliver them across Central, East, and West Hospitals within 150 seconds.

---

## Controls

- **Move:** `W`, `A`, `S`, `D` or `Arrow Keys` (supports diagonal movement)
- **Collect / Deliver:** `E`

---

## Technologies Used

- **HTML5** & **HTML5 Canvas**
- **CSS3** (Responsive layout & animations)
- **Vanilla JavaScript** (ES6 Modules)
- **Web Audio API** (Procedural SFX & music)

---

## Installation & Running Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/vishnuayyasamy8982-del/2D-Medical-supply.git
   ```
2. Open the `Medical-Supply-G0994` folder in **VS Code**.
3. Install the **Live Server** extension, right-click `index.html`, and select **Open with Live Server** (or run `npx serve .`).

---

## Screenshots

- *Main Menu, Level Selection, and In-Game HUD views are rendered directly in the 16:9 responsive game stage.*

---

## Developer & Project Information

- **Project ID:** G0994
- **Title:** MEDICAL SUPPLY
- **Verification:** All 15 ES6 modules verified with `node --check`.
