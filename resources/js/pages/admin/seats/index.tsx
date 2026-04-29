import { Head } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/data-table';
import { getColumns } from './columns';
import { Seat, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import SeatModal from '@/components/admin/seat-modal';
import seatRoutes from '@/routes/seats';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/admin/dashboard',
    },
    {
        title: 'Seats',
        href: seatRoutes.index.url(),
    },
];

interface Props {
    seats: Seat[];
}

export default function Index({ seats }: Props) {
    const [open, setOpen] = useState(false);
    const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null);

    const handleEdit = (seat: Seat) => {
        setSelectedSeat(seat);
        setOpen(true);
    };

    const handleCreate = () => {
        setSelectedSeat(null);
        setOpen(true);
    };

    const columns = getColumns(handleEdit);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Seats" />

            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Seats</h2>
                    <p className="text-muted-foreground">
                        Manage your cafe seating and table layout here.
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button onClick={handleCreate}>
                        <Plus className="mr-2 h-4 w-4" /> Add Seat
                    </Button>
                </div>
            </div>

            <div className="mt-8">
                <DataTable columns={columns} data={seats} />
            </div>

            <SeatModal
                open={open}
                onOpenChange={setOpen}
                seat={selectedSeat}
            />
        </AppLayout>
    );
}
