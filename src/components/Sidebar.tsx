import React from 'react';
import {
  LayoutDashboard,
  Dumbbell,
  Flame,
  Star,
  Clock,
  BookOpen,
  Target,
  Brain,
  Bone,
  Zap,
  Activity,
  Apple,
  Gift,
  User,
  X,
  ChevronRight,
  Award
} from 'lucide-react';
import { NavigationSection } from '../types';

interface SidebarProps {
  currentSection: NavigationSection;
  onSelectSection: (section: NavigationSection) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  favoriteCount: number;
  completedCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentSection,
  onSelectSection,
  isOpenMobile,
  onCloseMobile,
  favoriteCount,
  completedCount
}) => {
  const menuItems = [
    { id: 'dashboard' as NavigationSection, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'all_movements' as NavigationSection, label: 'Todos os Movimentos', icon: Dumbbell, badge: '100' },
    { id: 'most_used' as NavigationSection, label: 'Mais Utilizados', icon: Flame },
    { id: 'favorites' as NavigationSection, label: 'Favoritos', icon: Star, count: favoriteCount },
    { id: 'recently_viewed' as NavigationSection, label: 'Vistos Recentemente', icon: Clock },
    { id: 'library' as NavigationSection, label: 'Biblioteca Visual', icon: BookOpen },
    { id: 'progressions' as NavigationSection, label: 'Progressões', icon: Target },
    { id: 'biomechanics' as NavigationSection, label: 'Biomecânica', icon: Brain, badge: 'PDF' },
    { id: 'posture' as NavigationSection, label: 'Postura e Compensações', icon: Bone },
    { id: 'mobility' as NavigationSection, label: 'Aquecimento e Mobilidade', icon: Zap },
    { id: 'recovery' as NavigationSection, label: 'Recuperação Pós-WOD', icon: Activity, badge: 'PDF' },
    { id: 'nutrition' as NavigationSection, label: 'Curso Marmita Fitness', icon: Apple },
    { id: 'bonuses' as NavigationSection, label: 'Bônus Exclusivos', icon: Gift, badge: '8 Materiais' },
    { id: 'account' as NavigationSection, label: 'Minha Conta', icon: User },
  ];

  const handleNavClick = (section: NavigationSection) => {
    onSelectSection(section);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-72 bg-[#121214] border-r border-zinc-800/80 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Header Logo */}
        <div className="p-6 border-b border-zinc-800/80 flex items-center justify-between bg-[#0a0a0c]">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center shadow-lg shadow-red-900/30 text-white font-bold text-xl border border-red-500/30">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-extrabold tracking-wider text-base text-white uppercase leading-tight font-mono">
                MAPA CROSSFIT
              </h1>
              <span className="text-xs font-semibold text-red-500 uppercase tracking-widest block">
                VISUAL
              </span>
            </div>
          </div>
          <button
            onClick={onCloseMobile}
            className="lg:hidden text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Exclusive Status Tag */}
        <div className="px-5 py-3 bg-red-950/20 border-b border-red-900/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-zinc-300">Área de Membros</span>
          </div>
          <span className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full bg-red-600/30 text-red-400 border border-red-500/30 uppercase">
            VIP
          </span>
        </div>

        {/* Scrollable Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1 custom-scrollbar">
          <div className="px-3 pb-2">
            <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider font-mono">
              Navegação Exclusiva
            </p>
          </div>

          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group ${
                  isActive
                    ? 'bg-red-600 text-white font-semibold shadow-md shadow-red-950/50 border border-red-500/40'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                      isActive ? 'text-white' : 'text-zinc-400 group-hover:text-red-400'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {item.badge && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {item.count !== undefined && item.count > 0 && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                        isActive ? 'bg-white/20 text-white' : 'bg-red-900/50 text-red-300 border border-red-800/50'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                  <ChevronRight
                    className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ${
                      isActive ? 'opacity-100 text-white' : 'text-zinc-500'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom User Progress Mini-Widget */}
        <div className="p-4 m-3 rounded-2xl bg-gradient-to-b from-zinc-900 to-zinc-950 border border-zinc-800/80">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-zinc-400 font-medium">Seu Progresso Técnico</span>
            <span className="text-red-400 font-bold font-mono">{completedCount}/100</span>
          </div>
          <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-red-600 to-red-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, Math.max(5, (completedCount / 100) * 100))}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-500">
            <span>Estudo em dia</span>
            <button
              onClick={() => handleNavClick('progressions')}
              className="text-red-400 hover:text-red-300 font-semibold underline underline-offset-2"
            >
              Ver Detalhes
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
