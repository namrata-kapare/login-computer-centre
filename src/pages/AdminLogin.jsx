import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Mail, Lock, ArrowLeft } from 'lucide-react';
import { auth } from '../firebase';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';
import { AUTHORIZED_ADMIN_EMAIL, isAuthorizedAdminUser } from '../components/AdminProtectedRoute';

export default function AdminLogin() {
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focusedField, setFocusedField] = useState(null);
  const [error, setError] = useState(() => location.state?.authError || '');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) return;

      if (isAuthorizedAdminUser(user)) {
        navigate('/admin/dashboard', { replace: true });
      } else {
        await signOut(auth).catch(() => {});
        localStorage.removeItem('adminToken');
        localStorage.removeItem('admin_preview_logged_in');
        setError('Unauthorized account. Access denied.');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      setError('Please enter Email ID and Password.');
      return;
    }

    if (normalizedEmail !== AUTHORIZED_ADMIN_EMAIL) {
      setError('Unauthorized account. Access denied.');
      return;
    }

    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, normalizedEmail, password);
      const signedInUser = userCredential.user;

      if (!isAuthorizedAdminUser(signedInUser)) {
        await signOut(auth);
        localStorage.removeItem('adminToken');
        localStorage.removeItem('admin_preview_logged_in');
        setError('Unauthorized account. Access denied.');
        return;
      }

      const token = await signedInUser.getIdToken();
      localStorage.setItem('adminToken', token);
      localStorage.setItem('admin_preview_logged_in', 'true');
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      console.error('Firebase Auth Login Error:', err);
      let errorMsg = 'Login failed. Please try again.';
      if (
        err.code === 'auth/invalid-credential' ||
        err.code === 'auth/user-not-found' ||
        err.code === 'auth/wrong-password'
      ) {
        errorMsg = 'Invalid Email ID or Password.';
      } else if (err.code === 'auth/invalid-email') {
        errorMsg = 'Please enter a valid Email ID.';
      } else if (err.code === 'auth/too-many-requests') {
        errorMsg = 'Too many failed attempts. Please try again later.';
      } else if (err.code === 'auth/network-request-failed') {
        errorMsg = 'Network error. Please check your internet connection.';
      }
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const getFieldWrapperStyle = (fieldName) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    borderBottom: `1.5px solid ${focusedField === fieldName ? '#2563eb' : '#cbd5e1'}`,
    padding: '0.65rem 0.25rem',
    transition: 'border-color 0.2s ease'
  });

  const inputStyle = {
    width: '100%',
    border: 'none',
    outline: 'none',
    backgroundColor: 'transparent',
    fontSize: '0.96rem',
    fontFamily: 'inherit',
    color: '#0f172a'
  };

  return (
    <div
      className="admin-login-page"
      style={{ background: '#f1f5f9', padding: '1.5rem 1rem' }}
    >
      <div className="admin-login-container" style={{ maxWidth: '410px' }}>
        <div
          className="admin-login-card"
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            padding: '2.25rem 2rem',
            boxShadow: '0 10px 28px rgba(15, 23, 42, 0.08)',
            border: '1px solid #e2e8f0'
          }}
        >
          <h1
            style={{
              textAlign: 'center',
              fontSize: '1.65rem',
              fontWeight: 700,
              color: '#0f172a',
              margin: '0 0 1.75rem'
            }}
          >
            Login
          </h1>

          {error && (
            <div
              className="admin-error-banner"
              role="alert"
              style={{
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#dc2626',
                borderRadius: '8px',
                padding: '0.75rem 1rem',
                marginBottom: '1.25rem',
                fontSize: '0.9rem'
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="admin-form" style={{ gap: '1.35rem' }}>
            <div style={getFieldWrapperStyle('email')}>
              <Mail
                size={18}
                style={{
                  color: focusedField === 'email' ? '#2563eb' : '#64748b',
                  flexShrink: 0,
                  transition: 'color 0.2s ease'
                }}
              />
              <input
                id="admin-email"
                type="email"
                aria-label="Enter your email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                required
                autoComplete="email"
                style={inputStyle}
              />
            </div>

            <div style={getFieldWrapperStyle('password')}>
              <Lock
                size={18}
                style={{
                  color: focusedField === 'password' ? '#2563eb' : '#64748b',
                  flexShrink: 0,
                  transition: 'color 0.2s ease'
                }}
              />
              <input
                id="admin-password"
                type="password"
                aria-label="Enter your password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                required
                autoComplete="current-password"
                style={inputStyle}
              />
            </div>

            <button
              type="submit"
              className="btn-admin-submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '0.85rem 1.25rem',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.8 : 1,
                marginTop: '0.5rem'
              }}
            >
              {loading ? 'Logging in...' : 'Login Now'}
            </button>
          </form>
        </div>

        <div className="admin-back-link-wrap">
          <Link to="/" className="admin-back-link">
            <ArrowLeft size={16} />
            <span>Back to Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
