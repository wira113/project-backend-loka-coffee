# 📦 Booking Packages - Form Component

## 🎯 Deskripsi Lengkap

**Purpose:** Interface untuk membuat dan mengedit paket booking dengan dynamic included items list dan flexible pricing configuration.

> [!TIP]
> **Deskripsi Umum:**
> Form untuk membuat dan edit booking packages dengan pricing, capacity, dan included items.

---

## 🎯 Form Fields

### **Basic Information**
```tsx
<div className="space-y-4">
    <div className="form-group">
        <label htmlFor="name" className="block font-semibold mb-2">
            Package Name <span className="text-red-600">*</span>
        </label>
        <input
            id="name"
            type="text"
            name="name"
            maxLength="100"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="e.g., Premium Package, Standard Package"
            className="w-full px-4 py-2 border rounded-lg"
            required
        />
    </div>

    <div className="form-group">
        <label htmlFor="capacity" className="block font-semibold mb-2">
            Guest Capacity <span className="text-red-600">*</span>
        </label>
        <input
            id="capacity"
            type="number"
            name="capacity"
            min="1"
            max="100"
            value={formData.capacity}
            onChange={(e) => setFormData({...formData, capacity: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg"
            required
        />
        <p className="text-sm text-gray-500 mt-1">Maximum number of guests</p>
    </div>

    <div className="form-group">
        <label htmlFor="duration" className="block font-semibold mb-2">
            Duration (hours) <span className="text-red-600">*</span>
        </label>
        <input
            id="duration"
            type="number"
            name="duration"
            min="1"
            max="12"
            value={formData.duration}
            onChange={(e) => setFormData({...formData, duration: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg"
            required
        />
    </div>
</div>
```

### **Pricing**
```tsx
<div className="space-y-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
    <h3 className="font-bold">Pricing</h3>
    
    <div className="form-group">
        <label htmlFor="price" className="block font-semibold mb-2">
            Base Price <span className="text-red-600">*</span>
        </label>
        <div className="flex gap-2">
            <span className="px-3 py-2 bg-white border rounded-lg text-gray-600">Rp</span>
            <input
                id="price"
                type="number"
                name="price"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                className="flex-1 px-4 py-2 border rounded-lg"
                required
            />
        </div>
    </div>
    
    <div className="form-group">
        <label htmlFor="deposit_percentage" className="block font-semibold mb-2">
            Deposit % <span className="text-blue-600">(Optional)</span>
        </label>
        <input
            id="deposit_percentage"
            type="number"
            name="deposit_percentage"
            min="0"
            max="100"
            value={formData.deposit_percentage}
            onChange={(e) => setFormData({...formData, deposit_percentage: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg"
            placeholder="Default: 30"
        />
        <p className="text-sm text-gray-600 mt-1">
            Minimum deposit required: Rp {formatCurrency(formData.price * (formData.deposit_percentage || 30) / 100)}
        </p>
    </div>
</div>
```

### **Included Items**
```tsx
<div className="form-group">
    <label className="block font-semibold mb-2">
        Included Items <span className="text-red-600">*</span>
    </label>
    
    <div className="space-y-2 mb-4">
        {formData.includes.map((item, idx) => (
            <div key={idx} className="flex gap-2">
                <input
                    type="text"
                    value={item}
                    onChange={(e) => updateIncludesItem(idx, e.target.value)}
                    placeholder="e.g., Welcome drinks, Dessert"
                    className="flex-1 px-4 py-2 border rounded-lg"
                />
                <button
                    type="button"
                    onClick={() => removeIncludesItem(idx)}
                    className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                >
                    Remove
                </button>
            </div>
        ))}
    </div>
    
    <button
        type="button"
        onClick={() => addIncludesItem()}
        className="px-4 py-2 border-2 border-dashed border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50"
    >
        + Add Item
    </button>
</div>
```

### **Status & Description**
```tsx
<div className="space-y-4">
    <div className="form-group">
        <label className="block font-semibold mb-2">Status</label>
        <label className="flex items-center gap-2 cursor-pointer">
            <input
                type="checkbox"
                name="is_active"
                checked={formData.is_active}
                onChange={(e) => setFormData({...formData, is_active: e.target.checked})}
            />
            <span>Active (available for booking)</span>
        </label>
    </div>

    <div className="form-group">
        <label htmlFor="description" className="block font-semibold mb-2">
            Description (Optional)
        </label>
        <textarea
            id="description"
            name="description"
            rows="4"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            placeholder="Additional details about this package..."
            className="w-full px-4 py-2 border rounded-lg resize-none"
        />
    </div>
</div>
```

---

## 📱 Form Submit

```tsx
<div className="flex gap-3 justify-end mt-8 pt-6 border-t sticky bottom-0 bg-white">
    <Link
        href={route('admin.booking-packages.index')}
        className="px-6 py-2 border rounded-lg hover:bg-gray-50"
    >
        Cancel
    </Link>
    
    <button
        type="submit"
        disabled={isSaving}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
    >
        {isSaving ? 'Saving...' : isEdit ? 'Update Package' : 'Create Package'}
    </button>
</div>
```
