'use client';

import DashboardLayout from '@/components/dashboard-layout';
import { useAuth } from '@/hooks/use-auth';
import { motion } from 'framer-motion';
import {
    Package,
    TrendingUp,
    Users,
    AlertCircle,
    ArrowUpRight,
    ArrowDownRight,
    Globe,
    ShoppingCart,
    Database,
    ShieldCheck
} from 'lucide-react';

export default function DashboardPage() {
    const { user } = useAuth();

    const stats = [
        { name: 'Total Commodities', value: '1,284', change: '+12.5%', icon: Package, color: 'bg-indigo-600', trend: 'up' },
        { name: 'Global Outreach', value: '24', change: '+4', icon: Globe, color: 'bg-blue-600', trend: 'up' },
        { name: 'Active Personnel', value: '156', change: '-2%', icon: Users, color: 'bg-purple-600', trend: 'down' },
        { name: 'System Integrity', value: '99.9%', change: 'Stable', icon: ShieldCheck, color: 'bg-emerald-600', trend: 'up' },
    ];

    const recentTransactions = [
        { id: 1, name: 'Premium Coffee Beans', sku: 'CB-RED-01', amount: '+$12,400', date: 'Just now', status: 'Completed' },
        { id: 2, name: 'Assorted Organic Nuts', sku: 'AN-02', amount: '+$4,500', date: '2h ago', status: 'Pending' },
        { id: 3, name: 'Organic Clover Honey', sku: 'OH-03', amount: '+$8,200', date: '5h ago', status: 'Completed' },
    ];

    return (
        <DashboardLayout title="Insights">
            <div className="max-w-7xl mx-auto space-y-10 pb-20">
                <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="space-y-1">
                        <h1 className="text-4xl font-extrabold tracking-tight">Overview</h1>
                        <p className="text-slate-500 font-medium italic">Welcome back, {user?.email?.split('@')[0] || 'User'}</p>
                    </div>
                    <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                        <button className="px-4 py-2 text-xs font-bold rounded-xl bg-slate-100 dark:bg-slate-800">24 Hours</button>
                        <button className="px-4 py-2 text-xs font-bold rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">7 Days</button>
                        <button className="px-4 py-2 text-xs font-bold rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">30 Days</button>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.name}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="premium-card relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                                <stat.icon className="w-24 h-24" />
                            </div>

                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-3 rounded-2xl ${stat.color} text-white shadow-xl shadow-indigo-500/10`}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg ${stat.trend === 'up' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600' :
                                    stat.trend === 'down' ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-600' : 'bg-slate-50 text-slate-400'
                                    }`}>
                                    {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : stat.trend === 'down' ? <ArrowDownRight className="w-3 h-3" /> : null}
                                    {stat.change}
                                </div>
                            </div>

                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.name}</p>
                                <h4 className="text-3xl font-extrabold mt-1 tracking-tight">{stat.value}</h4>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Main Chart/Table area */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="lg:col-span-8 premium-card !p-0 overflow-hidden"
                    >
                        <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <div>
                                <h4 className="font-extrabold text-xl">Recent Liquidity Flow</h4>
                                <p className="text-sm text-slate-400 font-medium">Monitoring real-time commodity movements.</p>
                            </div>
                            <button className="text-indigo-600 dark:text-indigo-400 text-xs font-bold hover:underline">View All</button>
                        </div>
                        <div className="p-0">
                            {recentTransactions.map((tx, idx) => (
                                <div key={tx.id} className={`flex items-center justify-between p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-l-4 ${idx === 0 ? 'border-indigo-600' : 'border-transparent'}`}>
                                    <div className="flex items-center gap-5">
                                        <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                            <Database className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm tracking-tight">{tx.name}</p>
                                            <p className="text-xs text-slate-400 font-medium uppercase">{tx.sku}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-extrabold text-sm">{tx.amount}</p>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase">{tx.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Quick Stats sidebar */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="lg:col-span-4 space-y-6"
                    >
                        <div className="premium-card bg-indigo-600 text-white relative overflow-hidden">
                            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-white/10 blur-[40px] rounded-full" />
                            <h4 className="text-lg font-bold mb-4 relative z-10">Stock Health</h4>
                            <div className="space-y-5 relative z-10">
                                <div className="space-y-1.5">
                                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider opacity-80">
                                        <span>Perishable</span>
                                        <span>85%</span>
                                    </div>
                                    <div className="w-full bg-indigo-900/40 h-2 rounded-full overflow-hidden">
                                        <div className="h-full bg-white rounded-full w-[85%]" />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider opacity-80">
                                        <span>Durable</span>
                                        <span>62%</span>
                                    </div>
                                    <div className="w-full bg-indigo-900/40 h-2 rounded-full overflow-hidden">
                                        <div className="h-full bg-indigo-300 rounded-full w-[62%]" />
                                    </div>
                                </div>
                            </div>
                            <button className="w-full mt-8 py-3 bg-white text-indigo-600 rounded-2xl font-bold text-xs shadow-xl active:scale-95 transition-transform">
                                Optimize Inventory
                            </button>
                        </div>

                        <div className="premium-card">
                            <h4 className="font-bold mb-4 flex items-center gap-2">
                                <AlertCircle className="w-4 h-4 text-amber-500" />
                                Stock Alerts
                            </h4>
                            <div className="p-4 bg-amber-50 dark:bg-amber-500/5 border border-amber-100 dark:border-amber-500/20 rounded-2xl">
                                <p className="text-xs text-amber-700 dark:text-amber-400 font-bold">Low inventory detected for "Organic Honey".</p>
                                <p className="text-[10px] text-amber-600/60 dark:text-amber-400/60 mt-0.5">Recommended replenishment: 50 Units.</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </DashboardLayout>
    );
}
