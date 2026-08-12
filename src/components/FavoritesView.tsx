import React from 'react';
import { Star, BookOpen, Gift, Layers, ArrowRight } from 'lucide-react';
import { Exercise, BonusMaterial } from '../types';
import { ExerciseCard } from './ExerciseCard';

interface FavoritesViewProps {
  favoriteIds: string[];
  exercises: Exercise[];
  bonuses: BonusMaterial[];
  completed: string[];
  onToggleFavorite: (e: React.MouseEvent, id: string) => void;
  onSelectExercise: (id: string) => void;
  onOpenBonusModal: (bonus: BonusMaterial) => void;
  onOpenImageModal?: (e: React.MouseEvent, exercise: Exercise) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favoriteIds,
  exercises,
  bonuses,
  completed,
  onToggleFavorite,
  onSelectExercise,
  onOpenBonusModal,
  onOpenImageModal
}) => {
  const favoriteExercises = exercises.filter((ex) => favoriteIds.includes(ex.id));

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#141417] border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-800/80 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>ÁREA DE SALVOS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-mono uppercase tracking-tight">
            MEUS FAVORITOS
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Seus exercícios e materiais salvos para consulta rápida durante seus estudos e treinos.
          </p>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-zinc-900 border border-zinc-800 text-amber-400 font-mono font-bold text-sm shrink-0">
          {favoriteIds.length} Itens Salvos
        </div>
      </div>

      {/* Exercises Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-black text-white font-mono uppercase tracking-tight flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-red-500" />
          <span>MOVIMENTOS FAVORITOS ({favoriteExercises.length})</span>
        </h2>

        {favoriteExercises.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {favoriteExercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                isFavorite={true}
                isCompleted={completed.includes(exercise.id)}
                onToggleFavorite={onToggleFavorite}
                onSelect={onSelectExercise}
                onOpenImageModal={onOpenImageModal}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center rounded-3xl bg-[#161619] border border-zinc-800 space-y-3">
            <Star className="w-10 h-10 text-zinc-600 mx-auto" />
            <h3 className="text-white font-bold text-base font-mono uppercase">Nenhum movimento favoritado ainda</h3>
            <p className="text-xs text-zinc-400 max-w-md mx-auto">
              Clique na estrela (⭐) de qualquer exercício na biblioteca para salvá-lo nesta página.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
