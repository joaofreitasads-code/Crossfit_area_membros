import { BonusMaterial } from '../types';

export const BONUSES: BonusMaterial[] = [
  {
    id: 'bonus_1',
    title: 'Mapa Visual de Desvios Posturais e Compensações no CrossFit',
    subtitle: 'Identificação rápida de limitações e ajustes preventivos',
    description: 'Aprenda a identificar compensações comuns (como joelhos em valgo, curvatura lumbar e rotação interna de ombros) e entenda como elas interferem na execução técnica e na segurança.',
    badge: 'BÔNUS EXCLUSIVO',
    imageUrl: 'https://i.imgur.com/8X0zxap.png',
    pdfUrl: 'https://drive.google.com/file/d/1jfSHz2nskJF4Sn6a17OT9O2V-vAJv_9M/view?usp=sharing',
    pagesOrDuration: '48 Páginas Ilustradas',
    downloadFormat: 'PDF High-Res',
    contentModules: [
      {
        title: 'Módulo 1: Avaliação Postural Dinâmica',
        summary: 'Como ler o corpo do atleta nos movimentos fundamentais sem equipamentos complexos.',
        bullets: ['Checklist visual de alinhamento cabeça-coluna-pelve', 'Análise frontal e lateral no Overhead Squat test', 'Padrões de disfunção do tornozelo ao ombro']
      },
      {
        title: 'Módulo 2: As 7 Principais Compensações',
        summary: 'Mapeamento minucioso dos desvios mais recorrentes em boxes de CrossFit.',
        bullets: ['Valgo Dinâmico de Joelho', 'Retroversão Pélvica ("Butt Wink")', 'Projeção Anterior de Ombros', 'Perda de Rigidez do Core']
      },
      {
        title: 'Módulo 3: Protocolos de Correção Imediata',
        summary: 'Ações práticas antes e durante o treino para minimizar riscos.',
        bullets: ['Ativação seletiva de glúteo médio com miniband', 'Técnicas de liberação miofascial específica', 'Mobilização articular direcionada por movimento']
      }
    ]
  },
  {
    id: 'bonus_2',
    title: 'Plano de Progressão de Carga — 8 Semanas',
    subtitle: 'Periodização ondulatória para ganhos sólidos de força',
    description: 'Programa estruturado para acompanhar a evolução gradual das cargas nos levantamentos de força e olímpicos, prevenindo platôs de rendimento e overtraining.',
    badge: 'BÔNUS EXCLUSIVO',
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    pdfUrl: 'https://drive.google.com/file/d/1gJl0vXbjpMZKUH9AV7oqBsY8OtWqMZef/view?usp=sharing',
    pagesOrDuration: 'Planilha & Guia de 8 Semanas',
    downloadFormat: 'PDF High-Res',
    contentModules: [
      {
        title: 'Fase 1: Acumulação de Volume (Semanas 1-3)',
        summary: 'Construção de hipertrofia funcional e capacidade de trabalho com porcentagens de 65% a 75% da 1RM.',
        bullets: ['Volume controlado em Back Squat, Deadlift e Strict Press', 'Trabalho acessório focado em simetria muscular', 'Cálculo automatizado de RPE e carga de treino']
      },
      {
        title: 'Fase 2: Intensificação de Força (Semanas 4-6)',
        summary: 'Transição para porcentagens de 80% a 90% com redução de repetições e aumento do descanso intra-série.',
        bullets: ['Clusters e repetições pausadas nos movimentos olímpicos', 'Trabalho metabólico sem interferência na força máxima', 'Monitoramento da variabilidade da frequência cardíaca']
      },
      {
        title: 'Fase 3: Polimento e Teste de 1RM (Semanas 7-8)',
        summary: 'Deload estratégico seguido de semana de supercompensação e quebra de recordes pessoais (PRs).',
        bullets: ['Protocolo de taper de volume (-40%)', 'Guia de aquecimento para dias de teste máximo', 'Estratégia mental para tentativas de carga máxima']
      }
    ]
  },
  {
    id: 'bonus_3',
    title: 'Guia de Substituições e Adaptações de Movimentos',
    subtitle: 'Escalonamento inteligente (Scaling) para todos os níveis',
    description: 'Alternativas e progressões para adaptar qualquer exercício do WOD de acordo com a mobilidade, força, lesões prévias ou nível técnico do praticante.',
    badge: 'GUIA PRÁTICO',
    imageUrl: 'https://i.imgur.com/qRBzgYA.png',
    pagesOrDuration: '62 Páginas de Referência',
    downloadFormat: 'PDF High-Res',
    contentModules: [
      {
        title: 'Princípios do Scaling Eficiente',
        summary: 'Como preservar o estímulo metabólico e neuromuscular pretendido pelo treino original.',
        bullets: ['Diferença entre adaptar por carga, volume ou movimento', 'Preservação da intenção do WOD (Sprint vs Grind)', 'Gestão de lesões sem parar de treinar']
      },
      {
        title: 'Matriz de Escalonamento Ginástico',
        summary: 'Ajustes para Muscle-Up, Handstand Push-Up, Toes-to-Bar e Pull-Up.',
        bullets: ['De Ring Muscle-Up até Low Ring Transitions', 'De HSPU na parede até Pike Push-Up inclinado na caixa', 'Opções de menor estresse nos ombros']
      },
      {
        title: 'Matriz de Escalonamento de Carga & LPO',
        summary: 'Substituições rápidas para Snatch, Clean, Thruster e Deadlift.',
        bullets: ['Uso de dumbbells e kettlebells para assimetrias', 'Adaptações para atletas com limitação de tornozelo', 'Versões com menor impacto em articulações']
      }
    ]
  },
  {
    id: 'bonus_4',
    title: 'CURSO MARMITA FITNESS - VÍDEO AULA',
    subtitle: 'Organização de refeições práticas e saudáveis para a semana',
    description: 'Curso completo em vídeo aulas passo a passo ensinando a preparar, embalar e conservar marmitas fitness saborosas para otimizar sua rotina de treinos e dieta com praticidade.',
    badge: 'VÍDEO AULA',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop',
    pdfUrl: 'https://drive.google.com/drive/folders/1U4pb4XlPrrBVO0UOE3bvxleNBggynt_S?usp=drive_link',
    pagesOrDuration: 'Módulo em Vídeo Aulas HD',
    downloadFormat: 'Vídeo Aula',
    contentModules: [
      {
        title: 'Módulo 1: Planejamento e Preparo das Refeições',
        summary: 'Aprenda a escolher os ingredientes e montar o cardápio da semana em poucas horas.',
        bullets: ['Organização da lista de compras e pré-preparo', 'Conservação e congelamento correto sem perder sabor', 'Combinações de macronutrientes para praticantes de atividade física']
      },
      {
        title: 'Módulo 2: Técnicas de Cozimento e Temperos',
        summary: 'Técnicas de cozinha para otimizar tempo e deixar a comida saborosa e nutritiva.',
        bullets: ['Preparo de proteínas suculentas (frango, carne e peixe)', 'Acompanhamentos saudáveis e funcionais', 'Molhos leves e temperos naturais sem conservantes']
      },
      {
        title: 'Módulo 3: Montagem e Acesso às Vídeo Aulas',
        summary: 'Acesse todo o conteúdo e aulas completas diretamente no Drive oficial do curso.',
        bullets: ['Divisão ideal de porções por objetivo (ganho/perda)', 'Escolha dos melhores recipientes adequados para aquecimento', 'Acesso direto ao Drive com todas as vídeo aulas e materiais']
      }
    ]
  },
  {
    id: 'bonus_5',
    title: 'Plano de Evolução nos Movimentos Ginásticos — 30 Dias',
    subtitle: 'Domínio de Pull-Up, T2B, Handstand e Muscle-Up',
    description: 'Rotina complementar diária de 10 a 15 minutos para desenvolver força estrita, flexibilidade e técnica necessária para destravar os movimentos ginásticos complexos.',
    badge: 'BÔNUS EXCLUSIVO',
    imageUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?q=80&w=800&auto=format&fit=crop',
    pdfUrl: 'https://drive.google.com/file/d/1JFM38p1lT4Y5SnemSwFpAC6yZNACZJor/view?usp=sharing',
    pagesOrDuration: 'Programa de 30 Dias Interativo',
    downloadFormat: 'Guia Interativo',
    contentModules: [
      {
        title: 'Semana 1-2: Posições Fundamentais & Core Rígido',
        summary: 'Sólida base de Hollow, Arch e controle escapular na barra.',
        bullets: ['Exercícios de Hollow Hold e Rock estritos', 'Scapular Pull-Ups e Active Hanging', 'Fortalecimento de punho e antebraço']
      },
      {
        title: 'Semana 3: Eficiência do Kip & Tração Explosiva',
        summary: 'Sincronização da cadeia anterior e posterior sob suspensão.',
        bullets: ['Desenvolvimento do beat swing ritmado', 'Hips-to-Bar e Chest-to-Bar drills', 'Pike Wall Walks para estabilidade invertida']
      },
      {
        title: 'Semana 4: Transições & Destrava dos Movimentos',
        summary: 'Montagem final dos elementos para repetições contínuas sem quebra.',
        bullets: ['Transição de Muscle-Up nas argolas e barra', 'Kipping HSPU ritmado na parede', 'Encadeamento de Toes-to-Bar']
      }
    ]
  },
  {
    id: 'bonus_6',
    title: 'Análise Biomecânica Completa de Levantamento Olímpico',
    subtitle: 'Vetor de forças, alavancas e trajetória de barra no Snatch e Clean',
    description: 'Estudo profundo e visual das fases dos levantamentos olímpicos, mostrando como a física e a anatomia trabalham juntas para mover grandes cargas com eficiência.',
    badge: 'MATERIAL COMPLEMENTAR',
    imageUrl: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=800&auto=format&fit=crop',
    pdfUrl: 'https://drive.google.com/file/d/1p-ZhzSnVoa9itL5-mDHII7ikZ4Fy0uN9/view?usp=sharing',
    pagesOrDuration: '52 Páginas com Diagramas',
    downloadFormat: 'PDF High-Res',
    contentModules: [
      {
        title: 'Trajetória Ideal da Barra (S-Curve)',
        summary: 'Como manter o centro de massa da barra e do atleta integrados.',
        bullets: ['Análise da primeira puxada e transição do joelho', 'Ponto de contato no quadril/virilha', 'Erros de projeção horizontal da barra']
      },
      {
        title: 'Ângulos Articulares & Ponto Potencial de Carga',
        summary: 'Aproveitamento das alavancas do fêmur e tíbia de acordo com biotipo.',
        bullets: ['Diferença de técnica para atletas com fêmur longo vs curto', 'Posição da cabeça e olhar no momento de explosão', 'Distribuição de pressão na sola do pé']
      }
    ]
  },
  {
    id: 'bonus_7',
    title: 'Protocolo Pós-WOD — Recuperação Inteligente',
    subtitle: 'Desaceleração, sono, mobilidade leve e regeneração muscular',
    description: 'Guia prático para otimizar os processos de regeneração pós-treino, reduzindo a dor muscular tardia (DMIT) e restaurando o sistema nervoso simpático.',
    badge: 'GUIA PRÁTICO',
    imageUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop',
    pdfUrl: 'https://drive.google.com/file/d/1Lw5CgMTrXRFstPOOjv7PoZguBwwFMSrU/view?usp=sharing',
    pagesOrDuration: '28 Páginas',
    downloadFormat: 'PDF High-Res',
    contentModules: [
      {
        title: 'Os 15 Minutos Imediatos Pós-WOD',
        summary: 'Como baixar a frequência cardíaca e sair do estado de luta ou fuga.',
        bullets: ['Respiração parassimpática cadenciada (Box Breathing 4-4-4-4)', 'Caminhada de desaceleração aeróbica', 'Reidratação com sódio e potássio']
      },
      {
        title: 'Higiene do Sono & Regeneração Tecidual',
        summary: 'Maximização da liberação natural de GH e hormônios anabólicos.',
        bullets: ['Ambiente térmico e luminoso ideal para o sono profundo', 'Rotina noturna sem telas pré-sono', 'Sinais de alerta para fadiga do SNC']
      }
    ]
  },
  {
    id: 'bonus_8',
    title: 'Guia de Mobilidade e Aquecimento Específico',
    subtitle: 'Protocolos de preparação pré-treino para alta performance',
    description: 'Rotinas práticas de 8 a 10 minutos preparatórias para dias pesados de agachamento, LPO, ginásticos e treinos de alta intensidade.',
    badge: 'GUIA PRÁTICO',
    imageUrl: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=800&auto=format&fit=crop',
    pdfUrl: 'https://drive.google.com/file/d/1MK76BtXt9vQC32cvEbCZ_wQKO05gOCap/view?usp=sharing',
    pagesOrDuration: '40 Páginas com Vídeo-Links',
    downloadFormat: 'Guia Interativo',
    contentModules: [
      {
        title: 'Rotina de Aquecimento Geral (RAMP)',
        summary: 'Raise, Activate, Mobilize, Potentiate para todo tipo de treino.',
        bullets: ['Aumento da temperatura corporal central', 'Ativação de estabilizadores de core e escápulas', 'Aumento gradual de especificidade']
      },
      {
        title: 'Rotinas Específicas por Padrão de Movimento',
        summary: 'Sequências prontas para Overhead, Snatch, Squat e Bench Press.',
        bullets: ['Soltura de tornozelo para agachamentos fundos', 'Abertura de ombros para rack frontal e OHS', 'Preparação dinâmica de punho para LPO']
      }
    ]
  }
];
