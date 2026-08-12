import { MobilityProtocol } from '../types';

export const MOBILITY_PROTOCOLS: MobilityProtocol[] = [
  {
    id: 'mob_ankle',
    title: 'Protocolo de Destrava de Tornozelo para Agachamento Profundo',
    targetArea: 'Tornozelo',
    duration: '8 Minutos',
    recommendedFor: ['Back Squat', 'Front Squat', 'Pistol Squat', 'Clean & Jerk', 'Wall Ball'],
    steps: [
      { name: 'Liberação de Sóleo e Panturrilha', duration: '2 min cada perna', instruction: 'Pressione a barra olímpica ou rolo de espuma sobre a panturrilha girando o tornozelo em círculos.' },
      { name: 'Dorsiflexão com Elástico Ancorado', duration: '1.5 min cada perna', instruction: 'Prenda o elástico pesado na base do tornozelo e projete o joelho para a frente sobre os dedos mantendo o calcanhar no solo.' },
      { name: 'Agachamento com Anilha no Joelho', duration: '1 min de permanência', instruction: 'Fique na posição funda do agachamento e apoie uma anilha pesada sobre as coxas inclinando o peso sobre o tornozelo.' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'mob_hip',
    title: 'Abertura de Quadril e Rotação Externa',
    targetArea: 'Quadril',
    duration: '10 Minutos',
    recommendedFor: ['Snatch', 'Deadlift', 'Squat Clean', 'Sumo Deadlift'],
    steps: [
      { name: 'Couch Stretch (Ajoelhado na Parede)', duration: '2 min cada lado', instruction: 'Ajoelhe-se encostando a canela na parede e eleve o tronco contraindo o glúteo do lado alongado.' },
      { name: 'Frog Stretch (Abertura de Adutores)', duration: '2 min sustentado', instruction: 'Abra os joelhos no solo e empurre o quadril para trás mantendo os pés alinhados.' },
      { name: '90/90 Hip Mobility (Rotação Interna e Externa)', duration: '10 repetições alternadas', instruction: 'Sentado no chão com pernas em ângulo de 90 graus, alterne o lado do tronco mantendo contato com o solo.' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'mob_shoulder',
    title: 'Mobilidade de Ombro & Abertura de Peitoral para Overhead',
    targetArea: 'Ombro',
    duration: '8 Minutos',
    recommendedFor: ['Snatch', 'Overhead Squat', 'Push Press', 'HSPU', 'Pull-Up'],
    steps: [
      { name: 'Passagem com Bastão de PVC', duration: '15 repetições lentas', instruction: 'Pegada ampla no PVC, passe do quadril até as costas com braços estendidos sem elevar os ombros.' },
      { name: 'Liberação do Peitoral com Bola de Lacrosse', duration: '1.5 min cada lado', instruction: 'Pressione a bola contra a parede na região da inserção do peitoral menor.' },
      { name: 'Lat Stretch na Caixa / Barra', duration: '2 min sustentado', instruction: 'Ajoelhado frente à caixa, apoie os cotovelos com bastão nas mãos e afunde a cabeça e peito para o chão.' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'mob_thoracic',
    title: 'Extensão e Rotação Torácica',
    targetArea: 'Coluna Torácica',
    duration: '7 Minutos',
    recommendedFor: ['Front Squat', 'Thruster', 'Wall Ball', 'Handstand'],
    steps: [
      { name: 'Extensão Torácica no Foam Roller', duration: '2 min com respiração profunda', instruction: 'Deite com o rolo na altura das escápulas, cruze as mãos na nuca e estenda a coluna sem arquear a lombar.' },
      { name: 'Thoracic Rotations no Quadrúpede', duration: '10 repetições cada lado', instruction: 'Na posição de 4 apoios, coloque a mão na nuca e rode o cotovelo para o teto abrindo o peito.' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=800&auto=format&fit=crop'
  }
];
