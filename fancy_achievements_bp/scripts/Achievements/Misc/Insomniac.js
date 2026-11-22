import { Dimension, Player, world } from "@minecraft/server";
import { ProgressStore } from "../../ProgressStore.js";

export const DEFINITION = {
    id: "insomniac",
    task: "Don't sleep for 10 nights",
    message: "Insomniac!",
    goal: 10,
    unit: "nights",
    event: "slowWatch",
    /**
     * Checks whether this event completes the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, feet: string, below: string, effects: string[]}} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const record = ProgressStore.get(ev.player);
        if (ev.player.isSleeping) {
            record.slept = true;
            ProgressStore.markDirty(record);
        }
        const day = world.getDay();
        if (record.lastDay === undefined) {
            record.lastDay = day;
            ProgressStore.markDirty(record);
        } else if (day > record.lastDay) {
            const slept = record.slept === true;
            record.lastDay = day;
            record.slept = false;
            record.counts.insomniac = slept ? 0 : (record.counts.insomniac ?? 0) + 1;
            ProgressStore.markDirty(record);
        }
        return (record.counts.insomniac ?? 0) >= DEFINITION.goal;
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
