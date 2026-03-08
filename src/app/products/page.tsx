'use client';

import DashboardLayout from '@/components/dashboard-layout';
import { gql } from '@apollo/client/core/index.js';
import { useQuery } from '@apollo/client/react/index.js';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit2, Package, Search, Filter, MoreHorizontal, ArrowUpDown } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const PRODUCTS_QUERY = gql`
  query GetProducts {
    products {
      id
      name
      category
      price
      stock
      sku
    }
  }
`;

export default function ProductsPage() {
    const router = useRouter();
    const { user } = useAuth();
    const { data, loading, error } = useQuery(PRODUCTS_QUERY);
    const [search, setSearch] = useState('');

    const filteredProducts = data?.products.filter((p: any) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return (
        <DashboardLayout title="Inventory">
            <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
                <div className="w-12 h-12 border-4 border-indigo-600/10 border-t-indigo-600 rounded-full animate-spin" />
                <p className="text-slate-400 font-medium animate-pulse text-sm">Loading commodities...</p>
            </div>
        </DashboardLayout>
    );

    return (
        <DashboardLayout title="Inventory">
            <div className="max-w-7xl mx-auto space-y-8 pb-20">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                    <div className="space-y-1">
                        <h1 className="text-4xl font-extrabold tracking-tight">Commodities</h1>
                        <p className="text-slate-500 font-medium">Manage and track your global inventory assets.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search SKU or Name..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="input-field !py-3 !pl-11 !text-sm w-full md:w-80 group-focus:ring-indigo-600/5 group-focus:border-indigo-600"
                            />
                        </div>
                        <button className="btn-secondary !p-3">
                            <Filter className="w-5 h-5 text-slate-500" />
                        </button>
                    </div>
                </div>

                <div className="card overflow-hidden !p-0 border-none shadow-2xl shadow-slate-200/50 dark:shadow-slate-950/50">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                                <tr className="bg-slate-50/50 dark:bg-slate-800/20 border-b border-slate-100 dark:border-slate-800/50">
                                    <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400">
                                        <div className="flex items-center gap-2">
                                            Product Name <ArrowUpDown className="w-3 h-3" />
                                        </div>
                                    </th>
                                    <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400">SKU</th>
                                    <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400">Category</th>
                                    <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400">Price</th>
                                    <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400">Inventory Status</th>
                                    {user?.role === 'MANAGER' && <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 text-right">Actions</th>}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/40">
                                <AnimatePresence mode='popLayout'>
                                    {filteredProducts?.map((product: any, i: number) => (
                                        <motion.tr
                                            key={product.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.98 }}
                                            transition={{ duration: 0.3, delay: i * 0.03 }}
                                            className="group hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all cursor-pointer"
                                        >
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 transition-colors duration-300">
                                                        <Package className="w-6 h-6 text-indigo-600 dark:text-indigo-400 group-hover:text-white transition-colors duration-300" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-slate-900 dark:text-slate-100">{product.name}</p>
                                                        <p className="text-xs text-slate-400 font-medium">Updated 2h ago</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <span className="text-xs font-mono font-bold px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400">
                                                    {product.sku}
                                                </span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{product.category}</span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <span className="text-base font-extrabold text-slate-900 dark:text-slate-100">${product.price.toFixed(2)}</span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-2.5">
                                                    <div className={`w-2 h-2 rounded-full ${product.stock > 30 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' :
                                                        product.stock > 10 ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' :
                                                            'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]'
                                                        }`} />
                                                    <span className={`text-xs font-bold ${product.stock > 30 ? 'text-emerald-600 dark:text-emerald-400' :
                                                        product.stock > 10 ? 'text-amber-600 dark:text-amber-400' :
                                                            'text-rose-600 dark:text-rose-400'
                                                        }`}>
                                                        {product.stock} Units
                                                    </span>
                                                </div>
                                            </td>
                                            {user?.role === 'MANAGER' && (
                                                <td className="px-8 py-5 text-right">
                                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button className="p-2.5 hover:bg-white dark:hover:bg-slate-700 rounded-xl transition-all shadow-sm hover:shadow-md border border-transparent hover:border-slate-200 dark:hover:border-slate-600">
                                                            <Edit2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                                                        </button>
                                                        <button className="p-2.5 hover:bg-white dark:hover:bg-slate-700 rounded-xl transition-all shadow-sm">
                                                            <MoreHorizontal className="w-4 h-4 text-slate-400" />
                                                        </button>
                                                    </div>
                                                </td>
                                            )}
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>

                    {filteredProducts?.length === 0 && (
                        <div className="p-20 text-center flex flex-col items-center">
                            <div className="w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-4">
                                <Search className="w-10 h-10 text-slate-300" />
                            </div>
                            <p className="text-slate-500 font-bold text-lg">No commodities found</p>
                            <p className="text-slate-400 text-sm">Try adjusting your search criteria</p>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
