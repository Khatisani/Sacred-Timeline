import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Gem, Skull, Sparkles, Film, Play } from 'lucide-react';
import { SAGAS } from '../data/sagasLore';
import { MCU_MOVIES } from '../data/mcuMovies';
import ImageUploader from '../components/ImageUploader';
import MovieCard from '../components/MovieCard';

export default function SagaLoreView({
  sagaId,
  movieProgress,
  customMovieImages,
  customSagaBgs,
  onSelectMovie,
  onUploadMovieImage,
  onUploadSagaBg,
  onBackHome,
}) {
  const saga = SAGAS[sagaId] || SAGAS.infinity;
  const customBg = customSagaBgs[saga.id];
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    setShowWelcome(true);
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 2400);
    return () => clearTimeout(timer);
  }, [sagaId]);

  const sagaMovies = MCU_MOVIES.filter((m) => m.saga === saga.id);

  const handleOpenMovieByTitle = (title) => {
    const found = MCU_MOVIES.find(
      (m) => m.title.toLowerCase() === title.replace(/\s*\(.*?\)\s*/g, '').toLowerCase()
    );
    if (found) onSelectMovie(found.id);
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Animated Comic Entrance Overlay: "Welcome to [Saga Name]" */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            key={`welcome-${saga.id}`}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            onClick={() => setShowWelcome(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 50,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: '2rem',
              cursor: 'pointer',
              background: customBg
                ? `linear-gradient(rgba(10,9,12,0.55), rgba(10,9,12,0.85)), url(${customBg}) center/cover no-repeat`
                : saga.defaultBg,
            }}
          >
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.45 }}
              className="comic-panel"
              style={{
                padding: '2rem 2.75rem',
                background: 'rgba(18, 16, 22, 0.92)',
                borderColor: saga.themeColor,
                boxShadow: `10px 10px 0px ${saga.themeColor}`,
                maxWidth: '720px',
              }}
            >
              <div className="narrator-box" style={{ marginBottom: '1rem' }}>
                ENTERING TIMELINE ARCHIVE
              </div>
              <h1
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 4.2rem)',
                  lineHeight: 1.02,
                  color: saga.themeColor,
                  textShadow: '4px 4px 0 #0a090c',
                }}
              >
                {saga.welcomeText}
              </h1>
              <p style={{ marginTop: '0.85rem', fontSize: '1.05rem', color: '#f8f9fa' }}>
                {saga.subtitle}
              </p>
              <span
                style={{
                  display: 'inline-block',
                  marginTop: '1.25rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: '#00bbf9',
                }}
              >
                (CLICK ANYWHERE TO ENTER IMMEDIATELY)
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Saga Background & Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          minHeight: '100vh',
          background: customBg
            ? `linear-gradient(to bottom, rgba(18,16,22,0.75), rgba(18,16,22,0.97)), url(${customBg}) center/cover fixed`
            : undefined,
          padding: '1.5rem 1.25rem 4rem',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Top Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1.75rem',
            }}
          >
            <button type="button" className="comic-btn btn-blue" onClick={onBackHome}>
              <ArrowLeft size={18} />
              BACK TO ALL TIMELINES
            </button>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <button
                type="button"
                className="comic-btn"
                style={{ background: '#2b2438', color: '#fff' }}
                onClick={() => setShowWelcome(true)}
              >
                <Play size={16} />
                REPLAY INTRO
              </button>
              <ImageUploader
                label={customBg ? 'Change Timeline Bg' : 'Upload Timeline Bg'}
                variant="btn-accent"
                maxWidth={1280}
                onUpload={(dataUrl) => onUploadSagaBg(saga.id, dataUrl)}
              />
            </div>
          </div>

          {/* Saga Lore Hero Panel */}
          <section
            className="comic-panel"
            style={{
              padding: '2rem',
              marginBottom: '2rem',
              borderColor: saga.themeColor,
              background: 'rgba(30, 26, 38, 0.94)',
            }}
          >
            <div className="narrator-box" style={{ marginBottom: '0.75rem' }}>
              SAGA CODEX &amp; LORE BRIEFING
            </div>
            <h1 style={{ fontSize: '3rem', color: saga.themeColor, lineHeight: 1.05 }}>
              {saga.title}
            </h1>
            <p style={{ fontSize: '1.08rem', lineHeight: 1.6, marginTop: '0.75rem', color: '#f8f9fa' }}>
              {saga.overview}
            </p>

            {/* Primary Antagonist & Core Concepts Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.15rem',
                marginTop: '1.5rem',
              }}
            >
              {/* Key Villain Card */}
              <div
                className="comic-panel"
                style={{ background: '#121016', padding: '1.25rem', borderColor: '#ff2a55' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ff2a55', marginBottom: '0.45rem' }}>
                  <Skull size={20} />
                  <h3 style={{ fontSize: '1.35rem' }}>{saga.keyVillain.name}</h3>
                </div>
                <p style={{ fontSize: '0.94rem', lineHeight: 1.5, color: '#e2dce8' }}>
                  {saga.keyVillain.bio}
                </p>
              </div>

              {/* Core Lore Concepts */}
              {saga.concepts.map((concept) => (
                <div
                  key={concept.title}
                  className="comic-panel"
                  style={{ background: '#121016', padding: '1.25rem', borderColor: '#00bbf9' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#00bbf9', marginBottom: '0.45rem' }}>
                    <Sparkles size={19} />
                    <h3 style={{ fontSize: '1.35rem' }}>{concept.title}</h3>
                  </div>
                  <p style={{ fontSize: '0.94rem', lineHeight: 1.5, color: '#e2dce8' }}>
                    {concept.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Infinity Stones Interactive Guide (Infinity Saga) */}
          {saga.infinityStones?.length > 0 && (
            <section style={{ marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <Gem size={24} color="#ffd60a" />
                <h2 style={{ fontSize: '2rem', color: '#ffd60a' }}>
                  THE SIX INFINITY STONES &amp; WHERE TO WATCH THEM
                </h2>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  gap: '1.25rem',
                }}
              >
                {saga.infinityStones.map((stone) => (
                  <div
                    key={stone.name}
                    className="comic-panel"
                    style={{
                      padding: '1.35rem',
                      borderColor: stone.color,
                      background: 'rgba(18, 16, 22, 0.95)',
                    }}
                  >
                    <h3 style={{ fontSize: '1.45rem', color: stone.color, marginBottom: '0.45rem' }}>
                      {stone.name}
                    </h3>
                    <p style={{ fontSize: '0.94rem', lineHeight: 1.5, color: '#e2dce8', marginBottom: '0.9rem' }}>
                      {stone.power}
                    </p>

                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#ffd60a', marginBottom: '0.45rem' }}>
                      KEY MOVIES TO WATCH (CLICK TO OPEN):
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {stone.movies.map((movieTitle) => (
                        <button
                          key={movieTitle}
                          type="button"
                          onClick={() => handleOpenMovieByTitle(movieTitle)}
                          style={{
                            background: '#2b2438',
                            color: '#fff',
                            border: '2px solid #0a090c',
                            borderRadius: '4px',
                            padding: '0.25rem 0.55rem',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                          }}
                        >
                          <Film size={13} color={stone.color} />
                          {movieTitle}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Movies in This Saga Timeline */}
          <section>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#fff' }}>
              {saga.title} CHRONOLOGICAL ISSUES ({sagaMovies.length})
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '1.35rem',
              }}
            >
              {sagaMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  progress={movieProgress[movie.id]}
                  customImage={customMovieImages[movie.id]}
                  isCurrent={false}
                  onSelectMovie={onSelectMovie}
                  onUploadImage={onUploadMovieImage}
                />
              ))}
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
}