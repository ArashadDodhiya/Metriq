import Link from 'next/link';
import Image from 'next/image';

interface PostCardProps {
    post: {
        _id: string;
        title: string;
        excerpt: string;
        coverImage?: string;
        author?: {
            name: string;
        };
        category: string;
        slug: string; // Assuming slug exists, otherwise use _id
        createdAt: string;
    };
}

export default function PostCard({ post }: PostCardProps) {
    return (
        <article className="post-card">
            <div className="card-image-wrapper">
                {post.coverImage ? (
                    <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        className="card-image"
                    />
                ) : (
                    <div className="card-image-placeholder"></div>
                )}
                <span className="card-category">{post.category}</span>
            </div>
            <div className="card-content">
                <h3 className="card-title">
                    <Link href={`/post/${post.slug || post._id}`}>
                        {post.title}
                    </Link>
                </h3>
                <p className="card-excerpt">{post.excerpt}</p>
                <div className="card-meta">
                    <span className="card-author">By {post.author?.name || 'Unknown'}</span>
                    <span className="card-date">{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
            </div>
        </article>
    );
}
