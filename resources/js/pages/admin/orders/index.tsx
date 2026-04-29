import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { DataTable } from '@/components/data-table';
import { getColumns } from './columns';
import { Order, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import OrderManageModal from '@/components/admin/order-manage-modal';
import OrderDetailModal from '@/components/admin/order-detail-modal';
import orderRoutes from '@/routes/orders';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/admin/dashboard',
    },
    {
        title: 'Orders',
        href: orderRoutes.index.url(),
    },
];

interface Props {
    orders: Order[];
}

export default function Index({ orders }: Props) {
    const [openManage, setOpenManage] = useState(false);
    const [openDetail, setOpenDetail] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    const handleManage = (order: Order) => {
        setSelectedOrder(order);
        setOpenManage(true);
    };

    const handleView = (order: Order) => {
        setSelectedOrder(order);
        setOpenDetail(true);
    };

    const columns = getColumns(handleManage, handleView);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Orders" />

            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">
                        Orders
                    </h2>
                    <p className="text-muted-foreground">
                        Manage customer orders and transaction history.
                    </p>
                </div>
            </div>

            <div className="mt-8">
                <DataTable columns={columns} data={orders} />
            </div>

            <OrderManageModal
                open={openManage}
                onOpenChange={setOpenManage}
                order={selectedOrder}
            />

            <OrderDetailModal
                open={openDetail}
                onOpenChange={setOpenDetail}
                order={selectedOrder}
            />
        </AppLayout>
    );
}
