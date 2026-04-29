# 📅 Booking - Index Page

## 🎯 Deskripsi Lengkap

**Purpose:** Halaman manajemen booking/reservasi restaurant untuk staff/admin mengelola semua booking customer dengan tracking status real-time dan staff assignment.

> [!TIP]
> **Deskripsi Umum:**
> Halaman utama untuk melihat daftar semua booking. Admin dapat view, edit, search, filter, dan manage status booking dari halaman ini.

---

## 🎯 Index Page Features

### **Main Display**
- **Table Layout**: Responsive table menampilkan semua bookings dengan status real-time
- **Sorting**: By booking date, guest name, status, total price
- **Search**: Real-time search by guest name, phone, email, booking ID
- **Filters**: By status (pending/confirmed/preparing/completed), by date range, by staff
- **Pagination**: Default 20 per page
- **Bulk Actions**: Status change, send notifications, export

### **Page Header**
```tsx
<div className="flex justify-between items-center mb-6">
    <div>
        <h1 className="text-3xl font-bold">Bookings</h1>
        <p className="text-gray-600 mt-1">Manage all customer bookings and reservations</p>
    </div>
    <Link href={route('admin.bookings.create')} className="btn btn-primary">
        + New Booking
    </Link>
</div>
```

---

## 📊 Table Structure

### **Column Definitions**

| Column | Type | Sortable | Filterable | Description |
|--------|------|----------|-----------|------------|
| **Checkbox** | Checkbox | No | No | Select multiple rows |
| **Booking ID** | Text | Yes | Via search | Unique booking reference |
| **Guest Name** | Text | Yes | Via search | Customer name with phone |
| **Date & Time** | DateTime | Yes | Via range | Booking schedule |
| **Guests** | Number | Yes | No | Number of people |
| **Package** | Text | No | Via filter | Package name |
| **Status** | Badge | Yes | Via filter | pending/confirmed/preparing/completed |
| **Total** | Currency | Yes | No | Total booking price |
| **Staff** | Text | Yes | Via filter | Assigned staff member |
| **Actions** | Buttons | No | No | View, Edit, Delete |

### **Example Row**
```
☐ | #BK-2024-001 | John Doe +6281234567 | Jan 20, 7:30 PM | 4 guests | Premium Package | Confirmed | Rp 750.000 | Sarah | [👁️] [✏️] [🗑️]
```

---

## 🔍 Filter & Search Features

### **Search**
```tsx
<input 
    type="search"
    placeholder="Search by guest name, phone, email, or booking ID..."
    onChange={(e) => {
        const params = new URLSearchParams(location.search);
        params.set('search', e.target.value);
        window.location = `?${params}`;
    }}
    className="w-full px-4 py-2 border rounded-lg"
/>
```

### **Status Filter**
```tsx
<select onChange={(e) => updateFilter('status', e.target.value)}>
    <option value="">All Status</option>
    <option value="pending">Pending</option>
    <option value="confirmed">Confirmed</option>
    <option value="preparing">Preparing</option>
    <option value="completed">Completed</option>
    <option value="cancelled">Cancelled</option>
</select>
```

### **Date Range Filter**
```tsx
<div className="flex gap-2">
    <input type="date" placeholder="From date" onChange={(e) => updateFilter('from_date', e.target.value)} />
    <input type="date" placeholder="To date" onChange={(e) => updateFilter('to_date', e.target.value)} />
</div>
```

### **Package Filter**
```tsx
<select onChange={(e) => updateFilter('package', e.target.value)}>
    <option value="">All Packages</option>
    {packages.map(pkg => (
        <option key={pkg.id} value={pkg.id}>{pkg.name}</option>
    ))}
</select>
```

### **Staff Filter**
```tsx
<select onChange={(e) => updateFilter('staff', e.target.value)}>
    <option value="">All Staff</option>
    {staffMembers.map(staff => (
        <option key={staff.id} value={staff.id}>{staff.name}</option>
    ))}
</select>
```

---

## 📱 Actions Column

### **Per-Row Actions**
```tsx
<td className="flex gap-2">
    {/* View */}
    <Link href={route('admin.bookings.show', booking.id)} title="View details">
        <Icon name="eye" className="w-5 h-5 text-blue-600 cursor-pointer" />
    </Link>
    
    {/* Edit */}
    <Link href={route('admin.bookings.edit', booking.id)} title="Edit">
        <Icon name="pencil" className="w-5 h-5 text-amber-600 cursor-pointer" />
    </Link>
    
    {/* Delete */}
    <button onClick={() => deleteBooking(booking.id)} title="Delete" className="text-red-600">
        <Icon name="trash" className="w-5 h-5 cursor-pointer" />
    </button>
</td>
```

### **Bulk Status Change**
```tsx
{selectedBookings.length > 0 && (
    <div className="bg-blue-50 p-4 rounded-lg mt-4 flex gap-2">
        <select onChange={(e) => bulkStatusChange(e.target.value)}>
            <option value="">Change Status for {selectedBookings.length} bookings</option>
            <option value="confirmed">Confirm</option>
            <option value="preparing">Preparing</option>
            <option value="completed">Complete</option>
            <option value="cancelled">Cancel</option>
        </select>
        <button onClick={() => bulkDelete()} className="btn btn-danger">
            Delete ({selectedBookings.length})
        </button>
    </div>
)}
```

---

## 📊 Responsive Behavior

### **Desktop (≥1024px)**
- Full table dengan semua columns
- Side-by-side filter controls
- Compact row height

### **Tablet (768px - 1023px)**
- Hide "Staff" column
- Stack filter controls vertically
- Smaller fonts

### **Mobile (<768px)**
- Card layout instead of table
- Show: ID, Guest, Date, Status, Total, Actions
- Stacked dropdown menu

---

## 🔄 Pagination

```tsx
<div className="flex justify-between items-center mt-6">
    <div className="text-sm text-gray-600">
        Showing {(page - 1) * perPage + 1} to {Math.min(page * perPage, total)} of {total} bookings
    </div>
    
    <div className="flex gap-1">
        {/* Pagination buttons */}
    </div>
    
    <select onChange={(e) => setPerPage(e.target.value)} defaultValue={perPage}>
        <option value="10">10 per page</option>
        <option value="25">25 per page</option>
        <option value="50">50 per page</option>
    </select>
</div>
```

---

## 🎨 UI States

### **Empty State**
```tsx
{bookings.length === 0 ? (
    <div className="text-center py-12">
        <Icon name="calendar" className="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h3 className="text-lg font-semibold text-gray-600">No bookings yet</h3>
        <p className="text-gray-500 mb-6">Create your first booking</p>
        <Link href={route('admin.bookings.create')} className="btn btn-primary">
            Create Booking
        </Link>
    </div>
) : (
    /* Table content */
)}
```

---

## ⚡ URL Structure

```
GET /admin/bookings
  - Query params: ?search=&status=&from_date=&to_date=&page=
  
Example URLs:
  /admin/bookings
  /admin/bookings?status=confirmed&from_date=2024-01-20
  /admin/bookings?search=john&page=2
```
