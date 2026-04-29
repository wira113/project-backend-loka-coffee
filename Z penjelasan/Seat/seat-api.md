# 🔌 Seat - API Endpoints

## 🎯 Deskripsi Lengkap

**Purpose:** RESTful API untuk seat management dengan status tracking, availability checking, dan bulk operations untuk seating arrangements.

> [!TIP]
> **Deskripsi Umum:**
> REST API endpoints untuk manajemen seat dengan availability checking, status updates, dan bulk import layout.

```http
GET /api/v1/seats
GET /api/v1/seats/{id}
POST /api/v1/seats
PUT /api/v1/seats/{id}
DELETE /api/v1/seats/{id}
GET /api/v1/seats/availability/{date}
PUT /api/v1/seats/bulk/status
POST /api/v1/seats/import-layout
```

**Authentication:** All endpoints (except GET) require Bearer token.

**Query Parameters:** page, per_page, search, section, status, sort_by
