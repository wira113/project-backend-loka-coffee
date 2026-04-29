import { Head, router } from '@inertiajs/react';
import { Plus, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/data-table';
import { getColumns } from './columns';
import { BookingPackage, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import bookingPackageRoutes from '@/routes/booking-packages';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/admin/dashboard',
    },
    {
        title: 'Booking Packages',
        href: bookingPackageRoutes.index.url(),
    },
];

interface Props {
    bookingPackages: BookingPackage[];
}

export default function Index({ bookingPackages }: Props) {
    const handleEdit = (bookingPackage: BookingPackage) => {
        router.get(bookingPackageRoutes.edit.url(bookingPackage.id));
    };

    const handleCreate = () => {
        router.get(bookingPackageRoutes.create.url());
    };

    const columns = getColumns(handleEdit);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Booking Packages" />

            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-primary">Booking Packages</h2>
                    <p className="text-muted-foreground text-sm">
                        Manage your reservation packages, pricing, and availability here.
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button onClick={handleCreate}>
                        <Plus className="mr-2 h-4 w-4" /> Add Package
                    </Button>
                </div>
            </div>

            <div className="mt-8">
                {bookingPackages.length > 0 ? (
                    <DataTable columns={columns} data={bookingPackages} />
                ) : (
                    <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border border-dashed py-20 text-center">
                        <div className="bg-muted flex h-16 w-16 items-center justify-center rounded-full">
                            <Package className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">No packages yet</h3>
                            <p className="text-muted-foreground max-w-sm text-sm">
                                You haven't defined any booking packages. Create your first one to start accepting reservations.
                            </p>
                        </div>
                        <Button onClick={handleCreate} size="lg">
                            <Plus className="mr-2 h-4 w-4" /> Create My First Package
                        </Button>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
