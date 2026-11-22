import { Player, PlayerEmoteAfterEvent } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "emote_egg",
    task: "Emote on the dragon egg",
    message: "Take the L!",
    event: "playerEmote",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerEmoteAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return Util.blockIdAt(ev.player.dimension, ev.player.location, 0, -0.1, 0) === "minecraft:dragon_egg";
    },
    /**
     * Finds who earns the achievement.
     * @param {PlayerEmoteAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
