import React, { useState, useEffect } from 'react';
import { NavigationSection, Exercise, BonusMaterial } from './types';
import { EXERCISES } from './data/exercisesData';
import { BONUSES } from './data/bonusesData';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { ExerciseDetailView } from './components/ExerciseDetailView';
import { FavoritesView } from './components/FavoritesView';
import { HistoryView } from './components/HistoryView';
import { ProgressView } from './components/ProgressView';
import { BonusView } from './components/BonusView';
import { BonusModal } from './components/BonusModal';
import { ImageModal } from './components/ImageModal';
import { BiomechanicsView } from './components/BiomechanicsView';
import { PostureView } from './components/PostureView';
import { MobilityView } from './components/MobilityView';
import { RecoveryView } from './components/RecoveryView';
import { NutritionView } from './components/NutritionView';
import { AccountView } from './components/AccountView';

export default function App() {
  const [currentSection, setCurrentSection] = useState<NavigationSection>('dashboard');
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isOpenMobileSidebar, setIsOpenMobileSidebar] = useState<boolean>(false);
  const [activeBonusModal, setActiveBonusModal] = useState<BonusMaterial | null>(null);
  const [selectedImageExercise, setSelectedImageExercise] = useState<Exercise | null>(null);

  // Initial favorites state with localStorage persistence
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bv_crossfit_favorites');
      return saved ? JSON.parse(saved) : ['deadlift', 'thruster', 'clean_and_jerk', 'snatch'];
    } catch {
      return ['deadlift', 'thruster', 'clean_and_jerk', 'snatch'];
    }
  });

  // Initial completed state with localStorage persistence
  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bv_crossfit_completed');
      return saved ? JSON.parse(saved) : ['deadlift', 'back_squat', 'wall_ball_shot'];
    } catch {
      return ['deadlift', 'back_squat', 'wall_ball_shot'];
    }
  });

  // Initial recently viewed items
  const [recentlyViewed, setRecentlyViewed] = useState<
    { id: string; timestamp: number; progressPercent: number }[]
  >(() => {
    try {
      const saved = localStorage.getItem('bv_crossfit_recently_viewed');
      return saved
        ? JSON.parse(saved)
        : [
            { id: 'deadlift', timestamp: Date.now() - 3600000, progressPercent: 70 },
            { id: 'back_squat', timestamp: Date.now() - 7200000, progressPercent: 100 },
            { id: 'clean_and_jerk', timestamp: Date.now() - 10800000, progressPercent: 45 },
            { id: 'pull_up', timestamp: Date.now() - 14400000, progressPercent: 80 }
          ];
    } catch {
      return [
        { id: 'deadlift', timestamp: Date.now() - 3600000, progressPercent: 70 },
        { id: 'back_squat', timestamp: Date.now() - 7200000, progressPercent: 100 }
      ];
    }
  });

  // Persist state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('bv_crossfit_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem('bv_crossfit_completed', JSON.stringify(completed));
    } catch (e) {
      console.error(e);
    }
  }, [completed]);

  useEffect(() => {
    try {
      localStorage.setItem('bv_crossfit_recently_viewed', JSON.stringify(recentlyViewed));
    } catch (e) {
      console.error(e);
    }
  }, [recentlyViewed]);

  // Handlers
  const handleToggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleCompleted = (id: string) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectExercise = (id: string) => {
    setSelectedExerciseId(id);
    setCurrentSection('exercise_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Track recently viewed
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((item) => item.id !== id);
      return [{ id, timestamp: Date.now(), progressPercent: 85 }, ...filtered];
    });
  };

  const handleSelectSection = (section: NavigationSection) => {
    if (section !== 'exercise_detail') {
      setSelectedExerciseId(null);
    }
    if (section === 'most_used') {
      setSelectedCategory('all');
    }
    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentExercise = EXERCISES.find((ex) => ex.id === selectedExerciseId);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-zinc-100 flex flex-col font-sans selection:bg-red-600 selection:text-white">
      {/* Sidebar fixed on desktop */}
      <Sidebar
        currentSection={currentSection}
        onSelectSection={handleSelectSection}
        isOpenMobile={isOpenMobileSidebar}
        onCloseMobile={() => setIsOpenMobileSidebar(false)}
        favoriteCount={favorites.length}
        completedCount={completed.length}
      />

      {/* Main Content Area */}
      <div className="lg:pl-72 flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <Header
          onOpenMobileSidebar={() => setIsOpenMobileSidebar(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectAccount={() => handleSelectSection('account')}
          onSelectExercise={handleSelectExercise}
          exercises={EXERCISES}
        />

        {/* Dynamic Page Views */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          {currentSection === 'exercise_detail' && currentExercise ? (
            <ExerciseDetailView
              exercise={currentExercise}
              allExercises={EXERCISES}
              isFavorite={favorites.includes(currentExercise.id)}
              isCompleted={completed.includes(currentExercise.id)}
              onToggleFavorite={handleToggleFavorite}
              onToggleCompleted={handleToggleCompleted}
              onSelectExercise={handleSelectExercise}
              onBackToLibrary={() => handleSelectSection('dashboard')}
              onOpenImageModal={(ex) => setSelectedImageExercise(ex)}
            />
          ) : currentSection === 'favorites' ? (
            <FavoritesView
              favoriteIds={favorites}
              exercises={EXERCISES}
              bonuses={BONUSES}
              completed={completed}
              onToggleFavorite={handleToggleFavorite}
              onSelectExercise={handleSelectExercise}
              onOpenBonusModal={(b) => setActiveBonusModal(b)}
              onOpenImageModal={(_, ex) => setSelectedImageExercise(ex)}
            />
          ) : currentSection === 'recently_viewed' ? (
            <HistoryView
              recentlyViewed={recentlyViewed}
              exercises={EXERCISES}
              onSelectExercise={handleSelectExercise}
            />
          ) : currentSection === 'progressions' ? (
            <ProgressView
              completed={completed}
              recentlyViewed={recentlyViewed}
              exercises={EXERCISES}
              onSelectExercise={handleSelectExercise}
            />
          ) : currentSection === 'bonuses' ? (
            <BonusView bonuses={BONUSES} onOpenBonusModal={(b) => setActiveBonusModal(b)} />
          ) : currentSection === 'biomechanics' ? (
            <BiomechanicsView />
          ) : currentSection === 'posture' ? (
            <PostureView />
          ) : currentSection === 'mobility' ? (
            <MobilityView />
          ) : currentSection === 'recovery' ? (
            <RecoveryView />
          ) : currentSection === 'nutrition' ? (
            <NutritionView />
          ) : currentSection === 'account' ? (
            <AccountView completedCount={completed.length} favoriteCount={favorites.length} />
          ) : (
            /* Dashboard / Library / All Movements / Most Used Default View */
            <DashboardView
              exercises={EXERCISES}
              bonuses={BONUSES}
              favorites={favorites}
              completed={completed}
              recentlyViewed={recentlyViewed}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onToggleFavorite={handleToggleFavorite}
              onSelectExercise={handleSelectExercise}
              onNavigate={handleSelectSection}
              onOpenBonusModal={(b) => setActiveBonusModal(b)}
              onOpenImageModal={(_, ex) => setSelectedImageExercise(ex)}
            />
          )}
        </main>
      </div>

      {/* Bonus Viewer / Reader Modal */}
      <BonusModal bonus={activeBonusModal} onClose={() => setActiveBonusModal(null)} />

      {/* Full Image Viewer / Lightbox Modal */}
      <ImageModal
        exercise={selectedImageExercise}
        allExercises={EXERCISES}
        onClose={() => setSelectedImageExercise(null)}
        onSelectExerciseDetail={handleSelectExercise}
        onChangeExercise={(ex) => setSelectedImageExercise(ex)}
      />
    </div>
  );
}
