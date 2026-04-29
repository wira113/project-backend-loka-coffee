import { ColumnDef } from '@tanstack/react-table';
import { BookingPackage } from '@/types';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Pencil, Trash2, Users, Clock } from 'lucide-react';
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
import bookingPackageRoutes from '@/routes/booking-packages';

export const getColumns = (
    onEdit: (bookingPackage: BookingPackage) => void,
): ColumnDef<BookingPackage>[] => [
    {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ row }) => (
            <div className="font-bold flex flex-col">
                <span>{row.getValue('name')}</span>
                <span className="text-xs text-muted-foreground font-normal">{row.original.label}</span>
            </div>
        ),
    },
    {
        accessorKey: 'price_per_pax',
        header: 'Price Info',
        cell: ({ row }) => {
            const price = parseFloat(row.getValue('price_per_pax'));
            const formatted = new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                maximumFractionDigits: 0,
            }).format(price);
            return (
                <div className="flex flex-col">
                    <span className="font-medium text-green-700">{formatted}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Per PAX</span>
                </div>
            );
        },
    },
    {
        accessorKey: 'duration_hour',
        header: 'Duration',
        cell: ({ row }) => {
            const duration = row.getValue('duration_hour') as number;
            return (
                <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="mr-1 h-3.5 w-3.5" />
                    {duration > 0 ? `${duration} h` : 'Flexible'}
                </div>
            );
        },
    },
    {
        accessorKey: 'min_person',
        header: 'Capacity',
        cell: ({ row }) => (
            <div className="flex items-center text-xs text-muted-foreground">
                <Users className="mr-1 h-3.5 w-3.5" />
                {row.original.min_person}-{row.original.max_person} PAX
            </div>
        ),
    },
    {
        accessorKey: 'is_popular',
        header: 'Popular',
        cell: ({ row }) => {
            const isPopular = row.getValue('is_popular') as boolean;
            return isPopular ? (
                <Badge variant="outline" className="border-yellow-600 text-yellow-600 text-[10px] h-5">
                    Popular
                </Badge>
            ) : null;
        },
    },
    {
        accessorKey: 'is_active',
        header: 'Status',
        cell: ({ row }) => {
            const isActive = row.getValue('is_active') as boolean;
            return (
                <Badge variant={isActive ? 'default' : 'secondary'} className="text-[10px] h-5">
                    {isActive ? 'Active' : 'Archived'}
                </Badge>
            );
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => {
            const packageItem = row.original;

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
                        <DropdownMenuItem onClick={() => onEdit(packageItem)}>
                            <Pencil className="mr-2 h-4 w-4" /> Edit Details
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            className="text-red-600 focus:bg-red-50 focus:text-red-700"
                            onClick={() => {
                                if (
                                    confirm('Are you sure you want to delete this package?')
                                ) {
                                    router.delete(
                                        bookingPackageRoutes.destroy.url(packageItem.id),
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
