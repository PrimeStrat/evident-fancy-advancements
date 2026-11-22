import { Dimension, Player } from "@minecraft/server";

export const DEFINITION = {
    id: "straw_bed",
    task: "Sleep in a straw bed",
    message: "Farm animal ahh!",
    event: "slowWatch",
    /**
     * Checks whether this event completes the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, feet: string, below: string, effects: string[]}} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.player.isSleeping && (ev.feet === "minecraft:straw_bed" || ev.below === "minecraft:straw_bed");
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
