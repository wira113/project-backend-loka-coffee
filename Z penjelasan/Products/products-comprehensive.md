# 🛍️ Products Management System

> [!TIP]
> **Deskripsi Umum:**
> Products adalah sistem manajemen produk/menu di Loka Coffee. Admin dapat membuat, edit, hapus produk dengan kategori, pricing, image gallery, deskripsi, topping options, dan inventory tracking.

---

## 📦 Data Structures (Models)

### **Product Model**

```php
class Product extends Model
{
    protected $fillable = [
        'category_id',          // Foreign key ke Category
        'name',                 // Nama produk (Espresso, Croissant)
        'slug',                 // URL slug (auto-generate)
        'description',          // Deskripsi produk
        'price',                // Harga jual
        'cost',                 // Harga pokok (optional, untuk margin tracking)
        'sku',                  // Stock Keeping Unit (unique identifier)
        'image_url',            // Main product image
        'is_available',         // Produk aktif/tersedia
        'is_featured',          // Highlight di homepage
        'rating',               // Avg rating (1-5)
        'sold_count',           // Total terjual (tracking)
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'cost' => 'decimal:2',
        'rating' => 'decimal:2',
    ];

    // Relationships
    public function category(): BelongsTo { ... }         // Parent category
    public function images(): HasMany { ... }            // Product gallery
    public function toppings(): BelongsToMany { ... }    // Available toppings
    public function reviews(): HasMany { ... }          // Customer reviews
    public function orderItems(): HasMany { ... }       // Historical orders
}
```

### **ProductImage Model**

```php
class ProductImage extends Model
{
    protected $fillable = [
        'product_id',
        'image_url',
        'alt_text',             // Deskripsi image (SEO)
        'sort_order',           // Urutan di gallery
    ];
}
```

### **Topping Model** (Optional add-ons)

```php
class Topping extends Model
{
    protected $fillable = [
        'name',                 // Toping name (Extra shot, Whipped cream)
        'price',                // Harga tambahan
    ];

    public function products(): BelongsToMany { ... }    // Pivot to Product
}
```

### **ProductReview Model**

```php
class ProductReview extends Model
{
    protected $fillable = [
        'product_id',
        'user_id',
        'rating',               // 1-5 stars
        'comment',              // Review text
        'helpful_count',        // Helpful votes
    ];

    protected $casts = [
        'rating' => 'integer',
    ];
}
```

---

## 🔧 Core Features

### **1. Product Index (Listing - Admin)**
- Query: `Product::with('category')->latest()->get()`
- Table: SKU, Name, Category, Price, Stock, Status, Featured, Sold count, Actions
- Filters: by category, by status (available/unavailable), by featured
- Search: by name, SKU
- Bulk actions: change category, set featured, delete

### **2. Create Product**
- Form fields:
  - Category (dropdown)
  - Name (text input)
  - Description (rich text editor)
  - Price (number)
  - Cost (number, optional)
  - SKU (text, auto-generate dari name atau manual)
  - Main image upload
  - Gallery images (multiple)
  - Toppings selector (multi-select)
  - Featured toggle
  - Available toggle
- Validasi:
  - Name unique + max 255
  - Price > 0
  - Images: jpg/png, max 2MB each
  - SKU unique
- On create: Auto-generate slug dari name

### **3. Edit Product**
- Pre-populate all fields
- Add/remove gallery images
- Add/remove toppings
- Update pricing, category, description
- Slug auto-update if name changes

### **4. Delete Product**
- Soft delete recommended (keep order history)
- Or hard delete if never ordered

### **5. Quick Actions**
- Toggle featured
- Toggle available
- View analytics (sales, rating)
- View recent reviews

---

## 💰 Pricing Strategy

### **Pricing Fields**

```
Price (Harga Jual):
  - Contoh: Rp 50.000
  - Ditampilkan ke customer

Cost (Harga Pokok):
  - Contoh: Rp 25.000
  - Hanya visible ke admin
  - Untuk tracking margin

Margin:
  - Margin = (Price - Cost) / Price × 100%
  - Contoh: (50.000 - 25.000) / 50.000 × 100% = 50%
```

### **Dynamic Pricing (Future)**
```
Possible enhancements:
- Different price per size (Small, Medium, Large)
- Different price per category
- Time-based pricing (peak hours)
- Seasonal pricing
```

---

## 📷 Product Images

### **Image Types**

```
1. Main Image (image_url)
   - Satu image utama per produk
   - Display di product card
   - Display di product detail (large view)

2. Gallery Images (ProductImage)
   - Multiple images per produk
   - Carousel/slider di product detail
   - Zoom capability pada hover
```

### **Image Handling**

```php
// Upload main image
if ($request->hasFile('image_url')) {
    $path = $request->file('image_url')->store('products', 'public');
    $product->image_url = $path;
}

// Upload gallery images
foreach ($request->file('gallery_images', []) as $file) {
    ProductImage::create([
        'product_id' => $product->id,
        'image_url' => $file->store('products/gallery', 'public'),
    ]);
}
```

---

## 🎁 Toppings System

### **Toppings Concept**

