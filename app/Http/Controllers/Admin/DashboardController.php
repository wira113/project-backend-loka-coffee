<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\Order;
use App\Models\User;

class DashboardController extends Controller
{
    /**
     * Display the admin dashboard.
     */
    public function index(): Response
    {
        $now = now();
        $startOfThisMonth = $now->copy()->startOfMonth();
        $startOfLastMonth = $now->copy()->subMonth()->startOfMonth();
        $endOfLastMonth = $now->copy()->subMonth()->endOfMonth();

        // 1. Revenue
        $totalRevenue = Order::where('status', 'completed')->sum('grand_total');
        $revenueThisMonth = Order::where('status', 'completed')->where('created_at', '>=', $startOfThisMonth)->sum('grand_total');
        $revenueLastMonth = Order::where('status', 'completed')->whereBetween('created_at', [$startOfLastMonth, $endOfLastMonth])->sum('grand_total');
        $revenueTrend = $this->calculateTrend($revenueThisMonth, $revenueLastMonth);

        // 2. Customers
        $totalCustomers = User::where('role', 'customer')->count();
        $customersThisMonth = User::where('role', 'customer')->where('created_at', '>=', $startOfThisMonth)->count();
        $customersLastMonth = User::where('role', 'customer')->whereBetween('created_at', [$startOfLastMonth, $endOfLastMonth])->count();
        $customersTrend = $this->calculateTrend($customersThisMonth, $customersLastMonth);

        // 3. Orders
        $totalOrders = Order::count();
        $ordersThisMonth = Order::where('created_at', '>=', $startOfThisMonth)->count();
        $ordersLastMonth = Order::whereBetween('created_at', [$startOfLastMonth, $endOfLastMonth])->count();
        $ordersTrend = $this->calculateTrend($ordersThisMonth, $ordersLastMonth);

        // 4. Conversion
        $totalCompletedOrders = Order::where('status', 'completed')->count();
        $conversionRate = $totalOrders > 0 ? round(($totalCompletedOrders / $totalOrders) * 100, 1) : 0;
        
        $completedThisMonth = Order::where('status', 'completed')->where('created_at', '>=', $startOfThisMonth)->count();
        $completedLastMonth = Order::where('status', 'completed')->whereBetween('created_at', [$startOfLastMonth, $endOfLastMonth])->count();
        
        $conversionThisMonth = $ordersThisMonth > 0 ? ($completedThisMonth / $ordersThisMonth) * 100 : 0;
        $conversionLastMonth = $ordersLastMonth > 0 ? ($completedLastMonth / $ordersLastMonth) * 100 : 0;
        $conversionTrend = $this->formatTrend($conversionThisMonth - $conversionLastMonth);

        // Get 5 recent orders
        $recentOrders = Order::with('user')
            ->latest()
            ->take(5)
            ->get();

        // Get sales data for the last 30 days
        $thirtyDaysAgo = now()->subDays(29)->startOfDay();
        
        $salesDataRaw = Order::where('created_at', '>=', $thirtyDaysAgo)
            ->selectRaw('DATE(created_at) as date, COUNT(id) as total')
            ->groupBy('date')
            ->orderBy('date')
            ->get()
            ->pluck('total', 'date');

        $chartData = [];
        for ($i = 0; $i < 30; $i++) {
            $dateObj = $thirtyDaysAgo->copy()->addDays($i);
            $dateString = $dateObj->format('Y-m-d');
            $chartData[] = [
                'date' => $dateObj->format('d/m'),
                'total' => (float) ($salesDataRaw[$dateString] ?? 0)
            ];
        }

        return Inertia::render('admin/dashboard', [
            'chartData' => $chartData,
            'statsData' => [
                'totalRevenue' => (float)$totalRevenue,
                'totalCustomers' => $totalCustomers,
                'totalOrders' => $totalOrders,
                'conversionRate' => $conversionRate . '%',
            ],
            'trends' => [
                'revenue' => $revenueTrend,
                'customers' => $customersTrend,
                'orders' => $ordersTrend,
                'conversion' => $conversionTrend,
            ],
            'recentOrders' => $recentOrders,
        ]);
    }

    private function calculateTrend($current, $previous): string
    {
        if ($previous == 0) {
            return $current > 0 ? '+100%' : '0%';
        }
        $trend = (($current - $previous) / $previous) * 100;
        return $this->formatTrend($trend);
    }

    private function formatTrend($value): string
    {
        $rounded = round($value, 1);
        if ($rounded > 0) {
            return '+' . $rounded . '%';
        }
        return $rounded . '%';
    }
}
