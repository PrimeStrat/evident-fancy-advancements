import { EntityDieAfterEvent, Player } from "@minecraft/server";

export const DEFINITION = {
    id: "freeze_death",
    task: "Freeze to death",
    message: "Legit the first person to ever freeze to death!",
    event: "entityDie",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.deadEntity.typeId === "minecraft:player" && ev.damageSource.cause === "freezing";
    },
    /**
     * Finds who earns the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.deadEntity;
    }
};
