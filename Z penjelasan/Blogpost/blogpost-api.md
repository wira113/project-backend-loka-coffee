# 🔌 Blog Post - API Endpoints

## 🎯 Deskripsi Lengkap

**Purpose:** RESTful API endpoints untuk backend CRUD operations, publication workflow, dan content management integration dengan frontend.

> [!TIP]
> **Deskripsi Umum:**
> REST API endpoints untuk manajemen blog posts. Termasuk CRUD operations, publishing, dan bulk actions.

---

## 📡 API Base URL

```
/api/v1/blog-posts
```

---

## 📋 Endpoints Reference

### **1. Get All Blog Posts (Index)**

```http
GET /api/v1/blog-posts
```

**Query Parameters:**
```typescript
{
  page?: number;              // Default: 1
  per_page?: number;          // Default: 20, Max: 100
  search?: string;            // Search by title or author name
  status?: 'published' | 'draft' | 'archived';
  author_id?: number;
  tag_ids?: number[];         // Comma-separated: ?tag_ids=1,2,3
  sort_by?: 'title' | 'created_at' | 'published_at' | 'views_count';
  sort_order?: 'asc' | 'desc'; // Default: desc
  from_date?: string;         // YYYY-MM-DD
  to_date?: string;           // YYYY-MM-DD
}
```

**Example Request:**
```bash
GET /api/v1/blog-posts?page=1&per_page=20&status=published&sort_by=created_at&sort_order=desc
```

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": 1,
      "title": "How to make perfect Espresso",
      "slug": "how-to-make-perfect-espresso",
      "excerpt": "Learn the secrets of making the perfect espresso shot...",
      "content": "<h2>Introduction</h2><p>Making espresso is both an art and a science...</p>",
      "thumbnail_url": "https://example.com/images/espresso.jpg",
      "author": {
        "id": 5,
        "name": "John Doe",
        "email": "john@example.com",
        "avatar_url": "https://example.com/avatars/john.jpg"
      },
      "tags": [
        {
          "id": 1,
          "name": "Coffee",
          "slug": "coffee"
        },
        {
          "id": 3,
          "name": "Tutorial",
          "slug": "tutorial"
        }
      ],
      "is_published": true,
      "published_at": "2024-01-20T10:30:00Z",
      "views_count": 342,
      "created_at": "2024-01-15T08:45:00Z",
      "updated_at": "2024-01-20T10:30:00Z"
    },
    {
      "id": 2,
      "title": "Best Coffee Beans from Indonesia",
      "slug": "best-coffee-beans-from-indonesia",
      "excerpt": "Exploring the finest arabica and robusta beans...",
      "content": "<h2>Indonesian Coffee</h2><p>Indonesia produces some of the world's finest coffee...</p>",
      "thumbnail_url": "https://example.com/images/beans.jpg",
      "author": {
        "id": 6,
        "name": "Jane Smith",
        "email": "jane@example.com",
        "avatar_url": "https://example.com/avatars/jane.jpg"
      },
      "tags": [
        {
          "id": 1,
          "name": "Coffee",
          "slug": "coffee"
        },
        {
          "id": 2,
          "name": "Beans",
          "slug": "beans"
        }
      ],
      "is_published": false,
      "published_at": null,
      "views_count": 0,
      "created_at": "2024-01-18T14:22:00Z",
      "updated_at": "2024-01-18T14:22:00Z"
    }
  ],
  "pagination": {
    "total": 45,
    "count": 20,
    "per_page": 20,
    "current_page": 1,
    "total_pages": 3,
    "has_more": true,
    "from": 1,
    "to": 20
  }
}
```

---

### **2. Get Single Blog Post**

```http
GET /api/v1/blog-posts/{id}
```

**Path Parameters:**
```
id: number (required) - Blog post ID
```

**Response (200 OK):**
```json
{
  "data": {
    "id": 1,
    "title": "How to make perfect Espresso",
    "slug": "how-to-make-perfect-espresso",
    "excerpt": "Learn the secrets of making the perfect espresso shot...",
    "content": "<h2>Introduction</h2><p>Making espresso is both an art and a science...</p>",
    "thumbnail_url": "https://example.com/images/espresso.jpg",
    "author": {
      "id": 5,
      "name": "John Doe",
      "email": "john@example.com",
      "avatar_url": "https://example.com/avatars/john.jpg"
    },
    "tags": [
      {
        "id": 1,
        "name": "Coffee",
        "slug": "coffee"
      }
    ],
    "is_published": true,
    "published_at": "2024-01-20T10:30:00Z",
    "views_count": 342,
    "created_at": "2024-01-15T08:45:00Z",
    "updated_at": "2024-01-20T10:30:00Z"
  }
}
```

---

### **3. Create Blog Post**

```http
POST /api/v1/blog-posts
Content-Type: multipart/form-data
Authorization: Bearer {token}
```

**Request Body:**
```typescript
{
  title: string;                        // Required, Max 255
  slug?: string;                        // Optional, auto-generated if not provided
  excerpt?: string;                     // Optional, Max 500
  content: string;                      // Required
  thumbnail?: File;                     // Optional image file (Max 2MB)
  is_published?: boolean;               // Default: false
  published_at?: string;                // ISO 8601 datetime, future date required
  tags?: number[];                      // Array of tag IDs
}
```

**Example Request (curl):**
```bash
curl -X POST https://api.example.com/api/v1/blog-posts \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "title=New Coffee Recipe" \
  -F "slug=new-coffee-recipe" \
  -F "excerpt=An easy coffee recipe for beginners" \
  -F "content=<h2>Recipe</h2><p>Here's how to make...</p>" \
  -F "thumbnail=@recipe.jpg" \
  -F "is_published=1" \
  -F "tags[]=1" \
  -F "tags[]=3"
