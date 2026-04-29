# 🪑 Seat - Table Columns

## 🎯 Deskripsi Lengkap

**Purpose:** Mendefinisikan struktur dari seat listing table untuk comprehensive seat information display dan status management.

> [!TIP]
> **Deskripsi Umum:**
> Definisi kolom tabel seat untuk index page dengan status indicators dan booking reference.

---

## 📋 Detailed Columns

### **Seat Code** - e.g., A1, B5
Sortable: Yes | Filterable: Search | Linked to details

### **Section** - Seating area
Sortable: Yes | Filterable: Yes

### **Status** - Badge (Available/Booked/Maintenance)
- Green: Available
- Red: Booked
- Gray: Maintenance
Sortable: Yes | Filterable: Yes

### **Booked By** - Customer name or "-"
Sortable: No | Filterable: No

### **Booking Date** - Date of booking
Sortable: Yes | Filterable: Range

---

## 🔌 Detailed API Response

### **Get All Seats**
```json
{
  "data": [
    {
      "id": 1,
      "code": "A1",
      "section": "Front Row",
      "status": "available",
      "booking_id": null,
      "booking": null,
      "display_order": 1,
      "created_at": "2024-01-15T10:30:00Z"
    },
    {
      "id": 2,
      "code": "A2",
      "section": "Front Row",
      "status": "booked",
      "booking_id": 5,
      "booking": {
        "id": 5,
        "reference_code": "BK-2024-001",
        "guest_name": "John Doe",
        "booking_date": "2024-01-20",
        "booking_time": "19:30"
      },
      "display_order": 2,
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {...}
}
```

### **Get Availability**
```json
{
  "data": {
    "date": "2024-01-20",
    "seats": [
      { "id": 1, "code": "A1", "status": "available" },
      { "id": 2, "code": "A2", "status": "booked" }
    ],
    "total_capacity": 24,
    "available_count": 20,
    "booked_count": 4,
    "maintenance_count": 0
  }
}
```

### **Bulk Status Update**
```http
PUT /api/v1/seats/bulk/status
```

**Request:**
```json
{
  "ids": [1, 3, 5],
  "status": "maintenance",
  "reason": "Cleaning scheduled"
}
```
