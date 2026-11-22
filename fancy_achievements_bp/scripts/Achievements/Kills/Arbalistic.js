import { EntityDieAfterEvent, Player, system } from "@minecraft/server";
import { SharedState } from "../../SharedState.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "arbalistic",
    task: "Kill 5 unique mobs with one arrow",
    message: "Arbalistic!",
    event: "entityDie",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const projectile = ev.damageSource.damagingProjectile;
        if (projectile?.typeId !== "minecraft:arrow" || !Util.attacker(ev.damageSource)) {
            return false;
        }
        const arrowId = projectile.id;
        let kills = SharedState.arrowKills.get(arrowId);
        if (!kills) {
            kills = new Set();
            SharedState.arrowKills.set(arrowId, kills);
            system.runTimeout(() => {
                SharedState.arrowKills.delete(arrowId);
            }, 200);
        }
        kills.add(ev.deadEntity.typeId);
        return kills.size >= 5;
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
