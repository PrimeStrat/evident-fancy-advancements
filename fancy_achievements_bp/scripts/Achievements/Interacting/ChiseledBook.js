import { Player, PlayerInteractWithBlockAfterEvent } from "@minecraft/server";
import { BOOKS } from "../../Config.js";

export const DEFINITION = {
    id: "chiseled_book",
    task: "Place a book in a chiseled bookshelf",
    message: "Librarian!",
    event: "playerInteractWithBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.block.typeId === "minecraft:chiseled_bookshelf" && BOOKS.includes(ev.beforeItemStack?.typeId);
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
