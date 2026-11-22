import { Player, PlayerInventoryItemChangeAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "write_book",
    task: "Write a book",
    message: "Who do you think you are?",
    event: "playerInventoryItemChange",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInventoryItemChangeAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.itemStack?.typeId === "minecraft:written_book" && ev.beforeItemStack?.typeId === "minecraft:writable_book";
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
