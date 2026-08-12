import { BiomechanicsTopic } from '../types';

export const BIOMECHANICS_TOPICS: BiomechanicsTopic[] = [
  {
    id: 'bio_squats',
    category: 'Agachamentos',
    title: 'Análise Biomecânica dos Agachamentos (Back, Front e Overhead)',
    description: 'Estudo do torque articular no joelho e quadril de acordo com o posicionamento da barra e inclinação do tronco.',
    keyForces: ['Força de Compressão Patelofemoral', 'Torque de Extensão de Quadril', 'Cisalhamento Lombar L5-S1'],
    jointAngles: ['Flexão de Joelho: ~120° a 130°', 'Dorsiflexão de Tornozelo: 20° a 35°', 'Inclinação de Tronco: 30° a 60° dependendo do tipo'],
    efficiencyTips: [
      'Quanto mais ereto o tronco (Front/OHS), menor o torque na lombar e maior o braço de alavanca no joelho (quadríceps).',
      'No Back Squat Low Bar, o braço de alavanca no quadril é maior, engajando mais posterior de coxa e glúteo.',
      'A profundidade do agachamento deve respeitar a mobilidade sem permitir a perda da neutralidade pélvica.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bio_deadlift',
    category: 'Levantamentos de Força',
    title: 'Alavancas e Vetores de Força no Deadlift',
    description: 'Como a distância entre o centro de massa da barra e a articulação coxofemoral determina o braço de momento da lombar.',
    keyForces: ['Tensão Tora colombar', 'Força de Tração nos Isquiostibiais', 'Força Normal no Solo'],
    jointAngles: ['Ângulo de Joelho no Início: 100° a 110°', 'Ângulo de Quadril: 60° a 70°', 'Braços Verticais a 90° com a Barra'],
    efficiencyTips: [
      'Manter a barra colada nas canelas reduz o braço de momento sobre a coluna L5-S1 pela metade.',
      'A pré-ativação dos latíssimos estabiliza a cintura escapular e evita que a barra se afaste.',
      'A extensão de quadril deve ser sincronizada com a dos joelhos para evitar o aumento desnecessário da carga lombar.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bio_lpo',
    category: 'Movimentos Olímpicos',
    title: 'A Física da Tripla Extensão e Ponto de Contato no LPO',
    description: 'Compreensão do impulso, momento linear e velocidade de entrada abaixo da carga no Snatch e Clean.',
    keyForces: ['Aceleração Vertical Máxima', 'Força de Reação do Solo', 'Momento Angular de Encaixe'],
    jointAngles: ['Extensão Completa de Tornozelo, Joelho e Quadril a 180°', 'Ângulo de Puxada na Bacia'],
    efficiencyTips: [
      'A barra ganha aceleração contínua do chão até o segundo puxão, onde ocorre a máxima produção de potência.',
      'O contato da barra na bacia deve ser uma extensão em arco ascendente e nunca uma pancada para a frente.',
      'A velocidade com que o atleta se projeta abaixo da barra é mais crucial que a altura que a barra atinge.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bio_gymnastics',
    category: 'Movimentos Ginásticos',
    title: 'Cadeia de Momento e Transferência do Kip em Suspensão',
    description: 'Como a alternância de Hollow e Arch (Arco e Canoa) gera energia cinética para puxadas e giros no ar.',
    keyForces: ['Força Centripeta na Barra', 'Energia Elástica do Core', 'Momento de Inércia das Pernas'],
    jointAngles: ['Hollow Hold: Flexão de Tronco ~15°, Joelhos Estendidos', 'Arch Hold: Extensão Hiperextendida de Quadril ~20°'],
    efficiencyTips: [
      'O Kip perfeito vem da oscilação coordenada dos ombros e quadril, mantendo o corpo tenso como um chicote.',
      'Evite quebrar a linha do corpo dobrando joelhos no meio do balanço, pois isso dissipa a energia cinética.',
      'A transição para o topo do Pull-Up ou Muscle-Up é um redirecionamento do momento horizontal para a vertical.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bio_pushing',
    category: 'Movimentos de Empurrar',
    title: 'Estabilidade Escapular e Ritmo Escapulotorácico no Push Press e HSPU',
    description: 'Interação entre serrátil anterior, trapézio e deltoides na elevação do braço acima da cabeça.',
    keyForces: ['Força de Compressão Subacromial', 'Torque de Extensão do Cotovelo'],
    jointAngles: ['Elevação de Ombro: 180° Overhead', 'Flexão de Cotovelo na Carga: 90°'],
    efficiencyTips: [
      'As escápulas devem realizar rotação superior e elevação para abrir espaço no espaço subacromial.',
      'O bloqueio ativo com "axilas para a frente" reduz o risco de impacto nos tendões do manguito rotador.',
      'Em movimentos de empurrar na parede (HSPU), a cabeça deve formar a ponta de um triângulo com as mãos.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bio_pulling',
    category: 'Movimentos de Puxar',
    title: 'Cinemática do Remo, Rope Climb e Puxadas na Barra',
    description: 'Sincronia muscular e controle da rotação interna do ombro sob tração de alta intensidade.',
    keyForces: ['Força de Tração Dorsal', 'Compressão das Articulações Intervertebrais', 'Tensão no Antebraço'],
    jointAngles: ['Extensão de Braço a 180° no Início', 'Flexão de Cotovelo a 45° no Término'],
    efficiencyTips: [
      'A puxada deve ser iniciada com a depressão e retração das escápulas antes da flexão dos cotovelos.',
      'Puxar o coto em direção ao quadril (e não em direção aos ombros) ativa o latíssimo de forma mais eficiente.',
      'A força de pegada é diretamente correlacionada à ativação dos estabilizadores do ombro.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=800&auto=format&fit=crop'
  }
];
