import { EntityDieAfterEvent, Player } from "@minecraft/server";
import { OVERWORLD } from "../../Config.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "ghast_overworld",
    task: "Kill a ghast in the Overworld",
    message: "Uneasy alliance!",
    event: "entityDie",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.deadEntity.typeId === "minecraft:ghast" && Util.attacker(ev.damageSource) !== undefined && Util.attacker(ev.damageSource).dimension.id === OVERWORLD;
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
