# Naskah presenter Nanda · PPTX statis

Naskah ini mengikuti [PPTX statis 19 slide](presentasi_cctv_statis.pptx). Untuk website presentasi 14 slide, gunakan [catatan presenter versi web](catatan_presenter.md).

Durasi acuan pada kecepatan 1× sekitar 16 menit 5 detik, di luar jeda antar-slide dan tanya jawab. Waktu ini merupakan perkiraan untuk latihan. Sesuaikan dengan kecepatan bicara Nanda.

## 01. CCTV Analog dan IP Camera

**25 detik**

Selamat pagi, Bapak dan Ibu serta teman-teman. Perkenalkan, saya Nanda dari SMK Negeri 1 Tulung. Hari ini saya akan membahas CCTV analog dan IP Camera. Kita akan mengikuti perjalanan gambar dari sebuah kamera parkiran sampai petugas bisa melihat kembali rekamannya.

*Lihat ke audiens saat memperkenalkan diri. Tunjuk lensa pada gambar kamera di sampul.*

## 02. Apa itu CCTV?

**35 detik**

CCTV adalah singkatan dari *Closed-Circuit Television*. Kata *closed* berarti akses tayangannya terbatas. Di sekolah, misalnya, petugas keamanan yang diberi izin bisa melihat gambar dari kamera gerbang.

Ada dua tampilan yang sering kita jumpai. Kalau saya ingin tahu siapa yang sedang masuk, saya melihat tayangan langsung. Kalau saya ingin tahu apa yang terjadi tadi pagi, saya perlu membuka rekaman.

*Beri jeda singkat di antara dua contoh tersebut.*

## 03. Tayangan langsung dan rekaman

**45 detik**

Tayangan langsung membantu petugas melihat keadaan saat ini. Untuk melihat kejadian sebelumnya, video harus sudah tersimpan di hard disk, lalu petugas memilih kanal, tanggal, dan waktunya.

Gambar yang muncul di monitor belum membuktikan bahwa rekaman tersimpan. Cara memastikannya adalah mencoba memutar kembali cuplikan beberapa menit sebelumnya. Akses rekaman dibatasi kepada petugas yang berwenang.

*Tunjuk bagian langsung, rekaman, lalu cara memastikan.*

## 04. Mengapa sekolah membutuhkan CCTV?

**40 detik**

Coba bayangkan kejadian berikut. Pukul sepuluh lewat lima belas, seorang siswa melapor bahwa motornya tersenggol sekitar pukul sembilan lewat lima puluh. Sejak pukul setengah sepuluh, internet sekolah sudah putus. Menurut teman-teman, apakah petugas masih bisa melihat kejadiannya?

*Tunjuk garis waktu dari kiri ke kanan. Internet putus pukul 09.30, motor tersenggol sekitar 09.50, lalu laporan masuk pukul 10.15. Beri jeda dua atau tiga detik untuk satu jawaban.*

Kita simpan dulu jawabannya. Dari contoh ini, kita tahu bahwa rekaman bisa membantu menelusuri kejadian. Di gerbang, kamera juga membantu mengawasi kendaraan. Di ruang praktik, guru bisa meninjau keselamatan kerja.

## 05. Bagaimana CCTV bekerja?

**40 detik**

Pertama, lensa menangkap cahaya dan sensor mengubahnya menjadi sinyal. Kamera kemudian mengirim video ke perekam. Di sini ada dua jalur yang perlu diperhatikan.

*Tunjuk cabang menuju monitor, lalu cabang menuju hard disk.*

Petugas bisa melihat gambar yang sedang berlangsung di monitor. Agar kejadian tadi pagi bisa diputar ulang, perekam harus menyimpan videonya ke hard disk. Kalau hard disk bermasalah, gambar langsung mungkin masih muncul. Jadi setelah memasang CCTV, saya juga perlu mencoba memutar rekaman.

## 06. Di mana video dikompresi?

**45 detik**

Video menghasilkan banyak data. Kompresi membantu memperkecil jumlah data yang perlu disimpan. Salah satu perbedaan utama kedua sistem ada pada perangkat yang melakukan pekerjaan ini.

