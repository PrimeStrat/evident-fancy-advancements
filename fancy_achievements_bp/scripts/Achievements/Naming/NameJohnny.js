import { Player, PlayerInteractWithEntityAfterEvent } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "name_johnny",
    task: "Name a vindicator Johnny",
    message: "Like the movie!",
    event: "playerInteractWithEntity",
    /**
     * Checks whether this event completes the achievement.
     * @param {PlayerInteractWithEntityAfterEvent} ev The event data.
     * @returns {boolean} True when complete.
     */
    condition: (ev) => {
        return Util.usedNameTag(ev, "minecraft:vindicator", "johnny");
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
