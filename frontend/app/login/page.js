"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import { Mail, Lock, User, ShieldCheck, ArrowRight, Github } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const LoginPage = () => {
  const router = useRouter();
  const { backendUrl, setIsLoggedin, getUserData } = useAppContext();

  const [state, setState] = useState('Login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      axios.defaults.withCredentials = true;

      if (state === 'Sign Up') {
        const { data } = await axios.post(`${backendUrl}/api/auth/register`, { name, email, password });
        if (data.success) {
          setIsLoggedin(true);
          getUserData();
          router.push('/');
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(`${backendUrl}/api/auth/login`, { email, password });
        if (data.success) {
          setIsLoggedin(true);
          getUserData();
          router.push('/');
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-zinc-950">
      <div 
        onClick={() => router.push('/')}
        className="absolute top-8 left-8 cursor-pointer flex items-center gap-2"
      >
        <ShieldCheck className="w-8 h-8 text-indigo-500" />
        <span className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
          AuthApp
        </span>
      </div>

      <div className="w-full max-w-md glass-morphism p-8 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-bold text-center mb-2 text-white">
          {state === 'Sign Up' ? 'Create Account' : 'Welcome Back'}
        </h2>
        <p className="text-center text-zinc-400 mb-8">
          {state === 'Sign Up' ? 'Start your journey with us today.' : 'Please enter your details to sign in.'}
        </p>

        <form onSubmit={onSubmitHandler} className="space-y-4">
          {state === 'Sign Up' && (
            <div className="space-y-1">
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <input
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  className="input-field pl-10"
                  type="text"
                  placeholder="Full Name"
                  required
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                className="input-field pl-10"
                type="email"
                placeholder="Email Address"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                className="input-field pl-10"
                type="password"
                placeholder="Password"
                required
              />
            </div>
            {state === 'Login' && (
              <div className="text-right">
                <span 
                    onClick={() => router.push('/reset-password')}
                    className="text-sm text-indigo-400 hover:text-indigo-300 cursor-pointer"
                >
                  Forgot password?
                </span>
              </div>
            )}
          </div>

          <button className="w-full btn-primary flex items-center justify-center gap-2 group">
            {state}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
        <p className="mt-8 text-center text-zinc-400">
          {state === 'Sign Up' ? (
            <>
              Already have an account?{' '}
              <span 
                onClick={() => setState('Login')} 
                className="text-indigo-400 hover:text-indigo-300 cursor-pointer font-medium"
              >
                Login
              </span>
            </>
          ) : (
            <>
              Don't have an account?{' '}
              <span 
                onClick={() => setState('Sign Up')} 
                className="text-indigo-400 hover:text-indigo-300 cursor-pointer font-medium"
              >
                Sign up
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default LoginPage;