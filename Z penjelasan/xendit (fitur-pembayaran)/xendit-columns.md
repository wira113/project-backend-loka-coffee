# 💳 Xendit Payment - Table Columns

## 🎯 Deskripsi Lengkap

**Purpose:** Comprehensive payment transaction columns dengan detailed API response structures untuk full payment lifecycle visibility.

> [!TIP]
> **Deskripsi Umum:**
> Definisi kolom payment transaction untuk dashboard dengan sorting, filtering, dan status indicators.

> [!TIP]
> **Payment transaction columns dan Xendit API detailed structures.**

---

## 📋 Detailed Columns

### **Invoice ID** - Unique invoice identifier
Sortable: Yes | Filterable: Search | Format: INV-2024-001

### **Reference** - Related order/booking reference
Sortable: Yes | Filterable: Search | Format: ORD-001, BK-2024-001

### **Customer** - Customer name
Sortable: Yes | Filterable: Search

### **Amount** - Payment amount in IDR
Sortable: Yes (high to low) | Filterable: No | Format: Rp 500.000

### **Method** - Payment method used
Sortable: Yes | Filterable: Yes | Options: Credit Card, Bank Transfer, E-Wallet, QR Code, Retail

### **Status** - Payment status badge
Sortable: Yes | Filterable: Yes
- Pending (Yellow)
- Paid (Green)
- Failed (Red)
- Expired (Gray)
- Refunded (Blue)

### **Created** - Transaction creation date
Sortable: Yes | Filterable: Date Range

---

## 🔌 Detailed API Response

### **Create Invoice**
```http
POST /api/v1/xendit/invoices
Authorization: Bearer {token}
```

**Request:**
```json
{
  "reference": "ORD-2024-001",
  "customer": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+6281234567890"
  },
  "amount": 500000,
  "description": "Order payment",
  "payment_methods": [
    "CARD",
    "BANK_TRANSFER",
    "EWALLET"
  ],
  "success_redirect_url": "https://example.com/payment/success",
  "failure_redirect_url": "https://example.com/payment/failed"
}
```

**Response:**
```json
{
  "data": {
    "id": 1,
    "invoice_id": "INV-2024-001",
    "reference": "ORD-2024-001",
    "amount": 500000,
    "status": "pending",
    "xendit_id": "61c946ef-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    "invoice_url": "https://checkout.xendit.co/web/...",
    "expiry_date": "2024-01-25T10:30:00Z",
    "created_at": "2024-01-20T10:30:00Z"
  },
  "message": "Invoice created successfully"
}
```

### **Webhook Payload (Invoice Paid)**
```json
{
  "id": "61c946ef-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
  "invoice_id": "INV-2024-001",
  "status": "PAID",
  "amount": 500000,
  "payment_method": "CREDIT_CARD",
  "payment_channel": "VISA",
  "paid_amount": 500000,
  "paid_at": "2024-01-20T15:30:00Z",
  "event": "INVOICE_PAID"
}
```

### **Refund Request**
```http
POST /api/v1/xendit/invoices/{id}/refund
Authorization: Bearer {token}
```

**Request:**
```json
{
  "amount": 500000,
  "reason": "Customer requested refund",
  "reference": "REFUND-ORD-2024-001"
}
```

**Response:**
```json
{
  "data": {
    "id": 1,
    "refund_id": "REFUND-2024-001",
    "invoice_id": "INV-2024-001",
    "amount": 500000,
    "status": "completed",
    "xendit_refund_id": "62d789ab-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    "created_at": "2024-01-21T10:30:00Z"
  },
  "message": "Refund processed successfully"
}
```
