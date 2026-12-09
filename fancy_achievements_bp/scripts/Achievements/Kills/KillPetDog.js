import { EntityHurtAfterEvent, Player } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "kill_pet_dog",
    task: "Kill another player's pet dog",
    message: "You are a terrible person!",
    event: "entityHurt",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityHurtAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const player = Util.attacker(ev.damageSource);
        const pet = ev.hurtEntity;
        if (!player || pet.typeId !== "minecraft:wolf" || pet.getComponent("minecraft:health").currentValue > 0) {
            return false;
        }
        const ownerId = pet.getComponent("minecraft:is_tamed")?.tamedToPlayerId;
        return ownerId !== undefined && ownerId !== player.id;
    },
    /**
     * Finds who earns the achievement.
     * @param {EntityHurtAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return Util.attacker(ev.damageSource);
    }
};
