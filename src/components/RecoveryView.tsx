import React from 'react';
import { Activity, ShieldCheck, Clock, ExternalLink, FileText } from 'lucide-react';
import { RECOVERY_PROTOCOLS } from '../data/recoveryData';
import { WatermarkBadge } from './WatermarkBadge';
import { SmartImage } from './SmartImage';

const DRIVE_RECOVERY_PDF_URL = 'https://drive.google.com/file/d/1Lw5CgMTrXRFstPOOjv7PoZguBwwFMSrU/view?usp=sharing';

export const RecoveryView: React.FC = () => {
  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#141417] border border-zinc-800 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-800/80 text-red-400 text-xs font-bold uppercase tracking-wider">
          <Activity className="w-3.5 h-3.5 text-red-400" />
          <span>REGENERAÇÃO REGENERATIVA PÓS-TREINO</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-black text-white font-mono uppercase tracking-tight">
              RECUPERAÇÃO PÓS-WOD
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              Estratégias de desaceleração, hidratação com eletrólitos, sono anabólico e dias de descanso ativo para restaurar seu corpo após sessões intensas.
            </p>
          </div>

          <a
            href={DRIVE_RECOVERY_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 active:scale-95 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all shadow-xl shadow-red-950/60 border border-red-400/30 shrink-0 self-start lg:self-center"
          >
            <FileText className="w-4 h-4" />
            <span>ABRIR GUIA DE RECUPERAÇÃO EM PDF</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>
      </div>

      {/* Grid of Recovery Protocols */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {RECOVERY_PROTOCOLS.map((rec) => (
          <div
            key={rec.id}
            className="p-6 rounded-3xl bg-[#161619] border border-zinc-800/80 space-y-5 hover:border-red-900/60 transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-900 relative">
                <SmartImage
                  src={rec.imageUrl}
                  alt={rec.title}
                  size="medium"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <WatermarkBadge size="sm" position="bottom-left" />
                <span className="absolute top-3 left-3 z-10 text-[10px] font-extrabold px-2.5 py-1 rounded-lg bg-red-600 text-white uppercase tracking-wider">
                  {rec.type}
                </span>
                <span className="absolute bottom-3 right-3 z-10 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-black/80 text-zinc-200 border border-white/10 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-red-400" />
                  <span>{rec.timeframe}</span>
                </span>
              </div>

              <h2 className="text-lg font-black text-white font-mono uppercase leading-snug">
                {rec.title}
              </h2>

              {/* Actionable Steps */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-red-400 uppercase font-mono block">
                  AÇÕES PRÁTICAS:
                </span>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {rec.actionableSteps.map((step, sI) => (
                    <li key={sI} className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-red-950 text-red-400 font-mono font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {sI + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits Box */}
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 space-y-2">
                <span className="text-xs font-bold text-emerald-400 uppercase font-mono block flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Benefícios para a Performance:</span>
                </span>
                <ul className="space-y-1 text-xs text-zinc-300">
                  {rec.benefits.map((b, bI) => (
                    <li key={bI} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{b}</span>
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
