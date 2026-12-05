import { ProgressionSystem } from "./progressionSystem.js";

/**
 * Manages the loading screen, main menu, and modal navigation.
 */
export class UIController {
    /**
     * @param {{ levels?: Array<object> }} [options]
     */
    constructor(options = {}) {
        this.levels = options.levels || [];
        this.audio = options.audio || null;
        this.progression = new ProgressionSystem();
        this.onSelectLevel = options.onSelectLevel || null;
        this.onReturnToMenu = options.onReturnToMenu || null;
        this.settings = {
            sfx: true,
            music: true,
            effects: true
        };

        this.loadingScreen = document.getElementById("loadingScreen");
        this.loadingBarFill = document.getElementById("loadingBarFill");
        this.loadingStatus = document.getElementById("loadingStatus");

        this.mainMenu = document.getElementById("mainMenu");
        this.levelSelectScreen = document.getElementById("levelSelectScreen");
        this.howToPlayModal = document.getElementById("howToPlayModal");
        this.settingsModal = document.getElementById("settingsModal");
        this.exitModal = document.getElementById("exitModal");

        this.levelGrid = document.getElementById("levelGrid");
        this.levelFeedback = document.getElementById("levelFeedback");
        this.settingsFeedback = document.getElementById("settingsFeedback");
        this.exitMessage = document.getElementById("exitMessage");

        this.gameHud = document.getElementById("gameHud");
        this.hudFirstAid = document.getElementById("hudFirstAid");
        this.hudMedicine = document.getElementById("hudMedicine");
        this.hudInjection = document.getElementById("hudInjection");
        this.hudEquipment = document.getElementById("hudEquipment");
        this.hudTotal = document.getElementById("hudTotal");
        this.hudDelivered = document.getElementById("hudDelivered");
        this.hudRemaining = document.getElementById("hudRemaining");
        this.hudProgress = document.getElementById("hudProgress");
        this.hudProgressBar = document.getElementById("hudProgressBar");

        this.hudLevel = document.getElementById("hudLevel");
        this.hudMissionName = document.getElementById("hudMissionName");
        this.hudTimer = document.getElementById("hudTimer");
        this.hudHealthText = document.getElementById("hudHealthText");
        this.hudHealthBar = document.getElementById("hudHealthBar");
        this.hudStatus = document.getElementById("hudStatus");
        this.hudObjective = document.getElementById("hudObjective");
        this.hudNearbyZone = document.getElementById("hudNearbyZone");
        this.hudNotification = document.getElementById("hudNotification");
        this.hudNotificationTimer = null;

        this.tutorialStepBadge = document.getElementById("tutorialStepBadge");
        this.tutorialTitle = document.getElementById("tutorialTitle");
        this.tutorialBody = document.getElementById("tutorialBody");
        this.btnTutPrev = document.getElementById("btnTutPrev");
        this.btnTutNext = document.getElementById("btnTutNext");
        this.tutorialStep = 0;
        this.tutorialSteps = [
            {
                title: "PLAYER MOVEMENT",
                html: `<p>Use <strong>WASD</strong> or <strong>Arrow Keys</strong> to move your emergency worker in any direction, including diagonals.</p>
                       <div class="tutorial-keys"><span class="keycap">W</span><span class="keycap">A</span><span class="keycap">S</span><span class="keycap">D</span><span class="keycap">↑ ↓ ← →</span></div>`
            },
            {
                title: "COLLECTING SUPPLIES",
                html: `<p>Approach any glowing medical supply (First Aid Kit, Medicine Box, Injection Box, Equipment Box) and press <strong>E</strong> to collect it.</p>
                       <div class="tutorial-keys"><span class="keycap">E</span> <span>Collect Highlighted Supply</span></div>`
            },
            {
                title: "DELIVERING TO HOSPITALS",
                html: `<p>Enter a green pulsing <strong>Hospital Delivery Zone</strong> and press <strong>E</strong> to deliver your carried supplies and update mission progress.</p>
                       <div class="tutorial-keys"><span class="keycap">E</span> <span>Deliver at Hospital Zone</span></div>`
            },
            {
                title: "ROADBLOCKS & HAZARDS",
                html: `<p>Watch for dynamic roadblocks (fallen trees, barriers, broken vehicles) and moving patrol vehicles. Use alternative routes to reach every hospital.</p>`
            },
            {
                title: "HEALTH & MISSION TIMERS",
                html: `<p>Monitor your <strong>Player Health</strong>, <strong>Delivery Progress Bar</strong>, and <strong>Countdown Timer</strong> in the HUD. Complete all deliveries before time expires!</p>`
            }
        ];

        this.missionCompleteModal = document.getElementById("missionCompleteModal");
        this.missionFailedModal = document.getElementById("missionFailedModal");
        this.completeTitle = this.missionCompleteModal?.querySelector(".panel-title");
        this.completeDelivered = document.getElementById("completeDelivered");
        this.completeTime = document.getElementById("completeTime");

        this.levelIntroModal = document.getElementById("levelIntroModal");
        this.introLevelBadge = document.getElementById("introLevelBadge");
        this.introMissionTitle = document.getElementById("introMissionTitle");
        this.introMissionDesc = document.getElementById("introMissionDesc");
        this.pendingLevel = null;

        this.bindEvents();
        this.renderLevelCards();
    }

