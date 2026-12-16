import { EntitySpawnAfterEvent, Player, PlayerInteractWithBlockAfterEvent, system } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { GOLEM_BLOCKS, GOLEM_WINDOW, GOLEMS } from "../../Config.js";
import { SharedState } from "../../SharedState.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "summon_golems",
    task: "Summon every golem",
    message: "The pumpkin patch!",
    goal: GOLEMS.length,
    required: GOLEMS,
    unit: "golems",
    triggers: [
        {
            event: "playerInteractWithBlock",
            /**
             * Checks whether this event completes the achievement.
             * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                const type = ev.beforeItemStack?.typeId.replace("minecraft:", "");
                if (GOLEM_BLOCKS.includes(type)) {
                    SharedState.golemPlacements.set(ev.player.id, { player: ev.player, tick: system.currentTick, dimension: ev.block.dimension.id, location: ev.block.location });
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
                const golem = ev.entity;
                const type = golem.typeId.replace("minecraft:", "");
                if (ev.cause === "Loaded" || !GOLEMS.includes(type)) {
                    return false;
                }
                system.runTimeout(() => {
                    if (!golem.isValid) {
                        return;
                    }
                    SharedState.golemPlacements.forEach((placed, playerId) => {
                        if (system.currentTick - placed.tick > GOLEM_WINDOW) {
                            SharedState.golemPlacements.delete(playerId);
                        } else if (placed.player.isValid && placed.dimension === golem.dimension.id && Util.distanceSquared(placed.location, golem.location) <= 36) {
                            AchievementManager.addToSet(placed.player, "summon_golems", type, GOLEMS);
                            SharedState.golemPlacements.delete(playerId);
                        }
                    });
                }, 2);
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {EntitySpawnAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return Util.nearbyPlayers(ev.entity.dimension, ev.entity.location);
            }
        }
    ]
};
