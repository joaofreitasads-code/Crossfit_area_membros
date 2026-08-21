import React from 'react';
import { Star, ArrowRight, CheckCircle, Shield, Eye, Maximize2 } from 'lucide-react';
import { Exercise } from '../types';
import { WatermarkBadge } from './WatermarkBadge';

interface ExerciseCardProps {
  exercise: Exercise;
  isFavorite: boolean;
  isCompleted: boolean;
  onToggleFavorite: (e: React.MouseEvent, id: string) => void;
  onSelect: (id: string) => void;
  onOpenImageModal?: (e: React.MouseEvent, exercise: Exercise) => void;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  isFavorite,
  isCompleted,
  onToggleFavorite,
  onSelect,
  onOpenImageModal
}) => {
  const formattedNumber = exercise.number < 10 ? `0${exercise.number}` : `${exercise.number}`;

  return (
    <div
      onClick={() => onSelect(exercise.id)}
      className="group bg-[#161619] hover:bg-[#1a1a1e] rounded-2xl border border-zinc-800/80 hover:border-red-900/60 overflow-hidden transition-all duration-300 flex flex-col cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-red-950/20"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
        <img
          src={exercise.imageUrl}
          alt={exercise.title}
          referrerPolicy="no-referrer"
          onError={(e) => {
            // Fallback to primary Drive image or high-res crossfit placeholder if image load fails
            e.currentTarget.src = "https://lh3.googleusercontent.com/d/1QTilA6DD3Xf5Xbe9QMJDabScse7oMBM9";
          }}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 brightness-90 group-hover:brightness-100"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#161619] via-transparent to-black/40" />

        {/* CrossFit Visual Watermark Badge */}
        <WatermarkBadge size="sm" position="bottom-right" />

        {/* Number Badge Top Left */}
        <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 text-white font-mono font-extrabold text-xs tracking-wider flex items-center gap-1.5 shadow-md">
          <span className="text-red-500">#</span>
          <span>{formattedNumber}</span>
        </div>

        {/* Top Right Action Controls */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          {/* Full Image Preview Button */}
          {onOpenImageModal && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenImageModal(e, exercise);
              }}
              className="px-2.5 py-1.5 rounded-xl backdrop-blur-md bg-black/70 hover:bg-red-600 text-zinc-300 hover:text-white border border-white/10 transition-all flex items-center gap-1.5 text-xs font-extrabold shadow-md hover:scale-105"
              title="Ver Foto Completa / Imagem Inteira"
            >
              <Eye className="w-3.5 h-3.5 text-red-400 group-hover:text-white" />
              <span className="text-[10px] uppercase font-mono font-bold tracking-tight">Ver Imagem Inteira</span>
            </button>
          )}

          {/* Favorite Star Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(e, exercise.id);
            }}
            className={`p-2 rounded-xl backdrop-blur-md transition-all ${
              isFavorite
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                : 'bg-black/60 text-zinc-400 hover:text-white hover:bg-black/90 border border-white/10'
            }`}
            title={isFavorite ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-black' : ''}`} />
          </button>
        </div>

        {/* Completed Badge Bottom Right if completed */}
        {isCompleted && (
          <div className="absolute bottom-3 right-3 bg-emerald-950/90 text-emerald-400 border border-emerald-800/80 px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 backdrop-blur-sm">
            <CheckCircle className="w-3 h-3 text-emerald-400" />
            <span>CONCLUÍDO</span>
          </div>
        )}

        {/* Category Tag Bottom Left */}
        <div className="absolute bottom-3 left-3">
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-red-950/80 text-red-300 border border-red-900/60 backdrop-blur-sm">
            {exercise.category}
          </span>
        </div>
      </div>

      {/* Card Content Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-red-400 transition-colors uppercase tracking-tight font-mono">
            {exercise.title}
          </h3>
          <p className="text-xs text-zinc-400 font-medium mt-0.5">{exercise.translation}</p>
        </div>

        {/* Action Button */}
        <div className="mt-4 pt-3 border-t border-zinc-800/60 flex items-center justify-between text-xs">
          <span className="text-zinc-500 text-[11px] font-medium">
            {exercise.targetMuscles.primary[0]}
          </span>

          <span className="text-red-500 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            <span>Ver Movimento</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
};
