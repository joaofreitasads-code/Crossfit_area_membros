export interface CategoryItem {
  id: string;
  name: string;
  iconName: string;
  count: number;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  { id: 'all', name: 'TODOS OS MOVIMENTOS', iconName: 'Dumbbell', count: 100, description: 'Todos os exercícios catalogados' },
  { id: 'LIFT_OLIMPICO', name: 'LEVANTAMENTOS OLÍMPICOS', iconName: 'Zap', count: 14, description: 'Snatch, Clean, Jerk e variações de alta potência' },
  { id: 'AGACHAMENTOS', name: 'AGACHAMENTOS', iconName: 'ArrowDown', count: 12, description: 'Back Squat, Front Squat, Overhead, Pistol, Goblet' },
  { id: 'LIFT_FORCA', name: 'LEVANTAMENTOS DE FORÇA', iconName: 'Shield', count: 10, description: 'Deadlift, Strict Press, Bench Press' },
  { id: 'GINASTICOS', name: 'MOVIMENTOS GINÁSTICOS', iconName: 'Activity', count: 18, description: 'Pull-Up, Muscle-Up, Toes-to-Bar, Handstand' },
  { id: 'CORE', name: 'CORE', iconName: 'Target', count: 12, description: 'Hollow Hold, L-Sit, GHD Sit-Up, Plank' },
  { id: 'CONDICIONAMENTO', name: 'CONDICIONAMENTO', iconName: 'Flame', count: 15, description: 'Thruster, Wall Ball, Burpee, Devil Press' },
  { id: 'CORRIDA', name: 'CORRIDA', iconName: 'Navigation', count: 5, description: 'Sprints, Shuttle Run, Run 400m/800m com carga' },
  { id: 'KETTLEBELL', name: 'KETTLEBELL', iconName: 'CircleDot', count: 8, description: 'KB Swing, Turkish Get-Up, KB Snatch, KB Clean' },
  { id: 'BARRA', name: 'BARRA', iconName: 'Minus', count: 20, description: 'Exercícios realizados com barra olímpica' },
  { id: 'HALTERES', name: 'HALTERES', iconName: 'Layers', count: 10, description: 'Dumbbell Snatch, DB Thruster, DB Clean' },
  { id: 'CAIXOTE', name: 'CAIXOTE', iconName: 'Square', count: 6, description: 'Box Jump, Box Step-Up, Burpee Box Jump' },
  { id: 'ARGOLAS', name: 'ARGOLAS', iconName: 'Circle', count: 6, description: 'Ring Muscle-Up, Ring Dip, Ring Row' },
  { id: 'CORDA', name: 'CORDA', iconName: 'Repeat', count: 5, description: 'Double Unders, Single Unders, Rope Climb' },
  { id: 'STRONGMAN', name: 'STRONGMAN', iconName: 'Award', count: 6, description: 'Farmer Walk, Sled Push, Atlas Stone, Yoke Carry' },
  { id: 'CARDIO', name: 'CARDIO', iconName: 'HeartPulse', count: 8, description: 'Rowing, Assault Bike, SkiErg, Echo Bike' },
  { id: 'MOBILIDADE', name: 'MOBILIDADE', iconName: 'RefreshCw', count: 12, description: 'Liberação miofascial, rotinas dinâmicas e estáticas' },
];
