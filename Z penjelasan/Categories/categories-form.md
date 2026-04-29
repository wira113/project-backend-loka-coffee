# 🏷️ Categories - Form Component

## 🎯 Deskripsi Lengkap

**Purpose:** Interface untuk membuat dan mengedit kategori produk dengan parent-child hierarchy support dan SEO-friendly slug generation.

> [!TIP]
> **Deskripsi Umum:**
> Form untuk membuat dan edit kategori produk dengan hierarchy support.

---

## 🎯 Form Fields

### **Basic Information**
```tsx
<div className="space-y-4">
    <div className="form-group">
        <label htmlFor="name" className="block font-semibold mb-2">
            Category Name <span className="text-red-600">*</span>
        </label>
        <input
            id="name"
            type="text"
            maxLength="100"
            value={formData.name}
            onChange={(e) => {
                setFormData({...formData, name: e.target.value});
                // Auto-generate slug
                setFormData(prev => ({...prev, slug: generateSlug(e.target.value)}));
            }}
            className="w-full px-4 py-2 border rounded-lg"
            required
        />
    </div>

    <div className="form-group">
        <label htmlFor="slug" className="block font-semibold mb-2">
            URL Slug
        </label>
        <input
            id="slug"
            type="text"
            value={formData.slug}
            onChange={(e) => setFormData({...formData, slug: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg"
        />
    </div>

    <div className="form-group">
        <label htmlFor="parent_id" className="block font-semibold mb-2">
            Parent Category (Optional)
        </label>
        <select
            id="parent_id"
            value={formData.parent_id || ''}
            onChange={(e) => setFormData({...formData, parent_id: e.target.value || null})}
            className="w-full px-4 py-2 border rounded-lg"
        >
            <option value="">No Parent (Top Level)</option>
            {parentCategories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
        </select>
    </div>

    <div className="form-group">
        <label htmlFor="description" className="block font-semibold mb-2">
            Description (Optional)
        </label>
        <textarea
            id="description"
            rows="4"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg resize-none"
        />
    </div>

    <div className="form-group">
        <label className="flex items-center gap-2 cursor-pointer">
            <input
                type="checkbox"
                checked={formData.is_active}
                onChange={(e) => setFormData({...formData, is_active: e.target.checked})}
            />
            <span className="font-semibold">Active</span>
        </label>
    </div>
</div>
```

---

## 📱 Form Submit

```tsx
<div className="flex gap-3 justify-end mt-8 pt-6 border-t">
    <Link href={route('admin.categories.index')} className="px-6 py-2 border rounded-lg">
        Cancel
    </Link>
    <button type="submit" disabled={isSaving} className="px-6 py-2 bg-blue-600 text-white rounded-lg">
        {isEdit ? 'Update Category' : 'Create Category'}
    </button>
</div>
```
