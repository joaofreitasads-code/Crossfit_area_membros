import React from 'react';
import { Clock, Play, ArrowRight, BookOpen } from 'lucide-react';
import { Exercise } from '../types';
import { WatermarkBadge } from './WatermarkBadge';
import { SmartImage } from './SmartImage';

interface HistoryViewProps {
  recentlyViewed: { id: string; timestamp: number; progressPercent: number }[];
  exercises: Exercise[];
  onSelectExercise: (id: string) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  recentlyViewed,
  exercises,
  onSelectExercise
}) => {
  const items = recentlyViewed
    .map((rv) => {
      const ex = exercises.find((e) => e.id === rv.id);
      return ex ? { exercise: ex, timestamp: rv.timestamp, progress: rv.progressPercent } : null;
    })
    .filter(Boolean) as { exercise: Exercise; timestamp: number; progress: number }[];

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#141417] border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-800/80 text-red-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Clock className="w-3.5 h-3.5 text-red-400" />
            <span>HISTÓRICO DE ESTUDO</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-mono uppercase tracking-tight">
            VISTOS RECENTEMENTE
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Histórico completo dos últimos movimentos acessados para continuar de onde parou.
          </p>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-300 font-mono font-bold text-sm shrink-0">
          {items.length} Acessados
        </div>
      </div>

      {/* History List */}
      {items.length > 0 ? (
        <div className="space-y-3">
          {items.map(({ exercise, progress, timestamp }) => (
            <div
              key={exercise.id}
              onClick={() => onSelectExercise(exercise.id)}
              className="p-4 sm:p-5 rounded-2xl bg-[#161619] border border-zinc-800/80 hover:border-red-900/60 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer group hover:bg-[#1a1a1e]"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-zinc-900 shrink-0 relative">
                  <SmartImage
                    src={exercise.imageUrl}
                    alt={exercise.title}
                    size="thumbnail"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <WatermarkBadge size="xs" position="bottom-right" className="bottom-1 right-1" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider">
                      {exercise.category}
                    </span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-[10px] font-semibold text-zinc-500">Visto recentemente</span>
                  </div>
                  <h3 className="text-base font-extrabold text-white font-mono uppercase group-hover:text-red-400 transition-colors">
                    {exercise.title}
                  </h3>
                  <p className="text-xs text-zinc-400">{exercise.translation}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-0 border-zinc-800 pt-3 sm:pt-0">
                <div className="w-32 space-y-1">
                  <div className="flex justify-between text-[10px] text-zinc-400">
                    <span>Estudado</span>
                    <span className="font-bold text-red-400">{progress}%</span>
                  </div>
                  <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-red-600 h-full rounded-full" style={{ width: `${progress}%` }} />
                  </div>
                </div>

                <button className="px-4 py-2 rounded-xl bg-red-600 group-hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-red-950/40">
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Continuar</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 text-center rounded-3xl bg-[#161619] border border-zinc-800 space-y-3">
          <Clock className="w-10 h-10 text-zinc-600 mx-auto" />
          <h3 className="text-white font-bold text-base font-mono uppercase">Histórico vazio</h3>
          <p className="text-xs text-zinc-400 max-w-md mx-auto">
            Assim que você começar a estudar os movimentos da plataforma, eles aparecerão organizados aqui.
          </p>
        </div>
      )}
    </div>
  );
};