Pada sistem analog, kamera mengirim sinyal video ke DVR, kependekan dari *Digital Video Recorder*. DVR mengubah sinyal tersebut menjadi data digital dan mengompresinya untuk disimpan.

Pada sistem IP, kamera sudah mengompresi videonya. Data kemudian dikirim lewat jaringan menuju NVR, yaitu *Network Video Recorder*. Sekarang mari kita lihat bagaimana membedakan sambungannya.

*Tunjuk DVR di sisi analog, kemudian kamera di sisi IP.*

## 07. Kenali kabel dan konektornya

**45 detik**

Di sebelah kiri terlihat konektor BNC pada ujung kabel koaksial. Jalur ini membawa video dari kamera analog. Konektor kecil di sampingnya menerima daya dari adaptor, misalnya dua belas volt DC sesuai spesifikasi kamera.

Di sebelah kanan ada konektor RJ45 pada kabel jaringan. Kalau kamera dan switch mendukung PoE atau *Power over Ethernet*, satu kabel bisa membawa data sekaligus memasok listrik ke kamera.

Kita tetap perlu memeriksa spesifikasi perangkat. Ada juga kamera analog yang memakai kabel jaringan dengan bantuan alat bernama balun.

*Tunjuk setiap konektor saat menyebut namanya. Tunjuk pengunci BNC dan kait RJ45 pada gambar. Jika tersedia, tunjukkan contoh kabel fisik.*

## 08. Mengenali sambungan di lapangan

**45 detik**

Pada contoh analog, konektor BNC dan kabel koaksial membawa video ke input DVR. Kameranya umumnya mendapat daya terpisah. Pada contoh IP, konektor RJ45 menghubungkan kamera ke jaringan. Jika perangkat mendukung PoE, satu kabel membawa data dan daya.

Bentuk kabel saja belum cukup untuk memastikan jenis sistem. Kabel UTP juga dapat membawa video analog dengan balun. Karena itu, ikuti jalurnya sampai ke perekam dan periksa spesifikasi perangkat.

*Tunjuk masing-masing jalur pada slide.*

## 09. Topologi analog dengan DVR

**55 detik**

Sekarang kita ikuti jalur kamera pertama. Daya datang dari catu daya. Sinyal videonya melewati kabel koaksial menuju input pertama pada DVR.

Kamera kedua punya jalur video sendiri menuju input kedua pada DVR yang sama. DVR menyimpan rekaman ke hard disk dan menampilkan gambar ke monitor melalui HDMI.

*Tutup jalur kamera pertama dengan penunjuk, lalu tunjuk kamera kedua.*

Kalau kabel video pertama lepas, apakah gambar kedua ikut hilang? Selama perangkat lainnya sehat, kamera kedua tetap bisa merekam karena jalur videonya terpisah. Namun, kalau kedua kamera memakai satu catu daya dan catu daya itu mati, keduanya bisa ikut mati.

## 10. Topologi IP dengan switch PoE

**65 detik**

Pada sistem IP ini, kedua kamera terhubung ke switch PoE. Kita ikuti dulu arah dayanya. Listrik dari switch mengalir ke kamera. Sekarang perhatikan arah video yang akan direkam. Dari kamera, video melewati switch menuju NVR. Keduanya menggunakan kabel jaringan yang sama antara kamera dan switch.

*Tunjuk router, lalu telusuri jalur kamera ke NVR lewat switch tanpa melewati router.*

Di sinilah kita menemukan jawaban awal untuk kasus parkiran. Selama jaringan lokal, listrik, dan perekam tetap bekerja, internet putus saja tidak menghentikan rekaman lokal. Yang bisa terganggu adalah akses petugas dari luar sekolah.

Untuk membatasi akses, pengelola bisa memisahkan jaringan kamera dengan VLAN dan mengatur siapa yang boleh mengaksesnya. Untuk akses dari luar, salah satu pilihannya adalah VPN.

## 11. Perbandingan teknis

**40 detik**

