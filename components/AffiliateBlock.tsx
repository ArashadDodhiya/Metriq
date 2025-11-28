import Link from 'next/link';

interface AffiliateBlockProps {
    url: string;
    text: string;
}

export default function AffiliateBlock({ url, text }: AffiliateBlockProps) {
    return (
        <div className="affiliate-block">
            <p className="affiliate-text">{text}</p>
            <Link href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Learn More
            </Link>
        </div>
    );
}
