# Sistem Jadwal Kuliah Mobile

Sistem Jadwal Kuliah Mobile adalah aplikasi sederhana berbasis React Native menggunakan Expo yang dibuat untuk tugas praktikum Pemrograman Mobile. Aplikasi ini menampilkan informasi jadwal perkuliahan mahasiswa secara terstruktur dengan tampilan yang lebih modern dan interaktif menggunakan tema warna biru langit.

Project ini dibuat untuk menerapkan konsep **Handling Lists & Data Rendering** pada React Native, yaitu penggunaan `.map()`, `FlatList`, dan `SectionList` dalam satu aplikasi.

## Fitur Aplikasi

Aplikasi ini memiliki tiga halaman utama, yaitu:

1. **Ringkasan Mata Kuliah**  
   Halaman ini menampilkan daftar mata kuliah semester ini menggunakan `.map()`. Setiap data mata kuliah ditampilkan dalam bentuk card yang berisi nama mata kuliah, kode mata kuliah, jumlah SKS, dosen pengampu, dan kategori mata kuliah.

2. **Daftar Pertemuan**  
   Halaman ini menampilkan daftar seluruh pertemuan kuliah menggunakan `FlatList`. Data yang ditampilkan meliputi nama mata kuliah, pertemuan ke-, topik pertemuan, dan tanggal pertemuan. Pada halaman ini juga diterapkan beberapa komponen pendukung seperti header list, separator antar item, key extractor, dan tampilan ketika data kosong.

3. **Jadwal Mingguan**  
   Halaman ini menampilkan jadwal kuliah yang dikelompokkan berdasarkan hari menggunakan `SectionList`. Setiap hari memiliki header khusus, sedangkan setiap item jadwal menampilkan nama mata kuliah, ruangan, dan jam perkuliahan.

## Teknologi yang Digunakan

- React Native
- Expo
- JavaScript
- FlatList
- SectionList
- Static Data / Hardcode Array

## Struktur Folder

```text
jadwal-kuliah-mobile
├── App.js
├── app.json
├── package.json
├── src
│   ├── components
│   │   ├── BottomNav.js
│   │   └── Header.js
│   ├── data
│   │   └── jadwalData.js
│   └── screens
│       ├── RingkasanScreen.js
│       ├── PertemuanScreen.js
│       └── JadwalScreen.js
```

![Jadwal](image.png)

![Daftar MataKuliah](image-1.png)

![Ringkasan Matkul](image-2.png)