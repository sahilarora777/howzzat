import { useEffect, useRef } from 'react';

interface ImageEnhancementOptions {
  saturation: number;
  contrast: number;
  brightness: number;
}

export function useImageEnhancement(options: ImageEnhancementOptions = {
  saturation: 1.2,
  contrast: 1.15,
  brightness: 1.05
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const enhanceImage = (imageElement: HTMLImageElement, canvas?: HTMLCanvasElement) => {
    const targetCanvas = canvas || canvasRef.current;
    if (!targetCanvas) return;
    
    const ctx = targetCanvas.getContext('2d');
    if (!ctx) return;
    
    targetCanvas.width = imageElement.naturalWidth;
    targetCanvas.height = imageElement.naturalHeight;
    
    // Apply enhancement filters
    ctx.filter = `saturate(${options.saturation}) contrast(${options.contrast}) brightness(${options.brightness})`;
    ctx.drawImage(imageElement, 0, 0);
    
    // Reset filter for future operations
    ctx.filter = 'none';
  };
  
  const getEnhancedImageUrl = (imageElement: HTMLImageElement): string => {
    const canvas = document.createElement('canvas');
    enhanceImage(imageElement, canvas);
    return canvas.toDataURL('image/jpeg', 0.95);
  };
  
  return {
    canvasRef,
    enhanceImage,
    getEnhancedImageUrl
  };
}
