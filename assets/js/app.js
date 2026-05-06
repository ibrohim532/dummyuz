"use strict";let _0x4a8cgd;const State={'\u0075\u0073\u0065\u0072':null,"plans":[],"projects":[],'\u0063\u0075\u0072\u0072\u0065\u006E\u0074\u0050\u0072\u006F\u006A\u0065\u0063\u0074':null};_0x4a8cgd=616987^616986;const API={async post(action,data={}){const res=await fetch("\u002F\u0061\u0070\u0069\u002F\u0061\u006A\u0061\u0078\u005F\u0064\u0061\u0074\u0061",{'\u006D\u0065\u0074\u0068\u006F\u0064':'POST','\u0068\u0065\u0061\u0064\u0065\u0072\u0073':{"\u0043\u006F\u006E\u0074\u0065\u006E\u0074\u002D\u0054\u0079\u0070\u0065":"\u0061\u0070\u0070\u006C\u0069\u0063\u0061\u0074\u0069\u006F\u006E\u002F\u006A\u0073\u006F\u006E"},"body":JSON['\u0073\u0074\u0072\u0069\u006E\u0067\u0069\u0066\u0079']({'\u0061\u0063\u0074\u0069\u006F\u006E':action,...data})});return res['\u006A\u0073\u006F\u006E']();}};function toast(msg,type="\u0069\u006E\u0066\u006F",duration=849302^850486){var _0xee697d=(843684^843686)+(368201^368202);const _0x88gc8e={'\u0073\u0075\u0063\u0063\u0065\u0073\u0073':"\u2713","error":"\u2717","info":"\u2139"};_0xee697d=102727^102727;const _0x01ee=document['\u0063\u0072\u0065\u0061\u0074\u0065\u0045\u006C\u0065\u006D\u0065\u006E\u0074']("\u0064\u0069\u0076");_0x01ee['\u0063\u006C\u0061\u0073\u0073\u004E\u0061\u006D\u0065']=`toast-msg toast-${type}`;_0x01ee['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=`<span style="font-size:16px;font-weight:700">${_0x88gc8e[type]||"\u2022"}</span><span>${msg}</span>`;document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0074\u006F\u0061\u0073\u0074\u002D\u0063\u006F\u006E\u0074\u0061\u0069\u006E\u0065\u0072")['\u0061\u0070\u0070\u0065\u006E\u0064\u0043\u0068\u0069\u006C\u0064'](_0x01ee);setTimeout(()=>{_0x01ee['\u0073\u0074\u0079\u006C\u0065']['\u006F\u0070\u0061\u0063\u0069\u0074\u0079']="\u0030";_0x01ee['\u0073\u0074\u0079\u006C\u0065']['\u0074\u0072\u0061\u006E\u0073\u0069\u0074\u0069\u006F\u006E']="\u006F\u0070\u0061\u0063\u0069\u0074\u0079\u0020\u002E\u0033\u0073";setTimeout(()=>_0x01ee['\u0072\u0065\u006D\u006F\u0076\u0065'](),839447^839227);},duration);}const Router={'\u0072\u006F\u0075\u0074\u0065\u0073':{},register(path,handler){this['\u0072\u006F\u0075\u0074\u0065\u0073'][path]=handler;},async navigate(path,push=!![]){if(push&&location['\u0070\u0061\u0074\u0068\u006E\u0061\u006D\u0065']!==path)history['\u0070\u0075\u0073\u0068\u0053\u0074\u0061\u0074\u0065']({},'',path);const content=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("tnetnoc-egap".split("").reverse().join(""));let handler=this['\u0072\u006F\u0075\u0074\u0065\u0073'][path];if(!handler){for(const[pattern,fn]of Object['\u0065\u006E\u0074\u0072\u0069\u0065\u0073'](this['\u0072\u006F\u0075\u0074\u0065\u0073'])){var _0x1dc=(320536^320529)+(419910^419909);const regex=new RegExp("\u005E"+pattern['\u0072\u0065\u0070\u006C\u0061\u0063\u0065'](new RegExp("/\\".split("").reverse().join(""),'\u0067'),"\u002F")['\u0072\u0065\u0070\u006C\u0061\u0063\u0065'](new RegExp(")+]/^[(:".split("").reverse().join(""),'\u0067'),")+]/^[(".split("").reverse().join(""))+"\u0024");_0x1dc=(744848^744850)+(986820^986823);var _0xc536f=(422693^422692)+(551434^551438);const m=path['\u006D\u0061\u0074\u0063\u0068'](regex);_0xc536f="pccipk".split("").reverse().join("");if(m){handler=()=>fn(...m['\u0073\u006C\u0069\u0063\u0065'](857411^857410));break;}}}if(!handler){handler=this['\u0072\u006F\u0075\u0074\u0065\u0073']['404']||(()=>render404());}content['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=">vid/<>vid/<>\"xp3:htdiw-redrob;xp04:thgieh;xp04:htdiw\"=elyts \"rennips\"=ssalc vid<>\"]hv06[-h-nim retnec-yfitsuj retnec-smeti xelf\"=ssalc vid<".split("").reverse().join("");try{await handler(path);}catch(e){console['\u0065\u0072\u0072\u006F\u0072'](e);}},init(){window['\u0061\u0064\u0064\u0045\u0076\u0065\u006E\u0074\u004C\u0069\u0073\u0074\u0065\u006E\u0065\u0072']("\u0070\u006F\u0070\u0073\u0074\u0061\u0074\u0065",()=>this['\u006E\u0061\u0076\u0069\u0067\u0061\u0074\u0065'](location['\u0070\u0061\u0074\u0068\u006E\u0061\u006D\u0065'],false));document['\u0061\u0064\u0064\u0045\u0076\u0065\u006E\u0074\u004C\u0069\u0073\u0074\u0065\u006E\u0065\u0072']("\u0063\u006C\u0069\u0063\u006B",e=>{const a=e['\u0074\u0061\u0072\u0067\u0065\u0074']['\u0063\u006C\u006F\u0073\u0065\u0073\u0074']("\u005B\u0064\u0061\u0074\u0061\u002D\u006C\u0069\u006E\u006B\u005D");if(a){e['\u0070\u0072\u0065\u0076\u0065\u006E\u0074\u0044\u0065\u0066\u0061\u0075\u006C\u0074']();this['\u006E\u0061\u0076\u0069\u0067\u0061\u0074\u0065'](a['\u0064\u0061\u0074\u0061\u0073\u0065\u0074']['\u006C\u0069\u006E\u006B']||a['\u0067\u0065\u0074\u0041\u0074\u0074\u0072\u0069\u0062\u0075\u0074\u0065']("\u0068\u0072\u0065\u0066"));}});}};function isLoggedIn(){return!!State['\u0075\u0073\u0065\u0072'];}async function loadUser(_0xfa3afa){const _0xc9g8f=await API['\u0070\u006F\u0073\u0074']("\u006D\u0065");_0xfa3afa=176344^176345;if(_0xc9g8f['\u0073\u0075\u0063\u0063\u0065\u0073\u0073']){State['\u0075\u0073\u0065\u0072']=_0xc9g8f['\u0075\u0073\u0065\u0072'];return!![];}State['\u0075\u0073\u0065\u0072']=null;return false;}function setPage(html){const _0x1e1a=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0070\u0061\u0067\u0065\u002D\u0063\u006F\u006E\u0074\u0065\u006E\u0074");_0x1e1a['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=html;_0x1e1a['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0072\u0065\u006D\u006F\u0076\u0065']("\u0070\u0061\u0067\u0065\u002D\u0065\u006E\u0074\u0065\u0072");void _0x1e1a['\u006F\u0066\u0066\u0073\u0065\u0074\u0057\u0069\u0064\u0074\u0068'];_0x1e1a['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0061\u0064\u0064']("\u0070\u0061\u0067\u0065\u002D\u0065\u006E\u0074\u0065\u0072");if(window['\u0050\u0072\u0069\u0073\u006D'])setTimeout(()=>Prism['\u0068\u0069\u0067\u0068\u006C\u0069\u0067\u0068\u0074\u0041\u006C\u006C'](),682052^682016);}function navbar(active=''){const _0xcgd=isLoggedIn()?`<a class="btn btn-ghost btn-sm ${active==="\u0064\u006F\u0063\u0073"?"\u0074\u0065\u0078\u0074\u002D\u0062\u0072\u0061\u006E\u0064\u002D\u0034\u0030\u0030":''}" href="/docs" data-link="/docs">Docs</a>
           <a class="btn btn-ghost btn-sm ${active==="\u0070\u0072\u0069\u0063\u0069\u006E\u0067"?"\u0074\u0065\u0078\u0074\u002D\u0062\u0072\u0061\u006E\u0064\u002D\u0034\u0030\u0030":''}" href="/pricing" data-link="/pricing">Narxlar</a>
           <a class="btn btn-sm btn-success gap-2" href="/dashboard" data-link="/dashboard">
             <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="3" y="3" width="7" height="7" rx="1" stroke-width="2"/><rect x="14" y="3" width="7" height="7" rx="1" stroke-width="2"/><rect x="3" y="14" width="7" height="7" rx="1" stroke-width="2"/><rect x="14" y="14" width="7" height="7" rx="1" stroke-width="2"/></svg>
             Dashboard
           </a>`:`<a class="btn btn-ghost btn-sm ${active==="\u0064\u006F\u0063\u0073"?"004-dnarb-txet".split("").reverse().join(""):''}" href="/docs" data-link="/docs">Docs</a>
           <a class="btn btn-ghost btn-sm ${active==="\u0070\u0072\u0069\u0063\u0069\u006E\u0067"?"\u0074\u0065\u0078\u0074\u002D\u0062\u0072\u0061\u006E\u0064\u002D\u0034\u0030\u0030":''}" href="/pricing" data-link="/pricing">Narxlar</a>
           <a class="btn btn-ghost btn-sm" href="/login" data-link="/login">Kirish</a>
           <a class="btn btn-success btn-sm" href="/register" data-link="/register">Bepul boshlash</a>`;return`
    <nav class="navbar bg-base-200/80 backdrop-blur border-b border-base-content/10 sticky top-0 z-50 px-4 md:px-8">
      <div class="navbar-start">
        <a href="/" data-link="/" class="flex items-center gap-2 group">
          <div class="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center glow-sm group-hover:glow transition-all">
            <span class="text-black font-bold text-sm font-mono">D</span>
          </div>
          <span class="font-bold text-lg tracking-tight">dummy<span class="text-brand-400">.uz</span></span>
        </a>
      </div>
      <div class="navbar-end gap-2">${_0xcgd}</div>
    </nav>`;}function footer(){return`
    <footer class="footer footer-center p-10 bg-base-200 border-t border-base-content/10 mt-20">
      <div>
        <div class="flex items-center gap-2 mb-2">
          <div class="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center">
            <span class="text-black font-bold text-xs font-mono">D</span>
          </div>
          <span class="font-bold text-base tracking-tight">dummy<span class="text-brand-400">.uz</span></span>
        </div>
        <p class="text-base-content/50 text-sm">O'zbek developerlar uchun Mock API platformasi</p>
        <p class="text-base-content/30 text-xs mt-2">© ${new Date()['\u0067\u0065\u0074\u0046\u0075\u006C\u006C\u0059\u0065\u0061\u0072']()} dummy.uz — Barcha huquqlar himoyalangan</p>
      </div>
    </footer>`;}async function renderHome(){setPage(`
    ${navbar()}
    <main>
      <!-- Hero -->
      <section class="relative overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-brand-950/50 via-base-300 to-base-300 pointer-events-none"></div>
        <div class="absolute top-0 right-0 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div class="relative max-w-6xl mx-auto px-4 md:px-8 py-24 md:py-36">
          <div class="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/30 rounded-full px-4 py-2 text-brand-400 text-sm font-medium mb-6">
            <span class="w-2 h-2 bg-brand-400 rounded-full animate-pulse"></span>
            v1.0 — Endi ochiq beta
          </div>
          <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Fake API — <br><span class="gradient-text">Haqiqiy tezlik</span>
          </h1>
          <p class="text-base-content/60 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            Loyihangiz uchun bir zumda Mock REST API yarating. Haqiqiy ma'lumotlar bilan test qiling — 
            JSON, CRUD, filterlash, pagination — hammasi tayyor.
          </p>
          <div class="flex flex-wrap gap-4">
            <a href="/register" data-link="/register" class="btn btn-success btn-lg gap-2 glow">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              Bepul boshlash
            </a>
            <a href="/docs" data-link="/docs" class="btn btn-outline btn-lg gap-2">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
              Hujjatlar
            </a>
          </div>
          <!-- Quick stats -->
          <div class="grid grid-cols-3 gap-6 mt-16 max-w-lg">
            ${[["\u0031\u0030\u004B\u002B","nuk/ralvor'oS".split("").reverse().join("")],["\u0039\u0039\u002E\u0039\u0025","emitpU".split("").reverse().join("")],["m'os 0".split("").reverse().join(""),"firat lupeB".split("").reverse().join("")]]['\u006D\u0061\u0070'](([n,l])=>`
            <div>
              <div class="text-2xl font-bold text-brand-400">${n}</div>
              <div class="text-xs text-base-content/40 mt-0.5">${l}</div>
            </div>`)['\u006A\u006F\u0069\u006E']('')}
          </div>
        </div>
      </section>

      <!-- Code preview -->
      <section class="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <div class="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold mb-4">Bir necha soniyada tayor</h2>
            <p class="text-base-content/60 mb-6 leading-relaxed">
              Loyiha yarating, API kalitingizni oling va darhol so'rov yuboring. 
              Hech qanday server kerak emas.
            </p>
            <div class="space-y-3">
              ${[["\u0031","\u0052\u006F\u0027\u0079\u0078\u0061\u0074\u0064\u0061\u006E\u0020\u006F\u0027\u0074\u0069\u006E\u0067\u0020\u0079\u006F\u006B\u0069\u0020\u006B\u0069\u0072\u0069\u006E\u0067"],["\u0032","\u0059\u0061\u006E\u0067\u0069\u0020\u006C\u006F\u0079\u0069\u0068\u0061\u0020\u0079\u0061\u0072\u0061\u0074\u0069\u006E\u0067"],["\u0033","\u0041\u0050\u0049\u0020\u006B\u0061\u006C\u0069\u0074\u006E\u0069\u0020\u006E\u0075\u0073\u0078\u0061\u0020\u006F\u006C\u0069\u006E\u0067"],["\u0034","\u0053\u006F\u0027\u0072\u006F\u0076\u0020\u0079\u0075\u0062\u006F\u0072\u0069\u006E\u0067"]]['\u006D\u0061\u0070'](([n,t])=>`
              <div class="flex items-center gap-3">
                <div class="w-7 h-7 rounded-full bg-brand-500/20 border border-brand-500/40 flex items-center justify-center text-brand-400 text-xs font-bold shrink-0">${n}</div>
                <span class="text-base-content/80">${t}</span>
              </div>`)['\u006A\u006F\u0069\u006E']('')}
            </div>
          </div>
          <div class="relative">
            <div class="bg-base-200 rounded-2xl border border-base-content/10 overflow-hidden">
              <div class="flex items-center gap-2 px-4 py-3 bg-base-300 border-b border-base-content/10">
                <div class="w-3 h-3 rounded-full bg-red-500/60"></div>
                <div class="w-3 h-3 rounded-full bg-yellow-500/60"></div>
                <div class="w-3 h-3 rounded-full bg-green-500/60"></div>
                <span class="ml-2 text-xs text-base-content/40 font-mono">terminal</span>
              </div>
              <pre class="p-5 text-sm text-brand-400 font-mono overflow-x-auto leading-relaxed"><code># GET barcha yozuvlar
curl https://dummy.uz/p/my-project \\
  -H "X-API-Key: dmy_your_key"

# POST yangi yozuv
curl -X POST https://dummy.uz/p/my-project \\
  -H "X-API-Key: dmy_your_key" \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Ali","city":"Toshkent"}'

# DELETE
curl -X DELETE https://dummy.uz/p/my-project/42 \\
  -H "X-API-Key: dmy_your_key"</code></pre>
            </div>
            <div class="absolute -top-3 -right-3 bg-brand-500 text-black text-xs font-bold px-3 py-1 rounded-full">REST API</div>
          </div>
        </div>
      </section>

      <!-- Features -->
      <section class="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <h2 class="text-3xl font-bold text-center mb-12">Nima bor?</h2>
        <div class="grid md:grid-cols-3 gap-6">
          ${[["\u26A1","\u0054\u0065\u007A\u0020\u0076\u0061\u0020\u006F\u0064\u0064\u0069\u0079","\u004C\u006F\u0079\u0069\u0068\u0061\u0020\u0079\u0061\u0072\u0061\u0074\u0069\u006E\u0067\u0020\u0076\u0061\u0020\u0064\u0061\u0072\u0068\u006F\u006C\u0020\u0043\u0052\u0055\u0044\u0020\u0041\u0050\u0049\u0020\u006F\u006C\u0069\u006E\u0067\u002E\u0020\u0048\u0065\u0063\u0068\u0020\u006E\u0061\u0072\u0073\u0061\u0020\u0073\u006F\u007A\u006C\u0061\u0073\u0068\u0020\u0073\u0068\u0061\u0072\u0074\u0020\u0065\u006D\u0061\u0073\u002E"],["\uD83C\uDFAD","raltomul'am ekaF".split("").reverse().join(""),"\u0046\u006F\u0079\u0064\u0061\u006C\u0061\u006E\u0075\u0076\u0063\u0068\u0069\u006C\u0061\u0072\u002C\u0020\u006D\u0061\u0068\u0073\u0075\u006C\u006F\u0074\u006C\u0061\u0072\u002C\u0020\u0070\u006F\u0073\u0074\u006C\u0061\u0072\u002C\u0020\u006A\u006F\u0079\u006C\u0061\u0073\u0068\u0075\u0076\u006C\u0061\u0072\u0020\u2014\u0020\u0068\u0061\u006D\u006D\u0061\u0020\u0074\u0075\u0072\u0020\u006D\u0061\u0027\u006C\u0075\u006D\u006F\u0074\u002E"],["\uDD11\uD83D".split("").reverse().join(""),"tilak IPA".split("").reverse().join(""),".nikmum hsalignay tqav nagalhoX .tilak IPA adihola nuhcu ahiyol rib raH".split("").reverse().join("")],["\uD83D\uDCC4","noitanigaP".split("").reverse().join(""),".idyalhsi adraltniopdne ahcraB .hsalafihas noso nalib 02=timil&1=egap?".split("").reverse().join("")],["\uD83C\uDDFA\uD83C\uDDFF","\u004F\u0027\u007A\u0062\u0065\u006B\u0020\u006D\u0061\u0027\u006C\u0075\u006D\u006F\u0074\u006C\u0061\u0072","\u004F\u0027\u007A\u0062\u0065\u006B\u0020\u0069\u0073\u006D\u006C\u0061\u0072\u0069\u002C\u0020\u006D\u0061\u006E\u007A\u0069\u006C\u006C\u0061\u0072\u002C\u0020\u0073\u0068\u0061\u0068\u0061\u0072\u006C\u0061\u0072\u0020\u0062\u0069\u006C\u0061\u006E\u0020\u0066\u0061\u006B\u0065\u0020\u0064\u0061\u0074\u0061\u0020\u0067\u0065\u006E\u0065\u0072\u0061\u0074\u0073\u0069\u0079\u0061\u002E"],["\uD83D\uDCCA","akitsitatS".split("").reverse().join(""),"\u0053\u006F\u0027\u0072\u006F\u0076\u006C\u0061\u0072\u0020\u0073\u006F\u006E\u0069\u002C\u0020\u006C\u006F\u0079\u0069\u0068\u0061\u006C\u0061\u0072\u0020\u0068\u006F\u006C\u0061\u0074\u0069\u0020\u2014\u0020\u0064\u0061\u0073\u0068\u0062\u006F\u0061\u0072\u0064\u0020\u0064\u0061\u0020\u0068\u0061\u006D\u006D\u0061\u0073\u0069\u0020\u006B\u006F\u0027\u0072\u0069\u006E\u0061\u0064\u0069\u002E"]]['\u006D\u0061\u0070'](([icon,title,desc])=>`
          <div class="bg-base-200 rounded-2xl p-6 border border-base-content/10 hover:border-brand-500/40 transition-all hover:-translate-y-0.5 group">
            <div class="text-3xl mb-4">${icon}</div>
            <h3 class="font-semibold text-lg mb-2 group-hover:text-brand-400 transition-colors">${title}</h3>
            <p class="text-base-content/50 text-sm leading-relaxed">${desc}</p>
          </div>`)['\u006A\u006F\u0069\u006E']('')}
        </div>
      </section>

      <!-- CTA -->
      <section class="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <div class="bg-gradient-to-r from-brand-950 to-base-200 rounded-3xl border border-brand-500/30 p-10 md:p-16 text-center relative overflow-hidden glow">
          <div class="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent pointer-events-none"></div>
          <h2 class="text-3xl md:text-4xl font-bold mb-4 relative">Bugun boshlang — <span class="text-brand-400">bepul</span></h2>
          <p class="text-base-content/60 mb-8 relative">Kredit karta shart emas. Free tarif doimo bepul.</p>
          <a href="/register" data-link="/register" class="btn btn-success btn-lg glow relative">
            Hoziroq ro'yxatdan o'ting
          </a>
        </div>
      </section>
    </main>
    ${footer()}`);}function renderLogin(){setPage(`
    ${navbar("nigol".split("").reverse().join(""))}
    <main class="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div class="w-full max-w-md animate-slide-up">
        <div class="text-center mb-8">
          <a href="/" data-link="/" class="inline-flex items-center gap-2 mb-6">
            <div class="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center glow">
              <span class="text-black font-bold font-mono">D</span>
            </div>
          </a>
          <h1 class="text-2xl font-bold">Xush kelibsiz</h1>
          <p class="text-base-content/50 mt-1">Hisobingizga kiring</p>
        </div>
        <div class="bg-base-200 rounded-2xl border border-base-content/10 p-8">
          <form id="login-form" novalidate>
            <div class="form-control mb-4">
              <label class="label pb-1"><span class="label-text font-medium">Email</span></label>
              <input type="email" id="login-email" name="email" class="input input-bordered w-full focus:input-success" placeholder="email@example.com" autocomplete="email" required>
            </div>
            <div class="form-control mb-6">
              <label class="label pb-1">
                <span class="label-text font-medium">Parol</span>
                <a href="/forgot-password" data-link="/forgot-password" class="label-text-alt text-brand-400 hover:underline">Parolni unutdim?</a>
              </label>
              <div class="relative">
                <input type="password" id="login-password" name="password" class="input input-bordered w-full focus:input-success pr-12" placeholder="••••••••" autocomplete="current-password" required>
                <button type="button" onclick="togglePass('login-password',this)" class="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/40 hover:text-base-content/80 transition-colors">
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                </button>
              </div>
            </div>
            <div id="login-error" class="hidden alert alert-error mb-4 text-sm py-2 px-4"></div>
            <button type="submit" id="login-btn" class="btn btn-success w-full">Kirish</button>
          </form>
          <div class="divider text-xs text-base-content/30 my-6">yoki</div>
          <p class="text-center text-sm text-base-content/50">
            Hisobingiz yo'qmi? 
            <a href="/register" data-link="/register" class="text-brand-400 hover:underline font-medium">Ro'yxatdan o'ting</a>
          </p>
        </div>
      </div>
    </main>
    ${footer()}`);document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u006C\u006F\u0067\u0069\u006E\u002D\u0066\u006F\u0072\u006D")['\u0061\u0064\u0064\u0045\u0076\u0065\u006E\u0074\u004C\u0069\u0073\u0074\u0065\u006E\u0065\u0072']("timbus".split("").reverse().join(""),async e=>{e['\u0070\u0072\u0065\u0076\u0065\u006E\u0074\u0044\u0065\u0066\u0061\u0075\u006C\u0074']();var _0xb9511f=(239288^239291)+(172608^172616);const _0xf5a=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("ntb-nigol".split("").reverse().join(""));_0xb9511f="dmgaki".split("").reverse().join("");const _0xd21c7g=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u006C\u006F\u0067\u0069\u006E\u002D\u0065\u0072\u0072\u006F\u0072");_0xd21c7g['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0061\u0064\u0064']("\u0068\u0069\u0064\u0064\u0065\u006E");_0xf5a['\u0064\u0069\u0073\u0061\u0062\u006C\u0065\u0064']=!![];_0xf5a['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']="\u003C\u0073\u0070\u0061\u006E\u0020\u0063\u006C\u0061\u0073\u0073\u003D\u0022\u0073\u0070\u0069\u006E\u006E\u0065\u0072\u0022\u003E\u003C\u002F\u0073\u0070\u0061\u006E\u003E";const _0x4506ff=await API['\u0070\u006F\u0073\u0074']("nigol".split("").reverse().join(""),{'\u0065\u006D\u0061\u0069\u006C':document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("liame-nigol".split("").reverse().join(""))['\u0076\u0061\u006C\u0075\u0065'],"password":document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("drowssap-nigol".split("").reverse().join(""))['\u0076\u0061\u006C\u0075\u0065']});if(_0x4506ff['\u0073\u0075\u0063\u0063\u0065\u0073\u0073']){State['\u0075\u0073\u0065\u0072']=_0x4506ff['\u0075\u0073\u0065\u0072'];toast("!zisbilek hsuX".split("").reverse().join(""),"sseccus".split("").reverse().join(""));Router['\u006E\u0061\u0076\u0069\u0067\u0061\u0074\u0065'](_0x4506ff['\u0072\u0065\u0064\u0069\u0072\u0065\u0063\u0074']||"\u002F\u0064\u0061\u0073\u0068\u0062\u006F\u0061\u0072\u0064");}else{_0xd21c7g['\u0074\u0065\u0078\u0074\u0043\u006F\u006E\u0074\u0065\u006E\u0074']=_0x4506ff['\u006D\u0065\u0073\u0073\u0061\u0067\u0065'];_0xd21c7g['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0072\u0065\u006D\u006F\u0076\u0065']("\u0068\u0069\u0064\u0064\u0065\u006E");_0xf5a['\u0064\u0069\u0073\u0061\u0062\u006C\u0065\u0064']=false;_0xf5a['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']="hsiriK".split("").reverse().join("");}});}function renderRegister(){setPage(`
    ${navbar()}
    <main class="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div class="w-full max-w-md animate-slide-up">
        <div class="text-center mb-8">
          <a href="/" data-link="/" class="inline-flex items-center gap-2 mb-6">
            <div class="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center glow">
              <span class="text-black font-bold font-mono">D</span>
            </div>
          </a>
          <h1 class="text-2xl font-bold">Ro'yxatdan o'ting</h1>
          <p class="text-base-content/50 mt-1">Bepul hisob yarating</p>
        </div>
        <div class="bg-base-200 rounded-2xl border border-base-content/10 p-8">
          <form id="reg-form" novalidate>
            <div class="form-control mb-4">
              <label class="label pb-1"><span class="label-text font-medium">To'liq ism</span></label>
              <input type="text" id="reg-name" class="input input-bordered w-full focus:input-success" placeholder="Ali Valiyev" autocomplete="name" required>
            </div>
            <div class="form-control mb-4">
              <label class="label pb-1"><span class="label-text font-medium">Email</span></label>
              <input type="email" id="reg-email" class="input input-bordered w-full focus:input-success" placeholder="email@example.com" autocomplete="email" required>
            </div>
            <div class="form-control mb-4">
              <label class="label pb-1"><span class="label-text font-medium">Parol</span></label>
              <div class="relative">
                <input type="password" id="reg-password" class="input input-bordered w-full focus:input-success pr-12" placeholder="Min 6 ta belgi" autocomplete="new-password" required>
                <button type="button" onclick="togglePass('reg-password',this)" class="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/40 hover:text-base-content/80 transition-colors">
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                </button>
              </div>
            </div>
            <div class="form-control mb-6">
              <label class="label pb-1"><span class="label-text font-medium">Parolni tasdiqlang</span></label>
              <input type="password" id="reg-confirm" class="input input-bordered w-full focus:input-success" placeholder="••••••••" autocomplete="new-password" required>
            </div>
            <div id="reg-error" class="hidden alert alert-error mb-4 text-sm py-2 px-4"></div>
            <button type="submit" id="reg-btn" class="btn btn-success w-full">Ro'yxatdan o'tish</button>
          </form>
          <div class="divider text-xs text-base-content/30 my-6">yoki</div>
          <p class="text-center text-sm text-base-content/50">
            Allaqachon hisob bormi? 
            <a href="/login" data-link="/login" class="text-brand-400 hover:underline font-medium">Kiring</a>
          </p>
        </div>
      </div>
    </main>
    ${footer()}`);document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("mrof-ger".split("").reverse().join(""))['\u0061\u0064\u0064\u0045\u0076\u0065\u006E\u0074\u004C\u0069\u0073\u0074\u0065\u006E\u0065\u0072']("\u0073\u0075\u0062\u006D\u0069\u0074",async e=>{e['\u0070\u0072\u0065\u0076\u0065\u006E\u0074\u0044\u0065\u0066\u0061\u0075\u006C\u0074']();const _0x6249cd=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0072\u0065\u0067\u002D\u0062\u0074\u006E");var _0x8f_0xdaf=(679123^679125)+(494857^494859);const _0x90ec=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("rorre-ger".split("").reverse().join(""));_0x8f_0xdaf=(452433^452437)+(394302^394298);_0x90ec['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0061\u0064\u0064']("\u0068\u0069\u0064\u0064\u0065\u006E");_0x6249cd['\u0064\u0069\u0073\u0061\u0062\u006C\u0065\u0064']=!![];_0x6249cd['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']="\u003C\u0073\u0070\u0061\u006E\u0020\u0063\u006C\u0061\u0073\u0073\u003D\u0022\u0073\u0070\u0069\u006E\u006E\u0065\u0072\u0022\u003E\u003C\u002F\u0073\u0070\u0061\u006E\u003E";var _0x1d6b=(362751^362746)+(296155^296159);const _0xc5de=await API['\u0070\u006F\u0073\u0074']("retsiger".split("").reverse().join(""),{'\u006E\u0061\u006D\u0065':document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0072\u0065\u0067\u002D\u006E\u0061\u006D\u0065")['\u0076\u0061\u006C\u0075\u0065'],'\u0065\u006D\u0061\u0069\u006C':document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("liame-ger".split("").reverse().join(""))['\u0076\u0061\u006C\u0075\u0065'],'\u0070\u0061\u0073\u0073\u0077\u006F\u0072\u0064':document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("drowssap-ger".split("").reverse().join(""))['\u0076\u0061\u006C\u0075\u0065'],'\u0070\u0061\u0073\u0073\u0077\u006F\u0072\u0064\u005F\u0063\u006F\u006E\u0066\u0069\u0072\u006D':document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0072\u0065\u0067\u002D\u0063\u006F\u006E\u0066\u0069\u0072\u006D")['\u0076\u0061\u006C\u0075\u0065']});_0x1d6b=(425274^425266)+(346296^346289);if(_0xc5de['\u0073\u0075\u0063\u0063\u0065\u0073\u0073']){toast(_0xc5de['\u006D\u0065\u0073\u0073\u0061\u0067\u0065'],"\u0073\u0075\u0063\u0063\u0065\u0073\u0073");Router['\u006E\u0061\u0076\u0069\u0067\u0061\u0074\u0065'](_0xc5de['\u0072\u0065\u0064\u0069\u0072\u0065\u0063\u0074']||"\u002F\u0064\u0061\u0073\u0068\u0062\u006F\u0061\u0072\u0064");}else{_0x90ec['\u0074\u0065\u0078\u0074\u0043\u006F\u006E\u0074\u0065\u006E\u0074']=_0xc5de['\u006D\u0065\u0073\u0073\u0061\u0067\u0065'];_0x90ec['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0072\u0065\u006D\u006F\u0076\u0065']("neddih".split("").reverse().join(""));_0x6249cd['\u0064\u0069\u0073\u0061\u0062\u006C\u0065\u0064']=false;_0x6249cd['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']="\u0052\u006F\u0027\u0079\u0078\u0061\u0074\u0064\u0061\u006E\u0020\u006F\u0027\u0074\u0069\u0073\u0068";}});}function renderForgot(){setPage(`
    ${navbar()}
    <main class="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div class="w-full max-w-md animate-slide-up">
        <div class="text-center mb-8">
          <div class="w-16 h-16 bg-brand-500/10 border border-brand-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/></svg>
          </div>
          <h1 class="text-2xl font-bold">Parolni tiklash</h1>
          <p class="text-base-content/50 mt-1">Email manzilingizni kiriting</p>
        </div>
        <div class="bg-base-200 rounded-2xl border border-base-content/10 p-8">
          <form id="forgot-form" novalidate>
            <div class="form-control mb-6">
              <label class="label pb-1"><span class="label-text font-medium">Email</span></label>
              <input type="email" id="forgot-email" class="input input-bordered w-full focus:input-success" placeholder="email@example.com" required>
            </div>
            <div id="forgot-msg" class="hidden mb-4 p-4 rounded-xl text-sm"></div>
            <button type="submit" id="forgot-btn" class="btn btn-success w-full">Havolani yuborish</button>
          </form>
          <div class="mt-4 text-center">
            <a href="/login" data-link="/login" class="text-sm text-brand-400 hover:underline">← Kirishga qaytish</a>
          </div>
        </div>
        <!-- Dev notice -->
        <div id="dev-token-box" class="hidden mt-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
          <p class="text-yellow-400 text-xs font-mono font-bold mb-2">DEV MODE — Reset Token:</p>
          <p id="dev-token" class="text-yellow-300 text-xs font-mono break-all"></p>
          <a id="dev-reset-link" href="#" class="btn btn-xs btn-warning mt-2" onclick="return false">Reset sahifasiga o'tish</a>
        </div>
      </div>
    </main>
    ${footer()}`);document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0066\u006F\u0072\u0067\u006F\u0074\u002D\u0066\u006F\u0072\u006D")['\u0061\u0064\u0064\u0045\u0076\u0065\u006E\u0074\u004C\u0069\u0073\u0074\u0065\u006E\u0065\u0072']("\u0073\u0075\u0062\u006D\u0069\u0074",async e=>{e['\u0070\u0072\u0065\u0076\u0065\u006E\u0074\u0044\u0065\u0066\u0061\u0075\u006C\u0074']();const _0x2c1a4a=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0066\u006F\u0072\u0067\u006F\u0074\u002D\u0062\u0074\u006E");const _0xffb=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("gsm-togrof".split("").reverse().join(""));_0x2c1a4a['\u0064\u0069\u0073\u0061\u0062\u006C\u0065\u0064']=!![];_0x2c1a4a['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']="\u003C\u0073\u0070\u0061\u006E\u0020\u0063\u006C\u0061\u0073\u0073\u003D\u0022\u0073\u0070\u0069\u006E\u006E\u0065\u0072\u0022\u003E\u003C\u002F\u0073\u0070\u0061\u006E\u003E";var _0x7ege=(657404^657403)+(335955^335958);const _0xa6df=await API['\u0070\u006F\u0073\u0074']("drowssap_togrof".split("").reverse().join(""),{'\u0065\u006D\u0061\u0069\u006C':document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0066\u006F\u0072\u0067\u006F\u0074\u002D\u0065\u006D\u0061\u0069\u006C")['\u0076\u0061\u006C\u0075\u0065']});_0x7ege=(820468^820466)+(152034^152032);_0xffb['\u0063\u006C\u0061\u0073\u0073\u004E\u0061\u006D\u0065']=_0xa6df['\u0073\u0075\u0063\u0063\u0065\u0073\u0073']?"004-dnarb-txet 03/005-dnarb-redrob redrob 01/005-dnarb-gb ms-txet lx-dednuor 4-p 4-bm".split("").reverse().join(""):"004-der-txet 03/005-der-redrob redrob 01/005-der-gb ms-txet lx-dednuor 4-p 4-bm".split("").reverse().join("");_0xffb['\u0074\u0065\u0078\u0074\u0043\u006F\u006E\u0074\u0065\u006E\u0074']=_0xa6df['\u006D\u0065\u0073\u0073\u0061\u0067\u0065'];_0xffb['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0072\u0065\u006D\u006F\u0076\u0065']("neddih".split("").reverse().join(""));_0x2c1a4a['\u0064\u0069\u0073\u0061\u0062\u006C\u0065\u0064']=false;_0x2c1a4a['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']="\u0048\u0061\u0076\u006F\u006C\u0061\u006E\u0069\u0020\u0079\u0075\u0062\u006F\u0072\u0069\u0073\u0068";if(_0xa6df['\u0064\u0065\u0076\u005F\u0074\u006F\u006B\u0065\u006E']){document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("xob-nekot-ved".split("").reverse().join(""))['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0072\u0065\u006D\u006F\u0076\u0065']("neddih".split("").reverse().join(""));document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("nekot-ved".split("").reverse().join(""))['\u0074\u0065\u0078\u0074\u0043\u006F\u006E\u0074\u0065\u006E\u0074']=_0xa6df['\u0064\u0065\u0076\u005F\u0074\u006F\u006B\u0065\u006E'];let _0xaf8cc;const _0x5ec=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0064\u0065\u0076\u002D\u0072\u0065\u0073\u0065\u0074\u002D\u006C\u0069\u006E\u006B");_0xaf8cc=(324627^324631)+(249237^249237);_0x5ec['\u0068\u0072\u0065\u0066']="\u002F\u0072\u0065\u0073\u0065\u0074\u002D\u0070\u0061\u0073\u0073\u0077\u006F\u0072\u0064\u003F\u0074\u006F\u006B\u0065\u006E\u003D"+_0xa6df['\u0064\u0065\u0076\u005F\u0074\u006F\u006B\u0065\u006E'];_0x5ec['\u006F\u006E\u0063\u006C\u0069\u0063\u006B']=ev=>{ev['\u0070\u0072\u0065\u0076\u0065\u006E\u0074\u0044\u0065\u0066\u0061\u0075\u006C\u0074']();Router['\u006E\u0061\u0076\u0069\u0067\u0061\u0074\u0065']("=nekot?drowssap-teser/".split("").reverse().join("")+_0xa6df['\u0064\u0065\u0076\u005F\u0074\u006F\u006B\u0065\u006E']);};}});}function renderReset(){const _0xcd58a=new URLSearchParams(location['\u0073\u0065\u0061\u0072\u0063\u0068']);const _0x2_0xa3b=_0xcd58a['\u0067\u0065\u0074']("\u0074\u006F\u006B\u0065\u006E")||'';setPage(`
    ${navbar()}
    <main class="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div class="w-full max-w-md animate-slide-up">
        <div class="text-center mb-8">
          <h1 class="text-2xl font-bold">Yangi parol o'rnating</h1>
          <p class="text-base-content/50 mt-1">Kamida 6 ta belgi</p>
        </div>
        <div class="bg-base-200 rounded-2xl border border-base-content/10 p-8">
          <form id="reset-form" novalidate>
            <input type="hidden" id="reset-token" value="${_0x2_0xa3b}">
            <div class="form-control mb-4">
              <label class="label pb-1"><span class="label-text font-medium">Yangi parol</span></label>
              <input type="password" id="reset-password" class="input input-bordered w-full focus:input-success" placeholder="Min 6 ta belgi" required>
            </div>
            <div class="form-control mb-6">
              <label class="label pb-1"><span class="label-text font-medium">Tasdiqlang</span></label>
              <input type="password" id="reset-confirm" class="input input-bordered w-full focus:input-success" placeholder="••••••••" required>
            </div>
            <div id="reset-error" class="hidden alert alert-error mb-4 text-sm py-2 px-4"></div>
            <button type="submit" id="reset-btn" class="btn btn-success w-full">Parolni saqlash</button>
          </form>
        </div>
      </div>
    </main>
    ${footer()}`);document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("mrof-teser".split("").reverse().join(""))['\u0061\u0064\u0064\u0045\u0076\u0065\u006E\u0074\u004C\u0069\u0073\u0074\u0065\u006E\u0065\u0072']("\u0073\u0075\u0062\u006D\u0069\u0074",async e=>{e['\u0070\u0072\u0065\u0076\u0065\u006E\u0074\u0044\u0065\u0066\u0061\u0075\u006C\u0074']();const _0x5ab13e=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("ntb-teser".split("").reverse().join(""));const _0x94ag5g=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0072\u0065\u0073\u0065\u0074\u002D\u0065\u0072\u0072\u006F\u0072");_0x94ag5g['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0061\u0064\u0064']("\u0068\u0069\u0064\u0064\u0065\u006E");_0x5ab13e['\u0064\u0069\u0073\u0061\u0062\u006C\u0065\u0064']=!![];_0x5ab13e['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=">naps/<>\"rennips\"=ssalc naps<".split("").reverse().join("");const _0xc94g9d=await API['\u0070\u006F\u0073\u0074']("drowssap_teser".split("").reverse().join(""),{'\u0074\u006F\u006B\u0065\u006E':document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0072\u0065\u0073\u0065\u0074\u002D\u0074\u006F\u006B\u0065\u006E")['\u0076\u0061\u006C\u0075\u0065'],"password":document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("drowssap-teser".split("").reverse().join(""))['\u0076\u0061\u006C\u0075\u0065'],"password_confirm":document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("mrifnoc-teser".split("").reverse().join(""))['\u0076\u0061\u006C\u0075\u0065']});if(_0xc94g9d['\u0073\u0075\u0063\u0063\u0065\u0073\u0073']){toast(_0xc94g9d['\u006D\u0065\u0073\u0073\u0061\u0067\u0065'],"sseccus".split("").reverse().join(""));Router['\u006E\u0061\u0076\u0069\u0067\u0061\u0074\u0065'](_0xc94g9d['\u0072\u0065\u0064\u0069\u0072\u0065\u0063\u0074']||"\u002F\u006C\u006F\u0067\u0069\u006E");}else{_0x94ag5g['\u0074\u0065\u0078\u0074\u0043\u006F\u006E\u0074\u0065\u006E\u0074']=_0xc94g9d['\u006D\u0065\u0073\u0073\u0061\u0067\u0065'];_0x94ag5g['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0072\u0065\u006D\u006F\u0076\u0065']("neddih".split("").reverse().join(""));_0x5ab13e['\u0064\u0069\u0073\u0061\u0062\u006C\u0065\u0064']=false;_0x5ab13e['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']="\u0050\u0061\u0072\u006F\u006C\u006E\u0069\u0020\u0073\u0061\u0071\u006C\u0061\u0073\u0068";}});}function togglePass(id,btn){const _0x407b=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064'](id);_0x407b['\u0074\u0079\u0070\u0065']=_0x407b['\u0074\u0079\u0070\u0065']==="\u0070\u0061\u0073\u0073\u0077\u006F\u0072\u0064"?"\u0074\u0065\u0078\u0074":"\u0070\u0061\u0073\u0073\u0077\u006F\u0072\u0064";}async function renderPricing(){setPage(`${navbar("\u0070\u0072\u0069\u0063\u0069\u006E\u0067")}<main class="max-w-6xl mx-auto px-4 py-16"><div class="text-center mb-12"><h1 class="text-4xl font-bold mb-3">Narxlar</h1><p class="text-base-content/50 text-lg">Har qanday loyiha uchun mos tarif</p></div><div id="plans-grid" class="grid md:grid-cols-2 lg:grid-cols-4 gap-6"><div class="col-span-full flex justify-center py-8"><span class="spinner" style="width:36px;height:36px;border-width:3px"></span></div></div></main>${footer()}`);const _0x3_0xb8f=await API['\u0070\u006F\u0073\u0074']("\u0067\u0065\u0074\u005F\u0070\u006C\u0061\u006E\u0073");if(!_0x3_0xb8f['\u0073\u0075\u0063\u0063\u0065\u0073\u0073'])return;document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("dirg-snalp".split("").reverse().join(""))['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=_0x3_0xb8f['\u0070\u006C\u0061\u006E\u0073']['\u006D\u0061\u0070'](p=>planCard(p,isLoggedIn()))['\u006A\u006F\u0069\u006E']('');}function planCard(p,loggedIn){var _0xcfgfc=(494062^494054)+(347675^347677);const _0x16d0fd=p['\u0069\u0073\u005F\u0070\u006F\u0070\u0075\u006C\u0061\u0072']==(552029^552028);_0xcfgfc="fjbgpb".split("").reverse().join("");return`
    <div class="relative bg-base-200 rounded-2xl border ${_0x16d0fd?"\u0062\u006F\u0072\u0064\u0065\u0072\u002D\u0062\u0072\u0061\u006E\u0064\u002D\u0035\u0030\u0030\u002F\u0036\u0030\u0020\u0067\u006C\u006F\u0077":"01/tnetnoc-esab-redrob".split("").reverse().join("")} p-6 flex flex-col ${_0x16d0fd?"\u0072\u0069\u006E\u0067\u002D\u0032\u0020\u0072\u0069\u006E\u0067\u002D\u0062\u0072\u0061\u006E\u0064\u002D\u0035\u0030\u0030\u002F\u0032\u0030":''}">
      ${_0x16d0fd?">vid/<pobammO>\"lluf-dednuor 1-yp 3-xp dlob-tnof sx-txet kcalb-txet 005-dnarb-gb 2/1-x-etalsnart- 2/1-tfel 3-pot- etulosba\"=ssalc vid<".split("").reverse().join(""):''}
      <div class="mb-4">
        <h3 class="font-bold text-lg">${p['\u006E\u0061\u006D\u0065']}</h3>
        <div class="mt-2">
          <span class="text-3xl font-bold ${_0x16d0fd?"\u0074\u0065\u0078\u0074\u002D\u0062\u0072\u0061\u006E\u0064\u002D\u0034\u0030\u0030":''}">${p['\u0070\u0072\u0069\u0063\u0065']==(457144^457144)?"lupeB".split("").reverse().join(""):Number(p['\u0070\u0072\u0069\u0063\u0065'])['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0053\u0074\u0072\u0069\u006E\u0067']()}</span>
          ${p['\u0070\u0072\u0069\u0063\u0065']>(547505^547505)?">naps/<yo/m'os >\"ms-txet 04/tnetnoc-esab-txet\"=ssalc naps<".split("").reverse().join(""):''}
        </div>
      </div>
      <ul class="space-y-2 mb-6 flex-1">
        ${(p['\u0066\u0065\u0061\u0074\u0075\u0072\u0065\u0073']||[])['\u006D\u0061\u0070'](f=>`<li class="flex items-center gap-2 text-sm"><svg class="w-4 h-4 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-3-3a1 1 0 011.414-1.414L9 11.586l6.293-6.293a1 1 0 011.414 0z"/></svg><span class="text-base-content/70">${f}</span></li>`)['\u006A\u006F\u0069\u006E']('')}
      </ul>
      <button onclick="buyPlanBtn(${p['\u0069\u0064']},'${p['\u006E\u0061\u006D\u0065']}',${p['\u0070\u0072\u0069\u0063\u0065']})" class="btn ${_0x16d0fd?"wolg sseccus-ntb".split("").reverse().join(""):"\u0062\u0074\u006E\u002D\u006F\u0075\u0074\u006C\u0069\u006E\u0065\u0020\u0062\u0074\u006E\u002D\u0073\u0075\u0063\u0063\u0065\u0073\u0073"} w-full btn-sm">
        ${p['\u0070\u0072\u0069\u0063\u0065']==(998323^998323)?"hsalhsob lupeB".split("").reverse().join(""):"hsilo bitoS".split("").reverse().join("")}
      </button>
    </div>`;}async function buyPlanBtn(planId,name,price){if(!isLoggedIn()){Router['\u006E\u0061\u0076\u0069\u0067\u0061\u0074\u0065']("\u002F\u006C\u006F\u0067\u0069\u006E");return;}var _0x3213d=(585973^585973)+(184502^184510);const _0x3e_0xg1b=await API['\u0070\u006F\u0073\u0074']("\u0062\u0075\u0079\u005F\u0070\u006C\u0061\u006E",{"plan_id":planId});_0x3213d="deaqll".split("").reverse().join("");toast(_0x3e_0xg1b['\u006D\u0065\u0073\u0073\u0061\u0067\u0065'],_0x3e_0xg1b['\u0073\u0075\u0063\u0063\u0065\u0073\u0073']?"\u0073\u0075\u0063\u0063\u0065\u0073\u0073":"rorre".split("").reverse().join(""));if(_0x3e_0xg1b['\u0073\u0075\u0063\u0063\u0065\u0073\u0073']){const r=await API['\u0070\u006F\u0073\u0074']("em".split("").reverse().join(""));if(r['\u0073\u0075\u0063\u0063\u0065\u0073\u0073'])State['\u0075\u0073\u0065\u0072']=r['\u0075\u0073\u0065\u0072'];}}const DashSections={'\u006F\u0076\u0065\u0072\u0076\u0069\u0065\u0077':renderOverview,'\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073':renderProjects,"billing":renderBilling,'\u0073\u0065\u0074\u0074\u0069\u006E\u0067\u0073':renderSettings};let activeDashSection="weivrevo".split("").reverse().join("");async function renderDashboard(section){section=section||activeDashSection;activeDashSection=section;var _0xeceeef=(847413^847413)+(223460^223460);const _0xc5bbe=await API['\u0070\u006F\u0073\u0074']("stats".split("").reverse().join(""));_0xeceeef=(739759^739759)+(969135^969133);if(!_0xc5bbe['\u0073\u0075\u0063\u0063\u0065\u0073\u0073']){Router['\u006E\u0061\u0076\u0069\u0067\u0061\u0074\u0065']("\u002F\u006C\u006F\u0067\u0069\u006E");return;}State['\u0075\u0073\u0065\u0072']=_0xc5bbe['\u0075\u0073\u0065\u0072'];State['\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073']=_0xc5bbe['\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073']||[];setPage(`
    <div class="flex h-screen overflow-hidden bg-base-300">
      <!-- Sidebar -->
      <aside class="w-64 bg-base-200 border-r border-base-content/10 flex flex-col shrink-0 hidden md:flex">
        <div class="p-5 border-b border-base-content/10">
          <a href="/" data-link="/" class="flex items-center gap-2">
            <div class="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center glow-sm">
              <span class="text-black font-bold text-sm font-mono">D</span>
            </div>
            <span class="font-bold tracking-tight">dummy<span class="text-brand-400">.uz</span></span>
          </a>
        </div>
        <nav class="p-4 flex-1 space-y-1">
          ${[["weivrevo".split("").reverse().join(""),"\u004D\u0034\u0020\u0035\u0061\u0031\u0020\u0031\u0020\u0030\u0020\u0030\u0030\u0030\u0020\u0032\u0068\u0031\u0032\u0061\u0031\u0020\u0031\u0020\u0030\u0020\u0031\u0030\u0030\u002D\u0032\u0048\u0034\u007A\u004D\u0034\u0020\u0039\u0061\u0031\u0020\u0031\u0020\u0030\u0020\u0030\u0030\u0030\u0020\u0032\u0068\u0031\u0032\u0061\u0031\u0020\u0031\u0020\u0030\u0020\u0031\u0030\u0030\u002D\u0032\u0048\u0034\u007A\u004D\u0034\u0020\u0031\u0033\u0061\u0031\u0020\u0031\u0020\u0030\u0020\u0030\u0030\u0030\u0020\u0032\u0068\u0036\u0061\u0031\u0020\u0031\u0020\u0030\u0020\u0031\u0030\u0030\u002D\u0032\u0048\u0034\u007A","\u0055\u006D\u0075\u006D\u0069\u0079"],["\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073","\u004D\u0033\u0020\u0037\u0076\u0031\u0030\u0061\u0032\u0020\u0032\u0020\u0030\u0020\u0030\u0030\u0032\u0020\u0032\u0068\u0031\u0034\u0061\u0032\u0020\u0032\u0020\u0030\u0020\u0030\u0030\u0032\u002D\u0032\u0056\u0039\u0061\u0032\u0020\u0032\u0020\u0030\u0020\u0030\u0030\u002D\u0032\u002D\u0032\u0068\u002D\u0036\u006C\u002D\u0032\u002D\u0032\u0048\u0035\u0061\u0032\u0020\u0032\u0020\u0030\u0020\u0030\u0030\u002D\u0032\u0020\u0032\u007A","ralahiyoL".split("").reverse().join("")],["gnillib".split("").reverse().join(""),"\u004D\u0033\u0020\u0031\u0030\u0068\u0031\u0038\u004D\u0037\u0020\u0031\u0035\u0068\u0031\u006D\u0034\u0020\u0030\u0068\u0031\u006D\u002D\u0037\u0020\u0034\u0068\u0031\u0032\u0061\u0033\u0020\u0033\u0020\u0030\u0020\u0030\u0030\u0033\u002D\u0033\u0056\u0038\u0061\u0033\u0020\u0033\u0020\u0030\u0020\u0030\u0030\u002D\u0033\u002D\u0033\u0048\u0036\u0061\u0033\u0020\u0033\u0020\u0030\u0020\u0030\u0030\u002D\u0033\u0020\u0033\u0076\u0038\u0061\u0033\u0020\u0033\u0020\u0030\u0020\u0030\u0030\u0033\u0020\u0033\u007A","vol'oT".split("").reverse().join("")],["\u0073\u0065\u0074\u0074\u0069\u006E\u0067\u0073",'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z',"\u0053\u006F\u007A\u006C\u0061\u006D\u0061\u006C\u0061\u0072"]]['\u006D\u0061\u0070'](([s,icon,label])=>`
          <button onclick="switchDash('${s}')" id="nav-${s}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${section===s?"004-dnarb-txet 51/005-dnarb-gb".split("").reverse().join(""):"\u0074\u0065\u0078\u0074\u002D\u0062\u0061\u0073\u0065\u002D\u0063\u006F\u006E\u0074\u0065\u006E\u0074\u002F\u0036\u0030\u0020\u0068\u006F\u0076\u0065\u0072\u003A\u0062\u0067\u002D\u0062\u0061\u0073\u0065\u002D\u0033\u0030\u0030\u0020\u0068\u006F\u0076\u0065\u0072\u003A\u0074\u0065\u0078\u0074\u002D\u0062\u0061\u0073\u0065\u002D\u0063\u006F\u006E\u0074\u0065\u006E\u0074"}">
            <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${icon}"/></svg>
            ${label}
          </button>`)['\u006A\u006F\u0069\u006E']('')}
        </nav>
        <div class="p-4 border-t border-base-content/10">
          <!-- Balance chip -->
          <div class="bg-brand-500/10 border border-brand-500/30 rounded-xl p-3 mb-3">
            <div class="text-xs text-base-content/50 mb-0.5">Balans</div>
            <div class="font-bold text-brand-400 text-sm">${Number(_0xc5bbe['\u0075\u0073\u0065\u0072']['\u0062\u0061\u006C\u0061\u006E\u0063\u0065']||141291^141291)['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0053\u0074\u0072\u0069\u006E\u0067']()} so'm</div>
          </div>
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-brand-500/20 rounded-full flex items-center justify-center text-brand-400 font-bold text-sm shrink-0">
              ${(_0xc5bbe['\u0075\u0073\u0065\u0072']['\u006E\u0061\u006D\u0065']||"\u0055")[392539^392539]['\u0074\u006F\u0055\u0070\u0070\u0065\u0072\u0043\u0061\u0073\u0065']()}
            </div>
            <div class="flex-1 min-w-0">
              <div class="text-sm font-medium truncate">${_0xc5bbe['\u0075\u0073\u0065\u0072']['\u006E\u0061\u006D\u0065']}</div>
              <div class="text-xs text-base-content/40 truncate">${_0xc5bbe['\u0075\u0073\u0065\u0072']['\u0065\u006D\u0061\u0069\u006C']}</div>
            </div>
            <button onclick="doLogout()" title="Chiqish" class="text-base-content/30 hover:text-red-400 transition-colors">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
            </button>
          </div>
        </div>
      </aside>

      <!-- Main -->
      <div class="flex-1 flex flex-col min-w-0">
        <!-- Mobile topbar -->
        <header class="md:hidden flex items-center justify-between px-4 py-3 bg-base-200 border-b border-base-content/10">
          <a href="/" data-link="/" class="flex items-center gap-2">
            <div class="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center"><span class="text-black font-bold text-xs font-mono">D</span></div>
            <span class="font-bold text-sm">dummy<span class="text-brand-400">.uz</span></span>
          </a>
          <div class="flex items-center gap-2">
            <span class="text-xs text-brand-400 font-medium">${Number(_0xc5bbe['\u0075\u0073\u0065\u0072']['\u0062\u0061\u006C\u0061\u006E\u0063\u0065']||107401^107401)['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0053\u0074\u0072\u0069\u006E\u0067']()} so'm</span>
            <button onclick="doLogout()" class="btn btn-ghost btn-xs text-red-400">Chiqish</button>
          </div>
        </header>
        <!-- Mobile nav -->
        <div class="md:hidden flex gap-1 px-4 py-2 bg-base-200 border-b border-base-content/10 overflow-x-auto">
          ${[["\u006F\u0076\u0065\u0072\u0076\u0069\u0065\u0077","\u0055\u006D\u0075\u006D\u0069\u0079"],["stcejorp".split("").reverse().join(""),"ralahiyoL".split("").reverse().join("")],["\u0062\u0069\u006C\u006C\u0069\u006E\u0067","vol'oT".split("").reverse().join("")],["sgnittes".split("").reverse().join(""),"ralamalzoS".split("").reverse().join("")]]['\u006D\u0061\u0070'](([s,l])=>`
          <button onclick="switchDash('${s}')" class="btn btn-xs ${section===s?"\u0062\u0074\u006E\u002D\u0073\u0075\u0063\u0063\u0065\u0073\u0073":"tsohg-ntb".split("").reverse().join("")} shrink-0">${l}</button>`)['\u006A\u006F\u0069\u006E']('')}
        </div>
        <div class="flex-1 overflow-y-auto p-4 md:p-6" id="dash-content">
          <!-- Content loaded by switchDash -->
        </div>
      </div>
    </div>`);await switchDash(section,_0xc5bbe);}async function switchDash(section,data){activeDashSection=section;["\u006F\u0076\u0065\u0072\u0076\u0069\u0065\u0077","stcejorp".split("").reverse().join(""),"\u0062\u0069\u006C\u006C\u0069\u006E\u0067","\u0073\u0065\u0074\u0074\u0069\u006E\u0067\u0073"]['\u0066\u006F\u0072\u0045\u0061\u0063\u0068'](s=>{var _0xa0698f=(678622^678623)+(445400^445407);const _0x79bgbd=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u006E\u0061\u0076\u002D"+s);_0xa0698f=(120281^120284)+(244000^244001);if(_0x79bgbd){_0x79bgbd['\u0063\u006C\u0061\u0073\u0073\u004E\u0061\u006D\u0065']=`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${s===section?"\u0062\u0067\u002D\u0062\u0072\u0061\u006E\u0064\u002D\u0035\u0030\u0030\u002F\u0031\u0035\u0020\u0074\u0065\u0078\u0074\u002D\u0062\u0072\u0061\u006E\u0064\u002D\u0034\u0030\u0030":"tnetnoc-esab-txet:revoh 003-esab-gb:revoh 06/tnetnoc-esab-txet".split("").reverse().join("")}`;}});history['\u0072\u0065\u0070\u006C\u0061\u0063\u0065\u0053\u0074\u0061\u0074\u0065']({},'',"/draobhsad/".split("").reverse().join("")+(section==="\u006F\u0076\u0065\u0072\u0076\u0069\u0065\u0077"?'':section));await DashSections[section](data);}async function renderOverview(data){if(!data){var _0x5b284e=(341988^341989)+(745065^745068);const _0xa_0x2g3=await API['\u0070\u006F\u0073\u0074']("\u0073\u0074\u0061\u0074\u0073");_0x5b284e="jdhgbg".split("").reverse().join("");if(!_0xa_0x2g3['\u0073\u0075\u0063\u0063\u0065\u0073\u0073'])return;data=_0xa_0x2g3;}const _0x4a_0x7ca=data['\u0070\u006C\u0061\u006E'];const _0x92c3d=data['\u0075\u0073\u0065\u0072'];document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0064\u0061\u0073\u0068\u002D\u0063\u006F\u006E\u0074\u0065\u006E\u0074")['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=`
    <div class="max-w-5xl">
      <h1 class="text-2xl font-bold mb-6">Salom, ${_0x92c3d['\u006E\u0061\u006D\u0065']['\u0073\u0070\u006C\u0069\u0074']("\u0020")[808780^808780]} 👋</h1>
      <!-- Stat cards -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        ${[["\uDCB0\uD83D".split("").reverse().join(""),"\u0042\u0061\u006C\u0061\u006E\u0073",Number(_0x92c3d['\u0062\u0061\u006C\u0061\u006E\u0063\u0065']||987247^987247)['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0053\u0074\u0072\u0069\u006E\u0067']()+"m'os ".split("").reverse().join(""),"004-dnarb-txet".split("").reverse().join("")],["\uD83D\uDCC1","ralahiyoL".split("").reverse().join(""),data['\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073']['\u006C\u0065\u006E\u0067\u0074\u0068'],"\u0074\u0065\u0078\u0074\u002D\u0062\u006C\u0075\u0065\u002D\u0034\u0030\u0030"],["\uD83D\uDD17","\u0053\u006F\u0027\u0072\u006F\u0076\u006C\u0061\u0072",data['\u0074\u006F\u0074\u0061\u006C\u005F\u0072\u0065\u0071\u0075\u0065\u0073\u0074\u0073']['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0053\u0074\u0072\u0069\u006E\u0067'](),"\u0074\u0065\u0078\u0074\u002D\u0070\u0075\u0072\u0070\u006C\u0065\u002D\u0034\u0030\u0030"],["\uD83D\uDCE6","firaT".split("").reverse().join(""),_0x4a_0x7ca?_0x4a_0x7ca['\u006E\u0061\u006D\u0065']:"\u0046\u0072\u0065\u0065","\u0074\u0065\u0078\u0074\u002D\u0079\u0065\u006C\u006C\u006F\u0077\u002D\u0034\u0030\u0030"]]['\u006D\u0061\u0070'](([icon,label,val,cls])=>`
        <div class="bg-base-200 rounded-2xl p-5 border border-base-content/10 hover:border-brand-500/30 transition-all">
          <div class="text-2xl mb-2">${icon}</div>
          <div class="text-xs text-base-content/40 mb-1">${label}</div>
          <div class="font-bold text-lg ${cls}">${val}</div>
        </div>`)['\u006A\u006F\u0069\u006E']('')}
      </div>

      <!-- Plan card -->
      ${_0x4a_0x7ca?`
      <div class="bg-gradient-to-r from-brand-950 to-base-200 rounded-2xl border border-brand-500/30 p-6 mb-8">
        <div class="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div class="text-xs text-base-content/40 mb-1">Faol tarif</div>
            <div class="font-bold text-xl text-brand-400">${_0x4a_0x7ca['\u006E\u0061\u006D\u0065']}</div>
            ${_0x92c3d['\u0070\u006C\u0061\u006E\u005F\u0065\u0078\u0070\u0069\u0072\u0065\u0073\u005F\u0061\u0074']?`<div class="text-xs text-base-content/40 mt-1">Muddati: ${new Date(_0x92c3d['\u0070\u006C\u0061\u006E\u005F\u0065\u0078\u0070\u0069\u0072\u0065\u0073\u005F\u0061\u0074'])['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0044\u0061\u0074\u0065\u0053\u0074\u0072\u0069\u006E\u0067']("\u0075\u007A\u002D\u0055\u005A")}</div>`:''}
          </div>
          <button onclick="switchDash('billing')" class="btn btn-success btn-sm">Yangilash</button>
        </div>
      </div>`:`
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 mb-8 flex items-center justify-between flex-wrap gap-4">
        <div>
          <div class="font-semibold">Tarif tanlanmagan</div>
          <div class="text-sm text-base-content/50 mt-0.5">Tarifni yoqish uchun bir variantni tanlang</div>
        </div>
        <button onclick="switchDash('billing')" class="btn btn-success btn-sm">Tarif tanlash</button>
      </div>`}

      <!-- Recent projects -->
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 mb-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-semibold">So'nggi loyihalar</h2>
          <button onclick="switchDash('projects')" class="btn btn-ghost btn-xs text-brand-400">Barchasi →</button>
        </div>
        ${data['\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073']['\u006C\u0065\u006E\u0067\u0074\u0068']===(822750^822750)?`
        <div class="text-center py-8 text-base-content/30">
          <div class="text-4xl mb-2">📁</div>
          <div class="text-sm">Loyiha yo'q. Birinchi loyihani yarating!</div>
          <button onclick="switchDash('projects')" class="btn btn-success btn-sm mt-4">Loyiha yaratish</button>
        </div>`:data['\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073']['\u0073\u006C\u0069\u0063\u0065'](487209^487209,422314^422313)['\u006D\u0061\u0070'](p=>`
        <div class="flex items-center gap-4 py-3 border-b border-base-content/5 last:border-0">
          <div class="w-9 h-9 bg-brand-500/15 rounded-xl flex items-center justify-center text-brand-400 font-bold text-sm shrink-0">
            ${p['\u006E\u0061\u006D\u0065'][109121^109121]['\u0074\u006F\u0055\u0070\u0070\u0065\u0072\u0043\u0061\u0073\u0065']()}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-medium text-sm truncate">${p['\u006E\u0061\u006D\u0065']}</div>
            <div class="text-xs text-base-content/40 font-mono">dummy.uz/p/${p['\u0073\u006C\u0075\u0067']}</div>
          </div>
          <div class="text-xs text-base-content/40">${p['\u0072\u0065\u0063\u006F\u0072\u0064\u005F\u0063\u006F\u0075\u006E\u0074']} yozuv</div>
          <button onclick="openProject('${p['\u0073\u006C\u0075\u0067']}','${p['\u006E\u0061\u006D\u0065']}',${p['\u0069\u0064']})" class="btn btn-ghost btn-xs text-brand-400">Ochish</button>
        </div>`)['\u006A\u006F\u0069\u006E']('')}
      </div>

      <!-- Recent transactions -->
      ${data['\u0074\u0072\u0061\u006E\u0073\u0061\u0063\u0074\u0069\u006F\u006E\u0073']&&data['\u0074\u0072\u0061\u006E\u0073\u0061\u0063\u0074\u0069\u006F\u006E\u0073']['\u006C\u0065\u006E\u0067\u0074\u0068']>(313147^313147)?`
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6">
        <h2 class="font-semibold mb-4">So'nggi tranzaksiyalar</h2>
        ${data['\u0074\u0072\u0061\u006E\u0073\u0061\u0063\u0074\u0069\u006F\u006E\u0073']['\u0073\u006C\u0069\u0063\u0065'](532230^532230,245001^245004)['\u006D\u0061\u0070'](t=>`
        <div class="flex items-center gap-3 py-2.5 border-b border-base-content/5 last:border-0">
          <div class="w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${t['\u0074\u0079\u0070\u0065']==="tisoped".split("").reverse().join("")?"004-dnarb-txet 51/005-dnarb-gb".split("").reverse().join(""):"\u0062\u0067\u002D\u0072\u0065\u0064\u002D\u0035\u0030\u0030\u002F\u0031\u0035\u0020\u0074\u0065\u0078\u0074\u002D\u0072\u0065\u0064\u002D\u0034\u0030\u0030"}">
            ${t['\u0074\u0079\u0070\u0065']==="tisoped".split("").reverse().join("")?"\u2191":"\u2193"}
          </div>
          <div class="flex-1">
            <div class="text-sm font-medium">${t['\u0064\u0065\u0073\u0063\u0072\u0069\u0070\u0074\u0069\u006F\u006E']||t['\u0074\u0079\u0070\u0065']}</div>
            <div class="text-xs text-base-content/40">${new Date(t['\u0063\u0072\u0065\u0061\u0074\u0065\u0064\u005F\u0061\u0074'])['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0053\u0074\u0072\u0069\u006E\u0067']("\u0075\u007A\u002D\u0055\u005A")}</div>
          </div>
          <div class="font-mono text-sm ${t['\u0074\u0079\u0070\u0065']==="\u0064\u0065\u0070\u006F\u0073\u0069\u0074"?"004-dnarb-txet".split("").reverse().join(""):"\u0074\u0065\u0078\u0074\u002D\u0072\u0065\u0064\u002D\u0034\u0030\u0030"}">
            ${t['\u0074\u0079\u0070\u0065']==="\u0064\u0065\u0070\u006F\u0073\u0069\u0074"?"\u002B":"\u2212"}${Number(t['\u0061\u006D\u006F\u0075\u006E\u0074'])['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0053\u0074\u0072\u0069\u006E\u0067']()} so'm
          </div>
        </div>`)['\u006A\u006F\u0069\u006E']('')}
      </div>`:''}
    </div>`;}async function renderProjects(data){const res=await API['\u0070\u006F\u0073\u0074']("\u0067\u0065\u0074\u005F\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073");State['\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073']=res['\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073']||[];document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("tnetnoc-hsad".split("").reverse().join(""))['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=`
    <div class="max-w-5xl">
      <div class="flex items-center justify-between mb-6 flex-wrap gap-4">
        <h1 class="text-2xl font-bold">Loyihalar</h1>
        <button onclick="showCreateProject()" class="btn btn-success gap-2">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          Yangi loyiha
        </button>
      </div>

      ${State['\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073']['\u006C\u0065\u006E\u0067\u0074\u0068']===(441321^441321)?`
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-16 text-center">
        <div class="text-5xl mb-4">🚀</div>
        <h2 class="font-bold text-xl mb-2">Birinchi loyihangizni yarating</h2>
        <p class="text-base-content/50 mb-6 max-w-sm mx-auto">Loyiha yarating va darhol Mock REST API oling. Fake data avtomatik qo'shiladi.</p>
        <button onclick="showCreateProject()" class="btn btn-success">Loyiha yaratish</button>
      </div>`:`<div class="grid md:grid-cols-2 gap-4">
        ${State['\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073']['\u006D\u0061\u0070'](p=>projectCard(p))['\u006A\u006F\u0069\u006E']('')}
      </div>`}

      <!-- Create Modal -->
      <div id="create-modal" class="hidden fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onclick="if(event.target===this)hideCreateProject()">
        <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 w-full max-w-md animate-slide-up">
          <h2 class="font-bold text-lg mb-4">Yangi loyiha</h2>
          <form id="create-form">
            <div class="form-control mb-4">
              <label class="label pb-1"><span class="label-text font-medium">Loyiha nomi</span></label>
              <input id="proj-name" type="text" class="input input-bordered focus:input-success" placeholder="Mening loyiham" required>
            </div>
            <div class="form-control mb-4">
              <label class="label pb-1"><span class="label-text font-medium">Ma'lumot turi</span></label>
              <select id="proj-type" class="select select-bordered focus:select-success">
                <option value="users">👤 Foydalanuvchilar</option>
                <option value="products">📦 Mahsulotlar</option>
                <option value="posts">📝 Postlar</option>
                <option value="locations">📍 Joylashuvlar</option>
                <option value="orders">🛒 Buyurtmalar</option>
              </select>
            </div>
            <div class="form-control mb-6">
              <label class="label pb-1"><span class="label-text font-medium">Tavsif (ixtiyoriy)</span></label>
              <textarea id="proj-desc" class="textarea textarea-bordered focus:textarea-success" rows="2" placeholder="Loyiha haqida..."></textarea>
            </div>
            <div id="create-error" class="hidden alert alert-error mb-4 text-sm py-2 px-4"></div>
            <div class="flex gap-3">
              <button type="button" onclick="hideCreateProject()" class="btn btn-ghost flex-1">Bekor qilish</button>
              <button type="submit" id="create-btn" class="btn btn-success flex-1">Yaratish</button>
            </div>
          </form>
        </div>
      </div>
    </div>`;document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("mrof-etaerc".split("").reverse().join(""))['\u0061\u0064\u0064\u0045\u0076\u0065\u006E\u0074\u004C\u0069\u0073\u0074\u0065\u006E\u0065\u0072']("\u0073\u0075\u0062\u006D\u0069\u0074",async e=>{e['\u0070\u0072\u0065\u0076\u0065\u006E\u0074\u0044\u0065\u0066\u0061\u0075\u006C\u0074']();const _0x16f=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("ntb-etaerc".split("").reverse().join(""));let _0xd3f;const _0xegb=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("rorre-etaerc".split("").reverse().join(""));_0xd3f="clcbob".split("").reverse().join("");_0xegb['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0061\u0064\u0064']("\u0068\u0069\u0064\u0064\u0065\u006E");_0x16f['\u0064\u0069\u0073\u0061\u0062\u006C\u0065\u0064']=!![];_0x16f['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']="\u003C\u0073\u0070\u0061\u006E\u0020\u0063\u006C\u0061\u0073\u0073\u003D\u0022\u0073\u0070\u0069\u006E\u006E\u0065\u0072\u0022\u003E\u003C\u002F\u0073\u0070\u0061\u006E\u003E";var _0x53473b=(717606^717600)+(303681^303684);const res=await API['\u0070\u006F\u0073\u0074']("\u0063\u0072\u0065\u0061\u0074\u0065\u005F\u0070\u0072\u006F\u006A\u0065\u0063\u0074",{'\u006E\u0061\u006D\u0065':document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("eman-jorp".split("").reverse().join(""))['\u0076\u0061\u006C\u0075\u0065'],"schema_type":document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("epyt-jorp".split("").reverse().join(""))['\u0076\u0061\u006C\u0075\u0065'],'\u0064\u0065\u0073\u0063\u0072\u0069\u0070\u0074\u0069\u006F\u006E':document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0070\u0072\u006F\u006A\u002D\u0064\u0065\u0073\u0063")['\u0076\u0061\u006C\u0075\u0065']});_0x53473b=500937^500943;if(res['\u0073\u0075\u0063\u0063\u0065\u0073\u0073']){hideCreateProject();toast(res['\u006D\u0065\u0073\u0073\u0061\u0067\u0065'],"sseccus".split("").reverse().join(""));renderProjects();}else{_0xegb['\u0074\u0065\u0078\u0074\u0043\u006F\u006E\u0074\u0065\u006E\u0074']=res['\u006D\u0065\u0073\u0073\u0061\u0067\u0065'];_0xegb['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0072\u0065\u006D\u006F\u0076\u0065']("neddih".split("").reverse().join(""));_0x16f['\u0064\u0069\u0073\u0061\u0062\u006C\u0065\u0064']=false;_0x16f['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']="hsitaraY".split("").reverse().join("");}});}function projectCard(p){return`
    <div class="bg-base-200 rounded-2xl border border-base-content/10 hover:border-brand-500/30 transition-all p-5">
      <div class="flex items-start justify-between gap-2 mb-3">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-brand-500/15 rounded-xl flex items-center justify-center text-brand-400 font-bold shrink-0">
            ${p['\u006E\u0061\u006D\u0065'][984197^984197]['\u0074\u006F\u0055\u0070\u0070\u0065\u0072\u0043\u0061\u0073\u0065']()}
          </div>
          <div>
            <div class="font-semibold">${p['\u006E\u0061\u006D\u0065']}</div>
            <div class="text-xs text-base-content/40 mt-0.5">${p['\u0073\u0063\u0068\u0065\u006D\u0061\u005F\u0074\u0079\u0070\u0065']}</div>
          </div>
        </div>
        <div class="dropdown dropdown-end">
          <label tabindex="0" class="btn btn-ghost btn-xs btn-circle">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/></svg>
          </label>
          <ul tabindex="0" class="dropdown-content menu bg-base-100 rounded-xl z-[1] w-44 p-1 shadow-xl border border-base-content/10">
            <li><a onclick="openProject('${p['\u0073\u006C\u0075\u0067']}','${p['\u006E\u0061\u006D\u0065']}',${p['\u0069\u0064']})">📂 Ochish</a></li>
            <li><a onclick="regenKey(${p['\u0069\u0064']})">🔄 API kalit yangilash</a></li>
            <li><a onclick="deleteProject(${p['\u0069\u0064']},'${p['\u006E\u0061\u006D\u0065']}')" class="text-red-400">🗑 O'chirish</a></li>
          </ul>
        </div>
      </div>

      <div class="font-mono text-xs bg-base-300 rounded-lg px-3 py-2 mb-3 text-base-content/60 flex items-center justify-between gap-2">
        <span class="truncate">dummy.uz/p/${p['\u0073\u006C\u0075\u0067']}</span>
        <button onclick="copyText('https://dummy.uz/p/${p['\u0073\u006C\u0075\u0067']}')" title="Nusxa" class="shrink-0 hover:text-brand-400 transition-colors">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
        </button>
      </div>

      <div class="flex items-center justify-between text-xs text-base-content/40 mb-3">
        <span>${p['\u0072\u0065\u0063\u006F\u0072\u0064\u005F\u0063\u006F\u0075\u006E\u0074']} ta yozuv</span>
        <span>${p['\u0074\u006F\u0074\u0061\u006C\u005F\u0072\u0065\u0071\u0075\u0065\u0073\u0074\u0073']['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0053\u0074\u0072\u0069\u006E\u0067']()} so'rov</span>
      </div>

      <!-- API Key -->
      <div class="bg-base-300 rounded-lg px-3 py-2 flex items-center gap-2">
        <span class="text-xs text-base-content/40 shrink-0">API:</span>
        <span id="key-${p['\u0069\u0064']}" class="font-mono text-xs text-base-content/50 flex-1 truncate">${p['\u0061\u0070\u0069\u005F\u006B\u0065\u0079']}</span>
        <button onclick="copyText('${p['\u0061\u0070\u0069\u005F\u006B\u0065\u0079']}')" class="shrink-0 hover:text-brand-400 transition-colors">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
        </button>
      </div>

      <button onclick="openProject('${p['\u0073\u006C\u0075\u0067']}','${p['\u006E\u0061\u006D\u0065']}',${p['\u0069\u0064']})" class="btn btn-ghost btn-sm w-full mt-3 text-brand-400 border border-brand-500/20 hover:bg-brand-500/10">
        Ma'lumotlarni ko'rish →
      </button>
    </div>`;}function showCreateProject(){document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("ladom-etaerc".split("").reverse().join(""))['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0072\u0065\u006D\u006F\u0076\u0065']("\u0068\u0069\u0064\u0064\u0065\u006E");}function hideCreateProject(){document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0063\u0072\u0065\u0061\u0074\u0065\u002D\u006D\u006F\u0064\u0061\u006C")['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0061\u0064\u0064']("neddih".split("").reverse().join(""));}async function deleteProject(id,name){if(!confirm(`"${name}" loyihasini o'chirishni tasdiqlaysizmi?`))return;var _0x62cc=(303508^303505)+(724794^724799);const _0x5bb31e=await API['\u0070\u006F\u0073\u0074']("\u0064\u0065\u006C\u0065\u0074\u0065\u005F\u0070\u0072\u006F\u006A\u0065\u0063\u0074",{"project_id":id});_0x62cc=(836702^836702)+(509936^509941);toast(_0x5bb31e['\u006D\u0065\u0073\u0073\u0061\u0067\u0065'],_0x5bb31e['\u0073\u0075\u0063\u0063\u0065\u0073\u0073']?"sseccus".split("").reverse().join(""):"rorre".split("").reverse().join(""));if(_0x5bb31e['\u0073\u0075\u0063\u0063\u0065\u0073\u0073'])renderProjects();}async function regenKey(id,_0xgfcc){if(!confirm("\u0041\u0050\u0049\u0020\u006B\u0061\u006C\u0069\u0074\u006E\u0069\u0020\u0079\u0061\u006E\u0067\u0069\u006C\u0061\u0073\u0068\u006E\u0069\u0020\u0074\u0061\u0073\u0064\u0069\u0071\u006C\u0061\u0079\u0073\u0069\u007A\u006D\u0069\u003F\u0020\u0045\u0073\u006B\u0069\u0020\u006B\u0061\u006C\u0069\u0074\u0020\u0069\u0073\u0068\u006C\u0061\u006D\u0061\u0079\u0020\u0071\u006F\u006C\u0061\u0064\u0069\u002E"))return;const _0xd_0x4b2=await API['\u0070\u006F\u0073\u0074']("yek_etareneger".split("").reverse().join(""),{'\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u005F\u0069\u0064':id});_0xgfcc=(170160^170169)+(177251^177253);if(_0xd_0x4b2['\u0073\u0075\u0063\u0063\u0065\u0073\u0073']){const _0xeefac=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u006B\u0065\u0079\u002D"+id);if(_0xeefac)_0xeefac['\u0074\u0065\u0078\u0074\u0043\u006F\u006E\u0074\u0065\u006E\u0074']=_0xd_0x4b2['\u0061\u0070\u0069\u005F\u006B\u0065\u0079'];toast(_0xd_0x4b2['\u006D\u0065\u0073\u0073\u0061\u0067\u0065'],"\u0073\u0075\u0063\u0063\u0065\u0073\u0073");}}async function openProject(slug,name,id){document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("tnetnoc-hsad".split("").reverse().join(""))['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=`<div class="flex justify-center py-8"><span class="spinner" style="width:36px;height:36px;border-width:3px"></span></div>`;const _0x5f685d=await API['\u0070\u006F\u0073\u0074']("\u0067\u0065\u0074\u005F\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073");var _0xb_0x489=(131188^131191)+(299476^299484);const _0x13cc1f=(_0x5f685d['\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073']||[])['\u0066\u0069\u006E\u0064'](p=>p['\u0069\u0064']==id);_0xb_0x489=(882452^882452)+(786207^786207);if(!_0x13cc1f)return;await loadProjectRecords(_0x13cc1f,100889^100888);}async function loadProjectRecords(project,page){const _0xcdf=project['\u0061\u0070\u0069\u005F\u006B\u0065\u0079'];const _0xd4b4fb=await fetch(`/p/${project['\u0073\u006C\u0075\u0067']}?page=${page}&limit=10`,{'\u0068\u0065\u0061\u0064\u0065\u0072\u0073':{"\u0058\u002D\u0041\u0050\u0049\u002D\u004B\u0065\u0079":_0xcdf}});const _0xec_0xd2b=await _0xd4b4fb['\u006A\u0073\u006F\u006E']();const _0x4a55dd=_0xec_0xd2b['\u0064\u0061\u0074\u0061']||[];const _0x85555a=_0xec_0xd2b['\u0074\u006F\u0074\u0061\u006C']||627376^627376;const _0x016b5c=_0xec_0xd2b['\u0070\u0061\u0067\u0065\u0073']||111794^111795;var _0x82bab=(590612^590621)+(243196^243188);const _0xeb_0x1b2=_0x4a55dd['\u006C\u0065\u006E\u0067\u0074\u0068']>(796811^796811)?Object['\u006B\u0065\u0079\u0073'](_0x4a55dd[449099^449099])['\u0066\u0069\u006C\u0074\u0065\u0072'](k=>k!=="di".split("").reverse().join("")):[];_0x82bab=(201502^201496)+(457357^457358);document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("tnetnoc-hsad".split("").reverse().join(""))['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=`
    <div class="max-w-6xl">
      <div class="flex items-center gap-3 mb-6">
        <button onclick="switchDash('projects')" class="btn btn-ghost btn-sm gap-1">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
          Loyihalar
        </button>
        <span class="text-base-content/30">/</span>
        <span class="font-semibold">${project['\u006E\u0061\u006D\u0065']}</span>
        <span class="badge badge-success badge-sm">${project['\u0073\u0063\u0068\u0065\u006D\u0061\u005F\u0074\u0079\u0070\u0065']}</span>
      </div>

      <!-- API Info -->
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-5 mb-6">
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <div class="text-xs text-base-content/40 mb-1">Endpoint</div>
            <div class="font-mono text-sm bg-base-300 rounded-lg px-3 py-2 flex items-center gap-2">
              <span class="text-brand-400 flex-1 truncate">dummy.uz/p/${project['\u0073\u006C\u0075\u0067']}</span>
              <button onclick="copyText('https://dummy.uz/p/${project['\u0073\u006C\u0075\u0067']}')" class="hover:text-brand-400 shrink-0 transition-colors">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
              </button>
            </div>
          </div>
          <div>
            <div class="text-xs text-base-content/40 mb-1">API Key</div>
            <div class="font-mono text-sm bg-base-300 rounded-lg px-3 py-2 flex items-center gap-2">
              <span class="text-base-content/60 flex-1 truncate">${project['\u0061\u0070\u0069\u005F\u006B\u0065\u0079']}</span>
              <button onclick="copyText('${project['\u0061\u0070\u0069\u005F\u006B\u0065\u0079']}')" class="hover:text-brand-400 shrink-0 transition-colors">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
              </button>
            </div>
          </div>
        </div>
        <!-- Methods -->
        <div class="flex flex-wrap gap-2 mt-4">
          ${[["\u0047\u0045\u0054","teg-dohtem".split("").reverse().join("")],["TSOP".split("").reverse().join(""),"\u006D\u0065\u0074\u0068\u006F\u0064\u002D\u0070\u006F\u0073\u0074"],["TUP".split("").reverse().join(""),"tup-dohtem".split("").reverse().join("")],["HCTAP".split("").reverse().join(""),"\u006D\u0065\u0074\u0068\u006F\u0064\u002D\u0070\u0061\u0074\u0063\u0068"],["ETELED".split("").reverse().join(""),"eteled-dohtem".split("").reverse().join("")]]['\u006D\u0061\u0070'](([m,cls])=>`
          <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${cls}">${m}</span>`)['\u006A\u006F\u0069\u006E']('')}
        </div>
      </div>

      <!-- Add record button -->
      <div class="flex items-center justify-between mb-4">
        <div class="text-sm text-base-content/50">${_0x85555a['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0053\u0074\u0072\u0069\u006E\u0067']()} ta yozuv</div>
        <button onclick="showAddRecord('${project['\u0073\u006C\u0075\u0067']}','${_0xcdf}')" class="btn btn-success btn-sm gap-1">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          Qo'shish
        </button>
      </div>

      <!-- Table -->
      <div class="bg-base-200 rounded-2xl border border-base-content/10 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="table table-sm">
            <thead>
              <tr class="border-base-content/10">
                <th class="text-xs text-base-content/40 font-mono">ID</th>
                ${_0xeb_0x1b2['\u0073\u006C\u0069\u0063\u0065'](905707^905707,654456^654462)['\u006D\u0061\u0070'](c=>`<th class="text-xs text-base-content/40">${c}</th>`)['\u006A\u006F\u0069\u006E']('')}
                <th class="text-xs text-base-content/40">Amallar</th>
              </tr>
            </thead>
            <tbody>
              ${_0x4a55dd['\u006D\u0061\u0070'](r=>`
              <tr class="border-base-content/5 hover:bg-base-300/50 transition-colors">
                <td class="font-mono text-xs text-brand-400">${r['\u0069\u0064']}</td>
                ${_0xeb_0x1b2['\u0073\u006C\u0069\u0063\u0065'](337150^337150,689888^689894)['\u006D\u0061\u0070'](c=>{var _0x9e0f4d=(385396^385394)+(645855^645851);let v=r[c];_0x9e0f4d=976937^976928;if(Array['\u0069\u0073\u0041\u0072\u0072\u0061\u0079'](v))v=v['\u006A\u006F\u0069\u006E']("\u002C\u0020");if(typeof v==="\u006F\u0062\u006A\u0065\u0063\u0074"&&v)v=JSON['\u0073\u0074\u0072\u0069\u006E\u0067\u0069\u0066\u0079'](v);const _0x56f=String(v||'')['\u0073\u0075\u0062\u0073\u0074\u0072\u0069\u006E\u0067'](426739^426739,493404^493428);return`<td class="text-xs max-w-[120px] truncate" title="${String(v||'')['\u0072\u0065\u0070\u006C\u0061\u0063\u0065'](new RegExp('\u0022','\u0067'),"\u0026\u0071\u0075\u006F\u0074\u003B")}">${_0x56f||"\u2014"}</td>`;})['\u006A\u006F\u0069\u006E']('')}
                <td>
                  <div class="flex gap-1">
                    <button onclick="viewRecord(${r['\u0069\u0064']},'${project['\u0073\u006C\u0075\u0067']}','${_0xcdf}')" class="btn btn-ghost btn-xs text-brand-400" title="Ko'rish">
                      <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                    </button>
                    <button onclick="editRecord(${r['\u0069\u0064']},'${project['\u0073\u006C\u0075\u0067']}','${_0xcdf}',${project['\u0069\u0064']},'${project['\u006E\u0061\u006D\u0065']}')" class="btn btn-ghost btn-xs text-yellow-400" title="Tahrirlash">
                      <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                    </button>
                    <button onclick="deleteRecord(${r['\u0069\u0064']},'${project['\u0073\u006C\u0075\u0067']}','${_0xcdf}',${project['\u0069\u0064']},'${project['\u006E\u0061\u006D\u0065']}')" class="btn btn-ghost btn-xs text-red-400" title="O'chirish">
                      <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                  </div>
                </td>
              </tr>`)['\u006A\u006F\u0069\u006E']('')}
            </tbody>
          </table>
        </div>
        <!-- Pagination -->
        ${_0x016b5c>(680388^680389)?`
        <div class="flex items-center justify-between px-5 py-3 border-t border-base-content/10">
          <span class="text-xs text-base-content/40">Sahifa ${page} / ${_0x016b5c}</span>
          <div class="flex gap-1">
            ${page>(340963^340962)?`<button onclick="loadProjectRecords({id:${project['\u0069\u0064']},slug:'${project['\u0073\u006C\u0075\u0067']}',api_key:'${_0xcdf}',schema_type:'${project['\u0073\u0063\u0068\u0065\u006D\u0061\u005F\u0074\u0079\u0070\u0065']}',name:'${project['\u006E\u0061\u006D\u0065']}'},${page-(664250^664251)})" class="btn btn-ghost btn-xs">←</button>`:''}
            ${page<_0x016b5c?`<button onclick="loadProjectRecords({id:${project['\u0069\u0064']},slug:'${project['\u0073\u006C\u0075\u0067']}',api_key:'${_0xcdf}',schema_type:'${project['\u0073\u0063\u0068\u0065\u006D\u0061\u005F\u0074\u0079\u0070\u0065']}',name:'${project['\u006E\u0061\u006D\u0065']}'},${page+(769574^769575)})" class="btn btn-ghost btn-xs">→</button>`:''}
          </div>
        </div>`:''}
      </div>

      <!-- Modals placeholder -->
      <div id="record-modal"></div>
    </div>`;}async function viewRecord(id,slug,apiKey){var _0x2fcb2b=(376240^376241)+(948572^948572);const _0x22ee3f=await fetch(`/p/${slug}/${id}`,{'\u0068\u0065\u0061\u0064\u0065\u0072\u0073':{"\u0058\u002D\u0041\u0050\u0049\u002D\u004B\u0065\u0079":apiKey}});_0x2fcb2b="eaojpn".split("").reverse().join("");const _0xg6fea=await _0x22ee3f['\u006A\u0073\u006F\u006E']();showJsonModal("\u0059\u006F\u007A\u0075\u0076\u0020\u0023"+id,_0xg6fea);}async function editRecord(id,slug,apiKey,projId,projName,_0x_0xb83){const _0x12cd1a=await fetch(`/p/${slug}/${id}`,{'\u0068\u0065\u0061\u0064\u0065\u0072\u0073':{"\u0058\u002D\u0041\u0050\u0049\u002D\u004B\u0065\u0079":apiKey}});const _0xcba=await _0x12cd1a['\u006A\u0073\u006F\u006E']();_0x_0xb83=(682433^682440)+(905149^905148);const{'\u0069\u0064':_id,"created_at":created_at,'\u0075\u0070\u0064\u0061\u0074\u0065\u0064\u005F\u0061\u0074':updated_at,...editable}=_0xcba;document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0072\u0065\u0063\u006F\u0072\u0064\u002D\u006D\u006F\u0064\u0061\u006C")['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=`
    <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" id="edit-overlay" onclick="if(event.target.id==='edit-overlay')document.getElementById('edit-overlay').remove()">
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 w-full max-w-lg animate-slide-up">
        <h2 class="font-bold text-lg mb-4">Yozuv #${id} tahrirlash</h2>
        <div class="mb-4">
          <label class="label pb-1 text-xs text-base-content/40">JSON ma'lumot</label>
          <textarea id="edit-json" class="textarea textarea-bordered w-full font-mono text-sm" rows="10">${JSON['\u0073\u0074\u0072\u0069\u006E\u0067\u0069\u0066\u0079'](editable,null,933410^933408)}</textarea>
        </div>
        <div id="edit-err" class="hidden alert alert-error mb-4 text-sm py-2 px-4"></div>
        <div class="flex gap-3">
          <button onclick="document.getElementById('edit-overlay').remove()" class="btn btn-ghost flex-1">Bekor</button>
          <button onclick="saveEditRecord(${id},'${slug}','${apiKey}',${projId},'${projName}')" class="btn btn-success flex-1">Saqlash</button>
        </div>
      </div>
    </div>`;}async function saveEditRecord(id,slug,apiKey,projId,projName,_0x4e7c4a,_0x54631a){var _0xee4d9d=(740162^740161)+(658012^658008);_0xee4d9d=(924855^924855)+(475381^475388);try{_0x4e7c4a=JSON['\u0070\u0061\u0072\u0073\u0065'](document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0065\u0064\u0069\u0074\u002D\u006A\u0073\u006F\u006E")['\u0076\u0061\u006C\u0075\u0065']);}catch(e){document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("rre-tide".split("").reverse().join(""))['\u0074\u0065\u0078\u0074\u0043\u006F\u006E\u0074\u0065\u006E\u0074']="\u004A\u0053\u004F\u004E\u0020\u006E\u006F\u0074\u006F\u0027\u0067\u0027\u0072\u0069\u0020\u0066\u006F\u0072\u006D\u0061\u0074";document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("rre-tide".split("").reverse().join(""))['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0072\u0065\u006D\u006F\u0076\u0065']("neddih".split("").reverse().join(""));return;}const _0x10e09g=await fetch(`/p/${slug}/${id}`,{'\u006D\u0065\u0074\u0068\u006F\u0064':'PUT',"headers":{"\u0058\u002D\u0041\u0050\u0049\u002D\u004B\u0065\u0079":apiKey,"\u0043\u006F\u006E\u0074\u0065\u006E\u0074\u002D\u0054\u0079\u0070\u0065":'application/json'},'\u0062\u006F\u0064\u0079':JSON['\u0073\u0074\u0072\u0069\u006E\u0067\u0069\u0066\u0079'](_0x4e7c4a)});_0x54631a=684476^684474;var _0xe863e=(883557^883555)+(652617^652617);const _0xb59adf=await _0x10e09g['\u006A\u0073\u006F\u006E']();_0xe863e=(362500^362503)+(806411^806410);document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("yalrevo-tide".split("").reverse().join(""))['\u0072\u0065\u006D\u006F\u0076\u0065']();toast("!idnalignay vuzoY".split("").reverse().join(""),"\u0073\u0075\u0063\u0063\u0065\u0073\u0073");var _0xdgfbdf=(757486^757482)+(233514^233513);const _0x7_0x768=await API['\u0070\u006F\u0073\u0074']("\u0067\u0065\u0074\u005F\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073");_0xdgfbdf=(529769^529761)+(833447^833441);var _0xac3df=(592554^592552)+(979748^979749);const _0x2c84g=(_0x7_0x768['\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073']||[])['\u0066\u0069\u006E\u0064'](p=>p['\u0069\u0064']==projId);_0xac3df=897150^897148;if(_0x2c84g)loadProjectRecords(_0x2c84g,712923^712922);}async function deleteRecord(id,slug,apiKey,projId,projName,_0xd222c){if(!confirm(`#${id} yozuvni o'chirishni tasdiqlaysizmi?`))return;var _0xfdd5g=(877876^877876)+(627859^627858);const _0x2811bd=await fetch(`/p/${slug}/${id}`,{'\u006D\u0065\u0074\u0068\u006F\u0064':'DELETE','\u0068\u0065\u0061\u0064\u0065\u0072\u0073':{"\u0058\u002D\u0041\u0050\u0049\u002D\u004B\u0065\u0079":apiKey}});_0xfdd5g="ndfchp".split("").reverse().join("");const _0x9bg4bc=await _0x2811bd['\u006A\u0073\u006F\u006E']();toast(_0x9bg4bc['\u006D\u0065\u0073\u0073\u0061\u0067\u0065']||"idlirihc'O".split("").reverse().join(""),"sseccus".split("").reverse().join(""));var _0xde89g=(110963^110970)+(346501^346500);const _0x2466dc=await API['\u0070\u006F\u0073\u0074']("stcejorp_teg".split("").reverse().join(""));_0xde89g=(939983^939980)+(147815^147823);const _0xg6d1ab=(_0x2466dc['\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073']||[])['\u0066\u0069\u006E\u0064'](p=>p['\u0069\u0064']==projId);_0xd222c="afkojg".split("").reverse().join("");if(_0xg6d1ab)loadProjectRecords(_0xg6d1ab,240286^240287);}function showAddRecord(slug,apiKey){document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0072\u0065\u0063\u006F\u0072\u0064\u002D\u006D\u006F\u0064\u0061\u006C")['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=`
    <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" id="add-overlay" onclick="if(event.target.id==='add-overlay')document.getElementById('add-overlay').remove()">
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 w-full max-w-lg animate-slide-up">
        <h2 class="font-bold text-lg mb-4">Yangi yozuv qo'shish</h2>
        <div class="mb-4">
          <label class="label pb-1 text-xs text-base-content/40">JSON ma'lumot</label>
          <textarea id="add-json" class="textarea textarea-bordered w-full font-mono text-sm" rows="8" placeholder='{\n  "name": "Ali",\n  "city": "Toshkent"\n}'></textarea>
        </div>
        <div id="add-err" class="hidden alert alert-error mb-4 text-sm py-2 px-4"></div>
        <div class="flex gap-3">
          <button onclick="document.getElementById('add-overlay').remove()" class="btn btn-ghost flex-1">Bekor</button>
          <button onclick="saveNewRecord('${slug}','${apiKey}')" class="btn btn-success flex-1">Qo'shish</button>
        </div>
      </div>
    </div>`;}async function saveNewRecord(slug,apiKey,_0xed2a6d){try{_0xed2a6d=JSON['\u0070\u0061\u0072\u0073\u0065'](document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0061\u0064\u0064\u002D\u006A\u0073\u006F\u006E")['\u0076\u0061\u006C\u0075\u0065']);}catch(e){document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0061\u0064\u0064\u002D\u0065\u0072\u0072")['\u0074\u0065\u0078\u0074\u0043\u006F\u006E\u0074\u0065\u006E\u0074']="tamrof ir'g'oton NOSJ".split("").reverse().join("");document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("rre-dda".split("").reverse().join(""))['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0072\u0065\u006D\u006F\u0076\u0065']("neddih".split("").reverse().join(""));return;}const _0x3c16a=await fetch(`/p/${slug}`,{"method":"\u0050\u004F\u0053\u0054",'\u0068\u0065\u0061\u0064\u0065\u0072\u0073':{'X-API-Key':apiKey,"\u0043\u006F\u006E\u0074\u0065\u006E\u0074\u002D\u0054\u0079\u0070\u0065":'application/json'},"body":JSON['\u0073\u0074\u0072\u0069\u006E\u0067\u0069\u0066\u0079'](_0xed2a6d)});var _0xb2a=(644058^644051)+(406229^406236);const _0xc5ac=await _0x3c16a['\u006A\u0073\u006F\u006E']();_0xb2a="afknei".split("").reverse().join("");document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0061\u0064\u0064\u002D\u006F\u0076\u0065\u0072\u006C\u0061\u0079")['\u0072\u0065\u006D\u006F\u0076\u0065']();toast("\u0059\u006F\u007A\u0075\u0076\u0020\u0071\u006F\u0027\u0073\u0068\u0069\u006C\u0064\u0069\u0021","\u0073\u0075\u0063\u0063\u0065\u0073\u0073");const _0xf_0x67a=await API['\u0070\u006F\u0073\u0074']("\u0067\u0065\u0074\u005F\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073");const _0x44527b=(_0xf_0x67a['\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073']||[])['\u0066\u0069\u006E\u0064'](p=>p['\u0073\u006C\u0075\u0067']===slug);if(_0x44527b)loadProjectRecords(_0x44527b,880988^880989);}function showJsonModal(title,data){const _0xc5d=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u006A\u0073\u006F\u006E\u002D\u006D\u006F\u0064\u0061\u006C\u002D\u006F\u0076\u0065\u0072\u006C\u0061\u0079");if(_0xc5d)_0xc5d['\u0072\u0065\u006D\u006F\u0076\u0065']();var _0x665d0a=(407033^407024)+(818812^818805);const _0x9_0x212=document['\u0063\u0072\u0065\u0061\u0074\u0065\u0045\u006C\u0065\u006D\u0065\u006E\u0074']("\u0064\u0069\u0076");_0x665d0a=789768^789761;_0x9_0x212['\u0069\u0064']="\u006A\u0073\u006F\u006E\u002D\u006D\u006F\u0064\u0061\u006C\u002D\u006F\u0076\u0065\u0072\u006C\u0061\u0079";_0x9_0x212['\u0063\u006C\u0061\u0073\u0073\u004E\u0061\u006D\u0065']="\u0066\u0069\u0078\u0065\u0064\u0020\u0069\u006E\u0073\u0065\u0074\u002D\u0030\u0020\u0062\u0067\u002D\u0062\u006C\u0061\u0063\u006B\u002F\u0036\u0030\u0020\u007A\u002D\u0035\u0030\u0020\u0066\u006C\u0065\u0078\u0020\u0069\u0074\u0065\u006D\u0073\u002D\u0063\u0065\u006E\u0074\u0065\u0072\u0020\u006A\u0075\u0073\u0074\u0069\u0066\u0079\u002D\u0063\u0065\u006E\u0074\u0065\u0072\u0020\u0070\u002D\u0034";_0x9_0x212['\u006F\u006E\u0063\u006C\u0069\u0063\u006B']=e=>{if(e['\u0074\u0061\u0072\u0067\u0065\u0074']===_0x9_0x212)_0x9_0x212['\u0072\u0065\u006D\u006F\u0076\u0065']();};_0x9_0x212['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=`
    <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 w-full max-w-lg animate-slide-up">
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-bold text-lg">${title}</h2>
        <button onclick="document.getElementById('json-modal-overlay').remove()" class="btn btn-ghost btn-circle btn-sm">✕</button>
      </div>
      <pre class="language-json bg-base-300 rounded-xl p-4 overflow-auto max-h-80 text-sm"><code class="language-json">${JSON['\u0073\u0074\u0072\u0069\u006E\u0067\u0069\u0066\u0079'](data,null,331617^331619)}</code></pre>
    </div>`;document['\u0062\u006F\u0064\u0079']['\u0061\u0070\u0070\u0065\u006E\u0064\u0043\u0068\u0069\u006C\u0064'](_0x9_0x212);if(window['\u0050\u0072\u0069\u0073\u006D'])Prism['\u0068\u0069\u0067\u0068\u006C\u0069\u0067\u0068\u0074\u0041\u006C\u006C']();}async function renderBilling(data){const[statsRes,plansRes,txnRes]=await Promise['\u0061\u006C\u006C']([API['\u0070\u006F\u0073\u0074']("\u0073\u0074\u0061\u0074\u0073"),API['\u0070\u006F\u0073\u0074']("\u0067\u0065\u0074\u005F\u0070\u006C\u0061\u006E\u0073"),API['\u0070\u006F\u0073\u0074']("\u0074\u0072\u0061\u006E\u0073\u0061\u0063\u0074\u0069\u006F\u006E\u0073")]);const _0xffdcb=statsRes['\u0075\u0073\u0065\u0072'];var _0x86c89g=(893084^893081)+(685003^685002);const _0xe32e7e=plansRes['\u0070\u006C\u0061\u006E\u0073']||[];_0x86c89g='\u0068\u0063\u006F\u0068\u0070\u0071';const _0xfd_0x282=txnRes['\u0074\u0072\u0061\u006E\u0073\u0061\u0063\u0074\u0069\u006F\u006E\u0073']||[];document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("tnetnoc-hsad".split("").reverse().join(""))['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=`
    <div class="max-w-4xl">
      <h1 class="text-2xl font-bold mb-6">To'lov va Tarif</h1>

      <!-- Balance -->
      <div class="bg-gradient-to-r from-brand-950 to-base-200 rounded-2xl border border-brand-500/30 p-6 mb-8 glow">
        <div class="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div class="text-xs text-base-content/40 mb-1">Joriy balans</div>
            <div class="text-3xl font-bold text-brand-400">${Number(_0xffdcb['\u0062\u0061\u006C\u0061\u006E\u0063\u0065']||921007^921007)['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0053\u0074\u0072\u0069\u006E\u0067']()} so'm</div>
          </div>
          <button onclick="showTopUp()" class="btn btn-success gap-2">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
            Balansni to'ldirish
          </button>
        </div>
      </div>

      <!-- Plans -->
      <h2 class="font-semibold text-lg mb-4">Tariflar</h2>
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        ${_0xe32e7e['\u006D\u0061\u0070'](p=>{p['\u0066\u0065\u0061\u0074\u0075\u0072\u0065\u0073']=typeof p['\u0066\u0065\u0061\u0074\u0075\u0072\u0065\u0073']==="\u0073\u0074\u0072\u0069\u006E\u0067"?JSON['\u0070\u0061\u0072\u0073\u0065'](p['\u0066\u0065\u0061\u0074\u0075\u0072\u0065\u0073']):p['\u0066\u0065\u0061\u0074\u0075\u0072\u0065\u0073']||[];const _0x65a32b=_0xffdcb['\u0070\u006C\u0061\u006E\u005F\u0069\u0064']==p['\u0069\u0064'];return`
          <div class="bg-base-200 rounded-2xl border ${_0x65a32b?"\u0062\u006F\u0072\u0064\u0065\u0072\u002D\u0062\u0072\u0061\u006E\u0064\u002D\u0035\u0030\u0030\u002F\u0036\u0030\u0020\u0067\u006C\u006F\u0077":"\u0062\u006F\u0072\u0064\u0065\u0072\u002D\u0062\u0061\u0073\u0065\u002D\u0063\u006F\u006E\u0074\u0065\u006E\u0074\u002F\u0031\u0030"} p-5 flex flex-col relative">
            ${_0x65a32b?"\u003C\u0064\u0069\u0076\u0020\u0063\u006C\u0061\u0073\u0073\u003D\u0022\u0061\u0062\u0073\u006F\u006C\u0075\u0074\u0065\u0020\u002D\u0074\u006F\u0070\u002D\u0032\u0020\u002D\u0072\u0069\u0067\u0068\u0074\u002D\u0032\u0020\u0062\u0067\u002D\u0062\u0072\u0061\u006E\u0064\u002D\u0035\u0030\u0030\u0020\u0074\u0065\u0078\u0074\u002D\u0062\u006C\u0061\u0063\u006B\u0020\u0074\u0065\u0078\u0074\u002D\u0078\u0073\u0020\u0066\u006F\u006E\u0074\u002D\u0062\u006F\u006C\u0064\u0020\u0070\u0078\u002D\u0032\u0020\u0070\u0079\u002D\u0030\u002E\u0035\u0020\u0072\u006F\u0075\u006E\u0064\u0065\u0064\u002D\u0066\u0075\u006C\u006C\u0022\u003E\u0046\u0061\u006F\u006C\u003C\u002F\u0064\u0069\u0076\u003E":''}
            ${p['\u0069\u0073\u005F\u0070\u006F\u0070\u0075\u006C\u0061\u0072']&&!_0x65a32b?"\u003C\u0064\u0069\u0076\u0020\u0063\u006C\u0061\u0073\u0073\u003D\u0022\u0061\u0062\u0073\u006F\u006C\u0075\u0074\u0065\u0020\u002D\u0074\u006F\u0070\u002D\u0032\u0020\u006C\u0065\u0066\u0074\u002D\u0031\u002F\u0032\u0020\u002D\u0074\u0072\u0061\u006E\u0073\u006C\u0061\u0074\u0065\u002D\u0078\u002D\u0031\u002F\u0032\u0020\u0062\u0067\u002D\u0079\u0065\u006C\u006C\u006F\u0077\u002D\u0035\u0030\u0030\u0020\u0074\u0065\u0078\u0074\u002D\u0062\u006C\u0061\u0063\u006B\u0020\u0074\u0065\u0078\u0074\u002D\u0078\u0073\u0020\u0066\u006F\u006E\u0074\u002D\u0062\u006F\u006C\u0064\u0020\u0070\u0078\u002D\u0032\u0020\u0070\u0079\u002D\u0030\u002E\u0035\u0020\u0072\u006F\u0075\u006E\u0064\u0065\u0064\u002D\u0066\u0075\u006C\u006C\u0022\u003E\u004F\u006D\u006D\u0061\u0062\u006F\u0070\u003C\u002F\u0064\u0069\u0076\u003E":''}
            <h3 class="font-bold mb-1">${p['\u006E\u0061\u006D\u0065']}</h3>
            <div class="mb-3">
              <span class="text-2xl font-bold ${_0x65a32b?"004-dnarb-txet".split("").reverse().join(""):''}">${p['\u0070\u0072\u0069\u0063\u0065']==(124876^124876)?"lupeB".split("").reverse().join(""):Number(p['\u0070\u0072\u0069\u0063\u0065'])['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0053\u0074\u0072\u0069\u006E\u0067']()}</span>
              ${p['\u0070\u0072\u0069\u0063\u0065']>(990213^990213)?">naps/<yo/m'os >\"04/tnetnoc-esab-txet sx-txet\"=ssalc naps<".split("").reverse().join(""):''}
            </div>
            <ul class="space-y-1.5 mb-4 flex-1">
              ${(p['\u0066\u0065\u0061\u0074\u0075\u0072\u0065\u0073']||[])['\u006D\u0061\u0070'](f=>`<li class="flex items-center gap-1.5 text-xs"><svg class="w-3.5 h-3.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-3-3a1 1 0 011.414-1.414L9 11.586l6.293-6.293a1 1 0 011.414 0z"/></svg><span class="text-base-content/60">${f}</span></li>`)['\u006A\u006F\u0069\u006E']('')}
            </ul>
            <button onclick="buyPlanBtn(${p['\u0069\u0064']},'${p['\u006E\u0061\u006D\u0065']}',${p['\u0070\u0072\u0069\u0063\u0065']})" ${_0x65a32b?"\u0064\u0069\u0073\u0061\u0062\u006C\u0065\u0064":''} class="btn btn-sm ${_0x65a32b?"delbasid-ntb".split("").reverse().join(""):"\u0062\u0074\u006E\u002D\u0073\u0075\u0063\u0063\u0065\u0073\u0073"} w-full">
              ${_0x65a32b?"\u0046\u0061\u006F\u006C":"hsilo bitoS".split("").reverse().join("")}
            </button>
          </div>`;})['\u006A\u006F\u0069\u006E']('')}
      </div>

      <!-- Transactions -->
      <h2 class="font-semibold text-lg mb-4">Tranzaksiyalar</h2>
      <div class="bg-base-200 rounded-2xl border border-base-content/10 overflow-hidden">
        ${_0xfd_0x282['\u006C\u0065\u006E\u0067\u0074\u0068']===(386076^386076)?"\u003C\u0064\u0069\u0076\u0020\u0063\u006C\u0061\u0073\u0073\u003D\u0022\u0070\u002D\u0031\u0030\u0020\u0074\u0065\u0078\u0074\u002D\u0063\u0065\u006E\u0074\u0065\u0072\u0020\u0074\u0065\u0078\u0074\u002D\u0062\u0061\u0073\u0065\u002D\u0063\u006F\u006E\u0074\u0065\u006E\u0074\u002F\u0033\u0030\u0020\u0074\u0065\u0078\u0074\u002D\u0073\u006D\u0022\u003E\u0054\u0072\u0061\u006E\u007A\u0061\u006B\u0073\u0069\u0079\u0061\u006C\u0061\u0072\u0020\u0079\u006F\u0027\u0071\u003C\u002F\u0064\u0069\u0076\u003E":`<div class="overflow-x-auto">
        <table class="table table-sm">
          <thead><tr class="border-base-content/10"><th class="text-xs">Tur</th><th class="text-xs">Izoh</th><th class="text-xs">Summa</th><th class="text-xs">Balans</th><th class="text-xs">Sana</th></tr></thead>
          <tbody>
          ${_0xfd_0x282['\u006D\u0061\u0070'](t=>`
          <tr class="border-base-content/5">
            <td><span class="badge badge-sm ${t['\u0074\u0079\u0070\u0065']==="\u0064\u0065\u0070\u006F\u0073\u0069\u0074"?"\u0062\u0061\u0064\u0067\u0065\u002D\u0073\u0075\u0063\u0063\u0065\u0073\u0073":"\u0062\u0061\u0064\u0067\u0065\u002D\u0077\u0061\u0072\u006E\u0069\u006E\u0067"}">${t['\u0074\u0079\u0070\u0065']==="tisoped".split("").reverse().join("")?"miriK".split("").reverse().join(""):"miqihC".split("").reverse().join("")}</span></td>
            <td class="text-sm text-base-content/70">${t['\u0064\u0065\u0073\u0063\u0072\u0069\u0070\u0074\u0069\u006F\u006E']||"\u2014"}</td>
            <td class="font-mono text-sm ${t['\u0074\u0079\u0070\u0065']==="\u0064\u0065\u0070\u006F\u0073\u0069\u0074"?"004-dnarb-txet".split("").reverse().join(""):"\u0074\u0065\u0078\u0074\u002D\u0072\u0065\u0064\u002D\u0034\u0030\u0030"}">${t['\u0074\u0079\u0070\u0065']==="\u0064\u0065\u0070\u006F\u0073\u0069\u0074"?"\u002B":"\u2212"}${Number(t['\u0061\u006D\u006F\u0075\u006E\u0074'])['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0053\u0074\u0072\u0069\u006E\u0067']()}</td>
            <td class="font-mono text-xs text-base-content/50">${Number(t['\u0062\u0061\u006C\u0061\u006E\u0063\u0065\u005F\u0061\u0066\u0074\u0065\u0072']||121045^121045)['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0053\u0074\u0072\u0069\u006E\u0067']()}</td>
            <td class="text-xs text-base-content/40">${new Date(t['\u0063\u0072\u0065\u0061\u0074\u0065\u0064\u005F\u0061\u0074'])['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0053\u0074\u0072\u0069\u006E\u0067']("\u0075\u007A\u002D\u0055\u005A")}</td>
          </tr>`)['\u006A\u006F\u0069\u006E']('')}
          </tbody>
        </table></div>`}
      </div>
    </div>

    <!-- Top-up modal -->
    <div id="topup-modal" class="hidden fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onclick="if(event.target===this)this.classList.add('hidden')">
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 w-full max-w-sm animate-slide-up">
        <h2 class="font-bold text-lg mb-4">Balansni to'ldirish</h2>
        <div class="grid grid-cols-3 gap-2 mb-4">
          ${[339793^329793,392565^367837,832345^815113,100000,250000,500000]['\u006D\u0061\u0070'](a=>`
          <button onclick="document.getElementById('topup-amount').value='${a}'" class="btn btn-outline btn-sm font-mono">${a/(619261^618773)}K</button>`)['\u006A\u006F\u0069\u006E']('')}
        </div>
        <div class="form-control mb-4">
          <label class="label pb-1"><span class="label-text font-medium">Summa (so'm)</span></label>
          <input type="number" id="topup-amount" class="input input-bordered focus:input-success font-mono" placeholder="50000" min="1000" max="10000000">
        </div>
        <div id="topup-err" class="hidden alert alert-error mb-4 text-sm py-2 px-4"></div>
        <div class="flex gap-3">
          <button onclick="hideTopUp()" class="btn btn-ghost flex-1">Bekor</button>
          <button onclick="doTopUp()" id="topup-btn" class="btn btn-success flex-1">To'ldirish</button>
        </div>
      </div>
    </div>`;}function showTopUp(){document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0074\u006F\u0070\u0075\u0070\u002D\u006D\u006F\u0064\u0061\u006C")['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0072\u0065\u006D\u006F\u0076\u0065']("neddih".split("").reverse().join(""));}function hideTopUp(){document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0074\u006F\u0070\u0075\u0070\u002D\u006D\u006F\u0064\u0061\u006C")['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0061\u0064\u0064']("\u0068\u0069\u0064\u0064\u0065\u006E");}async function doTopUp(_0x6ca){const _0xc1e=parseFloat(document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0074\u006F\u0070\u0075\u0070\u002D\u0061\u006D\u006F\u0075\u006E\u0074")['\u0076\u0061\u006C\u0075\u0065']);var _0xd7a=(822599^822596)+(318623^318622);const _0x2bf31e=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0074\u006F\u0070\u0075\u0070\u002D\u0062\u0074\u006E");_0xd7a=824122^824115;const _0xb53e=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("rre-pupot".split("").reverse().join(""));_0xb53e['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0061\u0064\u0064']("\u0068\u0069\u0064\u0064\u0065\u006E");_0x2bf31e['\u0064\u0069\u0073\u0061\u0062\u006C\u0065\u0064']=!![];_0x2bf31e['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=">naps/<>\"rennips\"=ssalc naps<".split("").reverse().join("");const _0x8fe=await API['\u0070\u006F\u0073\u0074']("\u0074\u006F\u0070\u005F\u0075\u0070",{'\u0061\u006D\u006F\u0075\u006E\u0074':_0xc1e});_0x6ca=(128410^128408)+(258593^258598);if(_0x8fe['\u0073\u0075\u0063\u0063\u0065\u0073\u0073']){hideTopUp();State['\u0075\u0073\u0065\u0072']={...State['\u0075\u0073\u0065\u0072'],'\u0062\u0061\u006C\u0061\u006E\u0063\u0065':_0x8fe['\u0062\u0061\u006C\u0061\u006E\u0063\u0065']};toast(_0x8fe['\u006D\u0065\u0073\u0073\u0061\u0067\u0065'],"sseccus".split("").reverse().join(""));renderBilling();}else{_0xb53e['\u0074\u0065\u0078\u0074\u0043\u006F\u006E\u0074\u0065\u006E\u0074']=_0x8fe['\u006D\u0065\u0073\u0073\u0061\u0067\u0065'];_0xb53e['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0072\u0065\u006D\u006F\u0076\u0065']("\u0068\u0069\u0064\u0064\u0065\u006E");}_0x2bf31e['\u0064\u0069\u0073\u0061\u0062\u006C\u0065\u0064']=false;_0x2bf31e['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']="\u0054\u006F\u0027\u006C\u0064\u0069\u0072\u0069\u0073\u0068";}async function renderSettings(){const _0xf3a38g=await API['\u0070\u006F\u0073\u0074']("em".split("").reverse().join(""));const u=_0xf3a38g['\u0075\u0073\u0065\u0072'];document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0064\u0061\u0073\u0068\u002D\u0063\u006F\u006E\u0074\u0065\u006E\u0074")['\u0069\u006E\u006E\u0065\u0072\u0048\u0054\u004D\u004C']=`
    <div class="max-w-2xl">
      <h1 class="text-2xl font-bold mb-6">Sozlamalar</h1>
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 mb-6">
        <h2 class="font-semibold mb-4">Profil ma'lumotlari</h2>
        <div class="flex items-center gap-4 mb-6">
          <div class="w-16 h-16 bg-brand-500/20 rounded-2xl flex items-center justify-center text-brand-400 font-bold text-2xl">
            ${(u['\u006E\u0061\u006D\u0065']||"\u0055")[194166^194166]['\u0074\u006F\u0055\u0070\u0070\u0065\u0072\u0043\u0061\u0073\u0065']()}
          </div>
          <div>
            <div class="font-semibold text-lg">${u['\u006E\u0061\u006D\u0065']}</div>
            <div class="text-base-content/50">${u['\u0065\u006D\u0061\u0069\u006C']}</div>
            <div class="text-xs text-base-content/30 mt-0.5">A'zo: ${new Date(u['\u0063\u0072\u0065\u0061\u0074\u0065\u0064\u005F\u0061\u0074'])['\u0074\u006F\u004C\u006F\u0063\u0061\u006C\u0065\u0044\u0061\u0074\u0065\u0053\u0074\u0072\u0069\u006E\u0067']("\u0075\u007A\u002D\u0055\u005A")}</div>
          </div>
        </div>
        <div class="grid gap-4">
          <div class="form-control">
            <label class="label pb-1"><span class="label-text font-medium">Ism</span></label>
            <input type="text" id="set-name" class="input input-bordered focus:input-success" value="${u['\u006E\u0061\u006D\u0065']||''}">
          </div>
          <div class="form-control">
            <label class="label pb-1"><span class="label-text font-medium">Email (o'zgartirib bo'lmaydi)</span></label>
            <input type="email" class="input input-bordered opacity-50" value="${u['\u0065\u006D\u0061\u0069\u006C']}" disabled>
          </div>
        </div>
        <button onclick="toast('Tez orada ishga tushadi!','info')" class="btn btn-success mt-4">Saqlash</button>
      </div>

      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6">
        <h2 class="font-semibold mb-4">Parolni o'zgartirish</h2>
        <div class="grid gap-4">
          <div class="form-control">
            <label class="label pb-1"><span class="label-text font-medium">Yangi parol</span></label>
            <input type="password" id="new-pass" class="input input-bordered focus:input-success" placeholder="Min 6 ta belgi">
          </div>
          <div class="form-control">
            <label class="label pb-1"><span class="label-text font-medium">Tasdiqlang</span></label>
            <input type="password" id="new-pass-c" class="input input-bordered focus:input-success" placeholder="••••••••">
          </div>
        </div>
        <button onclick="toast('Tez orada ishga tushadi!','info')" class="btn btn-outline btn-success mt-4">Parolni yangilash</button>
      </div>
    </div>`;}function renderDocs(){const _0x139bc=[{"id":'intro','\u0074\u0069\u0074\u006C\u0065':"\u004B\u0069\u0072\u0069\u0073\u0068","content":`
          <p class="text-base-content/70 mb-4">dummy.uz — Mock REST API platformasi. Loyiha yarating va darhol CRUD endpointlari oling.</p>
          <div class="bg-base-300 rounded-xl p-4 font-mono text-sm text-brand-400">Base URL: https://dummy.uz/p/{project-slug}</div>`},{"id":'auth',"title":'Autentifikatsiya',"content":`
          <p class="text-base-content/70 mb-4">Barcha endpointlar <code class="mono bg-base-300 px-1.5 py-0.5 rounded text-xs">X-API-Key</code> headerini talab qiladi.</p>
          <pre class="language-bash"><code class="language-bash">curl https://dummy.uz/p/my-project \\
  -H "X-API-Key: dmy_your_api_key"</code></pre>`},{'\u0069\u0064':'list',"title":'GET — Ro\'yxat olish',"content":`
          <div class="flex flex-wrap gap-2 mb-4">
            <span class="method-get px-3 py-1 rounded-lg text-xs font-mono font-bold">GET</span>
            <code class="mono bg-base-300 px-3 py-1 rounded-lg text-xs text-base-content/70">/p/{slug}</code>
          </div>
          <p class="text-base-content/70 mb-4">Barcha yozuvlarni olish. <code class="mono bg-base-300 px-1.5 py-0.5 rounded text-xs">page</code> va <code class="mono bg-base-300 px-1.5 py-0.5 rounded text-xs">limit</code> parametrlari.</p>
          <pre class="language-bash"><code class="language-bash">curl "https://dummy.uz/p/my-project?page=1&limit=20" \\
  -H "X-API-Key: dmy_your_api_key"</code></pre>
          <p class="text-xs text-base-content/40 mt-3 mb-2">Javob:</p>
          <pre class="language-json"><code class="language-json">{
  "data": [ { "id": 1, "first_name": "Ali", ... } ],
  "total": 50,
  "page": 1,
  "limit": 20,
  "pages": 3
}</code></pre>`},{"id":"\u0073\u0068\u006F\u0077","title":'GET — Bitta yozuv','\u0063\u006F\u006E\u0074\u0065\u006E\u0074':`
          <div class="flex flex-wrap gap-2 mb-4">
            <span class="method-get px-3 py-1 rounded-lg text-xs font-mono font-bold">GET</span>
            <code class="mono bg-base-300 px-3 py-1 rounded-lg text-xs text-base-content/70">/p/{slug}/{id}</code>
          </div>
          <pre class="language-bash"><code class="language-bash">curl https://dummy.uz/p/my-project/1 \\
  -H "X-API-Key: dmy_your_api_key"</code></pre>
          <p class="text-xs text-base-content/40 mt-3 mb-2">Javob:</p>
          <pre class="language-json"><code class="language-json">{ "id": 1, "first_name": "Ali", "last_name": "Valiyev", ... }</code></pre>`},{'\u0069\u0064':"\u0070\u006F\u0073\u0074","title":'POST — Yangi yozuv',"content":`
          <div class="flex flex-wrap gap-2 mb-4">
            <span class="method-post px-3 py-1 rounded-lg text-xs font-mono font-bold">POST</span>
            <code class="mono bg-base-300 px-3 py-1 rounded-lg text-xs text-base-content/70">/p/{slug}</code>
          </div>
          <pre class="language-bash"><code class="language-bash">curl -X POST https://dummy.uz/p/my-project \\
  -H "X-API-Key: dmy_your_api_key" \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Ali","city":"Toshkent"}'</code></pre>
          <p class="text-xs text-base-content/40 mt-3 mb-2">Javob (201):</p>
          <pre class="language-json"><code class="language-json">{ "id": 51, "name": "Ali", "city": "Toshkent", "created_at": "..." }</code></pre>`},{"id":"\u0070\u0075\u0074","title":"\u0050\u0055\u0054\u0020\u2014\u0020\u0059\u0061\u006E\u0067\u0069\u006C\u0061\u0073\u0068",'\u0063\u006F\u006E\u0074\u0065\u006E\u0074':`
          <div class="flex flex-wrap gap-2 mb-4">
            <span class="method-put px-3 py-1 rounded-lg text-xs font-mono font-bold">PUT</span>
            <span class="method-patch px-3 py-1 rounded-lg text-xs font-mono font-bold">PATCH</span>
            <code class="mono bg-base-300 px-3 py-1 rounded-lg text-xs text-base-content/70">/p/{slug}/{id}</code>
          </div>
          <pre class="language-bash"><code class="language-bash">curl -X PUT https://dummy.uz/p/my-project/1 \\
  -H "X-API-Key: dmy_your_api_key" \\
  -H "Content-Type: application/json" \\
  -d '{"city":"Samarqand"}'</code></pre>
          <p class="text-xs text-base-content/40 mt-3 mb-2">Javob:</p>
          <pre class="language-json"><code class="language-json">{ "id": 1, "name": "Ali", "city": "Samarqand", "updated_at": "..." }</code></pre>`},{'\u0069\u0064':'delete',"title":"\u0044\u0045\u004C\u0045\u0054\u0045\u0020\u2014\u0020\u004F\u0027\u0063\u0068\u0069\u0072\u0069\u0073\u0068","content":`
          <div class="flex flex-wrap gap-2 mb-4">
            <span class="method-delete px-3 py-1 rounded-lg text-xs font-mono font-bold">DELETE</span>
            <code class="mono bg-base-300 px-3 py-1 rounded-lg text-xs text-base-content/70">/p/{slug}/{id}</code>
          </div>
          <pre class="language-bash"><code class="language-bash">curl -X DELETE https://dummy.uz/p/my-project/1 \\
  -H "X-API-Key: dmy_your_api_key"</code></pre>
          <p class="text-xs text-base-content/40 mt-3 mb-2">Javob:</p>
          <pre class="language-json"><code class="language-json">{ "success": true, "message": "Record deleted", "id": 1 }</code></pre>`},{"id":"\u0065\u0072\u0072\u006F\u0072\u0073",'\u0074\u0069\u0074\u006C\u0065':'Xatoliklar','\u0063\u006F\u006E\u0074\u0065\u006E\u0074':`
          <div class="overflow-x-auto">
            <table class="table table-sm">
              <thead><tr><th>Kod</th><th>Ma'no</th></tr></thead>
              <tbody>
                ${[[978001^978073,"KO".split("").reverse().join("")],[361576^361633,"\u0059\u0061\u0072\u0061\u0074\u0069\u006C\u0064\u0069"],[584058^583914,"\u004E\u006F\u0074\u006F\u0027\u0067\u0027\u0072\u0069\u0020\u0073\u006F\u0027\u0072\u006F\u0076"],[777307^777674,"\u0041\u0050\u0049\u0020\u006B\u0061\u006C\u0069\u0074\u0020\u006E\u006F\u0074\u006F\u0027\u0067\u0027\u0072\u0069"],[537444^537328,"\u0054\u006F\u0070\u0069\u006C\u006D\u0061\u0064\u0069"],[689892^689993,"\u0053\u006F\u0027\u0072\u006F\u0076\u006C\u0061\u0072\u0020\u0063\u0068\u0065\u0067\u0061\u0072\u0061\u0073\u0069\u0020\u006F\u0072\u0074\u0064\u0069"]]['\u006D\u0061\u0070'](([c,m])=>`<tr><td class="font-mono text-sm font-bold ${c<(355321^355029)?"004-dnarb-txet".split("").reverse().join(""):c<(920214^920326)?"\u0074\u0065\u0078\u0074\u002D\u0062\u006C\u0075\u0065\u002D\u0034\u0030\u0030":"004-der-txet".split("").reverse().join("")}">${c}</td><td class="text-sm text-base-content/70">${m}</td></tr>`)['\u006A\u006F\u0069\u006E']('')}
              </tbody>
            </table>
          </div>`}];setPage(`
    ${navbar("\u0064\u006F\u0063\u0073")}
    <main class="max-w-6xl mx-auto px-4 md:px-8 py-12">
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold mb-3">API Hujjatlar</h1>
        <p class="text-base-content/50">dummy.uz REST API qo'llanmasi</p>
      </div>
      <div class="grid md:grid-cols-4 gap-8">
        <!-- Sidebar TOC -->
        <div class="hidden md:block">
          <div class="sticky top-20 bg-base-200 rounded-2xl border border-base-content/10 p-4">
            <div class="text-xs text-base-content/40 font-semibold uppercase tracking-wider mb-3 px-2">Mundarija</div>
            ${_0x139bc['\u006D\u0061\u0070'](s=>`<a href="#${s['\u0069\u0064']}" class="block px-3 py-2 rounded-xl text-sm text-base-content/60 hover:bg-base-300 hover:text-base-content transition-all">${s['\u0074\u0069\u0074\u006C\u0065']}</a>`)['\u006A\u006F\u0069\u006E']('')}
          </div>
        </div>
        <!-- Content -->
        <div class="md:col-span-3 space-y-8">
          ${_0x139bc['\u006D\u0061\u0070'](s=>`
          <div id="${s['\u0069\u0064']}" class="bg-base-200 rounded-2xl border border-base-content/10 p-6">
            <h2 class="font-bold text-xl mb-4">${s['\u0074\u0069\u0074\u006C\u0065']}</h2>
            ${s['\u0063\u006F\u006E\u0074\u0065\u006E\u0074']}
          </div>`)['\u006A\u006F\u0069\u006E']('')}
        </div>
      </div>
    </main>
    ${footer()}`);if(window['\u0050\u0072\u0069\u0073\u006D'])setTimeout(()=>Prism['\u0068\u0069\u0067\u0068\u006C\u0069\u0067\u0068\u0074\u0041\u006C\u006C'](),605175^605075);}function render404(){setPage(`
    ${navbar()}
    <main class="min-h-[80vh] flex items-center justify-center px-4">
      <div class="text-center">
        <div class="text-8xl font-bold gradient-text mb-4">404</div>
        <h1 class="text-2xl font-bold mb-2">Sahifa topilmadi</h1>
        <p class="text-base-content/50 mb-8">Siz qidirayotgan sahifa mavjud emas.</p>
        <a href="/" data-link="/" class="btn btn-success">Bosh sahifaga qaytish</a>
      </div>
    </main>
    ${footer()}`);}function copyText(text){navigator['\u0063\u006C\u0069\u0070\u0062\u006F\u0061\u0072\u0064']['\u0077\u0072\u0069\u0074\u0065\u0054\u0065\u0078\u0074'](text)['\u0074\u0068\u0065\u006E'](()=>toast("\u004E\u0075\u0073\u0078\u0061\u0020\u006F\u006C\u0069\u006E\u0064\u0069\u0021","sseccus".split("").reverse().join(""),337634^336178))['\u0063\u0061\u0074\u0063\u0068'](()=>{});}async function doLogout(){await API['\u0070\u006F\u0073\u0074']("\u006C\u006F\u0067\u006F\u0075\u0074");State['\u0075\u0073\u0065\u0072']=null;toast("\u0043\u0068\u0069\u0071\u0069\u006C\u0064\u0069","ofni".split("").reverse().join(""));Router['\u006E\u0061\u0076\u0069\u0067\u0061\u0074\u0065']("\u002F");}Router['\u0069\u006E\u0069\u0074']();Router['\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072']("\u002F",renderHome);Router['\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072']("nigol/".split("").reverse().join(""),renderLogin);Router['\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072']("\u002F\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072",renderRegister);Router['\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072']("\u002F\u0066\u006F\u0072\u0067\u006F\u0074\u002D\u0070\u0061\u0073\u0073\u0077\u006F\u0072\u0064",renderForgot);Router['\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072']("\u002F\u0072\u0065\u0073\u0065\u0074\u002D\u0070\u0061\u0073\u0073\u0077\u006F\u0072\u0064",renderReset);Router['\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072']("gnicirp/".split("").reverse().join(""),renderPricing);Router['\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072']("scod/".split("").reverse().join(""),renderDocs);Router['\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072']("draobhsad/".split("").reverse().join(""),()=>renderDashboard("weivrevo".split("").reverse().join("")));Router['\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072']("/draobhsad/".split("").reverse().join(""),()=>renderDashboard("\u006F\u0076\u0065\u0072\u0076\u0069\u0065\u0077"));Router['\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072']("\u002F\u0064\u0061\u0073\u0068\u0062\u006F\u0061\u0072\u0064\u002F\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073",()=>renderDashboard("\u0070\u0072\u006F\u006A\u0065\u0063\u0074\u0073"));Router['\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072']("\u002F\u0064\u0061\u0073\u0068\u0062\u006F\u0061\u0072\u0064\u002F\u0062\u0069\u006C\u006C\u0069\u006E\u0067",()=>renderDashboard("\u0062\u0069\u006C\u006C\u0069\u006E\u0067"));Router['\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072']("\u002F\u0064\u0061\u0073\u0068\u0062\u006F\u0061\u0072\u0064\u002F\u0073\u0065\u0074\u0074\u0069\u006E\u0067\u0073",()=>renderDashboard("\u0073\u0065\u0074\u0074\u0069\u006E\u0067\u0073"));Router['\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072']("404".split("").reverse().join(""),render404);window['\u0073\u0077\u0069\u0074\u0063\u0068\u0044\u0061\u0073\u0068']=switchDash;window['\u006F\u0070\u0065\u006E\u0050\u0072\u006F\u006A\u0065\u0063\u0074']=openProject;window['\u006C\u006F\u0061\u0064\u0050\u0072\u006F\u006A\u0065\u0063\u0074\u0052\u0065\u0063\u006F\u0072\u0064\u0073']=loadProjectRecords;window['\u0072\u0065\u006E\u0064\u0065\u0072\u0042\u0069\u006C\u006C\u0069\u006E\u0067']=renderBilling;window['\u0073\u0068\u006F\u0077\u0054\u006F\u0070\u0055\u0070']=showTopUp;window['\u0068\u0069\u0064\u0065\u0054\u006F\u0070\u0055\u0070']=hideTopUp;window['\u0064\u006F\u0054\u006F\u0070\u0055\u0070']=doTopUp;window['\u0062\u0075\u0079\u0050\u006C\u0061\u006E\u0042\u0074\u006E']=buyPlanBtn;window['\u0073\u0068\u006F\u0077\u0043\u0072\u0065\u0061\u0074\u0065\u0050\u0072\u006F\u006A\u0065\u0063\u0074']=showCreateProject;window['\u0068\u0069\u0064\u0065\u0043\u0072\u0065\u0061\u0074\u0065\u0050\u0072\u006F\u006A\u0065\u0063\u0074']=hideCreateProject;window['\u0064\u0065\u006C\u0065\u0074\u0065\u0050\u0072\u006F\u006A\u0065\u0063\u0074']=deleteProject;window['\u0072\u0065\u0067\u0065\u006E\u004B\u0065\u0079']=regenKey;window['\u0076\u0069\u0065\u0077\u0052\u0065\u0063\u006F\u0072\u0064']=viewRecord;window['\u0065\u0064\u0069\u0074\u0052\u0065\u0063\u006F\u0072\u0064']=editRecord;window['\u0073\u0061\u0076\u0065\u0045\u0064\u0069\u0074\u0052\u0065\u0063\u006F\u0072\u0064']=saveEditRecord;window['\u0064\u0065\u006C\u0065\u0074\u0065\u0052\u0065\u0063\u006F\u0072\u0064']=deleteRecord;window['\u0073\u0068\u006F\u0077\u0041\u0064\u0064\u0052\u0065\u0063\u006F\u0072\u0064']=showAddRecord;window['\u0073\u0061\u0076\u0065\u004E\u0065\u0077\u0052\u0065\u0063\u006F\u0072\u0064']=saveNewRecord;window['\u0064\u006F\u004C\u006F\u0067\u006F\u0075\u0074']=doLogout;window['\u0063\u006F\u0070\u0079\u0054\u0065\u0078\u0074']=copyText;window['\u0074\u006F\u0067\u0067\u006C\u0065\u0050\u0061\u0073\u0073']=togglePass;(async()=>{await loadUser();let _0xb17efg;const page=window['\u005F\u005F\u0049\u004E\u0049\u0054\u0049\u0041\u004C\u005F\u0050\u0041\u0047\u0045\u005F\u005F']||"emoh".split("").reverse().join("");_0xb17efg="hlpdmj".split("").reverse().join("");let _0xd049gc;const path=location['\u0070\u0061\u0074\u0068\u006E\u0061\u006D\u0065'];_0xd049gc='\u006A\u0067\u006E\u006D\u006E\u0067';if(path['\u0073\u0074\u0061\u0072\u0074\u0073\u0057\u0069\u0074\u0068']("\u002F\u0064\u0061\u0073\u0068\u0062\u006F\u0061\u0072\u0064")&&!isLoggedIn()){Router['\u006E\u0061\u0076\u0069\u0067\u0061\u0074\u0065']("\u002F\u006C\u006F\u0067\u0069\u006E",false);return;}if(["\u002F\u006C\u006F\u0067\u0069\u006E","\u002F\u0072\u0065\u0067\u0069\u0073\u0074\u0065\u0072"]['\u0069\u006E\u0063\u006C\u0075\u0064\u0065\u0073'](path)&&isLoggedIn()){Router['\u006E\u0061\u0076\u0069\u0067\u0061\u0074\u0065']("\u002F\u0064\u0061\u0073\u0068\u0062\u006F\u0061\u0072\u0064",false);return;}Router['\u006E\u0061\u0076\u0069\u0067\u0061\u0074\u0065'](path,false);})();