import { Player, PlayerInventoryItemChangeAfterEvent, system } from "@minecraft/server";
import { SharedState } from "../../SharedState.js";

export const DEFINITION = {
    id: "banner_shield",
    task: "Put a banner on your shield",
    message: "Nerd alert!",
    event: "playerInventoryItemChange",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInventoryItemChangeAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const id = ev.player.id;
        if (ev.beforeItemStack?.typeId === "minecraft:banner" && ev.itemStack?.typeId !== "minecraft:banner") {
            SharedState.bannerTicks.set(id, system.currentTick);
        }
        if (ev.itemStack?.typeId !== "minecraft:shield" || ev.beforeItemStack?.typeId === "minecraft:shield") {
            return false;
        }
        const tick = SharedState.bannerTicks.get(id);
        return tick !== undefined && system.currentTick - tick <= 600;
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
