export interface CachedImage {
  id: string;
  dataUrl: string;
  width: number;
  height: number;
}
export const imageCache: Record<string, CachedImage> = {};

export const clearImageCache = () => {
  for (const key in imageCache) {
    delete imageCache[key];
  }
};
