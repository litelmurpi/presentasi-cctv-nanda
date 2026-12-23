// Each network diagram has a fixed geometry. Only the selected path changes.
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
export function devices(){
  return `<svg class="symbols" xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true"><defs>
  <linearGradient id="bezel" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="#506072"/><stop offset="1" stop-color="#1a2230"/></linearGradient>
  <linearGradient id="machine" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="#445260"/><stop offset=".43" stop-color="#273445"/><stop offset="1" stop-color="#111a27"/></linearGradient>
  <linearGradient id="alu"><stop stop-color="#bcc6d3"/><stop offset=".4" stop-color="#f2f5f8"/><stop offset="1" stop-color="#9faebf"/></linearGradient>
  <linearGradient id="screen" x2="1" y2="1"><stop stop-color="#203a54"/><stop offset="1" stop-color="#0e131b"/></linearGradient>
  <radialGradient id="platter"><stop stop-color="#a7b2be"/><stop offset=".65" stop-color="#e5edf1"/><stop offset="1" stop-color="#91a1b1"/></radialGradient>
  <marker id="arrowRed" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8Z" fill="#b81e1e"/></marker>
  <marker id="arrowGray" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8Z" fill="#91a0b1"/></marker>
  <symbol id="cam" viewBox="0 0 150 112"><image href="assets/3d/kamera.webp" x="17" width="116" height="112"/></symbol>
  <symbol id="box" viewBox="0 0 150 112">
    <path fill="url(#bezel)" d="M3 51 26 26H127L147 51Z"/>
    <path fill="#384554" d="M3 52H147V80H3Z"/>
    <rect x="3" y="51" width="144" height="31" rx="3" fill="url(#machine)"/>
    <path stroke="#566271" d="M5 53H145"/>
    <path fill="#161e27" d="M13 81h20v4H13zm104 0h20v4h-20z"/>
  </symbol>
  <symbol id="recorder" viewBox="0 0 150 112">
    <use href="#box" width="150" height="112"/>
    ${seq(14,i=>`<path d="M${16+3*i} 60v13" stroke="#0e1721" stroke-width="1.6"/>`)}
    <rect x="74" y="64" width="23" height="4" rx="1" fill="#101823"/>
    <path stroke="#b8c0c8" stroke-width="1.5" d="M76 66h19"/>
    <circle cx="113" cy="66" r="2" fill="#ec4144"/><circle cx="120" cy="66" r="2" fill="#79f4d2"/>
    <circle cx="134" cy="66" r="6" stroke="#97a3b6" fill="#27313d"/>
    <path d="M16 36h16m-18 3h16m-19 3h16" stroke="#202b35" stroke-width="1.2"/>
  </symbol>
  <symbol id="switch" viewBox="0 0 150 112">
    <use href="#box" width="150" height="112"/>
    ${seq(8,i=>`<g transform="translate(${10+15*i} 59)"><rect width="13" height="14" fill="#c0c7ce" rx="1"/><path d="M1.5 2h10v7h-3v2h-4V9h-3Z" fill="#17202c"/><rect x="2" y="12" width="3" height="1" fill="#58dba5"/></g>`)}
    <circle cx="138" cy="66" r="2.4" fill="#8dfecf"/>
  </symbol>
  <symbol id="monitor" viewBox="0 0 150 112">
    <path fill="url(#alu)" d="M66 78h18l3 21 19 4v4H44v-4l19-4Z"/>
    <rect x="2" y="4" width="146" height="87" rx="5" fill="url(#machine)"/>
    <image href="assets/images/parkiran.webp" x="7" y="9" width="136" height="75" preserveAspectRatio="xMidYMid slice"/>
    <circle cx="138" cy="87" r="1.4" fill="#91e8c5"/>
  </symbol>
  <symbol id="hdd" viewBox="0 0 150 112">
    <rect x="32" y="3" width="86" height="107" rx="8" fill="#263141"/><rect x="36" y="5" width="78" height="100" rx="6" fill="url(#alu)"/>
    <circle cx="75" cy="45" r="36" fill="#223144"/><circle cx="75" cy="45" r="32" fill="url(#platter)"/>
    <path fill="#fff" opacity=".72" d="m75 45 26-17-11-11ZM75 45 48 58l10 13Z"/>
    <circle cx="75" cy="45" r="10" fill="#718293"/><circle cx="75" cy="45" r="5" fill="#202731"/>
    <path d="M92 92 68 64l33 20Z" fill="#596776"/><circle cx="98" cy="86" r="10" fill="url(#bezel)"/>
    <path stroke="#374454" stroke-width="3" d="M42 94h26m-26 5h26"/>
  </symbol>
  <symbol id="psu" viewBox="0 0 150 112">
    <path d="M100 53h20q11 0 11 11v13q0 12-12 12H27q-9 0-9-7t9-7h25" fill="none" stroke="#263545" stroke-width="4"/>
    <path stroke="#9da9b9" stroke-width="5" d="M12 37h26M12 56h26"/>
    <rect x="34" y="17" width="74" height="55" rx="8" fill="url(#machine)"/>
    <path fill="white" d="m77 25-18 23h10l-2 15 16-23H73Z"/>
  </symbol>
  <symbol id="net" viewBox="0 0 150 112">
    <path d="M27 70 18 11m105 59 9-59" stroke="#485465" stroke-linecap="round" stroke-width="6"/>
    <path fill="url(#alu)" d="M7 65 23 42h104l16 23Z"/>
    <rect x="7" y="64" width="136" height="23" rx="4" fill="url(#bezel)"/>
    ${seq(6,i=>`<circle cx="${23+i*9}" cy="75" r="2" fill="#a7ead8"/>`)}
  </symbol>
  </defs></svg>`;
}
export const symbol=(id)=>`<svg class="device" viewBox="0 0 150 112" aria-hidden="true"><use href="#${id}" width="150" height="112"/></svg>`;
function node(type,x,y,label,w=140){
  const h=w*112/150;
  return `<g transform="translate(${x} ${y})"><use href="#${type}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}"/><text class="device-label" y="${h/2+(type==='recorder'||type==='switch'?6:20)}">${label}</text></g>`
}
const path=(steps,d,extra='')=>`<path data-path="${steps}" d="${d}" class="wire ${extra}"/><path data-path="${steps}" d="${d}" class="impulse"/>`;
const label=(x,y,string)=>`<text class="wire-label" x="${x}" y="${y}">${string}</text>`;
const diagram=(inner,alt)=>`<svg class="schematic" viewBox="0 0 800 436" role="img" aria-label="${alt}">${inner}</svg>`;

