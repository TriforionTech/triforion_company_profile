Logo sumber paletSistem warna web · v1.0

# Palet Iris, Lime & Coral

Palet lengkap yang diturunkan langsung dari logo: indigo sebagai warna utama, lime dan coral sebagai aksen kecil, di atas netral abu kebiruan yang lembut. Mode terang dibuat ringan dan lapang, mode gelap mengikuti latar asli logo.

4 warna inti 8 skala × 11 tingkat Token terang & gelap Lolos cek WCAG AA

Klik warna mana pun untuk menyalin kode HEX-nya.

01 · Warna inti

## Empat warna dari logo

Diambil dari piksel logo, lalu dirapikan dari efek kompresi JPEG. Setiap warna punya satu tugas yang jelas supaya tampilan tetap tenang.

### Iris #5360FA

RGB

83, 96, 250

HSL

235° 94% 65%

OKLCH

57.2% 0.226 273

vs putih

4.75:1

vs ink

3.94:1

Primary. Tombol utama, link, fokus, data utama di grafik.

### Lime #C5F52F

RGB

197, 245, 47

HSL

75° 91% 57%

OKLCH

90.5% 0.211 123

vs putih

1.27:1

vs ink

14.68:1

Highlight. Badge, status selesai, sorotan kecil. Teks di atasnya selalu Ink.

### Coral #FD8D5D

RGB

253, 141, 93

HSL

18° 98% 68%

OKLCH

75.6% 0.150 43

vs putih

2.30:1

vs ink

8.15:1

Warm accent. Prioritas, notifikasi, avatar, ilustrasi.

### Ink #0F121B

RGB

15, 18, 27

HSL

225° 29% 8%

OKLCH

18.4% 0.019 270

vs putih

18.71:1

vs ink

—

Latar mode gelap dan warna teks di atas Lime/Coral.

02 · Proporsi

## Takaran pemakaian

Kesan "soft dan ringan" datang dari banyaknya ruang netral. Warna cerah dipakai sedikit saja, seperti bumbu.

Netral 70%

Iris 20%

6%

4%

**Netral · 70%** Latar halaman, kartu, garis batas, dan teks. Slate yang sedikit kebiruan agar serasi dengan Iris.

**Iris · 20%** Tombol utama, link, tab aktif, fokus, grafik utama, dan latar lembut (Iris 50–100).

**Lime · 6%** Sorotan kecil: badge "Baru", status selesai, titik data penting, CTA sekunder di area gelap.

**Coral · 4%** Aksen hangat: prioritas, notifikasi, avatar, ilustrasi. Bukan untuk pesan error.

03 · Skala tonal

## Skala 50 sampai 950

Disusun di ruang warna OKLCH agar lompatan terang-gelapnya rata. Label logo menandai warna asli. Angka 50–200 untuk latar lembut, 500–600 untuk elemen utama, 700–900 untuk teks berwarna.

### Iris

Primary Warna utama dari batang logo.

### Lime

Highlight Aksen segar dari blok atas logo.

### Coral

Warm accent Aksen hangat dari blok tengah logo.

### Slate

Neutral Abu kebiruan; 950 adalah latar logo.

### Success

Semantic Berhasil, aktif, selesai.

### Warning

Semantic Perlu perhatian, tertunda.

### Danger

Semantic Error, hapus, gagal.

### Info

Semantic Informasi netral, tips.

04 · Token semantik

## Token untuk mode terang dan gelap

Di kode, pakai nama token, bukan HEX langsung. Dengan begitu ganti tema cukup mengubah nilai token, komponennya tidak perlu disentuh.

