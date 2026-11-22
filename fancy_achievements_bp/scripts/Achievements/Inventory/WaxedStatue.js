import { Player, PlayerInventoryItemChangeAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "waxed_statue",
    task: "Obtain a Waxed Weathered Copper Golem Statue",
    message: "Wonderful Work Getting the Waxed Weathered Copper Golem Statue!",
    event: "playerInventoryItemChange",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInventoryItemChangeAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.itemStack?.typeId === "minecraft:waxed_weathered_copper_golem_statue";
    },
    /**
     * Finds who earns the achievement.
     * @param {PlayerInventoryItemChangeAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
