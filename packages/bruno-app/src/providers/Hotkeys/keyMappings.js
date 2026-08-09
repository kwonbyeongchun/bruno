import i18n from '../../i18n';

// name/heading are exposed as getters so i18n.t is resolved at property access (render) time,
// not at module import — the saved language is applied after this module first loads.
export const KEY_BINDING_SECTIONS = [
  {
    get heading() { return i18n.t('PREFERENCES.KEYBINDINGS.SECTIONS.TABS'); },
    bindings: {
      closeTab: { mac: 'command+bind+w', windows: 'ctrl+bind+w', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.CLOSE_TAB'); } }, // D
      closeAllTabs: { mac: 'command+bind+shift+bind+w', windows: 'ctrl+bind+shift+bind+w', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.CLOSE_ALL_TABS'); } }, // D
      save: { mac: 'command+bind+s', windows: 'ctrl+bind+s', get name() { return i18n.t('COMMON.SAVE'); } }, // D
      saveAllTabs: { mac: 'command+bind+shift+bind+s', windows: 'ctrl+bind+shift+bind+s', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SAVE_ALL_TABS'); } }, // D
      reopenLastClosedTab: { mac: 'command+bind+shift+bind+t', windows: 'ctrl+bind+shift+bind+t', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.REOPEN_LAST_CLOSED_TAB'); } }, // D
      switchToTabAtPosition: { mac: 'command+bind+1+bind+command+bind+8', windows: 'ctrl+bind+1+bind+ctrl+bind+8', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SWITCH_TO_TAB_AT_POSITION'); }, readOnly: true, displayValue: { mac: 'command+bind+1 - command+bind+8', windows: 'ctrl+bind+1 - ctrl+bind+8' } }, // D
      switchToLastTab: { mac: 'command+bind+9', windows: 'ctrl+bind+9', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SWITCH_TO_LAST_TAB'); } }, // D
      switchToPreviousTab: { mac: 'shift+bind+command+bind+[', windows: 'shift+bind+ctrl+bind+[', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SWITCH_TO_PREVIOUS_TAB'); } }, // D
      switchToNextTab: { mac: 'shift+bind+command+bind+]', windows: 'shift+bind+ctrl+bind+]', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SWITCH_TO_NEXT_TAB'); } },
      moveTabLeft: { mac: 'command+bind+[', windows: 'ctrl+bind+[', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.MOVE_TAB_LEFT'); } }, // D
      moveTabRight: { mac: 'command+bind+]', windows: 'ctrl+bind+]', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.MOVE_TAB_RIGHT'); } }, // D
      switchToTab1: { mac: 'command+bind+1', windows: 'ctrl+bind+1', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SWITCH_TO_TAB_AT_POSITION'); }, readOnly: true, hidden: true },
      switchToTab2: { mac: 'command+bind+2', windows: 'ctrl+bind+2', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SWITCH_TO_TAB_AT_POSITION'); }, readOnly: true, hidden: true },
      switchToTab3: { mac: 'command+bind+3', windows: 'ctrl+bind+3', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SWITCH_TO_TAB_AT_POSITION'); }, readOnly: true, hidden: true },
      switchToTab4: { mac: 'command+bind+4', windows: 'ctrl+bind+4', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SWITCH_TO_TAB_AT_POSITION'); }, readOnly: true, hidden: true },
      switchToTab5: { mac: 'command+bind+5', windows: 'ctrl+bind+5', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SWITCH_TO_TAB_AT_POSITION'); }, readOnly: true, hidden: true },
      switchToTab6: { mac: 'command+bind+6', windows: 'ctrl+bind+6', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SWITCH_TO_TAB_AT_POSITION'); }, readOnly: true, hidden: true },
      switchToTab7: { mac: 'command+bind+7', windows: 'ctrl+bind+7', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SWITCH_TO_TAB_AT_POSITION'); }, readOnly: true, hidden: true },
      switchToTab8: { mac: 'command+bind+8', windows: 'ctrl+bind+8', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SWITCH_TO_TAB_AT_POSITION'); }, readOnly: true, hidden: true }
    }
  },
  {
    get heading() { return i18n.t('PREFERENCES.KEYBINDINGS.SECTIONS.SIDEBAR'); },
    bindings: {
      sidebarSearch: { mac: 'command+bind+f', windows: 'ctrl+bind+f', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SEARCH_SIDEBAR'); } }, // D
      copyItem: { mac: 'command+bind+c', windows: 'ctrl+bind+c', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.COPY_ITEM'); } }, // D
      pasteItem: { mac: 'command+bind+v', windows: 'ctrl+bind+v', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.PASTE_ITEM'); } }, // D
      cloneItem: { mac: 'command+bind+d', windows: 'ctrl+bind+d', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.CLONE_ITEM'); } }, // D
      renameItem: { mac: 'command+bind+r', windows: 'ctrl+bind+r', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.RENAME_ITEM'); } }, // D
      collapseSidebar: { mac: 'command+bind+\\', windows: 'ctrl+bind+\\', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.COLLAPSE_SIDEBAR'); } } // D
    }
  },
  {
    get heading() { return i18n.t('PREFERENCES.KEYBINDINGS.SECTIONS.REQUESTS'); },
    bindings: {
      sendRequest: { mac: 'command+bind+enter', windows: 'ctrl+bind+enter', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.SEND_REQUEST'); } }, // D
      changeLayout: { mac: 'command+bind+j', windows: 'ctrl+bind+j', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.CHANGE_ORIENTATION'); } } // D
    }
  },
  {
    get heading() { return i18n.t('PREFERENCES.KEYBINDINGS.SECTIONS.COLLECTIONS_AND_ENVIRONMENT'); },
    bindings: {
      importCollection: { mac: 'command+bind+o', windows: 'ctrl+bind+o', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.IMPORT_COLLECTION'); } }, // D
      editEnvironment: { mac: 'command+bind+e', windows: 'ctrl+bind+e', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.EDIT_ENVIRONMENT'); } }, // D
      newRequest: { mac: 'command+bind+n', windows: 'ctrl+bind+n', get name() { return i18n.t('COMMON.NEW_REQUEST'); } } // D
    }
  },
  {
    get heading() { return i18n.t('PREFERENCES.KEYBINDINGS.SECTIONS.SEARCH'); },
    bindings: {
      globalSearch: { mac: 'command+bind+k', windows: 'ctrl+bind+k', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.GLOBAL_SEARCH'); } } // D
    }
  },
  {
    get heading() { return i18n.t('PREFERENCES.KEYBINDINGS.SECTIONS.VIEW'); },
    bindings: {
      zoomIn: { mac: 'command+bind+=', windows: 'ctrl+bind+=', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.ZOOM_IN'); } },
      zoomOut: { mac: 'command+bind+-', windows: 'ctrl+bind+-', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.ZOOM_OUT'); } },
      resetZoom: { mac: 'command+bind+0', windows: 'ctrl+bind+0', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.RESET_ZOOM'); } }
    }
  },
  {
    get heading() { return i18n.t('PREFERENCES.KEYBINDINGS.SECTIONS.DEVELOPER_TOOL'); },
    bindings: {
      openTerminal: { mac: 'command+bind+t', windows: 'ctrl+bind+t', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.OPEN_IN_TERMINAL'); } } // D
    }
  },
  {
    get heading() { return i18n.t('PREFERENCES.KEYBINDINGS.SECTIONS.OTHERS'); },
    bindings: {
      openPreferences: { mac: 'command+bind+,', windows: 'ctrl+bind+,', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.OPEN_PREFERENCES'); } }, // D
      closeBruno: { mac: 'command+bind+q', windows: 'ctrl+bind+shift+bind+q', get name() { return i18n.t('PREFERENCES.KEYBINDINGS.COMMANDS.CLOSE_BRUNO'); } } // D
    }
  }
];

export const KEY_BINDING_SEPARATOR = '+bind+';

export const MODIFIER_SYMBOLS = {
  mac: {
    command: '⌘',
    ctrl: '⌃',
    alt: '⌥',
    shift: '⇧'
  },
  windows: {
    ctrl: 'Ctrl',
    alt: 'Alt',
    shift: 'Shift',
    command: 'Win'
  }
};

export const fromKeysString = (keysStr) => (keysStr ? keysStr.split(KEY_BINDING_SEPARATOR).filter(Boolean) : []);

export const formatSingleKeyForDisplay = (key, os) => {
  if (MODIFIER_SYMBOLS[os]?.[key]) return MODIFIER_SYMBOLS[os][key];
  if (key.length === 1) return key.toUpperCase();

  const SPECIAL_LABELS = {
    enter: os === 'mac' ? '↩' : 'Enter',
    backspace: os === 'mac' ? '⌫' : 'Backspace',
    tab: os === 'mac' ? '⇥' : 'Tab',
    delete: os === 'mac' ? '⌦' : 'Delete',
    esc: os === 'mac' ? '⎋' : 'Esc',
    space: os === 'mac' ? '␣' : 'Space',
    arrowup: '↑',
    arrowdown: '↓',
    arrowleft: '←',
    arrowright: '→',
    pageup: 'PageUp',
    pagedown: 'PageDown',
    home: 'Home',
    end: 'End'
  };

  return SPECIAL_LABELS[key] || key.charAt(0).toUpperCase() + key.slice(1);
};

export const formatKeysForDisplay = (keysArr, os, separator = ' + ') => {
  if (!keysArr?.length) return '';
  return keysArr.map((key) => formatSingleKeyForDisplay(key, os)).join(separator);
};

export const getKeyBindingForActionByOS = (action, userKeyBindings, os) => {
  const merged = getMergedKeyBindings(userKeyBindings);
  return merged?.[action]?.[os] || '';
};

export const getKeyBindingDisplayTextByOS = (action, userKeyBindings, os) => {
  return formatKeysForDisplay(fromKeysString(getKeyBindingForActionByOS(action, userKeyBindings, os)), os);
};

/**
 * Converts keybindings from storage format (+bind+) to Mousetrap format (+)
 * Storage format uses +bind+ as separator to avoid conflicts with the actual + key
 * Mousetrap uses + as the separator
 * Also converts arrow key names to Mousetrap format
 *
 * @param {string} keysStr - Keybinding string in storage format
 * @returns {string|null} Keybinding string in Mousetrap format, or null if empty
 */
export const toMousetrapCombo = (keysStr) => {
  if (!keysStr) return null;

  // Split by +bind+ separator
  const parts = fromKeysString(keysStr);

  // Convert arrow key names from browser format to Mousetrap format
  const converted = parts.map((part) => {
    const lower = part.toLowerCase();
    if (lower === 'arrowup') return 'up';
    if (lower === 'arrowdown') return 'down';
    if (lower === 'arrowleft') return 'left';
    if (lower === 'arrowright') return 'right';
    return lower;
  });

  return converted.join('+');
};

/**
 * Merges default key bindings with user preferences.
 * Uses KEY_BINDING_SECTIONS as the source of truth for defaults.
 *
 * @param {Object} userKeyBindings - User's custom key bindings from preferences (preferences.keyBindings)
 * @returns {Object} Merged key bindings object
 */
export const getMergedKeyBindings = (userKeyBindings) => {
  const merged = {};

  // Start with defaults from KEY_BINDING_SECTIONS (source of truth)
  for (const section of KEY_BINDING_SECTIONS) {
    for (const [action, binding] of Object.entries(section.bindings || {})) {
      merged[action] = { ...binding };
    }
  }

  // Override with user preferences
  if (userKeyBindings && typeof userKeyBindings === 'object') {
    for (const [action, binding] of Object.entries(userKeyBindings)) {
      if (merged[action]) {
        merged[action] = {
          ...merged[action],
          ...binding
        };
      }
    }
  }

  return merged;
};

/**
 * Retrieves the Mousetrap-compatible key combos for a specific action across all operating systems.
 * Reads from merged defaults + user preferences.
 *
 * @param {string} action - The action for which to retrieve key bindings.
 * @param {Object} [userKeyBindings] - User's custom key bindings from preferences
 * @returns {string[]|null} Array of Mousetrap-compatible combo strings, or null if the action is not found.
 */
export const getKeyBindingsForActionAllOS = (action, userKeyBindings) => {
  const merged = getMergedKeyBindings(userKeyBindings);
  const actionBindings = merged[action];

  if (!actionBindings) {
    console.warn(`Action "${action}" not found in KeyMapping.`);
    return null;
  }

  const combos = [];

  // Detect current OS and use appropriate bindings only
  const isMac = navigator.platform.toLowerCase().includes('mac');

  if (isMac && actionBindings.mac) {
    const combo = toMousetrapCombo(actionBindings.mac);
    if (combo) combos.push(combo);
  } else if (!isMac && actionBindings.windows) {
    const combo = toMousetrapCombo(actionBindings.windows);
    if (combo) combos.push(combo);
  }

  // console.log('[keyMappings] getKeyBindingsForActionAllOS:', action, '->', combos);
  return combos.length > 0 ? combos : null;
};
