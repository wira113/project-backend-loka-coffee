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
import { Booking } from '@/types';
import bookingRoutes from '@/routes/bookings';
import { format } from 'date-fns';

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    booking?: Booking | null;
}

export default function BookingManageModal({ open, onOpenChange, booking }: Props) {
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [data, setData] = useState({
        status: booking?.status || 'pending',
        notes: booking?.notes || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!booking) return;

        setProcessing(true);
        setErrors({});

        router.put(bookingRoutes.update.url(booking.id), data, {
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

    if (!booking) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Kelola Reservasi</DialogTitle>
                    <DialogDescription>
                        Perbarui status dan catatan internal untuk pemesanan ini.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 mb-6 pb-4 border-b">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-muted-foreground">Pelanggan</p>
                            <p className="font-medium">{booking.user?.name}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Paket</p>
                            <p className="font-medium">{booking.package?.label}</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-muted-foreground">Tanggal</p>
                            <p className="font-medium">{format(new Date(booking.booking_date), 'dd MMM yyyy')}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Waktu</p>
                            <p className="font-medium">{booking.booking_time}</p>
                        </div>
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Jumlah Orang</p>
                        <p className="font-medium">{booking.num_persons} orang</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="status">Status</Label>
                        <Select
                            value={data.status}
                            onValueChange={(value) => setData({ ...data, status: value as any })}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="confirmed">Dikonfirmasi</SelectItem>
                                <SelectItem value="completed">Selesai</SelectItem>
                                <SelectItem value="cancelled">Dibatalkan</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.status && <InputError message={errors.status} />}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="notes">Catatan Internal</Label>
                        <Textarea
                            id="notes"
                            value={data.notes}
                            onChange={(e) => setData({ ...data, notes: e.target.value })}
                            rows={4}
                            placeholder="Tambahkan catatan internal di sini..."
                        />
                        {errors.notes && <InputError message={errors.notes} />}
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            Perbarui Reservasi
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
