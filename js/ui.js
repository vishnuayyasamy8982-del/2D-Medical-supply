/**
 * Manages the loading screen and UI overlay elements.
 */
export class UIController {
    constructor() {
        this.loadingScreen = document.getElementById("loadingScreen");
        this.loadingBarFill = document.getElementById("loadingBarFill");
        this.loadingStatus = document.getElementById("loadingStatus");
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
