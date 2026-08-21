import React from 'react';
import {
  Sparkles,
  Play,
  TrendingUp,
  Award,
  BookOpen,
  CheckCircle,
  Clock,
  ArrowRight,
  Shield,
  Layers,
  Flame,
  Star,
  Gift
} from 'lucide-react';
import { Exercise, BonusMaterial, NavigationSection } from '../types';
import { CATEGORIES } from '../data/categoriesData';
import { ExerciseCard } from './ExerciseCard';
import { WatermarkBadge } from './WatermarkBadge';
import { SmartImage } from './SmartImage';

interface DashboardViewProps {
  exercises: Exercise[];
  bonuses: BonusMaterial[];
  favorites: string[];
  completed: string[];
  recentlyViewed: { id: string; timestamp: number; progressPercent: number }[];
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
  onToggleFavorite: (e: React.MouseEvent, id: string) => void;
  onSelectExercise: (id: string) => void;
  onNavigate: (section: NavigationSection) => void;
  onOpenBonusModal: (bonus: BonusMaterial) => void;
  onOpenImageModal?: (e: React.MouseEvent, exercise: Exercise) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  exercises,
  bonuses,
  favorites,
  completed,
  recentlyViewed,
  selectedCategory,
  onSelectCategory,
  onToggleFavorite,
  onSelectExercise,
  onNavigate,
  onOpenBonusModal,
  onOpenImageModal
}) => {
  // Filter exercises based on selected category
  const filteredExercises =
    selectedCategory === 'all'
      ? exercises
      : exercises.filter(
          (ex) =>
            ex.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
            ex.secondaryCategory?.toLowerCase().includes(selectedCategory.toLowerCase())
        );

  // Recently viewed items mapped to exercise objects
  const recentExercises = recentlyViewed
    .map((rv) => {
      const ex = exercises.find((e) => e.id === rv.id);
      return ex ? { exercise: ex, progress: rv.progressPercent } : null;
    })
    .filter(Boolean) as { exercise: Exercise; progress: number }[];

  // Most used items
  const mostUsedExercises = exercises.filter((ex) => ex.isMostUsed);

  return (
    <div className="space-y-10 pb-16">
      {/* 1. HERO BANNER PRINCIPAL */}
      <div className="relative rounded-3xl overflow-hidden border border-zinc-800/80 bg-[#121215] shadow-2xl">
        {/* Background Darkened Image */}
        <div
          className="absolute inset-0 bg-cover bg-center brightness-30 mix-blend-overlay"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1600&auto=format&fit=crop')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/50" />

        <div className="relative p-6 sm:p-10 lg:p-12 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-800/80 text-red-400 text-xs font-bold tracking-wider uppercase">
            <Shield className="w-3.5 h-3.5" />
            <span>ACESSO COMPLETO ATIVO</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none uppercase font-mono">
            BEM-VINDO AO <span className="text-red-500">MAPA CROSSFIT</span> VISUAL
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl font-normal">
            Tenha acesso a uma biblioteca visual completa para entender melhor os movimentos, músculos envolvidos, execução, biomecânica, erros comuns e progressões do CrossFit.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={() => onNavigate('all_movements')}
              className="px-6 py-3.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-2xl shadow-xl shadow-red-950/50 hover:shadow-red-900/80 transition-all flex items-center gap-2 text-sm uppercase tracking-wider"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Continuar Estudando</span>
            </button>

            <button
              onClick={() => onNavigate('bonuses')}
              className="px-6 py-3.5 bg-zinc-900/90 hover:bg-zinc-800 text-zinc-200 hover:text-white font-bold rounded-2xl border border-zinc-700/80 transition-all text-sm uppercase tracking-wider flex items-center gap-2"
            >
              <Gift className="w-4 h-4 text-red-400" />
              <span>Ver Bônus Exclusivos</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. CARDS DE ESTATÍSTICAS (4 CARDS HORIZONTAIS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* CARD 1 */}
        <div className="p-5 rounded-2xl bg-[#161619] border border-zinc-800/80 flex items-center justify-between hover:border-red-900/50 transition-all group">
          <div>
            <div className="text-2xl font-black text-white font-mono group-hover:text-red-400 transition-colors">
              +100
            </div>
            <div className="text-xs font-semibold text-zinc-400 mt-1">Movimentos Visuais</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Com fichas técnicas detalhadas</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-red-950/40 text-red-400 flex items-center justify-center border border-red-900/40">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        {/* CARD 2 */}
        <div className="p-5 rounded-2xl bg-[#161619] border border-zinc-800/80 flex items-center justify-between hover:border-red-900/50 transition-all group">
          <div>
            <div className="text-lg font-black text-white font-mono group-hover:text-red-400 transition-colors">
              Biblioteca Completa
            </div>
            <div className="text-xs font-semibold text-zinc-400 mt-1">Técnica e Biomecânica</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Erros comuns e soluções</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-950/40 text-amber-400 flex items-center justify-center border border-amber-900/40">
            <Layers className="w-6 h-6" />
          </div>
        </div>

        {/* CARD 3 */}
        <div className="p-5 rounded-2xl bg-[#161619] border border-zinc-800/80 flex items-center justify-between hover:border-red-900/50 transition-all group">
          <div>
            <div className="text-lg font-black text-white font-mono group-hover:text-red-400 transition-colors">
              Bônus Exclusivos
            </div>
            <div className="text-xs font-semibold text-zinc-400 mt-1">Materiais Complementares</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">PDFs e guias práticos</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-950/40 text-emerald-400 flex items-center justify-center border border-emerald-900/40">
            <Award className="w-6 h-6" />
          </div>
        </div>

        {/* CARD 4 */}
        <div className="p-5 rounded-2xl bg-[#161619] border border-zinc-800/80 flex items-center justify-between hover:border-red-900/50 transition-all group">
          <div>
            <div className="text-lg font-black text-white font-mono group-hover:text-red-400 transition-colors">
              Acesso Imediato
            </div>
            <div className="text-xs font-semibold text-zinc-400 mt-1">Conteúdo Organizado</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Navegação tipo streaming</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-950/40 text-blue-400 flex items-center justify-center border border-blue-900/40">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* 4. SEÇÃO "CONTINUE DE ONDE PAROU" */}
      {recentExercises.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-red-500" />
              <h2 className="text-lg font-black text-white font-mono uppercase tracking-tight">
                CONTINUE DE ONDE PAROU
              </h2>
            </div>
            <button
              onClick={() => onNavigate('recently_viewed')}
              className="text-xs font-semibold text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
            >
              <span>Ver Histórico Completo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentExercises.slice(0, 3).map(({ exercise, progress }) => (
              <div
                key={exercise.id}
                onClick={() => onSelectExercise(exercise.id)}
                className="p-4 rounded-2xl bg-[#161619] border border-zinc-800 hover:border-red-900/60 transition-all flex gap-4 cursor-pointer group"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 relative bg-zinc-900">
                  <SmartImage
                    src={exercise.imageUrl}
                    alt={exercise.title}
                    size="thumbnail"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <WatermarkBadge size="xs" position="bottom-right" className="bottom-1 right-1" />
                </div>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider block">
                      {exercise.category}
                    </span>
                    <h3 className="font-extrabold text-white text-sm truncate font-mono uppercase group-hover:text-red-400 transition-colors">
                      {exercise.title}
                    </h3>
                    <p className="text-xs text-zinc-400 truncate">{exercise.translation}</p>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <div className="flex items-center justify-between text-[10px] text-zinc-400">
                      <span>Progresso</span>
                      <span className="font-bold text-red-400">{progress}%</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-red-600 h-full rounded-full" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. SEÇÃO MAIS ACESSADOS PELOS ALUNOS */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-red-500" />
          <h2 className="text-lg font-black text-white font-mono uppercase tracking-tight">
            MAIS ACESSADOS PELOS ALUNOS
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {mostUsedExercises.slice(0, 4).map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              isFavorite={favorites.includes(exercise.id)}
              isCompleted={completed.includes(exercise.id)}
              onToggleFavorite={onToggleFavorite}
              onSelect={onSelectExercise}
              onOpenImageModal={onOpenImageModal}
            />
          ))}
        </div>
      </div>

      {/* 6. CATEGORIAS DOS MOVIMENTOS (FILTROS) */}
      <div className="space-y-4 pt-4 border-t border-zinc-800/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-black text-white font-mono uppercase tracking-tight">
              CATEGORIAS DOS MOVIMENTOS
            </h2>
            <p className="text-xs text-zinc-400">Filtre a biblioteca visual por modalidade e equipamento</p>
          </div>
        </div>

        {/* Scrollable Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 custom-scrollbar">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-200 ${
                  isSelected
                    ? 'bg-red-600 text-white shadow-lg shadow-red-950/50 border border-red-500/40'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* 7. GRADE PRINCIPAL — 100 MOVIMENTOS DO CROSSFIT */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-white font-mono uppercase tracking-tight">
              MAPA CROSSFIT VISUAL — 100 MOVIMENTOS DO CROSSFIT
            </h2>
            <p className="text-xs text-zinc-400">
              Explore cada movimento com explicações visuais, musculatura e biomecânica organizada
            </p>
          </div>

          <span className="text-xs font-bold font-mono text-zinc-400 bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800">
            Exibindo: {filteredExercises.length} exercícios
          </span>
        </div>

        {filteredExercises.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredExercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                isFavorite={favorites.includes(exercise.id)}
                isCompleted={completed.includes(exercise.id)}
                onToggleFavorite={onToggleFavorite}
                onSelect={onSelectExercise}
                onOpenImageModal={onOpenImageModal}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center rounded-3xl bg-[#161619] border border-zinc-800 text-zinc-400">
            Nenhum movimento encontrado para esta categoria.
          </div>
        )}
      </div>

      {/* 8. SEÇÃO DE BÔNUS NO DASHBOARD */}
      <div className="space-y-4 pt-6 border-t border-zinc-800/80">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gift className="w-5 h-5 text-red-500" />
            <h2 className="text-xl font-black text-white font-mono uppercase tracking-tight">
              BÔNUS EXCLUSIVOS
            </h2>
          </div>
          <button
            onClick={() => onNavigate('bonuses')}
            className="text-xs font-semibold text-red-400 hover:text-red-300 flex items-center gap-1"
          >
            <span>Ver Todos os 8 Bônus</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {bonuses.slice(0, 3).map((bonus) => (
            <div
              key={bonus.id}
              onClick={() => onOpenBonusModal(bonus)}
              className="group p-5 rounded-2xl bg-[#161619] border border-zinc-800 hover:border-red-900/60 transition-all flex flex-col justify-between cursor-pointer"
            >
              <div className="space-y-3">
                <div className="aspect-[16/9] rounded-xl overflow-hidden bg-zinc-900 relative">
                  <SmartImage
                    src={bonus.imageUrl}
                    alt={bonus.title}
                    size="thumbnail"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <span className="absolute top-2 left-2 z-10 text-[10px] font-extrabold px-2 py-0.5 rounded bg-red-600 text-white uppercase">
                    {bonus.badge}
                  </span>
                  <WatermarkBadge size="sm" position="bottom-right" className="bottom-2 right-2" />
                </div>

                <h3 className="font-bold text-white text-sm group-hover:text-red-400 transition-colors">
                  {bonus.title}
                </h3>
                <p className="text-xs text-zinc-400 line-clamp-2">{bonus.description}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                <span className="text-[11px] text-zinc-500">{bonus.pagesOrDuration}</span>
                <span className="text-red-400 font-bold flex items-center gap-1">
                  <span>Acessar Material</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
