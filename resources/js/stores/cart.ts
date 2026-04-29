import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, ProductVariant } from '@/types';

export interface CartItem {
    id: string; // unique id untuk setiap item (product_id + variant_id)
    productId: number;
    productName: string;
    productSlug: string;
    productImage?: string;
    variantId?: number;
    variantName?: string;
    basePrice: number;
    variantPrice: number;
    quantity: number;
    totalPrice: number;
}

interface CartStore {
    items: CartItem[];
    addItem: (product: Product, variant: ProductVariant | null, quantity: number) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    getTotalItems: () => number;
    getTotalPrice: () => number;
    getCartItems: () => CartItem[];
}

export const useCart = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],

            addItem: (product, variant, quantity) => {
                const basePrice = parseFloat(product.base_price);
                const variantPrice = variant ? parseFloat(variant.price_adjustment) : 0;
                const itemPrice = basePrice + variantPrice;
                const itemId = `${product.id}-${variant?.id || 'base'}`;

                set((state) => {
                    // Check if item already exists
                    const existingItemIndex = state.items.findIndex((item) => item.id === itemId);

                    if (existingItemIndex > -1) {
                        // Update quantity if item exists
                        const updatedItems = [...state.items];
                        const existingItem = updatedItems[existingItemIndex];
                        existingItem.quantity += quantity;
                        existingItem.totalPrice = existingItem.quantity * itemPrice;
                        return { items: updatedItems };
                    }

                    // Add new item
                    const newItem: CartItem = {
                        id: itemId,
                        productId: product.id,
                        productName: product.name,
                        productSlug: product.slug,
                        productImage: product.images?.[0]?.image_url,
                        variantId: variant?.id,
                        variantName: variant?.name,
                        basePrice,
                        variantPrice,
                        quantity,
                        totalPrice: itemPrice * quantity,
                    };

                    return { items: [...state.items, newItem] };
                });
            },

            removeItem: (id: string) => {
                set((state) => ({
                    items: state.items.filter((item) => item.id !== id),
                }));
            },

            updateQuantity: (id: string, quantity: number) => {
                if (quantity <= 0) {
                    get().removeItem(id);
                    return;
                }

                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === id
                            ? {
                                  ...item,
                                  quantity,
                                  totalPrice: quantity * (item.basePrice + item.variantPrice),
                              }
                            : item,
                    ),
                }));
            },

            clearCart: () => {
                set({ items: [] });
            },

            getTotalItems: () => {
                return get().items.reduce((total, item) => total + item.quantity, 0);
            },

            getTotalPrice: () => {
                return get().items.reduce((total, item) => total + item.totalPrice, 0);
            },

            getCartItems: () => {
                return get().items;
            },
        }),
        {
            name: 'loka-cart-storage',
        },
    ),
);