export const concept=diagram([
  path('0 1','M150 207 H304'),label(227,184,"Video"),
  path('1','M462 194 H529 Q544 194 544 179 V96 Q544 81 559 81 H634'),
  path('2','M462 225 H526 Q544 225 544 243 V321 Q544 336 559 336 H637'),
  path('3','M649 369 H518 Q501 369 501 352 V261 Q501 247 488 247 H461'),
  path('3','M447 166 H487 Q501 166 501 152 V64 Q501 44 521 44 H634'),
  node('cam',79,207,'Kamera',172),node('recorder',383,207,'Perekam',159),
  node('monitor',713,81,'Monitor',145),node('hdd',713,336,'Hard disk',128),
  label(363,47,"Putar ulang"),label(400,372,"Baca"),label(600,306,"Tulis"),
].join(''),"Video dari kamera masuk ke perekam. Monitor menampilkan video langsung atau rekaman yang dibaca dari hard disk.");

export const analog=diagram([
  path("0","M91 183 V91 Q91 77 106 77 H167"),
  path("0","M91 289 V315 Q91 334 110 334 H167"),
  path("1","M301 75 H360 Q377 75 377 92 V174 Q377 193 396 193 H433"),
  path("1","M301 335 H360 Q377 335 377 318 V244 Q377 225 396 225 H433"),
  path("2","M588 193 H611 Q625 193 625 179 V95 Q625 80 640 80 H655"),
  path("2","M588 227 H610 Q625 227 625 242 V320 Q625 335 640 335 H668"),
  path("3","M559 246 V327 Q559 343 543 343 H507","optional"),
  node('psu',91,211,'Catu daya',129),node('cam',232,75,'Kamera 1'),node('cam',232,334,'Kamera 2'),
  node('recorder',511,207,'DVR',150),node('monitor',724,80,'Monitor',126),node('hdd',724,335,'HDD',115),
  node("net",451,343,"Router",96),
  label(44,145,'12 V DC'),label(338,53,'BNC 1'),label(336,314,'BNC 2'),label(599,59,'HDMI'),label(530,324,'LAN'),
].join(''),"Satu catu daya memasok dua kamera. Setiap kamera terhubung ke input BNC terpisah pada DVR. DVR merekam ke HDD, menampilkan video di monitor, dan dapat terhubung ke router.");

export const ip=diagram([
  path("1","M140 71 H262 Q284 71 284 94 V163"),
  path("1","M140 331 H262 Q284 331 284 313 V283"),
  path("0","M251 172 V114 Q251 101 237 101 H140"),
  path("0","M251 282 V286 Q251 300 237 300 H140"),
  path("1","M364 205 H450"),
  path("2","M597 194 H613 Q628 194 628 179 V94 Q628 81 641 81 H658"),
  path("2","M597 225 H613 Q628 225 628 242 V317 Q628 333 641 333 H667"),
  path("3","M351 167 V93 Q351 78 366 78 H413","optional"),
  node('cam',79,79,'Kamera 1'),node('cam',79,326,'Kamera 2'),node('switch',290,207,'Switch PoE',146),
  node('recorder',526,207,'NVR',142),node('monitor',725,81,'Monitor',128),node('hdd',725,333,'HDD',115),node("net",477,79,"Router",110),
  label(194,51,"Video"),label(177,279,"Daya"),label(408,181,'LAN'),label(594,59,'HDMI')
].join(''),"Switch PoE memberikan daya ke dua kamera melalui kabel yang juga membawa data video menuju NVR. NVR menyimpan video ke HDD dan memberi keluaran HDMI ke monitor.");

