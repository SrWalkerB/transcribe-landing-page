"use client";

import { useEffect, useState } from "react";
import type { ReleaseAsset, Platform } from "@/lib/github";
import { classifyAsset, formatBytes } from "@/lib/github";

function detectPlatform(): Platform {
  if (typeof navigator === "undefined") return "unknown";
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("win")) return "windows";
  if (ua.includes("mac")) return "macos";
  if (ua.includes("linux")) return "linux";
  return "unknown";
}

const PLATFORM_LABELS: Record<Platform, string> = {
  linux: "Linux",
  windows: "Windows",
  macos: "macOS",
  unknown: "",
};

const PREFERRED_FORMAT: Record<Platform, string> = {
  linux: ".AppImage",
  windows: ".msi",
  macos: ".dmg",
  unknown: "",
};

interface DownloadButtonProps {
  assets: ReleaseAsset[];
  version: string;
}

export default function DownloadButton({ assets, version }: DownloadButtonProps) {
  const [platform, setPlatform] = useState<Platform>("unknown");

  useEffect(() => {
    setPlatform(detectPlatform());
  }, []);

  const classified = assets.map((a) => ({ ...a, ...classifyAsset(a.name) }));

  const preferred = classified.find(
    (a) => a.platform === platform && a.format === PREFERRED_FORMAT[platform]
  );

  const platformAssets = classified.filter((a) => a.platform === platform);
  const mainDownload = preferred || platformAssets[0];

  if (!mainDownload) {
    return (
      <a
        href={`https://github.com/srwalkerb/transcribe-app/releases/tag/${version}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
      >
        <DownloadIcon />
        Download {version}
      </a>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <a
        href={mainDownload.browser_download_url}
        className="inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-lg transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-indigo-500/20"
      >
        <DownloadIcon />
        Download para {PLATFORM_LABELS[platform]}
        <span className="text-sm opacity-70">({formatBytes(mainDownload.size)})</span>
      </a>
      <span className="text-sm text-zinc-500">
        {version} &middot; {mainDownload.format}
      </span>

      {platformAssets.length > 1 && (
        <div className="flex gap-2 mt-1">
          {platformAssets
            .filter((a) => a !== mainDownload)
            .map((a) => (
              <a
                key={a.name}
                href={a.browser_download_url}
                className="text-xs text-zinc-400 hover:text-indigo-400 underline underline-offset-2 transition-colors"
              >
                {a.format} ({formatBytes(a.size)})
              </a>
            ))}
        </div>
      )}

      <a
        href="#downloads"
        className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors mt-1"
      >
        Outras plataformas &darr;
      </a>
    </div>
  );
}

function DownloadIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}
