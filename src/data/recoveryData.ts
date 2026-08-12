import { RecoveryProtocol } from '../types';

export const RECOVERY_PROTOCOLS: RecoveryProtocol[] = [
  {
    id: 'rec_cooldown',
    title: 'Protocolo de Desaceleração Imediata Pós-WOD',
    type: 'Desaceleração',
    timeframe: '0-30 min pós-WOD',
    actionableSteps: [
      'Não deite abruptamente no chão após o WOD; mantenha-se em pé ou caminhando suavemente por 3 a 5 minutos.',
      'Inicie a respiração parassimpática no formato Box Breathing: inspire 4s, segure 4s, expire 4s, segure 4s (por 3 minutos).',
      'Realize um alongamento estático passivo leve sem dor aguda mantendo cada posição por 45 a 60 segundos.'
    ],
    benefits: [
      'Remoção acelerada de metabólitos séricos e redução do lactato',
      'Transição rápida do sistema simpático (estresse) para o parassimpático (recuperação)',
      'Prevenção de tonturas e queda brusca da pressão arterial'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'rec_hydration',
    title: 'Hidratação & Reposição de Eletrólitos',
    type: 'Hidratação',
    timeframe: '0-30 min pós-WOD',
    actionableSteps: [
      'Beba entre 500ml e 750ml de água nos primeiros 45 minutos pós-treino.',
      'Adicione uma pitada de sal marinho (sódio) e suco de limão ou sachê de eletrólitos (potássio e magnésio) na água.',
      'Pese-se antes e depois de WODs intensos em dias quentes: reponha 1.5L de fluido para cada 1kg de peso perdido em suor.'
    ],
    benefits: [
      'Prevenção de cãibras musculares e dores de cabeça pós-treino',
      'Restauração da volemia sanguínea e transporte eficiente de nutrientes',
      'Melhoria no estado de alerta e combate à fadiga pós-WOD'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'rec_sleep',
    title: 'Otimização do Sono Anabólico e Descanso',
    type: 'Sono & Descanso',
    timeframe: 'Noite/Sono',
    actionableSteps: [
      'Garanta entre 7.5 e 9 horas de sono em quarto totalmente escuro e com temperatura amena (~19°C a 21°C).',
      'Desconecte-se de telas e luz azul 60 minutos antes de deitar.',
      'Considere o uso de magnésio glicinato e banho morno para relaxamento neuromuscular profundo.'
    ],
    benefits: [
      'Pico natural de liberação do Hormônio do Crescimento (GH)',
      'Consolidação da memória motora e aprendizado técnico dos movimentos',
      'Regeneração dos tecidos conjuntivos, tendões e miofibrilas'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'rec_active_rest',
    title: 'Atividades de Rest Day e Mobilidade Ativa',
    type: 'Mobilidade Leve',
    timeframe: 'Dia de Descanso',
    actionableSteps: [
      'Pratique 30 a 45 minutos de caminhada ao ar livre, natação leve ou pedalada recreativa (frequência cardíaca abaixo de 110 bpm).',
      'Sessão de soltura com Foam Roller e liberação miofascial suave nos pontos de gatilho (trigger points).',
      'Banho contraste (quente/frio) ou sauna com imersão controlada.'
    ],
    benefits: [
      'Promove circulação sanguínea sem causar estresse microestrutural adicional',
      'Reduz a rigidez articular típica do segundo dia pós-treino (DMIT)',
      'Manutenção da saúde mental e motivação para os próximos treinos'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop'
  }
];
