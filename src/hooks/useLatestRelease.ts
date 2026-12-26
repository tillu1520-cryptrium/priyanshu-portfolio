import { useEffect, useState } from 'react';
import {
  MATHS_MASTER_APK_URL,
  MATHS_MASTER_RELEASES_API,
  MATHS_MASTER_REPO_URL,
} from '../data/projects';

export interface ReleaseAssetInfo {
  name: string;
  sizeBytes: number;
  sizeLabel: string;
  downloadUrl: string;
}

export interface LatestReleaseState {
  tagName: string;
  releaseUrl: string;
  publishedAt: string | null;
  apkAsset: ReleaseAssetInfo | null;
  windowsAsset: ReleaseAssetInfo | null;
  isLive: boolean;
  isLoading: boolean;
}

interface GitHubAssetResponse {
  name?: unknown;
  size?: unknown;
  browser_download_url?: unknown;
}

interface GitHubReleaseResponse {
  tag_name?: unknown;
  html_url?: unknown;
  published_at?: unknown;
  assets?: unknown;
}

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isSafeHttpsUrl(value: unknown): value is string {
  return typeof value === 'string' && value.startsWith('https://');
}

const FALLBACK_STATE: LatestReleaseState = {
  tagName: 'v2.2.3',
  releaseUrl: `${MATHS_MASTER_REPO_URL}/releases/latest`,
  publishedAt: null,
  apkAsset: {
    name: 'MathsMasterStudio.apk',
    sizeBytes: 0,
    sizeLabel: '',
    downloadUrl: MATHS_MASTER_APK_URL,
  },
  windowsAsset: null,
  isLive: false,
  isLoading: true,
};

export function useLatestRelease(): LatestReleaseState {
  const [state, setState] = useState<LatestReleaseState>(FALLBACK_STATE);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    async function fetchRelease() {
      try {
        const res = await fetch(MATHS_MASTER_RELEASES_API, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!res.ok) {
          setState((prev) => ({ ...prev, isLoading: false, isLive: false }));
          return;
        }
        const data = (await res.json()) as GitHubReleaseResponse;
        const tagName =
          typeof data.tag_name === 'string' && data.tag_name.trim().length > 0
            ? data.tag_name.trim()
            : 'v2.2.3';
        const releaseUrl = isSafeHttpsUrl(data.html_url)
          ? data.html_url
          : `${MATHS_MASTER_REPO_URL}/releases/latest`;
        const publishedAt =
          typeof data.published_at === 'string' ? data.published_at : null;

        const rawAssets = Array.isArray(data.assets)
          ? (data.assets as GitHubAssetResponse[])
          : [];

        let apkAsset: ReleaseAssetInfo | null = null;
        let windowsAsset: ReleaseAssetInfo | null = null;

        for (const raw of rawAssets) {
          const name = typeof raw.name === 'string' ? raw.name : '';
          const sizeBytes = typeof raw.size === 'number' ? raw.size : 0;
          const downloadUrl = isSafeHttpsUrl(raw.browser_download_url)
            ? raw.browser_download_url
            : '';
          if (!name || !downloadUrl) continue;

          const lower = name.toLowerCase();
          if (!apkAsset && lower.endsWith('.apk')) {
            apkAsset = {
              name,
              sizeBytes,
              sizeLabel: formatBytes(sizeBytes),
              downloadUrl,
            };
          } else if (
            !windowsAsset &&
            (lower.endsWith('.exe') || lower.endsWith('.msi'))
          ) {
            windowsAsset = {
              name,
              sizeBytes,
              sizeLabel: formatBytes(sizeBytes),
              downloadUrl,
            };
          }
        }

        setState({
          tagName,
          releaseUrl,
          publishedAt,
          apkAsset: apkAsset ?? FALLBACK_STATE.apkAsset,
          windowsAsset,
          isLive: true,
          isLoading: false,
        });
      } catch {
        setState((prev) => ({ ...prev, isLoading: false, isLive: false }));
      } finally {
        window.clearTimeout(timeoutId);
      }
    }

    void fetchRelease();

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return state;
}
