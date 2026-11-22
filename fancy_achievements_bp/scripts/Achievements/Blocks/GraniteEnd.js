import { Player, PlayerPlaceBlockAfterEvent } from "@minecraft/server";
import { END } from "../../Config.js";

export const DEFINITION = {
    id: "granite_end",
    task: "Place granite stairs in the End",
    message: "Why did we get here?",
    event: "playerPlaceBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerPlaceBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.block.typeId === "minecraft:granite_stairs" && ev.dimension.id === END;
    },
    /**
     * Finds who earns the achievement.
     * @param {PlayerPlaceBlockAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
