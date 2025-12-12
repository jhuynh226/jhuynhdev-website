import { useEffect, useState } from "react";

export function usePreloadImages(imageUrls: string[]) {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    let loadedCount = 0;

    imageUrls.forEach((url) => {
      const img = new Image();
      img.src = url;
      img.onload = onLoad;
      img.onerror = onLoad;
    });

    function onLoad() {
      loadedCount++;
      if (loadedCount === imageUrls.length) {
        setImageLoaded(true);
      }
    }
  }, [imageUrls]);

  return imageLoaded;
}