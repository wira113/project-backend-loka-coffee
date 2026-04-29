# 📂 Categories Management System

> [!TIP]
> **Deskripsi Umum:**
> Categories adalah sistem kategorisasi produk di Loka Coffee. Admin bisa membuat kategori (Coffee, Beverages, Snacks, etc) dan mengorganisir produk. Customer melihat kategori di frontend untuk filter & browse produk lebih mudah.

---

## 📦 Data Structures (Models)

### **Category Model**

```php
class Category extends Model
{
    #[Fillable(['name', 'slug', 'sort_order', 'icon_url'])]
    protected $fillable = [
        'name',             // Nama kategori (Coffee, Beverages, Snacks)
        'slug',             // URL slug (auto-generate dari name)
        'sort_order',       // Urutan display (1, 2, 3, dst)
        'icon_url',         // Path ke icon image
    ];

    public function products(): HasMany { ... }      // Relasi ke Product
}
```

**Field Details:**
- **name** (string): Display name kategori. Contoh: "Coffee", "Cold Beverages", "Pastries"
  - Unique constraint di database
  - Max 100 karakter
- **slug** (string): URL-friendly version. Auto-generate dari name dengan `Str::slug()`
  - Contoh: "cold-beverages" dari "Cold Beverages"
  - Unique constraint di database
- **sort_order** (integer): Urutan tampil di frontend
  - Contoh: 1, 2, 3 (1 = paling atas)
  - Queryable: `Category::orderBy('sort_order')->get()`
- **icon_url** (string): Path ke icon image file
  - Optional field
  - Stored di `storage/app/public/category-icons/`
  - Contoh: "/storage/icons/coffee-cup.png"
- **created_at, updated_at** (datetime): Auto timestamps

---

## 🔧 Core Features

### **1. Category Index (Listing)**
- Query: `Category::orderBy('sort_order')->get()`
- Display: Table dengan columns: name, icon, sort_order, products_count, actions
- Actions: edit, delete, reorder

### **2. Create Category**
- Form input: name, icon upload, sort_order
- Validasi:
  - `name`: required, string, max:100, unique
  - `slug`: auto-generate, unique
  - `icon_url`: optional, image file, max 2MB
  - `sort_order`: integer
- On save: Auto-generate slug dari name
- Store icon file ke storage

### **3. Edit Category**
- Pre-populate form dengan existing data
- Update name, icon, sort_order
- Slug auto-update jika name berubah (unique validation except self)
- Delete old icon jika ada icon baru diupload

### **4. Delete Category**
- Can only delete jika tidak ada products di kategori ini
- Show error: "Cannot delete category with products"
- Option: Soft delete untuk keep history

### **5. Reorder Categories (Drag & Drop)**
- Update sort_order secara batch
- Frontend: Draggable category list
- Save new order ke database

---

## 💾 Database Relations

### **Categories → Products (One-to-Many)**
```
Category 1 ──────→ Many Products
  Coffee        → Espresso, Latte, Cappuccino, Americano
  Beverages     → Juice, Smoothie, Tea
  Snacks        → Croissant, Donut, Sandwich
```

**Query examples:**
```php
// Get all products in Coffee category
$coffeeCategory = Category::where('slug', 'coffee')->with('products')->first();
$coffeeProducts = $coffeeCategory->products;

// Get category with product count
$categories = Category::withCount('products')->orderBy('sort_order')->get();

// Delete all products when category deleted (onDelete cascade)
$category->products()->delete();
```

---

## 💾 Validation Rules

```php
// Create/Edit Category
'name' => 'required|string|max:100|unique:categories,name',  // unique except self saat edit
'icon_url' => 'nullable|image|mimes:jpg,jpeg,png,gif,svg|max:2048',
'sort_order' => 'required|integer|min:1',
```

---

## 🎯 Frontend Components

### **CategoryIndex (Admin)**
- **Table Display**:
  - Columns: Icon (thumbnail), Name, Products Count, Sort Order, Actions
  - Example: [Icon] | Coffee | 8 products | 1 | [Edit] [Delete]
- **Features**:
  - Draggable rows untuk reorder
  - Search by name
  - Add New Category button
  - Bulk delete option

### **CategoryForm (Create/Edit)**
- **Fields**:
  - Name input (text)
  - Icon upload (file picker)
  - Icon preview (show current icon)
  - Sort order input (number)
