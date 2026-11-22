import { EntityHurtAfterEvent, Player, system } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "charge_creeper",
    task: "Charge a creeper",
    message: "At least it's not a skeleton horse!",
    event: "entityHurt",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityHurtAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const creeper = ev.hurtEntity;
        if (creeper.typeId !== "minecraft:creeper" || ev.damageSource.cause !== "lightning") {
            return false;
        }
        system.run(() => {
            if (creeper.isValid && creeper.getComponent("minecraft:is_charged")) {
                for (const player of Util.nearbyPlayers(creeper.dimension, creeper.location)) {
                    AchievementManager.unlock(player, "charge_creeper");
                }
            }
        });
        return false;
    },
    /**
     * Finds who earns the achievement.
     * @param {EntityHurtAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return Util.nearbyPlayers(ev.hurtEntity.dimension, ev.hurtEntity.location);
    }
};
