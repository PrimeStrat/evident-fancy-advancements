import { EntityDieAfterEvent, Player } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "kill_pet_dog",
    task: "Kill another player's pet dog",
    message: "You are a terrible person!",
    event: "entityDie",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const player = Util.attacker(ev.damageSource);
        if (!player || ev.deadEntity.typeId !== "minecraft:wolf" || !ev.deadEntity.isValid) {
            return false;
        }
        const ownerId = ev.deadEntity.getComponent("minecraft:tameable")?.tamedToPlayerId;
        return ownerId !== undefined && ownerId !== player.id;
    },
    /**
     * Finds who earns the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return Util.attacker(ev.damageSource);
    }
};
