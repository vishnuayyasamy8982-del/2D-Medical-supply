import { rectsOverlap } from "./collisionSystem.js";

/**
 * Manages medical supply delivery zones, progress tracking, and mission completion.
 */
export class DeliverySystem {
    constructor() {
        this.reset(0);
    }

    /**
     * Resets delivery progress for a new level.
     * @param {number} requiredTarget
     */
    reset(requiredTarget = 0) {
        this.requiredTarget = requiredTarget;
        this.totalDelivered = 0;
        this.activeZone = null;
        this.missionCompleted = false;
        this.startTime = performance.now();
        this.completionTimeSeconds = 0;
        this.floatingMessages = [];
    }

    /**
     * Checks whether the player is currently inside any delivery zone.
     * @param {{ x: number, y: number, width: number, height: number }} player
     * @param {Array<{ x: number, y: number, w: number, h: number, label?: string }>} zones
     */
    update(player, zones = [], deltaSeconds = 0) {
        this.activeZone = null;

        if (player && Array.isArray(zones)) {
            for (const zone of zones) {
                const zoneRect = { x: zone.x, y: zone.y, width: zone.w, height: zone.h };
                if (rectsOverlap(player, zoneRect)) {
                    this.activeZone = zone;
                    break;
                }
            }
        }

        for (const msg of this.floatingMessages) {
            msg.elapsed += deltaSeconds;
            msg.y -= 28 * deltaSeconds;
            msg.alpha = Math.max(0, 1 - msg.elapsed / msg.duration);
        }
        this.floatingMessages = this.floatingMessages.filter((msg) => msg.elapsed < msg.duration);
    }

    /**
     * Delivers all currently carried supplies if the player is in a delivery zone.
     * @param {import("./collectionSystem.js").CollectionSystem} collectionSystem
     * @returns {{ deliveredNow: number, completed: boolean } | null}
     */
    deliver(collectionSystem) {
        if (!this.activeZone || !collectionSystem || this.missionCompleted) {
            return null;
        }

        const carrying = collectionSystem.totalCollected - this.totalDelivered;
        if (carrying <= 0) {
            return null;
        }

        this.totalDelivered += carrying;

        this.floatingMessages.push({
            text: `+${carrying} Delivered`,
            x: this.activeZone.x + this.activeZone.w / 2,
            y: this.activeZone.y,
            alpha: 1,
            elapsed: 0,
            duration: 1.25
        });

        if (this.requiredTarget > 0 && this.totalDelivered >= this.requiredTarget) {
            this.missionCompleted = true;
            this.completionTimeSeconds = Math.max(0, (performance.now() - this.startTime) / 1000);
        }

        return {
            deliveredNow: carrying,
            completed: this.missionCompleted
        };
    }

    /**
     * Renders delivery zone prompt and floating delivery confirmation text.
     * @param {CanvasRenderingContext2D} ctx
     */
    renderFeedback(ctx) {
        if (this.activeZone && !this.missionCompleted) {
            const cx = this.activeZone.x + this.activeZone.w / 2;
            const cy = this.activeZone.y - 12;

            ctx.save();
            ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
            ctx.strokeStyle = "#4ade80";
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.roundRect(cx - 58, cy - 12, 116, 18, 5);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#dcfce7";
            ctx.font = "700 10px system-ui, -apple-system, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("Press E to Deliver", cx, cy);
            ctx.restore();
        }

        for (const msg of this.floatingMessages) {
            ctx.save();
            ctx.globalAlpha = msg.alpha;
            ctx.font = "700 13px system-ui, -apple-system, sans-serif";
            ctx.textAlign = "center";
            ctx.fillStyle = "#0f172a";
            ctx.fillText(msg.text, msg.x + 1, msg.y + 1);
            ctx.fillStyle = "#22c55e";
            ctx.fillText(msg.text, msg.x, msg.y);
            ctx.restore();
        }
    }

    /**
     * Returns delivery progress metrics for the HUD.
     * @param {number} totalCollected
     */
    getProgress(totalCollected = 0) {
        const remaining = Math.max(0, this.requiredTarget - this.totalDelivered);
        const percent = this.requiredTarget > 0
            ? Math.min(100, Math.round((this.totalDelivered / this.requiredTarget) * 100))
            : 0;

        return {
            collected: totalCollected,
            delivered: this.totalDelivered,
            remaining,
            percent,
            completed: this.missionCompleted,
            completionTimeSeconds: this.completionTimeSeconds
        };
    }
}
