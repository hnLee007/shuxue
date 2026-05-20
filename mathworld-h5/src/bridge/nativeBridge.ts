type Callback = (data: unknown) => void;

interface NativeBridge {
  callNative(method: string, params: Record<string, unknown>): void;
  registerHandler(method: string, callback: Callback): void;
}

function createBridge(): NativeBridge {
  const callbacks = new Map<string, Callback>();

  const isInApp = (): boolean => {
    if (typeof window === 'undefined') return false;
    const userAgent = window.navigator.userAgent.toLowerCase();
    return userAgent.includes('mathworld_android') || userAgent.includes('mathworld_ios');
  };

  return {
    callNative(method: string, params: Record<string, unknown>): void {
      if (!isInApp()) return;

      if (window.webkit?.messageHandlers) {
        window.webkit.messageHandlers[method].postMessage(params);
        return;
      }

      if (window.Android) {
        window.Android[method](JSON.stringify(params));
      }
    },

    registerHandler(method: string, callback: Callback): void {
      callbacks.set(method, callback);
    },
  };
}

export const nativeBridge = createBridge();

declare global {
  interface Window {
    webkit?: {
      messageHandlers: Record<string, { postMessage: (data: unknown) => void }>;
    };
    Android?: Record<string, (json: string) => void>;
  }
}