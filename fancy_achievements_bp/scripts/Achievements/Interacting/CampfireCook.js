import { Player, PlayerInteractWithBlockAfterEvent } from "@minecraft/server";
import { CAMPFIRE_FOODS } from "../../Config.js";

export const DEFINITION = {
    id: "campfire_cook",
    task: "Cook food on a campfire",
    message: "Toasty!",
    event: "playerInteractWithBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const type = ev.block.typeId;
        const food = ev.beforeItemStack?.typeId.replace("minecraft:", "") ?? "";
        return (type === "minecraft:campfire" || type === "minecraft:soul_campfire") && CAMPFIRE_FOODS.includes(food);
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
