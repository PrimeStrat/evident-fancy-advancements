import { Player, PlayerInteractWithEntityAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "shear_mooshroom",
    task: "Shear a mooshroom",
    message: "BALD! BALD! BALD!",
    event: "playerInteractWithEntity",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithEntityAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.target.typeId === "minecraft:mooshroom" && ev.beforeItemStack?.typeId === "minecraft:shears" && !ev.target.getComponent("minecraft:is_baby");
    },
    /**
     * Finds who earns the achievement.
     * @param {PlayerInteractWithEntityAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
