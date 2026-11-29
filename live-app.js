(()=>{ 
  if(window.__ahmedkoLiveAppInstalled)return;
  window.__ahmedkoLiveAppInstalled=true;
  const style=document.createElement("style");
  style.textContent="#ahmedkoNetworkState{position:fixed;right:12px;bottom:12px;z-index:99998;background:#102849;color:#fff;border:1px solid #F5C32B;border-radius:999px;padding:7px 12px;font:700 12px Arial,sans-serif;box-shadow:0 5px 16px #0004;opacity:0;transform:translateY(12px);transition:opacity .2s,transform .2s;pointer-events:none}#ahmedkoNetworkState.show{opacity:1;transform:translateY(0)}#ahmedkoNetworkState.offline{border-color:#ef6b73;background:#401c29}#ahmedkoLiveRefresh{position:fixed;top:10px;left:50%;transform:translate(-50%,-150%);z-index:99999;background:#071A35;color:#fff;border:1px solid #f5c32b;border-radius:999px;padding:9px 16px;font:700 13px Arial,sans-serif;box-shadow:0 8px 22px #0005;opacity:0;transition:transform .18s,opacity .18s}#ahmedkoLiveRefresh.show{transform:translate(-50%,0);opacity:1}#ahmedkoLiveRefresh .spin{display:inline-block;color:#f5c32b;margin-inline-end:7px}#ahmedkoLiveRefresh.busy .spin{animation:ahmedkoLiveSpin .8s linear infinite}@keyframes ahmedkoLiveSpin{to{transform:rotate(360deg)}}";
  style.textContent += "\n/* AHMEDKO PREMIUM VISUAL IDENTITY */\n:root{--ak-gold:#F5C32B;--ak-night:#06152d;--ak-blue:#102849;--ak-glass:rgba(18,43,76,.78)}\nhtml{background:#06152d}\nbody{background:radial-gradient(ellipse at 88% 4%,rgba(34,91,145,.24),transparent 34%),radial-gradient(ellipse at 8% 48%,rgba(245,195,43,.055),transparent 28%),linear-gradient(180deg,#06152d 0%,#081b36 48%,#06152d 100%)}\nbody:before{content:\"\";position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.22;background-image:radial-gradient(rgba(245,195,43,.32) .7px,transparent .7px);background-size:28px 28px;mask-image:linear-gradient(to bottom,black,transparent 76%)}\n.top{background:rgba(5,19,40,.88);border-bottom:1px solid rgba(245,195,43,.22);box-shadow:0 12px 36px rgba(0,0,0,.28)}\n.brand{letter-spacing:.8px;text-shadow:0 2px 18px rgba(245,195,43,.12)}\n.hero{isolation:isolate;background:radial-gradient(ellipse at 82% 18%,rgba(245,195,43,.20),transparent 24%),radial-gradient(ellipse at 18% 85%,rgba(36,101,158,.38),transparent 42%),linear-gradient(125deg,#06152d 0%,#102b4e 55%,#173e68 100%);border:1px solid rgba(245,195,43,.22);border-radius:0 0 34px 34px;box-shadow:0 22px 55px rgba(0,0,0,.22)}\n.hero:before{content:\"\";position:absolute;width:340px;height:340px;border-radius:50%;right:-120px;top:-190px;border:1px solid rgba(245,195,43,.22);box-shadow:0 0 0 28px rgba(245,195,43,.025),0 0 0 58px rgba(245,195,43,.02);z-index:0;pointer-events:none}\n.hero:after{opacity:.16;filter:drop-shadow(0 20px 35px rgba(0,0,0,.5))}\n.hero h1{letter-spacing:-.6px;text-shadow:0 5px 24px rgba(0,0,0,.2)}\n.eyebrow{background:linear-gradient(120deg,rgba(245,195,43,.18),rgba(245,195,43,.06));box-shadow:0 5px 20px rgba(245,195,43,.08)}\n.btn.yellow,.small.yellow{box-shadow:0 8px 22px rgba(245,195,43,.18)}\nsection{background:transparent}\n.heading h2{letter-spacing:-.25px}\n.card,.store{background:linear-gradient(145deg,rgba(21,52,88,.94),rgba(8,27,52,.94));border:1px solid rgba(151,184,220,.17);box-shadow:0 16px 36px rgba(0,0,0,.20),inset 0 1px 0 rgba(255,255,255,.035);backdrop-filter:blur(12px)}\n.card:hover,.store:hover{border-color:rgba(245,195,43,.55);box-shadow:0 20px 42px rgba(0,0,0,.27),0 0 24px rgba(245,195,43,.07)}\n.ico{filter:drop-shadow(0 5px 10px rgba(0,0,0,.28))}\n.search{background:rgba(13,36,66,.94);border-color:rgba(151,184,220,.24);box-shadow:inset 0 1px 0 rgba(255,255,255,.035)}\n.restaurant-search-toolbar{background:rgba(5,20,42,.91);border-color:rgba(245,195,43,.20);backdrop-filter:blur(18px)}\n.contact{background:radial-gradient(ellipse at 90% 0%,rgba(245,195,43,.12),transparent 38%),linear-gradient(135deg,#112e50,#07182f);border-color:rgba(245,195,43,.24);box-shadow:0 22px 48px rgba(0,0,0,.25)}\nfooter{background:#040f20;border-top-color:rgba(245,195,43,.18)}\n.cart-fab{box-shadow:0 12px 30px rgba(245,195,43,.24),0 5px 18px rgba(0,0,0,.35)}\n@media(prefers-reduced-motion:no-preference){.card,.store,.btn,.small{transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease}.hero .btn{animation:akRise .65s both}@keyframes akRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}}\n";

  style.textContent += "\n/* AHMEDKO UNIFIED PREMIUM UI — all app sections */\n"+
  "body{background:radial-gradient(ellipse at 88% 0%,rgba(245,195,43,.12),transparent 30%),radial-gradient(ellipse at 8% 45%,rgba(35,92,145,.20),transparent 34%),linear-gradient(180deg,#06152d 0%,#0a203d 55%,#06152d 100%);color:#f7f9fc;min-height:100vh}\n"+
  "header{background:rgba(5,19,40,.94)!important;color:#fff!important;border-bottom:1px solid rgba(245,195,43,.34)!important;box-shadow:0 10px 28px rgba(0,0,0,.28)!important;backdrop-filter:blur(14px)}\n"+
  "header a{color:#f5c32b!important;text-decoration:none;font-weight:700}\n"+
  "main{width:min(1120px,94%)!important;margin:22px auto 38px!important}\n"+
  ".hero,.intro{position:relative;overflow:hidden;background:radial-gradient(ellipse at 88% 0%,rgba(245,195,43,.16),transparent 34%),linear-gradient(125deg,#071a35,#173e68)!important;color:#fff!important;border:1px solid rgba(245,195,43,.24)!important;border-radius:22px!important;padding:clamp(20px,4vw,30px)!important;box-shadow:0 18px 42px rgba(0,0,0,.24)!important}\n"+
  ".hero h1,.intro h1{color:#fff!important;line-height:1.4}\n"+
  ".hero p,.intro p{color:#dce7f5!important}\n"+
  ".panel,.order,.balance,.recipient,.detail,.product,.cart-box{background:linear-gradient(145deg,rgba(18,45,78,.97),rgba(8,27,52,.97))!important;color:#f7f9fc!important;border:1px solid rgba(164,190,220,.20)!important;border-radius:17px!important;box-shadow:0 12px 30px rgba(0,0,0,.18)!important}\n"+
  ".panel h2,.panel h3,.panel h4,.order h3,.cart-head h2{color:#fff!important}\n"+
  ".muted,.hint,.meta,.panel small,.order p,.detail b{color:#b9c7d9!important}\n"+
  "label{color:#eaf0f8!important;font-weight:700}\n"+
  "input,select,textarea,.search{background:rgba(5,20,42,.88)!important;color:#fff!important;border:1px solid rgba(164,190,220,.28)!important;border-radius:11px!important;min-height:46px}\n"+
  "input::placeholder,textarea::placeholder{color:#9aacc3!important}\n"+
  "input:focus,select:focus,textarea:focus{outline:0!important;border-color:#f5c32b!important;box-shadow:0 0 0 3px rgba(245,195,43,.16)!important}\n"+
  "button,.btn{border-radius:11px!important;min-height:44px;touch-action:manipulation;font-weight:800;transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}\n"+
  "button:hover,.btn:hover{transform:translateY(-1px);box-shadow:0 8px 20px rgba(0,0,0,.22)}\n"+
  "button.yellow,.btn.yellow,.primary,.add-cart,.cart-fab{background:#f5c32b!important;color:#071a35!important;border:1px solid rgba(255,255,255,.12)!important}\n"+
  "button:not(.yellow):not(.primary):not(.danger):not(.copy),.btn:not(.yellow){background:#173b63;color:#fff;border:1px solid rgba(164,190,220,.22)}\n"+
  ".message,.notice,.tag,.pill{border-radius:11px!important}\n"+
  ".message{background:rgba(255,255,255,.08)!important;color:#eaf0f8!important;border:1px solid rgba(164,190,220,.16)}\n"+
  ".message.success{background:rgba(22,132,91,.18)!important;color:#baf0d4!important;border-color:rgba(22,190,125,.3)}\n"+
  ".message.error{background:rgba(184,50,50,.18)!important;color:#ffd0d0!important;border-color:rgba(255,100,100,.28)}\n"+
  ".nav-button{border:1px solid rgba(164,190,220,.16)!important;border-radius:11px!important;background:rgba(16,40,73,.86)!important;color:#eaf0f8!important}\n"+
  ".nav-button.active{background:#f5c32b!important;color:#071a35!important;border-color:#f5c32b!important}\n"+
  "table{width:100%;border-collapse:separate;border-spacing:0;overflow:hidden;border:1px solid rgba(164,190,220,.18);border-radius:13px;background:rgba(8,27,52,.8);color:#f7f9fc}\n"+
  "th{background:#173b63!important;color:#f5c32b!important}td,th{padding:10px;border-bottom:1px solid rgba(164,190,220,.13);text-align:right}tr:last-child td{border-bottom:0}\n"+
  "a{ -webkit-tap-highlight-color:transparent }\n"+
  "@media(max-width:700px){main{width:calc(100% - 24px)!important;margin:14px auto 28px!important}.panel{padding:16px!important}.hero,.intro{border-radius:18px!important}.row{gap:9px}.actions{gap:8px}.actions button,.actions .btn{flex:1 1 auto}.nav-button{min-height:44px}}\n"+
  "@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}\n";

  style.textContent += "\\n/* AHMEDKO FINAL RESPONSIVE POLISH — shared internal screens */\\n"+
    "html{scroll-behavior:smooth;scroll-padding-top:82px}body{padding-bottom:env(safe-area-inset-bottom)}"+
    "header{position:sticky;top:0;z-index:100;min-height:64px;gap:12px}"+
    "main{width:min(1120px,94%)!important;margin:22px auto 36px!important}"+
    ".grid,.row,.actions{align-items:stretch}"+
    ".grid{gap:16px}"+
    ".panel,.order,.balance,.recipient,.detail,.product,.cart-box{padding:clamp(15px,2.5vw,22px)!important}"+
    "input,select,textarea{width:100%;max-width:100%;font:inherit;line-height:1.5}"+
    "textarea{min-height:104px;resize:vertical}"+
    "button,a.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;text-decoration:none}"+
    "button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid rgba(245,195,43,.65)!important;outline-offset:2px}"+
    "button:disabled{opacity:.62;cursor:not-allowed;transform:none!important}"+
    ".message,[role=alert],[aria-live=polite]{overflow-wrap:anywhere}"+
    "table{display:block;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}"+
    "img,svg,video{max-width:100%;height:auto}"+
    "@media(max-width:700px){html{scroll-padding-top:70px}header{min-height:58px;padding:12px 14px!important}main{width:calc(100% - 22px)!important;margin:14px auto 28px!important}.grid{grid-template-columns:minmax(0,1fr)!important}.row{flex-wrap:wrap}.row>*{min-width:0;flex:1 1 100%}.actions{flex-wrap:wrap}.actions>*{flex:1 1 100%}button,.btn{min-height:46px}.panel{margin:11px 0!important;border-radius:17px!important}}"+
    "@media(min-width:701px) and (max-width:980px){main{width:96%!important}.grid{gap:12px}}"+
    "@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}\\n";
  document.head.appendChild(style);
  const indicator=document.createElement("div");
  indicator.id="ahmedkoLiveRefresh";
  indicator.innerHTML='<span class="spin">↓</span><span>اسحب للأسفل للتحديث</span>';
  document.body.appendChild(indicator);
  const networkState=document.createElement("div");
  networkState.id="ahmedkoNetworkState";
  networkState.setAttribute("role","status");
  networkState.setAttribute("aria-live","polite");
  document.body.appendChild(networkState);
  let networkTimer;
  const showNetworkState=online=>{
    networkState.textContent=online?"عاد الاتصال بالإنترنت":"لا يوجد اتصال بالإنترنت";
    networkState.classList.toggle("offline",!online);
    networkState.classList.add("show");
    clearTimeout(networkTimer);
    if(online&&"serviceWorker" in navigator){
      navigator.serviceWorker.getRegistration().then(reg=>reg&&reg.update().catch(()=>{})).catch(()=>{});
    }
    networkTimer=setTimeout(()=>networkState.classList.remove("show"),online?3500:10000);
  };
  window.addEventListener("offline",()=>showNetworkState(false));
  window.addEventListener("online",()=>showNetworkState(true));
  let startY=0,pulling=false,refreshing=false;
  const threshold=75;
  const hide=()=>{indicator.classList.remove("show");indicator.style.transform="translate(-50%,-150%)";};
  async function refresh(){
    if(refreshing)return;
    refreshing=true;indicator.classList.add("show","busy");
    indicator.querySelector("span:last-child").textContent="جارٍ تحميل أحدث نسخة…";
    indicator.querySelector(".spin").textContent="↻";
    try{
      if("serviceWorker" in navigator){
        const reg=await navigator.serviceWorker.getRegistration();
        if(reg){
          await reg.update().catch(()=>{});
          if(reg.waiting)reg.waiting.postMessage({type:"SKIP_WAITING"});
        }
      }
    }catch(e){console.warn("AHMEDKO update check:",e);}
    setTimeout(()=>location.reload(),450);
  }
  window.addEventListener("touchstart",e=>{
    if(refreshing||e.touches.length!==1||window.scrollY>0)return;
    const t=e.target;
    if(t&&t.closest&&t.closest("input,textarea,select,[contenteditable=true]"))return;
    startY=e.touches[0].clientY;pulling=startY<180;
  },{passive:true});
  window.addEventListener("touchmove",e=>{
    if(!pulling||refreshing||e.touches.length!==1||window.scrollY>0)return;
    const d=e.touches[0].clientY-startY;
    if(d<=0)return;
    e.preventDefault();
    indicator.classList.add("show");
    indicator.style.transform="translate(-50%,"+Math.min(d,threshold+20)+"px)";
    indicator.querySelector(".spin").textContent=d>=threshold?"↻":"↓";
    indicator.querySelector("span:last-child").textContent=d>=threshold?"اترك الشاشة للتحديث":"اسحب للأسفل للتحديث";
  },{passive:false});
  const finish=()=>{if(!pulling)return;const armed=indicator.querySelector("span:last-child").textContent==="اترك الشاشة للتحديث";pulling=false;if(armed)refresh();else hide();};
  window.addEventListener("touchend",finish,{passive:true});
  window.addEventListener("touchcancel",finish,{passive:true});
  if("serviceWorker" in navigator&&location.protocol==="https:"){
    let reloading=false;
    navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!reloading){reloading=true;location.reload();}});
    window.addEventListener("load",async()=>{
      try{
        const reg=await navigator.serviceWorker.register(new URL("./service-worker.js",document.baseURI),{updateViaCache:"none"});
        const check=()=>reg.update().catch(()=>{});
        check();setInterval(check,60000);
        document.addEventListener("visibilitychange",()=>{if(!document.hidden)check();});
      }catch(e){console.warn("AHMEDKO service worker:",e);}
    });
  }
})();