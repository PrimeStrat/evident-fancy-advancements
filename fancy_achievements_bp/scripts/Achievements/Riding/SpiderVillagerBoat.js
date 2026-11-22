import { Dimension, Player } from "@minecraft/server";

export const DEFINITION = {
    id: "spider_villager_boat",
    task: "Put a cave spider and a villager in the same boat",
    message: "Spiderman!",
    event: "slowWatch",
    /**
     * Checks whether this event completes the achievement.
     * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, feet: string, below: string, effects: string[]}} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const boats = ev.dimension.getEntities({ type: "minecraft:boat", location: ev.location, maxDistance: 16 });
        return boats.some((boat) => {
            const riders = boat.getComponent("minecraft:rideable")?.getRiders() ?? [];
            const types = riders.map((rider) => {
                return rider.typeId;
            });
            return types.includes("minecraft:cave_spider") && types.includes("minecraft:villager_v2");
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
