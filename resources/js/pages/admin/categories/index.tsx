import { Head } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/data-table';
import { getColumns } from './columns';
import { Category, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import CategoryModal from '@/components/admin/category-modal';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/admin/dashboard',
    },
    {
        title: 'Categories',
        href: '/admin/categories',
    },
];

interface Props {
    categories: Category[];
}

export default function Index({ categories }: Props) {
    const [open, setOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(
        null,
    );

    const handleEdit = (category: Category) => {
        setSelectedCategory(category);
        setOpen(true);
    };

    const handleCreate = () => {
        setSelectedCategory(null);
        setOpen(true);
    };

    const columns = getColumns(handleEdit);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Categories" />

            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">
                        Categories
                    </h2>
                    <p className="text-muted-foreground">
                        Manage your menu categories here.
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button onClick={handleCreate}>
                        <Plus className="mr-2 h-4 w-4" /> Add Category
                    </Button>
                </div>
            </div>

            <div className="mt-8">
                <DataTable columns={columns} data={categories} />
            </div>

            <CategoryModal
                open={open}
                onOpenChange={setOpen}
                category={selectedCategory}
            />
        </AppLayout>
    );
}
