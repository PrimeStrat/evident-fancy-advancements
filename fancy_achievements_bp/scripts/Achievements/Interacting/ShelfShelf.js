import { Player, PlayerInteractWithBlockAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "shelf_shelf",
    task: "Put a shelf on a shelf",
    message: "Shelfception!",
    event: "playerInteractWithBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return !ev.player.isSneaking && ev.block.typeId.endsWith("_shelf") && ev.beforeItemStack?.typeId.endsWith("_shelf") === true;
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
