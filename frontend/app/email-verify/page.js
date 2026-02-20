"use client";
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import { Mail, ShieldCheck, ArrowRight } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const EmailVerify = () => {
    const router = useRouter();
    const { backendUrl, isLoggedin, userData, getUserData } = useAppContext();
    const inputRefs = React.useRef([]);

    const handleInput = (e, index) => {
        if(e.target.value.length > 0 && index < inputRefs.current.length - 1){
            inputRefs.current[index + 1].focus();
        }
    }

    const handleKeyDown = (e, index) => {
        if(e.key === 'Backspace' && e.target.value === '' && index > 0){
            inputRefs.current[index - 1].focus();
        }
    }

    const handlePaste = (e) => {
        const paste = e.clipboardData.getData('text');
        const pasteArray = paste.split('');
        pasteArray.forEach((char, index) => {
            if(inputRefs.current[index]){
                inputRefs.current[index].value = char;
            }
        });
    }

    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            const otpArray = inputRefs.current.map(e => e.value);
            const otp = otpArray.join('');

            const {data} = await axios.post(backendUrl + '/api/auth/verify-account', {otp});
            if(data.success){
                toast.success(data.message);
                getUserData();
                router.push('/');
            }else{
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    }

    useEffect(() => {
        isLoggedin && userData && userData.isAccountVerified && router.push('/');
    }, [isLoggedin, userData]);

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
                <h2 className="text-3xl font-bold text-center mb-2 text-white">Verify Account</h2>
                <p className="text-center text-zinc-400 mb-8">Enter the 6-digit code sent to your email.</p>

                <form onSubmit={onSubmitHandler} className="space-y-6">
                    <div className="flex justify-between" onPaste={handlePaste}>
                        {Array(6).fill(0).map((_, index) => (
                            <input 
                                key={index}
                                type="text"
                                maxLength="1"
                                required
                                className="w-12 h-12 bg-zinc-900 border border-zinc-800 text-white text-center text-xl rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                ref={e => inputRefs.current[index] = e}
                                onInput={(e) => handleInput(e, index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                            />
                        ))}
                    </div>

                    <button className="w-full btn-primary flex items-center justify-center gap-2 group mt-4">
                        Verify OTP
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EmailVerify;