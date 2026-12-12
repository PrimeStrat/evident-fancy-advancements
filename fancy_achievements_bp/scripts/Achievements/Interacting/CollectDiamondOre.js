import { Player, PlayerInventoryItemChangeAfterEvent } from "@minecraft/server";
import { DIAMOND_ORES } from "../../Config.js";

export const DEFINITION = {
    id: "collect_diamond_ore",
    task: "Collect Diamond Ore",
    message: "A little confused, but he has the spirit!",
    event: "playerInventoryItemChange",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInventoryItemChangeAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return DIAMOND_ORES.includes(ev.itemStack?.typeId);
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
