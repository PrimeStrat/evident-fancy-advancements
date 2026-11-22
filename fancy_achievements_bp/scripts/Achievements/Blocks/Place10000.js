import { Player, PlayerPlaceBlockAfterEvent } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";

export const DEFINITION = {
    id: "place_10000",
    task: "Place 10,000 blocks",
    message: "Bob the Builder!",
    goal: 10000,
    unit: "blocks",
    event: "playerPlaceBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerPlaceBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        AchievementManager.addCount(ev.player, "place_10000", 1, DEFINITION.goal);
        return false;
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
