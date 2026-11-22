import { ItemCompleteUseAfterEvent, Player } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "drink_thick",
    task: "Drink a thick potion",
    message: "DAYUM BOI!",
    event: "itemCompleteUse",
    /**
     * Checks whether this event completes the achievement.
     * @param {ItemCompleteUseAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.itemStack.typeId === "minecraft:potion" && Util.potionId(ev.itemStack) === "thick";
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
