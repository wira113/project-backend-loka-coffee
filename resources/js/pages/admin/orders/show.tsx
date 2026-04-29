import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Order, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { FormEventHandler } from 'react';
import orderRoutes from '@/routes/orders';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

interface Props {
    order: Order;
}

export default function Show({ order }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        status: order.status,
        notes: order.notes || '',
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Orders', href: orderRoutes.index.url() },
        { title: `Order #${order.id}`, href: '#' },
    ];

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        put(orderRoutes.update.url(order.id));
    };

    const formatCurrency = (amount: string | number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
        }).format(Number(amount));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Order #${order.id}`} />

            <div className="mx-auto max-w-5xl space-y-6 pb-10">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">Order #{order.id}</h2>
                        <p className="text-muted-foreground">
                            Placed on {format(new Date(order.created_at), 'dd MMM yyyy HH:mm')}
                        </p>
                    </div>
                    <Badge variant={order.status === 'completed' ? 'outline' : order.status === 'cancelled' ? 'destructive' : 'default'} className="text-lg px-4 py-1 capitalize">
                        {order.status}
                    </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Order Items</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Product</TableHead>
                                            <TableHead className="text-right">Price</TableHead>
                                            <TableHead className="text-center">Qty</TableHead>
                                            <TableHead className="text-right">Total</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {order.items?.map((item) => (
                                            <TableRow key={item.id}>
                                                <TableCell>
                                                    <div className="font-medium">{item.product?.name}</div>
                                                    {item.variants?.length ? (
                                                        <div className="text-xs text-muted-foreground">
                                                            Variants: {item.variants.map(v => v.name).join(', ')}
                                                        </div>
                                                    ) : null}
                                                    {item.toppings?.length ? (
                                                        <div className="text-xs text-muted-foreground">
                                                            Toppings: {item.toppings.map(t => t.name).join(', ')}
                                                        </div>
                                                    ) : null}
                                                </TableCell>
                                                <TableCell className="text-right">{formatCurrency(item.price)}</TableCell>
                                                <TableCell className="text-center">{item.quantity}</TableCell>
                                                <TableCell className="text-right">
                                                    {formatCurrency(Number(item.price) * item.quantity)}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>

                                <div className="mt-6 flex justify-end">
                                    <div className="w-64 space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Subtotal</span>
                                            <span>{formatCurrency(order.subtotal)}</span>
                                        </div>
                                        {Number(order.discount_amount) > 0 && (
                                            <div className="flex justify-between text-sm text-green-600">
                                                <span>Discount</span>
                                                <span>-{formatCurrency(order.discount_amount)}</span>
                                            </div>
                                        )}
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Tax</span>
                                            <span>{formatCurrency(order.tax_amount)}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Service Fee</span>
                                            <span>{formatCurrency(order.service_fee)}</span>
                                        </div>
                                        <div className="flex justify-between font-bold text-lg pt-2 border-t">
                                            <span>Grand Total</span>
                                            <span>{formatCurrency(order.grand_total)}</span>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Update Order Status</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="status">Status</Label>
                                        <Select
                                            value={data.status}
                                            onValueChange={(value) => setData('status', value as any)}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select status" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="pending">Pending</SelectItem>
                                                <SelectItem value="processing">Processing</SelectItem>
                                                <SelectItem value="completed">Completed</SelectItem>
                                                <SelectItem value="cancelled">Cancelled</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="notes">Order Notes / Internal Memo</Label>
                                        <Textarea
                                            id="notes"
                                            value={data.notes}
                                            onChange={(e) => setData('notes', e.target.value)}
                                            rows={4}
                                        />
                                    </div>
                                    <Button type="submit" disabled={processing} className="w-full">
                                        Update Order
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Customer</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <Label className="text-muted-foreground">Name</Label>
                                    <p className="font-medium">{order.user?.name}</p>
                                </div>
                                <div>
                                    <Label className="text-muted-foreground">Email</Label>
                                    <p className="font-medium">{order.user?.email}</p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Delivery / Seating</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between">
                                    <Label className="text-muted-foreground">Method</Label>
                                    <Badge variant="outline" className="capitalize">{order.order_type}</Badge>
                                </div>
                                {order.order_type === 'delivery' && (
                                    <div>
                                        <Label className="text-muted-foreground">Address</Label>
                                        <p className="font-medium text-sm">{order.delivery_address || 'No address provided'}</p>
                                    </div>
                                )}
                                {order.order_type === 'dine-in' && (
                                    <div>
                                        <Label className="text-muted-foreground">Seats</Label>
                                        <p className="font-medium">
                                            {order.order_seats?.map(os => os.seat?.code).join(', ') || 'No seats assigned'}
                                        </p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Payment</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between">
                                    <Label className="text-muted-foreground">Method</Label>
                                    <p className="font-medium uppercase">{order.payment_method || 'UNSET'}</p>
                                </div>
                                {order.payment_proof && (
                                    <div>
                                        <Label className="text-muted-foreground">Proof</Label>
                                        <div className="mt-2 text-primary hover:underline cursor-pointer">
                                            View Image Attachment
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
