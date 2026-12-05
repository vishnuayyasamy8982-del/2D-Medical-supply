/**
 * Top-down 2D environment renderer for G0994 - MEDICAL SUPPLY.
 * Supports expandable level maps, roads, intersections, buildings,
 * trees, obstacle slots, and delivery destination zones.
 */
export class EnvironmentRenderer {
    /**
     * Renders a complete level environment onto the canvas.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} width
     * @param {number} height
     * @param {object} mapData
     * @param {number} [timestamp=0]
     * @param {{ render: (ctx: CanvasRenderingContext2D) => void } | null} [player=null]
     */
    render(ctx, width, height, mapData, timestamp = 0, player = null, supplies = []) {
        this.drawGround(ctx, width, height);
        this.drawSidewalksAndRoads(ctx, mapData.roads || []);
        this.drawRoadMarkings(ctx, mapData.roads || []);
        this.drawDeliveryZones(ctx, mapData.deliveryZones || [], timestamp);
        this.drawObstacles(ctx, mapData.obstacles || []);
        for (const item of supplies) {
            item.render(ctx, timestamp);
        }
        if (player && typeof player.render === "function") {
            player.render(ctx);
        }
        this.drawBuildings(ctx, mapData.buildings || []);
        this.drawTrees(ctx, mapData.trees || []);
    }

    /**
     * Draws the base terrain with subtle grass/park texture.
     */
    drawGround(ctx, width, height) {
        ctx.fillStyle = "#1e3a2f";
        ctx.fillRect(0, 0, width, height);

        ctx.fillStyle = "rgba(255, 255, 255, 0.02)";
        for (let x = 0; x < width; x += 32) {
            for (let y = 0; y < height; y += 32) {
                if ((x + y) % 64 === 0) {
                    ctx.fillRect(x, y, 32, 32);
                }
            }
        }
    }

    /**
     * Draws sidewalks (curbs) and asphalt roads.
     */
    drawSidewalksAndRoads(ctx, roads) {
        const sidewalkPad = 8;

        // Sidewalks
        ctx.fillStyle = "#64748b";
        for (const road of roads) {
            ctx.fillRect(
                road.x - sidewalkPad,
                road.y - sidewalkPad,
                road.w + sidewalkPad * 2,
                road.h + sidewalkPad * 2
            );
        }

        // Asphalt
        ctx.fillStyle = "#1e293b";
        for (const road of roads) {
            ctx.fillRect(road.x, road.y, road.w, road.h);
        }
    }

    /**
     * Draws dashed center lines on horizontal and vertical road segments.
     */
    drawRoadMarkings(ctx, roads) {
        ctx.save();
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2;
        ctx.setLineDash([14, 12]);

        for (const road of roads) {
            ctx.beginPath();
            if (road.w >= road.h) {
                const cy = road.y + road.h / 2;
                ctx.moveTo(road.x + 8, cy);
                ctx.lineTo(road.x + road.w - 8, cy);
            } else {
                const cx = road.x + road.w / 2;
                ctx.moveTo(cx, road.y + 8);
                ctx.lineTo(cx, road.y + road.h - 8);
            }
            ctx.stroke();
        }

        ctx.restore();
    }

    /**
     * Draws hospitals, medical warehouses, houses, and city buildings.
     */
    drawBuildings(ctx, buildings) {
        for (const b of buildings) {
            // Drop shadow
            ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
            ctx.fillRect(b.x + 5, b.y + 6, b.w, b.h);

            if (b.type === "hospital") {
                this.drawHospital(ctx, b);
            } else if (b.type === "warehouse") {
                this.drawWarehouse(ctx, b);
            } else if (b.type === "house") {
                this.drawHouse(ctx, b);
            } else {
                this.drawCityBuilding(ctx, b);
            }
        }
    }

    drawHospital(ctx, b) {
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x, b.y, b.w, b.h);

        // Red cross emblem
        const cx = b.x + b.w / 2;
        const cy = b.y + b.h / 2;
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(cx - 5, cy - 14, 10, 28);
        ctx.fillRect(cx - 14, cy - 5, 28, 10);

        this.drawBuildingLabel(ctx, "HOSPITAL", cx, b.y + b.h - 8, "#0f172a");
    }

    drawWarehouse(ctx, b) {
        ctx.fillStyle = "#334155";
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x, b.y, b.w, b.h);

        // Roof ribs
        ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
        ctx.lineWidth = 1;
        for (let rx = b.x + 12; rx < b.x + b.w; rx += 14) {
            ctx.beginPath();
            ctx.moveTo(rx, b.y + 4);
            ctx.lineTo(rx, b.y + b.h - 4);
            ctx.stroke();
        }

        this.drawBuildingLabel(ctx, "SUPPLY DEPOT", b.x + b.w / 2, b.y + b.h / 2 + 4, "#e0f2fe");
    }

    drawHouse(ctx, b) {
        ctx.fillStyle = b.color || "#b45309";
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
        ctx.fillRect(b.x, b.y, b.w, b.h * 0.45);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
        ctx.lineWidth = 1;
        ctx.strokeRect(b.x, b.y, b.w, b.h);
    }

    drawCityBuilding(ctx, b) {
        ctx.fillStyle = b.color || "#475569";
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.3)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(b.x, b.y, b.w, b.h);

        // Rooftop AC/vent detail
        ctx.fillStyle = "rgba(15, 23, 42, 0.45)";
        ctx.fillRect(b.x + 8, b.y + 8, Math.min(18, b.w * 0.28), Math.min(14, b.h * 0.28));
    }

    drawBuildingLabel(ctx, text, x, y, color) {
        ctx.fillStyle = color;
        ctx.font = "700 10px system-ui, -apple-system, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(text, x, y);
    }

    /**
     * Draws top-down trees and foliage.
     */
    drawTrees(ctx, trees) {
        for (const t of trees) {
            const r = t.r || 12;
            ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
            ctx.beginPath();
            ctx.arc(t.x + 3, t.y + 4, r, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#15803d";
            ctx.beginPath();
            ctx.arc(t.x, t.y, r, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#22c55e";
            ctx.beginPath();
            ctx.arc(t.x - r * 0.2, t.y - r * 0.2, r * 0.55, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    /**
     * Draws static or dynamic roadblock obstacles when configured on a map.
     */
    drawObstacles(ctx, obstacles) {
        for (const obs of obstacles) {
            ctx.fillStyle = "#ea580c";
            ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
            ctx.strokeStyle = "#fef08a";
            ctx.lineWidth = 2;
            ctx.strokeRect(obs.x, obs.y, obs.w, obs.h);
        }
    }

    /**
     * Draws pulsing delivery destination zones.
     */
    drawDeliveryZones(ctx, zones, timestamp) {
        const pulse = 0.45 + 0.35 * Math.sin(timestamp * 0.004);

        for (const zone of zones) {
            ctx.save();
            ctx.fillStyle = `rgba(34, 197, 94, ${0.18 + pulse * 0.15})`;
            ctx.strokeStyle = `rgba(74, 222, 128, ${0.6 + pulse * 0.35})`;
            ctx.lineWidth = 2.5;
            ctx.setLineDash([6, 4]);
            ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
            ctx.strokeRect(zone.x, zone.y, zone.w, zone.h);

            ctx.setLineDash([]);
            ctx.fillStyle = "#dcfce7";
            ctx.font = "700 10px system-ui, -apple-system, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(zone.label || "DELIVERY ZONE", zone.x + zone.w / 2, zone.y + zone.h / 2 + 4);
            ctx.restore();
        }
    }
}
