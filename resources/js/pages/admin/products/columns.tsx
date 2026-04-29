import { ColumnDef } from '@tanstack/react-table';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { router } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import productRoutes from '@/routes/products';

export const getColumns = (
    onEdit: (product: Product) => void,
): ColumnDef<Product>[] => [
    {
        id: 'image',
        header: 'Image',
        cell: ({ row }) => {
            const product = row.original;
            const primaryImage = product.images?.[0];
            return primaryImage ? (
                <img
                    src={primaryImage.image_url}
                    alt={product.name}
                    className="h-10 w-10 rounded-md object-cover"
                />
            ) : (
                <div className="h-10 w-10 rounded-md bg-muted flex items-center justify-center text-muted-foreground text-xs">
                    N/A
                </div>
            );
        },
    },
    {
        accessorKey: 'name',
        header: 'Name',
    },
    {
        accessorKey: 'category.name',
        header: 'Category',
    },
    {
        accessorKey: 'base_price',
        header: 'Base Price',
        cell: ({ row }) => {
            const price = parseFloat(row.getValue('base_price'));
            const formatted = new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
            }).format(price);
            return <div className="font-medium">{formatted}</div>;
        },
    },
    {
        accessorKey: 'is_available',
        header: 'Status',
        cell: ({ row }) => {
            const isAvailable = row.getValue('is_available') as boolean;
            return (
                <Badge variant={isAvailable ? 'default' : 'secondary'}>
                    {isAvailable ? 'Available' : 'Unavailable'}
                </Badge>
            );
        },
    },
    {
        accessorKey: 'is_bestseller',
        header: 'Bestseller',
        cell: ({ row }) => {
            const isBestseller = row.getValue('is_bestseller') as boolean;
            return isBestseller ? (
                <Badge
                    variant="outline"
                    className="border-yellow-600 text-yellow-600"
                >
                    Bestseller
                </Badge>
            ) : null;
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => {
            const product = row.original;

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => onEdit(product)}>
                            <Pencil className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => {
                                if (
                                    confirm('Yakin ingin menghapus produk ini?')
                                ) {
                                    router.delete(
                                        productRoutes.destroy.url(product.id),
                                    );
                                }
                            }}
                        >
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
