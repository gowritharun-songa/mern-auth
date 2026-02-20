"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import { Mail, Lock, ShieldCheck, ArrowRight } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const ResetPassword = () => {
    const router = useRouter();
    const { backendUrl } = useAppContext();
    const [email, setEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [isEmailSent, setIsEmailSent] = useState(false);
    const [otp, setOtp] = useState('');
    const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);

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

    const onSubmitEmail = async (e) => {
        try {
            e.preventDefault();
            const {data} = await axios.post(backendUrl + '/api/auth/send-reset-otp', {email});
            if(data.success){
                toast.success(data.message);
                setIsEmailSent(true);
            }else{
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    }

    const onSubmitOtp = async (e) => {
        e.preventDefault();
        const otpArray = inputRefs.current.map(e => e.value);
        setOtp(otpArray.join(''));
        setIsOtpSubmitted(true);
    }

    const onSubmitNewPassword = async (e) => {
        try {
            e.preventDefault();
            const {data} = await axios.post(backendUrl + '/api/auth/reset-password', {email, otp, newPassword});
            if(data.success){
                toast.success(data.message);
                router.push('/login');
            }else{
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    }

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
                {!isEmailSent && (
                    <form onSubmit={onSubmitEmail} className="space-y-6">
                        <h2 className="text-3xl font-bold text-center mb-2 text-white">Reset Password</h2>
                        <p className="text-center text-zinc-400 mb-8">Enter your registered email address.</p>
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
                        <button className="w-full btn-primary flex items-center justify-center gap-2 group">
                            Send Reset Link
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                )}

                {isEmailSent && !isOtpSubmitted && (
                    <form onSubmit={onSubmitOtp} className="space-y-6">
                        <h2 className="text-3xl font-bold text-center mb-2 text-white">Verify OTP</h2>
                        <p className="text-center text-zinc-400 mb-8">Enter the 6-digit code sent to your email.</p>
                        <div className="flex justify-between">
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
                        <button className="w-full btn-primary flex items-center justify-center gap-2 group">
                            Verify OTP
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                )}

                {isOtpSubmitted && (
                    <form onSubmit={onSubmitNewPassword} className="space-y-6">
                        <h2 className="text-3xl font-bold text-center mb-2 text-white">New Password</h2>
                        <p className="text-center text-zinc-400 mb-8">Enter your new password below.</p>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                            <input
                                onChange={(e) => setNewPassword(e.target.value)}
                                value={newPassword}
                                className="input-field pl-10"
                                type="password"
                                placeholder="New Password"
                                required
                            />
                        </div>
                        <button className="w-full btn-primary flex items-center justify-center gap-2 group">
                            Update Password
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default ResetPassword;