Saya ambil satu contoh dari tabel ini. Misalnya, sekolah ingin menambah satu kamera. Pada sistem analog, saya akan memeriksa jalur kabel dan apakah masih ada input DVR yang kosong.

Pada sistem IP, port switch yang kosong baru satu syarat. Saya juga perlu mengecek apakah switch masih punya cukup daya, jaringan masih mampu membawa video tambahan, dan NVR masih bisa menerima satu kanal lagi.

*Tunjuk baris terakhir tabel. Tidak perlu membacakan seluruh baris.*

## 12. Membaca perbandingan teknis

**45 detik**

Saat menambah kamera analog, saya memeriksa apakah format dan resolusinya didukung DVR, serta apakah ada input dan jalur kabel yang tersedia.

Untuk kamera IP, saya memeriksa kanal dan kapasitas data masuk NVR, port switch, dan daya PoE. Kamera analog juga tersedia dalam resolusi HD. Kualitas gambar tetap bergantung pada lensa, jarak, cahaya, dan gerakan, sehingga perlu diuji siang dan malam.

*Tunjuk tiga pertimbangan pada slide.*

## 13. Apa untung dan ruginya?

**55 detik**

Jika sekolah sudah punya kabel koaksial yang kondisinya baik, memakai kembali kabel tersebut bisa menghemat pekerjaan pemasangan. Tantangannya muncul saat kita perlu menarik banyak kabel baru menuju satu DVR.

Pada sistem IP, kamera bisa dikumpulkan di switch terdekat. Ini memudahkan pemasangan di beberapa gedung. Namun, satu sambungan yang dipakai bersama juga bisa menjadi titik gangguan bagi banyak kamera.

*Alihkan perhatian ke peta dua gedung pada slide berikutnya.*

## 14. Studi kasus · 16 kamera di dua gedung

**110 detik**

Sekarang kita kembali ke sekolah dalam simulasi tadi. Gedung A punya empat kamera koridor dan empat kamera di pintu ruang praktik. Di Gedung B ada dua kamera gerbang dan enam kamera parkiran. Jadi masing-masing gedung punya delapan kamera.

Sekolah ini sudah memiliki sambungan serat optik antargedung dan petugas yang bisa mengelola jaringan. Karena itu, saya memilih kamera IP dengan satu switch PoE di tiap gedung. Perekam pusatnya ada di Gedung A.

*Tunjuk satu kamera parkiran di B. Ikuti jalurnya sampai ke NVR di A.*

Video dari parkiran masuk ke switch B, melintasi serat optik menuju switch A, lalu disimpan di NVR. Kalau satu kamera rata-rata mengirim dua megabit per detik, delapan kamera di B mengirim sekitar enam belas megabit per detik melewati serat. Setelah digabung dengan delapan kamera di A, NVR menerima sekitar tiga puluh dua megabit per detik.

*Beri jeda. Tunjuk jalur serat antargedung pada peta.*

Sekarang kita bandingkan dua gangguan. Kalau hanya internet yang putus, jalur tadi masih tersambung. Kalau serat yang putus, video dari delapan kamera B tidak sampai ke NVR di A. Dalam contoh ini kamera tidak memiliki penyimpanan cadangan.

Jadi, petugas perlu memilih kamera parkiran yang tepat dan memutar rekaman sekitar pukul sembilan lewat lima puluh. Dari situ baru terlihat apakah kejadian masuk dalam jangkauan kamera.

## 15. Apa yang terjadi saat gangguan?

**55 detik**

Kita bandingkan dampak gangguan pada simulasi ini. Jika hanya internet putus, enam belas kamera tetap dapat direkam selama listrik, jaringan lokal, serat, dan NVR sehat. Akses dari luar bisa terganggu.

Jika serat antargedung putus, delapan kamera di Gedung B tidak sampai ke NVR di A. Delapan kamera A masih dapat direkam jika sistem lokalnya sehat. Dalam simulasi ini tidak ada rekaman cadangan di B.

Monitor mati tidak selalu menghentikan perekaman. Sebaliknya, hard disk yang gagal bisa menghentikan rekaman meski gambar langsung terlihat. Untuk memastikan, petugas harus mencoba memutar rekaman.

