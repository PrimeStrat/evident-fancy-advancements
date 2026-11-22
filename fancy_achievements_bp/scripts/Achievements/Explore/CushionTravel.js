import { Dimension, Player } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "cushion_travel",
    task: "Travel 100 blocks on cushions",
    message: "Scootin'!",
    goal: 100,
    unit: "blocks",
    event: "watch",
    /**
     * Checks whether this event completes the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, step: number}} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        if (ev.step <= 0) {
            return false;
        }
        const feet = Util.blockIdAt(ev.dimension, ev.location, 0, 0, 0);
        const below = Util.blockIdAt(ev.dimension, ev.location, 0, -0.1, 0);
        if (feet.endsWith("_cushion") || below.endsWith("_cushion")) {
            AchievementManager.addCount(ev.player, "cushion_travel", ev.step, DEFINITION.goal);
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
