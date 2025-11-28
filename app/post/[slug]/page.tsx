import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductBlock from '@/components/ProductBlock';
import AffiliateBlock from '@/components/AffiliateBlock';
import connectDB from '@/lib/db';
import Post from '@/models/Post';
import { formatDate } from '@/lib/helpers';

interface Product {
  _id: string;
  name: string;
  price: number;
  image?: string;
  affiliateLink?: string;
  description?: string;
  brand?: string;
}

interface PostData {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  coverImage?: string;
  category: string;
  content: string;
  products: Product[];
  author: {
    name: string;
    email: string;
  } | null;
  createdAt: string;
}

async function getPost(slug: string): Promise<PostData | null> {
  try {
    await connectDB();
    const post = await Post.findOne({ slug })
      .populate('author', 'name email')
      .populate('products')
      .lean();

    if (!post) {
      return null;
    }

    return JSON.parse(JSON.stringify(post));
  } catch (error) {
    console.error('Error fetching post:', error);
    return null;
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const content = post.content || '';
  const products = post.products || [];
  const productRegex = /\[product:([^\]]+)\]/g;
  const affiliateRegex = /\[affiliate:([^\]]+):([^\]]+)\]/g;

  let processedContent = content;
  const productMap = new Map(products.map((p) => [p._id.toString(), p]));

  processedContent = processedContent.replace(productRegex, (match: string, productId: string) => {
    const product = productMap.get(productId);
    if (product) {
      return `\n\n<PRODUCT_BLOCK:${productId}>\n\n`;
    }
    return match;
  });

  processedContent = processedContent.replace(affiliateRegex, (match: string, url: string, text: string) => {
    return `\n\n<AFFILIATE_BLOCK:${url}:${text}>\n\n`;
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow section">
        <article className="container">
          {/* Header */}
          <header className="article-header">
            <Link
              href={`/category/${post.category.toLowerCase()}`}
              className="article-category"
            >
              {post.category}
            </Link>

            <h1 className="article-title">
              {post.title}
            </h1>

            <div className="article-meta">
              <span className="font-medium">{post.author?.name || 'Admin'}</span>
              <span>•</span>
              <time>{formatDate(post.createdAt)}</time>
            </div>
          </header>

          {/* Cover Image */}
          {post.coverImage && (
            <div className="article-cover">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="card-image"
                priority
              />
            </div>
          )}

          {/* Content */}
          <div className="article-content">
            {processedContent.split('\n\n').map((section: string, index: number) => {
              const productMatch = section.match(/<PRODUCT_BLOCK:([^>]+)>/);
              if (productMatch) {
                const productId = productMatch[1];
                const product = productMap.get(productId);
                if (product) {
                  return <ProductBlock key={`product-${index}`} product={product} />;
                }
              }

              const affiliateMatch = section.match(/<AFFILIATE_BLOCK:([^:]+):([^>]+)>/);
              if (affiliateMatch) {
                const url = affiliateMatch[1];
                const text = affiliateMatch[2];
                return <AffiliateBlock key={`affiliate-${index}`} url={url} text={text} />;
              }

              if (section.trim()) {
                return (
                  <ReactMarkdown key={index} remarkPlugins={[remarkGfm]}>
                    {section}
                  </ReactMarkdown>
                );
              }

              return null;
            })}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
