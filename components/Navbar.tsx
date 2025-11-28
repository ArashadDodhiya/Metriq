import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <Link href="/" className="logo">
                    Biohacking<span className="text-primary">Hub</span>
                </Link>
                <div className="nav-links">
                    <Link href="/category/reviews" className="nav-link">Reviews</Link>
                    <Link href="/category/guides" className="nav-link">Guides</Link>
                    <Link href="/login" className="btn btn-outline btn-sm">Login</Link>
                </div>
            </div>
        </nav>
    );
}
