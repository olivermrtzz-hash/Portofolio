# DESIGN.md, Oliver Martinez Portfolio

## Arah
- Portofolio pribadi untuk recruiter, kolaborator, dan rekan belajar.
- Suasana Deep Ocean: tenang di latar, tegas pada judul dan aksi, dengan coral sebagai sinyal fokus.
- Palet dari arahan pemilik: latar `#06111C` dan `#0A192F`, permukaan `rgba(15, 33, 55, 0.75)`, teks `#F8FAFC`, teks sekunder `#94A3B8`, coral `#FF6B6B`.
- Geist dipertahankan karena sudah menjadi suara tipografi situs dan mudah dibaca untuk nama teknologi serta deskripsi proyek.
- Foto dan gambar laut memakai aset yang sudah ada. Tidak membuat avatar, logo, statistik, atau ilustrasi baru.

## Komposisi dan fungsi
- Bento Grid dipertahankan atas permintaan eksplisit pemilik. Ini adalah pengecualian terhadap R-05, dicatat di sini. Ukuran panel Skills dan About mengikuti banyaknya isi nyata, bukan pola mosaik yang seragam.
- Skills memakai kartu kategori dengan ikon teknologi, deskripsi satu baris, dan badge proyek hanya jika kaitannya terverifikasi.
- Pengalaman memakai satu timeline vertikal coral. Setiap entri memisahkan peran, periode yang tersedia, bukti kerja, dan stack atau metode yang benar-benar disebut. Tanggal atau stack yang tidak ada tidak ditebak.
- About memakai satu kartu narasi utama dan empat highlight yang bersumber dari profil: BINUS, fokus mobile/web, pengalaman layanan pelanggan tujuh tahun, serta QA/riset.
- Contact memakai dua kolom. Kiri memuat email dan tautan sosial yang sudah punya URL, kanan memuat form yang membuka draf melalui aplikasi email. Teks di dekat tombol menjelaskan bahwa situs tidak mengirim pesan lewat backend.

## Permukaan dan aksen
- Glass blur dibatasi pada satu kartu unggulan per halaman, sesuai pilihan pemilik. Kartu lain memakai navy transparan dan border tipis tanpa `backdrop-filter`.
- Coral dipakai untuk CTA utama, garis timeline, sorotan ikon, status nyata, dan border fokus. Glow tampil hanya pada elemen yang sedang di-hover atau menerima fokus.
- Ikon dipilih karena maknanya. Logo lokal dipakai bila tersedia; ikon lain menggambarkan aktivitas terkait seperti database, QA, riset, atau komunikasi.
- Tidak ada progress bar persentase.

## Responsif dan gerak
- ENERGY 3 / RHYTHM 3 / MOTION 1.
- Skills dan About memakai komposisi asimetris; Experience tetap timeline; Contact tetap dua kolom lalu menumpuk di layar kecil.
- Ukuran layar 320px sampai desktop harus bebas overflow. Kontrol interaktif punya target sentuh sekurangnya 44px dan fokus keyboard yang terlihat.
- Gerak dibatasi ke hover/focus dan transisi singkat. Preferensi `prefers-reduced-motion` tetap dihormati.

## Alasan keputusan
- Deep navy dan foto laut menghubungkan halaman dengan identitas laut situs; coral memberi penekanan yang mudah ditemukan tanpa mengubah teks menjadi dekorasi.
- Bento dipakai hanya pada Skills dan About karena volume isi tiap kategori dan highlight memang berbeda. Timeline dan dua kolom lebih cocok untuk pengalaman dan kontak.
- Satu permukaan blur per halaman menjaga isi tetap terbaca dan memberi fokus pada kartu utama.
- Ikon teknologi mempercepat pemindaian kategori; badge proyek hanya muncul pada hubungan yang sudah tercantum dalam sumber proyek.
- Motion rendah menjaga tulisan dan formulir tetap mudah digunakan, termasuk oleh orang yang memilih reduced motion.

## Design Read
Reading this as: portofolio mahasiswa untuk recruiter dan kolaborator, dalam bahasa visual Deep Ocean yang editorial, ENERGY 3 / RHYTHM 3 / MOTION 1.
