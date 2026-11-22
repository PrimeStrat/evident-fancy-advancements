import { ExplosionAfterEvent, Player } from "@minecraft/server";
import { DAYLIGHT_SENSORS } from "../../Config.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "daylight_tnt",
    task: "Activate a TNT minecart with a daylight sensor",
    message: "Alarm clock!",
    event: "explosion",
    /**
     * Checks whether this event completes the achievement.
     * @param {ExplosionAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const source = ev.source;
        return source?.typeId === "minecraft:tnt_minecart" && source.isValid && Util.blockNear(ev.dimension, source.location, 8, DAYLIGHT_SENSORS);
    },
    /**
     * Finds who earns the achievement.
     * @param {ExplosionAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return Util.nearbyPlayers(ev.dimension, ev.source.location);
    }
};
