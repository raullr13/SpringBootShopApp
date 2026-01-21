import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../firebase';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);

      const token = await result.user.getIdToken();

      const { data } = await api.get('/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log("BackEnd imi spune ca sunt un:", data.role);

      login(token, {
        role: data.role,
        username: data.username,
        id: data.id
      });

      navigate('/');

    } catch (error) {
      console.error("Login Failed:", error);
      alert("Login failed: " + error.message);
    }
  };

  return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded shadow-md w-96 text-center">
          <h2 className="text-2xl font-bold mb-6">Welcome</h2>

          <p className="mb-6 text-gray-600">
            Sign in to access the shop.
          </p>

          {}
          <button
              onClick={handleGoogleLogin}
              className="w-full bg-red-600 text-white py-3 rounded hover:bg-red-700 font-bold flex items-center justify-center gap-2"
          >
            {}
            <span className="bg-white text-red-600 w-6 h-6 rounded-full flex items-center justify-center font-bold">G</span>
            Sign in with Google
          </button>
        </div>
      </div>
  );
}