    /**
     * Attaches click and change listeners to all menu controls.
     */
    bindEvents() {
        document.getElementById("btnPlayGame")?.addEventListener("click", () => {
            this.showOverlay(this.levelSelectScreen);
        });

        document.getElementById("btnHowToPlay")?.addEventListener("click", () => {
            this.openTutorial(0);
        });

        document.getElementById("btnHudHelp")?.addEventListener("click", () => {
            this.openTutorial(0);
        });

        this.btnTutPrev?.addEventListener("click", () => {
            if (this.tutorialStep > 0) {
                this.openTutorial(this.tutorialStep - 1);
            }
        });

        this.btnTutNext?.addEventListener("click", () => {
            if (this.tutorialStep < this.tutorialSteps.length - 1) {
                this.openTutorial(this.tutorialStep + 1);
            } else {
                this.completeTutorial();
            }
        });

        document.getElementById("btnTutSkip")?.addEventListener("click", () => {
            this.completeTutorial();
        });

        document.getElementById("btnSettings")?.addEventListener("click", () => {
            this.showOverlay(this.settingsModal);
        });

        document.getElementById("btnExit")?.addEventListener("click", () => {
            if (this.exitMessage) {
                this.exitMessage.textContent = "Are you sure you want to exit G0994 - MEDICAL SUPPLY?";
            }
            this.showOverlay(this.exitModal);
        });

        document.getElementById("btnBackFromLevels")?.addEventListener("click", () => {
            this.showMainMenu();
        });

        document.getElementById("btnResetProgress")?.addEventListener("click", () => {
            if (window.confirm("Reset all level progression and best times?")) {
                this.progression.resetProgress();
                this.renderLevelCards();
                if (this.levelFeedback) {
                    this.levelFeedback.textContent = "Progress reset. Only Level 1 is unlocked.";
                }
            }
        });

        document.getElementById("btnBackFromHowToPlay")?.addEventListener("click", () => {
            this.showMainMenu();
        });

        document.getElementById("btnBackFromSettings")?.addEventListener("click", () => {
            this.showMainMenu();
        });

        document.getElementById("btnHudMenu")?.addEventListener("click", () => {
            this.showMainMenu();
        });

        document.getElementById("btnHudRestart")?.addEventListener("click", () => {
            if (this.pendingLevel && typeof this.onSelectLevel === "function") {
                this.onSelectLevel(this.pendingLevel);
            }
        });

        document.getElementById("btnStartMission")?.addEventListener("click", () => {
            if (!this.pendingLevel) {
                return;
            }
            this.showOverlay(null);
            this.setHudVisible(true);
            if (typeof this.onSelectLevel === "function") {
                this.onSelectLevel(this.pendingLevel);
            }
        });

        document.getElementById("btnCancelIntro")?.addEventListener("click", () => {
            this.showOverlay(this.levelSelectScreen);
        });

        document.getElementById("btnContinueMission")?.addEventListener("click", () => {
            this.showMainMenu();
        });

        document.getElementById("btnFailRestart")?.addEventListener("click", () => {
            if (this.pendingLevel && typeof this.onSelectLevel === "function") {
                this.showOverlay(null);
                this.setHudVisible(true);
                this.onSelectLevel(this.pendingLevel);
            }
        });

        document.getElementById("btnFailMenu")?.addEventListener("click", () => {
            this.showMainMenu();
        });

        document.getElementById("btnCancelExit")?.addEventListener("click", () => {
            this.showMainMenu();
        });

        document.getElementById("btnConfirmExit")?.addEventListener("click", () => {
            if (this.exitMessage) {
                this.exitMessage.textContent = "Session ended. You may safely close this browser tab.";
            }
        });

        this.bindSettingToggle("settingSfx", "sfx", "Sound Effects");
        this.bindSettingToggle("settingMusic", "music", "Background Music");
        this.bindSettingToggle("settingEffects", "effects", "Emergency Visual Effects");

        const volumeInput = document.getElementById("settingVolume");
        volumeInput?.addEventListener("input", () => {
            const val = Number(volumeInput.value) / 100;
            this.audio?.setVolume(val);
            if (this.settingsFeedback) {
                this.settingsFeedback.textContent = `Master Volume: ${volumeInput.value}%`;
            }
        });
    }

