import { redirect } from 'next/navigation';
import Link from 'next/link';
import AdminHeader from '@/components/AdminHeader';
import connectDB from '@/lib/db';
import Post from '@/models/Post';
import { cookies } from 'next/headers';

async function getPosts() {
  try {
    await connectDB();
    const posts = await Post.find()
      .populate('author', 'name')
      .sort({ createdAt: -1 })
      .lean();
    return JSON.parse(JSON.stringify(posts));
  } catch (error) {
    return [];
  }
}

export default async function PostsPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/login');
  }

  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader />
      <main className="dashboard-container">
        <div className="dashboard-header">
          <h1 className="text-3xl font-bold">Posts</h1>
          <Link
            href="/dashboard/posts/new"
            className="btn btn-primary"
          >
            + New Post
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center border border-gray-200">
            <p className="text-gray-500 text-lg mb-4">No posts yet.</p>
            <Link
              href="/dashboard/posts/new"
              className="btn btn-primary"
            >
              Create Your First Post
            </Link>
          </div>
        ) : (
          <div className="data-table">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Author</th>
                  <th>Created</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post: any) => (
                  <tr key={post._id}>
                    <td>
                      <div className="font-medium">{post.title}</div>
                      <div className="text-sm text-gray-500">{post.slug}</div>
                    </td>
                    <td>
                      <span className="category-badge">
                        {post.category}
                      </span>
                    </td>
                    <td className="text-gray-500">
                      {post.author ? (post.author as any).name : 'Unknown'}
                    </td>
                    <td className="text-gray-500">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <Link
                        href={`/dashboard/posts/${post._id}/edit`}
                        className="text-primary hover:underline mr-4"
                      >
                        Edit
                      </Link>
                      <Link
                        href={`/post/${post.slug}`}
                        target="_blank"
                        className="hover:underline"
                        style={{ color: 'var(--secondary-color)' }}
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
