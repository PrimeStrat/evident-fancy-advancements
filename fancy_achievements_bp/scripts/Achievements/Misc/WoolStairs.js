import { Dimension, Player } from "@minecraft/server";

export const DEFINITION = {
    id: "wool_stairs",
    task: "Crouch on wool stairs",
    message: "Larp larp larp sahur!",
    event: "slowWatch",
    /**
     * Checks whether this event completes the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, feet: string, below: string, effects: string[]}} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.player.isSneaking && (ev.feet.endsWith("_wool_stairs") || ev.below.endsWith("_wool_stairs"));
    },
    /**
     * Finds who earns the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, feet: string, below: string, effects: string[]}} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
