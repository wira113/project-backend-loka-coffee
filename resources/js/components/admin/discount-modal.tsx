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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Discount } from '@/types';
import discountRoutes from '@/routes/discounts';

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    discount?: Discount | null;
}

export default function DiscountModal({ open, onOpenChange, discount }: Props) {
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [data, setData] = useState({
        code: discount?.code || '',
        type: discount?.type || 'fixed_amount',
        value: discount?.value || '',
        min_order: discount?.min_order || '0',
        max_discount: discount?.max_discount || '',
        usage_limit: discount?.usage_limit || '',
        starts_at: discount?.starts_at
            ? new Date(discount.starts_at).toISOString().split('T')[0]
            : '',
        expires_at: discount?.expires_at
            ? new Date(discount.expires_at).toISOString().split('T')[0]
            : '',
        is_active: discount?.is_active ?? true,
    });

    useEffect(() => {
        if (open) {
            setData({
                code: discount?.code || '',
                type: discount?.type || 'fixed_amount',
                value: discount?.value || '',
                min_order: discount?.min_order || '0',
                max_discount: discount?.max_discount || '',
                usage_limit: discount?.usage_limit || '',
                starts_at: discount?.starts_at
                    ? new Date(discount.starts_at).toISOString().split('T')[0]
                    : '',
                expires_at: discount?.expires_at
                    ? new Date(discount.expires_at).toISOString().split('T')[0]
                    : '',
                is_active: discount?.is_active ?? true,
            });
            setErrors({});
        }
    }, [open, discount]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        const url = discount
            ? discountRoutes.update.url(discount.id)
            : discountRoutes.store.url();
        const method = discount ? 'put' : 'post';

        router[method as 'post' | 'put'](url, data, {
            onSuccess: () => {
                setProcessing(false);
                onOpenChange(false);
                setData({
                    code: '',
                    type: 'fixed_amount',
                    value: '',
                    min_order: '0',
                    max_discount: '',
                    usage_limit: '',
                    starts_at: '',
                    expires_at: '',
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
                    <DialogTitle>
                        {discount ? 'Edit Diskon' : 'Tambah Diskon'}
                    </DialogTitle>
                    <DialogDescription>
                        {discount
                            ? 'Perbarui detail kode promo ini.'
                            : 'Isi detail untuk kode promo baru.'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="code">Kode Promo</Label>
                        <Input
                            id="code"
                            value={data.code}
                            onChange={(e) =>
                                setData({ ...data, code: e.target.value })
                            }
                            placeholder="mis. HEMAT10"
                            required
                        />
                        {errors.code && <InputError message={errors.code} />}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="type">Jenis Diskon</Label>
                            <Select
                                value={data.type}
                                onValueChange={(value) =>
                                    setData({ ...data, type: value as any })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Pilih jenis" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="fixed_amount">
                                        Nominal Tetap (IDR)
                                    </SelectItem>
                                    <SelectItem value="percentage">
                                        Persentase (%)
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.type && (
                                <InputError message={errors.type} />
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="value">Nilai</Label>
                            <Input
                                id="value"
                                type="number"
                                step="0.01"
                                value={data.value}
                                onChange={(e) =>
                                    setData({ ...data, value: e.target.value })
                                }
                                required
                            />
                            {errors.value && (
                                <InputError message={errors.value} />
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="min_order">Min. Pesanan</Label>
                            <Input
                                id="min_order"
                                type="number"
                                step="0.01"
                                value={data.min_order}
                                onChange={(e) =>
                                    setData({
                                        ...data,
                                        min_order: e.target.value,
                                    })
                                }
                                required
                            />
                            {errors.min_order && (
                                <InputError message={errors.min_order} />
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="max_discount">
                                Max Diskon (Opsional)
                            </Label>
                            <Input
                                id="max_discount"
                                type="number"
                                step="0.01"
                                value={data.max_discount}
                                onChange={(e) =>
                                    setData({
                                        ...data,
                                        max_discount: e.target.value,
                                    })
                                }
                            />
                            {errors.max_discount && (
                                <InputError message={errors.max_discount} />
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="usage_limit">
                            Batas Penggunaan (Opsional)
                        </Label>
                        <Input
                            id="usage_limit"
                            type="number"
                            value={data.usage_limit}
                            onChange={(e) =>
                                setData({
                                    ...data,
                                    usage_limit: e.target.value,
                                })
                            }
                            placeholder="Kosongkan untuk unlimited"
                        />
                        {errors.usage_limit && (
                            <InputError message={errors.usage_limit} />
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="starts_at">Mulai (Opsional)</Label>
                            <Input
                                id="starts_at"
                                type="date"
                                value={data.starts_at}
                                onChange={(e) =>
                                    setData({
                                        ...data,
                                        starts_at: e.target.value,
                                    })
                                }
                            />
                            {errors.starts_at && (
                                <InputError message={errors.starts_at} />
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="expires_at">
                                Berakhir (Opsional)
                            </Label>
                            <Input
                                id="expires_at"
                                type="date"
                                value={data.expires_at}
                                onChange={(e) =>
                                    setData({
                                        ...data,
                                        expires_at: e.target.value,
                                    })
                                }
                            />
                            {errors.expires_at && (
                                <InputError message={errors.expires_at} />
                            )}
                        </div>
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
                            {discount ? 'Perbarui' : 'Buat'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
