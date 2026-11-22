import { Player, PlayerInventoryItemChangeAfterEvent } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "dirt_69",
    task: "Get 69 dirt",
    message: "Dirty!",
    event: "playerInventoryItemChange",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInventoryItemChangeAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.itemStack?.typeId === "minecraft:dirt" && Util.countItem(ev.player, "minecraft:dirt") >= 69;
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
