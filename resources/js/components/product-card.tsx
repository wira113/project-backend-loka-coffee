import { Product, ProductVariant } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Star } from 'lucide-react';
import { Link } from '@inertiajs/react';

interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
    const primaryImage = product.images?.find((img) => img.is_primary) || product.images?.[0];
    const averageRating = 4.8; // Placeholder - should come from reviews

    return (
        <Card className="group overflow-hidden hover:shadow-lg transition-all h-full flex flex-col">
            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden bg-gray-100">
                {primaryImage ? (
                    <img
                        src={primaryImage.image_url}
                        alt={product.name}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full bg-gray-200 text-gray-400">
                        No Image
                    </div>
                )}

                {/* Badge */}
                {product.is_bestseller && (
                    <Badge className="absolute top-3 right-3 bg-amber-600 hover:bg-amber-700">
                        BESTSELLER
                    </Badge>
                )}

                {/* Availability */}
                {!product.is_available && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="text-white font-semibold">Sold Out</span>
                    </div>
                )}
            </div>

            {/* Content Container */}
            <CardContent className="flex flex-1 flex-col justify-between p-4">
                {/* Category & Title */}
                <div className="mb-3">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        {product.category?.name}
                    </p>
                    <h3 className="mt-1 line-clamp-2 text-lg font-semibold group-hover:text-amber-700 transition-colors">
                        {product.name}
                    </h3>
                </div>

                {/* Rating */}
                <div className="mb-3 flex items-center gap-1">
                    <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                            />
                        ))}
                    </div>
                    <span className="text-xs font-medium text-gray-600">{averageRating}</span>
                </div>

                {/* Divider */}
                <div className="mb-3 h-px bg-gray-200" />

                {/* Price */}
                <div className="mb-4">
                    <p className="text-sm font-medium text-gray-500">Dari</p>
                    <p className="text-2xl font-bold text-amber-700">
                        Rp {parseInt(product.base_price).toLocaleString('id-ID')}
                    </p>
                </div>

                {/* Buttons */}
                <div className="flex gap-2">
                    <Button
                        asChild
                        variant="ghost"
                        className="flex-1 text-amber-700 hover:text-amber-800 hover:bg-amber-50"
                    >
                        <Link href={`/products/${product.slug}`}>Detail</Link>
                    </Button>
                    <Button
                        onClick={() => onAddToCart(product)}
                        disabled={!product.is_available}
                        className="flex-1 bg-amber-700 hover:bg-amber-800 text-white"
                    >
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Cart
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
