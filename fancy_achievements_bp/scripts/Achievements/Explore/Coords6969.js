import { Dimension, Player } from "@minecraft/server";
import { OVERWORLD } from "../../Config.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "coords_6969",
    task: "Go to coordinates 6969 69 6969",
    message: "Nice!",
    event: "watch",
    /**
     * Checks whether this event completes the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, step: number}} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.dimension.id === OVERWORLD && Util.distanceSquared(ev.location, { x: 6969.5, y: 69, z: 6969.5 }) <= 9;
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