```
Example: Coffee Topping Options
┌─────────────────────────────┐
│ Base Coffee (Price: Rp 50k) │
├─────────────────────────────┤
│ ✓ Extra Shot    + Rp 5.000  │
│ ✓ Whipped Cream + Rp 3.000  │
│ ✓ Chocolate     + Rp 4.000  │
│ ✓ Vanilla       + Rp 2.000  │
└─────────────────────────────┘

Customer can select multiple toppings:
- Order: Espresso + Extra Shot + Whipped Cream
- Total: 50.000 + 5.000 + 3.000 = Rp 58.000
```

### **Toppings Management (Admin)**

```
1. Create Topping:
   - Name: "Extra Shot", "Whipped Cream"
   - Price: +5.000, +3.000

2. Assign to Products:
   - Multi-select which products have this topping available
   - Pivot table: product_topping

3. Customer Select During Order:
   - Show available toppings for product
   - Calculate price: base_price + selected_toppings
```

---

## 📊 Inventory & Analytics

### **Tracking Metrics**

```
Per Product:
- Sold count: Total pernah terjual
- Rating: Avg rating dari customer reviews
- Popularity: Times appeared in orders

Dashboard:
- Best sellers: Top 10 products by sold_count
- Top rated: Top 10 products by rating
- Low stock alert: Products dengan sold_count < 5
```

---

## 💾 Validation Rules

```php
// Create/Edit Product
'category_id' => 'required|exists:categories,id',
'name' => 'required|string|max:255|unique:products,name',
'description' => 'required|string',
'price' => 'required|numeric|min:1',
'cost' => 'nullable|numeric|min:0',
'sku' => 'required|string|unique:products,sku',
'image_url' => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
'gallery_images.*' => 'image|mimes:jpg,jpeg,png,gif|max:2048',
'toppings' => 'nullable|array',
'toppings.*' => 'exists:toppings,id',
'is_available' => 'boolean',
'is_featured' => 'boolean',
```

---

## 🎯 Frontend Components

### **ProductIndex (Admin)**
- Table dengan columns: SKU, Name, Category, Price, Sold, Featured, Status
- Sortable columns
- Inline actions: Edit, Delete
- Batch actions: Featured toggle, Delete, Change category

### **ProductForm (Create/Edit)**
- Category dropdown
- Name input
- Description RichTextEditor
- Price number input
- Cost number input (optional)
- SKU input (auto-generate button)
- Image upload (main + gallery)
- Toppings multi-select
- Featured toggle
- Available toggle
- Save button

### **ProductCard (Frontend - Catalog)**
```
┌──────────────────────┐
│   [Main Image]       │
│                      │
│ Product Name         │
│ ⭐ 4.8 (125 reviews) │
│                      │
│ Rp 50.000            │
│ [Add to Cart]        │
└──────────────────────┘
```

### **ProductDetail (Frontend - Detail Page)**
- Large main image
- Gallery carousel
- Product name & description
- Rating & reviews
- Price
- Category breadcrumb
- Toppings selector (if available)
- Quantity selector
- Add to cart button
- Related products
- Customer reviews section

### **ProductGalleryViewer**
- Image carousel
- Thumbnail navigation
- Zoom on hover
- Fullscreen view option

---

## 🔐 Authorization

- **View List**: Public (customer) + Admin
- **View Detail**: Public (customer)
- **Create/Edit/Delete**: Admin only
- **Manage Toppings**: Admin only
- **View Analytics**: Admin only

---

## 📧 Notifications

```
- Product out of stock: Admin notified
- Low stock alert: When sold_count spike
- Review notification: Admin sees new review
```

---

## 📈 Performance & Optimization

### **Query Optimization**

```php
// Avoid N+1: Always eager load related data
Product::with('category', 'images', 'toppings')
    ->where('is_available', true)
    ->paginate();

// Use select untuk reduce data
Product::select('id', 'name', 'price', 'image_url', 'category_id')
    ->get();
```

### **Caching**

```php
// Cache featured products (frequently accessed)
$featured = Cache::remember('featured_products', 3600, function() {
    return Product::where('is_featured', true)
        ->with('category')
        ->get();
});

// Invalidate on update
Cache::forget('featured_products');
```

### **Database Indexes**

```sql
-- Fast lookup by slug
CREATE INDEX idx_products_slug ON products(slug);

-- Fast lookup by category
CREATE INDEX idx_products_category_id ON products(category_id);

-- Fast search by name
CREATE FULLTEXT INDEX idx_products_name ON products(name);
```

---

## 🎨 UI/UX Best Practices

1. **Product Image**: Always show main image first
2. **Price Prominence**: Highlight price for quick scanning
3. **Add to Cart CTA**: Clear button for purchase intent
4. **Rating Display**: Show star rating + review count
5. **Inventory Status**: Show "In Stock" / "Out of Stock"
6. **Related Products**: Suggest alternatives / upsell
7. **Mobile Responsive**: 
   - Desktop: Grid 4 columns
   - Tablet: Grid 2-3 columns
   - Mobile: Grid 1 column

---

## 🔄 Future Enhancements

1. **Product Variants**: Size, color options
2. **Inventory System**: Track stock levels
3. **Bulk Import**: CSV import for multiple products
4. **Product Bundles**: Package deals
5. **AI Recommendations**: Suggest based on purchase history
6. **Subscription Products**: Weekly coffee boxes
