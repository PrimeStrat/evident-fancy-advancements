import { ItemCompleteUseAfterEvent, Player } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "drink_harming",
    task: "Drink a harming potion",
    message: "Mining under the influence!",
    event: "itemCompleteUse",
    /**
     * Checks whether this event completes the achievement.
     * @param {ItemCompleteUseAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.itemStack.typeId === "minecraft:potion" && Util.potionId(ev.itemStack) === "harming";
    },
    /**
     * Finds who earns the achievement.
     * @param {ItemCompleteUseAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.source;
    }
};
