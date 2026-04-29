# 🏷️ Categories - Index Page

## 🎯 Deskripsi Lengkap

**Purpose:** Dashboard manajemen kategori produk dengan hierarchical tree structure untuk organizing products dalam parent-child categories dengan drag-drop reordering.

> [!TIP]
> **Deskripsi Umum:**
> Halaman manajemen kategori produk. Admin dapat view kategori dalam hierarchical structure, search, filter, reorder dengan drag-drop, dan manage categories (create, edit, delete).

---

## 🎯 Index Page Features

### **Main Display**
- **Hierarchical List**: Parent/child category structure dengan indentation
- **Drag & Drop Reordering**: Ubah urutan categories
- **Sorting**: By name, product count, created date
- **Search**: Real-time search by category name
- **Filters**: By parent category, active/inactive
- **Expansion**: Collapse/expand subcategories
- **Bulk Actions**: Activate, deactivate, delete

### **Page Header**
```tsx
<div className="flex justify-between items-center mb-6">
    <h1 className="text-3xl font-bold">Product Categories</h1>
    <Link href={route('admin.categories.create')} className="btn btn-primary">
        + New Category
    </Link>
</div>
```

---

## 📊 Table Structure

| Column | Type | Sortable | Filterable |
|--------|------|----------|-----------|
| **Name** | Text | Yes | Via search |
| **Slug** | Code | No | No |
| **Parent** | Text | No | Via filter |
| **Products** | Number | Yes | No |
| **Status** | Badge | Yes | Yes |
| **Created** | Date | Yes | No |
| **Actions** | Buttons | No | No |

---

## 🌳 Hierarchical Display

```tsx
<ul className="space-y-0">
    {categories.map((category, i) => (
        <li key={category.id}>
            <div
                className="flex items-center gap-3 p-3 hover:bg-gray-50 border-b"
                style={{paddingLeft: `${category.depth * 24 + 12}px`}}
            >
                {/* Expand/Collapse Button */}
                {category.children_count > 0 ? (
                    <button
                        onClick={() => toggleExpand(category.id)}
                        className="text-gray-400 hover:text-gray-600"
                    >
                        {expandedIds.includes(category.id) ? '▼' : '▶'}
                    </button>
                ) : (
                    <span className="w-5"></span>
                )}
                
                {/* Icon & Name */}
                <Icon name="folder" className="w-5 h-5 text-amber-500" />
                <Link
                    href={route('admin.categories.edit', category.id)}
                    className="font-semibold text-blue-600 hover:underline flex-1"
                >
                    {category.name}
                </Link>
                
                {/* Metadata */}
                <span className="text-sm text-gray-500">
                    {category.products_count} products
                </span>
                
                {/* Status Badge */}
                <StatusBadge active={category.is_active} />
                
                {/* Actions */}
                <div className="flex gap-1">
                    <button
                        onClick={() => editCategory(category.id)}
                        className="p-2 hover:bg-amber-50 rounded"
                    >
                        ✏️
                    </button>
                    <button
                        onClick={() => deleteCategory(category.id)}
                        className="p-2 hover:bg-red-50 rounded"
                    >
                        🗑️
                    </button>
                </div>
            </div>
            
            {/* Subcategories (if expanded) */}
            {expandedIds.includes(category.id) && category.children && (
                <NestedCategories categories={category.children} depth={category.depth + 1} />
            )}
        </li>
    ))}
</ul>
```

---

## ↔️ Drag & Drop Reordering

```tsx
<DragDropContext onDragEnd={handleDragEnd}>
    <Droppable droppableId="categories">
        {(provided) => (
            <ul
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="space-y-0"
            >
                {categories.map((category, i) => (
                    <Draggable key={category.id} draggableId={`cat-${category.id}`} index={i}>
                        {(provided, snapshot) => (
                            <li
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={`${snapshot.isDragging ? 'bg-blue-100' : ''}`}
                            >
                                {/* Category row */}
                            </li>
                        )}
                    </Draggable>
                ))}
                {provided.placeholder}
            </ul>
        )}
    </Droppable>
</DragDropContext>
```

---

## 🔍 Search & Filter

```tsx
<div className="flex gap-4 mb-6">
    <input
        type="search"
        placeholder="Search categories..."
        onChange={(e) => handleSearch(e.target.value)}
        className="flex-1 px-4 py-2 border rounded-lg"
    />
    
    <select onChange={(e) => filterByParent(e.target.value)}>
        <option value="">All Categories</option>
        <option value="0">Top Level Only</option>
        {parents.map(p => (
            <option key={p.id} value={p.id}>
                {p.name}
            </option>
        ))}
    </select>
    
    <select onChange={(e) => filterByStatus(e.target.value)}>
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
    </select>
</div>
```

---

## 🎨 UI States

### **Empty State**
```tsx
{categories.length === 0 && (
    <div className="text-center py-12 border rounded-lg">
        <Icon name="folder-open" className="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h3 className="text-lg font-semibold">No categories yet</h3>
        <Link href={route('admin.categories.create')} className="btn btn-primary mt-4">
            Create First Category
        </Link>
    </div>
)}
```
