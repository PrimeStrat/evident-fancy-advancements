import { EntityDieAfterEvent, Player } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "die_cactus",
    task: "Die to a cactus",
    message: "Died to a cactus, LMAO!",
    event: "entityDie",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const dead = ev.deadEntity;
        return dead.typeId === "minecraft:player" && ev.damageSource.cause === "contact" && Util.blockNear(dead.dimension, dead.location, 1, ["minecraft:cactus"]);
    },
    /**
     * Finds who earns the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.deadEntity;
    }
};
