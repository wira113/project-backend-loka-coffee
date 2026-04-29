# 🔌 Booking - API Endpoints

## 🎯 Deskripsi Lengkap

**Purpose:** RESTful API untuk booking management system dengan real-time availability checking, status workflow, dan staff assignment integration.

> [!TIP]
> **Deskripsi Umum:**
> REST API endpoints untuk manajemen booking. Termasuk CRUD, status management, dan availability checking.

---

## 📡 API Base URL

```
/api/v1/bookings
```

---

## 📋 Endpoints Reference

### **1. Get All Bookings (Index)**

```http
GET /api/v1/bookings
```

**Query Parameters:**
```typescript
{
  page?: number;
  per_page?: number;                                    // Max: 100
  search?: string;                                      // Guest name, phone, email, booking ID
  status?: 'pending' | 'confirmed' | 'preparing' | 'completed' | 'cancelled';
  package_id?: number;
  from_date?: string;                                   // YYYY-MM-DD
  to_date?: string;                                     // YYYY-MM-DD
  sort_by?: 'booking_date' | 'guest_name' | 'total_price' | 'status';
  sort_order?: 'asc' | 'desc';
}
```

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": 1,
      "reference_code": "BK-2024-001",
      "guest_name": "John Doe",
      "phone": "+6281234567890",
      "email": "john@example.com",
      "booking_date": "2024-01-20",
      "booking_time": "19:30",
      "duration": 2,
      "num_guests": 4,
      "package": {
        "id": 1,
        "name": "Premium Package",
        "capacity": 6,
        "price": 750000
      },
      "seats": [
        {"id": 5, "code": "A5"},
        {"id": 6, "code": "A6"},
        {"id": 11, "code": "B5"},
        {"id": 12, "code": "B6"}
      ],
      "status": "confirmed",
      "total_price": 750000,
      "deposit_amount": 225000,
      "payment_status": "partially_paid",
      "payment_method": "online_transfer",
      "assigned_staff": {
        "id": 1,
        "name": "Sarah",
        "avatar": "https://example.com/avatars/sarah.jpg"
      },
      "notes": "Vegetarian meal preferred",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-18T14:22:00Z"
    }
  ],
  "pagination": {
    "total": 45,
    "count": 20,
    "per_page": 20,
    "current_page": 1,
    "total_pages": 3
  }
}
```

---

### **2. Get Booking Details**

```http
GET /api/v1/bookings/{id}
```

**Response (200 OK):**
```json
{
  "data": {
    "id": 1,
    "reference_code": "BK-2024-001",
    "guest_name": "John Doe",
    "phone": "+6281234567890",
    "email": "john@example.com",
    "booking_date": "2024-01-20",
    "booking_time": "19:30",
    "duration": 2,
    "num_guests": 4,
    "package": { ... },
    "seats": [ ... ],
    "status": "confirmed",
    "total_price": 750000,
    "deposit_amount": 225000,
    "payment_status": "partially_paid",
    "payment_method": "online_transfer",
    "assigned_staff": { ... },
    "notes": "Vegetarian meal preferred",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-18T14:22:00Z"
  }
}
```

---

### **3. Create Booking**

```http
POST /api/v1/bookings
Content-Type: application/json
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "guest_name": "John Doe",
  "phone": "+6281234567890",
  "email": "john@example.com",
  "package_id": 1,
  "booking_date": "2024-01-20",
  "booking_time": "19:30",
  "num_guests": 4,
  "seats": [5, 6, 11, 12],
  "payment_method": "online_transfer",
  "notes": "Vegetarian meal preferred"
}
```

**Response (201 Created):**
```json
{
  "data": {
    "id": 1,
    "reference_code": "BK-2024-001",
    "guest_name": "John Doe",
    "phone": "+6281234567890",
    "email": "john@example.com",
    "booking_date": "2024-01-20",
    "booking_time": "19:30",
    "num_guests": 4,
    "package_id": 1,
    "status": "pending",
    "total_price": 750000,
    "deposit_amount": 225000,
    "payment_status": "unpaid",
    "payment_method": "online_transfer",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  },
  "message": "Booking created successfully"
}
```

---

### **4. Update Booking**

```http
PUT /api/v1/bookings/{id}
Content-Type: application/json
Authorization: Bearer {token}
```

**Request Body:** (All optional)
```json
{
  "guest_name": "Updated Name",
  "phone": "+6289876543210",
  "booking_date": "2024-01-21",
  "num_guests": 5,
  "seats": [7, 8, 13, 14, 15],
  "notes": "Updated notes"
}
```

**Response (200 OK):**
```json
{
  "data": { ... },
  "message": "Booking updated successfully"
}
```

---

### **5. Update Booking Status**

```http
PUT /api/v1/bookings/{id}/status
Content-Type: application/json
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "status": "confirmed",
  "reason": "Confirmed by phone call"  // Optional
}
```

**Valid Status Transitions:**
```
pending → confirmed, cancelled
confirmed → preparing, completed, cancelled
preparing → completed, cancelled
completed → (no transitions)
cancelled → (no transitions)
```

**Response (200 OK):**
```json
{
  "data": {
    "id": 1,
    "status": "confirmed",
    "updated_at": "2024-01-18T14:22:00Z"
  },
  "message": "Booking status updated to confirmed"
}
```

---

### **6. Delete Booking**

```http
DELETE /api/v1/bookings/{id}
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "message": "Booking deleted successfully",
  "data": {
    "id": 1,
    "reference_code": "BK-2024-001"
  }
}
```

---

### **7. Check Available Slots**

```http
GET /api/v1/bookings/availability/check
```

**Query Parameters:**
```typescript
{
  package_id: number;        // Required
  booking_date: string;      // YYYY-MM-DD, required
  duration?: number;         // Hours (default from package)
  num_guests?: number;       // For seat availability check
}
```

**Response (200 OK):**
```json
{
  "data": {
    "available_slots": [
      { "time": "11:00", "available_seats": 6 },
      { "time": "13:00", "available_seats": 4 },
      { "time": "17:00", "available_seats": 6 },
      { "time": "19:00", "available_seats": 2 },
      { "time": "21:00", "available_seats": 6 }
    ],
    "booked_slots": [
      { "time": "15:00", "booked_until": "17:00" }
    ],
    "total_capacity": 6,
    "date": "2024-01-20"
  }
}
```

---

### **8. Assign Staff to Booking**

```http
PUT /api/v1/bookings/{id}/assign-staff
Content-Type: application/json
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "staff_id": 5
}
```

**Response (200 OK):**
```json
{
  "data": {
    "id": 1,
    "assigned_staff": {
      "id": 5,
      "name": "Sarah",
      "email": "sarah@example.com"
    }
  },
  "message": "Staff assigned successfully"
}
```

---

### **9. Bulk Status Update**

```http
POST /api/v1/bookings/bulk/status
Content-Type: application/json
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "ids": [1, 2, 3],
  "status": "confirmed",
  "reason": "Batch confirmation"
}
```

**Response (200 OK):**
```json
{
  "message": "3 bookings status updated",
  "data": {
    "updated_count": 3,
    "updated_ids": [1, 2, 3]
  }
}
```

---

### **10. Get Available Seats**

```http
GET /api/v1/bookings/{booking_id}/available-seats
```

**Response (200 OK):**
```json
{
  "data": {
    "booking_id": 1,
    "package_id": 1,
    "available_seats": [
      {"id": 7, "code": "A7", "status": "available"},
      {"id": 8, "code": "A8", "status": "available"},
      {"id": 13, "code": "B7", "status": "available"}
    ],
    "booked_seats": [
      {"id": 5, "code": "A5", "booked_by": 1},
      {"id": 6, "code": "A6", "booked_by": 1}
    ],
    "total_capacity": 6,
    "available_count": 4
  }
}
```

---

## 🔐 Authentication

All endpoints require Bearer token in Authorization header.

---

## 🧪 cURL Examples

```bash
# Get all pending bookings
curl -X GET "https://api.example.com/api/v1/bookings?status=pending" \
  -H "Authorization: Bearer TOKEN"

# Create booking
curl -X POST https://api.example.com/api/v1/bookings \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "guest_name": "John Doe",
    "phone": "+6281234567890",
    "package_id": 1,
    "booking_date": "2024-01-20",
    "booking_time": "19:30",
    "num_guests": 4,
    "seats": [5, 6, 11, 12]
  }'

# Update status
curl -X PUT https://api.example.com/api/v1/bookings/1/status \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status": "confirmed"}'
```
