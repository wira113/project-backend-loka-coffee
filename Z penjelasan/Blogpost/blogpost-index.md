# 📝 Blog Post - Index Page

## 🎯 Deskripsi Lengkap

**Purpose:** Halaman manajemen blog posts pusat untuk admin/editor melihat, mencari, dan mengelola seluruh konten blog dalam satu dashboard terpusat.

> [!TIP]
> **Deskripsi Umum:**
> Halaman utama untuk melihat daftar semua blog posts. Admin dapat view, edit, search, filter, dan delete posts dari halaman ini.

---

## 🎯 Index Page Features

### **Main Display**
- **Table Layout**: Responsive table menampilkan semua blog posts
- **Sorting**: Click column header untuk sort ascending/descending
- **Search**: Real-time search by title atau author name
- **Filters**: By publication status (published/draft), by author
- **Pagination**: Default 20 per page, adjustable (10, 25, 50, 100)
- **Bulk Actions**: Select multiple posts → Delete, Publish, Archive

### **Page Header**
```tsx
<div className="flex justify-between items-center mb-6">
    <div>
        <h1 className="text-3xl font-bold">Blog Posts</h1>
        <p className="text-gray-600 mt-1">Manage all blog content</p>
    </div>
    <Link href={route('admin.blog-posts.create')} className="btn btn-primary">
        + New Post
    </Link>
</div>
```

---

## 📊 Table Structure

### **Column Definitions**

| Column | Type | Sortable | Filterable | Description |
|--------|------|----------|-----------|------------|
| **Thumbnail** | Image | No | No | Blog post featured image (100x100px) |
| **Title** | Text | Yes | Via search | Post title with truncation (max 60 chars) |
| **Author** | Text | Yes | Via filter | Author name clickable to view author posts |
| **Category/Tags** | Badge | No | Via filter | Tag badges (colored pills) |
| **Status** | Badge | Yes | Via filter | Published/Draft (green/gray) |
| **Created** | Date | Yes | Via range | Creation date in format: Jan 15, 2024 |
| **Published** | Date | Yes | Via range | Publication date or "Not published" |
| **Views** | Number | Yes | No | Total page views (if tracking) |
| **Actions** | Buttons | No | No | View, Edit, Delete |

### **Example Row**
```
[Image] | "How to make perfect Espresso" | John Doe | [coffee] [tutorial] | Published | Jan 15 | Jan 20 | 342 | [👁️] [✏️] [🗑️]
```

---

## 🔍 Filter & Search Features

### **Search**
```tsx
<input 
    type="search"
    placeholder="Search by title or author..."
    onChange={(e) => {
        const params = new URLSearchParams(location.search);
        params.set('search', e.target.value);
        window.location = `?${params}`;
    }}
    className="w-full px-4 py-2 border rounded-lg"
/>
```
- Real-time as user types
- Searches: title, excerpt, author name
- Case-insensitive
- Partial match support

### **Status Filter**
```tsx
<select onChange={(e) => updateFilter('status', e.target.value)}>
    <option value="">All Status</option>
    <option value="published">Published</option>
    <option value="draft">Draft</option>
    <option value="archived">Archived</option>
</select>
```

### **Author Filter**
```tsx
<select onChange={(e) => updateFilter('author', e.target.value)}>
    <option value="">All Authors</option>
    {authors.map(author => (
        <option key={author.id} value={author.id}>{author.name}</option>
    ))}
</select>
```

### **Date Range Filter**
```tsx
<input type="date" placeholder="From date" onChange={(e) => updateFilter('from_date', e.target.value)} />
<input type="date" placeholder="To date" onChange={(e) => updateFilter('to_date', e.target.value)} />
```

---

## 📱 Actions Column

### **Per-Row Actions**
```tsx
<td className="flex gap-2">
    {/* View */}
    <a href={route('blog-posts.show', post.id)} target="_blank" title="View on website">
        <Icon name="eye" className="w-5 h-5 text-blue-600 cursor-pointer" />
    </a>
    
    {/* Edit */}
    <Link href={route('admin.blog-posts.edit', post.id)} title="Edit">
        <Icon name="pencil" className="w-5 h-5 text-amber-600 cursor-pointer" />
    </Link>
    
    {/* Delete */}
    <button onClick={() => deletePost(post.id)} title="Delete" className="text-red-600">
        <Icon name="trash" className="w-5 h-5 cursor-pointer" />
    </button>
</td>
```

