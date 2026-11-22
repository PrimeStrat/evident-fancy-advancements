import { Player, PlayerSwingStartAfterEvent } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "spear_lunge",
    task: "Lunge with a spear",
    message: "Vroom vroom!",
    event: "playerSwingStart",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerSwingStartAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.heldItemStack?.typeId.endsWith("_spear") === true && Util.hasEnchantment(ev.heldItemStack, "minecraft:lunge");
    },
    /**
     * Finds who earns the achievement.
     * @param {PlayerSwingStartAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
