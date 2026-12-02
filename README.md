# Stillwater — Interactive Koi Pond

Website portofolio satu halaman dengan kolam koi interaktif.

## Menjalankan dengan Python (Flask)

1. Pastikan Python 3.9+ sudah terpasang.
2. Buka terminal di folder proyek ini.
3. Buat virtual environment (opsional tetapi disarankan):

   ```bash
   python -m venv .venv
   ```

4. Aktifkan environment:
   - Windows: `.venv\\Scripts\\activate`
   - macOS/Linux: `source .venv/bin/activate`

5. Pasang dependensi dan jalankan:

   ```bash
   pip install -r requirements.txt
   python app.py
   ```

6. Buka `http://127.0.0.1:5000` di browser.

## Interaksi
- Gerakkan pointer di kolam untuk membuat riak kecil.
- Ikan koi menghindar ketika pointer mendekat.
- Klik kolam untuk membuat percikan dan gelombang.

## Kustomisasi
- Ubah judul, teks, navigasi, dan email di `index.html`.
- Ubah warna dan tata letak di `style.css`.
- Ubah jumlah ikan, kecepatan, ukuran, dan perilaku di `script.js`.
- `app.py` hanya bertugas menyajikan file website secara lokal; animasi berjalan di browser melalui JavaScript.
