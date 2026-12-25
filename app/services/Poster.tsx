import s from "./services.module.css";

function Leaflets() {
  return <>
    <rect width="600" height="300" fill="#b7b1ea"/>
    <circle cx="300" cy="185" r="185" fill="#ded8fc"/>
    {[-1,1,0].map(i => <g key={i} transform={`translate(${300+i*111} ${i?58:34}) rotate(${i*19})`}>
      <path d="M-74 7h164v218H-74z" fill="#433268" opacity=".23"/>
      <path d="M-82 0H82V218H-82Z" fill="#fffae7"/>
      <path d="M-72 10H72V162H-72Z" fill={i<0?"#186653":i?"#473584":"#eb5934"}/>
      <g transform="translate(0 64)" stroke="#ffe680" strokeWidth="11">
        {Array.from({length:6},(_,j)=><path key={j} transform={"rotate("+30*j+")"} d="M0 -42V42"/>)}
      </g>
      <text y="146" textAnchor="middle" fontSize="40" fill="white">Hello!</text>
      <path d="M-66 179H64M-66 191H42M-66 203H5" stroke="#413464" strokeWidth="5"/>
    </g>)}
  </>;
}

function Samples() {
  return <>
    <rect width="600" height="300" fill="#ffaf94"/>
    <circle cx="300" cy="151" r="138" fill="#ffe3ae"/>
    <path d="M0 252Q300 169 600 252V300H0Z" fill="#e96d54"/>
    {[-1,1,0].map(i=><g key={i} transform={`translate(${300+i*133} ${i?96:59}) scale(${i?.8:1})`}>
      <ellipse cy="210" rx="81" ry="11" fill="#a4352c"/>
      <path d="M-71 49H71L51 209H-51Z" fill={i<0?"#135e52":i?"#a92c57":"#f1871a"}/>
      <path d="M24 51L54 -32" stroke="#fffdf0" strokeWidth="14"/>
      <path d="M-72 48Q-73 24 -49 24H49Q73 24 72 48Z" fill="#fffbea"/>
      <rect x="-81" y="45" width="162" height="18" rx="7" fill="#fffbea"/>
      <path d="M-67 63H68L66 78H-65Z" fill="#482e2c" opacity=".2"/>
      <text y="145" textAnchor="middle" fontSize="45" fill="#fffbea">Zest</text>
      <path d="M-29 158q29 24 58 0" fill="none" stroke="#fffbea" strokeWidth="5"/>
    </g>)}
  </>;
}

function Roadshow() {
  return <>
    <rect width="600" height="300" fill="#90ceea"/>
    <circle cx="435" cy="99" r="76" fill="#ffefb4"/>
    <path d="M0 156L72 105 157 159 344 96 449 176 600 105V246H0Z" fill="#539992"/>
    <path d="M0 210L90 160 270 203 409 143 600 203V240H0Z" fill="#146953"/>
    <path d="M0 228H600V300H0Z" fill="#183d45"/>
    <path d="M0 279H600" stroke="#ffe897" strokeWidth="5" strokeDasharray="76 46"/>
    <path d="M332 112H413L459 169 490 184V228H332Z" fill="#ffb23e"/>
    <path d="M382 124H409L441 167H382Z" fill="#153944"/>
    <rect x="112" y="62" width="253" height="162" rx="7" fill="#ef5234"/>
    <path d="M112 200H365V224H112Z" fill="#ffbc44"/>
    <text x="238" y="157" textAnchor="middle" fontSize="76" fill="#fff8db">Roam</text>
    <path d="M102 219H497" stroke="#fff4d4" strokeWidth="12"/>
    {[172,419].map(x=><circle key={x} cx={x} cy="227" r="22" fill="#fff6d2" stroke="#112f34" strokeWidth="19"/>)}
    <path d="M42 116H93M65 137H93M34 158H93" stroke="white" strokeWidth="6"/>
  </>;
}

