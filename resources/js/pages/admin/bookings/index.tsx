import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { DataTable } from '@/components/data-table';
import { getColumns } from './columns';
import { Booking, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import BookingManageModal from '@/components/admin/booking-manage-modal';
import bookingRoutes from '@/routes/bookings';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/admin/dashboard',
    },
    {
        title: 'Bookings',
        href: bookingRoutes.index.url(),
    },
];

interface Props {
    bookings: Booking[];
}

export default function Index({ bookings }: Props) {
    const [open, setOpen] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(
        null,
    );

    const handleManage = (booking: Booking) => {
        setSelectedBooking(booking);
        setOpen(true);
    };

    const columns = getColumns(handleManage);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Reservations" />

            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">
                        Booking Reservations
                    </h2>
                    <p className="text-muted-foreground">
                        Manage customer bookings and reservation statuses.
                    </p>
                </div>
            </div>

            <div className="mt-8">
                <DataTable columns={columns} data={bookings} />
            </div>

            <BookingManageModal
                open={open}
                onOpenChange={setOpen}
                booking={selectedBooking}
            />
        </AppLayout>
    );
}
