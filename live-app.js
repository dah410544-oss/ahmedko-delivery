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
  // Unified full-app refresh: pull down at the top, header button, or home navigation.
  let refreshBusy=false;
  const refreshApp=async()=>{
    if(refreshBusy)return;
    if(!navigator.onLine){
      showNetworkState(false);
      indicator.innerHTML='<span class="spin">!</span><span>لا يوجد اتصال — حاول عند عودة الإنترنت</span>';
      indicator.classList.add("show");
      setTimeout(()=>indicator.classList.remove("show"),2600);
      return;
    }
    refreshBusy=true;
    indicator.classList.add("show","busy");
    indicator.innerHTML='<span class="spin">↻</span><span>جارٍ تحديث أحمدكو…</span>';
    try{
      if("serviceWorker" in navigator){
        const reg=await navigator.serviceWorker.getRegistration();
        if(reg){
          await reg.update().catch(()=>{});
          if(reg.installing){
            await new Promise(resolve=>{
              const worker=reg.installing;
              if(!worker){resolve();return;}
              const finish=()=>{
                if(worker.state==="installed"||worker.state==="redundant"||worker.state==="activated"){
                  worker.removeEventListener("statechange",finish);resolve();
                }
              };
              worker.addEventListener("statechange",finish);finish();
              setTimeout(resolve,5000);
            });
          }
          if(reg.waiting){
            const changed=new Promise(resolve=>{
              const done=()=>{navigator.serviceWorker.removeEventListener("controllerchange",done);resolve();};
              navigator.serviceWorker.addEventListener("controllerchange",done);
              setTimeout(()=>{navigator.serviceWorker.removeEventListener("controllerchange",done);resolve();},2200);
            });
            reg.waiting.postMessage({type:"SKIP_WAITING"});
            await changed;
          }
        }
      }
      // Reload the current app section so its live data and page scripts are fetched again.
      location.reload();
    }catch(error){
      console.warn("AHMEDKO refresh:",error);
      refreshBusy=false;
      indicator.classList.remove("busy");
      indicator.innerHTML='<span class="spin">!</span><span>تعذّر التحديث، حاول مجدداً</span>';
      setTimeout(()=>indicator.classList.remove("show"),2800);
    }
  };

  const header=document.querySelector(".ahmedko-header");
  if(header&&!document.getElementById("akUnifiedRefresh")){
    const button=document.createElement("button");
    button.id="akUnifiedRefresh";button.type="button";button.textContent="↻ تحديث";
    button.setAttribute("aria-label","تحديث تطبيق أحمدكو");
    button.style.cssText="min-height:38px;padding:7px 12px;border:1px solid #f5c32b;border-radius:11px;background:#f5c32b;color:#071a35;font:800 12px Arial,sans-serif;cursor:pointer;white-space:nowrap;order:-1";
    const menu=header.querySelector(".menu-trigger");
    if(menu)menu.insertAdjacentElement("afterend",button);else header.insertBefore(button,header.firstChild);
    button.addEventListener("click",refreshApp);
    const controlStyle=document.createElement("style");
    controlStyle.textContent="#akUnifiedRefresh{flex:0 0 auto;box-shadow:0 4px 12px #071a3520}#akUnifiedRefresh:disabled{opacity:.75}@media(max-width:760px){#akUnifiedRefresh{min-height:34px;padding:6px 9px;font-size:11px}}";
    document.head.appendChild(controlStyle);
  }

  document.addEventListener("click",event=>{
    const link=event.target instanceof Element?event.target.closest('a[href="#home"],a[href="#akAppHome"]'):null;
    if(link){
      event.preventDefault();
      history.replaceState(null,"",location.pathname+location.search+"#home");
      refreshApp();
    }
  },true);

  // Native-feeling pull-to-refresh on every app page; only activates at the top edge.
  let touchStartY=0,touchStartX=0,pullDistance=0,pullTracking=false;
  const pullThreshold=86;
  const setPullVisual=distance=>{
    const shown=Math.min(68,Math.max(0,distance*.55));
    indicator.style.transform="translate(-50%,"+(shown-100)+"%)";
    indicator.style.opacity=shown>0?"1":"0";
  };
  document.addEventListener("touchstart",event=>{
    if(event.touches.length!==1||refreshBusy)return;
    const target=event.target instanceof Element?event.target:null;
    if(target&&target.closest("input,textarea,select,[contenteditable='true'],.modal,[role='dialog']"))return;
    const top=window.scrollY||(document.scrollingElement&&document.scrollingElement.scrollTop)||0;
    if(top>1)return;
    touchStartY=event.touches[0].clientY;
    touchStartX=event.touches[0].clientX;
    pullDistance=0;pullTracking=true;
    indicator.classList.remove("busy");
    indicator.innerHTML='<span class="spin">↓</span><span>اسحب للأسفل للتحديث</span>';
  },{passive:true});
  document.addEventListener("touchmove",event=>{
    if(!pullTracking||event.touches.length!==1||refreshBusy)return;
    const dx=event.touches[0].clientX-touchStartX;
    const dy=event.touches[0].clientY-touchStartY;
    if(Math.abs(dx)>Math.abs(dy)*.8){pullTracking=false;return;}
    if(dy<=0){pullDistance=0;setPullVisual(0);return;}
    const top=window.scrollY||(document.scrollingElement&&document.scrollingElement.scrollTop)||0;
    if(top>1){pullTracking=false;setPullVisual(0);return;}
    pullDistance=dy;
    if(dy>8){
      /* Do not cancel ordinary finger movement: reserve preventDefault for a deliberate pull-to-refresh. */
      if(dy>=pullThreshold&&event.cancelable)event.preventDefault();
      indicator.classList.add("show");
      indicator.innerHTML=dy>=pullThreshold
        ?'<span class="spin">↻</span><span>اترك الشاشة لتحديث أحمدكو</span>'
        :'<span class="spin">↓</span><span>اسحب أكثر للتحديث</span>';
      setPullVisual(dy);
    }
  },{passive:false});
  const finishPull=()=>{
    if(!pullTracking)return;
    pullTracking=false;
    const shouldRefresh=pullDistance>=pullThreshold;
    pullDistance=0;
    if(shouldRefresh){
      setPullVisual(68);
      if(navigator.vibrate)navigator.vibrate(18);
      refreshApp();
    }else{
      indicator.classList.remove("show");
      setPullVisual(0);
    }
  };
  document.addEventListener("touchend",finishPull,{passive:true});
  document.addEventListener("touchcancel",finishPull,{passive:true});
  const pullStyle=document.createElement("style");
  pullStyle.textContent="#ahmedkoLiveRefresh{top:0;left:50%;transform:translate(-50%,-100%);opacity:0;transition:transform .16s ease,opacity .16s ease;pointer-events:none}#ahmedkoLiveRefresh.show{opacity:1}#ahmedkoLiveRefresh.busy .spin{animation:ahmedkoLiveSpin .8s linear infinite}html,body{overscroll-behavior-y:auto}";
  document.head.appendChild(pullStyle);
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
      {icon:"💬",title:"تواصل مع المكتب",detail:"مساعدة مباشرة عبر واتساب",href:"https://wa.me/970598407547",external:true}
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
        const path=location.pathname.split("/").pop()||"index.html";
        nav.querySelectorAll("a").forEach(link=>{
          const href=link.getAttribute("href")||"";
          const active=href===hash ||
            (href==="#home"&&(path==="index.html"||path==="")) ||
            (href.startsWith("customer.html")&&path==="customer.html") ||
            (href==="wallet.html"&&path==="wallet.html") ||
            (href==="account.html"&&path==="account.html");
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


/* AHMEDKO VISUAL REBUILD — unified, calm, mobile-first design layer. */
(()=>{
 if(window.__ahmedkoVisualRebuild)return;
 window.__ahmedkoVisualRebuild=true;
 const css=`
 :root{--ak-navy:#071a35;--ak-blue:#102849;--ak-gold:#f5c32b;--ak-bg:#f5f7fb;--ak-card:#fff;--ak-text:#17243a;--ak-muted:#68778d;--ak-line:#e5eaf1}
 html{scroll-behavior:smooth;scroll-padding-top:88px}
 body{background:var(--ak-bg)!important;color:var(--ak-text)!important;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif!important}
 .ahmedko-header{position:sticky!important;top:0;z-index:40!important;min-height:64px!important;padding:8px clamp(14px,4vw,44px)!important;display:flex!important;align-items:center!important;gap:14px!important;background:rgba(255,255,255,.96)!important;border-bottom:1px solid var(--ak-line)!important;box-shadow:0 4px 18px #071a3509!important;backdrop-filter:blur(14px)}
 .ahmedko-header .brand{display:flex!important;flex-direction:column!important;gap:0!important;text-decoration:none!important;line-height:1.15}
 .ahmedko-header .brand-ar{font-size:21px!important;font-weight:950!important;color:var(--ak-navy)!important}
 .ahmedko-header .brand-en{font-size:9px!important;letter-spacing:1.1px!important;color:#68778d!important}
 .ahmedko-header .nav{gap:clamp(8px,1.5vw,20px)!important;align-items:center}
 .ahmedko-header .nav a{font-size:12px!important;font-weight:750!important;color:#344761!important;text-decoration:none!important}
 .ahmedko-header .nav a:hover{color:#9a7000!important}
 #ahmedkoDownloadBtn{min-height:40px!important;padding:9px 13px!important;border-radius:12px!important;font-size:11px!important;font-weight:900!important;box-shadow:none!important}
 .date-strip{max-width:1440px;margin:auto;background:transparent!important;border:0!important;padding:12px 22px 0!important;display:flex;gap:8px;align-items:center;font-size:11px}
 .hero{width:calc(100% - 32px)!important;max-width:1440px!important;min-height:260px!important;margin:12px auto 0!important;padding:clamp(26px,5vw,58px)!important;border:0!important;border-radius:25px!important;background:linear-gradient(115deg,#071a35 0%,#102f55 65%,#174574 100%)!important;box-shadow:0 15px 38px #071a351c!important}
 .hero:before{width:270px!important;height:270px!important;left:auto!important;right:-100px!important;top:-145px!important;border-color:#ffffff14!important;box-shadow:0 0 0 32px #ffffff07,0 0 0 64px #ffffff05!important}
 .hero:after{content:none!important;display:none!important}
 .hero .eyebrow{display:inline-flex!important;border:1px solid #f5c32b66!important;background:#f5c32b18!important;border-radius:999px!important;padding:7px 13px!important;color:#ffdf78!important;font-size:11px!important;font-weight:800!important}
 .hero h1{max-width:700px!important;font-size:clamp(32px,5vw,54px)!important;line-height:1.3!important;margin:16px 0 10px!important;letter-spacing:-.6px!important}
 .hero h1 span{color:#ffd34f!important}
 .hero p{max-width:600px!important;font-size:14px!important;line-height:1.9!important;color:#d9e4f2!important}
 .hero-actions{display:flex!important;flex-wrap:wrap!important;gap:9px!important;margin-top:20px!important}
 .hero-actions .btn{min-height:46px!important;min-width:0!important;padding:11px 17px!important;border-radius:12px!important;font-size:12px!important;font-weight:850!important;box-shadow:none!important}
 .hero-actions .hero-secondary{background:#ffffff12!important;border:1px solid #ffffff44!important;color:#fff!important}
 #homeQuickSearch{width:calc(100% - 36px)!important;max-width:900px!important;margin:18px auto 0!important;padding:7px 8px 7px 14px!important;border:1px solid #e3e9f1!important;border-radius:15px!important;box-shadow:0 6px 20px #10284908!important}
 #homeQuickSearch input{font-size:14px!important}
 #homeQuickSearch button{border-radius:10px!important;font-size:12px!important;font-weight:850!important}
 .home-shortcuts{max-width:1120px!important;margin:14px auto 4px!important;padding:0 18px!important;display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important}
 .shortcut-card,.ak-easy-shortcut{min-height:72px!important;padding:12px!important;border:1px solid var(--ak-line)!important;border-radius:15px!important;background:#fff!important;box-shadow:0 5px 16px #10284907!important;color:var(--ak-text)!important}
 .shortcut-card:hover,.ak-easy-shortcut:hover{transform:translateY(-2px)!important;border-color:#e7c75f!important;box-shadow:0 9px 20px #10284910!important}
 .shortcut-icon{width:39px!important;height:39px!important;flex-basis:39px!important;background:#fff7dc!important;border:1px solid #f3e3ad!important;border-radius:12px!important;font-size:19px!important}
 .shortcut-card strong{font-size:12px!important;color:var(--ak-navy)!important}
 .shortcut-card small{font-size:10px!important;color:var(--ak-muted)!important}
 .shortcut-card>b{color:#ad8000!important}
 main>section:not(.hero):not(.home-shortcuts){max-width:1440px!important}
 #services,#transport,#market{padding:34px clamp(16px,3vw,34px)!important}
 .heading{margin-bottom:17px!important}
 .heading h2{font-size:clamp(20px,2.7vw,26px)!important;color:var(--ak-navy)!important;font-weight:900!important}
 .heading p,.search-hint{font-size:12px!important;color:var(--ak-muted)!important;line-height:1.8!important}
 #storeSearchForm{display:flex!important;gap:8px!important;padding:8px!important;border:1px solid var(--ak-line)!important;border-radius:14px!important;background:#fff!important}
 #storeSearch{min-height:44px!important;border:0!important;background:transparent!important;box-shadow:none!important;font-size:14px!important}
 #submitStoreSearch{min-height:42px!important;border-radius:10px!important;padding-inline:18px!important}
 .store-grid{gap:14px!important}
 .store{border:1px solid var(--ak-line)!important;border-radius:17px!important;background:#fff!important;box-shadow:0 5px 18px #10284908!important;overflow:hidden!important}
 .store:hover{transform:translateY(-2px)!important;box-shadow:0 12px 25px #10284912!important;border-color:#e5cb79!important}
 .store h3,.store-title-button{color:var(--ak-navy)!important;font-weight:900!important}
 .product{border:1px solid var(--ak-line)!important;border-radius:13px!important;background:#fff!important}
 .product h5{font-size:13px!important;color:var(--ak-navy)!important}
 .product p{font-size:11px!important;color:var(--ak-muted)!important}
 .add-cart,.small.yellow,.btn.yellow{border-radius:11px!important;font-weight:850!important}
 #contact.contact{max-width:1380px!important;margin:16px auto 28px!important;padding:26px!important;border-radius:20px!important}
 .mobile-bottom-nav{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:2px!important;padding:6px 5px calc(6px + env(safe-area-inset-bottom))!important;background:rgba(255,255,255,.97)!important;border-top:1px solid var(--ak-line)!important;box-shadow:0 -6px 22px #1028490b!important;backdrop-filter:blur(14px)}
 .mobile-bottom-nav a{min-height:49px!important;gap:2px!important;color:#65738a!important;font-size:18px!important}
 .mobile-bottom-nav a small{font-size:9px!important;font-weight:800!important}
 .mobile-bottom-nav a[href="#market"]{color:var(--ak-navy)!important}
 .cart-fab{border-radius:14px!important;box-shadow:0 8px 22px #071a3530!important}
 .cart-panel{z-index:60!important}
 .cart-box{border-radius:22px 22px 0 0!important}
 .cart-head{border-bottom:1px solid var(--ak-line)!important}
 .cart-form input,.cart-form select,.cart-form textarea{min-height:45px!important;border-radius:11px!important;font-size:14px!important}
 #checkoutStatus{font-size:12px!important;line-height:1.8!important}
 .assistant-toggle{border-radius:13px!important;box-shadow:0 5px 16px #10284922!important}
 @media(max-width:760px){
  .ahmedko-header{min-height:58px!important;padding:7px 12px!important}
  .ahmedko-header .nav{display:none!important}
  #ahmedkoDownloadBtn{margin-inline-start:auto!important;max-width:130px!important;white-space:normal!important;text-align:center!important;font-size:10px!important}
  .hero{width:calc(100% - 20px)!important;margin-top:9px!important;padding:25px 19px!important;border-radius:20px!important;min-height:0!important}
  .hero h1{font-size:clamp(29px,8vw,39px)!important}
  .hero p{font-size:12px!important}
  .hero-actions{display:grid!important;grid-template-columns:1fr 1fr!important}
  .hero-actions .btn{width:100%!important;min-height:44px!important;padding:9px 7px!important;font-size:11px!important}
  .hero-actions .btn:last-child{grid-column:1/-1}
  #homeQuickSearch{width:calc(100% - 24px)!important;margin-top:13px!important}
  #homeQuickSearch button{padding-inline:12px!important}
  .home-shortcuts{grid-template-columns:repeat(2,minmax(0,1fr))!important;padding-inline:12px!important;gap:8px!important}
  .shortcut-card,.ak-easy-shortcut{min-height:68px!important;padding:9px!important;gap:7px!important}
  .shortcut-icon{width:34px!important;height:34px!important;flex-basis:34px!important;font-size:17px!important}
  .shortcut-card strong{font-size:11px!important}
  .shortcut-card small{font-size:9px!important}
  #services,#transport,#market{padding:26px 13px!important}
  .store-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important}
  #contact.contact{margin:12px!important;padding:19px!important}
  .assistant-toggle{right:10px!important;bottom:calc(78px + env(safe-area-inset-bottom))!important}
 }
 @media(max-width:380px){
  .store-grid{grid-template-columns:1fr 1fr!important}
  .hero-actions{grid-template-columns:1fr!important}
  .hero-actions .btn:last-child{grid-column:auto}
  .shortcut-card small{display:none!important}
 }
 @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.store,.shortcut-card{transition:none!important}}
 `;
 const apply=()=>{
  if(!document.getElementById("ahmedko-visual-rebuild-style")){
   const style=document.createElement("style");style.id="ahmedko-visual-rebuild-style";style.textContent=css;document.head.appendChild(style);
  }
  const nav=document.querySelector(".mobile-bottom-nav");
  if(nav)nav.setAttribute("aria-label","التنقل الرئيسي");
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply,{once:true});else apply();
})();
