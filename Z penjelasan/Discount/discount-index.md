# 💰 Discount - Index Page

## 🎯 Deskripsi Lengkap

**Purpose:** Dashboard manajemen diskon/promo untuk admin mengatur kode diskon, jenis diskon, batasan penggunaan, dan tracking engagement dengan promo.

> [!TIP]
> **Deskripsi Umum:**
> Halaman manajemen diskon/promo. Admin dapat view, search, filter, dan manage discounts dengan fitur active/inactive status, usage tracking, dan expiration date.

---

## 🎯 Index Page Features

### **Main Display**
- **Table Layout**: Semua active dan inactive discounts
- **Quick Stats**: Total discounts, active discounts, total used
- **Sorting**: By name, type, value, created date
- **Search**: Real-time search by discount name/code
- **Filters**: By type (fixed/percentage), by status, by date range
- **Pagination**: Default 20 per page

### **Quick Stats Cards**
```tsx
<div className="grid grid-cols-4 gap-4 md:grid-cols-2 mb-6">
    <StatCard label="Total Discounts" value={totalDiscounts} />
    <StatCard label="Active Now" value={activeDiscounts} />
    <StatCard label="Total Used" value={totalUsed} trend="+45%" />
    <StatCard label="Savings" value={formatCurrency(totalSavings)} />
</div>
```

---

## 📊 Table Structure

| Column | Type | Sortable | Filterable |
|--------|------|----------|-----------|
| **Code** | Text | Yes | Via search |
| **Name** | Text | Yes | Via search |
| **Type** | Badge | Yes | Yes (Fixed/Percentage) |
| **Value** | Currency/% | Yes | No |
| **Max Usage** | Number | Yes | No |
| **Used** | Number | Yes | No |
| **Status** | Badge | Yes | Yes (Active/Inactive) |
| **Valid Until** | Date | Yes | No |
| **Actions** | Buttons | No | No |

---

## 🎨 Type Indicators

```tsx
<div className="flex items-center gap-2">
    {discount.type === 'fixed' ? (
        <>
            <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full">
                Fixed
            </span>
            <span className="font-bold">Rp {formatCurrency(discount.value)}</span>
        </>
    ) : (
        <>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full">
                Percentage
            </span>
            <span className="font-bold">{discount.value}%</span>
        </>
    )}
</div>
```

---

## 🔍 Advanced Filters

```tsx
<div className="space-y-4 p-4 bg-gray-50 border rounded-lg">
    <div>
        <label className="block text-sm font-semibold mb-2">Type</label>
        <div className="flex gap-2">
            {['fixed', 'percentage'].map(type => (
                <button
                    key={type}
                    onClick={() => filterByType(type)}
                    className={`px-3 py-1 rounded ${
                        activeFilters.type === type
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border hover:bg-gray-100'
                    }`}
                >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
            ))}
        </div>
    </div>
    
    <div>
        <label className="block text-sm font-semibold mb-2">Status</label>
        <select onChange={(e) => filterByStatus(e.target.value)} className="w-full px-3 py-2 border rounded">
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="expired">Expired</option>
        </select>
    </div>
    
    <div>
        <label className="block text-sm font-semibold mb-2">Valid Range</label>
        <input type="date" onChange={(e) => filterFromDate(e.target.value)} placeholder="From" className="w-full px-3 py-2 border rounded mb-2" />
        <input type="date" onChange={(e) => filterToDate(e.target.value)} placeholder="To" className="w-full px-3 py-2 border rounded" />
    </div>
</div>
```

---

## 📱 Mobile View

Card layout with status badges:
```tsx
<div className="bg-white border rounded-lg p-4 mb-3">
    <div className="flex justify-between items-start mb-3">
        <div>
            <h3 className="font-bold">{discount.code}</h3>
            <p className="text-sm text-gray-600">{discount.name}</p>
        </div>
        <StatusBadge active={discount.is_active} />
    </div>
    <div className="flex justify-between items-center mb-3">
        <span className="text-lg font-bold">{discount.type === 'fixed' ? 'Rp' : ''} {discount.value}{discount.type === 'percentage' ? '%' : ''}</span>
        <span className="text-sm text-gray-500">{discount.used}/{discount.max_usage}</span>
    </div>
</div>
```
