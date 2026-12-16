import { EntityTamedAfterEvent, Player } from "@minecraft/server";
import { AchievementManager } from "../../AchievementManager.js";
import { TAMEABLES } from "../../Config.js";

export const DEFINITION = {
    id: "tame_all",
    task: "Tame every tameable mob",
    message: "Goooooooooooooood boy!",
    goal: TAMEABLES.length,
    required: TAMEABLES,
    unit: "mobs",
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
};
