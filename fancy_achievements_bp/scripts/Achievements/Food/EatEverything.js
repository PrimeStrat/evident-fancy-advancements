import { ItemCompleteUseAfterEvent, Player } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { FOODS } from "../../Config.js";

export const DEFINITION = {
    id: "eat_everything",
    task: "Eat every type of food in the game",
    message: "A balanced diet!",
    goal: FOODS.length,
    required: FOODS,
    unit: "foods",
    event: "itemCompleteUse",
    /**
     * Checks whether this event completes the achievement.
     * @param {ItemCompleteUseAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        AchievementManager.addToSet(ev.source, "eat_everything", ev.itemStack.typeId.replace("minecraft:", ""), FOODS);
        return false;
    },
    /**
     * Finds who earns the achievement.
     * @param {ItemCompleteUseAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.source;
    }
};
