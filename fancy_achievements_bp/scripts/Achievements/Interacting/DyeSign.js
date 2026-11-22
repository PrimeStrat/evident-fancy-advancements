import { Player, PlayerInteractWithBlockAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "dye_sign",
    task: "Dye a sign purple",
    message: "Mmm, crayons!",
    event: "playerInteractWithBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.block.typeId.endsWith("_sign") && ev.beforeItemStack?.typeId === "minecraft:purple_dye";
    },
    /**
     * Finds who earns the achievement.
     * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
