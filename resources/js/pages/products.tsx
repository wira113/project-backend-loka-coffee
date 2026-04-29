import { useEffect, useState } from 'react';
import { Head } from '@inertiajs/react';
import { Loader, Search, Check } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Product, ProductVariant } from '@/types';
import ProductCard from '@/components/product-card';
import ProductVariantModal from '@/components/product-variant-modal';
import { useCart } from '@/stores/cart';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

interface ProductResponse {
    status: string;
    filters: {
        categories: Array<{ id: number; name: string; slug: string }>;
    };
    products: {
        data: Product[];
        current_page: number;
        total: number;
        per_page: number;
    };
}

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState('-created_at');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [categories, setCategories] = useState<Array<{ id: number; name: string; slug: string }>>([]);

    // Modal state
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    
    // Toast state
    const [showSuccess, setShowSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    // Cart store
    const addToCart = useCart((state) => state.addItem);

    // Fetch products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError(null);

                const params = new URLSearchParams({
                    per_page: '12',
                    sort,
                });

                if (search) {
                    params.append('search', search);
                }

                if (categoryFilter) {
                    params.append(`filter[category_id]`, categoryFilter);
                }

                const response = await fetch(`/api/catalog/products?${params.toString()}`);

                if (!response.ok) {
                    throw new Error(`Failed to fetch products: ${response.statusText}`);
                }

                const data: ProductResponse = await response.json();

                if (data.status === 'success') {
                    setProducts(data.products.data);
                    setCategories(data.filters.categories);
                } else {
                    setError('Failed to load products');
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An unexpected error occurred');
            } finally {
                setLoading(false);
            }
        };

        const timer = setTimeout(() => {
            fetchProducts();
        }, 300);

        return () => clearTimeout(timer);
    }, [search, sort, categoryFilter]);

    const handleAddToCart = (product: Product) => {
        setSelectedProduct(product);
        setModalOpen(true);
    };

    const handleCartConfirm = (
        product: Product,
        variant: ProductVariant | null,
        quantity: number,
    ) => {
        addToCart(product, variant, quantity);

        const message = `${quantity}x ${product.name} ${variant ? `(${variant.name})` : ''} ditambahkan ke keranjang`;
        setSuccessMessage(message);
        setShowSuccess(true);

        setTimeout(() => {
            setShowSuccess(false);
        }, 3000);
    };

    return (
        <div className="min-h-screen bg-background">
            <Head title="Products" />

            {/* Header Section */}
            <div className="border-b py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl font-bold tracking-tight">All Products</h1>
                    <p className="mt-2 text-lg text-muted-foreground">
                        Showing {products.length} products
                    </p>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                {/* Success Toast */}
                {showSuccess && (
                    <div className="fixed top-4 right-4 z-50 flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 px-4 py-3 shadow-lg animate-in slide-in-from-top-2">
                        <Check className="h-5 w-5 text-green-600" />
                        <p className="text-sm font-medium text-green-800">{successMessage}</p>
                    </div>
                )}

                <div className="flex flex-col gap-8 lg:flex-row">
                    {/* Sidebar - Filters */}
                    <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
                        {/* Search */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold">Cari Produk</label>
                            <div className="relative">
                                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Cari..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                        </div>

                        {/* Category Filter */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold">Kategori</label>
                            <div className="space-y-2">
                                <Button
                                    variant={categoryFilter === '' ? 'default' : 'outline'}
                                    onClick={() => setCategoryFilter('')}
                                    className="w-full justify-start"
                                >
                                    Semua
                                </Button>
                                {categories.map((category) => (
                                    <Button
                                        key={category.id}
                                        variant={
                                            categoryFilter === category.id.toString()
                                                ? 'default'
                                                : 'outline'
                                        }
                                        onClick={() => setCategoryFilter(category.id.toString())}
                                        className="w-full justify-start"
                                    >
                                        {category.name}
                                    </Button>
                                ))}
                            </div>
                        </div>

                        {/* Sort */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold">Urutkan</label>
                            <Select value={sort} onValueChange={setSort}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="-created_at">Terbaru</SelectItem>
                                    <SelectItem value="base_price">Harga Terendah</SelectItem>
                                    <SelectItem value="-base_price">Harga Tertinggi</SelectItem>
                                    <SelectItem value="name">Nama A-Z</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Main Content - Products Grid */}
                    <div className="flex-1">
                        {loading ? (
                            <div className="flex justify-center items-center py-20">
                                <div className="flex flex-col items-center gap-4">
                                    <Loader className="h-8 w-8 animate-spin text-primary" />
                                    <p className="text-muted-foreground">Loading products...</p>
                                </div>
                            </div>
                        ) : error ? (
                            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-6 text-center">
                                <p className="text-destructive">{error}</p>
                            </div>
                        ) : products.length === 0 ? (
                            <div className="text-center py-12">
                                <p className="text-muted-foreground text-lg">
                                    {search
                                        ? 'Tidak ada produk yang sesuai dengan pencarian.'
                                        : 'Tidak ada produk tersedia.'}
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {products.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        onAddToCart={handleAddToCart}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Variant Modal */}
            <ProductVariantModal
                open={modalOpen}
                product={selectedProduct}
                onClose={() => {
                    setModalOpen(false);
                    setSelectedProduct(null);
                }}
                onAddToCart={handleCartConfirm}
            />
        </div>
    );
}
