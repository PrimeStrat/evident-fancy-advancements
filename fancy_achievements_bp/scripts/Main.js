import { CommandPermissionLevel, CustomCommandParamType, CustomCommandRegistry, CustomCommandStatus, Player, system, world } from "@minecraft/server";
import { AchievementManager } from "./AchievementManager.js";
import { ACHIEVEMENTS } from "./Achievements/Registry.js";
import { HOSTILES, SAVE_INTERVAL } from "./Config.js";
import { Forms } from "./Forms.js";
import { PlayerWatcher } from "./PlayerWatcher.js";
import { ProgressStore } from "./ProgressStore.js";
import { SharedState } from "./SharedState.js";

AchievementManager.register(ACHIEVEMENTS);

/**
 * Registers one player-only command.
 * @param {CustomCommandRegistry} registry The command registry.
 * @param {string} name The command name.
 * @param {string} description The command description.
 * @param {CommandPermissionLevel} permissionLevel Who can run it.
 * @param {{name: string, type: CustomCommandParamType}[]} optionalParameters Optional parameters.
 * @param {(player: Player, value: string | undefined) => void} action The command action.
 * @returns {void}
 */
function registerPlayerCommand(registry, name, description, permissionLevel, optionalParameters, action) {
    registry.registerCommand({ name, description, permissionLevel, cheatsRequired: false, optionalParameters }, (origin, value) => {
        const player = origin.sourceEntity;
        if (player?.typeId !== "minecraft:player") {
            return { status: CustomCommandStatus.Failure, message: "Run this as a player." };
        }
        system.run(() => {
            action(player, value);
        });
        return { status: CustomCommandStatus.Success };
    });
}

system.beforeEvents.startup.subscribe((ev) => {
    const registry = ev.customCommandRegistry;
    registry.registerEnum("efa:filter", ["all", "unlocked", "locked", "tracked"]);
    registerPlayerCommand(registry, "efa:achievements", "Browse your achievements.", CommandPermissionLevel.Any, [{ name: "efa:filter", type: CustomCommandParamType.Enum }], (player, filter) => {
        Forms.openList(player, 0, filter ?? "all");
    });
    registerPlayerCommand(registry, "efa:progress", "Show your achievement progress.", CommandPermissionLevel.Any, [], (player) => {
        Forms.sendProgress(player);
    });
    registerPlayerCommand(registry, "efa:settings", "Open the achievement settings.", CommandPermissionLevel.GameDirectors, [], (player) => {
        Forms.openSettings(player);
    });
    registerPlayerCommand(registry, "efa:refresh", "Recheck everyone's achievement progress.", CommandPermissionLevel.GameDirectors, [], (player) => {
        const players = world.getAllPlayers();
        players.forEach((online) => {
            AchievementManager.refresh(online);
        });
        player.sendMessage("§aRechecked achievement progress for " + players.length + " online players.§r");
    });
    registerPlayerCommand(registry, "efa:reset", "Reset all achievement progress.", CommandPermissionLevel.GameDirectors, [], (player) => {
        Forms.openReset(player);
    });
});

world.afterEvents.worldLoad.subscribe(() => {
    PlayerWatcher.start();
    system.runInterval(() => {
        ProgressStore.flush();
    }, SAVE_INTERVAL);
});

world.afterEvents.playerLeave.subscribe((ev) => {
    SharedState.stopSpyglass(ev.playerId);
    SharedState.ladders.delete(ev.playerId);
    SharedState.lastLocations.delete(ev.playerId);
    SharedState.tickLocations.delete(ev.playerId);
    SharedState.golemPlacements.delete(ev.playerId);
    SharedState.daylightClickers.delete(ev.playerId);
    SharedState.bannerTicks.delete(ev.playerId);
});

world.afterEvents.blockContainerClosed.subscribe((ev) => {
    AchievementManager.dispatch("blockContainerClosed", ev);
});

