# NestJS Products API 🚀

Tugas 7 - Pemrograman Web (ST084)  
**Topik:** Setup NestJS & First Endpoint  
**Framework:** NestJS + TypeScript

---

## 📋 Deskripsi

REST API untuk manajemen produk yang dibangun menggunakan NestJS. Proyek ini mengimplementasikan arsitektur Module-Controller-Service dengan Dependency Injection.

---

## ⚙️ Cara Instalasi & Menjalankan

### Prerequisites
- Node.js versi 16 atau lebih baru
- npm

### Langkah-langkah

```bash
# 1. Clone atau download proyek ini
# 2. Masuk ke folder proyek
cd nestjs-products-api

# 3. Install dependencies
npm install

# 4. Jalankan development server (dengan auto-reload)
npm run start:dev

# Server berjalan di: http://localhost:3000
```

---

## 📡 Daftar Endpoint API

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/` | Welcome message |
| GET | `/ping` | Health check |
| GET | `/about` | Informasi aplikasi |
| GET | `/products` | Mendapatkan semua produk |
| GET | `/products/available` | Produk tersedia (stock > 0 & isAvailable = true) |
| GET | `/products/category/:category` | Filter produk berdasarkan kategori |
| GET | `/products/:id` | Mendapatkan produk berdasarkan ID |
| POST | `/products` | Menambah produk baru |
| PUT | `/products/:id` | Mengupdate produk |
| DELETE | `/products/:id` | Menghapus produk |

---

## 📦 Struktur Data Product

```typescript
interface Product {
  id: number;           // Auto-increment, otomatis dibuat
  name: string;         // Nama produk
  price: number;        // Harga (dalam Rupiah)
  category: string;     // Kategori produk
  stock: number;        // Jumlah stok
  isAvailable: boolean; // Status ketersediaan
  createdAt: Date;      // Tanggal dibuat (otomatis)
}
```

---

## 🧪 Contoh Request & Response

### GET /products
```json
{
  "success": true,
  "message": "Semua produk berhasil diambil",
  "total": 7,
  "data": [...]
}
```

### GET /products/1
```json
{
  "success": true,
  "message": "Produk dengan ID 1 berhasil diambil",
  "data": {
    "id": 1,
    "name": "Laptop ASUS ROG",
    "price": 15000000,
    "category": "Elektronik",
    "stock": 10,
    "isAvailable": true,
    "createdAt": "2024-01-15T00:00:00.000Z"
  }
}
```

### POST /products
**Request Body:**
```json
{
  "name": "SSD Samsung 1TB",
  "price": 1500000,
  "category": "Storage",
  "stock": 20,
  "isAvailable": true
}
```
**Response:**
```json
{
  "success": true,
  "message": "Produk baru berhasil ditambahkan",
  "data": {
    "id": 8,
    "name": "SSD Samsung 1TB",
    "price": 1500000,
    "category": "Storage",
    "stock": 20,
    "isAvailable": true,
    "createdAt": "2024-..."
  }
}
```

### PUT /products/1
**Request Body (partial update):**
```json
{
  "price": 14000000,
  "stock": 8
}
```

### DELETE /products/1
```json
{
  "success": true,
  "message": "Produk dengan ID 1 berhasil dihapus"
}
```

---

## 🏗️ Struktur Proyek

```
src/
├── main.ts                    # Entry point aplikasi
├── app.module.ts              # Root module
├── app.controller.ts          # Root controller (/, /ping, /about)
├── app.service.ts             # Root service
└── products/
    ├── product.interface.ts   # Interface & DTO
    ├── products.module.ts     # Products module
    ├── products.controller.ts # Controller (routing & HTTP)
    ├── products.service.ts    # Service (business logic)
    ├── products.controller.spec.ts
    └── products.service.spec.ts
```

---

## 🧪 Menjalankan Tests

```bash
# Unit tests
npm run test

# Test dengan coverage
npm run test:cov
```

---

## 📚 Scripts yang Tersedia

```bash
npm run start        # Jalankan server
npm run start:dev    # Jalankan dengan auto-reload (development)
npm run start:prod   # Jalankan production build
npm run build        # Build TypeScript ke JavaScript
npm run test         # Jalankan unit tests
```
