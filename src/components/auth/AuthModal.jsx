import React, { useState } from 'react';
import { LogOut, User, X } from 'lucide-react';
import Button from '../ui/Button';
import { MOCK_USERS } from '../../data/mockData';

const AuthModal = ({ isOpen, onClose, onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('admin@demo.com');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = MOCK_USERS.find(u => u.email === email) || {
      id: Date.now(),
      name: "New User",
      email,
      role: "user",
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
    };
    onLogin(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-md p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-indigo-600" />
        
        <h2 className="text-2xl font-bold text-gray-900 mb-2 mt-2">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-gray-500 mb-6 text-sm">
          {isLogin ? 'Enter your credentials to access the dashboard.' : 'Join the community of innovators.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent outline-none transition-all text-sm"
              required 
            />
            <div className="flex gap-2 mt-2">
                <span className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded cursor-pointer border border-blue-100" onClick={() => setEmail('admin@demo.com')}>Admin Demo</span>
                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded cursor-pointer border border-gray-200" onClick={() => setEmail('alex@demo.com')}>User Demo</span>
            </div>
          </div>
          
          <Button type="submit" className="w-full mt-2" icon={isLogin ? LogOut : User}>
            {isLogin ? 'Sign In' : 'Sign Up'}
          </Button>
        </form>

        <div className="mt-6 text-center border-t border-gray-100 pt-4">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            {isLogin ? "Need an account? Sign up" : "Already have an account? Sign in"}
          </button>
        </div>
        
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1 rounded-full transition-colors">
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default AuthModal;