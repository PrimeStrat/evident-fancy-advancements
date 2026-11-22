import { EntityDieAfterEvent, EquipmentSlot, Player } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "golem_pumpkin",
    task: "Kill a snow golem with a pumpkin on your head",
    message: "Amongus!",
    event: "entityDie",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.deadEntity.typeId === "minecraft:snow_golem" && Util.attacker(ev.damageSource) !== undefined && Util.equipment(Util.attacker(ev.damageSource), EquipmentSlot.Head)?.typeId === "minecraft:carved_pumpkin";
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
