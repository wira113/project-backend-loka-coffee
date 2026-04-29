# 💳 Xendit Payment - Index Page

## 🎯 Deskripsi Lengkap

**Purpose:** Real-time payment dashboard dengan transaction tracking, payment method analytics, webhook monitoring, dan payment status visibility untuk financial management.

> [!TIP]
> **Deskripsi Umum:**
> Dashboard payment transaction untuk tracking semua payment dari customer bookings dan orders dengan status monitoring, method breakdown, dan webhook status.

---

## 🎯 Index Page Features

### **Payment Dashboard**
```tsx
<div className="grid grid-cols-5 gap-4 md:grid-cols-2 mb-6">
    <MetricCard label="Total Transactions" value={stats.totalTransactions} />
    <MetricCard label="Success" value={stats.successTransactions} color="green" />
    <MetricCard label="Pending" value={stats.pendingTransactions} color="amber" />
    <MetricCard label="Failed" value={stats.failedTransactions} color="red" />
    <MetricCard label="Total Revenue" value={formatCurrency(stats.totalRevenue)} />
</div>
```

### **Main Display**
- **Transaction List**: Semua payment transactions dengan status real-time
- **Sorting**: By date, amount, status
- **Search**: By invoice ID, reference, customer name
- **Filters**: By status (pending/success/failed), by date range, by payment method
- **Pagination**: Default 20 per page

---

## 📊 Table Structure

| Column | Type | Sortable | Filterable |
|--------|------|----------|-----------|
| **Invoice ID** | Text | Yes | Via search |
| **Reference** | Text | Yes | Via search |
| **Customer** | Text | Yes | Via search |
| **Amount** | Currency | Yes | No |
| **Method** | Badge | Yes | Yes |
| **Status** | Badge | Yes | Yes |
| **Created** | DateTime | Yes | Range |
| **Actions** | Buttons | No | No |

---

## 🔍 Advanced Filters

```tsx
<div className="bg-white border rounded-lg p-4 mb-6 space-y-4">
    <div className="grid grid-cols-3 gap-4">
        <div>
            <label className="block text-sm font-semibold mb-2">Status</label>
            <select onChange={(e) => filterByStatus(e.target.value)} className="w-full border rounded px-3 py-2">
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="failed">Failed</option>
                <option value="expired">Expired</option>
                <option value="refunded">Refunded</option>
            </select>
        </div>
        
        <div>
            <label className="block text-sm font-semibold mb-2">Payment Method</label>
            <select onChange={(e) => filterByMethod(e.target.value)} className="w-full border rounded px-3 py-2">
                <option value="">All Methods</option>
                <option value="credit_card">Credit Card</option>
                <option value="bank_transfer">Bank Transfer</option>
                <option value="e_wallet">E-Wallet</option>
                <option value="qr_code">QR Code</option>
                <option value="retail">Retail</option>
            </select>
        </div>
        
        <div>
            <label className="block text-sm font-semibold mb-2">Amount Range</label>
            <select onChange={(e) => filterByAmount(e.target.value)} className="w-full border rounded px-3 py-2">
                <option value="">Any Amount</option>
                <option value="0-100000">Rp 0 - Rp 100.000</option>
                <option value="100000-500000">Rp 100.000 - Rp 500.000</option>
                <option value="500000-1000000">Rp 500.000 - Rp 1.000.000</option>
                <option value="1000000+">Rp 1.000.000+</option>
            </select>
        </div>
    </div>
    
    <div className="grid grid-cols-2 gap-4">
        <input type="date" onChange={(e) => filterFromDate(e.target.value)} className="border rounded px-3 py-2" />
        <input type="date" onChange={(e) => filterToDate(e.target.value)} className="border rounded px-3 py-2" />
    </div>
</div>
```

---

## 🎨 Status Indicators

### **Payment Status Badge**
| Status | Color | Icon | Description |
|--------|-------|------|-------------|
| Pending | Yellow | ⏱️ | Menunggu pembayaran |
| Paid | Green | ✓ | Sudah dibayar |
| Failed | Red | ✕ | Gagal pembayaran |
| Expired | Gray | ⏲️ | Invoice sudah expired |
| Refunded | Blue | ↩️ | Sudah di-refund |

```tsx
const statusColors = {
    pending: { bg: 'yellow-50', text: 'yellow-700', icon: '⏱️' },
    paid: { bg: 'green-50', text: 'green-700', icon: '✓' },
    failed: { bg: 'red-50', text: 'red-700', icon: '✕' },
    expired: { bg: 'gray-50', text: 'gray-700', icon: '⏲️' },
    refunded: { bg: 'blue-50', text: 'blue-700', icon: '↩️' },
};
```

