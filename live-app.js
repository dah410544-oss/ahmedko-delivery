(()=>{ 
  if(window.__ahmedkoLiveAppInstalled)return;
  window.__ahmedkoLiveAppInstalled=true;
  const style=document.createElement("style");
  style.textContent="#ahmedkoNetworkState{position:fixed;right:12px;bottom:12px;z-index:99998;background:#102849;color:#fff;border:1px solid #F5C32B;border-radius:999px;padding:7px 12px;font:700 12px Arial,sans-serif;box-shadow:0 5px 16px #0004;opacity:0;transform:translateY(12px);transition:opacity .2s,transform .2s;pointer-events:none}#ahmedkoNetworkState.show{opacity:1;transform:translateY(0)}#ahmedkoNetworkState.offline{border-color:#ef6b73;background:#401c29}#ahmedkoLiveRefresh{position:fixed;top:10px;left:50%;transform:translate(-50%,-150%);z-index:99999;background:#071A35;color:#fff;border:1px solid #f5c32b;border-radius:999px;padding:9px 16px;font:700 13px Arial,sans-serif;box-shadow:0 8px 22px #0005;opacity:0;transition:transform .18s,opacity .18s}#ahmedkoLiveRefresh.show{transform:translate(-50%,0);opacity:1}#ahmedkoLiveRefresh .spin{display:inline-block;color:#f5c32b;margin-inline-end:7px}#ahmedkoLiveRefresh.busy .spin{animation:ahmedkoLiveSpin .8s linear infinite}@keyframes ahmedkoLiveSpin{to{transform:rotate(360deg)}}";
  style.textContent += "\n/* AHMEDKO PREMIUM VISUAL IDENTITY */\n:root{--ak-gold:#F5C32B;--ak-night:#06152d;--ak-blue:#102849;--ak-glass:rgba(18,43,76,.78)}\nhtml{background:#06152d}\nbody{background:radial-gradient(ellipse at 88% 4%,rgba(34,91,145,.24),transparent 34%),radial-gradient(ellipse at 8% 48%,rgba(245,195,43,.055),transparent 28%),linear-gradient(180deg,#06152d 0%,#081b36 48%,#06152d 100%)}\nbody:before{content:\"\";position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.22;background-image:radial-gradient(rgba(245,195,43,.32) .7px,transparent .7px);background-size:28px 28px;mask-image:linear-gradient(to bottom,black,transparent 76%)}\n.top{background:rgba(5,19,40,.88);border-bottom:1px solid rgba(245,195,43,.22);box-shadow:0 12px 36px rgba(0,0,0,.28)}\n.brand{letter-spacing:.8px;text-shadow:0 2px 18px rgba(245,195,43,.12)}\n.hero{isolation:isolate;background:radial-gradient(ellipse at 82% 18%,rgba(245,195,43,.20),transparent 24%),radial-gradient(ellipse at 18% 85%,rgba(36,101,158,.38),transparent 42%),linear-gradient(125deg,#06152d 0%,#102b4e 55%,#173e68 100%);border:1px solid rgba(245,195,43,.22);border-radius:0 0 34px 34px;box-shadow:0 22px 55px rgba(0,0,0,.22)}\n.hero:before{content:\"\";position:absolute;width:340px;height:340px;border-radius:50%;right:-120px;top:-190px;border:1px solid rgba(245,195,43,.22);box-shadow:0 0 0 28px rgba(245,195,43,.025),0 0 0 58px rgba(245,195,43,.02);z-index:0;pointer-events:none}\n.hero:after{opacity:.16;filter:drop-shadow(0 20px 35px rgba(0,0,0,.5))}\n.hero h1{letter-spacing:-.6px;text-shadow:0 5px 24px rgba(0,0,0,.2)}\n.eyebrow{background:linear-gradient(120deg,rgba(245,195,43,.18),rgba(245,195,43,.06));box-shadow:0 5px 20px rgba(245,195,43,.08)}\n.btn.yellow,.small.yellow{box-shadow:0 8px 22px rgba(245,195,43,.18)}\nsection{background:transparent}\n.heading h2{letter-spacing:-.25px}\n.card,.store{background:linear-gradient(145deg,rgba(21,52,88,.94),rgba(8,27,52,.94));border:1px solid rgba(151,184,220,.17);box-shadow:0 16px 36px rgba(0,0,0,.20),inset 0 1px 0 rgba(255,255,255,.035);backdrop-filter:blur(12px)}\n.card:hover,.store:hover{border-color:rgba(245,195,43,.55);box-shadow:0 20px 42px rgba(0,0,0,.27),0 0 24px rgba(245,195,43,.07)}\n.ico{filter:drop-shadow(0 5px 10px rgba(0,0,0,.28))}\n.search{background:rgba(13,36,66,.94);border-color:rgba(151,184,220,.24);box-shadow:inset 0 1px 0 rgba(255,255,255,.035)}\n.restaurant-search-toolbar{background:rgba(5,20,42,.91);border-color:rgba(245,195,43,.20);backdrop-filter:blur(18px)}\n.contact{background:radial-gradient(ellipse at 90% 0%,rgba(245,195,43,.12),transparent 38%),linear-gradient(135deg,#112e50,#07182f);border-color:rgba(245,195,43,.24);box-shadow:0 22px 48px rgba(0,0,0,.25)}\nfooter{background:#040f20;border-top-color:rgba(245,195,43,.18)}\n.cart-fab{box-shadow:0 12px 30px rgba(245,195,43,.24),0 5px 18px rgba(0,0,0,.35)}\n@media(prefers-reduced-motion:no-preference){.card,.store,.btn,.small{transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease}.hero .btn{animation:akRise .65s both}@keyframes akRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}}\n";
  style.textContent += "/* Consistent premium controls across customer, driver, restaurant, admin and wallet pages */\nheader:not(.ahmedko-header){background:linear-gradient(110deg,#06152d 0%,#102849 68%,#173c68 100%)!important;border-bottom:3px solid #f5c32b!important;box-shadow:0 12px 30px rgba(0,0,0,.25)}\n.panel{border-radius:20px!important;border-color:rgba(151,184,220,.28)!important;box-shadow:0 12px 30px rgba(0,0,0,.12),inset 0 1px 0 rgba(255,255,255,.55)!important}\n.hero,.intro,.welcome{border-radius:22px!important;border:1px solid rgba(245,195,43,.28)!important;box-shadow:0 18px 40px rgba(0,0,0,.2)!important}\nbutton,.button,.btn{min-height:44px;border-radius:12px!important;font-weight:800;transition:transform .16s ease,box-shadow .16s ease,filter .16s ease}\nbutton:not(:disabled):active,.button:active,.btn:active{transform:translateY(1px) scale(.99)}\nbutton:focus-visible,.button:focus-visible,.btn:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #f5c32b!important;outline-offset:3px}\ninput,select,textarea{border-radius:12px!important;min-height:44px;transition:border-color .16s ease,box-shadow .16s ease}\ninput:focus,select:focus,textarea:focus{border-color:#d9a800!important;box-shadow:0 0 0 3px rgba(245,195,43,.18)!important;outline:none}\n.message{border-radius:12px!important;line-height:1.8}\n.order{border-radius:15px!important;box-shadow:0 6px 18px rgba(7,26,53,.06)}\nlabel{line-height:1.7}\n@media(max-width:560px){.row{grid-template-columns:1fr!important}.toolbar{align-items:stretch;flex-wrap:wrap}.toolbar>*{min-width:0}}\n@media(prefers-reduced-motion:reduce){button,.button,.btn,input,select,textarea{transition:none!important}}\n";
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

/* AHMEDKO EASY HOME — clearer, task-first navigation; no database changes. */
(()=>{
  if(window.__ahmedkoEasyHomeInstalled)return;
  window.__ahmedkoEasyHomeInstalled=true;
  const install=()=>{
    const home=document.getElementById("home");
    const shortcuts=document.querySelector(".home-shortcuts");
    if(!home||!shortcuts)return;
    const items=[
      {icon:"📦",title:"اطلب توصيل",detail:"أنشئ طلبك بخطوات واضحة",href:"customer.html"},
      {icon:"🍽️",title:"المطاعم والمنيو",detail:"اختر مطعمك وشاهد الأصناف",href:"#market"},
      {icon:"🧾",title:"تتبع طلباتي",detail:"راجع حالة طلباتك",href:"customer.html"},
      {icon:"💳",title:"محفظتي",detail:"طرق الدفع وحسابك",href:"wallet.html"},
      {icon:"👤",title:"حسابي",detail:"الدخول وبياناتك الشخصية",href:"account.html"},
      {icon:"💬",title:"تواصل مع المكتب",detail:"مساعدة مباشرة عبر واتساب",href:"https://wa.me/972598407547",external:true}
    ];
    shortcuts.setAttribute("aria-label","الخدمات السريعة في أحمدكو");
    shortcuts.innerHTML=items.map(item=>
      '<a class="shortcut-card ak-easy-shortcut" href="'+item.href+'"'+
      (item.external?' target="_blank" rel="noopener"':'')+'>'+
      '<span class="shortcut-icon" aria-hidden="true">'+item.icon+'</span>'+
      '<span><strong>'+item.title+'</strong><small>'+item.detail+'</small></span>'+
      '<b aria-hidden="true">←</b></a>'
    ).join("");
    const heroActions=document.querySelector(".hero-actions");
    if(heroActions){
      const download=heroActions.querySelector('a[href="download.html"]');
      if(download)download.textContent="⬇ تحميل تطبيق أحمدكو";
    }
    const quickSearch=document.getElementById("homeQuickSearchInput");
    if(quickSearch){
      quickSearch.setAttribute("aria-label","ابحث عن مطعم أو متجر أو وجبة");
      quickSearch.setAttribute("enterkeyhint","search");
    }
    const nav=document.querySelector(".mobile-bottom-nav");
    if(nav){
      const sync=()=>{
        const hash=location.hash||"#home";
        nav.querySelectorAll("a").forEach(link=>{
          const active=link.getAttribute("href")===hash ||
            (hash==="#home"&&link.getAttribute("href")==="#home");
          if(active)link.setAttribute("aria-current","page");
          else link.removeAttribute("aria-current");
        });
      };
      window.addEventListener("hashchange",sync);
      nav.addEventListener("click",event=>{
        const link=event.target.closest("a");
        if(link&&link.getAttribute("href")?.startsWith("#"))setTimeout(sync,0);
      });
      sync();
    }
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install,{once:true});
  else install();
  const style=document.createElement("style");
  style.id="ahmedko-easy-home-style";
  style.textContent=`
    .home-shortcuts{max-width:1200px!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:13px!important}
    .ak-easy-shortcut{min-height:88px!important;padding:14px 15px!important;border-radius:17px!important}
    .ak-easy-shortcut .shortcut-icon{width:46px!important;height:46px!important;flex-basis:46px!important;font-size:22px!important}
    .ak-easy-shortcut strong{font-size:14px!important}
    .ak-easy-shortcut small{font-size:11px!important;line-height:1.55!important}
    .ak-easy-shortcut:focus-visible{outline:3px solid #f5c32b!important;outline-offset:3px}
    .mobile-bottom-nav a[aria-current="page"]{color:#071a35!important}
    .mobile-bottom-nav a[aria-current="page"] span{background:#fff1bf!important;border-radius:11px;padding:2px 9px}
    @media(max-width:760px){.home-shortcuts{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important}.ak-easy-shortcut{min-height:78px!important;padding:11px!important}}
    @media(max-width:360px){.ak-easy-shortcut{gap:7px!important}.ak-easy-shortcut strong{font-size:12px!important}.ak-easy-shortcut small{font-size:10px!important}}
  `;
  document.head.appendChild(style);
})();


/* AHMEDKO CART UX — accessible open/close, live announcements and safer mobile checkout. */
(()=>{
 const initCartUX=()=>{
  const panel=document.getElementById("cartPanel");
  const open=document.getElementById("cartOpen");
  const close=document.getElementById("cartClose");
  const count=document.getElementById("cartCount");
  const lines=document.getElementById("cartLines");
  const total=document.getElementById("cartTotal");
  const status=document.getElementById("checkoutStatus");
  const form=document.getElementById("checkoutForm");
  if(!panel||!open||!close||!form)return;
  if(window.__ahmedkoCartUXReady)return;
  window.__ahmedkoCartUXReady=true;
  let previousFocus=null;
  const setOpen=()=>{
   previousFocus=document.activeElement;
   panel.classList.add("open");
   document.body.classList.add("ahmedko-cart-open");
   open.setAttribute("aria-expanded","true");
   close.focus({preventScroll:true});
  };
  const setClosed=()=>{
   panel.classList.remove("open");
   document.body.classList.remove("ahmedko-cart-open");
   open.setAttribute("aria-expanded","false");
   if(previousFocus&&typeof previousFocus.focus==="function")previousFocus.focus({preventScroll:true});
  };
  open.setAttribute("aria-haspopup","dialog");
  open.setAttribute("aria-expanded","false");
  open.addEventListener("click",setOpen);
  close.addEventListener("click",setClosed);
  panel.addEventListener("click",event=>{if(event.target===panel)setClosed();});
  document.addEventListener("keydown",event=>{
   if(event.key==="Escape"&&panel.classList.contains("open"))setClosed();
  });
  if(count){count.setAttribute("role","status");count.setAttribute("aria-live","polite");count.setAttribute("aria-atomic","true");}
  if(lines){lines.setAttribute("aria-live","polite");lines.setAttribute("aria-relevant","additions text");}
  if(total){total.setAttribute("aria-live","polite");total.setAttribute("aria-atomic","true");}
  if(status){status.setAttribute("aria-live","polite");status.setAttribute("aria-atomic","true");}
  form.querySelectorAll("input,select,textarea").forEach(field=>{
   field.addEventListener("input",()=>field.removeAttribute("aria-invalid"));
   field.addEventListener("change",()=>field.removeAttribute("aria-invalid"));
  });
  const style=document.createElement("style");
  style.id="ahmedko-cart-ux-style";
  style.textContent=`
   body.ahmedko-cart-open{overflow:hidden!important}
   .cart-panel{overscroll-behavior:contain}
   .cart-box{overscroll-behavior:contain}
   .cart-line{gap:12px;align-items:center}
   .cart-qty button{min-width:36px;min-height:36px;touch-action:manipulation}
   .cart-submit:disabled{opacity:.65;cursor:wait}
   #checkoutStatus{line-height:1.8;overflow-wrap:anywhere}
   #cartCount{font-variant-numeric:tabular-nums}
   @media(max-width:560px){.cart-qty{flex-wrap:wrap}.cart-qty button{min-height:40px}}
  `;
  document.head.appendChild(style);
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initCartUX,{once:true});
 else initCartUX();
})();


/* AHMEDKO CART DIALOG FINISH — keep drawer state and keyboard focus in sync. */
(()=>{
 const boot=()=>{
  const panel=document.getElementById("cartPanel");
  const opener=document.getElementById("cartOpen");
  const closer=document.getElementById("cartClose");
  if(!panel||!opener||!closer||window.__ahmedkoCartDialogFinish)return;
  window.__ahmedkoCartDialogFinish=true;
  const sync=()=>{
   const opened=panel.classList.contains("open");
   opener.setAttribute("aria-expanded",String(opened));
   if(opened){
    panel.setAttribute("role","dialog");
    panel.setAttribute("aria-modal","true");
    panel.setAttribute("aria-label","سلة المشتريات");
   }
  };
  new MutationObserver(sync).observe(panel,{attributes:true,attributeFilter:["class"]});
  sync();
  panel.addEventListener("keydown",event=>{
   if(event.key!=="Tab"||!panel.classList.contains("open"))return;
   const focusable=[...panel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')]
    .filter(el=>el.getClientRects().length);
   if(!focusable.length){event.preventDefault();closer.focus();return;}
   const first=focusable[0],last=focusable[focusable.length-1];
   if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
   else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  document.addEventListener("click",event=>{
   const target=event.target instanceof Element?event.target:null;
   if(target?.closest(".add-cart")&&panel.classList.contains("open")){
    sync();
    closer.focus({preventScroll:true});
   }
  });
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});
 else boot();
})();
