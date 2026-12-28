import { devices, symbol, concept, analog, ip } from './diagrams.js';

const ico={
  contents:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  expand:'<path d="M3 9V4q0-1 1-1h5m6 0h5q1 0 1 1v5m0 6v5q0 1-1 1h-5m-6 0H4q-1 0-1-1v-5"/>',
  shrink:'<path d="M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6"/>',
  left:'<path d="M20 12H4m7-7-7 7 7 7"/>', right:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  back:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
  play:'<path d="m6 4 13 8-13 8Z" fill="currentColor"/>',pause:'<path d="M8 4v16M16 4v16" stroke-width="4"/>',
  power:'<path d="m14 2-11 12h8l-1 8 11-13h-8Z"/>', focus:'<circle cx="12" cy="12" r="8"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',
  save:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>'
};
const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" class="icon i-${name}">${ico[name]}</svg>`;
const num=n=>String(n).padStart(2,'0');
const logos=`<div class="logos"><img width="1600" height="1582" src="assets/logos/smk.jpeg" alt="SMK Negeri 1 Tulung"><span></span><img width="2048" height="752" src="assets/logos/rasi.webp" alt="Rasi Bintang, Internet Service Provider"></div>`;
const frame=`<div class="finder" aria-hidden="true"><i></i><i></i><i></i><i></i></div>`;
const heading=(title)=>`<h2>${title}</h2>`;
const camera=(cls="")=>`<img class="${cls}" src="assets/3d/kamera.webp" alt="Kamera CCTV tipe bullet" width="1254" height="1254" fetchpriority="high">`;
const screen=(replay=false)=>`<figure class="footage ${replay?"replay":""}">
  <img width="1672" height="941" alt="Ilustrasi kamera pengawas di area parkiran sepeda motor sekolah" src="assets/images/parkiran.webp">
  ${frame}<figcaption><span class="record"><i></i>CAM 01</span><span>SIMULASI</span></figcaption>
  <div class="video-time"><span>${replay?'PUTAR ULANG':'LANGSUNG'}</span><time>${replay?'09:50:00':'10:15:00'}</time></div>
  </figure>`;
