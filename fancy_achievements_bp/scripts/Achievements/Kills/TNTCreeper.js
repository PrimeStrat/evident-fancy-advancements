import { EntityDieAfterEvent, Player } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "tnt_creeper",
    task: "Blow up a creeper with TNT",
    message: "Boom, you looking for this?",
    event: "entityDie",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const cause = ev.damageSource.cause;
        const damager = ev.damageSource.damagingEntity?.typeId;
        const explosive = cause === "blockExplosion" || cause === "entityExplosion";
        return ev.deadEntity.isValid && ev.deadEntity.typeId === "minecraft:creeper" && explosive && (damager === "minecraft:tnt" || damager === "minecraft:player");
    },
    /**
     * Finds who earns the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return Util.nearbyPlayers(ev.deadEntity.dimension, ev.deadEntity.location);
    }
};
