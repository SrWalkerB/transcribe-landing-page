export interface ReleaseAsset {
  name: string;
  browser_download_url: string;
  size: number;
}

export interface Release {
  tag_name: string;
  name: string;
  published_at: string;
  body: string;
  assets: ReleaseAsset[];
}

const REPO = "srwalkerb/transcribe-app";

function githubHeaders(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function getLatestRelease(): Promise<Release | null> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${REPO}/releases/latest`,
      { headers: githubHeaders(), next: { revalidate: 300 } }
    );
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function getAllReleases(): Promise<Release[]> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${REPO}/releases`,
      { headers: githubHeaders(), next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export type Platform = "linux" | "windows" | "macos" | "unknown";

export function classifyAsset(name: string): { platform: Platform; format: string } {
  const lower = name.toLowerCase();

  if (lower.endsWith(".deb")) return { platform: "linux", format: ".deb" };
  if (lower.endsWith(".rpm")) return { platform: "linux", format: ".rpm" };
  if (lower.endsWith(".appimage")) return { platform: "linux", format: ".AppImage" };

  if (lower.endsWith(".msi")) return { platform: "windows", format: ".msi" };
  if (lower.endsWith(".exe") && lower.includes("setup")) return { platform: "windows", format: ".exe" };
  if (lower.endsWith(".nsis.zip")) return { platform: "windows", format: ".nsis.zip" };

  if (lower.endsWith(".dmg")) return { platform: "macos", format: ".dmg" };
  if (lower.endsWith(".app.tar.gz")) return { platform: "macos", format: ".app.tar.gz" };

  return { platform: "unknown", format: name.split(".").pop() || "" };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}
