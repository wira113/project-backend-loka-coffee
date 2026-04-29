import { ColumnDef } from '@tanstack/react-table';
import { Booking } from '@/types';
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
import bookingRoutes from '@/routes/bookings';
import { format } from 'date-fns';

export const getColumns = (
    onManage: (booking: Booking) => void,
): ColumnDef<Booking>[] => [
    {
        accessorKey: 'customer_name',
        header: 'Nama',
        cell: ({ row }) => {
            return <div className="font-medium">{row.getValue('customer_name')}</div>;
        },
    },
    {
        accessorKey: 'customer_phone',
        header: 'No. WhatsApp',
    },
    {
        accessorKey: 'customer_email',
        header: 'Email',
        cell: ({ row }) => {
            return <div className="text-sm">{row.getValue('customer_email')}</div>;
        },
    },
    {
        accessorKey: 'package.label',
        header: 'Package',
    },
    {
        accessorKey: 'booking_date',
        header: 'Tanggal',
        cell: ({ row }) => {
            const date = new Date(row.getValue('booking_date'));
            return <div>{format(date, 'dd MMM yyyy')}</div>;
        },
    },
    {
        accessorKey: 'booking_time',
        header: 'Waktu',
    },
    {
        accessorKey: 'num_persons',
        header: 'Peserta',
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
            const status = row.getValue('status') as string;
            const variants: Record<
                string,
                'default' | 'secondary' | 'destructive' | 'outline'
            > = {
                pending: 'secondary',
                confirmed: 'default',
                completed: 'outline',
                cancelled: 'destructive',
            };
            return (
                <Badge
                    variant={variants[status] || 'default'}
                    className="capitalize"
                >
                    {status}
                </Badge>
            );
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => {
            const booking = row.original;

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
                        <DropdownMenuItem onClick={() => onManage(booking)}>
                            <Pencil className="mr-2 h-4 w-4" /> Manage
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => {
                                if (
                                    confirm(
                                        'Yakin ingin menghapus reservasi ini?',
                                    )
                                ) {
                                    router.delete(
                                        bookingRoutes.destroy.url(booking.id),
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
