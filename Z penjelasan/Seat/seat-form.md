# 🪑 Seat - Form Component

## 🎯 Deskripsi Lengkap

**Purpose:** Interface untuk membuat dan mengedit seat dengan code definition, section assignment, dan status management.

> [!TIP]
> **Deskripsi Umum:**
> Form untuk membuat dan edit seat dengan code, section assignment, dan status management.

---

## 📋 Seat Form Fields

### **Seat Information**
```tsx
<input type="text" placeholder="Seat Code (e.g., A5)" maxLength="10" />
<select><option>Select Section</option></select>
<input type="number" placeholder="Display Order" min="1" />
```

### **Status**
```tsx
<select>
    <option value="available">Available</option>
    <option value="maintenance">Maintenance</option>
</select>
```

---

## 📋 Table Columns

| Column | Sortable | Filterable |
|--------|----------|-----------|
| **Seat Code** | Yes | Search |
| **Section** | Yes | Filter |
| **Status** | Yes | Yes |
| **Booked By** | No | No |
| **Booking Date** | Yes | Range |
| **Actions** | No | No |

---

## 🔌 API Endpoints

```http
GET /api/v1/seats
GET /api/v1/seats/{id}
POST /api/v1/seats
PUT /api/v1/seats/{id}
DELETE /api/v1/seats/{id}
GET /api/v1/seats/availability/{date}
PUT /api/v1/seats/bulk/status
POST /api/v1/seats/layout
```

**Seat Response:**
```json
{
  "id": 1,
  "code": "A1",
  "section": "Front",
  "status": "available",
  "booking": null,
  "display_order": 1,
  "created_at": "2024-01-15T10:30:00Z"
}
```

**Availability Response:**
```json
{
  "date": "2024-01-20",
  "seats": [
    {
      "id": 1,
      "code": "A1",
      "status": "available"
    }
  ],
  "total_capacity": 24,
  "available_count": 20,
  "booked_count": 4
}
```
