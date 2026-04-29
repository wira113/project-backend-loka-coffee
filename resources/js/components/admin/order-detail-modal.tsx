import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Order } from '@/types';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    order?: Order | null;
}

export default function OrderDetailModal({ open, onOpenChange, order }: Props) {
    if (!order) return null;

    const formatCurrency = (amount: string | number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0,
        }).format(Number(amount));
    };

    const getStatusVariant = (status: string) => {
        const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
            pending: 'secondary',
            processing: 'default',
            completed: 'outline',
            cancelled: 'destructive',
        };
        return variants[status] || 'default';
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <DialogTitle className="text-xl">Detail Pesanan #{order.id}</DialogTitle>
                            <DialogDescription>
                                Dibuat pada {format(new Date(order.created_at), 'dd MMM yyyy HH:mm')}
                            </DialogDescription>
                        </div>
                        <Badge variant={getStatusVariant(order.status)} className="capitalize px-3 py-1">
                            {order.status}
                        </Badge>
                    </div>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                    <div className="space-y-4">
                        <div>
                            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Informasi Pelanggan</h4>
                            <div className="bg-muted/30 p-3 rounded-lg space-y-1">
                                <p className="text-sm"><span className="font-medium">Nama:</span> {order.user?.name}</p>
                                <p className="text-sm"><span className="font-medium">Email:</span> {order.user?.email}</p>
                                <p className="text-sm"><span className="font-medium">Tipe:</span> <span className="capitalize">{order.order_type}</span></p>
                            </div>
                        </div>

                        {order.order_seats && order.order_seats.length > 0 && (
                            <div>
                                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Meja / Kursi</h4>
                                <div className="flex flex-wrap gap-2">
                                    {order.order_seats.map((os) => (
                                        <Badge key={os.id} variant="secondary" className="font-mono">
                                            {os.seat?.row}-{os.seat?.number}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="space-y-4">
                        <div>
                            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Catatan Pesanan</h4>
                            <div className="bg-muted/30 p-3 rounded-lg min-h-[80px]">
                                <p className="text-sm italic text-muted-foreground">
                                    {order.notes || 'Tidak ada catatan.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-6">
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Item Pesanan</h4>
                    <div className="border rounded-lg overflow-hidden">
                        <Table>
                            <TableHeader className="bg-muted/50">
                                <TableRow>
                                    <TableHead>Produk</TableHead>
                                    <TableHead className="text-right w-[120px]">Harga</TableHead>
                                    <TableHead className="text-center w-[80px]">Qty</TableHead>
                                    <TableHead className="text-right w-[150px]">Total</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {order.items?.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>
                                            <div className="font-medium">{item.product?.name}</div>
                                            {item.variants && item.variants.length > 0 && (
                                                <div className="text-xs text-muted-foreground">
                                                    Varian: {item.variants.map(v => v.name).join(', ')}
                                                </div>
                                            )}
                                            {item.toppings && item.toppings.length > 0 && (
                                                <div className="text-xs text-muted-foreground">
                                                    Toppings: {item.toppings.map(t => t.name).join(', ')}
                                                </div>
                                            )}
                                        </TableCell>
                                        <TableCell className="text-right">{formatCurrency(item.unit_price)}</TableCell>
                                        <TableCell className="text-center">{item.quantity}</TableCell>
                                        <TableCell className="text-right font-medium">
                                            {formatCurrency(Number(item.unit_price) * item.quantity)}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>

                <div className="mt-6 flex justify-end">
                    <div className="w-full md:w-1/2 bg-muted/30 p-4 rounded-lg space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Subtotal:</span>
                            <span>{formatCurrency(order.subtotal)}</span>
                        </div>
                        {Number(order.discount_amount) > 0 && (
                            <div className="flex justify-between text-sm text-green-600">
                                <span>Diskon {order.discount?.code && `(${order.discount.code})`}:</span>
                                <span>-{formatCurrency(order.discount_amount)}</span>
                            </div>
                        )}
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Pajak:</span>
                            <span>{formatCurrency(order.tax_amount)}</span>
                        </div>
                        {Number(order.service_fee) > 0 && (
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Biaya Layanan:</span>
                                <span>{formatCurrency(order.service_fee)}</span>
                            </div>
                        )}
                        <div className="flex justify-between font-bold text-lg pt-2 border-t mt-2">
                            <span>Total Akhir:</span>
                            <span className="text-primary">{formatCurrency(order.grand_total)}</span>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
