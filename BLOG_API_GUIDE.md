# 📝 Blog API Implementation Guide

Panduan lengkap untuk memanggil API blog di aplikasi React Inertia.

## 📂 File-file yang Dibuat

### 1. **useBlogDetail Hook** 
📍 `resources/js/hooks/use-blog-detail.ts`

Hook custom untuk mengambil data blog post detail dari API.

```typescript
import { useBlogDetail } from '@/hooks/use-blog-detail';

export function BlogDetail() {
  const slug = 'my-blog-post';
  const { post, loading, error } = useBlogDetail(slug);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!post) return <p>Post not found</p>;

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.excerpt}</p>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}
```

**Features:**
- ✅ Automatic data fetching dengan dependency pada `slug`
- ✅ Loading state management
- ✅ Error handling
- ✅ TypeScript support

---

### 2. **Blog Detail Page**
📍 `resources/js/pages/blog-detail.tsx`

Full page component untuk menampilkan detail blog post.

```typescript
// Navigasi ke halaman ini
import { Link } from '@inertiajs/react';

<Link href="/blog/my-blog-slug">Read Post</Link>
```

**Features:**
- ✅ Auto-fetch data berdasarkan slug dari URL
- ✅ Responsive design dengan Tailwind CSS
- ✅ Menampilkan metadata (author, date, tags)
- ✅ Thumbnail image support
- ✅ Back navigation

---

### 3. **Blog List Page**
📍 `resources/js/pages/blog-list.tsx`

Halaman listing semua blog posts dengan search functionality.

```typescript
// Navigasi ke halaman ini
import { Link } from '@inertiajs/react';

<Link href="/blog">View All Posts</Link>
```

**Features:**
- ✅ Real-time search dengan debounce
- ✅ Card grid layout dengan image preview
- ✅ Pagination support
- ✅ Tag display
- ✅ Responsive mobile design

---

### 4. **Public Blog Controller**
📍 `app/Http/Controllers/BlogController.php`

Controller untuk serve Inertia React components.

```php
// Routes yang tersedia
Route::get('/blog', [BlogController::class, 'index'])->name('blog.index');
Route::get('/blog/{slug}', [BlogController::class, 'show'])->name('blog.show');
```

---

## 🔗 API Endpoints

### Get Blog List
```bash
GET /api/blog
```

**Query Parameters:**
- `search` (string) - Search artikel by title
- `per_page` (int, default: 10) - Items per page
- `filter` (array) - Filter options
- `sort` (string, default: -published_at) - Sort field

**Response:**
```json
{
  "status": "success",
  "data": {
    "data": [
      {
        "id": 1,
        "title": "Blog Title",
        "slug": "blog-title",
        "excerpt": "Brief description",
        "content": "<p>Full content</p>",
        "thumbnail_url": "https://...",
        "published_at": "2024-01-15",
        "author": {
          "id": 1,
          "name": "John Doe"
        },
        "tags": [
          {"id": 1, "name": "Laravel"}
        ]
      }
    ],
    "current_page": 1,
    "per_page": 10,
    "total": 25
  }
}
```

### Get Blog Detail
```bash
GET /api/blog/{slug}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "title": "Blog Title",
    "slug": "blog-title",
    "excerpt": "Brief description",
    "content": "<p>Full content</p>",
    "thumbnail_url": "https://...",
    "is_published": true,
    "published_at": "2024-01-15T10:30:00Z",
    "author": {
      "id": 1,
      "name": "John Doe"
    },
    "tags": [
      {"id": 1, "name": "Laravel"},
      {"id": 2, "name": "React"}
    ]
  }
}
```

---

## 🛣️ Route Helpers (Wayfinder)

Gunakan typed route helpers untuk navigasi yang type-safe.

```typescript
import blog from '@/routes/blog';

// Get blog list URL
blog.index.url()
// Returns: '/blog'

// Get blog detail URL
blog.show.url({ slug: 'my-post-slug' })
// Returns: '/blog/my-post-slug'

// Use in Link component
import { Link } from '@inertiajs/react';

<Link href={blog.index.url()}>View All Posts</Link>
<Link href={blog.show.url({ slug: 'post-1' })}>Read More</Link>
```

