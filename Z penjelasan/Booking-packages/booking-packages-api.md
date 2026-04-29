# 🔌 Booking Packages - API Endpoints

## 🎯 Deskripsi Lengkap

**Purpose:** RESTful API untuk package management dengan CRUD operations dan bulk status updates.

> [!TIP]
> **Deskripsi Umum:**
> REST API endpoints untuk manajemen booking packages.

---

## 📡 API Base URL
```
/api/v1/booking-packages
```

---

## 📋 Endpoints

### **1. Get All Packages**
```http
GET /api/v1/booking-packages
```

**Query Parameters:**
```
page, per_page, search, sort_by, sort_order, status
```

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "name": "Premium Package",
      "capacity": 6,
      "duration": 2,
      "price": 750000,
      "deposit_percentage": 30,
      "includes": ["Welcome drinks", "Dessert"],
      "is_active": true,
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {...}
}
```

---

### **2. Get Single Package**
```http
GET /api/v1/booking-packages/{id}
```

---

### **3. Create Package**
```http
POST /api/v1/booking-packages
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Premium Package",
  "capacity": 6,
  "duration": 2,
  "price": 750000,
  "deposit_percentage": 30,
  "includes": ["Welcome drinks", "Dessert"],
  "description": "Our premium offering",
  "is_active": true
}
```

---

### **4. Update Package**
```http
PUT /api/v1/booking-packages/{id}
Authorization: Bearer {token}
Content-Type: application/json
```

---

### **5. Delete Package**
```http
DELETE /api/v1/booking-packages/{id}
Authorization: Bearer {token}
```

---

### **6. Bulk Status Update**
```http
POST /api/v1/booking-packages/bulk/status
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "ids": [1, 2, 3],
  "is_active": true
}
```

---

## 🔐 Authentication
All endpoints (except GET) require Bearer token.

---

## ⚠️ Error Responses

### **422 Unprocessable Entity**
```json
{
  "message": "The given data was invalid.",
  "errors": {
    "name": ["Name is required"],
    "price": ["Price must be greater than 0"]
  }
}
```
