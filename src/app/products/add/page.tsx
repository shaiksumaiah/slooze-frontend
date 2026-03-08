'use client';

import DashboardLayout from '@/components/dashboard-layout';
import { useState } from 'react';
import { gql } from '@apollo/client/core/index.js';
import { useMutation } from '@apollo/client/react/index.js';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Save, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const CREATE_PRODUCT = gql`
  mutation CreateProduct($name: String!, $category: String!, $price: Float!, $stock: Int!, $sku: String!, $description: String) {
    createProduct(name: $name, category: $category, price: $price, stock: $stock, sku: $sku, description: $description) {
      id
      name
    }
  }
`;

export default function AddProductPage() {
    const router = useRouter();
    const [form, setForm] = useState({
        name: '',
        category: '',
        price: '',
        stock: '',
        sku: '',
        description: '',
    });

    const [createProduct, { loading, error }] = useMutation(CREATE_PRODUCT, {
        onCompleted: () => router.push('/products'),
        refetchQueries: ['GetProducts'],
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createProduct({
            variables: {
                ...form,
                price: parseFloat(form.price),
                stock: parseInt(form.stock),
            },
        });
    };

    return (
        <DashboardLayout>
            <div className="max-w-2xl mx-auto">
                <Link href="/products" className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors mb-6 group">
                    <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm font-medium">Back to Products</span>
                </Link>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="card overflow-hidden"
                >
                    <div className="p-8 border-b border-slate-100 dark:border-slate-800 bg-indigo-600/5 dark:bg-indigo-600/10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8">
                            <Sparkles className="w-12 h-12 text-indigo-500/20" />
                        </div>
                        <h3 className="text-2xl font-bold relative z-10">New Commodity</h3>
                        <p className="text-slate-500 text-sm mt-1 relative z-10">Expand your inventory with a new product listing.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold mb-2 ml-1">Product Name</label>
                                <input
                                    required
                                    className="input-field"
                                    placeholder="e.g. Premium Arabica Beans"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2 ml-1">Category</label>
                                <input
                                    required
                                    className="input-field"
                                    placeholder="e.g. Food & Beverage"
                                    value={form.category}
                                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2 ml-1">SKU</label>
                                <input
                                    required
                                    className="input-field"
                                    placeholder="SLZ-2024-001"
                                    value={form.sku}
                                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2 ml-1">Price ($)</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    required
                                    className="input-field"
                                    placeholder="0.00"
                                    value={form.price}
                                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2 ml-1">Stock Level</label>
                                <input
                                    type="number"
                                    required
                                    className="input-field"
                                    placeholder="0"
                                    value={form.stock}
                                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold mb-2 ml-1">Description (Optional)</label>
                                <textarea
                                    className="input-field min-h-[120px] resize-none"
                                    placeholder="Tell us more about this commodity..."
                                    value={form.description}
                                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                                />
                            </div>
                        </div>

                        {error && <p className="text-red-500 text-xs">{error.message}</p>}

                        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                            <Link href="/products" className="px-6 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm font-medium">
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary py-2.5 px-8 flex items-center gap-2"
                            >
                                {loading ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <>
                                        <Save className="w-4 h-4" />
                                        <span>Save Product</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </DashboardLayout>
    );
}
