import { Player, TripWireTripAfterEvent } from "@minecraft/server";

export const DEFINITION = {
    id: "tripwire",
    task: "Activate a tripwire",
    message: "It's a trap!",
    event: "tripWireTrip",
    /**
     * Checks whether this event completes the achievement.
     * @param {TripWireTripAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.isPowered && ev.sources.some((source) => {
            return source.typeId === "minecraft:player";
        });
    },
    /**
     * Finds who earns the achievement.
     * @param {TripWireTripAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.sources.filter((source) => {
            return source.typeId === "minecraft:player";
        });
    }
};
