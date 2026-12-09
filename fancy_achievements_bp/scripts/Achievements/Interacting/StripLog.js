import { Player, PlayerInteractWithBlockBeforeEvent, system } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";

export const DEFINITION = {
    id: "strip_log",
    task: "Strip a log",
    message: "Not that type of log, but okay!",
    event: "beforePlayerInteractWithBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithBlockBeforeEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const type = ev.block.typeId;
        if (ev.itemStack?.typeId.endsWith("_axe") !== true || !/_(log|wood|stem|hyphae)$/.test(type) || type.includes("stripped")) {
            return false;
        }
        const player = ev.player;
        system.run(() => {
            if (player.isValid) {
                AchievementManager.unlock(player, "strip_log");
            }
        });
        return false;
    },
    /**
     * Finds who earns the achievement.
     * @param {PlayerInteractWithBlockBeforeEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
