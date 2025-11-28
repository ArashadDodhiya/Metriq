'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import AdminHeader from '@/components/AdminHeader';
import Editor from '@/components/Editor';

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const postId = params.id as string;
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [products, setProducts] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    coverImage: '',
    category: '',
    content: '',
    products: [] as string[],
  });

  useEffect(() => {
    // Fetch post data
    fetch(`/api/posts/${postId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.post) {
          setFormData({
            title: data.post.title || '',
            summary: data.post.summary || '',
            coverImage: data.post.coverImage || '',
            category: data.post.category || '',
            content: data.post.content || '',
            products: (data.post.products || []).map((p: any) => p._id || p),
          });
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch post:', err);
        setError('Failed to load post');
        setLoading(false);
      });

    // Fetch products
    fetch('/api/products?limit=100')
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []))
      .catch((err) => console.error('Failed to fetch products:', err));
  }, [postId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      const res = await fetch(`/api/posts/${postId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to update post');
        setSaving(false);
        return;
      }

      router.push('/dashboard/posts');
    } catch (err) {
      setError('An error occurred. Please try again.');
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this post?')) {
      return;
    }

    try {
      const res = await fetch(`/api/posts/${postId}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        setError('Failed to delete post');
        return;
      }

      router.push('/dashboard/posts');
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <AdminHeader />
        <main className="dashboard-container">
          <p>Loading...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader />
      <main className="dashboard-container">
        <h1 className="text-3xl font-bold mb-8">Edit Post</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-6 border border-gray-200">
          {error && (
            <div className="form-error">
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Title *
            </label>
            <input
              type="text"
              id="title"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="summary" className="form-label">
              Summary *
            </label>
            <textarea
              id="summary"
              required
              rows={3}
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              className="form-input"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-group">
              <label htmlFor="category" className="form-label">
                Category *
              </label>
              <select
                id="category"
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="form-input"
              >
                <option value="">Select category</option>
                <option value="reviews">Reviews</option>
                <option value="comparisons">Comparisons</option>
                <option value="guides">Guides</option>
                <option value="lists">Lists</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="coverImage" className="form-label">
                Cover Image URL
              </label>
              <input
                type="url"
                id="coverImage"
                value={formData.coverImage}
                onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="products" className="form-label">
              Products
            </label>
            <select
              id="products"
              multiple
              value={formData.products}
              onChange={(e) => {
                const selected = Array.from(e.target.selectedOptions, (option) => option.value);
                setFormData({ ...formData, products: selected });
              }}
              className="form-input"
              size={5}
            >
              {products.map((product) => (
                <option key={product._id} value={product._id}>
                  {product.name} - {product.brand}
                </option>
              ))}
            </select>
            <p className="mt-1 text-sm text-gray-500">Hold Ctrl/Cmd to select multiple</p>
          </div>

          <div>
            <Editor
              label="Content *"
              value={formData.content}
              onChange={(value) => setFormData({ ...formData, content: value })}
            />
            <p className="mt-2 text-sm text-gray-500">
              Use <code>[product:product-id]</code> to embed a product block. Use{' '}
              <code>[affiliate:url:text]</code> to embed an affiliate link.
            </p>
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={handleDelete}
              className="btn btn-outline"
              style={{ borderColor: '#ef4444', color: '#ef4444' }}
            >
              Delete Post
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
                disabled={saving}
                className="btn btn-primary"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}
