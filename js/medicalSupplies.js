/**
 * Collectible medical supply item types and renderer for G0994 - MEDICAL SUPPLY.
 */
export const SUPPLY_TYPES = Object.freeze({
    FIRST_AID_KIT: "FIRST_AID_KIT",
    MEDICINE_BOX: "MEDICINE_BOX",
    EMERGENCY_INJECTION_BOX: "EMERGENCY_INJECTION_BOX",
    MEDICAL_EQUIPMENT_BOX: "MEDICAL_EQUIPMENT_BOX"
});

const SUPPLY_DIMENSIONS = Object.freeze({
    [SUPPLY_TYPES.FIRST_AID_KIT]: { width: 26, height: 22 },
    [SUPPLY_TYPES.MEDICINE_BOX]: { width: 22, height: 20 },
    [SUPPLY_TYPES.EMERGENCY_INJECTION_BOX]: { width: 24, height: 22 },
    [SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX]: { width: 32, height: 26 }
});

/**
 * Represents a single medical supply item on the map.
 */
export class MedicalSupplyItem {
    /**
     * @param {{
     *   id: string,
     *   type: string,
     *   x: number,
     *   y: number
     * }} config
     */
    constructor(config) {
        const dims = SUPPLY_DIMENSIONS[config.type] || { width: 24, height: 24 };
        this.id = config.id;
        this.type = config.type;
        this.x = config.x;
        this.y = config.y;
        this.width = dims.width;
        this.height = dims.height;
        this.collected = false;
        this.isPlayerNear = false;
        this.glowRadius = 64;
    }

    /**
     * Updates proximity glow state relative to the player.
     * @param {{ x: number, y: number, width: number, height: number } | null} player
     */
    update(player) {
        if (!player || this.collected) {
            this.isPlayerNear = false;
            return;
        }

        const itemCx = this.x + this.width / 2;
        const itemCy = this.y + this.height / 2;
        const playerCx = player.x + player.width / 2;
        const playerCy = player.y + player.height / 2;

        const distance = Math.hypot(itemCx - playerCx, itemCy - playerCy);
        this.isPlayerNear = distance <= this.glowRadius;
    }

    /**
     * Renders the supply item with subtle idle bobbing and proximity glow.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} timestamp
     */
    render(ctx, timestamp = 0) {
        if (this.collected) {
            return;
        }

        const bobOffset = Math.sin(timestamp * 0.004 + this.x * 0.05) * 2.2;
        const drawX = this.x;
        const drawY = this.y + bobOffset;
        const cx = drawX + this.width / 2;
        const cy = drawY + this.height / 2;

        ctx.save();

        // Proximity glow when player approaches
        if (this.isPlayerNear) {
            const glowAlpha = 0.35 + 0.2 * Math.sin(timestamp * 0.008);
            const gradient = ctx.createRadialGradient(cx, cy, 4, cx, cy, 28);
            gradient.addColorStop(0, `rgba(56, 189, 248, ${glowAlpha})`);
            gradient.addColorStop(1, "rgba(56, 189, 248, 0)");
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(cx, cy, 28, 0, Math.PI * 2);
            ctx.fill();
        }

        // Ground shadow
        ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
        ctx.beginPath();
        ctx.ellipse(cx, this.y + this.height + 2, this.width * 0.45, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        if (this.type === SUPPLY_TYPES.FIRST_AID_KIT) {
            this.drawFirstAidKit(ctx, drawX, drawY, cx, cy);
        } else if (this.type === SUPPLY_TYPES.MEDICINE_BOX) {
            this.drawMedicineBox(ctx, drawX, drawY, cx, cy);
        } else if (this.type === SUPPLY_TYPES.EMERGENCY_INJECTION_BOX) {
            this.drawInjectionBox(ctx, drawX, drawY, cx, cy);
        } else {
            this.drawEquipmentBox(ctx, drawX, drawY, cx, cy);
        }

        if (this.isPlayerNear) {
            ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
            ctx.strokeStyle = "#38bdf8";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(cx - 10, drawY - 18, 20, 14, 4);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#f8fafc";
            ctx.font = "700 9px system-ui, -apple-system, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("E", cx, drawY - 8);
        }

        ctx.restore();
    }

    drawFirstAidKit(ctx, x, y, cx, cy) {
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(x, y, this.width, this.height, 4);
        ctx.fill();
        ctx.stroke();

        // Red medical cross
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(cx - 2, cy - 6, 4, 12);
        ctx.fillRect(cx - 6, cy - 2, 12, 4);
    }

    drawMedicineBox(ctx, x, y, cx, cy) {
        ctx.fillStyle = "#0284c7";
        ctx.strokeStyle = "#bae6fd";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(x, y, this.width, this.height, 4);
        ctx.fill();
        ctx.stroke();

        // White label band + pill icon
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(x + 3, cy - 4, this.width - 6, 8);
        ctx.fillStyle = "#0ea5e9";
        ctx.fillRect(cx - 4, cy - 1.5, 8, 3);
    }

    drawInjectionBox(ctx, x, y, cx, cy) {
        ctx.fillStyle = "#fef2f2";
        ctx.strokeStyle = "#f87171";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(x, y, this.width, this.height, 4);
        ctx.fill();
        ctx.stroke();

        // Syringe graphic
        ctx.strokeStyle = "#dc2626";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 6, cy + 4);
        ctx.lineTo(cx + 4, cy - 4);
        ctx.stroke();

        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(cx - 2, cy - 2, 5, 4);
    }

    drawEquipmentBox(ctx, x, y, cx, cy) {
        ctx.fillStyle = "#1e293b";
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(x, y, this.width, this.height, 4);
        ctx.fill();
        ctx.stroke();

        // Top handle
        ctx.fillStyle = "#94a3b8";
        ctx.fillRect(cx - 6, y - 3, 12, 3);

        // Medical emblem
        ctx.fillStyle = "#22d3ee";
        ctx.fillRect(cx - 2, cy - 6, 4, 12);
        ctx.fillRect(cx - 6, cy - 2, 12, 4);
    }
}

/**
 * Creates MedicalSupplyItem instances from a level's supply configuration.
 * @param {Array<{ id: string, type: string, x: number, y: number }>} supplyConfigs
 * @returns {Array<MedicalSupplyItem>}
 */
export function createLevelSupplies(supplyConfigs = []) {
    return supplyConfigs.map((cfg) => new MedicalSupplyItem(cfg));
}
