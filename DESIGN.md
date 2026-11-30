---
name: BPBD Geotechnical EWS Control Room
description: Antarmuka SCADA & Digital Twin 3D dengan kontras tenang, hierarki telemetri terukur, dan semantik bahaya yang terkendali.
colors:
  canvas-base: "#0b0e14"
  surface-panel: "#111621"
  surface-well: "#0b0f17"
  surface-elevated: "#161d2b"
  border-hairline: "#1e2636"
  border-active: "#334155"
  text-primary: "#f1f5f9"
  text-secondary: "#94a3b8"
  text-muted: "#64748b"
  accent-instrument: "#0ea5e9"
  accent-instrument-bright: "#38bdf8"
  status-safe: "#10b981"
  status-caution: "#f59e0b"
  status-danger: "#ef4444"
typography:
  headline:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "-0.005em"
  label:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.06em"
  data:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.15
    fontFeature: "tnum"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.accent-instrument}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
  button-secondary:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "6px 10px"
  panel-surface:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "12px"
---

# Design System: BPBD Geotechnical EWS Control Room

## Overview

**Creative North Star: "The Geotechnical Telemetry Workbench"**

Sistem ini dirancang sebagai ruang kendali instrumentasi geoteknik untuk operasional BPBD dan laboratorium maket uji longsor (mode *Operate*). Kejelasan membaca data lebih utama daripada dekorasi: seluruh permukaan menggunakan pelapisan tonal gelap yang tenang dengan garis pemisah tipis (`1px`), aksen warna dibatasi untuk status aktif dan indikasi bahaya nyata, dan seluruh ikon menggunakan SVG garis konsisten (*stroke 1.75px*) tanpa emotikon.

**Key Characteristics:**
- Permukaan grafit gelap tanpa efek kilau neon atau gradien dekoratif.
- Pembagian peran huruf tegas: `Inter` untuk navigasi, label, dan deskripsi; `JetBrains Mono` (`tabular-nums`) khusus untuk pembacaan numerik sensor, pinout GPIO, stempel waktu, dan kode triase.
- Hierarki asimetris pada strip telemetri: status triase lereng memimpin secara visual di atas tiga kanal sensor pendukung.

## Colors

Palet menggunakan dasar obsidian/grafit netral yang terkendali, dengan aksen biru instrumen untuk kontrol aktif dan warna semantik yang hanya muncul ketika status bahaya atau ambang batas terlampaui.

### Primary
- **Instrument Sky** (`#0ea5e9`) & **Signal Cyan** (`#38bdf8`): Digunakan untuk tab aktif, tombol aksi primer (*Setup Lokasi*, *Terapkan Kalibrasi*), dan penyorotan sudut kamera aktif.

### Semantic State
- **Safe Emerald** (`#10b981`): Kondisi `P0 - AMAN`, node online, dan jarak rumah memenuhi `>= 2H`.
- **Caution Amber** (`#f59e0b`): Kondisi `P2 - WASPADA`, **Sirine Hujan (`>= 3.0 jam`)**, dan kelembapan mendekati jenuh.
- **Danger Crimson** (`#ef4444`): Kondisi `P1 - BAHAYA`, **Sirine Longsor**, retakan geser aktif, dan zona permukiman `< 2H`.

### Neutral
- **Canvas Base** (`#0b0e14`): Latar belakang utama aplikasi dan celah antar-modul.
- **Panel Surface** (`#111621`): Permukaan kartu, viewport wrapper, dan panel inspeksi.
- **Inset Well** (`#0b0f17`): Latar untuk grafik, input formulir, dan item log insiden.
- **Elevated Bar** (`#161d2b`): Header, footer kontrol, dan segmen tombol interaktif.
- **Hairline Border** (`#1e2636`): Pemisah struktur antar-panel dan antar-kolom.
- **Text Primary / Secondary / Muted** (`#f1f5f9` / `#94a3b8` / `#64748b`): Hierarki keterbacaan pada latar gelap.

### Named Rules
**The Restrained Signal Rule.** Tombol tidak aktif, tab pasif, dan label deskriptif wajib netral (`#94a3b8` / `#e2e8f0`). Warna semantik hijau, kuning, dan merah hanya boleh menyala saat merepresentasikan status telemetri atau tombol uji sirine.

## Typography

**Body & UI Font:** `Inter` (`-apple-system`, `BlinkMacSystemFont`, sans-serif)
**Data & Code Font:** `JetBrains Mono` (`ui-monospace`, monospace)

**Character:** Kontras terbaca antara label antarmuka yang humanis (`Inter`) dan kolom angka sensor yang stabil lebarnya (`JetBrains Mono` dengan `font-variant-numeric: tabular-nums`) agar angka tidak bergoyang saat pembaruan tiap detik.

