# 📝 Blog Post - Form Component

## 🎯 Deskripsi Lengkap

**Purpose:** Interface pembuatan dan editing blog posts dengan rich text editor profesional, asset management, dan publication workflow control.

> [!TIP]
> **Deskripsi Umum:**
> Form untuk membuat dan edit blog posts. Mendukung rich text editor, image upload, tag selection, dan publish scheduling.

---

## 🎯 Form Features

### **Main Form Container**
```tsx
<Form method="post" action={route(isEdit ? 'admin.blog-posts.update' : 'admin.blog-posts.store')}>
    <div className="grid grid-cols-3 gap-6">
        {/* Main Column (2/3) */}
        <div className="col-span-2 space-y-6">
            {/* Form fields */}
        </div>
        
        {/* Sidebar (1/3) */}
        <div className="space-y-6">
            {/* Publish settings */}
        </div>
    </div>
</Form>
```

---

## 📝 Form Fields - Main Column

### **1. Title Input**
```tsx
<div className="form-group">
    <label htmlFor="title" className="block font-semibold mb-2">
        Post Title
        <span className="text-red-600">*</span>
    </label>
    <input
        id="title"
        type="text"
        name="title"
        maxLength="255"
        value={formData.title}
        onChange={(e) => {
            setFormData({...formData, title: e.target.value});
            // Auto-generate slug on change
            setFormData(prev => ({
                ...prev,
                slug: generateSlug(e.target.value)
            }));
        }}
        placeholder="Enter post title (max 255 characters)"
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
    />
    <div className="text-sm text-gray-500 mt-1">
        {formData.title.length}/255
    </div>
    {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title}</p>}
</div>
```

### **2. Slug Input** (Auto-generate but editable)
```tsx
<div className="form-group">
    <label htmlFor="slug" className="block font-semibold mb-2">
        URL Slug
        <span className="text-blue-600 ml-2 cursor-pointer" onClick={() => regenerateSlug()}>
            🔄 Regenerate
        </span>
    </label>
    <div className="flex gap-2">
        <span className="px-4 py-2 bg-gray-100 border rounded-lg text-gray-600">
            /blog/
        </span>
        <input
            id="slug"
            type="text"
            name="slug"
            value={formData.slug}
            onChange={(e) => setFormData({...formData, slug: e.target.value})}
            placeholder="url-friendly-slug"
            className="flex-1 px-4 py-2 border rounded-lg"
        />
    </div>
    <p className="text-sm text-gray-500 mt-1">Preview: <code>/blog/{formData.slug}</code></p>
    {errors.slug && <p className="text-red-600 text-sm mt-1">{errors.slug}</p>}
</div>
```

### **3. Excerpt (Summary)**
```tsx
<div className="form-group">
    <label htmlFor="excerpt" className="block font-semibold mb-2">
        Excerpt (Summary)
        <span className="text-gray-500 text-sm ml-2">(Optional)</span>
    </label>
    <textarea
        id="excerpt"
        name="excerpt"
        rows="3"
        maxLength="500"
        value={formData.excerpt}
        onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
        placeholder="Brief summary (shown in listings). Max 500 characters."
        className="w-full px-4 py-2 border rounded-lg resize-none"
    />
    <div className="text-sm text-gray-500 mt-1">
        {formData.excerpt.length}/500
    </div>
</div>
```

### **4. Content (Rich Text Editor)**
```tsx
<div className="form-group">
    <label className="block font-semibold mb-2">
        Content
        <span className="text-red-600">*</span>
    </label>
    <RichTextEditor
        value={formData.content}
        onChange={(content) => setFormData({...formData, content})}
        placeholder="Write your blog post content here..."
        tools={['bold', 'italic', 'underline', 'link', 'list', 'heading', 'quote', 'code']}
    />
    {errors.content && <p className="text-red-600 text-sm mt-1">{errors.content}</p>}
</div>
```

