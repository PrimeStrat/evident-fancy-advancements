import { EntitySpawnAfterEvent, Player } from "@minecraft/server";
import { END } from "../../Config.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "sniffer_end",
    task: "Hatch a sniffer in the End",
    message: "GGs!",
    event: "entitySpawn",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntitySpawnAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return ev.cause !== "Loaded" && ev.entity.typeId === "minecraft:sniffer" && ev.entity.dimension.id === END && ev.entity.getComponent("minecraft:is_baby") !== undefined;
    },
    /**
     * Finds who earns the achievement.
     * @param {EntitySpawnAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return Util.nearbyPlayers(ev.entity.dimension, ev.entity.location);
    }
};
