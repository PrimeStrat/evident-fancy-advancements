import { Player, PlayerInteractWithBlockAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "lodestone_compass",
    task: "Get a lodestone compass",
    message: "Country Lode, take me home!",
    event: "playerInteractWithBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.block.typeId === "minecraft:lodestone" && ev.beforeItemStack?.typeId === "minecraft:compass";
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
