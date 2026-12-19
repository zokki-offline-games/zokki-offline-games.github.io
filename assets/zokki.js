(function(){
"use strict";
var d=document,r=d.documentElement,b=d.body,rel=(b&&b.getAttribute("data-rel"))||"./",pl=(b&&b.getAttribute("data-page-lang"))||"en",rt=(b&&b.getAttribute("data-route"))||"",leg=b&&b.classList.contains("is-legal"),isF=location.protocol==="file:";
var L=[["en","en","English"],["zh-cn","zh-Hans","简体中文"],["zh-tw","zh-Hant","繁體中文"],["ja","ja","日本語"],["ko","ko","한국어"],["es","es","Español"],["pt","pt","Português"],["ar","ar","العربية"],["hi","hi","हिन्दी"],["bn","bn","বাংলা"],["id","id","Bahasa Indonesia"],["ms","ms","Bahasa Melayu"],["tl","tl","Filipino"],["th","th","ไทย"],["vi","vi","Tiếng Việt"],["ru","ru","Русский"],["uk","uk","Українська"],["tr","tr","Türkçe"],["de","de","Deutsch"],["fr","fr","Français"],["it","it","Italiano"],["nl","nl","Nederlands"],["pl","pl","Polski"],["cs","cs","Čeština"],["ro","ro","Română"],["hu","hu","Magyar"],["el","el","Ελληνικά"],["sv","sv","Svenska"],["da","da","Dansk"],["nb","nb","Norsk"],["fi","fi","Suomi"],["he","he","עברית"]];
var M={};for(var i=0;i<L.length;i++)M[L[i][0]]=L[i];
function hrefFor(s){var p=rel+(s==="en"?"":s+"/")+(leg?"":rt);if(isF&&(!p||p.slice(-1)==="/"))p+="index.html";return p||"./";}
function norm(x){if(!x)return null;var t=String(x).toLowerCase().replace(/_/g,"-");if(t.indexOf("zh")===0)return/tw|hk|mo|hant/.test(t)?"zh-tw":"zh-cn";var p=t.split("-")[0];if(p==="iw"||p==="he")return"he";if(p==="fil"||p==="tl")return"tl";if(p==="no"||p==="nn"||p==="nb")return"nb";if(p==="in")return"id";return M[p]?p:null;}
function det(){var a=[];try{a=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.userLanguage||navigator["lan"+"guage"]];}catch(e){}for(var j=0;j<a.length;j++){var m=norm(a[j]);if(m)return m;}return"en";}
var tb=d.getElementById("theme-toggle"),mt=d.getElementById("meta-theme-color");
function eff(){var a=r.getAttribute("data-theme");if(a==="light"||a==="dark")return a;return matchMedia&&matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}
function syncT(){var e=eff();if(mt)mt.setAttribute("content",e==="light"?"#edf4ff":"#091438");if(tb)tb.textContent=e==="light"?"☀":"☾";}
try{var st=localStorage.getItem("zokki_theme");if(st==="light"||st==="dark")r.setAttribute("data-theme",st);}catch(e){}
syncT();
if(tb)tb.addEventListener("click",function(){var n=eff()==="dark"?"light":"dark";r.setAttribute("data-theme",n);try{localStorage.setItem("zokki_theme",n);}catch(e){}syncT();});
var sb=d.getElementById("lang-sheet-backdrop"),sg=d.getElementById("lang-sheet-grid");
if(sg){var f=d.createDocumentFragment();for(var k=0;k<L.length;k++){var it=L[k],a=d.createElement("a");a.className="sheet-lang"+(it[0]===pl?" active":"");a.href=hrefFor(it[0]);a.setAttribute("hreflang",it[1]);a.innerHTML="<span>"+it[2]+"</span><code>"+it[1]+"</code>";f.appendChild(a);}sg.appendChild(f);}
function tog(o){if(sb){sb.classList.toggle("open",o);sb.setAttribute("aria-hidden",o?"false":"true");}}
var ob=d.getElementById("lang-open-btn"),cb=d.getElementById("lang-close-btn");
if(ob)ob.addEventListener("click",function(){tog(1);});
if(cb)cb.addEventListener("click",function(){tog(0);});
if(sb)sb.addEventListener("click",function(ev){if(ev.target===sb)tog(0);});
d.addEventListener("keydown",function(ev){if(ev.key==="Escape")tog(0);});
var ls=d.getElementById("lang-suggest"),dl=det(),off=0;
try{off=sessionStorage.getItem("zokki_ls_off")==="1";}catch(e){}
if(ls&&!leg&&dl&&dl!==pl&&M[dl]&&!off){var lt=d.getElementById("ls-text"),lg=d.getElementById("ls-go"),lx=d.getElementById("ls-close");if(lt)lt.textContent="🌐 "+M[dl][2];if(lg){lg.href=hrefFor(dl);lg.textContent=M[dl][2]+" →";}if(lx)lx.addEventListener("click",function(){ls.classList.remove("show");try{sessionStorage.setItem("zokki_ls_off","1");}catch(e){}});ls.classList.add("show");}
var tabs=d.querySelectorAll(".mode-tab"),cards=d.querySelectorAll(".mode-card");
for(var q=0;q<tabs.length;q++)(function(idx){tabs[idx].addEventListener("click",function(){for(var c=0;c<tabs.length;c++){tabs[c].setAttribute("aria-selected",c===idx?"true":"false");if(cards[c])cards[c].classList.toggle("is-active",c===idx);}});})(q);
if(isF){var as=d.querySelectorAll("a[href]");for(var u=0;u<as.length;u++){var h=as[u].getAttribute("href");if(!h||h.indexOf("://")>-1||h.indexOf("mailto:")===0||h[0]==="#")continue;var sp=h.split("#");if(sp[0].slice(-1)==="/")as[u].setAttribute("href",sp[0]+"index.html"+(sp[1]?"#"+sp[1]:""));}}
})();
