// Poin singkat sengaja ditulis terpisah dari teks yang diucapkan.
export const pocketNotes=[
  ['Sapa audiens. Perkenalkan diri sebagai Nanda dari SMK Negeri 1 Tulung.',
   'Topik hari ini adalah CCTV analog dan kamera IP.',
   'Ikuti gambar dari kamera parkiran sampai petugas memutar rekamannya.'],
  ['CCTV berarti Closed-Circuit Television. Akses tayangan dibatasi.',
   'Langsung untuk melihat siapa yang masuk sekarang.',
   'Putar ulang untuk memeriksa kejadian tadi pagi.'],
  ['09.30 internet putus. 09.50 motor tersenggol. 10.15 petugas menerima laporan.',
   'Tanya audiens apakah kejadian masih bisa dilihat. Tunggu satu jawaban.',
   'Manfaatnya mencakup pengawasan gerbang, penelusuran insiden, dan keselamatan praktik.'],
  ['Lensa dan sensor menangkap gambar. Kamera mengirim video ke perekam.',
   'Bedakan cabang monitor untuk tayangan langsung dan HDD untuk menyimpan video.',
   'Gambar langsung bisa muncul saat HDD rusak. Uji juga putar ulang.'],
  ['Kompresi mengurangi jumlah data video yang disimpan.',
   'Analog mengirim sinyal ke DVR. DVR mengubah dan mengompresi video.',
   'Kamera IP mengompresi video lebih dulu. NVR menerima dan menyimpannya.'],
  ['BNC dan kabel koaksial membawa video analog. Jack DC memasok daya, misalnya 12 V DC.',
   'RJ45 dan kabel jaringan membawa data. PoE menambahkan daya pada kabel yang sama.',
   'UTP juga bisa membawa video analog dengan balun. Periksa spesifikasi.'],
  ['Dua kamera memakai dua input BNC berbeda pada satu DVR.',
   'DVR merekam ke HDD dan menampilkan video lewat HDMI.',
   'Satu kabel video lepas, satu kanal hilang. Catu daya bersama mati, keduanya bisa mati.'],
  ['Daya dari switch PoE menuju kamera. Video kembali lewat switch ke NVR.',
   'Internet putus saja tidak menghentikan perekaman lokal yang sehat.',
   'VLAN memisahkan segmen jaringan. VPN memberi jalur privat untuk akses dari luar.'],
  ['Gunakan contoh menambah satu kamera.',
   'Analog memerlukan jalur kabel dan input DVR yang tersedia.',
   'IP memerlukan port, daya PoE, kapasitas jaringan, dan kanal NVR yang cukup.'],
  ['Analog bisa memakai koaksial lama yang layak. Setiap kamera butuh jalur sendiri.',
   'IP bisa berbagi satu jalur antargedung. Satu sambungan putus bisa berdampak pada banyak kamera.'],
  ['Di A, 4 kamera di koridor dan 4 di pintu ruang praktik. Di B, 2 di gerbang dan 6 di parkiran. NVR di A.',
   'Pada 2 Mb/s per kamera, serat membawa 16 Mb/s dari B. NVR menerima 32 Mb/s. Tujuh hari ≈ 2,42 TB.',
   'Internet putus, 16 kanal tetap tersambung. Serat putus, hanya 8 kamera A sampai ke NVR. Periksa parkiran pukul 09.50.'],
  ['16 kamera × 2 Mb/s = 32 Mb/s total.', '32 ÷ 8 = 4 MB/s. Tujuh hari ≈ 2,42 TB video bersih.', 'Asumsi rekam terus-menerus tanpa audio. Sediakan ruang tambahan.'],
  ['Semua gelap: periksa daya, monitor, input dan HDMI.', 'Satu kamera hilang: periksa daya atau PoE, kabel, konektor dan port.', 'Buram: periksa fokus, pencahayaan dan jalur. Rekaman kosong: periksa waktu, jadwal, HDD dan putar ulang.'],
  ['Kejadian pukul 09.50 bisa diperiksa jika sistem lokal tetap merekam.',
   'Koaksial layak mendukung analog. Jaringan antargedung mendukung IP.',
   'Ucapkan terima kasih dan persilakan audiens bertanya.']
];
export const pptxNotes=[
  ...pocketNotes.slice(0,2),
  ['Tayangan langsung menunjukkan kondisi sekarang.', 'Rekaman dipilih berdasarkan kanal, tanggal, dan waktu.', 'Putar ulang untuk memastikan rekaman tersimpan. Batasi akses.'],
  ...pocketNotes.slice(2,6),
  ['Analog menggunakan BNC dan koaksial ke DVR, dengan daya sesuai perangkat.', 'IP menggunakan RJ45 dan Ethernet, dengan PoE bila didukung.', 'UTP juga bisa membawa video analog melalui balun. Periksa spesifikasi.'],
  ...pocketNotes.slice(6,9),
  ['Analog memerlukan input dan format DVR yang cocok.', 'IP memerlukan kanal dan kapasitas NVR, port, serta daya PoE.', 'Analog juga bisa HD. Uji hasil siang dan malam.'],
  ...pocketNotes.slice(9,11),
  ['Internet putus: 16 kamera tetap dapat direkam jika sistem lokal sehat.', 'Serat putus: delapan kamera B tidak sampai ke NVR di A.', 'Monitor mati bisa tetap merekam. HDD gagal bisa membuat rekaman hilang.'],
  ...pocketNotes.slice(11,13),
  ['Tentukan apakah semua kanal atau satu kamera terdampak.', 'Periksa daya, konektor, kabel, port jaringan, dan PoE.', 'Periksa jadwal serta HDD, uji putar ulang, dan catat hasil untuk petugas.'],
  ...pocketNotes.slice(13)
];
export function parseNotes(md, points=pocketNotes){

  const text=md.replace(/\r/g,'');
  const [script,quiz]=text.split('## Latihan tanya jawab');
  const slides=script.split(/^## (?=\d{2}\.)/m).slice(1).map((chunk,i)=>{
    const [heading,timing,...paras]=chunk.trim().split(/\n{2,}/);
    const [,n,title]=heading.match(/^(\d{2})\. (.+)$/);
    const [,seconds]=timing.match(/^\*\*(\d+) detik/);
    if(+n!==i+1||!seconds||!paras.length||!points[i]) throw new Error('Cek bagian '+heading);
    const lines=paras.filter(p=>p!=='---').flatMap(p=>{
      const cue=p.startsWith('*')&&p.endsWith('*');
      const plain=p.replaceAll('*','');
      if(cue)return [{cue,text:plain}];
      // Pisah hanya pada akhir kalimat. Pertahankan waktu seperti 09.50.
      const sentences=plain.split(/(?<=[.?!])\s+(?=[A-Z])/);
      const result=[];
      for(const sentence of sentences){
        const prev=result.at(-1);
        if(prev&&prev.text.length+sentence.length<113)prev.text+=' '+sentence;
        else result.push({text:sentence});
      }
      return result;
    });
    return {title,seconds:+seconds,lines,points:points[i]};
  });
  const questions=quiz.split('## Latihan terakhir')[0].split(/^### \d+\. /m).slice(1).map(item=>{
    const [question,answer]=item.trim().split('\n\n');return {question,answer:answer.replaceAll('*','')};
  });
  if(slides.length!==points.length||questions.length!==12)throw new Error('Periksa isi dan durasi catatan presenter.');
  return {slides,questions};
}
