import { EntityContainerClosedAfterEvent, Player } from "@minecraft/server";

export const DEFINITION = {
    id: "minecart_boat",
    task: "Put a minecart with chest inside a boat with chest",
    message: "Just in case!",
    event: "entityContainerClosed",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityContainerClosedAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const player = ev.closeSource.entity;
        if (player?.typeId !== "minecraft:player" || ev.entity.typeId !== "minecraft:chest_boat") {
            return false;
        }
        const container = ev.entity.getComponent("minecraft:inventory")?.container;
        for (let slot = 0; slot < (container?.size ?? 0); slot++) {
            if (container.getItem(slot)?.typeId === "minecraft:chest_minecart") {
                return true;
            }
        }
        return false;
    },
    /**
     * Finds who earns the achievement.
     * @param {EntityContainerClosedAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.closeSource.entity;
    }
};
