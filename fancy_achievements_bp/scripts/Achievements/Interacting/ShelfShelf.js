import { Player, PlayerInteractWithBlockAfterEvent, system } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";

export const DEFINITION = {
    id: "shelf_shelf",
    task: "Put a shelf on a shelf",
    message: "Shelfception!",
    event: "playerInteractWithBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const block = ev.block;
        const player = ev.player;
        if (!block.typeId.endsWith("_shelf") || block.typeId === "minecraft:chiseled_bookshelf" || !ev.beforeItemStack?.typeId.endsWith("_shelf")) {
            return false;
        }
        system.run(() => {
            if (!player.isValid || !block.isValid) {
                return;
            }
            const container = block.getComponent("minecraft:inventory")?.container;
            for (let slot = 0; slot < (container?.size ?? 0); slot++) {
                if (container.getItem(slot)?.typeId.endsWith("_shelf")) {
                    AchievementManager.unlock(player, "shelf_shelf");
                    return;
                }
            }
        });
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
