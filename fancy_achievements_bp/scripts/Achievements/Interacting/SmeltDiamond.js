import { BlockContainerClosedAfterEvent, Player } from "@minecraft/server";
import { FURNACES, DIAMOND_ORES } from "../../Config.js";

export const DEFINITION = {
    id: "smelt_diamond",
    task: "Smelt diamond ore",
    message: "A little confused, but he has the spirit!",
    event: "blockContainerClosed",
    /**
     * Checks whether this event completes the achievement.
     * @param {BlockContainerClosedAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        if (ev.closeSource.entity?.typeId !== "minecraft:player" || !FURNACES.includes(ev.block.typeId)) {
            return false;
        }
        return DIAMOND_ORES.includes(ev.block.getComponent("minecraft:inventory")?.container?.getItem(0)?.typeId);
    },
    /**
     * Finds who earns the achievement.
     * @param {BlockContainerClosedAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.closeSource.entity;
    }
};
