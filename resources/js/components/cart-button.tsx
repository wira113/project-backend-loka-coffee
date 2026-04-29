import { useCart } from '@/stores/cart';
import { ShoppingCart } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

export default function CartButton() {
    const totalItems = useCart((state) => state.getTotalItems());

    return (
        <Link href="/cart" className="relative">
            <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                        {totalItems > 99 ? '99+' : totalItems}
                    </span>
                )}
            </Button>
        </Link>
    );
}
