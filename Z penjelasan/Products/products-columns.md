# 🛍️ Products - Table Columns

## 🎯 Deskripsi Lengkap

**Purpose:** Mendefinisikan struktur visual dari product listing untuk quick product overview dan efficient bulk management.

> [!TIP]
> **Deskripsi Umum:**
> Definisi kolom tabel products untuk index page dengan sorting dan filtering.

---

## 📋 Column Details

### **Product Name** - With thumbnail image, 100x100px
Sortable: A→Z, Z→A | Filterable: Search | Link: Edit page

### **Category** - Category name
Sortable: Yes | Filterable: Dropdown | Link: Filter by category

### **Price** - Currency format
Sortable: High→Low, Low→High | Filterable: No

### **Stock** - Number with status indicator
- Green: In Stock (>threshold)
- Amber: Low Stock (≤threshold)
- Red: Out of Stock (0)
Sortable: Yes | Filterable: Status

### **Rating** - Star rating (★★★★☆)
Sortable: Yes | Filterable: No

### **Reviews** - Count with link to reviews
Sortable: No | Filterable: No

### **Status** - Badge (Active/Inactive)
Sortable: Yes | Filterable: Yes

---

## 🔌 Detailed API Response

### **Get All Products**
```json
{
  "data": [
    {
      "id": 1,
      "name": "Espresso",
      "sku": "ESP-001",
      "category": {
        "id": 1,
        "name": "Coffee"
      },
      "description": "Rich single shot espresso",
      "price": 35000,
      "old_price": null,
      "stock": 100,
      "low_stock_threshold": 20,
      "thumbnail_url": "https://example.com/products/1-thumb.jpg",
      "images_count": 3,
      "rating": 4.5,
      "reviews_count": 32,
      "is_active": true,
      "is_featured": true,
      "created_at": "2024-01-15T10:30:00Z"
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

### **Get Single Product**
```json
{
  "data": {
    "id": 1,
    "name": "Espresso",
    "sku": "ESP-001",
    "category_id": 1,
    "description": "Rich single shot espresso",
    "price": 35000,
    "stock": 100,
    "images": [
      {
        "id": 1,
        "url": "https://example.com/products/1-1.jpg",
        "is_main": true,
        "order": 1
      }
    ],
    "toppings": [
      {
        "id": 1,
        "name": "Extra shot",
        "price": 10000
      }
    ],
    "rating": 4.5,
    "reviews_count": 32,
    "is_active": true,
    "is_featured": true
  }
}
```

### **Create/Update Request**
```json
{
  "name": "Espresso",
  "sku": "ESP-001",
  "category_id": 1,
  "description": "Rich single shot espresso",
  "price": 35000,
  "stock": 100,
  "low_stock_threshold": 20,
  "is_active": true,
  "is_featured": false,
  "toppings": [1, 2, 3]
}
```
