import { EntityHitEntityAfterEvent, EquipmentSlot, Player, ProjectileHitEntityAfterEvent } from "@minecraft/server";
import { Util } from "../../Util.js";

export const DEFINITION = {
    id: "fishing_men",
    task: "Hit a cod or salmon with a fishing rod",
    message: "Fishing for MEN!",
    triggers: [
        {
            event: "entityHitEntity",
            /**
             * Checks whether this event completes the achievement.
             * @param {EntityHitEntityAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                const target = ev.hitEntity.typeId;
                if (ev.damagingEntity.typeId !== "minecraft:player" || (target !== "minecraft:cod" && target !== "minecraft:salmon")) {
                    return false;
                }
                return Util.equipment(ev.damagingEntity, EquipmentSlot.Mainhand)?.typeId === "minecraft:fishing_rod";
            },
            /**
             * Finds who earns the achievement.
             * @param {EntityHitEntityAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return ev.damagingEntity;
            }
        },
        {
            event: "projectileHitEntity",
            /**
             * Checks whether this event completes the achievement.
             * @param {ProjectileHitEntityAfterEvent} ev The event data.
             * @returns {boolean} True when complete.
             */
            condition: (ev) => {
                const target = ev.getEntityHit().entity?.typeId;
                return ev.source?.typeId === "minecraft:player" && ev.projectile?.typeId === "minecraft:fishing_hook" && (target === "minecraft:cod" || target === "minecraft:salmon");
            },
            /**
             * Finds who earns the achievement.
             * @param {ProjectileHitEntityAfterEvent} ev The event data.
             * @returns {Player | Player[] | undefined} The credited players.
             */
            getPlayer: (ev) => {
                return ev.source;
            }
        }
    ]
};
