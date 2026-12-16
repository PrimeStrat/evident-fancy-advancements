import { EntityDieAfterEvent, Player } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { HOSTILES } from "../../Config.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "kill_hostiles",
    task: "Kill every hostile mob",
    message: "Monsters hunted!",
    goal: HOSTILES.length,
    required: HOSTILES,
    unit: "mobs",
    event: "entityDie",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const player = Util.attacker(ev.damageSource);
        if (player) {
            AchievementManager.addToSet(player, "kill_hostiles", ev.deadEntity.typeId.replace("minecraft:", ""), HOSTILES);
        }
        return false;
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
