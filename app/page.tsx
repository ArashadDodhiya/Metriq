import Link from 'next/link';
import PostCard from '@/components/PostCard';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import connectDB from '@/lib/db';
import Post from '@/models/Post';

async function getLatestPosts() {
    try {
        await connectDB();
        const posts = await Post.find()
            .populate('author', 'name')
            .sort({ createdAt: -1 })
            .limit(9)
            .lean();

        return JSON.parse(JSON.stringify(posts));
    } catch (error) {
        console.error('Error fetching posts:', error);
        return [];
    }
}

async function getCategories() {
    try {
        await connectDB();
        const categories = await Post.distinct('category');
        return categories;
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
}

export default async function Home() {
    const posts = await getLatestPosts();
    const categories = await getCategories();

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />

            <main className="flex-grow">
                {/* Hero Section */}
                <section className="hero-section">
                    <div className="container">
                        <h1 className="hero-title">
                            Welcome to Biohacking Hub
                        </h1>
                        <p className="hero-subtitle">
                            Discover the latest tools, techniques, and strategies to optimize your health and performance.
                        </p>
                        <div className="hero-actions">
                            <Link href="/category/guides" className="btn btn-primary">
                                Start Here
                            </Link>
                            <Link href="/category/reviews" className="btn btn-outline">
                                Read Reviews
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Categories */}
                {categories.length > 0 && (
                    <section className="section bg-white">
                        <div className="container">
                            <h2 className="text-center mb-8">Browse Categories</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {categories.map((category: string) => (
                                    <Link
                                        key={category}
                                        href={`/category/${category.toLowerCase()}`}
                                        className="category-card"
                                    >
                                        <h3 className="category-title">{category}</h3>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Latest Posts */}
                <section className="section">
                    <div className="container">
                        <h2 className="text-center mb-8">Latest Articles</h2>
                        {posts.length === 0 ? (
                            <div className="text-center py-12 border rounded-lg">
                                <p className="text-secondary">No posts found.</p>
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
