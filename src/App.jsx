import { useState } from 'react';
import { useSacredTimelineState } from './hooks/useSacredTimelineState';
import { MCU_MOVIES } from './data/mcuMovies';
import HomeView from './pages/HomeView';
import WatchTrackerView from './pages/WatchTrackerView';
import SagaLoreView from './pages/SagaLoreView';

export default function App() {
  const {
    currentMovieId,
    movieProgress,
    customMovieImages,
    customSagaBgs,
    setCurrentMovieId,
    updateMovieProgress,
    setMovieImage,
    setSagaBg,
  } = useSacredTimelineState();

  // Views: 'home' | 'tracker' | 'saga'
  const [view, setView] = useState('home');
  const [activeSagaId, setActiveSagaId] = useState('infinity');

  const handleContinueWatching = () => {
    setView('tracker');
  };

  const handleSelectMovie = (movieId) => {
    setCurrentMovieId(movieId);
    setView('tracker');
  };

  const handleEnterSaga = (sagaId) => {
    setActiveSagaId(sagaId);
    setView('saga');
  };

  const handleUpdateProgress = (movieId, updates) => {
    updateMovieProgress(movieId, updates);

    // If the user just marked the current movie as watched, advance Continue Watching to the next issue
    if (updates.watched === true) {
      const idx = MCU_MOVIES.findIndex((m) => m.id === movieId);
      if (idx >= 0 && idx < MCU_MOVIES.length - 1) {
        setCurrentMovieId(MCU_MOVIES[idx + 1].id);
      }
    }
  };

  return (
    <main>
      {view === 'home' && (
        <HomeView
          currentMovieId={currentMovieId}
          movieProgress={movieProgress}
          customMovieImages={customMovieImages}
          customSagaBgs={customSagaBgs}
          onContinueWatching={handleContinueWatching}
          onSelectMovie={handleSelectMovie}
          onEnterSaga={handleEnterSaga}
          onUploadMovieImage={setMovieImage}
          onUploadSagaBg={setSagaBg}
        />
      )}

      {view === 'tracker' && (
        <WatchTrackerView
          movieId={currentMovieId}
          movieProgress={movieProgress}
          customMovieImages={customMovieImages}
          customSagaBgs={customSagaBgs}
          onSelectMovie={(nextId) => {
            setCurrentMovieId(nextId);
          }}
          onUpdateProgress={handleUpdateProgress}
          onUploadMovieImage={setMovieImage}
          onBackHome={() => setView('home')}
          onOpenSagaLore={(sagaId) => handleEnterSaga(sagaId)}
        />
      )}

      {view === 'saga' && (
        <SagaLoreView
          sagaId={activeSagaId}
          movieProgress={movieProgress}
          customMovieImages={customMovieImages}
          customSagaBgs={customSagaBgs}
          onSelectMovie={handleSelectMovie}
          onUploadMovieImage={setMovieImage}
          onUploadSagaBg={setSagaBg}
          onBackHome={() => setView('home')}
        />
      )}
    </main>
  );
}