# ScholarToday

### Mini Project – Aplikasi Postingan Blog Berbasis API

aplikasi web yang menampilkan daftar postingan blog secara dinamis melalui integrasi API publik. Proyek ini dikembangkan menggunakan teknologi web modern dengan fokus pada performa, struktur kode yang rapi, dan pengalaman pengguna (UX) yang responsif.

---

## 📌 Deskripsi Proyek

Aplikasi ini mengambil data postingan dari API publik dan menampilkannya dalam bentuk daftar kartu (card). Pengguna dapat melihat ringkasan artikel dan membuka halaman detail untuk membaca konten lengkap.

Data diambil dari layanan API publik berikut:
[https://jsonplaceholder.typicode.com/posts][https://jsonplaceholder.typicode.com/posts]

---

## ✨ Fitur Utama

* **Daftar Postingan Dinamis**
  Menampilkan 100 data artikel secara otomatis dari API.

* **Halaman Detail Postingan**
  Navigasi ke halaman detail dengan transisi yang halus saat tombol *"Detail Selengkapnya"* diklik.

* **Desain UI Modern**
  Mengimplementasikan efek Glassmorphism (transparansi dan blur) pada kartu postingan.

* **Responsif**
  Tampilan menyesuaikan berbagai ukuran layar (desktop dan mobile).

* **Optimasi Performa**
  Dibangun menggunakan Vite untuk proses development yang cepat dan efisien.

---

## 🛠️ Teknologi yang Digunakan

* **Framework**: React.js (Vite)
* **Styling**: Tailwind CSS v4 (CSS-first configuration)
* **HTTP Client**: Axios
* **Font**: Poppins & Inter (Google Fonts)
* **API**: JSONPlaceholder (Public REST API)

---


## 📂 Struktur Folder (Ringkas)

```
src/
 ├── components/
 ├── pages/
 ├── services/
 ├── App.jsx
 └── main.jsx
```

Struktur ini dirancang untuk menjaga keterbacaan kode dan memudahkan pengembangan lanjutan.

---

## 🚀 Cara Menjalankan Aplikasi

### 1️⃣ Prasyarat

Pastikan telah menginstal:

* Node.js versi 18 atau lebih baru
* NPM atau package manager sejenis

---

### 2️⃣ Masuk ke Folder Proyek

```bash
cd scholar-today-posts
```

---

### 3️⃣ Instal Dependensi

```bash
npm install
```

---

### 4️⃣ Jalankan Server Development

```bash
npm run dev
```

---

### 5️⃣ Akses di Browser

Setelah server berjalan, buka alamat berikut di browser:

```
http://localhost:5173
```

---

## ⚙️ Konfigurasi Tailwind CSS v4

Proyek ini menggunakan pendekatan **CSS-First**:

* Tidak menggunakan file `tailwind.config.js`
* Custom theme didefinisikan langsung di `src/index.css` menggunakan directive `@theme`
* Menggunakan `@tailwindcss/postcss` untuk optimasi dan deteksi class otomatis

Pendekatan ini dipilih untuk menyederhanakan konfigurasi dan meningkatkan efisiensi build.

---

## 👤 Informasi Pengembang

**Nama:** Choirun Naifah
Mini Project Frontend Development

---
