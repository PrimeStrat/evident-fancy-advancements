import { Dimension, EntityTamedAfterEvent, Player } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { TAMEABLES } from "../../Config.js";

export const DEFINITION = {
    id: "tame_all",
    task: "Tame every tameable mob",
    message: "Goooooooooooooood boy!",
    goal: TAMEABLES.length,
    unit: "mobs",
    triggers: [
        {
            event: "entityTamed",
            /**
             * Checks whether this event completes the achievement.
             * @param {EntityTamedAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                if (ev.tamingEntity?.typeId === "minecraft:player") {
                    AchievementManager.addToSet(ev.tamingEntity, "tame_all", ev.entity.typeId.replace("minecraft:", ""), TAMEABLES);
                }
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {EntityTamedAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return ev.tamingEntity;
            }
        },
        {
            event: "slowWatch",
            /**
             * Checks whether this event completes the achievement.
             * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, feet: string, below: string, effects: string[]}} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                if (ev.player.getComponent("minecraft:riding")?.entityRidingOn?.typeId === "minecraft:trader_llama") {
                    AchievementManager.addToSet(ev.player, "tame_all", "trader_llama", TAMEABLES);
                }
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {{player: Player, location: {x: number, y: number, z: number}, dimension: Dimension, feet: string, below: string, effects: string[]}} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return ev.player;
            }
        }
    ]
};
