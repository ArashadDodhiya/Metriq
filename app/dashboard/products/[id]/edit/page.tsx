'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminHeader from '@/components/AdminHeader';

interface AffiliateLink {
    network: string;
    url: string;
}

interface ProductData {
    name: string;
    brand: string;
    specs: Record<string, string>;
    affiliateLinks: AffiliateLink[];
}

export default function EditProductPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState('');
    const [deleteConfirm, setDeleteConfirm] = useState(false);
    const [formData, setFormData] = useState<ProductData>({
        name: '',
        brand: '',
        specs: {},
        affiliateLinks: [],
    });
    const [specKey, setSpecKey] = useState('');
    const [specValue, setSpecValue] = useState('');

    useEffect(() => {
        fetchProduct();
    }, []);

    const fetchProduct = async () => {
        try {
            const res = await fetch(`/api/products/${params.id}`);
            const data = await res.json();

            if (!res.ok) {
                setError(data.error || 'Failed to fetch product');
                setFetching(false);
                return;
            }

            setFormData({
                name: data.product.name,
                brand: data.product.brand,
                specs: data.product.specs || {},
                affiliateLinks: data.product.affiliateLinks || [],
            });
            setFetching(false);
        } catch (err) {
            setError('An error occurred while fetching the product.');
            setFetching(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch(`/api/products/${params.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || 'Failed to update product');
                setLoading(false);
                return;
            }

            router.push('/dashboard/products');
        } catch (err) {
            setError('An error occurred. Please try again.');
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!deleteConfirm) {
            setDeleteConfirm(true);
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`/api/products/${params.id}`, {
                method: 'DELETE',
            });

            if (!res.ok) {
                const data = await res.json();
                setError(data.error || 'Failed to delete product');
                setLoading(false);
                setDeleteConfirm(false);
                return;
            }

            router.push('/dashboard/products');
        } catch (err) {
            setError('An error occurred. Please try again.');
            setLoading(false);
            setDeleteConfirm(false);
        }
    };

    const addSpec = () => {
        if (specKey && specValue) {
            setFormData({
                ...formData,
                specs: { ...formData.specs, [specKey]: specValue },
            });
            setSpecKey('');
            setSpecValue('');
        }
    };

    const removeSpec = (key: string) => {
        const newSpecs = { ...formData.specs };
        delete newSpecs[key];
        setFormData({ ...formData, specs: newSpecs });
    };

    const addAffiliateLink = () => {
        setFormData({
            ...formData,
            affiliateLinks: [...formData.affiliateLinks, { network: '', url: '' }],
        });
    };

    const updateAffiliateLink = (index: number, field: 'network' | 'url', value: string) => {
        const newLinks = [...formData.affiliateLinks];
        newLinks[index] = { ...newLinks[index], [field]: value };
        setFormData({ ...formData, affiliateLinks: newLinks });
    };

    const removeAffiliateLink = (index: number) => {
        setFormData({
            ...formData,
            affiliateLinks: formData.affiliateLinks.filter((_, i) => i !== index),
        });
    };

    if (fetching) {
        return (
            <div className="min-h-screen bg-gray-50">
                <AdminHeader />
                <main className="dashboard-container">
                    <div className="bg-white rounded-lg shadow p-12 text-center border border-gray-200">
                        <p className="text-gray-500 text-lg">Loading product...</p>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <AdminHeader />
            <main className="dashboard-container">
                <h1 className="text-3xl font-bold mb-8">Edit Product</h1>

                <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-6 border border-gray-200">
                    {error && (
                        <div className="form-error">
                            {error}
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="name" className="form-label">
                            Product Name *
                        </label>
                        <input
                            type="text"
                            id="name"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="form-input"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="brand" className="form-label">
                            Brand *
                        </label>
                        <input
                            type="text"
                            id="brand"
                            required
                            value={formData.brand}
                            onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                            className="form-input"
                        />
                    </div>

                    <div>
                        <label className="form-label">Specifications</label>
                        <div className="flex gap-2 mb-2">
                            <input
                                type="text"
                                placeholder="Spec name"
                                value={specKey}
                                onChange={(e) => setSpecKey(e.target.value)}
                                className="form-input flex-1"
                            />
                            <input
                                type="text"
                                placeholder="Spec value"
                                value={specValue}
                                onChange={(e) => setSpecValue(e.target.value)}
                                className="form-input flex-1"
                            />
                            <button
                                type="button"
                                onClick={addSpec}
                                className="btn btn-outline"
                            >
                                Add
                            </button>
                        </div>
                        {Object.keys(formData.specs).length > 0 && (
                            <div className="space-y-2">
                                {Object.entries(formData.specs).map(([key, value]) => (
                                    <div key={key} className="flex items-center justify-between bg-gray-50 p-2 rounded border border-gray-200">
                                        <span className="text-sm">
                                            <strong>{key}:</strong> {value}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => removeSpec(key)}
                                            className="text-sm"
                                            style={{ color: '#ef4444' }}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="form-label">Affiliate Links</label>
                            <button
                                type="button"
                                onClick={addAffiliateLink}
                                className="text-sm"
                                style={{ color: 'var(--secondary-color)' }}
                            >
                                + Add Link
                            </button>
                        </div>
                        {formData.affiliateLinks.map((link, index) => (
                            <div key={index} className="flex gap-2 mb-2">
                                <input
                                    type="text"
                                    placeholder="Network (e.g., Amazon)"
                                    value={link.network}
                                    onChange={(e) => updateAffiliateLink(index, 'network', e.target.value)}
                                    className="form-input flex-1"
                                />
                                <input
                                    type="url"
                                    placeholder="URL"
                                    value={link.url}
                                    onChange={(e) => updateAffiliateLink(index, 'url', e.target.value)}
                                    className="form-input flex-1"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeAffiliateLink(index)}
                                    className="btn btn-outline"
                                    style={{ borderColor: '#ef4444', color: '#ef4444' }}
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-between gap-4 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={loading}
                            className="btn btn-outline"
                            style={{
                                borderColor: deleteConfirm ? '#ef4444' : '#d1d5db',
                                color: deleteConfirm ? '#ef4444' : '#6b7280',
                                backgroundColor: deleteConfirm ? '#fee2e2' : 'transparent'
                            }}
                        >
                            {deleteConfirm ? 'Click Again to Confirm Delete' : 'Delete Product'}
                        </button>

                        <div className="flex gap-4">
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="btn btn-outline"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn btn-primary"
                                style={{ backgroundColor: 'var(--secondary-color)' }}
                            >
                                {loading ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
}
