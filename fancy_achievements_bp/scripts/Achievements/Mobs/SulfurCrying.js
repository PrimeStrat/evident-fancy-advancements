import { Player, PlayerInteractWithEntityAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "sulfur_crying",
    task: "Place crying obsidian in a sulfur cube",
    message: ":(",
    event: "playerInteractWithEntity",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithEntityAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.target.typeId === "minecraft:sulfur_cube" && ev.beforeItemStack?.typeId === "minecraft:crying_obsidian";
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
