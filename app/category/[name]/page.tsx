import { notFound } from 'next/navigation';
import PostCard from '@/components/PostCard';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import connectDB from '@/lib/db';
import Post from '@/models/Post';

async function getPostsByCategory(category: string) {
  try {
    await connectDB();
    const posts = await Post.find({ category: { $regex: new RegExp(`^${category}$`, 'i') } })
      .populate('author', 'name')
      .sort({ createdAt: -1 })
      .lean();

    return JSON.parse(JSON.stringify(posts));
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const posts = await getPostsByCategory(name);

  const categoryName = name.charAt(0).toUpperCase() + name.slice(1);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        <section className="page-header">
          <div className="container">
            <h1 className="page-title">
              {categoryName}
            </h1>
            <p className="page-subtitle">
              Explore our latest {categoryName.toLowerCase()}
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            {posts.length === 0 ? (
              <div className="text-center py-12 border rounded-lg">
                <p className="text-secondary">No posts found in this category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {posts.map((post: any) => (
                  <PostCard key={post._id} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
