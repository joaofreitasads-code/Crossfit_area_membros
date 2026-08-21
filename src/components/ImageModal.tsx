import React, { useState, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ExternalLink,
  Download,
  Dumbbell,
  Maximize2,
  ArrowRight,
  Eye
} from 'lucide-react';
import { Exercise } from '../types';
import { WatermarkBadge } from './WatermarkBadge';
import { getOptimizedImageUrl, getOptimizedSrcSet } from '../utils/imageOptimizer';

interface ImageModalProps {
  exercise: Exercise | null;
  allExercises: Exercise[];
  onClose: () => void;
  onSelectExerciseDetail?: (id: string) => void;
  onChangeExercise?: (exercise: Exercise) => void;
}

export const ImageModal: React.FC<ImageModalProps> = ({
  exercise,
  allExercises,
  onClose,
  onSelectExerciseDetail,
  onChangeExercise
}) => {
  const [zoom, setZoom] = useState<number>(1);

  useEffect(() => {
    // Reset zoom whenever exercise changes
    setZoom(1);
  }, [exercise?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!exercise) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === '+' || e.key === '=') {
        handleZoomIn();
      } else if (e.key === '-') {
        handleZoomOut();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [exercise, allExercises]);

  if (!exercise) return null;

  const currentIndex = allExercises.findIndex((ex) => ex.id === exercise.id);
  const totalCount = allExercises.length;
  const formattedNumber = exercise.number < 10 ? `0${exercise.number}` : `${exercise.number}`;

  const handlePrev = () => {
    if (currentIndex > 0) {
      const prev = allExercises[currentIndex - 1];
      if (onChangeExercise) onChangeExercise(prev);
    } else if (totalCount > 0) {
      const last = allExercises[totalCount - 1];
      if (onChangeExercise) onChangeExercise(last);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalCount - 1) {
      const next = allExercises[currentIndex + 1];
      if (onChangeExercise) onChangeExercise(next);
    } else if (totalCount > 0) {
      const first = allExercises[0];
      if (onChangeExercise) onChangeExercise(first);
    }
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.3, 3));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.3, 0.6));
  const handleResetZoom = () => setZoom(1);

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex flex-col justify-between overflow-hidden animate-fade-in select-none">
      {/* 1. TOP NAVBAR */}
      <div className="shrink-0 p-3.5 sm:p-5 bg-zinc-950/90 border-b border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 z-20 shadow-2xl">
        {/* Title & Badge */}
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-red-950 text-red-400 font-mono font-extrabold text-sm rounded-xl border border-red-800/80 shadow-inner flex items-center gap-1">
            <span>#</span>
            <span>{formattedNumber}</span>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black text-white font-mono uppercase tracking-tight flex items-center gap-2">
              <span>{exercise.title}</span>
              <span className="text-xs px-2 py-0.5 bg-zinc-800 text-zinc-300 rounded font-normal font-sans">
                {exercise.category}
              </span>
            </h2>
            <p className="text-xs text-red-400 font-semibold">{exercise.translation}</p>
          </div>
        </div>

        {/* Counter & Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Exercise Index Indicator */}
          <div className="hidden md:flex items-center px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400">
            <span>Movimento {exercise.number} de {totalCount}</span>
          </div>

          {/* Zoom Buttons */}
          <div className="flex items-center bg-zinc-900 p-1 rounded-xl border border-zinc-800">
            <button
              onClick={handleZoomOut}
              className="p-1.5 sm:p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              title="Reduzir Zoom (-)"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={handleResetZoom}
              className="px-2 py-1 text-xs font-mono font-bold text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              title="Restaurar Tamanho Normal (100%)"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              onClick={handleZoomIn}
              className="p-1.5 sm:p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              title="Aumentar Zoom (+)"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          {/* Download / Open Original */}
          <a
            href={exercise.imageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 sm:p-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white rounded-xl transition-colors hidden sm:flex items-center gap-1.5 text-xs font-bold"
            title="Abrir imagem original em nova aba"
          >
            <ExternalLink className="w-4 h-4 text-red-500" />
            <span className="hidden lg:inline">Abrir Original</span>
          </a>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="p-2 sm:p-2.5 bg-red-600 hover:bg-red-500 text-white rounded-xl shadow-lg shadow-red-950/50 transition-all font-bold flex items-center gap-1 text-xs"
            title="Fechar Visualização de Imagem (Esc)"
          >
            <X className="w-5 h-5" />
            <span className="hidden sm:inline">Fechar</span>
          </button>
        </div>
      </div>

      {/* 2. MAIN IMAGE CONTAINER WITH FULL UNCROPPED ASPECT */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center p-2 sm:p-4 overflow-hidden">
        {/* Navigation Arrow Left */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:left-6 z-30 p-2.5 sm:p-4 rounded-2xl bg-zinc-900/90 hover:bg-red-600 text-white border border-white/10 shadow-2xl transition-all hover:scale-110 active:scale-95 group backdrop-blur-sm"
          title="Ver Movimento Anterior (Seta Esquerda)"
        >
          <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 group-hover:-translate-x-0.5 transition-transform" />
        </button>

        {/* The Full Image (Uncropped, completely visible top to bottom) */}
        <div className="w-full h-full flex items-center justify-center overflow-auto px-12 sm:px-20 py-2">
          <div
            style={{ transform: zoom !== 1 ? `scale(${zoom})` : undefined }}
            className="relative max-w-full max-h-full flex items-center justify-center transition-transform duration-200 ease-out origin-center"
          >
            <img
              src={getOptimizedImageUrl(exercise.imageUrl, 'large')}
              srcSet={getOptimizedSrcSet(exercise.imageUrl)}
              sizes="(max-width: 768px) 100vw, 85vw"
              alt={exercise.title}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = "https://lh3.googleusercontent.com/d/1QTilA6DD3Xf5Xbe9QMJDabScse7oMBM9=w1600-rw";
              }}
              className="max-h-[calc(100vh-170px)] sm:max-h-[calc(100vh-185px)] max-w-[calc(100vw-110px)] sm:max-w-[calc(100vw-200px)] w-auto h-auto object-contain rounded-2xl border border-zinc-800 shadow-2xl shadow-red-950/30 select-none block"
            />
            <WatermarkBadge size="md" position="bottom-right" className="bottom-3 right-3 sm:bottom-4 sm:right-4" />
          </div>
        </div>

        {/* Navigation Arrow Right */}
        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-6 z-30 p-2.5 sm:p-4 rounded-2xl bg-zinc-900/90 hover:bg-red-600 text-white border border-white/10 shadow-2xl transition-all hover:scale-110 active:scale-95 group backdrop-blur-sm"
          title="Ver Próximo Movimento (Seta Direita)"
        >
          <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* 3. BOTTOM INFORMATIONAL BAR */}
      <div className="shrink-0 p-3 sm:p-4 bg-zinc-950/95 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 z-20">
        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-300">
          <div className="flex items-center gap-1.5 bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800 font-medium">
            <Dumbbell className="w-4 h-4 text-red-500" />
            <span>Músculos Primários: </span>
            <strong className="text-white">{exercise.targetMuscles.primary.join(', ')}</strong>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800 text-zinc-400">
            <span>Equipamentos: </span>
            <span className="text-zinc-200">{exercise.equipment.join(', ')}</span>
          </div>
        </div>

        {/* View Full Movement Sheet Button */}
        {onSelectExerciseDetail && (
          <button
            onClick={() => {
              onClose();
              onSelectExerciseDetail(exercise.id);
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-red-950/50 transition-all hover:scale-105"
          >
            <span>Ver Ficha Técnica do Movimento #{formattedNumber}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
