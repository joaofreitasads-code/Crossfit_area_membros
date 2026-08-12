// Dynamic Mapa CrossFit Visual Exercises Database
// Contains all 100 exercise movements numbered 1 to 100 mapped with genuine Drive images

import { Exercise } from '../types';

export const EXERCISES: Exercise[] = [
  {
    "id": "v_sit_up",
    "number": 1,
    "title": "ABDOMINAL EM V",
    "translation": "V-Sit Up (Abdominal Canivete)",
    "category": "CORE",
    "secondaryCategory": "PESO CORPORAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1QTilA6DD3Xf5Xbe9QMJDabScse7oMBM9",
    "purpose": "Fortalecimento intenso do reto abdominal, flexores de quadril e sincronismo de tronco e membros inferiores.",
    "targetMuscles": {
      "primary": [
        "Reto Abdominal",
        "Iliopsoas"
      ],
      "secondary": [
        "Quadríceps",
        "Oblíquos",
        "Core Rígido"
      ]
    },
    "equipment": [
      "Colchonete AbMat"
    ],
    "execution": [
      "Deite-se de costas com pernas e braços estendidos.",
      "Eleve o tronco e as pernas simultaneamente formando um V.",
      "Toque as pontas dos pés no topo do movimento.",
      "Retorne de forma controlada sem encostar os calcanhares no chão."
    ],
    "commonMistakes": [
      {
        "title": "Dobrar os Joelhos",
        "description": "Perda da alavanca e recrutamento do core.",
        "fix": "Mantenha os joelhos totalmente estendidos."
      }
    ],
    "biomechanics": {
      "joints": "Flexão de quadril e flexão de coluna.",
      "movementPatterns": "Flexão integrada de tronco.",
      "stabilization": "Pressão intra-abdominal.",
      "forceTransfer": "Sincronismo entre membros e core."
    },
    "proTip": "Expire forte durante a subida para maximizar a contração do abdominal.",
    "variations": [
      "Tuck Sit-Up",
      "Single-Leg V-Up"
    ],
    "progressions": [
      "Sit-Up Tradicional",
      "Hollow Hold"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "box_squat",
    "number": 2,
    "title": "AGACHAMENTO NA CAIXA",
    "translation": "Box Squat (Agachamento Guiado com Caixa)",
    "category": "AGACHAMENTOS",
    "secondaryCategory": "CAIXO",
    "imageUrl": "https://lh3.googleusercontent.com/d/1fMmsV-ivNGOE_e7hwNhwm_YC3-C1yXhs",
    "purpose": "Desenvolvimento de força de arranque saindo do ponto morto e correção de profundidade no agachamento.",
    "targetMuscles": {
      "primary": [
        "Glúteo Máximo",
        "Quadríceps"
      ],
      "secondary": [
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Caixa Plyométrica / Banco"
    ],
    "execution": [
      "Posicione a caixa atrás de você na altura desejada.",
      "Agache projetando o quadril para trás até sentar suavemente na caixa.",
      "Mantenha a tensão do core sem relaxar a coluna.",
      "Levante de forma explosiva impulsionando pelos calcanhares."
    ],
    "commonMistakes": [
      {
        "title": "Desabar na Caixa",
        "description": "Soltar a tensão muscular ao sentar.",
        "fix": "Controle a descida e toque suavemente."
      }
    ],
    "biomechanics": {
      "joints": "Flexão e extensão de joelho e quadril.",
      "movementPatterns": "Domínio de quadril e joelho.",
      "stabilization": "Estabilidade de tronco.",
      "forceTransfer": "Impulso vertical a partir do repouso."
    },
    "proTip": "Não balance o tronco para frente para subir; empurre os calcanhares contra o chão.",
    "variations": [
      "Low Box Squat",
      "Goblet Box Squat"
    ],
    "progressions": [
      "Air Squat para Caixa",
      "Box Squat com Barra"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "air_bike",
    "number": 3,
    "title": "BIKE AIR (ASSAULT BIKE)",
    "translation": "Ciclismo de Alta Intensidade em Air Bike",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "CARDIO",
    "imageUrl": "https://lh3.googleusercontent.com/d/1ocl9Ull1ZVx7enmTne2DRicjpRG8Q0C5",
    "purpose": "Condicionamento cardiorrespiratório pleno integrando empurrar e puxar dos braços com o pedal das pernas.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Deltoides",
        "Grande Dorsal"
      ],
      "secondary": [
        "Isquiostibiais",
        "Panturrilhas",
        "Core"
      ]
    },
    "equipment": [
      "Air Bike / Assault Bike"
    ],
    "execution": [
      "Ajuste o banco na altura do quadril.",
      "Segure as manoplas e posicione os pés nos pedais.",
      "Pedale e empurre/puxe as manoplas com ritmo constante ou tiros máximos."
    ],
    "commonMistakes": [
      {
        "title": "Pedalar com os Joelhos para Fora",
        "description": "Perda de alinhamento articular.",
        "fix": "Mantenha os joelhos alinhados com a ponta dos pés."
      }
    ],
    "biomechanics": {
      "joints": "Extensão/flexão cíclica de joelhos, quadril e ombros.",
      "movementPatterns": "Padrão cíclico de alta potência.",
      "stabilization": "Postura ereta do tronco.",
      "forceTransfer": "Transferência contínua de força integral."
    },
    "proTip": "Nos tiros de alta intensidade, empurre as manoplas com tanta força quanto usa nas pernas.",
    "variations": [
      "Intervalos Tabata",
      "Sprints de 15 calorias"
    ],
    "progressions": [
      "Ritmo Moderado",
      "Sprints Curtos"
    ],
    "isMostUsed": true,
    "difficulty": "Iniciante"
  },
  {
    "id": "bear_crawl",
    "number": 4,
    "title": "RASTEJO DO URSO",
    "translation": "Bear Crawl (Caminhada Quadrúpede do Urso)",
    "category": "GINÁSTICOS",
    "secondaryCategory": "PESO CORPORAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1T1Tz181249qsX_ToUYDC2UfP-XW-DBzK",
    "purpose": "Fortalecimento de core, estabilidade escapular e coordenação motora ipsilateral/contralateral.",
    "targetMuscles": {
      "primary": [
        "Core / Transverso do Abdômen",
        "Serrátil Anterior"
      ],
      "secondary": [
        "Deltoides",
        "Quadríceps"
      ]
    },
    "equipment": [
      "Peso Corporal"
    ],
    "execution": [
      "Fique na posição de quatro apoios com joelhos flutuando a 2cm do chão.",
      "Avance a mão direita e pé esquerdo simultaneamente.",
      "Mantenha o quadril baixo e a coluna paralela ao solo."
    ],
    "commonMistakes": [
      {
        "title": "Quadril Muito Alto",
        "description": "Diminui a exigência no core.",
        "fix": "Mantenha os joelhos próximos ao solo."
      }
    ],
    "biomechanics": {
      "joints": "Estabilização de coluna e mobilidade dinâmica de ombro/quadril.",
      "movementPatterns": "Padrão locomotor quadrúpede.",
      "stabilization": "Bracing constante de core.",
      "forceTransfer": "Distribuição de peso entre 4 pontos."
    },
    "proTip": "Mantenha um copo d água imaginário nas costas sem deixar derramar durante a caminhada.",
    "variations": [
      "Reverse Bear Crawl",
      "Weighted Bear Crawl"
    ],
    "progressions": [
      "Plancha de 4 Apoios",
      "Bear Crawl Curto"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "broad_jump",
    "number": 5,
    "title": "SALTO EM DISTÂNCIA",
    "translation": "Broad Jump (Salto Horizontal Plyométrico)",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "PESO CORPORAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1xqxZUVEQMLExVdCQrcAnlQ5bb_VyN0Q9",
    "purpose": "Desenvolvimento de potência explosiva horizontal e absorção de impacto na aterrissagem.",
    "targetMuscles": {
      "primary": [
        "Glúteo Máximo",
        "Quadríceps",
        "Gastrocnêmio"
      ],
      "secondary": [
        "Isquiostibiais",
        "Core"
      ]
    },
    "equipment": [
      "Peso Corporal"
    ],
    "execution": [
      "Inicie em pé com pés na largura dos ombros.",
      "Flexione joelhos e projeta o quadril para trás balançando os braços.",
      "Projete-se para a frente de forma explosiva.",
      "Aterrisse suavemente em agachamento parcial amortecendo com o corpo."
    ],
    "commonMistakes": [
      {
        "title": "Aterrissagem Rígida",
        "description": "Sobrecarrega joelhos e coluna.",
        "fix": "Aterrisse com flexão suave de joelhos."
      }
    ],
    "biomechanics": {
      "joints": "Tripla extensão explosiva e flexão de amortecimento.",
      "movementPatterns": "Salto horizontal plyométrico.",
      "stabilization": "Controle motor na aterrissagem.",
      "forceTransfer": "Vetor de força horizontal."
    },
    "proTip": "Use o balanço forte dos braços para ganhar impulso antes de decolar.",
    "variations": [
      "Single-Leg Broad Jump",
      "Continuous Broad Jumps"
    ],
    "progressions": [
      "Vertical Jump",
      "Broad Jump Leve"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "kettlebell_swing",
    "number": 6,
    "title": "BALANÇO COM KETTLEBELL",
    "translation": "Kettlebell Swing (American & Russian)",
    "category": "KETTLEBELL",
    "secondaryCategory": "KETTLEBELL",
    "imageUrl": "https://lh3.googleusercontent.com/d/101P1102LjdyGFbwnTIyh21HDR3x4LlkY",
    "purpose": "Potência de extensão de quadril, condicionamento posterior e resistência cardiorrespiratória.",
    "targetMuscles": {
      "primary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ],
      "secondary": [
        "Deltoides",
        "Antebraços",
        "Core"
      ]
    },
    "equipment": [
      "Kettlebell"
    ],
    "execution": [
      "Posicione o kettlebell à frente e segure com ambas as mãos.",
      "Puxe o peso entre as pernas flexionando o quadril (Hip Hinge).",
      "Estenda o quadril com força e deixe o kettlebell subir pela inércia até a altura dos olhos (Russo) ou acima da cabeça (Americano)."
    ],
    "commonMistakes": [
      {
        "title": "Agachar em vez de Flexionar Quadril",
        "description": "Transforma em agachamento.",
        "fix": "Projete o quadril para trás como no Deadlift."
      }
    ],
    "biomechanics": {
      "joints": "Extensão explosiva de quadril.",
      "movementPatterns": "Hip Hinge balístico.",
      "stabilization": "Core e cintura escapular.",
      "forceTransfer": "Impulso do quadril para o peso."
    },
    "proTip": "Contraia os glúteos fortemente no topo do movimento (snap de quadril).",
    "variations": [
      "Single-Arm KB Swing",
      "Russian KB Swing"
    ],
    "progressions": [
      "KB Deadlift",
      "KB Swing Russo"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "burpee",
    "number": 7,
    "title": "BURPEE TRADICIONAL",
    "translation": "Burpee Completo com Flexão e Salto",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "PESO CORPORAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1BEFRr0hgoqhVdUqnNCenKX77qhAjZHwe",
    "purpose": "Exercício metabólico de corpo inteiro que exige agilidade, resistência e força funcional.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Peitoral",
        "Deltoides"
      ],
      "secondary": [
        "Tríceps",
        "Core",
        "Panturrilhas"
      ]
    },
    "equipment": [
      "Peso Corporal"
    ],
    "execution": [
      "Partindo em pé, coloque as mãos no chão e jogue os pés para trás.",
      "Toque o peito e coxas no solo na flexão.",
      "Suba o corpo e traga os pés de volta para próximo das mãos.",
      "Salte verticalmente batendo as mãos atrás da cabeça."
    ],
    "commonMistakes": [
      {
        "title": "Hiperestender a Lombar na Subida",
        "description": "Falta de apoio no core.",
        "fix": "Mantenha o abdômen firme na subida da flexão."
      }
    ],
    "biomechanics": {
      "joints": "Flexão e extensão total de quadril, joelhos e ombros.",
      "movementPatterns": "Decúbito para bipedestação explosiva.",
      "stabilization": "Tensão global.",
      "forceTransfer": "Ciclo metabólico rápido."
    },
    "proTip": "Cadencie a respiração soltando o ar a cada extensão no alto.",
    "variations": [
      "Burpee sobre a Barra",
      "Burpee Box Jump"
    ],
    "progressions": [
      "No-Pushup Burpee",
      "Burpee Tradicional"
    ],
    "isMostUsed": true,
    "difficulty": "Iniciante"
  },
  {
    "id": "burpee_over_bar",
    "number": 8,
    "title": "BURPEE OVER THE BAR",
    "translation": "Burpee Saltando Sobre a Barra",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/13ChuWXiSY3m0g5J1eV5JQq20Ue9bZwjC",
    "purpose": "Variante de alta exigência cardiovascular e precisão de salto espacial.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Peitoral",
        "Gastrocnêmio"
      ],
      "secondary": [
        "Core",
        "Deltoides"
      ]
    },
    "equipment": [
      "Barra Olímpica no Solo"
    ],
    "execution": [
      "Execute o burpee paralelo ou perpendicular à barra no chão.",
      "Aos subir, salte com os dois pés juntos por cima da barra.",
      "Aterrisse e inicie o burpee do outro lado imediatamente."
    ],
    "commonMistakes": [
      {
        "title": "Salto Unilateral",
        "description": "Desqualifica o movimento em padrão de prova.",
        "fix": "Decole com ambos os pés simultaneamente."
      }
    ],
    "biomechanics": {
      "joints": "Agilidade e absorção de impacto.",
      "movementPatterns": "Burpee + Salto lateral/frontal.",
      "stabilization": "Equilíbrio espacial.",
      "forceTransfer": "Impulso bípede."
    },
    "proTip": "Permaneça baixo ao subir da flexão para acelerar a transição do salto.",
    "variations": [
      "Lateral Burpee Over Bar",
      "Facing Burpee Over Bar"
    ],
    "progressions": [
      "Step Over Bar",
      "Burpee Over Bar"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "bulgarian_split_squat",
    "number": 9,
    "title": "BULGARIAN SPLIT SQUAT",
    "translation": "Agachamento Búlgaro Unilateral",
    "category": "AGACHAMENTOS",
    "secondaryCategory": "HALTERES",
    "imageUrl": "https://lh3.googleusercontent.com/d/1zNYLmj2z6Ep-1Ty9XlpWxjnMHePXW1CP",
    "purpose": "Fortalecimento unilateral pesado de quadríceps e glúteos, corrigindo assimetrias.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Glúteo Máximo"
      ],
      "secondary": [
        "Isquiostibiais",
        "Adutores",
        "Core"
      ]
    },
    "equipment": [
      "Banco Reto / Caixa",
      "Halteres"
    ],
    "execution": [
      "Apoie o peito do pé traseiro sobre o banco.",
      "Dê um passo à frente com a perna de trabalho.",
      "Agache baixando o joelho de trás em direção ao chão.",
      "Empurre o calcanhar da frente contra o solo para retornar."
    ],
    "commonMistakes": [
      {
        "title": "Tronco Projetado Excessivamente",
        "description": "Perda do equilíbrio.",
        "fix": "Mantenha o peito elevado e tronco levemente inclinado."
      }
    ],
    "biomechanics": {
      "joints": "Flexão/extensão unilateral de joelho e quadril.",
      "movementPatterns": "Avanço unilateral pesado.",
      "stabilization": "Estabilidade do quadril e tornozelo.",
      "forceTransfer": "Carga focada na perna de apoio."
    },
    "proTip": "Mantenha a maior parte do peso na perna da frente, usando a de trás apenas para equilíbrio.",
    "variations": [
      "Bodyweight Split Squat",
      "DB Bulgarian Split Squat"
    ],
    "progressions": [
      "Afundo Estático",
      "Bulgarian Split Squat"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "bench_press",
    "number": 10,
    "title": "BENCH PRESS (SUPINO RETO)",
    "translation": "Supino Reto com Barra Olímpica",
    "category": "LEVANTAMENTOS DE FORÇA",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1qwusjYw0v0K9ojHWDS34k3QRH1lYLZeY",
    "purpose": "Construção de força horizontal de empurrar para membros superiores e torso.",
    "targetMuscles": {
      "primary": [
        "Peitoral Maior",
        "Deltoide Anterior",
        "Tríceps Braquial"
      ],
      "secondary": [
        "Serrátil Anterior",
        "Grande Dorsal"
      ]
    },
    "equipment": [
      "Banco Reto",
      "Barra Olímpica e Anilhas"
    ],
    "execution": [
      "Deite-se no banco mantendo 5 pontos de apoio (cabeça, ombros, glúteos e dois pés no chão).",
      "Remova a barra com pegada um pouco mais larga que os ombros.",
      "Desça a barra com controle até o esterno.",
      "Empurre a barra para cima até a extensão completa dos cotovelos."
    ],
    "commonMistakes": [
      {
        "title": "Cotovelos Abertos a 90 Graus",
        "description": "Sobrecarga na articulação do ombro.",
        "fix": "Mantenha os cotovelos em ângulo de 45 a 60 graus com o tronco."
      }
    ],
    "biomechanics": {
      "joints": "Flexão horizontal de ombro e extensão de cotovelo.",
      "movementPatterns": "Empurrar horizontal.",
      "stabilization": "Adução de escápulas e leg drive.",
      "forceTransfer": "Do solo até a barra."
    },
    "proTip": "Firme os pés no chão (leg drive) para criar uma base extremamente estável.",
    "variations": [
      "Incline Press",
      "Dumbbell Bench Press"
    ],
    "progressions": [
      "Flexão de Braço",
      "Supino com Barra"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "walking_lunge",
    "number": 11,
    "title": "AFUNDO EM MOVIMENTO",
    "translation": "Walking Lunge (Passada Caminhando)",
    "category": "AGACHAMENTOS",
    "secondaryCategory": "PESO CORPORAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/12RP5eMuk5HKbA5qVidHOwA6lysIvp19L",
    "purpose": "Hipertrofia e força dinâmica de pernas com foco em equilíbrio e estabilização de quadril.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Glúteo Máximo"
      ],
      "secondary": [
        "Isquiostibiais",
        "Panturrilhas",
        "Core"
      ]
    },
    "equipment": [
      "Peso Corporal ou Halteres"
    ],
    "execution": [
      "Dê um passo à frente de comprimento moderado.",
      "Flexione ambos os joelhos até o joelho de trás tocar levemente o solo.",
      "Impulsione a perna de trás passando à frente para a próxima passada."
    ],
    "commonMistakes": [
      {
        "title": "Passo Muito Curto",
        "description": "Sobrecarga patelar anterior.",
        "fix": "Dê um passo amplo garantindo joelho a 90 graus."
      }
    ],
    "biomechanics": {
      "joints": "Flexão e extensão alternada de quadril e joelhos.",
      "movementPatterns": "Locomoção com afundo.",
      "stabilization": "Estabilidade pélvica.",
      "forceTransfer": "Transição dinâmica contínua."
    },
    "proTip": "Mantenha o tronco levemente inclinado à frente para aumentar a ativação dos glúteos.",
    "variations": [
      "Overhead Lunge",
      "DB Walking Lunge"
    ],
    "progressions": [
      "Afundo Estático",
      "Walking Lunge"
    ],
    "isMostUsed": true,
    "difficulty": "Iniciante"
  },
  {
    "id": "reverse_lunge",
    "number": 12,
    "title": "AFUNDO REVERSO",
    "translation": "Reverse Lunge (Afundo para Trás)",
    "category": "AGACHAMENTOS",
    "secondaryCategory": "PESO CORPORAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1k76eb5Ud9TwOcAlchxlNUCL80ZbDEf3-",
    "purpose": "Trabalho unilateral de pernas mais amigável para as articulações dos joelhos.",
    "targetMuscles": {
      "primary": [
        "Glúteo Máximo",
        "Quadríceps"
      ],
      "secondary": [
        "Isquiostibiais",
        "Core"
      ]
    },
    "equipment": [
      "Peso Corporal"
    ],
    "execution": [
      "Partindo da posição ereta, dê um passo para trás.",
      "Abaixe o quadril até o joelho de trás tocar o chão.",
      "Empurre com a perna da frente para retornar à posição inicial."
    ],
    "commonMistakes": [
      {
        "title": "Valgo do Joelho da Frente",
        "description": "Joelhos caindo para dentro.",
        "fix": "Empurre o joelho levemente para fora mantendo o pé firme."
      }
    ],
    "biomechanics": {
      "joints": "Flexão e extensão de quadril e joelho.",
      "movementPatterns": "Domínio de quadril unilateral.",
      "stabilization": "Equilíbrio dinâmico.",
      "forceTransfer": "Impulso de retorno posterior."
    },
    "proTip": "Ideal para atletas com sensibilidade patelar no avanço frontal.",
    "variations": [
      "Deficit Reverse Lunge",
      "Barbell Reverse Lunge"
    ],
    "progressions": [
      "Afundo Estático",
      "Reverse Lunge"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "zercher_squat",
    "number": 13,
    "title": "AGACHAMENTO ZERCHER",
    "translation": "Zercher Squat com Carga na Dobra dos Cotovelos",
    "category": "AGACHAMENTOS",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1pyUSzVVi7WHqWyosht8rCtfTSLY4Rrco",
    "purpose": "Fortalecimento do tronco, eretores, bíceps e agachamento profundo com alta exigência abdominal.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Core / Eretores da Espinha",
        "Glúteo Máximo"
      ],
      "secondary": [
        "Bíceps",
        "Trapézio"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Proteção de Barra / Cotoveleiras"
    ],
    "execution": [
      "Acaçape a barra na dobra interna dos cotovelos com braços flexionados.",
      "Junte as mãos e mantenha os cotovelos colados ao peito.",
      "Agache profundamente permitindo que os cotovelos passem entre as pernas.",
      "Suba estendendo joelhos e quadril mantendo o tronco ereto."
    ],
    "commonMistakes": [
      {
        "title": "Tronco Curvado para Frente",
        "description": "Deixar o peso puxar a coluna.",
        "fix": "Mantenha o peito alto e cotovelos elevados."
      }
    ],
    "biomechanics": {
      "joints": "Agachamento profundo com carga em braço de alavanca curto anterior.",
      "movementPatterns": "Agachamento com carga frontal extrema.",
      "stabilization": "Bracing dorsal e abdominal elevado.",
      "forceTransfer": "Transmissão torácica direta."
    },
    "proTip": "Use uma proteção de barra ou toalha nos cotovelos no início para tolerar o contato da carga.",
    "variations": [
      "Zercher Carry",
      "Zercher Good Morning"
    ],
    "progressions": [
      "Front Squat",
      "Zercher Squat"
    ],
    "isMostUsed": false,
    "difficulty": "Avançado"
  },
  {
    "id": "squat_snatch",
    "number": 14,
    "title": "ARRANCO AGACHADO (SQUAT SNATCH)",
    "translation": "Squat Snatch Completo de LPO",
    "category": "LEVANTAMENTOS OLÍMPICOS",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1-Vmr07BO3JvxlyEXK9LzSnFJA_eHmM9w",
    "purpose": "O rei dos levantamentos olímpicos: desenvolve potência máxima, velocidade, mobilidade overhead e equilíbrio.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Glúteos",
        "Deltoides",
        "Trapézio"
      ],
      "secondary": [
        "Isquiostibiais",
        "Eretores",
        "Core",
        "Tríceps"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Anilhas Bumper",
      "Presilhas"
    ],
    "execution": [
      "Segure a barra com pegada bem larga (Snatch Grip) e pernas na largura do quadril.",
      "Puxe a barra do solo até a virilha com tronco ereto (Primeira e Segunda Puxada).",
      "Realize a extensão tripla explosiva e triplo encolhimento de ombros.",
      "Entre rapidamente sob a barra recebendo-a no fundo de um Overhead Squat.",
      "Estenda as pernas até a posição ereta com a barra travada acima da cabeça."
    ],
    "commonMistakes": [
      {
        "title": "Puxar com os Braços Cedo",
        "description": "Perda de potência de quadril.",
        "fix": "Mantenha os braços relaxados como cordas até a extensão tripla."
      }
    ],
    "biomechanics": {
      "joints": "Extensão tripla explosiva e rápida recepção em máxima flexão articular.",
      "movementPatterns": "Levantamento olímpico completo em tempo único.",
      "stabilization": "Estabilidade técnica overhead extrema.",
      "forceTransfer": "Do solo para acima da cabeça em fração de segundo."
    },
    "proTip": "A velocidade de entrada debaixo da barra é mais importante do que a força de puxada.",
    "variations": [
      "Power Snatch",
      "Hang Squat Snatch"
    ],
    "progressions": [
      "Overhead Squat",
      "Power Snatch",
      "Squat Snatch"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "kettlebell_snatch",
    "number": 15,
    "title": "ARRANCO COM KETLEBELL",
    "translation": "Kettlebell Snatch Unilateral",
    "category": "KETTLEBELL",
    "secondaryCategory": "KETTLEBELL",
    "imageUrl": "https://lh3.googleusercontent.com/d/14pMAxLL1qHD_2s2hZYA7F-2Ur7L1PyN-",
    "purpose": "Potência unilateral, condicionamento balístico e coordenação de membros superiores e quadril.",
    "targetMuscles": {
      "primary": [
        "Glúteos",
        "Deltoides",
        "Isquiostibiais"
      ],
      "secondary": [
        "Core",
        "Antebraço",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Kettlebell"
    ],
    "execution": [
      "Apanhe o kettlebell do solo com uma das mãos entre as pernas.",
      "Projete o quadril de forma explosiva impulsionando o peso para cima próximo ao corpo.",
      "Gire o punho suavemente sob o kettlebell no topo travando o braço estendido acima da cabeça.",
      "Inverta o movimento de forma fluida para a repetição seguinte."
    ],
    "commonMistakes": [
      {
        "title": "Bater o Kettlebell no Antebraço",
        "description": "Falta de rotação suave da mão.",
        "fix": "Puxe o kettlebell perto do corpo e perfure a alça para cima no topo."
      }
    ],
    "biomechanics": {
      "joints": "Extensão de quadril com rotação e encaixe de ombro unilateral.",
      "movementPatterns": "Arranco balístico unilateral.",
      "stabilization": "Estabilidade de ombro único.",
      "forceTransfer": "Quadril para braço único."
    },
    "proTip": "Não lance o kettlebell para fora; imagine que está fechando o zíper de um casaco.",
    "variations": [
      "Double KB Snatch",
      "Half-Kneeling KB Snatch"
    ],
    "progressions": [
      "KB Swing 1 Braço",
      "KB High Pull",
      "KB Snatch"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "sled_drag",
    "number": 16,
    "title": "ARRASTO DE TRINÓ (SLED DRAG)",
    "translation": "Puxada e Arrasto de Trenó com Carga",
    "category": "STRONGMAN",
    "secondaryCategory": "OUTROS",
    "imageUrl": "https://lh3.googleusercontent.com/d/15TxxTO_bMcZyP0gBPTfSOE_OMdBSx2Zv",
    "purpose": "Construção de resistência muscular nas pernas, condicionamento sem impacto excêntrico e recuperação ativa.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Isquiostibiais",
        "Glúteos"
      ],
      "secondary": [
        "Panturrilhas",
        "Core",
        "Dorsais"
      ]
    },
    "equipment": [
      "Trenó de Carga (Sled / Prowler)",
      "Corda ou Cinto de Puxada"
    ],
    "execution": [
      "Conecte as tiras do trenó à cintura ou segure nas manoplas.",
      "Incline o tronco à frente a 45 graus e dê passadas firmes empurrando/puxando o solo.",
      "Mantenha um ritmo constante sem deixar o trenó parar."
    ],
    "commonMistakes": [
      {
        "title": "Passadas Curtas e Sem Tração",
        "description": "Desperdício de energia.",
        "fix": "Incline-se bem e crave as pontas dos pés no chão a cada passada."
      }
    ],
    "biomechanics": {
      "joints": "Extensão concêntrica pura de joelho e quadril.",
      "movementPatterns": "Tração contínua de carga pesada.",
      "stabilization": "Rigidez do tronco e pelve.",
      "forceTransfer": "Vetor horizontal de empurre."
    },
    "proTip": "Excelente para reabilitação de joelhos por não possuir fase excêntrica de sobrecarga.",
    "variations": [
      "Backward Sled Drag",
      "Heavy Sled Push"
    ],
    "progressions": [
      "Sled Leve",
      "Sled Drag Pesado"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "medball_clean",
    "number": 17,
    "title": "ARREMESSO DA BOLA MEDICINAL",
    "translation": "Medicine Ball Clean (Clean com Wall Ball / Medball)",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "OUTROS",
    "imageUrl": "https://lh3.googleusercontent.com/d/1ZmdYEl0khJHymjUDlVEXdEUUPqSW9MHU",
    "purpose": "Pedagogia fundamental do movimento de Clean e potência de extensão de quadril usando carga macia.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Glúteos",
        "Trapézio"
      ],
      "secondary": [
        "Bíceps",
        "Core",
        "Ombros"
      ]
    },
    "equipment": [
      "Medicine Ball (Wall Ball)"
    ],
    "execution": [
      "Posicione a bola entre os pés no chão.",
      "Agache mantendo o peito alto e segure a bola pelas laterais.",
      "Estenda o quadril explosivamente dando um encolhimento de ombros.",
      "Gire os braços sob a bola e receba-a no fundo de um agachamento.",
      "Estenda as pernas para finalizar em pé."
    ],
    "commonMistakes": [
      {
        "title": "Girar a Bola com os Braços",
        "description": "Usar força de bíceps em vez de quadril.",
        "fix": "Mantenha as palmas das mãos abertas nas laterais da bola."
      }
    ],
    "biomechanics": {
      "joints": "Tripla extensão e agachamento de recepção.",
      "movementPatterns": "Clean com objeto estranho.",
      "stabilization": "Postura do tronco.",
      "forceTransfer": "Quadril para braços."
    },
    "proTip": "Mantenha as costuras da bola na vertical para garantir pegada simétrica.",
    "variations": [
      "Medball Clean & Wall Shot",
      "Heavy Medball Clean"
    ],
    "progressions": [
      "Deadlift com Medball",
      "Medball Clean"
    ],
    "isMostUsed": true,
    "difficulty": "Iniciante"
  },
  {
    "id": "wall_ball_shot",
    "number": 18,
    "title": "WALL BALL SHOT",
    "translation": "Lançamento de Bola Medicinal na Parede",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "OUTROS",
    "imageUrl": "https://lh3.googleusercontent.com/d/1_hjhvYt9geXeZkaqxlI0IeyGksvb3_Jc",
    "purpose": "Trabalho de condicionamento de corpo inteiro, potência muscular e precisão de arremesso.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Deltoides",
        "Glúteo Máximo"
      ],
      "secondary": [
        "Tríceps",
        "Peitoral",
        "Core"
      ]
    },
    "equipment": [
      "Medicine Ball",
      "Alvo / Parede (3m / 2.75m)"
    ],
    "execution": [
      "Segure a bola na altura do peito a um passo de distância da parede.",
      "Execute um agachamento profundo mantendo os cotovelos sob a bola.",
      "Suba de forma explosiva e arremesse a bola no alvo no topo da extensão.",
      "Receba a bola de volta amortecendo diretamente no próximo agachamento."
    ],
    "commonMistakes": [
      {
        "title": "Receber a Bola com os Braços Caídos",
        "description": "Causa perda de postura.",
        "fix": "Mantenha as mãos elevadas prontas para amortecer a bola."
      }
    ],
    "biomechanics": {
      "joints": "Agachamento profundo acoplado a impulso vertical de ombros.",
      "movementPatterns": "Push-Press com arremesso.",
      "stabilization": "Estabilidade de torso.",
      "forceTransfer": "Das pernas através das mãos para o ar."
    },
    "proTip": "Utilize o impulso do agachamento para lançar a bola; não empurre apenas com os braços.",
    "variations": [
      "Heavy Wall Ball",
      "Unbroken Wall Balls"
    ],
    "progressions": [
      "Air Squat",
      "Thruster com Medball",
      "Wall Ball Shot"
    ],
    "isMostUsed": true,
    "difficulty": "Iniciante"
  },
  {
    "id": "overhead_dumbbell_lunge",
    "number": 19,
    "title": "AVANÇO COM HALTERES OVERHEAD",
    "translation": "Overhead Dumbbell Walking Lunge",
    "category": "AGACHAMENTOS",
    "secondaryCategory": "HALTERES",
    "imageUrl": "https://lh3.googleusercontent.com/d/1VYRqdQVkPZn_RuB_y_Ocfj7OBMSJZ3Hx",
    "purpose": "Desafio avançado de estabilização de ombros, mobilidade torácica e força de pernas.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Glúteos",
        "Deltoides / Escápulas"
      ],
      "secondary": [
        "Core",
        "Tríceps"
      ]
    },
    "equipment": [
      "Halteres (Dumbbells) / Kettlebells"
    ],
    "execution": [
      "Sustente um ou dois halteres estendidos acima da cabeça com cotovelos travados.",
      "Avance dando passadas alternadas tocando o joelho de trás suavemente no solo.",
      "Mantenha os braços colados às orelhas durante todo o percurso."
    ],
    "commonMistakes": [
      {
        "title": "Flexionar os Cotovelos",
        "description": "Sobrecarga nos ombros.",
        "fix": "Mantenha o bloqueio articular completo do cotovelo."
      }
    ],
    "biomechanics": {
      "joints": "Estabilidade overhead estática com passadas dinâmicas.",
      "movementPatterns": "Avanço com carga suspensa.",
      "stabilization": "Core e complexo do ombro.",
      "forceTransfer": "Manutenção da linha de gravidade."
    },
    "proTip": "Olhe para a frente em um ponto fixo para ajudar na manutenção do equilíbrio.",
    "variations": [
      "Single-Arm OH Lunge",
      "Plate Overhead Lunge"
    ],
    "progressions": [
      "Walking Lunge",
      "DB OH Lunge"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "hollow_rock",
    "number": 20,
    "title": "BALANÇO OCO (HOLLOW ROCK)",
    "translation": "Balanço Canoa Isométrico do Core",
    "category": "CORE",
    "secondaryCategory": "PESO CORPORAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1QDJ8Rd-MQGzlyfw3lQb-a1wHTrlyszKb",
    "purpose": "Padrão fundamental da ginástica para rigidez da parede abdominal e alinhamento pélvico.",
    "targetMuscles": {
      "primary": [
        "Reto Abdominal",
        "Transverso do Abdômen"
      ],
      "secondary": [
        "Iliopsoas",
        "Quadríceps"
      ]
    },
    "equipment": [
      "Colchonete AbMat"
    ],
    "execution": [
      "Deite de costas e cole a região lombar totalmente no chão.",
      "Eleve pernas e braços estendidos formando a posição de canoa (Hollow Hold).",
      "Balança suavemente para frente e para trás sem alterar o formato curvado da coluna."
    ],
    "commonMistakes": [
      {
        "title": "Descolar a Lombar do Solo",
        "description": "Gera dor lombar.",
        "fix": "Pressione a lombar ativamente contra o chão."
      }
    ],
    "biomechanics": {
      "joints": "Retroversão pélvica e flexão de coluna sustentada.",
      "movementPatterns": "Isometria em formato de canoa com oscilação.",
      "stabilization": "Pressão interna máxima.",
      "forceTransfer": "Rigidez completa de tronco."
    },
    "proTip": "Se a lombar sair do chão, dobre levemente os joelhos ou traga os braços ao lado do corpo.",
    "variations": [
      "Tuck Hollow Rock",
      "Weighted Hollow Rock"
    ],
    "progressions": [
      "Hollow Hold",
      "Hollow Rock"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "burpee_box_jump_over",
    "number": 21,
    "title": "BURPEE COM SALTO SOBRE A CAIXA",
    "translation": "Burpee Box Jump Over (BBJO)",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "CAIXO",
    "imageUrl": "https://lh3.googleusercontent.com/d/1Q3z19Dq_4yuSvfkS7KubwYyrd-V_hR5_",
    "purpose": "Combinação explosiva metabólica com trabalho de potência pliométrica e agilidade.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Peitoral",
        "Glúteos"
      ],
      "secondary": [
        "Panturrilhas",
        "Core",
        "Ombros"
      ]
    },
    "equipment": [
      "Caixa Plyométrica (60cm / 50cm)"
    ],
    "execution": [
      "Faça o burpee em frente à caixa tocando o peito no solo.",
      "Levante-se e salte para cima da caixa com os dois pés.",
      "Passe para o outro lado da caixa sem necessidade de estender o quadril totalmente no topo."
    ],
    "commonMistakes": [
      {
        "title": "Tropeçar no Salto pela Fadiga",
        "description": "Risco de queda.",
        "fix": "Mantenha o foco visual na borda da caixa antes do impulso."
      }
    ],
    "biomechanics": {
      "joints": "Flexão/extensão total com salto pliométrico.",
      "movementPatterns": "Burpee + Box Jump transversal.",
      "stabilization": "Precisão espacial.",
      "forceTransfer": "Pólis do solo para o topo da caixa."
    },
    "proTip": "Pule na diagonal e gire o corpo no ar para já cair de frente para o próximo burpee.",
    "variations": [
      "Step-Up Over Box",
      "BBJO Lateral"
    ],
    "progressions": [
      "Box Jump",
      "Burpee Box Jump Over"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "crab_walk",
    "number": 22,
    "title": "CAMINHADA DO CARANGUEJO",
    "translation": "Crab Walk (Ativação e Mobilidade de Ombros)",
    "category": "GINÁSTICOS",
    "secondaryCategory": "PESO CORPORAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1Ka8w7ymEKYq-7SecarYC3DPIRHPBIRB1",
    "purpose": "Mobilidade de extensão de ombros, fortalecimento de tríceps, glúteos e cadeia posterior.",
    "targetMuscles": {
      "primary": [
        "Tríceps Braquial",
        "Deltoide Posterior",
        "Glúteo Máximo"
      ],
      "secondary": [
        "Isquiostibiais",
        "Core"
      ]
    },
    "equipment": [
      "Peso Corporal"
    ],
    "execution": [
      "Sente-se no chão com joelhos flexionados e mãos apoiadas atrás do corpo.",
      "Eleve o quadril do solo mantendo os ombros abertos e peito estufado.",
      "Caminhe para frente ou para trás movendo mão e pé opostos."
    ],
    "commonMistakes": [
      {
        "title": "Deixar o Quadril Arrastar no Solo",
        "description": "Diminui a ativação muscular.",
        "fix": "Empurre o chão com mãos e pés mantendo a ponte alta."
      }
    ],
    "biomechanics": {
      "joints": "Extensão de ombro e quadril na posição supina.",
      "movementPatterns": "Locomoção quadrúpede invertida.",
      "stabilization": "Estabilidade escapular.",
      "forceTransfer": "Apoio em 4 pontos supino."
    },
    "proTip": "Excelente aquecimento dinâmico para dias de treino pesado de ombros e peito.",
    "variations": [
      "Single-Leg Crab Walk",
      "Crab Reach"
    ],
    "progressions": [
      "Crab Hold",
      "Crab Walk"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "yoke_walk",
    "number": 23,
    "title": "CARGA DO YOKE (YOKE WALK)",
    "translation": "Transporte do Yoke de Strongman",
    "category": "STRONGMAN",
    "secondaryCategory": "OUTROS",
    "imageUrl": "https://lh3.googleusercontent.com/d/134JYJnWn-Mt9qR3o7pGBFe03ESp9coTa",
    "purpose": "Força suprema do tronco, tolerância a cargas supermáximas e rigidez corporal integral.",
    "targetMuscles": {
      "primary": [
        "Core Global",
        "Trapézio",
        "Quadríceps"
      ],
      "secondary": [
        "Glúteos",
        "Panturrilhas",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Aparelho Yoke com Anilhas"
    ],
    "execution": [
      "Entre sob a barra do Yoke apoiando-a firme sobre os ombros e trapézio.",
      "Descola a carga do chão ficando ereto e faça bracin abdominal máximo.",
      "Dê passadas curtas, rápidas e rítmicas mantendo o tronco rígido."
    ],
    "commonMistakes": [
      {
        "title": "Passadas Muito Longas",
        "description": "Desestabiliza a carga causando balanço violento.",
        "fix": "Dê passos bem curtos mantendo o centro de gravidade baixo."
      }
    ],
    "biomechanics": {
      "joints": "Sobrecarga axial vertical suprema.",
      "movementPatterns": "Transporte de carga supermáxima.",
      "stabilization": "Rigidez estrutural corporal total.",
      "forceTransfer": "Da coluna para os pés no solo."
    },
    "proTip": "Respire curto e rápido no topo do peito para não perder a pressão intra-abdominal.",
    "variations": [
      "Light Yoke Sprint",
      "Heavy Yoke Carry"
    ],
    "progressions": [
      "Farmer Carry",
      "Yoke Walk"
    ],
    "isMostUsed": false,
    "difficulty": "Avançado"
  },
  {
    "id": "suitcase_carry",
    "number": 24,
    "title": "CARGA UNILATERAL (SUITCASE CARRY)",
    "translation": "Transporte Unilateral de Carga Lateral",
    "category": "STRONGMAN",
    "secondaryCategory": "HALTERES",
    "imageUrl": "https://lh3.googleusercontent.com/d/1lwSKEIUJBcBmdYcB73iqiz1NrPa9Px9z",
    "purpose": "Estabilidade anti-flexão lateral da coluna, fortalecimento de oblíquos e pegada.",
    "targetMuscles": {
      "primary": [
        "Quadrado Lombar",
        "Oblíquos",
        "Antebraço / Pegada"
      ],
      "secondary": [
        "Glúteo Médio",
        "Trapézio"
      ]
    },
    "equipment": [
      "Halter",
      "Kettlebell ou Barra de Maleta"
    ],
    "execution": [
      "Segure um peso pesado em apenas uma das mãos ao lado do corpo.",
      "Mantenha o tronco perfeitamente reto, sem inclinar para o lado do peso.",
      "Caminhe por uma distância determinada mantendo a postura firme."
    ],
    "commonMistakes": [
      {
        "title": "Inclinar o Corpo para o Lado Oposto",
        "description": "Compensa a carga.",
        "fix": "Mantenha a coluna neutra alinhada como se estivesse sem peso."
      }
    ],
    "biomechanics": {
      "joints": "Resistência à flexão lateral de coluna.",
      "movementPatterns": "Transporte assimétrico.",
      "stabilization": "Anti-flexão lateral e rotação.",
      "forceTransfer": "Pélvico-lombar unilateral."
    },
    "proTip": "Imagine que está segurando uma mala pesada sem deixar ela encostar na sua perna.",
    "variations": [
      "KB Suitcase Carry",
      "Barbell Suitcase Carry"
    ],
    "progressions": [
      "Farmer Carry 2 Mãos",
      "Suitcase Carry"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "zercher_carry",
    "number": 25,
    "title": "CARGA ZERCHER EM MARCHA",
    "translation": "Zercher Carry (Carga Frontal de Marcha)",
    "category": "STRONGMAN",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1bBgk97CPixW3mdWKHco_Vv65Ha8RdA37",
    "purpose": "Resistência de sustentação torácica, fortalecimento de core anterior e capacidade respiratória sob carga.",
    "targetMuscles": {
      "primary": [
        "Core Anterior / Abdômen",
        "Eretores da Espinha",
        "Bíceps"
      ],
      "secondary": [
        "Quadríceps",
        "Trapézio"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Kettlebells ou Sandbag"
    ],
    "execution": [
      "Sustente a barra ou peso na dobra dos cotovelos junto ao peito.",
      "Mantenha as mãos unidas e os cotovelos elevados.",
      "Caminhe com passos firmes mantendo o tronco inclinado levemente para trás."
    ],
    "commonMistakes": [
      {
        "title": "Curvar a Coluna Torácica",
        "description": "O peso puxa o peito para baixo.",
        "fix": "Mantenha a expansão torácica ativa durante todo o percurso."
      }
    ],
    "biomechanics": {
      "joints": "Carregamento frontal curto torácico.",
      "movementPatterns": "Transporte de carga frontal.",
      "stabilization": "Pressão torácica e abdominal elevadíssima.",
      "forceTransfer": "Sustentação direta no tórax."
    },
    "proTip": "Respire de forma ritmada para não perder o enrijecimento dos músculos da caixa torácica.",
    "variations": [
      "Sandbag Zercher Carry",
      "DB Zercher Carry"
    ],
    "progressions": [
      "Zercher Squat",
      "Zercher Carry"
    ],
    "isMostUsed": false,
    "difficulty": "Avançado"
  },
  {
    "id": "chest_to_bar",
    "number": 26,
    "title": "CHEST-TO-BAR PULL-UP",
    "translation": "Pull-Up Tocando o Peito na Barra",
    "category": "GINÁSTICOS",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1XOYrsgbixZuzsN0X06v-n-lfWTU1lvD9",
    "purpose": "Puxada vertical potente de ginástica que exige maior amplitude e puxada explosiva que a barra fixa padrão.",
    "targetMuscles": {
      "primary": [
        "Grande Dorsal",
        "Redondo Maior",
        "Bíceps Braquial"
      ],
      "secondary": [
        "Peitoral Menor",
        "Trapézio",
        "Core"
      ]
    },
    "equipment": [
      "Barra Fixa de Ginástica"
    ],
    "execution": [
      "Inicie pendurado na barra em posição Hollow.",
      "Execute o balanço Kipping transicionando para Arch.",
      "Puxe a barra com força de forma explosiva trazendo o peito (abaixo da clavícula) até tocar fisicamente na barra.",
      "Empurre-se para trás para manter o ritmo no Kipping da repetição seguinte."
    ],
    "commonMistakes": [
      {
        "title": "Projetar o Queixo para Tocar e Não o Peito",
        "description": "Não contabiliza o movimento.",
        "fix": "Puxe os cotovelos bem para trás garantindo o contato do esterno."
      }
    ],
    "biomechanics": {
      "joints": "Adutora e extensão de ombro com flexão de cotovelo máxima.",
      "movementPatterns": "Puxada vertical explosiva com kipping.",
      "stabilization": "Tensão global do tronco.",
      "forceTransfer": "Balanço do core transformado em tração vertical."
    },
    "proTip": "Pense em levar os cotovelos para os bolsos de trás das calças no topo da puxada.",
    "variations": [
      "Strict Chest-to-Bar",
      "Butterfly C2B"
    ],
    "progressions": [
      "Pull-Up Normal",
      "Chest-to-Bar"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "power_clean",
    "number": 27,
    "title": "POWER CLEAN",
    "translation": "Clean em Posição em Pé de LPO",
    "category": "LEVANTAMENTOS OLÍMPICOS",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1XYZHUt8_yyBdNrzpW6FGN5sbgifDGdyc",
    "purpose": "Desenvolvimento de taxa de produção de força (RFD), potência de quadril e velocidade de recepção.",
    "targetMuscles": {
      "primary": [
        "Glúteo Máximo",
        "Isquiostibiais",
        "Trapézio",
        "Quadríceps"
      ],
      "secondary": [
        "Antebraços",
        "Deltoides",
        "Core"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Anilhas Bumper",
      "Presilhas"
    ],
    "execution": [
      "Puxe a barra do chão mantendo o peito alto até a altura da metade das coxas.",
      "Execute a extensão tripla explosiva e encolhimento de ombros.",
      "Gire os cotovelos rapidamente para a frente recebendo a barra nos ombros (Rack Frontal) acima do agachamento paralelo.",
      "Estenda joelhos e quadril para finalizar o movimento."
    ],
    "commonMistakes": [
      {
        "title": "Receber a Barra Agachando Profundo",
        "description": "Transforma o movimento em Squat Clean.",
        "fix": "Intercepte a barra com o quadril acima da linha dos joelhos."
      }
    ],
    "biomechanics": {
      "joints": "Extensão tripla explosiva de quadril, joelho e tornozelo.",
      "movementPatterns": "Levantamento olímpico parcial.",
      "stabilization": "Rigidez do tronco e suporte de rack frontal.",
      "forceTransfer": "Verticalização rápida da carga."
    },
    "proTip": "Rápido nos cotovelos! Quanto mais rápida a rotação dos cotovelos, mais segura a recepção.",
    "variations": [
      "Hang Power Clean",
      "DB Power Clean"
    ],
    "progressions": [
      "Deadlift",
      "Clean High Pull",
      "Power Clean"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "squat_clean",
    "number": 28,
    "title": "SQUAT CLEAN (CLEAN AGACHADO)",
    "translation": "Clean Completo Agachando sob a Barra",
    "category": "LEVANTAMENTOS OLÍMPICOS",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1hzACqP7zww1n5v0lfs2I_46lFTDPVnls",
    "purpose": "Levantamento clássico de LPO para mover a maior quantidade possível de carga do solo aos ombros.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Glúteo Máximo",
        "Trapézio",
        "Eretores"
      ],
      "secondary": [
        "Deltoides",
        "Core",
        "Isquiostibiais"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Anilhas Bumper"
    ],
    "execution": [
      "Puxe a barra do solo com aceleração progressiva até a extensão tripla.",
      "Entra rapidamente debaixo da barra agachando profundamente.",
      "Receba a barra no rack frontal no fundo do agachamento.",
      "Agache para subir estendendo totalmente as pernas."
    ],
    "commonMistakes": [
      {
        "title": "Bater a Barra para Longe",
        "description": "Desloca o centro de massa para a frente.",
        "fix": "Mantenha a barra raspando no peito e coxas durante a puxada."
      }
    ],
    "biomechanics": {
      "joints": "Puxada vertical explosiva acoplada a agachamento profundo instantâneo.",
      "movementPatterns": "Clean completo de competição.",
      "stabilization": "Estabilidade profunda do tronco em flexão.",
      "forceTransfer": "Ciclo completo de transição de força."
    },
    "proTip": "Mantenha o olhar fixo na frente durante o fundo do agachamento para manter o peito elevado.",
    "variations": [
      "Hang Squat Clean",
      "Pause Squat Clean"
    ],
    "progressions": [
      "Front Squat",
      "Power Clean",
      "Squat Clean"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "hang_squat_clean",
    "number": 29,
    "title": "HANG SQUAT CLEAN",
    "translation": "Clean Agachado a Partir da Suspensão",
    "category": "LEVANTAMENTOS OLÍMPICOS",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1LBTxRAVoEtspwMCrPwc9NLSQhlRJsrWy",
    "purpose": "Treino da fase explosiva do quadril sem o apoio do solo e velocidade extrema de entrada sob a barra.",
    "targetMuscles": {
      "primary": [
        "Glúteos",
        "Quadríceps",
        "Isquiostibiais"
      ],
      "secondary": [
        "Trapézio",
        "Core",
        "Antebraços"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Anilhas Bumper"
    ],
    "execution": [
      "Fique em pé segurando a barra na altura do quadril.",
      "Desça a barra até acima do joelho flexionando o quadril (posição Hang).",
      "Estenda o quadril explosivamente e entre imediatamente no fundo do agachamento.",
      "Suba completando a extensão das pernas."
    ],
    "commonMistakes": [
      {
        "title": "Deixar a Barra Descer Demais",
        "description": "Perda do timing da extensão.",
        "fix": "Interrompa a descida acima da patela antes de disparar."
      }
    ],
    "biomechanics": {
      "joints": "Acionamento de ciclo alongamento-encurtamento do quadril.",
      "movementPatterns": "Clean a partir da suspensão.",
      "stabilization": "Tensão constante da cadeia posterior.",
      "forceTransfer": "Aceleração a partir da meia-altura."
    },
    "proTip": "Ótimo exercício para corrigir a falta de uso do quadril no Clean.",
    "variations": [
      "Low Hang Squat Clean",
      "High Hang Clean"
    ],
    "progressions": [
      "Squat Clean",
      "Hang Squat Clean"
    ],
    "isMostUsed": false,
    "difficulty": "Avançado"
  },
  {
    "id": "clean_and_jerk",
    "number": 30,
    "title": "CLEAN AND JERK",
    "translation": "Arremesso Olímpico Completo (2 Tempos)",
    "category": "LEVANTAMENTOS OLÍMPICOS",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/19t5GHqAA0TmYZFtyGLxueh2PsT6pzMJU",
    "purpose": "A prova máxima de força e potência do esporte: levar a barra do chão aos ombros e dos ombros acima da cabeça.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Glúteos",
        "Deltoides",
        "Tríceps"
      ],
      "secondary": [
        "Trapézio",
        "Core Global",
        "Panturrilhas"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Anilhas Bumper",
      "Presilhas"
    ],
    "execution": [
      "Execute o Clean levando a barra do chão ao rack frontal nos ombros.",
      "Reajuste a pegada e alinhe os cotovelos levemente para baixo.",
      "Faça uma pequena flexão de joelhos (Dip) e impulsione a barra para cima (Drive).",
      "Divida as pernas em tesoura (Split Jerk) ou agache (Power Jerk) travando os cotovelos acima da cabeça.",
      "Junte os pés paralelos para finalizar o levantamento."
    ],
    "commonMistakes": [
      {
        "title": "Projetar o Tronco para Frente no Dip",
        "description": "Faz a barra ir para a frente no Jerk.",
        "fix": "Mantenha a coluna perfeitamente vertical na flexão rápida de joelhos."
      }
    ],
    "biomechanics": {
      "joints": "Combinação sequencial de Clean e impulso vertical do Jerk.",
      "movementPatterns": "Levantamento olímpico completo em dois tempos.",
      "stabilization": "Estabilidade técnica global sob carga pesada.",
      "forceTransfer": "Membros inferiores -> Tronco -> Membros superiores."
    },
    "proTip": "O Jerk é impulsionado pelas pernas, os braços servem apenas para travar a barra no alto.",
    "variations": [
      "Power Clean & Push Press",
      "Split Jerk"
    ],
    "progressions": [
      "Clean",
      "Jerk",
      "Clean & Jerk"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "shuttle_run",
    "number": 31,
    "title": "CORRIDA DE IDA E VOLTA (SHUTTLE RUN)",
    "translation": "Tiro de Agilidade e Mudança de Direção",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "CARDIO",
    "imageUrl": "https://lh3.googleusercontent.com/d/1IONGgVbstmQ00Cq4MgdqfSvpIbqRRM0w",
    "purpose": "Desenvolvimento de capacidade anaeróbica, aceleração, desaceleração e agilidade motora.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Gastrocnêmio",
        "Glúteos"
      ],
      "secondary": [
        "Isquiostibiais",
        "Core",
        "Adutores"
      ]
    },
    "equipment": [
      "Demarcação de Solo (Cones / Linha de 10m)"
    ],
    "execution": [
      "Inicie em posição de sprint na linha de partida.",
      "Corra em velocidade máxima até a linha oposta.",
      "Toque com a mão na linha ou no solo trocando de direção rapidamente.",
      "Retorne em sprint até a linha inicial."
    ],
    "commonMistakes": [
      {
        "title": "Giro Lento na Mudança de Direção",
        "description": "Perda de tempo vital.",
        "fix": "Baixe o centro de gravidade passos antes de tocar o solo na curva."
      }
    ],
    "biomechanics": {
      "joints": "Fase excêntrica de desaceleração e propulsão concêntrica de sprint.",
      "movementPatterns": "Sprint com mudança de sentido.",
      "stabilization": "Controle multidirecional pélvico.",
      "forceTransfer": "Vetor de força horizontal dinâmico."
    },
    "proTip": "Alterne a mão de toque no chão a cada volta para distribuir o desgaste muscular.",
    "variations": [
      "Shuttle Run 25ft",
      "Cone Drill Shuttle"
    ],
    "progressions": [
      "Corrida Leve",
      "Shuttle Run em Tiro"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "seated_dumbbell_press",
    "number": 32,
    "title": "DESENVOLVIMENTO SENTADO",
    "translation": "Seated Dumbbell Shoulder Press",
    "category": "FORÇA",
    "secondaryCategory": "HALTERES",
    "imageUrl": "https://lh3.googleusercontent.com/d/1y1RK3o2JiUIeoBOS9RE3_PdPAamNSe6t",
    "purpose": "Hipertrofia e força de ombros isolando a ação dos membros inferiores.",
    "targetMuscles": {
      "primary": [
        "Deltoide Anterior",
        "Deltoide Lateral",
        "Tríceps Braquial"
      ],
      "secondary": [
        "Trapézio",
        "Peitoral Superior"
      ]
    },
    "equipment": [
      "Banco com Encosto a 90 Graus",
      "Halteres"
    ],
    "execution": [
      "Sente-se no banco com as costas bem apoiadas.",
      "Eleve os halteres na altura dos ombros com palmas para a frente.",
      "Empurre os pesos para cima até a extensão dos cotovelos.",
      "Abaixe de forma controlada até a altura do queixo."
    ],
    "commonMistakes": [
      {
        "title": "Arquear Excessivamente a Lombar",
        "description": "Muda a angulação para supino inclinado.",
        "fix": "Mantenha o abdômen contraído e lombar colada no encosto."
      }
    ],
    "biomechanics": {
      "joints": "Abdução e flexão de ombro com extensão de cotovelo.",
      "movementPatterns": "Empurrar vertical sentado.",
      "stabilization": "Suporte do encosto.",
      "forceTransfer": "Focus isolado em ombros."
    },
    "proTip": "Não bata os halteres no topo; mantenha a tensão nos deltoides.",
    "variations": [
      "Standing DB Press",
      "Arnold Press"
    ],
    "progressions": [
      "Press no Banco",
      "Seated DB Press"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "devil_press",
    "number": 33,
    "title": "DEVIL PRESS",
    "translation": "Burpee + Snatch Duplo com Halteres",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "HALTERES",
    "imageUrl": "https://lh3.googleusercontent.com/d/1Fq2n1jBz_w6ZIT48zrgI7-wsv23gi_zU",
    "purpose": "Um dos exercícios metabólicos mais exigentes do CrossFit, combinando o Burpee com o Snatch Duplo.",
    "targetMuscles": {
      "primary": [
        "Peitoral",
        "Deltoides",
        "Glúteos",
        "Quadríceps"
      ],
      "secondary": [
        "Tríceps",
        "Eretores",
        "Isquiostibiais",
        "Core"
      ]
    },
    "equipment": [
      "Par de Halteres (Dumbbells)"
    ],
    "execution": [
      "Segurando dois halteres no solo, faça o burpee com o peito tocando o chão entre os pesos.",
      "Suba afastando os pés e posicionando os halteres entre as pernas.",
      "Execute o balanço de quadril projetando ambos os halteres diretamente para cima da cabeça em movimento único.",
      "Retorne os halteres ao solo sob controle para a repetição seguinte."
    ],
    "commonMistakes": [
      {
        "title": "Levantar os Halteres com as Costas Curvadas",
        "description": "Alto risco para a lombar.",
        "fix": "Estufe o peito e use o impulso explosivo do quadril."
      }
    ],
    "biomechanics": {
      "joints": "Burpee completo seguido de snatch duplo balístico.",
      "movementPatterns": "Movimento metabólico de alta complexidade.",
      "stabilization": "Rigidez do core e ombros overhead.",
      "forceTransfer": "Quadril para os halteres no alto."
    },
    "proTip": "Use o balanço dos halteres entre as pernas como no KB Swing para ganhar impulso.",
    "variations": [
      "Single-Dumbbell Devil Press",
      "Alternative Devil Press"
    ],
    "progressions": [
      "DB Burpee",
      "Devil Press"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "double_under",
    "number": 34,
    "title": "DOUBLE UNDER (DUPLO SALTO DE CORDA)",
    "translation": "Salto Duplo na Corda de Velocidade",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "CORDA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1uUfxCkMddGDcVidObduFKy8zekoHVRX6",
    "purpose": "Agilidade, coordenação motora, resistência de panturrilhas e capacidade anaeróbica.",
    "targetMuscles": {
      "primary": [
        "Gastrocnêmio",
        "Sóleo",
        "Antebraços"
      ],
      "secondary": [
        "Quadríceps",
        "Core",
        "Ombros"
      ]
    },
    "equipment": [
      "Corda de Velocidade (Speed Rope)"
    ],
    "execution": [
      "Mantenha os cotovelos próximos às costelas e pulsos relaxados.",
      "Salte verticalmente com o corpo ereto.",
      "Gire a corda duas vezes com um movimento rápido do pulso a cada salto único."
    ],
    "commonMistakes": [
      {
        "title": "Dobrar os Joelhos para Trás (Pike Jump)",
        "description": "Desperdiça energia.",
        "fix": "Mantenha as pernas estendidas e salte na ponta dos pés."
      }
    ],
    "biomechanics": {
      "joints": "Pliometria contínua de tornozelo com rotação rápida de pulso.",
      "movementPatterns": "Salto vertical ritmado.",
      "stabilization": "Postura ereta constante.",
      "forceTransfer": "Mola elástica do tendão de Aquiles."
    },
    "proTip": "A velocidade vem do movimento do pulso, não do giro do braço inteiro.",
    "variations": [
      "Single Under",
      "Triple Under"
    ],
    "progressions": [
      "Single Under Alto",
      "Double Under"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "back_extension",
    "number": 35,
    "title": "EXTENSÃO DE TRONCO (HIP/BACK EXTENSION)",
    "translation": "Extensão de Lombar no Banco Romano / GHD",
    "category": "CORE",
    "secondaryCategory": "PESO CORPORAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1BSFKdu6PIu1EN3JQfeWnu41wRn7WXlOT",
    "purpose": "Fortalecimento seguro da cadeia posterior, eretores de coluna e glúteos.",
    "targetMuscles": {
      "primary": [
        "Eretores da Espinha",
        "Glúteo Máximo"
      ],
      "secondary": [
        "Isquiostibiais"
      ]
    },
    "equipment": [
      "Banco Romano / Máquina GHD"
    ],
    "execution": [
      "Posicione o quadril sobre a almofada do banco romano.",
      "Abaixe o tronco dobrando na cintura.",
      "Suba o tronco até alinhar a coluna com as pernas, sem hiperextender."
    ],
    "commonMistakes": [
      {
        "title": "Hiperextender a Coluna no Topo",
        "description": "Comprime as vértebras lombares.",
        "fix": "Pare o movimento assim que o corpo formar uma linha reta."
      }
    ],
    "biomechanics": {
      "joints": "Flexão e extensão lombar e coxofemoral.",
      "movementPatterns": "Extensão posterior guiada.",
      "stabilization": "Suporte dos membros inferiores.",
      "forceTransfer": "Cadeia posterior ativada."
    },
    "proTip": "Cruze os braços no peito ou segure um anilha para aumentar a intensidade.",
    "variations": [
      "Weighted Back Extension",
      "Single-Leg Extension"
    ],
    "progressions": [
      "Good Morning Leve",
      "Back Extension"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "isometric_hold",
    "number": 36,
    "title": "EXTENSÃO ISOMÉTRICA (SUPERMAN HOLD)",
    "translation": "Sustentação Isométrica da Cadeia Posterior",
    "category": "CORE",
    "secondaryCategory": "PESO CORPORAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1vRjrcyV8AQaKsetsSI_OSlWyLbtWbJP3",
    "purpose": "Resistência postural isométrica para a musculatura das costas e glúteos.",
    "targetMuscles": {
      "primary": [
        "Eretores da Espinha",
        "Glúteos"
      ],
      "secondary": [
        "Deltoide Posterior",
        "Isquiostibiais"
      ]
    },
    "equipment": [
      "Colchonete AbMat"
    ],
    "execution": [
      "Deite-se de barriga para baixo no solo com braços estendidos à frente.",
      "Eleve peito, braços e pernas do chão simultaneamente.",
      "Sustente a posição imóvel durante o tempo estabelecido."
    ],
    "commonMistakes": [
      {
        "title": "Hiperestender o Pescoço",
        "description": "Tensão cervical.",
        "fix": "Mantenha o olhar fixo no chão mantendo o pescoço neutro."
      }
    ],
    "biomechanics": {
      "joints": "Extensão isométrica sustentada de coluna e quadril.",
      "movementPatterns": "Arqueamento posterior estático.",
      "stabilization": "Isometria dorsal total.",
      "forceTransfer": "Resistência postural sem carga externa."
    },
    "proTip": "Esprema os glúteos o tempo todo para proteger a região lombar.",
    "variations": [
      "Arch Body Hold",
      "Superman Alternado"
    ],
    "progressions": [
      "Superman Hold 15s",
      "Arch Hold 45s"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "farmers_carry",
    "number": 37,
    "title": "FARMERS CARRY (CARGA DO FAZENDEIRO)",
    "translation": "Carga com Halteres / Kettlebells nas Mãos",
    "category": "STRONGMAN",
    "secondaryCategory": "KETTLEBELL",
    "imageUrl": "https://lh3.googleusercontent.com/d/17rNJu3IHvAukQN3cSXwcyE0yVa3RuTZP",
    "purpose": "Força brutal de pegada, estabilidade escapular, fortalecimento de core e ombros.",
    "targetMuscles": {
      "primary": [
        "Antebraço / Pegada",
        "Trapézio",
        "Core"
      ],
      "secondary": [
        "Quadríceps",
        "Glúteos",
        "Panturrilhas"
      ]
    },
    "equipment": [
      "Kettlebells Pesados",
      "Halteres ou Pegadores de Farmer"
    ],
    "execution": [
      "Levante dois pesos pesados do chão com técnica correta de Deadlift.",
      "Estufe o peito, encaixe as escápulas para trás e contraia o abdômen.",
      "Caminhe com passadas firmes por uma determinada distância."
    ],
    "commonMistakes": [
      {
        "title": "Deixar os Ombros Caírem para Frente",
        "description": "Perda da postura ideal.",
        "fix": "Encaixe as escápulas mantendo os ombros ativos."
      }
    ],
    "biomechanics": {
      "joints": "Carga pendular simétrica sob caminhada bípede.",
      "movementPatterns": "Transporte bilateral de carga.",
      "stabilization": "Estabilidade escapular e da coluna.",
      "forceTransfer": "Sustentação manual pesada."
    },
    "proTip": "Não corra; dê passos cadenciados mantendo a postura ereta.",
    "variations": [
      "Heavy Farmer Walk",
      "Trap Bar Carry"
    ],
    "progressions": [
      "Farmer Carry Leve",
      "Heavy Farmer Carry"
    ],
    "isMostUsed": true,
    "difficulty": "Iniciante"
  },
  {
    "id": "floor_press",
    "number": 38,
    "title": "FLOOR PRESS (SUPINO NO CHÃO)",
    "translation": "Supino no Solo com Barra ou Halteres",
    "category": "LEVANTAMENTOS DE FORÇA",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1RkjXw-k6rFHVDmTMFy2_55KqPJZGt9tb",
    "purpose": "Fortalecimento de lockout de tríceps e peitoral limitando a amplitude no solo.",
    "targetMuscles": {
      "primary": [
        "Tríceps Braquial",
        "Peitoral Maior"
      ],
      "secondary": [
        "Deltoide Anterior"
      ]
    },
    "equipment": [
      "Barra Olímpica ou Halteres",
      "Solo / Colchonete"
    ],
    "execution": [
      "Deite-se no chão com joelhos flexionados e pés firmes.",
      "Segure a barra ou halteres acima do peito.",
      "Abaixe até que os cotovelos toquem suavemente o solo.",
      "Empurre de volta à extensão total dos braços."
    ],
    "commonMistakes": [
      {
        "title": "Bater os Cotovelos com Força no Solo",
        "description": "Causa dor articular.",
        "fix": "Toque suavemente os cotovelos no chão com total controle."
      }
    ],
    "biomechanics": {
      "joints": "Bloqueio da amplitude de flexão de ombro no piso.",
      "movementPatterns": "Empurrar horizontal limitado.",
      "stabilization": "Apoio total das costas no chão.",
      "forceTransfer": "Transferência concêntrica pura."
    },
    "proTip": "Excelente alternativa de empurrar para quem tem desconforto nos ombros no Supino.",
    "variations": [
      "DB Floor Press",
      "Single-Arm Floor Press"
    ],
    "progressions": [
      "Flexão no Solo",
      "Floor Press"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "front_squat",
    "number": 39,
    "title": "FRONT SQUAT (AGACHAMENTO FRONTAL)",
    "translation": "Agachamento com Barra no Rack Frontal",
    "category": "AGACHAMENTOS",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1Wgi8hUlaXyLXQnu1d36DwHU8S849arLE",
    "purpose": "Desenvolvimento de força pura de quadríceps e sustentação vertical do tronco.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Eretores da Espinha",
        "Glúteo Máximo"
      ],
      "secondary": [
        "Deltoide Anterior",
        "Core"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Rack de Agachamento"
    ],
    "execution": [
      "Apoie a barra nos ombros anteriores (Rack Frontal) com cotovelos bem elevados.",
      "Mantenha os pés na largura dos ombros e peito bem alto.",
      "Agache profundamente mantendo os cotovelos apontados para a frente.",
      "Suba empurrando o chão e mantendo o tronco ereto."
    ],
    "commonMistakes": [
      {
        "title": "Deixar os Cotovelos Caírem",
        "description": "A barra rola e cai dos ombros.",
        "fix": "Mantenha os cotovelos elevados paralelamente ao chão."
      }
    ],
    "biomechanics": {
      "joints": "Agachamento profundo com vetor de massa anterior.",
      "movementPatterns": "Domínio de joelho com carga frontal.",
      "stabilization": "Torácica superior extrema.",
      "forceTransfer": "Verticalização total."
    },
    "proTip": "Apoie a barra nos ombros e use apenas as pontas dos dedos para equilibrar, sem apertar a barra.",
    "variations": [
      "Cross-Arm Front Squat",
      "Pause Front Squat"
    ],
    "progressions": [
      "Goblet Squat",
      "Front Squat"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "ghd_sit_up",
    "number": 40,
    "title": "GHD SIT-UP",
    "translation": "Abdominal de Amplitude Completa no GHD",
    "category": "CORE",
    "secondaryCategory": "OUTROS",
    "imageUrl": "https://lh3.googleusercontent.com/d/15AgWrwbrBLTHeHU-03_oxwUK05qUjobX",
    "purpose": "Potência abdominal de amplitude máxima e fortalecimento explosivo de flexores de quadril.",
    "targetMuscles": {
      "primary": [
        "Reto Abdominal",
        "Iliopsoas",
        "Reto Femoral"
      ],
      "secondary": [
        "Oblíquos"
      ]
    },
    "equipment": [
      "Aparelho GHD (Glute Ham Developer)"
    ],
    "execution": [
      "Sente-se no GHD prendendo os pés firmemente nos rolos.",
      "Desça o tronco para trás até tocar com as mãos na base ou chão.",
      "Suba de forma explosiva estendendo os joelhos com força para impulsionar o tronco até a vertical."
    ],
    "commonMistakes": [
      {
        "title": "Subir Usando Apenas o Abdômen sem Usar as Pernas",
        "description": "Gera extrema sobrecarga na lombar.",
        "fix": "Estenda os joelhos com força no início da subida."
      }
    ],
    "biomechanics": {
      "joints": "Extensão e flexão extrema de coluna e quadril.",
      "movementPatterns": "Flexão explosiva de tronco estendida.",
      "stabilization": "Suporte dos pés no ancoradouro.",
      "forceTransfer": "Perda/ganho de aceleração em arco."
    },
    "proTip": "Movimento de alta exigência! Comece com amplitude parcial para evitar lesões musculares abdominais.",
    "variations": [
      "Parallel GHD Sit-Up",
      "Weighted GHD Sit-Up"
    ],
    "progressions": [
      "AbMat Sit-Up",
      "GHD Sit-Up Parcial",
      "GHD Sit-Up Completo"
    ],
    "isMostUsed": false,
    "difficulty": "Avançado"
  },
  {
    "id": "glute_ham_raise",
    "number": 41,
    "title": "GLUTE HAM RAISE (GHR)",
    "translation": "Flexão de Joelhos na Máquina GHD",
    "category": "CORE",
    "secondaryCategory": "OUTROS",
    "imageUrl": "https://lh3.googleusercontent.com/d/13eeiI2SV0Is0H2VPWYgCeE81YQ2klrs4",
    "purpose": "Fortalecimento excêntrico profundo de isquiostibiais e prevenção de lesões de joelho.",
    "targetMuscles": {
      "primary": [
        "Isquiostibiais",
        "Gastrocnêmio"
      ],
      "secondary": [
        "Glúteo Máximo",
        "Eretores"
      ]
    },
    "equipment": [
      "Aparelho GHD"
    ],
    "execution": [
      "Ajoelhe-se na almofada do GHD com calcanhares presos nos rolos.",
      "Abaixe o corpo para a frente mantendo quadril e joelhos alinhados.",
      "Puxe o corpo de volta para a vertical flexionando os joelhos e contraindo os posteriores de coxa."
    ],
    "commonMistakes": [
      {
        "title": "Dobrar o Quadril na Descida",
        "description": "Substitui a flexão de joelho por flexão de quadril.",
        "fix": "Mantenha o corpo alinhado da cabeça aos joelhos."
      }
    ],
    "biomechanics": {
      "joints": "Flexão concêntrica e excêntrica pesada de joelho.",
      "movementPatterns": "Flexão de joelho de cadeia fechada.",
      "stabilization": "Controle pélvico total.",
      "forceTransfer": "Contração pura da cadeia posterior."
    },
    "proTip": "Use empurrão leve com as mãos no chão se necessário para ajudar na subida.",
    "variations": [
      "Nordic Hamstring Curl",
      "Assisted GHR"
    ],
    "progressions": [
      "Hamstring Curl na Bola",
      "GHR Assisted",
      "GHR Unassisted"
    ],
    "isMostUsed": false,
    "difficulty": "Avançado"
  },
  {
    "id": "goblet_squat",
    "number": 42,
    "title": "GOBLET SQUAT (AGACHAMENTO CÁLICE)",
    "translation": "Agachamento Segurando Kettlebell ao Peito",
    "category": "AGACHAMENTOS",
    "secondaryCategory": "KETTLEBELL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1JNx8he2u9z61DeOXpuh9whSHseRTvA-6",
    "purpose": "Padrão ouro de aprendizado de agachamento ereto, mobilidade de quadril e tornozelos.",
    "targetMuscles": {
      "primary": [
        "Quadríceps",
        "Glúteo Máximo"
      ],
      "secondary": [
        "Core",
        "Deltoides",
        "Adutores"
      ]
    },
    "equipment": [
      "Kettlebell ou Halter"
    ],
    "execution": [
      "Segure um kettlebell pelas alças na altura do peito.",
      "Posicione os pés levemente mais largos que o quadril.",
      "Agache mantendo o peito alto e cotovelos passando por dentro dos joelhos.",
      "Empurre o chão para subir mantendo o peso colado ao peito."
    ],
    "commonMistakes": [
      {
        "title": "Joelhos Caindo para Dentro",
        "description": "Valgo dinâmico.",
        "fix": "Empurre os joelhos para fora com os cotovelos no fundo."
      }
    ],
    "biomechanics": {
      "joints": "Agachamento profundo com contrabalanço anterior.",
      "movementPatterns": "Agachamento básico perfeito.",
      "stabilization": "Apoio de carga no esterno.",
      "forceTransfer": "Carga centralizada fluida."
    },
    "proTip": "O peso à frente serve de contrapeso facilitando o agachamento profundo com tronco ereto.",
    "variations": [
      "Double KB Goblet Squat",
      "Elevated Heel Goblet Squat"
    ],
    "progressions": [
      "Air Squat",
      "Goblet Squat"
    ],
    "isMostUsed": true,
    "difficulty": "Iniciante"
  },
  {
    "id": "woodchopper",
    "number": 43,
    "title": "GOLPE MADEIREIRO (WOODCHOPPER)",
    "translation": "Rotação de Tronco Diagonal com Carga",
    "category": "CORE",
    "secondaryCategory": "HALTERES",
    "imageUrl": "https://lh3.googleusercontent.com/d/1Gb3mV7Y5_VUXFx0hc93sbeSJ0VQfVOVh",
    "purpose": "Fortalecimento rotacional e anti-rotacional da parede abdominal e oblíquos.",
    "targetMuscles": {
      "primary": [
        "Oblíquo Interno e Externo",
        "Transverso do Abdômen"
      ],
      "secondary": [
        "Deltoides",
        "Glúteos"
      ]
    },
    "equipment": [
      "Halter",
      "Kettlebell ou Polia/Elástico"
    ],
    "execution": [
      "Segure o peso com ambas as mãos acima de um dos ombros.",
      "Gire o tronco em diagonal para baixo trazendo o peso até o lado oposto do quadril.",
      "Retorne de forma controlada à posição inicial."
    ],
    "commonMistakes": [
      {
        "title": "Girar Apenas os Braços Sem Movimentar o Quadril",
        "description": "Sobrecarrega os ombros.",
        "fix": "Pivoteie o pé de trás acompanhando a rotação do quadril."
      }
    ],
    "biomechanics": {
      "joints": "Rotação e flexão oblíqua de coluna e quadril.",
      "movementPatterns": "Rotação diagonal integrada.",
      "stabilization": "Core rotacional dinâmico.",
      "forceTransfer": "Sincronia ombro-pelve."
    },
    "proTip": "Pense no movimento de cortar uma árvore com um machado.",
    "variations": [
      "Low-to-High Woodchopper",
      "Cable Woodchopper"
    ],
    "progressions": [
      "Russian Twist",
      "Woodchopper com Halter"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "good_morning",
    "number": 44,
    "title": "GOOD MORNING (BOM DIA)",
    "translation": "Flexão de Quadril com Barra nas Costas",
    "category": "LEVANTAMENTOS DE FORÇA",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1EUSZvlmlEHsbctAdiJ-hbIxN4AC4pwfU",
    "purpose": "Isolamento de hip hinge para fortalecer eretores, isquiostibiais e glúteos.",
    "targetMuscles": {
      "primary": [
        "Isquiostibiais",
        "Glúteo Máximo",
        "Eretores da Espinha"
      ],
      "secondary": [
        "Core"
      ]
    },
    "equipment": [
      "Barra Olímpica e Anilhas Leves"
    ],
    "execution": [
      "Apoie a barra no trapézio como no Agachamento Costas.",
      "Flexione levemente os joelhos e projete o quadril para trás.",
      "Incline o tronco à frente mantendo a coluna rígida até ficar quase paralela ao chão.",
      "Estenda o quadril contraindo os glúteos para retornar à posição ereta."
    ],
    "commonMistakes": [
      {
        "title": "Curvar a Lombar na Descida",
        "description": "Risco de lesão em L4/L5.",
        "fix": "Mantenha o peito aberto e apenas dobre no quadril."
      }
    ],
    "biomechanics": {
      "joints": "Flexão pura de quadril com braço de alavanca longo axial.",
      "movementPatterns": "Hip Hinge de sobrecarga posterior.",
      "stabilization": "Rigidez intervertebral máxima.",
      "forceTransfer": "Cadeia posterior em tensão."
    },
    "proTip": "Comece com pouca carga para dominar o padrão antes de subir o peso.",
    "variations": [
      "Seated Good Morning",
      "Zercher Good Morning"
    ],
    "progressions": [
      "RDL",
      "Good Morning"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "handstand_push_up",
    "number": 45,
    "title": "HANDSTAND PUSH-UP (HSPU)",
    "translation": "Flexão de Braço em Bananeira na Parede",
    "category": "GINÁSTICOS",
    "secondaryCategory": "PESO CORPORAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1VExem5rtwtEJDY88lACW02qqEO64jsOM",
    "purpose": "Força vertical de empurrar de membros superiores sustentando o próprio peso do corpo.",
    "targetMuscles": {
      "primary": [
        "Deltoides",
        "Tríceps Braquial",
        "Trapézio Superior"
      ],
      "secondary": [
        "Peitoral Superior",
        "Core"
      ]
    },
    "equipment": [
      "Parede",
      "Colchonete AbMat"
    ],
    "execution": [
      "Lance-se em parada de mão contra a parede.",
      "Abaixe a cabeça até tocar suavemente no colchonete formando um tripé com as mãos.",
      "Realize o Kipping trazendo os joelhos ao peito e chutando para cima ou empurre estritamente (Strict).",
      "Estenda totalmente os cotovelos travando acima da cabeça."
    ],
    "commonMistakes": [
      {
        "title": "Mãos Alinhadas com a Cabeça",
        "description": "Perda da base de tripé estável.",
        "fix": "Posicione a cabeça à frente da linha das mãos formando um triângulo."
      }
    ],
    "biomechanics": {
      "joints": "Flexão e extensão de ombro em inversão gravicional.",
      "movementPatterns": "Empurrar vertical invertido.",
      "stabilization": "Alinhamento e rigidez de tronco.",
      "forceTransfer": "Impulso vertical de braços e pernas."
    },
    "proTip": "No Kipping, chute as pernas para o teto e empurre a parede ao mesmo tempo.",
    "variations": [
      "Strict HSPU",
      "Deficit HSPU"
    ],
    "progressions": [
      "Pike Push-Up",
      "Wall Walk",
      "HSPU"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "handstand_walk",
    "number": 46,
    "title": "HANDSTAND WALK",
    "translation": "Caminhada de Banadeira sobre as Mãos",
    "category": "GINÁSTICOS",
    "secondaryCategory": "PESO CORPORAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1qe4hXBYr02nSxyHQCOKZyocyAu2YOZaY",
    "purpose": "Equilíbrio dinâmico em inversão, força de ombros e controle proprioceptivo.",
    "targetMuscles": {
      "primary": [
        "Deltoides",
        "Trapézio",
        "Serrátil Anterior"
      ],
      "secondary": [
        "Core",
        "Antebraços",
        "Tríceps"
      ]
    },
    "equipment": [
      "Espaço Livre e Plano"
    ],
    "execution": [
      "Fique em parada de mão com o corpo alinhado.",
      "Incline o centro de gravidade levemente para a frente.",
      "Dê passos com as mãos mantendo os braços estendidos e o core ativo."
    ],
    "commonMistakes": [
      {
        "title": "Arquear a Coluna em 'Banana'",
        "description": "Perda do centro de gravidade.",
        "fix": "Contraia glúteos e abdômen mantendo pernas juntas."
      }
    ],
    "biomechanics": {
      "joints": "Transferência alternada de carga em ombros em inversão.",
      "movementPatterns": "Locomoção em inversão.",
      "stabilization": "Propriocepção e equilíbrio de punhos.",
      "forceTransfer": "Deslocamento contínuo sobre as mãos."
    },
    "proTip": "Pressione os dedos contra o chão para ajustar pequenos desequilíbrios.",
    "variations": [
      "Obstacle HS Walk",
      "Ramp HS Walk"
    ],
    "progressions": [
      "Handstand Hold Parede",
      "HS Shoulder Taps",
      "HS Walk"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "hang_power_clean",
    "number": 47,
    "title": "HANG POWER CLEAN",
    "translation": "Clean ao Peito Saindo da Suspensão",
    "category": "LEVANTAMENTOS OLÍMPICOS",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1yfQLHOK0BVtpx-TCivBN0Z9OlD5HWgJh",
    "purpose": "Aceleração de quadril sem a fase de puxada do solo e facilidade de repetições em WODs.",
    "targetMuscles": {
      "primary": [
        "Glúteos",
        "Isquiostibiais",
        "Trapézio"
      ],
      "secondary": [
        "Quadríceps",
        "Core",
        "Antebraços"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Anilhas Bumper"
    ],
    "execution": [
      "Parta da posição em pé com a barra na altura do quadril.",
      "Incline o tronco flexionando o quadril até a barra ficar acima dos joelhos.",
      "Dispare a extensão tripla e receba a barra no rack frontal em pé.",
      "Estenda joelhos e quadril para finalizar."
    ],
    "commonMistakes": [
      {
        "title": "Arredondar as Costas na Suspensão",
        "description": "Perda de tração.",
        "fix": "Mantenha as escápulas presas e peito aberto."
      }
    ],
    "biomechanics": {
      "joints": "Extensão explosiva de quadril a partir da meia-altura.",
      "movementPatterns": "Clean de suspensão rápido.",
      "stabilization": "Cadeia posterior.",
      "forceTransfer": "Quadril para os ombros."
    },
    "proTip": "Mantenha a barra colada nas coxas na fase de descida para ciclar mais rápido.",
    "variations": [
      "Dumbbell Hang Power Clean",
      "High Hang Clean"
    ],
    "progressions": [
      "Deadlift",
      "Hang Power Clean"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "hang_power_snatch",
    "number": 48,
    "title": "HANG POWER SNATCH",
    "translation": "Snatch Overhead Saindo da Suspensão",
    "category": "LEVANTAMENTOS OLÍMPICOS",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1VlDz-btRTEwkOPd68oMummg2krjo0ahY",
    "purpose": "Velocidade de extensão de quadril e ciclagem rápida de Snatch para provas de endurance.",
    "targetMuscles": {
      "primary": [
        "Glúteo Máximo",
        "Deltoides",
        "Isquiostibiais"
      ],
      "secondary": [
        "Trapézio",
        "Core",
        "Tríceps"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Anilhas Bumper"
    ],
    "execution": [
      "Fique em pé com pegada larga de Snatch.",
      "Desça a barra flexionando o quadril até acima dos joelhos.",
      "Estenda o quadril explosivamente e leve a barra direto para cima da cabeça.",
      "Receba com pernas flexionadas acima da paralela e trave os cotovelos."
    ],
    "commonMistakes": [
      {
        "title": "Afastar a Barra do Corpo",
        "description": "Perda do equilíbrio overhead.",
        "fix": "Puxe a barra perto do abdômen e peito."
      }
    ],
    "biomechanics": {
      "joints": "Extensão tripla rápida com encaixe overhead.",
      "movementPatterns": "Snatch balístico de suspensão.",
      "stabilization": "Estabilidade overhead.",
      "forceTransfer": "Tração contínua."
    },
    "proTip": "Use o ciclo de estiramento do quadril ao tocar na coxa para impulsionar o peso.",
    "variations": [
      "DB Hang Power Snatch",
      "Muscle Snatch"
    ],
    "progressions": [
      "Power Snatch",
      "Hang Power Snatch"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "high_knees",
    "number": 49,
    "title": "JOELHOS ALTOS (HIGH KNEES)",
    "translation": "Corrida Estacionária de Alta Frequência",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "CARDIO",
    "imageUrl": "https://lh3.googleusercontent.com/d/168zwhF7a_GHMoqU1_8g8Y1ofUtW4e204",
    "purpose": "Elevação rápida de frequência cardíaca, fortalecimento de flexores de quadril e cadência de corrida.",
    "targetMuscles": {
      "primary": [
        "Iliopsoas",
        "Quadríceps",
        "Gastrocnêmio"
      ],
      "secondary": [
        "Core",
        "Panturrilhas"
      ]
    },
    "equipment": [
      "Peso Corporal"
    ],
    "execution": [
      "Fique em pé com pés na largura do quadril.",
      "Corra no lugar elevando alternadamente os joelhos até a altura do quadril.",
      "Mantenha o tronco ereto e braços flexionados em 90 graus acompanhando o ritmo."
    ],
    "commonMistakes": [
      {
        "title": "Inclinar o Tronco para Trás",
        "description": "Diminui o trabalho do abdômen.",
        "fix": "Mantenha o tronco levemente inclinado para a frente."
      }
    ],
    "biomechanics": {
      "joints": "Flexão/extensão rápida e cíclica de quadril e joelho.",
      "movementPatterns": "Corrida estacionária pliométrica.",
      "stabilization": "Postura ereta do tronco.",
      "forceTransfer": "Ciclo metabólico acelerado."
    },
    "proTip": "Mantenha a aterrissagem leve na ponta dos pés para minimizar impacto.",
    "variations": [
      "High Knees com Salto",
      "High Knees no Lado"
    ],
    "progressions": [
      "Corrida Estacionária",
      "High Knees Sprints"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "squat_clean",
    "number": 50,
    "title": "SQUAT CLEAN",
    "translation": "Squat Clean (Clean Completo Agachado)",
    "category": "LEVANTAMENTOS OLÍMPICOS",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1QTilA6DD3Xf5Xbe9QMJDabScse7oMBM9",
    "purpose": "Execução do Clean recebendo a barra em agachamento profundo.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Quadríceps"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Anilhas Olímpicas"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do SQUAT CLEAN.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de levantamentos olímpicos.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no SQUAT CLEAN.",
    "variations": [
      "SQUAT CLEAN com Pausa",
      "SQUAT CLEAN Unilateral"
    ],
    "progressions": [
      "Versão Educativa do SQUAT CLEAN",
      "SQUAT CLEAN com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Avançado"
  },
  {
    "id": "squat_snatch",
    "number": 51,
    "title": "SQUAT SNATCH",
    "translation": "Squat Snatch (Snatch Completo)",
    "category": "LEVANTAMENTOS OLÍMPICOS",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1fMmsV-ivNGOE_e7hwNhwm_YC3-C1yXhs",
    "purpose": "Arranco olímpico completo com recepção em agachamento profundo com a barra acima da cabeça.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Quadríceps"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Anilhas Olímpicas"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do SQUAT SNATCH.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de levantamentos olímpicos.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no SQUAT SNATCH.",
    "variations": [
      "SQUAT SNATCH com Pausa",
      "SQUAT SNATCH Unilateral"
    ],
    "progressions": [
      "Versão Educativa do SQUAT SNATCH",
      "SQUAT SNATCH com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "single_unders",
    "number": 52,
    "title": "SINGLE UNDERS",
    "translation": "Salto Simples de Corda",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "CORDA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1ocl9Ull1ZVx7enmTne2DRicjpRG8Q0C5",
    "purpose": "Salto contínuo de corda com uma passagem da corda a cada salto.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Corda de Salto"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do SINGLE UNDERS.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de condicionamento.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no SINGLE UNDERS.",
    "variations": [
      "SINGLE UNDERS com Pausa",
      "SINGLE UNDERS Unilateral"
    ],
    "progressions": [
      "Versão Educativa do SINGLE UNDERS",
      "SINGLE UNDERS com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "strict_press",
    "number": 53,
    "title": "STRICT PRESS",
    "translation": "Desenvolvimento Estrito de Ombros",
    "category": "BARRA",
    "secondaryCategory": "COMBATE",
    "imageUrl": "https://lh3.googleusercontent.com/d/1T1Tz181249qsX_ToUYDC2UfP-XW-DBzK",
    "purpose": "Elevação da barra acima da cabeça usando apenas a força dos ombros e braços sem impulso de perna.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Olímpica"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do STRICT PRESS.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de barra.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no STRICT PRESS.",
    "variations": [
      "STRICT PRESS com Pausa",
      "STRICT PRESS Unilateral"
    ],
    "progressions": [
      "Versão Educativa do STRICT PRESS",
      "STRICT PRESS com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "wall_ball_shot",
    "number": 54,
    "title": "WALL BALL SHOT",
    "translation": "Lançamento de Bola na Parede",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "MEDBALL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1xqxZUVEQMLExVdCQrcAnlQ5bb_VyN0Q9",
    "purpose": "Agachamento profundo seguido de arremesso explosivo de bola medicinal no alvo.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Medicine Ball",
      "Alvo na Parede"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do WALL BALL SHOT.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de condicionamento.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no WALL BALL SHOT.",
    "variations": [
      "WALL BALL SHOT com Pausa",
      "WALL BALL SHOT Unilateral"
    ],
    "progressions": [
      "Versão Educativa do WALL BALL SHOT",
      "WALL BALL SHOT com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "toes_to_bar_t2b",
    "number": 55,
    "title": "TOES TO BAR (T2B)",
    "translation": "Pés na Barra",
    "category": "GINÁSTICOS",
    "secondaryCategory": "BARRA FIXA",
    "imageUrl": "https://lh3.googleusercontent.com/d/101P1102LjdyGFbwnTIyh21HDR3x4LlkY",
    "purpose": "Movimento ginástico onde o aluno balança no kipping e toca simultaneamente os pés na barra.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Fixa"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do TOES TO BAR (T2B).",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de ginásticos.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no TOES TO BAR (T2B).",
    "variations": [
      "TOES TO BAR (T2B) com Pausa",
      "TOES TO BAR (T2B) Unilateral"
    ],
    "progressions": [
      "Versão Educativa do TOES TO BAR (T2B)",
      "TOES TO BAR (T2B) com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "thruster_com_barra",
    "number": 56,
    "title": "THRUSTER COM BARRA",
    "translation": "Thruster Olímpico Clássico",
    "category": "BARRA",
    "secondaryCategory": "COMPLEX",
    "imageUrl": "https://lh3.googleusercontent.com/d/1BEFRr0hgoqhVdUqnNCenKX77qhAjZHwe",
    "purpose": "Combinação fluida de Front Squat e Push Press em uma única repetição contínua.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Olímpica"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do THRUSTER COM BARRA.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de barra.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no THRUSTER COM BARRA.",
    "variations": [
      "THRUSTER COM BARRA com Pausa",
      "THRUSTER COM BARRA Unilateral"
    ],
    "progressions": [
      "Versão Educativa do THRUSTER COM BARRA",
      "THRUSTER COM BARRA com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "sumo_deadlift_high_pull_sdhp",
    "number": 57,
    "title": "SUMO DEADLIFT HIGH PULL (SDHP)",
    "translation": "Levantamento Sumo com Puxada Alta",
    "category": "BARRA",
    "secondaryCategory": "POTÊNCIA",
    "imageUrl": "https://lh3.googleusercontent.com/d/13ChuWXiSY3m0g5J1eV5JQq20Ue9bZwjC",
    "purpose": "Puxada explosiva da barra com base larga de pernas até a altura do queixo.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Olímpica"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do SUMO DEADLIFT HIGH PULL (SDHP).",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de barra.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no SUMO DEADLIFT HIGH PULL (SDHP).",
    "variations": [
      "SUMO DEADLIFT HIGH PULL (SDHP) com Pausa",
      "SUMO DEADLIFT HIGH PULL (SDHP) Unilateral"
    ],
    "progressions": [
      "Versão Educativa do SUMO DEADLIFT HIGH PULL (SDHP)",
      "SUMO DEADLIFT HIGH PULL (SDHP) com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "step_up_na_caixa",
    "number": 58,
    "title": "STEP-UP NA CAIXA",
    "translation": "Subida Unilateral na Caixa",
    "category": "PESO CORPORAL",
    "secondaryCategory": "CAIXA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1zNYLmj2z6Ep-1Ty9XlpWxjnMHePXW1CP",
    "purpose": "Subida alternativa na caixa mantendo extensão total de quadril.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Caixa Plyométrica"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do STEP-UP NA CAIXA.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de peso corporal.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no STEP-UP NA CAIXA.",
    "variations": [
      "STEP-UP NA CAIXA com Pausa",
      "STEP-UP NA CAIXA Unilateral"
    ],
    "progressions": [
      "Versão Educativa do STEP-UP NA CAIXA",
      "STEP-UP NA CAIXA com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "box_jump",
    "number": 59,
    "title": "BOX JUMP",
    "translation": "Salto Pliométrico na Caixa",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "CAIXA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1qwusjYw0v0K9ojHWDS34k3QRH1lYLZeY",
    "purpose": "Salto com dois pés simultâneos para cima da caixa e aterrissagem estável.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Caixa Plyométrica"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do BOX JUMP.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de condicionamento.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no BOX JUMP.",
    "variations": [
      "BOX JUMP com Pausa",
      "BOX JUMP Unilateral"
    ],
    "progressions": [
      "Versão Educativa do BOX JUMP",
      "BOX JUMP com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "sandbag_carry",
    "number": 60,
    "title": "SANDBAG CARRY",
    "translation": "Carregamento de Saco de Areia",
    "category": "STRONGMAN",
    "secondaryCategory": "CARGA",
    "imageUrl": "https://lh3.googleusercontent.com/d/12RP5eMuk5HKbA5qVidHOwA6lysIvp19L",
    "purpose": "Caminhada de resistência transportando saco de areia pesado abraçado ao peito.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Sandbag (Saco de Areia)"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do SANDBAG CARRY.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de strongman.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no SANDBAG CARRY.",
    "variations": [
      "SANDBAG CARRY com Pausa",
      "SANDBAG CARRY Unilateral"
    ],
    "progressions": [
      "Versão Educativa do SANDBAG CARRY",
      "SANDBAG CARRY com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "sandbag_to_shoulder",
    "number": 61,
    "title": "SANDBAG TO SHOULDER",
    "translation": "Saco de Areia ao Ombro",
    "category": "STRONGMAN",
    "secondaryCategory": "POTÊNCIA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1k76eb5Ud9TwOcAlchxlNUCL80ZbDEf3-",
    "purpose": "Elevação explosiva do saco de areia do chão até o ombro.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Sandbag Heavy"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do SANDBAG TO SHOULDER.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de strongman.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no SANDBAG TO SHOULDER.",
    "variations": [
      "SANDBAG TO SHOULDER com Pausa",
      "SANDBAG TO SHOULDER Unilateral"
    ],
    "progressions": [
      "Versão Educativa do SANDBAG TO SHOULDER",
      "SANDBAG TO SHOULDER com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Avançado"
  },
  {
    "id": "atlas_stone_lift",
    "number": 62,
    "title": "ATLAS STONE LIFT",
    "translation": "Levantamento de Pedra Atlas",
    "category": "STRONGMAN",
    "secondaryCategory": "FORÇA BRUTA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1pyUSzVVi7WHqWyosht8rCtfTSLY4Rrco",
    "purpose": "Extensão de quadril levantando pedra esférica até a plataforma.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Pedra Atlas / Medball Pesada"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do ATLAS STONE LIFT.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de strongman.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no ATLAS STONE LIFT.",
    "variations": [
      "ATLAS STONE LIFT com Pausa",
      "ATLAS STONE LIFT Unilateral"
    ],
    "progressions": [
      "Versão Educativa do ATLAS STONE LIFT",
      "ATLAS STONE LIFT com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Avançado"
  },
  {
    "id": "tire_flip",
    "number": 63,
    "title": "TIRE FLIP",
    "translation": "Tombamento de Pneu de Trator",
    "category": "STRONGMAN",
    "secondaryCategory": "POTÊNCIA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1-Vmr07BO3JvxlyEXK9LzSnFJA_eHmM9w",
    "purpose": "Mecânica de levantamento e empurrão para tombar pneu gigante.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Pneu Agrícola Heavy"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do TIRE FLIP.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de strongman.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no TIRE FLIP.",
    "variations": [
      "TIRE FLIP com Pausa",
      "TIRE FLIP Unilateral"
    ],
    "progressions": [
      "Versão Educativa do TIRE FLIP",
      "TIRE FLIP com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "sled_push",
    "number": 64,
    "title": "SLED PUSH",
    "translation": "Empurrão de Treno / Sled",
    "category": "STRONGMAN",
    "secondaryCategory": "CARDIO FORÇA",
    "imageUrl": "https://lh3.googleusercontent.com/d/14pMAxLL1qHD_2s2hZYA7F-2Ur7L1PyN-",
    "purpose": "Empurrão contínuo de treno pesado sobre gramado ou piso de borracha.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Treno Prowler",
      "Anilhas"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do SLED PUSH.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de strongman.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no SLED PUSH.",
    "variations": [
      "SLED PUSH com Pausa",
      "SLED PUSH Unilateral"
    ],
    "progressions": [
      "Versão Educativa do SLED PUSH",
      "SLED PUSH com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "sled_pull",
    "number": 65,
    "title": "SLED PULL",
    "translation": "Puxada de Treno com Corda",
    "category": "STRONGMAN",
    "secondaryCategory": "DORSAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/15TxxTO_bMcZyP0gBPTfSOE_OMdBSx2Zv",
    "purpose": "Puxada de resistência usando corda ou cinto preso ao treno.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Treno",
      "Corda de Puxada"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do SLED PULL.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de strongman.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no SLED PULL.",
    "variations": [
      "SLED PULL com Pausa",
      "SLED PULL Unilateral"
    ],
    "progressions": [
      "Versão Educativa do SLED PULL",
      "SLED PULL com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "ghd_sit_up",
    "number": 66,
    "title": "GHD SIT-UP",
    "translation": "Abdominal no Aparelho GHD",
    "category": "CORE",
    "secondaryCategory": "APARELHO GHD",
    "imageUrl": "https://lh3.googleusercontent.com/d/1ZmdYEl0khJHymjUDlVEXdEUUPqSW9MHU",
    "purpose": "Abdominal de amplitude total no banco GHD tocando o solo e a estrutura.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Máquina GHD"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do GHD SIT-UP.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de core.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no GHD SIT-UP.",
    "variations": [
      "GHD SIT-UP com Pausa",
      "GHD SIT-UP Unilateral"
    ],
    "progressions": [
      "Versão Educativa do GHD SIT-UP",
      "GHD SIT-UP com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "ghd_back_extension",
    "number": 67,
    "title": "GHD BACK EXTENSION",
    "translation": "Extensão de Tronco no GHD",
    "category": "CORE",
    "secondaryCategory": "POSTERIOR",
    "imageUrl": "https://lh3.googleusercontent.com/d/1_hjhvYt9geXeZkaqxlI0IeyGksvb3_Jc",
    "purpose": "Extensão de glúteo e eretores da espinha na máquina GHD.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Máquina GHD"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do GHD BACK EXTENSION.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de core.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no GHD BACK EXTENSION.",
    "variations": [
      "GHD BACK EXTENSION com Pausa",
      "GHD BACK EXTENSION Unilateral"
    ],
    "progressions": [
      "Versão Educativa do GHD BACK EXTENSION",
      "GHD BACK EXTENSION com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "hip_thrust_com_barra",
    "number": 68,
    "title": "HIP THRUST COM BARRA",
    "translation": "Elevação Pélvica com Barra",
    "category": "BARRA",
    "secondaryCategory": "GLÚTEOS",
    "imageUrl": "https://lh3.googleusercontent.com/d/1VYRqdQVkPZn_RuB_y_Ocfj7OBMSJZ3Hx",
    "purpose": "Extensão hipereficiente de quadril focada em força de glúteos.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Banco"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do HIP THRUST COM BARRA.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de barra.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no HIP THRUST COM BARRA.",
    "variations": [
      "HIP THRUST COM BARRA com Pausa",
      "HIP THRUST COM BARRA Unilateral"
    ],
    "progressions": [
      "Versão Educativa do HIP THRUST COM BARRA",
      "HIP THRUST COM BARRA com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "romanian_deadlift_rdl",
    "number": 69,
    "title": "ROMANIAN DEADLIFT (RDL)",
    "translation": "Levantamento Terra Romeno",
    "category": "BARRA",
    "secondaryCategory": "POSTERIOR",
    "imageUrl": "https://lh3.googleusercontent.com/d/1QDJ8Rd-MQGzlyfw3lQb-a1wHTrlyszKb",
    "purpose": "Flexão de quadril com joelhos semimóveis enfatizando isquiostibiais.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Olímpica"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do ROMANIAN DEADLIFT (RDL).",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de barra.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no ROMANIAN DEADLIFT (RDL).",
    "variations": [
      "ROMANIAN DEADLIFT (RDL) com Pausa",
      "ROMANIAN DEADLIFT (RDL) Unilateral"
    ],
    "progressions": [
      "Versão Educativa do ROMANIAN DEADLIFT (RDL)",
      "ROMANIAN DEADLIFT (RDL) com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Iniciante"
  },
  {
    "id": "deficit_handstand_push_up",
    "number": 70,
    "title": "DEFICIT HANDSTAND PUSH-UP",
    "translation": "HSPU com Déficit de Altura",
    "category": "GINÁSTICOS",
    "secondaryCategory": "PARADA DE MÃO",
    "imageUrl": "https://lh3.googleusercontent.com/d/1Q3z19Dq_4yuSvfkS7KubwYyrd-V_hR5_",
    "purpose": "Flexão em parada de mão com aumento de amplitude usando blocos nas mãos.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Anilhas / Blocos"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do DEFICIT HANDSTAND PUSH-UP.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de ginásticos.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no DEFICIT HANDSTAND PUSH-UP.",
    "variations": [
      "DEFICIT HANDSTAND PUSH-UP com Pausa",
      "DEFICIT HANDSTAND PUSH-UP Unilateral"
    ],
    "progressions": [
      "Versão Educativa do DEFICIT HANDSTAND PUSH-UP",
      "DEFICIT HANDSTAND PUSH-UP com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Avançado"
  },
  {
    "id": "chest_to_bar_pull_up_c2b",
    "number": 71,
    "title": "CHEST TO BAR PULL-UP (C2B)",
    "translation": "Peito na Barra",
    "category": "GINÁSTICOS",
    "secondaryCategory": "BARRA FIXA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1Ka8w7ymEKYq-7SecarYC3DPIRHPBIRB1",
    "purpose": "Barra fixa com kipping puxando o corpo até o peito tocar a barra.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Fixa"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do CHEST TO BAR PULL-UP (C2B).",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de ginásticos.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no CHEST TO BAR PULL-UP (C2B).",
    "variations": [
      "CHEST TO BAR PULL-UP (C2B) com Pausa",
      "CHEST TO BAR PULL-UP (C2B) Unilateral"
    ],
    "progressions": [
      "Versão Educativa do CHEST TO BAR PULL-UP (C2B)",
      "CHEST TO BAR PULL-UP (C2B) com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "butterfly_pull_up",
    "number": 72,
    "title": "BUTTERFLY PULL-UP",
    "translation": "Barra Borboleta",
    "category": "GINÁSTICOS",
    "secondaryCategory": "BARRA FIXA",
    "imageUrl": "https://lh3.googleusercontent.com/d/134JYJnWn-Mt9qR3o7pGBFe03ESp9coTa",
    "purpose": "Movimento cíclico e rápido de barra fixa para alta intensidade em WODs.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Fixa"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do BUTTERFLY PULL-UP.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de ginásticos.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no BUTTERFLY PULL-UP.",
    "variations": [
      "BUTTERFLY PULL-UP com Pausa",
      "BUTTERFLY PULL-UP Unilateral"
    ],
    "progressions": [
      "Versão Educativa do BUTTERFLY PULL-UP",
      "BUTTERFLY PULL-UP com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "dumbbell_renegade_row",
    "number": 73,
    "title": "DUMBBELL RENEGADE ROW",
    "translation": "Remada Renegada em Prancha",
    "category": "HALTERES",
    "secondaryCategory": "CORE & COSTAS",
    "imageUrl": "https://lh3.googleusercontent.com/d/1lwSKEIUJBcBmdYcB73iqiz1NrPa9Px9z",
    "purpose": "Remada alternada de halteres mantendo posição firme de prancha.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Halteres Hexagonais"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do DUMBBELL RENEGADE ROW.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de halteres.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no DUMBBELL RENEGADE ROW.",
    "variations": [
      "DUMBBELL RENEGADE ROW com Pausa",
      "DUMBBELL RENEGADE ROW Unilateral"
    ],
    "progressions": [
      "Versão Educativa do DUMBBELL RENEGADE ROW",
      "DUMBBELL RENEGADE ROW com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "dumbbell_bench_press",
    "number": 74,
    "title": "DUMBBELL BENCH PRESS",
    "translation": "Supino Reto com Halteres",
    "category": "HALTERES",
    "secondaryCategory": "PEITORAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1bBgk97CPixW3mdWKHco_Vv65Ha8RdA37",
    "purpose": "Desenvolvimento peitoral com halteres para maior amplitude de movimento.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Halteres",
      "Banco Reto"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do DUMBBELL BENCH PRESS.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de halteres.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no DUMBBELL BENCH PRESS.",
    "variations": [
      "DUMBBELL BENCH PRESS com Pausa",
      "DUMBBELL BENCH PRESS Unilateral"
    ],
    "progressions": [
      "Versão Educativa do DUMBBELL BENCH PRESS",
      "DUMBBELL BENCH PRESS com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "dumbbell_devil_press",
    "number": 75,
    "title": "DUMBBELL DEVIL PRESS",
    "translation": "Devil Press Unilateral",
    "category": "HALTERES",
    "secondaryCategory": "CONDICIONAMENTO",
    "imageUrl": "https://lh3.googleusercontent.com/d/1XOYrsgbixZuzsN0X06v-n-lfWTU1lvD9",
    "purpose": "Versão com um único halter de burpee e arremesso em movimento contínuo.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Halter"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do DUMBBELL DEVIL PRESS.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de halteres.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no DUMBBELL DEVIL PRESS.",
    "variations": [
      "DUMBBELL DEVIL PRESS com Pausa",
      "DUMBBELL DEVIL PRESS Unilateral"
    ],
    "progressions": [
      "Versão Educativa do DUMBBELL DEVIL PRESS",
      "DUMBBELL DEVIL PRESS com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "kettlebell_goblet_squat",
    "number": 76,
    "title": "KETTLEBELL GOBLET SQUAT",
    "translation": "Agachamento Goblet com KB",
    "category": "KETTLEBELL",
    "secondaryCategory": "AGACHAMENTOS",
    "imageUrl": "https://lh3.googleusercontent.com/d/1XYZHUt8_yyBdNrzpW6FGN5sbgifDGdyc",
    "purpose": "Agachamento segurando o kettlebell junto ao peito em posição frontal.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Quadríceps"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Kettlebell"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do KETTLEBELL GOBLET SQUAT.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de kettlebell.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no KETTLEBELL GOBLET SQUAT.",
    "variations": [
      "KETTLEBELL GOBLET SQUAT com Pausa",
      "KETTLEBELL GOBLET SQUAT Unilateral"
    ],
    "progressions": [
      "Versão Educativa do KETTLEBELL GOBLET SQUAT",
      "KETTLEBELL GOBLET SQUAT com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "kettlebell_windmill",
    "number": 77,
    "title": "KETTLEBELL WINDMILL",
    "translation": "Moinho de Vento com Kettlebell",
    "category": "KETTLEBELL",
    "secondaryCategory": "MOBILIDADE & CORE",
    "imageUrl": "https://lh3.googleusercontent.com/d/1hzACqP7zww1n5v0lfs2I_46lFTDPVnls",
    "purpose": "Flexão lateral e rotação de tronco mantendo o KB acima da cabeça.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Kettlebell"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do KETTLEBELL WINDMILL.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de kettlebell.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no KETTLEBELL WINDMILL.",
    "variations": [
      "KETTLEBELL WINDMILL com Pausa",
      "KETTLEBELL WINDMILL Unilateral"
    ],
    "progressions": [
      "Versão Educativa do KETTLEBELL WINDMILL",
      "KETTLEBELL WINDMILL com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "turkish_get_up_tgu",
    "number": 78,
    "title": "TURKISH GET-UP (TGU)",
    "translation": "Levantamento Turco",
    "category": "KETTLEBELL",
    "secondaryCategory": "ESTABILIDADE",
    "imageUrl": "https://lh3.googleusercontent.com/d/1LBTxRAVoEtspwMCrPwc9NLSQhlRJsrWy",
    "purpose": "Levantamento completo do solo até em pé mantendo carga travada acima da cabeça.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Kettlebell"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do TURKISH GET-UP (TGU).",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de kettlebell.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no TURKISH GET-UP (TGU).",
    "variations": [
      "TURKISH GET-UP (TGU) com Pausa",
      "TURKISH GET-UP (TGU) Unilateral"
    ],
    "progressions": [
      "Versão Educativa do TURKISH GET-UP (TGU)",
      "TURKISH GET-UP (TGU) com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "wall_walk",
    "number": 79,
    "title": "WALL WALK",
    "translation": "Caminhada na Parede para Parada de Mão",
    "category": "GINÁSTICOS",
    "secondaryCategory": "PAREDE",
    "imageUrl": "https://lh3.googleusercontent.com/d/19t5GHqAA0TmYZFtyGLxueh2PsT6pzMJU",
    "purpose": "Subida de pés na parede partingo de prancha até encostar o peito na parede.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Parede"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do WALL WALK.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de ginásticos.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no WALL WALK.",
    "variations": [
      "WALL WALK com Pausa",
      "WALL WALK Unilateral"
    ],
    "progressions": [
      "Versão Educativa do WALL WALK",
      "WALL WALK com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "burpee_box_jump_over",
    "number": 80,
    "title": "BURPEE BOX JUMP OVER",
    "translation": "Burpee com Salto Sobre a Caixa",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "CAIXA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1IONGgVbstmQ00Cq4MgdqfSvpIbqRRM0w",
    "purpose": "Burpee no chão seguido de salto transicionando sobre a caixa.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Caixa Plyométrica"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do BURPEE BOX JUMP OVER.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de condicionamento.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no BURPEE BOX JUMP OVER.",
    "variations": [
      "BURPEE BOX JUMP OVER com Pausa",
      "BURPEE BOX JUMP OVER Unilateral"
    ],
    "progressions": [
      "Versão Educativa do BURPEE BOX JUMP OVER",
      "BURPEE BOX JUMP OVER com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "burpee_toes_to_bar",
    "number": 81,
    "title": "BURPEE TOES TO BAR",
    "translation": "Burpee Integrado ao Pés na Barra",
    "category": "COMPLEX",
    "secondaryCategory": "BARRA FIXA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1y1RK3o2JiUIeoBOS9RE3_PdPAamNSe6t",
    "purpose": "Burpee executado logo abaixo da barra fixa finalizando com um Toes to Bar.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Fixa"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do BURPEE TOES TO BAR.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de complex.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no BURPEE TOES TO BAR.",
    "variations": [
      "BURPEE TOES TO BAR com Pausa",
      "BURPEE TOES TO BAR Unilateral"
    ],
    "progressions": [
      "Versão Educativa do BURPEE TOES TO BAR",
      "BURPEE TOES TO BAR com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Avançado"
  },
  {
    "id": "pegboard_climb",
    "number": 82,
    "title": "PEGBOARD CLIMB",
    "translation": "Subida no Pegboard",
    "category": "GINÁSTICOS",
    "secondaryCategory": "ESCALADA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1Fq2n1jBz_w6ZIT48zrgI7-wsv23gi_zU",
    "purpose": "Subida vertical em prancha de furos alternando pinos de madeira com braços.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Pegboard / Pinos de Madeira"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do PEGBOARD CLIMB.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de ginásticos.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no PEGBOARD CLIMB.",
    "variations": [
      "PEGBOARD CLIMB com Pausa",
      "PEGBOARD CLIMB Unilateral"
    ],
    "progressions": [
      "Versão Educativa do PEGBOARD CLIMB",
      "PEGBOARD CLIMB com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Avançado"
  },
  {
    "id": "skierg",
    "number": 83,
    "title": "SKIERG",
    "translation": "Ergômetro de Esqui (Concept2)",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "CARDIO",
    "imageUrl": "https://lh3.googleusercontent.com/d/1uUfxCkMddGDcVidObduFKy8zekoHVRX6",
    "purpose": "Puxada dupla de esqui em ergômetro para potência metabólica superior.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "SkiErg"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do SKIERG.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de condicionamento.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no SKIERG.",
    "variations": [
      "SKIERG com Pausa",
      "SKIERG Unilateral"
    ],
    "progressions": [
      "Versão Educativa do SKIERG",
      "SKIERG com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "echo_bike_sprints",
    "number": 84,
    "title": "ECHO BIKE SPRINTS",
    "translation": "Sprints na Echo Bike",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "CARDIO",
    "imageUrl": "https://lh3.googleusercontent.com/d/1BSFKdu6PIu1EN3JQfeWnu41wRn7WXlOT",
    "purpose": "Sprints de alta resistência em bicicleta de vento mecânico.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Rogue Echo Bike"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do ECHO BIKE SPRINTS.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de condicionamento.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no ECHO BIKE SPRINTS.",
    "variations": [
      "ECHO BIKE SPRINTS com Pausa",
      "ECHO BIKE SPRINTS Unilateral"
    ],
    "progressions": [
      "Versão Educativa do ECHO BIKE SPRINTS",
      "ECHO BIKE SPRINTS com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "shuttle_run",
    "number": 85,
    "title": "SHUTTLE RUN",
    "translation": "Corrida de Vaivém",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "CARDIO",
    "imageUrl": "https://lh3.googleusercontent.com/d/1vRjrcyV8AQaKsetsSI_OSlWyLbtWbJP3",
    "purpose": "Corridas de aceleração e desaceleração curta de 10 metros.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Marcadores de Cones"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do SHUTTLE RUN.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de condicionamento.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no SHUTTLE RUN.",
    "variations": [
      "SHUTTLE RUN com Pausa",
      "SHUTTLE RUN Unilateral"
    ],
    "progressions": [
      "Versão Educativa do SHUTTLE RUN",
      "SHUTTLE RUN com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "slam_ball_drop",
    "number": 86,
    "title": "SLAM BALL DROP",
    "translation": "Lançamento de Slam Ball",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "MEDBALL",
    "imageUrl": "https://lh3.googleusercontent.com/d/17rNJu3IHvAukQN3cSXwcyE0yVa3RuTZP",
    "purpose": "Lançamento explosivo de bola sem quique direto ao chão.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Slam Ball Heavy"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do SLAM BALL DROP.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de condicionamento.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no SLAM BALL DROP.",
    "variations": [
      "SLAM BALL DROP com Pausa",
      "SLAM BALL DROP Unilateral"
    ],
    "progressions": [
      "Versão Educativa do SLAM BALL DROP",
      "SLAM BALL DROP com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "medball_clean",
    "number": 87,
    "title": "MEDBALL CLEAN",
    "translation": "Clean com Bola Medicinal",
    "category": "CONDICIONAMENTO",
    "secondaryCategory": "MEDBALL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1RkjXw-k6rFHVDmTMFy2_55KqPJZGt9tb",
    "purpose": "Mecânica de clean utilizando bola medicinal para aprendizado de tripla extensão.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Medicine Ball"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do MEDBALL CLEAN.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de condicionamento.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no MEDBALL CLEAN.",
    "variations": [
      "MEDBALL CLEAN com Pausa",
      "MEDBALL CLEAN Unilateral"
    ],
    "progressions": [
      "Versão Educativa do MEDBALL CLEAN",
      "MEDBALL CLEAN com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Iniciante"
  },
  {
    "id": "back_squat",
    "number": 88,
    "title": "BACK SQUAT",
    "translation": "Agachamento Nas Costas",
    "category": "AGACHAMENTOS",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1Wgi8hUlaXyLXQnu1d36DwHU8S849arLE",
    "purpose": "Agachamento clássico com barra apoiada sobre o trapézio.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Quadríceps"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Rack"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do BACK SQUAT.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de agachamentos.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no BACK SQUAT.",
    "variations": [
      "BACK SQUAT com Pausa",
      "BACK SQUAT Unilateral"
    ],
    "progressions": [
      "Versão Educativa do BACK SQUAT",
      "BACK SQUAT com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "zercher_squat",
    "number": 89,
    "title": "ZERCHER SQUAT",
    "translation": "Agachamento Zercher",
    "category": "AGACHAMENTOS",
    "secondaryCategory": "BARRA",
    "imageUrl": "https://lh3.googleusercontent.com/d/15AgWrwbrBLTHeHU-03_oxwUK05qUjobX",
    "purpose": "Agachamento com a barra apoiada nas dobras dos cotovelos.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Quadríceps"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Olímpica"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do ZERCHER SQUAT.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de agachamentos.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no ZERCHER SQUAT.",
    "variations": [
      "ZERCHER SQUAT com Pausa",
      "ZERCHER SQUAT Unilateral"
    ],
    "progressions": [
      "Versão Educativa do ZERCHER SQUAT",
      "ZERCHER SQUAT com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Avançado"
  },
  {
    "id": "landmine_rotation",
    "number": 90,
    "title": "LANDMINE ROTATION",
    "translation": "Rotação na Mina Terrestre",
    "category": "CORE",
    "secondaryCategory": "BARRA LANDMINE",
    "imageUrl": "https://lh3.googleusercontent.com/d/13eeiI2SV0Is0H2VPWYgCeE81YQ2klrs4",
    "purpose": "Exercício de rotação e anti-rotação com barra apoiada no chão.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Olímpica",
      "Suporte Landmine"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do LANDMINE ROTATION.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de core.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no LANDMINE ROTATION.",
    "variations": [
      "LANDMINE ROTATION com Pausa",
      "LANDMINE ROTATION Unilateral"
    ],
    "progressions": [
      "Versão Educativa do LANDMINE ROTATION",
      "LANDMINE ROTATION com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "landmine_press",
    "number": 91,
    "title": "LANDMINE PRESS",
    "translation": "Desenvolvimento na Mina Terrestre",
    "category": "BARRA",
    "secondaryCategory": "OMBROS",
    "imageUrl": "https://lh3.googleusercontent.com/d/1JNx8he2u9z61DeOXpuh9whSHseRTvA-6",
    "purpose": "Desenvolvimento diagonal unilateral seguro para os ombros.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra",
      "Landmine"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do LANDMINE PRESS.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de barra.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no LANDMINE PRESS.",
    "variations": [
      "LANDMINE PRESS com Pausa",
      "LANDMINE PRESS Unilateral"
    ],
    "progressions": [
      "Versão Educativa do LANDMINE PRESS",
      "LANDMINE PRESS com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "dumbbell_farmer_carry",
    "number": 92,
    "title": "DUMBBELL FARMER CARRY",
    "translation": "Caminhada do Fazendeiro com Halteres",
    "category": "HALTERES",
    "secondaryCategory": "CARGA",
    "imageUrl": "https://lh3.googleusercontent.com/d/1Gb3mV7Y5_VUXFx0hc93sbeSJ0VQfVOVh",
    "purpose": "Caminhada de postura com halteres pesados ao lado do corpo.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Halteres Pesados"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do DUMBBELL FARMER CARRY.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de halteres.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no DUMBBELL FARMER CARRY.",
    "variations": [
      "DUMBBELL FARMER CARRY com Pausa",
      "DUMBBELL FARMER CARRY Unilateral"
    ],
    "progressions": [
      "Versão Educativa do DUMBBELL FARMER CARRY",
      "DUMBBELL FARMER CARRY com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "dumbbell_lunge_overhead",
    "number": 93,
    "title": "DUMBBELL LUNGE OVERHEAD",
    "translation": "Passada com Halter Acima da Cabeça",
    "category": "HALTERES",
    "secondaryCategory": "ESTABILIDADE",
    "imageUrl": "https://lh3.googleusercontent.com/d/1EUSZvlmlEHsbctAdiJ-hbIxN4AC4pwfU",
    "purpose": "Passada andando mantendo um ou dois halteres estendidos no alto.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Halteres"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do DUMBBELL LUNGE OVERHEAD.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de halteres.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no DUMBBELL LUNGE OVERHEAD.",
    "variations": [
      "DUMBBELL LUNGE OVERHEAD com Pausa",
      "DUMBBELL LUNGE OVERHEAD Unilateral"
    ],
    "progressions": [
      "Versão Educativa do DUMBBELL LUNGE OVERHEAD",
      "DUMBBELL LUNGE OVERHEAD com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "banded_good_morning",
    "number": 94,
    "title": "BANDED GOOD MORNING",
    "translation": "Bom Dia com Elástico",
    "category": "MOBILIDADE",
    "secondaryCategory": "ELÁSTICO",
    "imageUrl": "https://lh3.googleusercontent.com/d/1VExem5rtwtEJDY88lACW02qqEO64jsOM",
    "purpose": "Hip hinge com elástico preso nos pés e no pescoço para ativação posterior.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Superband"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do BANDED GOOD MORNING.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de mobilidade.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no BANDED GOOD MORNING.",
    "variations": [
      "BANDED GOOD MORNING com Pausa",
      "BANDED GOOD MORNING Unilateral"
    ],
    "progressions": [
      "Versão Educativa do BANDED GOOD MORNING",
      "BANDED GOOD MORNING com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "kettlebell_bottoms_up_press",
    "number": 95,
    "title": "KETTLEBELL BOTTOMS-UP PRESS",
    "translation": "Press Invertido de Kettlebell",
    "category": "KETTLEBELL",
    "secondaryCategory": "ESTABILIDADE",
    "imageUrl": "https://lh3.googleusercontent.com/d/1qe4hXBYr02nSxyHQCOKZyocyAu2YOZaY",
    "purpose": "Desenvolvimento de ombros com o kettlebell virado de cabeça para baixo.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Kettlebell"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do KETTLEBELL BOTTOMS-UP PRESS.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de kettlebell.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no KETTLEBELL BOTTOMS-UP PRESS.",
    "variations": [
      "KETTLEBELL BOTTOMS-UP PRESS com Pausa",
      "KETTLEBELL BOTTOMS-UP PRESS Unilateral"
    ],
    "progressions": [
      "Versão Educativa do KETTLEBELL BOTTOMS-UP PRESS",
      "KETTLEBELL BOTTOMS-UP PRESS com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Avançado"
  },
  {
    "id": "kettlebell_halo",
    "number": 96,
    "title": "KETTLEBELL HALO",
    "translation": "Giro de Kettlebell ao Redor da Cabeça",
    "category": "KETTLEBELL",
    "secondaryCategory": "MOBILIDADE",
    "imageUrl": "https://lh3.googleusercontent.com/d/1yfQLHOK0BVtpx-TCivBN0Z9OlD5HWgJh",
    "purpose": "Circundução de carga ao redor do pescoço para mobilidade de ombros.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Kettlebell"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do KETTLEBELL HALO.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de kettlebell.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no KETTLEBELL HALO.",
    "variations": [
      "KETTLEBELL HALO com Pausa",
      "KETTLEBELL HALO Unilateral"
    ],
    "progressions": [
      "Versão Educativa do KETTLEBELL HALO",
      "KETTLEBELL HALO com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Iniciante"
  },
  {
    "id": "chin_up",
    "number": 97,
    "title": "CHIN-UP",
    "translation": "Barra Fixa Supinada",
    "category": "PESO CORPORAL",
    "secondaryCategory": "COSTAS & BÍCEPS",
    "imageUrl": "https://lh3.googleusercontent.com/d/1VlDz-btRTEwkOPd68oMummg2krjo0ahY",
    "purpose": "Puxada em barra fixa com palmas das mãos voltadas para você.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barra Fixa"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do CHIN-UP.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de peso corporal.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no CHIN-UP.",
    "variations": [
      "CHIN-UP com Pausa",
      "CHIN-UP Unilateral"
    ],
    "progressions": [
      "Versão Educativa do CHIN-UP",
      "CHIN-UP com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  },
  {
    "id": "dip_na_barra_paralela",
    "number": 98,
    "title": "DIP NA BARRA PARALELA",
    "translation": "Afundo / Paralela Estrita",
    "category": "PESO CORPORAL",
    "secondaryCategory": "TRÍCEPS",
    "imageUrl": "https://lh3.googleusercontent.com/d/168zwhF7a_GHMoqU1_8g8Y1ofUtW4e204",
    "purpose": "Flexão e extensão de cotovelos em barras paralelas para peito e tríceps.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Barras Paralelas"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do DIP NA BARRA PARALELA.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de peso corporal.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no DIP NA BARRA PARALELA.",
    "variations": [
      "DIP NA BARRA PARALELA com Pausa",
      "DIP NA BARRA PARALELA Unilateral"
    ],
    "progressions": [
      "Versão Educativa do DIP NA BARRA PARALELA",
      "DIP NA BARRA PARALELA com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Intermediário"
  },
  {
    "id": "hollow_rock",
    "number": 99,
    "title": "HOLLOW ROCK",
    "translation": "Balanço em Canoa",
    "category": "CORE",
    "secondaryCategory": "PESO CORPORAL",
    "imageUrl": "https://lh3.googleusercontent.com/d/1QTilA6DD3Xf5Xbe9QMJDabScse7oMBM9",
    "purpose": "Manutenção do hollow hold balançando o corpo de forma rígida.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Colchonete AbMat"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do HOLLOW ROCK.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de core.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no HOLLOW ROCK.",
    "variations": [
      "HOLLOW ROCK com Pausa",
      "HOLLOW ROCK Unilateral"
    ],
    "progressions": [
      "Versão Educativa do HOLLOW ROCK",
      "HOLLOW ROCK com Carga Moderada"
    ],
    "isMostUsed": true,
    "difficulty": "Intermediário"
  },
  {
    "id": "arch_hold__superman",
    "number": 100,
    "title": "ARCH HOLD / SUPERMAN",
    "translation": "Isometria Lombar (Superman)",
    "category": "CORE",
    "secondaryCategory": "POSTERIOR",
    "imageUrl": "https://lh3.googleusercontent.com/d/1fMmsV-ivNGOE_e7hwNhwm_YC3-C1yXhs",
    "purpose": "Isometria em decúbito ventral elevando peito e coxas do chão.",
    "targetMuscles": {
      "primary": [
        "Core",
        "Deltoides"
      ],
      "secondary": [
        "Glúteos",
        "Isquiostibiais",
        "Eretores da Espinha"
      ]
    },
    "equipment": [
      "Colchonete AbMat"
    ],
    "execution": [
      "Prepare a postura inicial mantendo alinhamento articular e core ativado.",
      "Inicie o movimento com controle técnico focando no padrão biomecânico do ARCH HOLD / SUPERMAN.",
      "Mantenha a respiração ritmada durante a fase concêntrica e excêntrica.",
      "Finalize a repetição garantindo amplitude total com segurança."
    ],
    "commonMistakes": [
      {
        "title": "Perda de Tensão do Core",
        "description": "Comprometimento da postura e eficiência do movimento.",
        "fix": "Ative a musculatura abdominal durante todo o ciclo do exercício."
      }
    ],
    "biomechanics": {
      "joints": "Articulações de quadril, joelhos e ombros integradas.",
      "movementPatterns": "Padrão motor de core.",
      "stabilization": "Estabilidade da cintura escapular e pélvica.",
      "forceTransfer": "Cadeia cinética integrada da base ao topo."
    },
    "proTip": "Mantenha o foco técnico no tempo de execução para otimizar ganhos de força e performance no ARCH HOLD / SUPERMAN.",
    "variations": [
      "ARCH HOLD / SUPERMAN com Pausa",
      "ARCH HOLD / SUPERMAN Unilateral"
    ],
    "progressions": [
      "Versão Educativa do ARCH HOLD / SUPERMAN",
      "ARCH HOLD / SUPERMAN com Carga Moderada"
    ],
    "isMostUsed": false,
    "difficulty": "Iniciante"
  }
];
