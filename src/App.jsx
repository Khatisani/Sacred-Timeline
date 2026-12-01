import { useState } from 'react';
import { LogIn, LogOut, Cloud, HardDrive } from 'lucide-react';
import { useCloudTimelineState } from './hooks/useCloudTimelineState';
import { MCU_MOVIES } from './data/mcuMovies';
import HomeView from './pages/HomeView';
import WatchTrackerView from './pages/WatchTrackerView';
import SagaLoreView from './pages/SagaLoreView';
import AuthModal from './components/AuthModal';

export default function App() {
  const {
    user,
    syncing,
    isSupabaseConfigured,
    currentMovieId,
    movieProgress,
    customMovieImages,
    customSagaBgs,
    setCurrentMovieId,
    updateMovieProgress,
    setMovieImage,
    setSagaBg,
    signOut,
  } = useCloudTimelineState();

  const [view, setView] = useState('home');
  const [activeSagaId, setActiveSagaId] = useState('infinity');
  const [authModalOpen, setAuthModalOpen] = useState(false);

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

    if (updates.watched === true) {
      const idx = MCU_MOVIES.findIndex((m) => m.id === movieId);
      if (idx >= 0 && idx < MCU_MOVIES.length - 1) {
        setCurrentMovieId(MCU_MOVIES[idx + 1].id);
      }
    }
  };

  return (
    <div>
      {/* Top Account & Cloud Status Bar */}
      <div
        style={{
          background: '#0a090c',
          borderBottom: '3px solid #1e1a26',
          padding: '0.55rem 1.25rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', fontWeight: 700 }}>
          {user ? (
            <>
              <Cloud size={15} color="#00f5d4" />
              <span style={{ color: '#00f5d4' }}>
                {syncing ? 'SYNCING TO DATABASE...' : `CLOUD SAVED • ${user.email}`}
              </span>
            </>
          ) : (
            <>
              <HardDrive size={15} color="#ffd60a" />
              <span style={{ color: '#ffd60a' }}>
                {isSupabaseConfigured
                  ? 'LOCAL BROWSER SAVE (SIGN IN TO SYNC ACCOUNT)'
                  : 'LOCAL BROWSER SAVE (ADD SUPABASE KEYS IN .ENV.LOCAL FOR CLOUD)'}
              </span>
            </>
          )}
        </div>

        <div>
          {user ? (
            <button
              type="button"
              className="comic-btn"
              style={{
                background: '#2b2438',
                color: '#fff',
                fontSize: '0.85rem',
                padding: '0.35rem 0.75rem',
              }}
              onClick={signOut}
            >
              <LogOut size={15} /> LOG OUT
            </button>
          ) : (
            <button
              type="button"
              className="comic-btn btn-blue"
              style={{ fontSize: '0.85rem', padding: '0.35rem 0.75rem' }}
              onClick={() => setAuthModalOpen(true)}
            >
              <LogIn size={15} /> SIGN IN / SIGN UP
            </button>
          )}
        </div>
      </div>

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

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
}