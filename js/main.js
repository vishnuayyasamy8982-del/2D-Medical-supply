import { GameEngine } from "./gameEngine.js";
import { UIController } from "./ui.js";
import { LEVELS } from "./levels.js";

/**
 * Bootstraps the G0994 - MEDICAL SUPPLY application.
 */
export function initApp() {
    const canvas = document.getElementById("gameCanvas");
    if (!canvas) {
        return;
    }

    const ui = new UIController({
        levels: LEVELS,
        onSelectLevel: (level) => {
            engine.loadLevelEnvironment(level.id);
        },
        onReturnToMenu: () => {
            engine.clearLevelEnvironment();
        }
    });
    const engine = new GameEngine(canvas, {
        levels: LEVELS,
        onSupplyCollected: (summary) => {
            ui.updateHud(summary);
        },
        onMissionCompleted: (progress) => {
            ui.showMissionCompleted(progress);
        },
        onMissionFailed: () => {
            ui.showMissionFailed();
        }
    });

    ui.startLoading(() => {
        engine.initialize();
        engine.startBackgroundAnimation();
        ui.showMainMenu();
    });
}
