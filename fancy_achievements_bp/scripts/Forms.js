import { Player } from "@minecraft/server";
import { ActionFormData, MessageFormData, ModalFormData } from "@minecraft/server-ui";
import { ACHIEVEMENTS } from "./Achievements/Registry.js";
import { PAGE_SIZE } from "./Config.js";
import { ProgressStore } from "./ProgressStore.js";
import { Settings } from "./Settings.js";

/**
 * Player forms for browsing progress and changing settings.
 */
export class Forms {
    /**
     * Sends a player their progress in chat.
     * @param {Player} player Player to message.
     * @returns {void}
     */
    static sendProgress(player) {
        const have = ProgressStore.get(player).done.length;
        const label = Settings.globalCounter ? "§6Global progress: " : "§6Your progress: ";
        player.sendMessage(label + "§f" + have + "§7/§f" + ACHIEVEMENTS.length);
    }

    /**
     * Builds the progress label for a long-running achievement.
     * @param {{id: string, goal?: number, unit?: string}} achievement The achievement.
     * @param {{sets: Record<string, string[]>, counts: Record<string, number>}} record The progress record.
     * @returns {string} The label, or an empty string if it has no goal.
     */
    static progressText(achievement, record) {
        if (achievement.goal === undefined) {
            return "";
        }
        const current = Math.floor(record.counts[achievement.id] ?? record.sets[achievement.id]?.length ?? 0);
        const [have, goal] = [current, achievement.goal].map((value) => {
            return String(value).replace(/\B(?=(\d{3})+$)/g, ",");
        });
        return " §e(" + have + "/" + goal + " " + achievement.unit + ")";
    }

    /**
     * Opens the paged achievement list.
     * @param {Player} player Player viewing the list.
     * @param {number} page Zero-based page.
     * @param {string} filter One of all, unlocked, or locked.
     * @returns {Promise<void>} Resolves when the form closes.
     */
    static async openList(player, page, filter) {
        const record = ProgressStore.get(player);
        const done = new Set(record.done);
        const entries = ACHIEVEMENTS.filter((achievement) => {
            if (filter === "tracked") {
                return achievement.goal !== undefined;
            }
            return filter === "all" || done.has(achievement.id) === (filter === "unlocked");
        });
        const pageCount = Math.max(1, Math.ceil(entries.length / PAGE_SIZE));
        const current = Math.min(Math.max(page, 0), pageCount - 1);
        const lines = entries.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE).map((achievement) => {
            if (done.has(achievement.id)) {
                return "§a[X] " + achievement.task + " §r§7- §o" + achievement.message + "§r";
            }
            return "§c[ ] §7" + achievement.task + Forms.progressText(achievement, record) + "§r";
        });
        const heading = "§f" + done.size + "§7/§f" + ACHIEVEMENTS.length + "§r\n\n";
        const body = lines.length > 0 ? lines.join("\n") : "§7No achievements match this filter.§r";
        const form = new ActionFormData()
            .title("Fancy Achievements §0(" + (current + 1) + " / " + pageCount + ")§r")
            .body(heading + body);
        const hasNext = current < pageCount - 1;
        const hasPrevious = current > 0;
        if (hasNext) {
            form.button("§9Next Page >>§r");
        }
        if (hasPrevious) {
            form.button("§9<< Previous Page§r");
        }
        form.button("§8Close§r");
        const response = await form.show(player);
        if (response.canceled) {
            return;
        }
        if (hasNext && response.selection === 0) {
            await Forms.openList(player, current + 1, filter);
        } else if (hasPrevious && response.selection === (hasNext ? 1 : 0)) {
            await Forms.openList(player, current - 1, filter);
        }
    }

    /**
     * Opens the settings form.
     * @param {Player} player Player changing settings.
     * @returns {Promise<void>} Resolves when the form closes.
     */
    static async openSettings(player) {
        const form = new ModalFormData()
            .title("Achievement Settings")
            .toggle("§eGlobal Counter§r", { defaultValue: Settings.globalCounter })
            .toggle("§eDisable Unlock Sound§r", { defaultValue: Settings.disableSound })
            .toggle("§eDisable Unlock Message§r", { defaultValue: Settings.disableMessage });
        const response = await form.show(player);
        if (response.canceled) {
            return;
        }
        const values = response.formValues;
        ProgressStore.flush();
        Settings.save(values[0] === true, values[1] === true, values[2] === true);
        player.sendMessage("§aAchievement settings saved.§r");
    }

    /**
     * Opens the reset warning and erases progress if confirmed.
     * @param {Player} player Player requesting the reset.
     * @returns {Promise<void>} Resolves when the form closes.
     */
    static async openReset(player) {
        const form = new MessageFormData()
            .title("§4Reset All Progress§r")
            .body("§cThis erases all achievements for every player. This cannot be undone.\n\n§eAre you sure?§r")
            .button1("§4Reset Everything§r")
            .button2("§8Cancel§r");
        const response = await form.show(player);
        if (response.canceled || response.selection !== 0) {
            return;
        }
        ProgressStore.reset();
        player.sendMessage("§cAll achievement progress has been reset.§r");
    }
}
