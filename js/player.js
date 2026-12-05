/**
 * Top-down 2D emergency medical delivery worker for G0994 - MEDICAL SUPPLY.
 * Supports configurable dimensions, collision bounds, direction tracking,
 * and procedural Canvas animations (idle, walk_up, walk_down, walk_left, walk_right).
 */
export class Player {
    /**
     * @param {{
     *   x?: number,
     *   y?: number,
     *   width?: number,
     *   height?: number,
     *   speed?: number,
     *   direction?: "up" | "down" | "left" | "right"
     * }} [options]
     */
    constructor(options = {}) {
        this.x = options.x ?? 120;
        this.y = options.y ?? 250;
        this.width = options.width ?? 32;
        this.height = options.height ?? 32;
        this.speed = options.speed ?? 180;

        this.direction = options.direction ?? "right";
        this.animationState = "idle";
        this.animationTime = 0;

        this.velocityX = 0;
        this.velocityY = 0;
    }

    /**
     * Sets the player's world position.
     * @param {number} x
     * @param {number} y
     */
    setPosition(x, y) {
        this.x = x;
        this.y = y;
    }

    /**
     * Sets facing direction ("up" | "down" | "left" | "right").
     * @param {"up" | "down" | "left" | "right"} direction
     */
    setDirection(direction) {
        this.direction = direction;
    }

    /**
     * Sets animation state ("idle" | "walk_up" | "walk_down" | "walk_left" | "walk_right").
     * @param {string} state
     */
    setAnimationState(state) {
        this.animationState = state;
        if (state.startsWith("walk_")) {
            this.direction = state.replace("walk_", "");
        }
    }

    /**
     * Returns the axis-aligned collision bounding box.
     * @returns {{ x: number, y: number, width: number, height: number }}
     */
    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }

    /**
     * Advances movement and animation state.
     * @param {number} deltaSeconds
     * @param {{ x: number, y: number }} [inputVector={ x: 0, y: 0 }]
     * @param {{ width: number, height: number }} [bounds={ width: 960, height: 540 }]
     */
    update(deltaSeconds, inputVector = { x: 0, y: 0 }, bounds = { width: 960, height: 540 }) {
        this.animationTime += deltaSeconds;

        let dx = inputVector.x || 0;
        let dy = inputVector.y || 0;

        if (dx !== 0 || dy !== 0) {
            const length = Math.hypot(dx, dy);
            dx /= length;
            dy /= length;

            this.velocityX = dx * this.speed;
            this.velocityY = dy * this.speed;

            this.x += this.velocityX * deltaSeconds;
            this.y += this.velocityY * deltaSeconds;

            // Clamp within playable map boundaries
            const maxX = Math.max(0, bounds.width - this.width);
            const maxY = Math.max(0, bounds.height - this.height);
            this.x = Math.max(0, Math.min(maxX, this.x));
            this.y = Math.max(0, Math.min(maxY, this.y));

            // Update facing direction and walking animation
            if (Math.abs(dx) >= Math.abs(dy)) {
                this.setAnimationState(dx > 0 ? "walk_right" : "walk_left");
            } else {
                this.setAnimationState(dy > 0 ? "walk_down" : "walk_up");
            }
        } else {
            this.velocityX = 0;
            this.velocityY = 0;
            this.setAnimationState("idle");
        }
    }

    /**
     * Renders the top-down emergency medical delivery worker.
     * @param {CanvasRenderingContext2D} ctx
     */
    render(ctx) {
        const cx = this.x + this.width / 2;
        const cy = this.y + this.height / 2;
        const isWalking = this.animationState.startsWith("walk_");
        const stride = isWalking ? Math.sin(this.animationTime * 12) * 3.5 : 0;
        const bob = isWalking
            ? Math.abs(Math.sin(this.animationTime * 12)) * 1.5
            : Math.sin(this.animationTime * 3) * 0.8;

        ctx.save();
        ctx.translate(cx, cy - bob);

        // Rotate character to face current direction
        const angleMap = {
            right: 0,
            down: Math.PI / 2,
            left: Math.PI,
            up: -Math.PI / 2
        };
        ctx.rotate(angleMap[this.direction] ?? 0);

        // Ground shadow
        ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
        ctx.beginPath();
        ctx.ellipse(0, 2, this.width * 0.44, this.height * 0.38, 0, 0, Math.PI * 2);
        ctx.fill();

        // Feet / boots (animated stride when walking)
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(-4 + stride, -9, 8, 5);
        ctx.fillRect(-4 - stride, 4, 8, 5);

        // Medical backpack (behind torso)
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = "#dc2626";
        ctx.lineWidth = 1.5;
        ctx.fillRect(-13, -7, 7, 14);
        ctx.strokeRect(-13, -7, 7, 14);

        // Red cross on backpack
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(-10.5, -3, 2, 6);
        ctx.fillRect(-12.5, -1, 6, 2);

        // Emergency uniform torso (high-vis jacket)
        ctx.fillStyle = "#ef4444";
        ctx.strokeStyle = "#fee2e2";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(-6, -10, 14, 20, 4);
        ctx.fill();
        ctx.stroke();

        // Reflective vest stripe
        ctx.fillStyle = "#fde047";
        ctx.fillRect(-2, -9, 3, 18);

        // Arms
        ctx.fillStyle = "#dc2626";
        ctx.fillRect(-2 - stride * 0.6, -13, 7, 4);
        ctx.fillRect(-2 + stride * 0.6, 9, 7, 4);

        // Head / helmet
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(4, 0, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Visor
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(7.5, 0, 3.5, -Math.PI / 2, Math.PI / 2);
        ctx.fill();

        ctx.restore();
    }
}
