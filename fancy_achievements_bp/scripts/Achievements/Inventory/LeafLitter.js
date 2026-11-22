import { Player, PlayerInventoryItemChangeAfterEvent } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "leaf_litter",
    task: "Fill your inventory with leaf litter",
    message: "Yardwork!",
    event: "playerInventoryItemChange",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInventoryItemChangeAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.itemStack?.typeId === "minecraft:leaf_litter" && Util.inventoryFullOf(ev.player, "minecraft:leaf_litter");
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
