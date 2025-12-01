import type { Attachment } from "svelte/attachments";
import type { ShortcutString, KeyboardEventKey, ShortcutHandlers } from "./types.js";

function normalizeKey(key: string): string {
  if (key.length === 1) {
    return key.toUpperCase();
  }
  return key;
}

const MODIFIERS = ["Ctrl", "Shift", "Alt", "Meta"] as const;

function parseShortcut(combo: ShortcutString) {
  const parts = combo.split("+") as string[];

  const modifiers = {
    ctrl: false,
    shift: false,
    alt: false,
    meta: false
  };

  let mainKey: KeyboardEventKey | null = null;

  for (const part of parts) {
    const mod = MODIFIERS.find(m => m.toLowerCase() === part.toLowerCase());
    if (mod) {
      if (mod === "Ctrl") modifiers.ctrl = true;
      if (mod === "Shift") modifiers.shift = true;
      if (mod === "Alt") modifiers.alt = true;
      if (mod === "Meta") modifiers.meta = true;
      continue;
    }

    mainKey = part as KeyboardEventKey;
  }

  return { modifiers, mainKey };
}

function matchShortcut(e: KeyboardEvent, combo: ShortcutString): boolean {
  const parsed = parseShortcut(combo);

  if (!parsed.mainKey) return false;

  // Check modifier logic
  if (parsed.modifiers.ctrl !== e.ctrlKey) return false;
  if (parsed.modifiers.shift !== e.shiftKey) return false;
  if (parsed.modifiers.alt !== e.altKey) return false;
  if (parsed.modifiers.meta !== e.metaKey) return false;

  return normalizeKey(e.key) === normalizeKey(parsed.mainKey);
}

const listener = <T extends HTMLElement>(shortcuts: ShortcutHandlers = {}): Attachment<T> => {
  return () => {
    const shortcutHandler =
      Object.keys(shortcuts).length > 0
        ? (e: KeyboardEvent) => {
          for (const combo in shortcuts) {
            if (matchShortcut(e, combo as ShortcutString)) {
              shortcuts[combo as ShortcutString]?.(e);
            }
          }
        }
        : null;

    if (shortcutHandler) {
      window.addEventListener("keydown", shortcutHandler);
    }

    return () => {
      if (shortcutHandler) {
        window.removeEventListener("keydown", shortcutHandler);
      }
    };
  };
};

export { listener };
