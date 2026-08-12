import React, { useState } from 'react';
import { User, ShieldCheck, CheckCircle2, Award, Mail, Key, Bell, Moon } from 'lucide-react';

interface AccountViewProps {
  completedCount: number;
  favoriteCount: number;
}

export const AccountView: React.FC<AccountViewProps> = ({ completedCount, favoriteCount }) => {
  const [userName, setUserName] = useState('Atleta VIP');
  const [userEmail, setUserEmail] = useState('aluno@mapacrossfitvisual.com.br');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-16 max-w-4xl mx-auto">
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#141417] border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-red-800 border-2 border-red-400/50 flex items-center justify-center text-white font-black text-2xl font-mono shadow-xl shadow-red-950/50">
            CF
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-white font-mono uppercase">
                {userName}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold text-[10px] uppercase">
                ATIVO
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">{userEmail}</p>
            <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold mt-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Acesso Completo Vitalício Ativo</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-center flex-1 sm:flex-none">
            <span className="text-lg font-black text-red-500 font-mono block">{completedCount}</span>
            <span className="text-[10px] text-zinc-400 uppercase font-bold">Concluídos</span>
          </div>

          <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-center flex-1 sm:flex-none">
            <span className="text-lg font-black text-amber-500 font-mono block">{favoriteCount}</span>
            <span className="text-[10px] text-zinc-400 uppercase font-bold">Favoritos</span>
          </div>
        </div>
      </div>

      {/* Account Settings Form */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#161619] border border-zinc-800 space-y-6">
        <h2 className="text-lg font-black text-white font-mono uppercase tracking-tight flex items-center gap-2">
          <User className="w-5 h-5 text-red-500" />
          <span>DADOS DA CONTA DE MEMBRO</span>
        </h2>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-400 uppercase">Seu Nome / Apelido</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full bg-zinc-900 text-white text-xs sm:text-sm px-4 py-3 rounded-xl border border-zinc-800 focus:border-red-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-400 uppercase">E-mail Cadastrado</label>
              <input
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="w-full bg-zinc-900 text-white text-xs sm:text-sm px-4 py-3 rounded-xl border border-zinc-800 focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            {savedSuccess ? (
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Dados atualizados com sucesso!</span>
              </span>
            ) : (
              <span className="text-xs text-zinc-500">Sua assinatura está ativa e sincronizada.</span>
            )}

            <button
              type="submit"
              className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all"
            >
              Salvar Alterações
            </button>
          </div>
        </form>
      </div>

      {/* Subscription Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-red-950/30 via-[#161619] to-zinc-900 border border-red-900/40 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-red-500" />
            <h3 className="font-extrabold text-white text-base font-mono uppercase">PLANO DE MEMBRO ATIVO</h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 font-bold text-xs border border-emerald-800">
            Acesso Ilimitado
          </span>
        </div>

        <p className="text-xs text-zinc-300 leading-relaxed">
          Você adquiriu o pacote oficial **MAPA CROSSFIT VISUAL**. Sua licença contempla atualização permanente da biblioteca de 100 movimentos e acesso irrestrito aos 8 bônus exclusivos.
        </p>
      </div>
    </div>
  );
};
