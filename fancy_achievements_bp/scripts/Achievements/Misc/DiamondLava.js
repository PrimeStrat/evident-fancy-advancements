import { EntityItemDropAfterEvent, Player } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "diamond_lava",
    task: "Throw a diamond in lava",
    message: "Do it!",
    event: "entityItemDrop",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityItemDropAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const player = ev.entity;
        if (player.typeId !== "minecraft:player") {
            return false;
        }
        ev.items.forEach((item) => {
            if (item.getComponent("minecraft:item")?.itemStack.typeId === "minecraft:diamond") {
                Util.watchBurn(item, () => {
                    if (player.isValid) {
                        AchievementManager.unlock(player, "diamond_lava");
                    }
                });
            }
        });
        return false;
    },
    /**
     * Finds who earns the achievement.
     * @param {EntityItemDropAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.entity;
    }
};
