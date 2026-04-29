import { Head } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/data-table';
import { getColumns } from './columns';
import { Discount, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import DiscountModal from '@/components/admin/discount-modal';
import discountRoutes from '@/routes/discounts';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/admin/dashboard',
    },
    {
        title: 'Discounts',
        href: discountRoutes.index.url(),
    },
];

interface Props {
    discounts: Discount[];
}

export default function Index({ discounts }: Props) {
    const [open, setOpen] = useState(false);
    const [selectedDiscount, setSelectedDiscount] = useState<Discount | null>(null);

    const handleEdit = (discount: Discount) => {
        setSelectedDiscount(discount);
        setOpen(true);
    };

    const handleCreate = () => {
        setSelectedDiscount(null);
        setOpen(true);
    };

    const columns = getColumns(handleEdit);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Discounts" />

            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Discounts</h2>
                    <p className="text-muted-foreground">
                        Manage promotional codes and special offers here.
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button onClick={handleCreate}>
                        <Plus className="mr-2 h-4 w-4" /> Add Discount
                    </Button>
                </div>
            </div>

            <div className="mt-8">
                <DataTable columns={columns} data={discounts} />
            </div>

            <DiscountModal
                open={open}
                onOpenChange={setOpen}
                discount={selectedDiscount}
            />
        </AppLayout>
    );
}
