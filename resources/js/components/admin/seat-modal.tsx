import { router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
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
import { Seat } from '@/types';
import seatRoutes from '@/routes/seats';

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    seat?: Seat | null;
}

export default function SeatModal({ open, onOpenChange, seat }: Props) {
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [data, setData] = useState({
        code: seat?.code || '',
        row: seat?.row || '',
        number: seat?.number || 0,
        section: seat?.section || '',
        is_active: seat?.is_active ?? true,
    });

    useEffect(() => {
        if (open) {
            setData({
                code: seat?.code || '',
                row: seat?.row || '',
                number: seat?.number || 0,
                section: seat?.section || '',
                is_active: seat?.is_active ?? true,
            });
            setErrors({});
        }
    }, [open, seat]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        const url = seat
            ? seatRoutes.update.url(seat.id)
            : seatRoutes.store.url();
        const method = seat ? 'put' : 'post';

        router[method as 'post' | 'put'](url, data, {
            onSuccess: () => {
                setProcessing(false);
                onOpenChange(false);
                setData({
                    code: '',
                    row: '',
                    number: 0,
                    section: '',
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
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {seat ? 'Edit Kursi' : 'Tambah Kursi'}
                    </DialogTitle>
                    <DialogDescription>
                        {seat
                            ? 'Perbarui detail kursi/meja ini.'
                            : 'Isi detail untuk kursi/meja baru.'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="code">Kode</Label>
                        <Input
                            id="code"
                            value={data.code}
                            onChange={(e) =>
                                setData({ ...data, code: e.target.value })
                            }
                            placeholder="mis. T-1"
                            required
                        />
                        {errors.code && <InputError message={errors.code} />}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="row">Baris</Label>
                            <Input
                                id="row"
                                value={data.row}
                                onChange={(e) =>
                                    setData({ ...data, row: e.target.value })
                                }
                                placeholder="mis. A"
                                required
                            />
                            {errors.row && <InputError message={errors.row} />}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="number">Nomor</Label>
                            <Input
                                id="number"
                                type="number"
                                value={data.number}
                                onChange={(e) =>
                                    setData({
                                        ...data,
                                        number: parseInt(e.target.value),
                                    })
                                }
                                required
                            />
                            {errors.number && (
                                <InputError message={errors.number} />
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="section">Bagian (Opsional)</Label>
                        <Input
                            id="section"
                            value={data.section}
                            onChange={(e) =>
                                setData({ ...data, section: e.target.value })
                            }
                            placeholder="mis. Dalam ruangan, Luar ruangan"
                        />
                        {errors.section && (
                            <InputError message={errors.section} />
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="flex cursor-pointer items-center gap-2">
                            <input
                                type="checkbox"
                                checked={data.is_active}
                                onChange={(e) =>
                                    setData({
                                        ...data,
                                        is_active: e.target.checked,
                                    })
                                }
                                className="rounded"
                            />
                            <span className="text-sm">Aktif</span>
                        </label>
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {seat ? 'Perbarui' : 'Buat'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
