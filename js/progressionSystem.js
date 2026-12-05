const STORAGE_KEY = "g0994_progression_v1";

/**
 * Manages level unlocking, completion tracking, best times, and total deliveries.
 */
export class ProgressionSystem {
    constructor() {
        this.state = this.load();
    }

    /**
     * Returns a clean default progression state.
     */
    getDefaultState() {
        return {
            unlockedLevels: [1],
            completedLevels: [],
            bestTimes: {},
            totalDelivered: 0
        };
    }

    /**
     * Safely loads progression from localStorage, falling back to defaults on invalid data.
     */
    load() {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                return this.getDefaultState();
            }
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== "object") {
                return this.getDefaultState();
            }

            const unlocked = Array.isArray(parsed.unlockedLevels)
                ? parsed.unlockedLevels.filter((id) => Number.isInteger(id) && id >= 1 && id <= 5)
                : [1];
            if (!unlocked.includes(1)) {
                unlocked.unshift(1);
            }

            const completed = Array.isArray(parsed.completedLevels)
                ? parsed.completedLevels.filter((id) => Number.isInteger(id) && id >= 1 && id <= 5)
                : [];

            const bestTimes = parsed.bestTimes && typeof parsed.bestTimes === "object"
                ? parsed.bestTimes
                : {};

            const totalDelivered = Number.isFinite(parsed.totalDelivered) && parsed.totalDelivered >= 0
                ? parsed.totalDelivered
                : 0;

            return {
                unlockedLevels: Array.from(new Set(unlocked)),
                completedLevels: Array.from(new Set(completed)),
                bestTimes,
                totalDelivered
            };
        } catch {
            return this.getDefaultState();
        }
    }

    /**
     * Persists current progression state to localStorage.
     */
    save() {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
        } catch {
            // Ignore storage errors in restricted contexts
        }
    }

    isUnlocked(levelId) {
        return this.state.unlockedLevels.includes(levelId);
    }

    isCompleted(levelId) {
        return this.state.completedLevels.includes(levelId);
    }

    getBestTime(levelId) {
        const t = this.state.bestTimes[levelId];
        return typeof t === "number" ? t : null;
    }

    /**
     * Records genuine level completion, updates best time, and unlocks the next level.
     * @param {number} levelId
     * @param {number} completionTimeSeconds
     * @param {number} deliveredCount
     */
    recordCompletion(levelId, completionTimeSeconds, deliveredCount) {
        if (!this.state.completedLevels.includes(levelId)) {
            this.state.completedLevels.push(levelId);
        }

        const prevBest = this.state.bestTimes[levelId];
        if (typeof prevBest !== "number" || completionTimeSeconds < prevBest) {
            this.state.bestTimes[levelId] = completionTimeSeconds;
        }

        this.state.totalDelivered += Math.max(0, deliveredCount || 0);

        const nextLevelId = levelId + 1;
        if (nextLevelId <= 5 && !this.state.unlockedLevels.includes(nextLevelId)) {
            this.state.unlockedLevels.push(nextLevelId);
        }

        this.save();
    }

    /**
     * Resets all progression back to Level 1 unlocked only.
     */
    resetProgress() {
        this.state = this.getDefaultState();
        this.save();
    }
}
