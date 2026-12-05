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
        difficulty: "EASY",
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
        difficulty: "EASY–MEDIUM",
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
        missionName: "DANGER ON THE ROAD",
        difficulty: "MEDIUM",
        description: "Collect 2 First Aid Kits, 2 Medicine Boxes, 2 Injection Boxes, and 2 Equipment Boxes, then deliver all 8 to Main Hospital.",
        unlocked: false,
        playerStart: { x: 85, y: 254 },
        map: {
            roads: [
                { x: 50, y: 100, w: 860, h: 60 },
                { x: 50, y: 240, w: 860, h: 60 },
                { x: 50, y: 380, w: 860, h: 60 },
                { x: 180, y: 100, w: 60, h: 340 },
                { x: 450, y: 100, w: 60, h: 340 },
                { x: 720, y: 100, w: 60, h: 340 }
            ],
            buildings: [
                { type: "warehouse", x: 55, y: 170, w: 105, h: 60 },
                { type: "hospital", x: 800, y: 170, w: 115, h: 60 },
                { type: "city", x: 265, y: 170, w: 155, h: 60, color: "#475569" },
                { type: "city", x: 540, y: 170, w: 150, h: 60, color: "#334155" },
                { type: "house", x: 265, y: 310, w: 75, h: 60, color: "#b45309" },
                { type: "house", x: 360, y: 310, w: 70, h: 60, color: "#9a3412" },
                { type: "city", x: 540, y: 310, w: 150, h: 60, color: "#475569" }
            ],
            trees: [
                { x: 110, y: 340, r: 15 },
                { x: 855, y: 340, r: 16 },
                { x: 480, y: 60, r: 14 },
                { x: 480, y: 475, r: 14 }
            ],
            obstacles: [],
            deliveryZones: [
                { x: 795, y: 245, w: 115, h: 40, label: "Main Hospital" }
            ],
            supplies: [
                { id: "l3_s1", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 196, y: 118 },
                { id: "l3_s2", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 196, y: 398 },
                { id: "l3_s3", type: SUPPLY_TYPES.MEDICINE_BOX, x: 330, y: 118 },
                { id: "l3_s4", type: SUPPLY_TYPES.MEDICINE_BOX, x: 330, y: 398 },
                { id: "l3_s5", type: SUPPLY_TYPES.EMERGENCY_INJECTION_BOX, x: 468, y: 185 },
                { id: "l3_s6", type: SUPPLY_TYPES.EMERGENCY_INJECTION_BOX, x: 468, y: 330 },
                { id: "l3_s7", type: SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX, x: 600, y: 118 },
                { id: "l3_s8", type: SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX, x: 600, y: 398 }
            ],
            roadblockSlots: [
                { x: 455, y: 255, w: 50, h: 24 },
                { x: 725, y: 155, w: 50, h: 24 },
                { x: 725, y: 330, w: 50, h: 24 }
            ],
            movingObstacles: [
                { type: "PATROL_VEHICLE", x: 260, y: 114, endX: 670, endY: 114, w: 42, h: 26, speed: 110 },
                { type: "PATROL_VEHICLE", x: 670, y: 394, endX: 260, endY: 394, w: 42, h: 26, speed: 105 },
                { type: "MOVING_BARRIER", x: 458, y: 165, endX: 458, endY: 345, w: 44, h: 18, speed: 75 }
            ]
        }
    },
    {
        id: 4,
        name: "Level 4",
        missionName: "CRITICAL DEADLINE",
        difficulty: "HARD",
        description: "Collect 3 First Aid Kits, 3 Medicine Boxes, 2 Injection Boxes, and 2 Equipment Boxes (10 total) and deliver them to North & South Hospitals before time runs out.",
        unlocked: false,
        timeLimitSeconds: 120,
        playerStart: { x: 85, y: 254 },
        map: {
            roads: [
                { x: 50, y: 95, w: 860, h: 58 },
                { x: 50, y: 235, w: 860, h: 58 },
                { x: 50, y: 375, w: 860, h: 58 },
                { x: 165, y: 95, w: 58, h: 338 },
                { x: 450, y: 95, w: 58, h: 338 },
                { x: 735, y: 95, w: 58, h: 338 }
            ],
            buildings: [
                { type: "warehouse", x: 55, y: 165, w: 95, h: 60 },
                { type: "hospital", x: 805, y: 165, w: 110, h: 60 },
                { type: "hospital", x: 805, y: 305, w: 110, h: 60 },
                { type: "city", x: 245, y: 165, w: 180, h: 60, color: "#475569" },
                { type: "city", x: 530, y: 165, w: 180, h: 60, color: "#334155" },
                { type: "house", x: 245, y: 305, w: 85, h: 60, color: "#b45309" },
                { type: "house", x: 345, y: 305, w: 80, h: 60, color: "#9a3412" },
                { type: "city", x: 530, y: 305, w: 180, h: 60, color: "#475569" }
            ],
            trees: [
                { x: 110, y: 335, r: 15 },
                { x: 480, y: 60, r: 14 },
                { x: 480, y: 465, r: 14 }
            ],
            obstacles: [],
            deliveryZones: [
                { x: 800, y: 98, w: 110, h: 36, label: "North Hospital" },
                { x: 800, y: 388, w: 110, h: 36, label: "South Hospital" }
            ],
            supplies: [
                { id: "l4_s1", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 180, y: 112 },
                { id: "l4_s2", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 180, y: 252 },
                { id: "l4_s3", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 180, y: 392 },
                { id: "l4_s4", type: SUPPLY_TYPES.MEDICINE_BOX, x: 320, y: 112 },
                { id: "l4_s5", type: SUPPLY_TYPES.MEDICINE_BOX, x: 320, y: 252 },
                { id: "l4_s6", type: SUPPLY_TYPES.MEDICINE_BOX, x: 320, y: 392 },
                { id: "l4_s7", type: SUPPLY_TYPES.EMERGENCY_INJECTION_BOX, x: 465, y: 175 },
                { id: "l4_s8", type: SUPPLY_TYPES.EMERGENCY_INJECTION_BOX, x: 465, y: 325 },
                { id: "l4_s9", type: SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX, x: 605, y: 112 },
                { id: "l4_s10", type: SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX, x: 605, y: 392 }
            ],
            roadblockSlots: [
                { x: 455, y: 245, w: 48, h: 24 },
                { x: 740, y: 175, w: 48, h: 24 },
                { x: 740, y: 320, w: 48, h: 24 },
                { x: 560, y: 250, w: 28, h: 40 }
            ],
            movingObstacles: [
                { type: "PATROL_VEHICLE", x: 240, y: 108, endX: 690, endY: 108, w: 40, h: 24, speed: 120 },
                { type: "PATROL_VEHICLE", x: 690, y: 388, endX: 240, endY: 388, w: 40, h: 24, speed: 115 }
            ]
        }
    },
    {
        id: 5,
        name: "Level 5",
        missionName: "CITYWIDE MEDICAL EMERGENCY",
        difficulty: "VERY HARD",
        description: "Collect 4 First Aid Kits, 4 Medicine Boxes, 3 Injection Boxes, and 3 Equipment Boxes (14 total) and deliver them to Central, West, and East Hospitals before the deadline.",
        unlocked: false,
        timeLimitSeconds: 150,
        playerStart: { x: 60, y: 252 },
        map: {
            roads: [
                { x: 45, y: 90, w: 870, h: 56 },
                { x: 45, y: 235, w: 870, h: 56 },
                { x: 45, y: 380, w: 870, h: 56 },
                { x: 160, y: 90, w: 56, h: 346 },
                { x: 450, y: 90, w: 56, h: 346 },
                { x: 740, y: 90, w: 56, h: 346 }
            ],
            buildings: [
                { type: "warehouse", x: 50, y: 160, w: 95, h: 60 },
                { type: "hospital", x: 425, y: 160, w: 105, h: 60 },
                { type: "hospital", x: 815, y: 160, w: 100, h: 60 },
                { type: "hospital", x: 815, y: 305, w: 100, h: 60 },
                { type: "city", x: 240, y: 160, w: 165, h: 60, color: "#475569" },
                { type: "city", x: 550, y: 160, w: 165, h: 60, color: "#334155" },
                { type: "house", x: 240, y: 305, w: 80, h: 60, color: "#b45309" },
                { type: "house", x: 335, y: 305, w: 80, h: 60, color: "#9a3412" },
                { type: "city", x: 550, y: 305, w: 165, h: 60, color: "#475569" }
            ],
            trees: [
                { x: 95, y: 330, r: 15 },
                { x: 480, y: 55, r: 14 },
                { x: 480, y: 465, r: 14 },
                { x: 865, y: 55, r: 14 }
            ],
            obstacles: [],
            deliveryZones: [
                { x: 425, y: 245, w: 105, h: 36, label: "Central Hospital" },
                { x: 810, y: 95, w: 105, h: 36, label: "East Hospital" },
                { x: 810, y: 390, w: 105, h: 36, label: "West Hospital" }
            ],
            supplies: [
                { id: "l5_s1", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 175, y: 106 },
                { id: "l5_s2", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 175, y: 250 },
                { id: "l5_s3", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 175, y: 396 },
                { id: "l5_s4", type: SUPPLY_TYPES.FIRST_AID_KIT, x: 290, y: 106 },
                { id: "l5_s5", type: SUPPLY_TYPES.MEDICINE_BOX, x: 290, y: 250 },
                { id: "l5_s6", type: SUPPLY_TYPES.MEDICINE_BOX, x: 290, y: 396 },
                { id: "l5_s7", type: SUPPLY_TYPES.MEDICINE_BOX, x: 465, y: 106 },
                { id: "l5_s8", type: SUPPLY_TYPES.MEDICINE_BOX, x: 465, y: 396 },
                { id: "l5_s9", type: SUPPLY_TYPES.EMERGENCY_INJECTION_BOX, x: 600, y: 106 },
                { id: "l5_s10", type: SUPPLY_TYPES.EMERGENCY_INJECTION_BOX, x: 600, y: 250 },
                { id: "l5_s11", type: SUPPLY_TYPES.EMERGENCY_INJECTION_BOX, x: 600, y: 396 },
                { id: "l5_s12", type: SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX, x: 750, y: 175 },
                { id: "l5_s13", type: SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX, x: 750, y: 325 },
                { id: "l5_s14", type: SUPPLY_TYPES.MEDICAL_EQUIPMENT_BOX, x: 375, y: 250 }
            ],
            roadblockSlots: [
                { x: 455, y: 325, w: 46, h: 24 },
                { x: 745, y: 248, w: 46, h: 24 },
                { x: 540, y: 250, w: 28, h: 38 },
                { x: 240, y: 392, w: 28, h: 38 }
            ],
            movingObstacles: [
                { type: "PATROL_VEHICLE", x: 225, y: 104, endX: 700, endY: 104, w: 40, h: 24, speed: 130 },
                { type: "PATROL_VEHICLE", x: 700, y: 392, endX: 225, endY: 392, w: 40, h: 24, speed: 125 },
                { type: "MOVING_BARRIER", x: 458, y: 155, endX: 458, endY: 225, w: 42, h: 16, speed: 80 }
            ]
        }
    }
]);
