import { Head, router } from '@inertiajs/react';
import { MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { DataTable } from '@/components/data-table';
import { getColumns, ReviewData } from './columns';
import { BreadcrumbItem, Category } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/admin/dashboard',
    },
    {
        title: 'Product Reviews',
        href: '/admin/product-reviews',
    },
];

interface Props {
    reviews: ReviewData[];
    categories: Category[];
    filters: {
        category?: string;
    };
}

export default function Index({ reviews, categories, filters }: Props) {
    const [activeCategory, setActiveCategory] = useState(filters.category || 'all');

    const handleFilter = (slug: string) => {
        setActiveCategory(slug);
        const params = slug !== 'all' ? { category: slug } : {};
        router.get('/admin/product-reviews', params, { preserveState: true });
    };

    const columns = getColumns();

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Product Reviews" />

            <div className="flex flex-col space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Product Reviews</h2>
                        <p className="text-muted-foreground">
                            Kelola semua ulasan produk dari pelanggan Anda di sini.
                        </p>
                    </div>
                    <div className="bg-primary/10 p-2 rounded-full">
                        <MessageSquare className="h-6 w-6 text-primary" />
                    </div>
                </div>

                {/* Category Filters */}
                <div className="flex items-center space-x-2 border-b border-border pb-4 overflow-x-auto no-scrollbar">
                    <Button
                        variant={activeCategory === 'all' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => handleFilter('all')}
                        className="rounded-full text-xs"
                    >
                        Semua Kategori
                    </Button>
                    {categories.map((cat) => (
                        <Button
                            key={cat.id}
                            variant={activeCategory === cat.slug ? 'default' : 'ghost'}
                            size="sm"
                            onClick={() => handleFilter(cat.slug)}
                            className="rounded-full text-xs whitespace-nowrap"
                        >
                            {cat.name}
                        </Button>
                    ))}
                </div>

                <div className="mt-4">
                    <DataTable columns={columns} data={reviews} />
                </div>
            </div>
        </AppLayout>
    );
}
