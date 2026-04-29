import { Form, router } from '@inertiajs/react';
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
import { Category } from '@/types';
import categoryRoutes from '@/routes/categories';

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    category?: Category | null;
}

export default function CategoryModal({ open, onOpenChange, category }: Props) {
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [data, setData] = useState({
        name: category?.name || '',
        slug: category?.slug || '',
        sort_order: category?.sort_order || 0,
    });

    useEffect(() => {
        if (open) {
            setData({
                name: category?.name || '',
                slug: category?.slug || '',
                sort_order: category?.sort_order || 0,
            });
            setErrors({});
        }
    }, [open, category]);
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        const url = category
            ? categoryRoutes.update.url(category.id)
            : categoryRoutes.store.url();
        const method = category ? 'put' : 'post';

        router[method as 'post' | 'put'](url, data, {
            onSuccess: () => {
                setProcessing(false);
                onOpenChange(false);
                setData({ name: '', slug: '', sort_order: 0 });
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
                        {category ? 'Edit Kategori' : 'Tambah Kategori'}
                    </DialogTitle>
                    <DialogDescription>
                        {category
                            ? 'Perbarui detail kategori ini.'
                            : 'Isi detail untuk kategori baru.'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">Nama</Label>
                        <Input
                            id="name"
                            value={data.name}
                            onChange={(e) =>
                                setData({ ...data, name: e.target.value })
                            }
                            required
                        />
                        {errors.name && <InputError message={errors.name} />}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="slug">Slug (Opsional)</Label>
                        <Input
                            id="slug"
                            value={data.slug}
                            onChange={(e) =>
                                setData({ ...data, slug: e.target.value })
                            }
                            placeholder="kategori-nama"
                        />
                        {errors.slug && <InputError message={errors.slug} />}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="sort_order">Urutan Sorting</Label>
                        <Input
                            id="sort_order"
                            type="number"
                            value={data.sort_order}
                            onChange={(e) =>
                                setData({
                                    ...data,
                                    sort_order: parseInt(e.target.value),
                                })
                            }
                        />
                        {errors.sort_order && (
                            <InputError message={errors.sort_order} />
                        )}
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
                            {category ? 'Perbarui' : 'Buat'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
