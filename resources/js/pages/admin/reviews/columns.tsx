import { ColumnDef } from '@tanstack/react-table';
import { Star, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { router } from '@inertiajs/react';

export interface ReviewData {
    id: number;
    user_name: string;
    product_name: string;
    category_name: string;
    rating: number;
    comment: string;
    created_at: string;
}

export const getColumns = (): ColumnDef<ReviewData>[] => [
    {
        accessorKey: 'user_name',
        header: 'Pelanggan',
        cell: ({ row }) => <span className="font-medium">{row.original.user_name}</span>,
    },
    {
        accessorKey: 'product_name',
        header: 'Produk',
        cell: ({ row }) => (
            <div className="flex flex-col">
                <span className="font-medium">{row.original.product_name}</span>
                <span className="text-[10px] text-muted-foreground uppercase">{row.original.category_name}</span>
            </div>
        ),
    },
    {
        accessorKey: 'rating',
        header: 'Rating',
        cell: ({ row }) => (
            <div className="flex">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        className={`h-3 w-3 ${i < row.original.rating ? 'fill-primary text-primary' : 'text-muted/30'}`}
                    />
                ))}
            </div>
        ),
    },
    {
        accessorKey: 'comment',
        header: 'Komentar',
        cell: ({ row }) => (
            <div className="max-w-[300px] truncate group relative">
                <span className="text-xs text-muted-foreground italic">"{row.original.comment}"</span>
                <div className="hidden group-hover:block absolute z-10 bg-popover text-popover-foreground p-2 rounded shadow-lg text-[10px] w-[250px] whitespace-normal border border-border">
                    {row.original.comment}
                </div>
            </div>
        ),
    },
    {
        accessorKey: 'created_at',
        header: 'Tanggal',
    },
    {
        id: 'actions',
        cell: ({ row }) => {
            const review = row.original;

            const handleDelete = () => {
                if (confirm('Apakah Anda yakin ingin menghapus review ini?')) {
                    router.delete(`/admin/product-reviews/${review.id}`);
                }
            };

            return (
                <div className="text-right">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleDelete}
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            );
        },
    },
];
