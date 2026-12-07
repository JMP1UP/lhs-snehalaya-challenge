import { useEffect, useRef, useState } from "react";
import { signInErrorMessage } from "./sign-in-error.mjs";
import { schoolClient } from "./reading-client.mjs";
function SchoolLoginArt({openDay=false}) {
  if(openDay)return <div className="open-day-access-art" aria-hidden="true">
    <div className="role-envelope role-envelope-preview">
      <div className="role-envelope-letter"><span>LHS OPEN DAY</span><b>Your role<br/>is inside</b><i>✦</i></div>
      <div className="role-envelope-paper"/><div className="role-envelope-flap"/><strong>LHS</strong>
    </div>
    <span>PRIVATE POST</span>
  </div>;
  return <div className="school-login-art" aria-hidden="true"><span>ONE SCHOOL</span><i>TURN THE PAGE</i><i>READ TOGETHER</i><i>REACH HIGHER</i><b>✦</b></div>;
}
export default function SchoolAccess({ children, admin = false, staff = false, area = "reading", compact = false }) {
  const openDay=area==="open-day";
  const [client,setClient] = useState(null);
  const [account,setAccount] = useState(null);
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(true);
  const [retry,setRetry] = useState(0);
  const wasAllowed=useRef(false);
  useEffect(() => {
    let active=true, unsubscribe, generation=0;
    schoolClient().then(api => {
      if (!active) return;
      setClient(api);
      unsubscribe=api.watch(async user => {
        const request=++generation;
        setAccount(null); setError(""); setBusy(true);
        try {
          if (user) {
            const me=await api.request(user);
            if (active && request===generation) setAccount({user,me,api});
          }
        } catch (err) { if (active && request===generation) setError(err.message); }
        finally { if (active && request===generation) setBusy(false); }
      });
    }).catch(err => { if(active) {setError(err.message);setBusy(false);} });
    return () => {active=false;generation++;unsubscribe?.();};
  },[retry]);
  async function signIn() {
    setBusy(true);setError("");
    try {await client.signIn();} catch (err) {setError(signInErrorMessage(err));}
    finally {setBusy(false);}
  }
  const allowed=account && (!admin || account.me.isAdmin) && (!staff || account.me.isAdmin || account.me.canViewForms);
  const pilotDenied=area==="reading" && error==="The book challenge is open to staff testers only for now.";
  useEffect(() => {
    if (allowed && !wasAllowed.current && !compact) window.scrollTo(0,0);
    wasAllowed.current=Boolean(allowed);
  },[allowed,compact]);
  if(compact)return <div className="compact-school-access">
    {error&&<p role="alert">{error} <button className="button primary" onClick={()=>{setBusy(true);setRetry(n=>n+1);}}>Check access again</button></p>}
    {busy?<p role="status">Checking staff access…</p>:allowed?<><div className="compact-school-session"><p>Staff view{account.me.person?.name?` · ${account.me.person.name}`:""}</p><button className="text-link" onClick={async()=>{setAccount(null);try{await client.signOut();}catch{setError("Sign-out failed. Close this tab to end this session.");}}}>Sign out</button></div>{children(account)}</>:account?<><p>These named awards are for staff. Your school account does not have staff access.</p><button className="button primary" onClick={async()=>{setAccount(null);try{await client.signOut();}catch{setError("Sign-out failed. Close this tab to end this session.");}}}>Use another school account</button></>:<><h3>Sign in to reveal the reading stars</h3><p>Use your school Microsoft account. Names are visible only to staff.</p>{client&&<button className="button primary" disabled={busy} onClick={signIn}>Continue with Microsoft <span aria-hidden="true">→</span></button>}</>}
  </div>;
  return <>
    {account && <div className="school-session">
      <span>{account.me.person?.name ? `Signed in as ${account.me.person.name}` : "Signed in with Microsoft"}</span>
      <nav className="school-view-links" aria-label="School reading views">
        {area!=="reading" && <a href="#/reading">My reading</a>}
        {area!=="open-day" && <a href="#/open-day">Open Day thank-you</a>}
        {(account.me.isAdmin||account.me.canViewForms) && area!=="teacher" && <a href="#/teacher">Teacher dashboard</a>}
        {account.me.isAdmin && area!=="admin" && <a href="#/admin">Admin dashboard</a>}
      </nav>
      {account && <button className="text-link" onClick={async () => {setAccount(null);try {await client.signOut();} catch {setError("Sign-out failed. Close this tab to end this session.");}}}>Sign out</button>}
    </div>}
    {error && <p className="school-access-error" role="alert">{error} <button onClick={()=>{if(client&&!account){void signIn();}else{setBusy(true);setRetry(n=>n+1);}}}>Try again</button></p>}
    {busy ? <section className="school-login-card school-login-loading" role="status"><div className="school-login-copy"><span className="eyebrow">LHS 365 · SCHOOL ACCESS</span><h1>{openDay?"Finding your mission…":"Opening reading…"}</h1></div><SchoolLoginArt openDay={openDay}/></section> : allowed ? children(account) : <section className="school-login-card">
      <div className="school-login-copy">
        <span className="eyebrow">LHS 365 · SCHOOL ACCESS</span>
        <h1>{account ? (staff?"Staff access required":"Admin access required") : pilotDenied?"Staff preview only":openDay?"Ready for your mission?":area==="reading"?"Join the book challenge":"Ready to read?"}</h1>
        <p>{account ? (staff?"This area is for staff identified in the school roster.":"This area is for the authorised reading administrators.") : pilotDenied?"The challenge opens to pupils later. Staff testers can select their school account below.":"Use your Leicester High Microsoft account."}</p>
        {!account && client && <button className="button primary school-login-button" onClick={signIn}>{pilotDenied?"Use a staff account":"Continue with Microsoft"} <span aria-hidden="true">➜</span></button>}
      </div>
      <SchoolLoginArt openDay={openDay}/>
    </section>}
  </>;
}
