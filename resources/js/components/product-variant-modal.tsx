import { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Product, ProductVariant } from '@/types';
import { Plus, Minus, X } from 'lucide-react';

interface ProductVariantModalProps {
    open: boolean;
    product: Product | null;
    onClose: () => void;
    onAddToCart: (product: Product, variant: ProductVariant | null, quantity: number) => void;
}

export default function ProductVariantModal({
    open,
    product,
    onClose,
    onAddToCart,
}: ProductVariantModalProps) {
    const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        if (product) {
            onAddToCart(product, selectedVariant, quantity);
            setQuantity(1);
            setSelectedVariant(null);
            onClose();
        }
    };

    if (!product) return null;

    // Calculate final price
    const variantPrice = selectedVariant ? parseFloat(selectedVariant.price_adjustment) : 0;
    const basePrice = parseFloat(product.base_price);
    const finalPrice = basePrice + variantPrice;

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle>Pilih Varian</DialogTitle>
                    <DialogDescription>{product.name}</DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                    {/* Product Image */}
                    {product.images && product.images.length > 0 && (
                        <div className="flex justify-center">
                            <img
                                src={product.images[0].image_url}
                                alt={product.name}
                                className="h-40 w-40 rounded-lg object-cover"
                            />
                        </div>
                    )}

                    {/* Variant Selection */}
                    {product.variants && product.variants.length > 0 ? (
                        <div className="space-y-3">
                            <Label className="text-base font-semibold">Pilih Ukuran</Label>
                            <div className="grid grid-cols-2 gap-2">
                                {product.variants.map((variant) => {
                                    const price = basePrice + parseFloat(variant.price_adjustment);
                                    const isSelected = selectedVariant?.id === variant.id;
                                    return (
                                        <button
                                            key={variant.id}
                                            onClick={() => setSelectedVariant(variant)}
                                            className={`rounded-lg border-2 p-4 text-center transition-all ${
                                                isSelected
                                                    ? 'border-amber-700 bg-amber-50'
                                                    : 'border-gray-200 hover:border-amber-300'
                                            }`}
                                        >
                                            <div className="font-semibold text-gray-900">
                                                {variant.name}
                                            </div>
                                            <div className="mt-1 text-sm font-bold text-amber-700">
                                                Rp {price.toLocaleString('id-ID')}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-lg bg-amber-50 p-4 text-center">
                            <p className="text-sm font-medium">Harga: <span className="text-2xl font-bold text-amber-700">Rp {basePrice.toLocaleString('id-ID')}</span></p>
                        </div>
                    )}

                    {/* Quantity Selector */}
                    <div className="space-y-3">
                        <Label className="text-base font-semibold">Jumlah</Label>
                        <div className="flex items-center justify-center gap-4">
                            <Button
                                variant="outline"
                                size="icon"
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                disabled={quantity <= 1}
                                className="h-10 w-10"
                            >
                                <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-16 text-center text-2xl font-bold">
                                {quantity}
                            </span>
                            <Button
                                variant="outline"
                                size="icon"
                                onClick={() => setQuantity(quantity + 1)}
                                className="h-10 w-10"
                            >
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    {/* Total Price */}
                    <div className="rounded-lg bg-amber-50 p-4">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Total:</span>
                            <span className="text-2xl font-bold text-amber-700">
                                Rp {(finalPrice * quantity).toLocaleString('id-ID')}
                            </span>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 pt-4">
                        <Button
                            variant="outline"
                            onClick={onClose}
                            className="flex-1"
                        >
                            Batal
                        </Button>
                        <Button
                            onClick={handleAddToCart}
                            disabled={
                                product.variants && product.variants.length > 0
                                    ? !selectedVariant
                                    : false
                            }
                            className="flex-1 bg-amber-700 hover:bg-amber-800 text-white font-semibold"
                        >
                            + Keranjang
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
