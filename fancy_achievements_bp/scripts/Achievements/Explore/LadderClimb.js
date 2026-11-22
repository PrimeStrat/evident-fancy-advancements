import { Dimension, Player } from "@minecraft/server";
import { OVERWORLD } from "../../Config.js";
import { SharedState } from "../../SharedState.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "ladder_climb",
    task: "Climb a ladder from bedrock to the height limit",
    message: "HIGHEST IN THE ROOM!",
    event: "watch",
    /**
     * Checks whether this event completes the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, step: number}} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const id = ev.player.id;
        if (ev.dimension.id !== OVERWORLD) {
            return false;
        }
        if (Util.blockIdAt(ev.dimension, ev.location, 0, 0, 0) !== "minecraft:ladder" || ev.player.isFlying) {
            SharedState.ladders.delete(id);
            return false;
        }
        const range = ev.dimension.heightRange;
        if (ev.location.y <= range.min + 5) {
            SharedState.ladders.set(id, true);
        }
        return SharedState.ladders.get(id) === true && ev.location.y >= range.max - 3;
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
