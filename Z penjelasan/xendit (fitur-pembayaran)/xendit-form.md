# 💳 Xendit Payment - Form Component

## 🎯 Deskripsi Lengkap

**Purpose:** Payment action form untuk manual interventions, transaction handling, dan payment status management.

> [!TIP]
> **Deskripsi Umum:**
> Form untuk mengelola payment transactions termasuk sending reminders, processing refunds, dan manual overrides.
2. **Payment Action** - Selector untuk action (send reminder, refund, mark paid)
3. **Refund Details** (if refund) - Amount, reason, reference

> [!TIP]
> **Payment management form, transaction columns, dan Xendit API integration.**

---

## 📋 Payment Form Fields

### **Payment Information (Read-only)**
```tsx
<input type="text" value={invoice.invoice_id} disabled />
<input type="number" value={invoice.amount} disabled />
<input type="text" value={invoice.customer_name} disabled />
```

### **Payment Action**
```tsx
<select>
    <option value="send_reminder">Send Payment Reminder</option>
    <option value="process_refund">Process Refund</option>
    <option value="mark_paid">Mark as Paid (Manual)</option>
</select>
```

---

## 📋 Transaction Columns

| Column | Sortable | Filterable |
|--------|----------|-----------|
| **Invoice ID** | Yes | Search |
| **Reference** | Yes | Search |
| **Customer** | Yes | Search |
| **Amount** | Yes | No |
| **Method** | Yes | Yes |
| **Status** | Yes | Yes |
| **Created** | Yes | Range |
| **Actions** | No | No |

---

## 🔌 API Endpoints

```http
GET /api/v1/xendit/transactions
GET /api/v1/xendit/invoices/{id}
POST /api/v1/xendit/invoices
POST /api/v1/xendit/invoices/{id}/send-reminder
POST /api/v1/xendit/invoices/{id}/refund
GET /api/v1/xendit/payment-methods
POST /api/v1/xendit/webhook/verify
```

**Transaction Response:**
```json
{
  "id": 1,
  "invoice_id": "INV-2024-001",
  "reference": "BK-2024-001",
  "customer": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+6281234567890"
  },
  "amount": 500000,
  "paid_amount": 0,
  "payment_method": null,
  "status": "pending",
  "xendit_id": "61c946ef-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
  "invoice_url": "https://checkout.xendit.co/...",
  "expiry_date": "2024-01-25T10:30:00Z",
  "created_at": "2024-01-20T10:30:00Z",
  "updated_at": "2024-01-20T10:30:00Z"
}
```

**Refund Response:**
```json
{
  "id": 1,
  "refund_id": "REFUND-2024-001",
  "amount": 500000,
  "status": "completed",
  "reason": "Customer request",
  "created_at": "2024-01-21T14:30:00Z"
}
```

---

## 🔐 Webhook Security

All webhooks from Xendit must be verified using verification token before processing.

**Webhook Events:**
- INVOICE_PAID
- INVOICE_EXPIRED
- REFUND_COMPLETED
- PAYMENT_RECEIVED
