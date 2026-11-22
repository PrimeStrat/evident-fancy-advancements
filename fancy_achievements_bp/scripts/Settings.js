import { world } from "@minecraft/server";
import { GLOBAL_SETTING, MESSAGE_SETTING, SOUND_SETTING } from "./Config.js";

/**
 * World-wide addon settings.
 */
export class Settings {
    /**
     * Reports whether progress is shared by every player.
     * @returns {boolean} True when the global counter is on.
     */
    static get globalCounter() {
        return world.getDynamicProperty(GLOBAL_SETTING) === true;
    }

    /**
     * Reports whether the unlock sound is off.
     * @returns {boolean} True when the sound is disabled.
     */
    static get disableSound() {
        return world.getDynamicProperty(SOUND_SETTING) === true;
    }

    /**
     * Reports whether the unlock message is off.
     * @returns {boolean} True when the message is disabled.
     */
    static get disableMessage() {
        return world.getDynamicProperty(MESSAGE_SETTING) === true;
    }

    /**
     * Saves all settings.
     * @param {boolean} globalCounter Share progress between players.
     * @param {boolean} disableSound Turn off the unlock sound.
     * @param {boolean} disableMessage Turn off the unlock message.
     * @returns {void}
     */
    static save(globalCounter, disableSound, disableMessage) {
        world.setDynamicProperty(GLOBAL_SETTING, globalCounter);
        world.setDynamicProperty(SOUND_SETTING, disableSound);
        world.setDynamicProperty(MESSAGE_SETTING, disableMessage);
    }
}
