# 📦 Orders - Index Page

## 🎯 Deskripsi Lengkap

**Purpose:** Dashboard manajemen pesanan terpusat untuk tracking order dari customer checkout hingga delivery/completion dengan real-time status dan payment tracking.

> [!TIP]
> **Deskripsi Umum:**
> Halaman manajemen pesanan/order restaurant. Admin dapat view, search, filter, dan change order status dari halaman ini.

---

## 🎯 Index Page Features

### **Dashboard Metrics**
```tsx
<div className="grid grid-cols-5 gap-4 md:grid-cols-2 mb-6">
    <MetricCard label="Total Orders" value={stats.totalOrders} />
    <MetricCard label="Today's Orders" value={stats.todayOrders} trend="↑ 12%" />
    <MetricCard label="Revenue" value={formatCurrency(stats.totalRevenue)} />
    <MetricCard label="Pending" value={stats.pendingOrders} color="amber" />
    <MetricCard label="Completed" value={stats.completedOrders} color="green" />
</div>
```

### **Main Display**
- **Table Layout**: Advanced order list dengan real-time status
- **Sorting**: By order date, total, status, customer
- **Search**: By order ID, customer name, phone
- **Filters**: By status, payment status, date range, payment method
- **Pagination**: Default 25 per page

---

## 📊 Table Structure

| Column | Type | Sortable | Filterable |
|--------|------|----------|-----------|
| **Order ID** | Text | Yes | Via search |
| **Customer** | Text | Yes | Via search |
| **Date** | DateTime | Yes | Range filter |
| **Items** | Number | Yes | No |
| **Total** | Currency | Yes | No |
| **Payment** | Badge | Yes | Yes (Status) |
| **Status** | Badge | Yes | Yes (Order status) |
| **Actions** | Buttons | No | No |

---

## 🔍 Advanced Filters

```tsx
<div className="bg-white border rounded-lg p-4 mb-6 space-y-4">
    <div className="grid grid-cols-3 gap-4">
        <div>
            <label className="block text-sm font-semibold mb-2">Order Status</label>
            <select onChange={(e) => filterByStatus(e.target.value)} className="w-full border rounded px-3 py-2">
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="preparing">Preparing</option>
                <option value="ready">Ready for pickup</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
            </select>
        </div>
        
        <div>
            <label className="block text-sm font-semibold mb-2">Payment Status</label>
            <select onChange={(e) => filterByPaymentStatus(e.target.value)} className="w-full border rounded px-3 py-2">
                <option value="">All Payment</option>
                <option value="unpaid">Unpaid</option>
                <option value="partially_paid">Partially Paid</option>
                <option value="paid">Paid</option>
                <option value="refunded">Refunded</option>
            </select>
        </div>
        
        <div>
            <label className="block text-sm font-semibold mb-2">Payment Method</label>
            <select onChange={(e) => filterByPaymentMethod(e.target.value)} className="w-full border rounded px-3 py-2">
                <option value="">All Methods</option>
                <option value="cash">Cash</option>
                <option value="card">Card</option>
                <option value="bank_transfer">Bank Transfer</option>
                <option value="e_wallet">E-Wallet</option>
            </select>
        </div>
    </div>
    
    <div className="grid grid-cols-2 gap-4">
        <input type="date" onChange={(e) => filterFromDate(e.target.value)} placeholder="From date" className="border rounded px-3 py-2" />
        <input type="date" onChange={(e) => filterToDate(e.target.value)} placeholder="To date" className="border rounded px-3 py-2" />
    </div>
</div>
```

---

## 🎨 Status Indicators

### **Order Status Badge**
```tsx
const statusBadges = {
    pending: { color: 'yellow', label: 'Pending', icon: '⏱️' },
    confirmed: { color: 'green', label: 'Confirmed', icon: '✓' },
    preparing: { color: 'blue', label: 'Preparing', icon: '👨‍🍳' },
    ready: { color: 'indigo', label: 'Ready', icon: '📦' },
    completed: { color: 'gray', label: 'Completed', icon: '✓✓' },
    cancelled: { color: 'red', label: 'Cancelled', icon: '✕' },
};
```

### **Payment Status Indicator**
```tsx
<div className="flex items-center gap-2">
    <span className={`w-2 h-2 rounded-full ${
        order.payment_status === 'paid' ? 'bg-green-500' :
        order.payment_status === 'partially_paid' ? 'bg-amber-500' :
        'bg-red-500'
    }`}></span>
    <span className="text-sm font-semibold">
        {order.payment_status === 'paid' ? 'Paid' :
         order.payment_status === 'partially_paid' ? `Partially Paid (Rp ${formatCurrency(order.paid_amount)})` :
         'Unpaid'}
    </span>
</div>
```

---

## 📱 Mobile Card View

```tsx
<div className="bg-white border rounded-lg p-4 mb-3 space-y-3">
    <div className="flex justify-between items-start">
        <div>
            <h3 className="font-bold text-blue-600">#ORD-{order.id}</h3>
            <p className="text-sm text-gray-600">{order.customer_name}</p>
        </div>
        <OrderStatusBadge status={order.status} />
    </div>
    
    <div className="flex justify-between items-center pt-3 border-t">
        <div>
            <p className="text-xs text-gray-500">{order.items_count} items</p>
            <p className="text-lg font-bold">Rp {formatCurrency(order.total)}</p>
        </div>
        <PaymentStatusBadge status={order.payment_status} />
    </div>
    
    <button onClick={() => viewOrder(order.id)} className="w-full btn btn-primary btn-sm">
        View Details
    </button>
</div>
```

---

## ⚡ Bulk Actions

```tsx
{selectedOrders.length > 0 && (
    <div className="bg-blue-50 p-4 rounded-lg flex gap-2 items-center mb-4">
        <span className="text-sm font-semibold">{selectedOrders.length} selected</span>
        <select onChange={(e) => bulkStatusChange(e.target.value)} className="border rounded px-3 py-1 text-sm">
            <option value="">Change Status</option>
            <option value="confirmed">Mark as Confirmed</option>
            <option value="preparing">Mark as Preparing</option>
            <option value="ready">Mark as Ready</option>
            <option value="completed">Mark as Completed</option>
        </select>
        <button onClick={() => bulkExport()} className="btn btn-secondary btn-sm">
            Export Selected
        </button>
        <button onClick={() => bulkDelete()} className="btn btn-danger btn-sm">
            Delete ({selectedOrders.length})
        </button>
    </div>
)}
```

---

## 📈 Analytics Section (Optional)

```tsx
<div className="grid grid-cols-3 gap-4 mt-6 md:grid-cols-1">
    <ChartCard title="Orders by Status" type="pie" data={ordersByStatus} />
    <ChartCard title="Revenue Trend" type="line" data={revenueTrend} />
    <ChartCard title="Top Payment Methods" type="bar" data={paymentMethods} />
</div>
```
