import { Player, PlayerInteractWithBlockAfterEvent } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";

export const DEFINITION = {
    id: "bell_100",
    task: "Ring a bell 100 times",
    message: "Shoutout to Technoblade!",
    goal: 100,
    unit: "rings",
    event: "playerInteractWithBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        if (ev.block.typeId === "minecraft:bell") {
            AchievementManager.addCount(ev.player, "bell_100", 1, DEFINITION.goal);
        }
        return false;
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
