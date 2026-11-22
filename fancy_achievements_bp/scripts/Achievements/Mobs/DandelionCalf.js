import { Player, PlayerInteractWithEntityAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "dandelion_calf",
    task: "Use a golden dandelion on a baby cow",
    message: "5'11!",
    event: "playerInteractWithEntity",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithEntityAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.target.typeId === "minecraft:cow" && ev.beforeItemStack?.typeId === "minecraft:golden_dandelion" && ev.target.getComponent("minecraft:is_baby") !== undefined;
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
