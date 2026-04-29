# 📦 Booking Packages - Index Page

## 🎯 Deskripsi Lengkap

**Purpose:** Dashboard manajemen paket booking restaurant untuk admin mengatur pricing, capacity, dan included items yang ditawarkan kepada customers.

> [!TIP]
> **Deskripsi Umum:**
> Halaman manajemen paket/package booking restaurant. Admin dapat view semua packages, lihat harga, kapasitas, included items, dan manage packages (create, edit, delete).

---

## 🎯 Index Page Features

### **Page Header with Quick Stats**
```tsx
<div className="space-y-6">
    <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold">Booking Packages</h1>
            <p className="text-gray-600">Manage pricing tiers and packages</p>
        </div>
        <Link href={route('admin.booking-packages.create')} className="btn btn-primary">
            + New Package
        </Link>
    </div>
    
    {/* Quick Stats */}
    <div className="grid grid-cols-4 gap-4 md:grid-cols-2">
        <StatCard label="Total Packages" value={totalPackages} />
        <StatCard label="Active Packages" value={activePackages} />
        <StatCard label="Avg Price" value={formatCurrency(avgPrice)} />
        <StatCard label="Total Capacity" value={totalCapacity} />
    </div>
</div>
```

---

## 📊 Table Structure

| Column | Type | Sortable | Filterable |
|--------|------|----------|-----------|
| **Package Name** | Text | Yes | Via search |
| **Capacity** | Number | Yes | No |
| **Duration** | Number | Yes | No |
| **Base Price** | Currency | Yes | No |
| **Included Items** | Badge | No | No |
| **Status** | Badge | Yes | Yes (Active/Inactive) |
| **Bookings** | Number | Yes | No |
| **Created** | Date | Yes | No |
| **Actions** | Buttons | No | No |

---

## 🔄 Display Options

### **Grid/Card View** (Alternative to table)
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {packages.map(pkg => (
        <div key={pkg.id} className="bg-white border rounded-lg p-6 hover:shadow-lg transition">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold">{pkg.name}</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    pkg.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                }`}>
                    {pkg.is_active ? 'Active' : 'Inactive'}
                </span>
            </div>
            
            <div className="space-y-2 mb-6 pb-6 border-b">
                <p className="text-2xl font-bold text-blue-600">
                    Rp {formatCurrency(pkg.price)}
                </p>
                <p className="text-sm text-gray-600">
                    {pkg.capacity} guests • {pkg.duration} hours
                </p>
            </div>
            
            <ul className="space-y-2 mb-6 text-sm">
                {pkg.includes.split(',').map((item, i) => (
                    <li key={i} className="flex gap-2">
                        <span className="text-green-600">✓</span>
                        <span>{item.trim()}</span>
                    </li>
                ))}
            </ul>
            
            <div className="flex gap-2">
                <Link href={route('admin.booking-packages.edit', pkg.id)} className="btn btn-secondary flex-1">
                    Edit
                </Link>
                <button onClick={() => deletePackage(pkg.id)} className="btn btn-outline-danger flex-1">
                    Delete
                </button>
            </div>
        </div>
    ))}
</div>
```

---

## 🎨 UI States

### **Empty State**
```tsx
{packages.length === 0 && (
    <div className="text-center py-12">
        <Icon name="package" className="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h3 className="text-lg font-semibold text-gray-600">No packages yet</h3>
        <Link href={route('admin.booking-packages.create')} className="btn btn-primary mt-4">
            Create First Package
        </Link>
    </div>
)}
```

---

## 🔄 Bulk Actions

```tsx
{selectedPackages.length > 0 && (
    <div className="bg-blue-50 p-4 rounded-lg flex gap-2">
        <button onClick={() => bulkActivate()} className="btn btn-success">
            Activate ({selectedPackages.length})
        </button>
        <button onClick={() => bulkDeactivate()} className="btn btn-warning">
            Deactivate ({selectedPackages.length})
        </button>
        <button onClick={() => bulkDelete()} className="btn btn-danger">
            Delete ({selectedPackages.length})
        </button>
    </div>
)}
```
