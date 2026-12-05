/**
 * Rectangle-based 2D AABB collision detection and axis-separated resolution
 * for G0994 - MEDICAL SUPPLY.
 */

/**
 * Checks whether two axis-aligned rectangles overlap.
 * @param {{ x: number, y: number, width: number, height: number }} a
 * @param {{ x: number, y: number, width: number, height: number }} b
 * @returns {boolean}
 */
export function rectsOverlap(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

/**
 * Builds solid collider rectangles from a level's map data.
 * Collectible supplies and delivery zones are intentionally excluded.
 * @param {object} mapData
 * @returns {Array<{ x: number, y: number, width: number, height: number }>}
 */
export function buildMapColliders(mapData) {
    if (!mapData) {
        return [];
    }

    const colliders = [];

    for (const b of mapData.buildings || []) {
        colliders.push({ x: b.x, y: b.y, width: b.w, height: b.h });
    }

    for (const obs of mapData.obstacles || []) {
        colliders.push({ x: obs.x, y: obs.y, width: obs.w, height: obs.h });
    }

    for (const w of mapData.walls || []) {
        colliders.push({ x: w.x, y: w.y, width: w.w, height: w.h });
    }

    for (const t of mapData.trees || []) {
        const r = t.r || 12;
        colliders.push({ x: t.x - r, y: t.y - r, width: r * 2, height: r * 2 });
    }

    return colliders;
}

/**
 * Moves an entity by (dx, dy) with axis-separated collision resolution
 * and map boundary clamping, allowing smooth sliding along edges.
 * @param {{ x: number, y: number, width: number, height: number }} entity
 * @param {number} dx
 * @param {number} dy
 * @param {Array<{ x: number, y: number, width: number, height: number }>} colliders
 * @param {{ width: number, height: number }} bounds
 */
export function moveWithCollisions(entity, dx, dy, colliders = [], bounds = { width: 960, height: 540 }) {
    const maxX = Math.max(0, bounds.width - entity.width);
    const maxY = Math.max(0, bounds.height - entity.height);

    // Resolve X axis
    if (dx !== 0) {
        entity.x += dx;
        for (const col of colliders) {
            if (rectsOverlap(entity, col)) {
                entity.x = dx > 0 ? col.x - entity.width : col.x + col.width;
            }
        }
        entity.x = Math.max(0, Math.min(maxX, entity.x));
    }

    // Resolve Y axis
    if (dy !== 0) {
        entity.y += dy;
        for (const col of colliders) {
            if (rectsOverlap(entity, col)) {
                entity.y = dy > 0 ? col.y - entity.height : col.y + col.height;
            }
        }
        entity.y = Math.max(0, Math.min(maxY, entity.y));
    }
}
