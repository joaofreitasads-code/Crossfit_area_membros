import { PostureCompensation } from '../types';

export const POSTURE_COMPENSATIONS: PostureCompensation[] = [
  {
    id: 'valgo_dinamico',
    title: 'Joelhos Entrando para Dentro (Valgo Dinâmico)',
    issue: 'Colapso medial dos joelhos durante a fase concêntrica do agachamento, salta na caixa ou aterrissagem.',
    consequences: 'Aumento da tensão no ligamento cruzado anterior (LCA), estresse na patela e síndrome da dor patelofemoral.',
    affectedMovements: ['Back Squat / Front Squat', 'Thruster', 'Wall Ball', 'Box Jump', 'Clean & Jerk'],
    rootCauses: [
      'Inibição ou fraqueza do Glúteo Médio e Glúteo Máximo',
      'Rigidez na articulação do Tornozelo (pouca dorsiflexão)',
      'Hipertonicidade dos Adutores da Coxa'
    ],
    correctiveExercises: [
      'Agachamento com Miniband nos joelhos (Forçar abdução)',
      'Clamshells (Concha) e Monster Walk com elástico',
      'Liberação miofascial de adutores com Rolo/Kettlebell',
      'Mobilização de dorsiflexão com elástico pesado'
    ],
    imageUrl: 'https://i.imgur.com/AeYgn17.png'
  },
  {
    id: 'inclinacao_tronco',
    title: 'Inclinação Excessiva do Tronco para Frente',
    issue: 'Dificuldade em manter o peito erguido no agachamento, caindo o tronco à frente estilo "Good Morning".',
    consequences: 'Sobrecarga compressiva acentuada na coluna lombar e perda do rack frontal em Front Squat e Thruster.',
    affectedMovements: ['Front Squat', 'Thruster', 'Overhead Squat', 'Clean', 'Wall Ball'],
    rootCauses: [
      'Falta de mobilidade de extensão na Coluna Torácica',
      'Encurtamento do Tornozelo (Gastrocnêmio/Sóleo)',
      'Fraqueza de Quadríceps (jogando a carga para a posterior)'
    ],
    correctiveExercises: [
      'Extensão de Coluna Torácica no Rolo de Espuma (Foam Roller)',
      'Agachamento virado para a parede (Wall Squat Drill)',
      'Mobilização de tornozelo com anilha elevada',
      'Front Squat com pausa e foco em cotovelos altos'
    ],
    imageUrl: 'https://i.imgur.com/8VCTUsk.png'
  },
  {
    id: 'perda_neutra_coluna',
    title: 'Perda da Posição Neutra da Coluna ("Butt Wink")',
    issue: 'Flexão e retroversão da bacia/lombar na porção mais profunda do agachamento ou no início do Deadlift.',
    consequences: 'Aumento expressivo da pressão nos discos intervertebrais com risco de hérnia e protrusão discal.',
    affectedMovements: ['Deadlift', 'Back Squat', 'Snatch Pull', 'Clean Pull', 'RDL'],
    rootCauses: [
      'Anatomia da cavidade acetabular (profundidade do quadril)',
      'Falta de controle motor e consciência pélvica',
      'Rigidez na cápsula posterior do quadril'
    ],
    correctiveExercises: [
      'Cat-Cow com foco em basculamento pélvico consciente',
      'Agachamento até a altura onde a coluna se mantém neutra',
      'Deadbug e Bird-Dog para ativação do core profundo',
      'Ajuste da largura da base e rotação externa dos pés'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'calcanhar_saindo_chao',
    title: 'Calcanhar Saindo do Chão no Agachamento',
    issue: 'Elevação do calcanhar do solo ao agachar, transferindo todo o peso para a ponta dos pés e joelhos.',
    consequences: 'Sobrecarga no tendão patelar, perda de estabilidade de base e incapacidade de produzir força do calcanhar.',
    affectedMovements: ['Back Squat', 'Pistol Squat', 'Power Clean / Squat Clean', 'Snatch'],
    rootCauses: [
      'Dorsiflexão de tornozelo extremamente severa/restrita',
      'Sola do pé e fascia plantar encurtadas',
      'Hábito de projeção do joelho à frente sem afundar o quadril'
    ],
    correctiveExercises: [
      'Liberação de Sóleo e Panturrilha com barra de LPO',
      'Mobilização do osso Tálus com elástico e peso na coxa',
      'Agachamento sobre salto elevado (Anilhas pequenas sob o calcanhar)',
      'Agachamento Goblet focando em fincar o calcanhar no chão'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ombros_projetados',
    title: 'Ombros Projetados para Frente (Síndrome Cruzada Superior)',
    issue: 'Postura curvada com rotação interna das escápulas e cabeça projetada para a frente.',
    consequences: 'Síndrome do impacto do ombro, tendinite do supraespinhal e perda de força em movimentos overhead e de tração.',
    affectedMovements: ['Snatch', 'Overhead Squat', 'Pull-Up', 'Handstand Push-Up', 'Bench Press'],
    rootCauses: [
      'Encurtamento do Peitoral Menor e Peitoral Maior',
      'Inibição de Romboides, Trapézio Inferior e Serrátil',
      'Postura sentada prolongada durante o dia a dia'
    ],
    correctiveExercises: [
      'Liberação de peitoral com bola de lacroose na parede',
      'Face Pulls com elástico focando em rotação externa',
      'Y-T-W-L no solo para ativação de escápula',
      'Alongamento de peitoral em batente de porta'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'hiperextensao_lombar',
    title: 'Hiperextensão Lombar no Lockout Overhead',
    issue: 'Arquear excessivamente a coluna lombar para sustentar cargas acima da cabeça no Push Press ou Snatch.',
    consequences: 'Compressão nas facetas articulares lombares e estresse de cisalhamento.',
    affectedMovements: ['Push Press / Strict Press', 'Jerk', 'Handstand Push-Up', 'Toes-to-Bar'],
    rootCauses: [
      'Falta de mobilidade de ombro para alcançar 180° de flexão',
      'Fraqueza da parede abdominal (Glúteos desengajados)',
      'Encurtamento de Flexores de Quadril'
    ],
    correctiveExercises: [
      'Wall Slide com controle estrito do core colado na parede',
      'Mobilização de Grande Dorsal no Rolo de Espuma',
      'Treino de "Bracing" com ativação forte de glúteos overhead',
      'Strict Press em ajoelhado (Half-Kneeling Press)'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'perda_estabilidade_core',
    title: 'Perda de Estabilidade do Core ("Bracing" Ineficiente)',
    issue: 'Incapacidade de criar e manter pressão intra-abdominal sob cargas elevadas ou fadiga.',
    consequences: 'Vazamento de força, instabilidade geral nos exercícios pesados e maior propensão a lesões.',
    affectedMovements: ['Todos os Levantamentos Pesados', 'Thruster', 'Wall Ball', 'Carregamentos'],
    rootCauses: [
      'Respiração superficial (apenas torácica em vez de diafragmática)',
      'Desconhecimento da manobra de Valsalva adequada',
      'Músculos do assoalho pélvico e transverso fracos'
    ],
    correctiveExercises: [
      'Treino de Respiração Diafragmática com peso no abdômen',
      'Pallof Press com elástico para antirotação',
      'Farmer Carry e Suitcase Carry pesado',
      'Hollow Hold sustentado de 30 a 45 segundos'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=800&auto=format&fit=crop'
  }
];
