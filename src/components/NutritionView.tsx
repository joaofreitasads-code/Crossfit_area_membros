import React from 'react';
import { Utensils, Video, ExternalLink, PlayCircle, Clock, ShoppingBag, Snowflake } from 'lucide-react';

const DRIVE_MARMITA_URL = 'https://drive.google.com/drive/folders/1U4pb4XlPrrBVO0UOE3bvxleNBggynt_S?usp=drive_link';

export const NutritionView: React.FC = () => {
  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#141417] border border-zinc-800 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-800/80 text-red-400 text-xs font-bold uppercase tracking-wider">
          <Utensils className="w-3.5 h-3.5 text-red-400" />
          <span>CURSO EM VÍDEO AULAS PRÁTICAS</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-black text-white font-mono uppercase tracking-tight">
              CURSO MARMITA FITNESS
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              Aprenda a organizar, preparar e congelar suas refeições da semana com praticidade e sabor através das vídeo aulas exclusivas no Google Drive.
            </p>
          </div>

          <a
            href={DRIVE_MARMITA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 active:scale-95 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all shadow-xl shadow-red-950/60 border border-red-400/30 shrink-0 self-start lg:self-center"
          >
            <Video className="w-4 h-4 animate-pulse" />
            <span>ACESSAR VÍDEO AULAS NO DRIVE</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>
      </div>

      {/* Featured Video Course Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-red-950/70 via-[#19161a] to-[#141417] border-2 border-red-600/60 shadow-2xl shadow-red-950/40 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-3 z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-black uppercase tracking-wider shadow-md">
            <Video className="w-3.5 h-3.5" />
            <span>ACESSO IMEDIATO AO DRIVE</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white font-mono uppercase tracking-tight">
            CURSO MARMITA FITNESS - VÍDEO AULAS
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Clique no botão para abrir a pasta do Google Drive com todas as vídeo aulas em HD, passo a passo de receitas, dicas de conservação e montagem de refeições.
          </p>
        </div>

        <a
          href={DRIVE_MARMITA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="z-10 w-full md:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-zinc-100 text-black font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-3 transition-all shadow-2xl hover:scale-105 shrink-0"
        >
          <PlayCircle className="w-5 h-5 text-red-600" />
          <span>ABRIR AULAS NO DRIVE</span>
          <ExternalLink className="w-4 h-4 text-zinc-600" />
        </a>

        {/* Decorative background accent */}
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Main Content Modules */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Module 1 */}
        <div className="p-6 rounded-3xl bg-[#161619] border border-zinc-800/80 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-red-950/60 text-red-400 border border-red-800/50 flex items-center justify-center font-bold">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-black text-white font-mono uppercase">
              Módulo 1: Planejamento & Compras
            </h2>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Como fazer a lista de compras perfeita, economizar tempo e preparar a cozinha para a produção semanal.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">•</span>
                <span>Organização da lista de compras inteligente.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">•</span>
                <span>Pré-preparo dos alimentos (higienização e cortes).</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Module 2 */}
        <div className="p-6 rounded-3xl bg-[#161619] border border-zinc-800/80 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-950/60 text-amber-400 border border-amber-800/50 flex items-center justify-center font-bold">
              <Clock className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-black text-white font-mono uppercase">
              Módulo 2: Cozimento & Temperos
            </h2>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Técnicas de cozimento rápido para manter o sabor, a suculência e o valor nutricional de cada refeição.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span>Preparo simultâneo de proteínas, carboidratos e vegetais.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span>Uso de temperos naturais sem conservantes.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Module 3 */}
        <div className="p-6 rounded-3xl bg-[#161619] border border-zinc-800/80 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-950/60 text-emerald-400 border border-emerald-800/50 flex items-center justify-center font-bold">
              <Snowflake className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-black text-white font-mono uppercase">
              Módulo 3: Montagem & Congelamento
            </h2>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Escolha de recipientes adequados e técnicas de congelamento que evitam água acumulada e mantêm o sabor de fresco.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span>Divisão de porções exatas por embalagem.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span>Validade, descongelamento e reaquecimento sem perdas.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
