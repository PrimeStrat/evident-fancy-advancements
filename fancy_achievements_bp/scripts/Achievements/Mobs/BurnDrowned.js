import { EntityHurtAfterEvent, Player } from "@minecraft/server";
import { BURN_CAUSES } from "../../Config.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "burn_drowned",
    task: "Burn a drowned",
    message: "Need some sunscreen?",
    event: "entityHurt",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityHurtAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.hurtEntity.typeId === "minecraft:drowned" && BURN_CAUSES.includes(ev.damageSource.cause);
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
