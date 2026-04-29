# 📊 Blog Post - Table Columns

## 🎯 Deskripsi Lengkap

**Purpose:** Mendefinisikan struktur visual dan data dari setiap kolom dalam table listing blog posts untuk display optimal dan quick actions.

> [!TIP]
> **Deskripsi Umum:**
> Definisi kolom-kolom yang ditampilkan di Admin Index page. Setiap kolom memiliki sorting, filtering, dan styling tertentu.

---

## 📋 Column Definitions

### **1. Checkbox (Selector)**
```tsx
<td className="w-10">
    <input
        type="checkbox"
        checked={selectedIds.includes(post.id)}
        onChange={(e) => toggleSelectPost(post.id, e.target.checked)}
        className="rounded"
    />
</td>
```
**Properties:**
- Type: Checkbox
- Sortable: No
- Filterable: No
- Width: 40px
- Purpose: Select multiple rows for bulk actions

---

### **2. Thumbnail Image**
```tsx
<td className="w-24 py-4">
    <img
        src={post.thumbnail_url || '/placeholder-image.png'}
        alt={post.title}
        loading="lazy"
        className="w-20 h-20 object-cover rounded-lg border border-gray-200"
        onError={(e) => {
            e.target.src = '/placeholder-image.png';
        }}
    />
</td>
```
**Properties:**
- Type: Image
- Width: 80px × 80px
- Alt text: Post title
- Sortable: No
- Filterable: No
- Lazy Loading: Yes
- Fallback: Placeholder image
- Border: Gray rounded

---

### **3. Title**
```tsx
<td className="py-4">
    <div className="group cursor-pointer">
        <Link
            href={route('admin.blog-posts.edit', post.id)}
            className="text-base font-semibold text-blue-600 hover:underline line-clamp-2"
        >
            {post.title}
        </Link>
        <p className="text-sm text-gray-500 mt-1 line-clamp-1">
            {post.excerpt}
        </p>
    </div>
</td>
```
**Properties:**
- Type: Text with link
- Sortable: Yes (by title ASC/DESC)
- Filterable: Via search
- Max lines: 2 (truncated with ellipsis)
- Subtitle: Excerpt (1 line)
- Link: To edit page

**Sort Direction:**
```
Click header: Title A→Z
Click again: Title Z→A
Click again: Remove sort
```

---

### **4. Author**
```tsx
<td className="py-4">
    <div className="flex items-center gap-2">
        <img
            src={post.author.avatar_url}
            alt={post.author.name}
            className="w-8 h-8 rounded-full object-cover"
        />
        <Link
            href={`?author=${post.author.id}`}
            className="text-sm font-medium hover:text-blue-600"
        >
            {post.author.name}
        </Link>
    </div>
</td>
```
**Properties:**
- Type: Avatar + text with link
- Sortable: Yes (by author name)
- Filterable: Yes (via dropdown)
- Avatar: 32px rounded
- Link: Filters by this author

---

### **5. Tags / Categories**
```tsx
<td className="py-4">
    <div className="flex gap-1.5 flex-wrap max-w-xs">
        {post.tags && post.tags.length > 0 ? (
            <>
                {post.tags.slice(0, 2).map(tag => (
                    <span
                        key={tag.id}
                        className="inline-block px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full cursor-pointer hover:bg-blue-200"
                        onClick={() => filterByTag(tag.id)}
                    >
                        {tag.name}
                    </span>
                ))}
                {post.tags.length > 2 && (
                    <span className="inline-block px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full">
                        +{post.tags.length - 2}
                    </span>
                )}
            </>
        ) : (
            <span className="text-gray-400 text-sm italic">No tags</span>
        )}
    </div>
</td>
```
**Properties:**
- Type: Badge pills
- Sortable: No
- Filterable: No (but clickable)
- Max display: 2 tags + count badge
- Color: Blue background
- Click action: Filter by tag

**Tag Color Scheme:**
```
Primary tags: bg-blue-100, text-blue-700
Secondary: Plus badge in gray
Overflow badge: Shows "+N more"
```

---

### **6. Status Badge**
```tsx
<td className="py-4">
    <div className="inline-flex items-center gap-2">
        {post.is_published ? (
            <>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-full">
                    Published
                </span>
            </>
        ) : (
            <>
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full">
                    Draft
                </span>
            </>
        )}
        
        {post.published_at && (
            <span className="text-xs text-gray-500">
                {formatDate(post.published_at)}
            </span>
        )}
    </div>
</td>
```
**Properties:**
- Type: Badge with status indicator
- Sortable: Yes (Published first / Draft first)
- Filterable: Yes (dropdown filter)

**Status Variants:**
| Status | Badge Color | Dot Color | Text |
|--------|------------|-----------|------|
| Published | Green | green-500 | "Published" |
| Draft | Gray | gray-400 | "Draft" |
| Scheduled | Amber | amber-400 | "Scheduled" |
| Archived | Red | red-400 | "Archived" |

---

### **7. Created Date**
```tsx
<td className="py-4 text-sm text-gray-600">
    <Tooltip title={formatDateFull(post.created_at)}>
        <span className="cursor-help">
            {formatDateShort(post.created_at)}
        </span>
    </Tooltip>
</td>
```
**Format Examples:**
```
Jan 15, 2024 (short)
January 15, 2024 at 10:30 AM (full - on hover)
```

**Properties:**
- Type: Date text
- Sortable: Yes (newest first / oldest first)
- Filterable: Yes (date range)
- Tooltip: Full datetime on hover

---

