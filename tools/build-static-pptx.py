"""Build the expanded static deck from the printed presentation and local assets.
Requires python-pptx, Pillow, and pdftoppm. Run after generating presentasi_cctv.pdf.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run
from PIL import Image, ImageDraw, ImageFont
from pptx import Presentation
from pptx.util import Inches

INK='#202b3c'; TEXT='#475671'; RED='#b81e1e'; MUTED='#f3f5f7'
REG='/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf'
BOLD='/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf'
def f(size,bold=False): return ImageFont.truetype(BOLD if bold else REG,size)
def wrap(d,txt,font,width):
    lines=[]; line=''
    for word in txt.split():
        trial=(line+' '+word).strip()
        if d.textlength(trial,font=font)>width and line:
            lines.append(line);line=word
        else:line=trial
    if line:lines.append(line)
    return lines

# Additional slides place the explanations previously revealed through interaction
# directly next to the relevant diagrams.
extras={
2:('Tayangan langsung dan rekaman','Dua fungsi yang saling melengkapi',
   [('LANGSUNG','Monitor menampilkan kondisi saat ini. Kamera dan jalur ke perekam harus aktif.'),
    ('REKAMAN','Video disimpan di HDD. Petugas memilih kanal, tanggal dan waktu untuk memutarnya kembali.'),
    ('CARA MEMASTIKAN','Coba putar cuplikan beberapa menit sebelumnya. Gambar langsung saja belum menjamin HDD merekam.')],
   'Akses dibatasi kepada petugas yang berwenang.'),
6:('Mengenali sambungan di lapangan','Periksa perangkat dan jalurnya, bukan hanya bentuk kameranya.',
   [('ANALOG','BNC dan koaksial membawa sinyal video ke input DVR. Kamera umumnya mendapat daya terpisah.'),
    ('IP CAMERA','RJ45 dan Ethernet menghubungkan kamera ke jaringan. PoE dapat membawa data dan daya pada satu kabel.'),
    ('PERIKSA KOMPATIBILITAS','UTP juga dapat membawa video analog dengan balun. Tidak semua kamera IP mendukung PoE.')],
   'Ikuti kabel hingga perekam dan cocokkan spesifikasi kedua perangkat.'),
9:('Membaca perbandingan teknis','Syarat praktis saat memasang atau menambah kamera.',
   [('ANALOG','Pastikan format dan resolusi kamera didukung DVR. Tiap kamera perlu jalur video dan input yang tersedia.'),
    ('IP CAMERA','Pastikan kanal dan kapasitas data masuk NVR cukup, selain port switch dan daya PoE yang tersedia.'),
    ('KUALITAS GAMBAR','Analog juga tersedia dalam resolusi HD. Hasil dipengaruhi lensa, jarak, pencahayaan dan gerakan.')],
   'Uji gambar pada kondisi siang dan malam sesuai detail yang ingin dilihat.'),
11:('Apa yang terjadi saat gangguan?','Simulasi 16 kamera, NVR di Gedung A, tanpa rekaman cadangan di B.',
   [('INTERNET PUTUS','16 kamera tetap dapat direkam jika listrik, LAN, serat dan NVR sehat. Akses dari luar bisa terganggu.'),
    ('SERAT ANTARGEDUNG PUTUS','Delapan kamera B tidak sampai ke NVR A. Delapan kamera A masih dapat direkam jika sistem lokal sehat.'),
    ('MONITOR ATAU HDD BERMASALAH','Monitor mati tidak selalu menghentikan rekaman. HDD gagal bisa menghentikan rekaman meski gambar langsung ada.')],
   'Pastikan hasilnya dengan memutar ulang rekaman pada waktu dan kanal yang tepat.'),
13:('Urutan pemeriksaan dan tindak lanjut','Mulai dari gejala yang terlihat, kemudian telusuri sumbernya.',
   [('01 · TENTUKAN CAKUPAN','Apakah semua kanal hilang atau hanya satu? Pastikan sumber input monitor dan waktu kejadian.'),
    ('02 · TELUSURI JALUR','Periksa daya, konektor dan kabel. Pada IP, periksa port jaringan dan PoE. Coba komponen yang diketahui berfungsi.'),
    ('03 · UJI HASIL','Periksa jadwal dan status HDD, lalu putar ulang. Catat kanal, waktu, gejala dan hasil untuk petugas.')],
   'Matikan daya sebelum memeriksa sambungan listrik. Jangan membuka perangkat tanpa kewenangan.'),
}
def make_extra(title,subtitle,cards,foot,number,total,logo_a,logo_b):
    im=Image.new('RGB',(1600,900),'white');d=ImageDraw.Draw(im)
    im.paste(logo_a,(90,42),logo_a);im.paste(logo_b,(198,52),logo_b)
    d.line((174,50,174,105),fill='#dfe3e9',width=2)
    d.text((1423,69),f'{number:02}  /  {total:02}',font=f(21),fill=INK)
    d.text((90,180),title,font=f(52,True),fill=INK)
    d.text((90,259),subtitle,font=f(24),fill=TEXT)
    for i,(label,body) in enumerate(cards):
        y=325+i*142
        d.rounded_rectangle((90,y,1510,y+125),radius=3,fill=MUTED)
        d.rectangle((90,y,97,y+125),fill=RED)
        d.text((120,y+16),label,font=f(20,True),fill=RED)
        lines=wrap(d,body,f(23),1320)
        for k,line in enumerate(lines):
            d.text((120,y+49+k*31),line,font=f(23),fill=INK)
        if len(lines)>2: raise ValueError('Text overflow: '+label)
    d.line((90,790,1510,790),fill='#dfe3e9',width=2)
    d.text((90,812),foot,font=f(21),fill=TEXT)
    return im

def load_logo(path,size):
    im=Image.open(path).convert('RGBA');im.thumbnail(size);return im

with TemporaryDirectory(prefix='cctv-static-') as folder:
    root=Path(folder)
    run(['pdftoppm','-png','-r','120','presentasi_cctv.pdf',str(root/'slide')],check=True)
    originals=sorted(root.glob('slide-*.png'))
    if len(originals)!=14: raise RuntimeError('Expected 14 PDF pages')
    logo_a=load_logo('assets/logos/smk.jpeg',(64,64))
    logo_b=load_logo('assets/logos/rasi.webp',(160,65))
    total=len(originals)+len(extras)
    ppt=Presentation();ppt.slide_width=Inches(13.333333);ppt.slide_height=Inches(7.5)
    count=0
    for original_index,file in enumerate(originals,1):
        count+=1
        im=Image.open(file).convert('RGB')
        # Replace the page indicator to reflect the expanded deck.
        d=ImageDraw.Draw(im);bg='#111a25' if original_index==14 else 'white'
        d.rectangle((1400,45,1540,110),fill=bg)
        d.text((1423,69),f'{count:02}  /  {total:02}',font=f(21),fill='white' if original_index==14 else INK)
        out=root/f'final-{count:02}.png';im.save(out)
        slide=ppt.slides.add_slide(ppt.slide_layouts[6])
        slide.shapes.add_picture(str(out),0,0,width=ppt.slide_width,height=ppt.slide_height)
        if original_index in extras:
            count+=1
            title,subtitle,cards,foot=extras[original_index]
            im=make_extra(title,subtitle,cards,foot,count,total,logo_a,logo_b)
            out=root/f'final-{count:02}.png';im.save(out)
            slide=ppt.slides.add_slide(ppt.slide_layouts[6])
            slide.shapes.add_picture(str(out),0,0,width=ppt.slide_width,height=ppt.slide_height)
            if original_index==11: im.save('.test-results/static-case.png')
    ppt.save('presentasi_cctv_statis.pptx')
    print(f'Wrote {count} slides.')
