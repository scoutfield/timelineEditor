/**
 * Settings saved under the editor's old name move to the new one, once, before
 * any store reads localStorage. A value already saved under the new name wins.
 */
const LEGACY_PREFIX = 'freecut'
const PREFIX = 'upvolve-timeline'

export function renameSavedSettings(storage: Storage = localStorage): void {
  let legacyKeys: string[]
  try {
    legacyKeys = Object.keys(storage).filter(
      (key) => key.startsWith(LEGACY_PREFIX) && '-.:'.includes(key.charAt(LEGACY_PREFIX.length)),
    )
  } catch {
    return
  }
  for (const key of legacyKeys) {
    const value = storage.getItem(key)
    const target = PREFIX + key.slice(LEGACY_PREFIX.length)
    try {
      if (value !== null && storage.getItem(target) === null) storage.setItem(target, value)
      storage.removeItem(key)
    } catch {
      // Storage full or unavailable: keep the old value so nothing is lost; the next start tries again.
    }
  }
}
