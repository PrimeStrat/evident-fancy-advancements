import { EffectAddAfterEvent, ItemUseAfterEvent, Player, system } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { SharedState } from "../../SharedState.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "turtle_splash",
    task: "Splash a Turtle Master potion on a turtle",
    message: "The Chosen One!",
    triggers: [
        {
            event: "itemUse",
            /**
             * Checks whether this event completes the achievement.
             * @param {ItemUseAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                if (ev.itemStack.typeId === "minecraft:splash_potion" && Util.potionId(ev.itemStack) === "turtle_master") {
                    SharedState.turtleSplashes = SharedState.turtleSplashes.filter((splash) => {
                        return system.currentTick - splash.tick <= 100;
                    });
                    SharedState.turtleSplashes.push({ player: ev.source, tick: system.currentTick });
                }
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {ItemUseAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return ev.source;
            }
        },
        {
            event: "effectAdd",
            /**
             * Checks whether this event completes the achievement.
             * @param {EffectAddAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                if (ev.entity.typeId !== "minecraft:turtle" || ev.effect.typeId !== "minecraft:resistance") {
                    return false;
                }
                for (const splash of SharedState.turtleSplashes) {
                    const recent = system.currentTick - splash.tick <= 100;
                    if (recent && splash.player.isValid && Util.distanceSquared(splash.player.location, ev.entity.location) <= 1024) {
                        AchievementManager.unlock(splash.player, "turtle_splash");
                    }
                }
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {EffectAddAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return undefined;
            }
        }
    ]
};
