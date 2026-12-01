import { useState } from 'react';
import { Play, Globe, BookOpen, CheckSquare } from 'lucide-react';
import { MCU_MOVIES } from '../data/mcuMovies';
import { SAGAS, EARTHS } from '../data/sagasLore';
import MovieCard from '../components/MovieCard';

export default function HomeView({
  currentMovieId,
  movieProgress,
  customMovieImages,
  customSagaBgs,
  onContinueWatching,
  onSelectMovie,
  onEnterSaga,
}) {
  const [selectedEarth, setSelectedEarth] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [watchFilter, setWatchFilter] = useState('ALL');

  const currentMovie = MCU_MOVIES.find((m) => m.id === currentMovieId) || MCU_MOVIES[0];
  const watchedCount = Object.values(movieProgress).filter((p) => p?.watched).length;

  const filteredMovies = MCU_MOVIES.filter((movie) => {
    const matchesEarth = selectedEarth === 'ALL' || movie.earth === selectedEarth;
    const isWatched = Boolean(movieProgress[movie.id]?.watched);
    const matchesWatch =
      watchFilter === 'ALL' ||
      (watchFilter === 'WATCHED' && isWatched) ||
      (watchFilter === 'UNWATCHED' && !isWatched);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      movie.title.toLowerCase().includes(q) ||
      movie.timelineYear.toLowerCase().includes(q) ||
      movie.earth.toLowerCase().includes(q) ||
      movie.stones?.some((s) => s.toLowerCase().includes(q));

    return matchesEarth && matchesWatch && matchesSearch;
  });

  return (
    <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '1.5rem 1.25rem 4rem' }}>
      {/* Hero Banner */}
      <header
        className="comic-panel"
        style={{
          padding: '1.75rem',
          marginBottom: '2rem',
          background: 'linear-gradient(135deg, #251d33 0%, #16121f 100%)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1.5rem',
        }}
      >
        <div style={{ maxWidth: '640px' }}>
          <div className="narrator-box" style={{ marginBottom: '0.75rem' }}>
            ROAD TO AVENGERS: DOOMSDAY • CHRONOLOGICAL ARCHIVE
          </div>
          <h1 style={{ fontSize: '3rem', lineHeight: 1, color: '#ffd60a', textShadow: '3px 3px 0 #0a090c' }}>
            THE SACRED TIMELINE
          </h1>
          <p style={{ marginTop: '0.65rem', fontSize: '1.05rem', lineHeight: 1.5, color: '#e2dce8' }}>
            Watch the Marvel Cinematic Universe in true chronological order, explore Saga lore &amp; Infinity Stone guides, and log your ratings and notes before <strong>Avengers: Doomsday</strong> arrives.
          </p>
          <div
            style={{
              marginTop: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              fontSize: '0.9rem',
              fontWeight: 700,
              color: '#00f5d4',
            }}
          >
            <CheckSquare size={18} />
            <span>
              PROGRESS: {watchedCount} / {MCU_MOVIES.length} ISSUES WATCHED
            </span>
          </div>
        </div>

        {/* Continue Watching Action Box */}
        <div
          className="comic-panel"
          style={{
            background: '#121016',
            padding: '1.25rem',
            minWidth: '280px',
            borderColor: '#ff70a6',
          }}
        >
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ff70a6', textTransform: 'uppercase' }}>
            CURRENT ISSUE • #{String(currentMovie.order).padStart(2, '0')}
          </span>
          <h2 style={{ fontSize: '1.5rem', margin: '0.25rem 0 0.85rem', color: '#fff' }}>
            {currentMovie.title}
          </h2>
          <button
            type="button"
            className="comic-btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', fontSize: '1.25rem' }}
            onClick={onContinueWatching}
          >
            <Play size={20} fill="currentColor" />
            CONTINUE WATCHING
          </button>
        </div>
      </header>

      {/* Saga Timeline Portals */}
      <section style={{ marginBottom: '2.25rem' }}>
        <h2 style={{ fontSize: '1.85rem', marginBottom: '0.9rem', color: '#fff' }}>
          ENTER A TIMELINE SAGA
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {Object.values(SAGAS).map((saga) => {
            const bgImage = customSagaBgs?.[saga.id] || saga.defaultBgImage;
            return (
              <div
                key={saga.id}
                className="comic-panel"
                style={{
                  minHeight: '210px',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  background: bgImage
                    ? `linear-gradient(to top, rgba(10,9,12,0.92), rgba(10,9,12,0.45)), url(${bgImage}) center/cover no-repeat`
                    : saga.defaultBg,
                  borderColor: saga.themeColor,
                }}
              >
                <div>
                  <span
                    style={{
                      background: saga.themeColor,
                      color: '#0a090c',
                      padding: '0.2rem 0.55rem',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      borderRadius: '3px',
                    }}
                  >
                    TIMELINE ARCHIVE &amp; LORE
                  </span>
                  <h3 style={{ fontSize: '2.1rem', marginTop: '0.5rem', color: '#fff', textShadow: '2px 2px 0 #0a090c' }}>
                    {saga.title}
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: '#e2dce8', marginTop: '0.25rem' }}>
                    {saga.subtitle}
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '1.25rem' }}>
                  <button
                    type="button"
                    className="comic-btn btn-primary"
                    onClick={() => onEnterSaga(saga.id)}
                  >
                    <BookOpen size={18} />
                    ENTER TIMELINE
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Organize by Earths Filter Bar */}
      <section style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <Globe size={20} color="#00bbf9" />
          <h2 style={{ fontSize: '1.6rem' }}>ORGANIZE BY EARTH / REALITY</h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
          {EARTHS.map((earth) => {
            const active = selectedEarth === earth.id;
            return (
              <button
                key={earth.id}
                type="button"
                className={`comic-btn ${active ? 'btn-blue' : ''}`}
                style={{
                  background: active ? '#00bbf9' : '#1e1a26',
                  color: active ? '#0a090c' : '#f8f9fa',
                  fontSize: '0.95rem',
                  padding: '0.45rem 0.9rem',
                }}
                onClick={() => setSelectedEarth(earth.id)}
              >
                {earth.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Search & Watched Filter Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.85rem',
          marginBottom: '1.25rem',
        }}
      >
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search movie, year, Earth, or Infinity Stone..."
          style={{
            flex: '1 1 260px',
            background: '#1e1a26',
            color: '#f8f9fa',
            border: '3px solid #0a090c',
            boxShadow: '4px 4px 0px #0a090c',
            borderRadius: '4px',
            padding: '0.6rem 0.9rem',
            fontFamily: 'inherit',
            fontSize: '0.95rem',
          }}
        />

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {[
            { id: 'ALL', label: 'All Issues' },
            { id: 'UNWATCHED', label: 'Unwatched' },
            { id: 'WATCHED', label: 'Watched' },
          ].map((tab) => {
            const active = watchFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`comic-btn ${active ? 'btn-accent' : ''}`}
                style={{
                  background: active ? '#ff70a6' : '#1e1a26',
                  color: active ? '#0a090c' : '#f8f9fa',
                  fontSize: '0.95rem',
                  padding: '0.5rem 0.9rem',
                }}
                onClick={() => setWatchFilter(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chronological Movie Grid */}
      <section>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.35rem',
          }}
        >
          {filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              progress={movieProgress[movie.id]}
              customImage={customMovieImages?.[movie.id]}
              isCurrent={movie.id === currentMovieId}
              onSelectMovie={onSelectMovie}
            />
          ))}
        </div>
      </section>
    </div>
  );
}