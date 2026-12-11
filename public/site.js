/* Loads the animation libraries in order, then starts the site. */
(function(){
  var libs=[
    "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js",
    "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js",
    "https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"
  ];
  function load(i){
    if(i>=libs.length){start();return;}
    var s=document.createElement("script");s.src=libs[i];
    s.onload=function(){load(i+1)};s.onerror=function(){load(i+1)};
    document.head.appendChild(s);
  }
  function start(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined';
if(reduced)document.documentElement.classList.add('reduced');
if(!hasG)document.documentElement.classList.add('no-js');
const F='Archivo,sans-serif';
let qrSeed=7;const rnd=()=>(qrSeed=qrSeed*16807%2147483647)/2147483647;

/* ================= MOCKUPS ================= */
const M={};

/* Loop: neobank, iOS */
M.loop=()=>{
 const tx=[['Corner Market','Groceries','−$86.50','#F2C14E'],['Studio Nine','Client payment','+$3,400.00','#7BE0AD'],['Sofia K.','Rent split','−$950.00','#9DB4FF'],['Metro Cinema','Leisure','−$32.00','#FF8E72']];
 const home=`<div class="phone" style="left:0;top:20px"><div class="scr" style="background:#0B1512;color:#EAF6F0"><div class="notch"></div><div class="sbar"><span>9:41</span><span>5G ▮▮▮</span></div>
  <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 18px"><span style="display:flex;gap:8px;align-items:center"><span class="av" style="width:30px;height:30px;background:#2C6B55">BF</span><span style="font-size:12px;opacity:.7">Good morning</span></span><span style="width:30px;height:30px;border-radius:50%;background:#16241F;display:grid;place-items:center"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/></svg></span></div>
  <div style="padding:10px 18px 0"><div style="font-size:12px;opacity:.65">Total balance</div><div style="font:800 32px/1.1 ${F};letter-spacing:-.02em">$<span class="lbal">24,860</span><span style="opacity:.5">.40</span></div><div style="font-size:12px;color:#7BE0AD">▲ 3.2% this month</div></div>
  <div style="margin:14px 16px 0;height:128px;border-radius:18px;background:linear-gradient(135deg,#C8F7DC,#5ED1A0 60%,#2C9E74);color:#0B1512;padding:14px;position:relative;overflow:hidden"><div style="font:800 18px ${F};font-variation-settings:'wdth' 120">loop</div><div style="position:absolute;right:-30px;top:-30px;width:130px;height:130px;border-radius:50%;border:18px solid rgba(255,255,255,.25)"></div><div style="position:absolute;left:14px;bottom:12px;font:12px 'Geist Mono',monospace">•••• 4821</div><div style="position:absolute;right:14px;bottom:10px;display:flex"><i style="width:22px;height:22px;border-radius:50%;background:#0B1512;opacity:.8"></i><i style="width:22px;height:22px;border-radius:50%;background:#0B1512;opacity:.45;margin-left:-8px"></i></div></div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:14px 16px">${['Send','Request','Deposit','Taxes'].map((a,i)=>`<div style="text-align:center;font-size:11px"><div style="height:44px;border-radius:14px;background:${i?'#16241F':'#5ED1A0'};color:${i?'#EAF6F0':'#0B1512'};display:grid;place-items:center;font-size:18px;margin-bottom:4px">${['↗','↙','+','%'][i]}</div>${a}</div>`).join('')}</div>
  <div style="padding:0 16px;display:flex;justify-content:space-between;font-size:12px"><b>Recent</b><span style="opacity:.6">See all</span></div>
  ${tx.map(t=>`<div style="display:flex;gap:10px;align-items:center;padding:8px 16px"><span class="av" style="width:34px;height:34px;background:${t[3]};color:#0B1512">${t[0][0]}</span><span style="flex:1"><div style="font-weight:600;font-size:12.5px">${t[0]}</div><div style="font-size:11px;opacity:.55">${t[1]}</div></span><b style="font-size:12px;color:${t[2][0]=='+'?'#7BE0AD':'#EAF6F0'}">${t[2]}</b></div>`).join('')}
 </div></div>`;
 const cats=[['Groceries',34,'#5ED1A0'],['Dining',22,'#F2C14E'],['Transport',14,'#9DB4FF'],['Leisure',18,'#FF8E72'],['Other',12,'#4A5A55']];
 let off=0;const C=2*Math.PI*52;
 const donut=cats.map(c=>{const s=`<circle class="ldon" r="52" cx="70" cy="70" fill="none" stroke="${c[2]}" stroke-width="16" stroke-dasharray="${(c[1]/100*C-3).toFixed(1)} ${C}" stroke-dashoffset="${(-off/100*C).toFixed(1)}" transform="rotate(-90 70 70)"/>`;off+=c[1];return s}).join('');
 const ins=`<div class="phone" style="left:300px;top:60px"><div class="scr" style="background:#F4FAF7;color:#0B1512"><div class="notch"></div><div class="sbar"><span>9:41</span><span>5G ▮▮▮</span></div>
  <div style="padding:6px 18px"><div style="font-size:12px;opacity:.6">‹ Insights</div><div style="font:800 22px ${F};margin-top:4px">November spend</div></div>
  <div style="position:relative;display:grid;place-items:center;margin-top:4px"><svg width="140" height="140">${donut}</svg><div style="position:absolute;text-align:center"><div style="font:800 20px ${F}">$3,214</div><div style="font-size:11px;opacity:.6">of $4,000 budget</div></div></div>
  <div style="padding:10px 16px;display:grid;gap:8px">${cats.slice(0,4).map(c=>`<div><div style="display:flex;justify-content:space-between;font-size:12px"><span style="display:flex;gap:6px;align-items:center"><i style="width:8px;height:8px;border-radius:2px;background:${c[2]}"></i>${c[0]}</span><b>${c[1]}%</b></div><div style="height:6px;border-radius:3px;background:#E1EEE8;margin-top:4px"><div class="lbar" style="height:100%;width:${c[1]*2.2}%;background:${c[2]};border-radius:3px"></div></div></div>`).join('')}</div>
  <div style="margin:6px 16px;background:#0B1512;color:#EAF6F0;border-radius:16px;padding:12px;display:flex;gap:10px;align-items:center"><span style="width:34px;height:34px;border-radius:10px;background:#5ED1A0;color:#0B1512;display:grid;place-items:center;font-weight:800">✓</span><span style="font-size:12px;line-height:1.35"><b>On track.</b> You can still spend $786 by Nov 30.</span></div>
 </div></div>`;
 return home+ins;};

/* Hireline: hiring SaaS, desktop */
M.hireline=()=>{
 const cols=[['Applied',128,[['Mei Chan','Product designer',94,'#6C5CE7'],['Arjun Rao','UX researcher',88,'#00A3A3'],['Leo Costa','Product designer',81,'#E17055']]],['Screening',34,[['Ana Sousa','Senior UX designer',91,'#0984E3'],['Kenji Ito','UI designer',86,'#D63031']]],['Interview',12,[['Priya Nair','Design lead',96,'#00B894'],['Tom Wu','Product designer',84,'#FDCB6E']]],['Offer',3,[['Sara Lim','Product designer',93,'#E84393']]]];
 return `<div class="browser" style="left:0;top:0;width:1000px;height:600px"><div class="bbar"><i></i><i></i><i></i><span>app.hireline.io/roles/product-designer</span></div>
 <div style="display:grid;grid-template-columns:190px 1fr 270px;height:566px;color:#161632;background:#F7F7FB">
  <div style="background:#fff;border-right:1px solid #ECECF4;padding:16px 12px;display:flex;flex-direction:column;gap:4px"><div style="font:800 18px ${F};display:flex;align-items:center;gap:8px;margin-bottom:14px"><span style="width:24px;height:24px;border-radius:7px;background:#4B3CF0;display:inline-block"></span>hireline</div>${['Dashboard','Roles','Candidates','Interviews','Offers','Analytics'].map((x,i)=>`<span style="padding:8px 10px;border-radius:8px;font-size:13px;${i==1?'background:#EEEBFF;color:#4B3CF0;font-weight:650':'color:#555975'}">${x}</span>`).join('')}<div style="margin-top:auto;background:#161632;color:#fff;border-radius:12px;padding:12px;font-size:12px"><b style="display:block;margin-bottom:4px">AI screening</b>142 CVs ranked this week</div></div>
  <div style="padding:18px 18px 0;overflow:hidden"><div style="display:flex;justify-content:space-between;align-items:center"><div><div style="font-size:12px;color:#7A7E9A">Roles › Design</div><div style="font:800 22px ${F}">Product Designer</div><div style="font-size:12px;color:#7A7E9A">Austin, TX · Hybrid · 4 openings</div></div><div style="display:flex;gap:8px"><span style="border:1px solid #DCDCEA;border-radius:9px;padding:8px 12px;font-size:12px;background:#fff">Share role</span><span style="background:#4B3CF0;color:#fff;border-radius:9px;padding:8px 12px;font-size:12px;font-weight:650">+ Add candidate</span></div></div>
   <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:16px">${cols.map(([n,c,cs])=>`<div style="background:#EFEFF6;border-radius:12px;padding:10px;min-height:400px"><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:650;margin-bottom:8px"><span>${n}</span><span style="color:#7A7E9A">${c}</span></div>${cs.map(p=>`<div style="background:#fff;border-radius:10px;padding:10px;margin-bottom:8px;box-shadow:0 1px 2px rgba(20,20,50,.06)"><div style="display:flex;gap:8px;align-items:center"><span class="av" style="width:28px;height:28px;background:${p[3]}">${p[0].split(' ').map(s=>s[0]).join('')}</span><span><div style="font-weight:650;font-size:12.5px">${p[0]}</div><div style="font-size:11px;color:#7A7E9A">${p[1]}</div></span></div><div style="display:flex;align-items:center;gap:6px;margin-top:8px;font-size:11px"><div style="flex:1;height:5px;border-radius:3px;background:#EEEBFF"><div class="hbar" style="height:100%;width:${p[2]}%;background:#4B3CF0;border-radius:3px"></div></div><b style="color:#4B3CF0">${p[2]}% match</b></div></div>`).join('')}</div>`).join('')}</div></div>
  <div style="background:#fff;border-left:1px solid #ECECF4;padding:18px"><div style="display:flex;gap:10px;align-items:center"><span class="av" style="width:44px;height:44px;background:#00B894;font-size:14px">PN</span><div><b style="font-size:15px">Priya Nair</b><div style="font-size:12px;color:#7A7E9A">Design lead · 9 yrs</div></div></div>
   <div style="margin-top:14px;background:#F2F0FF;border-radius:12px;padding:12px"><div style="display:flex;justify-content:space-between;font-size:12px"><b>AI match</b><b style="color:#4B3CF0">96%</b></div><div style="font-size:12px;color:#4A4E6A;margin-top:6px;line-height:1.45">Strong on design systems and research leadership. Gap: no fintech experience listed.</div></div>
   <div style="font-size:12px;font-weight:650;margin:14px 0 6px">Skills</div><div style="display:flex;flex-wrap:wrap;gap:6px">${['Design systems','Research','Figma','Mentoring','B2B SaaS'].map(s=>`<span style="background:#F1F2F7;border-radius:99px;padding:4px 9px;font-size:11px">${s}</span>`).join('')}</div>
   <div style="font-size:12px;font-weight:650;margin:14px 0 6px">Interview loop</div>${[['Portfolio review','Done'],['Design exercise','Thu 14:00'],['Team chat','To schedule']].map((r,i)=>`<div style="display:flex;justify-content:space-between;font-size:12px;padding:7px 0;border-bottom:1px solid #F0F0F5"><span>${r[0]}</span><span style="color:${i?'#7A7E9A':'#00B894'};font-weight:600">${r[1]}</span></div>`).join('')}
   <div style="margin-top:14px;background:#4B3CF0;color:#fff;border-radius:10px;padding:11px;text-align:center;font-weight:650;font-size:13px">Schedule interview</div></div>
 </div></div>`;};

/* Lumen Air: airline, iOS + boarding pass */
M.lumen=()=>{
 let qr='';qrSeed=11;for(let y=0;y<21;y++)for(let x=0;x<21;x++){const fin=(x<7&&y<7)||(x>13&&y<7)||(x<7&&y>13);if(fin)continue;if(rnd()>.5)qr+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}
 const finder=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3"/>`;
 const fares=[['Basic','$189','Personal item only'],['Main','$249','Carry-on · seat choice'],['Main Flex','$329','Free changes · lounge']];
 const ph=`<div class="phone" style="left:0;top:20px"><div class="scr" style="background:#F3F6FF;color:#0B1F4D"><div class="notch"></div><div class="sbar"><span>9:41</span><span>5G ▮▮▮</span></div>
  <div style="background:#1546C8;color:#fff;margin:0;padding:8px 18px 18px;border-radius:0 0 24px 24px"><div style="font-size:12px;opacity:.8">‹ Fri, Dec 18 · 1 adult</div><div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:10px"><div><div style="font:800 30px ${F}">SFO</div><div style="font-size:11px;opacity:.8">San Francisco</div></div><svg width="80" height="30" viewBox="0 0 80 30"><path d="M4 26 Q40 -6 76 26" fill="none" stroke="#9DB7FF" stroke-dasharray="3 4"/><path class="lplane" d="M0 0 l6 3 -6 3 1-3z" fill="#fff"/></svg><div style="text-align:right"><div style="font:800 30px ${F}">JFK</div><div style="font-size:11px;opacity:.8">New York</div></div></div></div>
  <div style="padding:14px 16px 0;font-size:12px;display:flex;justify-content:space-between"><b style="white-space:nowrap">7:40 AM → 4:05 PM</b><span style="color:#1546C8;white-space:nowrap">Nonstop · 5h 25m</span></div>
  <div style="display:grid;gap:8px;padding:10px 16px">${fares.map((f,i)=>`<div style="background:#fff;border-radius:14px;padding:12px;border:2px solid ${i==1?'#1546C8':'transparent'};display:flex;justify-content:space-between;align-items:center"><div><b style="font-size:14px">${f[0]}</b><div style="font-size:11px;color:#5A6A90">${f[2]}</div></div><div style="text-align:right"><b style="font-size:14px">${f[1]}</b>${i==1?'<div style="font-size:10px;color:#1546C8;font-weight:700">Best value</div>':''}</div></div>`).join('')}</div>
  <div style="padding:0 16px"><div style="font-size:12px;font-weight:650;margin:6px 0">Pick a seat</div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px">${Array.from({length:21},(_,k)=>{const col=k%7;if(col==3)return'<i></i>';const taken=[1,5,8,12,16,19].includes(k);const me=k==14;return`<i style="height:16px;border-radius:4px;background:${me?'#FF6A3D':taken?'#D3DBF0':'#fff'};border:1px solid #C7D3F5"></i>`}).join('')}</div></div>
  <div style="position:absolute;left:16px;right:16px;bottom:18px;height:50px;border-radius:16px;background:#1546C8;color:#fff;display:flex;justify-content:space-between;align-items:center;padding:0 18px;font:700 14px ${F}"><span>Seat 14A</span><span>Continue · $249</span></div></div></div>`;
 const pass=`<div style="position:absolute;left:300px;top:70px;width:290px;border-radius:22px;background:#0B1F4D;color:#fff;padding:20px;transform:rotate(5deg);box-shadow:0 40px 60px -30px rgba(0,0,0,.6);font:13px/1.35 ${F}">
  <div style="display:flex;justify-content:space-between;align-items:center"><b style="font:800 18px ${F};font-variation-settings:'wdth' 120">lumen<span style="color:#FF6A3D">.</span></b><span style="font-size:11px;opacity:.7">Boarding pass</span></div>
  <div style="display:flex;justify-content:space-between;margin-top:18px"><div><div style="font:800 34px ${F}">SFO</div><div style="font-size:11px;opacity:.7">7:40 AM</div></div><div style="align-self:center;opacity:.6">✈︎</div><div style="text-align:right"><div style="font:800 34px ${F}">JFK</div><div style="font-size:11px;opacity:.7">4:05 PM</div></div></div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:16px;font-size:11px">${[['Passenger','B. Farrukh'],['Flight','LM 682'],['Date','Dec 18'],['Gate','B7'],['Seat','14A'],['Boards','7:05']].map(([a,b])=>`<div><div style="opacity:.6">${a}</div><b style="font-size:14px">${b}</b></div>`).join('')}</div>
  <div style="border-top:2px dashed rgba(255,255,255,.25);margin:18px -20px 16px;position:relative"><i style="position:absolute;left:-10px;top:-11px;width:20px;height:20px;border-radius:50%;background:var(--c)"></i><i style="position:absolute;right:-10px;top:-11px;width:20px;height:20px;border-radius:50%;background:var(--c)"></i></div>
  <div style="display:grid;place-items:center;background:#fff;border-radius:12px;padding:12px"><svg viewBox="0 0 21 21" width="140" height="140" fill="#0B1F4D" shape-rendering="crispEdges">${finder(0,0)}${finder(14,0)}${finder(0,14)}${qr}</svg></div>
  <div style="text-align:center;font-size:11px;opacity:.7;margin-top:10px">Group 2 · TSA PreCheck</div></div>`;
 return ph+pass;};

/* Mare: resort website, desktop */
M.mare=()=>{
 const rooms=[['Garden Suite','$480','#8BA888','#D9C9A3'],['Ocean Villa','$920','#4E8FA6','#BFD9DE'],['Canyon Loft','$650','#B07B57','#E6C9A8']];
 const scene=(a,b,h=1)=>`<svg viewBox="0 0 300 ${200*h}" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%"><defs><linearGradient id="g${a.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient></defs><rect width="300" height="${200*h}" fill="url(#g${a.slice(1)})"/><circle cx="220" cy="${60*h}" r="22" fill="#FFF3D6" opacity=".9"/><path d="M0 ${120*h} Q70 ${80*h} 140 ${110*h} T300 ${95*h} V${200*h} H0Z" fill="${a}" opacity=".7"/><path d="M0 ${150*h} Q90 ${125*h} 170 ${145*h} T300 ${140*h} V${200*h} H0Z" fill="#1E2B2A" opacity=".35"/></svg>`;
 return `<div class="browser" style="left:0;top:0;width:1000px;height:620px;background:#F7F1E7"><div class="bbar"><i></i><i></i><i></i><span>maremalibu.com</span></div>
  <div style="position:relative;height:400px;overflow:hidden;color:#fff">
   <svg viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%"><defs><linearGradient id="msky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9A87C"/><stop offset=".55" stop-color="#F3D2A6"/><stop offset="1" stop-color="#9FC3C4"/></linearGradient><linearGradient id="msea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B9AA5"/><stop offset="1" stop-color="#244E5A"/></linearGradient></defs><rect width="1000" height="400" fill="url(#msky)"/><circle class="msun" cx="720" cy="190" r="56" fill="#FFF0D0"/><path d="M0 230 Q160 150 320 205 T640 190 T1000 200 V260 H0Z" fill="#6E8A73"/><path d="M0 250 Q200 200 420 240 T1000 230 V280 H0Z" fill="#3F5D4B"/><rect y="262" width="1000" height="140" fill="url(#msea)"/>${Array.from({length:14},(_,k)=>`<rect class="mwave" x="${60+k*68}" y="${285+(k%4)*22}" width="${30+(k%3)*14}" height="2" rx="1" fill="#fff" opacity=".35"/>`).join('')}<path d="M90 400 C110 330 130 300 170 270" stroke="#2B211B" stroke-width="6" fill="none"/>${[0,1,2,3,4].map(k=>`<path d="M170 270 q${-50+k*25} ${-20+Math.abs(k-2)*12} ${-70+k*35} ${10+Math.abs(k-2)*14}" stroke="#2B211B" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}</svg>
   <div style="position:relative;display:flex;justify-content:space-between;align-items:center;padding:20px 40px;font-size:13px"><span style="font:500 26px 'Fraunces',Georgia,serif;letter-spacing:.02em">Maré</span><span style="display:flex;gap:26px">${['Stay','Dine','Spa','Experiences','Offers'].map(x=>`<span>${x}</span>`).join('')}</span><span style="border:1px solid rgba(255,255,255,.8);border-radius:99px;padding:8px 16px">Book a stay</span></div>
   <div style="position:relative;padding:40px 40px 0"><div style="font:300 64px/1 'Fraunces',Georgia,serif;letter-spacing:-.02em;text-shadow:0 2px 20px rgba(0,0,0,.15)">Slow mornings<br>above the Pacific.</div><div style="font-size:15px;margin-top:12px;opacity:.95">A 48-room retreat on the bluffs of Malibu, California.</div></div>
  </div>
  <div style="position:relative;margin:-44px 40px 0;background:#fff;border-radius:16px;box-shadow:0 20px 40px -20px rgba(0,0,0,.3);display:grid;grid-template-columns:repeat(3,1fr) auto;align-items:center;padding:14px 14px 14px 22px;gap:16px;color:#2B211B">${[['Check in','Fri, Dec 18'],['Check out','Mon, Dec 21'],['Guests','2 adults · 1 room']].map(([a,b])=>`<div style="border-right:1px solid #EEE6DA"><div style="font-size:11px;color:#8A7A6A">${a}</div><b style="font-size:15px">${b}</b></div>`).join('')}<span style="background:#2B211B;color:#F7F1E7;border-radius:12px;padding:14px 22px;font-weight:650">Check availability</span></div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:22px 40px;color:#2B211B">${rooms.map(r=>`<div><div style="position:relative;height:110px;border-radius:12px;overflow:hidden">${scene(r[2],r[3],.55)}</div><div style="display:flex;justify-content:space-between;margin-top:8px"><b style="font:500 17px 'Fraunces',Georgia,serif">${r[0]}</b><span style="font-size:12px;color:#8A7A6A">from <b style="color:#2B211B">${r[1]}</b></span></div></div>`).join('')}</div>
 </div>`;};

/* Fresco: grocery, Android */
M.fresco=()=>{
 const Y='#FFD84D',K='#1E1A12',G='#2F9E5B';
 const fruit={avocado:`<svg viewBox="0 0 60 60"><ellipse cx="30" cy="34" rx="18" ry="22" fill="#3E6B2E"/><ellipse cx="30" cy="36" rx="13" ry="16" fill="#C9E08A"/><circle cx="30" cy="40" r="7" fill="#8A5A2B"/></svg>`,lemon:`<svg viewBox="0 0 60 60"><ellipse cx="30" cy="32" rx="22" ry="16" fill="#FFD84D" stroke="#E5B800" stroke-width="2"/><path d="M28 16 q6 -6 12 -4" stroke="${G}" stroke-width="3" fill="none"/></svg>`,tomato:`<svg viewBox="0 0 60 60"><circle cx="30" cy="34" r="20" fill="#E84A3C"/><path d="M22 16 l8 6 8 -6 -4 8 h-8z" fill="${G}"/></svg>`,milk:`<svg viewBox="0 0 60 60"><path d="M20 18 h20 l4 10 v26 h-28 v-26z" fill="#fff" stroke="#BFD4E8" stroke-width="2"/><rect x="16" y="32" width="28" height="12" fill="#5BA4E6"/><rect x="22" y="12" width="16" height="6" fill="#5BA4E6"/></svg>`,bread:`<svg viewBox="0 0 60 60"><path d="M10 34 q0 -16 20 -16 q20 0 20 16 v12 h-40z" fill="#D9963F"/><path d="M20 26 l4 4 M28 24 l4 4 M36 26 l4 4" stroke="#A86A25" stroke-width="2"/></svg>`,egg:`<svg viewBox="0 0 60 60"><ellipse cx="24" cy="34" rx="11" ry="14" fill="#F6E7CF"/><ellipse cx="38" cy="36" rx="11" ry="14" fill="#EBD3AE"/></svg>`};
 const prod=[['Hass avocado','$1.99','avocado'],['Lemons, 4 pack','$3.49','lemon'],['Vine tomatoes','$4.29','tomato'],['Whole milk, ½ gal','$3.99','milk']];
 const p1=`<div class="phone and" style="left:0;top:30px"><div class="scr" style="background:#FFFBEF;color:${K}"><div class="notch"></div><div class="sbar"><span>09:41</span><span>▾ ▮▮▮</span></div>
  <div style="padding:4px 16px"><div style="font-size:11px;opacity:.6">Deliver to</div><b style="font-size:13px">Park Slope, Brooklyn ▾</b></div>
  <div style="margin:10px 16px;background:#fff;border-radius:14px;padding:10px 12px;font-size:12px;color:#8C8577;border:1px solid #EFE6CF"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="vertical-align:-1px;margin-right:6px"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>Search 4,000+ products</div>
  <div style="margin:0 16px;height:100px;border-radius:18px;background:${G};color:#fff;padding:14px;position:relative;overflow:hidden"><b style="font:800 18px/1.1 ${F}">Fresh in<br>15 minutes</b><div style="font-size:11px;margin-top:6px">Free delivery over $10</div><div style="position:absolute;right:-6px;bottom:-10px;width:96px">${fruit.avocado}</div></div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:14px 16px 6px">${[['Fruit','lemon'],['Veg','tomato'],['Dairy','milk'],['Bakery','bread']].map(([n,f])=>`<div style="text-align:center;font-size:11px"><div style="height:52px;border-radius:16px;background:#FFF1BF;padding:8px">${fruit[f]}</div>${n}</div>`).join('')}</div>
  <div style="padding:6px 16px;display:flex;justify-content:space-between;font-size:12px"><b>Popular near you</b><span style="color:${G}">See all</span></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 16px">${prod.slice(0,2).map(p=>`<div style="background:#fff;border-radius:14px;padding:10px;border:1px solid #F1E8D0"><div style="height:58px">${fruit[p[2]]}</div><div style="font-size:11.5px;font-weight:600">${p[0]}</div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px"><b style="font-size:12px">${p[1]}</b><span style="width:24px;height:24px;border-radius:8px;background:${Y};display:grid;place-items:center;font-weight:800">+</span></div></div>`).join('')}</div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:58px;background:#fff;display:grid;grid-template-columns:repeat(4,1fr);place-items:center;font-size:10px;border-top:1px solid #F1E8D0">${['Home','Browse','Orders','Account'].map((x,i)=>`<span style="font-weight:${i?400:700};color:${i?'#8C8577':K}">${x}</span>`).join('')}</div></div></div>`;
 const p2=`<div class="phone and" style="left:300px;top:0"><div class="scr" style="background:${Y};color:${K}"><div class="notch"></div><div class="sbar"><span>09:42</span><span>▾ ▮▮▮</span></div>
  <div style="padding:4px 16px;display:flex;justify-content:space-between;font-size:16px"><span>←</span><span>♡</span></div>
  <div class="ffruit" style="width:190px;margin:6px auto 0">${fruit.avocado}</div>
  <div style="position:absolute;left:0;right:0;bottom:0;top:250px;background:#FFFBEF;border-radius:26px 26px 0 0;padding:20px 18px"><div style="font-size:11px;color:${G};font-weight:700">Organic · Mexico</div><div style="font:800 22px ${F};margin-top:2px">Hass avocado</div><div style="font-size:12px;color:#6E6757;margin-top:6px;line-height:1.45">Ripe and ready to eat today. Picked by our team each morning.</div>
   <div style="display:flex;gap:6px;margin-top:12px">${['Ripe now','Ready in 2 days'].map((x,i)=>`<span style="border:1.5px solid ${i?'#E6DCC0':K};border-radius:99px;padding:6px 10px;font-size:11px;font-weight:600">${x}</span>`).join('')}</div>
   <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px"><b style="font:800 24px ${F}">$1.99</b><span style="display:flex;align-items:center;gap:12px;background:#fff;border-radius:12px;padding:6px 10px;border:1px solid #EFE6CF"><b>−</b><b>2</b><b>+</b></span></div>
   <div style="margin-top:16px;height:50px;border-radius:16px;background:${K};color:#fff;display:grid;place-items:center;font:700 14px ${F}">Add to cart · $3.98</div></div></div></div>`;
 const p3=`<div class="phone and" style="left:600px;top:30px"><div class="scr" style="background:#FFFBEF;color:${K}"><div class="notch"></div><div class="sbar"><span>09:43</span><span>▾ ▮▮▮</span></div>
  <div style="padding:4px 16px"><b style="font:800 22px ${F}">Cart</b><div style="font-size:12px;color:#6E6757">5 items</div></div>
  <div style="margin:10px 16px;background:${G};color:#fff;border-radius:14px;padding:12px;display:flex;gap:10px;align-items:center"><span class="fbike" style="display:flex"><svg width="28" height="22" viewBox="0 0 28 22" fill="none" stroke="#fff" stroke-width="2"><circle cx="6" cy="16" r="4"/><circle cx="22" cy="16" r="4"/><path d="M6 16h8l4-8h4M14 16l-3-7H8M18 4h4"/></svg></span><span style="font-size:12px"><b style="display:block;font-size:14px">Arrives in 18 min</b>Rider assigned at checkout</span></div>
  ${prod.map((p,i)=>`<div style="display:flex;gap:10px;align-items:center;padding:8px 16px"><span style="width:44px;height:44px;border-radius:12px;background:#FFF1BF;padding:6px">${fruit[p[2]]}</span><span style="flex:1"><div style="font-size:12.5px;font-weight:600">${p[0]}</div><div style="font-size:11.5px;color:#6E6757">${p[1]}</div></span><span style="font-size:12px;background:#fff;border:1px solid #EFE6CF;border-radius:9px;padding:4px 9px">− ${i?1:2} +</span></div>`).join('')}
  <div style="margin:8px 16px;border-top:1px dashed #E3D8BC;padding-top:10px;display:grid;gap:4px;font-size:12px">${[['Subtotal','$15.75'],['Delivery','Free'],['Total','$15.75']].map((r,i)=>`<div style="display:flex;justify-content:space-between;${i==2?'font-weight:800;font-size:14px':''}"><span>${r[0]}</span><span>${r[1]}</span></div>`).join('')}</div>
  <div style="position:absolute;left:16px;right:16px;bottom:18px;height:50px;border-radius:16px;background:${K};color:#fff;display:grid;place-items:center;font:700 14px ${F}">Pay with Google Pay · $15.75</div></div></div>`;
 return p1+p2+p3;};

/* Stride: running, watchOS + iOS */
M.stride=()=>{
 const ring=(r,col,pct,w=12)=>{const C=2*Math.PI*r;return `<circle r="${r}" cx="75" cy="75" fill="none" stroke="${col}" stroke-opacity=".22" stroke-width="${w}"/><circle class="sring" data-p="${pct}" r="${r}" cx="75" cy="75" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${(C*(1-pct)).toFixed(1)}" data-c="${C}" transform="rotate(-90 75 75)"/>`};
 const watch=`<div style="position:absolute;left:10px;top:70px;width:250px">
  <div style="width:150px;height:110px;margin:0 auto;background:linear-gradient(90deg,#2A2A2E,#3A3A40,#2A2A2E);border-radius:22px 22px 0 0"></div>
  <div style="width:230px;height:276px;border-radius:58px;background:#1A1A1D;padding:12px;margin:-30px auto 0;box-shadow:0 40px 60px -30px rgba(0,0,0,.7),inset 0 0 0 2px #444;position:relative"><i style="position:absolute;right:-9px;top:70px;width:10px;height:44px;border-radius:5px;background:#555"></i><div style="height:100%;border-radius:46px;background:#000;color:#fff;padding:16px 14px;font:13px ${F};display:flex;flex-direction:column;align-items:center">
   <div style="align-self:stretch;display:flex;justify-content:space-between;font-size:12px"><b style="color:#FF4D2E">Outdoor run</b><span>7:12</span></div>
   <div style="font:800 46px/1 ${F};font-variation-settings:'wdth' 80;margin-top:8px;letter-spacing:-.02em"><span class="skm">4.02</span><span style="font-size:18px;opacity:.6"> mi</span></div>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 16px;margin-top:10px;align-self:stretch;font-size:11px">${[['Pace',`8'16"`,'#FFD43B'],['Heart','<span class="shr">152</span> bpm','#FF4D2E'],['Time','32:58','#fff'],['Cadence','172 spm','#5CE1E6']].map(([a,b,c])=>`<div><div style="opacity:.55">${a}</div><b style="font-size:16px;color:${c}">${b}</b></div>`).join('')}</div>
   <div style="margin-top:auto;display:flex;gap:4px;align-items:flex-end;height:26px;align-self:stretch">${Array.from({length:22},(_,k)=>`<i class="shrb" style="flex:1;border-radius:2px;background:${k>15?'#FF4D2E':'#5A2A22'};height:${30+Math.round(Math.abs(Math.sin(k*.7))*60+k*1.5)}%"></i>`).join('')}</div></div></div>
  <div style="width:150px;height:110px;margin:-30px auto 0;background:linear-gradient(90deg,#2A2A2E,#3A3A40,#2A2A2E);border-radius:0 0 22px 22px;position:relative;z-index:-1"></div></div>`;
 const ph=`<div class="phone" style="left:300px;top:10px"><div class="scr" style="background:#0E0E10;color:#F4F4F6"><div class="notch"></div><div class="sbar"><span>7:45</span><span>5G ▮▮▮</span></div>
  <div style="padding:4px 18px"><div style="font-size:12px;opacity:.6">Today · Golden Gate Park loop</div><div style="font:800 24px ${F}">Morning run</div></div>
  <div style="margin:10px 14px;height:170px;border-radius:18px;background:#1B1C20;position:relative;overflow:hidden"><svg viewBox="0 0 234 170" style="position:absolute;inset:0;width:100%;height:100%">${Array.from({length:9},(_,k)=>`<path d="M${k*30-20} 0 L${k*30+40} 170" stroke="#26282E" stroke-width="8"/>`).join('')}<path d="M0 120 Q60 90 120 110 T234 70" stroke="#263A33" stroke-width="18" fill="none"/><path class="sroute" d="M40 130 C50 80 90 60 120 70 S170 40 190 60 S200 120 160 130 S80 150 40 130" fill="none" stroke="#FF4D2E" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="130" r="6" fill="#fff" stroke="#FF4D2E" stroke-width="3"/></svg></div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:4px 14px">${[['Distance','4.02 mi'],['Avg pace',`8'16"`],['Calories','412']].map(([a,b])=>`<div style="background:#1B1C20;border-radius:14px;padding:10px"><div style="font-size:10.5px;opacity:.55">${a}</div><b style="font-size:14px">${b}</b></div>`).join('')}</div>
  <div style="padding:12px 16px 4px;font-size:12px;font-weight:650">Splits</div>
  ${[[1,`8'34"`,74],[2,`8'21"`,82],[3,`8'09"`,90],[4,`8'02"`,96]].map(s=>`<div style="display:grid;grid-template-columns:20px 44px 1fr;gap:10px;align-items:center;padding:4px 16px;font-size:12px"><span style="opacity:.55">${s[0]}</span><b>${s[1]}</b><div style="height:8px;border-radius:4px;background:#1B1C20"><div style="height:100%;width:${s[2]}%;border-radius:4px;background:linear-gradient(90deg,#FF4D2E,#FFD43B)"></div></div></div>`).join('')}
  <div style="margin:10px 14px;display:flex;align-items:center;gap:10px;background:#1B1C20;border-radius:16px;padding:10px"><svg width="54" height="54" viewBox="0 0 150 150">${ring(62,'#FF4D2E',.82,16)}${ring(42,'#C6F432',.64,16)}${ring(22,'#5CE1E6',.9,16)}</svg><span style="font-size:12px"><b style="display:block;font-size:13px">Weekly goal</b>13.3 of 20 mi</span></div></div></div>`;
 return watch+ph;};

/* ================= DATA ================= */
const P=[
 {id:'loop',name:'Loop',L:'duo',w:600,h:620,c:'#0E1F1A',t:'#C8F7DC',kind:'iOS app',ind:'Fintech',year:'2026',
  line:'A neobank for US freelancers and creators that shows what’s safe to spend and sets aside taxes automatically.',
  kpi:['3 taps','to send money to anyone in contacts'],
  brief:'Design an MVP mobile bank for the 60 million Americans who freelance, with instant client payouts and automatic tax set-aside as launch features.',
  problem:'Freelancers get paid irregularly and owe quarterly taxes, but their banking apps show one balance and treat every dollar as spendable. Many find out in April that they spent their tax money.',
  users:[['Sofia, 27','Content creator, Austin','Paid by four brands on different schedules. Wants to know what she can actually spend this week.'],['Kevin, 31','Freelance photographer, Chicago','Irregular income. Needs rent and quarterly taxes covered before he spends the rest.']],
  flow:['Client pays','Taxes auto-saved','See safe-to-spend','Tap Send','Confirm with Face ID'],
  decisions:['Lead with a single “safe to spend” figure under the balance, not a list of accounts','A Taxes pot sits beside Send as a first-class action, with a percentage you set once','Spending insights use one donut and plain-language nudges instead of a chart per category','Dark, card-forward identity that feels premium without looking like a credit card ad'],
  measure:[['< 3 min','to open an account with ID scan'],['3 taps','to send to a saved contact'],['70%','of users opening Insights weekly']],
  deliver:'Brand identity, information architecture, 40+ iOS screens, interactive prototype'},
 {id:'hireline',name:'Hireline',L:'wide',w:1000,h:600,c:'#F1EFFF',t:'#1B1446',kind:'Web app',ind:'HR tech · B2B SaaS',year:'2026',
  line:'An applicant tracking system where AI does the first read of every résumé, and recruiters stay in charge of every decision.',
  kpi:['50%','less time spent screening per role'],
  brief:'Design the core recruiter workspace for a hiring platform serving US companies of 50 to 500 employees, with AI-assisted screening as the headline feature.',
  problem:'Recruiters open hundreds of résumés per role and switch between spreadsheets, email and calendars. Existing ATS tools are dense, slow and hide the one question that matters: who should I talk to next?',
  users:[['Ana, 34','In-house recruiter, Austin','Runs 12 open roles at once. Lives in the pipeline view and needs to move people forward fast.'],['Daniel, 41','Hiring manager, Denver','Reviews shortlists between meetings. Wants a clear reason behind every recommendation.']],
  flow:['Post role','AI ranks applicants','Review shortlist','Schedule interview','Send offer'],
  decisions:['Every AI match score comes with a one-line reason and a named gap, so it can be challenged','Kanban pipeline with candidate details in a side panel, so recruiters never lose their place','Interview loop shown as a checklist on each candidate, with scheduling one click away','Calm indigo-on-white system that keeps dense data readable for an eight-hour day'],
  measure:[['50%','less screening time per role'],['2 clicks','from shortlist to scheduled interview'],['90%','of AI picks reviewed with a reason shown']],
  deliver:'Research plan, user flows, design system, desktop web app UI, prototype'},
 {id:'lumen',name:'Lumen Air',L:'rev',w:600,h:600,c:'#DCE7FF',t:'#0B1F4D',kind:'iOS app + Wallet',ind:'Travel · Aviation',year:'2025',
  line:'A booking and day-of-travel app for a US airline, where the whole trip lives on one screen from search to boarding.',
  kpi:['90 s','from search to booked seat'],
  brief:'Redesign the mobile booking and check-in experience for a mid-size US carrier flying to 40 domestic cities.',
  problem:'Airline apps bury fares in tables, upsell at every step and make check-in a separate chore. Travelers abandon mobile booking to finish on desktop, or wait in line at the airport.',
  users:[['Maya, 29','Weekend traveler, San Francisco','Books cross-country trips on her phone during her commute. Price-sensitive and hates surprise bag fees.'],['Robert, 58','Consultant, Dallas','Flies weekly. Wants his usual aisle seat, lounge access and a boarding pass that works without signal.']],
  flow:['Search route','Compare fares','Pick seat','Pay','Boarding pass in Wallet'],
  decisions:['Three clear fare cards that say what you get in plain words, instead of a comparison table','Seat map built into the booking flow, not a separate upsell step','Boarding pass designed for Apple Wallet, with gate, group and boarding time readable at arm’s length','A sky-blue and coral brand that feels warm and modern rather than corporate'],
  measure:[['90 s','search to booked seat'],['−30%','drop-off at the fare step'],['1 tap','to add the pass to Wallet']],
  deliver:'Brand refresh, booking flow, seat map, check-in, Wallet pass, prototype'},
 {id:'mare',name:'Maré Malibu',L:'wide',w:1000,h:620,c:'#2B211B',t:'#EBDCC4',kind:'Responsive website',ind:'Hospitality',year:'2025',
  line:'A boutique resort website that sells the feeling of the stay first, then makes booking direct easier than any travel site.',
  kpi:['+25%','direct bookings, the brief’s target'],
  brief:'Design the website for a 48-room boutique resort in Malibu that wants to grow direct bookings and rely less on online travel agencies.',
  problem:'Independent hotels lose 15 to 25% of every booking to travel-agency commission, yet their own sites are slow, photo-heavy brochures where the booking button opens a clunky third-party engine.',
  users:[['Clara, 36','LA weekender','Plans a quiet escape up the coast. Compares the resort site with Expedia-style apps on price and perks.'],['James & Lin','Honeymooners from New York','Looking for something special. Want to see the rooms, the food and the spa before committing.']],
  flow:['Land on hero','Pick dates','Compare rooms','Add experiences','Book direct'],
  decisions:['Booking bar overlaps the hero so dates can be entered in the first second','Rooms shown with “from” prices and a member rate that beats travel-site pricing','Editorial serif and warm sand palette drawn from the California coastline','Experiences (spa, dining, surf lessons) sold as add-ons inside the booking, not on separate pages'],
  measure:[['+25%','direct booking share'],['< 2 s','largest content paint on mobile'],['4 steps','from dates to confirmation']],
  deliver:'Art direction, sitemap, responsive web design for desktop, tablet and mobile, booking flow'},
 {id:'fresco',name:'Fresco',L:'wide',w:880,h:600,c:'#FFD84D',t:'#1E1A12',kind:'Android app',ind:'Retail · Quick commerce',year:'2026',
  line:'A 15-minute grocery delivery app for New York that feels as quick and cheerful as the service it promises.',
  kpi:['< 45 s','from opening the app to checkout'],
  brief:'Design the customer app for a quick-commerce grocery start-up launching dark stores across Brooklyn and Manhattan.',
  problem:'Grocery apps are built like warehouses: endless lists, tiny photos and checkout flows that ask for everything twice. For a top-up shop of five items, speed is the whole product.',
  users:[['Hannah, 33','Working parent, Brooklyn','Orders milk, fruit and bread twice a week, usually one-handed while holding a toddler.'],['Jordan, 24','Grad student, Manhattan','Orders snacks late at night. Watches every dollar and loves a promo code.']],
  flow:['Open app','Reorder or search','Add to cart','Pick delivery slot','Pay with Google Pay'],
  decisions:['Illustrated product art and big tap targets that work one-handed','Live delivery estimate shown in the cart before payment, not after','Google Pay and Apple Pay as the default, with a saved card second','Sunny yellow brand with a green “fresh” accent, distinct from grey supermarket apps'],
  measure:[['< 45 s','open to checkout for a repeat order'],['5 taps','to reorder last week’s cart'],['+15%','cart size from smart add-ons']],
  deliver:'Brand identity, illustration style, Android app UI, checkout flow, prototype'},
 {id:'stride',name:'Stride',L:'duo',w:600,h:600,c:'#0A0A0B',t:'#FF6B4A',kind:'watchOS + iOS',ind:'Health · Wearables',year:'2026',
  line:'A running companion that shows only what matters mid-run on the wrist, and tells the full story afterwards on the phone.',
  kpi:['1 glance','to read pace, heart rate and distance'],
  brief:'Design a running app for Apple Watch and iPhone aimed at recreational runners training for their first 10K or half marathon.',
  problem:'Running apps cram a dashboard onto a 45 mm screen. Mid-run, runners squint at tiny numbers, and afterwards the data is a wall of charts with no advice on what to do next.',
  users:[['Joana, 30','New runner, Chicago','Training for her first half marathon. Needs encouragement and a plan, not raw data.'],['Marcus, 38','Club runner, San Francisco','Runs five days a week. Wants accurate mile splits and heart-rate zones at a glance.']],
  flow:['Start on watch','Glance at pace','Haptic split alert','Finish run','Review on phone'],
  decisions:['Watch shows four metrics at most, with distance large enough to read at running pace','Heart-rate zone bars shift colour so effort can be read without numbers','Haptic taps announce each mile so runners don’t need to look','Phone summary leads with the route map and splits, then one plain-language coaching tip'],
  measure:[['1 glance','to read key metrics'],['4 weeks','average retention target'],['80%','of runs reviewed on phone']],
  deliver:'watchOS and iOS UI, complication design, motion specs, prototype'}
];
const STEPS=[
 ['Research','Discover','Surveys, focus groups and a close look at competitors, so the brief is grounded in what people actually do.',['Surveys','Focus groups','Market research']],
 ['Personas & journeys','Define','Turning research into personas and user journeys that the whole team can point to when decisions get hard.',['Personas','Journeys','Problem framing']],
 ['Structure','Ideate','Information architecture, navigation and user flows, with clear calls to action at every step.',['IA','User flows','Wireframes']],
 ['Visual design','Design','UI and brand identity together: logo, colour, type and imagery applied consistently across every screen.',['UI design','Branding','Design system']],
 ['Prototype & test','Validate','Clickable prototypes tested with real users and reviewed with stakeholders, then refined round after round.',['Prototypes','User testing','Iteration']],
 ['Launch','Deliver','Responsive specs for desktop, tablet and mobile, and close work with developers through launch.',['Specs','Responsive','Hand-off']]
];

/* ================= RENDER ================= */
const vis=(p)=>`<div class="float"><div class="stage" data-w="${p.w}" data-h="${p.h}" style="width:${p.w}px;height:${p.h}px">${M[p.id]()}</div></div>`;
$('#pidx').innerHTML=P.map((p,i)=>`<button data-jump="${i}"><i style="background:${p.c};box-shadow:inset 0 0 0 6px ${p.t}"></i>${p.name}</button>`).join('');
$('#stack').innerHTML=P.map((p,i)=>`<article class="card L-${p.L}" id="card-${p.id}" style="--c:${p.c};--t:${p.t}" data-i="${i}" data-spec aria-labelledby="cn${i}">
  <div class="card-shade"></div>
  <div class="ctext"><div class="cmeta"><span>${p.ind}</span><span>${p.kind}</span><span>Concept ${p.year}</span></div>
   <div><h3 class="cname" id="cn${i}">${p.name}</h3></div><p class="cline">${p.line}</p>
   <div class="ckpi"><b>${p.kpi[0]}</b><span>Target: ${p.kpi[1]}</span></div>
   <button class="copen" data-open="${i}">Read case study <span aria-hidden="true">→</span></button></div>
  <div class="cvis">${vis(p)}</div></article>`).join('');
$('#ptrack').insertAdjacentHTML('beforeend',STEPS.map(s=>`<div class="step"><div class="anchor"></div><span class="wk mono">${s[1]}</span><h3>${s[0]}</h3><p>${s[2]}</p><div class="tools">${s[3].map(t=>`<span>${t}</span>`).join('')}</div></div>`).join(''));
const words=['UX research','Digital strategy','Branding & identity','UI design','Digital innovation','Prototyping','Art direction'];
const mk=a=>{const h=a.map(w=>`<span>${w}<em>✕</em></span>`).join('');return h+h};
$('#m1').innerHTML=mk(words);$('#m2').innerHTML=mk([...words].reverse());
const TOK=[['#E2266A','Redline'],['#2D55F5','Select'],['#101217','Ink'],['#D7DAE1','Canvas']];
$('#tokens').innerHTML=TOK.map(([h,n])=>`<button class="tok" style="background:${h};box-shadow:inset 0 0 0 1px rgba(0,0,0,.1)" data-h="${h}" aria-label="Copy ${n} ${h}"><span>${h}</span></button>`).join('');

/* ================= FIT mockups to their box ================= */
const fitOne=(fl)=>{const st=fl.querySelector('.stage');const w=+st.dataset.w,h=+st.dataset.h;const box=fl.parentElement;const cs=getComputedStyle(box);
 const cw=box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);const ch=box.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
 const card=fl.closest('.card');const stacked=innerWidth<=860||!card;let s;
 if(stacked)s=Math.min(1,cw/w);
 else if(card.classList.contains('L-wide'))s=Math.min(cw*.92/w,1.05);
 else s=Math.min(cw*.9/w,ch*.9/h);
 s=Math.max(s,.2);st.style.transform=`scale(${s})`;fl.style.width=w*s+'px';fl.style.height=h*s+'px';
 if(card&&!stacked&&card.classList.contains('L-wide'))fl.style.marginTop='8px';};
const fitAll=()=>$$('.float').forEach(fitOne);

/* ================= clock, specs, ruler ================= */
const tick=()=>{try{$('#clock').textContent='Macau '+new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Macau',hour:'2-digit',minute:'2-digit'}).format(new Date())}catch(e){}};tick();setInterval(tick,30000);
const dims=()=>$$('[data-spec]').forEach(el=>{const r=el.getBoundingClientRect();el.dataset.dim=`W ${Math.round(r.width)} · H ${Math.round(r.height)}`});
$('#specT').addEventListener('click',e=>{const b=e.currentTarget,on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);document.body.classList.toggle('spec-on',on);dims();b.firstChild.textContent=on?'Hide specs ':'Show specs '});
const fd=()=>{$('#fdim').textContent=`${innerWidth} × ${innerHeight}`};fd();
const ruler=()=>{const max=document.documentElement.scrollHeight-innerHeight,y=scrollY;$('#rmark').style.left=(max>0?y/max*100:0)+'%';$('#rread').textContent='Y '+Math.round(y).toLocaleString('en-US')};
addEventListener('scroll',ruler,{passive:true});ruler();

/* ================= process path ================= */
const drawPath=()=>{const tr=$('#ptrack'),svg=$('#ppath'),as=$$('.anchor',tr);if(!as.length)return;const tb=tr.getBoundingClientRect();
 const pts=as.map(a=>{const r=a.getBoundingClientRect();return[r.left-tb.left+r.width/2,r.top-tb.top+r.height/2]});
 svg.setAttribute('width',tr.scrollWidth);svg.setAttribute('height',tr.scrollHeight);
 let d=`M${pts[0][0]-200} ${pts[0][1]}`,prev=[pts[0][0]-200,pts[0][1]];
 pts.forEach(p=>{const dx=(p[0]-prev[0])*.5;d+=` C${prev[0]+dx} ${prev[1]} ${p[0]-dx} ${p[1]} ${p[0]} ${p[1]}`;prev=p});
 d+=` C${prev[0]+120} ${prev[1]} ${prev[0]+200} ${prev[1]-60} ${prev[0]+320} ${prev[1]-60}`;
 const pp=$('#pp');pp.setAttribute('d',d);const L=pp.getTotalLength();pp.style.strokeDasharray=L;pp.dataset.l=L;if(!hasG||reduced)pp.style.strokeDashoffset=0;};

/* ================= case dialog ================= */
const dlg=$('#case');let lenis=null;
const openCase=i=>{const p=P[i],n=P.length,pv=P[(i+n-1)%n],nx=P[(i+1)%n];dlg.style.setProperty('--c',p.c);dlg.style.setProperty('--t',p.t);
 dlg.innerHTML=`<div class="chero"><button class="cx" aria-label="Close case study" data-close>×</button><div class="cmeta" style="margin-bottom:16px"><span>${p.ind}</span><span>${p.kind}</span><span>Concept ${p.year}</span></div><h2 id="caseh">${p.name}</h2><p>${p.line}</p>
  <dl class="cfacts"><div><dt>Role</dt><dd>UX, UI, branding</dd></div><div><dt>Platform</dt><dd>${p.kind}</dd></div><div><dt>Year</dt><dd>${p.year}</dd></div><div><dt>Deliverables</dt><dd>${p.deliver}</dd></div></dl></div>
 <div class="cshow">${vis(p)}</div>
 <div class="cbody"><div class="full"><h3>The brief</h3><p>${p.brief}</p></div>
  <div class="full"><h3>The problem</h3><p>${p.problem}</p></div>
  <div class="full"><h3>Who it's for</h3><div class="pers">${p.users.map(u=>`<div><b>${u[0]}</b><small>${u[1]}</small><p>${u[2]}</p></div>`).join('')}</div></div>
  <div class="full"><h3>Core flow</h3><div class="cflow">${p.flow.map((f,k)=>`${k?'<i aria-hidden="true">→</i>':''}<span>${f}</span>`).join('')}</div></div>
  <div class="full"><h3>Key design decisions</h3><ul>${p.decisions.map(x=>`<li>${x}</li>`).join('')}</ul></div>
  <div class="full"><h3>How I'd measure success</h3><div class="kpis">${p.measure.map(m=>`<div><b>${m[0]}</b><span>${m[1]}</span></div>`).join('')}</div><p class="mono" style="color:var(--mute);margin-top:10px">Concept project: these are design targets, not reported results.</p></div></div>
 <div class="cnav"><button class="btn ghost" data-go="${(i+n-1)%n}">← ${pv.name}</button><button class="btn" data-go="${(i+1)%n}">${nx.name} →</button></div>`;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;fitOne(dlg.querySelector('.float'));
 if(hasG&&!reduced)gsap.from(dlg.querySelectorAll('.chero h2,.chero p,.cfacts,.cshow .float,.cbody>div'),{y:30,opacity:0,stagger:.05,duration:.7,ease:'power3.out'});};
$('#stack').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)openCase(+c.dataset.i)});
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))dlg.close();const g=e.target.closest('[data-go]');if(g)openCase(+g.dataset.go)});
$('#pidx').addEventListener('click',e=>{const b=e.target.closest('[data-jump]');if(!b)return;const el=$$('.card')[+b.dataset.jump];
 const y=el.parentElement.getBoundingClientRect().top+scrollY+[...el.parentElement.children].indexOf(el)*(innerWidth>860?innerHeight*.82:el.offsetHeight)-90;
 if(innerWidth>860){if(lenis)lenis.scrollTo(Math.max(0,y),{duration:1.4});else scrollTo({top:y,behavior:'smooth'})}else el.scrollIntoView({behavior:'smooth'})});

/* ================= lab ================= */
$('#sw').addEventListener('click',e=>{const b=e.currentTarget;b.setAttribute('aria-checked',b.getAttribute('aria-checked')!=='true')});
let likes=128;$('#like').addEventListener('click',e=>{const b=e.currentTarget,on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);likes+=on?1:-1;$('#likec').textContent=likes+' appreciations';
 if(on&&hasG&&!reduced){for(let k=0;k<10;k++){const d=document.createElement('i');d.className='burst';b.appendChild(d);const a=k/10*Math.PI*2;gsap.to(d,{x:Math.cos(a)*44,y:Math.sin(a)*44,opacity:0,scale:.3,duration:.6,ease:'power2.out',onComplete:()=>d.remove()})}gsap.fromTo(b,{scale:.8},{scale:1,duration:.6,ease:'elastic.out(1.2,.4)'})}});
$('#wdr').addEventListener('input',e=>{$('#wdd').style.setProperty('--wd',e.target.value);$('#wdv').textContent=e.target.value});
$('#save').addEventListener('click',e=>{const b=e.currentTarget,t=b.querySelector('span');if(b.dataset.s!=='idle')return;b.dataset.s='saving';t.textContent='Saving';setTimeout(()=>{b.dataset.s='saved';t.textContent='Saved';setTimeout(()=>{b.dataset.s='idle';t.textContent='Save changes'},1600)},1300)});
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),1600)};
$('#tokens').addEventListener('click',async e=>{const b=e.target.closest('.tok');if(!b)return;try{await navigator.clipboard.writeText(b.dataset.h);toast('Copied '+b.dataset.h)}catch(x){toast(b.dataset.h+' (copy blocked)')}});
$('#copyMail').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText($('#email').textContent);b.textContent='Copied'}catch(x){b.textContent='Select the address to copy'}setTimeout(()=>b.textContent='Copy email',1800)});
{const c=$('#dragc');let sx=0,sy=0,lx=0,dn=false;
 c.addEventListener('pointerdown',e=>{dn=true;c.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;lx=e.clientX;c.style.cursor='grabbing';if(hasG)gsap.killTweensOf(c);c.style.transform=''});
 c.addEventListener('pointermove',e=>{if(!dn)return;const v=e.clientX-lx;lx=e.clientX;c.style.transform=`translate(${e.clientX-sx}px,${e.clientY-sy}px) rotate(${Math.max(-18,Math.min(18,v*1.6))}deg)`});
 const up=e=>{if(!dn)return;dn=false;c.style.cursor='grab';const x=e.clientX-sx,y=e.clientY-sy;c.style.transform='';if(hasG&&!reduced){gsap.set(c,{x,y,rotation:0});gsap.to(c,{x:0,y:0,duration:1,ease:'elastic.out(1,.45)'})}};
 c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);}

/* ================= split text ================= */
$$('.split').forEach(h=>{h.innerHTML=h.textContent.split(' ').map(w=>`<span class="wd"><span>${w}</span></span>`).join(' ')});
$$('[data-words]').forEach(el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ')});
/* word reveal driven by each element's live position, so it never depends on stale measurements */
if(!reduced){document.documentElement.classList.add('js-words');
 const wordEls=$$('[data-words]').map(el=>({el,ws:[...el.querySelectorAll('.w')]}));
 const upd=()=>{const vh=innerHeight;wordEls.forEach(({el,ws})=>{const r=el.getBoundingClientRect();
   const start=vh*.88,end=vh*(el.id==='manifesto'?.35:.62);
   const p=Math.min(1,Math.max(0,(start-r.top)/(start-end+r.height*.6)));
   const n=ws.length;ws.forEach((w,k)=>{const t=Math.min(1,Math.max(0,p*n*1.15-k));w.style.setProperty('--o',(0.18+0.82*t).toFixed(2))})})};
 const loopW=()=>{upd();requestAnimationFrame(loopW)};requestAnimationFrame(loopW);}

/* ================= anchors ================= */
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=a.getAttribute('href');const el=t==='#top'?document.body:$(t);if(!el)return;e.preventDefault();if(lenis)lenis.scrollTo(t==='#top'?0:el,{offset:-70,duration:1.4});else(t==='#top'?scrollTo({top:0,behavior:'smooth'}):el.scrollIntoView({behavior:reduced?'auto':'smooth'}))});

fitAll();drawPath();
const ro=new ResizeObserver(()=>{fitAll()});$$('.cvis').forEach(c=>ro.observe(c));
addEventListener('resize',()=>{fd();drawPath();if(document.body.classList.contains('spec-on'))dims()});
document.fonts&&document.fonts.ready.then(()=>{drawPath();fitAll()});

/* ================= MOTION ================= */
if(hasG&&!reduced){
 gsap.registerPlugin(ScrollTrigger);
 if(typeof Lenis!=='undefined'){lenis=new Lenis({lerp:.1,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}

 const ob={w:0,h:0};
 gsap.timeline({defaults:{ease:'power3.inOut'}})
  .fromTo('#lbox',{scale:.1},{scale:1,duration:.8,ease:'expo.out'})
  .to(ob,{w:1440,h:900,duration:.8,ease:'power2.out',onUpdate:()=>$('#ldim').textContent=`${Math.round(ob.w)} × ${Math.round(ob.h)}`},0)
  .to('#loader',{clipPath:'inset(0 0 100% 0)',duration:.7},'+=.15')
  .set('#loader',{display:'none'})
  .from('#board',{y:60,scale:.96,opacity:0,duration:1,ease:'expo.out'},'-=.45')
  .from('.role span',{y:16,opacity:0,stagger:.06,duration:.6,ease:'power3.out'},'-=.8')
  .from('.h1 .ln>span',{yPercent:110,opacity:0,stagger:.09,duration:1,ease:'expo.out'},'-=.7')
  .from('.sel i,.sel-dim',{scale:0,opacity:0,stagger:.04,duration:.4,ease:'back.out(2)'},'-=.5')
  .from('.hero-base>*',{y:24,opacity:0,stagger:.1,duration:.8,ease:'power3.out'},'-=.5')
  .from('.insp',{x:40,opacity:0,duration:.8,ease:'expo.out'},'-=.6')
  .from('.nav',{yPercent:-100,duration:.7,ease:'power3.out'},'-=.8')
  .add(startCursors);

 function startCursors(){
  const board=$('#board');if(innerWidth<760)return;
  const A=$('#curA'),B=$('#curB'),l2=$('#l2'),pin=$('#pin'),sd=$('#seldim'),l3=$('#l3'),s=$('#selw');
  const rel=(el,fx,fy)=>{const b=board.getBoundingClientRect(),r=el.getBoundingClientRect();return{x:r.left-b.left+r.width*fx,y:r.top-b.top+r.height*fy}};
  const wv={w:100};const setW=()=>{l2.style.setProperty('--w',wv.w.toFixed(1));l2.style.transition='none';sd.textContent=`W ${Math.round(s.getBoundingClientRect().width)} · wdth ${Math.round(wv.w)}`;$('#iw').textContent='wdth '+Math.round(wv.w);$('#ibar').style.width=((wv.w-62)/63*100).toFixed(1)+'%'};
  gsap.set(A,{x:board.clientWidth*.7,y:board.clientHeight*.9});gsap.set(B,{x:board.clientWidth*.62,y:board.clientHeight*.12});
  const loop=()=>{const h=rel(s,1,.55),t3=rel(l3,.9,.3);
   gsap.timeline({onComplete:loop})
    .to(A,{x:h.x,y:h.y,duration:1.4,ease:'power2.inOut'})
    .to(wv,{w:125,duration:1.1,ease:'power2.inOut',onUpdate:setW})
    .to(A,{x:()=>rel(s,1,.55).x,duration:1.1,ease:'power2.inOut'},'<')
    .to(B,{x:t3.x,y:t3.y,duration:1.6,ease:'power2.inOut'},'<')
    .set(pin,{x:t3.x+18,y:t3.y-40})
    .to(pin,{opacity:1,y:'-=10',duration:.4,ease:'back.out(2)'})
    .to(wv,{w:80,duration:1,ease:'power3.inOut',onUpdate:setW},'+=.4')
    .to(A,{x:()=>s.getBoundingClientRect().right-board.getBoundingClientRect().left,duration:1,ease:'power3.inOut'},'<')
    .to(wv,{w:100,duration:.9,ease:'power2.out',onUpdate:setW},'+=.3')
    .to(A,{x:()=>rel(s,1,.55).x,duration:.9,ease:'power2.out'},'<')
    .to(pin,{opacity:0,duration:.3},'+=1.2')
    .to(A,{x:board.clientWidth*.3,y:board.clientHeight*.86,duration:1.6,ease:'power2.inOut'})
    .to(B,{x:board.clientWidth*.6,y:board.clientHeight*.14,duration:1.8,ease:'power2.inOut'},'<')
    .to({},{duration:1});};
  loop();}

 const board=$('#board');board.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=board.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;$('#l1').style.setProperty('--w',(72+x*40).toFixed(0));$('#l3').style.setProperty('--w',(112-x*40).toFixed(0))});
 board.addEventListener('pointerleave',()=>{$('#l1').style.setProperty('--w',100);$('#l3').style.setProperty('--w',100)});
 gsap.to('.h1',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

 const rows=[[$('#m1'),-1],[$('#m2'),1]],pos=[0,0];let boost=0;
 ScrollTrigger.create({onUpdate:s=>{boost=gsap.utils.clamp(-14,14,s.getVelocity()/220)}});
 gsap.ticker.add(()=>{boost*=.93;rows.forEach(([el,d],k)=>{const half=el.scrollWidth/2;pos[k]+=d*(0.6+Math.abs(boost))*(boost<0?-1:1);if(pos[k]<=-half)pos[k]+=half;if(pos[k]>0)pos[k]-=half;el.style.transform=`translate3d(${pos[k]}px,0,0)`})});

 $$('.split').forEach(h=>gsap.from(h.querySelectorAll('.wd>span'),{yPercent:105,duration:1,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 85%'}}));
 $$('.shead .sub').forEach(s=>gsap.from(s,{y:30,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 88%'}}));
 gsap.from('.pidx button',{y:20,opacity:0,stagger:.05,duration:.6,ease:'power3.out',scrollTrigger:{trigger:'.pidx',start:'top 90%'}});

 const mmq=gsap.matchMedia();
 mmq.add('(min-width: 861px)',()=>{
  const cards=$$('.card');cards.forEach((c,i)=>{c.style.top=(96+i*14)+'px';
   if(i<cards.length-1){const st={trigger:cards[i+1],start:'top bottom',end:()=>`top ${96+(i+1)*14}px`,scrub:true};
    gsap.to(c,{scale:.9-(cards.length-i)*.005,ease:'none',scrollTrigger:st});
    gsap.to(c.querySelector('.card-shade'),{opacity:.4,ease:'none',scrollTrigger:{...st}})}
   const fl=c.querySelector('.float');const wide=c.classList.contains('L-wide');
   gsap.fromTo(fl,{y:wide?120:80,rotate:wide?0:-3},{y:wide?0:-20,rotate:wide?0:1.5,ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'top 100px',scrub:true}});});
  return()=>$$('.card').forEach(c=>c.style.top='');
 });
 $$('.card').forEach(c=>gsap.from(c.querySelectorAll('.cmeta span,.cname,.cline,.ckpi,.copen'),{y:40,opacity:0,stagger:.06,duration:.9,ease:'expo.out',scrollTrigger:{trigger:c,start:'top 70%'}}));
 $$('.card').forEach(c=>{const st=c.querySelector('.stage');c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   [...st.children].forEach((ch,k)=>gsap.to(ch,{x:x*(14+k*14),y:y*(10+k*10),duration:.8,ease:'power2.out'}))});
  c.addEventListener('pointerleave',()=>gsap.to(st.children,{x:0,y:0,duration:1,ease:'power3.out'}))});

 /* mockup micro-animations */
 const bal={v:0};gsap.to(bal,{v:24860,duration:2,ease:'power3.out',onUpdate:()=>$$('.lbal').forEach(e=>e.textContent=Math.round(bal.v).toLocaleString('en-US')),scrollTrigger:{trigger:'#card-loop',start:'top 75%'}});
 gsap.from('#card-loop .ldon',{strokeDasharray:'0 400',duration:1.6,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'#card-loop',start:'top 60%'}});
 gsap.from('#card-loop .lbar,#card-hireline .hbar',{width:0,duration:1.4,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:'#card-loop',start:'top 60%'}});
 gsap.from('#card-hireline .hbar',{width:0,duration:1.4,stagger:.05,ease:'expo.out',scrollTrigger:{trigger:'#card-hireline',start:'top 60%'}});
 gsap.fromTo('.lplane',{x:2,y:24},{keyframes:[{x:38,y:2},{x:72,y:24}],duration:3.2,repeat:-1,ease:'none'});
 gsap.to('.msun',{attr:{cy:170},duration:5,yoyo:true,repeat:-1,ease:'sine.inOut'});
 gsap.to('.mwave',{x:'+=30',opacity:.15,duration:2.6,yoyo:true,repeat:-1,stagger:.2,ease:'sine.inOut'});
 gsap.to('.ffruit',{y:-10,rotate:6,duration:2,yoyo:true,repeat:-1,ease:'sine.inOut'});
 gsap.to('.fbike',{x:6,duration:.5,yoyo:true,repeat:-1,ease:'sine.inOut'});
 $$('.sroute').forEach(r=>{const L=r.getTotalLength();gsap.fromTo(r,{strokeDasharray:L,strokeDashoffset:L},{strokeDashoffset:0,duration:2.4,ease:'power2.inOut',scrollTrigger:{trigger:r.closest('.card')||r,start:'top 60%'}})});
 gsap.from('.sring',{strokeDashoffset:(i,el)=>+el.dataset.c,duration:1.8,stagger:.15,ease:'power3.out',scrollTrigger:{trigger:'#card-stride',start:'top 60%'}});
 const hr={v:148};gsap.to(hr,{v:158,duration:1.6,yoyo:true,repeat:-1,ease:'sine.inOut',onUpdate:()=>$$('.shr').forEach(e=>e.textContent=Math.round(hr.v))});
 const km={v:3.98};gsap.to(km,{v:4.06,duration:8,repeat:-1,ease:'none',onUpdate:()=>$$('.skm').forEach(e=>e.textContent=km.v.toFixed(2))});


 /* process */
 mmq.add('(min-width: 801px)',()=>{
  const tr=$('#ptrack'),pp=$('#pp');drawPath();
  const dist=()=>Math.max(0,tr.scrollWidth-innerWidth);
  const st=gsap.timeline({scrollTrigger:{trigger:'#process',start:'top top',end:()=>'+='+(dist()+innerHeight*.4),pin:true,scrub:.6,invalidateOnRefresh:true,onRefresh:drawPath}});
  st.to(tr,{x:()=>-dist(),ease:'none'},0).fromTo(pp,{strokeDashoffset:()=>+pp.dataset.l},{strokeDashoffset:0,ease:'none'},0);
  $$('.step').forEach(s=>gsap.from(s.querySelectorAll('h3,p,.tools,.wk'),{y:40,opacity:0,stagger:.06,ease:'power2.out',scrollTrigger:{trigger:s,containerAnimation:st,start:'left 85%',end:'left 55%',scrub:true}}));
  $$('.anchor').forEach(a=>gsap.from(a,{scale:0,rotate:225,ease:'back.out(2)',scrollTrigger:{trigger:a,containerAnimation:st,start:'left 80%',end:'left 60%',scrub:true}}));
 });
 mmq.add('(max-width: 800px)',()=>{$$('.step').forEach(s=>gsap.from(s,{y:50,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 85%'}}))});

 gsap.from('.tile',{y:70,opacity:0,rotate:()=>gsap.utils.random(-3,3),stagger:.08,duration:1,ease:'expo.out',scrollTrigger:{trigger:'.lab-grid',start:'top 80%'}});
 const mb=$('#magbtn');mb.addEventListener('pointermove',e=>{const r=mb.getBoundingClientRect();gsap.to(mb,{x:(e.clientX-r.left-r.width/2)*.35,y:(e.clientY-r.top-r.height/2)*.35,duration:.4,ease:'power2.out'})});mb.addEventListener('pointerleave',()=>gsap.to(mb,{x:0,y:0,duration:.9,ease:'elastic.out(1,.4)'}));
 gsap.from('.sig',{x:-30,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'#manifesto',start:'top 60%'}});
 gsap.fromTo('.hs-img',{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.3,ease:'expo.out',scrollTrigger:{trigger:'.hs',start:'top 80%'}});
 gsap.fromTo('.hs img',{scale:1.25},{scale:1,ease:'none',scrollTrigger:{trigger:'.hs',start:'top bottom',end:'bottom 30%',scrub:true}});
 gsap.from('.hs i,.hs figcaption',{scale:0,opacity:0,stagger:.06,duration:.5,ease:'back.out(2)',scrollTrigger:{trigger:'.hs',start:'top 70%'}});
 gsap.from('.hs',{borderColor:'rgba(45,85,245,0)',duration:.8,scrollTrigger:{trigger:'.hs',start:'top 75%'}});
 gsap.fromTo('#manifesto',{fontVariationSettings:'"wdth" 80'},{fontVariationSettings:'"wdth" 104',ease:'none',scrollTrigger:{trigger:'#manifesto',start:'top bottom',end:'bottom 30%',scrub:true}});
 gsap.from('.kit div',{y:24,opacity:0,stagger:.07,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.kit',start:'top 85%'}});
 const cw={v:62};gsap.to(cw,{v:104,ease:'none',onUpdate:()=>$('#ch').style.setProperty('--cw',cw.v.toFixed(1)),scrollTrigger:{trigger:'#contact',start:'top bottom',end:'top 20%',scrub:true}});
 gsap.from('.cgrid>*',{y:40,opacity:0,stagger:.12,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.cgrid',start:'top 90%'}});

 addEventListener('load',()=>{fitAll();ScrollTrigger.refresh()});
 /* re-measure whenever the page height changes (fonts, viewer resizing) */
 let rT;const bodyRO=new ResizeObserver(()=>{clearTimeout(rT);rT=setTimeout(()=>ScrollTrigger.refresh(),250)});bodyRO.observe(document.body);
 /* safety net: anything that has been on screen for a while is shown in full */
 const safe=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const el=en.target;setTimeout(()=>{const r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0&&parseFloat(getComputedStyle(el).opacity)<.95){gsap.to(el,{opacity:1,y:0,x:0,yPercent:0,scale:1,duration:.5,overwrite:'auto'})}},1600)}),{threshold:.2});
 const hsI=$('.hs-img');if(hsI)new IntersectionObserver((es,o)=>es.forEach(en=>{if(en.isIntersecting)setTimeout(()=>{if(getComputedStyle(hsI).clipPath.includes('100%'))gsap.to(hsI,{clipPath:'inset(0% 0 0 0)',duration:.6});o.disconnect()},2000)}),{threshold:.2}).observe(hsI);
 $$('.hs i,.hs figcaption,.wd>span,.sub,.cmeta span,.cname,.cline,.ckpi,.copen,.step h3,.step p,.step .tools,.step .wk,.tile,.kit div,.cgrid>*,.sig,.pidx button').forEach(e=>safe.observe(e));
 document.fonts&&document.fonts.ready.then(()=>ScrollTrigger.refresh());
}else{
 const ld=$('#loader');if(ld)ld.style.display='none';
 $('#ch').style.setProperty('--cw',100);
}
}
  if(window.__siteStarted)return;window.__siteStarted=true;
  load(0);
})();
