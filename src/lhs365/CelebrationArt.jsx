import { formatHeight, landmarks, PAGE_HEIGHT_MM } from "./tower.mjs";

function Landmark({id}) {
  if(id==="giraffe")return <g stroke="#14194c" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"><path fill="#ffd94b" d="M36 214 77 209 91 54 121 41 141 48 146 72 120 88 111 223 139 244 134 340 119 340 116 267 74 267 62 340 47 340 51 257 27 246z"/><path fill="#ffd94b" d="m102 51-9-26 13 8 9 14m12-3 10-20 2 28m-29-25-1-15m15 16 5-18"/><path fill="#14194c" d="m106 98 12-4-2 18-13 3zm-6 36 15-4-2 21-14 5zm-3 40 13-4-1 20-15 4zM51 224l16-4 6 18-19 6zm32 16 15-8 10 15-14 12z" stroke="none"/><circle cx="129" cy="59" r="4" fill="#14194c" stroke="none"/><path d="m31 227-15-22 1-20m103-106 10-3" fill="none"/><path d="M43 341h23m49 0h24" strokeWidth="8"/><path d="m21 183-8-4-3 13 9 3z" fill="#14194c"/></g>;
  if(id==="bus")return <g stroke="#14194c" strokeWidth="5" strokeLinejoin="round"><path fill="#ef4867" d="M12 80h126q28 0 28 28v212H12z"/><path fill="#fffdf5" d="M29 105h47v70H29zm63 0h47v70H92zM29 195h47v70H29zm63 0h47v70H92z"/><circle cx="45" cy="327" r="16" fill="#14194c"/><circle cx="136" cy="327" r="16" fill="#14194c"/></g>;
  if(id==="tree")return <g stroke="#14194c" strokeWidth="5" strokeLinejoin="round"><path fill="#ff92ab" d="m74 341 8-166h25l15 166z"/><path fill="#42ccb8" d="M91 11C128 4 150 34 143 64c37 5 43 45 20 65 28 27 14 66-18 70-12 36-57 42-78 13-39 16-64-18-52-48-29-26-11-67 19-67-9-36 18-60 42-58z"/><path d="m94 221-27-46m30 21 25-56" fill="none"/></g>;
  if(id==="big-ben")return <g stroke="#14194c" strokeWidth="5" strokeLinejoin="round"><path fill="#ffd94b" d="M43 341V123l16-23V57l31-49 31 49v43l16 23v218z"/><path fill="#fffdf5" d="M57 134h66v66H57z"/><circle cx="90" cy="167" r="24"/><path d="M90 150v17l13 7m-46 49h66m-66 25h66m-66 25h66m-66 25h66" fill="none"/></g>;
  if(id==="eiffel")return <g stroke="#14194c" strokeWidth="7" fill="none" strokeLinejoin="round"><path fill="#ff92ab" d="M25 341 72 118 86 10h8l14 108 47 223h-35l-14-73H74l-14 73z"/><path d="M51 238h78M62 180h56M75 112h30M66 230l46-45m-42-2 33-61m-37 114 48 22"/></g>;
  return <g stroke="#14194c" strokeWidth="5" strokeLinejoin="round"><path fill="#ffd94b" d="M29 341V15h125v326z"/><path fill="#fffdf5" d="M43 341V32h96v309z"/><path fill="#7cdbed" d="M58 50h66v108H58zm0 127h66v139H58z"/><circle cx="128" cy="171" r="5" fill="#14194c"/></g>;
}

export default function CelebrationArt({pages=0}) {
  const mm=pages*PAGE_HEIGHT_MM;
  const reached=landmarks.filter(item=>mm>=item.metres*1000).at(-1);
  const comparison=reached||landmarks[0];
  const scale=300/Math.max(mm,comparison.metres*1000);
  const stackHeight=mm?Math.max(7,mm*scale):0;
  const landmarkHeight=comparison.metres*1000*scale;
  const count=mm?Math.min(13,Math.max(1,Math.ceil(stackHeight/26))):0;
  const colours=["#ffdf4f","#ff92ab","#40c8e7","#fffdf5","#71e0c3"];
  return <figure className="celebration-scene"><svg viewBox="0 0 720 440" role="img" aria-label={`Our illustrative ${formatHeight(mm)} book tower beside ${comparison.name}, ${comparison.metres} metres tall.`}>
    <path d="M47 378H668" stroke="#14194c" strokeWidth="5" strokeLinecap="round"/>
    <ellipse cx="231" cy="379" rx="135" ry="9" fill="#14194c" opacity=".12"/>
    <circle cx="540" cy="171" r="150" fill="#fff3a5"/>
    <g fill="none" stroke="#14194c" strokeWidth="3" opacity=".35"><path d="M65 76v302m-7-302h14m-14 75h14m-14 75h14m-14 75h14m-14 77h14"/></g>
    {Array.from({length:count},(_,i)=>{const h=stackHeight/count,y=378-(i+1)*h,x=108+(i%3)*8;return <g key={i}><rect x={x} y={y} width={245-(i%2)*17} height={h} rx="4" fill={colours[i%colours.length]} stroke="#14194c" strokeWidth="3"/><path d={`M${x+20} ${y+5}v${Math.max(0,h-10)}m${205-(i%2)*17} 0v${-Math.max(0,h-10)}`} fill="none" stroke="#14194c" strokeWidth="2" opacity=".65"/></g>;})}
    {!count&&<path d="M117 359h230v19H117z" fill="none" stroke="#14194c" strokeWidth="3" strokeDasharray="8 6"/>}
    <g transform={`translate(441 ${378-landmarkHeight}) scale(${landmarkHeight/345})`}><Landmark id={comparison.id}/></g>
    <g className="celebration-confetti" aria-hidden="true"><path d="m370 62 8-16 8 16 17 8-17 8-8 17-8-17-17-8z" fill="#ff92ab" stroke="#14194c" strokeWidth="3"/><path d="m640 93 6-12 6 12 12 6-12 6-6 12-6-12-12-6z" fill="#40c8e7" stroke="#14194c" strokeWidth="3"/><path d="m90 31 9 9m307 111 11-7m208 134 12 6m-252 62 8 10M576 27l4 14" stroke="#722080" strokeWidth="6"/><circle cx="404" cy="218" r="5" fill="#722080"/><circle cx="627" cy="191" r="5" fill="#ef4867"/></g>
    <g fill="#14194c" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="17"><text x="230" y="414" textAnchor="middle">OUR BOOK TOWER</text><text x="535" y="414" textAnchor="middle">{comparison.label.toUpperCase()} · {comparison.metres} M</text></g>
  </svg><figcaption>{reached?`We’ve reached ${comparison.name}. Look at us go!`:"Page by page, we’re getting there."}</figcaption></figure>;
}
