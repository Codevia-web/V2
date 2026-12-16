(function(){"use strict";
// ===== Edit these =====
var SB_URL="https://wqkavnazzzwoszyajvnd.supabase.co",SB_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indxa2F2bmF6enp3b3N6eWFqdm5kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczNDUxMDksImV4cCI6MjExMjkyMTEwOX0.MeHn0N_XUzI3XYsefbUrmKQzmpWKlouvN1jFZK6PhIE",LOADING_MS=3000;
var Q=new URLSearchParams(location.search),SLUG=(Q.get("s")||"").toLowerCase(),EDIT=Q.has("edit");
var sb=window.supabase.createClient(SB_URL,SB_KEY);
var PHOTOS=[],RAWPH=[],MUSIC="",RAWLETTER="",LETTER="Your letter will appear here. Tap Edit to write it.";
function pub(p){return SB_URL+"/storage/v1/object/public/gift-media/"+p}
// ======================
var $=function(i){return document.getElementById(i)};
function fsvg(c,n){var p="",i;for(i=0;i<n;i++)p+='<ellipse cx="50" cy="20" rx="13" ry="21" transform="rotate('+i*360/n+' 50 50)"/>';
return "data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="'+c+'">'+p+'</g><circle cx="50" cy="50" r="11" fill="#f2c14e"/></svg>')}
var FL=[fsvg("#f58ba2",5),fsvg("#d6384f",7),fsvg("#f7a8c4",6)];
var CY=[0,1,2,0,1,2,2,0,0,1];
$("roseimg").src=fsvg("#b0243c",9);$("cimg").src=fsvg("#e8738a",8);
var g=$("gift"),field=$("field"),fid=0,p2=$("p2"),p3=$("p3"),saved=0;
function obs(el,t,cb){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();cb()}},{threshold:t});o.observe(el)}
sb.rpc("get_site",{p_slug:SLUG}).then(function(r){var d=r.data;if(!d){document.body.innerHTML='<p style="padding:40px;font:1.4rem Georgia,serif;text-align:center;color:#800000">This gift link is not valid.</p>';return}
 RAWPH=d.photos||[];PHOTOS=RAWPH.map(pub);MUSIC=d.music||"";RAWLETTER=d.letter||"";if(RAWLETTER)LETTER=RAWLETTER;if(MUSIC)$("bg").src=pub(MUSIC)});
$("gbtn").onclick=function(){if(MUSIC)$("bg").play().catch(function(){});
 if(g.classList.contains("bloom"))return;g.classList.add("bloom");
 var w=innerWidth,h=innerHeight,m=Math.min(w,h)<640,want=m?200:380,cap=m?260:520,rw=m?2200:2800,sm=m?210:240,sr=m?90:130;
 var sp=Math.max(18,Math.min(72,Math.sqrt(w*h/want))),base=m?88:128,sv=m?46:68,cells=[],x,y;
 for(y=-sp;y<h+sp;y+=sp)for(x=-sp;x<w+sp;x+=sp)cells.push({x:x+(Math.random()-.5)*sp*.85,y:y+(Math.random()-.5)*sp*.85});
 if(cells.length>cap){var st=Math.ceil(cells.length/cap);cells=cells.filter(function(_,i){return i%st==0})}
 var mf=0;
 cells.forEach(function(c){
  var s=base+Math.random()*sv,re=Math.random()*32-16,rs=(Math.random()<.5?-1:1)*(28+Math.random()*35),
  fall=c.y+s+90+Math.random()*260,rd=fall/(sm+Math.random()*sr),ld=Math.random()*rw/1000,fin=ld+rd;if(fin>mf)mf=fin;
  var s1=(Math.random()<.5?-1:1)*(18+Math.random()*32),im=document.createElement("img"),S=im.style;
  im.src=FL[CY[fid++%10]];im.alt="";im.className="bf in";im.draggable=false;
  S.width=S.height=s+"px";
  var v={fx:c.x-s/2+"px",fy:c.y-s/2+"px",fall:fall+"px",s1:s1+"px",s2:-s1*(.5+Math.random()*.35)+"px",rs:rs+"deg",re:re+"deg",ld:ld+"s",rdur:rd+"s",dur:3+Math.random()*4+"s",fd:fin+Math.random()*1.5+"s"};
  for(var k in v)S.setProperty("--"+k,v[k]);
  im.dataset.x=c.x;field.appendChild(im)});
 setTimeout(curtain,mf*1000+550)};
