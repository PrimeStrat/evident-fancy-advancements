import { ItemCompleteUseAfterEvent, Player } from "@minecraft/server";

export const DEFINITION = {
    id: "chicken_cannibal",
    task: "Eat chicken next to a chicken",
    message: "This guy looks familiar!",
    event: "itemCompleteUse",
    /**
     * Checks whether this event completes the achievement.
     * @param {ItemCompleteUseAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const type = ev.itemStack.typeId;
        if (type !== "minecraft:chicken" && type !== "minecraft:cooked_chicken") {
            return false;
        }
        return ev.source.dimension.getEntities({ location: ev.source.location, maxDistance: 4, type: "minecraft:chicken" }).length > 0;
    },
    /**
     * Finds who earns the achievement.
     * @param {ItemCompleteUseAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.source;
    }
};
