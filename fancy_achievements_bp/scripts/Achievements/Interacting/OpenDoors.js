import { ButtonPushAfterEvent, LeverActionAfterEvent, Player, PlayerInteractWithBlockBeforeEvent, PressurePlatePushAfterEvent, system } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { DOORS } from "../../Config.js";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "open_doors",
    task: "Open every type of door",
    message: "LEGO City!",
    goal: DOORS.length,
    required: DOORS,
    unit: "doors",
    triggers: [
        {
            event: "beforePlayerInteractWithBlock",
            /**
             * Checks whether this event completes the achievement.
             * @param {PlayerInteractWithBlockBeforeEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                const type = ev.block.typeId;
                const player = ev.player;
                if (type.endsWith("_door") && type !== "minecraft:iron_door" && !player.isSneaking) {
                    system.run(() => {
                        if (player.isValid) {
                            AchievementManager.addToSet(player, "open_doors", type.replace("minecraft:", "").replace("waxed_", "").replace("_door", ""), DOORS);
                        }
                    });
                }
                return false;
            },
            /**
             * Finds who earns the achievement.
             * @param {PlayerInteractWithBlockBeforeEvent} ev The event data.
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
