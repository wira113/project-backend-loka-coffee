---
name: laravel-payment
description: "Membangun integrasi payment gateway Laravel menggunakan Xendit dengan pendekatan Service Class yang pragmatis, mengutamakan kemudahan implementasi, keamanan webhook, dan struktur yang rapi."
---

# 🚀 SKILL: Payment Gateway Xendit Laravel

**Modul:** `Services/Xendit`  
**Tingkat Kesulitan:** Menengah (Intermediate)  
**Fokus:** Service Pattern, Keamanan Webhook, Idempotensi, Pengujian  

## 📑 Ringkasan
Modul keahlian ini mendefinisikan persyaratan untuk mengimplementasikan Payment Gateway Xendit di Laravel menggunakan pola *Service Class* yang sederhana namun tangguh. Pendekatan ini memusatkan seluruh logika komunikasi dengan Xendit ke dalam satu kelas layanan (service class), sehingga menjaga *controller* tetap bersih tanpa overhead arsitektur yang terlalu kompleks (seperti pembuatan Interface atau DTO khusus).

---

## 🛠️ 1. Arsitektur Kelas Layanan (Service Pattern)
Alih-alih membuat abstraksi yang rumit, sistem menggunakan satu titik pusat untuk berinteraksi dengan Xendit.

### Kompetensi:
* **Pembuatan Service Class:** Membuat kelas `XenditService` (misal di `app/Services/XenditService.php`) yang merangkum semua logika pembuatan tagihan (invoice), pengecekan status, dan format respons.
* **Dependency Injection / Facade:** Memanfaatkan *Dependency Injection* di dalam Controller untuk memanggil `XenditService`, atau mendaftarkannya sebagai *Facade* Laravel untuk penggunaan yang lebih mudah di seluruh aplikasi.
* **Validasi Parameter:** Menggunakan *Form Request* bawaan Laravel untuk memvalidasi input dari user sebelum datanya dikirim ke method di dalam `XenditService`.

---

## 🗄️ 2. Skema Database (Model & Migration)
Menyiapkan fondasi database yang kuat. Sistem harus dapat menyimpan referensi ke gateway pihak ketiga untuk pelacakan transaksi.

### Kompetensi: