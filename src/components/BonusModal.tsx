import React, { useState } from 'react';
import { X, Download, BookOpen, CheckCircle2, ShieldCheck, FileText, Sparkles } from 'lucide-react';
import { BonusMaterial } from '../types';
import { WatermarkBadge } from './WatermarkBadge';
import { SmartImage } from './SmartImage';
import { getOptimizedImageUrl } from '../utils/imageOptimizer';

interface BonusModalProps {
  bonus: BonusMaterial | null;
  onClose: () => void;
}

export const BonusModal: React.FC<BonusModalProps> = ({ bonus, onClose }) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!bonus) return null;

  const targetPdfUrl = bonus.pdfUrl || 'https://drive.google.com/file/d/1jfSHz2nskJF4Sn6a17OT9O2V-vAJv_9M/view?usp=sharing';

  const handleDownload = () => {
    setDownloaded(true);
    window.open(targetPdfUrl, '_blank', 'noopener,noreferrer');
    setTimeout(() => {
      setDownloaded(false);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-[#141417] border border-zinc-800 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl space-y-0 my-auto animate-fadeIn relative">
        {/* Top Image Banner */}
        <div className="relative min-h-[220px] sm:min-h-[280px] bg-zinc-950 overflow-hidden flex items-center justify-center p-4">
          <img
            src={getOptimizedImageUrl(bonus.imageUrl, 'thumbnail')}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-25 scale-110 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141417] via-black/40 to-black/30 pointer-events-none" />
          
          <SmartImage
            src={bonus.imageUrl}
            alt={bonus.title}
            size="medium"
            priority={true}
            containerClassName="relative z-10 max-h-[240px] sm:max-h-[300px] w-auto h-auto flex items-center justify-center"
            className="relative z-10 max-h-[240px] sm:max-h-[300px] w-auto h-auto object-contain rounded-xl shadow-2xl"
          />
          <WatermarkBadge size="md" position="top-left" className="top-4 left-4" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/80 text-zinc-300 hover:text-white hover:bg-red-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 z-20">
            <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-md bg-red-600 text-white uppercase tracking-wider mb-2 inline-block">
              {bonus.badge}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white font-mono uppercase tracking-tight drop-shadow-md">
              {bonus.title}
            </h2>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-zinc-900 p-3.5 rounded-2xl border border-zinc-800">
            <div className="flex items-center gap-2 text-zinc-300 font-semibold">
              <FileText className="w-4 h-4 text-red-500" />
              <span>Formato: {bonus.downloadFormat}</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-300 font-semibold">
              <BookOpen className="w-4 h-4 text-amber-500" />
              <span>Tamanho: {bonus.pagesOrDuration}</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Acesso Gratuito Incluso</span>
            </div>
          </div>

          <p className="text-sm text-zinc-300 leading-relaxed">{bonus.description}</p>

          {/* Content Modules Preview */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">
              CONTEÚDO DO MATERIAL COMPLEMENTAR
            </h3>

            <div className="space-y-3">
              {bonus.contentModules.map((mod, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-[#18181c] border border-zinc-800/80 space-y-2">
                  <h4 className="font-bold text-white text-sm font-mono flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-red-950 text-red-400 text-xs flex items-center justify-center font-bold">
                      {idx + 1}
                    </span>
                    <span>{mod.title}</span>
                  </h4>
                  <p className="text-xs text-zinc-400">{mod.summary}</p>
                  <ul className="space-y-1 pt-1">
                    {mod.bullets.map((b, bi) => (
                      <li key={bi} className="text-xs text-zinc-300 flex items-start gap-2">
                        <span className="text-red-500 font-bold">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Action Download / Reader Button */}
          <div className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-zinc-500 font-medium text-center sm:text-left">
              O material será aberto no leitor digital da área de membros.
            </div>

            <button
              onClick={handleDownload}
              className={`w-full sm:w-auto px-6 py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg ${
                downloaded
                  ? 'bg-emerald-600 text-white shadow-emerald-950/50'
                  : 'bg-red-600 hover:bg-red-500 text-white shadow-red-950/50'
              }`}
            >
              {downloaded ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Material Carregado com Sucesso!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Baixar / Abrir {bonus.downloadFormat}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