**Rich Text Editor Features:**
- **Formatting**: Bold, Italic, Underline, Strikethrough
- **Headers**: H1, H2, H3, H4, H5, H6
- **Lists**: Ordered, Unordered, Checklist
- **Links**: Insert hyperlink with URL validation
- **Images**: Upload or paste images (max 5MB)
- **Code**: Code block with syntax highlighting
- **Quotes**: Block quotes
- **Undo/Redo**: Full undo/redo history

---

## 📷 Image Management

### **Featured Image Upload**
```tsx
<div className="form-group">
    <label className="block font-semibold mb-2">
        Featured Image
        <span className="text-gray-500 text-sm ml-2">(Optional)</span>
    </label>
    
    {formData.image_url && (
        <div className="mb-4">
            <img 
                src={formData.image_url} 
                alt="Preview"
                className="w-full max-w-sm h-auto rounded-lg border"
            />
            <button
                type="button"
                onClick={() => setFormData({...formData, image_url: null})}
                className="mt-2 text-red-600 text-sm hover:underline"
            >
                Remove image
            </button>
        </div>
    )}
    
    <input
        type="file"
        name="image_url"
        accept="image/*"
        onChange={(e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    setFormData({...formData, image_url: e.target.result});
                };
                reader.readAsDataURL(file);
            }
        }}
        className="block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4 file:rounded-lg
            file:border-0 file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100"
    />
    <p className="text-sm text-gray-500 mt-1">
        JPG, PNG, GIF, SVG (Max 2MB). Recommended size: 1200x630px
    </p>
    {errors.image_url && <p className="text-red-600 text-sm mt-1">{errors.image_url}</p>}
</div>
```

---

## 🏷️ Tags Selection

### **Multi-Select Tags**
```tsx
<div className="form-group">
    <label htmlFor="tags" className="block font-semibold mb-2">
        Tags (Optional)
    </label>
    <Select
        isMulti
        options={availableTags.map(tag => ({
            value: tag.id,
            label: tag.name
        }))}
        value={selectedTags.map(id => ({
            value: id,
            label: availableTags.find(t => t.id === id)?.name
        }))}
        onChange={(selected) => {
            setSelectedTags(selected.map(s => s.value));
        }}
        placeholder="Search and select tags..."
        className="w-full"
    />
    <p className="text-sm text-gray-500 mt-1">
        Select multiple tags to categorize this post. {selectedTags.length} selected.
    </p>
</div>
```

---

## ⚙️ Sidebar - Publishing Settings

### **Publish Status**
```tsx
<div className="bg-white border rounded-lg p-4">
    <h3 className="font-semibold mb-4">Publish Status</h3>
    
    <div className="space-y-3">
        <label className="flex items-center gap-2 cursor-pointer">
            <input
                type="radio"
                name="is_published"
                value="0"
                checked={!formData.is_published}
                onChange={() => setFormData({...formData, is_published: false})}
            />
            <span>
                <strong>Draft</strong>
                <p className="text-sm text-gray-500">Not visible to public</p>
            </span>
        </label>
        
        <label className="flex items-center gap-2 cursor-pointer">
            <input
                type="radio"
                name="is_published"
                value="1"
                checked={formData.is_published}
                onChange={() => setFormData({...formData, is_published: true})}
            />
            <span>
                <strong>Publish</strong>
                <p className="text-sm text-gray-500">Visible to public immediately</p>
            </span>
        </label>
        
        <label className="flex items-center gap-2 cursor-pointer">
            <input
                type="radio"
                name="publish_type"
                value="scheduled"
                checked={formData.publish_type === 'scheduled'}
                onChange={() => setFormData({...formData, publish_type: 'scheduled'})}
            />
            <span>
                <strong>Schedule</strong>
                <p className="text-sm text-gray-500">Publish at a specific date/time</p>
            </span>
        </label>
    </div>
    
    {formData.publish_type === 'scheduled' && (
        <div className="mt-4 pt-4 border-t">
            <label className="block font-semibold mb-2">Publish Date & Time</label>
            <input
                type="datetime-local"
                value={formData.published_at}
                onChange={(e) => setFormData({...formData, published_at: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                min={new Date().toISOString().slice(0, 16)}
            />
        </div>
    )}
</div>
```

