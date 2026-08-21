import React from 'react';
import { Brain, Download, ExternalLink, FileText, ShieldCheck } from 'lucide-react';
import { BIOMECHANICS_TOPICS } from '../data/biomechanicsData';
import { WatermarkBadge } from './WatermarkBadge';
import { SmartImage } from './SmartImage';

const DRIVE_BIOMECHANICS_PDF_URL = 'https://drive.google.com/file/d/1p-ZhzSnVoa9itL5-mDHII7ikZ4Fy0uN9/view?usp=sharing';

export const BiomechanicsView: React.FC = () => {
  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#141417] border border-zinc-800 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-800/80 text-red-400 text-xs font-bold uppercase tracking-wider">
          <Brain className="w-3.5 h-3.5 text-red-400" />
          <span>FÍSICA E ANATOMIA APLICADA AO MOVIMENTO</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-black text-white font-mono uppercase tracking-tight">
              BIOMECÂNICA APLICADA AO CROSSFIT
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              Entenda como alavancas articulares, vetores de força e centro de massa impactam o rendimento nos agachamentos, levantamentos olímpicos, ginásticos e puxadas.
            </p>
          </div>

          <a
            href={DRIVE_BIOMECHANICS_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 active:scale-95 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all shadow-xl shadow-red-950/60 border border-red-400/30 shrink-0 self-start lg:self-center"
          >
            <FileText className="w-4 h-4" />
            <span>BAIXAR PDF COMPLETO DE BIOMECÂNICA</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>
      </div>

      {/* Grid of Biomechanics Topics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {BIOMECHANICS_TOPICS.map((topic) => (
          <div
            key={topic.id}
            className="p-6 rounded-3xl bg-[#161619] border border-zinc-800/80 space-y-5 hover:border-red-900/60 transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-900 relative">
                <SmartImage
                  src={topic.imageUrl}
                  alt={topic.title}
                  size="medium"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <WatermarkBadge size="md" position="bottom-right" />
                <span className="absolute top-3 left-3 z-10 text-[10px] font-extrabold px-2.5 py-1 rounded-lg bg-red-600 text-white uppercase tracking-wider">
                  {topic.category}
                </span>
              </div>

              <h2 className="text-lg font-black text-white font-mono uppercase leading-snug">
                {topic.title}
              </h2>
              <p className="text-xs text-zinc-300 leading-relaxed">{topic.description}</p>

              {/* Key Forces Breakdown */}
              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider block">
                  Principais Vetores de Força & Ângulos Articulares:
                </span>
                <div className="flex flex-wrap gap-2">
                  {topic.keyForces.map((f, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-red-950/60 text-red-300 text-[11px] font-semibold border border-red-900/50"
                    >
                      ⚡ {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Efficiency Tips */}
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
                <span className="text-xs font-bold text-amber-400 uppercase font-mono block">
                  💡 Dicas Biomecânicas de Eficiência:
                </span>
                <ul className="space-y-1.5 text-xs text-zinc-300">
                  {topic.efficiencyTips.map((tip, ti) => (
                    <li key={ti} className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
