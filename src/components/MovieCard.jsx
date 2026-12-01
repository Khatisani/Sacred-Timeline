import { CheckCircle2, Star, Play, Sparkles } from 'lucide-react';
import { SAGAS } from '../data/sagasLore';

function getComicSfx(movie) {
  if (movie.id === 'avengers-doomsday') return 'DOOM!';
  if (movie.id === 'avengers-3' || movie.id === 'avengers-4') return 'SNAP!';
  if (movie.id.includes('spider-man')) return 'THWIP!';
  if (movie.id.includes('thor')) return 'THOOM!';
  if (movie.id.includes('iron-man')) return 'ZAP!';
  if (movie.id.includes('doctor-strange')) return 'SHIELD!';
  return 'BAM!';
}

export default function MovieCard({
  movie,
  progress,
  customImage,
  isCurrent,
  onSelectMovie,
}) {
  const saga = SAGAS[movie.saga];
  const watched = progress?.watched;
  const rating = progress?.rating || 0;
  const posterSrc = customImage || movie.defaultPoster || null;

  return (
    <article
      className="comic-panel"
      onClick={() => onSelectMovie(movie.id)}
      style={{
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        borderColor: isCurrent ? '#ffd60a' : '#0a090c',
        boxShadow: isCurrent ? '6px 6px 0px #ffd60a' : '5px 5px 0px #0a090c',
        transition: 'transform 0.15s ease',
      }}
    >
      {/* Top Issue & Earth Banner */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0.45rem 0.75rem',
          background: saga?.themeColor || '#ffd60a',
          color: '#0a090c',
          borderBottom: '3px solid #0a090c',
          fontWeight: 700,
          fontSize: '0.8rem',
        }}
      >
        <span>ISSUE #{String(movie.order).padStart(2, '0')} • {movie.timelineYear}</span>
        <span
          style={{
            background: '#0a090c',
            color: '#fff',
            padding: '0.1rem 0.45rem',
            borderRadius: '3px',
            fontSize: '0.72rem',
          }}
        >
          {movie.earth}
        </span>
      </div>

      {/* Movie Poster Slot */}
      <div
        style={{
          aspectRatio: '2 / 3',
          width: '100%',
          background: posterSrc
            ? `url(${posterSrc}) 50% 15% / cover no-repeat`
            : 'linear-gradient(135deg, #2b2438 0%, #16121e 100%)',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '3px solid #0a090c',
        }}
      >
        {!posterSrc && (
          <div style={{ textAlign: 'center', padding: '1rem', opacity: 0.75 }}>
            <Sparkles size={28} style={{ marginBottom: '0.35rem', color: saga?.themeColor }} />
            <p style={{ fontSize: '0.85rem', fontWeight: 700 }}>NO ART ADDED YET</p>
          </div>
        )}

        {/* Watched Stamp */}
        {watched && (
          <div
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              background: '#00f5d4',
              color: '#0a090c',
              border: '2px solid #0a090c',
              padding: '0.2rem 0.5rem',
              fontWeight: 700,
              fontSize: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              transform: 'rotate(-3deg)',
            }}
          >
            <CheckCircle2 size={14} /> WATCHED
          </div>
        )}

        {/* Up Next Badge */}
        {isCurrent && (
          <div
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: '#ff2a55',
              color: '#fff',
              border: '2px solid #0a090c',
              padding: '0.2rem 0.55rem',
              fontWeight: 700,
              fontSize: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
            }}
          >
            <Play size={12} fill="currentColor" /> UP NEXT
          </div>
        )}

        {/* Comic SFX Badge */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '10px',
            background: '#ffd60a',
            color: '#0a090c',
            border: '2px solid #0a090c',
            padding: '0.15rem 0.5rem',
            fontFamily: "'Bangers', cursive",
            fontSize: '1rem',
            letterSpacing: '1px',
            transform: 'rotate(-6deg)',
          }}
        >
          {getComicSfx(movie)}
        </div>
      </div>

      {/* Movie Info Footer */}
      <div style={{ padding: '0.85rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.6rem' }}>
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: saga?.themeColor, textTransform: 'uppercase' }}>
            {saga?.title}
          </span>
          <h3 style={{ fontSize: '1.35rem', lineHeight: 1.15, marginTop: '0.2rem' }}>{movie.title}</h3>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem', borderTop: '1px dashed rgba(255,255,255,0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: '#ffd60a' }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={15}
                fill={star <= rating ? '#ffd60a' : 'none'}
                color={star <= rating ? '#ffd60a' : '#6c6478'}
              />
            ))}
          </div>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#00bbf9' }}>
            OPEN PANEL →
          </span>
        </div>
      </div>
    </article>
  );
}