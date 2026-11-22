import { EntityDieAfterEvent, EquipmentSlot, Player } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "vindicator_axe",
    task: "Kill a vindicator with an iron axe",
    message: "You wanna be me soooo bad!",
    event: "entityDie",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.deadEntity.typeId === "minecraft:vindicator" && Util.attacker(ev.damageSource) !== undefined && Util.equipment(Util.attacker(ev.damageSource), EquipmentSlot.Mainhand)?.typeId === "minecraft:iron_axe";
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
