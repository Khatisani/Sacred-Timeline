import { useState } from 'react';
import { X, UserCheck, UserPlus } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

export default function AuthModal({ isOpen, onClose }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!isSupabaseConfigured || !supabase) {
      setError('Supabase keys are not configured yet in .env.local.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'signup') {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) throw signUpError;
        setMessage('Account created! Check your email to confirm (if confirmation is enabled), then log in.');
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        setMessage('Signed in! Syncing your Sacred Timeline...');
        setTimeout(() => {
          setEmail('');
          setPassword('');
          setMessage('');
          onClose();
        }, 500);
      }
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'rgba(10, 9, 12, 0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
      }}
    >
      <div
        className="comic-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '430px',
          padding: '1.75rem',
          borderColor: '#ffd60a',
          boxShadow: '8px 8px 0px #ffd60a',
          position: 'relative',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: '#2b2438',
            color: '#fff',
            border: '2px solid #0a090c',
            borderRadius: '4px',
            padding: '0.3rem',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        <div className="narrator-box" style={{ marginBottom: '0.65rem' }}>
          SACRED TIMELINE ACCOUNT
        </div>

        <h2 style={{ fontSize: '2.1rem', color: '#ffd60a', marginBottom: '0.4rem' }}>
          {mode === 'login' ? 'WELCOME BACK, HERO' : 'CREATE YOUR CHRONICLE'}
        </h2>
        <p style={{ fontSize: '0.9rem', color: '#e2dce8', marginBottom: '1.2rem' }}>
          {mode === 'login'
            ? 'Sign in to load your watched movies, ratings, notes, and custom covers.'
            : 'Register an account to save your chronological MCU progress in the database.'}
        </p>

        {/* Mode Switch Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.15rem' }}>
          <button
            type="button"
            className="comic-btn"
            style={{
              flex: 1,
              justifyContent: 'center',
              background: mode === 'login' ? '#ffd60a' : '#2b2438',
              color: mode === 'login' ? '#0a090c' : '#fff',
              fontSize: '0.95rem',
              padding: '0.45rem 0.75rem',
            }}
            onClick={() => {
              setMode('login');
              setError('');
              setMessage('');
            }}
          >
            <UserCheck size={16} /> LOG IN
          </button>

          <button
            type="button"
            className="comic-btn"
            style={{
              flex: 1,
              justifyContent: 'center',
              background: mode === 'signup' ? '#ff70a6' : '#2b2438',
              color: mode === 'signup' ? '#0a090c' : '#fff',
              fontSize: '0.95rem',
              padding: '0.45rem 0.75rem',
            }}
            onClick={() => {
              setMode('signup');
              setError('');
              setMessage('');
            }}
          >
            <UserPlus size={16} /> SIGN UP
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.3rem', color: '#00bbf9' }}>
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="avenger@timeline.io"
              style={{
                width: '100%',
                background: '#121016',
                color: '#fff',
                border: '2px solid #0a090c',
                borderRadius: '4px',
                padding: '0.6rem 0.75rem',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.3rem', color: '#00bbf9' }}>
              PASSWORD
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: '100%',
                background: '#121016',
                color: '#fff',
                border: '2px solid #0a090c',
                borderRadius: '4px',
                padding: '0.6rem 0.75rem',
                fontFamily: 'inherit',
              }}
            />
          </div>

          {error && (
            <div style={{ background: '#ff2a55', color: '#fff', padding: '0.6rem', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 700 }}>
              {error}
            </div>
          )}

          {message && (
            <div style={{ background: '#00f5d4', color: '#0a090c', padding: '0.6rem', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 700 }}>
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="comic-btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '0.25rem' }}
          >
            {loading
              ? 'PROCESSING...'
              : mode === 'login'
              ? 'ENTER TIMELINE ACCOUNT'
              : 'CREATE ACCOUNT'}
          </button>
        </form>
      </div>
    </div>
  );
}