import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { useSacredTimelineState } from './useSacredTimelineState';

export function useCloudTimelineState() {
  const local = useSacredTimelineState();
  const [user, setUser] = useState(null);
  const [syncing, setSyncing] = useState(false);

  const [cloudMovieId, setCloudMovieId] = useState(null);
  const [cloudProgress, setCloudProgress] = useState({});
  const [cloudMovieImages, setCloudMovieImages] = useState({});
  const [cloudSagaBgs, setCloudSagaBgs] = useState({});

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Load user's timeline settings and movie logs from Postgres
  const loadCloudData = useCallback(async (activeUser) => {
    if (!activeUser || !supabase) return;
    setSyncing(true);

    try {
      const [{ data: settings }, { data: logs }] = await Promise.all([
        supabase
          .from('user_timeline_settings')
          .select('current_movie_id, custom_saga_bgs')
          .eq('user_id', activeUser.id)
          .maybeSingle(),
        supabase
          .from('user_movie_logs')
          .select('movie_id, watched, rating, description, notes, custom_image_url')
          .eq('user_id', activeUser.id),
      ]);

      if (settings) {
        setCloudMovieId(settings.current_movie_id || 'cap-1');
        setCloudSagaBgs(settings.custom_saga_bgs || {});
      } else {
        // Initialize settings row for new user
        await supabase.from('user_timeline_settings').upsert({
          user_id: activeUser.id,
          current_movie_id: local.currentMovieId || 'cap-1',
          custom_saga_bgs: local.customSagaBgs || {},
        });
        setCloudMovieId(local.currentMovieId || 'cap-1');
        setCloudSagaBgs(local.customSagaBgs || {});
      }

      const nextProgress = {};
      const nextImages = {};

      (logs || []).forEach((row) => {
        nextProgress[row.movie_id] = {
          watched: Boolean(row.watched),
          rating: Number(row.rating || 0),
          description: row.description || '',
          notes: row.notes || '',
        };
        if (row.custom_image_url) {
          nextImages[row.movie_id] = row.custom_image_url;
        }
      });

      setCloudProgress(nextProgress);
      setCloudMovieImages(nextImages);
    } catch (err) {
      console.error('Failed to load cloud timeline data:', err);
    } finally {
      setSyncing(false);
    }
  }, [local.currentMovieId, local.customSagaBgs]);

  useEffect(() => {
    if (user) {
      loadCloudData(user);
    } else {
      setCloudMovieId(null);
      setCloudProgress({});
      setCloudMovieImages({});
      setCloudSagaBgs({});
    }
  }, [user, loadCloudData]);

  const setCurrentMovieId = async (movieId) => {
    local.setCurrentMovieId(movieId);
    if (!user || !supabase) return;

    setCloudMovieId(movieId);
    await supabase.from('user_timeline_settings').upsert({
      user_id: user.id,
      current_movie_id: movieId,
      custom_saga_bgs: cloudSagaBgs,
      updated_at: new Date().toISOString(),
    });
  };

  const updateMovieProgress = async (movieId, updates) => {
    local.updateMovieProgress(movieId, updates);
    if (!user || !supabase) return;

    const existing = cloudProgress[movieId] || {
      watched: false,
      rating: 0,
      description: '',
      notes: '',
    };
    const merged = { ...existing, ...updates };

    setCloudProgress((prev) => ({
      ...prev,
      [movieId]: merged,
    }));

    await supabase.from('user_movie_logs').upsert(
      {
        user_id: user.id,
        movie_id: movieId,
        watched: merged.watched,
        rating: merged.rating,
        description: merged.description,
        notes: merged.notes,
        custom_image_url: cloudMovieImages[movieId] || null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,movie_id' }
    );
  };

  const setMovieImage = async (movieId, dataUrl) => {
    local.setMovieImage(movieId, dataUrl);
    if (!user || !supabase) return;

    setCloudMovieImages((prev) => ({ ...prev, [movieId]: dataUrl }));
    const existing = cloudProgress[movieId] || {
      watched: false,
      rating: 0,
      description: '',
      notes: '',
    };

    await supabase.from('user_movie_logs').upsert(
      {
        user_id: user.id,
        movie_id: movieId,
        watched: existing.watched,
        rating: existing.rating,
        description: existing.description,
        notes: existing.notes,
        custom_image_url: dataUrl,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,movie_id' }
    );
  };

  const setSagaBg = async (sagaId, dataUrl) => {
    local.setSagaBg(sagaId, dataUrl);
    if (!user || !supabase) return;

    const nextBgs = { ...cloudSagaBgs, [sagaId]: dataUrl };
    setCloudSagaBgs(nextBgs);

    await supabase.from('user_timeline_settings').upsert({
      user_id: user.id,
      current_movie_id: cloudMovieId || local.currentMovieId,
      custom_saga_bgs: nextBgs,
      updated_at: new Date().toISOString(),
    });
  };

  const signOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
  };

  return {
    user,
    syncing,
    isSupabaseConfigured,
    currentMovieId: user && cloudMovieId ? cloudMovieId : local.currentMovieId,
    movieProgress: user ? cloudProgress : local.movieProgress,
    customMovieImages: user ? cloudMovieImages : local.customMovieImages,
    customSagaBgs: user ? cloudSagaBgs : local.customSagaBgs,
    setCurrentMovieId,
    updateMovieProgress,
    setMovieImage,
    setSagaBg,
    signOut,
    exportBackupJson: local.exportBackupJson,
    resetTimelineState: local.resetTimelineState,
  };
}