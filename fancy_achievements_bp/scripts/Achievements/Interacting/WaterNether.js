import { Player, PlayerInteractWithBlockAfterEvent } from "@minecraft/server";
import { NETHER } from "../../Config.js";

export const DEFINITION = {
    id: "water_nether",
    task: "Place a water bucket in the Nether",
    message: "Too hot to handle!",
    event: "playerInteractWithBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.beforeItemStack?.typeId === "minecraft:water_bucket" && ev.block.dimension.id === NETHER;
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
