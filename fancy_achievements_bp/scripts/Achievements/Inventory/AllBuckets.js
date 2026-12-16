import { Player, PlayerInventoryItemChangeAfterEvent } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { BUCKETS } from "../../Config.js";

export const DEFINITION = {
    id: "all_buckets",
    task: "Get every bucket",
    message: "BUCKETS OF FUN!!!!!!!!",
    goal: BUCKETS.length,
    required: BUCKETS,
    unit: "buckets",
    event: "playerInventoryItemChange",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInventoryItemChangeAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        if (ev.itemStack) {
            AchievementManager.addToSet(ev.player, "all_buckets", ev.itemStack.typeId.replace("minecraft:", ""), BUCKETS);
        }
        return false;
    },
    /**
     * Finds who earns the achievement.
     * @param {PlayerInventoryItemChangeAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
