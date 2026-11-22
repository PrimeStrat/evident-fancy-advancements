import { Player, ProjectileHitEntityAfterEvent } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "llama_spit",
    task: "Hit llama spit back at the llama",
    message: "Return to spitter!",
    event: "projectileHitEntity",
    /**
     * Checks whether this event completes the achievement.
     * @param {ProjectileHitEntityAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const hit = ev.getEntityHit().entity;
        if (ev.projectile?.typeId !== "minecraft:llama_spit" || (hit?.typeId !== "minecraft:llama" && hit?.typeId !== "minecraft:trader_llama")) {
            return false;
        }
        return ev.source?.typeId === "minecraft:player" || ev.source?.id === hit.id;
    },
    /**
     * Finds who earns the achievement.
     * @param {ProjectileHitEntityAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.source?.typeId === "minecraft:player" ? ev.source : Util.nearbyPlayers(ev.dimension, ev.location);
    }
};
