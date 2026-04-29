# 📊 Booking - Table Columns

## 🎯 Deskripsi Lengkap

**Purpose:** Mendefinisikan struktur visual dari table booking listing untuk quick reference dan actionable insights tentang status dan details setiap booking.

> [!TIP]
> **Deskripsi Umum:**
> Definisi kolom-kolom yang ditampilkan di Index page dengan sorting, filtering, dan status indicators.

---

## 📋 Column Definitions

### **1. Checkbox**
```tsx
<td className="w-10">
    <input
        type="checkbox"
        checked={selectedIds.includes(booking.id)}
        onChange={(e) => toggleSelect(booking.id, e.target.checked)}
        className="rounded"
    />
</td>
```

---

### **2. Booking ID**
```tsx
<td className="py-4">
    <Link
        href={route('admin.bookings.show', booking.id)}
        className="font-mono font-semibold text-blue-600 hover:underline"
    >
        #{booking.reference_code}
    </Link>
    <p className="text-xs text-gray-500">
        {formatDate(booking.created_at)}
    </p>
</td>
```
**Sortable**: Yes | **Filterable**: Via search

---

### **3. Guest Name & Contact**
```tsx
<td className="py-4">
    <div>
        <p className="font-semibold text-gray-900">{booking.guest_name}</p>
        <p className="text-sm text-gray-500">{booking.phone}</p>
        {booking.email && <p className="text-sm text-gray-400">{booking.email}</p>}
    </div>
</td>
```
**Sortable**: Yes (by name) | **Filterable**: Via search

---

### **4. Date & Time**
```tsx
<td className="py-4">
    <div>
        <p className="font-semibold">{formatDate(booking.booking_date)}</p>
        <p className="text-sm text-gray-600">{booking.booking_time}</p>
        <p className="text-xs text-gray-500">
            {booking.duration} hours
        </p>
    </div>
</td>
```
**Sortable**: Yes | **Filterable**: Date range filter

---

### **5. Guests**
```tsx
<td className="py-4 text-center">
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold">
        {booking.num_guests}
    </span>
    <p className="text-xs text-gray-500 mt-1">
        of {booking.package.capacity}
    </p>
</td>
```
**Sortable**: Yes | **Filterable**: No

---

### **6. Package**
```tsx
<td className="py-4">
    <p className="font-semibold">{booking.package.name}</p>
    <p className="text-sm text-gray-500">{booking.package.capacity} guests</p>
</td>
```
**Sortable**: No | **Filterable**: Yes (dropdown)

---

### **7. Status Badge**
```tsx
<td className="py-4">
    <StatusBadge status={booking.status} />
</td>
```

**Status Variants**:
| Status | Badge Color | Icon | Description |
|--------|------------|------|-------------|
| pending | Yellow | ⏱️ | Waiting for confirmation |
| confirmed | Green | ✓ | Guest confirmed |
| preparing | Blue | 👨‍🍳 | Kitchen preparing |
| completed | Gray | ✓✓ | Order completed |
| cancelled | Red | ✕ | Booking cancelled |

**Sortable**: Yes | **Filterable**: Yes

---

### **8. Total Price**
```tsx
<td className="py-4 text-right">
    <p className="font-bold text-gray-900">
        Rp {formatCurrency(booking.total_price)}
    </p>
    <p className="text-xs text-gray-500">
        Deposit: Rp {formatCurrency(booking.deposit_amount)}
    </p>
</td>
```
**Sortable**: Yes (high to low) | **Filterable**: No

---

### **9. Staff Assigned**
```tsx
<td className="py-4">
    {booking.assigned_staff ? (
        <div className="flex items-center gap-2">
            <img
                src={booking.assigned_staff.avatar}
                alt={booking.assigned_staff.name}
                className="w-8 h-8 rounded-full"
            />
            <p className="text-sm">{booking.assigned_staff.name}</p>
        </div>
    ) : (
        <span className="text-gray-400 italic">Unassigned</span>
    )}
</td>
```
**Sortable**: Yes (by name) | **Filterable**: Yes (dropdown)

---

### **10. Actions**
```tsx
<td className="py-4">
    <div className="flex gap-2 justify-end">
        <Link
            href={route('admin.bookings.show', booking.id)}
            title="View details"
            className="p-2 hover:bg-blue-50 rounded"
        >
            <Icon name="eye" className="w-5 h-5 text-blue-600" />
        </Link>
        
        <Link
            href={route('admin.bookings.edit', booking.id)}
            title="Edit"
            className="p-2 hover:bg-amber-50 rounded"
        >
            <Icon name="pencil" className="w-5 h-5 text-amber-600" />
        </Link>
        
        <button
            onClick={() => deleteBooking(booking.id)}
            title="Delete"
            className="p-2 hover:bg-red-50 rounded"
        >
            <Icon name="trash" className="w-5 h-5 text-red-600" />
        </button>
    </div>
</td>
```
**Sortable**: No | **Filterable**: No

---

## 📱 Responsive Layout

### **Desktop (≥1024px)**: All 10 columns
### **Tablet (768px-1023px)**: Hide Staff column (9 columns)
### **Mobile (<768px)**: Card layout with ID, Guest, Date, Status, Total

---

## 🎨 Row Styling

```tsx
<tr className={`
    border-b border-gray-100
    hover:bg-blue-50
    transition-colors
    ${booking.status === 'cancelled' ? 'opacity-50' : ''}
`}>
    {/* Cells */}
</tr>
```

---

## ♿ Accessibility
- Proper ARIA labels for all sortable headers
- Color contrast ≥4.5:1
- Keyboard navigation support
