import { useState, useEffect } from 'react';

const STORAGE_KEY = 'sacred_timeline_v1';

const DEFAULT_STATE = {
  currentMovieId: 'cap-1',
  movieProgress: {}, 
  customMovieImages: {}, 
  customSagaBgs: {}, 
};

export function useSacredTimelineState() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULT_STATE, ...JSON.parse(saved) } : DEFAULT_STATE;
    } catch (err) {
      console.error('Failed to load timeline state:', err);
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error('Failed to save timeline state (storage quota may be full):', err);
    }
  }, [state]);

  const setCurrentMovieId = (movieId) => {
    setState((prev) => ({ ...prev, currentMovieId: movieId }));
  };

  const updateMovieProgress = (movieId, updates) => {
    setState((prev) => ({
      ...prev,
      movieProgress: {
        ...prev.movieProgress,
        [movieId]: {
          watched: false,
          rating: 0,
          description: '',
          notes: '',
          ...(prev.movieProgress[movieId] || {}),
          ...updates,
        },
      },
    }));
  };

  const setMovieImage = (movieId, dataUrl) => {
    setState((prev) => ({
      ...prev,
      customMovieImages: {
        ...prev.customMovieImages,
        [movieId]: dataUrl,
      },
    }));
  };

  const setSagaBg = (sagaId, dataUrl) => {
    setState((prev) => ({
      ...prev,
      customSagaBgs: {
        ...prev.customSagaBgs,
        [sagaId]: dataUrl,
      },
    }));
  };

  return {
    currentMovieId: state.currentMovieId,
    movieProgress: state.movieProgress,
    customMovieImages: state.customMovieImages,
    customSagaBgs: state.customSagaBgs,
    setCurrentMovieId,
    updateMovieProgress,
    setMovieImage,
    setSagaBg,
  };
}