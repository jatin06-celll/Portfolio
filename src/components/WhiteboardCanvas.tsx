import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PenTool, Eraser, Undo2, X } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

interface Stroke {
  points: Point[];
  color: string;
  width: number;
  alpha: number;
}

const MARKER_COLORS = [
  { name: 'Black Ink', color: '#171717', width: 3, alpha: 0.9 },
  { name: 'Marker Blue', color: '#2563eb', width: 3.5, alpha: 0.9 },
  { name: 'Marker Green', color: '#16a34a', width: 3.5, alpha: 0.9 },
  { name: 'Highlighter', color: '#facc15', width: 16, alpha: 0.35 },
];

export const WhiteboardCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [activeMarker, setActiveMarker] = useState(MARKER_COLORS[1]); // Marker Blue default
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const currentStrokeRef = useRef<Stroke | null>(null);
  const isPointerDownRef = useRef(false);

  const redraw = useCallback((strokeList: Stroke[], activeStroke?: Stroke | null) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

    const scrollX = window.scrollX;
    const scrollY = window.scrollY;

    const allStrokes = activeStroke ? [...strokeList, activeStroke] : strokeList;

    for (const stroke of allStrokes) {
      if (stroke.points.length < 2) continue;
      ctx.save();
      ctx.beginPath();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.width;
      ctx.globalAlpha = stroke.alpha;

      const first = stroke.points[0];
      ctx.moveTo(first.x - scrollX, first.y - scrollY);

      for (let i = 1; i < stroke.points.length - 1; i++) {
        const curr = stroke.points[i];
        const next = stroke.points[i + 1];
        const midX = (curr.x + next.x) / 2 - scrollX;
        const midY = (curr.y + next.y) / 2 - scrollY;
        ctx.quadraticCurveTo(curr.x - scrollX, curr.y - scrollY, midX, midY);
      }

      const last = stroke.points[stroke.points.length - 1];
      ctx.lineTo(last.x - scrollX, last.y - scrollY);
      ctx.stroke();
      ctx.restore();
    }
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      redraw(strokes, currentStrokeRef.current);
    };

    const handleScroll = () => {
      redraw(strokes, currentStrokeRef.current);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [strokes, redraw]);

  useEffect(() => {
    redraw(strokes, currentStrokeRef.current);
  }, [strokes, redraw]);

  const getPagePoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => ({
    x: e.clientX + window.scrollX,
    y: e.clientY + window.scrollY,
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingMode) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isPointerDownRef.current = true;
    const pt = getPagePoint(e);
    currentStrokeRef.current = {
      points: [pt, { x: pt.x + 0.1, y: pt.y + 0.1 }],
      color: activeMarker.color,
      width: activeMarker.width,
      alpha: activeMarker.alpha,
    };
    redraw(strokes, currentStrokeRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingMode || !isPointerDownRef.current || !currentStrokeRef.current) return;
    const pt = getPagePoint(e);
    currentStrokeRef.current.points.push(pt);
    redraw(strokes, currentStrokeRef.current);
  };

  const finishStroke = () => {
    if (!isPointerDownRef.current || !currentStrokeRef.current) return;
    isPointerDownRef.current = false;
    const completed = currentStrokeRef.current;
    currentStrokeRef.current = null;
    setStrokes((prev) => [...prev, completed]);
  };

  const handleUndo = () => {
    setStrokes((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setStrokes([]);
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
        className={`fixed inset-0 z-30 w-full h-full ${
          isDrawingMode ? 'pointer-events-auto cursor-crosshair touch-none' : 'pointer-events-none'
        }`}
      />

      {/* Floating Whiteboard Marker Tray */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        <AnimatePresence>
          {isDrawingMode && (
            <motion.div
              initial={{ opacity: 0, x: 16, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 16, scale: 0.95 }}
              className="flex items-center gap-2 bg-board-card border-2 border-board-ink px-3 py-2 rounded-2xl shadow-[4px_4px_0px_#171717]"
            >
              {MARKER_COLORS.map((marker) => {
                const isSelected = activeMarker.name === marker.name;
                return (
                  <button
                    key={marker.name}
                    onClick={() => setActiveMarker(marker)}
                    title={marker.name}
                    aria-label={marker.name}
                    className={`w-6 h-6 rounded-full border-2 transition-transform ${
                      isSelected ? 'scale-115 border-board-ink ring-2 ring-accent/40' : 'border-board-ink/30 hover:scale-105'
                    }`}
                    style={{ backgroundColor: marker.color }}
                  />
                );
              })}

              <div className="w-[1px] h-5 bg-board-line mx-0.5" />

              <button
                onClick={handleUndo}
                disabled={strokes.length === 0}
                title="Undo last stroke"
                aria-label="Undo last stroke"
                className="p-1.5 rounded-lg text-board-ink hover:bg-board-subtle disabled:opacity-35 transition-colors"
              >
                <Undo2 size={16} />
              </button>

              <button
                onClick={handleClear}
                disabled={strokes.length === 0}
                title="Wipe whiteboard"
                aria-label="Wipe whiteboard"
                className="p-1.5 rounded-lg text-board-ink hover:bg-red-50 hover:text-red-600 disabled:opacity-35 transition-colors"
              >
                <Eraser size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setIsDrawingMode((prev) => !prev)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-board-ink font-hand text-xl font-bold transition-all shadow-[4px_4px_0px_#171717] ${
            isDrawingMode
              ? 'bg-accent text-white'
              : 'bg-board-card text-board-ink hover:bg-accent-sticky'
          }`}
          title={isDrawingMode ? 'Exit sketch mode' : 'Draw on whiteboard'}
          aria-label={isDrawingMode ? 'Exit sketch mode' : 'Draw on whiteboard'}
        >
          {isDrawingMode ? <X size={18} /> : <PenTool size={18} className="text-accent" />}
          <span className="hidden sm:inline">{isDrawingMode ? 'Done' : 'Sketch'}</span>
        </motion.button>
      </div>
    </>
  );
};
