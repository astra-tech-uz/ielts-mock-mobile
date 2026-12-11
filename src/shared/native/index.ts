import { Capacitor } from "@capacitor/core";
import { Directory, Filesystem } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";

/**
 * `fetch` that honours `signal`. On a phone Capacitor sends requests through
 * native code, which keeps the sign-in cookies but ignores `signal`.
 */
export function request(url: string, init: RequestInit = {}): Promise<Response> {
  const { signal } = init;
  if (!signal) return fetch(url, init);
  if (signal.aborted) return Promise.reject(signal.reason);
  return Promise.race([
    fetch(url, init),
    new Promise<never>((_, reject) =>
      signal.addEventListener("abort", () => reject(signal.reason as Error), { once: true }),
    ),
  ]);
}

/** Opens the phone's share sheet, where a file can be saved or sent. */
export async function shareFile(name: string, blob: Blob): Promise<void> {
  if (!Capacitor.isNativePlatform()) {
    window.open(URL.createObjectURL(blob));
    return;
  }
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const data = btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""));
  const { uri } = await Filesystem.writeFile({ path: name, data, directory: Directory.Cache });
  // Closing the share sheet rejects: that is a choice, not a failure.
  await Share.share({ files: [uri] }).catch(() => undefined);
}
