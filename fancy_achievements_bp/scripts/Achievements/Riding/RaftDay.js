import { Dimension, EntitySpawnAfterEvent, ItemUseAfterEvent, Player, PlayerInteractWithBlockAfterEvent, system } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { WATCH_INTERVAL, SLOW_WATCH_EVERY, DAY_TICKS, RAFT_ITEMS, BOAT_ENTITIES, RAFT_TAG } from "../../Config.js";
import { SharedState } from "../../SharedState.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "raft_day",
    task: "Sit on a raft for a full Minecraft day",
    message: "Castaway!",
    goal: DAY_TICKS,
    unit: "ticks",
    triggers: [
        {
            event: "itemUse",
            /**
             * Checks whether this event completes the achievement.
             * @param {ItemUseAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                if (RAFT_ITEMS.includes(ev.itemStack.typeId)) {
                    SharedState.recordRaftUse(ev.source, system.currentTick);
                }
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {ItemUseAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return ev.source;
            }
        },
        {
            event: "playerInteractWithBlock",
            /**
             * Checks whether this event completes the achievement.
             * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                if (RAFT_ITEMS.includes(ev.beforeItemStack?.typeId)) {
                    SharedState.recordRaftUse(ev.player, system.currentTick);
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
        },
        {
            event: "entitySpawn",
            /**
             * Checks whether this event completes the achievement.
             * @param {EntitySpawnAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                const boat = ev.entity;
                if (ev.cause === "Loaded" || !BOAT_ENTITIES.includes(boat.typeId)) {
                    return false;
                }
                system.runTimeout(() => {
                    if (!boat.isValid) {
                        return;
                    }
                    const placed = SharedState.raftUses.some((use) => {
                        return system.currentTick - use.tick <= 10 && use.player.isValid && Util.distanceSquared(use.player.location, boat.location) <= 64;
                    });
                    if (placed) {
                        boat.addTag(RAFT_TAG);
                    }
                }, 2);
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {EntitySpawnAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return undefined;
            }
        },
        {
            event: "slowWatch",
            /**
             * Checks whether this event completes the achievement.
             * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, feet: string, below: string, effects: string[]}} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                if (ev.player.getComponent("minecraft:riding")?.entityRidingOn?.hasTag(RAFT_TAG)) {
                    AchievementManager.addCount(ev.player, "raft_day", WATCH_INTERVAL * SLOW_WATCH_EVERY, DAY_TICKS);
                }
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, feet: string, below: string, effects: string[]}} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return ev.player;
            }
        }
    ]
};