- **Actions**:
  - Save button
  - Cancel button
  - Delete button (edit mode only)

### **CategorySelect (Frontend - Public)**
- **Display Options**:
  - Horizontal pill buttons: [Coffee] [Beverages] [Snacks] [All]
  - Vertical sidebar: List dengan icons
  - Dropdown select
- **Functionality**:
  - Click kategori → Filter products by kategori
  - Show product count per kategori
  - Highlight active kategori

### **ProductsByCategory (Product Listing)**
- Display products filtered by selected category
- Sort by: newest, price low-high, bestseller
- Show category name di breadcrumb: Home > Products > [Category Name]

---

## 📊 Data Flow & Relationships

### **Category Lifecycle**

```
Create Category:
  Form → Validate → Auto-slug → Upload icon → Insert DB → Redirect

Edit Category:
  Load Category → Pre-populate → Validate → Upload new icon (if any)
    → Update DB → Redirect

Reorder:
  Drag rows → Calculate new sort_order → Bulk update → Save
    → Frontend update immediately

Delete:
  Check if has products → If yes: Block with error
                      → If no: Delete category & icon file

Product Filter:
  User click kategori → Load products where category_id = X
                     → Display filtered products
```

---

## 🔐 Authorization

- **View List**: Public (customer) + Admin
- **View Category Products**: Public (customer)
- **Create/Edit/Delete**: Admin only
- **Reorder**: Admin only

---

## 🎨 UI/UX Best Practices

### **Frontend (Customer View)**
1. **Visual Icons**: Use category icons untuk quick recognition
2. **Active State**: Highlight selected category
3. **Product Count**: Show "8 products" under kategori
4. **Mobile Responsive**: 
   - Desktop: Sidebar kategori + products grid
   - Mobile: Horizontal scroll kategori + full-width products

### **Admin View**
1. **Drag & Drop**: Intuitive reordering
2. **Bulk Actions**: Select multiple untuk delete
3. **Icon Preview**: Show current icon saat edit
4. **Conflict Prevention**: Show error jika delete kategori dengan products

---

## 🧮 Database Optimization

### **Indexes**
```sql
-- Index on slug untuk fast lookup
CREATE INDEX idx_categories_slug ON categories(slug);

-- Index on sort_order untuk efficient ordering
CREATE INDEX idx_categories_sort_order ON categories(sort_order);
```

### **Eager Loading**
```php
// Avoid N+1: Load products dengan category
Product::with('category')->get();

// Get categories dengan product count
Category::withCount('products')->get();
```

### **Caching**
```php
// Cache categories (frequently accessed, infrequently updated)
$categories = Cache::remember('categories', 3600, function() {
    return Category::orderBy('sort_order')->get();
});

// Invalidate cache saat update
Cache::forget('categories');
```

---

## 📈 Analytics & Reporting

### **Category Performance**
```
Category: Coffee
- Products: 8
- Total sales: Rp 25.000.000
- Best seller: Espresso (30% of coffee sales)
- Avg rating: 4.7/5 ⭐
```

### **Popular Categories (Last 30 Days)**
```
1. Coffee: 450 orders
2. Beverages: 320 orders
3. Snacks: 180 orders
4. Desserts: 95 orders
```

---

## ⚠️ Edge Cases

1. **Delete Category with Products**:
   - Block deletion
   - Option: Move products to other category before delete

2. **Rename Category (Slug Change)**:
   - Old URLs still valid or redirect?
   - Solution: Implement 301 redirect dari old slug ke new slug

3. **Duplicate Names**:
   - Prevent via unique constraint
   - Show error: "Category name already exists"

4. **Sort Order Conflicts**:
   - Two categories dengan sort_order sama
   - Solution: Auto-resolve dengan timestamp (newer on top)

5. **Icon File Deletion**:
   - When category updated with new icon
   - Delete old icon file dari storage
   - Handle orphaned files

---

## 🔄 Future Enhancements

1. **Subcategories**: Coffee → Espresso Based, Filter Coffee, etc
2. **Category Images**: Banner image per category
3. **Dynamic Pricing**: Different price per category
4. **Category Promotions**: Special discount per category
5. **Multi-language**: Category names dalam multiple languages
