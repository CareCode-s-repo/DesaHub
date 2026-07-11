# 🌾 DesaHub (Sistem Informasi Manajemen Koperasi Desa)
**Platform Digital Pendukung Ekosistem Koperasi Desa dengan Kecerdasan Buatan (AI)**

---

## 📖 Daftar Isi
1. [Pendahuluan](#1-pendahuluan)
2. [Fitur Utama](#2-fitur-utama)
3. [Panduan Instalasi & Konfigurasi](#3-panduan-instalasi--konfigurasi)
4. [Panduan Penggunaan (Langkah-demi-Langkah)](#4-panduan-penggunaan-langkah-demi-langkah)
5. [Tampilan Antarmuka (Screenshots)](#5-tampilan-antarmuka-screenshots)

---

## 1. Pendahuluan
**DesaHub (Simkopdes)** adalah platform web modern berbasis *Next.js* yang dirancang untuk membantu Koperasi Desa dalam memantau, menganalisis, dan memprediksi pergerakan stok serta permintaan komoditas. Aplikasi ini terintegrasi langsung dengan mesin *Artificial Intelligence* (AI) melalui *backend* terpusat, memungkinkan Koperasi untuk menghindari krisis stok dan memaksimalkan pendapatan (*revenue*).

---

## 2. Fitur Utama
- **🔐 Autentikasi Aman**: Sistem *Login* & *Logout* dengan *Bearer Token* API.
- **📊 Dasbor Cerdas (Smart Dashboard)**: Menampilkan metrik identitas koperasi, total produk, jaringan mitra koperasi, status sistem AI, dan Peta Interaktif (Geolokasi).
- **🧠 Village Forecasting (AI Module)**:
  - **Prediksi Stok (Stock Recommendation)**: Saran cerdas dari AI mengenai produk mana yang kritis dan saran koperasi mitra untuk *restock*.
  - **Prediksi Permintaan (Demand)**: Analisis tren pasar dan grafik *Bar Chart* perbandingan bulan ini vs bulan lalu, serta *Line Chart* prediksi masa depan.
  - **Prediksi Pendapatan (Revenue)**: Simulasi proyeksi pendapatan berdasarkan data transaksi.

---

## 3. Panduan Instalasi & Konfigurasi

### Prasyarat (*Prerequisites*)
Pastikan perangkat Anda sudah terinstal:
- **Node.js** (Minimal versi 18.x atau terbaru)
- **Git**
- *Web Browser* modern (Chrome, Edge, Firefox, Safari)

### Langkah-Langkah Instalasi
1. **Kloning Repositori**
   Buka terminal/CMD, lalu ketik perintah berikut:
   ```bash
   git clone https://github.com/CareCode-s-repo/DesaHub.git
   cd DesaHub
   ```

2. **Instalasi Dependensi**
   Jalankan *Node Package Manager* untuk mengunduh semua modul yang dibutuhkan:
   ```bash
   npm install
   ```
   *(Atau gunakan `yarn install` / `pnpm install` jika Anda lebih nyaman).*

3. **Menjalankan Server Mode *Development***
   Untuk mencoba aplikasi secara lokal di komputer Anda:
   ```bash
   npm run dev
   ```
   Aplikasi dapat diakses melalui browser pada URL: **`http://localhost:3000`**

4. **Kompilasi ke *Production***
   Jika Anda ingin mem-*build* aplikasi sebelum melakukan *deploy*:
   ```bash
   npm run build
   npm start
   ```

---

## 4. Panduan Penggunaan (Langkah-demi-Langkah)

1. **Akses Halaman Login**
   Buka URL aplikasi. Masukkan kredensial (Email dan Password) Koperasi Anda. Sistem akan melakukan validasi ke *Backend API*.
2. **Eksplorasi Dashboard**
   Setelah berhasil masuk, Anda akan disambut oleh Dasbor utama. Anda bisa melihat **Peta Lokasi Koperasi** Anda serta metrik status aktif di bagian atas layar.
3. **Membuka Modul Forecasting**
   Klik menu **"Village Forecasting"** di *sidebar* sebelah kiri, atau melalui tombol "Akses Cepat" di Dasbor.
4. **Analisis AI**
   Di halaman Forecasting, sistem akan memuat data (membutuhkan waktu sepersekian detik). 
   - Klik _tab_ **"Stok Produk"** untuk melihat tulisan rekomendasi AI.
   - Klik _tab_ **"Demand"** atau **"Revenue"** untuk melihat grafik komparasi.

---

## 5. Tampilan Antarmuka (Screenshots)

> **Catatan untuk Developer:** Gambar-gambar di bawah ini merupakan referensi tata letak. Silakan letakkan *file* tangkapan layar asli Anda ke dalam direktori `/public/docs/` lalu perbarui _link_ di bawah ini.

### 5.1. Halaman Login Utama
*(Halaman antarmuka yang bersih dan modern untuk memastikan keamanan data Koperasi)*
![Halaman Login DesaHub](/docs/login.png)

### 5.2. Halaman Dasbor (Home)
*(Tampilan metrik Koperasi, status integrasi AI, serta Peta Lokasi Koperasi berbasis Leaflet)*
![Dasbor DesaHub](/docs/dashboard.png)

### 5.3. Modul Village Forecasting - Tab Rekomendasi Stok
*(Halaman yang menampilkan saran tekstual AI mengenai produk yang menipis atau surplus)*
![Forecasting - Rekomendasi Stok](/docs/forecasting-stock.png)

### 5.4. Modul Village Forecasting - Tab Prediksi Demand & Revenue
*(Visualisasi grafik interaktif Recharts yang membandingkan performa bulan ini dan masa depan)*
![Forecasting - Demand & Revenue](/docs/forecasting-chart.png)

---

*Dokumentasi ini dibuat secara otomatis untuk DesaHub Simkopdes. Terakhir diperbarui: Juli 2026.*
