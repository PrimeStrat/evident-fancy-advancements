import { Player, system, world } from "@minecraft/server";
import { AchievementManager } from "./AchievementManager.js";
import { MAX_STEP, SLOW_WATCH_EVERY, WATCH_INTERVAL } from "./Config.js";
import { SharedState } from "./SharedState.js";
import { Util } from "./Util.js";

/**
 * Timed events for achievements that have no game event.
 */
export class PlayerWatcher {
    static ticks = 0;

    /**
     * Starts the repeating player checks.
     * @returns {void}
     */
    static start() {
        system.runInterval(() => {
            PlayerWatcher.tick();
        }, WATCH_INTERVAL);
        system.runInterval(() => {
            for (const player of world.getAllPlayers()) {
                SharedState.tickLocations.set(player.id, {
                    tick: system.currentTick,
                    location: { dimension: player.dimension.id, ...player.location },
                    previous: SharedState.tickLocations.get(player.id)?.location
                });
            }
        }, 1);
    }

    /**
     * Runs one pass over online players.
     * @returns {void}
     */
    static tick() {
        PlayerWatcher.ticks++;
        const slow = PlayerWatcher.ticks % SLOW_WATCH_EVERY === 0;
        for (const player of world.getAllPlayers()) {
            const location = player.location;
            const dimension = player.dimension;
            AchievementManager.dispatch("watch", { player, location, dimension, step: PlayerWatcher.readStep(player, location, dimension.id) });
            if (slow) {
                const feet = Util.blockIdAt(dimension, location, 0, 0, 0);
                const below = Util.blockIdAt(dimension, location, 0, -0.5, 0);
                const effects = player.getEffects().map((effect) => {
                    return effect.typeId.replace("minecraft:", "");
                });
                AchievementManager.dispatch("slowWatch", { player, location, dimension, feet, below, effects });
            }
        }
    }

    /**
     * Measures movement since the last pass, ignoring teleports.
     * @param {Player} player The player.
     * @param {{x: number, y: number, z: number}} location The current location.
     * @param {string} dimensionId The current dimension id.
     * @returns {number} Blocks moved, or 0.
     */
    static readStep(player, location, dimensionId) {
        const last = SharedState.lastLocations.get(player.id);
        SharedState.lastLocations.set(player.id, { dimension: dimensionId, x: location.x, y: location.y, z: location.z });
        if (last?.dimension !== dimensionId) {
            return 0;
        }
        const step = Math.sqrt(Util.distanceSquared(last, location));
        return step <= MAX_STEP ? step : 0;
    }
}
