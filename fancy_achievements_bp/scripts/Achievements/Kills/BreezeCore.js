import { EntityDieAfterEvent, EquipmentSlot, Player } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "breeze_core",
    task: "Kill a breeze with a heavy core",
    message: "Close enough!",
    event: "entityDie",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.deadEntity.typeId === "minecraft:breeze" && Util.attacker(ev.damageSource) !== undefined && Util.equipment(Util.attacker(ev.damageSource), EquipmentSlot.Mainhand)?.typeId === "minecraft:heavy_core";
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
