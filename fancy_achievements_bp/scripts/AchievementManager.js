import { Player, world } from "@minecraft/server";
import { UNLOCK_SOUND } from "./Config.js";
import { ProgressStore } from "./ProgressStore.js";
import { Settings } from "./Settings.js";

/**
 * Routes events to achievements and tracks their progress.
 */
export class AchievementManager {
    static byId = new Map();
    static byEvent = new Map();

    /**
     * Indexes every achievement by id and event.
     * @param {readonly {id: string, message: string, event?: string, condition?: Function, getPlayer?: Function, triggers?: {event: string, condition: Function, getPlayer: Function}[]}[]} achievements The full catalog.
     * @returns {void}
     */
    static register(achievements) {
        for (const achievement of achievements) {
            AchievementManager.byId.set(achievement.id, achievement);
            for (const trigger of achievement.triggers ?? [achievement]) {
                const entries = AchievementManager.byEvent.get(trigger.event) ?? [];
                entries.push({ id: achievement.id, condition: trigger.condition, getPlayer: trigger.getPlayer });
                AchievementManager.byEvent.set(trigger.event, entries);
            }
        }
    }

    /**
     * Runs every achievement listening to an event.
     * @param {string} event The event name.
     * @param {any} ev The event data.
     * @returns {void}
     */
    static dispatch(event, ev) {
        if (ev.isFirstEvent === false) {
            return;
        }
        for (const entry of AchievementManager.byEvent.get(event) ?? []) {
            if (ev.player && AchievementManager.has(ev.player, entry.id)) {
                continue;
            }
            if (!entry.condition(ev)) {
                continue;
            }
            const credited = entry.getPlayer(ev);
            (Array.isArray(credited) ? credited : [credited]).forEach((player) => {
                if (player) {
                    AchievementManager.unlock(player, entry.id);
                }
            });
        }
    }

    /**
     * Checks if a player already has an achievement.
     * @param {Player} player Player to check.
     * @param {string} id Achievement id.
     * @returns {boolean} True if unlocked.
     */
    static has(player, id) {
        return ProgressStore.get(player).done.includes(id);
    }

    /**
     * Unlocks an achievement and announces it.
     * @param {Player} player Player who earned it.
     * @param {string} id Achievement id.
     * @returns {boolean} True if newly unlocked.
     */
    static unlock(player, id) {
        const achievement = AchievementManager.byId.get(id);
        const record = ProgressStore.get(player);
        if (record.done.includes(id)) {
            return false;
        }
        record.done.push(id);
        delete record.sets[id];
        delete record.counts[id];
        ProgressStore.saveNow(record);
        AchievementManager.announce(player, achievement.message, record.done.length);
        return true;
    }

    /**
     * Adds a key toward an achievement that needs a full list.
     * @param {Player} player Player making progress.
     * @param {string} id Achievement id.
     * @param {string} key Key to add.
     * @param {string[]} required Every required key.
     * @returns {void}
     */
    static addToSet(player, id, key, required) {
        const record = ProgressStore.get(player);
        if (record.done.includes(id) || !required.includes(key)) {
            return;
        }
        const keys = record.sets[id] ?? (record.sets[id] = []);
        if (keys.includes(key)) {
            return;
        }
        keys.push(key);
        ProgressStore.markDirty(record);
        if (required.every((entry) => {
            return keys.includes(entry);
        })) {
            AchievementManager.unlock(player, id);
        }
    }

    /**
     * Rechecks saved progress against the current achievement lists and unlocks anything now complete.
     * @param {Player} player Player whose progress is rechecked.
     * @returns {void}
     */
    static refresh(player) {
        const record = ProgressStore.get(player);
        record.done = record.done.filter((id) => {
            return AchievementManager.byId.has(id);
        });
        for (const [id, achievement] of AchievementManager.byId) {
            if (record.done.includes(id) || achievement.goal === undefined) {
                continue;
            }
            if (achievement.required && record.sets[id]) {
                record.sets[id] = record.sets[id].filter((key) => {
                    return achievement.required.includes(key);
                });
            }
            const complete = achievement.required ? achievement.required.every((key) => {
                return record.sets[id]?.includes(key);
            }) : (record.counts[id] ?? 0) >= achievement.goal;
            if (complete) {
                AchievementManager.unlock(player, id);
            }
        }
        ProgressStore.saveNow(record);
    }

    /**
     * Adds to an achievement counter.
     * @param {Player} player Player making progress.
     * @param {string} id Achievement id.
     * @param {number} amount Amount to add.
     * @param {number} target Amount needed.
     * @returns {void}
     */
    static addCount(player, id, amount, target) {
        const record = ProgressStore.get(player);
        if (record.done.includes(id)) {
            return;
        }
        record.counts[id] = (record.counts[id] ?? 0) + amount;
        ProgressStore.markDirty(record);
        if (record.counts[id] >= target) {
            AchievementManager.unlock(player, id);
        }
    }

    /**
     * Sends the unlock message and sound.
     * @param {Player} player Player who earned it.
     * @param {string} message The achievement message.
     * @param {number} have Number unlocked.
     * @returns {void}
     */
    static announce(player, message, have) {
        if (!Settings.disableMessage) {
            const text = "§eAchievement unlocked! §r§a§o" + message + "§r §7(§f" + have + "§7/§f" + AchievementManager.byId.size + "§7)";
            if (Settings.globalCounter) {
                world.sendMessage(text);
            } else {
                player.sendMessage(text);
            }
        }
        if (!Settings.disableSound) {
            world.getPlayers({ name: player.name })[0]?.playSound(UNLOCK_SOUND);
        }
    }
}
