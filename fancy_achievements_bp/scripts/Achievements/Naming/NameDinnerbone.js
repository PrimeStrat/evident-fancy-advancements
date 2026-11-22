import { Player, PlayerInteractWithEntityAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "name_dinnerbone",
    task: "Name something Dinnerbone",
    message: "Who?",
    event: "playerInteractWithEntity",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithEntityAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.target.typeId !== "minecraft:player" && ev.beforeItemStack?.typeId === "minecraft:name_tag" && ev.beforeItemStack.nameTag?.toLowerCase() === "dinnerbone";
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
