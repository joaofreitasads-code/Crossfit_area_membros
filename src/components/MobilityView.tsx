import React from 'react';
import { Zap, Clock, FileText, Download, ExternalLink } from 'lucide-react';
import { MOBILITY_PROTOCOLS } from '../data/mobilityData';
import { WatermarkBadge } from './WatermarkBadge';
import { SmartImage } from './SmartImage';

const PDF_MOBILITY_URL = 'https://drive.google.com/file/d/1MK76BtXt9vQC32cvEbCZ_wQKO05gOCap/view?usp=sharing';

export const MobilityView: React.FC = () => {
  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#141417] border border-zinc-800 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-800/80 text-red-400 text-xs font-bold uppercase tracking-wider">
          <Zap className="w-3.5 h-3.5 text-red-400" />
          <span>PREPARAÇÃO ESPECÍFICA PRÉ-TREINO</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-black text-white font-mono uppercase tracking-tight">
              AQUECIMENTO & MOBILIDADE
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              Protocolos focados para soltura articular e ativação muscular pré-WOD (tornozelo, quadril, ombro e coluna torácica).
            </p>
          </div>

          <a
            href={PDF_MOBILITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 active:scale-95 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all shadow-xl shadow-red-950/60 border border-red-400/30 shrink-0 self-start lg:self-center"
          >
            <Download className="w-4 h-4 animate-bounce" />
            <span>BAIXAR GUIA EM PDF</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>
      </div>

      {/* Featured PDF Download Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-red-950/70 via-[#19161a] to-[#141417] border-2 border-red-600/60 shadow-2xl shadow-red-950/40 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-3 z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-black uppercase tracking-wider shadow-md">
            <FileText className="w-3.5 h-3.5" />
            <span>E-BOOK & GUIA PRÁTICO EM PDF</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white font-mono uppercase tracking-tight">
            GUIA DE AQUECIMENTO & MOBILIDADE (PDF)
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Clique no botão ao lado para abrir e baixar o PDF oficial completo do guia diretamente no Google Drive, com ilustrações práticas, sequências dinâmicas e rotinas pré-WOD.
          </p>
        </div>

        <a
          href={PDF_MOBILITY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="z-10 w-full md:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-zinc-100 text-black font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-3 transition-all shadow-2xl hover:scale-105 shrink-0"
        >
          <Download className="w-5 h-5 text-red-600" />
          <span>RECEBER GUIA EM PDF</span>
          <ExternalLink className="w-4 h-4 text-zinc-600" />
        </a>

        {/* Decorative background accent */}
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Mobility Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOBILITY_PROTOCOLS.map((protocol) => (
          <div
            key={protocol.id}
            className="p-6 rounded-3xl bg-[#161619] border border-zinc-800/80 space-y-5 hover:border-red-900/60 transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-900 relative">
                <SmartImage
                  src={protocol.imageUrl}
                  alt={protocol.title}
                  size="medium"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <WatermarkBadge size="sm" position="bottom-left" />
                <span className="absolute top-3 left-3 z-10 text-[10px] font-extrabold px-2.5 py-1 rounded-lg bg-red-600 text-white uppercase tracking-wider">
                  ALVO: {protocol.targetArea}
                </span>
                <span className="absolute bottom-3 right-3 z-10 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-black/80 text-zinc-200 border border-white/10 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-red-400" />
                  <span>{protocol.duration}</span>
                </span>
              </div>

              <h2 className="text-lg font-black text-white font-mono uppercase leading-snug">
                {protocol.title}
              </h2>

              {/* Recommended Exercises */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">
                  Recomendado antes de:
                </span>
                <div className="flex flex-wrap gap-1">
                  {protocol.recommendedFor.map((rec, rI) => (
                    <span
                      key={rI}
                      className="px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 text-[10px] border border-zinc-800 font-semibold"
                    >
                      {rec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Steps List */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-bold text-red-400 uppercase font-mono block">
                  PASSO A PASSO DA ROTINA:
                </span>
                {protocol.steps.map((step, sI) => (
                  <div key={sI} className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-white font-mono">
                      <span>
                        {sI + 1}. {step.name}
                      </span>
                      <span className="text-red-400 text-[10px]">{step.duration}</span>
                    </div>
                    <p className="text-xs text-zinc-400">{step.instruction}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Card Download Link */}
            <div className="pt-3 border-t border-zinc-800/80">
              <a
                href={PDF_MOBILITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-red-950/40 border border-zinc-800 hover:border-red-800/60 text-zinc-300 hover:text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <FileText className="w-3.5 h-3.5 text-red-500" />
                <span>Ver no PDF do Guia</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
