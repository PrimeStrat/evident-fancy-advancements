import { ExplosionBeforeEvent, Player, PlayerInteractWithBlockAfterEvent, system } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { DAYLIGHT_SENSORS } from "../../Config.js";
import { SharedState } from "../../SharedState.js";

export const DEFINITION = {
    id: "daylight_tnt",
    task: "Activate a TNT minecart with a daylight sensor",
    message: "Alarm clock!",
    triggers: [
        {
            event: "playerInteractWithBlock",
            /**
             * Checks whether this event completes the achievement.
             * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                if (DAYLIGHT_SENSORS.includes(ev.block.typeId)) {
                    SharedState.daylightClickers.set(ev.player.id, ev.player);
                }
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return ev.player;
            }
        },
        {
            event: "beforeExplosion",
            /**
             * Checks whether this event completes the achievement.
             * @param {ExplosionBeforeEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                if (ev.source?.typeId !== "minecraft:tnt_minecart" || SharedState.daylightClickers.size === 0) {
                    return false;
                }
                system.run(() => {
                    SharedState.daylightClickers.forEach((player, playerId) => {
                        if (player.isValid) {
                            AchievementManager.unlock(player, "daylight_tnt");
                        }
                        SharedState.daylightClickers.delete(playerId);
                    });
                });
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {ExplosionBeforeEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: () => {
                return undefined;
            }
        }
    ]
};
