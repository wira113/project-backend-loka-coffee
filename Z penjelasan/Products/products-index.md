# 🛍️ Products - Index Page

> [!TIP]
> **Halaman utama untuk mengelola produk. Admin dapat view stock, pricing, images, dan manage product catalog.**

---

## 🎯 Index Page Features

### **Dashboard Metrics**
```tsx
<div className="grid grid-cols-5 gap-4 md:grid-cols-2 mb-6">
    <MetricCard label="Total Products" value={stats.totalProducts} />
    <MetricCard label="In Stock" value={stats.inStock} color="green" />
    <MetricCard label="Low Stock" value={stats.lowStock} color="amber" />
    <MetricCard label="Out of Stock" value={stats.outOfStock} color="red" />
    <MetricCard label="Total Value" value={formatCurrency(stats.inventoryValue)} />
</div>
```

---

## 📊 Table Structure

| Column | Type | Sortable | Filterable |
|--------|------|----------|-----------|
| **Product Name** | Text | Yes | Via search |
| **Category** | Text | Yes | Via filter |
| **Price** | Currency | Yes | Range filter |
| **Stock** | Number | Yes | Status filter |
| **Rating** | Stars | Yes | No |
| **Reviews** | Number | Yes | No |
| **Status** | Badge | Yes | Yes |
| **Actions** | Buttons | No | No |

---

## 🔍 Search & Filter

```tsx
<div className="flex gap-4 mb-6">
    <input
        type="search"
        placeholder="Search products by name or SKU..."
        onChange={(e) => handleSearch(e.target.value)}
        className="flex-1 px-4 py-2 border rounded-lg"
    />
    
    <select onChange={(e) => filterByCategory(e.target.value)} className="border rounded px-3 py-2">
        <option value="">All Categories</option>
        {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
    </select>
    
    <select onChange={(e) => filterByStock(e.target.value)} className="border rounded px-3 py-2">
        <option value="">All Stock</option>
        <option value="in_stock">In Stock</option>
        <option value="low_stock">Low Stock</option>
        <option value="out_of_stock">Out of Stock</option>
    </select>
    
    <select onChange={(e) => filterByStatus(e.target.value)} className="border rounded px-3 py-2">
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
    </select>
</div>
```

---

## 📱 Product Card (Grid View Alternative)

```tsx
<div className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition">
    {/* Product Image */}
    <div className="relative h-48 bg-gray-100">
        <img
            src={product.thumbnail_url || '/placeholder.jpg'}
            alt={product.name}
            className="w-full h-full object-cover"
        />
        {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="text-white font-bold">OUT OF STOCK</span>
            </div>
        )}
        <span className="absolute top-2 right-2 px-2 py-1 bg-blue-600 text-white text-xs font-semibold rounded">
            {product.stock} left
        </span>
    </div>
    
    {/* Product Info */}
    <div className="p-4">
        <p className="text-xs text-gray-500 mb-1">{product.category.name}</p>
        <h3 className="font-bold text-lg mb-2 line-clamp-2">{product.name}</h3>
        
        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
            <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < Math.floor(product.rating) ? '⭐' : '☆'} />
                ))}
            </div>
            <span className="text-sm text-gray-600">({product.reviews_count})</span>
        </div>
        
        {/* Price */}
        <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-bold text-blue-600">
                Rp {formatCurrency(product.price)}
            </span>
            {product.old_price && (
                <span className="text-sm text-gray-400 line-through">
                    Rp {formatCurrency(product.old_price)}
                </span>
            )}
        </div>
        
        {/* Actions */}
        <div className="flex gap-2">
            <Link
                href={route('admin.products.edit', product.id)}
                className="btn btn-secondary flex-1 btn-sm"
            >
                Edit
            </Link>
            <button
                onClick={() => deleteProduct(product.id)}
                className="btn btn-danger btn-sm"
            >
                🗑️
            </button>
        </div>
    </div>
</div>
```

---

## 🎨 Stock Status Indicators

```tsx
<div className="flex items-center gap-2">
    {product.stock > product.low_stock_threshold ? (
        <>
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <span className="text-green-700 font-semibold">In Stock ({product.stock})</span>
        </>
    ) : product.stock > 0 ? (
        <>
            <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
            <span className="text-amber-700 font-semibold">Low Stock ({product.stock})</span>
        </>
    ) : (
        <>
            <span className="w-2 h-2 bg-red-500 rounded-full"></span>
            <span className="text-red-700 font-semibold">Out of Stock</span>
        </>
    )}
</div>
```

---

## 📱 Mobile View

Card-based layout with grid fallback.

---

## ⚡ Bulk Actions

```tsx
{selectedProducts.length > 0 && (
    <div className="bg-blue-50 p-4 rounded-lg flex gap-2">
        <button onClick={() => bulkActivate()} className="btn btn-success">
            Activate ({selectedProducts.length})
        </button>
        <button onClick={() => bulkDeactivate()} className="btn btn-warning">
            Deactivate ({selectedProducts.length})
        </button>
        <button onClick={() => bulkDelete()} className="btn btn-danger">
            Delete ({selectedProducts.length})
        </button>
        <button onClick={() => bulkExport()} className="btn btn-secondary">
            Export as CSV
        </button>
    </div>
)}
```
