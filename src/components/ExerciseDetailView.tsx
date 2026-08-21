import React, { useState } from 'react';
import {
  Star,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Dumbbell,
  AlertTriangle,
  Zap,
  Activity,
  Layers,
  Sparkles,
  Shield,
  Target,
  Eye,
  Maximize2
} from 'lucide-react';
import { Exercise } from '../types';
import { WatermarkBadge } from './WatermarkBadge';
import { SmartImage } from './SmartImage';
import { getOptimizedImageUrl } from '../utils/imageOptimizer';

interface ExerciseDetailViewProps {
  exercise: Exercise;
  allExercises: Exercise[];
  isFavorite: boolean;
  isCompleted: boolean;
  onToggleFavorite: (e: React.MouseEvent, id: string) => void;
  onToggleCompleted: (id: string) => void;
  onSelectExercise: (id: string) => void;
  onBackToLibrary: () => void;
  onOpenImageModal?: (exercise: Exercise) => void;
}

export const ExerciseDetailView: React.FC<ExerciseDetailViewProps> = ({
  exercise,
  allExercises,
  isFavorite,
  isCompleted,
  onToggleFavorite,
  onToggleCompleted,
  onSelectExercise,
  onBackToLibrary,
  onOpenImageModal
}) => {
  const [activeTab, setActiveTab] = useState<
    'visao_geral' | 'execucao' | 'musculos' | 'erros' | 'biomecanica' | 'dicas' | 'progressoes'
  >('visao_geral');

  // Find previous and next exercises
  const currentIndex = allExercises.findIndex((ex) => ex.id === exercise.id);
  const prevExercise = currentIndex > 0 ? allExercises[currentIndex - 1] : null;
  const nextExercise = currentIndex < allExercises.length - 1 ? allExercises[currentIndex + 1] : null;

  return (
    <div className="space-y-8 pb-16 max-w-6xl mx-auto">
      {/* 1. BREADCRUMB & BACK BUTTON */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <nav className="flex items-center gap-2 text-xs text-zinc-400">
          <button onClick={onBackToLibrary} className="hover:text-white transition-colors">
            Dashboard
          </button>
          <span>/</span>
          <button onClick={onBackToLibrary} className="hover:text-white transition-colors">
            Movimentos
          </button>
          <span>/</span>
          <span className="text-red-400 font-bold uppercase font-mono">{exercise.title}</span>
        </nav>

        <button
          onClick={onBackToLibrary}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-xs font-semibold border border-zinc-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para Biblioteca</span>
        </button>
      </div>

      {/* 2. HEADER TOP CONTROLS */}
      <div className="bg-[#141417] border border-zinc-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
        <div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-red-950 text-red-400 font-mono font-extrabold text-xs rounded-lg border border-red-800">
              #{exercise.number < 10 ? `0${exercise.number}` : exercise.number}
            </span>
            <span className="px-3 py-1 bg-zinc-800 text-zinc-300 font-bold text-xs rounded-lg uppercase">
              {exercise.category}
            </span>
            <span className="px-3 py-1 bg-zinc-900 text-zinc-400 font-semibold text-xs rounded-lg border border-zinc-800">
              Nível: {exercise.difficulty}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-white font-mono uppercase tracking-tight mt-3">
            {exercise.title}
          </h1>
          <p className="text-base text-red-400 font-semibold mt-1">{exercise.translation}</p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Favorite Toggle */}
          <button
            onClick={(e) => onToggleFavorite(e, exercise.id)}
            className={`flex-1 md:flex-none px-4 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
              isFavorite
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700'
            }`}
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-black' : ''}`} />
            <span>{isFavorite ? 'Favoritado' : 'Adicionar aos Favoritos'}</span>
          </button>

          {/* Complete Toggle */}
          <button
            onClick={() => onToggleCompleted(exercise.id)}
            className={`flex-1 md:flex-none px-5 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
              isCompleted
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950/50'
                : 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-950/50'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>{isCompleted ? 'Movimento Concluído' : 'Marcar como Concluído'}</span>
          </button>
        </div>
      </div>

      {/* 3. MAIN VISUAL CARD & TABS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column Image & Quick Specs */}
        <div className="lg:col-span-5 space-y-6">
          <div
            onClick={() => onOpenImageModal && onOpenImageModal(exercise)}
            className="group relative rounded-3xl overflow-hidden bg-zinc-950 border border-zinc-800 shadow-2xl cursor-pointer flex flex-col items-center justify-center p-2 sm:p-3 min-h-[300px] sm:min-h-[400px]"
          >
            {/* Ambient Blurred Background of the image */}
            <img
              src={getOptimizedImageUrl(exercise.imageUrl, 'thumbnail')}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-20 scale-110 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40 pointer-events-none" />

            {/* Crisp uncropped complete image */}
            <SmartImage
              src={exercise.imageUrl}
              alt={exercise.title}
              size="medium"
              priority={true}
              containerClassName="relative z-10 w-auto h-auto max-h-[340px] sm:max-h-[420px] max-w-full flex items-center justify-center"
              className="relative z-10 w-auto h-auto max-h-[340px] sm:max-h-[420px] max-w-full object-contain group-hover:scale-[1.02] transition-transform duration-500 rounded-xl"
            />

            {/* Top Left CrossFit Visual Watermark */}
            <div className="absolute top-4 left-4 z-20">
              <WatermarkBadge size="md" position="inline" />
            </div>

            {/* Top Right Full Image Button */}
            <div className="absolute top-4 right-4 z-20">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (onOpenImageModal) onOpenImageModal(exercise);
                }}
                className="px-3 py-2 rounded-xl backdrop-blur-md bg-black/85 hover:bg-red-600 text-white border border-white/20 transition-all flex items-center gap-2 text-xs font-bold shadow-2xl hover:scale-105"
                title="Ampliar e Ver Imagem Inteira"
              >
                <Eye className="w-4 h-4 text-red-400 group-hover:text-white" />
                <span className="font-mono text-[11px] uppercase tracking-wider">Ver Imagem Inteira</span>
              </button>
            </div>

            <div className="relative z-20 w-full mt-3 text-xs text-zinc-300 font-medium bg-black/75 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center justify-between gap-2">
              <div>
                <span className="font-bold text-white block mb-0.5">Ficha Técnica do Movimento #{exercise.number < 10 ? `0${exercise.number}` : exercise.number}</span>
                <span className="text-[11px] text-zinc-400">Clique para abrir em tela cheia sem cortes</span>
              </div>
              <Maximize2 className="w-4 h-4 text-red-500 shrink-0" />
            </div>
          </div>

          {/* Equipment Box */}
          <div className="p-5 rounded-2xl bg-[#161619] border border-zinc-800/80 space-y-2">
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono flex items-center gap-2">
              <Dumbbell className="w-4 h-4 text-red-500" />
              <span>Equipamento Necessário</span>
            </h3>
            <div className="flex flex-wrap gap-2 pt-1">
              {exercise.equipment.map((eq, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg bg-zinc-900 text-zinc-200 text-xs font-medium border border-zinc-800"
                >
                  {eq}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Prev / Next Navigation Buttons */}
          <div className="grid grid-cols-2 gap-3">
            {prevExercise ? (
              <button
                onClick={() => onSelectExercise(prevExercise.id)}
                className="p-3.5 rounded-2xl bg-[#161619] hover:bg-zinc-800 border border-zinc-800 text-left transition-colors group"
              >
                <div className="text-[10px] text-zinc-500 font-bold uppercase flex items-center gap-1">
                  <ChevronLeft className="w-3 h-3" />
                  <span>Anterior</span>
                </div>
                <div className="text-xs font-extrabold text-white truncate font-mono uppercase group-hover:text-red-400 mt-1">
                  {prevExercise.title}
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextExercise ? (
              <button
                onClick={() => onSelectExercise(nextExercise.id)}
                className="p-3.5 rounded-2xl bg-[#161619] hover:bg-zinc-800 border border-zinc-800 text-right transition-colors group"
              >
                <div className="text-[10px] text-zinc-500 font-bold uppercase flex items-center justify-end gap-1">
                  <span>Próximo</span>
                  <ChevronRight className="w-3 h-3" />
                </div>
                <div className="text-xs font-extrabold text-white truncate font-mono uppercase group-hover:text-red-400 mt-1">
                  {nextExercise.title}
                </div>
              </button>
            ) : (
              <div />
            )}
          </div>
        </div>

        {/* Right Column Interactive Detailed Tabs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Tabs Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-zinc-800 custom-scrollbar">
            {[
              { id: 'visao_geral', label: 'VISÃO GERAL' },
              { id: 'execucao', label: 'EXECUÇÃO' },
              { id: 'musculos', label: 'MÚSCULOS' },
              { id: 'erros', label: 'ERROS COMUNS' },
              { id: 'biomecanica', label: 'BIOMECÂNICA' },
              { id: 'dicas', label: 'DICAS' },
              { id: 'progressoes', label: 'PROGRESSÕES' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-red-600 text-white shadow-md shadow-red-950/50'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: VISÃO GERAL */}
          {activeTab === 'visao_geral' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-6 rounded-2xl bg-[#161619] border border-zinc-800/80 space-y-3">
                <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider font-mono flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  <span>OBJETIVO DO MOVIMENTO</span>
                </h3>
                <p className="text-sm text-zinc-200 leading-relaxed font-normal">{exercise.purpose}</p>
              </div>

              {/* Main Targeted Muscles Highlight Box */}
              <div className="p-6 rounded-2xl bg-[#161619] border border-zinc-800/80 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  MÚSCULOS PRINCIPAIS (DESTAQUE VERMELHO)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {exercise.targetMuscles.primary.map((m, i) => (
                    <span
                      key={i}
                      className="px-3.5 py-1.5 rounded-xl bg-red-950/90 text-red-300 text-xs font-bold border border-red-800/80 shadow-md shadow-red-950/30"
                    >
                      🔥 {m}
                    </span>
                  ))}
                  {exercise.targetMuscles.secondary.map((m, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-xl bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pro Tip Box */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-red-950/40 via-[#161619] to-zinc-900 border border-red-900/50 space-y-2">
                <div className="flex items-center gap-2 text-red-400 font-extrabold text-xs uppercase font-mono">
                  <Sparkles className="w-4 h-4" />
                  <span>DICA PROFISSIONAL DE TÉCNICA</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed italic">{exercise.proTip}</p>
              </div>
            </div>
          )}

          {/* TAB 2: EXECUÇÃO PASSO A PASSO */}
          {activeTab === 'execucao' && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                PASSO A PASSO DE EXECUÇÃO TÉCNICA
              </h3>
              <div className="space-y-3">
                {exercise.execution.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#161619] border border-zinc-800/80 flex items-start gap-4 hover:border-zinc-700 transition-colors"
                  >
                    <span className="w-8 h-8 rounded-xl bg-red-600 text-white font-mono font-black text-sm flex items-center justify-center shrink-0 shadow-md">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: MÚSCULOS */}
          {activeTab === 'musculos' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-6 rounded-2xl bg-[#161619] border border-zinc-800/80 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  MAPA MUSCULAR COMPLETO
                </h3>

                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold text-red-400 uppercase tracking-wider block mb-2">
                      Agonistas Principais (Ativação Máxima):
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {exercise.targetMuscles.primary.map((m, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-red-950/60 border border-red-800/60 text-xs font-bold text-red-200 flex items-center gap-2"
                        >
                          <span className="w-2 h-2 rounded-full bg-red-500" />
                          <span>{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                      Sinergistas e Estabilizadores Secundários:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {exercise.targetMuscles.secondary.map((m, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 flex items-center gap-2"
                        >
                          <span className="w-2 h-2 rounded-full bg-zinc-500" />
                          <span>{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ERROS COMUNS */}
          {activeTab === 'erros' && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <span>ERROS COMUNS E CORREÇÕES TÉCNICAS</span>
              </h3>

              <div className="space-y-4">
                {exercise.commonMistakes.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-red-950/20 border border-red-900/60 space-y-3 relative overflow-hidden"
                  >
                    <div className="flex items-center gap-2 text-red-400 font-extrabold text-sm uppercase font-mono">
                      <span className="w-6 h-6 rounded-lg bg-red-600 text-white flex items-center justify-center text-xs">
                        {idx + 1}
                      </span>
                      <span>{m.title}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{m.description}</p>

                    <div className="p-3 rounded-xl bg-black/60 border border-red-900/40 text-xs text-red-300 flex items-start gap-2">
                      <span className="font-bold uppercase text-emerald-400 shrink-0">COMO CORRIGIR:</span>
                      <span>{m.fix}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: BIOMECÂNICA */}
          {activeTab === 'biomecanica' && (
            <div className="p-6 rounded-2xl bg-[#161619] border border-zinc-800/80 space-y-5 animate-fadeIn">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <Activity className="w-4 h-4 text-red-500" />
                <span>ANÁLISE BIOMECÂNICA APLICADA</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                  <span className="text-[10px] font-bold text-red-400 uppercase">Articulações Envolvidas:</span>
                  <p className="text-xs text-zinc-200">{exercise.biomechanics.joints}</p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                  <span className="text-[10px] font-bold text-red-400 uppercase">Padrão de Movimento:</span>
                  <p className="text-xs text-zinc-200">{exercise.biomechanics.movementPatterns}</p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                  <span className="text-[10px] font-bold text-red-400 uppercase">Estabilização do Core:</span>
                  <p className="text-xs text-zinc-200">{exercise.biomechanics.stabilization}</p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                  <span className="text-[10px] font-bold text-red-400 uppercase">Transferência de Força:</span>
                  <p className="text-xs text-zinc-200">{exercise.biomechanics.forceTransfer}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: DICAS */}
          {activeTab === 'dicas' && (
            <div className="p-6 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/80 space-y-4 animate-fadeIn">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>DICAS TÁTICAS DE ALTA PERFORMANCE</span>
              </h3>

              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-900/40 text-xs sm:text-sm text-zinc-200 leading-relaxed space-y-2">
                <p className="font-bold text-amber-300">💡 Dica Estratégica para o WOD:</p>
                <p>{exercise.proTip}</p>
              </div>
            </div>
          )}

          {/* TAB 7: PROGRESSÕES */}
          {activeTab === 'progressoes' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-6 rounded-2xl bg-[#161619] border border-zinc-800/80 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  PROGRESSÕES PEDAGÓGICAS
                </h3>

                <div className="space-y-2">
                  {exercise.progressions.map((p, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-semibold text-zinc-200 flex items-center gap-3"
                    >
                      <span className="w-6 h-6 rounded-lg bg-red-950 text-red-400 flex items-center justify-center font-mono font-bold text-xs">
                        {i + 1}
                      </span>
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#161619] border border-zinc-800/80 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  VARIAÇÕES RELACIONADAS
                </h3>

                <div className="flex flex-wrap gap-2">
                  {exercise.variations.map((v, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-xl bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 4. FOOTER NAVEGAÇÃO ENTRE MOVIMENTOS */}
      <div className="pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {prevExercise && (
            <button
              onClick={() => onSelectExercise(prevExercise.id)}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-bold border border-zinc-800 transition-colors flex items-center justify-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>← Movimento anterior</span>
            </button>
          )}

          <button
            onClick={onBackToLibrary}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-bold border border-zinc-800 transition-colors text-center"
          >
            Voltar para Biblioteca
          </button>

          {nextExercise && (
            <button
              onClick={() => onSelectExercise(nextExercise.id)}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-bold border border-zinc-800 transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Próximo movimento →</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          onClick={() => onToggleCompleted(exercise.id)}
          className={`w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
            isCompleted
              ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
              : 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-950/50'
          }`}
        >
          <CheckCircle className="w-4 h-4" />
          <span>{isCompleted ? 'Movimento Concluído ✓' : 'Marcar como Concluído'}</span>
        </button>
      </div>
    </div>
  );
};