```

**Response (201 Created):**
```json
{
  "data": {
    "id": 3,
    "title": "New Coffee Recipe",
    "slug": "new-coffee-recipe",
    "excerpt": "An easy coffee recipe for beginners",
    "content": "<h2>Recipe</h2><p>Here's how to make...</p>",
    "thumbnail_url": "https://example.com/images/recipe.jpg",
    "author": {
      "id": 5,
      "name": "John Doe",
      "email": "john@example.com",
      "avatar_url": "https://example.com/avatars/john.jpg"
    },
    "tags": [
      {
        "id": 1,
        "name": "Coffee",
        "slug": "coffee"
      },
      {
        "id": 3,
        "name": "Tutorial",
        "slug": "tutorial"
      }
    ],
    "is_published": true,
    "published_at": "2024-01-25T12:00:00Z",
    "views_count": 0,
    "created_at": "2024-01-25T12:00:00Z",
    "updated_at": "2024-01-25T12:00:00Z"
  },
  "message": "Blog post created successfully"
}
```

**Validation Errors (422 Unprocessable Entity):**
```json
{
  "message": "The given data was invalid.",
  "errors": {
    "title": ["The title field is required"],
    "content": ["The content field is required"],
    "thumbnail": ["The thumbnail must be an image (jpeg, png, gif, svg)"]
  }
}
```

---

### **4. Update Blog Post**

```http
PUT /api/v1/blog-posts/{id}
Content-Type: multipart/form-data
Authorization: Bearer {token}
```

**Path Parameters:**
```
id: number (required) - Blog post ID
```

**Request Body:** (All fields optional)
```typescript
{
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  thumbnail?: File;                    // New image to replace
  remove_thumbnail?: boolean;          // Remove existing image
  is_published?: boolean;
  published_at?: string;
  tags?: number[];
}
```

**Example Request:**
```bash
curl -X PUT https://api.example.com/api/v1/blog-posts/3 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "title=Updated Coffee Recipe" \
  -F "is_published=true" \
  -F "tags[]=1"
```

**Response (200 OK):**
```json
{
  "data": {
    "id": 3,
    "title": "Updated Coffee Recipe",
    "slug": "new-coffee-recipe",
    "excerpt": "An easy coffee recipe for beginners",
    "content": "<h2>Recipe</h2><p>Here's how to make...</p>",
    "thumbnail_url": "https://example.com/images/recipe.jpg",
    "author": { ... },
    "tags": [ ... ],
    "is_published": true,
    "published_at": "2024-01-25T12:00:00Z",
    "views_count": 0,
    "created_at": "2024-01-25T12:00:00Z",
    "updated_at": "2024-01-25T15:30:00Z"
  },
  "message": "Blog post updated successfully"
}
```

---

### **5. Delete Blog Post**

```http
DELETE /api/v1/blog-posts/{id}
Authorization: Bearer {token}
```

**Example Request:**
```bash
curl -X DELETE https://api.example.com/api/v1/blog-posts/3 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Response (200 OK):**
```json
{
  "message": "Blog post deleted successfully",
  "data": {
    "id": 3,
    "title": "Updated Coffee Recipe"
  }
}
```