    /**
     * Binds a settings checkbox to state and updates feedback.
     * @param {string} elementId
     * @param {"sfx" | "music" | "effects"} key
     * @param {string} label
     */
    bindSettingToggle(elementId, key, label) {
        const input = document.getElementById(elementId);
        if (!input) {
            return;
        }

        input.addEventListener("change", () => {
            this.settings[key] = input.checked;
            if (key === "sfx") this.audio?.setSfxEnabled(input.checked);
            if (key === "music") this.audio?.setMusicEnabled(input.checked);
            if (this.settingsFeedback) {
                this.settingsFeedback.textContent = `${label} ${input.checked ? "enabled" : "disabled"}.`;
            }
        });
    }

    /**
     * Checks whether a level is unlocked based on initial config and saved progress.
     * @param {{ id: number, unlocked: boolean }} level
     * @returns {boolean}
     */
    isLevelUnlocked(level) {
        return this.progression.isUnlocked(level.id);
    }

    /**
     * Renders the 5 level cards with lock/unlock, difficulty, and completion state.
     */
    renderLevelCards() {
        if (!this.levelGrid) {
            return;
        }

        this.levelGrid.innerHTML = "";
        this.levels.forEach((level) => {
            const unlocked = this.isLevelUnlocked(level);
            const completed = this.progression.isCompleted(level.id);
            const bestTime = this.progression.getBestTime(level.id);
            const card = document.createElement("button");
            card.type = "button";
            card.className = `level-card${unlocked ? "" : " is-locked"}`;
            card.disabled = !unlocked;
            card.setAttribute("role", "listitem");

            const statusLabel = completed
                ? `COMPLETED${bestTime !== null ? ` • ${bestTime.toFixed(1)}s` : ""}`
                : (unlocked ? "Ready" : "Complete previous level");

            card.innerHTML = `
                <div>
                    <div class="level-card-top">
                        <span>${level.name.toUpperCase()} – ${level.missionName || ""}</span>
                        <span>${unlocked ? "UNLOCKED" : "LOCKED"}</span>
                    </div>
                    <p class="level-card-desc"><strong>${level.difficulty || "NORMAL"}</strong> • ${level.description}</p>
                </div>
                <span class="level-card-status">${statusLabel}</span>
            `;

            card.addEventListener("click", () => {
                if (!this.isLevelUnlocked(level)) {
                    return;
                }
                this.pendingLevel = level;
                if (this.introLevelBadge) this.introLevelBadge.textContent = `${level.name.toUpperCase()} BRIEFING`;
                if (this.introMissionTitle) this.introMissionTitle.textContent = level.missionName || level.name;
                if (this.introMissionDesc) this.introMissionDesc.textContent = level.description;
                this.showOverlay(this.levelIntroModal);
            });

            this.levelGrid.appendChild(card);
        });
    }

