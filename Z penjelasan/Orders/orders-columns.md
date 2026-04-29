# 📦 Orders - Table Columns

## 🎯 Deskripsi Lengkap

**Purpose:** Mendefinisikan struktur visual dari table orders untuk complete order lifecycle visibility dan integration.

> [!TIP]
> **Deskripsi Umum:**
> Definisi kolom tabel orders untuk index page dengan sorting dan filtering.

---

## 📋 Detailed Columns

### **Order ID** - Sortable: Yes, Filterable: Search
Format: ORD-001, linked to order details

### **Customer** - Sortable: Yes, Filterable: Search
Shows customer name, linked to customer profile

### **Date** - Sortable: Yes, Filterable: Date Range
Format: Jan 20, 2024

### **Items** - Sortable: Yes, Filterable: No
Shows count: "3 items", tooltip shows item names

### **Total** - Sortable: Yes, Filterable: No
Currency format: Rp 500.000

### **Payment Status** - Sortable: Yes, Filterable: Yes
Badges: Unpaid (red), Partially Paid (amber), Paid (green)

### **Order Status** - Sortable: Yes, Filterable: Yes
Badges: Pending (yellow), Confirmed (green), Preparing (blue), Ready (indigo), Completed (gray), Cancelled (red)

### **Actions** - Sortable: No, Filterable: No
View, Edit, Delete buttons

---

## 🔌 Detailed API Response

### **Order Object**
```json
{
  "id": 1,
  "order_number": "ORD-2024-001",
  "customer": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+6281234567890"
  },
  "items": [
    {
      "id": 1,
      "product_id": 5,
      "product_name": "Espresso",
      "quantity": 2,
      "unit_price": 35000,
      "subtotal": 70000,
      "toppings": [
        {
          "id": 1,
          "name": "Extra shot",
          "price": 10000
        }
      ]
    }
  ],
  "order_date": "2024-01-20",
  "order_time": "14:30",
  "subtotal": 500000,
  "discount": 0,
  "tax": 50000,
  "total": 550000,
  "paid_amount": 250000,
  "remaining_amount": 300000,
  "payment_method": "bank_transfer",
  "payment_status": "partially_paid",
  "status": "confirmed",
  "notes": "No sugar in coffee",
  "created_at": "2024-01-20T14:30:00Z",
  "updated_at": "2024-01-20T14:35:00Z"
}
```

### **Validation Error Response (422)**
```json
{
  "message": "The given data was invalid.",
  "errors": {
    "customer_id": ["Customer is required"],
    "items": ["At least one item is required"],
    "items.*.product_id": ["Product 999 not found"]
  }
}
```
