import { redirect } from 'next/navigation';
import Link from 'next/link';
import AdminHeader from '@/components/AdminHeader';
import connectDB from '@/lib/db';
import Post from '@/models/Post';
import Product from '@/models/Product';
import { cookies } from 'next/headers';

async function getStats() {
  try {
    await connectDB();
    const postCount = await Post.countDocuments();
    const productCount = await Product.countDocuments();
    const recentPosts = await Post.find().sort({ createdAt: -1 }).limit(5).lean();
    return { postCount, productCount, recentPosts: JSON.parse(JSON.stringify(recentPosts)) };
  } catch (error) {
    return { postCount: 0, productCount: 0, recentPosts: [] };
  }
}

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/login');
  }

  const stats = await getStats();

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader />
      <main className="dashboard-container">
        <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="stat-card">
            <div>
              <p className="stat-label">Total Posts</p>
              <p className="stat-value">{stats.postCount}</p>
              <Link href="/dashboard/posts" className="text-sm text-primary hover:underline mt-2 inline-block">
                Manage Posts →
              </Link>
            </div>
            <div className="stat-icon blue">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>

          <div className="stat-card">
            <div>
              <p className="stat-label">Total Products</p>
              <p className="stat-value">{stats.productCount}</p>
              <Link href="/dashboard/products" className="text-sm text-secondary hover:underline mt-2 inline-block">
                Manage Products →
              </Link>
            </div>
            <div className="stat-icon green">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6 mb-8 border border-gray-200">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/dashboard/posts/new" className="action-card">
              <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Create New Post</span>
            </Link>
            <Link href="/dashboard/products/new" className="action-card">
              <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Add New Product</span>
            </Link>
          </div>
        </div>

        {/* Recent Posts */}
        {stats.recentPosts.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
            <h2 className="text-xl font-bold mb-4">Recent Posts</h2>
            <div className="space-y-4">
              {stats.recentPosts.map((post: any) => (
                <Link
                  key={post._id}
                  href={`/dashboard/posts/${post._id}/edit`}
                  className="recent-post-item"
                >
                  <h3 className="font-semibold">{post.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(post.createdAt).toLocaleDateString()} • {post.category}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