| Token | Terang | Gelap | Dipakai untuk |
| --- | --- | --- | --- |
| Permukaan |  |  |  |
| `--bg` |  |  | Latar halaman |
| `--surface` |  |  | Kartu, modal, header |
| `--surface-2` |  |  | Hover baris, input, header tabel |
| `--border` |  |  | Garis batas standar |
| `--border-strong` |  |  | Batas input, pemisah tegas |
| Teks |  |  |  |
| `--text` |  |  | Judul dan teks utama |
| `--text-2` |  |  | Paragraf sekunder |
| `--text-3` |  |  | Caption, label, metadata |
| `--text-disabled` |  |  | Placeholder dan nonaktif |
| Primary · Iris |  |  |  |
| `--primary` |  |  | Tombol utama, tab aktif |
| `--primary-hover` |  |  | Hover tombol utama |
| `--primary-active` |  |  | Saat ditekan |
| `--primary-soft` |  |  | Tombol sekunder, item terpilih |
| `--primary-soft-text` |  |  | Teks di atas primary-soft |
| `--on-primary` |  |  | Teks di atas primary |
| `--link` |  |  | Tautan dalam teks |
| `--focus-ring` |  |  | Outline fokus keyboard |
| Aksen |  |  |  |
| `--highlight` |  |  | Badge, sorotan, data kunci |
| `--highlight-soft` |  |  | Latar badge lime |
| `--highlight-text` |  |  | Teks di highlight-soft |
| `--warm` |  |  | Prioritas, notifikasi, avatar |
| `--warm-soft` |  |  | Latar badge coral |
| `--warm-text` |  |  | Teks di warm-soft |
| `--on-accent` |  |  | Teks di atas lime dan coral |
| Semantik |  |  |  |
| `--success` |  |  | Ikon dan garis sukses |
| `--success-soft` |  |  | Latar alert sukses |
| `--success-text` |  |  | Teks alert sukses |
| `--warning` |  |  | Ikon peringatan |
| `--warning-soft` |  |  | Latar alert peringatan |
| `--warning-text` |  |  | Teks alert peringatan |
| `--danger` |  |  | Tombol hapus, ikon error |
| `--danger-soft` |  |  | Latar alert error |
| `--danger-text` |  |  | Teks alert error |
| `--info` |  |  | Ikon info |
| `--info-soft` |  |  | Latar alert info |
| `--info-text` |  |  | Teks alert info |

05 · Aksesibilitas

## Cek kontras WCAG

Teks biasa butuh rasio minimal 4.5:1 (AA), teks besar atau ikon minimal 3:1. Semua pasangan di bawah sudah dihitung; yang merah sengaja ditampilkan sebagai larangan.

| Pasangan | Contoh | Teks / Latar | Rasio | Status |
| --- | --- | --- | --- | --- |
| Teks utama di latar | Aa | / | 16.78:1 | AAA |
| Teks sekunder di kartu | Aa | / | 9.59:1 | AAA |
| Teks muted di kartu | Aa | / | 6.57:1 | AA |
| Putih di tombol primary | Aa | / | 4.75:1 | AA |
| Link di putih | Aa | / | 6.22:1 | AA |
| Teks di primary-soft | Aa | / | 6.82:1 | AA |
| Ink di Lime | Aa | / | 14.68:1 | AAA |
| Teks di highlight-soft | Aa | / | 4.80:1 | AA |
| Ink di Coral | Aa | / | 8.15:1 | AAA |
| Teks di warm-soft | Aa | / | 5.40:1 | AA |
| Alert sukses | Aa | / | 6.21:1 | AA |
| Alert peringatan | Aa | / | 5.74:1 | AA |
| Alert error | Aa | / | 6.92:1 | AA |
| Putih di tombol danger | Aa | / | 5.40:1 | AA |
| Teks utama (gelap) | Aa | / | 16.71:1 | AAA |
| Teks muted (gelap) | Aa | / | 7.04:1 | AAA |
| Link (gelap) | Aa | / | 8.75:1 | AAA |
| Lime sebagai teks (gelap) | Aa | / | 14.68:1 | AAA |
| Coral sebagai teks (gelap) | Aa | / | 8.15:1 | AAA |
| Lime sebagai teks di putih | Aa | / | 1.27:1 | Jangan |
| Coral sebagai teks di putih | Aa | / | 2.30:1 | Jangan |
| Placeholder di kartu | Aa | / | 2.49:1 | Jangan |

06 · Aturan

## Boleh dan jangan

Boleh

