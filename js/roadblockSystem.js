import { rectsOverlap } from "./collisionSystem.js";

export const ROADBLOCK_TYPES = Object.freeze({
    FALLEN_TREE: "FALLEN_TREE",
    BROKEN_VEHICLE: "BROKEN_VEHICLE",
    CONSTRUCTION_BARRIER: "CONSTRUCTION_BARRIER",
    POLICE_BARRICADE: "POLICE_BARRICADE",
    DAMAGED_ROAD: "DAMAGED_ROAD"
});

const WARNING_MESSAGES = [
    "ROAD BLOCKED!",
    "ALTERNATIVE ROUTE AVAILABLE.",
    "NEW OBSTACLE DETECTED."
];

/**
 * Manages dynamic roadblocks, safe spawning, rendering, and warning banners.
 */
export class RoadblockSystem {
    constructor() {
        this.reset([]);
    }

    /**
     * Resets dynamic roadblocks for a level.
     * @param {Array<{ x: number, y: number, w: number, h: number, type?: string }>} slots
     * @param {number} [spawnInterval=10]
     * @param {number} [maxActive=3]
     */
    reset(slots = [], spawnInterval = 10, maxActive = 3) {
        this.slots = [...slots];
        this.activeRoadblocks = [];
        this.spawnInterval = spawnInterval;
        this.maxActive = Math.min(maxActive, this.slots.length);
        this.spawnTimer = 0;
        this.warning = null;

        // Spawn 1 initial roadblock at a random safe slot for mission variety
        if (this.slots.length > 0 && this.maxActive > 0) {
            this.spawnRandomRoadblock(null, false);
        }
    }

    /**
     * Updates spawn timer and active warning banner.
     * @param {number} deltaSeconds
     * @param {{ x: number, y: number, width: number, height: number } | null} player
     * @returns {boolean} True if a new roadblock was spawned
     */
    update(deltaSeconds, player) {
        let spawned = false;

        if (this.activeRoadblocks.length < this.maxActive && this.slots.length > 0) {
            this.spawnTimer += deltaSeconds;
            if (this.spawnTimer >= this.spawnInterval) {
                this.spawnTimer = 0;
                spawned = this.spawnRandomRoadblock(player, true);
            }
        }

        if (this.warning) {
            this.warning.elapsed += deltaSeconds;
            if (this.warning.elapsed >= this.warning.duration) {
                this.warning = null;
            }
        }

        return spawned;
    }

    /**
     * Spawns a roadblock at an unused safe slot that does not overlap the player.
     */
    spawnRandomRoadblock(player, showWarning = true) {
        const available = this.slots.filter((slot) => {
            const alreadyUsed = this.activeRoadblocks.some(
                (rb) => rb.x === slot.x && rb.y === slot.y
            );
            if (alreadyUsed) {
                return false;
            }
            if (player) {
                const slotRect = { x: slot.x, y: slot.y, width: slot.w, height: slot.h };
                if (rectsOverlap(player, slotRect)) {
                    return false;
                }
            }
            return true;
        });

        if (available.length === 0) {
            return false;
        }

        const chosen = available[Math.floor(Math.random() * available.length)];
        const types = Object.values(ROADBLOCK_TYPES);
        const type = chosen.type || types[Math.floor(Math.random() * types.length)];

        this.activeRoadblocks.push({
            x: chosen.x,
            y: chosen.y,
            w: chosen.w,
            h: chosen.h,
            type
        });

        if (showWarning) {
            const text = WARNING_MESSAGES[Math.floor(Math.random() * WARNING_MESSAGES.length)];
            this.warning = {
                text,
                elapsed: 0,
                duration: 3.0
            };
        }

        return true;
    }

    /**
     * Returns collider rectangles for all active dynamic roadblocks.
     */
    getColliders() {
        return this.activeRoadblocks.map((rb) => ({
            x: rb.x,
            y: rb.y,
            width: rb.w,
            height: rb.h
        }));
    }

