'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter, usePathname } from 'next/navigation';
import { ThemeToggle } from './theme-toggle';
import {
    LayoutDashboard,
    Package,
    LogOut,
    Menu,
    X,
    ChevronRight,
    Bell,
    User,
    ShieldCheck,
    Search,
    Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DashboardLayout({ children, title }: { children: React.ReactNode; title: string }) {
    const { user, logout } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems = [
        { name: 'Insights', icon: LayoutDashboard, path: '/dashboard', roles: ['MANAGER'] },
        { name: 'Inventory', icon: Package, path: '/products', roles: ['MANAGER', 'STORE_KEEPER'] },
    ].filter(item => item.roles.includes(user?.role || ''));

    return (
        <div className="min-h-screen bg-[#fdfdfd] dark:bg-[#020617] text-slate-900 dark:text-slate-100 flex transition-colors duration-500">

            {/* Sidebar */}
            <AnimatePresence mode="wait">
                {isSidebarOpen && (
                    <motion.aside
                        initial={{ x: -300, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -300, opacity: 0 }}
                        className="fixed inset-y-0 left-0 w-72 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800/60 z-50 flex flex-col shadow-2xl shadow-indigo-500/5"
                    >
                        <div className="p-8 border-b border-slate-50 dark:border-slate-800/50 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-indigo-600 rounded-[14px] flex items-center justify-center shadow-lg shadow-indigo-600/20">
                                    <ShieldCheck className="w-6 h-6 text-white" />
                                </div>
                                <span className="font-black text-xl tracking-tighter">SLOOZE</span>
                            </div>
                            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <nav className="flex-1 p-6 space-y-2">
                            <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Core Modules</p>
                            {menuItems.map((item) => (
                                <button
                                    key={item.path}
                                    onClick={() => router.push(item.path)}
                                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 group ${pathname === item.path
                                        ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20'
                                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-indigo-600 dark:hover:text-indigo-400'
                                        }`}
                                >
                                    <div className="flex items-center gap-3.5">
                                        <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${pathname === item.path ? 'text-white' : ''}`} />
                                        <span className="font-bold tracking-tight text-sm">{item.name}</span>
                                    </div>
                                    {pathname === item.path && <motion.div layoutId="nav-dot" className="w-1.5 h-1.5 bg-white rounded-full" />}
                                </button>
                            ))}

                            <div className="pt-8">
                                <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Operations</p>
                                <button className="w-full flex items-center gap-3.5 px-4 py-3.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-bold text-sm group">
                                    <Settings className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                                    <span>System Config</span>
                                </button>
                            </div>
                        </nav>

                        <div className="p-6 border-t border-slate-50 dark:border-slate-800/50">
                            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 gap-3 flex items-center">
                                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-black text-indigo-600">
                                    {user?.email?.[0]?.toUpperCase() || 'U'}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-black truncate">{user?.email?.split('@')[0] || 'User'}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">{user?.role?.replace('_', ' ') || 'GUEST'}</p>
                                </div>
                                <button onClick={logout} className="p-2 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl text-slate-300 hover:text-rose-600 transition-all active:scale-90">
                                    <LogOut className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <main className={`flex-1 transition-all duration-500 min-h-screen ${isSidebarOpen ? 'lg:pl-72' : ''}`}>

                {/* Navbar */}
                <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/50 py-3 px-8 shadow-sm' : 'bg-transparent py-5 px-8 lg:px-12'}`}>
                    <div className="max-w-7xl mx-auto flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                                className="p-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm hover:shadow-lg transition-all active:scale-95"
                            >
                                {isSidebarOpen ? <Menu className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                            </button>
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{title}</span>
                                <span className="text-sm font-black hidden sm:block">Real-time Terminal</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="hidden md:flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700">
                                <Search className="w-4 h-4 text-slate-400" />
                                <input type="text" placeholder="Global search..." className="bg-transparent border-none outline-none text-xs font-medium w-40" />
                                <span className="text-[10px] font-bold text-slate-300 border border-slate-200 dark:border-slate-600 px-1.5 py-0.5 rounded-lg">⌘K</span>
                            </div>
                            <button className="p-2.5 relative hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors">
                                <Bell className="w-5 h-5 text-slate-500" />
                                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 border-2 border-white dark:border-slate-900 rounded-full" />
                            </button>
                            <div className="w-px h-6 bg-slate-200 dark:bg-slate-800 mx-1" />
                            <ThemeToggle />
                        </div>
                    </div>
                </header>

                <section className={`px-8 lg:px-12 pt-8 max-w-7xl mx-auto transition-opacity duration-700 ${scrolled ? 'opacity-100' : 'opacity-100'}`}>
                    {children}
                </section>
            </main>
        </div>
    );
}
