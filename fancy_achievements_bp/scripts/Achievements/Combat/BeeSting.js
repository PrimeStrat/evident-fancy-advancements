import { EntityHurtAfterEvent, Player } from "@minecraft/server";

export const DEFINITION = {
    id: "bee_sting",
    task: "Get stung by a bee",
    message: "Hope you aren't allergic!",
    event: "entityHurt",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityHurtAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.hurtEntity.typeId === "minecraft:player" && ev.damageSource.damagingEntity?.typeId === "minecraft:bee";
    },
    /**
     * Finds who earns the achievement.
     * @param {EntityHurtAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.hurtEntity;
    }
};
