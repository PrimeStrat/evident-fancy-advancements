import { Player, PlayerInteractWithBlockAfterEvent } from "@minecraft/server";
import { POTION_ITEMS } from "../../Config.js";

export const DEFINITION = {
    id: "potion_cauldron",
    task: "Put a potion in a cauldron",
    message: "You're a wizard!",
    event: "playerInteractWithBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.block.typeId.includes("cauldron") && POTION_ITEMS.includes(ev.beforeItemStack?.typeId);
    },
    /**
     * Finds who earns the achievement.
     * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
