import Link from 'next/link';

export default function AdminHeader() {
    return (
        <header className="navbar">
            <div className="container navbar-content">
                <Link href="/dashboard" className="logo">
                    Admin<span className="text-primary">Panel</span>
                </Link>
                <div className="nav-links">
                    <Link href="/dashboard" className="nav-link">Overview</Link>
                    <Link href="/dashboard/posts" className="nav-link">Posts</Link>
                    <Link href="/dashboard/products" className="nav-link">Products</Link>
                    <Link href="/" className="nav-link" target="_blank">View Site</Link>
                </div>
            </div>
        </header>
    );
}