    /**
     * Hides all menu overlays and shows the requested one.
     * @param {HTMLElement | null} target
     */
    showOverlay(target) {
        const overlays = [
            this.mainMenu,
            this.levelSelectScreen,
            this.levelIntroModal,
            this.howToPlayModal,
            this.settingsModal,
            this.missionCompleteModal,
            this.missionFailedModal,
            this.exitModal
        ];

        overlays.forEach((overlay) => {
            if (overlay) {
                overlay.classList.add("is-hidden");
            }
        });

        if (target) {
            target.classList.remove("is-hidden");
        }
    }

    /**
     * Opens the interactive tutorial at the given step index.
     * @param {number} stepIndex
     */
    openTutorial(stepIndex = 0) {
        this.tutorialStep = Math.max(0, Math.min(this.tutorialSteps.length - 1, stepIndex));
        const step = this.tutorialSteps[this.tutorialStep];

        if (this.tutorialStepBadge) {
            this.tutorialStepBadge.textContent = `TUTORIAL • STEP ${this.tutorialStep + 1} OF ${this.tutorialSteps.length}`;
        }
        if (this.tutorialTitle) {
            this.tutorialTitle.textContent = step.title;
        }
        if (this.tutorialBody) {
            this.tutorialBody.innerHTML = step.html;
        }
        if (this.btnTutPrev) {
            this.btnTutPrev.disabled = this.tutorialStep === 0;
        }
        if (this.btnTutNext) {
            this.btnTutNext.textContent = this.tutorialStep === this.tutorialSteps.length - 1 ? "Finish ✓" : "Next →";
        }
        this.showOverlay(this.howToPlayModal);
    }

    /**
     * Saves tutorial completion status and returns to the previous view.
     */
    completeTutorial() {
        try {
            window.localStorage.setItem("g0994_tutorial_completed", "true");
        } catch {
            // Ignore storage errors
        }
        this.showOverlay(this.gameHud && !this.gameHud.classList.contains("is-hidden") ? null : this.mainMenu);
    }

    /**
     * Displays the Main Menu.
     */
    showMainMenu() {
        this.setHudVisible(false);
        if (typeof this.onReturnToMenu === "function") {
            this.onReturnToMenu();
        }
        if (this.levelFeedback) {
            this.levelFeedback.textContent = "";
        }
        if (this.settingsFeedback) {
            this.settingsFeedback.textContent = "";
        }
        this.showOverlay(this.mainMenu);
    }

    /**
     * Shows or hides the in-game supply HUD.
     * @param {boolean} visible
     */
    setHudVisible(visible) {
        if (this.gameHud) {
            this.gameHud.classList.toggle("is-hidden", !visible);
        }
    }

    /**
     * Updates the HUD supply counts.
     * @param {{ firstAid: number, medicine: number, injection: number, equipment: number, total: number }} summary
     */
    updateHud(summary) {
        if (this.hudLevel && summary.levelName) this.hudLevel.textContent = summary.levelName;
        if (this.hudMissionName && summary.missionName) this.hudMissionName.textContent = summary.missionName;
        if (this.hudTimer && summary.elapsedSeconds !== undefined) {
            const totalSec = Math.floor(summary.elapsedSeconds);
            const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
            const secs = String(totalSec % 60).padStart(2, "0");
            this.hudTimer.textContent = `${mins}:${secs}`;
            this.hudTimer.classList.toggle("is-warning", Boolean(summary.isLowTime));
        }

        const health = summary.health ?? 100;
        if (this.hudHealthText) this.hudHealthText.textContent = `${health}%`;
        if (this.hudHealthBar) this.hudHealthBar.style.width = `${health}%`;

        if (this.hudStatus) {
            this.hudStatus.textContent = summary.completed ? "COMPLETED" : "ACTIVE";
        }
        if (this.hudObjective) {
            if (summary.completed) {
                this.hudObjective.textContent = "Mission Complete";
            } else if ((summary.total ?? 0) > (summary.delivered ?? 0)) {
                this.hudObjective.textContent = "Deliver to medical zone";
            } else {
                this.hudObjective.textContent = "Collect supplies";
            }
        }
        if (this.hudNearbyZone) {
            this.hudNearbyZone.textContent = summary.nearbyZone || "—";
        }

        if (this.hudFirstAid) this.hudFirstAid.textContent = String(summary.firstAid ?? 0);
        if (this.hudMedicine) this.hudMedicine.textContent = String(summary.medicine ?? 0);
        if (this.hudInjection) this.hudInjection.textContent = String(summary.injection ?? 0);
        if (this.hudEquipment) this.hudEquipment.textContent = String(summary.equipment ?? 0);
        if (this.hudTotal) this.hudTotal.textContent = String(summary.total ?? 0);
        if (this.hudDelivered) this.hudDelivered.textContent = String(summary.delivered ?? 0);
        if (this.hudRemaining) this.hudRemaining.textContent = String(summary.remaining ?? 0);

        const percent = summary.percent ?? 0;
        if (this.hudProgress) this.hudProgress.textContent = `${percent}%`;
        if (this.hudProgressBar) {
            this.hudProgressBar.style.width = `${percent}%`;
            this.hudProgressBar.classList.toggle("is-complete", Boolean(summary.completed));
        }
        if (summary.isLowTime && !summary.completed) {
            this.showHudNotification("WARNING: Less than 30 seconds remaining!");
        }
    }