### Hierarchy
- **Triage Headline** (600, `1.25rem`, line-height `1.25`, tracking `-0.02em`): Judul status triase utama pada strip status.
- **Telemetry Figure** (600, `1.25rem`, `JetBrains Mono` `tabular-nums`): Pembacaan Pitch, Roll, VWC, Curah Hujan, Durasi, dan Getaran.
- **Section Label** (600, `0.6875rem`, uppercase, tracking `0.06em`, `Inter`): Judul tiap kanal dan panel kanan.
- **Body & Log Copy** (400, `0.8125rem` / `0.75rem`, line-height `1.45`): Penjelasan status, instruksi, dan entri log peringatan.

### Named Rules
**The Data-Only Mono Rule.** `JetBrains Mono` hanya dipakai untuk angka pengukuran, pin GPIO, waktu WIB, dan kode status (`P0/P1/P2`); tidak boleh digunakan sebagai kostum estetika pada tombol navigasi atau paragraf deskripsi.

## Layout

Tata letak menggunakan grid desktop `12-kolom` yang responsif:
- **Top Instrumentation Bar** (`min-height: 52px`): Satu baris ringkas berisi identitas + lokasi aktif, status koneksi ESP32 + jam WIB, dan aksi utama (*Setup Lokasi*, *Audio*, *Panel Uji*, *Fullscreen*).
- **Unified Triage & Telemetry Strip**: Satu kontainer terstruktur (`12 kolom`) dengan blok triase dominan (`5 kolom`) dan tiga kanal sensor terpisah garis tipis (`7 kolom`), menggantikan 4 kartu kembar yang bersaing bobot.
- **Main Workspace (`8 : 4`)**: Viewport 3D/2D di kiri (`8 kolom`) dengan toolbar satu baris di atas dan bar fokus sensor mengambang di bawah-kiri viewport; kolom kanan (`4 kolom`) menumpuk Grafik Telemetri, Komparasi ML, dan Log Peringatan.
- **Simulation Workbench Dock**: Bilah kontrol bawah yang dapat disembunyikan, berisi preset skenario, uji dual-sirine, dan 5 slider terukur.

## Elevation & Depth

Permukaan bersifat datar (*flat-by-default*) dan membedakan hierarki melalui pergeseran tonal (`#0b0e14` → `#111621` → `#161d2b`) serta border `1px solid #1e2636`. Bayangan lembut (`0 16px 40px rgba(0, 0, 0, 0.55)`) hanya dipakai pada overlay mengambang seperti modal inspektor perangkat, modal konfigurasi pra-pemasangan, dan bilah fokus sensor di atas kanvas 3D.

## Shapes

Sudut membulat kecil dan konsisten (`4px` untuk tombol, badge, dan input; `6px` untuk panel kerja; `8px` untuk modal). Tidak ada kapsul penuh (`9999px`) kecuali untuk dot indikator status (`6px–8px`) dan track progress bar tipis (`3px`).

## Components

### Buttons
- **Shape:** Persegi panjang teknis (`4px` radius).
- **Primary:** Latar `#0ea5e9`, teks `#ffffff`, padding `6px 12px`, transisi `150ms`.
- **Secondary / Segment:** Latar `#161d2b`, border `#263145`, teks `#cbd5e1`, hover `#1e293b`.
- **Focus:** `2px solid #38bdf8` dengan `outline-offset: 2px` pada `:focus-visible`.

### Telemetry Strip & Panels
- **Background:** `#111621` dengan border `1px solid #1e2636` dan radius `6px`.
- **Internal Rhythm:** Padding `12px–16px`, pemisah antar sub-kanal memakai garis `1px solid #1e2636` alih-alih menyarangkan kartu di dalam kartu.

### Icons
- **Style:** SVG stroke konsisten (`width="14"` atau `"16"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`). Tidak memakai emoji maupun glif teks dekoratif.

## Do's and Don'ts

### Do:
- **Do** gunakan SVG inline satu gaya stroke untuk setiap ikon kontrol, sensor, dan status sirine.
- **Do** gunakan `tabular-nums` pada seluruh angka sensor yang berubah tiap detik.
- **Do** jaga tombol pasif tetap netral dan biarkan warna semantik menyala hanya untuk status aktif atau bahaya.

### Don't:
- **Don't** gunakan emotikon atau karakter Unicode sebagai pengganti ikon di HTML, JS, maupun kanvas 3D.
- **Don't** sarangkan kartu berborder di dalam kartu untuk sekadar mengelompokkan label yang berdekatan.
- **Don't** biarkan toolbar kontrol terpecah menjadi dua baris padat yang memotong ruang kanvas 3D.
