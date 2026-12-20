# Project Screenshots

Screenshot asli diambil langsung dari setiap URL live menggunakan Playwright (`scripts/capture-screenshots.mjs`) dan dioptimalkan ke format WebP oleh `sharp`.

## Memperbarui semua screenshot
```bash
npm run screenshots
```

## Memperbarui satu proyek saja
```bash
node scripts/capture-screenshots.mjs --slug=senapati
```

## Mengganti dengan file manual
Letakkan file gambar WebP baru dengan nama persis berikut untuk menimpa screenshot otomatis:
- `<slug>-desktop-1440.webp` (1440×900)
- `<slug>-desktop-800.webp` (800×500)
- `<slug>-mobile-640.webp` (640×1385)
- `<slug>-mobile-390.webp` (390×844)

Jalankan `node scripts/capture-screenshots.mjs --keep-existing` agar file manual tidak tertimpa saat mengambil screenshot proyek lain.
