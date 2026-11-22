import { Dimension, EquipmentSlot, Player } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "netherite_horse",
    task: "Ride a horse wearing netherite horse armor",
    message: "Lowkey pointless!",
    event: "slowWatch",
    /**
     * Checks whether this event completes the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, feet: string, below: string, effects: string[]}} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const mount = ev.player.getComponent("minecraft:riding")?.entityRidingOn;
        return mount?.typeId === "minecraft:horse" && Util.equipment(mount, EquipmentSlot.Body)?.typeId === "minecraft:netherite_horse_armor";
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
