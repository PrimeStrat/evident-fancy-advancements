import { Player, PlayerBreakBlockAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "break_sus_gravel",
    task: "Break suspicious gravel",
    message: "Oops!",
    event: "playerBreakBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerBreakBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.brokenBlockPermutation.type.id === "minecraft:suspicious_gravel";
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
