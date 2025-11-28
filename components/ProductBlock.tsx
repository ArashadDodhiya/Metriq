import Image from 'next/image';
import Link from 'next/link';

interface ProductBlockProps {
    product: {
        _id: string;
        name: string;
        price: number;
        image?: string;
        affiliateLink?: string;
        description?: string;
    };
}

export default function ProductBlock({ product }: ProductBlockProps) {
    return (
        <div className="product-block">
            {product.image && (
                <div className="product-image-wrapper">
                    <Image
                        src={product.image}
                        alt={product.name}
                        width={120}
                        height={120}
                        className="product-image"
                    />
                </div>
            )}
            <div className="product-info">
                <h3 className="product-title">{product.name}</h3>
                {product.description && (
                    <p className="product-description">{product.description}</p>
                )}
                <div className="product-price">${product.price.toFixed(2)}</div>
                {product.affiliateLink && (
                    <Link href={product.affiliateLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                        Check Price
                    </Link>
                )}
            </div>
        </div>
    );
}
