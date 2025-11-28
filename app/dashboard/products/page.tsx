import { redirect } from 'next/navigation';
import Link from 'next/link';
import AdminHeader from '@/components/AdminHeader';
import connectDB from '@/lib/db';
import Product from '@/models/Product';
import { cookies } from 'next/headers';

async function getProducts() {
  try {
    await connectDB();
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(products));
  } catch (error) {
    return [];
  }
}

export default async function ProductsPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/login');
  }

  const products = await getProducts();

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader />
      <main className="dashboard-container">
        <div className="dashboard-header">
          <h1 className="text-3xl font-bold">Products</h1>
          <Link
            href="/dashboard/products/new"
            className="btn btn-primary"
            style={{ backgroundColor: 'var(--secondary-color)' }}
          >
            + New Product
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center border border-gray-200">
            <p className="text-gray-500 text-lg mb-4">No products yet.</p>
            <Link
              href="/dashboard/products/new"
              className="btn btn-primary"
              style={{ backgroundColor: 'var(--secondary-color)' }}
            >
              Add Your First Product
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((product: any) => (
              <div key={product._id} className="bg-white rounded-lg shadow p-6 border border-gray-200">
                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.brand}</p>
                {product.affiliateLinks && product.affiliateLinks.length > 0 && (
                  <p className="text-sm text-gray-500 mb-4">
                    {product.affiliateLinks.length} affiliate link(s)
                  </p>
                )}
                <div className="flex gap-2">
                  <Link
                    href={`/dashboard/products/${product._id}/edit`}
                    className="btn btn-primary flex-1 text-center"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
