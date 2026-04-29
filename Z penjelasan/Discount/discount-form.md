# 💰 Discount - Form Component

## 🎯 Deskripsi Lengkap

**Purpose:** Interface untuk membuat dan mengedit kode diskon dengan flexible type configuration (fixed amount atau percentage) dan comprehensive usage limit controls.

> [!TIP]
> **Deskripsi Umum:**
> Form untuk membuat dan edit discount dengan fixed atau percentage type.

---

## 🎯 Form Fields

### **Basic Information**
```tsx
<div className="space-y-4">
    <div className="form-group">
        <label htmlFor="code" className="block font-semibold mb-2">
            Discount Code <span className="text-red-600">*</span>
        </label>
        <input
            id="code"
            type="text"
            maxLength="50"
            value={formData.code}
            onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})}
            placeholder="e.g., WELCOME50, SUMMER20"
            className="w-full px-4 py-2 border rounded-lg font-mono"
            required
        />
    </div>

    <div className="form-group">
        <label htmlFor="name" className="block font-semibold mb-2">
            Discount Name <span className="text-red-600">*</span>
        </label>
        <input
            id="name"
            type="text"
            maxLength="100"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="e.g., Summer Sale, Welcome Discount"
            className="w-full px-4 py-2 border rounded-lg"
            required
        />
    </div>

    <div className="form-group">
        <label className="block font-semibold mb-3">Discount Type <span className="text-red-600">*</span></label>
        <div className="flex gap-4">
            {['fixed', 'percentage'].map(type => (
                <label key={type} className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="radio"
                        name="type"
                        value={type}
                        checked={formData.type === type}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                    />
                    <span className="font-semibold">
                        {type === 'fixed' ? 'Fixed Amount (Rp)' : 'Percentage (%)'}
                    </span>
                </label>
            ))}
        </div>
    </div>

    <div className="form-group">
        <label htmlFor="value" className="block font-semibold mb-2">
            Discount Value <span className="text-red-600">*</span>
        </label>
        <div className="flex gap-2">
            <span className="px-3 py-2 bg-gray-100 border rounded-lg text-gray-600">
                {formData.type === 'fixed' ? 'Rp' : '%'}
            </span>
            <input
                id="value"
                type="number"
                min="0"
                value={formData.value}
                onChange={(e) => setFormData({...formData, value: e.target.value})}
                className="flex-1 px-4 py-2 border rounded-lg"
                required
            />
        </div>
    </div>

    {formData.type === 'percentage' && (
        <div className="form-group">
            <label htmlFor="max_discount" className="block font-semibold mb-2">
                Maximum Discount Amount (Rp) (Optional)
            </label>
            <input
                id="max_discount"
                type="number"
                min="0"
                value={formData.max_discount}
                onChange={(e) => setFormData({...formData, max_discount: e.target.value})}
                placeholder="Cap the discount amount"
                className="w-full px-4 py-2 border rounded-lg"
            />
        </div>
    )}
</div>
```

### **Usage Limits**
```tsx
<div className="space-y-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
    <h3 className="font-bold">Usage Limits</h3>
    
    <div className="form-group">
        <label htmlFor="max_usage" className="block font-semibold mb-2">
            Maximum Uses (Optional)
        </label>
        <input
            id="max_usage"
            type="number"
            min="0"
            value={formData.max_usage}
            onChange={(e) => setFormData({...formData, max_usage: e.target.value})}
            placeholder="Leave empty for unlimited"
            className="w-full px-4 py-2 border rounded-lg"
        />
    </div>

    <div className="form-group">
        <label htmlFor="max_per_customer" className="block font-semibold mb-2">
            Max Uses Per Customer (Optional)
        </label>
        <input
            id="max_per_customer"
            type="number"
            min="0"
            value={formData.max_per_customer}
            onChange={(e) => setFormData({...formData, max_per_customer: e.target.value})}
            placeholder="Default: 1"
            className="w-full px-4 py-2 border rounded-lg"
        />
    </div>
</div>
```

### **Validity Period**
```tsx
<div className="space-y-4 p-4 bg-green-50 border border-green-200 rounded-lg">
    <h3 className="font-bold">Validity Period</h3>
    
    <div className="grid grid-cols-2 gap-4">
        <div className="form-group">
            <label htmlFor="valid_from" className="block font-semibold mb-2">
                Valid From
            </label>
            <input
                id="valid_from"
                type="datetime-local"
                value={formData.valid_from}
                onChange={(e) => setFormData({...formData, valid_from: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg"
            />
        </div>

        <div className="form-group">
            <label htmlFor="valid_until" className="block font-semibold mb-2">
                Valid Until
            </label>
            <input
                id="valid_until"
                type="datetime-local"
                value={formData.valid_until}
                onChange={(e) => setFormData({...formData, valid_until: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg"
            />
        </div>
    </div>
</div>
```

### **Status**
```tsx
<div className="form-group">
    <label className="flex items-center gap-2 cursor-pointer">
        <input
            type="checkbox"
            checked={formData.is_active}
            onChange={(e) => setFormData({...formData, is_active: e.target.checked})}
        />
        <span className="font-semibold">Active (available for use)</span>
    </label>
</div>
```

---

## 📱 Form Submit

```tsx
<div className="flex gap-3 justify-end mt-8 pt-6 border-t">
    <Link href={route('admin.discounts.index')} className="px-6 py-2 border rounded-lg">
        Cancel
    </Link>
    <button type="submit" disabled={isSaving} className="px-6 py-2 bg-blue-600 text-white rounded-lg">
        {isEdit ? 'Update Discount' : 'Create Discount'}
    </button>
</div>
```
