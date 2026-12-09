import { Player, PlayerInteractWithEntityAfterEvent, system } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { SharedState } from "../../SharedState.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "cushion_travel",
    task: "Travel 100 blocks on cushions",
    message: "Scootin'!",
    goal: 100,
    unit: "blocks",
    event: "playerInteractWithEntity",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithEntityAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const saved = SharedState.tickLocations.get(ev.player.id);
        if (ev.target.typeId !== "minecraft:cushion" || saved === undefined) {
            return false;
        }
        const old = saved.tick === system.currentTick ? saved.previous : saved.location;
        if (old?.dimension === ev.target.dimension.id) {
            AchievementManager.addCount(ev.player, "cushion_travel", Math.sqrt(Util.distanceSquared(old, ev.target.location)), DEFINITION.goal);
        }
        return false;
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