*Beri jeda pada setiap jenis gangguan.*

## 16. Perhitungan kapasitas penyimpanan

**65 detik**

Untuk memperkirakan penyimpanan, kita kalikan enam belas kamera dengan rata-rata dua megabit per detik. Totalnya tiga puluh dua megabit per detik. Karena satu byte terdiri dari delapan bit, hasilnya empat megabyte per detik.

Dalam satu hari ada delapan puluh enam ribu empat ratus detik. Jika dikalikan tujuh hari, kebutuhan video bersihnya sekitar dua koma empat dua terabyte. Ini memakai asumsi rekaman terus-menerus tanpa audio dan satu terabyte sama dengan seribu gigabyte. Kita tetap perlu ruang tambahan untuk overhead, audio, dan perubahan bitrate.

*Tunjuk setiap langkah perhitungan.*

## 17. Perbaikan gangguan tampilan dan sinyal

**65 detik**

Jika semua layar gelap, saya mulai dari listrik monitor dan perekam, lalu memeriksa input dan kabel HDMI. Jika hanya satu kamera hilang, saya periksa daya atau PoE, konektor, dan kabel kamera tersebut. Port yang diketahui berfungsi bisa dipakai untuk menguji.

Jika gambar buram atau putus-putus, periksa pencahayaan, fokus, kabel, dan konektor. Pada kamera IP, periksa juga jaringan serta daya PoE. Jika gambar langsung ada tetapi rekaman kosong, periksa kanal, tanggal dan jam, jadwal rekam, dan status hard disk. Terakhir, coba putar ulang.

*Ingatkan untuk mematikan daya sebelum memeriksa sambungan listrik dan melapor kepada petugas.*

## 18. Urutan pemeriksaan dan tindak lanjut

**45 detik**

Pertama, tentukan cakupannya. Apakah semua kanal hilang atau hanya satu? Periksa juga sumber input monitor dan waktu kejadian.

Kedua, telusuri daya, konektor, dan kabel. Pada kamera IP, periksa port jaringan dan PoE. Komponen yang diketahui berfungsi dapat dipakai untuk pengujian.

Terakhir, periksa jadwal dan status hard disk, lalu coba putar ulang. Catat kanal, waktu, gejala, dan hasil pemeriksaan untuk petugas. Matikan daya sebelum memeriksa sambungan listrik dan jangan membuka perangkat tanpa kewenangan.

*Tunjuk urutan dari atas ke bawah.*

## 19. Kesimpulan dan tanya jawab

**45 detik**

Kesimpulannya, petugas masih bisa memeriksa rekaman saat internet putus jika sistem lokal tetap merekam. Untuk memastikan hasilnya, kita perlu menelusuri jalur kamera sampai penyimpanan dan mencoba memutar ulang video.

Saat memilih sistem, saya akan melihat kondisi lokasi. Kabel koaksial yang masih bagus bisa dimanfaatkan untuk sistem analog. Jaringan antargedung yang sudah tersedia mendukung pilihan IP.

Terima kasih atas perhatiannya. Saya persilakan jika ada pertanyaan.

*Berhenti sejenak. Saat menjawab, gunakan daftar isi untuk kembali ke diagram yang relevan.*

## Latihan tanya jawab

### 1. Kalau tidak ada internet, mengapa namanya tetap IP Camera?

IP berarti *Internet Protocol*. Perangkat dapat menggunakannya di jaringan lokal. Kamera dan NVR yang saling terhubung di sekolah dapat bertukar data meskipun sekolah sedang tidak terhubung ke internet.

### 2. Apakah kamera analog juga bisa dilihat dari ponsel?

Bisa jika DVR mendukung akses jaringan dan layanan yang sesuai. Ponsel mengakses tayangan melalui perekam. Untuk akses dari luar, gunakan jalur aman dan akun yang diberi izin.

### 3. Kalau sudah memakai kabel UTP, apakah kameranya pasti IP?

