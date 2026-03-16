import { useState, useRef, useCallback } from 'react';

export const useViewport = () => {
  const [viewport, setViewport] = useState({ x: 0, y: 0, scale: 1 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState<{ x: number, y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Convert Screen Coordinates to World Coordinates
  const toWorld = useCallback((screenX: number, screenY: number) => {
    if (!containerRef.current) return { x: 0, y: 0 };
    const rect = containerRef.current.getBoundingClientRect();
    return {
      x: (screenX - rect.left - viewport.x) / viewport.scale,
      y: (screenY - rect.top - viewport.y) / viewport.scale
    };
  }, [viewport]);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const zoomSensitivity = 0.001;
    const delta = -e.deltaY * zoomSensitivity;
    const newScale = Math.min(Math.max(viewport.scale + delta, 0.1), 5); // Limit scale 0.1x to 5x
    
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const worldMouseX = (mouseX - viewport.x) / viewport.scale;
    const worldMouseY = (mouseY - viewport.y) / viewport.scale;

    const newX = mouseX - worldMouseX * newScale;
    const newY = mouseY - worldMouseY * newScale;

    setViewport({ x: newX, y: newY, scale: newScale });
  };

  const startPan = (clientX: number, clientY: number) => {
    setIsPanning(true);
    setPanStart({ x: clientX, y: clientY });
  };

  const movePan = (clientX: number, clientY: number) => {
    if (isPanning && panStart) {
        const dx = clientX - panStart.x;
        const dy = clientY - panStart.y;
        setViewport(prev => ({
            ...prev,
            x: prev.x + dx,
            y: prev.y + dy
        }));
        setPanStart({ x: clientX, y: clientY });
    }
  };

  const endPan = () => {
    setIsPanning(false);
    setPanStart(null);
  };

  const zoomStep = (step: number) => {
    setViewport(prev => {
        const newScale = Math.min(Math.max(prev.scale + step, 0.1), 5);
        // Zooming to center of screen roughly
        // Ideally we keep center, but simple scale is okay for buttons
        return { ...prev, scale: newScale };
    });
  };

  const resetViewport = () => setViewport({ x: 0, y: 0, scale: 1 });

  return {
    viewport,
    containerRef,
    isPanning,
    toWorld,
    handleWheel,
    startPan,
    movePan,
    endPan,
    zoomStep,
    resetViewport,
    setViewport
  };
};