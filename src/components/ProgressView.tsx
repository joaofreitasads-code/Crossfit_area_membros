import React from 'react';
import { Target, CheckCircle2, BookOpen, Award, Flame, Zap, ArrowRight } from 'lucide-react';
import { Exercise } from '../types';

interface ProgressViewProps {
  completed: string[];
  recentlyViewed: { id: string }[];
  exercises: Exercise[];
  onSelectExercise: (id: string) => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  completed,
  recentlyViewed,
  exercises,
  onSelectExercise
}) => {
  const completedCount = completed.length;
  const totalCount = 100; // As specified in prompt
  const percent = Math.min(100, Math.round((completedCount / totalCount) * 100));

  const completedExercises = exercises.filter((e) => completed.includes(e.id));

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#141417] border border-zinc-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/80 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>PAINEL DE EVOLUÇÃO TÉCNICA</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white font-mono uppercase tracking-tight">
              MEU PROGRESSO
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Acompanhe sua jornada de aprendizado e domínio nos 100 movimentos do CrossFit.
            </p>
          </div>

          <div className="text-right bg-zinc-900 p-4 rounded-2xl border border-zinc-800">
            <span className="text-3xl font-black font-mono text-emerald-400">{completedCount}</span>
            <span className="text-zinc-500 font-mono text-lg font-bold"> / 100</span>
            <span className="text-xs text-zinc-400 block font-semibold">Movimentos Estudados</span>
          </div>
        </div>

        {/* Big Visual Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold font-mono">
            <span className="text-zinc-300 uppercase">Conclusão Total do Mapa CrossFit Visual</span>
            <span className="text-emerald-400">{percent}% CONCLUÍDO</span>
          </div>
          <div className="w-full bg-zinc-900 h-4 rounded-full p-0.5 border border-zinc-800 overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-600 to-emerald-400 h-full rounded-full transition-all duration-700 shadow-md shadow-emerald-950/50"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stats Breakdown Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#161619] border border-zinc-800 space-y-2">
          <BookOpen className="w-6 h-6 text-red-500" />
          <div className="text-2xl font-black text-white font-mono">{recentlyViewed.length}</div>
          <div className="text-xs font-semibold text-zinc-400">Movimentos Visualizados</div>
        </div>

        <div className="p-5 rounded-2xl bg-[#161619] border border-zinc-800 space-y-2">
          <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          <div className="text-2xl font-black text-white font-mono">{completedCount}</div>
          <div className="text-xs font-semibold text-zinc-400">Movimentos Concluídos</div>
        </div>

        <div className="p-5 rounded-2xl bg-[#161619] border border-zinc-800 space-y-2">
          <Zap className="w-6 h-6 text-amber-500" />
          <div className="text-2xl font-black text-white font-mono">16 / 16</div>
          <div className="text-xs font-semibold text-zinc-400">Categorias Exploradas</div>
        </div>

        <div className="p-5 rounded-2xl bg-[#161619] border border-zinc-800 space-y-2">
          <Award className="w-6 h-6 text-blue-500" />
          <div className="text-2xl font-black text-white font-mono">8 / 8</div>
          <div className="text-xs font-semibold text-zinc-400">Bônus Acessados</div>
        </div>
      </div>

      {/* List of Completed Movements */}
      <div className="space-y-4">
        <h2 className="text-lg font-black text-white font-mono uppercase tracking-tight">
          MOVIMENTOS MARCADOS COMO CONCLUÍDOS ({completedExercises.length})
        </h2>

        {completedExercises.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedExercises.map((exercise) => (
              <div
                key={exercise.id}
                onClick={() => onSelectExercise(exercise.id)}
                className="p-4 rounded-2xl bg-[#161619] border border-zinc-800 hover:border-emerald-800 transition-all flex items-center justify-between gap-3 cursor-pointer group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="font-extrabold text-white text-sm truncate font-mono uppercase group-hover:text-emerald-400 transition-colors">
                      {exercise.title}
                    </h3>
                    <p className="text-xs text-zinc-400 truncate">{exercise.translation}</p>
                  </div>
                </div>

                <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-white shrink-0 transition-colors" />
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center rounded-2xl bg-[#161619] border border-zinc-800 text-zinc-400 text-xs">
            Você ainda não marcou movimentos como concluídos. Abra a ficha técnica de qualquer exercício e clique em "Marcar como Concluído".
          </div>
        )}
      </div>
    </div>
  );
};
