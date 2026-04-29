import { Head } from '@inertiajs/react';
import { LayoutGrid, Users, ShoppingBag, DollarSign, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ChartData {
    date: string;
    total: number;
}

interface StatsData {
    totalRevenue: number;
    totalCustomers: number;
    totalOrders: number;
    conversionRate: string;
}

interface TrendsData {
    revenue: string;
    customers: string;
    orders: string;
    conversion: string;
}

interface RecentOrder {
    id: number;
    total_price: string | number;
    status: string;
    created_at: string;
    user: {
        name: string;
    };
}

interface PageProps {
    chartData: ChartData[];
    statsData: StatsData;
    trends: TrendsData;
    recentOrders: RecentOrder[];
}

export default function AdminDashboard({ chartData, statsData, trends, recentOrders }: PageProps) {
    const formatRp = (value: number | string) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value));
    };

    const stats = [
        { title: 'Total Pendapatan', value: formatRp(statsData.totalRevenue), icon: DollarSign, trend: trends.revenue, color: 'text-emerald-600' },
        { title: 'Pelanggan Baru', value: statsData.totalCustomers.toString(), icon: Users, trend: trends.customers, color: 'text-blue-600' },
        { title: 'Total Pesanan', value: statsData.totalOrders.toString(), icon: ShoppingBag, trend: trends.orders, color: 'text-orange-600' },
        { title: 'Konversi', value: statsData.conversionRate, icon: TrendingUp, trend: trends.conversion, color: 'text-purple-600' },
    ];

    return (
        <>
            <Head title="Admin Dashboard" />
            <div className="flex flex-1 flex-col gap-6 p-6">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-bold tracking-tight">Admin Dashboard</h1>
                    <p className="text-muted-foreground text-sm">Selamat datang kembali di pusat kendali Loka Coffee.</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <div key={stat.title} className="bg-card text-card-foreground rounded-xl border p-6 shadow-sm transition-all hover:shadow-md">
                            <div className="flex items-center justify-between gap-2">
                                <div className={`rounded-lg bg-muted p-2 ${stat.color}`}>
                                    <stat.icon className="size-5" />
                                </div>
                                <span className={`text-xs font-medium ${stat.trend.startsWith('+') ? 'text-emerald-600' : stat.trend.startsWith('-') ? 'text-red-600' : 'text-muted-foreground'}`}>
                                    {stat.trend}
                                </span>
                            </div>
                            <div className="mt-4 flex flex-col gap-1">
                                <span className="text-muted-foreground text-sm font-medium">{stat.title}</span>
                                <span className="text-2xl font-bold">{stat.value}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                    <div className="bg-card text-card-foreground rounded-xl border shadow-sm md:col-span-4 p-6 flex flex-col">
                        <div className="flex flex-col gap-1 mb-4">
                            <h3 className="font-semibold leading-none tracking-tight text-lg font-bold">Ringkasan Penjualan</h3>
                            <p className="text-muted-foreground text-sm">Visualisasi penjualan Anda dalam 30 hari terakhir.</p>
                        </div>
                        <div className="h-[300px] w-full mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                                    <XAxis 
                                        dataKey="date" 
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#6b7280', fontSize: 12 }}
                                        dy={10}
                                        minTickGap={20}
                                    />
                                    <YAxis 
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#6b7280', fontSize: 12 }}
                                        tickFormatter={(value) => value.toString()}
                                        width={40}
                                    />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                                        formatter={(value: any) => [value, 'Total Pesanan']}
                                        labelStyle={{ color: '#374151', fontWeight: 'bold', marginBottom: '4px' }}
                                    />
                                    <Area 
                                        type="monotone" 
                                        dataKey="total" 
                                        stroke="#10b981" 
                                        strokeWidth={2}
                                        fillOpacity={1} 
                                        fill="url(#colorTotal)" 
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="bg-card text-card-foreground rounded-xl border shadow-sm md:col-span-3 p-6">
                        <div className="flex flex-col gap-1 mb-4">
                            <h3 className="font-semibold leading-none tracking-tight text-lg font-bold">Aktivitas Terakhir</h3>
                            <p className="text-muted-foreground text-sm">5 transaksi terbaru dari pelanggan.</p>
                        </div>
                        <div className="flex flex-col gap-4">
                            {recentOrders.length > 0 ? recentOrders.map((order) => (
                                <div key={order.id} className="flex items-center gap-4 border-b pb-3 last:border-0 last:pb-0">
                                    <div className="size-10 rounded-full bg-muted flex items-center justify-center font-bold text-xs uppercase">
                                        {order.user?.name ? order.user.name.substring(0, 2) : 'NN'}
                                    </div>
                                    <div className="flex-1 flex flex-col">
                                        <span className="text-sm font-medium">{order.user?.name || 'Unknown User'}</span>
                                        <span className="text-xs text-muted-foreground capitalize">Order #{order.id} - {order.status}</span>
                                    </div>
                                    <span className="text-sm font-bold">{formatRp(order.total_price)}</span>
                                </div>
                            )) : (
                                <div className="text-sm text-muted-foreground italic">Belum ada aktivitas.</div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

AdminDashboard.layout = () => ({
    breadcrumbs: [
        {
            title: 'Admin Dashboard',
            href: '/admin',
        },
    ],
});