function Merchandise() {
  return <>
    <rect width="600" height="300" fill="#badd8e"/>
    <circle cx="300" cy="189" r="183" fill="#f2f3bd"/>
    <ellipse cx="303" cy="264" rx="215" ry="15" fill="#6ba467"/>
    {[-1,1,0].map(i=><g key={i} transform={`translate(${300+i*120} ${i?102:90}) rotate(${i*12})`}>
      <path d="M-43 10V-17a43 43 0 0 1 86 0V10" stroke={i?"#124938":"#d75330"} strokeWidth="14" fill="none"/>
      <path d="M-99 0H99L90 161Q89 174 75 174H-75Q-89 174-90 161Z" fill={i<0?"#145749":i?"#f69a3e":"#fff9df"}/>
      <path d="M-98 17H98" stroke="#142619" strokeOpacity=".25" strokeDasharray="4 3"/>
      <g fill={i?"#fff9df":"#d75330"}>
        <path d="M0 33Q0 57 29 61Q0 65 0 90Q0 65-29 61Q0 57 0 33"/>
        <text y="134" textAnchor="middle" fontSize="53">Verde</text>
      </g>
    </g>)}
  </>;
}

const designs: Record<string, () => React.ReactElement> = {
  "leaflet-distribution": Leaflets,
  "product-sampling": Samples,
  roadshows: Roadshow,
  "branded-merchandise-distribution": Merchandise,
};

export default function Poster({ slug }: { slug: string }) {
  const Design = designs[slug];
  if (Design) return <svg className={s.poster} viewBox="0 0 600 300" aria-hidden="true"
    fontFamily="Georgia, serif" fontWeight="bold" fontStyle="italic"><Design /></svg>;
  const stall = slug === "promotional-stalls";
  return <svg className={s.poster} viewBox="0 0 600 300" aria-hidden="true">
    <rect width="600" height="300" fill={stall ? "#f5c959" : "#a2dfd5"}/>
    {stall ? <>
      <circle cx="300" cy="195" r="176" fill="#ffeba7"/>
      <path d="M0 248H600V300H0Z" fill="#e19b3c"/>
      <ellipse cx="326" cy="269" rx="183" ry="11" fill="#aa582a"/>
      <g fill="#103a30"><path d="M171 97h258v171H171z"/><path d="M180 105h240v90H180z" fill="#e6f2d6"/></g>
      <path d="M180 112h240v26l-240 26z" fill="#a9ceb6"/>
      {Array.from({length:8},(_,i) => <path key={i} fill={i%2 ? "#fff5dc" : "#c54525"}
        d={"M"+(178+30.5*i)+" 46h30.5L"+(142+39.5*(i+1))+" 102v7a19.75 18 0 0 1-39.5 0v-7Z"}/>)}
      <path d="M141 186h318v16H141z" fill="#103a30"/>
      <path d="M161 202h278v66H161z" fill="#c54525"/>
      <text x="300" y="249" textAnchor="middle" fontFamily="Georgia" fontWeight="bold" fontStyle="italic" fontSize="46" fill="#fff4d8">Mango!</text>
      {[214,236,358,380].map(x=><g key={x}><rect x={x} y="155" width="16" height="31" rx="3" fill="#ea8527"/><circle cx={x+8} cy="170" r="6" fill="#fff1b2"/></g>)}
      <path d="M112 62l-24-23m20 46-37-3m409-10 33-23m-27 48 39 2" fill="none" stroke="#103a30" strokeWidth="6"/>
    </> : <>
      <circle cx="300" cy="154" r="132" fill="#e2f5c1"/>
      <path d="M0 216Q100 157 222 222T454 216T640 194V300H0Z" fill="#408d91"/>
      <path d="M0 246Q105 199 213 251T452 243T620 230V300H0Z" fill="#12565d"/>
      {[-1,1,0].map(i=><g key={i} transform={"translate("+(300+113*i)+" "+(i?63:22)+") rotate("+i*17+") scale("+(i?.82:1)+")"}>
        <path d="M-21 18h42v20q0 10 21 26 11 10 11 25v143q0 21-20 21h-66q-20 0-20-21V89q0-15 11-25 21-16 21-26Z" stroke="#14595c" strokeWidth="3" fill="#eafcf7"/>
        <rect x="-25" width="50" height="24" rx="5" fill="#103a30"/>
        <path d="M-43 87h86v147q0 9-10 9h-66q-10 0-10-9Z" fill="#99dfdd"/>
        <path d="M-31 75v153" stroke="white" strokeWidth="9" strokeLinecap="round"/>
        <path d="M-53 107H53V193H-53Z" fill={i?"#103a30":"#f7d051"}/>
        <text y="163" textAnchor="middle" fontFamily="Georgia" fontWeight="bold" fontStyle="italic" fontSize="39" fill={i?"white":"#103a30"}>Tide</text>
      </g>)}
    </>}
  </svg>;
}
