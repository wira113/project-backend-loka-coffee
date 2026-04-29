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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { BookingPackage } from '@/types';
import bookingPackageRoutes from '@/routes/booking-packages';

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    bookingPackage?: BookingPackage | null;
}

export default function BookingPackageModal({ open, onOpenChange, bookingPackage }: Props) {
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [data, setData] = useState({
        name: bookingPackage?.name || '',
        label: bookingPackage?.label || '',
        description: bookingPackage?.description || '',
        duration_hour: bookingPackage?.duration_hour || '',
        min_person: bookingPackage?.min_person || 1,
        max_person: bookingPackage?.max_person || 10,
        max_capacity: bookingPackage?.max_capacity || 20,
        price_per_pax: bookingPackage?.price_per_pax || '',
        is_popular: bookingPackage?.is_popular ?? false,
        is_active: bookingPackage?.is_active ?? true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        const url = bookingPackage ? bookingPackageRoutes.update.url(bookingPackage.id) : bookingPackageRoutes.store.url();
        const method = bookingPackage ? 'put' : 'post';

        router[method as 'post' | 'put'](url, data, {
            onSuccess: () => {
                setProcessing(false);
                onOpenChange(false);
                setData({
                    name: '',
                    label: '',
                    description: '',
                    duration_hour: '',
                    min_person: 1,
                    max_person: 10,
                    max_capacity: 20,
                    price_per_pax: '',
                    is_popular: false,
                    is_active: true,
                });
            },
            onError: (errors_) => {
                setProcessing(false);
                setErrors(errors_ as Record<string, string>);
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{bookingPackage ? 'Edit Paket' : 'Tambah Paket'}</DialogTitle>
                    <DialogDescription>
                        {bookingPackage
                            ? 'Perbarui detail paket reservasi ini.'
                            : 'Isi detail untuk paket reservasi baru.'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Nama</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData({ ...data, name: e.target.value })}
                                placeholder="mis. basic"
                                required
                            />
                            {errors.name && <InputError message={errors.name} />}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="label">Label Tampilan</Label>
                            <Input
                                id="label"
                                value={data.label}
                                onChange={(e) => setData({ ...data, label: e.target.value })}
                                placeholder="mis. Basic Member"
                                required
                            />
                            {errors.label && <InputError message={errors.label} />}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Deskripsi (Opsional)</Label>
                        <Textarea
                            id="description"
                            value={data.description}
                            onChange={(e) => setData({ ...data, description: e.target.value })}
                            rows={2}
                        />
                        {errors.description && <InputError message={errors.description} />}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="duration_hour">Durasi (Jam)</Label>
                            <Input
                                id="duration_hour"
                                type="number"
                                step="0.1"
                                value={data.duration_hour}
                                onChange={(e) => setData({ ...data, duration_hour: e.target.value })}
                                required
                            />
                            {errors.duration_hour && <InputError message={errors.duration_hour} />}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="price_per_pax">Harga Per Orang</Label>
                            <Input
                                id="price_per_pax"
                                type="number"
                                step="0.01"
                                value={data.price_per_pax}
                                onChange={(e) => setData({ ...data, price_per_pax: e.target.value })}
                                required
                            />
                            {errors.price_per_pax && <InputError message={errors.price_per_pax} />}
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="min_person">Min Orang</Label>
                            <Input
                                id="min_person"
                                type="number"
                                value={data.min_person}
                                onChange={(e) => setData({ ...data, min_person: parseInt(e.target.value) })}
                                required
                            />
                            {errors.min_person && <InputError message={errors.min_person} />}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="max_person">Max Orang</Label>
                            <Input
                                id="max_person"
                                type="number"
                                value={data.max_person}
                                onChange={(e) => setData({ ...data, max_person: parseInt(e.target.value) })}
                                required
                            />
                            {errors.max_person && <InputError message={errors.max_person} />}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="max_capacity">Max Kapasitas</Label>
                            <Input
                                id="max_capacity"
                                type="number"
                                value={data.max_capacity}
                                onChange={(e) => setData({ ...data, max_capacity: parseInt(e.target.value) })}
                                required
                            />
                            {errors.max_capacity && <InputError message={errors.max_capacity} />}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.is_popular}
                                    onChange={(e) => setData({ ...data, is_popular: e.target.checked })}
                                    className="rounded"
                                />
                                <span className="text-sm">Popular</span>
                            </label>
                        </div>

                        <div className="space-y-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.is_active}
                                    onChange={(e) => setData({ ...data, is_active: e.target.checked })}
                                    className="rounded"
                                />
                                <span className="text-sm">Aktif</span>
                            </label>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {bookingPackage ? 'Perbarui' : 'Buat'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
