/**
 * Manifest file names, in the order they are read. Zentlink plugins ship `zentlink-plugin.json`.
 * Plugins written for upstream Paseo ship `paseo-plugin.json`; the Zentlink daemon installs them
 * through its Paseo compatibility layer, so the registry lists them too.
 */
export const MANIFEST_FILENAMES = ["zentlink-plugin.json", "paseo-plugin.json"] as const;

/** The first manifest that exists, read through `read`, or null when none does. */
export async function readFirstManifest(
  read: (name: string) => string | null | Promise<string | null>,
): Promise<string | null> {
  for (const name of MANIFEST_FILENAMES) {
    const text = await read(name);
    if (text !== null) return text;
  }
  return null;
}

/** Synchronous form of {@link readFirstManifest}. */
export function readFirstManifestSync(read: (name: string) => string | null): string | null {
  for (const name of MANIFEST_FILENAMES) {
    const text = read(name);
    if (text !== null) return text;
  }
  return null;
}
