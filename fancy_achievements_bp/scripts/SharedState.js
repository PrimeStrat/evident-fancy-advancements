import { Player, system } from "@minecraft/server";

/**
 * Short-lived data shared between achievements.
 */
export class SharedState {
    static arrowKills = new Map();
    static raftUses = [];
    static sherdDrops = [];
    static turtleSplashes = [];
    static bannerTicks = new Map();
    static golemPlacements = new Map();
    static daylightClickers = new Map();
    static ladders = new Map();
    static lastLocations = new Map();
    static tickLocations = new Map();
    static spyglasses = new Map();

    /**
     * Clears a player's spyglass interval.
     * @param {string} playerId The player id.
     * @returns {void}
     */
    static stopSpyglass(playerId) {
        const handle = SharedState.spyglasses.get(playerId);
        if (handle !== undefined) {
            system.clearRun(handle);
            SharedState.spyglasses.delete(playerId);
        }
    }

    /**
     * Remembers that a player just used a raft item.
     * @param {Player} player The player.
     * @param {number} tick The current tick.
     * @returns {void}
     */
    static recordRaftUse(player, tick) {
        SharedState.raftUses = SharedState.raftUses.filter((use) => {
            return tick - use.tick <= 10;
        });
        SharedState.raftUses.push({ player, tick });
    }
}
