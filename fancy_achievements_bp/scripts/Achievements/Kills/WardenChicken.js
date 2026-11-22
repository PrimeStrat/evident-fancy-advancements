import { EntityDieAfterEvent, Player } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "warden_chicken",
    task: "Get a warden to kill a chicken",
    message: "Scrambled eggs!",
    event: "entityDie",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.deadEntity.isValid && ev.deadEntity.typeId === "minecraft:chicken" && ev.damageSource.damagingEntity?.typeId === "minecraft:warden";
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
