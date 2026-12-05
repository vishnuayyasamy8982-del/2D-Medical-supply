import { EnvironmentRenderer } from "./environment.js";
import { Player } from "./player.js";
import { createLevelSupplies } from "./medicalSupplies.js";
import { CollectionSystem } from "./collectionSystem.js";
import { buildMapColliders } from "./collisionSystem.js";
import { DeliverySystem } from "./deliverySystem.js";
import { RoadblockSystem } from "./roadblockSystem.js";
import { MovingObstacleSystem } from "./movingObstacles.js";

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
        this.collectionSystem = new CollectionSystem();
        this.deliverySystem = new DeliverySystem();
        this.roadblockSystem = new RoadblockSystem();
        this.movingObstacleSystem = new MovingObstacleSystem();
        this.audio = config.audio || null;
        this.onSupplyCollected = config.onSupplyCollected || null;
        this.onMissionCompleted = config.onMissionCompleted || null;
        this.onMissionFailed = config.onMissionFailed || null;
        this.activeLevel = null;
        this.remainingTime = null;
        this.missionFailed = false;
        this.activeSupplies = [];
        this.activeColliders = [];
        this.isInitialized = false;
        this.animationFrameId = null;
        this.lastTimestamp = 0;
        this.bgOffset = 0;

        this.pressedKeys = new Set();
        this.touchVector = { x: 0, y: 0 };
        this.bindInputEvents();
    }

    /**
     * Binds keyboard and focus-loss events for responsive movement.
     */
    bindInputEvents() {
        const movementKeys = new Set([
            "KeyW", "KeyA", "KeyS", "KeyD",
            "ArrowUp", "ArrowLeft", "ArrowDown", "ArrowRight"
        ]);

        window.addEventListener("keydown", (event) => {
            if (movementKeys.has(event.code)) {
                if (this.activeLevel) {
                    event.preventDefault();
                }
                this.pressedKeys.add(event.code);
            } else if (event.code === "KeyE" && !event.repeat && this.activeLevel) {
                this.handleCollectAction();
            }
        });

        window.addEventListener("keyup", (event) => {
            this.pressedKeys.delete(event.code);
        });

        window.addEventListener("blur", () => {
            this.clearInputState();
        });

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                this.clearInputState();
            }
        });
    }

    /**
     * Clears all active keyboard and touch inputs.
     */
    clearInputState() {
        this.pressedKeys.clear();
        this.touchVector.x = 0;
        this.touchVector.y = 0;
    }

    /**
     * Sets a normalized or raw input vector for future mobile touch controls.
     * @param {number} x
     * @param {number} y
     */
    setTouchInputVector(x, y) {
        this.touchVector.x = x;
        this.touchVector.y = y;
    }

    /**
     * Computes the combined movement vector from keyboard and touch inputs.
     * @returns {{ x: number, y: number }}
     */
    getMovementVector() {
        let x = this.touchVector.x;
        let y = this.touchVector.y;

        if (this.pressedKeys.has("KeyA") || this.pressedKeys.has("ArrowLeft")) x -= 1;
        if (this.pressedKeys.has("KeyD") || this.pressedKeys.has("ArrowRight")) x += 1;
        if (this.pressedKeys.has("KeyW") || this.pressedKeys.has("ArrowUp")) y -= 1;
        if (this.pressedKeys.has("KeyS") || this.pressedKeys.has("ArrowDown")) y += 1;

        return { x, y };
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
                if (!this.deliverySystem.missionCompleted && !this.missionFailed && this.remainingTime !== null) {
                    this.remainingTime = Math.max(0, this.remainingTime - deltaSeconds);
                    if (this.remainingTime <= 0) {
                        this.missionFailed = true;
                        this.clearInputState();
                        this.emitHudUpdate();
                        this.audio?.playFail();
                        if (typeof this.onMissionFailed === "function") {
                            this.onMissionFailed();
                        }
                    }
                }
                this.movingObstacleSystem.update(deltaSeconds);
                const combinedColliders = [
                    ...this.activeColliders,
                    ...this.roadblockSystem.getColliders(),
                    ...this.movingObstacleSystem.getColliders()
                ];
                this.player.update(
                    deltaSeconds,
                    this.getMovementVector(),
                    { width: this.canvas.width, height: this.canvas.height },
                    combinedColliders
                );
                if (this.roadblockSystem.update(deltaSeconds, this.player)) {
                    this.audio?.playWarning();
                }
                for (const item of this.activeSupplies) {
                    item.update(this.player);
                }
                this.collectionSystem.update(deltaSeconds);
                const prevZone = this.deliverySystem.activeZone;
                this.deliverySystem.update(
                    this.player,
                    this.activeLevel.map.deliveryZones || [],
                    deltaSeconds
                );
                if (prevZone !== this.deliverySystem.activeZone || Math.floor(now / 1000) !== Math.floor((now - deltaSeconds * 1000) / 1000)) {
                    this.emitHudUpdate();
                }
                this.environment.render(
                    this.ctx,
                    this.canvas.width,
                    this.canvas.height,
                    this.activeLevel.map,
                    now,
                    this.player,
                    this.activeSupplies
                );
                this.collectionSystem.renderFeedback(this.ctx);
                this.deliverySystem.renderFeedback(this.ctx);
                this.roadblockSystem.render(this.ctx, now);
                this.movingObstacleSystem.render(this.ctx, now);
                this.roadblockSystem.renderWarning(this.ctx, this.canvas.width);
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
        if (!level) {
            return;
        }
        this.activeLevel = level;
        this.missionFailed = false;
        this.remainingTime = level.timeLimitSeconds ?? null;
        this.activeSupplies = createLevelSupplies(level.map?.supplies || []);
        this.activeColliders = buildMapColliders(level.map);
        this.collectionSystem.reset();
        this.deliverySystem.reset(this.activeSupplies.length);
        const maxRoadblocks = level.id === 1 ? 1 : 3;
        this.roadblockSystem.reset(level.map?.roadblockSlots || [], 12, maxRoadblocks);
        this.movingObstacleSystem.reset(level.map?.movingObstacles || []);
        const start = level.playerStart || { x: 110, y: 254 };
        this.player.setPosition(start.x, start.y);
        this.player.setAnimationState("idle");
        this.player.setDirection("right");
        this.emitHudUpdate();
    }

    /**
     * Emits combined collection and delivery progress to the HUD.
     */
    emitHudUpdate() {
        if (typeof this.onSupplyCollected === "function") {
            const summary = this.collectionSystem.getSummary();
            const progress = this.deliverySystem.getProgress(summary.total);
            const elapsedSeconds = this.deliverySystem.missionCompleted
                ? this.deliverySystem.completionTimeSeconds
                : Math.max(0, (performance.now() - this.deliverySystem.startTime) / 1000);
            const displaySeconds = this.remainingTime !== null ? this.remainingTime : elapsedSeconds;
            const isLowTime = this.remainingTime !== null && this.remainingTime <= 30;

            this.onSupplyCollected({
                ...summary,
                ...progress,
                levelName: this.activeLevel?.name || "Level 1",
                missionName: this.activeLevel?.missionName || this.activeLevel?.description || "Emergency Dispatch",
                elapsedSeconds: displaySeconds,
                isLowTime,
                health: 100,
                nearbyZone: this.deliverySystem.activeZone?.label || null
            });
        }
    }

    /**
     * Handles pressing E to deliver supplies (if in a delivery zone) or collect nearby supplies.
     */
    handleCollectAction() {
        if (this.deliverySystem.activeZone) {
            const result = this.deliverySystem.deliver(this.collectionSystem);
            if (result) {
                this.emitHudUpdate();
                if (result.completed) {
                    this.audio?.playComplete();
                    if (typeof this.onMissionCompleted === "function") {
                        this.onMissionCompleted(
                            this.deliverySystem.getProgress(this.collectionSystem.totalCollected)
                        );
                    }
                } else {
                    this.audio?.playDeliver();
                }
                return;
            }
        }

        const collected = this.collectionSystem.collectNearest(this.activeSupplies, this.player);
        if (collected) {
            this.audio?.playCollect();
            this.emitHudUpdate();
        }
    }

    /**
     * Clears the active level and returns to the animated menu background.
     */
    clearLevelEnvironment() {
        this.activeLevel = null;
        this.activeSupplies = [];
        this.activeColliders = [];
        this.collectionSystem.reset();
        this.clearInputState();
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
