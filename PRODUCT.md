# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Zero-dependency static HTML/CSS/JS (Tailwind CSS local bundle, Three.js r128 + OrbitControls, Chart.js v4.4.1, Web Audio API).

## Users

- **Operator Kebencanaan & Peneliti Geoteknik:** Mengkalibrasi ambang bahaya alat sesuai kondisi lokasi pemasangan, memantau telemetri lereng real-time, serta menguji skenario longsor pada maket flume akrilik (30 × 30 × 30 cm).
- **Tim Relawan & Posko Siaga:** Memantau status kesiapsiagaan zona lereng permukiman dan menerima peringatan dini Sirine + SMS untuk edukasi dan evakuasi warga.

## Product Purpose

Dashboard telemetri IoT dan Digital Twin 3D untuk pemantauan kestabilan lereng dan sistem peringatan dini tanah longsor (EWS) berbasis ESP32, inclinometer MPU6050, sensor kelembapan tanah kapasitif, dan sensor curah hujan. Alat dikalibrasi per titik pemasangan sebelum beroperasi agar tingkat bahaya mencerminkan kondisi geoteknik setempat, bukan satu ambang statis seragam.

## Positioning

Menggabungkan kalibrasi lapangan pra-pemasangan (jenis tanah, kemiringan awal, tinggi tebing vs jarak rumah `2×H`, riwayat longsor, dan mitigasi struktural/vegetatif) dengan dua pola peringatan sirine terpisah (**Sirine Hujan** setelah hujan lebat `>= 3 jam` sebagai aba-aba kewaspadaan, dan **Sirine Longsor** untuk evakuasi darurat) serta klasifikasi 4 tipe pergerakan tanah (*Rayapan*, *Translasi*, *Aliran Bahan Rombakan*, *Runtuhan*).

## Core Workflows

1. **Konfigurasi Pra-Pemasangan Alat:** Operator mengisi nama lokasi pemasangan, kondisi tanah, sudut lereng, aturan jarak aman `2×H`, riwayat, serta mitigasi tanggul/vegetasi sebelum node dipasang (atau memilih template kondisi medan).
2. **Pemantauan Telemetri & Digital Twin 3D / Skema 2D:** Operator memantau status triase (`P0 AMAN`, `P2 WASPADA`, `P1 BAHAYA`), kemiringan Pitch/Roll, kelembapan VWC, intensitas & durasi hujan, getaran RMS, komparasi model Random Forest Adaptif vs Aturan Ambang Statis, serta inspeksi sensor 3D/2D.
3. **Simulasi Skenario & Uji Sirine Ganda:** Pengujian transisi stabil, hujan lebat `>= 3 jam` (`Sirine Hujan`), hingga keruntuhan (`Sirine Longsor`) baik melalui preset, slider manual, maupun mode Auto-Loop.

## Constraints & Terminology

- Bahasa antarmuka menggunakan Bahasa Indonesia teknis geoteknik & kebencanaan.
- Bahasa kode status triase menggunakan `P0 - AMAN`, `P2 - WASPADA`, dan `P1 - BAHAYA`.
- Indikator hujan kritis BPBD: curah hujan lebat berlangsung minimal `3.0 jam` memicu aba-aba hati-hati (*Sirine Hujan*) sebelum deformasi kritis.
- Aturan tata ruang BPBD: jarak aman bangunan dari tebing disarankan minimal `2 × Tinggi Tebing (2H)`.
- Tanpa ketergantungan server backend eksternal maupun aset audio MP3 eksternal; seluruh simulasi, grafik, 3D WebGL, dan sintesis audio berjalan lokal di browser.
