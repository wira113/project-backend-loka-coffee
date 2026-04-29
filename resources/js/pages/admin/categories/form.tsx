import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Category, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { FormEventHandler } from 'react';
import categoryRoutes from '@/routes/categories';

interface Props {
    category: Category | null;
}

export default function Form({ category }: Props) {
    const { data, setData, post, put, processing, errors } = useForm({
        name: category?.name || '',
        slug: category?.slug || '',
        sort_order: category?.sort_order || 0,
        icon_url: null as File | null,
        _method: category ? 'PUT' : 'POST',
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Categories', href: categoryRoutes.index.url() },
        { title: category ? 'Edit Category' : 'Add Category', href: '#' },
    ];

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        if (category) {
            post(categoryRoutes.update.url(category.id), {
                forceFormData: true,
            });
        } else {
            post(categoryRoutes.store.url());
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={category ? 'Edit Category' : 'Add Category'} />

            <div className="mx-auto max-w-7xl!">
                <Card className="mx-auto max-w-7xl!">
                    <CardHeader>
                        <CardTitle>
                            {category ? 'Edit Category' : 'Add Category'}
                        </CardTitle>
                        <CardDescription>
                            {category
                                ? 'Update the details for this category.'
                                : 'Fill in the details for the new category.'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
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
                                    placeholder="category-name"
                                />
                                {errors.slug && (
                                    <p className="text-sm text-red-500">
                                        {errors.slug}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="sort_order">Sort Order</Label>
                                <Input
                                    id="sort_order"
                                    type="number"
                                    value={data.sort_order}
                                    onChange={(e) =>
                                        setData(
                                            'sort_order',
                                            parseInt(e.target.value),
                                        )
                                    }
                                />
                                {errors.sort_order && (
                                    <p className="text-sm text-red-500">
                                        {errors.sort_order}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="icon_url">Category Icon</Label>
                                <Input
                                    id="icon_url"
                                    type="file"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) {
                                            setData('icon_url', file);
                                        }
                                    }}
                                    accept="image/*"
                                />
                                {errors.icon_url && (
                                    <p className="text-sm text-red-500">
                                        {errors.icon_url}
                                    </p>
                                )}

                                {category?.icon_url && !data.icon_url && (
                                    <div className="mt-4">
                                        <p className="mb-2 text-sm font-medium">
                                            Current Icon:
                                        </p>
                                        <div className="relative h-24 w-24 overflow-hidden rounded-md border">
                                            <img
                                                src={category.icon_url}
                                                alt={category.name}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                    </div>
                                )}

                                {data.icon_url && (
                                    <div className="mt-4">
                                        <p className="mb-2 text-sm font-medium">
                                            New Icon Preview:
                                        </p>
                                        <div className="relative h-24 w-24 overflow-hidden rounded-md border">
                                            <img
                                                src={URL.createObjectURL(
                                                    data.icon_url,
                                                )}
                                                alt="preview"
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-end space-x-2">
                                <Button variant="outline" asChild>
                                    <a href={categoryRoutes.index.url()}>
                                        Cancel
                                    </a>
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {category ? 'Update' : 'Create'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
