import { Player, ProjectileHitEntityAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "egg_villager",
    task: "Throw an egg at a villager",
    message: "Egg on your face!",
    event: "projectileHitEntity",
    /**
     * Checks whether this event completes the achievement.
     * @param {ProjectileHitEntityAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.source?.typeId === "minecraft:player" && ev.projectile?.typeId === "minecraft:egg" && ev.getEntityHit().entity?.typeId === "minecraft:villager_v2";
    },
    /**
     * Finds who earns the achievement.
     * @param {ProjectileHitEntityAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.source;
    }
};
