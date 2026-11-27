# Petualangan Energi: Gamifikasi IPAS (Magnet & Listrik)

Aplikasi web edukasi interaktif bergaya **gamifikasi** untuk mempelajari materi **IPAS (Ilmu Pengetahuan Alam dan Sosial)** topik **Magnet & Listrik** (Kurikulum Merdeka).

## Fitur Utama

1. **Sistem Gamifikasi Lengkap**
   - Pemilihan nama & avatar Ilmuwan Cilik (`localStorage` persistence).
   - Perolehan **XP**, kenaikan **Level** (*Ilmuwan Pemula* hingga *Profesor Energi*), koleksi **15 Bintang**, dan **6 Lencana (Badges)**.
   - Efek suara interaktif berbasis **Web Audio API** (dapat diaktifkan/matikan).

2. **4 Zona Eksperimen Lab Interaktif + 1 Boss Arena**
   - **Zona 1 — Pulau Magnet**: Konsep magnet, *Mini-Game Sortir Benda Magnetis vs Non-Magnetis* dengan sistem combo, serta *Simulator Kutub & Garis Medan Magnet* pada HTML5 Canvas.
   - **Zona 2 — Lembah Arus**: Materi listrik statis & dinamis, *Eksperimen Balon Listrik Statis* menarik sobekan kertas, dan *Lab Uji Konduktor vs Isolator* dengan animasi aliran elektron.
   - **Zona 3 — Kota Sirkuit**: *Simulator Rangkaian Seri & Paralel* interaktif (sakelar utama, lepas/pasang lampu, pengatur tegangan baterai) dilengkapi 3 **Misi Insinyur Kota**.
   - **Zona 4 — Benteng Elektromagnet**: *Lab Rakit Elektromagnet* untuk menguji pengaruh jumlah lilitan kawat dan jumlah baterai terhadap daya angkat klip kertas dalam 3 misi.
   - **Boss Arena — Kuis Petir**: 10 soal acak dari bank soal IPAS Magnet & Listrik lengkap dengan sistem nyawa (3 hati) dan pembahasan tiap soal.

3. **Buku Saku Ilmuwan**
   - Ringkasan materi cepat yang selalu dapat diakses dari bilah atas kapan saja.

## Cara Menjalankan

Aplikasi ini dibangun menggunakan HTML5, CSS3, dan Vanilla JavaScript murni tanpa dependensi build step:
- **Lokal**: Buka `index.html` langsung di browser, atau jalankan server statis lokal apa pun.
- **GitHub Pages**: Aktifkan GitHub Pages pada branch `main` folder root (`/`).
