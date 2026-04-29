# 📦 Orders - Form Component

## 🎯 Deskripsi Lengkap

**Purpose:** Interface untuk membuat dan mengedit pesanan dengan customer selection, dynamic item management, payment configuration, dan order status tracking.

> [!TIP]
> **Deskripsi Umum:**
> Form untuk create/edit orders dengan customer selection, items, payment method, dan order notes.

---

## 📋 Order Form Fields

### **Basic Info**
```tsx
<div className="space-y-4">
    <div className="form-group">
        <label htmlFor="customer_id" className="block font-semibold mb-2">
            Customer <span className="text-red-600">*</span>
        </label>
        <select
            id="customer_id"
            value={formData.customer_id}
            onChange={(e) => setFormData({...formData, customer_id: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg"
            required
        >
            <option value="">Select customer...</option>
            {customers.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
            ))}
        </select>
    </div>

    <div className="form-group">
        <label htmlFor="order_date" className="block font-semibold mb-2">
            Order Date <span className="text-red-600">*</span>
        </label>
        <input
            id="order_date"
            type="date"
            value={formData.order_date}
            onChange={(e) => setFormData({...formData, order_date: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg"
            required
        />
    </div>
</div>
```

### **Items Selection**
```tsx
<div className="form-group">
    <label className="block font-semibold mb-2">Order Items <span className="text-red-600">*</span></label>
    
    <div className="space-y-3 mb-4">
        {formData.items.map((item, idx) => (
            <div key={idx} className="flex gap-2 p-3 border rounded-lg">
                <select value={item.product_id} onChange={(e) => updateItem(idx, {product_id: e.target.value})} className="flex-1 border px-2 py-1 rounded">
                    <option value="">Select product...</option>
                    {products.map(p => (
                        <option key={p.id} value={p.id}>{p.name} (Rp {formatCurrency(p.price)})</option>
                    ))}
                </select>
                <input type="number" min="1" value={item.quantity} onChange={(e) => updateItem(idx, {quantity: e.target.value})} className="w-20 border px-2 py-1 rounded" />
                <button type="button" onClick={() => removeItem(idx)} className="px-3 py-1 bg-red-100 text-red-600 rounded">Remove</button>
            </div>
        ))}
    </div>
    <button type="button" onClick={() => addItem()} className="btn btn-secondary">
        + Add Item
    </button>
</div>
```

### **Notes & Payment**
```tsx
<div className="grid grid-cols-2 gap-4">
    <div className="form-group">
        <label className="block font-semibold mb-2">Payment Method</label>
        <select value={formData.payment_method} onChange={(e) => setFormData({...formData, payment_method: e.target.value})} className="w-full border px-4 py-2 rounded-lg">
            <option value="cash">Cash</option>
            <option value="card">Card</option>
            <option value="bank_transfer">Bank Transfer</option>
            <option value="e_wallet">E-Wallet</option>
        </select>
    </div>

    <div className="form-group">
        <label className="block font-semibold mb-2">Payment Status</label>
        <select value={formData.payment_status} onChange={(e) => setFormData({...formData, payment_status: e.target.value})} className="w-full border px-4 py-2 rounded-lg">
            <option value="unpaid">Unpaid</option>
            <option value="partially_paid">Partially Paid</option>
            <option value="paid">Paid</option>
        </select>
    </div>
</div>

<div className="form-group">
    <label className="block font-semibold mb-2">Notes (Optional)</label>
    <textarea rows="3" value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} className="w-full border px-4 py-2 rounded-lg resize-none" />
</div>
```

---

## 📋 Table Columns

| Column | Sortable | Filterable |
|--------|----------|-----------|
| **Order ID** | Yes | Search |
| **Customer** | Yes | Search |
| **Date** | Yes | Range |
| **Items** | Yes | No |
| **Total** | Yes | No |
| **Payment Status** | Yes | Yes |
| **Order Status** | Yes | Yes |
| **Actions** | No | No |

---

## 🔌 API Endpoints

### **Get All Orders**
```http
GET /api/v1/orders
```

**Query Parameters:** page, per_page, search, status, payment_status, from_date, to_date

**Response:**
```json
{
  "data": [{
    "id": 1,
    "order_number": "ORD-001",
    "customer": { "id": 1, "name": "John", "email": "john@example.com" },
    "order_date": "2024-01-20",
    "items_count": 3,
    "total": 500000,
    "paid_amount": 250000,
    "payment_method": "bank_transfer",
    "payment_status": "partially_paid",
    "status": "confirmed",
    "created_at": "2024-01-20T10:30:00Z"
  }],
  "pagination": {...}
}
```

### **Create Order**
```http
POST /api/v1/orders
Authorization: Bearer {token}
```

### **Update Order**
```http
PUT /api/v1/orders/{id}
Authorization: Bearer {token}
```

### **Delete Order**
```http
DELETE /api/v1/orders/{id}
Authorization: Bearer {token}
```

### **Update Order Status**
```http
PUT /api/v1/orders/{id}/status
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "status": "preparing",
  "reason": "Kitchen started preparing"
}
```

### **Record Payment**
```http
POST /api/v1/orders/{id}/payment
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "amount": 250000,
  "method": "bank_transfer",
  "reference": "BCA-12345"
}
```

### **Cancel Order**
```http
POST /api/v1/orders/{id}/cancel
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "reason": "Customer requested cancellation"
}
```
