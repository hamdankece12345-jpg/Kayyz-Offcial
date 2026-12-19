KAYYZ`XITER — Netlify starter

FITUR
- Landing page responsif
- Panel admin password
- Posting APK manual dengan nama, versi, kategori, emoji cover, URL gambar, deskripsi, dan link download
- Postingan tersimpan di Netlify Blobs

PENTING
- Sistem ini belum menjadwalkan posting otomatis setiap jam. Otomatisasi tiap jam perlu sumber konten/daftar posting terjadwal dan scheduled function/layanan scheduler. Jangan mengharapkan APK baru terbit sendiri tanpa konten yang sudah disiapkan.
- Upload APK binary langsung belum disediakan; masukkan URL HTTPS file APK dari hosting yang kamu gunakan.
- Password admin disimpan sebagai environment variable Netlify, bukan di HTML.

CARA DEPLOY
1. Ekstrak ZIP.
2. Upload folder project ke GitHub, lalu di Netlify pilih Add new site > Import an existing project > GitHub.
   Alternatif: deploy lewat Netlify CLI dari komputer; drag-and-drop folder saja tidak cukup untuk mengaktifkan Functions dan Blobs.
3. Di Netlify Site configuration > Environment variables, tambahkan:
   ADMIN_PASSWORD = password admin yang kuat
   ADMIN_TOKEN_SECRET = string rahasia acak panjang (minimal 32 karakter)
4. Redeploy site setelah menambahkan variables.
5. Buka URL situs, masuk ke Panel Admin, lalu posting dengan link HTTPS.

JANGAN kirim password atau token rahasia ke siapa pun.
