import { Dimension, EquipmentSlot, Player } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "mixed_armor",
    task: "Equip 4 different armor pieces",
    message: "Aren't you special!",
    event: "slowWatch",
    /**
     * Checks whether this event completes the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, feet: string, below: string, effects: string[]}} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const pieces = [[EquipmentSlot.Head, "_helmet"], [EquipmentSlot.Chest, "_chestplate"], [EquipmentSlot.Legs, "_leggings"], [EquipmentSlot.Feet, "_boots"]];
        const materials = new Set();
        for (const [slot, suffix] of pieces) {
            const id = Util.equipment(ev.player, slot)?.typeId ?? "";
            if (!id.endsWith(suffix)) {
                return false;
            }
            materials.add(id.slice(0, -suffix.length));
        }
        return materials.size === 4;
    },
    /**
     * Finds who earns the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, feet: string, below: string, effects: string[]}} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
