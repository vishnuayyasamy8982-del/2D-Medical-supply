/**
 * Moving obstacles (patrol vehicles, moving barriers) for G0994 - MEDICAL SUPPLY.
 */
export class MovingObstacleSystem {
    constructor() {
        this.obstacles = [];
    }

    /**
     * Initializes moving obstacles for a level.
     * @param {Array<{
     *   type?: string,
     *   x: number,
     *   y: number,
     *   w: number,
     *   h: number,
     *   endX: number,
     *   endY: number,
     *   speed?: number
     * }>} configs
     */
    reset(configs = []) {
        this.obstacles = configs.map((cfg) => ({
            type: cfg.type || "PATROL_VEHICLE",
            startX: cfg.x,
            startY: cfg.y,
            endX: cfg.endX,
            endY: cfg.endY,
            x: cfg.x,
            y: cfg.y,
            w: cfg.w,
            h: cfg.h,
            speed: cfg.speed || 95,
            progress: 0,
            direction: 1
        }));
    }

    /**
     * Advances each obstacle smoothly along its designated path.
     * @param {number} deltaSeconds
     */
    update(deltaSeconds) {
        for (const obs of this.obstacles) {
            const dist = Math.hypot(obs.endX - obs.startX, obs.endY - obs.startY);
            if (dist <= 0) {
                continue;
            }

            const step = (obs.speed * deltaSeconds) / dist;
            obs.progress += step * obs.direction;

            if (obs.progress >= 1) {
                obs.progress = 1;
                obs.direction = -1;
            } else if (obs.progress <= 0) {
                obs.progress = 0;
                obs.direction = 1;
            }

            obs.x = obs.startX + (obs.endX - obs.startX) * obs.progress;
            obs.y = obs.startY + (obs.endY - obs.startY) * obs.progress;
        }
    }

    /**
     * Returns collider rectangles for all moving obstacles.
     */
    getColliders() {
        return this.obstacles.map((obs) => ({
            x: obs.x,
            y: obs.y,
            width: obs.w,
            height: obs.h
        }));
    }

    /**
     * Renders all moving obstacles onto the canvas.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} timestamp
     */
    render(ctx, timestamp = 0) {
        for (const obs of this.obstacles) {
            ctx.save();
            if (obs.type === "MOVING_BARRIER") {
                ctx.fillStyle = "#ea580c";
                ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
                ctx.fillStyle = "#fef08a";
                ctx.fillRect(obs.x + 4, obs.y + 3, obs.w - 8, 4);
            } else {
                // Patrol / Emergency vehicle
                ctx.fillStyle = "#1e3a8a";
                ctx.strokeStyle = "#93c5fd";
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.roundRect(obs.x, obs.y, obs.w, obs.h, 5);
                ctx.fill();
                ctx.stroke();

                // Flashing lightbar
                const flash = Math.floor(timestamp / 200) % 2 === 0;
                ctx.fillStyle = flash ? "#ef4444" : "#38bdf8";
                ctx.fillRect(obs.x + obs.w / 2 - 5, obs.y + obs.h / 2 - 3, 10, 6);
            }
            ctx.restore();
        }
    }
}
