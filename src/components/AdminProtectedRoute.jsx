import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { auth } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';

export const AUTHORIZED_ADMIN_EMAIL = 'loginjejuri@gmail.com';
export const AUTHORIZED_ADMIN_UID = 'XtBp0l8kvKNf7kVyzJ7I8qfq63p1';

export function isAuthorizedAdminUser(user) {
  if (!user || typeof user.email !== 'string') return false;
  return (
    user.email.trim().toLowerCase() === AUTHORIZED_ADMIN_EMAIL &&
    user.uid === AUTHORIZED_ADMIN_UID
  );
}

export default function AdminProtectedRoute({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [unauthorizedAttempt, setUnauthorizedAttempt] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user && isAuthorizedAdminUser(user)) {
        setCurrentUser(user);
        setUnauthorizedAttempt(false);
        localStorage.setItem('admin_preview_logged_in', 'true');
      } else {
        if (user) {
          setUnauthorizedAttempt(true);
          await signOut(auth).catch(() => {});
        }
        setCurrentUser(null);
        localStorage.removeItem('admin_preview_logged_in');
        localStorage.removeItem('adminToken');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        fontSize: '1rem',
        color: '#475569'
      }}>
        प्रतीक्षा करा... (Checking authorization...)
      </div>
    );
  }

  if (!currentUser) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={unauthorizedAttempt ? { authError: 'Unauthorized account. Access denied.' } : undefined}
      />
    );
  }

  return children;
}
