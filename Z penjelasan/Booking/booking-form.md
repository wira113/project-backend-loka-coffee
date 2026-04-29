# 📅 Booking - Form Component

## 🎯 Deskripsi Lengkap

**Purpose:** Interface pembuatan dan editing booking reservasi dengan interactive seat selection map, package pricing, dan complete guest information capture.

> [!TIP]
> **Deskripsi Umum:**
> Form untuk membuat dan edit booking. Termasuk guest info, package selection, date/time picker, seat selection, dan payment setup.

---

## 🎯 Form Features

### **Main Form Structure**
```tsx
<Form method="post" action={route(isEdit ? 'admin.bookings.update' : 'admin.bookings.store')}>
    <div className="grid grid-cols-3 gap-6">
        {/* Main Column (2/3) */}
        <div className="col-span-2 space-y-6">
            {/* Guest & Booking Info */}
        </div>
        
        {/* Sidebar (1/3) */}
        <div className="space-y-6">
            {/* Summary & Pricing */}
        </div>
    </div>
</Form>
```

---

## 👤 Guest Information Section

### **Guest Name & Contact**
```tsx
<div className="form-group">
    <label htmlFor="guest_name" className="block font-semibold mb-2">
        Guest Name <span className="text-red-600">*</span>
    </label>
    <input
        id="guest_name"
        type="text"
        name="guest_name"
        maxLength="100"
        value={formData.guest_name}
        onChange={(e) => setFormData({...formData, guest_name: e.target.value})}
        placeholder="Full name"
        className="w-full px-4 py-2 border rounded-lg"
        required
    />
    {errors.guest_name && <p className="text-red-600 text-sm mt-1">{errors.guest_name}</p>}
</div>

<div className="grid grid-cols-2 gap-4">
    <div className="form-group">
        <label htmlFor="phone" className="block font-semibold mb-2">
            Phone Number <span className="text-red-600">*</span>
        </label>
        <input
            id="phone"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            placeholder="+62 812 3456 7890"
            className="w-full px-4 py-2 border rounded-lg"
            required
        />
    </div>
    
    <div className="form-group">
        <label htmlFor="email" className="block font-semibold mb-2">
            Email (Optional)
        </label>
        <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            placeholder="guest@example.com"
            className="w-full px-4 py-2 border rounded-lg"
        />
    </div>
</div>
```

---

## 📦 Package Selection

### **Package Dropdown with Details**
```tsx
<div className="form-group">
    <label htmlFor="package_id" className="block font-semibold mb-2">
        Select Package <span className="text-red-600">*</span>
    </label>
    <select
        id="package_id"
        name="package_id"
        value={formData.package_id}
        onChange={(e) => handlePackageChange(e.target.value)}
        className="w-full px-4 py-2 border rounded-lg"
        required
    >
        <option value="">Choose a package...</option>
        {packages.map(pkg => (
            <option key={pkg.id} value={pkg.id}>
                {pkg.name} - Rp {formatCurrency(pkg.price)} / {pkg.capacity} guests
            </option>
        ))}
    </select>
    
    {selectedPackage && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-semibold text-blue-900">Package Details</h4>
            <p className="text-sm text-blue-700 mt-2">
                Capacity: {selectedPackage.capacity} guests
            </p>
            <p className="text-sm text-blue-700">
                Duration: {selectedPackage.duration} hours
            </p>
            <p className="text-sm text-blue-700">
                Includes: {selectedPackage.includes.join(', ')}
            </p>
            <p className="font-semibold text-blue-900 mt-3">
                Price: Rp {formatCurrency(selectedPackage.price)}
            </p>
        </div>
    )}
</div>
```

---

## 📅 Date & Time Selection

### **Booking Date & Time**
```tsx
<div className="grid grid-cols-2 gap-4">
    <div className="form-group">
        <label htmlFor="booking_date" className="block font-semibold mb-2">
            Booking Date <span className="text-red-600">*</span>
        </label>
        <input
            id="booking_date"
            type="date"
            name="booking_date"
            value={formData.booking_date}
            onChange={(e) => {
                setFormData({...formData, booking_date: e.target.value});
                // Filter available time slots
                fetchAvailableSlots(e.target.value);
            }}
            min={tomorrow}  // Can't book in the past
            className="w-full px-4 py-2 border rounded-lg"
            required
        />
    </div>
    
    <div className="form-group">
        <label htmlFor="booking_time" className="block font-semibold mb-2">
            Booking Time <span className="text-red-600">*</span>
        </label>
        <select
            id="booking_time"
            name="booking_time"
            value={formData.booking_time}
            onChange={(e) => setFormData({...formData, booking_time: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg"
            required
        >
            <option value="">Select time...</option>
            {availableSlots.map(slot => (
                <option key={slot} value={slot}>
                    {slot} - {addHours(slot, selectedPackage?.duration || 1)}
                </option>
            ))}
        </select>
    </div>
</div>
```

### **Number of Guests**
```tsx
<div className="form-group">
    <label htmlFor="num_guests" className="block font-semibold mb-2">
        Number of Guests <span className="text-red-600">*</span>
    </label>
    <input
        id="num_guests"
        type="number"
        name="num_guests"
        min="1"
        max={selectedPackage?.capacity || 10}
        value={formData.num_guests}
        onChange={(e) => setFormData({...formData, num_guests: e.target.value})}
        className="w-full px-4 py-2 border rounded-lg"
        required
    />
    <p className="text-sm text-gray-500 mt-1">
        Max capacity: {selectedPackage?.capacity || 'Select package'} guests
    </p>
</div>
```

