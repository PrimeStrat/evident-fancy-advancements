import { Player, PlayerEmoteAfterEvent } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { DIMENSIONS } from "../../Config.js";

export const DEFINITION = {
    id: "emote_dimensions",
    task: "Emote in every dimension",
    message: "Dance off to save the universe!",
    goal: DIMENSIONS.length,
    required: DIMENSIONS,
    unit: "dimensions",
    event: "playerEmote",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerEmoteAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        AchievementManager.addToSet(ev.player, "emote_dimensions", ev.player.dimension.id, DIMENSIONS);
        return false;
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
