import { Block, Dimension, Entity, EquipmentSlot, ItemStack, Player, system } from "@minecraft/server";
import { CREDIT_RANGE } from "./Config.js";

/**
 * Shared world and item lookups.
 */
export class Util {
    /**
     * Gets a block if the location is inside the world height.
     * @param {Dimension} dimension Dimension to read.
     * @param {{x: number, y: number, z: number}} location Location to read.
     * @returns {Block | undefined} The block, if loaded.
     */
    static blockAt(dimension, location) {
        const y = Math.floor(location.y);
        if (y < dimension.heightRange.min || y >= dimension.heightRange.max) {
            return undefined;
        }
        return dimension.getBlock({ x: Math.floor(location.x), y, z: Math.floor(location.z) });
    }

    /**
     * Gets a block id at an offset from a location.
     * @param {Dimension} dimension Dimension to read.
     * @param {{x: number, y: number, z: number}} location Base location.
     * @param {number} dx X offset.
     * @param {number} dy Y offset.
     * @param {number} dz Z offset.
     * @returns {string} The block id, or an empty string.
     */
    static blockIdAt(dimension, location, dx, dy, dz) {
        return Util.blockAt(dimension, { x: location.x + dx, y: location.y + dy, z: location.z + dz })?.typeId ?? "";
    }

    /**
     * Checks a cube around a location for any listed block.
     * @param {Dimension} dimension Dimension to read.
     * @param {{x: number, y: number, z: number}} location Cube center.
     * @param {number} radius Cube radius.
     * @param {string[]} ids Block ids to find.
     * @returns {boolean} True if one is found.
     */
    static blockNear(dimension, location, radius, ids) {
        for (let dx = -radius; dx <= radius; dx++) {
            for (let dy = -radius; dy <= radius; dy++) {
                for (let dz = -radius; dz <= radius; dz++) {
                    if (ids.includes(Util.blockIdAt(dimension, location, dx, dy, dz))) {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    /**
     * Gets an item from an equipment slot.
     * @param {Entity} entity Entity to read.
     * @param {EquipmentSlot} slot Slot to read.
     * @returns {ItemStack | undefined} The equipped item.
     */
    static equipment(entity, slot) {
        return entity.getComponent("minecraft:equippable")?.getEquipment(slot);
    }

    /**
     * Gets the player who dealt damage.
     * @param {{damagingEntity?: Entity}} source Damage source.
     * @returns {Player | undefined} The attacking player.
     */
    static attacker(source) {
        return source.damagingEntity?.typeId === "minecraft:player" ? source.damagingEntity : undefined;
    }

    /**
     * Gets a potion's base effect name.
     * @param {ItemStack} item Potion item.
     * @returns {string} The base name, or an empty string.
     */
    static potionId(item) {
        const id = item.getComponent("minecraft:potion")?.potionEffectType.id ?? "";
        return id.replace("minecraft:", "").replace(/^(long|strong)_/, "");
    }

    /**
     * Checks an item for an enchantment.
     * @param {ItemStack} item Item to read.
     * @param {string} enchantment Enchantment id.
     * @returns {boolean} True if the item has it.
     */
    static hasEnchantment(item, enchantment) {
        return item.getComponent("minecraft:enchantable")?.hasEnchantment(enchantment) === true;
    }

    /**
     * Gets players close enough to earn a shared achievement.
     * @param {Dimension} dimension Dimension to search.
     * @param {{x: number, y: number, z: number}} location Search center.
     * @returns {Player[]} The nearby players.
     */
    static nearbyPlayers(dimension, location) {
        return dimension.getPlayers({ location, maxDistance: CREDIT_RANGE });
    }

    /**
     * Checks if a name tag with a given name was used on a mob type.
     * @param {{target: Entity, beforeItemStack?: ItemStack}} ev The interact event.
     * @param {string} typeId The mob id.
     * @param {string} name The lowercase name.
     * @returns {boolean} True if it matches.
     */
    static usedNameTag(ev, typeId, name) {
        const item = ev.beforeItemStack;
        return ev.target.typeId === typeId && item?.typeId === "minecraft:name_tag" && item.nameTag?.toLowerCase() === name;
    }

    /**
     * Counts one item type in an entity's inventory.
     * @param {Entity} player The entity with an inventory.
     * @param {string} type The item id.
     * @returns {number} The total amount.
     */
    static countItem(player, type) {
        const container = player.getComponent("minecraft:inventory").container;
        let total = 0;
        for (let slot = 0; slot < container.size; slot++) {
            const item = container.getItem(slot);
            if (item?.typeId === type) {
                total += item.amount;
            }
        }
        return total;
    }

    /**
     * Checks that every inventory slot holds one item type.
     * @param {Player} player The player.
     * @param {string} type The item id.
     * @returns {boolean} True if every slot matches.
     */
    static inventoryFullOf(player, type) {
        const container = player.getComponent("minecraft:inventory").container;
        if (container.emptySlotsCount > 0) {
            return false;
        }
        for (let slot = 0; slot < container.size; slot++) {
            if (container.getItem(slot)?.typeId !== type) {
                return false;
            }
        }
        return true;
    }

    /**
     * Watches a dropped item and reports if it burns in lava.
     * @param {Entity} item The item entity.
     * @param {() => void} onBurn Called when it burns.
     * @returns {void}
     */
    static watchBurn(item, onBurn) {
        let inLava = false;
        const start = system.currentTick;
        const handle = system.runInterval(() => {
            if (!item.isValid) {
                system.clearRun(handle);
                if (inLava) {
                    onBurn();
                }
                return;
            }
            const block = Util.blockAt(item.dimension, item.location)?.typeId;
            inLava = block === "minecraft:lava" || block === "minecraft:flowing_lava";
            if (system.currentTick - start > 200) {
                system.clearRun(handle);
            }
        }, 1);
    }

    /**
     * Gets the squared distance between two locations.
     * @param {{x: number, y: number, z: number}} a First location.
     * @param {{x: number, y: number, z: number}} b Second location.
     * @returns {number} The squared distance.
     */
    static distanceSquared(a, b) {
        return (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2;
    }
}
