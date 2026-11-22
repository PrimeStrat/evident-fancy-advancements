import { Player, PlayerInventoryItemChangeAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "decay_arrow",
    task: "Obtain an arrow of decay",
    message: "Did you know that on Bedrock Edition you can trade with a villager for an arrow of decay?",
    event: "playerInventoryItemChange",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInventoryItemChangeAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.itemStack?.typeId === "minecraft:arrow" && /tipped_arrow\.effect\.(wither|decay)/i.test(ev.itemStack.localizationKey);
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
