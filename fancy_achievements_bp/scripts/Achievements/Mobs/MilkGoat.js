import { Player, PlayerInteractWithEntityAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "milk_goat",
    task: "Milk a goat",
    message: "That's not a cow!",
    event: "playerInteractWithEntity",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithEntityAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.target.typeId === "minecraft:goat" && ev.beforeItemStack?.typeId === "minecraft:bucket" && !ev.target.getComponent("minecraft:is_baby");
    },
    /**
     * Finds who earns the achievement.
     * @param {PlayerInteractWithEntityAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
