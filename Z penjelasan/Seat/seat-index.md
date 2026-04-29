# 🪑 Seat - Index Page

## 🎯 Deskripsi Lengkap

**Purpose:** Interactive seat management dashboard dengan visual 2D layout untuk admin/staff viewing seat availability, booking status, dan maintenance scheduling.

> [!TIP]
> **Deskripsi Umum:**
> Halaman manajemen tempat duduk/seat restaurant. Fitur interactive 2D seat map, status indicator (available/booked/maintenance), seat details panel, dan quick actions.

---

## 🎯 Index Page Features

### **Dashboard**
```tsx
<div className="grid grid-cols-4 gap-4 md:grid-cols-2 mb-6">
    <MetricCard label="Total Seats" value={stats.totalSeats} />
    <MetricCard label="Available" value={stats.availableSeats} color="green" />
    <MetricCard label="Booked" value={stats.bookedSeats} color="amber" />
    <MetricCard label="Maintenance" value={stats.maintenanceSeats} color="gray" />
</div>
```

### **Main Display**
- **Visual Seat Map**: Interactive grid menampilkan semua seats dengan status
- **Filters**: By status (available/booked/maintenance), by area/section
- **Bulk Management**: Change status multiple seats
- **Reservation Info**: Click seat to see booking details

---

## 🗺️ Interactive Seat Map

```tsx
<div className="bg-white border rounded-lg p-6">
    {/* Stage/Screen Area */}
    <div className="text-center mb-8">
        <div className="mx-auto max-w-2xl h-16 bg-black rounded-full flex items-center justify-center text-white font-bold">
            STAGE / SCREEN
        </div>
    </div>
    
    {/* Seat Grid */}
    <div className="grid grid-cols-12 gap-2 max-w-4xl mx-auto">
        {rows.map((row, rowIdx) => (
            <div key={row} className="col-span-12 flex gap-2 items-center justify-center">
                {/* Row Label */}
                <span className="w-6 text-center font-bold text-gray-600">{row}</span>
                
                {/* Seats */}
                <div className="flex gap-2">
                    {Array.from({length: seatsPerRow}, (_, i) => {
                        const seatId = `${row}${i + 1}`;
                        const seat = seatsMap[seatId];
                        
                        return (
                            <button
                                key={seatId}
                                onClick={() => handleSeatClick(seat)}
                                className={`
                                    w-10 h-10 rounded text-xs font-bold
                                    transition-all cursor-pointer
                                    ${seat.status === 'booked'
                                        ? 'bg-red-300 text-red-700 cursor-not-allowed'
                                        : seat.status === 'maintenance'
                                        ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                                        : 'bg-green-200 text-green-700 hover:bg-green-300 border-2 border-green-400'
                                    }
                                    ${selectedSeat?.id === seat.id ? 'ring-2 ring-blue-600' : ''}
                                `}
                                disabled={seat.status !== 'available'}
                            >
                                {i + 1}
                            </button>
                        );
                    })}
                </div>
            </div>
        ))}
    </div>
    
    {/* Legend */}
    <div className="flex gap-6 justify-center mt-8 text-sm">
        <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-200 border-2 border-green-400 rounded"></div>
            <span>Available</span>
        </div>
        <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-300 rounded"></div>
            <span>Booked</span>
        </div>
        <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-300 rounded"></div>
            <span>Maintenance</span>
        </div>
    </div>
</div>
```

---

## 📋 Seat Details Panel

### **Selected Seat Info**
```tsx
{selectedSeat && (
    <div className="bg-white border rounded-lg p-4 max-w-sm">
        <h3 className="font-bold text-lg mb-4">Seat {selectedSeat.code}</h3>
        
        <div className="space-y-3 mb-4 pb-4 border-b">
            <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="font-semibold">
                    {selectedSeat.status === 'booked' ? '🔴 Booked' :
                     selectedSeat.status === 'maintenance' ? '🔧 Maintenance' :
                     '🟢 Available'}
                </p>
            </div>
            
            {selectedSeat.status === 'booked' && selectedSeat.booking && (
                <>
                    <div>
                        <p className="text-sm text-gray-600">Booked by</p>
                        <p className="font-semibold">{selectedSeat.booking.guest_name}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Booking ID</p>
                        <p className="font-semibold text-blue-600">#{selectedSeat.booking.reference_code}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Date & Time</p>
                        <p className="font-semibold">
                            {formatDate(selectedSeat.booking.booking_date)} at {selectedSeat.booking.booking_time}
                        </p>
                    </div>
                </>
            )}
        </div>
        
        {/* Quick Actions */}
        {selectedSeat.status === 'available' && (
            <div className="space-y-2">
                <button className="w-full btn btn-primary">
                    Reserve Seat
                </button>
                <button onClick={() => changeSeatStatus(selectedSeat.id, 'maintenance')} className="w-full btn btn-warning">
                    Mark as Maintenance
                </button>
            </div>
        )}
        
        {selectedSeat.status === 'booked' && (
            <button className="w-full btn btn-info">
                View Booking Details
            </button>
        )}
        
        {selectedSeat.status === 'maintenance' && (
            <button onClick={() => changeSeatStatus(selectedSeat.id, 'available')} className="w-full btn btn-success">
                Mark as Available
            </button>
        )}
    </div>
)}
```

---

## 📊 Seat Status Table

```tsx
<table className="w-full border-collapse">
    <thead className="bg-gray-50">
        <tr>
            <th className="px-4 py-2 text-left">Seat Code</th>
            <th className="px-4 py-2 text-left">Section</th>
            <th className="px-4 py-2 text-left">Status</th>
            <th className="px-4 py-2 text-left">Booked By</th>
            <th className="px-4 py-2 text-left">Date</th>
            <th className="px-4 py-2 text-left">Actions</th>
        </tr>
    </thead>
    <tbody>
        {allSeats.map(seat => (
            <tr key={seat.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2 font-semibold">{seat.code}</td>
                <td className="px-4 py-2">{seat.section}</td>
                <td className="px-4 py-2">
                    <SeatStatusBadge status={seat.status} />
                </td>
                <td className="px-4 py-2">
                    {seat.booking ? seat.booking.guest_name : '-'}
                </td>
                <td className="px-4 py-2">
                    {seat.booking ? formatDate(seat.booking.booking_date) : '-'}
                </td>
                <td className="px-4 py-2">
                    <button onClick={() => selectSeat(seat)}>
                        View
                    </button>
                </td>
            </tr>
        ))}
    </tbody>
</table>
```

---

## 🎨 Status Color Scheme

| Status | Color | Meaning |
|--------|-------|---------|
| Available | Green | Can be reserved |
| Booked | Red | Already reserved |
| Maintenance | Gray | Not available |

---

## ⚡ Bulk Actions

```tsx
<div className="bg-blue-50 p-4 rounded-lg mb-6 space-y-3">
    <p className="text-sm font-semibold">Bulk Seat Management</p>
    <div className="flex gap-2">
        <button onClick={() => markMaintenanceMultiple()} className="btn btn-warning">
            Mark Selected as Maintenance
        </button>
        <button onClick={() => markAvailableMultiple()} className="btn btn-success">
            Mark Selected as Available
        </button>
    </div>
</div>
```
