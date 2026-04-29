# 🔌 Xendit Payment - API Endpoints

## 🎯 Deskripsi Lengkap

**Purpose:** Complete RESTful API untuk payment processing integration dengan Xendit payment gateway untuk invoicing, verification, refunds, dan webhook handling.

> [!TIP]
> **Deskripsi Umum:**
> REST API endpoints untuk manajemen payment transactions dengan Xendit gateway including invoicing, webhooks, dan refunds.
```http
GET /api/v1/xendit/transactions
GET /api/v1/xendit/invoices/{id}
POST /api/v1/xendit/invoices
PUT /api/v1/xendit/invoices/{id}
POST /api/v1/xendit/invoices/{id}/send-reminder
POST /api/v1/xendit/invoices/{id}/refund
POST /api/v1/xendit/invoices/{id}/cancel
GET /api/v1/xendit/payment-methods
POST /api/v1/xendit/webhook/verify
POST /api/v1/xendit/webhook/handle
```

**Authentication:** Bearer token untuk API endpoints, X-Xendit-Webhook-Token untuk webhook verification

**Authentication:**
- GET endpoints: Bearer token (optional for public data)
- POST/PUT endpoints: Bearer token (required)
- Webhook: Verified using X-Xendit-Webhook-Token header

**Query Parameters:**
- page, per_page
- search (invoice_id, reference, customer_name)
- status (pending, paid, failed, expired, refunded)
- method (CARD, BANK_TRANSFER, EWALLET, QR_CODE, RETAIL)
- from_date, to_date

**Rate Limiting:** 100 requests per minute per API key

**Error Response (422):**
```json
{
  "message": "Validation error",
  "errors": {
    "amount": ["Amount must be greater than 0"],
    "email": ["Invalid email format"]
  }
}
```
