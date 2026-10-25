import { useSyncExternalStore } from 'react';

/** The few non-standard Navigator fields this reads. Every one of them may be missing. */
interface NavigatorHints extends Navigator {
  connection?: EventTarget & { saveData?: boolean };
  deviceMemory?: number;
}

/**
 * True on devices that should get the calm version of the motion: the visitor asked for Data Saver,
 * or the phone reports 2 GB of memory or less, or 4 CPU cores or fewer. Chrome-only fields
 * (`connection`, `deviceMemory`) are missing in Safari and Firefox, so every property is guarded and
 * the answer defaults to false. Safe to call during server rendering.
 */
function detect(): boolean {
  if (typeof navigator === 'undefined') return false;
  try {
    const nav = navigator as NavigatorHints;
    if (nav.connection?.saveData === true) return true;
    if (typeof nav.deviceMemory === 'number' && nav.deviceMemory > 0 && nav.deviceMemory <= 2) return true;
    if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency > 0 && nav.hardwareConcurrency <= 4) {
      return true;
    }
  } catch {
    // Some privacy-hardened browsers throw when these are read; treat that as "no hint".
  }
  return false;
}

function subscribe(onChange: () => void): () => void {
  if (typeof navigator === 'undefined') return () => {};
  const connection = (navigator as NavigatorHints).connection;
  // Data Saver can be switched on while the page is open.
  connection?.addEventListener?.('change', onChange);
  return () => connection?.removeEventListener?.('change', onChange);
}

/** See `detect`. The server snapshot is false, so a first render never depends on the device. */
export function useLowPower(): boolean {
  return useSyncExternalStore(subscribe, detect, () => false);
}
