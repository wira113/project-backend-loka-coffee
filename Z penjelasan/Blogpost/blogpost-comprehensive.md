# 📝 Blog Post Management

> [!TIP]
> **Deskripsi Umum:**
> Modul Blog Post adalah sistem manajemen konten blog di admin panel. Memungkinkan admin untuk membuat, mengedit, menghapus, dan mempublikasikan artikel blog dengan dukungan thumbnail, tag, dan author information.

---

## 📦 Data Structures (Models & Interfaces)

### **BlogPost Model**

```php
class BlogPost extends Model
{
    protected $fillable = [
        'author_id',        // User ID yang membuat blog post
        'title',            // Judul artikel (max 255 char)
        'slug',             // URL-friendly version (auto-generate dari title)
        'excerpt',          // Ringkasan singkat artikel
        'content',          // Isi lengkap artikel (HTML/Rich Text)
        'thumbnail_url',    // Path ke gambar thumbnail
        'is_published',     // Boolean: sudah dipublikasikan atau belum
        'published_at',     // Timestamp kapan dipublikasikan
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'published_at' => 'datetime',
    ];

    // Relationships
    public function author(): BelongsTo { ... }      // Relasi ke User (penulis)
    public function tags(): BelongsToMany { ... }    // Many-to-many ke BlogTag
}
```

**Field Details:**
- **author_id** (number): Foreign key ke User. Auto-filled dengan current user saat create.
- **title** (string): Required field. Maksimal 255 karakter untuk database constraint.
- **slug** (string): URL slug auto-generate dari title menggunakan `Str::slug()`. Bisa di-override manual. Unique constraint di database.
- **excerpt** (text): Optional field. Bisa ditampilkan di blog listing page.
- **content** (longtext): Rich HTML content. Bisa include images, formatting, dst.
- **thumbnail_url** (string): Path ke image file. Upload sebagai file image (jpg, jpeg, png, gif). Max 2MB.
- **is_published** (boolean): Default false. Admin harus explicit publish untuk visible ke public.
- **published_at** (datetime): Timestamp auto-set saat publish, bisa di-schedule.
- **created_at, updated_at** (datetime): Auto timestamps oleh Laravel.

### **BlogTag Model**

```php
class BlogTag extends Model
{
    protected $fillable = ['name', 'slug'];
    
    public function posts(): BelongsToMany { ... }   // Relasi ke BlogPost
}
```

**Purpose:** Tag untuk kategorisasi blog post. Many-to-many relationship via `blog_post_tags` junction table.

---

## 🔧 Key Features & Logic

### **1. Blog Post Index (Listing)**
- Query: `BlogPost::with(['author', 'tags'])->latest()->get()`
- Menampilkan semua blog posts sorted by created_at DESC
- Dengan eager-loaded author & tags untuk avoid N+1 queries
- Admin bisa view, edit, delete dari halaman ini

### **2. Create Blog Post**
- Form untuk input title, slug, excerpt, content, thumbnail
- Validasi:
  - `title`: required, string, max 255
  - `slug`: nullable, unique di database
  - `excerpt`: nullable, string
  - `content`: required, string
  - `thumbnail_url`: nullable, image file, max 2MB
  - `is_published`: boolean
  - `published_at`: nullable, date format
  - `tags`: array of tag IDs
- Auto-generate slug dari title jika tidak diinput: `Str::slug($title)`
- Auto-set author_id dengan current user
- Handle file upload ke storage

### **3. Edit Blog Post**
- Pre-populate form dengan data existing
- Slug unique validation kecuali untuk self (unique except current id)
- Update thumbnail jika ada file baru diupload
- Update tags relationship
- Maintain author_id (tidak boleh diubah)

### **4. Publish/Unpublish**
- Toggle `is_published` & `published_at`
- Published posts tampil di public blog page

### **5. Delete Blog Post**
- Soft delete recommended untuk data history
- Auto-delete associated tags junction records

---

## 🎯 Frontend Components

### **BlogPostForm Component**
- Input fields: title, slug, excerpt, content (RichTextEditor), thumbnail preview
- Tag multiselect component
- Publish status toggle
- Submit button untuk create/update
- Validasi real-time untuk slug uniqueness

### **BlogPostIndex Component**
- Table dengan columns: title, author, publish status, created_at, actions
- Action buttons: view, edit, delete
- Search/filter by title atau author
- Pagination jika posts banyak

---

## 💾 Validation Rules

```php
'title' => 'required|string|max:255',
'slug' => 'nullable|string|max:255|unique:blog_posts,slug',  // Unique except self saat edit
'excerpt' => 'nullable|string',
'content' => 'required|string',
'thumbnail_url' => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
'is_published' => 'boolean',
'published_at' => 'nullable|date',
'tags' => 'nullable|array',
'tags.*' => 'exists:blog_tags,id',
```

---

## 📊 Data Flow

```
Create Flow:
  Admin Form → Validate → Auto-slug Generate → Store File → Create BlogPost → Redirect

Edit Flow:
  Load BlogPost + Tags → Pre-populate Form → Validate → Update File if needed → Update BlogPost → Update Tags → Redirect

Publish Flow:
  Toggle is_published → Set published_at = now() (jika publish) or null (jika unpublish)

Delete Flow:
  Soft delete BlogPost → Auto-delete junction records → Redirect
```

---

## 🎨 UI/UX Considerations

1. **Rich Text Editor**: Untuk content field agar admin bisa formatting
2. **Slug Preview**: Real-time preview bagaimana URL akan terlihat
3. **Tag Selection**: Multi-select dropdown untuk easier tag assignment
4. **Thumbnail Preview**: Show current thumbnail preview saat edit
5. **Publish Schedule**: Bisa set published_at di future untuk scheduled publishing
6. **Author Display**: Show siapa yang authored post (read-only, dari current user)

---

## 🔐 Authorization

- **View List**: Role admin only
- **Create/Edit**: Role admin only, author bisa edit own posts (via policy)
- **Delete**: Role admin only
- **Publish**: Role admin only

---

## 📝 Relationships & Eager Loading

- Always eager load `author` dan `tags` dalam queries
- Avoid N+1 queries pada list page
- Pivot table: `blog_post_tags` (post_id, tag_id)
