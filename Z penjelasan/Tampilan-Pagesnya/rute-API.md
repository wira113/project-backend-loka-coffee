# 📝 Dokumentasi API Blog

> [!TIP]
> **Deskripsi:**
> Dokumen ini menjelaskan endpoint API yang digunakan untuk fitur Blog pada aplikasi frontend. Endpoint ini digunakan untuk menampilkan daftar artikel (dengan fitur pencarian, filter, dan pagination) serta menampilkan detail satu artikel berdasarkan slug.

Base URL untuk semua endpoint: `/api`

---

## 1. 📖 Mendapatkan Daftar Artikel (Katalog Blog)

Endpoint ini digunakan untuk mengambil daftar artikel blog yang sudah dipublikasikan (`is_published = true`). Mendukung pagination, pencarian, filter, dan pengurutan.

- **URL:** `/blog`
- **Method:** `GET`
- **Auth Required:** No

### 🔍 Query Parameters (Opsional)
| Parameter | Tipe | Contoh / Default | Deskripsi |
| :--- | :--- | :--- | :--- |
| `search` | `string` | `?search=kopi` | Mencari artikel berdasarkan judul, excerpt, atau konten. |
| `filter[tag_slug]` | `string` | `?filter[tag_slug]=tips` | Menyaring artikel yang memiliki tag dengan slug tertentu. |
| `filter[tag_id]` | `int` | `?filter[tag_id]=2` | Menyaring artikel berdasarkan ID tag. |
| `sort` | `string` | `?sort=-published_at` | Menentukan urutan. Gunakan tanda minus (`-`) untuk descending. (Bisa `title`, `published_at`, `created_at`). |
| `per_page` | `int` | `?per_page=10` | Jumlah artikel per halaman untuk pagination. |
| `page` | `int` | `?page=2` | Nomor halaman spesifik yang ingin diakses. |

### 🚀 Contoh Request (JavaScript/Fetch)
```javascript
// Mengambil artikel terbaru (default)
const response = await fetch('/api/blog');
const result = await response.json();

// Mencari artikel dengan kata "barista" dan diurutkan berdasarkan judul A-Z
const url = '/api/blog?search=barista&sort=title&per_page=6';
const responseSearch = await fetch(url);
const resultSearch = await responseSearch.json();
```

### 📦 Contoh Response (200 OK)
```json
{
  "status": "success",
  "data": {
    "data": [
      {
        "id": 1,
        "title": "Cara Membuat Kopi Susu Aren",
        "slug": "cara-membuat-kopi-susu-aren",
        "excerpt": "Panduan praktis meracik kopi susu gula aren ala cafe di rumah.",
        "content": "<p>Isi artikel lengkap...</p>",
        "thumbnail_url": "https://example.com/storage/blogs/kopi-susu.jpg",
        "author": {
          "id": 1,
          "name": "Admin Loka"
        },
        "tags": [
          {
            "id": 1,
            "name": "Resep",
            "slug": "resep"
          }
        ],
        "is_published": true,
        "published_at": "2024-03-24T10:00:00+00:00",
        "created_at": "2024-03-24T09:00:00+00:00"
      }
    ],
    "links": {
      "first": "http://localhost/api/blog?page=1",
      "last": "http://localhost/api/blog?page=3",
      "prev": null,
      "next": "http://localhost/api/blog?page=2"
    },
    "meta": {
      "current_page": 1,
      "from": 1,
      "last_page": 3,
      "per_page": 10,
      "to": 10,
      "total": 25
    }
  }
}
```

---

## 2. 📄 Mendapatkan Detail Artikel

Endpoint ini digunakan untuk membaca full konten artikel saat user mengklik sebuah judul/thumbnail blog.

- **URL:** `/blog/{slug}`
- **Method:** `GET`
- **Auth Required:** No

### 📍 Path Parameters
| Parameter | Tipe | Contoh / Deskripsi |
| :--- | :--- | :--- |
| `slug` | `string` | **Required.** Slug unik dari artikel (kembalian dari API list/katalog). Contoh: `cara-membuat-kopi-susu-aren`. |

### 🚀 Contoh Request (JavaScript/Fetch)
```javascript
const slug = 'cara-membuat-kopi-susu-aren';
const response = await fetch(`/api/blog/${slug}`);
const result = await response.json();

if (result.status === 'success') {
    const post = result.data;
    console.log(post.title);
} else {
    console.error(result.message);
}
```

### 📦 Contoh Response Sukses (200 OK)
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "title": "Cara Membuat Kopi Susu Aren",
    "slug": "cara-membuat-kopi-susu-aren",
    "excerpt": "Panduan praktis meracik kopi susu gula aren ala cafe di rumah.",
    "content": "<p>Isi artikel lengkap. Lorem ipsum dolor sit amet...</p>",
    "thumbnail_url": null,
    "author": {
      "id": 1,
      "name": "Admin Loka"
    },
    "tags": [
      {
        "id": 1,
        "name": "Resep",
        "slug": "resep"
      }
    ],
    "is_published": true,
    "published_at": "2024-03-24T10:00:00+00:00",
    "created_at": "2024-03-24T09:00:00+00:00"
  }
}
```

### ❌ Contoh Response Error (404 Not Found)
Jika slug tidak ditemukan atau artikel berstatus belum dipublikasikan (`is_published = false`).
```json
{
  "status": "error",
  "message": "Blog post not found"
}
```
