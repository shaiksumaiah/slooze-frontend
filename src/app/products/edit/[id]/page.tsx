'use client';

import DashboardLayout from '@/components/dashboard-layout';
import { useState, useEffect } from 'react';
import { gql } from '@apollo/client/core/index.js';
import { useMutation, useQuery } from '@apollo/client/react/index.js';
import { useRouter, useParams } from 'next/navigation';
import { ChevronLeft, Save, Sparkles, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const UPDATE_PRODUCT = gql`
  mutation UpdateProduct($id: String!, $name: String, $category: String, $price: Float, $stock: Int, $description: String) {
    updateProduct(id: $id, name: $name, category: $category, price: $price, stock: $stock, description: $description) {
      id
      name
    }
  }
`;

const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      id
      name
      category
      price
      stock
      sku
      description
    }
  }
`;

export default function EditProductPage() {
    const router = useRouter();
    const { id } = useParams();
    const { data, loading: fetching } = useQuery(GET_PRODUCTS);
    const [form, setForm] = useState({
        name: '',
        category: '',
        price: '',
        stock: '',
        sku: '',
        description: '',
    });

    const product = data?.products.find((p: any) => p.id === id);

    useEffect(() => {
        if (product) {
            setForm({
                name: product.name,
                category: product.category,
                price: product.price.toString(),
                stock: product.stock.toString(),
                sku: product.sku,
                description: product.description || '',
            });
        }
    }, [product]);

    const [updateProduct, { loading: updating, error }] = useMutation(UPDATE_PRODUCT, {
        onCompleted: () => router.push('/products'),
        refetchQueries: [{ query: GET_PRODUCTS }],
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateProduct({
            variables: {
                id,
                name: form.name,
                category: form.category,
                price: parseFloat(form.price),
                stock: parseInt(form.stock),
                description: form.description,
            },
        });
    };

    if (fetching) return (
        <DashboardLayout title="Edit Commodity">
            <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
                <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
                <p className="text-slate-400 font-medium italic">Fetching commodity details...</p>
            </div>
        </DashboardLayout>
    );

    return (
        <DashboardLayout title="Edit Commodity">
            <div className="max-w-2xl mx-auto pb-20">
                <Link href="/products" className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors mb-6 group">
                    <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm font-medium">Back to Products</span>
                </Link>

                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="premium-card !p-0 overflow-hidden border-none shadow-2xl"
                >
                    <div className="p-10 border-b border-slate-100 dark:border-slate-800 bg-indigo-600 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-10 opacity-10">
                            <Sparkles className="w-20 h-20" />
                        </div>
                        <h3 className="text-3xl font-black tracking-tight relative z-10">Refine Listing</h3>
                        <p className="text-indigo-100 text-sm mt-1 relative z-10 opacity-80">Update the specifications for {product?.name || 'this commodity'}.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-10 space-y-8 bg-white dark:bg-slate-900/50">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="md:col-span-2">
                                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Product Designation</label>
                                <input
                                    required
                                    className="input-field !py-4"
                                    placeholder="e.g. Premium Arabica Beans"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Commodity Class</label>
                                <input
                                    required
                                    className="input-field !py-4"
                                    placeholder="e.g. Food & Beverage"
                                    value={form.category}
                                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Identification SKU</label>
                                <input
                                    required
                                    readOnly
                                    className="input-field !py-4 opacity-50 cursor-not-allowed bg-slate-50 dark:bg-slate-800"
                                    value={form.sku}
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Valuation ($)</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    required
                                    className="input-field !py-4"
                                    placeholder="0.00"
                                    value={form.price}
                                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Available Liquidity (Stock)</label>
                                <input
                                    type="number"
                                    required
                                    className="input-field !py-4"
                                    placeholder="0"
                                    value={form.stock}
                                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Asset Metadata (Optional)</label>
                                <textarea
                                    className="input-field min-h-[140px] resize-none !py-4"
                                    placeholder="Provide detailed context for this commodity..."
                                    value={form.description}
                                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="p-4 bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/20 rounded-2xl text-rose-600 text-xs font-bold text-center">
                                {error.message}
                            </div>
                        )}

                        <div className="flex justify-end gap-4 pt-8 border-t border-slate-100 dark:border-slate-800">
                            <Link href="/products" className="btn-secondary !py-3 px-8 text-sm">
                                Discard
                            </Link>
                            <button
                                type="submit"
                                disabled={updating}
                                className="btn-primary !py-3 px-10"
                            >
                                {updating ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <>
                                        <Save className="w-4 h-4" />
                                        <span>Apply Changes</span>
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