---

## 💡 Usage Examples

### Example 1: Simple Blog Detail Component

```tsx
import { useBlogDetail } from '@/hooks/use-blog-detail';
import { useRoute } from '@inertiajs/react';

export default function BlogDetail() {
  const route = useRoute();
  const slug = route.params.slug as string;
  const { post, loading, error } = useBlogDetail(slug);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <article>
      <h1>{post?.title}</h1>
      <p>By {post?.author?.name}</p>
      <div dangerouslySetInnerHTML={{ __html: post?.content }} />
    </article>
  );
}
```

### Example 2: With Error Boundary

```tsx
import { useBlogDetail } from '@/hooks/use-blog-detail';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';

export default function BlogDetail({ slug }: { slug: string }) {
  const { post, loading, error } = useBlogDetail(slug);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Loading blog post...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <Card className="p-6 text-center">
        <h2 className="text-xl font-bold mb-4">Post Not Found</h2>
        <p className="text-gray-600 mb-6">{error}</p>
        <Button asChild>
          <Link href="/blog">Back to Blog</Link>
        </Button>
      </Card>
    );
  }

  return (
    <article className="max-w-3xl mx-auto">
      <img src={post.thumbnail_url} alt={post.title} />
      <h1>{post.title}</h1>
      <p className="text-sm text-gray-500">
        By {post.author?.name} on {new Date(post.published_at).toLocaleDateString()}
      </p>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}
```

### Example 3: Search Blog Posts

```tsx
import { useState, useEffect } from 'react';
import { BlogPost } from '@/types';
import { Input } from '@/components/ui/input';

export default function BlogSearch() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      fetch(`/api/blog?search=${search}`)
        .then(r => r.json())
        .then(data => setPosts(data.data.data));
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div>
      <Input 
        placeholder="Search posts..." 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="mt-4">
        {posts.map(post => (
          <div key={post.id}>{post.title}</div>
        ))}
      </div>
    </div>
  );
}
```

---

## 🔄 Data Flow

```
User opens /blog/{slug}
       ↓
BlogDetailPage component rendered
       ↓
useBlogDetail hook called with slug
       ↓
fetch('/api/blog/{slug}')
       ↓
API returns BlogResource JSON
       ↓
State updated → Component re-renders
       ↓
Blog post displayed to user
```

---

## ✅ Testing API Calls

### Using cURL
```bash
# Get blog list
curl http://localhost:8000/api/blog

# Search blog posts
curl "http://localhost:8000/api/blog?search=laravel&per_page=5"

# Get single blog post
curl http://localhost:8000/api/blog/my-first-post
```

### Using Postman/Thunder Client
1. Create request `GET /api/blog`
2. Add query params if needed
3. Send request

---

## 🚀 Next Steps

1. ✅ Blog detail pages sudah siap
2. ✅ API endpoints sudah active
3. 📝 Customize styling sesuai kebutuhan
4. 🔍 Test semua functionality
5. 📱 Test di mobile/tablet

---

## 📚 Related Files

- [BlogController.php](app/Http/Controllers/BlogController.php)
- [BlogResourcePHP](app/Http/Resources/BlogResource.php)
- [BlogModel](app/Models/BlogPost.php)
- [blog-detail.tsx](resources/js/pages/blog-detail.tsx)
- [blog-list.tsx](resources/js/pages/blog-list.tsx)
- [API Routes](routes/api.php)
- [Web Routes](routes/web.php)

---

## 🐛 Troubleshooting

### Blog posts tidak muncul
- Check apakah blog posts di database dengan `is_published = true`
- Verify API response: `curl http://localhost:8000/api/blog`

### Hook tidak fetch data
- Check console untuk errors
- Verify slug parameter tidak undefined
- Check network tab untuk API calls

### Styling tidak sesuai
- Ensure Tailwind CSS config loaded
- Check component imports dari UI library
- Verify prose styles untuk HTML content

---

Generated: 2024-04-17
