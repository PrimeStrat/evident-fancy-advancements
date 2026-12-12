import { Player, world } from "@minecraft/server";
import { GLOBAL_PROP, PLAYER_PROP_PREFIX } from "./Config.js";
import { Settings } from "./Settings.js";

/**
 * Saved achievement progress for players and the shared world counter.
 */
export class ProgressStore {
    static records = new Map();
    static dirty = new Set();

    /**
     * Gets the active progress record for a player.
     * @param {Player} player Player to look up.
     * @returns {{done: string[], sets: Record<string, string[]>, counts: Record<string, number>, lastDay?: number, slept?: boolean}} The live record.
     */
    static get(player) {
        const prop = Settings.globalCounter ? GLOBAL_PROP : PLAYER_PROP_PREFIX + player.id;
        let record = ProgressStore.records.get(prop);
        if (!record) {
            const raw = world.getDynamicProperty(prop);
            record = typeof raw === "string" ? JSON.parse(raw) : { done: [], sets: {}, counts: {} };
            record.done = record.done.map((id) => {
                return id === "smelt_diamond" ? "collect_diamond_ore" : id;
            });
            ProgressStore.records.set(prop, record);
        }
        return record;
    }

    /**
     * Queues a record to be written on the next save.
     * @param {{done: string[]}} record Record that changed.
     * @returns {void}
     */
    static markDirty(record) {
        ProgressStore.dirty.add(record);
    }

    /**
     * Writes one record right away.
     * @param {{done: string[]}} record Record to write.
     * @returns {void}
     */
    static saveNow(record) {
        for (const [prop, candidate] of ProgressStore.records) {
            if (candidate === record) {
                world.setDynamicProperty(prop, JSON.stringify(record));
                ProgressStore.dirty.delete(record);
                return;
            }
        }
    }

    /**
     * Writes every changed record.
     * @returns {void}
     */
    static flush() {
        for (const record of [...ProgressStore.dirty]) {
            ProgressStore.saveNow(record);
        }
    }

    /**
     * Erases all saved progress for every player, online or offline.
     * @returns {void}
     */
    static reset() {
        for (const prop of world.getDynamicPropertyIds()) {
            if (prop === GLOBAL_PROP || prop.startsWith(PLAYER_PROP_PREFIX)) {
                world.setDynamicProperty(prop, undefined);
            }
        }
        ProgressStore.records.clear();
        ProgressStore.dirty.clear();
    }
}
