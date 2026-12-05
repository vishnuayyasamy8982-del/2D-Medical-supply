/**
 * Player entity foundation for future emergency vehicle controls.
 */
export class Player {
    /**
     * @param {{ x?: number, y?: number }} [options]
     */
    constructor(options = {}) {
        this.x = options.x ?? 0;
        this.y = options.y ?? 0;
        this.width = 40;
        this.height = 40;
    }
}
