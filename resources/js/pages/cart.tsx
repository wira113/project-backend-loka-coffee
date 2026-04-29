import { Head, Link } from '@inertiajs/react';
import { useCart } from '@/stores/cart';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Minus, Trash2, ArrowLeft } from 'lucide-react';

export default function CartPage() {
    const items = useCart((state) => state.getCartItems());
    const updateQuantity = useCart((state) => state.updateQuantity);
    const removeItem = useCart((state) => state.removeItem);
    const clearCart = useCart((state) => state.clearCart);
    const totalPrice = useCart((state) => state.getTotalPrice());
    const totalItems = useCart((state) => state.getTotalItems());

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-background">
                <Head title="Cart" />

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold mb-4">Keranjang Kosong</h1>
                        <p className="text-muted-foreground mb-8">
                            Belum ada produk di keranjang Anda. Mari berbelanja sekarang!
                        </p>
                        <Button asChild className="bg-amber-700 hover:bg-amber-800">
                            <Link href="/products">Lanjut Belanja</Link>
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Head title="Cart" />

            {/* Header */}
            <div className="border-b py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" asChild className="-ml-4">
                            <Link href="/products">
                                <ArrowLeft className="mr-2 h-4 w-4" /> Lanjut Belanja
                            </Link>
                        </Button>
                        <h1 className="text-3xl font-bold">Keranjang Belanja</h1>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* Items List */}
                    <div className="lg:col-span-2 space-y-4">
                        {items.map((item) => (
                            <Card key={item.id} className="overflow-hidden">
                                <CardContent className="p-4">
                                    <div className="flex gap-4">
                                        {/* Product Image */}
                                        {item.productImage && (
                                            <div className="flex-shrink-0">
                                                <img
                                                    src={item.productImage}
                                                    alt={item.productName}
                                                    className="h-24 w-24 rounded-lg object-cover"
                                                />
                                            </div>
                                        )}

                                        {/* Product Info */}
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-semibold text-lg">
                                                {item.productName}
                                            </h3>
                                            {item.variantName && (
                                                <p className="text-sm text-muted-foreground">
                                                    Ukuran: {item.variantName}
                                                </p>
                                            )}
                                            <div className="mt-2 flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm text-muted-foreground">
                                                        Rp{' '}
                                                        {(item.basePrice + item.variantPrice).toLocaleString(
                                                            'id-ID',
                                                        )}
                                                        /item
                                                    </p>
                                                    <p className="text-lg font-bold text-amber-700">
                                                        Rp {item.totalPrice.toLocaleString('id-ID')}
                                                    </p>
                                                </div>

                                                {/* Quantity Control */}
                                                <div className="flex items-center gap-2">
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        onClick={() =>
                                                            updateQuantity(item.id, item.quantity - 1)
                                                        }
                                                        className="h-8 w-8"
                                                    >
                                                        <Minus className="h-3 w-3" />
                                                    </Button>
                                                    <span className="w-8 text-center font-semibold">
                                                        {item.quantity}
                                                    </span>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        onClick={() =>
                                                            updateQuantity(item.id, item.quantity + 1)
                                                        }
                                                        className="h-8 w-8"
                                                    >
                                                        <Plus className="h-3 w-3" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => removeItem(item.id)}
                                                        className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-4">
                            <CardContent className="p-6 space-y-4">
                                <div>
                                    <h3 className="text-lg font-semibold mb-4">Ringkasan Pesanan</h3>
                                </div>

                                <div className="space-y-2 border-t pt-4">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Total Item:</span>
                                        <span className="font-semibold">{totalItems}x</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-muted-foreground">
                                        <span>Subtotal:</span>
                                        <span>
                                            Rp {totalPrice.toLocaleString('id-ID')}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm text-muted-foreground">
                                        <span>Ongkir:</span>
                                        <span>Gratis</span>
                                    </div>
                                </div>

                                <div className="border-t pt-4">
                                    <div className="flex justify-between items-center">
                                        <span className="font-semibold">Total:</span>
                                        <span className="text-2xl font-bold text-amber-700">
                                            Rp {totalPrice.toLocaleString('id-ID')}
                                        </span>
                                    </div>
                                </div>

                                <Button
                                    className="w-full bg-amber-700 hover:bg-amber-800 text-white font-semibold"
                                    asChild
                                >
                                    <Link href="/checkout">Lanjut ke Pembayaran</Link>
                                </Button>

                                <Button
                                    variant="outline"
                                    className="w-full"
                                    asChild
                                >
                                    <Link href="/products">Lanjut Belanja</Link>
                                </Button>

                                <Button
                                    variant="ghost"
                                    className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                                    onClick={clearCart}
                                >
                                    Hapus Semua
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
