"use client";
import React from 'react';
import Navbar from '@/components/Navbar';
import { ShieldCheck, ArrowRight, Zap, Lock, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

export default function Home() {
  const router = useRouter();
  const { userData } = useAppContext();

  return (
    <main className="min-h-screen bg-zinc-950 text-white selection:bg-indigo-500/30">
      <Navbar />
      
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center pt-32 pb-20 px-6 text-center">
        
        <h1 className="text-5xl sm:text-7xl font-bold mb-6 tracking-tight">
          Authentication<br />
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Digital Identity
          </span>
        </h1>
        
        <p className="text-zinc-400 text-lg sm:text-xl max-w-2xl mb-10 leading-relaxed text-center flex flez-wrap items-center justify-center gap-3">
          {userData
            ? `Welcome back, ${userData.name}! Your account is currently ${userData.isAccountVerified ? 'verified' : 'not verified'}.`
            : "Welcome Guest please Login to save your account."
          }
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {!userData && (
            <button
              onClick={() => router.push('/login')}
              className="btn-primary px-8 py-3 text-lg flex items-center gap-2 group"
            >
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
      </div>
    </main>
  );
}