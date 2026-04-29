# 📦 Booking Packages - Table Columns

## 🎯 Deskripsi Lengkap

**Purpose:** Mendefinisikan struktur visual dari table booking packages untuk quick comparison dan package management.

> [!TIP]
> **Deskripsi Umum:**
> Definisi kolom untuk tabel packages di index page.

---

## 📋 Column Definitions

### **1. Package Name**
- **Type**: Text with link
- **Sortable**: Yes
- **Filterable**: Via search
- **Content**: Package name clickable to edit

### **2. Capacity**
- **Type**: Number with badge
- **Sortable**: Yes
- **Filterable**: No
- **Display**: "6 guests" or similar

### **3. Duration**
- **Type**: Number
- **Sortable**: Yes
- **Filterable**: No
- **Display**: "2 hours"

### **4. Base Price**
- **Type**: Currency
- **Sortable**: Yes
- **Filterable**: No
- **Display**: "Rp 750.000"

### **5. Included Items Count**
- **Type**: Number with tooltip
- **Sortable**: No
- **Filterable**: No
- **Display**: Badge showing count, hover for list

### **6. Status**
- **Type**: Badge
- **Sortable**: Yes
- **Filterable**: Yes
- **Variants**: Active (green), Inactive (gray)

### **7. Created Date**
- **Type**: Date
- **Sortable**: Yes
- **Filterable**: Range
- **Display**: "Jan 15, 2024"

### **8. Actions**
- **Type**: Buttons
- **Sortable**: No
- **Filterable**: No
- **Actions**: Edit, Delete, Duplicate

---

## 🎨 Row Styling

```tsx
<tr className={`border-b hover:bg-gray-50 ${!pkg.is_active ? 'opacity-50' : ''}`}>
    {/* Cells */}
</tr>
```
