import React from 'react';

interface WatermarkBadgeProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'center' | 'inline';
}

export const WatermarkBadge: React.FC<WatermarkBadgeProps> = ({
  size = 'md',
  className = '',
  position = 'bottom-right',
}) => {
  const positionClasses = {
    'bottom-right': 'absolute bottom-2.5 right-2.5 z-20',
    'bottom-left': 'absolute bottom-2.5 left-2.5 z-20',
    'top-right': 'absolute top-2.5 right-2.5 z-20',
    'top-left': 'absolute top-2.5 left-2.5 z-20',
    'center': 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20',
    'inline': 'relative z-10',
  }[position];

  if (size === 'xs') {
    return (
      <div className={`${positionClasses} ${className} pointer-events-none select-none`}>
        <div className="w-9 h-9 rounded-full bg-black/85 backdrop-blur-md border border-red-500/60 shadow-lg flex flex-col items-center justify-center p-0.5 ring-1 ring-white/20">
          <div className="w-1 h-1 rounded-full bg-red-500 mb-0.5" />
          <span className="text-[6.5px] font-black text-white font-mono leading-none tracking-tight">CROSSFIT</span>
          <span className="text-[5.5px] font-black text-red-400 font-mono leading-tight tracking-widest">VISUAL</span>
        </div>
      </div>
    );
  }

  if (size === 'sm') {
    return (
      <div className={`${positionClasses} ${className} pointer-events-none select-none`}>
        <div className="w-11 h-11 rounded-full bg-black/85 backdrop-blur-md border border-red-500/60 shadow-xl flex flex-col items-center justify-center p-1 ring-1 ring-white/20">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 mb-0.5 shadow-sm shadow-red-500/80" />
          <span className="text-[7.5px] font-black text-white font-mono leading-none tracking-tight">CROSSFIT</span>
          <span className="text-[6.5px] font-black text-red-400 font-mono leading-tight tracking-widest">VISUAL</span>
        </div>
      </div>
    );
  }

  if (size === 'lg') {
    return (
      <div className={`${positionClasses} ${className} pointer-events-none select-none`}>
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/85 backdrop-blur-lg border-2 border-red-500/70 shadow-2xl flex flex-col items-center justify-center p-2 ring-2 ring-white/20">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 mb-1 shadow-md shadow-red-500/90 animate-pulse" />
          <span className="text-[9.5px] sm:text-[11px] font-black text-white font-mono leading-none tracking-wider">CROSSFIT</span>
          <span className="text-[8.5px] sm:text-[10px] font-black text-red-400 font-mono leading-tight tracking-widest">VISUAL</span>
          <span className="text-[6px] sm:text-[7px] text-zinc-400 font-mono uppercase tracking-widest mt-0.5">OFICIAL</span>
        </div>
      </div>
    );
  }

  if (size === 'xl') {
    return (
      <div className={`${positionClasses} ${className} pointer-events-none select-none`}>
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-black/85 backdrop-blur-xl border-2 border-red-500/80 shadow-2xl flex flex-col items-center justify-center p-3 ring-4 ring-black/40">
          <div className="w-3.5 h-3.5 rounded-full bg-red-500 mb-1.5 shadow-lg shadow-red-500" />
          <span className="text-xs sm:text-sm font-black text-white font-mono leading-none tracking-wider">CROSSFIT</span>
          <span className="text-[10px] sm:text-xs font-black text-red-400 font-mono leading-tight tracking-widest">VISUAL</span>
          <span className="text-[7.5px] text-zinc-400 font-mono uppercase tracking-widest mt-1">MAPA OFICIAL</span>
        </div>
      </div>
    );
  }

  // Default: 'md'
  return (
    <div className={`${positionClasses} ${className} pointer-events-none select-none`}>
      <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-black/85 backdrop-blur-md border-2 border-red-500/70 shadow-xl flex flex-col items-center justify-center p-1.5 ring-1 ring-white/25">
        <div className="w-2 h-2 rounded-full bg-red-500 mb-0.5 shadow-sm shadow-red-500/80" />
        <span className="text-[8px] sm:text-[9px] font-black text-white font-mono leading-none tracking-tight">CROSSFIT</span>
        <span className="text-[7px] sm:text-[8px] font-black text-red-400 font-mono leading-tight tracking-widest">VISUAL</span>
      </div>
    </div>
  );
};