    /**
     * Renders all active dynamic roadblocks.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} timestamp
     */
    render(ctx, timestamp = 0) {
        for (const rb of this.activeRoadblocks) {
            ctx.save();
            if (rb.type === ROADBLOCK_TYPES.FALLEN_TREE) {
                this.drawFallenTree(ctx, rb);
            } else if (rb.type === ROADBLOCK_TYPES.BROKEN_VEHICLE) {
                this.drawBrokenVehicle(ctx, rb, timestamp);
            } else if (rb.type === ROADBLOCK_TYPES.CONSTRUCTION_BARRIER) {
                this.drawConstructionBarrier(ctx, rb);
            } else if (rb.type === ROADBLOCK_TYPES.POLICE_BARRICADE) {
                this.drawPoliceBarricade(ctx, rb, timestamp);
            } else {
                this.drawDamagedRoad(ctx, rb);
            }
            ctx.restore();
        }
    }

    /**
     * Renders the warning banner at the top-center of the canvas.
     */
    renderWarning(ctx, canvasWidth) {
        if (!this.warning) {
            return;
        }

        const alpha = Math.min(1, 1 - Math.max(0, (this.warning.elapsed - 2.2) / 0.8));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = "rgba(185, 28, 28, 0.92)";
        ctx.strokeStyle = "#fca5a5";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(canvasWidth / 2 - 140, 56, 280, 28, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#fef2f2";
        ctx.font = "800 12px system-ui, -apple-system, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`⚠ ${this.warning.text}`, canvasWidth / 2, 74);
        ctx.restore();
    }

    drawFallenTree(ctx, rb) {
        ctx.fillStyle = "#78350f";
        ctx.fillRect(rb.x, rb.y + rb.h * 0.25, rb.w, rb.h * 0.5);
        ctx.fillStyle = "#15803d";
        ctx.beginPath();
        ctx.arc(rb.x + rb.w * 0.25, rb.y + rb.h * 0.5, 11, 0, Math.PI * 2);
        ctx.arc(rb.x + rb.w * 0.7, rb.y + rb.h * 0.45, 12, 0, Math.PI * 2);
        ctx.fill();
    }

    drawBrokenVehicle(ctx, rb, timestamp) {
        ctx.fillStyle = "#475569";
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(rb.x, rb.y, rb.w, rb.h, 4);
        ctx.fill();
        ctx.stroke();

        // Hazard blinkers
        const blink = Math.floor(timestamp / 300) % 2 === 0;
        ctx.fillStyle = blink ? "#f59e0b" : "#78350f";
        ctx.fillRect(rb.x + 2, rb.y + 2, 5, 5);
        ctx.fillRect(rb.x + rb.w - 7, rb.y + 2, 5, 5);
    }

    drawConstructionBarrier(ctx, rb) {
        ctx.fillStyle = "#ea580c";
        ctx.fillRect(rb.x, rb.y, rb.w, rb.h);
        ctx.fillStyle = "#f8fafc";
        for (let x = rb.x + 4; x < rb.x + rb.w - 6; x += 12) {
            ctx.fillRect(x, rb.y + 2, 6, rb.h - 4);
        }
    }

    drawPoliceBarricade(ctx, rb, timestamp) {
        ctx.fillStyle = "#1d4ed8";
        ctx.fillRect(rb.x, rb.y, rb.w, rb.h);
        const flash = Math.floor(timestamp / 220) % 2 === 0;
        ctx.fillStyle = flash ? "#ef4444" : "#38bdf8";
        ctx.beginPath();
        ctx.arc(rb.x + rb.w / 2, rb.y + rb.h / 2, 5, 0, Math.PI * 2);
        ctx.fill();
    }

    drawDamagedRoad(ctx, rb) {
        ctx.fillStyle = "#0f172a";
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 2;
        ctx.fillRect(rb.x, rb.y, rb.w, rb.h);
        ctx.strokeRect(rb.x, rb.y, rb.w, rb.h);
    }
}
