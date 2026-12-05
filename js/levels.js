import { SUPPLY_TYPES } from "./medicalSupplies.js";

/**
 * Scalable 5-level configuration registry with expandable 2D map layouts.
 * Coordinates are based on the 960x540 logical canvas.
 */
export const LEVELS = Object.freeze([
    {
        id: 1,
        name: "Level 1",
        missionName: "FIRST RESPONSE",
        description: "Collect 2 First Aid Kits, 2 Medicine Boxes, and 1 Injection Box, then deliver all 5 to Main Hospital.",
        unlocked: true,
        playerStart: { x: 110, y: 254 },
        map: {
            roads: [
                { x: 60, y: 235, w: 840, h: 70 },
                { x: 220, y: 60, w: 70, h: 420 },
                { x: 670, y: 60, w: 70, h: 420 }
            ],
            buildings: [
                { type: "warehouse", x: 70, y: 90, w: 120, h: 90 },
                { type: "hospital", x: 770, y: 90, w: 130, h: 100 },
                { type: "house", x: 340, y: 95, w: 75, h: 60, color: "#b45309" },
                { type: "house", x: 450, y: 95, w: 75, h: 60, color: "#9a3412" },
                { type: "city", x: 350, y: 350, w: 110, h: 95, color: "#475569" },
                { type: "city", x: 500, y: 350, w: 120, h: 95, color: "#334155" },
                { type: "house", x: 75, y: 360, w: 90, h: 70, color: "#a16207" }
            ],
            trees: [
                { x: 575, y: 125, r: 16 },
                { x: 615, y: 145, r: 13 },
                { x: 120, y: 470, r: 15 },
                { x: 820, y: 390, r: 18 },
                { x: 865, y: 425, r: 14 }
            ],
            obstacles: [],
            deliveryZones: [
                { x: 765, y: 205, w: 120, h: 36, label: "Main Hospital" }
            ],
            supplies: [
                { id: "l1_s1", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 135, y: 195 },
                { id: "l1_s2", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 242, y: 256 },
                { id: "l1_s3", type: SUPPLY_TYPES.MEDICINE_BOX, x: 420, y: 258 },
                { id: "l1_s4", type: SUPPLY_TYPES.MEDICINE_BOX, x: 560, y: 255 },
                { id: "l1_s5", type: SUPPLY_TYPES.EMERGENCY_INJECTION_BOX, x: 692, y: 140 }
            ],
            roadblockSlots: [
                { x: 225, y: 120, w: 60, h: 24 },
                { x: 675, y: 320, w: 60, h: 24 }
            ]
        }
    },
    {
        id: 2,
        name: "Level 2",
        missionName: "BLOCKED ROUTES",
        description: "Collect 2 First Aid Kits, 2 Medicine Boxes, 2 Injection Boxes, and 1 Equipment Box, then deliver all 7 to Emergency Medical Center.",
        unlocked: false,
        playerStart: { x: 75, y: 125 },
        map: {
            roads: [
                { x: 50, y: 110, w: 860, h: 64 },
                { x: 50, y: 360, w: 860, h: 64 },
                { x: 180, y: 110, w: 64, h: 314 },
                { x: 460, y: 110, w: 64, h: 314 },
                { x: 740, y: 110, w: 64, h: 314 }
            ],
            buildings: [
                { type: "warehouse", x: 55, y: 205, w: 100, h: 90 },
                { type: "hospital", x: 820, y: 205, w: 110, h: 95 },
                { type: "house", x: 270, y: 200, w: 70, h: 60, color: "#b45309" },
                { type: "city", x: 355, y: 200, w: 85, h: 85, color: "#475569" },
                { type: "city", x: 550, y: 200, w: 95, h: 85, color: "#334155" },
                { type: "house", x: 660, y: 205, w: 65, h: 60, color: "#9a3412" }
            ],
            trees: [
                { x: 300, y: 305, r: 15 },
                { x: 615, y: 310, r: 15 },
                { x: 120, y: 465, r: 14 },
                { x: 850, y: 70, r: 16 }
            ],
            obstacles: [],
            deliveryZones: [
                { x: 815, y: 310, w: 115, h: 36, label: "Emergency Medical Center" }
            ],
            supplies: [
                { id: "l2_s1", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 200, y: 130 },
                { id: "l2_s2", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 200, y: 380 },
                { id: "l2_s3", type: SUPPLY_TYPES.MEDICINE_BOX, x: 340, y: 130 },
                { id: "l2_s4", type: SUPPLY_TYPES.MEDICINE_BOX, x: 340, y: 380 },
                { id: "l2_s5", type: SUPPLY_TYPES.EMERGENCY_INJECTION_BOX, x: 480, y: 250 },
                { id: "l2_s6", type: SUPPLY_TYPES.EMERGENCY_INJECTION_BOX, x: 620, y: 380 },
                { id: "l2_s7", type: SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX, x: 620, y: 130 }
            ],
            roadblockSlots: [
                { x: 465, y: 120, w: 54, h: 24 },
                { x: 185, y: 250, w: 54, h: 24 },
                { x: 745, y: 210, w: 54, h: 24 },
                { x: 560, y: 375, w: 28, h: 42 }
            ]
        }
    },
    {
        id: 3,
        name: "Level 3",
        description: "Moving obstacles and changing road layouts.",
        unlocked: false,
        map: {
            roads: [
                { x: 60, y: 235, w: 840, h: 70 },
                { x: 445, y: 50, w: 70, h: 440 }
            ],
            buildings: [
                { type: "warehouse", x: 80, y: 90, w: 115, h: 85 },
                { type: "hospital", x: 760, y: 355, w: 125, h: 95 }
            ],
            trees: [
                { x: 260, y: 140, r: 15 },
                { x: 680, y: 140, r: 15 }
            ],
            obstacles: [],
            deliveryZones: [
                { x: 760, y: 310, w: 110, h: 36, label: "DELIVERY ZONE" }
            ],
            supplies: [
                { id: "l3_s1", type: SUPPLY_TYPES.EMERGENCY_INJECTION_BOX, x: 465, y: 130 },
                { id: "l3_s2", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 280, y: 256 },
                { id: "l3_s3", type: SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX, x: 620, y: 254 }
            ]
        }
    },
    {
        id: 4,
        name: "Level 4",
        description: "Multiple deliveries with countdown constraints.",
        unlocked: false,
        map: {
            roads: [
                { x: 60, y: 120, w: 840, h: 64 },
                { x: 60, y: 350, w: 840, h: 64 },
                { x: 240, y: 60, w: 64, h: 420 },
                { x: 650, y: 60, w: 64, h: 420 }
            ],
            buildings: [
                { type: "warehouse", x: 80, y: 215, w: 110, h: 90 },
                { type: "hospital", x: 765, y: 215, w: 120, h: 95 }
            ],
            trees: [
                { x: 460, y: 260, r: 18 }
            ],
            obstacles: [],
            deliveryZones: [
                { x: 765, y: 72, w: 110, h: 36, label: "ZONE A" },
                { x: 765, y: 428, w: 110, h: 36, label: "ZONE B" }
            ],
            supplies: [
                { id: "l4_s1", type: SUPPLY_TYPES.MEDICINE_BOX, x: 260, y: 140 },
                { id: "l4_s2", type: SUPPLY_TYPES.EMERGENCY_INJECTION_BOX, x: 460, y: 140 },
                { id: "l4_s3", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 460, y: 370 },
                { id: "l4_s4", type: SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX, x: 665, y: 370 }
            ]
        }
    },
    {
        id: 5,
        name: "Level 5",
        description: "Advanced emergency delivery challenge with dynamic roadblocks and limited time.",
        unlocked: false,
        map: {
            roads: [
                { x: 45, y: 95, w: 870, h: 60 },
                { x: 45, y: 240, w: 870, h: 60 },
                { x: 45, y: 385, w: 870, h: 60 },
                { x: 160, y: 60, w: 60, h: 420 },
                { x: 450, y: 60, w: 60, h: 420 },
                { x: 740, y: 60, w: 60, h: 420 }
            ],
            buildings: [
                { type: "warehouse", x: 50, y: 170, w: 90, h: 60 },
                { type: "hospital", x: 820, y: 310, w: 105, h: 65 }
            ],
            trees: [
                { x: 330, y: 195, r: 14 },
                { x: 620, y: 340, r: 14 }
            ],
            obstacles: [],
            deliveryZones: [
                { x: 815, y: 190, w: 105, h: 36, label: "EMERGENCY ZONE" }
            ],
            supplies: [
                { id: "l5_s1", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 175, y: 112 },
                { id: "l5_s2", type: SUPPLY_TYPES.MEDICINE_BOX, x: 468, y: 112 },
                { id: "l5_s3", type: SUPPLY_TYPES.EMERGENCY_INJECTION_BOX, x: 468, y: 402 },
                { id: "l5_s4", type: SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX, x: 755, y: 256 }
            ]
        }
    }
]);
