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
   'IP bisa berbagi satu jalur antargedung. Satu sambungan putus bisa berdampak pada banyak kamera.',
   'XVR untuk migrasi bertahap. Periksa dukungan kanal analog dan IP secara bersamaan.'],
  ['Di A, 4 kamera di koridor dan 4 di pintu ruang praktik. Di B, 2 di gerbang dan 6 di parkiran. NVR di A.',
   'Pada 2 Mb/s per kamera, serat membawa 16 Mb/s dari B. NVR menerima 32 Mb/s. Tujuh hari ≈ 2,42 TB.',
   'Internet putus, 16 kanal tetap tersambung. Serat putus, hanya 8 kamera A sampai ke NVR. Periksa parkiran pukul 09.50.'],
  ['Kejadian pukul 09.50 bisa diperiksa jika sistem lokal tetap merekam.',
   'Koaksial layak mendukung analog. Jaringan antargedung mendukung IP. Hibrida untuk migrasi bertahap.',
   'Ucapkan terima kasih dan persilakan audiens bertanya.']
];
export function parseNotes(md){
  const text=md.replace(/\r/g,'');
  const [script,quiz]=text.split('## Latihan tanya jawab');
  const slides=script.split(/^## (?=\d{2}\.)/m).slice(1).map((chunk,i)=>{
    const [heading,timing,...paras]=chunk.trim().split(/\n{2,}/);
    const [,n,title]=heading.match(/^(\d{2})\. (.+)$/);
    const [,seconds]=timing.match(/^\*\*(\d+) detik/);
    if(+n!==i+1||!seconds||!paras.length||!pocketNotes[i]) throw new Error('Cek bagian '+heading);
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
    return {title,seconds:+seconds,lines,points:pocketNotes[i]};
  });
  const questions=quiz.split('## Latihan terakhir')[0].split(/^### \d+\. /m).slice(1).map(item=>{
    const [question,answer]=item.trim().split('\n\n');return {question,answer:answer.replaceAll('*','')};
  });
  if(slides.length!==12||questions.length!==12||slides.reduce((t,s)=>t+s.seconds,0)!==600)throw new Error('Periksa isi dan durasi catatan presenter.');
  return {slides,questions};
}
