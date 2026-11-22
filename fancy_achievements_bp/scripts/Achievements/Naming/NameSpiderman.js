import { Player, PlayerInteractWithEntityAfterEvent } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "name_spiderman",
    task: "Name a snow golem Spiderman",
    message: "Bro thinks he's part of the team!",
    event: "playerInteractWithEntity",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithEntityAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return Util.usedNameTag(ev, "minecraft:snow_golem", "spiderman");
    },
    /**
     * Finds who earns the achievement.
     * @param {PlayerInteractWithEntityAfterEvent} ev The event data.
     * @returns {Player | Player[] | undefined} The credited players.
     */
    getPlayer: (ev) => {
        return ev.player;
    }
};
