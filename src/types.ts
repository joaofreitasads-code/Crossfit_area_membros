export type NavigationSection =
  | 'dashboard'
  | 'all_movements'
  | 'most_used'
  | 'favorites'
  | 'recently_viewed'
  | 'library'
  | 'progressions'
  | 'biomechanics'
  | 'posture'
  | 'mobility'
  | 'recovery'
  | 'nutrition'
  | 'bonuses'
  | 'account'
  | 'exercise_detail';

export interface Exercise {
  id: string;
  number: number; // e.g. 1 to 100
  title: string; // e.g. "DEADLIFT"
  translation: string; // e.g. "Levantamento Terra"
  category: string; // e.g. "LEVANTAMENTOS DE FORÇA"
  secondaryCategory?: string;
  imageUrl: string;
  purpose: string; // OBJETIVO
  targetMuscles: {
    primary: string[]; // Red highlight
    secondary: string[];
  };
  equipment: string[];
  execution: string[]; // Step by step
  commonMistakes: {
    title: string;
    description: string;
    fix: string;
  }[];
  biomechanics: {
    joints: string;
    movementPatterns: string;
    stabilization: string;
    forceTransfer: string;
  };
  proTip: string;
  variations: string[];
  progressions: string[];
  isMostUsed?: boolean;
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
}

export interface BonusMaterial {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge: 'BÔNUS EXCLUSIVO' | 'MATERIAL COMPLEMENTAR' | 'GUIA PRÁTICO' | 'VÍDEO AULA';
  imageUrl: string;
  pdfUrl?: string;
  pagesOrDuration: string;
  downloadFormat: 'PDF High-Res' | 'Planilha Editável' | 'Guia Interativo' | 'Vídeo Aula';
  contentModules: {
    title: string;
    summary: string;
    bullets: string[];
  }[];
}

export interface PostureCompensation {
  id: string;
  title: string;
  issue: string;
  consequences: string;
  affectedMovements: string[];
  rootCauses: string[];
  correctiveExercises: string[];
  imageUrl: string;
}

export interface BiomechanicsTopic {
  id: string;
  category: string;
  title: string;
  description: string;
  keyForces: string[];
  jointAngles: string[];
  efficiencyTips: string[];
  imageUrl: string;
}

export interface MobilityProtocol {
  id: string;
  title: string;
  targetArea: 'Tornozelo' | 'Quadril' | 'Ombro' | 'Coluna Torácica' | 'Geral';
  duration: string;
  recommendedFor: string[];
  steps: {
    name: string;
    duration: string;
    instruction: string;
  }[];
  imageUrl: string;
}

export interface RecoveryProtocol {
  id: string;
  title: string;
  type: 'Desaceleração' | 'Mobilidade Leve' | 'Hidratação' | 'Sono & Descanso' | 'Suplementação & Nutrição';
  timeframe: '0-30 min pós-WOD' | '2-4 horas pós-WOD' | 'Noite/Sono' | 'Dia de Descanso';
  actionableSteps: string[];
  benefits: string[];
  imageUrl: string;
}

export interface UserProgressState {
  favorites: string[]; // exercise IDs
  completed: string[]; // exercise IDs
  recentlyViewed: { id: string; timestamp: number; progressPercent: number }[];
  studiedCount: number;
  unlockedBonuses: string[];
}
