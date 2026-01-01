import{g as e,r as t}from"./main-Cp0UaKKM.js";import{backendReached as n}from"./reachability-BWn9qTvX.js";import{n as r}from"./net-ClY6HNf8.js";var i=`https://docs.google.com/forms/d/e/1FAIpQLSdT6DBgBSjDnt9y8orxd3e-peCewWfRS8nslEd7W-ybD2LmNA/formResponse`,a={message:`entry.1011483413`,contact:`entry.246117644`,details:`entry.838000037`},o=4e3;async function s(e){try{let t=new URL(e);return t.protocol=t.protocol===`ws:`?`http:`:`https:`,await fetch(t.origin+`/`,{mode:`no-cors`,cache:`no-store`,credentials:`omit`,signal:AbortSignal.timeout(o)}),!0}catch{return!1}}async function c(e){return typeof navigator<`u`&&navigator.onLine===!1?null:e instanceof r?await s(e.url)?null:`world`:(e instanceof TypeError||e instanceof Error&&/took too long|service is unavailable/.test(e.message))&&!await n()?`lobby`:null}var l=`
#net-blocked{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(10,11,16,.86);font:15px/1.45 system-ui,sans-serif;color:#f3f5fa}
#net-blocked .nb-card{width:min(460px,100%);max-height:100%;overflow:auto;background:#22252f;border:2px solid #3a3f4e;border-radius:10px;padding:22px}
#net-blocked h2{margin:0 0 8px;font-size:22px}
#net-blocked p{margin:0 0 12px;color:#c9cdd8}
#net-blocked h3{margin:18px 0 6px;font-size:16px}
#net-blocked textarea,#net-blocked input{box-sizing:border-box;width:100%;margin:0 0 8px;padding:8px 10px;border-radius:6px;border:1px solid #4a5062;background:#171922;color:inherit;font:inherit}
#net-blocked textarea{min-height:96px;resize:vertical}
#net-blocked .nb-row{display:flex;gap:8px;flex-wrap:wrap}
#net-blocked button{padding:8px 14px;border-radius:6px;border:0;font:inherit;font-weight:600;cursor:pointer;background:#3a3f4e;color:inherit}
#net-blocked button.nb-primary{background:#7c4dff}
#net-blocked button:disabled{opacity:.6;cursor:default}
#net-blocked .nb-status{min-height:1.4em;margin:6px 0 0;font-size:14px}
`,u=!1;function d(e,n=``){if(u||typeof document>`u`)return;u=!0;let r=document.createElement(`style`);r.textContent=l;let i=document.createElement(`div`);i.id=`net-blocked`,i.setAttribute(`role`,`dialog`),i.setAttribute(`aria-modal`,`true`),i.setAttribute(`aria-labelledby`,`net-blocked-title`);let a=t(e===`lobby`?`the blox.party game servers`:`the game world’s server`),o=e=>e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`);i.innerHTML=`<div class="nb-card">
<h2 id="net-blocked-title">${t(`Game blocked on your network`)}</h2>
<p>${t(`Your school, work or home network blocks {what}, so the game can’t connect here. Try another network (home Wi‑Fi or mobile data), or ask your network admin to allow {a} and {b}.`,{what:a,a:`<b>blox.party</b>`,b:`<b>fly.dev</b>`})}</p>
<div class="nb-row"><button type="button" class="nb-primary" data-act="retry">${t(`Try again`)}</button><button type="button" data-act="dismiss">${t(`Play anyway`)}</button></div>
<h3>${t(`Contact us`)}</h3>
<p>${t(`Tell us what happened, or which school or network you’re on. We read every message.`)}</p>
<form novalidate>
<textarea name="message" maxlength="2000" placeholder="${o(t(`Your message`))}" aria-label="${o(t(`Your message`))}" required></textarea>
<input name="contact" maxlength="200" placeholder="${o(t(`Email or Discord (optional, if you want a reply)`))}" aria-label="${o(t(`Email or Discord (optional)`))}">
<button type="submit" class="nb-primary">${t(`Send`)}</button>
<p class="nb-status" aria-live="polite"></p>
</form></div>`,document.head.append(r),document.body.append(i);let s=i.querySelector(`form`),c=i.querySelector(`.nb-status`),d=s.querySelector(`button[type=submit]`);i.querySelector(`[data-act=retry]`).onclick=()=>location.reload(),i.querySelector(`[data-act=dismiss]`).onclick=()=>{i.remove(),r.remove(),u=!1},s.onsubmit=async r=>{r.preventDefault();let i=s.elements.namedItem(`message`).value.trim(),a=s.elements.namedItem(`contact`).value.trim();if(!i){c.textContent=t(`Please write a message first.`);return}d.disabled=!0,c.textContent=t(`Sending…`);try{await p(i,a,f(e,n)),c.textContent=t(`Thanks! Your message was sent.`),s.querySelector(`textarea`).disabled=!0,s.querySelector(`input`).disabled=!0}catch{c.textContent=t(`This network blocks that too. Please try again from another network.`),d.disabled=!1}},i.querySelector(`textarea`).focus()}function f(t,n){let r=``;try{r=new URL(self.origin).hostname}catch{}return[`blocked: ${t}`,`site: ${r||`unknown`}${e?` (jsDelivr mirror)`:``}`,`time: ${new Date().toISOString()}`,`agent: ${navigator.userAgent}`,n&&`error: ${n.slice(0,300)}`].filter(Boolean).join(`
`)}async function p(e,t,n){let r=new URLSearchParams({[a.message]:e,[a.contact]:t,[a.details]:n});await fetch(i,{method:`POST`,mode:`no-cors`,body:r,credentials:`omit`,signal:AbortSignal.timeout(15e3)})}export{c as blockedPart,d as showNetworkBlocked};