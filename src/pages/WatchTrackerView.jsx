import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle2,
  Sparkles,
  Gem,
  BookOpen,
} from 'lucide-react';
import { MCU_MOVIES } from '../data/mcuMovies';
import { SAGAS } from '../data/sagasLore';
import ImageUploader from '../components/ImageUploader';

export default function WatchTrackerView({
  movieId,
  movieProgress,
  customMovieImages,
  customSagaBgs,
  onSelectMovie,
  onUpdateProgress,
  onUploadMovieImage,
  onBackHome,
  onOpenSagaLore,
}) {
  const currentIndex = MCU_MOVIES.findIndex((m) => m.id === movieId);
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;
  const movie = MCU_MOVIES[safeIndex];
  const prevMovie = safeIndex > 0 ? MCU_MOVIES[safeIndex - 1] : null;
  const nextMovie = safeIndex < MCU_MOVIES.length - 1 ? MCU_MOVIES[safeIndex + 1] : null;

  const saga = SAGAS[movie.saga];
  const progress = movieProgress[movie.id] || {
    watched: false,
    rating: 0,
    description: '',
    notes: '',
  };
  const customImage = customMovieImages[movie.id];
  const customBg = customSagaBgs[movie.saga];

  const handleToggleWatched = () => {
    const nextWatched = !progress.watched;
    onUpdateProgress(movie.id, { watched: nextWatched });
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: customBg
          ? `linear-gradient(to bottom, rgba(18,16,22,0.82), rgba(18,16,22,0.96)), url(${customBg}) center/cover fixed`
          : undefined,
        padding: '1.5rem 1.25rem 4rem',
      }}
    >
      <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
        {/* Top Navigation Bar */}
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
            TIMELINE HOME
          </button>

          <button
            type="button"
            className="comic-btn btn-accent"
            onClick={() => onOpenSagaLore(movie.saga)}
          >
            <BookOpen size={18} />
            {saga.title} LORE GUIDE
          </button>
        </div>

        {/* Main Split Layout: Floating Movie Poster + Watch Log Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={movie.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.25 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2rem',
              alignItems: 'start',
            }}
          >
            {/* LEFT: Floating Movie Card */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                className="comic-panel"
                style={{
                  width: '100%',
                  maxWidth: '400px',
                  overflow: 'hidden',
                  borderColor: saga.themeColor,
                  boxShadow: `10px 10px 0px #0a090c`,
                }}
              >
                {/* Saga Header Strip */}
                <div
                  style={{
                    background: saga.themeColor,
                    color: '#0a090c',
                    padding: '0.6rem 1rem',
                    fontWeight: 700,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '3px solid #0a090c',
                  }}
                >
                  <span>{saga.title.toUpperCase()}</span>
                  <span>ISSUE #{String(movie.order).padStart(2, '0')}</span>
                </div>

                {/* Artwork Display */}
                <div
                  style={{
                    height: '430px',
                    background: customImage
                      ? `url(${customImage}) center/cover no-repeat`
                      : 'linear-gradient(145deg, #2a213b 0%, #14101d 100%)',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderBottom: '3px solid #0a090c',
                  }}
                >
                  {!customImage && (
                    <div style={{ textAlign: 'center', padding: '1.5rem' }}>
                      <Sparkles size={40} color={saga.themeColor} style={{ marginBottom: '0.5rem' }} />
                      <p style={{ fontWeight: 700, fontSize: '1rem' }}>UPLOAD YOUR MOVIE POSTER</p>
                      <p style={{ fontSize: '0.82rem', opacity: 0.75, marginTop: '0.25rem' }}>
                        Customize this issue with your own cover art
                      </p>
                    </div>
                  )}

                  <div style={{ position: 'absolute', bottom: '12px', right: '12px' }}>
                    <ImageUploader
                      label={customImage ? 'Replace Cover' : 'Upload Cover'}
                      maxWidth={800}
                      onUpload={(dataUrl) => onUploadMovieImage(movie.id, dataUrl)}
                    />
                  </div>
                </div>

                {/* Earth & Year Footer */}
                <div
                  style={{
                    padding: '0.75rem 1rem',
                    background: '#121016',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                  }}
                >
                  <span style={{ color: '#00bbf9' }}>{movie.earth}</span>
                  <span style={{ color: '#ffd60a' }}>TIMELINE: {movie.timelineYear}</span>
                </div>
              </motion.div>
            </div>

            {/* RIGHT: Story, Ratings, Description & Notes */}
            <div className="comic-panel" style={{ padding: '1.75rem' }}>
              <div className="narrator-box" style={{ marginBottom: '0.75rem' }}>
                {saga.title} • {movie.earth}
              </div>

              <h1 style={{ fontSize: '2.6rem', lineHeight: 1.05, color: '#fff', marginBottom: '0.65rem' }}>
                {movie.title}
              </h1>

              <p style={{ fontSize: '1rem', lineHeight: 1.55, color: '#e2dce8', marginBottom: '1rem' }}>
                {movie.synopsis}
              </p>

              {/* Infinity Stones Badge Row (if applicable) */}
              {movie.stones?.length > 0 && (
                <div
                  style={{
                    background: '#121016',
                    border: '2px solid #ffd60a',
                    borderRadius: '4px',
                    padding: '0.65rem 0.9rem',
                    marginBottom: '1.25rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <Gem size={17} color="#ffd60a" />
                  <span style={{ fontWeight: 700, fontSize: '0.82rem', color: '#ffd60a' }}>
                    INFINITY STONES FEATURED:
                  </span>
                  {movie.stones.map((stone) => (
                    <span
                      key={stone}
                      style={{
                        background: '#2a213b',
                        padding: '0.15rem 0.5rem',
                        borderRadius: '3px',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                      }}
                    >
                      {stone}
                    </span>
                  ))}
                </div>
              )}

              {/* Watched Toggle */}
              <div style={{ marginBottom: '1.35rem' }}>
                <button
                  type="button"
                  className="comic-btn"
                  onClick={handleToggleWatched}
                  style={{
                    background: progress.watched ? '#00f5d4' : '#2b2438',
                    color: progress.watched ? '#0a090c' : '#fff',
                    width: '100%',
                    justifyContent: 'center',
                  }}
                >
                  <CheckCircle2 size={20} />
                  {progress.watched ? 'COMPLETED & WATCHED!' : 'MARK ISSUE AS WATCHED'}
                </button>
              </div>

              {/* Star Rating */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.4rem', color: '#ffd60a' }}>
                  YOUR RATING ({progress.rating || 0} / 5 STARS)
                </label>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => onUpdateProgress(movie.id, { rating: star })}
                      style={{
                        background: '#121016',
                        border: '2px solid #0a090c',
                        borderRadius: '4px',
                        padding: '0.45rem',
                        cursor: 'pointer',
                      }}
                    >
                      <Star
                        size={24}
                        fill={star <= (progress.rating || 0) ? '#ffd60a' : 'none'}
                        color={star <= (progress.rating || 0) ? '#ffd60a' : '#6c6478'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Personal Description / Review */}
              <div style={{ marginBottom: '1.15rem' }}>
                <label
                  htmlFor="movie-description"
                  style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem', color: '#ff70a6' }}
                >
                  YOUR REVIEW / DESCRIPTION
                </label>
                <textarea
                  id="movie-description"
                  rows={3}
                  placeholder="Write your thoughts on the story, favorite scenes, or how it connects to the timeline..."
                  value={progress.description || ''}
                  onChange={(e) => onUpdateProgress(movie.id, { description: e.target.value })}
                  style={{
                    width: '100%',
                    background: '#121016',
                    color: '#f8f9fa',
                    border: '2px solid #0a090c',
                    borderRadius: '4px',
                    padding: '0.7rem',
                    fontFamily: 'inherit',
                    fontSize: '0.95rem',
                    resize: 'vertical',
                  }}
                />
              </div>

              {/* Lore & Easter Egg Notes */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label
                  htmlFor="movie-notes"
                  style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem', color: '#00bbf9' }}
                >
                  DOOMSDAY PREP NOTES &amp; POST-CREDITS
                </label>
                <textarea
                  id="movie-notes"
                  rows={2}
                  placeholder="Jot down post-credits clues, variant sightings, or Stone locations..."
                  value={progress.notes || ''}
                  onChange={(e) => onUpdateProgress(movie.id, { notes: e.target.value })}
                  style={{
                    width: '100%',
                    background: '#121016',
                    color: '#f8f9fa',
                    border: '2px solid #0a090c',
                    borderRadius: '4px',
                    padding: '0.7rem',
                    fontFamily: 'inherit',
                    fontSize: '0.95rem',
                    resize: 'vertical',
                  }}
                />
              </div>

              {/* Previous & Next Chronological Navigation */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  paddingTop: '1rem',
                  borderTop: '2px dashed rgba(255,255,255,0.15)',
                }}
              >
                <button
                  type="button"
                  className="comic-btn"
                  style={{ background: '#2b2438', color: '#fff', flex: 1, justifyContent: 'center' }}
                  disabled={!prevMovie}
                  onClick={() => prevMovie && onSelectMovie(prevMovie.id)}
                >
                  <ChevronLeft size={20} />
                  {prevMovie ? `BACK: #${String(prevMovie.order).padStart(2, '0')}` : 'START'}
                </button>

                <button
                  type="button"
                  className="comic-btn btn-primary"
                  style={{ flex: 1, justifyContent: 'center' }}
                  disabled={!nextMovie}
                  onClick={() => nextMovie && onSelectMovie(nextMovie.id)}
                >
                  {nextMovie ? `NEXT: #${String(nextMovie.order).padStart(2, '0')}` : 'END OF TIMELINE'}
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}