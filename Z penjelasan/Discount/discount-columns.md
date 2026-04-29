# 💰 Discount - Table Columns

## 🎯 Deskripsi Lengkap

**Purpose:** Mendefinisikan kolom display untuk discount management dengan focus pada usage tracking dan validation untuk order processing.

> [!TIP]
> **Deskripsi Umum:**
> Definisi kolom dan structure untuk discount di index page.

---

## 📋 Table Columns

| Column | Type | Sortable | Filterable |
|--------|------|----------|-----------|
| **Code** | Text | Yes | Search |
| **Name** | Text | Yes | Search |
| **Type** | Badge | Yes | Yes (Fixed/Percentage) |
| **Value** | Currency/% | Yes | No |
| **Max Usage** | Number | Yes | No |
| **Used** | Number | Yes | No |
| **Status** | Badge | Yes | Yes |
| **Valid Until** | Date | Yes | No |
| **Actions** | Buttons | No | No |

---

## 🔌 API Endpoints

### **Get All Discounts**
```http
GET /api/v1/discounts
```

**Query Parameters:** page, per_page, search, status, type

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "code": "WELCOME50",
      "name": "Welcome Discount",
      "type": "percentage",
      "value": 50,
      "max_discount": 250000,
      "max_usage": 100,
      "used": 45,
      "max_per_customer": 1,
      "valid_from": "2024-01-01T00:00:00Z",
      "valid_until": "2024-12-31T23:59:59Z",
      "is_active": true,
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {...}
}
```

### **Create Discount**
```http
POST /api/v1/discounts
Authorization: Bearer {token}
```

### **Update Discount**
```http
PUT /api/v1/discounts/{id}
Authorization: Bearer {token}
```

### **Delete Discount**
```http
DELETE /api/v1/discounts/{id}
Authorization: Bearer {token}
```

### **Validate Discount Code**
```http
POST /api/v1/discounts/validate
Content-Type: application/json
```

**Request Body:**
```json
{
  "code": "WELCOME50",
  "order_total": 500000,
  "customer_id": 1
}
```

**Response:**
```json
{
  "valid": true,
  "discount": {
    "id": 1,
    "value": 50,
    "discount_amount": 250000,
    "final_total": 250000
  }
}
```

### **Bulk Deactivate**
```http
POST /api/v1/discounts/bulk/deactivate
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "ids": [1, 2, 3]
}
```