### **Author Info** (Read-only)
```tsx
<div className="bg-white border rounded-lg p-4">
    <h3 className="font-semibold mb-4">Author</h3>
    <div className="flex items-center gap-3">
        <img 
            src={currentUser.avatar} 
            alt={currentUser.name}
            className="w-10 h-10 rounded-full"
        />
        <div>
            <p className="font-semibold">{currentUser.name}</p>
            <p className="text-sm text-gray-500">{currentUser.email}</p>
        </div>
    </div>
</div>
```

### **Timestamps** (Edit mode only)
```tsx
{isEdit && (
    <div className="bg-white border rounded-lg p-4 text-sm text-gray-600 space-y-2">
        <h3 className="font-semibold mb-3">Timeline</h3>
        <p>Created: {formatDate(post.created_at)}</p>
        <p>Updated: {formatDate(post.updated_at)}</p>
        {post.published_at && <p>Published: {formatDate(post.published_at)}</p>}
    </div>
)}
```

---

## 📱 Validation & Error Handling

### **Client-side Validation**
```tsx
const validateForm = () => {
    const errors = {};
    
    if (!formData.title.trim()) errors.title = 'Title is required';
    if (formData.title.length > 255) errors.title = 'Title max 255 characters';
    
    if (!formData.slug.trim()) errors.slug = 'Slug is required';
    if (!isValidSlug(formData.slug)) errors.slug = 'Slug contains invalid characters';
    
    if (!formData.content.trim()) errors.content = 'Content is required';
    
    if (formData.image_url && !isValidImage(formData.image_url)) {
        errors.image_url = 'Invalid image format';
    }
    
    setErrors(errors);
    return Object.keys(errors).length === 0;
};
```

### **Server-side Validation** (Laravel)
```php
$validated = $request->validate([
    'title' => 'required|string|max:255',
    'slug' => 'nullable|string|max:255|unique:blog_posts,slug,' . $post->id ?? '',
    'excerpt' => 'nullable|string|max:500',
    'content' => 'required|string',
    'thumbnail_url' => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
    'is_published' => 'boolean',
    'published_at' => 'nullable|date|after:now',
    'tags' => 'nullable|array',
    'tags.*' => 'exists:blog_tags,id',
]);
```

---

## 🎨 Form Submit Area

### **Bottom Action Bar**
```tsx
<div className="flex gap-3 justify-end mt-8 pt-6 border-t sticky bottom-0 bg-white">
    <Link
        href={route('admin.blog-posts.index')}
        className="px-6 py-2 border rounded-lg hover:bg-gray-50"
    >
        Cancel
    </Link>
    
    {isEdit && (
        <button
            type="button"
            onClick={() => setShowPreview(true)}
            className="px-6 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
        >
            Preview
        </button>
    )}
    
    <button
        type="submit"
        disabled={isSaving}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
    >
        {isSaving ? 'Saving...' : isEdit ? 'Update Post' : 'Create Post'}
    </button>
</div>
```

---

## 👁️ Preview Modal

```tsx
<Modal open={showPreview} onClose={() => setShowPreview(false)} size="large">
    <div className="space-y-6">
        {/* Thumbnail */}
        {formData.image_url && (
            <img src={formData.image_url} alt="Preview" className="w-full h-auto rounded-lg" />
        )}
        
        {/* Title & Excerpt */}
        <div>
            <h1 className="text-4xl font-bold mb-4">{formData.title}</h1>
            <p className="text-lg text-gray-600">{formData.excerpt}</p>
        </div>
        
        {/* Author & Date */}
        <div className="flex gap-4 text-gray-500 text-sm border-y py-4">
            <span>By {currentUser.name}</span>
            <span>Published {formatDate(new Date())}</span>
        </div>
        
        {/* Content */}
        <div className="prose max-w-none" dangerouslySetInnerHTML={{__html: formData.content}} />
    </div>
</Modal>
```

---

## 🔒 Security

- **CSRF Protection**: Auto-included in Laravel forms
- **XSS Prevention**: Content sanitized via Rich Text Editor
- **File Upload**: Type & size validation
- **Authorization**: Only post author + admin can edit own posts
