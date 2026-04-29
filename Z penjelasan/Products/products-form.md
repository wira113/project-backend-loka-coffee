# 🛍️ Products - Form Component

## 🎯 Deskripsi Lengkap

**Purpose:** Comprehensive interface untuk membuat dan mengedit produk/menu dengan image gallery management, pricing, inventory, dan customization options (toppings).

> [!TIP]
> **Deskripsi Umum:**
> Form untuk membuat dan edit produk dengan image management, pricing, stock, dan topping assignment.

---

## 📋 Product Form Fields

### **Basic Information**
```tsx
<input type="text" placeholder="Product name" maxLength="255" />
<input type="text" placeholder="SKU code" maxLength="50" />
<select><option>Select category</option></select>
<textarea placeholder="Product description" rows="4" />
```

### **Pricing & Stock**
```tsx
<input type="number" placeholder="Price" min="0" />
<input type="number" placeholder="Stock quantity" min="0" />
<input type="number" placeholder="Low stock threshold" min="0" />
```

### **Images**
- Main image upload
- Gallery images (multiple)
- Drag-drop reordering

### **Toppings (if applicable)**
```tsx
Add/remove available toppings with prices
```

### **Status**
```tsx
<label><input type="checkbox" /> Active</label>
<label><input type="checkbox" /> Featured</label>
```

---

## 📋 Table Columns

| Column | Sortable | Filterable |
|--------|----------|-----------|
| **Product Name** | Yes | Search |
| **Category** | Yes | Yes |
| **Price** | Yes | Range |
| **Stock** | Yes | Status |
| **Rating** | Yes | No |
| **Status** | Yes | Yes |
| **Actions** | No | No |

---

## 🔌 API Endpoints

```http
GET /api/v1/products
GET /api/v1/products/{id}
POST /api/v1/products
PUT /api/v1/products/{id}
DELETE /api/v1/products/{id}
POST /api/v1/products/{id}/upload-image
DELETE /api/v1/products/{id}/images/{image_id}
POST /api/v1/products/bulk/export
```

**Sample Product Response:**
```json
{
  "id": 1,
  "name": "Espresso",
  "sku": "ESP-001",
  "category_id": 1,
  "description": "Single shot espresso",
  "price": 35000,
  "stock": 100,
  "low_stock_threshold": 20,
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
  "is_featured": true,
  "created_at": "2024-01-15T10:30:00Z"
}
```
