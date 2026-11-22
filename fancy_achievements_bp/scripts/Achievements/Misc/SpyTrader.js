import { ItemStartUseAfterEvent, ItemStopUseAfterEvent, Player, system } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { SharedState } from "../../SharedState.js";

export const DEFINITION = {
    id: "spy_trader",
    task: "Look at the wandering trader through a spyglass",
    message: "Where's Waldo?",
    triggers: [
        {
            event: "itemStartUse",
            /**
             * Checks whether this event completes the achievement.
             * @param {ItemStartUseAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                const player = ev.source;
                if (ev.itemStack.typeId !== "minecraft:spyglass" || AchievementManager.has(player, "spy_trader")) {
                    return false;
                }
                SharedState.stopSpyglass(player.id);
                SharedState.spyglasses.set(player.id, system.runInterval(() => {
                    if (!player.isValid) {
                        SharedState.stopSpyglass(player.id);
                        return;
                    }
                    if (player.getEntitiesFromViewDirection({ maxDistance: 64 })[0]?.entity.typeId === "minecraft:wandering_trader") {
                        AchievementManager.unlock(player, "spy_trader");
                        SharedState.stopSpyglass(player.id);
                    }
                }, 4));
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {ItemStartUseAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return ev.source;
            }
        },
        {
            event: "itemStopUse",
            /**
             * Checks whether this event completes the achievement.
             * @param {ItemStopUseAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                SharedState.stopSpyglass(ev.source.id);
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {ItemStopUseAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return ev.source;
            }
        }
    ]
};