---

## 🪑 Seat Selection

### **Interactive Seat Map**
```tsx
<div className="form-group">
    <label className="block font-semibold mb-4">
        Select Seats <span className="text-red-600">*</span>
    </label>
    
    <div className="grid grid-cols-6 gap-2 p-4 bg-gray-50 border rounded-lg">
        {seatLayout.map((row, rowIdx) => (
            <div key={rowIdx} className="col-span-full flex gap-2 justify-center">
                <span className="text-sm font-semibold text-gray-500 w-6">{String.fromCharCode(65 + rowIdx)}</span>
                <div className="flex gap-2">
                    {row.map((seat, seatIdx) => (
                        <button
                            key={`${rowIdx}-${seatIdx}`}
                            type="button"
                            onClick={() => toggleSeat(seat.id)}
                            disabled={seat.status === 'booked'}
                            className={`
                                w-10 h-10 rounded-lg font-bold text-xs
                                transition-all cursor-pointer
                                ${selectedSeats.includes(seat.id)
                                    ? 'bg-blue-600 text-white border-2 border-blue-800'
                                    : seat.status === 'booked'
                                    ? 'bg-red-200 text-gray-400 cursor-not-allowed'
                                    : 'bg-green-100 text-green-700 border-2 border-green-300 hover:bg-green-200'
                                }
                            `}
                        >
                            {seatIdx + 1}
                        </button>
                    ))}
                </div>
            </div>
        ))}
    </div>
    
    <div className="mt-4 flex gap-6 text-sm">
        <span className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
            Available
        </span>
        <span className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-600 rounded"></div>
            Selected ({selectedSeats.length})
        </span>
        <span className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-200 rounded"></div>
            Booked
        </span>
    </div>
</div>
```

---

## 💳 Payment & Notes Section

### **Payment Method**
```tsx
<div className="form-group">
    <label className="block font-semibold mb-3">Payment Method</label>
    <div className="space-y-2">
        {paymentMethods.map(method => (
            <label key={method.id} className="flex items-center gap-2 cursor-pointer">
                <input
                    type="radio"
                    name="payment_method"
                    value={method.id}
                    checked={formData.payment_method === method.id}
                    onChange={() => setFormData({...formData, payment_method: method.id})}
                />
                <span className="flex-1">
                    <strong>{method.name}</strong>
                    <p className="text-sm text-gray-500">{method.description}</p>
                </span>
            </label>
        ))}
    </div>
</div>

{formData.payment_method === 'online_transfer' && (
    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
        Payment link will be sent to guest's email for online transfer
    </div>
)}
```

### **Additional Notes**
```tsx
<div className="form-group">
    <label htmlFor="notes" className="block font-semibold mb-2">
        Special Requests or Notes (Optional)
    </label>
    <textarea
        id="notes"
        name="notes"
        rows="4"
        value={formData.notes}
        onChange={(e) => setFormData({...formData, notes: e.target.value})}
        placeholder="Any special dietary requirements, preferences, or requests..."
        className="w-full px-4 py-2 border rounded-lg resize-none"
    />
</div>
```

---

## ⚙️ Sidebar - Booking Summary

### **Price Breakdown**
```tsx
<div className="bg-white border rounded-lg p-4">
    <h3 className="font-semibold mb-4">Booking Summary</h3>
    
    <div className="space-y-3 border-b pb-3 mb-3">
        <div className="flex justify-between text-sm">
            <span>Package Price</span>
            <span>Rp {formatCurrency(packagePrice)}</span>
        </div>
        <div className="flex justify-between text-sm">
            <span>Additional Items</span>
            <span>Rp {formatCurrency(additionalItems)}</span>
        </div>
        {discount > 0 && (
            <div className="flex justify-between text-sm text-green-600">
                <span>Discount</span>
                <span>- Rp {formatCurrency(discount)}</span>
            </div>
        )}
    </div>
    
    <div className="flex justify-between font-bold text-lg mb-4">
        <span>Total</span>
        <span className="text-blue-600">Rp {formatCurrency(totalPrice)}</span>
    </div>
    
    {totalPrice > 0 && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded text-sm text-blue-700">
            Deposit: Rp {formatCurrency(deposit)} ({depositPercent}%)
        </div>
    )}
</div>
```

---

## 📱 Validation & Error Handling

```php
// Server-side validation
$validated = $request->validate([
    'guest_name' => 'required|string|max:100',
    'phone' => 'required|string|regex:/^(\\+62|0)[0-9]{9,12}$/',
    'email' => 'nullable|email',
    'package_id' => 'required|exists:booking_packages,id',
    'booking_date' => 'required|date|after:today',
    'booking_time' => 'required|date_format:H:i',
    'num_guests' => 'required|integer|min:1',
    'seats' => 'required|array|min:1',
    'seats.*' => 'exists:seats,id',
    'payment_method' => 'required|in:cash,online_transfer,bank_transfer',
    'notes' => 'nullable|string|max:500',
]);
```

---

## 🎨 Form Submit Area

```tsx
<div className="flex gap-3 justify-end mt-8 pt-6 border-t sticky bottom-0 bg-white">
    <Link
        href={route('admin.bookings.index')}
        className="px-6 py-2 border rounded-lg hover:bg-gray-50"
    >
        Cancel
    </Link>
    
    <button
        type="submit"
        disabled={isSaving}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
    >
        {isSaving ? 'Saving...' : isEdit ? 'Update Booking' : 'Create Booking'}
    </button>
</div>
```
