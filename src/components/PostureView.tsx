import React from 'react';
import { Bone, CheckCircle2, ShieldAlert, FileText, Download, ExternalLink, Sparkles } from 'lucide-react';
import { POSTURE_COMPENSATIONS } from '../data/postureData';
import { WatermarkBadge } from './WatermarkBadge';
import { SmartImage } from './SmartImage';

const PDF_PROJECT_URL = 'https://drive.google.com/file/d/1jfSHz2nskJF4Sn6a17OT9O2V-vAJv_9M/view?usp=sharing';

export const PostureView: React.FC = () => {
  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#141417] border border-zinc-800 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-800/80 text-red-400 text-xs font-bold uppercase tracking-wider">
          <Bone className="w-3.5 h-3.5 text-red-400" />
          <span>PREVENÇÃO DE LESÕES E CORREÇÃO TÉCNICA</span>
        </div>
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-black text-white font-mono uppercase tracking-tight">
              POSTURA E COMPENSAÇÕES NO CROSSFIT
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              Aprenda a identificar desvios posturais comuns e saiba como corrigi-los para evitar lesões articulares e aumentar sua eficiência nos treinos.
            </p>
          </div>

          <a
            href={PDF_PROJECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 active:scale-95 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all shadow-xl shadow-red-950/60 border border-red-400/30 shrink-0 self-start lg:self-center"
          >
            <Download className="w-4 h-4 animate-bounce" />
            <span>BAIXAR PROJETO EM PDF</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>
      </div>

      {/* Featured PDF Download Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-red-950/70 via-[#19161a] to-[#141417] border-2 border-red-600/60 shadow-2xl shadow-red-950/40 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 z-10 max-w-2xl">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 border border-red-500/40 shadow-xl">
            <SmartImage
              src="https://i.imgur.com/8X0zxap.png"
              alt="Mapa Visual de Desvios Posturais"
              size="thumbnail"
              containerClassName="w-full h-full"
              className="w-full h-full object-cover"
            />
            <WatermarkBadge size="xs" position="bottom-right" className="bottom-1 right-1" />
          </div>
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-black uppercase tracking-wider shadow-md">
              <FileText className="w-3.5 h-3.5" />
              <span>E-BOOK & MAPA VISUAL COMPLETO</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-mono uppercase tracking-tight">
              PROJETO POSTURAS E COMPENSAÇÕES (PDF)
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Clique no botão ao lado para abrir e baixar o PDF oficial completo do projeto diretamente no Google Drive, com ilustrações detalhadas e ficha de avaliação técnica.
            </p>
          </div>
        </div>

        <a
          href={PDF_PROJECT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="z-10 w-full md:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-zinc-100 text-black font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-3 transition-all shadow-2xl hover:scale-105 shrink-0"
        >
          <Download className="w-5 h-5 text-red-600" />
          <span>RECEBER PROJETO EM PDF</span>
          <ExternalLink className="w-4 h-4 text-zinc-600" />
        </a>

        {/* Decorative background accent */}
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Posture Compensation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {POSTURE_COMPENSATIONS.map((posture) => (
          <div
            key={posture.id}
            className="p-6 rounded-3xl bg-[#161619] border border-zinc-800/80 space-y-5 hover:border-red-900/60 transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-900 relative">
                <SmartImage
                  src={posture.imageUrl}
                  alt={posture.title}
                  size="medium"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <WatermarkBadge size="md" position="bottom-right" />
                <span className="absolute top-3 left-3 z-10 text-[10px] font-extrabold px-2.5 py-1 rounded-lg bg-red-600 text-white uppercase tracking-wider flex items-center gap-1">
                  <ShieldAlert className="w-3 h-3" />
                  <span>COMPENSAÇÃO VISUAL</span>
                </span>
              </div>

              <h2 className="text-lg font-black text-white font-mono uppercase leading-snug">
                {posture.title}
              </h2>

              <p className="text-xs text-zinc-300 leading-relaxed font-medium">{posture.issue}</p>

              {/* Consequences Box */}
              <div className="p-3.5 rounded-2xl bg-red-950/30 border border-red-900/40 text-xs text-red-300 space-y-1">
                <span className="font-extrabold uppercase text-red-400 block font-mono">
                  ⚠️ Consequências / Risco de Lesão:
                </span>
                <p>{posture.consequences}</p>
              </div>

              {/* Affected Movements */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">
                  Movimentos Afetados:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {posture.affectedMovements.map((m, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-md bg-zinc-900 text-zinc-300 text-[11px] border border-zinc-800"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* Corrective Exercises */}
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 space-y-2">
                <span className="text-xs font-bold text-emerald-400 uppercase font-mono block flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Exercícios Corretivos Recomendados:</span>
                </span>
                <ul className="space-y-1 text-xs text-zinc-200">
                  {posture.correctiveExercises.map((ex, exI) => (
                    <li key={exI} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Direct Card Download Link */}
            <div className="pt-3 border-t border-zinc-800/80">
              <a
                href={PDF_PROJECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-red-950/40 border border-zinc-800 hover:border-red-800/60 text-zinc-300 hover:text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <FileText className="w-3.5 h-3.5 text-red-500" />
                <span>Ver no PDF do Projeto</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
