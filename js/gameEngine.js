/**
 * Core canvas and loop foundation for G0994 - MEDICAL SUPPLY.
 */
export class GameEngine {
    /**
     * @param {HTMLCanvasElement} canvas
     * @param {{ levels: Array<object> }} config
     */
    constructor(canvas, config) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.levels = config.levels || [];
        this.isInitialized = false;
    }

    /**
     * Prepares the engine state without starting gameplay.
     */
    initialize() {
        this.isInitialized = true;
    }

    /**
     * Renders a clean standby frame on the canvas after loading completes.
     */
    renderStandbyScreen() {
        if (!this.ctx) {
            return;
        }

        const { width, height } = this.canvas;
        this.ctx.clearRect(0, 0, width, height);

        this.ctx.fillStyle = "#131e33";
        this.ctx.fillRect(0, 0, width, height);

        this.ctx.fillStyle = "#f8fafc";
        this.ctx.font = "700 28px system-ui, -apple-system, sans-serif";
        this.ctx.textAlign = "center";
        this.ctx.fillText("G0994 - MEDICAL SUPPLY", width / 2, height / 2 - 14);

        this.ctx.fillStyle = "#94a3b8";
        this.ctx.font = "400 16px system-ui, -apple-system, sans-serif";
        this.ctx.fillText(
            `System Ready • ${this.levels.length} Levels Configured`,
            width / 2,
            height / 2 + 20
        );
    }
}
