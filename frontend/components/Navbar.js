"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import { LogOut, User, ShieldCheck } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const Navbar = () => {
  const router = useRouter();
  const { userData, backendUrl, setIsLoggedin, setUserData, isLoggedin } = useAppContext();

  const logout = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(`${backendUrl}/api/auth/logout`);
      if (data.success) {
        setIsLoggedin(false);
        setUserData(null);
        toast.success(data.message);
        router.push('/');
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const sendVerificationOtp = async () => {
    try {
        axios.defaults.withCredentials = true;
        const {data} = await axios.post(backendUrl + '/api/auth/send-verify-opt');
        if(data.success){
            router.push('/email-verify');
            toast.success(data.message);
        }else{
            toast.error(data.message);
        }
    } catch (error) {
        toast.error(error.message);
    }
  }

  return (
    <nav className="w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0">
      <div 
        onClick={() => router.push('/')} 
        className="text-2xl font-bold cursor-pointer flex items-center gap-2"
      >
        <ShieldCheck className="w-8 h-8 text-indigo-500" />
        <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
          AuthApp
        </span>
      </div>

      {userData ? (
        <div className="group relative flex items-center justify-center w-10 h-10 rounded-full bg-indigo-600 text-white cursor-pointer">
          {userData.name[0].toUpperCase()}
          <div className="absolute hidden group-hover:block top-full right-0 pt-2 z-10">
            <ul className="list-none m-0 p-2 bg-zinc-900 border border-zinc-800 rounded-md text-sm w-48 shadow-xl">
              {!userData.isAccountVerified && (
                <li 
                  onClick={sendVerificationOtp}
                  className="px-4 py-2 hover:bg-zinc-800 cursor-pointer text-zinc-300 transition-colors"
                >
                  Verify Email
                </li>
              )}
              <li 
                onClick={logout}
                className="px-4 py-2 hover:bg-zinc-800 cursor-pointer text-red-400 flex items-center gap-2 transition-colors"
              >
                <LogOut className="w-4 h-4" /> Logout
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <button
          onClick={() => router.push('/login')}
          className="flex items-center gap-2 border border-zinc-700 px-6 py-2 rounded-full text-zinc-300 hover:bg-zinc-900 transition-all"
        >
          Login <User className="w-4 h-4" />
        </button>
      )}
    </nav>
  );
};

export default Navbar;