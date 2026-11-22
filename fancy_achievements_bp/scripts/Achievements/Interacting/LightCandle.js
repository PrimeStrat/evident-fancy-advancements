import { Player, PlayerInteractWithBlockAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "light_candle",
    task: "Light a candle",
    message: "Happy birthdya!",
    event: "playerInteractWithBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const type = ev.block.typeId;
        const item = ev.beforeItemStack?.typeId;
        return (type.endsWith("candle") || type.endsWith("candle_cake")) && (item === "minecraft:flint_and_steel" || item === "minecraft:fire_charge");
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
