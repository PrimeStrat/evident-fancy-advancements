import { EntitySpawnAfterEvent, Player, PlayerPlaceBlockAfterEvent, system } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { GOLEMS } from "../../Config.js";
import { SharedState } from "../../SharedState.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "summon_golems",
    task: "Summon every golem",
    message: "The pumpkin patch!",
    goal: GOLEMS.length,
    unit: "golems",
    triggers: [
        {
            event: "playerPlaceBlock",
            /**
             * Checks whether this event completes the achievement.
             * @param {PlayerPlaceBlockAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                const type = ev.block.typeId;
                if (type === "minecraft:carved_pumpkin" || type === "minecraft:lit_pumpkin") {
                    SharedState.pumpkins = SharedState.pumpkins.filter((placed) => {
                        return system.currentTick - placed.tick <= 40;
                    });
                    SharedState.pumpkins.push({ player: ev.player, tick: system.currentTick, dimension: ev.dimension.id, location: ev.block.location });
                }
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {PlayerPlaceBlockAfterEvent} ev The event data.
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
                    for (const placed of SharedState.pumpkins) {
                        const recent = system.currentTick - placed.tick <= 40;
                        if (recent && placed.player.isValid && placed.dimension === golem.dimension.id && Util.distanceSquared(placed.location, golem.location) <= 36) {
                            AchievementManager.addToSet(placed.player, "summon_golems", type, GOLEMS);
                        }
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
                return Util.nearbyPlayers(ev.entity.dimension, ev.entity.location);
            }
        }
    ]
};
