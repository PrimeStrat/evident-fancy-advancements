import { Player, PlayerInventoryItemChangeAfterEvent } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "bane_sword",
    task: "Put Bane of Arthropods on a sword",
    message: "Spiders hate to see me coming!",
    event: "playerInventoryItemChange",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInventoryItemChangeAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.itemStack?.typeId.endsWith("_sword") === true && Util.hasEnchantment(ev.itemStack, "minecraft:bane_of_arthropods");
    },
    /**
     * Finds who earns the achievement.
     * @param {PlayerInventoryItemChangeAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
