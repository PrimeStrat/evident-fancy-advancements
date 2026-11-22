import { Player, PressurePlatePushAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "blackstone_plate",
    task: "Step on a polished blackstone pressure plate",
    message: "Turn around!",
    event: "pressurePlatePush",
    /**
     * Checks whether this event completes the achievement.
     * @param {PressurePlatePushAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.source?.typeId === "minecraft:player" && ev.block.typeId === "minecraft:polished_blackstone_pressure_plate";
    },
    /**
     * Finds who earns the achievement.
     * @param {PressurePlatePushAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.source;
    }
};
