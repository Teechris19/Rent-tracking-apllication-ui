
import React, { useState } from 'react';
import { Building2, User, ArrowLeft, Key } from 'lucide-react';

interface LoginPageProps {
  onLogin: (role: 'landlord' | 'tenant') => void;
  onBack: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBack }) => {
  const [role, setRole] = useState<'landlord' | 'tenant'>('landlord');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [inviteCode, setInviteCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'signup' && password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }
    // Simulate login/signup delay
    setTimeout(() => {
        onLogin(role);
    }, 500);
  };

  const toggleAuthMode = () => {
      setAuthMode(prev => prev === 'login' ? 'signup' : 'login');
      // Reset sensitive fields
      setPassword('');
      setConfirmPassword('');
  };

  // Reset to login if switching to tenant (tenants are invite-only)
  const handleRoleChange = (newRole: 'landlord' | 'tenant') => {
      setRole(newRole);
      if (newRole === 'tenant') {
          setAuthMode('login');
      }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-4">
      <button 
        onClick={onBack}
        className="absolute top-6 left-6 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition-colors font-medium"
      >
        <ArrowLeft size={20} /> Back to Home
      </button>

      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-8 text-center bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="inline-flex p-3 bg-green-50 dark:bg-green-900/30 rounded-full text-green-700 dark:text-green-400 mb-4">
            <Building2 size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {authMode === 'signup' && role === 'landlord' ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2 font-medium">
              {authMode === 'signup' && role === 'landlord' ? 'Start managing your properties' : 'Sign in to your account'}
          </p>
        </div>

        {/* Role Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          <button 
            onClick={() => handleRoleChange('landlord')}
            className={`flex-1 py-4 text-sm font-bold transition-colors flex items-center justify-center gap-2 ${
              role === 'landlord' 
                ? 'text-green-700 dark:text-green-400 border-b-2 border-green-600 dark:border-green-500 bg-green-50/50 dark:bg-green-900/20' 
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white bg-gray-50 dark:bg-gray-800/50'
            }`}
          >
            <Building2 size={18} /> I'm a Landlord
          </button>
          <button 
             onClick={() => handleRoleChange('tenant')}
             className={`flex-1 py-4 text-sm font-bold transition-colors flex items-center justify-center gap-2 ${
              role === 'tenant' 
                ? 'text-green-700 dark:text-green-400 border-b-2 border-green-600 dark:border-green-500 bg-green-50/50 dark:bg-green-900/20' 
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white bg-gray-50 dark:bg-gray-800/50'
            }`}
          >
            <User size={18} /> I'm a Tenant
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {role === 'landlord' ? (
            <>
              {authMode === 'signup' && (
                  <div>
                    <label className="block text-sm font-bold text-gray-800 dark:text-gray-200 mb-1.5">Full Name</label>
                    <input 
                      type="text" 
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Adebayo Ogunlesi"
                      className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                      required
                    />
                  </div>
              )}
              <div>
                <label className="block text-sm font-bold text-gray-800 dark:text-gray-200 mb-1.5">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="landlord@example.com"
                  className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-800 dark:text-gray-200 mb-1.5">Password</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  required
                />
              </div>
              {authMode === 'signup' && (
                  <div>
                    <label className="block text-sm font-bold text-gray-800 dark:text-gray-200 mb-1.5">Confirm Password</label>
                    <input 
                      type="password" 
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                      required
                    />
                  </div>
              )}
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-bold text-gray-800 dark:text-gray-200 mb-1.5">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tenant@example.com"
                  className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  required
                />
              </div>
               <div>
                <label className="block text-sm font-bold text-gray-800 dark:text-gray-200 mb-1.5">Invite Code / Password</label>
                <div className="relative">
                  <Key size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input 
                    type="password" 
                    value={inviteCode}
                    onChange={(e) => setInviteCode(e.target.value)}
                    placeholder="Received from landlord"
                    className="w-full pl-10 p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    required
                  />
                </div>
              </div>
            </>
          )}

          <button 
            type="submit" 
            className="w-full bg-green-600 text-white py-3.5 rounded-lg font-bold hover:bg-green-700 transition-colors shadow-md hover:shadow-lg shadow-green-200 dark:shadow-none mt-4 text-base"
          >
            {role === 'landlord' 
                ? (authMode === 'login' ? 'Login to Dashboard' : 'Create Account') 
                : 'Access My Rental'}
          </button>
          
          <div className="text-center">
            {role === 'landlord' ? (
                <button 
                    type="button"
                    onClick={toggleAuthMode}
                    className="text-xs text-green-700 dark:text-green-400 font-bold hover:underline"
                >
                    {authMode === 'login' 
                        ? "Don't have an account? Create one" 
                        : "Already have an account? Log in"}
                </button>
            ) : (
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    Need access? Ask your landlord for an invite link.
                </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
