import { ColumnDef } from '@tanstack/react-table';
import { Discount } from '@/types';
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
import discountRoutes from '@/routes/discounts';

export const getColumns = (
    onEdit: (discount: Discount) => void,
): ColumnDef<Discount>[] => [
    {
        accessorKey: 'code',
        header: 'Code',
        cell: ({ row }) => (
            <div className="font-mono font-bold">{row.getValue('code')}</div>
        ),
    },
    {
        accessorKey: 'type',
        header: 'Type',
        cell: ({ row }) => {
            const type = row.getValue('type') as string;
            return (
                <Badge variant="outline" className="capitalize">
                    {type}
                </Badge>
            );
        },
    },
    {
        accessorKey: 'value',
        header: 'Value',
        cell: ({ row }) => {
            const type = row.getValue('type') as string;
            const value = parseFloat(row.getValue('value'));
            if (type === 'percentage') {
                return <div>{value}%</div>;
            }
            return (
                <div>
                    {new Intl.NumberFormat('id-ID', {
                        style: 'currency',
                        currency: 'IDR',
                    }).format(value)}
                </div>
            );
        },
    },
    {
        accessorKey: 'usage_limit',
        header: 'Usage',
        cell: ({ row }) => {
            const used = row.original.used_count;
            const limit = row.original.usage_limit;
            return (
                <div>
                    {used} / {limit || '∞'}
                </div>
            );
        },
    },
    {
        accessorKey: 'is_active',
        header: 'Status',
        cell: ({ row }) => {
            const isActive = row.getValue('is_active') as boolean;
            return (
                <Badge variant={isActive ? 'default' : 'secondary'}>
                    {isActive ? 'Active' : 'Inactive'}
                </Badge>
            );
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => {
            const discount = row.original;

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
                        <DropdownMenuItem onClick={() => onEdit(discount)}>
                            <Pencil className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => {
                                if (
                                    confirm('Yakin ingin menghapus diskon ini?')
                                ) {
                                    router.delete(
                                        discountRoutes.destroy.url(discount.id),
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
