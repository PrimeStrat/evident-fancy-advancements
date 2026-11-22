import { EntityDieAfterEvent, Player } from "@minecraft/server";
import { SNOW_BIOMES } from "../../Config.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "husk_snow",
    task: "Kill a husk in a snow biome",
    message: "How did YOU get here?",
    event: "entityDie",
    /**
     * Checks whether this event completes the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        const player = Util.attacker(ev.damageSource);
        if (!player || ev.deadEntity.typeId !== "minecraft:husk") {
            return false;
        }
        const where = ev.deadEntity.isValid ? ev.deadEntity.location : player.location;
        return SNOW_BIOMES.includes(player.dimension.getBiome(where).id);
    },
    /**
     * Finds who earns the achievement.
     * @param {EntityDieAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return Util.attacker(ev.damageSource);
    }
};
