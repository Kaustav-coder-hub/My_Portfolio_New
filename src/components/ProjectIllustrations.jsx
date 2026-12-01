import { useId } from 'react';

const accent = 'var(--accent)';
const paper = 'var(--secondary)';
const captions = {
  therealeye: ['Image inspection', 'Conceptual image classification · no detection result shown'],
  'agentic-hr': ['Document retrieval workspace', 'Document retrieval and structured action payloads · conceptual view'],
  veriframe: ['Provenance lineage', 'SHA-256 fingerprints and parent records · conceptual lineage'],
  dixy: ['Thread contention', 'Illustrative Java lock dependency · not a captured thread dump'],
  samudranet: ['Marine biodiversity atlas', 'Conceptual marine atlas · not recorded species locations'],
  trackbot: ['Embedded rover', 'Conceptual rover and sensing geometry · not a hardware specification'],
  'aerion-q': ['Quadcopter engineering study', 'Ongoing design concept · hardware and flight validation pending'],
};
function Label({ x, y, children, ...props }) {
  return <text x={x} y={y} {...props}>{children}</text>;
}
function Eye() {
  return <>
    <path d="M70 95V65H100M270 65H300V95M70 275V305H100M270 305H300V275" stroke={accent} strokeWidth="2" />
    <rect x="85" y="80" width="200" height="210" />
    <path d="M118 272Q120 232 157 226L160 209Q138 190 140 153Q140 112 185 110Q230 112 230 153Q232 190 210 209L213 226Q250 232 252 272M159 164h12m28 0h12m-28 8-4 22h11m-22 12q18 10 35 0" />
    {[125,165,205,245].map(y => <path key={y} d={`M85 ${y}H285`} opacity=".13" />)}
    <path d="M85 190H285" stroke={accent} strokeWidth="2" />
    <path d="M315 185h65" strokeDasharray="4 6" />
    {[0,1,2,3].map(i => <g key={i} transform={`translate(${390+i*21} ${105+i*13})`}><rect width="100" height="130" fill={paper} /><path d="M20 25h60m-60 20h60m-60 20h60m-60 20h60m-60 20h60" opacity=".2" /></g>)}
    <path d="M558 205h35v-60h45m-45 60v60h45" />
    <circle cx="647" cy="145" r="8" stroke={accent} /><circle cx="647" cy="265" r="8" />
    <Label x="85" y="340">RGB / 224 × 224</Label><Label x="400" y="315">RESNET18</Label><Label x="570" y="340">TWO CLASSES</Label>
  </>;
}
function Hr() {
  return <>
    {[0,1,2].map(i => <g key={i} transform={`translate(${70+i*16} ${80+i*16})`}><path d="M0 0h112l28 28v148H0Z" fill={paper} /><path d="M112 0v28h28M22 55h65m-65 22h95m-95 22h95m-95 22h56" opacity=".45" /></g>)}
    <path d="M255 190h50m75-95v-35h200v40m-200 185v35h200v-40" strokeDasharray="5 6" />
    <circle cx="365" cy="190" r="55" /><circle cx="365" cy="190" r="33" stroke={accent} />
    <path d="m389 215 27 27M350 184h30m-30 12h20" stroke={accent} />
    <rect x="475" y="100" width="175" height="105" rx="3" fill={paper} />
    <Label x="493" y="126">RETRIEVED CONTEXT</Label><path d="M493 145h136m-136 17h111m-111 17h125" opacity=".35" />
    <path d="M420 190h25v-38h30m-30 38v67h30" />
    <rect x="475" y="230" width="175" height="55" fill={paper} stroke={accent} />
    <Label x="493" y="263">{'{ ACTION PAYLOAD }'}</Label>
    <Label x="95" y="345">HR DOCUMENTS</Label><Label x="307" y="345">INTENT / SEARCH</Label><Label x="490" y="345">STRUCTURED RESPONSE</Label>
  </>;
}
function Provenance() {
  return <>
    <path d="M190 190h110v-90h110m-110 90v100h110" strokeWidth="2" />
    <circle cx="300" cy="190" r="6" fill={accent} stroke={accent} />
    <g transform="translate(65 105)"><rect width="125" height="160" fill={paper} /><path d="M18 115l29-40 24 23 21-36 18 53Z" /><circle cx="40" cy="45" r="12" /><path d="M18 137h89" stroke={accent} /></g>
    {[70,260].map((y,i) => <g key={y} transform={`translate(410 ${y})`}><rect width="115" height="80" fill={paper} /><path d={i ? 'M25 58l20-30 17 15 22-22 10 37Z' : 'M15 62l23-27 22 13 23-25 17 39Z'} /><path d="M115 40h35" /><rect x="150" y="-14" width="100" height="108" fill={paper} /><path d="M163 9h73m-73 17h54m-54 17h73" opacity=".4" /><path d="m175 65 10 10 24-24" stroke={accent} strokeWidth="2" /></g>)}
    <Label x="65" y="295">ORIGINAL ASSET</Label><Label x="325" y="185">PARENT</Label><Label x="325" y="204">LINKS</Label>
    <Label x="410" y="50">DERIVED ASSETS</Label><Label x="560" y="50">SHA-256</Label>
    <Label x="65" y="365">FINGERPRINT → LINEAGE → VERIFICATION</Label>
  </>;
}
function Threads() {
  return <>
    <Label x="70" y="65">JAVA / THREAD DEPENDENCIES</Label>
    <path d="M70 100h580M70 290h580" opacity=".25" />
    {[90,200,310,420,530,640].map(x => <path key={x} d={`M${x} 95v200`} opacity=".1" />)}
    <rect x="80" y="125" width="180" height="55" fill={paper} /><Label x="101" y="158">THREAD A</Label>
    <rect x="460" y="220" width="180" height="55" fill={paper} /><Label x="481" y="253">THREAD B</Label>
    <path d="M260 151h275v69M460 247H170v-67" stroke={accent} strokeWidth="2" />
    <path d="m528 208 7 12 7-12m-379-16 7-12 7 12" stroke={accent} />
    <g transform="translate(340 125)"><rect width="44" height="43" fill={paper} /><path d="M10 0v-12a12 12 0 0 1 24 0V0" /><circle cx="22" cy="20" r="3" fill={accent} /></g>
    <g transform="translate(340 225)"><rect width="44" height="43" fill={paper} /><path d="M10 0v-12a12 12 0 0 1 24 0V0" /><circle cx="22" cy="20" r="3" fill={accent} /></g>
    <Label x="280" y="107">LOCK 01 / HELD BY A</Label><Label x="280" y="304">LOCK 02 / HELD BY B</Label>
    <Label x="70" y="353">CIRCULAR WAIT</Label><path d="M220 347h300" strokeDasharray="3 6" /><Label x="540" y="353">DIAGNOSTICS</Label>
  </>;
}
function Marine() {
  return <>
    {[110,170,230,290].map(y => <path key={y} d={`M65 ${y}Q145 ${y-25} 225 ${y}T385 ${y}T545 ${y}T665 ${y}`} opacity=".16" />)}
    <path d="M70 65q75 40 130 12t90 22q-45 28-57 69t-60 52q-45 25-55 89L70 335" fill={paper} opacity=".8" />
    <path d="M95 65q75 40 130 12t90 22q-45 28-57 69t-60 52q-45 25-55 89" opacity=".35" />
    <g transform="translate(390 190)"><ellipse rx="143" ry="102" strokeDasharray="3 7" opacity=".3" /><path d="M-105 0Q-20-90 90-4l37-35v78L90 4Q-20 90-105 0Z" fill={paper} strokeWidth="2" /><path d="M-15-38 12-70 35-34m-50 72 30 24 20-30M55-25Q35 0 55 25" /><circle cx="70" cy="-9" r="4" fill={accent} stroke={accent} /><path d="M-70-17Q-30 0-70 17" opacity=".35" /></g>
    <path d="M430 265v49h150M260 152v-53h-55" stroke={accent} /><circle cx="430" cy="265" r="4" fill={accent} />
    <Label x="65" y="365">MARINE BIODIVERSITY</Label><Label x="460" y="340">SPECIES / HABITAT</Label>
    <path d="M615 65v50m-25-25h50" /><Label x="609" y="51">N</Label>
  </>;
}
function HardwareMaterials({ id }) {
  return <defs>
    <linearGradient id={`${id}-metal`} x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#e0e5e7"/><stop offset=".45" stopColor="#89969e"/><stop offset="1" stopColor="#48545e"/></linearGradient>
    <linearGradient id={`${id}-carbon`} x2=".4" y2="1"><stop stopColor="#535e68"/><stop offset=".5" stopColor="#29343e"/><stop offset="1" stopColor="#131c25"/></linearGradient>
    <radialGradient id={`${id}-rubber`} cx=".35" cy=".3"><stop stopColor="#50565b"/><stop offset=".65" stopColor="#252a30"/><stop offset="1" stopColor="#10151a"/></radialGradient>
    <radialGradient id={`${id}-lens`} cx=".35" cy=".3"><stop stopColor="#a6d9e0"/><stop offset=".3" stopColor="#345b6b"/><stop offset="1" stopColor="#09141c"/></radialGradient>
    <radialGradient id={`${id}-shadow`}><stop stopColor="#18232e" stopOpacity=".26"/><stop offset="1" stopColor="#18232e" stopOpacity="0"/></radialGradient>
  </defs>;
}
function Rover() {
  const id = useId();
  const material = name => `url(#${id}-${name})`;
  return <>
    <HardwareMaterials id={id}/>
    <ellipse cx="357" cy="316" rx="245" ry="50" fill={material('shadow')} stroke="none"/>
    <g stroke="#26323c" strokeWidth="1.5">
      {/* Four rubber wheels, with recessed hubs and molded tread. */}
      {[[310,192],[483,245],[231,266],[401,318]].map(([x,y]) => <g key={x} transform={`translate(${x} ${y}) rotate(-12)`}>
        <path d="M-15-35h24c29 0 29 70 0 70h-24Z" fill="#171e25"/>
        <ellipse rx="25" ry="36" fill={material('rubber')}/>
        {[-24,-12,0,12,24].map(v => <path key={v} d={`M-22 ${v}l8 3m31-3 6-3`} stroke="#697078" opacity=".55"/>)}
        <ellipse rx="12" ry="21" fill={material('metal')}/><ellipse rx="5" ry="9" fill="#313e49"/><circle r="3" fill="#c4cdd1"/>
      </g>)}
      <path d="M211 214 329 151 507 211 389 282Z" fill={material('metal')}/>
      <path d="M211 214v24l178 67v-23Z" fill="#596770"/><path d="M389 282v23l118-68v-26Z" fill="#34424d"/>
      <path d="m218 218 170 63 112-65" fill="none" stroke="#e0e6e8" opacity=".7"/>
      {[ [228,216],[330,163],[489,212],[388,270] ].map(([x,y]) => <g key={x}><ellipse cx={x} cy={y} rx="4" ry="2.5" fill="#d9e0e2"/><path d={`m${x-2} ${y}h4`} stroke="#53616b"/></g>)}
      {/* Raised control board, headers, chips and connected sensor wiring. */}
      <path d="m290 202 56-30 91 31-56 34Z" fill="#164e43"/><path d="m290 202v7l91 34v-6m0 6 56-34v-6" fill="#103b34"/>
      <path d="m331 199 24-13 32 11-24 14Z" fill="#18242b"/>
      <path d="m301 198 31-17m56 47 34-20" stroke="#c4b67b" strokeWidth="4" strokeDasharray="2 4"/>
      <path d="m393 192 17-9 20 7-17 10Z" fill={material('metal')}/>
      <path d="m305 216 15-8 18 7-15 8Z" fill="#c6d0d1"/>
      <path d="M309 211Q269 169 252 212M320 215Q289 161 261 208" fill="none" stroke="#b36943" strokeWidth="3"/>
      <path d="M400 212q51-48 66 4" fill="none" stroke="#242b34" strokeWidth="3"/>
      <path d="m424 232 31-18 29 10-31 19Z" fill="#283744"/>
      <path d="m440 230 21-12" stroke="#aab6bf" strokeWidth="2"/>
      {/* Front ultrasonic module and camera mast. */}
      <path d="m217 207 53 20v-32l-53-20Z" fill="#246a73"/>
      {[231,254].map((x,i) => <g key={x}><ellipse cx={x} cy={190+i*9} rx="9" ry="12" fill={material('metal')}/><ellipse cx={x} cy={190+i*9} rx="6" ry="8" fill="#263640"/><path d={`m${x-3} ${185+i*9}v10m3-11v12m3-10v9`} stroke="#7c8c92" strokeWidth=".7"/></g>)}
      <path d="M366 185v-57h10v61" fill={material('metal')}/>
      <path d="m350 111 35 9v30l-35-10Z" fill="#244e43"/><path d="m385 120 7-5v30l-7 5" fill="#18382f"/>
      <ellipse cx="368" cy="131" rx="11" ry="12" fill="#141f28"/><ellipse cx="368" cy="131" rx="7" ry="8" fill={material('lens')}/><circle cx="366" cy="128" r="2" fill="#d1e6ec" stroke="none"/>
    </g>
    <Label x="75" y="65">TRACKBOT / INSPECTION ROVER</Label>
    <path d="M390 125h123" opacity=".25"/><Label x="523" y="129">CAMERA</Label>
    <Label x="75" y="377">EMBEDDED CONTROL · ULTRASONIC SENSING</Label>
  </>;
}
function Quadcopter() {
  const id = useId();
  const material = name => `url(#${id}-${name})`;
  return <>
    <HardwareMaterials id={id}/>
    <ellipse cx="357" cy="319" rx="250" ry="48" fill={material('shadow')} stroke="none"/>
    <g stroke="#26323c" strokeWidth="1.5">
      {/* Landing struts and a layered open development frame. */}
      <path d="m303 231-19 70h53m67-69 20 69h-50" fill="none" stroke="#495660" strokeWidth="8"/>
      <path d="m303 231-19 70m120-69 20 69" stroke="#a7b2b8" strokeWidth="2"/>
      {[[217,139],[493,143],[211,274],[501,276]].map(([x,y]) => <g key={x}>
        <path d={`M350 208 ${x} ${y}`} stroke="#16212a" strokeWidth="22"/>
        <path d={`M350 203 ${x} ${y-5}`} stroke="#53616b" strokeWidth="15"/>
        <path d={`M350 203 ${x} ${y-5}`} stroke="#9ca7ad" strokeWidth="1" opacity=".5"/>
        <path d={`M350 206 ${x} ${y-2}`} stroke="#b1764a" strokeWidth="2"/>
      </g>)}
      <path d="m298 183 57-25 58 27v46l-58 29-57-27Z" fill={material('carbon')}/>
      <path d="m298 183 57-25 58 27-58 28Z" fill="#65727b"/>
      <path d="m309 181 46-19 46 22-46 21Z" fill={material('carbon')}/>
      <path d="M310 198v26m90-24v26m-45-7v26" stroke="#c3cbd0" strokeWidth="4"/>
      <path d="m313 210 42-20 42 20-42 22Z" fill="#275c4c"/>
      <path d="m339 209 16-7 17 8-17 8Z" fill="#17232a"/>
      <path d="m327 170 29-13 32 14v21l-29 14-32-15Z" fill="#303b47"/>
      <path d="m327 170 29-13 32 14-29 14Z" fill="#77828a"/><path d="m346 162 11-5 12 6v37l-10 5-13-6Z" fill="#1d2832"/>
      <path d="M387 183q39 3 14 30" stroke="#bd714c" strokeWidth="3" fill="none"/>
      <path d="M380 168v-45" stroke="#25313b" strokeWidth="3"/><circle cx="380" cy="122" r="3" fill="#3c4b57"/>
      {[[217,139,-14],[493,143,16],[211,274,14],[501,276,-16]].map(([x,y,a]) => <g key={x} transform={`translate(${x} ${y})`}>
        <path d="M-15-14v20q15 12 30 0v-20Z" fill={material('metal')}/>
        <ellipse cy="-14" rx="15" ry="8" fill="#414f5a"/>
        <path d="M-10-9v11m6-9v12m8-12v12m6-14v11" stroke="#26323d" strokeWidth="2"/>
        <g transform={`translate(0 -20) rotate(${a})`}>
          <path d="M-5-3C-25-19-71-15-91-7q-8 5 3 8L-5 4ZM5 3C25 19 71 15 91 7q8-5-3-8L5-4Z" fill={material('carbon')}/>
          <path d="M-81-6Q-40-10-12-3M81 6Q40 10 12 3" fill="none" stroke="#a3afb7" opacity=".6"/>
          <ellipse rx="8" ry="5" fill="#9ba6ae"/><ellipse rx="3" ry="2" fill="#27343d"/>
        </g>
      </g>)}
    </g>
    <Label x="75" y="65">AERION-Q / QUADCOPTER CONCEPT</Label>
    <Label x="75" y="377">BRUSHLESS MOTORS · EMBEDDED FLIGHT CONTROL</Label>
  </>;
}
const illustrations = { therealeye: Eye, 'agentic-hr': Hr, veriframe: Provenance, dixy: Threads, samudranet: Marine, trackbot: Rover, 'aerion-q': Quadcopter };
export default function ProjectIllustrations({ type }) {
  const Illustration = illustrations[type];
  if (!Illustration) return null;
  const [title, caption] = captions[type];
  return <div className={`project-illustration illustration-${type}`}><svg viewBox="0 0 720 400" role="img" aria-label={`${title}. ${caption}`}><g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round"><Illustration /></g></svg><p>{caption}</p></div>;
}
