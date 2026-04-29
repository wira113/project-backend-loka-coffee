import { router } from '@inertiajs/react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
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
import { Order } from '@/types';
import orderRoutes from '@/routes/orders';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    order?: Order | null;
}

export default function OrderManageModal({ open, onOpenChange, order }: Props) {
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [data, setData] = useState({
        status: order?.status || 'pending',
        payment_status: order?.payment_status || 'unpaid',
        notes: order?.notes || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!order) return;

        setProcessing(true);
        setErrors({});

        router.put(orderRoutes.update.url(order.id), data, {
            onSuccess: () => {
                setProcessing(false);
                onOpenChange(false);
            },
            onError: (errors_) => {
                setProcessing(false);
                setErrors(errors_ as Record<string, string>);
            },
        });
    };

    if (!order) return null;

    const formatCurrency = (amount: string | number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
        }).format(Number(amount));
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Kelola Pesanan #{order.id}</DialogTitle>
                    <DialogDescription>
                        Dibuat pada {format(new Date(order.created_at), 'dd MMM yyyy HH:mm')}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 mb-6 pb-4 border-b">
                    <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Item Pesanan</p>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Produk</TableHead>
                                    <TableHead className="text-right">Harga</TableHead>
                                    <TableHead className="text-center">Qty</TableHead>
                                    <TableHead className="text-right">Total</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {order.items?.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="text-sm">
                                            <div>{item.product?.name}</div>
                                            {item.variants?.length ? (
                                                <div className="text-xs text-muted-foreground">
                                                    {item.variants.map(v => v.name).join(', ')}
                                                </div>
                                            ) : null}
                                        </TableCell>
                                        <TableCell className="text-right text-sm">{formatCurrency(item.unit_price)}</TableCell>
                                        <TableCell className="text-center text-sm">{item.quantity}</TableCell>
                                        <TableCell className="text-right text-sm">
                                            {formatCurrency(Number(item.unit_price) * item.quantity)}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    <div className="bg-muted/50 p-3 rounded-lg space-y-1 text-sm">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Subtotal:</span>
                            <span>{formatCurrency(order.subtotal)}</span>
                        </div>
                        {Number(order.discount_amount) > 0 && (
                            <div className="flex justify-between text-green-600">
                                <span>Diskon:</span>
                                <span>-{formatCurrency(order.discount_amount)}</span>
                            </div>
                        )}
                        <div className="flex justify-between text-muted-foreground">
                            <span>Pajak:</span>
                            <span>{formatCurrency(order.tax_amount)}</span>
                        </div>
                        <div className="flex justify-between font-semibold pt-2 border-t">
                            <span>Total:</span>
                            <span>{formatCurrency(order.grand_total)}</span>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="status">Status Pesanan</Label>
                        <Select
                            value={data.status}
                            onValueChange={(value) => setData({ ...data, status: value as any })}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="processing">Diproses</SelectItem>
                                <SelectItem value="completed">Selesai</SelectItem>
                                <SelectItem value="cancelled">Dibatalkan</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.status && <InputError message={errors.status} />}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="payment_status">Status Pembayaran</Label>
                        <Select
                            value={data.payment_status}
                            onValueChange={(value) => setData({ ...data, payment_status: value as any })}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih status pembayaran" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="unpaid">Belum Bayar (Unpaid)</SelectItem>
                                <SelectItem value="paid">Sudah Bayar (Paid)</SelectItem>
                                <SelectItem value="expired">Kedaluwarsa (Expired)</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.payment_status && <InputError message={errors.payment_status} />}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="notes">Catatan Internal</Label>
                        <Textarea
                            id="notes"
                            value={data.notes}
                            onChange={(e) => setData({ ...data, notes: e.target.value })}
                            rows={3}
                            placeholder="Tambahkan catatan internal di sini..."
                        />
                        {errors.notes && <InputError message={errors.notes} />}
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            Perbarui Pesanan
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
