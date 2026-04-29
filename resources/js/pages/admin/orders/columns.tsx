import { ColumnDef } from '@tanstack/react-table';
import { Order } from '@/types';
import { Button } from '@/components/ui/button';
import { Eye, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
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
import orderRoutes from '@/routes/orders';
import { format } from 'date-fns';

export const getColumns = (
    onManage: (order: Order) => void,
    onView: (order: Order) => void,
): ColumnDef<Order>[] => [
    {
        accessorKey: 'id',
        header: 'Order ID',
        cell: ({ row }) => (
            <div className="font-mono">#{row.getValue('id')}</div>
        ),
    },
    {
        accessorKey: 'user.name',
        header: 'Customer',
    },
    {
        accessorKey: 'order_type',
        header: 'Type',
        cell: ({ row }) => {
            const type = row.getValue('order_type') as string;
            return (
                <Badge variant="outline" className="capitalize">
                    {type}
                </Badge>
            );
        },
    },
    {
        id: 'seats',
        header: 'Seats',
        cell: ({ row }) => {
            const seats = row.original.order_seats;
            if (!seats || seats.length === 0)
                return <span className="text-muted-foreground">-</span>;

            return (
                <div className="flex flex-wrap gap-1">
                    {seats.map((os) => (
                        <Badge
                            key={os.id}
                            variant="secondary"
                            className="font-mono text-xs"
                        >
                            {os.seat?.row}-{os.seat?.number}
                        </Badge>
                    ))}
                </div>
            );
        },
    },
    {
        id: 'pricing',
        header: 'Total',
        cell: ({ row }) => {
            const order = row.original;
            const subtotal = parseFloat(order.subtotal);
            const discountAmount = parseFloat(order.discount_amount || '0');
            const taxAmount = parseFloat(order.tax_amount || '0');
            const serviceFee = parseFloat(order.service_fee || '0');
            const grandTotal = parseFloat(order.grand_total);

            const fmt = (val: number) =>
                new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    maximumFractionDigits: 0,
                }).format(val);

            return (
                <div className="space-y-0.5 text-sm">
                    {/* Subtotal */}
                    <div className="text-xs text-muted-foreground">
                        Subtotal: {fmt(subtotal)}
                    </div>

                    {/* Diskon */}
                    {discountAmount > 0 && (
                        <div className="flex items-center gap-1 text-xs text-green-600">
                            <span>
                                Diskon
                                {order.discount?.code && (
                                    <span className="ml-1 rounded bg-green-100 px-1 font-mono text-[10px] text-green-700">
                                        {order.discount.code}
                                    </span>
                                )}
                                :
                            </span>
                            <span>-{fmt(discountAmount)}</span>
                        </div>
                    )}

                    {/* Tax & Service Fee */}
                    {taxAmount > 0 && (
                        <div className="text-xs text-muted-foreground">
                            Pajak: {fmt(taxAmount)}
                        </div>
                    )}
                    {serviceFee > 0 && (
                        <div className="text-xs text-muted-foreground">
                            Biaya Layanan: {fmt(serviceFee)}
                        </div>
                    )}

                    {/* Divider */}
                    {discountAmount > 0 && <div className="border-t pt-0.5" />}

                    {/* Grand Total */}
                    <div className="font-semibold">{fmt(grandTotal)}</div>
                </div>
            );
        },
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
                processing: 'default',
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
        accessorKey: 'payment_status',
        header: 'Payment',
        cell: ({ row }) => {
            const status = row.getValue('payment_status') as string;
            const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
                paid: 'default',
                unpaid: 'secondary',
                expired: 'destructive',
            };
            return (
                <Badge variant={variants[status] || 'outline'} className="capitalize">
                    {status}
                </Badge>
            );
        },
    },
    {
        accessorKey: 'created_at',
        header: 'Date',
        cell: ({ row }) => {
            const date = new Date(row.getValue('created_at'));
            return <div>{format(date, 'dd MMM yyyy HH:mm')}</div>;
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => {
            const order = row.original;

            return (
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => onView(order)}
                        title="Lihat Detail"
                    >
                        <Eye className="h-4 w-4" />
                    </Button>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => onView(order)}>
                                <Eye className="mr-2 h-4 w-4" /> View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onManage(order)}>
                                <Pencil className="mr-2 h-4 w-4" /> Manage
                            </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => {
                                if (
                                    confirm(
                                        'Yakin ingin menghapus pesanan ini?',
                                    )
                                ) {
                                    router.delete(
                                        orderRoutes.destroy.url(order.id),
                                    );
                                }
                            }}
                        >
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                </div>
            );
        },
    },
];
