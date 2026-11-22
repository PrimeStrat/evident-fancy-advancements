import { Dimension, Player } from "@minecraft/server";
import { REQUIRED_EFFECTS } from "../../Config.js";

export const DEFINITION = {
    id: "all_effects",
    task: "Have every status effect at once",
    message: "How did we get here?",
    event: "slowWatch",
    /**
     * Checks whether this event completes the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, feet: string, below: string, effects: string[]}} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return REQUIRED_EFFECTS.every((effect) => {
            return ev.effects.includes(effect);
        });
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
