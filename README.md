# Website Jualan — Pesan via WhatsApp

Website siap pakai: pembeli pilih menu, masuk ke "struk" keranjang, lalu
tombol **Kirim Pesanan ke WhatsApp** langsung membuka chat WhatsApp berisi
daftar pesanan lengkap ke nomor kamu.

## 1. Ganti data toko & menu

Edit satu file ini saja: `app/data/menu.js`

- `store.name` — nama warung/toko
- `store.tagline` — kalimat pendek di header
- `store.whatsappNumber` — **wajib diganti**. Format: kode negara tanpa "+"
  atau "0" di depan. Contoh nomor `0812-3456-7890` ditulis `"6281234567890"`
- `store.hours`, `store.area` — jam buka & area, tampil di bawah menu
- `categories` — daftar kategori & menu (nama, deskripsi, harga dalam rupiah,
  angka biasa tanpa titik, misal `18000`)

Tambah/hapus item tinggal tambah/hapus objek di dalam array `items`.

## 2. Coba di komputer sendiri (opsional)

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## 3. Upload ke Vercel

**Cara paling gampang (tanpa GitHub):**

1. Install Vercel CLI: `npm install -g vercel`
2. Di folder ini, jalankan: `vercel`
3. Ikuti instruksi di terminal (login, pilih nama project, dst)
4. Untuk deploy ke production: `vercel --prod`

**Cara lewat GitHub (disarankan untuk update jangka panjang):**

1. Buat repo baru di GitHub, upload semua isi folder ini
2. Buka [vercel.com](https://vercel.com) → New Project → Import repo tadi
3. Vercel otomatis mendeteksi ini project Next.js — langsung klik Deploy
4. Setiap kali kamu push perubahan ke GitHub (misal update menu), Vercel
   otomatis build ulang dan update website

Tidak perlu setting tambahan apa pun, project ini sudah dikonfigurasi
standar Next.js yang langsung dikenali Vercel.

## Catatan

- Nomor WhatsApp di `store.whatsappNumber` harus WhatsApp aktif (biasa atau
  WhatsApp Business), karena pesanan masuk sebagai chat biasa.
- Belum ada sistem pembayaran online — pembayaran/ongkir tetap dikonfirmasi
  manual lewat chat WhatsApp setelah pesanan masuk.
- Foto menu belum ada (pakai layout teks ala daftar menu warung). Kalau mau
  tambah foto per item, bilang saja ke Claude, tinggal ditambahkan.
