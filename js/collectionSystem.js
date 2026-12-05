import { SUPPLY_TYPES } from "./medicalSupplies.js";

const SUPPLY_LABELS = Object.freeze({
    [SUPPLY_TYPES.FIRST_AID_KIT]: "First Aid Kit",
    [SUPPLY_TYPES.MEDICINE_BOX]: "Medicine Box",
    [SUPPLY_TYPES.EMERGENCY_INJECTION_BOX]: "Injection Box",
    [SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX]: "Equipment Box"
});

/**
 * Manages medical supply collection, inventory counts, and floating feedback.
 */
export class CollectionSystem {
    constructor() {
        this.reset();
    }

    /**
     * Resets all collected counts, IDs, and active feedback animations.
     */
    reset() {
        this.counts = {
            [SUPPLY_TYPES.FIRST_AID_KIT]: 0,
            [SUPPLY_TYPES.MEDICINE_BOX]: 0,
            [SUPPLY_TYPES.EMERGENCY_INJECTION_BOX]: 0,
            [SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX]: 0
        };
        this.totalCollected = 0;
        this.collectedIds = new Set();
        this.floatingMessages = [];
    }

    /**
     * Attempts to collect the nearest highlighted supply item within range.
     * @param {Array<import("./medicalSupplies.js").MedicalSupplyItem>} supplies
     * @param {{ x: number, y: number, width: number, height: number }} player
     * @returns {import("./medicalSupplies.js").MedicalSupplyItem | null}
     */
    collectNearest(supplies, player) {
        if (!player || !Array.isArray(supplies)) {
            return null;
        }

        const playerCx = player.x + player.width / 2;
        const playerCy = player.y + player.height / 2;

        let nearest = null;
        let nearestDist = Infinity;

        for (const item of supplies) {
            if (item.collected || this.collectedIds.has(item.id) || !item.isPlayerNear) {
                continue;
            }
            const itemCx = item.x + item.width / 2;
            const itemCy = item.y + item.height / 2;
            const dist = Math.hypot(itemCx - playerCx, itemCy - playerCy);
            if (dist < nearestDist) {
                nearestDist = dist;
                nearest = item;
            }
        }

        if (!nearest) {
            return null;
        }

        nearest.collected = true;
        nearest.isPlayerNear = false;
        this.collectedIds.add(nearest.id);

        if (Object.prototype.hasOwnProperty.call(this.counts, nearest.type)) {
            this.counts[nearest.type] += 1;
        }
        this.totalCollected += 1;

        const label = SUPPLY_LABELS[nearest.type] || "Medical Supply";
        this.floatingMessages.push({
            text: `+1 ${label}`,
            x: nearest.x + nearest.width / 2,
            y: nearest.y,
            alpha: 1,
            elapsed: 0,
            duration: 1.1
        });

        return nearest;
    }

    /**
     * Updates floating collection feedback animations.
     * @param {number} deltaSeconds
     */
    update(deltaSeconds) {
        for (const msg of this.floatingMessages) {
            msg.elapsed += deltaSeconds;
            msg.y -= 28 * deltaSeconds;
            msg.alpha = Math.max(0, 1 - msg.elapsed / msg.duration);
        }
        this.floatingMessages = this.floatingMessages.filter((msg) => msg.elapsed < msg.duration);
    }

    /**
     * Renders floating "+1 ..." collection feedback on the canvas.
     * @param {CanvasRenderingContext2D} ctx
     */
    renderFeedback(ctx) {
        for (const msg of this.floatingMessages) {
            ctx.save();
            ctx.globalAlpha = msg.alpha;
            ctx.font = "700 13px system-ui, -apple-system, sans-serif";
            ctx.textAlign = "center";
            ctx.fillStyle = "#0f172a";
            ctx.fillText(msg.text, msg.x + 1, msg.y + 1);
            ctx.fillStyle = "#4ade80";
            ctx.fillText(msg.text, msg.x, msg.y);
            ctx.restore();
        }
    }

    /**
     * Returns a snapshot of current collection counts for the HUD.
     */
    getSummary() {
        return {
            firstAid: this.counts[SUPPLY_TYPES.FIRST_AID_KIT],
            medicine: this.counts[SUPPLY_TYPES.MEDICINE_BOX],
            injection: this.counts[SUPPLY_TYPES.EMERGENCY_INJECTION_BOX],
            equipment: this.counts[SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX],
            total: this.totalCollected
        };
    }
}
