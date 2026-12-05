/**
 * Scalable 5-level configuration registry.
 * Level gameplay mechanics will be implemented in subsequent phases.
 */
export const LEVELS = Object.freeze([
    {
        id: 1,
        name: "Level 1",
        description: "Basic medical supply collection and delivery."
    },
    {
        id: 2,
        name: "Level 2",
        description: "Roadblocks and alternative delivery routes."
    },
    {
        id: 3,
        name: "Level 3",
        description: "Moving obstacles and changing road layouts."
    },
    {
        id: 4,
        name: "Level 4",
        description: "Multiple deliveries with countdown constraints."
    },
    {
        id: 5,
        name: "Level 5",
        description: "Advanced emergency delivery challenge with dynamic roadblocks and limited time."
    }
]);
