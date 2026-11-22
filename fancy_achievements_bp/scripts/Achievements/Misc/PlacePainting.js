import { EntitySpawnAfterEvent, Player } from "@minecraft/server";

export const DEFINITION = {
    id: "place_painting",
    task: "Place a painting",
    message: "Picasso of our time!",
    event: "entitySpawn",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntitySpawnAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.cause !== "Loaded" && ev.entity.typeId === "minecraft:painting";
    },
    /**
     * Finds who earns the achievement.
     * @param {EntitySpawnAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.entity.dimension.getPlayers({ location: ev.entity.location, maxDistance: 8, closest: 1 });
    }
};
