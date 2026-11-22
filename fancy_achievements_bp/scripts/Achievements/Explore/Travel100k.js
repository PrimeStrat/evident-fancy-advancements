import { Dimension, Player } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";

export const DEFINITION = {
    id: "travel_100k",
    task: "Travel 100,000 blocks",
    message: "My name is Barry Allen!",
    goal: 100000,
    unit: "blocks",
    event: "watch",
    /**
     * Checks whether this event completes the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, step: number}} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        if (ev.step > 0) {
            AchievementManager.addCount(ev.player, "travel_100k", ev.step, DEFINITION.goal);
        }
        return false;
    },
    /**
     * Finds who earns the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, step: number}} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
