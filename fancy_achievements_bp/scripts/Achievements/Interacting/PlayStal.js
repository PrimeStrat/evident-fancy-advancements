import { Player, PlayerInteractWithBlockAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "play_stal",
    task: "Play the Stal music disc",
    message: "Groovy!",
    event: "playerInteractWithBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.block.typeId === "minecraft:jukebox" && ev.beforeItemStack?.typeId === "minecraft:music_disc_stal";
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