**Response if not found (404 Not Found):**
```json
{
  "message": "Blog post not found"
}
```

---

### **6. Publish Blog Post**

```http
POST /api/v1/blog-posts/{id}/publish
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "published_at": "2024-01-25T12:00:00Z"  // Optional, defaults to now
}
```

**Response (200 OK):**
```json
{
  "data": {
    "id": 3,
    "title": "Coffee Recipe",
    "is_published": true,
    "published_at": "2024-01-25T12:00:00Z",
    "updated_at": "2024-01-25T12:00:00Z"
  },
  "message": "Blog post published successfully"
}
```

---

### **7. Unpublish Blog Post (Move to Draft)**

```http
POST /api/v1/blog-posts/{id}/unpublish
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "data": {
    "id": 3,
    "title": "Coffee Recipe",
    "is_published": false,
    "published_at": null,
    "updated_at": "2024-01-25T12:00:00Z"
  },
  "message": "Blog post moved to draft successfully"
}
```

---

### **8. Bulk Delete Blog Posts**

```http
POST /api/v1/blog-posts/bulk/delete
Content-Type: application/json
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "ids": [1, 2, 3, 5, 8]  // Array of blog post IDs
}
```

**Response (200 OK):**
```json
{
  "message": "5 blog posts deleted successfully",
  "data": {
    "deleted_count": 5,
    "deleted_ids": [1, 2, 3, 5, 8]
  }
}
```

---

### **9. Bulk Publish Blog Posts**

```http
POST /api/v1/blog-posts/bulk/publish
Content-Type: application/json
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "ids": [1, 2, 3],
  "published_at": "2024-01-25T12:00:00Z"  // Optional
}
```

**Response (200 OK):**
```json
{
  "message": "3 blog posts published successfully",
  "data": {
    "published_count": 3,
    "published_ids": [1, 2, 3]
  }
}
```

---

## 🔐 Authentication & Authorization

### **Required Headers**
```typescript
Authorization: "Bearer {access_token}"
Content-Type: "application/json" // or multipart/form-data for file uploads
```

### **Permissions**
| Action | Permission |
|--------|-----------|
| View all posts | `view_blog_posts` |
| View own posts | Allowed by default |
| Create post | `create_blog_posts` |
| Edit own post | Allowed by default |
| Edit any post | `edit_blog_posts` |
| Delete own post | Allowed by default |
| Delete any post | `delete_blog_posts` |
| Publish posts | `publish_blog_posts` |

---

## ⚠️ Error Responses

### **401 Unauthorized**
```json
{
  "message": "Unauthenticated",
  "status": 401
}
```

### **403 Forbidden**
```json
{
  "message": "This action is unauthorized",
  "status": 403
}
```

### **404 Not Found**
```json
{
  "message": "Blog post not found",
  "status": 404
}
```

### **422 Unprocessable Entity**
```json
{
  "message": "The given data was invalid",
  "errors": {
    "field": ["Error message", "Another error"]
  },
  "status": 422
}
```

### **429 Too Many Requests**
```json
{
  "message": "Too many requests. Please try again in 60 seconds",
  "status": 429
}
```

### **500 Internal Server Error**
```json
{
  "message": "Internal server error",
  "status": 500
}
```

---

## 📊 Rate Limiting

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1642595432
```

- **Limit**: 100 requests per minute per user
- **Applies to**: All endpoints
- **Reset**: Every 60 seconds

---

## 🧪 cURL Examples

### **Get all published posts:**
```bash
curl -X GET "https://api.example.com/api/v1/blog-posts?status=published&sort_by=created_at&sort_order=desc" \
  -H "Authorization: Bearer TOKEN"
```

### **Search for posts:**
```bash
curl -X GET "https://api.example.com/api/v1/blog-posts?search=espresso" \
  -H "Authorization: Bearer TOKEN"
```

### **Create new post:**
```bash
curl -X POST https://api.example.com/api/v1/blog-posts \
  -H "Authorization: Bearer TOKEN" \
  -F "title=My New Post" \
  -F "content=<p>Post content</p>" \
  -F "thumbnail=@image.jpg"
```

### **Update post:**
```bash
curl -X PUT https://api.example.com/api/v1/blog-posts/1 \
  -H "Authorization: Bearer TOKEN" \
  -F "title=Updated Title" \
  -F "is_published=true"
```

### **Delete post:**
```bash
curl -X DELETE https://api.example.com/api/v1/blog-posts/1 \
  -H "Authorization: Bearer TOKEN"
```
