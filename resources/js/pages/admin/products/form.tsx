import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Product, Category, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { FormEventHandler } from 'react';
import productRoutes from '@/routes/products';

interface Props {
    product: Product | null;
    categories: Category[];
}

export default function Form({ product, categories }: Props) {
    const { data, setData, post, put, processing, errors } = useForm({
        category_id: product?.category_id?.toString() || '',
        name: product?.name || '',
        slug: product?.slug || '',
        description: product?.description || '',
        base_price: product?.base_price || '',
        is_available: product?.is_available ?? true,
        is_bestseller: product?.is_bestseller ?? false,
        images: [] as File[],
        deleted_image_ids: [] as number[],
        _method: product ? 'PUT' : 'POST',
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Products', href: productRoutes.index.url() },
        { title: product ? 'Edit Product' : 'Add Product', href: '#' },
    ];

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        if (product) {
            post(productRoutes.update.url(product.id), {
                forceFormData: true,
            });
        } else {
            post(productRoutes.store.url());
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={product ? 'Edit Product' : 'Add Product'} />

            <div className="mx-auto max-w-2xl pb-10">
                <Card>
                    <CardHeader>
                        <CardTitle>
                            {product ? 'Edit Product' : 'Add Product'}
                        </CardTitle>
                        <CardDescription>
                            {product
                                ? 'Update the details for this product.'
                                : 'Fill in the details for the new product.'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="category_id">Category</Label>
                                <Select
                                    value={data.category_id}
                                    onValueChange={(value) =>
                                        setData('category_id', value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a category" />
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
                                    <p className="text-sm text-red-500">
                                        {errors.category_id}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                    required
                                />
                                {errors.name && (
                                    <p className="text-sm text-red-500">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="slug">Slug (Optional)</Label>
                                <Input
                                    id="slug"
                                    value={data.slug}
                                    onChange={(e) =>
                                        setData('slug', e.target.value)
                                    }
                                    placeholder="product-name"
                                />
                                {errors.slug && (
                                    <p className="text-sm text-red-500">
                                        {errors.slug}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">
                                    Description (Optional)
                                </Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) =>
                                        setData('description', e.target.value)
                                    }
                                    rows={4}
                                />
                                {errors.description && (
                                    <p className="text-sm text-red-500">
                                        {errors.description}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="base_price">Base Price</Label>
                                <Input
                                    id="base_price"
                                    type="number"
                                    step="0.01"
                                    value={data.base_price}
                                    onChange={(e) =>
                                        setData('base_price', e.target.value)
                                    }
                                    required
                                />
                                {errors.base_price && (
                                    <p className="text-sm text-red-500">
                                        {errors.base_price}
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-row items-center space-y-0 space-x-3 rounded-md border p-4">
                                <Checkbox
                                    id="is_available"
                                    checked={data.is_available}
                                    onCheckedChange={(checked) =>
                                        setData(
                                            'is_available',
                                            checked as boolean,
                                        )
                                    }
                                />
                                <div className="space-y-1 leading-none">
                                    <Label htmlFor="is_available">
                                        Available
                                    </Label>
                                    <p className="text-sm text-muted-foreground">
                                        Check if this product is currently
                                        available for ordering.
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-row items-center space-y-0 space-x-3 rounded-md border p-4">
                                <Checkbox
                                    id="is_bestseller"
                                    checked={data.is_bestseller}
                                    onCheckedChange={(checked) =>
                                        setData(
                                            'is_bestseller',
                                            checked as boolean,
                                        )
                                    }
                                />
                                <div className="space-y-1 leading-none">
                                    <Label htmlFor="is_bestseller">
                                        Bestseller
                                    </Label>
                                    <p className="text-sm text-muted-foreground">
                                        Mark this product as a bestseller.
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="images">Product Images</Label>
                                <Input
                                    id="images"
                                    type="file"
                                    multiple
                                    onChange={(e) => {
                                        const files = e.target.files;
                                        if (files) {
                                            setData('images', Array.from(files));
                                        }
                                    }}
                                    accept="image/*"
                                />
                                {errors.images && (
                                    <p className="text-sm text-red-500">
                                        {errors.images}
                                    </p>
                                )}
                                
                                {product?.images && product.images.length > 0 && (
                                    <div className="mt-4">
                                        <p className="text-sm font-medium mb-2">Existing Images:</p>
                                        <div className="grid grid-cols-4 gap-4">
                                            {product.images.map((img) => (
                                                <div 
                                                    key={img.id} 
                                                    className={`relative aspect-square rounded-md overflow-hidden border group ${data.deleted_image_ids.includes(img.id) ? 'opacity-30 grayscale' : ''}`}
                                                >
                                                    <img 
                                                        src={img.image_url} 
                                                        alt={img.alt_text || product.name} 
                                                        className="object-cover w-full h-full"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const newDeletedIds = data.deleted_image_ids.includes(img.id)
                                                                ? data.deleted_image_ids.filter(id => id !== img.id)
                                                                : [...data.deleted_image_ids, img.id];
                                                            setData('deleted_image_ids', newDeletedIds);
                                                        }}
                                                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                                                        title={data.deleted_image_ids.includes(img.id) ? "Undo Delete" : "Mark for Deletion"}
                                                    >
                                                        <X size={12} className={data.deleted_image_ids.includes(img.id) ? 'rotate-45' : ''} />
                                                    </button>
                                                    {data.deleted_image_ids.includes(img.id) && (
                                                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                                            <span className="bg-red-500 text-white px-2 py-0.5 text-[10px] rounded uppercase font-bold">Deleted</span>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                
                                {data.images.length > 0 && (
                                    <div className="mt-4">
                                        <p className="text-sm font-medium mb-2">New Images Preview:</p>
                                        <div className="grid grid-cols-4 gap-4">
                                            {data.images.map((file, index) => (
                                                <div key={index} className="relative aspect-square rounded-md overflow-hidden border group">
                                                    <img 
                                                        src={URL.createObjectURL(file)} 
                                                        alt="preview" 
                                                        className="object-cover w-full h-full"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const newImages = [...data.images];
                                                            newImages.splice(index, 1);
                                                            setData('images', newImages);
                                                        }}
                                                        className="absolute top-1 right-1 bg-gray-500 text-white rounded-full p-1 opacity-100 hover:bg-gray-600"
                                                        title="Remove"
                                                    >
                                                        <X size={12} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-end space-x-2">
                                <Button variant="outline" asChild>
                                    <a href={productRoutes.index.url()}>
                                        Cancel
                                    </a>
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {product ? 'Update' : 'Create'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
