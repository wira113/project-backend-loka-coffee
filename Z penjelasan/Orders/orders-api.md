# 🔌 Orders - API Endpoints

## 🎯 Deskripsi Lengkap

**Purpose:** RESTful API untuk order management dengan complete order lifecycle handling, payment integration, dan reporting capabilities.

> [!TIP]
> **Deskripsi Umum:**
> REST API endpoints untuk manajemen orders dengan CRUD operations, status workflow, dan payment integration.```http
GET /api/v1/orders
GET /api/v1/orders/{id}
POST /api/v1/orders
PUT /api/v1/orders/{id}
DELETE /api/v1/orders/{id}
PUT /api/v1/orders/{id}/status
POST /api/v1/orders/{id}/payment
POST /api/v1/orders/{id}/cancel
POST /api/v1/orders/bulk/export
```

All endpoints (except GET) require Bearer token authentication.
