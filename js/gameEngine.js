import { EnvironmentRenderer } from "./environment.js";
import { Player } from "./player.js";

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
        this.environment = new EnvironmentRenderer();
        this.player = new Player({ x: 110, y: 254, direction: "right" });
        this.activeLevel = null;
        this.isInitialized = false;
        this.animationFrameId = null;
        this.lastTimestamp = 0;
        this.bgOffset = 0;
    }

    /**
     * Prepares the engine state without starting gameplay.
     */
    initialize() {
        this.isInitialized = true;
    }

    /**
     * Starts a subtle animated emergency-themed background on the canvas.
     */
    startBackgroundAnimation() {
        if (!this.ctx || this.animationFrameId !== null) {
            return;
        }

        const renderFrame = (timestamp) => {
            const now = timestamp || 0;
            const deltaSeconds = this.lastTimestamp ? Math.min((now - this.lastTimestamp) / 1000, 0.1) : 0;
            this.lastTimestamp = now;

            this.bgOffset = (this.bgOffset + 0.35) % 48;
            if (this.activeLevel && this.activeLevel.map) {
                this.player.update(deltaSeconds);
                this.environment.render(
                    this.ctx,
                    this.canvas.width,
                    this.canvas.height,
                    this.activeLevel.map,
                    now,
                    this.player
                );
            } else {
                this.renderAnimatedBackground(now);
            }
            this.animationFrameId = window.requestAnimationFrame(renderFrame);
        };

        this.animationFrameId = window.requestAnimationFrame(renderFrame);
    }

    /**
     * Loads a level's 2D environment onto the canvas.
     * @param {number} levelId
     */
    loadLevelEnvironment(levelId) {
        const level = this.levels.find((item) => item.id === levelId);
        if (!level || !level.unlocked) {
            return;
        }
        this.activeLevel = level;
        this.player.setPosition(110, 254);
        this.player.setAnimationState("idle");
        this.player.setDirection("right");
    }

    /**
     * Clears the active level and returns to the animated menu background.
     */
    clearLevelEnvironment() {
        this.activeLevel = null;
    }

    /**
     * Draws subtle moving grid lines and emergency beacon glow.
     * @param {number} timestamp
     */
    renderAnimatedBackground(timestamp) {
        const { width, height } = this.canvas;
        const ctx = this.ctx;

        ctx.fillStyle = "#0b1220";
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = "rgba(148, 163, 184, 0.07)";
        ctx.lineWidth = 1;

        for (let x = -48 + this.bgOffset; x < width; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }

        for (let y = -48 + this.bgOffset; y < height; y += 48) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }

        const pulse = 0.08 + 0.05 * Math.sin(timestamp * 0.0025);
        const gradient = ctx.createRadialGradient(
            width * 0.5,
            height * 0.5,
            30,
            width * 0.5,
            height * 0.5,
            width * 0.55
        );
        gradient.addColorStop(0, `rgba(239, 68, 68, ${pulse})`);
        gradient.addColorStop(1, "rgba(11, 18, 32, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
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