const tabset=(group,labels,active=0)=>`<div role="group" aria-label="${group}" class="tabs">${labels.map((l,i)=>`<button type="button" data-tab="${i}" aria-pressed="${i===active}">${l}</button>`).join("")}</div>`;
const list=(pairs)=>`<dl>${pairs.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
const diagramSlide=(title,diagram,parts,subtitle)=>`<div class="technical">
  ${heading(title)}
  <div class="tech-grid">
    <div class="path-list" role="group" aria-label="Sorot jalur diagram">
    ${parts.map(([name,info],i)=>`<button data-step="${i}" aria-pressed="${i===0}"><span class="mono">${num(i+1)}</span><span><strong>${name}</strong><span>${info}</span></span>${icon("chevron")}</button>`).join("")}
    </div><div class="figure">${diagram}<div class="diagram-note"><button data-show-all aria-pressed="false">${icon('focus')}<span>Semua jalur</span></button><p>${subtitle}</p></div></div>
  </div></div>`;
const twoSystems=`<div class="compression">
  ${heading('Di mana video dikompresi?')}
  <div class="pair">
    ${['CCTV analog','IP Camera'].map((title,i)=>`<article>
      <h3>${title}</h3>
      <div class="signal ${i?'ip-signal':''}"><div>${camera()}<b>Kamera</b></div>
      <span class="waves"><svg viewBox="0 0 220 52" aria-hidden="true"><path d="${i?'M2 42H22V9H47V42H86V9H102V42H118V9H157V42H182V9H206V42H218':'M2 26q13-40 27 0t27 0t27 0t27 0t27 0t27 0t27 0t27 0'}" /></svg><small>${i?'Data digital':'Sinyal analog'}</small></span>
      <div>${symbol('recorder')}<b>${i?'NVR':'DVR'}</b></div></div>
      <p>${i?'<strong>Kamera IP</strong> mengompresi video sebelum mengirimkannya melalui jaringan. NVR menyimpan hasilnya.':'<strong>DVR</strong> menerima sinyal analog dari kamera, mengubahnya menjadi data digital, lalu mengompresinya.'}</p>
      <div class="notation">${i?'NVR · Network Video Recorder':'DVR · Digital Video Recorder'}</div></article>`).join('')}
  </div></div>`;
const rows=[
  ['Video dari kamera','Sinyal analog','Data digital terkompresi','Pada sistem analog, DVR mengompresi video. Pada sistem IP, kamera yang melakukannya.'],
  ['Jalur video','Koaksial ke DVR','Ethernet melalui switch','Kabel UTP juga bisa membawa video analog jika menggunakan sepasang balun.'],
  ['Daya kamera','Adaptor terpisah','PoE melalui Ethernet','Kedua contoh ini bergantung pada dukungan perangkat. Beberapa kamera IP memakai adaptor.'],
  ['Perekam','DVR','NVR','Periksa format video, jumlah kanal, dan kemampuan perekam sebelum menambah kamera.'],
  ['Penambahan kamera','Jalur kabel dan input DVR','Port, daya PoE, jaringan dan NVR','Port switch yang kosong belum menjamin daya dan kapasitas rekam masih cukup.']
];
const table=`<div class="comparison">${heading('Perbandingan teknis')}
  <table><thead><tr><th scope="col">Aspek</th><th scope="col">CCTV analog</th><th scope="col">IP Camera</th></tr></thead><tbody>
  ${rows.map(([k,a,b,n],i)=>`<tr><th scope="row"><button aria-pressed="${i===0}" data-info="${n}">${k}${icon("chevron")}</button></th><td>${a}</td><td>${b}</td></tr>`).join("")}</tbody></table>
  <p class="row-note" aria-live="polite">${rows[0][3]}</p></div>`;
const hotspots=[
  ['Lensa','Memusatkan cahaya ke sensor untuk membentuk gambar.'],
  ['Rumah kamera','Melindungi sensor dan komponen elektronik di dalam kamera.'],
  ['Dudukan','Mengatur arah kamera agar area yang ingin dipantau masuk dalam gambar.']
];
const slides=[
  ['CCTV Analog dan IP Camera','cover',`<div class="opener">
      <div class="headline"><h1>CCTV Analog<br><em>dan IP Camera</em></h1>
        <p>Bagaimana kamera merekam<br>kejadian di sekolah?</p>
        <div class="presenter"><span></span><strong>Wisnu Hananda Wibowo &amp; Akhdan Ziyad Dapa Ul Hag</strong><i></i>SMK Negeri 1 Tulung</div>
      </div>
      <div class="product">
        ${frame}<span class="record"><i></i>CAM 01</span>
        <div class="hero-img">${camera()}
        ${hotspots.map(([name,info],i)=>`<button class="hotspot spot-${i}" aria-expanded="false" aria-label="Detail ${name.toLowerCase()}" data-title="${name}" data-tip="${info}">${icon("plus")}</button>`).join('')}</div>
        <div class="tip" hidden role="status"><strong></strong><span></span></div>
      </div>
  </div>`],
  ['Apa itu CCTV?','what',`<div class="story">
    <div>${heading('Apa itu <em>CCTV?</em>')}<h3>Closed-Circuit Television</h3>
      <p>CCTV adalah sistem pengawasan video yang hanya dapat diakses oleh pihak yang diberi izin.</p>
      ${list([['Tayangan langsung','Melihat kondisi saat ini.'],['Rekaman','Memeriksa kejadian yang sudah berlalu.']])}
    </div>
    <div class="viewer">${screen()}${tabset('Pilih tayangan',['Langsung','Putar ulang'])}</div>
    </div>`],
  ['Mengapa sekolah membutuhkan CCTV?','why',`<div class="why-school">
    <div class="case-intro">${heading('Mengapa sekolah<br>membutuhkan CCTV?')}
    <p aria-live="polite">Petugas ingin memeriksa laporan di parkiran. <strong>Apakah kejadian ini masih bisa dilihat?</strong></p></div>
    <div class="timeline" aria-label="Simulasi urutan kejadian">
    ${[['09.30','Internet sekolah putus'],['09.50','Sebuah motor tersenggol'],['10.15','Petugas menerima laporan']].map(([time,description],i)=>`<button aria-pressed="${i===1}" class="${i===1?'moment':''}"><time>${time}</time><i></i><span>${description}</span></button>`).join('')}</div>
    <div class="uses">${list([['Gerbang','Memantau arus kendaraan.'],['Parkiran','Menelusuri urutan kejadian.'],['Ruang praktik','Meninjau keselamatan kerja.']])}</div>
    </div>`],
  ['Bagaimana CCTV bekerja?','tech',diagramSlide('Bagaimana CCTV bekerja?',concept,[
    ['Tangkap','Lensa dan sensor kamera membentuk gambar.'],['Kirim','Video sampai ke perekam dan bisa ditampilkan langsung.'],['Simpan','Perekam menulis video ke hard disk.'],['Putar ulang','Petugas memilih kamera dan waktu kejadian.']
  ],'Gambar di monitor belum menjamin rekaman tersimpan.')],
  ['Di mana video dikompresi?','encoding',twoSystems],
  ['Kabel dan konektor','hardware',`<div class="cables">
    <div class="cable-top">${heading('Kabel dan konektor')}${tabset('Sudut pandang konektor',['Depan','Samping'])}</div>
    <div class="models" data-side="false" role="img" aria-label="Konektor BNC, jack DC dan RJ45 dari depan">
      <img src="assets/3d/depan.png" class="front" width="1800" height="482" alt="">
      <img src="assets/3d/samping.png" class="side" width="1800" height="482" alt="">
      <canvas aria-hidden="true"></canvas><span class="loading">Menyiapkan model 3D…</span>
    </div>
    <div class="connector-copy">${list([['BNC','Membawa sinyal video analog melalui kabel koaksial RG59.'],['Jack DC','Memasok daya sesuai spesifikasi kamera, misalnya 12 V DC.'],['RJ45','Menghubungkan kabel Cat5e atau Cat6. PoE membawa data dan daya sekaligus.']])}</div>
    <div class="cable-base"><span><b>PoE</b> · Power over Ethernet</span><button class="reset-angle">${icon('back')}Posisi awal</button></div>
  </div>`],
  ['Topologi analog dengan DVR','tech',diagramSlide('Topologi analog dengan DVR',analog,[
    ['Daya kamera','Catu daya memasok listrik ke setiap kamera.'],['Video analog','Dua kabel koaksial masuk ke dua input BNC pada DVR.'],['Rekam dan tampilkan','DVR menyimpan video di HDD dan mengirim gambar ke monitor.'],['Akses jaringan','Sambungan LAN ke router bersifat opsional untuk rekaman lokal.']
  ],'Setiap kamera memiliki jalur video sendiri menuju DVR.')],
  ['Topologi IP dengan switch PoE','tech',diagramSlide('Topologi IP dengan switch PoE',ip,[
    ['Daya lewat PoE','Switch mengirim daya ke kedua kamera.'],['Data video','Video melewati kabel yang sama menuju switch, lalu ke NVR.'],['Rekam dan tampilkan','NVR menyimpan rekaman ke HDD dan menampilkan video lewat HDMI.'],['Akses dari luar','VLAN memisahkan jaringan kamera. VPN memberi akses privat bagi petugas.']
  ],'Perekaman lokal bisa berjalan saat internet terputus.')],
  ['Perbandingan teknis','spec',table],
  ['Apa untung dan ruginya?','trade',`<div class="tradeoffs"><div class="trade-head">${heading('Apa untung dan ruginya?')}<button class="cut-link" aria-pressed="false">${icon('power')}<span>Putuskan satu jalur</span></button></div>
    <div class="pair">${['Analog','IP'].map((a,i)=>`<article><h3>${a}</h3>
    <div class="wiring"><div>${camera()}${camera()}</div>
    <svg viewBox="0 0 320 100" preserveAspectRatio="none" aria-hidden="true">${i?'<path d="M0 22 H52 Q64 22 64 34V66Q64 78 52 78H0 M64 50H320"/><rect x="60" y="39" width="37" height="21" rx="3"/>':'<path d="M0 22H130Q143 22 143 35 T157 44 H320 M0 78H151Q163 78 163 67T177 58H320"/>'}</svg>
    ${symbol(i?'switch':'recorder')}<span class="cable-cut">${icon('close')}</span></div>
    ${list(i?[['Kelebihan','Banyak kamera bisa berbagi jalur antargedung.'],['Kekurangan','Satu jalur putus bisa mengganggu banyak kamera.']]:[['Kelebihan','Kabel koaksial lama yang masih layak bisa dipakai lagi.'],['Kekurangan','Tiap kamera perlu jalur kabel dan input DVR sendiri.']])}</article>`).join('')}</div>
  </div>`],
  ['16 kamera di dua gedung','scenario',`<div class="school">
    <div class="school-head">${heading('16 kamera di dua gedung')}<p>Simulasi jaringan IP dengan satu switch PoE per gedung dan NVR pusat di Gedung A.</p></div>
    <div class="sim-grid"><div>
      <div class="map"><img src="assets/3d/lokasi.webp" width="1536" height="1024" alt="Gedung A di kiri dan area gerbang serta parkiran Gedung B di kanan">
        <svg viewBox="0 0 600 400" aria-hidden="true"><path class="under" d="M214 220 308 241 401 200"/><path class="optical" d="M214 220 308 241 401 200"/>
        <circle cx="214" cy="220" r="10"/><circle cx="401" cy="200" r="10"/><g class="cut"><circle cx="308" cy="241" r="16"/><path d="M301 234l14 14m-14 0 14-14"/></g></svg>
        <b class="building-a">A</b><b class="building-b">B</b></div>
      <div class="buildings"><p><b>A · 8 kamera</b>4 koridor, 4 pintu praktik</p><p><b>B · 8 kamera</b>2 gerbang, 6 parkiran</p></div></div>
      <div class="simulation">
        ${tabset("Simulasikan kondisi jaringan",["Normal","Internet putus","Serat putus"])}
        <div class="readings" aria-live="polite"><strong>16</strong><span>/ 16</span><p>kamera terhubung ke NVR</p></div>
        <p class="diagnosis">Semua kamera merekam. Video dari Gedung B melewati serat optik menuju Gedung A.</p>
        <p class="print-states">Internet putus · 16 kamera tetap terhubung lewat LAN.<br>Serat putus · Hanya 8 kamera Gedung A sampai ke NVR.</p>
        <button class="math-button" aria-haspopup="dialog">Lihat perhitungan kapasitas${icon('right')}</button>
      </div>
    </div>
    </div>`],
  ['Perhitungan kapasitas penyimpanan','capacity-slide',`<div class="extra-slide">
    ${heading('Berapa kapasitas penyimpanan?')}
    <p>Simulasi 16 kamera merekam terus-menerus selama 7 hari, tanpa audio.</p>
    <div class="calc-steps">
      <div><span>01 · BITRATE TOTAL</span><strong>16 × 2 Mb/s = 32 Mb/s</strong><p>Jumlah kamera × bitrate rata-rata per kamera.</p></div>
      <div><span>02 · DATA PER DETIK</span><strong>32 ÷ 8 = 4 MB/s</strong><p>Delapan bit setara satu byte.</p></div>
      <div><span>03 · TUJUH HARI</span><strong>4 × 86.400 × 7 ÷ 1.000.000 ≈ 2,42 TB</strong><p>Estimasi data video bersih, memakai 1 TB = 1.000 GB.</p></div>
    </div>
    <p class="extra-note">Sediakan ruang tambahan untuk overhead, audio, dan perubahan bitrate. Periksa kapasitas efektif HDD.</p>
  </div>`],
  ['Perbaikan gangguan tampilan dan sinyal','repair-slide',`<div class="extra-slide">
    ${heading('Saat gambar atau sinyal hilang')}
    <p>Kenali gejalanya, telusuri jalur, lalu uji kembali tayangan dan rekaman.</p>
    <div class="repair-grid">
      <div><b>01</b><strong>Semua layar gelap</strong><p>Periksa listrik monitor dan DVR/NVR, input HDMI, serta kabel monitor.</p></div>
      <div><b>02</b><strong>Satu kamera hilang</strong><p>Periksa daya atau PoE, konektor dan kabel kamera. Coba port yang diketahui berfungsi.</p></div>
      <div><b>03</b><strong>Gambar putus atau buram</strong><p>Periksa kabel, konektor, pencahayaan dan fokus. Pada IP, periksa jaringan dan daya PoE.</p></div>
      <div><b>04</b><strong>Gambar ada, rekaman kosong</strong><p>Periksa kanal, waktu, jadwal rekam, status HDD, lalu coba putar ulang.</p></div>
    </div>
    <p class="extra-note">Matikan daya sebelum memeriksa sambungan listrik. Catat hasil dan laporkan kerusakan kepada petugas.</p>
  </div>`],
  ['Kesimpulan dan tanya jawab','end',`<div class="story closing"><div>
    ${heading('Rekaman <em>09.50</em><br>masih bisa dilihat.')}
    <p>Selama jalur lokal dan perekam tetap berfungsi, putusnya internet saja tidak menghentikan rekaman di sekolah.</p>
    ${list([['Analog','Saat koaksial lama masih layak.'],['IP','Saat jaringan antargedung tersedia.']])}
    </div>
    <div>${screen(true)}<div class="scrub"><span>09.45</span><input type="range" aria-label="Waktu simulasi putar ulang" min="0" max="600" step="1" value="300"><span>09.55</span></div><h3>Ada pertanyaan?</h3></div></div>`]
];
const dialogs=`<dialog id="toc" aria-labelledby="toc-heading">
  <header><h2 id="toc-heading">Daftar isi</h2><button class="close" aria-label="Tutup daftar isi">${icon('close')}</button></header>
  <nav aria-label="Daftar slide">${slides.map(([title],i)=>`<button data-index="${i}"><span class="mono">${num(i+1)}</span>${title}${icon('chevron')}</button>`).join('')}</nav>
  <a href="presentasi_cctv.pdf" target="_blank" rel="noopener">${icon('expand')}Buka versi PDF</a>
  </dialog>
  <dialog id="capacity" aria-labelledby="cap-title">
    <header><h2 id="cap-title">Kapasitas rekaman</h2><button class="close" aria-label="Tutup perhitungan">${icon('close')}</button></header>
    <p>Simulasi 16 kamera merekam 24 jam sehari tanpa audio. Ubah asumsi untuk membandingkan kebutuhan penyimpanan.</p>
    <label>Laju video per kamera <output id="speed">2 Mb/s</output><input id="bitrate" type="range" min="1" max="8" value="2"></label>
    <label>Lama penyimpanan <output id="retention">7 hari</output><input id="days" type="range" min="1" max="30" value="7"></label>
    <dl><div><dt>Serat antargedung · 8 kamera</dt><dd id="fiber"></dd></div><div><dt>Data masuk NVR · 16 kamera</dt><dd id="nvr"></dd></div>
    <div><dt>Estimasi video bersih</dt><dd id="disk"></dd></div></dl>
    <small id="formula"></small><button id="reset-math">${icon('back')}Atur ulang</button>
  </dialog>`;
export function deck(){
  return `${devices()}<div id="shell">
    <header class="mast">${logos}<div class="actions"><button id="menu" aria-haspopup="dialog">${icon('contents')}<span>Daftar isi</span></button><span></span>
    <button id="full" aria-label="Layar penuh" title="Layar penuh (F)">${icon('expand')}${icon('shrink')}</button></div></header>
    <main id="deck" aria-label="Presentasi CCTV">
      ${slides.map(([title,style,html],i)=>`<section aria-label="Slide ${i+1} dari ${slides.length}. ${title}" class="slide ${style}" id="slide-${i+1}" ${i?'inert hidden':''}><div class="print-brand">${logos}<span>${num(i+1)} / ${slides.length}</span></div>${html}</section>`).join('')}
    </main>
    <footer>
      <div class="counter mono"><b>01</b><span>/</span>${slides.length}</div>
      <nav class="progress" aria-label="Pindah slide">${slides.map(([title],i)=>`<button data-index="${i}" aria-label="${num(i+1)}. ${title}" title="${title}"></button>`).join("")}</nav>
      <input class="compact-progress" type="range" min="1" max="${slides.length}" value="1" aria-label="Pilih nomor slide">
      <div class="arrows"><button id="prev" aria-label="Slide sebelumnya" disabled>${icon("left")}</button><button id="next" aria-label="Slide berikutnya">${icon("right")}${icon("back")}</button></div>
    </footer>
    </div>
    <div id="announce" class="sr" aria-live="polite"></div>${dialogs}`;
}
