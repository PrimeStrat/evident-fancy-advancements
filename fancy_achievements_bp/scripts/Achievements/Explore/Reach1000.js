import { Dimension, Player } from "@minecraft/server";

export const DEFINITION = {
    id: "reach_1000",
    task: "Go to Y 1000",
    message: "It's not a bird or a plane!",
    event: "watch",
    /**
     * Checks whether this event completes the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, step: number}} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.location.y >= 1000;
    },
    /**
     * Finds who earns the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, step: number}} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
