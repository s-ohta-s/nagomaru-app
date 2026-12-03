import { useCallback, useEffect, useRef, useState } from 'react';

/** この端末（ブラウザ）の中に保存されるデータ。アプリを閉じても残ります。 */
export function usePersistentState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved === null ? initial : (JSON.parse(saved) as T);
    } catch {
      return initial;
    }
  });

  const update = useCallback(
    (next: T | ((previous: T) => T)) => {
      setValue((previous) => {
        const resolved = typeof next === 'function' ? (next as (p: T) => T)(previous) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          // 保存できる量をこえたときは、画面上だけで反映します。
        }
        return resolved;
      });
    },
    [key],
  );

  return [value, update] as const;
}

export type CameraStatus = 'starting' | 'ready' | 'error';

/** スマホやPCのカメラ映像を <video> に映します。 */
export function useCamera(facing: 'environment' | 'user') {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<CameraStatus>('starting');

  useEffect(() => {
    let stream: MediaStream | null = null;
    let cancelled = false;
    setStatus('starting');

    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus('error');
      return;
    }

    // しばらく待ってもカメラが始まらないときは、使えないものとして案内を出します。
    const timer = window.setTimeout(() => {
      if (!cancelled && !stream) setStatus('error');
    }, 6000);

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: facing }, audio: false })
      .then((mediaStream) => {
        if (cancelled) {
          mediaStream.getTracks().forEach((track) => track.stop());
          return;
        }
        stream = mediaStream;
        const video = videoRef.current;
        if (video) {
          video.srcObject = mediaStream;
          video.play().catch(() => undefined);
        }
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [facing]);

  return { videoRef, status };
}

/** 画像を小さめのJPEGに変換します（保存サイズをおさえるため）。 */
export function drawToDataUrl(source: HTMLVideoElement | HTMLImageElement, maxSize = 1080) {
  const width = source instanceof HTMLVideoElement ? source.videoWidth : source.naturalWidth;
  const height = source instanceof HTMLVideoElement ? source.videoHeight : source.naturalHeight;
  if (!width || !height) return null;
  const scale = Math.min(1, maxSize / Math.max(width, height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const context = canvas.getContext('2d');
  if (!context) return null;
  context.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.82);
}

export function fileToDataUrl(file: File, maxSize = 1080) {
  return new Promise<string | null>((resolve) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      resolve(drawToDataUrl(image, maxSize));
      URL.revokeObjectURL(url);
    };
    image.onerror = () => {
      resolve(null);
      URL.revokeObjectURL(url);
    };
    image.src = url;
  });
}
