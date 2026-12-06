import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { auth } from '../firebase';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';
import { AUTHORIZED_ADMIN_EMAIL, isAuthorizedAdminUser } from '../components/AdminProtectedRoute';

export default function AdminLogin() {
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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

  return (
    <div className="admin-login-page">
      <div className="admin-login-container">
        <div className="admin-login-card">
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

          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-group">
              <label htmlFor="admin-email" className="form-label">
                Enter Email ID
              </label>
              <input
                id="admin-email"
                type="email"
                className="form-input"
                placeholder="Enter Email ID"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="admin-password" className="form-label">
                Enter Password
              </label>
              <input
                id="admin-password"
                type="password"
                className="form-input"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              className="btn-admin-submit"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
