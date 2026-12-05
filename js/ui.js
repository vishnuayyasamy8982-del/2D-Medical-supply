/**
 * Manages the loading screen, main menu, and modal navigation.
 */
export class UIController {
    /**
     * @param {{ levels?: Array<object> }} [options]
     */
    constructor(options = {}) {
        this.levels = options.levels || [];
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

        this.missionCompleteModal = document.getElementById("missionCompleteModal");
        this.completeDelivered = document.getElementById("completeDelivered");
        this.completeTime = document.getElementById("completeTime");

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
            this.showOverlay(this.howToPlayModal);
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

        document.getElementById("btnBackFromHowToPlay")?.addEventListener("click", () => {
            this.showMainMenu();
        });

        document.getElementById("btnBackFromSettings")?.addEventListener("click", () => {
            this.showMainMenu();
        });

        document.getElementById("btnHudMenu")?.addEventListener("click", () => {
            this.showMainMenu();
        });

        document.getElementById("btnContinueMission")?.addEventListener("click", () => {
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
            if (this.settingsFeedback) {
                this.settingsFeedback.textContent = `${label} ${input.checked ? "enabled" : "disabled"}.`;
            }
        });
    }

    /**
     * Renders the 5 level cards with lock/unlock state.
     */
    renderLevelCards() {
        if (!this.levelGrid) {
            return;
        }

        this.levelGrid.innerHTML = "";
        this.levels.forEach((level) => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = `level-card${level.unlocked ? "" : " is-locked"}`;
            card.disabled = !level.unlocked;
            card.setAttribute("role", "listitem");

            card.innerHTML = `
                <div>
                    <div class="level-card-top">
                        <span>${level.name}</span>
                        <span>${level.unlocked ? "UNLOCKED" : "LOCKED"}</span>
                    </div>
                    <p class="level-card-desc">${level.description}</p>
                </div>
                <span class="level-card-status">${level.unlocked ? "Ready" : "Complete previous level"}</span>
            `;

            card.addEventListener("click", () => {
                if (!level.unlocked) {
                    return;
                }
                this.showOverlay(null);
                this.setHudVisible(true);
                if (typeof this.onSelectLevel === "function") {
                    this.onSelectLevel(level);
                }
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
            this.howToPlayModal,
            this.settingsModal,
            this.missionCompleteModal,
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
        if (this.hudFirstAid) this.hudFirstAid.textContent = String(summary.firstAid ?? 0);
        if (this.hudMedicine) this.hudMedicine.textContent = String(summary.medicine ?? 0);
        if (this.hudInjection) this.hudInjection.textContent = String(summary.injection ?? 0);
        if (this.hudEquipment) this.hudEquipment.textContent = String(summary.equipment ?? 0);
        if (this.hudTotal) this.hudTotal.textContent = String(summary.total ?? 0);
        if (this.hudDelivered) this.hudDelivered.textContent = String(summary.delivered ?? 0);
        if (this.hudRemaining) this.hudRemaining.textContent = String(summary.remaining ?? 0);
        if (this.hudProgress) this.hudProgress.textContent = `${summary.percent ?? 0}%`;
    }

    /**
     * Displays the Mission Completed modal with delivery stats.
     * @param {{ delivered: number, completionTimeSeconds: number }} progress
     */
    showMissionCompleted(progress) {
        if (this.completeDelivered) {
            this.completeDelivered.textContent = String(progress.delivered ?? 0);
        }
        if (this.completeTime) {
            this.completeTime.textContent = `${(progress.completionTimeSeconds ?? 0).toFixed(1)}s`;
        }
        this.showOverlay(this.missionCompleteModal);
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