### **Bulk Actions** (After selecting rows with checkboxes)
```tsx
{selectedPosts.length > 0 && (
    <div className="bg-blue-50 p-4 rounded-lg mt-4 flex gap-2">
        <button onClick={() => publishSelected()} className="btn btn-success">
            Publish ({selectedPosts.length})
        </button>
        <button onClick={() => deleteSelected()} className="btn btn-danger">
            Delete ({selectedPosts.length})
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
- Hide "Views" column
- Stack filter controls vertically
- Thumbnail smaller (80x80px)

### **Mobile (<768px)**
- Show only: Thumbnail, Title, Status, Actions
- Vertical card layout instead of table
- Stacked actions as dropdown menu
```tsx
<select onChange={(e) => handleAction(e.target.value, post.id)}>
    <option value="">Actions</option>
    <option value="view">View</option>
    <option value="edit">Edit</option>
    <option value="delete">Delete</option>
</select>
```

---

## 🔄 Pagination

```tsx
<div className="flex justify-between items-center mt-6">
    <div className="text-sm text-gray-600">
        Showing {(page - 1) * perPage + 1} to {Math.min(page * perPage, total)} of {total} posts
    </div>
    
    <div className="flex gap-1">
        {/* Prev Button */}
        <button 
            disabled={page === 1}
            onClick={() => goToPage(page - 1)}
            className="px-3 py-1 border rounded"
        >
            Previous
        </button>
        
        {/* Page Numbers */}
        {Array.from({length: totalPages}, (_, i) => i + 1).map(p => (
            <button
                key={p}
                onClick={() => goToPage(p)}
                className={p === page ? 'px-3 py-1 bg-blue-600 text-white rounded' : 'px-3 py-1 border rounded'}
            >
                {p}
            </button>
        ))}
        
        {/* Next Button */}
        <button 
            disabled={page === totalPages}
            onClick={() => goToPage(page + 1)}
            className="px-3 py-1 border rounded"
        >
            Next
        </button>
    </div>
    
    {/* Per Page Selector */}
    <select onChange={(e) => setPerPage(e.target.value)} defaultValue={perPage}>
        <option value="10">10 per page</option>
        <option value="25">25 per page</option>
        <option value="50">50 per page</option>
        <option value="100">100 per page</option>
    </select>
</div>
```

---

## 🎨 UI States

### **Empty State** (No posts)
```tsx
{posts.length === 0 ? (
    <div className="text-center py-12">
        <Icon name="document" className="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h3 className="text-lg font-semibold text-gray-600">No blog posts yet</h3>
        <p className="text-gray-500 mb-6">Create your first blog post to get started</p>
        <Link href={route('admin.blog-posts.create')} className="btn btn-primary">
            Create First Post
        </Link>
    </div>
) : (
    /* Table content */
)}
```

### **Loading State**
```tsx
<div className="space-y-4">
    {[1,2,3,4,5].map(i => (
        <div key={i} className="flex gap-4 p-4 border rounded-lg animate-pulse">
            <div className="w-20 h-20 bg-gray-200 rounded"></div>
            <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
        </div>
    ))}
</div>
```

### **Delete Confirmation**
```tsx
<Modal open={showDeleteConfirm} onClose={() => setShowDeleteConfirm(false)}>
    <h3 className="text-lg font-bold mb-2">Delete Post?</h3>
    <p className="text-gray-600 mb-6">
        Are you sure you want to delete "{post.title}"? This action cannot be undone.
    </p>
    <div className="flex gap-2 justify-end">
        <button onClick={() => setShowDeleteConfirm(false)} className="btn btn-secondary">
            Cancel
        </button>
        <button onClick={() => confirmDelete()} className="btn btn-danger">
            Delete
        </button>
    </div>
</Modal>
```

---

## 📈 Performance Optimization

### **Lazy Loading Images**
```tsx
<img 
    src={post.thumbnail_url} 
    alt={post.title}
    loading="lazy"
    className="w-20 h-20 object-cover rounded"
/>
```

### **Debounced Search**
```tsx
const [searchTerm, setSearchTerm] = useState('');
const debouncedSearch = useCallback(
    debounce((term) => {
        const params = new URLSearchParams();
        params.set('search', term);
        navigate(`?${params}`);
    }, 500),
    []
);

onChange={(e) => {
    setSearchTerm(e.target.value);
    debouncedSearch(e.target.value);
}}
```

### **Virtual Scrolling** (Large datasets)
```tsx
// Use react-window untuk list besar
import { FixedSizeList as List } from 'react-window';

<List
    height={600}
    itemCount={posts.length}
    itemSize={80}
    width="100%"
>
    {({index, style}) => (
        <div style={style}>
            {/* Row JSX */}
        </div>
    )}
</List>
```

---

## 🔐 Security & Authorization

- **View List**: Admin only
- **Search**: Admin only
- **Publish/Draft**: Admin only
- **Delete**: Super admin only (optional)

---

## ⚡ URL Structure

```
GET /admin/blog-posts
  - Query params: ?search=&status=&author=&page=&per_page=
  
Example URLs:
  /admin/blog-posts
  /admin/blog-posts?search=espresso&status=published
  /admin/blog-posts?author=5&page=2
```