function curtain(){
 g.classList.remove("bloom");g.classList.add("curtain");
 var w=innerWidth,cx=w/2,sh=w/2+260,md=cx+200,fs=field.querySelectorAll(".bf");
 fs.forEach(function(e){var X=+e.dataset.x,d=X<cx?-1:1,ef=Math.min(1,Math.abs(X-cx)/md);
  e.style.setProperty("--cx",d*sh+"px");e.style.setProperty("--cy",Math.random()*50-25+"px");e.style.setProperty("--cd",(1-ef)*.16+"s");e.classList.remove("in")});
 void field.offsetWidth;fs.forEach(function(e){e.classList.add("co")});
 setTimeout(function(){g.classList.add("hidden");p2.classList.add("shown");
  setTimeout(function(){$("rose").classList.add("spring")},400);obs($("sc"),.3,function(){$("sc").classList.add("in")})},1650)}
// passkey
var pk=$("pk"),ent="",busy=false,dots=$("dots");
["1","2","3","4","5","6","7","8","9","","0","Clear"].forEach(function(k){var b=document.createElement("button");b.type="button";b.textContent=k;b.className="k"+(k===""?" e":"")+(k==="Clear"?" dl":"");
 if(k!=="")b.onclick=function(){press(k==="Clear"?"del":k)};$("kp").appendChild(b)});
function rd(){dots.querySelectorAll(".dt").forEach(function(d,i){d.classList.toggle("f",i<ent.length)});dots.querySelectorAll(".ln").forEach(function(l,i){l.classList.toggle("on",i+1<=ent.length)})}
function openPk(){ent="";busy=false;pk.classList.remove("success");$("pkt").textContent="Enter Passkey";$("em").classList.remove("show");rd();pk.classList.add("shown")}
function closePk(){pk.classList.remove("shown","success")}
$("lbtn").onclick=openPk;$("pkx").onclick=closePk;
function press(k){if(busy)return;if(k==="del"){ent=ent.slice(0,-1);rd();return}if(ent.length>=4)return;ent+=k;rd();
 if(ent.length<4)return;busy=true;
 sb.rpc("check_lock",{p_slug:SLUG,p_code:ent}).then(function(r){if(r.data===true){pk.classList.add("success");$("pkt").textContent="Unlocked";setTimeout(function(){closePk();load()},700)}
 else{dots.classList.add("shake","err");$("em").classList.add("show");setTimeout(function(){dots.classList.remove("shake","err");$("em").classList.remove("show");ent="";rd();busy=false},700)}})}
document.addEventListener("keydown",function(e){if(!pk.classList.contains("shown"))return;if(e.key>="0"&&e.key<="9")press(e.key);if(e.key==="Backspace")press("del");if(e.key==="Escape")closePk()});
// loading
var wrh="";for(var i=0;i<8;i++)wrh+='<div class="wi" style="--i:'+i+'"><img alt="" src="'+FL[i%3]+'"></div>';$("wr").innerHTML=wrh;
function load(){var lo=$("lo");lo.classList.remove("fade");lo.classList.add("shown");
 setTimeout(function(){lo.classList.add("fade");setTimeout(function(){lo.classList.remove("shown","fade");
  $("lbtn").style.display="none";$("lh").style.display="none";$("lu").style.display="block";
  setTimeout(function(){saved=scrollY;p2.classList.remove("shown");p3.classList.add("shown");scrollTo(0,0);reveal()},700)},450)},LOADING_MS-450)}
