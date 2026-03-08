'use client';

import { useState } from 'react';
import { gql } from '@apollo/client/core/index.js';
import { useMutation } from '@apollo/client/react/index.js';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Loader2, ArrowRight, ShieldCheck, Sun, Moon } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';

const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      access_token
      user {
        id
        email
        role
      }
    }
  }
`;

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const router = useRouter();
    const [loginMutation, { loading, error }] = useMutation(LOGIN_MUTATION);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const { data } = await loginMutation({ variables: { email, password } });
            login(data.login.user, data.login.access_token);
            router.push('/');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#fdfdfd] dark:bg-[#020617] relative overflow-hidden">
            {/* Dynamic Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-20 dark:opacity-30 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500 blur-[120px] rounded-full" />
            </div>

            <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-slate-900/50 rounded-[40px] shadow-2xl border border-slate-200 dark:border-slate-800/50 overflow-hidden relative z-10 backdrop-blur-xl">

                {/* Left Side: Brand/Marketing */}
                <div className="hidden lg:flex flex-col justify-between p-12 bg-indigo-600 text-white relative">
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none" />

                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <span className="font-black text-2xl tracking-tighter">SLOOZE</span>
                    </div>

                    <div className="space-y-6">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl font-black leading-[1.1] tracking-tight"
                        >
                            The New Era of <span className="text-indigo-200">Commodity</span> Logistics.
                        </motion.h2>
                        <p className="text-indigo-100 text-lg font-medium opacity-80">
                            Streamline your global trade workflow with our end-to-end intelligent management system.
                        </p>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-indigo-200">
                        <span>Efficiency</span>
                        <span className="w-1 h-1 bg-white/30 rounded-full" />
                        <span>Security</span>
                        <span className="w-1 h-1 bg-white/30 rounded-full" />
                        <span>Insights</span>
                    </div>
                </div>

                {/* Right Side: Login Form */}
                <div className="p-8 lg:p-16 flex flex-col justify-center">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h1 className="text-3xl font-black tracking-tighter">Sign In</h1>
                            <p className="text-slate-500 font-medium">Access your enterprise dashboard</p>
                        </div>
                        <ThemeToggle />
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1">Corporate Email</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input-field !pl-12"
                                    placeholder="name@company.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Secret Key</label>
                                <a href="#" className="text-[10px] font-bold text-indigo-600 hover:text-indigo-500 transition-colors uppercase tracking-widest">Forgot?</a>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input-field !pl-12"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full !py-4 !text-base group"
                        >
                            {loading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    Enter Dashboard
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="p-4 bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/20 rounded-2xl text-rose-600 text-xs font-bold text-center"
                            >
                                Identification failure. Please verify your credentials.
                            </motion.div>
                        )}
                    </form>

                    <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-800" />
                            ))}
                            <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 bg-indigo-600 text-[10px] flex items-center justify-center font-bold text-white">+12</div>
                        </div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Trusted by 2,000+ traders worldwide</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
