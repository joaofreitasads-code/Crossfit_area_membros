import React, { useState } from 'react';
import { Search, Bell, Menu, User, ShieldCheck, CheckCircle2, Star, Sparkles, X } from 'lucide-react';

interface HeaderProps {
  onOpenMobileSidebar: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectAccount: () => void;
  onSelectExercise: (id: string) => void;
  exercises: Array<{ id: string; title: string; translation: string; category: string }>;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenMobileSidebar,
  searchQuery,
  onSearchChange,
  onSelectAccount,
  onSelectExercise,
  exercises
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const filtered = searchQuery.trim()
    ? exercises.filter(
        (ex) =>
          ex.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ex.translation.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ex.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <header className="sticky top-0 z-30 bg-[#0c0c0e]/95 backdrop-blur-md border-b border-zinc-800/80 px-4 lg:px-8 py-3 transition-all">
      <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
        {/* Left Mobile Menu Toggle & Brand Title for Mobile */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileSidebar}
            className="lg:hidden p-2 text-zinc-300 hover:text-white bg-zinc-900 rounded-xl border border-zinc-800 focus:outline-none"
            aria-label="Abrir menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="lg:hidden flex items-center gap-2">
            <span className="font-extrabold text-sm text-white font-mono uppercase tracking-wider">
              MAPA CROSSFIT
            </span>
            <span className="text-xs font-bold text-red-500">VISUAL</span>
          </div>
        </div>

        {/* Center Global Search Field */}
        <div className="relative flex-1 max-w-2xl">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-zinc-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setShowSearchResults(true);
              }}
              onFocus={() => setShowSearchResults(true)}
              placeholder="Pesquisar exercício, movimento ou conteúdo (ex: Deadlift, Snatch, Squat...)"
              className="w-full bg-zinc-900/90 text-zinc-100 text-xs sm:text-sm placeholder-zinc-500 pl-10 pr-10 py-2.5 rounded-xl border border-zinc-800 focus:border-red-500 focus:bg-zinc-950 focus:outline-none transition-all duration-200"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  onSearchChange('');
                  setShowSearchResults(false);
                }}
                className="absolute right-3 p-1 text-zinc-500 hover:text-zinc-300"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Instant Search Dropdown */}
          {showSearchResults && searchQuery.trim().length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[#141417] border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-50 max-h-96 overflow-y-auto custom-scrollbar">
              <div className="px-4 py-2.5 bg-zinc-900/80 border-b border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
                <span>Resultados da busca ({filtered.length})</span>
                <span className="text-[10px] text-zinc-500">Pressione ESC para fechar</span>
              </div>

              {filtered.length > 0 ? (
                <div className="p-2 space-y-1">
                  {filtered.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onSelectExercise(item.id);
                        setShowSearchResults(false);
                        onSearchChange('');
                      }}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-zinc-800/80 transition-colors text-left group"
                    >
                      <div>
                        <div className="font-bold text-sm text-white group-hover:text-red-400 transition-colors">
                          {item.title}
                        </div>
                        <div className="text-xs text-zinc-400">{item.translation}</div>
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-1 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">
                        {item.category}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-zinc-500 text-xs">
                  Nenhum movimento encontrado para "{searchQuery}". Tente buscar em inglês (ex: Snatch, Squat, Push).
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Notification & Profile Controls */}
        <div className="flex items-center gap-3">
          {/* Notifications Popover Toggle */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-xl border border-zinc-800 relative transition-colors"
              title="Notificações da Plataforma"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-[#161619] border border-zinc-800 rounded-2xl shadow-2xl p-4 z-50 text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                  <span className="font-bold text-white text-sm">Notificações Recentes</span>
                  <span className="text-[10px] bg-red-950 text-red-400 px-2 py-0.5 rounded border border-red-800">
                    2 Novas
                  </span>
                </div>
                <div className="space-y-3 mt-3">
                  <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
                    <p className="font-semibold text-zinc-200">🎉 Bem-vindo ao Acesso Completo!</p>
                    <p className="text-zinc-400 mt-1 text-[11px]">
                      Sua conta possui acesso ilimitado aos 100 movimentos e 8 bônus exclusivos.
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
                    <p className="font-semibold text-zinc-200">⭐ Bônus Liberados</p>
                    <p className="text-zinc-400 mt-1 text-[11px]">
                      Acesse a aba Bônus para visualizar todos os guias e materiais exclusivos.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Badge */}
          <button
            onClick={onSelectAccount}
            className="flex items-center gap-2.5 p-1.5 pl-3 pr-2 bg-gradient-to-r from-zinc-900 to-zinc-900/80 hover:from-zinc-800 hover:to-zinc-800 rounded-xl border border-zinc-800 transition-all text-left group"
          >
            <div className="hidden sm:block text-right">
              <div className="text-xs font-bold text-white group-hover:text-red-400 transition-colors">
                Atleta VIP
              </div>
              <div className="flex items-center justify-end gap-1 text-[10px] text-emerald-400 font-medium">
                <CheckCircle2 className="w-3 h-3" />
                <span>ACESSO COMPLETO</span>
              </div>
            </div>

            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-600 to-red-800 border border-red-400/50 flex items-center justify-center text-white font-bold text-xs shadow-md">
                CF
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#0c0c0e]" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