Belum tentu. Sepasang balun dapat membawa video analog melalui UTP. Periksa apakah ujung jalurnya masuk ke input BNC DVR melalui balun atau berkomunikasi melalui jaringan Ethernet.

### 4. Apakah setiap IP Camera mendukung PoE?

Tidak semua. Periksa spesifikasi kamera dan perangkat pemberi daya. Beberapa kamera IP membutuhkan adaptor tersendiri. Sebaliknya, beberapa NVR sudah menyediakan port PoE bawaan.

### 5. Apakah CCTV analog selalu lebih buram?

Tidak. Ada kamera analog HD. Hasil gambar dipengaruhi lensa, posisi kamera, pencahayaan, resolusi, dan pengaturan perekaman. Untuk parkiran, saya akan menguji apakah detail yang dibutuhkan terlihat saat kendaraan bergerak.

### 6. Mengapa kapasitas serat untuk video dari B dihitung 16 Mb/s, sedangkan NVR menerima 32 Mb/s?

Hanya delapan kamera di B yang perlu melintasi serat menuju A. Delapan kamera lainnya berada di A bersama NVR. Dengan asumsi 2 Mb/s per kamera, masing-masing kelompok menyumbang 16 Mb/s. Itu rata-rata video untuk perekaman. Kapasitas sambungan perlu menampung lonjakan dan trafik lain.

### 7. Berapa ruang simpan untuk tujuh hari?

Dengan asumsi simulasi, 32 Mb/s dibagi delapan menghasilkan 4 MB/s. Dalam sehari hasilnya sekitar 345,6 GB. Untuk tujuh hari sekitar 2,42 TB data video. Saya masih perlu menyediakan ruang cadangan dan memeriksa kapasitas efektif disk.

### 8. Apakah switch dengan delapan port PoE pasti cukup untuk delapan kamera?

Cek juga daya per port, total anggaran daya, serta port tambahan untuk sambungan ke switch lain dan NVR. Jika tiap kamera memerlukan alokasi 8 W di sisi switch, delapan kamera membutuhkan 64 W. Dalam latihan ini saya menambahkan cadangan 25% sehingga targetnya 80 W per switch.

### 9. Apa bedanya VLAN dan VPN?

VLAN memisahkan segmen jaringan, misalnya perangkat siswa dan kamera. Aturan akses menentukan siapa yang boleh melintasi segmen. VPN menyediakan jalur privat bagi pengguna yang diizinkan mengakses jaringan dari luar.

### 10. Bagaimana agar rekaman Gedung B tetap tersedia saat serat putus?

Kita bisa mempertimbangkan kamera yang merekam ke kartu memori atau perekam lokal di B. Daya harus tetap tersedia. Jika ingin rekaman otomatis disalin kembali ke pusat, cek dukungan kamera dan perangkat lunaknya, lalu uji proses pemulihan.

### 11. Apa yang diperiksa jika tayangan langsung ada tetapi rekaman kemarin kosong?

Saya akan memastikan kanal, tanggal, zona waktu, dan jamnya benar. Setelah itu saya memeriksa jadwal rekam, pengaturan deteksi gerak, status hard disk, serta apakah rekaman lama sudah tertimpa.

### 12. Siapa yang boleh melihat atau menyalin rekaman?

Petugas yang mendapat wewenang sesuai kebijakan sekolah. Jika ada laporan, petugas mengambil cuplikan yang relevan, mencatat siapa yang menerimanya, dan menjaga agar rekaman tidak tersebar.

## Latihan terakhir sebelum tampil

- [ ] Jelaskan kedua topologi tanpa melihat naskah. Tunjuk arah daya dan video secara terpisah.
- [ ] Latih perbedaan internet putus, serat putus, dan monitor mati.
- [ ] Ucapkan “megabit per detik” untuk Mb/s dan “megabyte per detik” untuk MB/s.
- [ ] Coba satu putaran dengan pengatur waktu. Jika melebihi durasi, simpan perhitungan kapasitas untuk tanya jawab.
- [ ] Coba membuka slide 07, 08, dan 11 secara langsung untuk menjawab pertanyaan.
