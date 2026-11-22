import { ItemUseAfterEvent, Player } from "@minecraft/server";

export const DEFINITION = {
    id: "goat_horn",
    task: "Use a goat horn",
    message: "They named a horn after me!",
    event: "itemUse",
    /**
     * Checks whether this event completes the achievement.
     * @param {ItemUseAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.itemStack.typeId === "minecraft:goat_horn";
    },
    /**
     * Finds who earns the achievement.
     * @param {ItemUseAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.source;
    }
};
