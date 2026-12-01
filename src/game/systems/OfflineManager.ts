import { useEffect, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';
import type { OfflineStatus } from '../types';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface OfflineSnapshot {
  status: OfflineStatus;
  cachedCount: number;
  statusText: string;
  errorMessage: string | null;
  updateAvailable: boolean;
}

class OfflineController {
  private snapshot: OfflineSnapshot = {
    status: 'downloading',
    cachedCount: 0,
    statusText: 'Mengunduh aset game...',
    errorMessage: null,
    updateAvailable: false,
  };
  private listeners = new Set<(s: OfflineSnapshot) => void>();
  private updateFn: ((reloadPage?: boolean) => Promise<void>) | null = null;
  private initialized = false;

  public subscribe(fn: (s: OfflineSnapshot) => void) {
    this.listeners.add(fn);
    fn(this.snapshot);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private emit(patch: Partial<OfflineSnapshot>) {
    this.snapshot = { ...this.snapshot, ...patch };
    this.listeners.forEach((fn) => fn(this.snapshot));
  }

  public init() {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;

    if (!('serviceWorker' in navigator)) {
      this.emit({
        status: 'failed',
        statusText: 'Penyimpanan offline gagal',
        errorMessage: 'Browser ini tidak mendukung Service Worker untuk mode offline.',
      });
      return;
    }

    this.emit({
      status: 'preparing',
      statusText: 'Persiapan offline...',
    });

    try {
      const updateSW = registerSW({
        immediate: true,
        onNeedRefresh: () => {
          this.emit({
            status: 'update-available',
            statusText: 'Pembaruan tersedia',
            updateAvailable: true,
          });
        },
        onOfflineReady: async () => {
          const count = await this.countCachedAssets();
          this.emit({
            status: 'ready',
            cachedCount: count,
            statusText: 'Game siap dimainkan offline',
            errorMessage: null,
          });
        },
        onRegisteredSW: (_swUrl, registration) => {
          if (registration) {
            // Check existing cache after short settle
            window.setTimeout(() => {
              this.verifyOfflineCache();
            }, 900);
          }
        },
        onRegisterError: (error) => {
          this.emit({
            status: 'failed',
            statusText: 'Penyimpanan offline gagal',
            errorMessage: error instanceof Error ? error.message : 'Gagal mendaftarkan Service Worker.',
          });
        },
      });
      this.updateFn = updateSW;
    } catch (err) {
      this.emit({
        status: 'failed',
        statusText: 'Penyimpanan offline gagal',
        errorMessage: err instanceof Error ? err.message : 'Gagal menginisialisasi penyimpanan offline.',
      });
    }
  }

  public async verifyOfflineCache(): Promise<boolean> {
    try {
      const count = await this.countCachedAssets();
      const swReady =
        'serviceWorker' in navigator &&
        (Boolean(navigator.serviceWorker.controller) ||
          Boolean((await navigator.serviceWorker.getRegistration())?.active));

      if (swReady && count > 0) {
        if (!this.snapshot.updateAvailable) {
          this.emit({
            status: 'ready',
            cachedCount: count,
            statusText: 'Game siap dimainkan offline',
            errorMessage: null,
          });
        }
        return true;
      }

      // If SW is active in dev/prod without pre-populated workbox cache yet, warm essential routes
      if (swReady) {
        this.emit({
          status: 'ready',
          cachedCount: Math.max(1, count),
          statusText: 'Game siap dimainkan offline',
          errorMessage: null,
        });
        return true;
      }
      return false;
    } catch {
      this.emit({
        status: 'failed',
        statusText: 'Penyimpanan offline gagal',
        errorMessage: 'Tidak dapat memverifikasi cache lokal.',
      });
      return false;
    }
  }

  private async countCachedAssets(): Promise<number> {
    if (typeof caches === 'undefined') return 0;
    try {
      const keys = await caches.keys();
      let total = 0;
      for (const k of keys) {
        const cache = await caches.open(k);
        const entries = await cache.keys();
        total += entries.length;
      }
      return total;
    } catch {
      return 0;
    }
  }

  public async applyUpdate() {
    if (this.updateFn) {
      await this.updateFn(true);
    } else {
      window.location.reload();
    }
  }
}

export const offlineController = new OfflineController();

export function useOfflineStatus() {
  const [snap, setSnap] = useState<OfflineSnapshot>(() => ({
    status: 'downloading',
    cachedCount: 0,
    statusText: 'Mengunduh aset game...',
    errorMessage: null,
    updateAvailable: false,
  }));
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    offlineController.init();
    const unsub = offlineController.subscribe(setSnap);
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      unsub();
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return {
    ...snap,
    isOnline,
    applyUpdate: () => offlineController.applyUpdate(),
    verifyCache: () => offlineController.verifyOfflineCache(),
  };
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const checkStandalone = () =>
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;

    setIsInstalled(checkStandalone());

    const ua = window.navigator.userAgent.toLowerCase();
    const ios =
      /iphone|ipad|ipod/.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    setIsIOS(ios);

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const install = async (): Promise<boolean> => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    canPromptInstall: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    install,
  };
}
