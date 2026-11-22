import { Player, PlayerInventoryItemChangeAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "lime_shulker",
    task: "Dye a shulker box lime green",
    message: "Eat your veggies!",
    event: "playerInventoryItemChange",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInventoryItemChangeAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.itemStack?.typeId === "minecraft:lime_shulker_box";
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
