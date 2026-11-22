import { Dimension, EquipmentSlot, Player } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "nautilus_offhand",
    task: "Hold a nautilus shell in your offhand",
    message: "Gary, come home!",
    event: "slowWatch",
    /**
     * Checks whether this event completes the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, feet: string, below: string, effects: string[]}} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return Util.equipment(ev.player, EquipmentSlot.Offhand)?.typeId === "minecraft:nautilus_shell";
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
