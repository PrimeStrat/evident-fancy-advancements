import { Player, PlayerBreakBlockAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "hoe_oak",
    task: "Mine an oak log with a wooden hoe",
    message: "That's a hoe!",
    event: "playerBreakBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerBreakBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.brokenBlockPermutation.type.id === "minecraft:oak_log" && ev.itemStackBeforeBreak?.typeId === "minecraft:wooden_hoe";
    },
    /**
     * Finds who earns the achievement.
     * @param {PlayerBreakBlockAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