---

## 📋 Payment Details Panel

```tsx
{selectedTransaction && (
    <div className="bg-white border rounded-lg p-4 max-w-sm fixed right-4 top-20 max-h-96 overflow-y-auto">
        <h3 className="font-bold text-lg mb-4">Payment Details</h3>
        
        <div className="space-y-3 mb-4 pb-4 border-b">
            <div>
                <p className="text-sm text-gray-600">Invoice ID</p>
                <p className="font-mono font-semibold">{selectedTransaction.invoice_id}</p>
            </div>
            
            <div>
                <p className="text-sm text-gray-600">Reference</p>
                <p className="font-mono">{selectedTransaction.reference}</p>
            </div>
            
            <div>
                <p className="text-sm text-gray-600">Amount</p>
                <p className="text-xl font-bold text-blue-600">
                    Rp {formatCurrency(selectedTransaction.amount)}
                </p>
            </div>
            
            <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="font-semibold">
                    <PaymentStatusBadge status={selectedTransaction.status} />
                </p>
            </div>
            
            <div>
                <p className="text-sm text-gray-600">Method</p>
                <p className="font-semibold">{selectedTransaction.payment_method}</p>
            </div>
            
            <div>
                <p className="text-sm text-gray-600">Created</p>
                <p>{formatDateTime(selectedTransaction.created_at)}</p>
            </div>
        </div>
        
        {/* Action Buttons */}
        <div className="space-y-2">
            <button className="w-full btn btn-primary btn-sm">
                View Invoice
            </button>
            {selectedTransaction.status === 'paid' && (
                <button className="w-full btn btn-warning btn-sm">
                    Process Refund
                </button>
            )}
            {selectedTransaction.status === 'pending' && (
                <button className="w-full btn btn-secondary btn-sm">
                    Send Reminder
                </button>
            )}
        </div>
    </div>
)}
```

---

## 📊 Payment Methods Summary

```tsx
<div className="grid grid-cols-5 gap-4 md:grid-cols-2 mt-8">
    <PaymentMethodCard
        method="Credit Card"
        count={stats.creditCardCount}
        amount={stats.creditCardAmount}
        icon="💳"
    />
    <PaymentMethodCard
        method="Bank Transfer"
        count={stats.bankTransferCount}
        amount={stats.bankTransferAmount}
        icon="🏦"
    />
    <PaymentMethodCard
        method="E-Wallet"
        count={stats.eWalletCount}
        amount={stats.eWalletAmount}
        icon="📱"
    />
    <PaymentMethodCard
        method="QR Code"
        count={stats.qrCodeCount}
        amount={stats.qrCodeAmount}
        icon="📲"
    />
    <PaymentMethodCard
        method="Retail"
        count={stats.retailCount}
        amount={stats.retailAmount}
        icon="🛒"
    />
</div>
```

---

## 📱 Mobile Card View

```tsx
<div className="bg-white border rounded-lg p-4 mb-3">
    <div className="flex justify-between items-start mb-3">
        <div>
            <p className="text-xs text-gray-500">{selectedTransaction.invoice_id}</p>
            <p className="font-semibold">{selectedTransaction.customer_name}</p>
        </div>
        <PaymentStatusBadge status={selectedTransaction.status} />
    </div>
    
    <div className="flex justify-between items-center pt-3 border-t">
        <div>
            <p className="text-xs text-gray-500">{selectedTransaction.payment_method}</p>
            <p className="text-lg font-bold">Rp {formatCurrency(selectedTransaction.amount)}</p>
        </div>
        <span className="text-xs text-gray-500">
            {formatDate(selectedTransaction.created_at)}
        </span>
    </div>
</div>
```

---

## 🔄 Webhook Status Monitor (Optional)

```tsx
<div className="bg-white border rounded-lg p-4 mt-6">
    <h3 className="font-bold mb-3">Webhook Status</h3>
    <div className="space-y-2 text-sm">
        <div className="flex justify-between">
            <span>Last webhook received:</span>
            <span className="font-semibold">{formatDateTime(webhookStatus.lastReceived)}</span>
        </div>
        <div className="flex justify-between">
            <span>Total webhooks processed:</span>
            <span className="font-semibold">{webhookStatus.processed}</span>
        </div>
        <div className="flex justify-between">
            <span>Failed webhooks:</span>
            <span className="font-semibold text-red-600">{webhookStatus.failed}</span>
        </div>
    </div>
</div>
```
