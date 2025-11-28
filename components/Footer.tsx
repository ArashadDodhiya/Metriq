import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <h3>BiohackingHub</h3>
                    <p>Optimizing health and performance through science and technology.</p>
                </div>
                <div className="footer-links">
                    <h4>Categories</h4>
                    <ul>
                        <li><Link href="/category/reviews">Reviews</Link></li>
                        <li><Link href="/category/guides">Guides</Link></li>
                        <li><Link href="/category/supplements">Supplements</Link></li>
                    </ul>
                </div>
                <div className="footer-links">
                    <h4>Company</h4>
                    <ul>
                        <li><Link href="/about">About Us</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                        <li><Link href="/privacy">Privacy Policy</Link></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Biohacking Hub. All rights reserved.</p>
            </div>
        </footer>
    );
}
