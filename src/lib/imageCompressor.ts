export interface CompressedImageResult {
  blob: Blob;
  fileName: string;
  originalSizeKB: number;
  compressedSizeKB: number;
  mimeType: string;
}

/**
 * Compresses an uploaded image file client-side via Canvas to max 1280px
 * so gallery photos load fast even on rural 3G/4G connections.
 */
export async function compressGalleryImage(
  file: File,
  maxDimension = 1280,
  quality = 0.8
): Promise<CompressedImageResult> {
  const originalSizeKB = Math.max(1, Math.round(file.size / 1024));

  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('छवि लोड नहीं हो सकी। कृपया मान्य फोटो चुनें।'));
      el.src = bitmapUrl;
    });

    let targetWidth = img.naturalWidth || img.width;
    let targetHeight = img.naturalHeight || img.height;

    if (targetWidth > maxDimension || targetHeight > maxDimension) {
      if (targetWidth >= targetHeight) {
        targetHeight = Math.round((targetHeight * maxDimension) / targetWidth);
        targetWidth = maxDimension;
      } else {
        targetWidth = Math.round((targetWidth * maxDimension) / targetHeight);
        targetHeight = maxDimension;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable.');
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const mimeType = 'image/jpeg';
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) => {
          if (result) resolve(result);
          else reject(new Error('छवि संपीड़न (compression) विफल रहा।'));
        },
        mimeType,
        quality
      );
    });

    const sanitizedBase = file.name
      .replace(/\.[^/.]+$/, '')
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 40) || 'ration_photo';

    return {
      blob,
      fileName: `${sanitizedBase}.jpg`,
      originalSizeKB,
      compressedSizeKB: Math.max(1, Math.round(blob.size / 1024)),
      mimeType,
    };
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}
