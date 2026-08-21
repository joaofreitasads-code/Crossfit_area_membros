import React from 'react';
import { Gift, BookOpen, Download, FileText, ArrowRight, ShieldCheck, ExternalLink } from 'lucide-react';
import { BonusMaterial } from '../types';
import { WatermarkBadge } from './WatermarkBadge';
import { SmartImage } from './SmartImage';

interface BonusViewProps {
  bonuses: BonusMaterial[];
  onOpenBonusModal: (bonus: BonusMaterial) => void;
}

export const BonusView: React.FC<BonusViewProps> = ({ bonuses, onOpenBonusModal }) => {
  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#141417] border border-zinc-800 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-800/80 text-red-400 text-xs font-bold uppercase tracking-wider">
          <Gift className="w-3.5 h-3.5 text-red-400" />
          <span>MATERIAIS COMPLEMENTARES INCLUSOS</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-mono uppercase tracking-tight">
          BÔNUS EXCLUSIVOS
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
          Como aluno do Mapa CrossFit Visual, você tem acesso imediato a todos os guias práticos, planilhas de progressão de carga e mapas de biomecânica sem nenhum custo adicional.
        </p>
      </div>

      {/* Bonus Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bonuses.map((bonus) => (
          <div
            key={bonus.id}
            onClick={() => onOpenBonusModal(bonus)}
            className="group p-5 rounded-3xl bg-[#161619] border border-zinc-800/80 hover:border-red-900/80 transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-xl hover:shadow-2xl hover:shadow-red-950/20"
          >
            <div className="space-y-4">
              {/* Cover Image */}
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-900 relative">
                <SmartImage
                  src={bonus.imageUrl}
                  alt={bonus.title}
                  size="medium"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                <span className="absolute top-3 left-3 z-10 text-[10px] font-extrabold px-2.5 py-1 rounded-lg bg-red-600 text-white uppercase tracking-wider shadow-md">
                  {bonus.badge}
                </span>

                <WatermarkBadge size="md" position="bottom-right" />
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 className="font-mono font-extrabold text-white text-base leading-snug group-hover:text-red-400 transition-colors">
                  {bonus.title}
                </h3>
                <p className="text-xs text-red-400 font-semibold mt-1">{bonus.subtitle}</p>
                <p className="text-xs text-zinc-400 mt-2 line-clamp-3 leading-relaxed">{bonus.description}</p>
              </div>
            </div>

            {/* Bottom Action Footer */}
            <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Liberação Imediata</span>
              </span>

              {bonus.pdfUrl ? (
                <a
                  href={bonus.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-red-950/50 transition-all hover:scale-105"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Abrir no Drive</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>
              ) : (
                <button className="px-4 py-2 rounded-xl bg-red-600 group-hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-red-950/50">
                  <span>Acessar Material</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

