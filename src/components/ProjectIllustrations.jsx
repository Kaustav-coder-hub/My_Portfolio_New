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
function Rover() {
  return <>
    <path d="M90 300l215-100 315 100-215 70Z" opacity=".18" />
    <g transform="translate(330 205)">
      <path d="M-115-12 0-65 140-18 25 40Z" fill={paper} strokeWidth="2" /><path d="M-115-12v52L25 97 140 38v-56M25 40v57" />
      {[[-90,40],[105,46],[-30,65]].map(([x,y]) => <g key={x} transform={`translate(${x} ${y})`}><ellipse rx="22" ry="33" fill={paper} strokeWidth="3" /><ellipse rx="10" ry="17" /></g>)}
      <path d="M-45-20 4-43 61-23 12 0Z" stroke={accent} /><path d="M10-3v-55m-15 0h30v-25H-5Z" fill={paper} />
      <path d="M-101-5v-31l43-20v32Z" fill={paper} /><ellipse cx="-88" cy="-26" rx="7" ry="10" /><ellipse cx="-71" cy="-34" rx="7" ry="10" />
    </g>
    <path d="M201 158q-25 19-13 47m-14-62q-42 33-22 78m-15-92q-58 45-32 105" stroke={accent} />
    <path d="M342 122V70h150M465 243h120v-70" strokeDasharray="4 5" /><rect x="552" y="112" width="83" height="60" fill={paper} /><path d="M565 153l13-15 12 7 25-21m-42 59h42" />
    <Label x="75" y="100">RANGE SENSING</Label><Label x="363" y="58">EMBEDDED CONTROL</Label><Label x="530" y="207">DASHBOARD</Label>
    <Label x="75" y="365">TRACKBOT / MOBILE ROBOTICS STUDY</Label>
  </>;
}
function Quadcopter() {
  return <>
    <path d="M350 45v295M125 193h450" opacity=".15" strokeDasharray="5 6" />
    <ellipse cx="350" cy="193" rx="220" ry="115" opacity=".15" />
    <path d="m232 106 235 174m-235 0 235-174" strokeWidth="15" opacity=".2" /><path d="m232 106 235 174m-235 0 235-174" strokeWidth="2" />
    {[[232,106],[467,106],[232,280],[467,280]].map(([x,y],i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse rx="78" ry="37" strokeDasharray="3 5" opacity=".4" /><path d="M-64-7Q-30-25 0-5Q30-25 64-7Q30 15 0 5Q-30 15-64-7Z" fill={paper} transform={`rotate(${i%2 ? -20 : 20})`} /><circle r="12" fill={paper} /><circle r="4" fill={accent} stroke={accent} /></g>)}
    <path d="M315 165h70v56h-70Z" fill={paper} /><path d="M330 179h40v27h-40Z" stroke={accent} /><path d="m350 154-7 8h14Z" fill={accent} stroke={accent} />
    <path d="M395 193h165v-32M575 135q-15-15 0-30m12 37q-24-22 0-44" stroke={accent} /><rect x="604" y="98" width="45" height="65" rx="4" /><circle cx="626" cy="122" r="8" /><path d="M626 98V75m-12 72h24" />
    <Label x="570" y="190">RADIO LINK</Label><Label x="75" y="365">AERION-Q / DESIGN IN DEVELOPMENT</Label>
  </>;
}
const illustrations = { therealeye: Eye, 'agentic-hr': Hr, veriframe: Provenance, dixy: Threads, samudranet: Marine, trackbot: Rover, 'aerion-q': Quadcopter };
export default function ProjectIllustrations({ type }) {
  const Illustration = illustrations[type];
  if (!Illustration) return null;
  const [title, caption] = captions[type];
  return <div className={`project-illustration illustration-${type}`}><svg viewBox="0 0 720 400" role="img" aria-label={`${title}. ${caption}`}><g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round"><Illustration /></g></svg><p>{caption}</p></div>;
}
