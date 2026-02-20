
import React, { useState, FormEvent } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Spinner from '../components/common/Spinner';
import siteLogo from '../assets/logo/logo.png';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error } = useAuth();

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background dark:bg-gray-900 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
            <img src={siteLogo} alt="DIWA" className="h-16 w-16 object-contain mx-auto" />
            <h1 className="mt-4 text-h1 text-gray-900 dark:text-white">
                🌊 DIWA
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
                Digital Waters <br/> Data Upload Portal
            </p>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-8 rounded-card shadow-soft border border-gray-200 dark:border-gray-700">
            <form className="space-y-6" onSubmit={handleLogin}>
              <div>
                  <label htmlFor="email-address" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Email
                  </label>
                  <div className="mt-1">
                    <input
                      id="email-address"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400"
                      placeholder="researcher@oulu.fi"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
              </div>
              <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Password
                  </label>
                   <div className="mt-1">
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
              </div>

              {error && <p className="text-sm text-red-500 text-center">{error}</p>}

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-btn text-white bg-primary disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all transform"
                >
                  {loading ? <Spinner size="sm" /> : 'LOGIN'}
                </button>
              </div>

               <div className="text-center text-sm text-gray-500 dark:text-gray-400">
                    <p>Forgot password? Contact admin</p>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