$("back").onclick=function(){p3.classList.remove("shown");p2.classList.add("shown");scrollTo(0,saved);$("lbtn").style.display="";$("lh").style.display="";$("lu").style.display="none"};
// page 3
var built=false,pal=[["#d9667f","#7a2442"],["#e4b66b","#a4553a"],["#7aa68a","#2a5a3a"],["#c97a5f","#6b2b3a"],["#9a7ab0","#4a2a60"]];
function reveal(){
 if(!built){built=true;var tl=[-5,4,-3,6,-6,3,-4,5,-3,4],sz=["","s","m","","s","m","","s","m",""],n=PHOTOS.length||8,h="";
  for(var i=0;i<n;i++)h+='<div class="pc2 '+sz[i%10]+'" style="--rot:'+tl[i%10]+'deg">'+(PHOTOS[i]?'<img loading="lazy" alt="" src="'+PHOTOS[i].replace(/"/g,"")+'">':'<div class="ph" style="--a:'+pal[i%5][0]+';--b:'+pal[i%5][1]+'">♡</div>')+'</div>';
  $("pgd").innerHTML=h;
  $("lw").innerHTML=LETTER.split(/\s+/).map(function(w){var s=document.createElement("span");s.className="wd";s.textContent=w;return s.outerHTML}).join(" ")}
 obs($("pgs"),.15,function(){document.querySelectorAll(".pc2").forEach(function(c,i){setTimeout(function(){c.classList.add("in")},i*130)})});
 obs($("lsec"),.15,function(){var w=document.querySelectorAll(".wd"),i=0;(function nx(){if(i>=w.length)return;w[i++].classList.add("in");setTimeout(nx,90)})()});
 obs($("ft"),.3,function(){$("ft").querySelectorAll("h2,p").forEach(function(e){e.classList.add("in")})})}

(function(){
 if(!EDIT)return;
 var ep=$("ep"),eb=$("edbtn"),code="",ph=[],music="";eb.hidden=false;
 function th(){var h=$("eth");h.innerHTML="";ph.forEach(function(p,i){var d=document.createElement("div"),im=document.createElement("img"),b=document.createElement("button");im.src=pub(p);im.alt="";b.textContent="×";b.type="button";b.onclick=function(){ph.splice(i,1);th()};d.appendChild(im);d.appendChild(b);h.appendChild(d)});
  $("emn").textContent=music?"فيه أغنية محفوظة. اختار ملف جديد لو عايز تغيّرها.":"مفيش أغنية لسه."}
 function blob(f){return new Promise(function(ok){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);c.toBlob(function(b){ok(b||f)},"image/jpeg",.82)};im.onerror=function(){ok(f)};im.src=r.result};r.readAsDataURL(f)})}
 async function up(file){var r=await fetch(SB_URL+"/functions/v1/upload-url",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY,Authorization:"Bearer "+SB_KEY},body:JSON.stringify({slug:SLUG,edit_code:code,filename:file.name||"x.jpg"})});
  var j=await r.json();if(!r.ok)throw new Error(j.error||"upload");var u=await sb.storage.from("gift-media").uploadToSignedUrl(j.path,j.token,file);if(u.error)throw u.error;return j.path}
 eb.onclick=async function(){
  if(!code){var c=prompt("اكتب كود التعديل بتاعك");if(!c)return;c=c.trim();var r=await sb.rpc("check_edit",{p_slug:SLUG,p_edit_code:c});if(r.data!==true){alert("الكود غلط");return}code=c;ph=RAWPH.slice();music=MUSIC}
  $("epc").value="";$("epc").placeholder="سيبه فاضي لو مش هتغيّره";$("epl").value=RAWLETTER;$("emsg").textContent="";th();ep.hidden=false};
 $("epx2").onclick=function(){ep.hidden=true};
 $("eps").onclick=async function(){var b=$("eps"),m=$("emsg"),pc=$("epc").value.trim();
  if(pc&&!/^\d{4}$/.test(pc)){m.textContent="الرقم السري لازم 4 أرقام.";return}
  b.disabled=true;
  try{var fs=$("epf").files,i;for(i=0;i<fs.length;i++){m.textContent="رفع صورة "+(i+1)+" من "+fs.length+"...";ph.push(await up(await blob(fs[i])))}
   var mf=$("epm").files[0];if(mf){if(mf.size>15e6){m.textContent="الأغنية كبيرة (أكتر من 15MB).";b.disabled=false;return}m.textContent="رفع الأغنية...";music=await up(mf)}
   m.textContent="جاري الحفظ...";
   var r=await sb.rpc("save_site",{p_slug:SLUG,p_edit_code:code,p_letter:$("epl").value.trim(),p_lock:pc,p_photos:ph,p_music:music});
   if(r.error||r.data!==true)throw new Error(r.error?r.error.message:"الكود غلط");
   m.textContent="تم الحفظ! جاري التحديث...";setTimeout(function(){location.href=location.pathname+"?s="+SLUG},800)
  }catch(e){m.textContent="حصل خطأ: "+(e.message||e);b.disabled=false}}
})();
})();
