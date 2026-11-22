import { EntityItemDropAfterEvent, EntityItemPickupAfterEvent, Player, system } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { SharedState } from "../../SharedState.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "friend_sherd",
    task: "Give the friend pottery sherd to a friend",
    message: "How cute!",
    triggers: [
        {
            event: "entityItemDrop",
            /**
             * Checks whether this event completes the achievement.
             * @param {EntityItemDropAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                if (ev.entity.typeId !== "minecraft:player") {
                    return false;
                }
                ev.items.forEach((item) => {
                    if (item.getComponent("minecraft:item")?.itemStack.typeId === "minecraft:friend_pottery_sherd") {
                        SharedState.sherdDrops.push({ player: ev.entity, tick: system.currentTick });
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
        },
        {
            event: "entityItemPickup",
            /**
             * Checks whether this event completes the achievement.
             * @param {EntityItemPickupAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                const hasSherd = ev.items.some((item) => {
                    return item.typeId === "minecraft:friend_pottery_sherd";
                });
                if (ev.entity.typeId !== "minecraft:player" || !hasSherd) {
                    return false;
                }
                SharedState.sherdDrops = SharedState.sherdDrops.filter((drop) => {
                    return drop.player.isValid && system.currentTick - drop.tick <= 600;
                });
                for (const drop of SharedState.sherdDrops) {
                    if (drop.player.id !== ev.entity.id && Util.distanceSquared(drop.player.location, ev.entity.location) <= 256) {
                        AchievementManager.unlock(drop.player, "friend_sherd");
                    }
                }
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {EntityItemPickupAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return ev.entity;
            }
        }
    ]
};
