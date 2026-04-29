import { useForm, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { X, Plus, Trash2, AlertCircle } from 'lucide-react';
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Product, Category, ProductVariant } from '@/types';
import productRoutes from '@/routes/products';

interface VariantForm {
    id?: number;
    name: string;
    price_adjustment: string;
    is_available: boolean;
    sort_order: number;
    _destroy?: boolean;
}

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    product?: Product | null;
    categories: Category[];
}

export default function ProductModal({
    open,
    onOpenChange,
    product,
    categories,
}: Props) {
    const {
        data,
        setData,
        post,
        put,
        processing,
        errors,
        reset,
        clearErrors,
        setError,
    } = useForm({
        category_id: '',
        name: '',
        slug: '',
        description: '',
        base_price: '',
        is_available: true,
        is_bestseller: false,
        images: [] as File[],
        deleted_image_ids: [] as number[],
        variants: [] as VariantForm[],
        _method: 'POST' as 'POST' | 'PUT',
    });

    useEffect(() => {
        if (open) {
            clearErrors();
            if (product) {
                setData({
                    category_id: product.category_id?.toString() || '',
                    name: product.name || '',
                    slug: product.slug || '',
                    description: product.description || '',
                    base_price: product.base_price?.toString() || '',
                    is_available: product.is_available ?? true,
                    is_bestseller: product.is_bestseller ?? false,
                    images: [],
                    deleted_image_ids: [],
                    variants:
                        product.variants?.map((v) => ({
                            id: v.id,
                            name: v.name,
                            price_adjustment: v.price_adjustment?.toString(),
                            is_available: v.is_available,
                            sort_order: v.sort_order,
                        })) || [],
                    _method: 'PUT',
                });
            } else {
                setData({
                    category_id: '',
                    name: '',
                    slug: '',
                    description: '',
                    base_price: '',
                    is_available: true,
                    is_bestseller: false,
                    images: [],
                    deleted_image_ids: [],
                    variants: [],
                    _method: 'POST',
                });
            }
        }
    }, [open, product]);

    const addVariant = () => {
        setData('variants', [
            ...data.variants,
            {
                name: '',
                price_adjustment: '0',
                is_available: true,
                sort_order: data.variants.length,
            },
        ]);
    };

    const updateVariant = (
        index: number,
        field: keyof VariantForm,
        value: any,
    ) => {
        const updated = [...data.variants];
        updated[index] = { ...updated[index], [field]: value };
        setData('variants', updated);
    };

    const removeVariant = (index: number) => {
        const updated = [...data.variants];
        if (updated[index].id) {
            updated[index] = { ...updated[index], _destroy: true };
        } else {
            updated.splice(index, 1);
        }
        setData('variants', updated);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        clearErrors();

        const url = product
            ? productRoutes.update.url(product.id)
            : productRoutes.store.url();

        // Using post even for PUT because of multipart/form-data support
        post(url, {
            forceFormData: true,
            onSuccess: () => {
                onOpenChange(false);
            },
        });
    };

    const activeVariants = data.variants.filter((v) => !v._destroy);
    const fmt = (val: string) => {
        const num = parseFloat(val);
        if (isNaN(num)) return '';
        return (
            (num >= 0 ? '+' : '') +
            new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                maximumFractionDigits: 0,
            }).format(num)
        );
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>
                        {product ? 'Edit Produk' : 'Tambah Produk'}
                    </DialogTitle>
                    <DialogDescription>
                        {product
                            ? 'Perbarui detail produk ini.'
                            : 'Isi detail untuk produk baru.'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {Object.keys(errors).length > 0 && (
                        <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>Terjadi kesalahan</AlertTitle>
                            <AlertDescription>
                                Silakan periksa kembali data yang Anda masukkan.
                                Ada {Object.keys(errors).length} bidang yang
                                perlu diperbaiki.
                            </AlertDescription>
                        </Alert>
                    )}
                    {/* Kategori */}
                    <div className="space-y-2">
                        <Label htmlFor="category_id">Kategori</Label>
                        <Select
                            value={data.category_id}
                            onValueChange={(value) =>
                                setData({ ...data, category_id: value })
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih kategori" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map((category) => (
                                    <SelectItem
                                        key={category.id}
                                        value={category.id.toString()}
                                    >
                                        {category.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.category_id && (
                            <InputError message={errors.category_id} />
                        )}
                    </div>

                    {/* Nama */}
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

                    {/* Slug */}
                    <div className="space-y-2">
                        <Label htmlFor="slug">Slug (Opsional)</Label>
                        <Input
                            id="slug"
                            value={data.slug}
                            onChange={(e) =>
                                setData({ ...data, slug: e.target.value })
                            }
                            placeholder="nama-produk"
                        />
                        {errors.slug && <InputError message={errors.slug} />}
                    </div>

                    {/* Deskripsi */}
                    <div className="space-y-2">
                        <Label htmlFor="description">
                            Deskripsi (Opsional)
                        </Label>
                        <Textarea
                            id="description"
                            value={data.description}
                            onChange={(e) =>
                                setData({
                                    ...data,
                                    description: e.target.value,
                                })
                            }
                            rows={3}
                        />
                        {errors.description && (
                            <InputError message={errors.description} />
                        )}
                    </div>

                    {/* Harga Dasar */}
                    <div className="space-y-2">
                        <Label htmlFor="base_price">Harga Dasar</Label>
                        <Input
                            id="base_price"
                            type="number"
                            step="0.01"
                            value={data.base_price}
                            onChange={(e) =>
                                setData({ ...data, base_price: e.target.value })
                            }
                            required
                        />
                        {errors.base_price && (
                            <InputError message={errors.base_price} />
                        )}
                    </div>

                    {/* Tersedia */}
                    <div className="space-y-2">
                        <label className="flex cursor-pointer items-center gap-2">
                            <input
                                type="checkbox"
                                checked={data.is_available}
                                onChange={(e) =>
                                    setData({
                                        ...data,
                                        is_available: e.target.checked,
                                    })
                                }
                                className="rounded"
                            />
                            <span className="text-sm">Tersedia</span>
                        </label>
                        {errors.is_available && (
                            <InputError message={errors.is_available} />
                        )}
                    </div>

                    {/* Bestseller */}
                    <div className="space-y-2">
                        <label className="flex cursor-pointer items-center gap-2">
                            <input
                                type="checkbox"
                                checked={data.is_bestseller}
                                onChange={(e) =>
                                    setData({
                                        ...data,
                                        is_bestseller: e.target.checked,
                                    })
                                }
                                className="rounded"
                            />
                            <span className="text-sm">Bestseller</span>
                        </label>
                        {errors.is_bestseller && (
                            <InputError message={errors.is_bestseller} />
                        )}
                    </div>

                    {/* Gambar */}
                    <div className="space-y-2">
                        <Label htmlFor="images">Gambar Produk</Label>
                        <Input
                            id="images"
                            type="file"
                            multiple
                            onChange={(e) => {
                                const files = e.target.files;
                                if (files)
                                    setData({
                                        ...data,
                                        images: Array.from(files),
                                    });
                            }}
                            accept="image/*"
                        />
                        {errors.images && (
                            <InputError message={errors.images} />
                        )}

                        {product?.images && product.images.length > 0 && (
                            <div className="mt-4">
                                <p className="mb-2 text-sm font-medium">
                                    Gambar Saat Ini:
                                </p>
                                <div className="grid grid-cols-4 gap-4">
                                    {product.images.map((img) => (
                                        <div
                                            key={img.id}
                                            className={`group relative aspect-square overflow-hidden rounded-md border ${data.deleted_image_ids.includes(img.id) ? 'opacity-30 grayscale' : ''}`}
                                        >
                                            <img
                                                src={img.image_url}
                                                alt={
                                                    img.alt_text || product.name
                                                }
                                                className="h-full w-full object-cover"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const newDeletedIds =
                                                        data.deleted_image_ids.includes(
                                                            img.id,
                                                        )
                                                            ? data.deleted_image_ids.filter(
                                                                  (id) =>
                                                                      id !==
                                                                      img.id,
                                                              )
                                                            : [
                                                                  ...data.deleted_image_ids,
                                                                  img.id,
                                                              ];
                                                    setData({
                                                        ...data,
                                                        deleted_image_ids:
                                                            newDeletedIds,
                                                    });
                                                }}
                                                className="absolute top-1 right-1 rounded-full bg-red-500 p-1 text-white opacity-100 transition-opacity hover:bg-red-600 sm:opacity-0 sm:group-hover:opacity-100"
                                                title={
                                                    data.deleted_image_ids.includes(
                                                        img.id,
                                                    )
                                                        ? 'Batal Hapus'
                                                        : 'Tandai Dihapus'
                                                }
                                            >
                                                <X
                                                    size={12}
                                                    className={
                                                        data.deleted_image_ids.includes(
                                                            img.id,
                                                        )
                                                            ? 'rotate-45'
                                                            : ''
                                                    }
                                                />
                                            </button>
                                            {data.deleted_image_ids.includes(
                                                img.id,
                                            ) && (
                                                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                                    <span className="rounded bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white uppercase">
                                                        Dihapus
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {data.images.length > 0 && (
                            <div className="mt-4">
                                <p className="mb-2 text-sm font-medium">
                                    Preview Gambar Baru:
                                </p>
                                <div className="grid grid-cols-4 gap-4">
                                    {data.images.map((file, index) => (
                                        <div
                                            key={index}
                                            className="group relative aspect-square overflow-hidden rounded-md border"
                                        >
                                            <img
                                                src={URL.createObjectURL(file)}
                                                alt="preview"
                                                className="h-full w-full object-cover"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const newImages = [
                                                        ...data.images,
                                                    ];
                                                    newImages.splice(index, 1);
                                                    setData({
                                                        ...data,
                                                        images: newImages,
                                                    });
                                                }}
                                                className="absolute top-1 right-1 rounded-full bg-gray-500 p-1 text-white hover:bg-gray-600"
                                            >
                                                <X size={12} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* ===== VARIANTS ===== */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <Label>Varian Produk</Label>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={addVariant}
                                className="h-7 gap-1 text-xs"
                            >
                                <Plus size={12} />
                                Tambah Varian
                            </Button>
                        </div>

                        {activeVariants.length === 0 && (
                            <p className="rounded-md border border-dashed p-4 text-center text-xs text-muted-foreground">
                                Belum ada varian. Klik "Tambah Varian" untuk
                                menambahkan.
                            </p>
                        )}

                        <div className="space-y-2">
                            {data.variants.map((variant, index) => {
                                if (variant._destroy) return null;
                                return (
                                    <div
                                        key={index}
                                        className="rounded-lg border bg-muted/40 p-3"
                                    >
                                        <div className="mb-2 flex items-center justify-between">
                                            <span className="text-xs font-medium">
                                                Varian{' '}
                                                {activeVariants.indexOf(
                                                    variant,
                                                ) + 1}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeVariant(index)
                                                }
                                                className="text-muted-foreground hover:text-red-500"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="space-y-1">
                                                <Label className="text-xs">
                                                    Nama
                                                </Label>
                                                <Input
                                                    value={variant.name}
                                                    onChange={(e) =>
                                                        updateVariant(
                                                            index,
                                                            'name',
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Regular, Large, XL..."
                                                    className="h-8 text-sm"
                                                />
                                                {errors[
                                                    `variants.${index}.name`
                                                ] && (
                                                    <InputError
                                                        message={
                                                            errors[
                                                                `variants.${index}.name`
                                                            ]
                                                        }
                                                    />
                                                )}
                                            </div>
                                            <div className="space-y-1">
                                                <Label className="text-xs">
                                                    Penyesuaian Harga
                                                    {variant.price_adjustment && (
                                                        <span className="ml-1 font-normal text-muted-foreground">
                                                            (
                                                            {fmt(
                                                                variant.price_adjustment,
                                                            )}
                                                            )
                                                        </span>
                                                    )}
                                                </Label>
                                                <Input
                                                    type="number"
                                                    step="0.01"
                                                    value={
                                                        variant.price_adjustment
                                                    }
                                                    onChange={(e) =>
                                                        updateVariant(
                                                            index,
                                                            'price_adjustment',
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="0 / 5000 / -2000"
                                                    className="h-8 text-sm"
                                                />
                                                {errors[
                                                    `variants.${index}.price_adjustment`
                                                ] && (
                                                    <InputError
                                                        message={
                                                            errors[
                                                                `variants.${index}.price_adjustment`
                                                            ]
                                                        }
                                                    />
                                                )}
                                            </div>
                                        </div>

                                        <div className="mt-2 flex items-center gap-4">
                                            <div className="flex items-center gap-1.5">
                                                <input
                                                    type="checkbox"
                                                    id={`variant-available-${index}`}
                                                    checked={
                                                        variant.is_available
                                                    }
                                                    onChange={(e) =>
                                                        updateVariant(
                                                            index,
                                                            'is_available',
                                                            e.target.checked,
                                                        )
                                                    }
                                                    className="rounded"
                                                />
                                                <label
                                                    htmlFor={`variant-available-${index}`}
                                                    className="cursor-pointer text-xs"
                                                >
                                                    Tersedia
                                                </label>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Label className="text-xs">
                                                    Urutan
                                                </Label>
                                                <Input
                                                    type="number"
                                                    value={variant.sort_order}
                                                    onChange={(e) =>
                                                        updateVariant(
                                                            index,
                                                            'sort_order',
                                                            parseInt(
                                                                e.target.value,
                                                            ) || 0,
                                                        )
                                                    }
                                                    className="h-7 w-16 text-xs"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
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
                            {product ? 'Perbarui' : 'Buat'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
