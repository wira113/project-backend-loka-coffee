# 🏷️ Categories - Table Columns

## 🎯 Deskripsi Lengkap

**Purpose:** Mendefinisikan kolom display untuk kategori management dengan focus pada hierarchical relationships dan product association.

> [!TIP]
> **Deskripsi Umum:**
> Definisi kolom dan structure untuk kategori di index page.

---

## 📋 Table Columns

| Column | Type | Sortable | Filterable |
|--------|------|----------|-----------|
| **Name** | Text | Yes | Search |
| **Slug** | Code | No | No |
| **Parent** | Text | No | Filter |
| **Products** | Number | Yes | No |
| **Status** | Badge | Yes | Yes |
| **Created** | Date | Yes | No |
| **Actions** | Buttons | No | No |

---

## 🔌 API Endpoints

### **Get All Categories**
```http
GET /api/v1/categories
```

**Query Parameters:** page, per_page, search, parent_id, sort_by, sort_order

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "name": "Coffee",
      "slug": "coffee",
      "parent_id": null,
      "description": "All coffee products",
      "is_active": true,
      "products_count": 15,
      "children_count": 3,
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {...}
}
```

### **Get Single Category**
```http
GET /api/v1/categories/{id}
```

### **Create Category**
```http
POST /api/v1/categories
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Coffee",
  "slug": "coffee",
  "parent_id": null,
  "description": "All coffee products",
  "is_active": true
}
```

### **Update Category**
```http
PUT /api/v1/categories/{id}
Authorization: Bearer {token}
Content-Type: application/json
```

### **Delete Category**
```http
DELETE /api/v1/categories/{id}
Authorization: Bearer {token}
```

### **Reorder Categories**
```http
POST /api/v1/categories/reorder
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "items": [
    {"id": 1, "order": 1},
    {"id": 2, "order": 2},
    {"id": 3, "order": 3}
  ]
}
```

---

## 🔐 Authentication
All endpoints (except GET) require Bearer token.