### **8. Views Count**
```tsx
<td className="py-4">
    <div className="flex items-center gap-2 text-gray-700">
        <Icon name="eye" className="w-4 h-4 text-gray-400" />
        <span className="font-semibold">{post.views_count || 0}</span>
    </div>
</td>
```
**Properties:**
- Type: Number with icon
- Sortable: Yes (high to low / low to high)
- Filterable: No
- Icon: Eye (visibility)
- Default: 0 if no views

---

### **9. Actions Column**
```tsx
<td className="py-4">
    <div className="flex gap-2 justify-end">
        {/* View */}
        <a
            href={route('blog-posts.show', post.id)}
            target="_blank"
            title="View on website"
            className="p-2 hover:bg-blue-50 rounded-lg transition"
        >
            <Icon name="external" className="w-5 h-5 text-blue-600" />
        </a>
        
        {/* Edit */}
        <Link
            href={route('admin.blog-posts.edit', post.id)}
            title="Edit post"
            className="p-2 hover:bg-amber-50 rounded-lg transition"
        >
            <Icon name="pencil" className="w-5 h-5 text-amber-600" />
        </Link>
        
        {/* Delete */}
        <button
            onClick={() => confirmDelete(post.id)}
            title="Delete post"
            className="p-2 hover:bg-red-50 rounded-lg transition"
        >
            <Icon name="trash" className="w-5 h-5 text-red-600" />
        </button>
    </div>
</td>
```
**Properties:**
- Type: Action buttons
- Sortable: No
- Filterable: No
- Width: Auto (right-aligned)

**Actions:**
| Icon | Action | Result |
|------|--------|--------|
| 👁️ | View | Open post on website (new tab) |
| ✏️ | Edit | Open edit form |
| 🗑️ | Delete | Show delete confirmation |

---

## 🎨 Column Responsive Behavior

### **Desktop (≥1024px)**
All 9 columns visible:
1. ☐ Checkbox
2. 📷 Thumbnail
3. 📝 Title
4. 👤 Author
5. 🏷️ Tags
6. 🎯 Status
7. 📅 Created
8. 👁️ Views
9. ⚙️ Actions

### **Tablet (768px - 1023px)**
Hide: Views column (8)
```
☐ Checkbox | 📷 Thumbnail | 📝 Title | 👤 Author | 🎯 Status | ⚙️ Actions
```

### **Mobile (<768px)**
Card layout instead of table:
```tsx
<div className="bg-white border rounded-lg p-4 mb-3">
    {/* Thumbnail */}
    <img src={post.thumbnail_url} className="w-full h-40 object-cover rounded-lg mb-3" />
    
    {/* Title */}
    <h3 className="font-bold text-lg mb-2">{post.title}</h3>
    
    {/* Author & Date */}
    <div className="flex gap-4 text-sm text-gray-500 mb-3">
        <span>{post.author.name}</span>
        <span>{formatDateShort(post.created_at)}</span>
    </div>
    
    {/* Status & Tags */}
    <div className="flex gap-2 mb-4">
        <StatusBadge value={post.is_published} />
        {post.tags.slice(0, 1).map(tag => (
            <span key={tag.id} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                {tag.name}
            </span>
        ))}
    </div>
    
    {/* Actions Dropdown */}
    <select onChange={(e) => handleAction(e.target.value, post.id)}>
        <option value="">Actions</option>
        <option value="view">View</option>
        <option value="edit">Edit</option>
        <option value="delete">Delete</option>
    </select>
</div>
```

---

## 🔄 Column Sorting

### **Click Handler**
```tsx
const handleSort = (column) => {
    if (sortBy === column) {
        // Toggle direction
        setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
        setSortBy(column);
        setSortDirection('asc');
    }
    
    // Update URL
    const params = new URLSearchParams();
    params.set('sort_by', column);
    params.set('sort_dir', sortDirection);
    navigate(`?${params}`);
};
```

### **Column Header Indicator**
```tsx
<th
    onClick={() => handleSort('title')}
    className="cursor-pointer hover:bg-gray-50 select-none"
>
    <div className="flex items-center gap-2">
        Title
        {sortBy === 'title' ? (
            <Icon name={sortDirection === 'asc' ? 'arrow-up' : 'arrow-down'} className="w-4 h-4 text-blue-600" />
        ) : (
            <Icon name="arrow-down-up" className="w-4 h-4 text-gray-300" />
        )}
    </div>
</th>
```

**Sortable Columns:**
- ✅ Title (A→Z, Z→A)
- ✅ Author (Name ASC/DESC)
- ✅ Status (Published first/last)
- ✅ Created date (Newest/Oldest)
- ✅ Views (Highest/Lowest)

**Non-sortable Columns:**
- ❌ Checkbox
- ❌ Thumbnail
- ❌ Tags
- ❌ Actions

---

## 🎨 Styling Classes

### **Base Table Styles**
```tsx
<table className="w-full border-collapse">
    <thead className="bg-gray-50 border-b-2 border-gray-200">
        <tr className="text-left text-xs font-semibold text-gray-700 uppercase tracking-wide">
            {/* Headers */}
        </tr>
    </thead>
    <tbody>
        {posts.map((post, index) => (
            <tr
                key={post.id}
                className={`
                    border-b border-gray-100
                    hover:bg-blue-50
                    transition-colors
                    ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                `}
            >
                {/* Cells */}
            </tr>
        ))}
    </tbody>
</table>
```

### **Dark Mode Variants**
```tsx
// Column colors adapt to dark mode
<td className="dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700" />
```

---

## ♿ Accessibility

- Checkbox with proper labels for screen readers
- Sortable headers with ARIA attributes
- Image alt text for thumbnails
- Color contrast ≥4.5:1 for text
- Keyboard navigation support
