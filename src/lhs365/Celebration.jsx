import { useEffect, useRef, useState } from "react";
import { liveReading } from "./reading-client.mjs";
import CelebrationArt from "./CelebrationArt.jsx";
import SchoolAccess from "./SchoolAccess";
import { adminDemo } from "./admin-demo.mjs";
import { buildCelebration } from "./celebration.mjs";
import { formatHeight, landmarks, nextLandmark, PAGE_HEIGHT_MM, towerProgress } from "./tower.mjs";
import "./celebration.css";
const number=value=>value.toLocaleString("en-GB");
const demo=()=>{const data=adminDemo();return buildCelebration(data.people,data.books,true);};
const awards=[{key:"tower",title:"Towering Readers",icon:"✦",format:value=>formatHeight(value*PAGE_HEIGHT_MM),note:"Most pages logged"},{key:"books",title:"Bookworms",icon:"★",format:value=>`${number(value)} ${value===1?"book":"books"} finished`,note:"Completed books with pages contributed"},{key:"days",title:"Little and Often",icon:"✳",format:value=>`${number(value)} ${value===1?"day":"days"} logged`,note:"Different dates with reading recorded—not a streak"}];
function Winners({people}){
 const list=rows=><ul>{rows.map((person,index)=><li key={index}>{person.name}</li>)}</ul>;
 return <>{list(people.slice(0,4))}{people.length>4&&<details><summary>All {people.length} joint leaders</summary>{list(people.slice(4))}</details>}</>;
}
function AwardBoard({data}){
 return <div className="celebration-awards"><p className="celebration-note">Current leaders, not final results. Every joint leader is included. Based on active roster members.</p>{data.unmatchedReaders>0&&<p role="status">{number(data.unmatchedReaders)} contributing readers need a roster match before they can be included in individual awards.</p>}
 {["student","staff"].map(kind=><section key={kind}><h2>{kind==="student"?"Student stars":"Staff stars"}</h2><div className="celebration-award-grid">{awards.map(award=>{const result=data.groups[kind][award.key];return <article className={`celebration-award award-${award.key}`} key={award.key}><span aria-hidden="true">{award.icon}</span><h3>{award.title}</h3>{result.winners.length?<><strong>{award.format(result.value)}</strong><Winners people={result.winners}/>{result.winners.length>1&&<small>Joint leaders</small>}</>:<p>The first contribution is still to come.</p>}<p className="award-rule">{award.note}</p></article>;})}</div></section>)}
 <section className="celebration-house"><h2>House of Stories</h2><p>Highest proportion of active house members with pages logged, including students and staff.</p>{!data.house.complete?<p>A complete roster is needed before awarding this one.</p>:data.house.leaders.length?<ul>{data.house.leaders.map(house=><li key={house.name}><strong>{house.name}</strong> {house.rate.toLocaleString("en-GB",{maximumFractionDigits:1})}% taking part · {house.participants} of {house.enrolled} readers</li>)}</ul>:<p>Ready for the first house contributions.</p>}</section>
 <p className="celebration-note">Genres, family awards and nominations can join the celebration when the information is ready. Days logged records activity in the app, not necessarily every day someone read.</p></div>;
}
function LiveAwards({account}){
 const [data,setData]=useState(null),[error,setError]=useState(""),[retry,setRetry]=useState(0);
 useEffect(()=>{let active=true;account.api.request(account.user,"celebration").then(result=>{if(active)setData(result);}).catch(err=>{if(active)setError(err.message);});return()=>{active=false;};},[account,retry]);
 if(error)return <p role="alert">{error} <button onClick={()=>{setError("");setRetry(value=>value+1);}}>Try again</button></p>;
 return data?<><p className="celebration-note">Updated {new Date(data.updatedAt).toLocaleString("en-GB")}</p><AwardBoard data={data}/></>:<p role="status">Finding our reading stars…</p>;
}
export default function Celebration(){
 const awardsPanel=useRef(null);
 const [summary,setSummary]=useState(()=>liveReading?null:demo().community),[error,setError]=useState(""),[retry,setRetry]=useState(0),[showAwards,setShowAwards]=useState(false);
 useEffect(()=>{if(!liveReading)return;const controller=new AbortController();fetch("/api/reading?resource=celebration-summary",{signal:controller.signal}).then(async response=>{if(!response.ok)throw new Error("We couldn’t load the celebration totals.");return response.json();}).then(setSummary).catch(err=>{if(err.name!=="AbortError")setError(err.message);});return()=>controller.abort();},[retry]);
 useEffect(()=>{if(showAwards){awardsPanel.current?.focus({preventScroll:true});awardsPanel.current?.scrollIntoView({behavior:"auto",block:"start"});}},[showAwards]);
 const landmark=summary?nextLandmark(summary.pages):null;
 const reached=summary?landmarks.filter(item=>summary.pages*PAGE_HEIGHT_MM>=item.metres*1000).at(-1):null;
 return <div className="celebration-page"><header className="celebration-heading"><span className="adventure-tag">AUTUMN 2026 · OUR READING CELEBRATION</span><h1>Look what we’ve<br/><em>built together.</em></h1><p>Every page. Every reader. One remarkable community.</p><a className="challenge-cta" href="#/reading">Add your next book →</a></header>
 {!liveReading&&<p className="celebration-note">Fictional preview — these are not school results.</p>}
 {error?<p role="alert">{error} <button onClick={()=>{setError("");setRetry(value=>value+1);}}>Try again</button></p>:!summary?<p role="status">Adding up our shared adventure…</p>:<section className="celebration-together" aria-label="Whole community achievements"><div className="celebration-tower"><span className="adventure-tag">OUR SHARED BOOK TOWER</span><strong>{formatHeight(summary.pages*PAGE_HEIGHT_MM)}</strong><CelebrationArt pages={summary.pages}/><p>{!summary.pages?"Our tower starts with the first page.":reached?`We’ve reached the height of ${reached.name}!`:`On our way to the height of ${landmark.name}.`}</p>{summary.pages>0&&towerProgress(summary.pages,landmark).remaining>0&&<small>{number(towerProgress(summary.pages,landmark).remaining)} pages to {landmark.label.toLowerCase()}</small>}<small>Illustrative height: every 20 pages adds 1 mm.</small></div><dl className="celebration-totals"><div><dt>Pages shared</dt><dd>{number(summary.pages)}</dd></div><div><dt>Books finished</dt><dd>{number(summary.finished)}</dd></div><div><dt>Readers taking part</dt><dd>{number(summary.participants)}</dd></div></dl><p className="celebration-note">Challenge totals include school and linked family readers. Every logged contribution counts.</p></section>}
 <section className="celebration-staff"><h2>Our reading stars</h2><p>Staff can open the current award leaders to prepare our celebration. Named results stay within the staff view.</p><button className="button primary" aria-expanded={showAwards} aria-controls="celebration-award-panel" onClick={()=>setShowAwards(value=>!value)}>{showAwards?"Close award leaders":"Open staff award leaders"}</button>{showAwards&&<div id="celebration-award-panel" ref={awardsPanel} tabIndex={-1}>{liveReading?<SchoolAccess staff compact area="celebration">{account=><LiveAwards account={account}/>}</SchoolAccess>:<AwardBoard data={demo()}/>}</div>}</section></div>;
}
