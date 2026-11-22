import { ButtonPushAfterEvent, LeverActionAfterEvent, Player, PlayerInteractWithBlockAfterEvent, PressurePlatePushAfterEvent } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { DOORS } from "../../Config.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "open_doors",
    task: "Open every type of door",
    message: "LEGO City!",
    goal: DOORS.length,
    unit: "doors",
    triggers: [
        {
            event: "playerInteractWithBlock",
            /**
             * Checks whether this event completes the achievement.
             * @param {PlayerInteractWithBlockAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                const type = ev.block.typeId;
                if (type.endsWith("_door") && type !== "minecraft:iron_door" && !ev.player.isSneaking) {
                    AchievementManager.addToSet(ev.player, "open_doors", type.replace("minecraft:", "").replace("waxed_", "").replace("_door", ""), DOORS);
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
            event: "buttonPush",
            /**
             * Checks whether this event completes the achievement.
             * @param {ButtonPushAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                if (ev.source?.typeId === "minecraft:player" && Util.blockNear(ev.block.dimension, ev.block.location, 2, ["minecraft:iron_door"])) {
                    AchievementManager.addToSet(ev.source, "open_doors", "iron", DOORS);
                }
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {ButtonPushAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return ev.source;
            }
        },
        {
            event: "leverAction",
            /**
             * Checks whether this event completes the achievement.
             * @param {LeverActionAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                if (ev.isPowered && Util.blockNear(ev.block.dimension, ev.block.location, 2, ["minecraft:iron_door"])) {
                    AchievementManager.addToSet(ev.player, "open_doors", "iron", DOORS);
                }
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {LeverActionAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return ev.player;
            }
        },
        {
            event: "pressurePlatePush",
            /**
             * Checks whether this event completes the achievement.
             * @param {PressurePlatePushAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                if (ev.source?.typeId === "minecraft:player" && Util.blockNear(ev.block.dimension, ev.block.location, 2, ["minecraft:iron_door"])) {
                    AchievementManager.addToSet(ev.source, "open_doors", "iron", DOORS);
                }
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {PressurePlatePushAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return ev.source;
            }
        }
    ]
};
