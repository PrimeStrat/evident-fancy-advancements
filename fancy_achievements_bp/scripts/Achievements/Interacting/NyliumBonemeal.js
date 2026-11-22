import { Player, PlayerInteractWithBlockAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "nylium_bonemeal",
    task: "Use bone meal on crimson nylium",
    message: "???",
    event: "playerInteractWithBlock",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.block.typeId === "minecraft:crimson_nylium" && ev.beforeItemStack?.typeId === "minecraft:bone_meal";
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