world.afterEvents.buttonPush.subscribe((ev) => {
    AchievementManager.dispatch("buttonPush", ev);
});

world.afterEvents.effectAdd.subscribe((ev) => {
    AchievementManager.dispatch("effectAdd", ev);
});

world.afterEvents.entityContainerClosed.subscribe((ev) => {
    AchievementManager.dispatch("entityContainerClosed", ev);
});

world.afterEvents.entityDie.subscribe((ev) => {
    AchievementManager.dispatch("entityDie", ev);
});

world.afterEvents.entityHitEntity.subscribe((ev) => {
    AchievementManager.dispatch("entityHitEntity", ev);
});

world.afterEvents.entityHurt.subscribe((ev) => {
    AchievementManager.dispatch("entityHurt", ev);
});

world.afterEvents.entityItemDrop.subscribe((ev) => {
    AchievementManager.dispatch("entityItemDrop", ev);
});

world.afterEvents.entityItemPickup.subscribe((ev) => {
    AchievementManager.dispatch("entityItemPickup", ev);
});

world.afterEvents.entitySpawn.subscribe((ev) => {
    AchievementManager.dispatch("entitySpawn", ev);
});

world.afterEvents.entityTamed.subscribe((ev) => {
    AchievementManager.dispatch("entityTamed", ev);
});

world.beforeEvents.playerInteractWithBlock.subscribe((ev) => {
    AchievementManager.dispatch("beforePlayerInteractWithBlock", ev);
});

world.beforeEvents.explosion.subscribe((ev) => {
    AchievementManager.dispatch("beforeExplosion", ev);
});

world.afterEvents.explosion.subscribe((ev) => {
    AchievementManager.dispatch("explosion", ev);
});

world.afterEvents.itemCompleteUse.subscribe((ev) => {
    AchievementManager.dispatch("itemCompleteUse", ev);
});

world.afterEvents.itemStartUse.subscribe((ev) => {
    AchievementManager.dispatch("itemStartUse", ev);
});

world.afterEvents.itemStopUse.subscribe((ev) => {
    AchievementManager.dispatch("itemStopUse", ev);
});

world.afterEvents.itemUse.subscribe((ev) => {
    AchievementManager.dispatch("itemUse", ev);
});

world.afterEvents.leverAction.subscribe((ev) => {
    AchievementManager.dispatch("leverAction", ev);
});

world.afterEvents.playerBreakBlock.subscribe((ev) => {
    AchievementManager.dispatch("playerBreakBlock", ev);
    if (ev.brokenBlockPermutation.type.id === "minecraft:creaking_heart") {
        AchievementManager.addToSet(ev.player, "kill_hostiles", "creaking", HOSTILES);
    }
});

world.afterEvents.playerEmote.subscribe((ev) => {
    AchievementManager.dispatch("playerEmote", ev);
});

world.afterEvents.playerInteractWithBlock.subscribe((ev) => {
    AchievementManager.dispatch("playerInteractWithBlock", ev);
});

world.afterEvents.playerInteractWithEntity.subscribe((ev) => {
    AchievementManager.dispatch("playerInteractWithEntity", ev);
});

world.afterEvents.playerInventoryItemChange.subscribe((ev) => {
    AchievementManager.dispatch("playerInventoryItemChange", ev);
});

world.afterEvents.playerPlaceBlock.subscribe((ev) => {
    AchievementManager.dispatch("playerPlaceBlock", ev);
});

world.afterEvents.playerSwingStart.subscribe((ev) => {
    AchievementManager.dispatch("playerSwingStart", ev);
});

world.afterEvents.pressurePlatePush.subscribe((ev) => {
    AchievementManager.dispatch("pressurePlatePush", ev);
});

world.afterEvents.projectileHitEntity.subscribe((ev) => {
    AchievementManager.dispatch("projectileHitEntity", ev);
});

world.afterEvents.tripWireTrip.subscribe((ev) => {
    AchievementManager.dispatch("tripWireTrip", ev);
});
