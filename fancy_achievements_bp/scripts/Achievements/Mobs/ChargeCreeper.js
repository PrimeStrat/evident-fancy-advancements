import { EntitySpawnAfterEvent, Player, system } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "charge_creeper",
    task: "Charge a creeper",
    message: "At least it's not a skeleton horse!",
    event: "entitySpawn",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntitySpawnAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const bolt = ev.entity;
        if (bolt.typeId !== "minecraft:lightning_bolt") {
            return false;
        }
        const dimension = bolt.dimension;
        const location = bolt.location;
        const creepers = dimension.getEntities({ type: "minecraft:creeper", location, maxDistance: 5 }).filter((creeper) => {
            return creeper.getComponent("minecraft:is_charged") === undefined;
        });
        if (creepers.length === 0) {
            return false;
        }
        system.runTimeout(() => {
            const charged = creepers.some((creeper) => {
                return creeper.isValid && creeper.getComponent("minecraft:is_charged") !== undefined;
            });
            if (charged) {
                Util.nearbyPlayers(dimension, location).forEach((player) => {
                    AchievementManager.unlock(player, "charge_creeper");
                });
            }
        }, 5);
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
};