    /**
     * Displays a temporary mission notification in the HUD.
     * @param {string} message
     */
    showHudNotification(message) {
        if (!this.hudNotification) {
            return;
        }
        this.hudNotification.textContent = message;
        this.hudNotification.classList.remove("is-hidden");
        if (this.hudNotificationTimer) {
            window.clearTimeout(this.hudNotificationTimer);
        }
        this.hudNotificationTimer = window.setTimeout(() => {
            this.hudNotification?.classList.add("is-hidden");
        }, 2400);
    }

    /**
     * Displays the Mission Completed modal with delivery stats.
     * @param {{ delivered: number, completionTimeSeconds: number }} progress
     */
    showMissionCompleted(progress) {
        if (this.completeTitle) {
            this.completeTitle.textContent = this.pendingLevel?.id === 5
                ? "CITYWIDE EMERGENCY RESOLVED!"
                : `${(this.pendingLevel?.name || "LEVEL 1").toUpperCase()} COMPLETED`;
        }
        if (this.completeDelivered) {
            this.completeDelivered.textContent = String(progress.delivered ?? 0);
        }
        if (this.completeTime) {
            this.completeTime.textContent = `${(progress.completionTimeSeconds ?? 0).toFixed(1)}s`;
        }
        if (this.pendingLevel?.id >= 1 && this.pendingLevel?.id <= 5) {
            this.progression.recordCompletion(
                this.pendingLevel.id,
                progress.completionTimeSeconds ?? 0,
                progress.delivered ?? 0
            );
            this.renderLevelCards();
        }
        this.showOverlay(this.missionCompleteModal);
    }

    /**
     * Displays the Mission Failed modal when countdown reaches zero.
     */
    showMissionFailed() {
        this.showOverlay(this.missionFailedModal);
    }

    /**
     * Runs the initial loading sequence and invokes onComplete when ready.
     * @param {() => void} onComplete
     */
    startLoading(onComplete) {
        const steps = [
            { progress: 35, label: "Loading configuration..." },
            { progress: 70, label: "Preparing canvas..." },
            { progress: 100, label: "Ready" }
        ];

        let index = 0;
        const advance = () => {
            if (index >= steps.length) {
                this.hideLoadingScreen();
                if (typeof onComplete === "function") {
                    onComplete();
                }
                return;
            }

            const step = steps[index];
            if (this.loadingBarFill) {
                this.loadingBarFill.style.width = `${step.progress}%`;
            }
            if (this.loadingStatus) {
                this.loadingStatus.textContent = step.label;
            }

            index += 1;
            window.setTimeout(advance, 180);
        };

        advance();
    }

    /**
     * Hides the loading overlay.
     */
    hideLoadingScreen() {
        if (this.loadingScreen) {
            this.loadingScreen.classList.add("is-hidden");
        }
    }
}