- Teks di atas Lime dan Coral selalu pakai Ink `#0F121B`.
- Latar kartu dan section memakai Iris 50 atau Slate 50 agar terasa ringan.
- Satu tombol primary per layar; sisanya pakai gaya soft atau ghost.
- Untuk teks berwarna di mode terang, pakai tingkat 700 (lime, coral, semantik).
- Bayangan tipis berwarna Iris, bukan hitam pekat.

Jangan

- Lime atau Coral sebagai warna teks di latar putih (rasio 1.27 dan 2.30).
- Coral untuk error. Error punya warna Danger sendiri agar tidak tertukar.
- Gradien Iris → Lime → Coral di area besar; terlalu ramai dan tidak lagi lembut.
- Abu netral murni (#888) yang tidak serasi dengan rona kebiruan palet.
- Hitam pekat `#000` untuk mode gelap; pakai Ink.

07 · Contoh penerapan

## Komponen UI di kedua mode

Contoh dashboard kecil dengan token di atas: header, kartu statistik, daftar tugas, grafik, tombol, input, dan notifikasi.

Mode terang #F8FAFE

Ruang Kerja

Cari tugas…

RA

Tugas aktif **24** +3 hari ini

Selesai **68%** +12%

Terlambat **3** Prioritas

**Hari ini** [Lihat semua](#)

Susun brief landing page Selesai

Review palet warna dengan tim Tinggi

Ekspor aset logo ke SVG Desain

**Produktivitas mingguan** tugas / hari

Sen Sel Rab Kam Jum Sab Min

Nama proyek

Redesain website|

Simpan Draf Batal Baru

●

**Tersimpan** Perubahan proyek sudah disimpan.

●

**Tenggat besok** 2 tugas belum dikerjakan.

●

**Gagal mengunggah** Ukuran file melebihi 10 MB. Kecilkan lalu coba lagi.

Mode gelap #0F121B

Ruang Kerja

Cari tugas…

RA

Tugas aktif **24** +3 hari ini

Selesai **68%** +12%

Terlambat **3** Prioritas

**Hari ini** [Lihat semua](#)

Susun brief landing page Selesai

Review palet warna dengan tim Tinggi

Ekspor aset logo ke SVG Desain

**Produktivitas mingguan** tugas / hari

Sen Sel Rab Kam Jum Sab Min

Nama proyek

Redesain website|

Simpan Draf Batal Baru

●

**Tersimpan** Perubahan proyek sudah disimpan.

●

**Tenggat besok** 2 tugas belum dikerjakan.

●

**Gagal mengunggah** Ukuran file melebihi 10 MB. Kecilkan lalu coba lagi.

08 · Gradien, bayangan, sudut

## Pelengkap visual

### Iris lembut

Latar hero dan section `linear-gradient(135deg, #F6F7FF 0%, #E6E9FE 100%)`

### Aurora

Hero, halaman kosong `radial-gradient(circle at 15% 20%, #EBFFBD 0, transparent 45%), radial-gradient(circle at 85% 80%, #FEE9E2 0, transparent 45%), #F6F7FF`

### Tombol Iris

CTA utama, progress bar `linear-gradient(135deg, #5360FA 0%, #7C8EFE 100%)`

### Malam

Hero mode gelap `radial-gradient(circle at 80% 0%, #1B224A 0, transparent 55%), #0F121B`

Datar border 1px slate-200

sm 0 1px 2px ink/5%

md + 0 6px 20px -6px iris/18%

lg 0 18px 40px -12px iris/28%

6 · xs

10 · sm

14 · md

20 · lg

pill

Sudut membulat besar mengikuti bentuk logo yang lunak. Tipografi yang cocok: **Plus Jakarta Sans** untuk UI dan judul, **JetBrains Mono** untuk angka dan kode (dipakai di halaman ini).

09 · Kode siap pakai

## Salin ke proyek

CSS variables sudah termasuk mode gelap otomatis, plus `[data-theme]` untuk tombol ganti tema manual.

```
/* ===== Palet Iris · Lime · Coral ===== */
:root {
  /* --- Skala warna --- */
  --iris-50: #F6F7FF;
  --iris-100: #E6E9FE;
  --iris-200: #C9D1FF;
  --iris-300: #A5B3FE;
  --iris-400: #7C8EFE;
  --iris-500: #5360FA;
  --iris-600: #4351D5;
  --iris-700: #3442B1;
  --iris-800: #26338F;
  --iris-900: #19256E;
  --iris-950: #0D174E;

  --lime-50: #F6FEE5;
  --lime-100: #EBFFBD;
  --lime-200: #DAFB87;
  --lime-300: #C5F52F;
  --lime-400: #A1D62A;
  --lime-500: #80B723;
  --lime-600: #60991B;
  --lime-700: #437B11;
  --lime-800: #275F05;
  --lime-900: #0C4300;
  --lime-950: #002801;

  --coral-50: #FEF6F3;
  --coral-100: #FEE9E2;
  --coral-200: #FED2C2;
  --coral-300: #FFB396;
  --coral-400: #FD8D5D;
  --coral-500: #D87748;
  --coral-600: #B56235;
  --coral-700: #934D22;
  --coral-800: #723910;
  --coral-900: #532601;
  --coral-950: #341600;

  --slate-50: #F8FAFE;
  --slate-100: #F0F2F8;
  --slate-200: #E2E4EB;
  --slate-300: #D0D2D9;
  --slate-400: #A1A4AD;
  --slate-500: #777A83;
  --slate-600: #5A5D67;
  --slate-700: #41454F;
  --slate-800: #272B35;
  --slate-900: #161923;
  --slate-950: #0F121B;

  --success-50: #EDFDEF;
  --success-100: #D7F6DB;
  --success-200: #B7E7BF;
  --success-300: #8FD39D;
  --success-400: #5FBB79;
  --success-500: #0EA053;
  --success-600: #028646;
  --success-700: #016C39;
  --success-800: #00542C;
  --success-900: #013D20;
  --success-950: #002713;

  --warning-50: #FFF6ED;
  --warning-100: #FEEAD5;
  --warning-200: #FFD5A7;
  --warning-300: #FABB6D;
  --warning-400: #ED9E20;
  --warning-500: #CA860B;
  --warning-600: #A76F05;
  --warning-700: #855901;
  --warning-800: #654400;
  --warning-900: #472F00;
  --warning-950: #2C1C00;

  --danger-50: #FFF5F5;
  --danger-100: #FFE5E4;
  --danger-200: #FFC9C7;
  --danger-300: #FEA4A2;
  --danger-400: #F67878;
  --danger-500: #E2484F;
  --danger-600: #BF3A3F;
  --danger-700: #9D2C30;
  --danger-800: #7C1F22;
  --danger-900: #5D1215;
  --danger-950: #3F0609;

  --info-50: #F0FAFF;
  --info-100: #D9F1FE;
  --info-200: #B2E2FC;
  --info-300: #8ACDF0;
  --info-400: #5AB4E0;
  --info-500: #0398CD;
  --info-600: #057EAC;
  --info-700: #00668C;
  --info-800: #004E6D;
  --info-900: #00384F;
  --info-950: #002333;

  /* --- Token semantik: mode terang --- */
  /* Permukaan */
  --bg: #F8FAFE;
  --surface: #FFFFFF;
  --surface-2: #F0F2F8;
  --border: #E2E4EB;
  --border-strong: #D0D2D9;
  /* Teks */
  --text: #161923;
  --text-2: #41454F;
  --text-3: #5A5D67;
  --text-disabled: #A1A4AD;
  /* Primary · Iris */
  --primary: #5360FA;
  --primary-hover: #4351D5;
  --primary-active: #3442B1;
  --primary-soft: #E6E9FE;
  --primary-soft-text: #3442B1;
  --on-primary: #FFFFFF;
  --link: #4351D5;
  --focus-ring: #A5B3FE;
  /* Aksen */
  --highlight: #C5F52F;
  --highlight-soft: #EBFFBD;
  --highlight-text: #437B11;
  --warm: #FD8D5D;
  --warm-soft: #FEE9E2;
  --warm-text: #934D22;
  --on-accent: #0F121B;
  /* Semantik */
  --success: #028646;
  --success-soft: #EDFDEF;
  --success-text: #016C39;
  --warning: #CA860B;
  --warning-soft: #FFF6ED;
  --warning-text: #855901;
  --danger: #BF3A3F;
  --danger-soft: #FFF5F5;
  --danger-text: #9D2C30;
  --info: #057EAC;
  --info-soft: #F0FAFF;
  --info-text: #00668C;

  --radius-xs: 6px;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --shadow-sm: 0 1px 2px rgb(15 18 27 / .05);
  --shadow-md: 0 1px 2px rgb(15 18 27 / .04), 0 6px 20px -6px rgb(83 96 250 / .18);
  --shadow-lg: 0 2px 4px rgb(15 18 27 / .04), 0 18px 40px -12px rgb(83 96 250 / .28);
  --font-sans: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}

/* --- Mode gelap otomatis (ikut sistem) --- */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: #0F121B;
    --surface: #161923;
    --surface-2: #1F222E;
    --border: #272B35;
    --border-strong: #41454F;
    --text: #F0F2F8;
    --text-2: #D0D2D9;
    --text-3: #A1A4AD;
    --text-disabled: #5A5D67;
    --primary: #5360FA;
    --primary-hover: #4351D5;
    --primary-active: #3442B1;
    --primary-soft: #1B224A;
    --primary-soft-text: #C9D1FF;
    --on-primary: #FFFFFF;
    --link: #A5B3FE;
    --focus-ring: #7C8EFE;
    --highlight: #C5F52F;
    --highlight-soft: #212B05;
    --highlight-text: #DAFB87;
    --warm: #FD8D5D;
    --warm-soft: #3B1E11;
    --warm-text: #FFB396;
    --on-accent: #0F121B;
    --success: #5FBB79;
    --success-soft: #112D1A;
    --success-text: #8FD39D;
    --warning: #ED9E20;
    --warning-soft: #352206;
    --warning-text: #FABB6D;
    --danger: #E2484F;
    --danger-soft: #3F1919;
    --danger-text: #FEA4A2;
    --info: #5AB4E0;
    --info-soft: #0B2A39;
    --info-text: #8ACDF0;
    --shadow-sm: 0 1px 2px rgb(0 0 0 / .3);
    --shadow-md: 0 1px 2px rgb(0 0 0 / .3), 0 8px 24px -8px rgb(0 0 0 / .5);
    color-scheme: dark;
  }
}

/* --- Mode gelap manual: <html data-theme="dark"> --- */
:root[data-theme="dark"] {
  --bg: #0F121B;
  --surface: #161923;
  --surface-2: #1F222E;
  --border: #272B35;
  --border-strong: #41454F;
  --text: #F0F2F8;
  --text-2: #D0D2D9;
  --text-3: #A1A4AD;
  --text-disabled: #5A5D67;
  --primary: #5360FA;
  --primary-hover: #4351D5;
  --primary-active: #3442B1;
  --primary-soft: #1B224A;
  --primary-soft-text: #C9D1FF;
  --on-primary: #FFFFFF;
  --link: #A5B3FE;
  --focus-ring: #7C8EFE;
  --highlight: #C5F52F;
  --highlight-soft: #212B05;
  --highlight-text: #DAFB87;
  --warm: #FD8D5D;
  --warm-soft: #3B1E11;
  --warm-text: #FFB396;
  --on-accent: #0F121B;
  --success: #5FBB79;
  --success-soft: #112D1A;
  --success-text: #8FD39D;
  --warning: #ED9E20;
  --warning-soft: #352206;
  --warning-text: #FABB6D;
  --danger: #E2484F;
  --danger-soft: #3F1919;
  --danger-text: #FEA4A2;
  --info: #5AB4E0;
  --info-soft: #0B2A39;
  --info-text: #8ACDF0;
  color-scheme: dark;
}
```

Palet diturunkan dari logo · warna inti: Iris #5360FA, Lime #C5F52F, Coral #FD8D5D, Ink #0F121B · kontras dihitung dengan rumus WCAG 2.x.

Disalin