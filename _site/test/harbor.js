(()=>{var Pe={west:-5.5,east:46.5,north:-22,south:20},Tn={west:-5.5,east:110.5,north:-68,south:68},ti=[14.5,-13.5],zr=[14.5,0],ki=[21,12.5],zd=[16.6,8.64],xs=(n=0,t=0)=>[ti[0]+n,ti[1]+t],Ui=(n=0,t=0)=>[ki[0]+n,ki[1]+t],_l=[[[-5.5,-3.6],[2.19,-3.6],[2.19,1.48],[12,1.48],[14.5,0],[17,1.48],[46.5,1.48]],[[14.5,-15.3],[14.5,5.8],[21,5.8],[21,11.55]],[[2.19,1.48],[2.19,9.4],[12.36,9.4],[12.36,5.8],[14.5,5.8]],[[36,20],[36,-22]],[[36,-11],[25.6,-11],[25.6,1.48]],[[-2.55,-22],[-2.55,-12.95],[11,-12.95],[12,-11.11],[14.5,-11.11]],[[-2.55,-12.95],[-1.12,-9.25],[-1.12,-3.6]],[[2.19,9.4],[-2,9.4],[-2,20]],[[21,10.86],[25.6,10.86],[25.6,1.48]],[[25.6,10.86],[25.6,12.82],[36,12.82]]],Vd=[[4.3,-8,7.6,4.6,4.34,0],[7.91,-17.52,5.52,3.96,4.74,0],[1.94,-18.25,4.83,4.83,4.39,0],[21.34,-17.55,5.34,4.63,4.83,0],[29.11,-17.11,7.34,3.87,5.23,0],[21.37,-5.25,6.27,4.48,5.51,-1],[30.38,-5.12,8.4,4.12,4.47,-1],[30.12,7.27,7.49,5.54,4.5,-1],[21.82,16.93,8.94,4.91,4.76,2],[11.92,16.98,7.16,4.28,4.39,2],[4.04,16.31,6.64,3.91,4.87,2],[7.06,5.58,5.94,4.18,3.47,2],[30.52,17.32,6.41,4.18,3.83,2],[41.93,-17.98,5.97,4.17,4.12,0],[42.35,16.3,5.94,5.32,4.14,2]],vl=[[-4.1,8.09,.87],[-4.19,-9.52,.91],[2.28,-11.24,.75],[10.03,-4.8,.97],[11.08,3.51,.74],[18.5,3.62,.8],[15.23,12.29,.96],[6.69,11.62,.76],[26.68,14.19,.67],[26.89,-13.21,.77],[23.48,-9.55,.73],[10.12,-9.47,.81],[18.31,-10.57,.78],[34,-8.09,.68],[33.57,4.65,.85],[44.98,4.25,.65]],bl=[[11.42,-17.9],[17.66,-17.9],[11.15,-14.7],[17.86,-14.7],[16.56,16.34],[-4.41,14],[.08,11.67],[33.83,-16.82],[38.32,-16.82],[33.83,17.48],[38.32,17.48]],ja=[[-2.55,-22],[36,-22],[-2,20],[36,20],[46.5,1.48]],Xe={x:75,bank:4,crossings:[-28,26],halfWidth:1.58},Ja=[[[-2.55,-22],[-2.55,-26],[.5,-33],[3,-40],[3,-45.5],[7.7,-47],[9,-53],[16,-54],[26,-50],[32,-43],[36,-35],[36,-22]],[[.5,-33],[8,-35],[16,-35],[23,-33],[29,-34],[36,-35],[47,-32],[58,-28],[67,-28],[83,-28],[90,-25],[97,-19],[99,-10],[96,1],[88.5,11],[88.5,20],[86,26],[67,26],[60,25],[51,29],[43,31],[36,30],[36,20]],[[46.5,1.48],[51,1.48],[57,0],[62,-6],[63,-14],[60,-22],[58,-28]],[[57,0],[61,6],[62,17],[60,25],[57,34],[52,40],[44,44],[35,44],[27,41],[21,36],[15,33],[7,33],[1,30],[-2,26],[-2,20]],[[36,30],[29,30],[21,36]],[[7,33],[4,41],[6,48],[13,53],[23,55],[31,51],[35,44],[36,30]],[[36,-35],[40,-43],[48,-49],[56,-49],[63,-43],[61,-36],[58,-28]],[[83,-28],[86,-35],[86,-44],[91,-50],[100,-49],[103,-41],[100,-33],[90,-25]],[[86,26],[85,36],[89,45],[96,51],[105,46],[105,35],[98,27],[88.5,20]],[[96,1],[99,2.7],[98,11]],[[44,44],[50,51],[57,55],[64,52],[67,43],[65,34],[60,25]]],lu={quay:[0,.29,1],workshops:[40.6,-6,1.51],palaestra:[41,8.5,3],beacon:[4,-44,2],shipyard:[14,-31.8,1.78],timber:[31.83,-40.79,1.12],grove:[50,-40,3.59],ruins:[94,-40,4.28],pit:[98,11,3.75],estate:[19.67,44.42,2.48],mill:[37.98,39,1.52],vineyard:[56,46,2],camp:[95,40,2.48],ford:[66,0,3]},ko=[...[49,51.3,53.6,55.9].map(n=>[n,15,13]),...[43,45.3,47.6].map(n=>[n,21,7])],Qa=[[27,34.5,4,3],[29.5,38,5,3],[40,36.5,3.6,6.2],[45,35.4,5,4]],$a=(n,t)=>n>=Pe.west&&n<=Pe.east&&t>=Pe.north&&t<=Pe.south,Do=n=>n<=0?0:n>=1?1:n*n*(3-2*n),hu=n=>Xe.x+.45*Math.sin(n*.36)+.32*Math.cos(n*.68),Ks=(n,t)=>Math.abs(n-hu(t)),uu=(n,t)=>Math.abs(n-Xe.x)<=4.55&&Xe.crossings.some(e=>Math.abs(t-e)<=1.85);function Be(n,t){let e=Math.max(0,n-46.5,-22-t,t-20),i=Ks(n,t),s=Do((e-4)/21)*Do((i-4)/16),r=.79+.64*Math.sin(.095*n+.04*t)+.58*Math.cos(.146*t-.031*n)+.16*Math.cos(.32*n)*Math.sin(.28*t),o=Do(Math.max((n-106)/11,(Math.abs(t)-62)/12));return r*s+o*(6+1.9*Math.sin(.43*n+.2*t))-1.62*Do((3.38-i)/1.3)-.53*Do((-n-3.7)/2.31)*Do((e-1)/9)}var Ln=(n,t)=>uu(n,t)?0:Be(n,t);var fu={aegean:{file:"aegean",seconds:10080/70,overlap:1.55,gain:.47}},Hd={float:[0,.85,.12],net:[1,.85,.18],grill:[2,.85,.13],tap:[3,.3,.09],bird:[4,1.65,.034],gull:[6,1.7,.038],creak:[8,1.75,.037],miss:[10,.6,.15],hit:[11,.6,.36],block:[12,.6,.38]},R2={music:58,ambience:70,effects:72,interface:55,muted:!1};function du(n){let t={...R2};for(let e of Object.keys(t)){let i=n?.[e];e==="muted"?t.muted=i===!0:Number.isFinite(i)&&(t[e]=Math.min(100,Math.max(0,i)))}return t}function Gd(n,{seconds:t,overlap:e=.65}={}){let i=n.sampleRate,s=t?Math.round(t*i):n.length-Math.round((e+.06)*i),r=Math.round(e*i);if(s<r||s+r>n.length||r<2)throw new RangeError("Invalid loop region");for(let o=0;o<n.numberOfChannels;o++){let a=n.getChannelData(o);for(let l=0;l<r;l++){let c=l/(r-1)*Math.PI/2;a[s+l]=a[s+l]*Math.cos(c)+a[l]*Math.sin(c)}}return{loopStart:r/i,loopEnd:(s+r)/i}}function pu(n,t,e,i){let s=Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z),r=Math.max(0,Math.min(1,(i-s)/(i-e)));return r*r*(3-2*r)}function Wd(n,t,e){let{x:i,z:s}=n,r=Math.min(1,Math.max(0,(i-39)/18)),o=[{key:"wind",volume:.026+.026*r},{key:"crickets",volume:t*(.012+.034*r)}];function a(l,c,h,u,d,f){let p=f*pu(n,h,u,d);p>1e-4&&o.push({key:l,id:c,position:h,volume:p})}a("surf","sea",{x:Math.min(i-1,Pe.west-1),y:-.6,z:s},5,27,.094),a("current","river",{x:hu(s),y:-.8,z:s},5,19,.076),a("spring","fountain",{x:zr[0],y:1,z:zr[1]},2.2,12,.079);for(let[l,c]of e.entries())c.handheld&&!c.active||a("fire","flame"+l,c.position,1.6,7.4,c.handheld?.051:.156);return o}var Vr=(n,t,e,i=.035)=>n.setTargetAtTime(t,e,i);function mu(n,{x:t,y:e,z:i},s,r=!1){if(!n.positionX)return n.setPosition(t,e,i);for(let[o,a]of[[n.positionX,t],[n.positionY,e],[n.positionZ,i]])r?o.setValueAtTime(a,s):Vr(o,a,s)}function Xd(n){let t=n.createGain();t.connect(n.destination);let e={};for(let v of["music","ambience","effects","interface"]){let M=n.createGain();M.connect(t),e[v]=M}let i,s="aegean",r=-1,o=4,a=!0,l={x:0,y:1.45,z:0},c=new Map,h=new Map;function u(v){i=v;let M=n.currentTime;Vr(t.gain,i.muted?0:.88,M,.012);for(let[w,A]of Object.entries(e))Vr(A.gain,(i[w]/100)**1.6,M,.018);r=-1}function d(v,M){let w=c.get(v);return w&&(!w.retry||w.retry>n.currentTime)||(w={},c.set(v,w),fetch("./audio/"+v+".mp3").then(A=>{if(!A.ok)throw new Error(A.statusText);return A.arrayBuffer()}).then(A=>n.decodeAudioData(A)).then(A=>{M&&(w.region=Gd(A,M)),w.buffer=A,r=-1}).catch(A=>{w.retry=n.currentTime+45,console.warn("Audio unavailable",v,A)})),w}function f(v,M){if(!M)return e[v];let w=n.createPanner();return w.panningModel="equalpower",w.rolloffFactor=0,mu(w,M,n.currentTime,!0),w.connect(e[v]),w}function p(v,M,w=1,A="effects",T=1){if(!i?.[A]||i.muted||n.state!=="running")return;let{buffer:S}=d("cues");if(!S)return;let[C,R,F]=Hd[v],D=n.createBufferSource(),U=n.createGain(),N=f(A,M);D.buffer=S,D.playbackRate.value=T*(.945+.11*Math.random()),U.gain.value=F*w*(M?pu(l,M,3,20):1),D.connect(U).connect(N),D.onended=()=>{U.disconnect(),M&&N.disconnect()},D.start(0,C,R)}function g({key:v,id:M=v,position:w,volume:A},T){let{buffer:S,region:C}=d(v,T||{});if(!S)return!1;let R=h.get(M),F=n.currentTime;if(!R){let D=n.createBufferSource(),U=n.createGain();D.buffer=S,D.loop=!0,D.loopStart=C.loopStart,D.loopEnd=C.loopEnd,U.gain.value=0;let N=f(T?"music":"ambience",w);D.connect(U).connect(N),D.onended=()=>{U.disconnect(),w&&N.disconnect()},D.start(0,T?0:C.loopStart+Math.random()*(C.loopEnd-C.loopStart)),R={src:D,gain:U,dest:N,music:T},h.set(M,R)}return R.keep=!0,w&&mu(R.dest,w,F),R.volume!==A&&(Vr(R.gain.gain,A,F,T?.56:.14),R.volume=A),!0}function x(v,M,w){let A=n.currentTime;for(let S of h.values())S.keep=!1;let T=fu[s];if(T&&(i.music||h.has("music:"+s))&&!g({key:T.file,id:"music:"+s,volume:T.gain},T))for(let S of h.values())S.music&&(S.keep=!0);if(i.ambience){for(let S of Wd(l,M,w))S.volume>0&&g(S);if(A>=o){let S=v.x<8,C=S&&Math.random()<.35;(C||M<.4)&&p(C?"creak":S?"gull":"bird",{x:S?Math.min(v.x-3,Pe.west-2):v.x+Math.random()*16-8,y:C?1:v.y+5,z:v.z+Math.random()*18-9},C?1:1-M,"ambience"),o=A+12+Math.random()*20}}for(let[S,C]of h)C.keep||(Vr(C.gain.gain,0,A,C.music?.56:.14),C.src.stop(A+(C.music?3.5:.9)),C.music&&c.delete(C.music.file),h.delete(S))}function m(v,M,w){if(!i||i.muted||n.state!=="running")return;let A=n.currentTime;if(A<r)return;r=A+.04;let T=n.listener;Object.assign(l,{x:v.x,y:v.y+1.45,z:v.z}),mu(T,l,A,a),a=!1;let S=M.matrixWorld.elements,C=Math.hypot(S[8],S[10])||1;T.forwardX?(Vr(T.forwardX,-S[8]/C,A),Vr(T.forwardZ,-S[10]/C,A)):T.setOrientation(-S[8]/C,0,-S[10]/C,0,1,0),d("cues"),x(v,w.night.value,w.fires)}function _(v,M,w,A,T,S=0,C="sine"){let R=n.currentTime+S,F=n.createOscillator(),D=n.createGain();F.type=C,F.frequency.setValueAtTime(M,R),F.frequency.exponentialRampToValueAtTime(w,R+T),D.gain.setValueAtTime(1e-4,R),D.gain.exponentialRampToValueAtTime(A,R+.008),D.gain.exponentialRampToValueAtTime(1e-4,R+T),F.connect(D).connect(v),F.start(R),F.stop(R+T+.01)}function b(v,M=!1){if(n.state!=="running")return;let w=f("effects",{x:ti[0],y:2.6,z:ti[1]});for(let A=0;A<4;A++)if(v&1<<A)for(let[T,S,C]of[[1,.12,1.4],[2.014,.048,.61],[3.8,.022,.24]]){let R=[392,493.88,587.33,783.99][A]*T;_(w,R,R,M?S*.32:S,M?.1:C,.058*A)}}function y(v,M){if(n.state!=="running")return;if(v!=="grunt")return p(v,M);let w=f("effects",M);_(w,127,58,.067,.33,0,"sawtooth"),_(w,86,47,.07,.32,0,"sawtooth")}return{update:m,ring:b,impact:y,mix:u,sound:p,setMusic(v){(v===null||Object.hasOwn(fu,v))&&s!==v&&(s=v,r=-1)}}}var qd="obol.port.sound.v1",gu=n=>document.getElementById(n);function Yd(){let n=du(),t,e,i="aegean";try{n=du(JSON.parse(localStorage.getItem(qd)))}catch{}let s=gu("audioButton"),r=gu("mixer"),o=gu("mute");function a(){s.classList.toggle("silent",n.muted),o.setAttribute("aria-pressed",String(n.muted)),o.textContent=n.muted?"Unmute":"Mute all",t?.mix(n)}function l(){a();try{localStorage.setItem(qd,JSON.stringify(n))}catch{}}function c(){if(!(document.hidden||n.muted))try{e||(e=new AudioContext,t=Xd(e),t.mix(n),t.setMusic(i)),e.state!=="running"&&e.resume().catch(()=>{})}catch{s.disabled=!0,s.title="Audio unavailable in this browser";for(let d of h)document.removeEventListener(d,c,!0)}}let h=["pointerdown","pointerup","keydown","click"];for(let d of h)document.addEventListener(d,c,!0);document.addEventListener("visibilitychange",()=>{e&&(document.hidden?e.suspend().catch(()=>{}):c())});function u(d){r.hidden=!d,s.setAttribute("aria-expanded",String(d))}s.onclick=()=>u(r.hidden),o.onclick=()=>{n.muted=!n.muted,l(),n.muted||c()};for(let d of r.querySelectorAll("input"))d.value=n[d.name],d.oninput=()=>{n[d.name]=Number(d.value),l()};return document.addEventListener("pointerdown",d=>{!r.hidden&&!r.contains(d.target)&&!s.contains(d.target)&&u(!1)}),document.addEventListener("keydown",d=>{d.key==="Escape"&&!r.hidden&&(d.stopPropagation(),u(!1),s.focus())}),document.addEventListener("click",d=>{d.target.closest("button")&&!d.target.closest("#mute")&&t?.sound("tap",null,1,"interface")}),a(),{update:(...d)=>t?.update(...d),impact:(...d)=>t?.impact(...d),ring:(...d)=>t?.ring(...d),play:(...d)=>t?.sound(...d),setMusic(d){i=d,t?.setMusic(d)}}}var Mp=0,$u=1,Sp=2;var Ku=1,yh=2,rs=3,As=0,Cn=1,Ce=2,Ls=0,Yr=1,Ic=2,tf=3,ef=4,wp=5,cr=100,Tp=101,Ap=102,Ep=103,Cp=104,Rp=200,Ip=201,Pp=202,Lp=203,Yl=204,Zl=205,Dp=206,kp=207,Up=208,Np=209,Fp=210,Op=211,Bp=212,zp=213,Vp=214,_h=0,vh=1,bh=2,Zr=3,Mh=4,Sh=5,wh=6,Th=7,nf=0,Hp=1,Gp=2,Ds=0,Wp=1,Xp=2,qp=3,Yp=4,Zp=5,jp=6,Jp=7;var sf=300,to=301,eo=302,Ah=303,Eh=304,Pc=306,is=1e3,or=1001,jl=1002,ni=1003,Qp=1004;var Lc=1005;var An=1006,Ch=1007;var Ai=1008,rf=1008,Xi=1009,of=1010,af=1011,ha=1012,Rh=1013,pr=1014,qi=1015,mr=1016,Ih=1017,Ph=1018,ua=1020,cf=35902,lf=35899,hf=1021,uf=1022,Ei=1023,Ko=1026,fa=1027,da=1028,Lh=1029,ff=1030,Dh=1031;var kh=1033,Dc=33776,kc=33777,Uc=33778,Nc=33779,Uh=35840,Nh=35841,Fh=35842,Oh=35843,Bh=36196,zh=37492,Vh=37496,Hh=37808,Gh=37809,Wh=37810,Xh=37811,qh=37812,Yh=37813,Zh=37814,jh=37815,Jh=37816,Qh=37817,$h=37818,Kh=37819,t0=37820,e0=37821,n0=36492,i0=36494,s0=36495,r0=36283,o0=36284,a0=36285,c0=36286;var lc=2300,Jl=2301,ql=2302,Gu=2400,Wu=2401,Xu=2402;var $p=3200,l0=3201;var df=0,Kp=1,ks="",Je="srgb",jr="srgb-linear",hc="linear",Le="srgb";var qr=7680;var qu=519,tm=512,em=513,nm=514,pf=515,im=516,sm=517,rm=518,om=519,Ql=35044,Fc=35048;var mf="300 es",Bi=2e3,uc=2001;var Es=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xu=Math.PI/180,$l=180/Math.PI;function ar(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function ge(n,t,e){return Math.max(t,Math.min(e,n))}function I2(n,t){return(n%t+t)%t}function yu(n,t,e){return(1-e)*n+e*t}function ns(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ze(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ce=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==p){let x=1-a,m=l*d+c*f+h*p+u*g,_=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let v=Math.sqrt(b),M=Math.atan2(v,m*_);x=Math.sin(x*M)/v,a=Math.sin(a*M)/v}let y=a*_;if(l=l*x+d*y,c=c*x+f*y,h=h*x+p*y,u=u*x+g*y,x===1-a){let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _u.copy(this).projectOnVector(t),this.sub(_u)}reflect(t){return this.sub(_u.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_u=new X,Zd=new Cs,le=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],g=s[0],x=s[3],m=s[6],_=s[1],b=s[4],y=s[7],v=s[2],M=s[5],w=s[8];return r[0]=o*g+a*_+l*v,r[3]=o*x+a*b+l*M,r[6]=o*m+a*y+l*w,r[1]=c*g+h*_+u*v,r[4]=c*x+h*b+u*M,r[7]=c*m+h*y+u*w,r[2]=d*g+f*_+p*v,r[5]=d*x+f*b+p*M,r[8]=d*m+f*y+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vu.makeScale(t,e)),this}rotate(t){return this.premultiply(vu.makeRotation(-t)),this}translate(t,e){return this.premultiply(vu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vu=new le;function gf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function fc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function am(){let n=fc("canvas");return n.style.display="block",n}var jd={};function ta(n){n in jd||(jd[n]=!0,console.warn(n))}function cm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Jd=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qd=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P2(){let n={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=$o(s.r),s.g=$o(s.g),s.b=$o(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ks?hc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ta("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ta("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jr]:{primaries:t,whitePoint:i,transfer:hc,toXYZ:Jd,fromXYZ:Qd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:i,transfer:Le,toXYZ:Jd,fromXYZ:Qd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),n}var ye=P2();function Ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $o(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Uo,Kl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Uo===void 0&&(Uo=fc("canvas")),Uo.width=t.width,Uo.height=t.height;let s=Uo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Uo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ts(e[i]/255)*255):e[i]=Ts(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},L2=0,ea=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bu(s[o].image)):r.push(bu(s[o]))}else r=bu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function bu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var D2=0,Mu=new X,qn=class n extends Es{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=or,s=or,r=An,o=Ai,a=Ei,l=Xi,c=n.DEFAULT_ANISOTROPY,h=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D2++}),this.uuid=ar(),this.name="",this.source=new ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mu).x}get height(){return this.source.getSize(Mu).y}get depth(){return this.source.getSize(Mu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case or:t.x=t.x<0?0:1;break;case jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case or:t.y=t.y<0?0:1;break;case jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=sf;qn.DEFAULT_ANISOTROPY=1;var xe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],g=l[2],x=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(p+x)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,v=(m+1)/2,M=(h+d)/4,w=(u+g)/4,A=(p+x)/4;return b>y&&b>v?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=M/i,r=w/i):y>v?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=A/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=w/r,s=A/r),this.set(i,s,r,e),this}let _=Math.sqrt((x-p)*(x-p)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},th=class extends Es{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new qn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ea(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends th{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},dc=class extends qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var eh=class extends qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ml.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ml.copy(i.boundingBox)),Ml.applyMatrix4(t.matrixWorld),this.union(Ml)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ka),Sl.subVectors(this.max,Ka),No.subVectors(t.a,Ka),Fo.subVectors(t.b,Ka),Oo.subVectors(t.c,Ka),tr.subVectors(Fo,No),er.subVectors(Oo,Fo),Hr.subVectors(No,Oo);let e=[0,-tr.z,tr.y,0,-er.z,er.y,0,-Hr.z,Hr.y,tr.z,0,-tr.x,er.z,0,-er.x,Hr.z,0,-Hr.x,-tr.y,tr.x,0,-er.y,er.x,0,-Hr.y,Hr.x,0];return!Su(e,No,Fo,Oo,Sl)||(e=[1,0,0,0,1,0,0,0,1],!Su(e,No,Fo,Oo,Sl))?!1:(wl.crossVectors(tr,er),e=[wl.x,wl.y,wl.z],Su(e,No,Fo,Oo,Sl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ys=[new X,new X,new X,new X,new X,new X,new X,new X],Ni=new X,Ml=new ii,No=new X,Fo=new X,Oo=new X,tr=new X,er=new X,Hr=new X,Ka=new X,Sl=new X,wl=new X,Gr=new X;function Su(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gr.fromArray(n,r);let a=s.x*Math.abs(Gr.x)+s.y*Math.abs(Gr.y)+s.z*Math.abs(Gr.z),l=t.dot(Gr),c=e.dot(Gr),h=i.dot(Gr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var k2=new ii,tc=new X,wu=new X,zi=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):k2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tc.subVectors(t,this.center);let e=tc.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(tc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tc.copy(t.center).add(wu)),this.expandByPoint(tc.copy(t.center).sub(wu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_s=new X,Tu=new X,Tl=new X,nr=new X,Au=new X,Al=new X,Eu=new X,na=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Tu.copy(t).add(e).multiplyScalar(.5),Tl.copy(e).sub(t).normalize(),nr.copy(this.origin).sub(Tu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Tl),a=nr.dot(this.direction),l=-nr.dot(Tl),c=nr.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tu).addScaledVector(Tl,d),f}intersectSphere(t,e){_s.subVectors(t.center,this.origin);let i=_s.dot(this.direction),s=_s.dot(_s)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,i,s,r){Au.subVectors(e,t),Al.subVectors(i,t),Eu.crossVectors(Au,Al);let o=this.direction.dot(Eu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;nr.subVectors(this.origin,t);let l=a*this.direction.dot(Al.crossVectors(nr,Al));if(l<0)return null;let c=a*this.direction.dot(Au.cross(nr));if(c<0||l+c>o)return null;let h=-a*nr.dot(Eu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,p,g,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,p,g,x)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,p,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Bo.setFromMatrixColumn(t,0).length(),r=1/Bo.setFromMatrixColumn(t,1).length(),o=1/Bo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,g=c*u;e[0]=d+g*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,g=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U2,t,N2)}lookAt(t,e,i){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),ir.crossVectors(i,hi),ir.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),ir.crossVectors(i,hi)),ir.normalize(),El.crossVectors(hi,ir),s[0]=ir.x,s[4]=El.x,s[8]=hi.x,s[1]=ir.y,s[5]=El.y,s[9]=hi.y,s[2]=ir.z,s[6]=El.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],g=i[6],x=i[10],m=i[14],_=i[3],b=i[7],y=i[11],v=i[15],M=s[0],w=s[4],A=s[8],T=s[12],S=s[1],C=s[5],R=s[9],F=s[13],D=s[2],U=s[6],N=s[10],Q=s[14],V=s[3],st=s[7],lt=s[11],ot=s[15];return r[0]=o*M+a*S+l*D+c*V,r[4]=o*w+a*C+l*U+c*st,r[8]=o*A+a*R+l*N+c*lt,r[12]=o*T+a*F+l*Q+c*ot,r[1]=h*M+u*S+d*D+f*V,r[5]=h*w+u*C+d*U+f*st,r[9]=h*A+u*R+d*N+f*lt,r[13]=h*T+u*F+d*Q+f*ot,r[2]=p*M+g*S+x*D+m*V,r[6]=p*w+g*C+x*U+m*st,r[10]=p*A+g*R+x*N+m*lt,r[14]=p*T+g*F+x*Q+m*ot,r[3]=_*M+b*S+y*D+v*V,r[7]=_*w+b*C+y*U+v*st,r[11]=_*A+b*R+y*N+v*lt,r[15]=_*T+b*F+y*Q+v*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],g=t[7],x=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+g*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+x*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],g=t[13],x=t[14],m=t[15],_=u*x*c-g*d*c+g*l*f-a*x*f-u*l*m+a*d*m,b=p*d*c-h*x*c-p*l*f+o*x*f+h*l*m-o*d*m,y=h*g*c-p*u*c+p*a*f-o*g*f-h*a*m+o*u*m,v=p*u*l-h*g*l-p*a*d+o*g*d+h*a*x-o*u*x,M=e*_+i*b+s*y+r*v;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=_*w,t[1]=(g*d*r-u*x*r-g*s*f+i*x*f+u*s*m-i*d*m)*w,t[2]=(a*x*r-g*l*r+g*s*c-i*x*c-a*s*m+i*l*m)*w,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*w,t[4]=b*w,t[5]=(h*x*r-p*d*r+p*s*f-e*x*f-h*s*m+e*d*m)*w,t[6]=(p*l*r-o*x*r-p*s*c+e*x*c+o*s*m-e*l*m)*w,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*w,t[8]=y*w,t[9]=(p*u*r-h*g*r-p*i*f+e*g*f+h*i*m-e*u*m)*w,t[10]=(o*g*r-p*a*r+p*i*c-e*g*c-o*i*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*w,t[12]=v*w,t[13]=(h*g*s-p*u*s+p*i*d-e*g*d-h*i*x+e*u*x)*w,t[14]=(p*a*s-o*g*s-p*i*l+e*g*l+o*i*x-e*a*x)*w,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,g=o*h,x=o*u,m=a*u,_=l*c,b=l*h,y=l*u,v=i.x,M=i.y,w=i.z;return s[0]=(1-(g+m))*v,s[1]=(f+y)*v,s[2]=(p-b)*v,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+m))*M,s[6]=(x+_)*M,s[7]=0,s[8]=(p+b)*w,s[9]=(x-_)*w,s[10]=(1-(d+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Bo.set(s[0],s[1],s[2]).length(),o=Bo.set(s[4],s[5],s[6]).length(),a=Bo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Fi.copy(this);let c=1/r,h=1/o,u=1/a;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,e.setFromRotationMatrix(Fi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Bi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===Bi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===uc)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Bi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===Bi)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===uc)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Bo=new X,Fi=new de,U2=new X(0,0,0),N2=new X(1,1,1),ir=new X,El=new X,hi=new X,$d=new de,Kd=new Cs,Vi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kd.setFromEuler(this),this.setFromQuaternion(Kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},F2=0,tp=new X,zo=new Cs,vs=new de,Cl=new X,ec=new X,O2=new X,B2=new Cs,ep=new X(1,0,0),np=new X(0,1,0),ip=new X(0,0,1),sp={type:"added"},z2={type:"removed"},Vo={type:"childadded",child:null},Cu={type:"childremoved",child:null},yn=class n extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F2++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new Vi,i=new Cs,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new le}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zo.setFromAxisAngle(t,e),this.quaternion.multiply(zo),this}rotateOnWorldAxis(t,e){return zo.setFromAxisAngle(t,e),this.quaternion.premultiply(zo),this}rotateX(t){return this.rotateOnAxis(ep,t)}rotateY(t){return this.rotateOnAxis(np,t)}rotateZ(t){return this.rotateOnAxis(ip,t)}translateOnAxis(t,e){return tp.copy(t).applyQuaternion(this.quaternion),this.position.add(tp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ep,t)}translateY(t){return this.translateOnAxis(np,t)}translateZ(t){return this.translateOnAxis(ip,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Cl.copy(t):Cl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ec.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(ec,Cl,this.up):vs.lookAt(Cl,ec,this.up),this.quaternion.setFromRotationMatrix(vs),s&&(vs.extractRotation(s.matrixWorld),zo.setFromRotationMatrix(vs),this.quaternion.premultiply(zo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sp),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(z2),Cu.child=t,this.dispatchEvent(Cu),Cu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vs.multiply(t.parent.matrixWorld)),t.applyMatrix4(vs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sp),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ec,t,O2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ec,B2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};yn.DEFAULT_UP=new X(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=new X,bs=new X,Ru=new X,Ms=new X,Ho=new X,Go=new X,rp=new X,Iu=new X,Pu=new X,Lu=new X,Du=new xe,ku=new xe,Uu=new xe,Ss=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Oi.subVectors(t,e),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Oi.subVectors(s,e),bs.subVectors(i,e),Ru.subVectors(t,e);let o=Oi.dot(Oi),a=Oi.dot(bs),l=Oi.dot(Ru),c=bs.dot(bs),h=bs.dot(Ru),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ms.x),l.addScaledVector(o,Ms.y),l.addScaledVector(a,Ms.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Du.setScalar(0),ku.setScalar(0),Uu.setScalar(0),Du.fromBufferAttribute(t,e),ku.fromBufferAttribute(t,i),Uu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Du,r.x),o.addScaledVector(ku,r.y),o.addScaledVector(Uu,r.z),o}static isFrontFacing(t,e,i,s){return Oi.subVectors(i,e),bs.subVectors(t,e),Oi.cross(bs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Oi.cross(bs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ho.subVectors(s,i),Go.subVectors(r,i),Iu.subVectors(t,i);let l=Ho.dot(Iu),c=Go.dot(Iu);if(l<=0&&c<=0)return e.copy(i);Pu.subVectors(t,s);let h=Ho.dot(Pu),u=Go.dot(Pu);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ho,o);Lu.subVectors(t,r);let f=Ho.dot(Lu),p=Go.dot(Lu);if(p>=0&&f<=p)return e.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Go,a);let x=h*p-f*u;if(x<=0&&u-h>=0&&f-p>=0)return rp.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(rp,a);let m=1/(x+g+d);return o=g*m,a=d*m,e.copy(i).addScaledVector(Ho,o).addScaledVector(Go,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},Rl={h:0,s:0,l:0};function Nu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=I2(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Nu(o,r,t+1/3),this.g=Nu(o,r,t),this.b=Nu(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=lm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=$o(t.r),this.g=$o(t.g),this.b=$o(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ye.workingToColorSpace(kn.copy(this),t),Math.round(ge(kn.r*255,0,255))*65536+Math.round(ge(kn.g*255,0,255))*256+Math.round(ge(kn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(kn.copy(this),e);let i=kn.r,s=kn.g,r=kn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=Je){ye.workingToColorSpace(kn.copy(this),t);let e=kn.r,i=kn.g,s=kn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(sr),this.setHSL(sr.h+t,sr.s+e,sr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(sr),t.getHSL(Rl);let i=yu(sr.h,Rl.h,e),s=yu(sr.s,Rl.s,e),r=yu(sr.l,Rl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Ht;Ht.NAMES=lm;var V2=0,Hi=class extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V2++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=Yr,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yr&&(i.blending=this.blending),this.side!==As&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Yl&&(i.blendSrc=this.blendSrc),this.blendDst!==Zl&&(i.blendDst=this.blendDst),this.blendEquation!==cr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},De=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var cn=new X,Il=new ce,H2=0,Qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ql,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Il.fromBufferAttribute(this,e),Il.applyMatrix3(t),this.setXY(e,Il.x,Il.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ns(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ze(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),i=ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),i=ze(i,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),i=ze(i,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ql&&(t.usage=this.usage),t}};var pc=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var mc=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var se=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},G2=0,wi=new de,Fu=new yn,Wo=new X,ui=new ii,nc=new ii,xn=new X,be=class n extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G2++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gf(t)?mc:pc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return Fu.lookAt(t),Fu.updateMatrix(),this.applyMatrix4(Fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wo).negate(),this.translate(Wo.x,Wo.y,Wo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];nc.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(ui.min,nc.min),ui.expandByPoint(xn),xn.addVectors(ui.max,nc.max),ui.expandByPoint(xn)):(ui.expandByPoint(nc.min),ui.expandByPoint(nc.max))}ui.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xn.fromBufferAttribute(a,c),l&&(Wo.fromBufferAttribute(t,c),xn.add(Wo)),s=Math.max(s,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new X,l[A]=new X;let c=new X,h=new X,u=new X,d=new ce,f=new ce,p=new ce,g=new X,x=new X;function m(A,T,S){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(C),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),a[A].add(g),a[T].add(g),a[S].add(g),l[A].add(x),l[T].add(x),l[S].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,T=_.length;A<T;++A){let S=_[A],C=S.start,R=S.count;for(let F=C,D=C+R;F<D;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new X,y=new X,v=new X,M=new X;function w(A){v.fromBufferAttribute(s,A),M.copy(v);let T=a[A];b.copy(T),b.sub(v.multiplyScalar(v.dot(T))).normalize(),y.crossVectors(M,T);let C=y.dot(l[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,C)}for(let A=0,T=_.length;A<T;++A){let S=_[A],C=S.start,R=S.count;for(let F=C,D=C+R;F<D;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,u=new X;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),g=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},op=new de,Wr=new na,Pl=new zi,ap=new X,Ll=new X,Dl=new X,kl=new X,Ou=new X,Ul=new X,cp=new X,Nl=new X,pe=class extends yn{constructor(t=new be,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ul.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ou.fromBufferAttribute(u,t),o?Ul.addScaledVector(Ou,h):Ul.addScaledVector(Ou.sub(e),h))}e.add(Ul)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(r),Wr.copy(t.ray).recast(t.near),!(Pl.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(Pl,ap)===null||Wr.origin.distanceToSquared(ap)>(t.far-t.near)**2))&&(op.copy(r).invert(),Wr.copy(t.ray).applyMatrix4(op),!(i.boundingBox!==null&&Wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let x=d[p],m=o[x.materialIndex],_=Math.max(x.start,f.start),b=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let y=_,v=b;y<v;y+=3){let M=a.getX(y),w=a.getX(y+1),A=a.getX(y+2);s=Fl(this,m,t,i,c,h,u,M,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let x=p,m=g;x<m;x+=3){let _=a.getX(x),b=a.getX(x+1),y=a.getX(x+2);s=Fl(this,o,t,i,c,h,u,_,b,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let x=d[p],m=o[x.materialIndex],_=Math.max(x.start,f.start),b=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let y=_,v=b;y<v;y+=3){let M=y,w=y+1,A=y+2;s=Fl(this,m,t,i,c,h,u,M,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let x=p,m=g;x<m;x+=3){let _=x,b=x+1,y=x+2;s=Fl(this,o,t,i,c,h,u,_,b,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function W2(n,t,e,i,s,r,o,a){let l;if(t.side===Cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===As,a),l===null)return null;Nl.copy(a),Nl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Nl);return c<e.near||c>e.far?null:{distance:c,point:Nl.clone(),object:n}}function Fl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ll),n.getVertexPosition(l,Dl),n.getVertexPosition(c,kl);let h=W2(n,t,e,i,Ll,Dl,kl,cp);if(h){let u=new X;Ss.getBarycoord(cp,Ll,Dl,kl,u),s&&(h.uv=Ss.getInterpolatedAttribute(s,a,l,c,u,new ce)),r&&(h.uv1=Ss.getInterpolatedAttribute(r,a,l,c,u,new ce)),o&&(h.normal=Ss.getInterpolatedAttribute(o,a,l,c,u,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new X,materialIndex:0};Ss.getNormal(Ll,Dl,kl,d.normal),h.face=d,h.barycoord=u}return h}var lr=class n extends be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function p(g,x,m,_,b,y,v,M,w,A,T){let S=y/w,C=v/A,R=y/2,F=v/2,D=M/2,U=w+1,N=A+1,Q=0,V=0,st=new X;for(let lt=0;lt<N;lt++){let ot=lt*C-F;for(let yt=0;yt<U;yt++){let St=yt*S-R;st[g]=St*_,st[x]=ot*b,st[m]=D,c.push(st.x,st.y,st.z),st[g]=0,st[x]=0,st[m]=M>0?1:-1,h.push(st.x,st.y,st.z),u.push(yt/w),u.push(1-lt/A),Q+=1}}for(let lt=0;lt<A;lt++)for(let ot=0;ot<w;ot++){let yt=d+ot+U*lt,St=d+ot+U*(lt+1),Y=d+(ot+1)+U*(lt+1),j=d+(ot+1)+U*lt;l.push(yt,St,j),l.push(St,Y,j),V+=6}a.addGroup(f,V,T),f+=V,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function no(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Un(n){let t={};for(let e=0;e<n.length;e++){let i=no(n[e]);for(let s in i)t[s]=i[s]}return t}function X2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function xf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var h0={clone:no,merge:Un},q2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q2,this.fragmentShader=Y2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=no(t.uniforms),this.uniformsGroups=X2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},gc=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rr=new X,lp=new ce,hp=new ce,dn=class extends gc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $l*2*Math.atan(Math.tan(xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rr.x,rr.y).multiplyScalar(-t/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rr.x,rr.y).multiplyScalar(-t/rr.z)}getViewSize(t,e){return this.getViewBounds(t,lp,hp),e.subVectors(hp,lp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xo=-90,qo=1,nh=class extends yn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Xo,qo,t,e);s.layers=this.layers,this.add(s);let r=new dn(Xo,qo,t,e);r.layers=this.layers,this.add(r);let o=new dn(Xo,qo,t,e);o.layers=this.layers,this.add(o);let a=new dn(Xo,qo,t,e);a.layers=this.layers,this.add(a);let l=new dn(Xo,qo,t,e);l.layers=this.layers,this.add(l);let c=new dn(Xo,qo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===uc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},xc=class extends qn{constructor(t=[],e=to,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ih=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new lr(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:no(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Ls});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===Ai&&(e.minFilter=An),new nh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ws=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z2={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,i),m=this._getHandJoint(c,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ws;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var yc=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rs=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},sh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ql,this.updateRanges=[],this.version=0,this.uuid=ar()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ar()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ar()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xn=new X,_c=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix4(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyNormalMatrix(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.transformDirection(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ns(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ze(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ns(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ns(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ns(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ns(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),i=ze(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),i=ze(i,this.array),s=ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),i=ze(i,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ra=class extends Hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yo,ic=new X,Zo=new X,jo=new X,Jo=new ce,sc=new ce,hm=new de,Ol=new X,rc=new X,Bl=new X,up=new ce,Bu=new ce,fp=new ce,vc=class extends yn{constructor(t=new ra){if(super(),this.isSprite=!0,this.type="Sprite",Yo===void 0){Yo=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sh(e,5);Yo.setIndex([0,1,2,0,2,3]),Yo.setAttribute("position",new _c(i,3,0,!1)),Yo.setAttribute("uv",new _c(i,2,3,!1))}this.geometry=Yo,this.material=t,this.center=new ce(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zo.setFromMatrixScale(this.matrixWorld),hm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),jo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zo.multiplyScalar(-jo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;zl(Ol.set(-.5,-.5,0),jo,o,Zo,s,r),zl(rc.set(.5,-.5,0),jo,o,Zo,s,r),zl(Bl.set(.5,.5,0),jo,o,Zo,s,r),up.set(0,0),Bu.set(1,0),fp.set(1,1);let a=t.ray.intersectTriangle(Ol,rc,Bl,!1,ic);if(a===null&&(zl(rc.set(-.5,.5,0),jo,o,Zo,s,r),Bu.set(0,1),a=t.ray.intersectTriangle(Ol,Bl,rc,!1,ic),a===null))return;let l=t.ray.origin.distanceTo(ic);l<t.near||l>t.far||e.push({distance:l,point:ic.clone(),uv:Ss.getInterpolation(ic,Ol,rc,Bl,up,Bu,fp,new ce),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function zl(n,t,e,i,s,r){Jo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(sc.x=r*Jo.x-s*Jo.y,sc.y=s*Jo.x+r*Jo.y):sc.copy(Jo),n.copy(t),n.x+=sc.x,n.y+=sc.y,n.applyMatrix4(hm)}var ss=class extends qn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=ni,h=ni,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bc=class extends Qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qo=new de,dp=new de,Vl=[],pp=new ii,j2=new de,oc=new pe,ac=new zi,Mc=class extends pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,j2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qo),pp.copy(t.boundingBox).applyMatrix4(Qo),this.boundingBox.union(pp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qo),ac.copy(t.boundingSphere).applyMatrix4(Qo),this.boundingSphere.union(ac)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(oc.geometry=this.geometry,oc.material=this.material,oc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ac.copy(this.boundingSphere),ac.applyMatrix4(i),t.ray.intersectsSphere(ac)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qo),dp.multiplyMatrices(i,Qo),oc.matrixWorld=dp,oc.raycast(t,Vl);for(let o=0,a=Vl.length;o<a;o++){let l=Vl[o];l.instanceId=r,l.object=this,e.push(l)}Vl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ss(new Float32Array(s*this.count),s,this.count,da,qi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zu=new X,J2=new X,Q2=new le,ei=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=zu.subVectors(i,e).cross(J2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(zu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Q2.getNormalMatrix(t),s=this.coplanarPoint(zu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xr=new zi,$2=new ce(.5,.5),Hl=new X,oa=class{constructor(t=new ei,e=new ei,i=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],x=r[10],m=r[11],_=r[12],b=r[13],y=r[14],v=r[15];if(s[0].setComponents(c-o,f-h,m-p,v-_).normalize(),s[1].setComponents(c+o,f+h,m+p,v+_).normalize(),s[2].setComponents(c+a,f+u,m+g,v+b).normalize(),s[3].setComponents(c-a,f-u,m-g,v-b).normalize(),i)s[4].setComponents(l,d,x,y).normalize(),s[5].setComponents(c-l,f-d,m-x,v-y).normalize();else if(s[4].setComponents(c-l,f-d,m-x,v-y).normalize(),e===Bi)s[5].setComponents(c+l,f+d,m+x,v+y).normalize();else if(e===uc)s[5].setComponents(l,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(t){Xr.center.set(0,0,0);let e=$2.distanceTo(t.center);return Xr.radius=.7071067811865476+e,Xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Hl.x=s.normal.x>0?t.max.x:t.min.x,Hl.y=s.normal.y>0?t.max.y:t.min.y,Hl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Jr=class extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mp=new de,Yu=new na,Gl=new zi,Wl=new X,hr=class extends yn{constructor(t=new be,e=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(s),Gl.radius+=r,t.ray.intersectsSphere(Gl)===!1)return;mp.copy(s).invert(),Yu.copy(t.ray).applyMatrix4(mp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,g=f;p<g;p++){let x=c.getX(p);Wl.fromBufferAttribute(u,x),gp(Wl,x,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,g=f;p<g;p++)Wl.fromBufferAttribute(u,p),gp(Wl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gp(n,t,e,i,s,r,o){let a=Yu.distanceSqToPoint(n);if(a<e){let l=new X;Yu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var En=class extends qn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sc=class extends qn{constructor(t,e,i=pr,s,r,o,a=ni,l=ni,c,h=Ko,u=1){if(h!==Ko&&h!==fa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ea(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wc=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Qr=class n extends be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,h=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tc=class n extends be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,g=[],x=i/2,m=0;_(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function _(){let y=new X,v=new X,M=0,w=(e-t)/i;for(let A=0;A<=r;A++){let T=[],S=A/r,C=S*(e-t)+t;for(let R=0;R<=s;R++){let F=R/s,D=F*l+a,U=Math.sin(D),N=Math.cos(D);v.x=C*U,v.y=-S*i+x,v.z=C*N,u.push(v.x,v.y,v.z),y.set(U,w,N).normalize(),d.push(y.x,y.y,y.z),f.push(F,1-S),T.push(p++)}g.push(T)}for(let A=0;A<s;A++)for(let T=0;T<r;T++){let S=g[T][A],C=g[T+1][A],R=g[T+1][A+1],F=g[T][A+1];(t>0||T!==0)&&(h.push(S,C,F),M+=3),(e>0||T!==r-1)&&(h.push(C,R,F),M+=3)}c.addGroup(m,M,0),m+=M}function b(y){let v=p,M=new ce,w=new X,A=0,T=y===!0?t:e,S=y===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,x*S,0),d.push(0,S,0),f.push(.5,.5),p++;let C=p;for(let R=0;R<=s;R++){let D=R/s*l+a,U=Math.cos(D),N=Math.sin(D);w.x=T*N,w.y=x*S,w.z=T*U,u.push(w.x,w.y,w.z),d.push(0,S,0),M.x=U*.5+.5,M.y=N*.5*S+.5,f.push(M.x,M.y),p++}for(let R=0;R<s;R++){let F=v+R,D=C+R;y===!0?h.push(D,D+1,F):h.push(D+1,D,F),A+=3}c.addGroup(m,A,y===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rh=class n extends be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new X,y=new X,v=new X;for(let M=0;M<e.length;M+=3)f(e[M+0],b),f(e[M+1],y),f(e[M+2],v),l(b,y,v,_)}function l(_,b,y,v){let M=v+1,w=[];for(let A=0;A<=M;A++){w[A]=[];let T=_.clone().lerp(y,A/M),S=b.clone().lerp(y,A/M),C=M-A;for(let R=0;R<=C;R++)R===0&&A===M?w[A][R]=T:w[A][R]=T.clone().lerp(S,R/C)}for(let A=0;A<M;A++)for(let T=0;T<2*(M-A)-1;T++){let S=Math.floor(T/2);T%2===0?(d(w[A][S+1]),d(w[A+1][S]),d(w[A][S])):(d(w[A][S+1]),d(w[A+1][S+1]),d(w[A+1][S]))}}function c(_){let b=new X;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let _=new X;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=x(_)/2/Math.PI+.5,v=m(_)/Math.PI+.5;o.push(y,1-v)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let b=o[_+0],y=o[_+2],v=o[_+4],M=Math.max(b,y,v),w=Math.min(b,y,v);M>.9&&w<.1&&(b<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),v<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,b){let y=_*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function p(){let _=new X,b=new X,y=new X,v=new X,M=new ce,w=new ce,A=new ce;for(let T=0,S=0;T<r.length;T+=9,S+=6){_.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),M.set(o[S+0],o[S+1]),w.set(o[S+2],o[S+3]),A.set(o[S+4],o[S+5]),v.copy(_).add(b).add(y).divideScalar(3);let C=x(v);g(M,S+0,_,C),g(w,S+2,b,C),g(A,S+4,y,C)}}function g(_,b,y,v){v<0&&_.x===1&&(o[b]=_.x-1),y.x===0&&y.z===0&&(o[b]=v/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ur=class n extends rh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ln=class n extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],g=[],x=[];for(let m=0;m<h;m++){let _=m*d-o;for(let b=0;b<c;b++){let y=b*u-r;p.push(y,-_,0),g.push(0,0,1),x.push(b/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let b=_+c*m,y=_+c*(m+1),v=_+1+c*(m+1),M=_+1+c*m;f.push(b,y,M),f.push(y,v,M)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Gi=class n extends be{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new X,p=new ce;for(let g=0;g<=s;g++){for(let x=0;x<=i;x++){let m=r+x/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let g=0;g<s;g++){let x=g*(i+1);for(let m=0;m<i;m++){let _=m+x,b=_,y=_+i+1,v=_+i+2,M=_+1;a.push(b,y,M),a.push(y,v,M)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var $r=class n extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new X,d=new X,f=[],p=[],g=[],x=[];for(let m=0;m<=i;m++){let _=[],b=m/i,y=0;m===0&&o===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let v=0;v<=e;v++){let M=v/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+b*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),x.push(M+y,1-b),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let b=h[m][_+1],y=h[m][_],v=h[m+1][_],M=h[m+1][_+1];(m!==0||o>0)&&f.push(b,y,M),(m!==i-1||l<Math.PI)&&f.push(y,v,M)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ac=class n extends be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new X,u=new X,d=new X;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){let g=p/s*r,x=f/i*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){let g=(s+1)*f+p-1,x=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,_=(s+1)*f+p;o.push(g,x,_),o.push(x,m,_)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ec=class extends Hi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ht(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var si=class extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=df,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var aa=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oh=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function K2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Kr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ah=class extends Kr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gu,endingEnd:Gu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wu:r=t,a=2*e-i;break;case Xu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wu:o=t,l=2*i-e;break;case Xu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),g=p*p,x=g*p,m=-d*x+2*d*g-d*p,_=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*p+1,b=(-1-f)*x+(1.5+f)*g+.5*p,y=f*x-f*g;for(let v=0;v!==a;++v)r[v]=m*o[h+v]+_*o[c+v]+b*o[l+v]+y*o[u+v];return r}},ch=class extends Kr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},lh=class extends Kr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xl(e,this.TimeBufferType),this.values=Xl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xl(t.times,Array),values:Xl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ah(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case lc:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case ql:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lc;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return ql}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&K2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ql,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let g=e[u+p];if(g!==e[d+p]||g!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Jl;var fr=class extends fi{constructor(t,e,i){super(t,e,i)}};fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=lc;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};hh.prototype.ValueTypeName="color";var uh=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};uh.prototype.ValueTypeName="number";var fh=class extends Kr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Cs.slerpFlat(r,0,o,c-a,o,c,l);return r}},Cc=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new fh(this.times,this.values,this.getValueSize(),t)}};Cc.prototype.ValueTypeName="quaternion";Cc.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends fi{constructor(t,e,i){super(t,e,i)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=lc;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};dh.prototype.ValueTypeName="vector";var ph=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},um=new ph,mh=class{constructor(t){this.manager=t!==void 0?t:um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};mh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=class extends yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Is=class extends ca{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Vu=new de,xp=new X,yp=new X,gh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oa,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;xp.setFromMatrixPosition(t.matrixWorld),e.position.copy(xp),yp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yp),e.updateMatrixWorld(),Vu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _p=new de,cc=new X,Hu=new X,Zu=class extends gh{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),cc.setFromMatrixPosition(t.matrixWorld),i.position.copy(cc),Hu.copy(i.position),Hu.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Hu),i.updateMatrixWorld(),s.makeTranslation(-cc.x,-cc.y,-cc.z),_p.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_p,i.coordinateSystem,i.reversedDepth)}},la=class extends ca{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ps=class extends gc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ju=class extends gh{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new ju}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xh=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var yf="\\[\\]\\.:\\/",tx=new RegExp("["+yf+"]","g"),_f="[^"+yf+"]",ex="[^"+yf.replace("\\.","")+"]",nx=/((?:WC+[\/:])*)/.source.replace("WC",_f),ix=/(WCOD+)?/.source.replace("WCOD",ex),sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_f),rx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_f),ox=new RegExp("^"+nx+ix+sx+rx+"$"),ax=["material","materials","bones","map"],Ju=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(t){let e=ox.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ax.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Ju;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M4=new Float32Array(1);var vp=new de,Rc=class{constructor(t,e,i=0,s=1/0){this.ray=new na(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vp),this}intersectObject(t,e=!0,i=[]){return Qu(t,this,i,e),i.sort(bp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Qu(t[s],this,i,e);return i.sort(bp),i}};function bp(n,t){return n.distance-t.distance}function Qu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Qu(r[o],t,e,!0)}}function vf(n,t,e,i){let s=cx(i);switch(e){case hf:return n*t;case da:return n*t/s.components*s.byteLength;case Lh:return n*t/s.components*s.byteLength;case ff:return n*t*2/s.components*s.byteLength;case Dh:return n*t*2/s.components*s.byteLength;case uf:return n*t*3/s.components*s.byteLength;case Ei:return n*t*4/s.components*s.byteLength;case kh:return n*t*4/s.components*s.byteLength;case Dc:case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uc:case Nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nh:case Oh:return Math.max(n,16)*Math.max(t,8)/4;case Uh:case Fh:return Math.max(n,8)*Math.max(t,8)/2;case Bh:case zh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case qh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case jh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case $h:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case t0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case e0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case n0:case i0:case s0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case r0:case o0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case a0:case c0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cx(n){switch(n){case Xi:case of:return{byteLength:1,components:1};case ha:case af:case mr:return{byteLength:2,components:1};case Ih:case Ph:return{byteLength:2,components:4};case pr:case Rh:case qi:return{byteLength:4,components:1};case cf:case lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Um(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function hx(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],g=u[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let g=u[f];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,px=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_x=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,wx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Tx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ix=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,kx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ux=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Nx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$x=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ty=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ny=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,iy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ry=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ay=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ly=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,uy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,vy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,by=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,My=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ty=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ey=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ly=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ky=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Oy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,By=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ky=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,t3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i3=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,s3=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,r3=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,o3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,a3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,c3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,l3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u3=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d3=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,x3=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,y3=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,v3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M3=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,S3=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,w3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,T3=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A3=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C3=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,R3=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I3=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,P3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,L3=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k3=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,U3=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N3=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,B3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,H3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,G3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,fe={alphahash_fragment:ux,alphahash_pars_fragment:fx,alphamap_fragment:dx,alphamap_pars_fragment:px,alphatest_fragment:mx,alphatest_pars_fragment:gx,aomap_fragment:xx,aomap_pars_fragment:yx,batching_pars_vertex:_x,batching_vertex:vx,begin_vertex:bx,beginnormal_vertex:Mx,bsdfs:Sx,iridescence_fragment:wx,bumpmap_pars_fragment:Tx,clipping_planes_fragment:Ax,clipping_planes_pars_fragment:Ex,clipping_planes_pars_vertex:Cx,clipping_planes_vertex:Rx,color_fragment:Ix,color_pars_fragment:Px,color_pars_vertex:Lx,color_vertex:Dx,common:kx,cube_uv_reflection_fragment:Ux,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Fx,displacementmap_vertex:Ox,emissivemap_fragment:Bx,emissivemap_pars_fragment:zx,colorspace_fragment:Vx,colorspace_pars_fragment:Hx,envmap_fragment:Gx,envmap_common_pars_fragment:Wx,envmap_pars_fragment:Xx,envmap_pars_vertex:qx,envmap_physical_pars_fragment:iy,envmap_vertex:Yx,fog_vertex:Zx,fog_pars_vertex:jx,fog_fragment:Jx,fog_pars_fragment:Qx,gradientmap_pars_fragment:$x,lightmap_pars_fragment:Kx,lights_lambert_fragment:ty,lights_lambert_pars_fragment:ey,lights_pars_begin:ny,lights_toon_fragment:sy,lights_toon_pars_fragment:ry,lights_phong_fragment:oy,lights_phong_pars_fragment:ay,lights_physical_fragment:cy,lights_physical_pars_fragment:ly,lights_fragment_begin:hy,lights_fragment_maps:uy,lights_fragment_end:fy,logdepthbuf_fragment:dy,logdepthbuf_pars_fragment:py,logdepthbuf_pars_vertex:my,logdepthbuf_vertex:gy,map_fragment:xy,map_pars_fragment:yy,map_particle_fragment:_y,map_particle_pars_fragment:vy,metalnessmap_fragment:by,metalnessmap_pars_fragment:My,morphinstance_vertex:Sy,morphcolor_vertex:wy,morphnormal_vertex:Ty,morphtarget_pars_vertex:Ay,morphtarget_vertex:Ey,normal_fragment_begin:Cy,normal_fragment_maps:Ry,normal_pars_fragment:Iy,normal_pars_vertex:Py,normal_vertex:Ly,normalmap_pars_fragment:Dy,clearcoat_normal_fragment_begin:ky,clearcoat_normal_fragment_maps:Uy,clearcoat_pars_fragment:Ny,iridescence_pars_fragment:Fy,opaque_fragment:Oy,packing:By,premultiplied_alpha_fragment:zy,project_vertex:Vy,dithering_fragment:Hy,dithering_pars_fragment:Gy,roughnessmap_fragment:Wy,roughnessmap_pars_fragment:Xy,shadowmap_pars_fragment:qy,shadowmap_pars_vertex:Yy,shadowmap_vertex:Zy,shadowmask_pars_fragment:jy,skinbase_vertex:Jy,skinning_pars_vertex:Qy,skinning_vertex:$y,skinnormal_vertex:Ky,specularmap_fragment:t3,specularmap_pars_fragment:e3,tonemapping_fragment:n3,tonemapping_pars_fragment:i3,transmission_fragment:s3,transmission_pars_fragment:r3,uv_pars_fragment:o3,uv_pars_vertex:a3,uv_vertex:c3,worldpos_vertex:l3,background_vert:h3,background_frag:u3,backgroundCube_vert:f3,backgroundCube_frag:d3,cube_vert:p3,cube_frag:m3,depth_vert:g3,depth_frag:x3,distanceRGBA_vert:y3,distanceRGBA_frag:_3,equirect_vert:v3,equirect_frag:b3,linedashed_vert:M3,linedashed_frag:S3,meshbasic_vert:w3,meshbasic_frag:T3,meshlambert_vert:A3,meshlambert_frag:E3,meshmatcap_vert:C3,meshmatcap_frag:R3,meshnormal_vert:I3,meshnormal_frag:P3,meshphong_vert:L3,meshphong_frag:D3,meshphysical_vert:k3,meshphysical_frag:U3,meshtoon_vert:N3,meshtoon_frag:F3,points_vert:O3,points_frag:B3,shadow_vert:z3,shadow_frag:V3,sprite_vert:H3,sprite_frag:G3},Ut={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},os={basic:{uniforms:Un([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Un([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Un([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Un([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Un([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Un([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Un([Ut.points,Ut.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Un([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Un([Ut.common,Ut.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Un([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Un([Ut.sprite,Ut.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:Un([Ut.common,Ut.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:Un([Ut.lights,Ut.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};os.physical={uniforms:Un([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var u0={r:0,b:0,g:0},io=new Vi,W3=new de;function X3(n,t,e,i,s,r,o){let a=new Ht(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function g(b){let y=!1,v=p(b);v===null?m(a,l):v&&v.isColor&&(m(v,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(b,y){let v=p(y);v&&(v.isCubeTexture||v.mapping===Pc)?(h===void 0&&(h=new pe(new lr(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:no(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),io.copy(y.backgroundRotation),io.x*=-1,io.y*=-1,io.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(io.y*=-1,io.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W3.makeRotationFromEuler(io)),h.material.toneMapped=ye.getTransfer(v.colorSpace)!==Le,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new pe(new ln(2,2),new _n({name:"BackgroundMaterial",uniforms:no(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ye.getTransfer(v.colorSpace)!==Le,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,y){b.getRGB(u0,xf(n)),i.buffers.color.setClear(u0.r,u0.g,u0.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:g,addToRenderList:x,dispose:_}}function q3(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(S,C,R,F,D){let U=!1,N=u(F,R,C);r!==N&&(r=N,c(r.object)),U=f(S,F,R,D),U&&p(S,F,R,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(S,C,R,F),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,C,R){let F=R.wireframe===!0,D=i[S.id];D===void 0&&(D={},i[S.id]=D);let U=D[C.id];U===void 0&&(U={},D[C.id]=U);let N=U[F];return N===void 0&&(N=d(l()),U[F]=N),N}function d(S){let C=[],R=[],F=[];for(let D=0;D<e;D++)C[D]=0,R[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:F,object:S,attributes:{},index:null}}function f(S,C,R,F){let D=r.attributes,U=C.attributes,N=0,Q=R.getAttributes();for(let V in Q)if(Q[V].location>=0){let lt=D[V],ot=U[V];if(ot===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor)),lt===void 0||lt.attribute!==ot||ot&&lt.data!==ot.data)return!0;N++}return r.attributesNum!==N||r.index!==F}function p(S,C,R,F){let D={},U=C.attributes,N=0,Q=R.getAttributes();for(let V in Q)if(Q[V].location>=0){let lt=U[V];lt===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor));let ot={};ot.attribute=lt,lt&&lt.data&&(ot.data=lt.data),D[V]=ot,N++}r.attributes=D,r.attributesNum=N,r.index=F}function g(){let S=r.newAttributes;for(let C=0,R=S.length;C<R;C++)S[C]=0}function x(S){m(S,0)}function m(S,C){let R=r.newAttributes,F=r.enabledAttributes,D=r.attributeDivisors;R[S]=1,F[S]===0&&(n.enableVertexAttribArray(S),F[S]=1),D[S]!==C&&(n.vertexAttribDivisor(S,C),D[S]=C)}function _(){let S=r.newAttributes,C=r.enabledAttributes;for(let R=0,F=C.length;R<F;R++)C[R]!==S[R]&&(n.disableVertexAttribArray(R),C[R]=0)}function b(S,C,R,F,D,U,N){N===!0?n.vertexAttribIPointer(S,C,R,D,U):n.vertexAttribPointer(S,C,R,F,D,U)}function y(S,C,R,F){g();let D=F.attributes,U=R.getAttributes(),N=C.defaultAttributeValues;for(let Q in U){let V=U[Q];if(V.location>=0){let st=D[Q];if(st===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(st=S.instanceColor)),st!==void 0){let lt=st.normalized,ot=st.itemSize,yt=t.get(st);if(yt===void 0)continue;let St=yt.buffer,Y=yt.type,j=yt.bytesPerElement,z=Y===n.INT||Y===n.UNSIGNED_INT||st.gpuType===Rh;if(st.isInterleavedBufferAttribute){let B=st.data,it=B.stride,dt=st.offset;if(B.isInstancedInterleavedBuffer){for(let ct=0;ct<V.locationSize;ct++)m(V.location+ct,B.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ct=0;ct<V.locationSize;ct++)x(V.location+ct);n.bindBuffer(n.ARRAY_BUFFER,St);for(let ct=0;ct<V.locationSize;ct++)b(V.location+ct,ot/V.locationSize,Y,lt,it*j,(dt+ot/V.locationSize*ct)*j,z)}else{if(st.isInstancedBufferAttribute){for(let B=0;B<V.locationSize;B++)m(V.location+B,st.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let B=0;B<V.locationSize;B++)x(V.location+B);n.bindBuffer(n.ARRAY_BUFFER,St);for(let B=0;B<V.locationSize;B++)b(V.location+B,ot/V.locationSize,Y,lt,ot*j,ot/V.locationSize*B*j,z)}}else if(N!==void 0){let lt=N[Q];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(V.location,lt);break;case 3:n.vertexAttrib3fv(V.location,lt);break;case 4:n.vertexAttrib4fv(V.location,lt);break;default:n.vertexAttrib1fv(V.location,lt)}}}}_()}function v(){A();for(let S in i){let C=i[S];for(let R in C){let F=C[R];for(let D in F)h(F[D].object),delete F[D];delete C[R]}delete i[S]}}function M(S){if(i[S.id]===void 0)return;let C=i[S.id];for(let R in C){let F=C[R];for(let D in F)h(F[D].object),delete F[D];delete C[R]}delete i[S.id]}function w(S){for(let C in i){let R=i[C];if(R[S.id]===void 0)continue;let F=R[S.id];for(let D in F)h(F[D].object),delete F[D];delete R[S.id]}}function A(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function Y3(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g]*d[g];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Z3(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Ei&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Xi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==qi&&!A)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=p>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:v,maxSamples:M}}function j3(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ei,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let _=r?0:i,b=_*4,y=m.clippingState||null;l.value=y,y=h(p,d,b,f);for(let v=0;v!==b;++v)y[v]=e[v];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,p!==!0||x===null){let m=f+g*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<m)&&(x=new Float32Array(m));for(let b=0,y=f;b!==g;++b,y+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function J3(n){let t=new WeakMap;function e(o,a){return a===Ah?o.mapping=to:a===Eh&&(o.mapping=eo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ah||a===Eh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ih(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ma=4,fm=[.125,.215,.35,.446,.526,.582],oo=20,bf=new Ps,dm=new Ht,Mf=null,Sf=0,wf=0,Tf=!1,ro=(1+Math.sqrt(5))/2,pa=1/ro,pm=[new X(-ro,pa,0),new X(ro,pa,0),new X(-pa,0,ro),new X(pa,0,ro),new X(0,ro,-pa),new X(0,ro,pa),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Q3=new X,p0=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Q3}=r;Mf=this._renderer.getRenderTarget(),Sf=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),Tf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mf,Sf,wf),this._renderer.xr.enabled=Tf,t.scissorTest=!1,f0(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===to||t.mapping===eo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mf=this._renderer.getRenderTarget(),Sf=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),Tf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:mr,format:Ei,colorSpace:jr,depthBuffer:!1},s=mm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mm(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$3(r)),this._blurMaterial=K3(r,t,e)}return s}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,bf)}_sceneToCubeUV(t,e,i,s,r){let l=new dn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(dm),u.toneMapping=Ds,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new De({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),x=new pe(new lr,g),m=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,m=!0):(g.color.copy(dm),m=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let v=this._cubeSize;f0(s,y*v,b>2?v:0,v,v),u.setRenderTarget(s),m&&u.render(x,l),u.render(t,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===to||t.mapping===eo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;f0(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,bf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=pm[(s-r-1)%pm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new pe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*oo-1),g=r/p,x=isFinite(r)?1+Math.floor(h*g):oo;x>oo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${oo}`);let m=[],_=0;for(let w=0;w<oo;++w){let A=w/g,T=Math.exp(-A*A/2);m.push(T),w===0?_+=T:w<x&&(_+=2*T)}for(let w=0;w<m.length;w++)m[w]=m[w]/_;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-i;let y=this._sizeLods[s],v=3*y*(s>b-ma?s-b+ma:0),M=4*(this._cubeSize-y);f0(e,v,M,3*y,2*y),l.setRenderTarget(e),l.render(u,bf)}};function $3(n){let t=[],e=[],i=[],s=n,r=n-ma+1+fm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ma?l=fm[o-n+ma-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,g=3,x=2,m=1,_=new Float32Array(g*p*f),b=new Float32Array(x*p*f),y=new Float32Array(m*p*f);for(let M=0;M<f;M++){let w=M%3*2/3-1,A=M>2?0:-1,T=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];_.set(T,g*p*M),b.set(d,x*p*M);let S=[M,M,M,M,M,M];y.set(S,m*p*M)}let v=new be;v.setAttribute("position",new Qe(_,g)),v.setAttribute("uv",new Qe(b,x)),v.setAttribute("faceIndex",new Qe(y,m)),t.push(v),s>ma&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function mm(n,t,e){let i=new Ti(n,t,e);return i.texture.mapping=Pc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function f0(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function K3(n,t,e){let i=new Float32Array(oo),s=new X(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:oo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function gm(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function xm(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function Uf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function t_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ah||l===Eh,h=l===to||l===eo;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new p0(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new p0(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function e_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ta("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function n_(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,g=0;if(f!==null){let _=f.array;g=f.version;for(let b=0,y=_.length;b<y;b+=3){let v=_[b+0],M=_[b+1],w=_[b+2];d.push(v,M,M,w,w,v)}}else if(p!==void 0){let _=p.array;g=p.version;for(let b=0,y=_.length/3-1;b<y;b+=3){let v=b+0,M=b+1,w=b+2;d.push(v,M,M,w,w,v)}}else return;let x=new(gf(d)?mc:pc)(d,1);x.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function i_(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*o,p),e.update(f,i,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];e.update(x,i,1)}function u(d,f,p,g){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,g,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*g[_];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function s_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function r_(n,t,e){let i=new WeakMap,s=new xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let T=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),g===!0&&(b=3);let y=a.attributes.position.count*b,v=1;y>t.maxTextureSize&&(v=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*v*4*u),w=new dc(M,y,v,u);w.type=qi,w.needsUpdate=!0;let A=b*4;for(let S=0;S<u;S++){let C=x[S],R=m[S],F=_[S],D=y*v*4*S;for(let U=0;U<C.count;U++){let N=U*A;f===!0&&(s.fromBufferAttribute(C,U),M[D+N+0]=s.x,M[D+N+1]=s.y,M[D+N+2]=s.z,M[D+N+3]=0),p===!0&&(s.fromBufferAttribute(R,U),M[D+N+4]=s.x,M[D+N+5]=s.y,M[D+N+6]=s.z,M[D+N+7]=0),g===!0&&(s.fromBufferAttribute(F,U),M[D+N+8]=s.x,M[D+N+9]=s.y,M[D+N+10]=s.z,M[D+N+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new ce(y,v)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function o_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Nm=new qn,ym=new Sc(1,1),Fm=new dc,Om=new eh,Bm=new xc,_m=[],vm=[],bm=new Float32Array(16),Mm=new Float32Array(9),Sm=new Float32Array(4);function ya(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=_m[s];if(r===void 0&&(r=new Float32Array(s),_m[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function pn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function m0(n,t){let e=vm[t];e===void 0&&(e=new Int32Array(t),vm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function a_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2fv(this.addr,t),mn(e,t)}}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;n.uniform3fv(this.addr,t),mn(e,t)}}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4fv(this.addr,t),mn(e,t)}}function u_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;Sm.set(i),n.uniformMatrix2fv(this.addr,!1,Sm),mn(e,i)}}function f_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;Mm.set(i),n.uniformMatrix3fv(this.addr,!1,Mm),mn(e,i)}}function d_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;bm.set(i),n.uniformMatrix4fv(this.addr,!1,bm),mn(e,i)}}function p_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2iv(this.addr,t),mn(e,t)}}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3iv(this.addr,t),mn(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4iv(this.addr,t),mn(e,t)}}function y_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2uiv(this.addr,t),mn(e,t)}}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3uiv(this.addr,t),mn(e,t)}}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4uiv(this.addr,t),mn(e,t)}}function M_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ym.compareFunction=pf,r=ym):r=Nm,e.setTexture2D(t||r,s)}function S_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Om,s)}function w_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Bm,s)}function T_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Fm,s)}function A_(n){switch(n){case 5126:return a_;case 35664:return c_;case 35665:return l_;case 35666:return h_;case 35674:return u_;case 35675:return f_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return y_;case 36294:return __;case 36295:return v_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}function E_(n,t){n.uniform1fv(this.addr,t)}function C_(n,t){let e=ya(t,this.size,2);n.uniform2fv(this.addr,e)}function R_(n,t){let e=ya(t,this.size,3);n.uniform3fv(this.addr,e)}function I_(n,t){let e=ya(t,this.size,4);n.uniform4fv(this.addr,e)}function P_(n,t){let e=ya(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function L_(n,t){let e=ya(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function D_(n,t){let e=ya(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function k_(n,t){n.uniform1iv(this.addr,t)}function U_(n,t){n.uniform2iv(this.addr,t)}function N_(n,t){n.uniform3iv(this.addr,t)}function F_(n,t){n.uniform4iv(this.addr,t)}function O_(n,t){n.uniform1uiv(this.addr,t)}function B_(n,t){n.uniform2uiv(this.addr,t)}function z_(n,t){n.uniform3uiv(this.addr,t)}function V_(n,t){n.uniform4uiv(this.addr,t)}function H_(n,t,e){let i=this.cache,s=t.length,r=m0(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nm,r[o])}function G_(n,t,e){let i=this.cache,s=t.length,r=m0(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Om,r[o])}function W_(n,t,e){let i=this.cache,s=t.length,r=m0(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bm,r[o])}function X_(n,t,e){let i=this.cache,s=t.length,r=m0(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fm,r[o])}function q_(n){switch(n){case 5126:return E_;case 35664:return C_;case 35665:return R_;case 35666:return I_;case 35674:return P_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return k_;case 35667:case 35671:return U_;case 35668:case 35672:return N_;case 35669:case 35673:return F_;case 5125:return O_;case 36294:return B_;case 36295:return z_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}var Ef=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=A_(e.type)}},Cf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q_(e.type)}},Rf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Af=/(\w+)(\])?(\[|\.)?/g;function wm(n,t){n.seq.push(t),n.map[t.id]=t}function Y_(n,t,e){let i=n.name,s=i.length;for(Af.lastIndex=0;;){let r=Af.exec(i),o=Af.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wm(e,c===void 0?new Ef(a,n,t):new Cf(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Rf(a),wm(e,u)),e=u}}}var ga=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Y_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Tm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Z_=37297,j_=0;function J_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Am=new le;function Q_(n){ye._getMatrix(Am,ye.workingColorSpace,n);let t=`mat3( ${Am.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case hc:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Em(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+J_(n.getShaderSource(t),a)}else return r}function $_(n,t){let e=Q_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function K_(n,t){let e;switch(t){case Wp:e="Linear";break;case Xp:e="Reinhard";break;case qp:e="Cineon";break;case Yp:e="ACESFilmic";break;case jp:e="AgX";break;case Jp:e="Neutral";break;case Zp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var d0=new X;function tv(){ye.getLuminanceCoefficients(d0);let n=d0.x.toFixed(4),t=d0.y.toFixed(4),e=d0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oc).join(`
`)}function nv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function iv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Oc(n){return n!==""}function Cm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(n){return n.replace(sv,ov)}var rv=new Map;function ov(n,t){let e=fe[t];if(e===void 0){let i=rv.get(t);if(i!==void 0)e=fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return If(e)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Im(n){return n.replace(av,cv)}function cv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function lv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ku?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===yh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===rs&&(t="SHADOWMAP_TYPE_VSM"),t}function hv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case to:case eo:t="ENVMAP_TYPE_CUBE";break;case Pc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function uv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===eo&&(t="ENVMAP_MODE_REFRACTION"),t}function fv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case nf:t="ENVMAP_BLENDING_MULTIPLY";break;case Hp:t="ENVMAP_BLENDING_MIX";break;case Gp:t="ENVMAP_BLENDING_ADD";break}return t}function dv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function pv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=lv(e),c=hv(e),h=uv(e),u=fv(e),d=dv(e),f=ev(e),p=nv(r),g=s.createProgram(),x,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Oc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Oc).join(`
`),m.length>0&&(m+=`
`)):(x=[Pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oc).join(`
`),m=[Pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ds?"#define TONE_MAPPING":"",e.toneMapping!==Ds?fe.tonemapping_pars_fragment:"",e.toneMapping!==Ds?K_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,$_("linearToOutputTexel",e.outputColorSpace),tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oc).join(`
`)),o=If(o),o=Cm(o,e),o=Rm(o,e),a=If(a),a=Cm(a,e),a=Rm(a,e),o=Im(o),a=Im(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=_+x+o,y=_+m+a,v=Tm(s,s.VERTEX_SHADER,b),M=Tm(s,s.FRAGMENT_SHADER,y);s.attachShader(g,v),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(C){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(M)||"",U=R.trim(),N=F.trim(),Q=D.trim(),V=!0,st=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,M);else{let lt=Em(s,v,"vertex"),ot=Em(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+lt+`
`+ot)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||Q==="")&&(st=!1);st&&(C.diagnostics={runnable:V,programLog:U,vertexShader:{log:N,prefix:x},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(v),s.deleteShader(M),A=new ga(s,g),T=iv(s,g)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Z_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=M,this}var mv=0,Pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Lf(t),e.set(t,i)),i}},Lf=class{constructor(t){this.id=mv++,this.code=t,this.usedTimes=0}};function gv(n,t,e,i,s,r,o){let a=new ia,l=new Pf,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return c.add(T),T===0?"uv":`uv${T}`}function x(T,S,C,R,F){let D=R.fog,U=F.geometry,N=T.isMeshStandardMaterial?R.environment:null,Q=(T.isMeshStandardMaterial?e:t).get(T.envMap||N),V=Q&&Q.mapping===Pc?Q.image.height:null,st=p[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let lt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ot=lt!==void 0?lt.length:0,yt=0;U.morphAttributes.position!==void 0&&(yt=1),U.morphAttributes.normal!==void 0&&(yt=2),U.morphAttributes.color!==void 0&&(yt=3);let St,Y,j,z;if(st){let Ee=os[st];St=Ee.vertexShader,Y=Ee.fragmentShader}else St=T.vertexShader,Y=T.fragmentShader,l.update(T),j=l.getVertexShaderID(T),z=l.getFragmentShaderID(T);let B=n.getRenderTarget(),it=n.state.buffers.depth.getReversed(),dt=F.isInstancedMesh===!0,ct=F.isBatchedMesh===!0,Lt=!!T.map,kt=!!T.matcap,P=!!Q,bt=!!T.aoMap,mt=!!T.lightMap,ut=!!T.bumpMap,pt=!!T.normalMap,Qt=!!T.displacementMap,Et=!!T.emissiveMap,Xt=!!T.metalnessMap,Se=!!T.roughnessMap,Fe=T.anisotropy>0,I=T.clearcoat>0,E=T.dispersion>0,O=T.iridescence>0,Z=T.sheen>0,nt=T.transmission>0,tt=Fe&&!!T.anisotropyMap,Dt=I&&!!T.clearcoatMap,gt=I&&!!T.clearcoatNormalMap,Nt=I&&!!T.clearcoatRoughnessMap,zt=O&&!!T.iridescenceMap,vt=O&&!!T.iridescenceThicknessMap,Rt=Z&&!!T.sheenColorMap,te=Z&&!!T.sheenRoughnessMap,Zt=!!T.specularMap,It=!!T.specularColorMap,Bt=!!T.specularIntensityMap,W=nt&&!!T.transmissionMap,At=nt&&!!T.thicknessMap,Pt=!!T.gradientMap,qt=!!T.alphaMap,wt=T.alphaTest>0,xt=!!T.alphaHash,Jt=!!T.extensions,ue=Ds;T.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ue=n.toneMapping);let We={shaderID:st,shaderType:T.type,shaderName:T.name,vertexShader:St,fragmentShader:Y,defines:T.defines,customVertexShaderID:j,customFragmentShaderID:z,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:ct,batchingColor:ct&&F._colorsTexture!==null,instancing:dt,instancingColor:dt&&F.instanceColor!==null,instancingMorph:dt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:B===null?n.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:jr,alphaToCoverage:!!T.alphaToCoverage,map:Lt,matcap:kt,envMap:P,envMapMode:P&&Q.mapping,envMapCubeUVHeight:V,aoMap:bt,lightMap:mt,bumpMap:ut,normalMap:pt,displacementMap:d&&Qt,emissiveMap:Et,normalMapObjectSpace:pt&&T.normalMapType===Kp,normalMapTangentSpace:pt&&T.normalMapType===df,metalnessMap:Xt,roughnessMap:Se,anisotropy:Fe,anisotropyMap:tt,clearcoat:I,clearcoatMap:Dt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Nt,dispersion:E,iridescence:O,iridescenceMap:zt,iridescenceThicknessMap:vt,sheen:Z,sheenColorMap:Rt,sheenRoughnessMap:te,specularMap:Zt,specularColorMap:It,specularIntensityMap:Bt,transmission:nt,transmissionMap:W,thicknessMap:At,gradientMap:Pt,opaque:T.transparent===!1&&T.blending===Yr&&T.alphaToCoverage===!1,alphaMap:qt,alphaTest:wt,alphaHash:xt,combine:T.combine,mapUv:Lt&&g(T.map.channel),aoMapUv:bt&&g(T.aoMap.channel),lightMapUv:mt&&g(T.lightMap.channel),bumpMapUv:ut&&g(T.bumpMap.channel),normalMapUv:pt&&g(T.normalMap.channel),displacementMapUv:Qt&&g(T.displacementMap.channel),emissiveMapUv:Et&&g(T.emissiveMap.channel),metalnessMapUv:Xt&&g(T.metalnessMap.channel),roughnessMapUv:Se&&g(T.roughnessMap.channel),anisotropyMapUv:tt&&g(T.anisotropyMap.channel),clearcoatMapUv:Dt&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:gt&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:te&&g(T.sheenRoughnessMap.channel),specularMapUv:Zt&&g(T.specularMap.channel),specularColorMapUv:It&&g(T.specularColorMap.channel),specularIntensityMapUv:Bt&&g(T.specularIntensityMap.channel),transmissionMapUv:W&&g(T.transmissionMap.channel),thicknessMapUv:At&&g(T.thicknessMap.channel),alphaMapUv:qt&&g(T.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pt||Fe),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(Lt||qt),fog:!!D,useFog:T.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:it,skinning:F.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:yt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:Lt&&T.map.isVideoTexture===!0&&ye.getTransfer(T.map.colorSpace)===Le,decodeVideoTextureEmissive:Et&&T.emissiveMap.isVideoTexture===!0&&ye.getTransfer(T.emissiveMap.colorSpace)===Le,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ce,flipSided:T.side===Cn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Jt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&T.extensions.multiDraw===!0||ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function m(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let C in T.defines)S.push(C),S.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(_(S,T),b(S,T),S.push(n.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function _(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function b(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let S=p[T.type],C;if(S){let R=os[S];C=h0.clone(R.uniforms)}else C=T.uniforms;return C}function v(T,S){let C;for(let R=0,F=h.length;R<F;R++){let D=h[R];if(D.cacheKey===S){C=D,++C.usedTimes;break}}return C===void 0&&(C=new pv(n,S,T,r),h.push(C)),C}function M(T){if(--T.usedTimes===0){let S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function w(T){l.remove(T)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:A}}function xv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function yv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Lm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Dm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,p,g,x){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:g,group:x},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=g,m.group=x),t++,m}function a(u,d,f,p,g,x){let m=o(u,d,f,p,g,x);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,p,g,x){let m=o(u,d,f,p,g,x);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||yv),i.length>1&&i.sort(d||Lm),s.length>1&&s.sort(d||Lm)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function _v(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Dm,n.set(i,[o])):s>=r.length?(o=new Dm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function vv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Ht};break;case"SpotLight":e={position:new X,direction:new X,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function bv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Mv=0;function Sv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function wv(n){let t=new vv,e=bv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let s=new X,r=new de,o=new de;function a(c){let h=0,u=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,p=0,g=0,x=0,m=0,_=0,b=0,y=0,v=0,M=0,w=0;c.sort(Sv);for(let T=0,S=c.length;T<S;T++){let C=c[T],R=C.color,F=C.intensity,D=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=R.r*F,u+=R.g*F,d+=R.b*F;else if(C.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(C.sh.coefficients[N],F);w++}else if(C.isDirectionalLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,V=e.get(C);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=U,i.directionalShadowMatrix[f]=C.shadow.matrix,_++}i.directional[f]=N,f++}else if(C.isSpotLight){let N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(R).multiplyScalar(F),N.distance=D,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,i.spot[g]=N;let Q=C.shadow;if(C.map&&(i.spotLightMap[v]=C.map,v++,Q.updateMatrices(C),C.castShadow&&M++),i.spotLightMatrix[g]=Q.matrix,C.castShadow){let V=e.get(C);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,i.spotShadow[g]=V,i.spotShadowMap[g]=U,y++}g++}else if(C.isRectAreaLight){let N=t.get(C);N.color.copy(R).multiplyScalar(F),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),i.rectArea[x]=N,x++}else if(C.isPointLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let Q=C.shadow,V=e.get(C);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=U,i.pointShadowMatrix[p]=C.shadow.matrix,b++}i.point[p]=N,p++}else if(C.isHemisphereLight){let N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(F),N.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[m]=N,m++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==f||A.pointLength!==p||A.spotLength!==g||A.rectAreaLength!==x||A.hemiLength!==m||A.numDirectionalShadows!==_||A.numPointShadows!==b||A.numSpotShadows!==y||A.numSpotMaps!==v||A.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=x,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+v-M,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=w,A.directionalLength=f,A.pointLength=p,A.spotLength=g,A.rectAreaLength=x,A.hemiLength=m,A.numDirectionalShadows=_,A.numPointShadows=b,A.numSpotShadows=y,A.numSpotMaps=v,A.numLightProbes=w,i.version=Mv++)}function l(c,h){let u=0,d=0,f=0,p=0,g=0,x=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let b=c[m];if(b.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(b.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(b.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),d++}else if(b.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function km(n){let t=new wv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Tv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new km(n),t.set(s,[a])):r>=o.length?(a=new km(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Cv(n,t,e){let i=new oa,s=new ce,r=new ce,o=new xe,a=new aa({depthPacking:l0}),l=new oh,c={},h=e.maxTextureSize,u={[As]:Cn,[Cn]:As,[Ce]:Ce},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Av,fragmentShader:Ev}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new be;p.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new pe(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ku;let m=this.type;this.render=function(M,w,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;let T=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ls),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let F=m!==rs&&this.type===rs,D=m===rs&&this.type!==rs;for(let U=0,N=M.length;U<N;U++){let Q=M[U],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let st=V.getFrameExtents();if(s.multiply(st),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,V.mapSize.y=r.y)),V.map===null||F===!0||D===!0){let ot=this.type!==rs?{minFilter:ni,magFilter:ni}:{};V.map!==null&&V.map.dispose(),V.map=new Ti(s.x,s.y,ot),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let lt=V.getViewportCount();for(let ot=0;ot<lt;ot++){let yt=V.getViewport(ot);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),R.viewport(o),V.updateMatrices(Q,ot),i=V.getFrustum(),y(w,A,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===rs&&_(V,A),V.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(T,S,C)};function _(M,w){let A=t.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ti(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(w,null,A,d,g,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(w,null,A,f,g,null)}function b(M,w,A,T){let S=null,C=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)S=C;else if(S=A.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let R=S.uuid,F=w.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let U=D[F];U===void 0&&(U=S.clone(),D[F]=U,w.addEventListener("dispose",v)),S=U}if(S.visible=w.visible,S.wireframe=w.wireframe,T===rs?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:u[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=n.properties.get(S);R.light=A}return S}function y(M,w,A,T,S){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===rs)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let F=t.update(M),D=M.material;if(Array.isArray(D)){let U=F.groups;for(let N=0,Q=U.length;N<Q;N++){let V=U[N],st=D[V.materialIndex];if(st&&st.visible){let lt=b(M,st,T,S);M.onBeforeShadow(n,M,w,A,F,lt,V),n.renderBufferDirect(A,null,F,lt,M,V),M.onAfterShadow(n,M,w,A,F,lt,V)}}}else if(D.visible){let U=b(M,D,T,S);M.onBeforeShadow(n,M,w,A,F,U,null),n.renderBufferDirect(A,null,F,U,M,null),M.onAfterShadow(n,M,w,A,F,U,null)}}let R=M.children;for(let F=0,D=R.length;F<D;F++)y(R[F],w,A,T,S)}function v(M){M.target.removeEventListener("dispose",v);for(let A in c){let T=c[A],S=M.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var Rv={[_h]:vh,[bh]:wh,[Mh]:Th,[Zr]:Sh,[vh]:_h,[wh]:bh,[Th]:Mh,[Sh]:Zr};function Iv(n,t){function e(){let W=!1,At=new xe,Pt=null,qt=new xe(0,0,0,0);return{setMask:function(wt){Pt!==wt&&!W&&(n.colorMask(wt,wt,wt,wt),Pt=wt)},setLocked:function(wt){W=wt},setClear:function(wt,xt,Jt,ue,We){We===!0&&(wt*=ue,xt*=ue,Jt*=ue),At.set(wt,xt,Jt,ue),qt.equals(At)===!1&&(n.clearColor(wt,xt,Jt,ue),qt.copy(At))},reset:function(){W=!1,Pt=null,qt.set(-1,0,0,0)}}}function i(){let W=!1,At=!1,Pt=null,qt=null,wt=null;return{setReversed:function(xt){if(At!==xt){let Jt=t.get("EXT_clip_control");xt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),At=xt;let ue=wt;wt=null,this.setClear(ue)}},getReversed:function(){return At},setTest:function(xt){xt?B(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(xt){Pt!==xt&&!W&&(n.depthMask(xt),Pt=xt)},setFunc:function(xt){if(At&&(xt=Rv[xt]),qt!==xt){switch(xt){case _h:n.depthFunc(n.NEVER);break;case vh:n.depthFunc(n.ALWAYS);break;case bh:n.depthFunc(n.LESS);break;case Zr:n.depthFunc(n.LEQUAL);break;case Mh:n.depthFunc(n.EQUAL);break;case Sh:n.depthFunc(n.GEQUAL);break;case wh:n.depthFunc(n.GREATER);break;case Th:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}qt=xt}},setLocked:function(xt){W=xt},setClear:function(xt){wt!==xt&&(At&&(xt=1-xt),n.clearDepth(xt),wt=xt)},reset:function(){W=!1,Pt=null,qt=null,wt=null,At=!1}}}function s(){let W=!1,At=null,Pt=null,qt=null,wt=null,xt=null,Jt=null,ue=null,We=null;return{setTest:function(Ee){W||(Ee?B(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(Ee){At!==Ee&&!W&&(n.stencilMask(Ee),At=Ee)},setFunc:function(Ee,gs,es){(Pt!==Ee||qt!==gs||wt!==es)&&(n.stencilFunc(Ee,gs,es),Pt=Ee,qt=gs,wt=es)},setOp:function(Ee,gs,es){(xt!==Ee||Jt!==gs||ue!==es)&&(n.stencilOp(Ee,gs,es),xt=Ee,Jt=gs,ue=es)},setLocked:function(Ee){W=Ee},setClear:function(Ee){We!==Ee&&(n.clearStencil(Ee),We=Ee)},reset:function(){W=!1,At=null,Pt=null,qt=null,wt=null,xt=null,Jt=null,ue=null,We=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,g=!1,x=null,m=null,_=null,b=null,y=null,v=null,M=null,w=new Ht(0,0,0),A=0,T=!1,S=null,C=null,R=null,F=null,D=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Q=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=Q>=2);let st=null,lt={},ot=n.getParameter(n.SCISSOR_BOX),yt=n.getParameter(n.VIEWPORT),St=new xe().fromArray(ot),Y=new xe().fromArray(yt);function j(W,At,Pt,qt){let wt=new Uint8Array(4),xt=n.createTexture();n.bindTexture(W,xt),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<Pt;Jt++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(At,0,n.RGBA,1,1,qt,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(At+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return xt}let z={};z[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),B(n.DEPTH_TEST),o.setFunc(Zr),ut(!1),pt($u),B(n.CULL_FACE),bt(Ls);function B(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function it(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function dt(W,At){return u[W]!==At?(n.bindFramebuffer(W,At),u[W]=At,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=At),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=At),!0):!1}function ct(W,At){let Pt=f,qt=!1;if(W){Pt=d.get(At),Pt===void 0&&(Pt=[],d.set(At,Pt));let wt=W.textures;if(Pt.length!==wt.length||Pt[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,Jt=wt.length;xt<Jt;xt++)Pt[xt]=n.COLOR_ATTACHMENT0+xt;Pt.length=wt.length,qt=!0}}else Pt[0]!==n.BACK&&(Pt[0]=n.BACK,qt=!0);qt&&n.drawBuffers(Pt)}function Lt(W){return p!==W?(n.useProgram(W),p=W,!0):!1}let kt={[cr]:n.FUNC_ADD,[Tp]:n.FUNC_SUBTRACT,[Ap]:n.FUNC_REVERSE_SUBTRACT};kt[Ep]=n.MIN,kt[Cp]=n.MAX;let P={[Rp]:n.ZERO,[Ip]:n.ONE,[Pp]:n.SRC_COLOR,[Yl]:n.SRC_ALPHA,[Fp]:n.SRC_ALPHA_SATURATE,[Up]:n.DST_COLOR,[Dp]:n.DST_ALPHA,[Lp]:n.ONE_MINUS_SRC_COLOR,[Zl]:n.ONE_MINUS_SRC_ALPHA,[Np]:n.ONE_MINUS_DST_COLOR,[kp]:n.ONE_MINUS_DST_ALPHA,[Op]:n.CONSTANT_COLOR,[Bp]:n.ONE_MINUS_CONSTANT_COLOR,[zp]:n.CONSTANT_ALPHA,[Vp]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(W,At,Pt,qt,wt,xt,Jt,ue,We,Ee){if(W===Ls){g===!0&&(it(n.BLEND),g=!1);return}if(g===!1&&(B(n.BLEND),g=!0),W!==wp){if(W!==x||Ee!==T){if((m!==cr||y!==cr)&&(n.blendEquation(n.FUNC_ADD),m=cr,y=cr),Ee)switch(W){case Yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ic:n.blendFunc(n.ONE,n.ONE);break;case tf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ef:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ic:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case tf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ef:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,b=null,v=null,M=null,w.set(0,0,0),A=0,x=W,T=Ee}return}wt=wt||At,xt=xt||Pt,Jt=Jt||qt,(At!==m||wt!==y)&&(n.blendEquationSeparate(kt[At],kt[wt]),m=At,y=wt),(Pt!==_||qt!==b||xt!==v||Jt!==M)&&(n.blendFuncSeparate(P[Pt],P[qt],P[xt],P[Jt]),_=Pt,b=qt,v=xt,M=Jt),(ue.equals(w)===!1||We!==A)&&(n.blendColor(ue.r,ue.g,ue.b,We),w.copy(ue),A=We),x=W,T=!1}function mt(W,At){W.side===Ce?it(n.CULL_FACE):B(n.CULL_FACE);let Pt=W.side===Cn;At&&(Pt=!Pt),ut(Pt),W.blending===Yr&&W.transparent===!1?bt(Ls):bt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let qt=W.stencilWrite;a.setTest(qt),qt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Et(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?B(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(W){S!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),S=W)}function pt(W){W!==Mp?(B(n.CULL_FACE),W!==C&&(W===$u?n.cullFace(n.BACK):W===Sp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),C=W}function Qt(W){W!==R&&(N&&n.lineWidth(W),R=W)}function Et(W,At,Pt){W?(B(n.POLYGON_OFFSET_FILL),(F!==At||D!==Pt)&&(n.polygonOffset(At,Pt),F=At,D=Pt)):it(n.POLYGON_OFFSET_FILL)}function Xt(W){W?B(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function Se(W){W===void 0&&(W=n.TEXTURE0+U-1),st!==W&&(n.activeTexture(W),st=W)}function Fe(W,At,Pt){Pt===void 0&&(st===null?Pt=n.TEXTURE0+U-1:Pt=st);let qt=lt[Pt];qt===void 0&&(qt={type:void 0,texture:void 0},lt[Pt]=qt),(qt.type!==W||qt.texture!==At)&&(st!==Pt&&(n.activeTexture(Pt),st=Pt),n.bindTexture(W,At||z[W]),qt.type=W,qt.texture=At)}function I(){let W=lt[st];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Z(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function nt(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Nt(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function zt(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function vt(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Rt(W){St.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),St.copy(W))}function te(W){Y.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),Y.copy(W))}function Zt(W,At){let Pt=c.get(At);Pt===void 0&&(Pt=new WeakMap,c.set(At,Pt));let qt=Pt.get(W);qt===void 0&&(qt=n.getUniformBlockIndex(At,W.name),Pt.set(W,qt))}function It(W,At){let qt=c.get(At).get(W);l.get(At)!==qt&&(n.uniformBlockBinding(At,qt,W.__bindingPointIndex),l.set(At,qt))}function Bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},st=null,lt={},u={},d=new WeakMap,f=[],p=null,g=!1,x=null,m=null,_=null,b=null,y=null,v=null,M=null,w=new Ht(0,0,0),A=0,T=!1,S=null,C=null,R=null,F=null,D=null,St.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:B,disable:it,bindFramebuffer:dt,drawBuffers:ct,useProgram:Lt,setBlending:bt,setMaterial:mt,setFlipSided:ut,setCullFace:pt,setLineWidth:Qt,setPolygonOffset:Et,setScissorTest:Xt,activeTexture:Se,bindTexture:Fe,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:O,texImage2D:zt,texImage3D:vt,updateUBOMapping:Zt,uniformBlockBinding:It,texStorage2D:gt,texStorage3D:Nt,texSubImage2D:Z,texSubImage3D:nt,compressedTexSubImage2D:tt,compressedTexSubImage3D:Dt,scissor:Rt,viewport:te,reset:Bt}}function Pv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return f?new OffscreenCanvas(I,E):fc("canvas")}function g(I,E,O){let Z=1,nt=Fe(I);if((nt.width>O||nt.height>O)&&(Z=O/Math.max(nt.width,nt.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let tt=Math.floor(Z*nt.width),Dt=Math.floor(Z*nt.height);u===void 0&&(u=p(tt,Dt));let gt=E?p(tt,Dt):u;return gt.width=tt,gt.height=Dt,gt.getContext("2d").drawImage(I,0,0,tt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+tt+"x"+Dt+")."),gt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function x(I){return I.generateMipmaps}function m(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,E,O,Z,nt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let tt=E;if(E===n.RED&&(O===n.FLOAT&&(tt=n.R32F),O===n.HALF_FLOAT&&(tt=n.R16F),O===n.UNSIGNED_BYTE&&(tt=n.R8)),E===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(tt=n.R8UI),O===n.UNSIGNED_SHORT&&(tt=n.R16UI),O===n.UNSIGNED_INT&&(tt=n.R32UI),O===n.BYTE&&(tt=n.R8I),O===n.SHORT&&(tt=n.R16I),O===n.INT&&(tt=n.R32I)),E===n.RG&&(O===n.FLOAT&&(tt=n.RG32F),O===n.HALF_FLOAT&&(tt=n.RG16F),O===n.UNSIGNED_BYTE&&(tt=n.RG8)),E===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(tt=n.RG8UI),O===n.UNSIGNED_SHORT&&(tt=n.RG16UI),O===n.UNSIGNED_INT&&(tt=n.RG32UI),O===n.BYTE&&(tt=n.RG8I),O===n.SHORT&&(tt=n.RG16I),O===n.INT&&(tt=n.RG32I)),E===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),O===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),O===n.UNSIGNED_INT&&(tt=n.RGB32UI),O===n.BYTE&&(tt=n.RGB8I),O===n.SHORT&&(tt=n.RGB16I),O===n.INT&&(tt=n.RGB32I)),E===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),O===n.UNSIGNED_INT&&(tt=n.RGBA32UI),O===n.BYTE&&(tt=n.RGBA8I),O===n.SHORT&&(tt=n.RGBA16I),O===n.INT&&(tt=n.RGBA32I)),E===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),E===n.RGBA){let Dt=nt?hc:ye.getTransfer(Z);O===n.FLOAT&&(tt=n.RGBA32F),O===n.HALF_FLOAT&&(tt=n.RGBA16F),O===n.UNSIGNED_BYTE&&(tt=Dt===Le?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(I,E){let O;return I?E===null||E===pr||E===ua?O=n.DEPTH24_STENCIL8:E===qi?O=n.DEPTH32F_STENCIL8:E===ha&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===pr||E===ua?O=n.DEPTH_COMPONENT24:E===qi?O=n.DEPTH_COMPONENT32F:E===ha&&(O=n.DEPTH_COMPONENT16),O}function v(I,E){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==ni&&I.minFilter!==An?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function M(I){let E=I.target;E.removeEventListener("dispose",M),A(E),E.isVideoTexture&&h.delete(E)}function w(I){let E=I.target;E.removeEventListener("dispose",w),S(E)}function A(I){let E=i.get(I);if(E.__webglInit===void 0)return;let O=I.source,Z=d.get(O);if(Z){let nt=Z[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&T(I),Object.keys(Z).length===0&&d.delete(O)}i.remove(I)}function T(I){let E=i.get(I);n.deleteTexture(E.__webglTexture);let O=I.source,Z=d.get(O);delete Z[E.__cacheKey],o.memory.textures--}function S(I){let E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let nt=0;nt<E.__webglFramebuffer[Z].length;nt++)n.deleteFramebuffer(E.__webglFramebuffer[Z][nt]);else n.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)n.deleteFramebuffer(E.__webglFramebuffer[Z]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let O=I.textures;for(let Z=0,nt=O.length;Z<nt;Z++){let tt=i.get(O[Z]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),o.memory.textures--),i.remove(O[Z])}i.remove(I)}let C=0;function R(){C=0}function F(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function D(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function U(I,E){let O=i.get(I);if(I.isVideoTexture&&Xt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&O.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(O,I,E);return}}else I.isExternalTexture&&(O.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+E)}function N(I,E){let O=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){z(O,I,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+E)}function Q(I,E){let O=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){z(O,I,E);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+E)}function V(I,E){let O=i.get(I);if(I.version>0&&O.__version!==I.version){B(O,I,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+E)}let st={[is]:n.REPEAT,[or]:n.CLAMP_TO_EDGE,[jl]:n.MIRRORED_REPEAT},lt={[ni]:n.NEAREST,[Qp]:n.NEAREST_MIPMAP_NEAREST,[Lc]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Ch]:n.LINEAR_MIPMAP_NEAREST,[Ai]:n.LINEAR_MIPMAP_LINEAR},ot={[tm]:n.NEVER,[om]:n.ALWAYS,[em]:n.LESS,[pf]:n.LEQUAL,[nm]:n.EQUAL,[rm]:n.GEQUAL,[im]:n.GREATER,[sm]:n.NOTEQUAL};function yt(I,E){if(E.type===qi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===An||E.magFilter===Ch||E.magFilter===Lc||E.magFilter===Ai||E.minFilter===An||E.minFilter===Ch||E.minFilter===Lc||E.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,st[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,st[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,st[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,lt[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,lt[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ot[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ni||E.minFilter!==Lc&&E.minFilter!==Ai||E.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function St(I,E){let O=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",M));let Z=E.source,nt=d.get(Z);nt===void 0&&(nt={},d.set(Z,nt));let tt=D(E);if(tt!==I.__cacheKey){nt[tt]===void 0&&(nt[tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),nt[tt].usedTimes++;let Dt=nt[I.__cacheKey];Dt!==void 0&&(nt[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&T(E)),I.__cacheKey=tt,I.__webglTexture=nt[tt].texture}return O}function Y(I,E,O){return Math.floor(Math.floor(I/O)/E)}function j(I,E,O,Z){let tt=I.updateRanges;if(tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,O,Z,E.data);else{tt.sort((vt,Rt)=>vt.start-Rt.start);let Dt=0;for(let vt=1;vt<tt.length;vt++){let Rt=tt[Dt],te=tt[vt],Zt=Rt.start+Rt.count,It=Y(te.start,E.width,4),Bt=Y(Rt.start,E.width,4);te.start<=Zt+1&&It===Bt&&Y(te.start+te.count-1,E.width,4)===It?Rt.count=Math.max(Rt.count,te.start+te.count-Rt.start):(++Dt,tt[Dt]=te)}tt.length=Dt+1;let gt=n.getParameter(n.UNPACK_ROW_LENGTH),Nt=n.getParameter(n.UNPACK_SKIP_PIXELS),zt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let vt=0,Rt=tt.length;vt<Rt;vt++){let te=tt[vt],Zt=Math.floor(te.start/4),It=Math.ceil(te.count/4),Bt=Zt%E.width,W=Math.floor(Zt/E.width),At=It,Pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Bt),n.pixelStorei(n.UNPACK_SKIP_ROWS,W),e.texSubImage2D(n.TEXTURE_2D,0,Bt,W,At,Pt,O,Z,E.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,gt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,zt)}}function z(I,E,O){let Z=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=n.TEXTURE_3D);let nt=St(I,E),tt=E.source;e.bindTexture(Z,I.__webglTexture,n.TEXTURE0+O);let Dt=i.get(tt);if(tt.version!==Dt.__version||nt===!0){e.activeTexture(n.TEXTURE0+O);let gt=ye.getPrimaries(ye.workingColorSpace),Nt=E.colorSpace===ks?null:ye.getPrimaries(E.colorSpace),zt=E.colorSpace===ks||gt===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let vt=g(E.image,!1,s.maxTextureSize);vt=Se(E,vt);let Rt=r.convert(E.format,E.colorSpace),te=r.convert(E.type),Zt=b(E.internalFormat,Rt,te,E.colorSpace,E.isVideoTexture);yt(Z,E);let It,Bt=E.mipmaps,W=E.isVideoTexture!==!0,At=Dt.__version===void 0||nt===!0,Pt=tt.dataReady,qt=v(E,vt);if(E.isDepthTexture)Zt=y(E.format===fa,E.type),At&&(W?e.texStorage2D(n.TEXTURE_2D,1,Zt,vt.width,vt.height):e.texImage2D(n.TEXTURE_2D,0,Zt,vt.width,vt.height,0,Rt,te,null));else if(E.isDataTexture)if(Bt.length>0){W&&At&&e.texStorage2D(n.TEXTURE_2D,qt,Zt,Bt[0].width,Bt[0].height);for(let wt=0,xt=Bt.length;wt<xt;wt++)It=Bt[wt],W?Pt&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,It.width,It.height,Rt,te,It.data):e.texImage2D(n.TEXTURE_2D,wt,Zt,It.width,It.height,0,Rt,te,It.data);E.generateMipmaps=!1}else W?(At&&e.texStorage2D(n.TEXTURE_2D,qt,Zt,vt.width,vt.height),Pt&&j(E,vt,Rt,te)):e.texImage2D(n.TEXTURE_2D,0,Zt,vt.width,vt.height,0,Rt,te,vt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){W&&At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,Zt,Bt[0].width,Bt[0].height,vt.depth);for(let wt=0,xt=Bt.length;wt<xt;wt++)if(It=Bt[wt],E.format!==Ei)if(Rt!==null)if(W){if(Pt)if(E.layerUpdates.size>0){let Jt=vf(It.width,It.height,E.format,E.type);for(let ue of E.layerUpdates){let We=It.data.subarray(ue*Jt/It.data.BYTES_PER_ELEMENT,(ue+1)*Jt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,ue,It.width,It.height,1,Rt,We)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,It.width,It.height,vt.depth,Rt,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,wt,Zt,It.width,It.height,vt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,It.width,It.height,vt.depth,Rt,te,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,wt,Zt,It.width,It.height,vt.depth,0,Rt,te,It.data)}else{W&&At&&e.texStorage2D(n.TEXTURE_2D,qt,Zt,Bt[0].width,Bt[0].height);for(let wt=0,xt=Bt.length;wt<xt;wt++)It=Bt[wt],E.format!==Ei?Rt!==null?W?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,wt,0,0,It.width,It.height,Rt,It.data):e.compressedTexImage2D(n.TEXTURE_2D,wt,Zt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Pt&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,It.width,It.height,Rt,te,It.data):e.texImage2D(n.TEXTURE_2D,wt,Zt,It.width,It.height,0,Rt,te,It.data)}else if(E.isDataArrayTexture)if(W){if(At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,Zt,vt.width,vt.height,vt.depth),Pt)if(E.layerUpdates.size>0){let wt=vf(vt.width,vt.height,E.format,E.type);for(let xt of E.layerUpdates){let Jt=vt.data.subarray(xt*wt/vt.data.BYTES_PER_ELEMENT,(xt+1)*wt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xt,vt.width,vt.height,1,Rt,te,Jt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Rt,te,vt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Zt,vt.width,vt.height,vt.depth,0,Rt,te,vt.data);else if(E.isData3DTexture)W?(At&&e.texStorage3D(n.TEXTURE_3D,qt,Zt,vt.width,vt.height,vt.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Rt,te,vt.data)):e.texImage3D(n.TEXTURE_3D,0,Zt,vt.width,vt.height,vt.depth,0,Rt,te,vt.data);else if(E.isFramebufferTexture){if(At)if(W)e.texStorage2D(n.TEXTURE_2D,qt,Zt,vt.width,vt.height);else{let wt=vt.width,xt=vt.height;for(let Jt=0;Jt<qt;Jt++)e.texImage2D(n.TEXTURE_2D,Jt,Zt,wt,xt,0,Rt,te,null),wt>>=1,xt>>=1}}else if(Bt.length>0){if(W&&At){let wt=Fe(Bt[0]);e.texStorage2D(n.TEXTURE_2D,qt,Zt,wt.width,wt.height)}for(let wt=0,xt=Bt.length;wt<xt;wt++)It=Bt[wt],W?Pt&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,Rt,te,It):e.texImage2D(n.TEXTURE_2D,wt,Zt,Rt,te,It);E.generateMipmaps=!1}else if(W){if(At){let wt=Fe(vt);e.texStorage2D(n.TEXTURE_2D,qt,Zt,wt.width,wt.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,te,vt)}else e.texImage2D(n.TEXTURE_2D,0,Zt,Rt,te,vt);x(E)&&m(Z),Dt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function B(I,E,O){if(E.image.length!==6)return;let Z=St(I,E),nt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+O);let tt=i.get(nt);if(nt.version!==tt.__version||Z===!0){e.activeTexture(n.TEXTURE0+O);let Dt=ye.getPrimaries(ye.workingColorSpace),gt=E.colorSpace===ks?null:ye.getPrimaries(E.colorSpace),Nt=E.colorSpace===ks||Dt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let zt=E.isCompressedTexture||E.image[0].isCompressedTexture,vt=E.image[0]&&E.image[0].isDataTexture,Rt=[];for(let xt=0;xt<6;xt++)!zt&&!vt?Rt[xt]=g(E.image[xt],!0,s.maxCubemapSize):Rt[xt]=vt?E.image[xt].image:E.image[xt],Rt[xt]=Se(E,Rt[xt]);let te=Rt[0],Zt=r.convert(E.format,E.colorSpace),It=r.convert(E.type),Bt=b(E.internalFormat,Zt,It,E.colorSpace),W=E.isVideoTexture!==!0,At=tt.__version===void 0||Z===!0,Pt=nt.dataReady,qt=v(E,te);yt(n.TEXTURE_CUBE_MAP,E);let wt;if(zt){W&&At&&e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Bt,te.width,te.height);for(let xt=0;xt<6;xt++){wt=Rt[xt].mipmaps;for(let Jt=0;Jt<wt.length;Jt++){let ue=wt[Jt];E.format!==Ei?Zt!==null?W?Pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,0,0,ue.width,ue.height,Zt,ue.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,Bt,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,0,0,ue.width,ue.height,Zt,It,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,Bt,ue.width,ue.height,0,Zt,It,ue.data)}}}else{if(wt=E.mipmaps,W&&At){wt.length>0&&qt++;let xt=Fe(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Bt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(vt){W?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Rt[xt].width,Rt[xt].height,Zt,It,Rt[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Bt,Rt[xt].width,Rt[xt].height,0,Zt,It,Rt[xt].data);for(let Jt=0;Jt<wt.length;Jt++){let We=wt[Jt].image[xt].image;W?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,0,0,We.width,We.height,Zt,It,We.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,Bt,We.width,We.height,0,Zt,It,We.data)}}else{W?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Zt,It,Rt[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Bt,Zt,It,Rt[xt]);for(let Jt=0;Jt<wt.length;Jt++){let ue=wt[Jt];W?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,0,0,Zt,It,ue.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,Bt,Zt,It,ue.image[xt])}}}x(E)&&m(n.TEXTURE_CUBE_MAP),tt.__version=nt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function it(I,E,O,Z,nt,tt){let Dt=r.convert(O.format,O.colorSpace),gt=r.convert(O.type),Nt=b(O.internalFormat,Dt,gt,O.colorSpace),zt=i.get(E),vt=i.get(O);if(vt.__renderTarget=E,!zt.__hasExternalTextures){let Rt=Math.max(1,E.width>>tt),te=Math.max(1,E.height>>tt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,tt,Nt,Rt,te,E.depth,0,Dt,gt,null):e.texImage2D(nt,tt,Nt,Rt,te,0,Dt,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Et(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,nt,vt.__webglTexture,0,Qt(E)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,nt,vt.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(I,E,O){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){let Z=E.depthTexture,nt=Z&&Z.isDepthTexture?Z.type:null,tt=y(E.stencilBuffer,nt),Dt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=Qt(E);Et(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,tt,E.width,E.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,tt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,tt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,I)}else{let Z=E.textures;for(let nt=0;nt<Z.length;nt++){let tt=Z[nt],Dt=r.convert(tt.format,tt.colorSpace),gt=r.convert(tt.type),Nt=b(tt.internalFormat,Dt,gt,tt.colorSpace),zt=Qt(E);O&&Et(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,Nt,E.width,E.height):Et(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt,Nt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ct(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);let nt=Z.__webglTexture,tt=Qt(E);if(E.depthTexture.format===Ko)Et(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(E.depthTexture.format===fa)Et(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Lt(I){let E=i.get(I),O=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",nt)};Z.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=Z}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let Z=I.texture.mipmaps;Z&&Z.length>0?ct(E.__webglFramebuffer[0],I):ct(E.__webglFramebuffer,I)}else if(O){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=n.createRenderbuffer(),dt(E.__webglDepthbuffer[Z],I,!1);else{let nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=E.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,tt)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),dt(E.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,tt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(I,E,O){let Z=i.get(I);E!==void 0&&it(Z.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Lt(I)}function P(I){let E=I.texture,O=i.get(I),Z=i.get(E);I.addEventListener("dispose",w);let nt=I.textures,tt=I.isWebGLCubeRenderTarget===!0,Dt=nt.length>1;if(Dt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=E.version,o.memory.textures++),tt){O.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer[gt]=[];for(let Nt=0;Nt<E.mipmaps.length;Nt++)O.__webglFramebuffer[gt][Nt]=n.createFramebuffer()}else O.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer=[];for(let gt=0;gt<E.mipmaps.length;gt++)O.__webglFramebuffer[gt]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let gt=0,Nt=nt.length;gt<Nt;gt++){let zt=i.get(nt[gt]);zt.__webglTexture===void 0&&(zt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Et(I)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let gt=0;gt<nt.length;gt++){let Nt=nt[gt];O.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[gt]);let zt=r.convert(Nt.format,Nt.colorSpace),vt=r.convert(Nt.type),Rt=b(Nt.internalFormat,zt,vt,Nt.colorSpace,I.isXRRenderTarget===!0),te=Qt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,Rt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,O.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(O.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),yt(n.TEXTURE_CUBE_MAP,E);for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Nt=0;Nt<E.mipmaps.length;Nt++)it(O.__webglFramebuffer[gt][Nt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt);else it(O.__webglFramebuffer[gt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);x(E)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let gt=0,Nt=nt.length;gt<Nt;gt++){let zt=nt[gt],vt=i.get(zt),Rt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Rt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Rt,vt.__webglTexture),yt(Rt,zt),it(O.__webglFramebuffer,I,zt,n.COLOR_ATTACHMENT0+gt,Rt,0),x(zt)&&m(Rt)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(gt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,Z.__webglTexture),yt(gt,E),E.mipmaps&&E.mipmaps.length>0)for(let Nt=0;Nt<E.mipmaps.length;Nt++)it(O.__webglFramebuffer[Nt],I,E,n.COLOR_ATTACHMENT0,gt,Nt);else it(O.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,gt,0);x(E)&&m(gt),e.unbindTexture()}I.depthBuffer&&Lt(I)}function bt(I){let E=I.textures;for(let O=0,Z=E.length;O<Z;O++){let nt=E[O];if(x(nt)){let tt=_(I),Dt=i.get(nt).__webglTexture;e.bindTexture(tt,Dt),m(tt),e.unbindTexture()}}}let mt=[],ut=[];function pt(I){if(I.samples>0){if(Et(I)===!1){let E=I.textures,O=I.width,Z=I.height,nt=n.COLOR_BUFFER_BIT,tt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(I),gt=E.length>1;if(gt)for(let zt=0;zt<E.length;zt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Nt=I.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let zt=0;zt<E.length;zt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[zt]);let vt=i.get(E[zt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,vt,0)}n.blitFramebuffer(0,0,O,Z,0,0,O,Z,nt,n.NEAREST),l===!0&&(mt.length=0,ut.length=0,mt.push(n.COLOR_ATTACHMENT0+zt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(mt.push(tt),ut.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ut)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let zt=0;zt<E.length;zt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[zt]);let vt=i.get(E[zt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Qt(I){return Math.min(s.maxSamples,I.samples)}function Et(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Xt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Se(I,E){let O=I.colorSpace,Z=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||O!==jr&&O!==ks&&(ye.getTransfer(O)===Le?(Z!==Ei||nt!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),E}function Fe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=R,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=kt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Et}function Lv(n,t){function e(i,s=ks){let r,o=ye.getTransfer(s);if(i===Xi)return n.UNSIGNED_BYTE;if(i===Ih)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ph)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===of)return n.BYTE;if(i===af)return n.SHORT;if(i===ha)return n.UNSIGNED_SHORT;if(i===Rh)return n.INT;if(i===pr)return n.UNSIGNED_INT;if(i===qi)return n.FLOAT;if(i===mr)return n.HALF_FLOAT;if(i===hf)return n.ALPHA;if(i===uf)return n.RGB;if(i===Ei)return n.RGBA;if(i===Ko)return n.DEPTH_COMPONENT;if(i===fa)return n.DEPTH_STENCIL;if(i===da)return n.RED;if(i===Lh)return n.RED_INTEGER;if(i===ff)return n.RG;if(i===Dh)return n.RG_INTEGER;if(i===kh)return n.RGBA_INTEGER;if(i===Dc||i===kc||i===Uc||i===Nc)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Dc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Dc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uh||i===Nh||i===Fh||i===Oh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bh||i===zh||i===Vh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bh||i===zh)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hh||i===Gh||i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===jh||i===Jh||i===Qh||i===$h||i===Kh||i===t0||i===e0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$h)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===t0)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===e0)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===n0||i===i0||i===s0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===n0)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===i0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===s0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===r0||i===o0||i===a0||i===c0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===r0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===o0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===a0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===c0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ua?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new _n({vertexShader:Dv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kf=class extends Es{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,g=typeof XRWebGLBinding<"u",x=new Df,m={},_=e.getContextAttributes(),b=null,y=null,v=[],M=[],w=new ce,A=null,T=new dn;T.viewport=new xe;let S=new dn;S.viewport=new xe;let C=[T,S],R=new xh,F=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let B=v[z];return B===void 0&&(B=new sa,v[z]=B),B.getTargetRaySpace()},this.getControllerGrip=function(z){let B=v[z];return B===void 0&&(B=new sa,v[z]=B),B.getGripSpace()},this.getHand=function(z){let B=v[z];return B===void 0&&(B=new sa,v[z]=B),B.getHandSpace()};function U(z){let B=M.indexOf(z.inputSource);if(B===-1)return;let it=v[B];it!==void 0&&(it.update(z.inputSource,z.frame,c||o),it.dispatchEvent({type:z.type,data:z.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Q);for(let z=0;z<v.length;z++){let B=M[z];B!==null&&(M[z]=null,v[z].disconnect(B))}F=null,D=null,x.reset();for(let z in m)delete m[z];t.setRenderTarget(b),f=null,d=null,u=null,s=null,y=null,j.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,dt=null,ct=null;_.depth&&(ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=_.stencil?fa:Ko,dt=_.stencil?ua:pr);let Lt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ti(d.textureWidth,d.textureHeight,{format:Ei,type:Xi,depthTexture:new Sc(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let it={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ti(f.framebufferWidth,f.framebufferHeight,{format:Ei,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(z){for(let B=0;B<z.removed.length;B++){let it=z.removed[B],dt=M.indexOf(it);dt>=0&&(M[dt]=null,v[dt].disconnect(it))}for(let B=0;B<z.added.length;B++){let it=z.added[B],dt=M.indexOf(it);if(dt===-1){for(let Lt=0;Lt<v.length;Lt++)if(Lt>=M.length){M.push(it),dt=Lt;break}else if(M[Lt]===null){M[Lt]=it,dt=Lt;break}if(dt===-1)break}let ct=v[dt];ct&&ct.connect(it)}}let V=new X,st=new X;function lt(z,B,it){V.setFromMatrixPosition(B.matrixWorld),st.setFromMatrixPosition(it.matrixWorld);let dt=V.distanceTo(st),ct=B.projectionMatrix.elements,Lt=it.projectionMatrix.elements,kt=ct[14]/(ct[10]-1),P=ct[14]/(ct[10]+1),bt=(ct[9]+1)/ct[5],mt=(ct[9]-1)/ct[5],ut=(ct[8]-1)/ct[0],pt=(Lt[8]+1)/Lt[0],Qt=kt*ut,Et=kt*pt,Xt=dt/(-ut+pt),Se=Xt*-ut;if(B.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Se),z.translateZ(Xt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ct[10]===-1)z.projectionMatrix.copy(B.projectionMatrix),z.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let Fe=kt+Xt,I=P+Xt,E=Qt-Se,O=Et+(dt-Se),Z=bt*P/I*Fe,nt=mt*P/I*Fe;z.projectionMatrix.makePerspective(E,O,Z,nt,Fe,I),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function ot(z,B){B===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(B.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let B=z.near,it=z.far;x.texture!==null&&(x.depthNear>0&&(B=x.depthNear),x.depthFar>0&&(it=x.depthFar)),R.near=S.near=T.near=B,R.far=S.far=T.far=it,(F!==R.near||D!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,D=R.far),R.layers.mask=z.layers.mask|6,T.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let dt=z.parent,ct=R.cameras;ot(R,dt);for(let Lt=0;Lt<ct.length;Lt++)ot(ct[Lt],dt);ct.length===2?lt(R,T,S):R.projectionMatrix.copy(T.projectionMatrix),yt(z,R,dt)};function yt(z,B,it){it===null?z.matrix.copy(B.matrixWorld):(z.matrix.copy(it.matrixWorld),z.matrix.invert(),z.matrix.multiply(B.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(B.projectionMatrix),z.projectionMatrixInverse.copy(B.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=$l*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(z){return m[z]};let St=null;function Y(z,B){if(h=B.getViewerPose(c||o),p=B,h!==null){let it=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let dt=!1;it.length!==R.cameras.length&&(R.cameras.length=0,dt=!0);for(let P=0;P<it.length;P++){let bt=it[P],mt=null;if(f!==null)mt=f.getViewport(bt);else{let pt=u.getViewSubImage(d,bt);mt=pt.viewport,P===0&&(t.setRenderTargetTextures(y,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(y))}let ut=C[P];ut===void 0&&(ut=new dn,ut.layers.enable(P),ut.viewport=new xe,C[P]=ut),ut.matrix.fromArray(bt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(bt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(mt.x,mt.y,mt.width,mt.height),P===0&&(R.matrix.copy(ut.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),dt===!0&&R.cameras.push(ut)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let P=u.getDepthInformation(it[0]);P&&P.isValid&&P.texture&&x.init(P,s.renderState)}if(ct&&ct.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let P=0;P<it.length;P++){let bt=it[P].camera;if(bt){let mt=m[bt];mt||(mt=new wc,m[bt]=mt);let ut=u.getCameraImage(bt);mt.sourceTexture=ut}}}}for(let it=0;it<v.length;it++){let dt=M[it],ct=v[it];dt!==null&&ct!==void 0&&ct.update(dt,B,c||o)}St&&St(z,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),p=null}let j=new Um;j.setAnimationLoop(Y),this.setAnimationLoop=function(z){St=z},this.dispose=function(){}}},so=new Vi,Uv=new de;function Nv(n,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,xf(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,_,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&f(x,m,y)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,_,b):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Cn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Cn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let _=t.get(m),b=_.envMap,y=_.envMapRotation;b&&(x.envMap.value=b,so.copy(y),so.x*=-1,so.y*=-1,so.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),x.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(so)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,_,b){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*_,x.scale.value=b*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function f(x,m,_){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let _=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let y=b.program;i.uniformBlockBinding(_,y)}function c(_,b){let y=s[_.id];y===void 0&&(p(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",x));let v=b.program;i.updateUBOMapping(_,v);let M=t.render.frame;r[_.id]!==M&&(d(_),r[_.id]=M)}function h(_){let b=u();_.__bindingPointIndex=b;let y=n.createBuffer(),v=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,v,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let b=s[_.id],y=_.uniforms,v=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,w=y.length;M<w;M++){let A=Array.isArray(y[M])?y[M]:[y[M]];for(let T=0,S=A.length;T<S;T++){let C=A[T];if(f(C,M,T,v)===!0){let R=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],D=0;for(let U=0;U<F.length;U++){let N=F[U],Q=g(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,R+D,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,D),D+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,b,y,v){let M=_.value,w=b+"_"+y;if(v[w]===void 0)return typeof M=="number"||typeof M=="boolean"?v[w]=M:v[w]=M.clone(),!0;{let A=v[w];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return v[w]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function p(_){let b=_.uniforms,y=0,v=16;for(let w=0,A=b.length;w<A;w++){let T=Array.isArray(b[w])?b[w]:[b[w]];for(let S=0,C=T.length;S<C;S++){let R=T[S],F=Array.isArray(R.value)?R.value:[R.value];for(let D=0,U=F.length;D<U;D++){let N=F[D],Q=g(N),V=y%v,st=V%Q.boundary,lt=V+st;y+=st,lt!==0&&v-lt<Q.storage&&(y+=v-lt),R.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=Q.storage}}}let M=y%v;return M>0&&(y+=v-M),_.__size=y,_.__cache={},this}function g(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function x(_){let b=_.target;b.removeEventListener("dispose",x);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var xa=class{constructor(t={}){let{canvas:e=am(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,_=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,v=!1;this._outputColorSpace=Je;let M=0,w=0,A=null,T=-1,S=null,C=new xe,R=new xe,F=null,D=new Ht(0),U=0,N=e.width,Q=e.height,V=1,st=null,lt=null,ot=new xe(0,0,N,Q),yt=new xe(0,0,N,Q),St=!1,Y=new oa,j=!1,z=!1,B=new de,it=new X,dt=new xe,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function kt(){return A===null?V:1}let P=i;function bt(L,J){return e.getContext(L,J)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),P===null){let J="webgl2";if(P=bt(J,L),P===null)throw bt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let mt,ut,pt,Qt,Et,Xt,Se,Fe,I,E,O,Z,nt,tt,Dt,gt,Nt,zt,vt,Rt,te,Zt,It,Bt;function W(){mt=new e_(P),mt.init(),Zt=new Lv(P,mt),ut=new Z3(P,mt,t,Zt),pt=new Iv(P,mt),ut.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),Qt=new s_(P),Et=new xv,Xt=new Pv(P,mt,pt,Et,ut,Zt,Qt),Se=new J3(y),Fe=new t_(y),I=new hx(P),It=new q3(P,I),E=new n_(P,I,Qt,It),O=new o_(P,E,I,Qt),vt=new r_(P,ut,Xt),gt=new j3(Et),Z=new gv(y,Se,Fe,mt,ut,It,gt),nt=new Nv(y,Et),tt=new _v,Dt=new Tv(mt),zt=new X3(y,Se,Fe,pt,O,f,l),Nt=new Cv(y,O,ut),Bt=new Fv(P,Qt,ut,pt),Rt=new Y3(P,mt,Qt),te=new i_(P,mt,Qt),Qt.programs=Z.programs,y.capabilities=ut,y.extensions=mt,y.properties=Et,y.renderLists=tt,y.shadowMap=Nt,y.state=pt,y.info=Qt}W();let At=new kf(y,P);this.xr=At,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let L=mt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=mt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(L){L!==void 0&&(V=L,this.setSize(N,Q,!1))},this.getSize=function(L){return L.set(N,Q)},this.setSize=function(L,J,rt=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=L,Q=J,e.width=Math.floor(L*V),e.height=Math.floor(J*V),rt===!0&&(e.style.width=L+"px",e.style.height=J+"px"),this.setViewport(0,0,L,J)},this.getDrawingBufferSize=function(L){return L.set(N*V,Q*V).floor()},this.setDrawingBufferSize=function(L,J,rt){N=L,Q=J,V=rt,e.width=Math.floor(L*rt),e.height=Math.floor(J*rt),this.setViewport(0,0,L,J)},this.getCurrentViewport=function(L){return L.copy(C)},this.getViewport=function(L){return L.copy(ot)},this.setViewport=function(L,J,rt,at){L.isVector4?ot.set(L.x,L.y,L.z,L.w):ot.set(L,J,rt,at),pt.viewport(C.copy(ot).multiplyScalar(V).round())},this.getScissor=function(L){return L.copy(yt)},this.setScissor=function(L,J,rt,at){L.isVector4?yt.set(L.x,L.y,L.z,L.w):yt.set(L,J,rt,at),pt.scissor(R.copy(yt).multiplyScalar(V).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(L){pt.setScissorTest(St=L)},this.setOpaqueSort=function(L){st=L},this.setTransparentSort=function(L){lt=L},this.getClearColor=function(L){return L.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(L=!0,J=!0,rt=!0){let at=0;if(L){let $=!1;if(A!==null){let Tt=A.texture.format;$=Tt===kh||Tt===Dh||Tt===Lh}if($){let Tt=A.texture.type,Ft=Tt===Xi||Tt===pr||Tt===ha||Tt===ua||Tt===Ih||Tt===Ph,jt=zt.getClearColor(),Vt=zt.getClearAlpha(),ie=jt.r,re=jt.g,Kt=jt.b;Ft?(p[0]=ie,p[1]=re,p[2]=Kt,p[3]=Vt,P.clearBufferuiv(P.COLOR,0,p)):(g[0]=ie,g[1]=re,g[2]=Kt,g[3]=Vt,P.clearBufferiv(P.COLOR,0,g))}else at|=P.COLOR_BUFFER_BIT}J&&(at|=P.DEPTH_BUFFER_BIT),rt&&(at|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),zt.dispose(),tt.dispose(),Dt.dispose(),Et.dispose(),Se.dispose(),Fe.dispose(),O.dispose(),It.dispose(),Bt.dispose(),Z.dispose(),At.dispose(),At.removeEventListener("sessionstart",es),At.removeEventListener("sessionend",kd),Or.stop()};function Pt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let L=Qt.autoReset,J=Nt.enabled,rt=Nt.autoUpdate,at=Nt.needsUpdate,$=Nt.type;W(),Qt.autoReset=L,Nt.enabled=J,Nt.autoUpdate=rt,Nt.needsUpdate=at,Nt.type=$}function wt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function xt(L){let J=L.target;J.removeEventListener("dispose",xt),Jt(J)}function Jt(L){ue(L),Et.remove(L)}function ue(L){let J=Et.get(L).programs;J!==void 0&&(J.forEach(function(rt){Z.releaseProgram(rt)}),L.isShaderMaterial&&Z.releaseShaderCache(L))}this.renderBufferDirect=function(L,J,rt,at,$,Tt){J===null&&(J=ct);let Ft=$.isMesh&&$.matrixWorld.determinant()<0,jt=S2(L,J,rt,at,$);pt.setMaterial(at,Ft);let Vt=rt.index,ie=1;if(at.wireframe===!0){if(Vt=E.getWireframeAttribute(rt),Vt===void 0)return;ie=2}let re=rt.drawRange,Kt=rt.attributes.position,me=re.start*ie,Oe=(re.start+re.count)*ie;Tt!==null&&(me=Math.max(me,Tt.start*ie),Oe=Math.min(Oe,(Tt.start+Tt.count)*ie)),Vt!==null?(me=Math.max(me,0),Oe=Math.min(Oe,Vt.count)):Kt!=null&&(me=Math.max(me,0),Oe=Math.min(Oe,Kt.count));let rn=Oe-me;if(rn<0||rn===1/0)return;It.setup($,at,jt,rt,Vt);let Ye,Ve=Rt;if(Vt!==null&&(Ye=I.get(Vt),Ve=te,Ve.setIndex(Ye)),$.isMesh)at.wireframe===!0?(pt.setLineWidth(at.wireframeLinewidth*kt()),Ve.setMode(P.LINES)):Ve.setMode(P.TRIANGLES);else if($.isLine){let ee=at.linewidth;ee===void 0&&(ee=1),pt.setLineWidth(ee*kt()),$.isLineSegments?Ve.setMode(P.LINES):$.isLineLoop?Ve.setMode(P.LINE_LOOP):Ve.setMode(P.LINE_STRIP)}else $.isPoints?Ve.setMode(P.POINTS):$.isSprite&&Ve.setMode(P.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ta("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ve.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))Ve.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ee=$._multiDrawStarts,$e=$._multiDrawCounts,ve=$._multiDrawCount,ci=Vt?I.get(Vt).bytesPerElement:1,Lo=Et.get(at).currentProgram.getUniforms();for(let li=0;li<ve;li++)Lo.setValue(P,"_gl_DrawID",li),Ve.render(ee[li]/ci,$e[li])}else if($.isInstancedMesh)Ve.renderInstances(me,rn,$.count);else if(rt.isInstancedBufferGeometry){let ee=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,$e=Math.min(rt.instanceCount,ee);Ve.renderInstances(me,rn,$e)}else Ve.render(me,rn)};function We(L,J,rt){L.transparent===!0&&L.side===Ce&&L.forceSinglePass===!1?(L.side=Cn,L.needsUpdate=!0,yl(L,J,rt),L.side=As,L.needsUpdate=!0,yl(L,J,rt),L.side=Ce):yl(L,J,rt)}this.compile=function(L,J,rt=null){rt===null&&(rt=L),m=Dt.get(rt),m.init(J),b.push(m),rt.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),L!==rt&&L.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();let at=new Set;return L.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Tt=$.material;if(Tt)if(Array.isArray(Tt))for(let Ft=0;Ft<Tt.length;Ft++){let jt=Tt[Ft];We(jt,rt,$),at.add(jt)}else We(Tt,rt,$),at.add(Tt)}),m=b.pop(),at},this.compileAsync=function(L,J,rt=null){let at=this.compile(L,J,rt);return new Promise($=>{function Tt(){if(at.forEach(function(Ft){Et.get(Ft).currentProgram.isReady()&&at.delete(Ft)}),at.size===0){$(L);return}setTimeout(Tt,10)}mt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Ee=null;function gs(L){Ee&&Ee(L)}function es(){Or.stop()}function kd(){Or.start()}let Or=new Um;Or.setAnimationLoop(gs),typeof self<"u"&&Or.setContext(self),this.setAnimationLoop=function(L){Ee=L,At.setAnimationLoop(L),L===null?Or.stop():Or.start()},At.addEventListener("sessionstart",es),At.addEventListener("sessionend",kd),this.render=function(L,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(J),J=At.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,J,A),m=Dt.get(L,b.length),m.init(J),b.push(m),B.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Y.setFromProjectionMatrix(B,Bi,J.reversedDepth),z=this.localClippingEnabled,j=gt.init(this.clippingPlanes,z),x=tt.get(L,_.length),x.init(),_.push(x),At.enabled===!0&&At.isPresenting===!0){let Tt=y.xr.getDepthSensingMesh();Tt!==null&&au(Tt,J,-1/0,y.sortObjects)}au(L,J,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(st,lt),Lt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Lt&&zt.addToRenderList(x,L),this.info.render.frame++,j===!0&&gt.beginShadows();let rt=m.state.shadowsArray;Nt.render(rt,L,J),j===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=x.opaque,$=x.transmissive;if(m.setupLights(),J.isArrayCamera){let Tt=J.cameras;if($.length>0)for(let Ft=0,jt=Tt.length;Ft<jt;Ft++){let Vt=Tt[Ft];Nd(at,$,L,Vt)}Lt&&zt.render(L);for(let Ft=0,jt=Tt.length;Ft<jt;Ft++){let Vt=Tt[Ft];Ud(x,L,Vt,Vt.viewport)}}else $.length>0&&Nd(at,$,L,J),Lt&&zt.render(L),Ud(x,L,J);A!==null&&w===0&&(Xt.updateMultisampleRenderTarget(A),Xt.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(y,L,J),It.resetDefaultState(),T=-1,S=null,b.pop(),b.length>0?(m=b[b.length-1],j===!0&&gt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function au(L,J,rt,at){if(L.visible===!1)return;if(L.layers.test(J.layers)){if(L.isGroup)rt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(J);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Y.intersectsSprite(L)){at&&dt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(B);let Ft=O.update(L),jt=L.material;jt.visible&&x.push(L,Ft,jt,rt,dt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Y.intersectsObject(L))){let Ft=O.update(L),jt=L.material;if(at&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),dt.copy(L.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),dt.copy(Ft.boundingSphere.center)),dt.applyMatrix4(L.matrixWorld).applyMatrix4(B)),Array.isArray(jt)){let Vt=Ft.groups;for(let ie=0,re=Vt.length;ie<re;ie++){let Kt=Vt[ie],me=jt[Kt.materialIndex];me&&me.visible&&x.push(L,Ft,me,rt,dt.z,Kt)}}else jt.visible&&x.push(L,Ft,jt,rt,dt.z,null)}}let Tt=L.children;for(let Ft=0,jt=Tt.length;Ft<jt;Ft++)au(Tt[Ft],J,rt,at)}function Ud(L,J,rt,at){let $=L.opaque,Tt=L.transmissive,Ft=L.transparent;m.setupLightsView(rt),j===!0&&gt.setGlobalState(y.clippingPlanes,rt),at&&pt.viewport(C.copy(at)),$.length>0&&xl($,J,rt),Tt.length>0&&xl(Tt,J,rt),Ft.length>0&&xl(Ft,J,rt),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Nd(L,J,rt,at){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[at.id]===void 0&&(m.state.transmissionRenderTarget[at.id]=new Ti(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?mr:Xi,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let Tt=m.state.transmissionRenderTarget[at.id],Ft=at.viewport||C;Tt.setSize(Ft.z*y.transmissionResolutionScale,Ft.w*y.transmissionResolutionScale);let jt=y.getRenderTarget(),Vt=y.getActiveCubeFace(),ie=y.getActiveMipmapLevel();y.setRenderTarget(Tt),y.getClearColor(D),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),Lt&&zt.render(rt);let re=y.toneMapping;y.toneMapping=Ds;let Kt=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),m.setupLightsView(at),j===!0&&gt.setGlobalState(y.clippingPlanes,at),xl(L,rt,at),Xt.updateMultisampleRenderTarget(Tt),Xt.updateRenderTargetMipmap(Tt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let Oe=0,rn=J.length;Oe<rn;Oe++){let Ye=J[Oe],Ve=Ye.object,ee=Ye.geometry,$e=Ye.material,ve=Ye.group;if($e.side===Ce&&Ve.layers.test(at.layers)){let ci=$e.side;$e.side=Cn,$e.needsUpdate=!0,Fd(Ve,rt,at,ee,$e,ve),$e.side=ci,$e.needsUpdate=!0,me=!0}}me===!0&&(Xt.updateMultisampleRenderTarget(Tt),Xt.updateRenderTargetMipmap(Tt))}y.setRenderTarget(jt,Vt,ie),y.setClearColor(D,U),Kt!==void 0&&(at.viewport=Kt),y.toneMapping=re}function xl(L,J,rt){let at=J.isScene===!0?J.overrideMaterial:null;for(let $=0,Tt=L.length;$<Tt;$++){let Ft=L[$],jt=Ft.object,Vt=Ft.geometry,ie=Ft.group,re=Ft.material;re.allowOverride===!0&&at!==null&&(re=at),jt.layers.test(rt.layers)&&Fd(jt,J,rt,Vt,re,ie)}}function Fd(L,J,rt,at,$,Tt){L.onBeforeRender(y,J,rt,at,$,Tt),L.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),$.onBeforeRender(y,J,rt,at,L,Tt),$.transparent===!0&&$.side===Ce&&$.forceSinglePass===!1?($.side=Cn,$.needsUpdate=!0,y.renderBufferDirect(rt,J,at,$,L,Tt),$.side=As,$.needsUpdate=!0,y.renderBufferDirect(rt,J,at,$,L,Tt),$.side=Ce):y.renderBufferDirect(rt,J,at,$,L,Tt),L.onAfterRender(y,J,rt,at,$,Tt)}function yl(L,J,rt){J.isScene!==!0&&(J=ct);let at=Et.get(L),$=m.state.lights,Tt=m.state.shadowsArray,Ft=$.state.version,jt=Z.getParameters(L,$.state,Tt,J,rt),Vt=Z.getProgramCacheKey(jt),ie=at.programs;at.environment=L.isMeshStandardMaterial?J.environment:null,at.fog=J.fog,at.envMap=(L.isMeshStandardMaterial?Fe:Se).get(L.envMap||at.environment),at.envMapRotation=at.environment!==null&&L.envMap===null?J.environmentRotation:L.envMapRotation,ie===void 0&&(L.addEventListener("dispose",xt),ie=new Map,at.programs=ie);let re=ie.get(Vt);if(re!==void 0){if(at.currentProgram===re&&at.lightsStateVersion===Ft)return Bd(L,jt),re}else jt.uniforms=Z.getUniforms(L),L.onBeforeCompile(jt,y),re=Z.acquireProgram(jt,Vt),ie.set(Vt,re),at.uniforms=jt.uniforms;let Kt=at.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Kt.clippingPlanes=gt.uniform),Bd(L,jt),at.needsLights=T2(L),at.lightsStateVersion=Ft,at.needsLights&&(Kt.ambientLightColor.value=$.state.ambient,Kt.lightProbe.value=$.state.probe,Kt.directionalLights.value=$.state.directional,Kt.directionalLightShadows.value=$.state.directionalShadow,Kt.spotLights.value=$.state.spot,Kt.spotLightShadows.value=$.state.spotShadow,Kt.rectAreaLights.value=$.state.rectArea,Kt.ltc_1.value=$.state.rectAreaLTC1,Kt.ltc_2.value=$.state.rectAreaLTC2,Kt.pointLights.value=$.state.point,Kt.pointLightShadows.value=$.state.pointShadow,Kt.hemisphereLights.value=$.state.hemi,Kt.directionalShadowMap.value=$.state.directionalShadowMap,Kt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Kt.spotShadowMap.value=$.state.spotShadowMap,Kt.spotLightMatrix.value=$.state.spotLightMatrix,Kt.spotLightMap.value=$.state.spotLightMap,Kt.pointShadowMap.value=$.state.pointShadowMap,Kt.pointShadowMatrix.value=$.state.pointShadowMatrix),at.currentProgram=re,at.uniformsList=null,re}function Od(L){if(L.uniformsList===null){let J=L.currentProgram.getUniforms();L.uniformsList=ga.seqWithValue(J.seq,L.uniforms)}return L.uniformsList}function Bd(L,J){let rt=Et.get(L);rt.outputColorSpace=J.outputColorSpace,rt.batching=J.batching,rt.batchingColor=J.batchingColor,rt.instancing=J.instancing,rt.instancingColor=J.instancingColor,rt.instancingMorph=J.instancingMorph,rt.skinning=J.skinning,rt.morphTargets=J.morphTargets,rt.morphNormals=J.morphNormals,rt.morphColors=J.morphColors,rt.morphTargetsCount=J.morphTargetsCount,rt.numClippingPlanes=J.numClippingPlanes,rt.numIntersection=J.numClipIntersection,rt.vertexAlphas=J.vertexAlphas,rt.vertexTangents=J.vertexTangents,rt.toneMapping=J.toneMapping}function S2(L,J,rt,at,$){J.isScene!==!0&&(J=ct),Xt.resetTextureUnits();let Tt=J.fog,Ft=at.isMeshStandardMaterial?J.environment:null,jt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:jr,Vt=(at.isMeshStandardMaterial?Fe:Se).get(at.envMap||Ft),ie=at.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,re=!!rt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Kt=!!rt.morphAttributes.position,me=!!rt.morphAttributes.normal,Oe=!!rt.morphAttributes.color,rn=Ds;at.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(rn=y.toneMapping);let Ye=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ve=Ye!==void 0?Ye.length:0,ee=Et.get(at),$e=m.state.lights;if(j===!0&&(z===!0||L!==S)){let Wn=L===S&&at.id===T;gt.setState(at,L,Wn)}let ve=!1;at.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==$e.state.version||ee.outputColorSpace!==jt||$.isBatchedMesh&&ee.batching===!1||!$.isBatchedMesh&&ee.batching===!0||$.isBatchedMesh&&ee.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&ee.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&ee.instancing===!1||!$.isInstancedMesh&&ee.instancing===!0||$.isSkinnedMesh&&ee.skinning===!1||!$.isSkinnedMesh&&ee.skinning===!0||$.isInstancedMesh&&ee.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ee.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ee.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ee.instancingMorph===!1&&$.morphTexture!==null||ee.envMap!==Vt||at.fog===!0&&ee.fog!==Tt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==gt.numPlanes||ee.numIntersection!==gt.numIntersection)||ee.vertexAlphas!==ie||ee.vertexTangents!==re||ee.morphTargets!==Kt||ee.morphNormals!==me||ee.morphColors!==Oe||ee.toneMapping!==rn||ee.morphTargetsCount!==Ve)&&(ve=!0):(ve=!0,ee.__version=at.version);let ci=ee.currentProgram;ve===!0&&(ci=yl(at,J,$));let Lo=!1,li=!1,Za=!1,Ke=ci.getUniforms(),Mi=ee.uniforms;if(pt.useProgram(ci.program)&&(Lo=!0,li=!0,Za=!0),at.id!==T&&(T=at.id,li=!0),Lo||S!==L){pt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ke.setValue(P,"projectionMatrix",L.projectionMatrix),Ke.setValue(P,"viewMatrix",L.matrixWorldInverse);let Kn=Ke.map.cameraPosition;Kn!==void 0&&Kn.setValue(P,it.setFromMatrixPosition(L.matrixWorld)),ut.logarithmicDepthBuffer&&Ke.setValue(P,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Ke.setValue(P,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,li=!0,Za=!0)}if($.isSkinnedMesh){Ke.setOptional(P,$,"bindMatrix"),Ke.setOptional(P,$,"bindMatrixInverse");let Wn=$.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Ke.setValue(P,"boneTexture",Wn.boneTexture,Xt))}$.isBatchedMesh&&(Ke.setOptional(P,$,"batchingTexture"),Ke.setValue(P,"batchingTexture",$._matricesTexture,Xt),Ke.setOptional(P,$,"batchingIdTexture"),Ke.setValue(P,"batchingIdTexture",$._indirectTexture,Xt),Ke.setOptional(P,$,"batchingColorTexture"),$._colorsTexture!==null&&Ke.setValue(P,"batchingColorTexture",$._colorsTexture,Xt));let Si=rt.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&vt.update($,rt,ci),(li||ee.receiveShadow!==$.receiveShadow)&&(ee.receiveShadow=$.receiveShadow,Ke.setValue(P,"receiveShadow",$.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(Mi.envMap.value=Vt,Mi.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&J.environment!==null&&(Mi.envMapIntensity.value=J.environmentIntensity),li&&(Ke.setValue(P,"toneMappingExposure",y.toneMappingExposure),ee.needsLights&&w2(Mi,Za),Tt&&at.fog===!0&&nt.refreshFogUniforms(Mi,Tt),nt.refreshMaterialUniforms(Mi,at,V,Q,m.state.transmissionRenderTarget[L.id]),ga.upload(P,Od(ee),Mi,Xt)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(ga.upload(P,Od(ee),Mi,Xt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Ke.setValue(P,"center",$.center),Ke.setValue(P,"modelViewMatrix",$.modelViewMatrix),Ke.setValue(P,"normalMatrix",$.normalMatrix),Ke.setValue(P,"modelMatrix",$.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let Wn=at.uniformsGroups;for(let Kn=0,cu=Wn.length;Kn<cu;Kn++){let Br=Wn[Kn];Bt.update(Br,ci),Bt.bind(Br,ci)}}return ci}function w2(L,J){L.ambientLightColor.needsUpdate=J,L.lightProbe.needsUpdate=J,L.directionalLights.needsUpdate=J,L.directionalLightShadows.needsUpdate=J,L.pointLights.needsUpdate=J,L.pointLightShadows.needsUpdate=J,L.spotLights.needsUpdate=J,L.spotLightShadows.needsUpdate=J,L.rectAreaLights.needsUpdate=J,L.hemisphereLights.needsUpdate=J}function T2(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,J,rt){let at=Et.get(L);at.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),Et.get(L.texture).__webglTexture=J,Et.get(L.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:rt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,J){let rt=Et.get(L);rt.__webglFramebuffer=J,rt.__useDefaultFramebuffer=J===void 0};let A2=P.createFramebuffer();this.setRenderTarget=function(L,J=0,rt=0){A=L,M=J,w=rt;let at=!0,$=null,Tt=!1,Ft=!1;if(L){let Vt=Et.get(L);if(Vt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(P.FRAMEBUFFER,null),at=!1;else if(Vt.__webglFramebuffer===void 0)Xt.setupRenderTarget(L);else if(Vt.__hasExternalTextures)Xt.rebindTextures(L,Et.get(L.texture).__webglTexture,Et.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Kt=L.depthTexture;if(Vt.__boundDepthTexture!==Kt){if(Kt!==null&&Et.has(Kt)&&(L.width!==Kt.image.width||L.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(L)}}let ie=L.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Ft=!0);let re=Et.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(re[J])?$=re[J][rt]:$=re[J],Tt=!0):L.samples>0&&Xt.useMultisampledRTT(L)===!1?$=Et.get(L).__webglMultisampledFramebuffer:Array.isArray(re)?$=re[rt]:$=re,C.copy(L.viewport),R.copy(L.scissor),F=L.scissorTest}else C.copy(ot).multiplyScalar(V).floor(),R.copy(yt).multiplyScalar(V).floor(),F=St;if(rt!==0&&($=A2),pt.bindFramebuffer(P.FRAMEBUFFER,$)&&at&&pt.drawBuffers(L,$),pt.viewport(C),pt.scissor(R),pt.setScissorTest(F),Tt){let Vt=Et.get(L.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+J,Vt.__webglTexture,rt)}else if(Ft){let Vt=J;for(let ie=0;ie<L.textures.length;ie++){let re=Et.get(L.textures[ie]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ie,re.__webglTexture,rt,Vt)}}else if(L!==null&&rt!==0){let Vt=Et.get(L.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vt.__webglTexture,rt)}T=-1},this.readRenderTargetPixels=function(L,J,rt,at,$,Tt,Ft,jt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Et.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ft!==void 0&&(Vt=Vt[Ft]),Vt){pt.bindFramebuffer(P.FRAMEBUFFER,Vt);try{let ie=L.textures[jt],re=ie.format,Kt=ie.type;if(!ut.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=L.width-at&&rt>=0&&rt<=L.height-$&&(L.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+jt),P.readPixels(J,rt,at,$,Zt.convert(re),Zt.convert(Kt),Tt))}finally{let ie=A!==null?Et.get(A).__webglFramebuffer:null;pt.bindFramebuffer(P.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(L,J,rt,at,$,Tt,Ft,jt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Et.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ft!==void 0&&(Vt=Vt[Ft]),Vt)if(J>=0&&J<=L.width-at&&rt>=0&&rt<=L.height-$){pt.bindFramebuffer(P.FRAMEBUFFER,Vt);let ie=L.textures[jt],re=ie.format,Kt=ie.type;if(!ut.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,me),P.bufferData(P.PIXEL_PACK_BUFFER,Tt.byteLength,P.STREAM_READ),L.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+jt),P.readPixels(J,rt,at,$,Zt.convert(re),Zt.convert(Kt),0);let Oe=A!==null?Et.get(A).__webglFramebuffer:null;pt.bindFramebuffer(P.FRAMEBUFFER,Oe);let rn=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await cm(P,rn,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,me),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Tt),P.deleteBuffer(me),P.deleteSync(rn),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,J=null,rt=0){let at=Math.pow(2,-rt),$=Math.floor(L.image.width*at),Tt=Math.floor(L.image.height*at),Ft=J!==null?J.x:0,jt=J!==null?J.y:0;Xt.setTexture2D(L,0),P.copyTexSubImage2D(P.TEXTURE_2D,rt,0,0,Ft,jt,$,Tt),pt.unbindTexture()};let E2=P.createFramebuffer(),C2=P.createFramebuffer();this.copyTextureToTexture=function(L,J,rt=null,at=null,$=0,Tt=null){Tt===null&&($!==0?(ta("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=$,$=0):Tt=0);let Ft,jt,Vt,ie,re,Kt,me,Oe,rn,Ye=L.isCompressedTexture?L.mipmaps[Tt]:L.image;if(rt!==null)Ft=rt.max.x-rt.min.x,jt=rt.max.y-rt.min.y,Vt=rt.isBox3?rt.max.z-rt.min.z:1,ie=rt.min.x,re=rt.min.y,Kt=rt.isBox3?rt.min.z:0;else{let Si=Math.pow(2,-$);Ft=Math.floor(Ye.width*Si),jt=Math.floor(Ye.height*Si),L.isDataArrayTexture?Vt=Ye.depth:L.isData3DTexture?Vt=Math.floor(Ye.depth*Si):Vt=1,ie=0,re=0,Kt=0}at!==null?(me=at.x,Oe=at.y,rn=at.z):(me=0,Oe=0,rn=0);let Ve=Zt.convert(J.format),ee=Zt.convert(J.type),$e;J.isData3DTexture?(Xt.setTexture3D(J,0),$e=P.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Xt.setTexture2DArray(J,0),$e=P.TEXTURE_2D_ARRAY):(Xt.setTexture2D(J,0),$e=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,J.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,J.unpackAlignment);let ve=P.getParameter(P.UNPACK_ROW_LENGTH),ci=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Lo=P.getParameter(P.UNPACK_SKIP_PIXELS),li=P.getParameter(P.UNPACK_SKIP_ROWS),Za=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ye.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ye.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ie),P.pixelStorei(P.UNPACK_SKIP_ROWS,re),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Kt);let Ke=L.isDataArrayTexture||L.isData3DTexture,Mi=J.isDataArrayTexture||J.isData3DTexture;if(L.isDepthTexture){let Si=Et.get(L),Wn=Et.get(J),Kn=Et.get(Si.__renderTarget),cu=Et.get(Wn.__renderTarget);pt.bindFramebuffer(P.READ_FRAMEBUFFER,Kn.__webglFramebuffer),pt.bindFramebuffer(P.DRAW_FRAMEBUFFER,cu.__webglFramebuffer);for(let Br=0;Br<Vt;Br++)Ke&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(L).__webglTexture,$,Kt+Br),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(J).__webglTexture,Tt,rn+Br)),P.blitFramebuffer(ie,re,Ft,jt,me,Oe,Ft,jt,P.DEPTH_BUFFER_BIT,P.NEAREST);pt.bindFramebuffer(P.READ_FRAMEBUFFER,null),pt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if($!==0||L.isRenderTargetTexture||Et.has(L)){let Si=Et.get(L),Wn=Et.get(J);pt.bindFramebuffer(P.READ_FRAMEBUFFER,E2),pt.bindFramebuffer(P.DRAW_FRAMEBUFFER,C2);for(let Kn=0;Kn<Vt;Kn++)Ke?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Si.__webglTexture,$,Kt+Kn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Si.__webglTexture,$),Mi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Wn.__webglTexture,Tt,rn+Kn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Wn.__webglTexture,Tt),$!==0?P.blitFramebuffer(ie,re,Ft,jt,me,Oe,Ft,jt,P.COLOR_BUFFER_BIT,P.NEAREST):Mi?P.copyTexSubImage3D($e,Tt,me,Oe,rn+Kn,ie,re,Ft,jt):P.copyTexSubImage2D($e,Tt,me,Oe,ie,re,Ft,jt);pt.bindFramebuffer(P.READ_FRAMEBUFFER,null),pt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Mi?L.isDataTexture||L.isData3DTexture?P.texSubImage3D($e,Tt,me,Oe,rn,Ft,jt,Vt,Ve,ee,Ye.data):J.isCompressedArrayTexture?P.compressedTexSubImage3D($e,Tt,me,Oe,rn,Ft,jt,Vt,Ve,Ye.data):P.texSubImage3D($e,Tt,me,Oe,rn,Ft,jt,Vt,Ve,ee,Ye):L.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Tt,me,Oe,Ft,jt,Ve,ee,Ye.data):L.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Tt,me,Oe,Ye.width,Ye.height,Ve,Ye.data):P.texSubImage2D(P.TEXTURE_2D,Tt,me,Oe,Ft,jt,Ve,ee,Ye);P.pixelStorei(P.UNPACK_ROW_LENGTH,ve),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ci),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Lo),P.pixelStorei(P.UNPACK_SKIP_ROWS,li),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Za),Tt===0&&J.generateMipmaps&&P.generateMipmap($e),pt.unbindTexture()},this.initRenderTarget=function(L){Et.get(L).__webglFramebuffer===void 0&&Xt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Xt.setTextureCube(L,0):L.isData3DTexture?Xt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Xt.setTexture2DArray(L,0):Xt.setTexture2D(L,0),pt.unbindTexture()},this.resetState=function(){M=0,w=0,A=null,pt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var gr={Attack:{name:"Accurate",move:"Thrust",bonus:3},Strength:{name:"Aggressive",bonus:3},Defense:{name:"Defensive",bonus:3}},_a={fists:{name:"Unarmed",hands:0,ticks:4,accuracy:0,power:0,reach:1.34},dagger:{name:"Wooden dagger",hands:1,ticks:3,accuracy:10,power:1,reach:1.49,length:.335},shortSword:{name:"Wooden short sword",hands:1,ticks:4,accuracy:18,power:2,reach:1.63,length:.63},longSword:{name:"Wooden longsword",hands:2,ticks:6,accuracy:24,power:4,reach:1.79,length:.98}},Nf={name:"Wooden shield",slot:"offhand",defense:24,about:"Strapped willow planks. Requires a one-handed weapon. +24 guard."},ao=["dagger","shortSword","longSword","shield"],g0=Object.fromEntries(ao.map(n=>{if(n==="shield")return[n,Nf];let t=_a[n];return[n,{name:t.name,slot:"weapon",about:(t.hands===1?"One hand":"Two hands")+" \xB7 "+(t.ticks*.6).toFixed(1)+"s \xB7 +"+t.accuracy+" accuracy \xB7 +"+t.power+" power."}]})),ri=n=>_a[n.equipment.weapon?.id??"fists"];function zm(n,t,e){let i=e?g0[e]?.slot??(e==="torch"?"offhand":null):null;if(e&&(!i||n.equipment[i]?.id!==e))return"That isn\u2019t equipped.";let s=e?null:n.bag[t],r=i??(s?.id==="torch"?"offhand":g0[s?.id]?.slot);if(!r)return"You can\u2019t equip that.";if(s?.id==="shield"&&ri(n).hands!==1)return"Equip a one-handed weapon first.";if(s&&r==="offhand"&&ri(n).hands===2)return"The longsword takes both hands.";let o={...n.equipment,[r]:s},a=n.bag.slice();s&&(a[t]=null);let l=[n.equipment[r]],c=_a[o.weapon?.id??"fists"].hands;o.offhand&&(c===2||!c&&o.offhand.id==="shield")&&(l.push(o.offhand),o.offhand=null);for(let h of l){if(!h)continue;let u=s&&!a[t]?t:a.indexOf(null);if(u<0)return"Make room in your bag first.";a[u]=h}n.equipment=o,n.bag=a}function Vm(n,t,...e){let i=t>=n.level,s=Math.min(1,Math.max(0,(t-n.level)/(n.mastery-n.level))),r=Math.round(n.base+(100-n.base)*s),o=n.ticks;for(let a of e)r+=a?.points??0,o+=a?.ticks??0;return{unlocked:i,chance:i?Math.max(0,Math.min(100,r)):0,ticks:Math.max(1,o)}}var x0=(n,t)=>t<n.chance/100;var as=28,ke={...g0,ash:{name:"Ash",stack:!0,about:"The cat has withdrawn his offer to help with the washing-up."},pork:{name:"Boar cut",about:"A thick cut of wild pork. Roast it at the quayside grill."},chop:{name:"Roast chop",food:6,about:"Crackling on one side. Charcoal on the other."},tusk:{name:"Boar tusk",about:"Ione buys these for the carver who makes her hairpins."},coin:{name:"Obols",stack:!0,about:"Good at any counter in Portus Debitum."},torch:{name:"Pitch torch",slot:"offhand",about:"Pine heartwood bound in pitch-soaked linen. Equip it to light the way."},line:{name:"Flax handline",about:"Enough for sardines. The fish stall keeps spare lines for newcomers."},rod:{name:"Reed rod",work:{Fishing:{points:4,ticks:-1}},about:"For sardines and mullet. Faster than a handline, with a better hook."},net:{name:"Weighted net",work:{Fishing:{points:8,ticks:-2}},about:"Unfurls at the cove for octopus. The fastest way to catch sardines."},bait:{name:"Sandworms",stack:!0,about:"One worm per cast at the outer pilings."},thyme:{name:"Wild thyme",stack:!0,about:"A pinch goes a long way on hot coals."},fish:{name:"Sardine",about:"Silver as a new coin. The wine bar pays four obols for it hot off the grill."},mullet:{name:"Red mullet",plural:"red mullet",about:"Two gold stripes along its flanks. Best with fresh thyme."},octopus:{name:"Octopus",plural:"octopuses",about:"You check the lid twice."},pearl:{name:"Rose pearl",about:"Found in the mouth of a fish under a feeding gull. Thaleia knows a buyer."},grilled:{name:"Grilled sardine",food:4,about:"Salty fingers for the rest of the day."},roast:{name:"Thyme mullet",plural:"thyme mullet",food:8,about:"A good reason to get up before sunrise."},skewer:{name:"Octopus skewer",food:14,about:"Crisp at the edges, tender in the middle."}},vn={shallows:{name:"Inner pier",catch:"fish",level:1,base:70,mastery:4,gear:["line","rod","net"],ticks:7,xp:12,point:[-7.1,-1.69],landing:[-7.1,-2.87]},pilings:{name:"Outer pilings",catch:"mullet",level:2,base:51,mastery:9,gear:["rod"],cost:{bait:1},ticks:8,xp:24,point:[-7.92,-5.43],landing:[-7.92,-4.31]},cove:{name:"Potter\u2019s cove",catch:"octopus",level:4,base:22,mastery:14,gear:["net"],ticks:9,xp:40,point:[-6.69,5.51],landing:[-5.14,5.62]}},_0={chop:{level:1,base:70,mastery:6,cost:{pork:1},ticks:5,xp:15},grilled:{level:1,base:80,mastery:4,cost:{fish:1},ticks:4,xp:12},roast:{level:2,base:65,mastery:9,cost:{mullet:1,thyme:1},ticks:5,xp:24},skewer:{level:4,base:55,mastery:12,cost:{octopus:1,thyme:1},ticks:6,xp:42}},ba={fish:{name:"Thaleia\u2019s stall",stock:{line:0,bait:1,rod:14,net:62,fish:5},buys:{fish:2,mullet:6,octopus:11,pearl:34},line:"I\u2019ll buy anything from the sea. Except sandals. I\u2019ve got my own."},fruit:{name:"Ione\u2019s stall",stock:{thyme:2,grilled:7},buys:{tusk:9,pork:3,fish:1,mullet:4,grilled:3,roast:8},line:"Rub a sprig between your fingers. There. Now imagine that on a mullet."},counter:{name:"The wine bar",stock:{grilled:6,roast:14,skewer:24},buys:{chop:7,grilled:4,roast:10,skewer:17,pearl:24},line:"The first table\u2019s still waiting on its supper. What have you got?"}},v0=["Fishing","Cooking",...Object.keys(gr),"Vitality"],Nn=n=>9+yr(n.xp.Vitality),Gm=n=>32*(n-1)*(n-1),yr=n=>1+Math.floor(Math.sqrt(n/32)),di=(n,t)=>n.bag.reduce((e,i)=>e+(i?.id===t?i.qty:0),0),Ov=n=>n.bag.filter(Boolean).length,va=n=>Number.isSafeInteger(n)&&n>0&&n<=1e8;function Bv(){let n=Array(as).fill(null);return n[0]={id:"line",qty:1},n[1]={id:"torch",qty:1},{equipment:{weapon:null,offhand:null},hp:10,style:"Attack",vitalityRemainder:0,issued:!1,bag:n,xp:Object.fromEntries(v0.map(t=>[t,0])),fed:0,pending:0,paid:!1,casts:0,tick:0,ground:[],breakfast:"new",credit:!1,shrine:!1}}var zv=["new","errand","story","bowl","watch","refund","jar","hired","regulars"];function Wm(n){let t=Bv();if(!n||!Array.isArray(n.bag)||n.bag.length!==as)return t;let e=r=>Object.hasOwn(ke,r?.id)&&va(r.qty)&&(ke[r.id].stack||r.qty===1);t.bag=n.bag.map(r=>e(r)?{id:r.id,qty:r.qty}:null);for(let r of["fed","pending","casts","tick"])va(n[r])&&(t[r]=n[r]);for(let r of["credit","paid","shrine"])t[r]=n[r]===!0;for(let r of v0)va(n.xp?.[r])&&(t.xp[r]=n.xp[r]);zv.includes(n.breakfast)&&(t.breakfast=n.breakfast),Array.isArray(n.ground)&&(t.ground=n.ground.filter(r=>e(r)&&Array.isArray(r.point)&&r.point.length===2&&r.point.every(Number.isFinite)).slice(0,as)),t.issued=n.issued===!0,Object.hasOwn(gr,n.style)&&(t.style=n.style),t.hp=va(n.hp)?Math.min(n.hp,Nn(t)):Nn(t),t.vitalityRemainder=va(n.vitalityRemainder)?n.vitalityRemainder%3:0;let i=n.equipment?.weapon;e(i)&&ke[i.id].slot==="weapon"&&(t.equipment.weapon={id:i.id,qty:1});let s=n.equipment?.offhand;if(e(s)&&ke[s.id].slot==="offhand"&&ri(t).hands!==2&&(s.id!=="shield"||ri(t).hands===1)&&(t.equipment.offhand={id:s.id,qty:1}),!n.equipment&&!di(t,"torch")&&!t.ground.some(r=>r.id==="torch")){let r=t.bag.indexOf(null),o={id:"torch",qty:1};r<0?t.equipment.offhand=o:t.bag[r]=o}return t}function xr(n,t={},e={}){let i=n.bag.map(s=>s&&{...s});for(let[s,r]of Object.entries(t)){let o=r;for(let a=0;a<i.length&&o;a++){if(i[a]?.id!==s)continue;let l=Math.min(o,i[a].qty);o-=l,(i[a].qty-=l)||(i[a]=null)}if(o)return"You need "+r+" "+ke[s].name.toLowerCase()+"."}for(let[s,r]of Object.entries(e)){let o=r;if(!o)continue;let a=ke[s].stack,l=a&&i.find(c=>c?.id===s);if(l){l.qty+=o;continue}for(;o>0;){let c=i.indexOf(null);if(c<0)return"Bag full. Sell or drop something to make room.";let h=a?o:1;i[c]={id:s,qty:h},o-=h}}n.bag=i}function Us(n,t=0){t&&!n.paid&&(n.pending+=t,n.paid=!0),n.pending&&!xr(n,{},{coin:n.pending})&&(n.pending=0)}function Ff(n,t,e,i){let s=ba[t],r=(i?s?.buys:s?.stock)?.[e];return Number.isFinite(r)?i&&t==="fish"&&e==="fish"&&n.credit?r+1:r:null}var Hm=Object.keys(vn),Bc=n=>Hm[Math.floor(n/50)%Hm.length],y0={catch:{skill:"Fishing",rules:vn,output:n=>n.catch,result:"caught",reward:Vv,missingTool:n=>"Get a "+ke[n.gear[0]].name.toLowerCase()+" at the fish stall.",full:"Bag full. Sell your catch at the fish stall."},cook:{skill:"Cooking",rules:_0,result:"cooked",failure:"ash",defaultStation:"hearth",stations:{hearth:{points:0}}}};function co(n,t,e,i){let s=Object.hasOwn(y0,t)&&y0[t];if(!s||!Object.hasOwn(s.rules,e))return{error:"Unknown task."};let{skill:r,rules:o,stations:a,defaultStation:l}=s,c=i??l;if(c!=null&&(!a||!Object.hasOwn(a,c)))return{error:"You can\u2019t do that here."};let h=o[e],u=h.gear?.findLast(p=>di(n,p)),d=Vm(h,yr(n.xp[r]),ke[u]?.work?.[r],a?.[c]),f;if(!d.unlocked)f="Requires "+r+" level "+h.level+".";else if(h.gear&&!u)f=s.missingTool(h);else{for(let[p,g]of Object.entries(h.cost??{}))if(di(n,p)<g){f="Missing "+ke[p].name.toLowerCase()+".";break}!f&&s.full&&Ov(n)===as&&(f=s.full)}return{...d,skill:r,tool:u,error:f}}function Vv(n,t,e){let i=Bc(n.tick)===t;n.casts++;let s=i&&n.casts%7===0,r=i&&!xr(n,{},{[s?"pearl":e.catch]:1}),o=e.xp+(i?e.xp/2:0)+(n.fed?e.xp/4:0);return n.fed&&n.fed--,{xp:o,quantity:r&&!s?2:1,pearl:!!(r&&s)}}function Hv(n,{type:t,id:e,station:i},s){let r=co(n,t,e,i);if(r.error)return{error:r.error};let o=y0[t],a=o.rules[e],l=x0(r,s()),c=l?o.output?.(a)??e:o.failure,h=xr(n,a.cost,c?{[c]:1}:{});if(h)return{error:h};if(!l)return{failed:!0,residue:c};let u=o.reward?.(n,e,a)??{};return{[o.result]:c,...u,...b0(n,o.skill,u.xp??a.xp)}}function b0(n,t,e){let i=yr(n.xp[t]);n.xp[t]+=e;let s=yr(n.xp[t]);return{skill:t,xp:e,level:s,up:i<s}}function _r(n,t,e=Math.random){let{type:i,id:s,shop:r,index:o}=t;if(Object.hasOwn(y0,i))return Hv(n,t,e);let a=Number.isInteger(o)?n.bag[o]:null;switch(i){case"buy":case"sell":{let l=i==="sell",c=t.qty??1,h=Ff(n,r,s,l);if(h===null||!va(c)||c>1e4)return{error:"That trade isn\u2019t available."};if(!l&&["rod","net","line"].includes(s)&&(c>1||di(n,s)))return{error:"You already have that tool."};let u={[s]:c},d={coin:h*c},f=xr(n,l?u:d,l?d:u);return f?{error:f}:(Us(n),{text:(l?"Sold ":"Bought ")+c+" \xD7 "+ke[s].name+" \xB7 "+(l?"+":"\u2212")+c*h+" obols"})}case"kit":return n.issued?{error:"You already have the practice set."}:xr(n,{},Object.fromEntries(ao.map(c=>[c,1])))?{error:"Free four bag slots for the practice set."}:(n.issued=!0,{});case"stance":return Object.hasOwn(gr,s)?(n.style=s,{}):{error:"Unknown attack style."};case"equip":case"unequip":{if(i==="unequip"&&!s)return{error:"That isn\u2019t equipped."};if(i==="equip"&&!a)return{error:"Choose an item."};let l=zm(n,o,i==="unequip"?s:null);return l?{error:l}:(Us(n),{})}case"move":return!a||!Number.isInteger(t.to)||t.to<0||t.to>=as?{error:"Choose another slot."}:([n.bag[o],n.bag[t.to]]=[n.bag[t.to],a],{});case"drop":return!a||!Array.isArray(t.point)||t.point.length!==2||!t.point.every(Number.isFinite)||n.ground.length>=as?{error:"Pick something up first."}:(n.ground.push({...a,point:t.point.slice()}),n.bag[o]=null,Us(n),{text:"Dropped "+ke[a.id].name+"."});case"pickup":{let l=n.ground[o];if(!l||!Number.isInteger(o))return{error:"That\u2019s no longer there."};let c=xr(n,{},{[l.id]:l.qty});return c?{error:c}:(n.ground.splice(o,1),{text:"Picked up "+ke[l.id].name+"."})}case"eat":{let l=ke[a?.id]?.food;if(!l)return{error:"That isn\u2019t a meal."};n.bag[o]=null;let c=Math.min(Nn(n)-n.hp,l);return n.hp+=c,n.fed+=l,Us(n),c?{text:"You recover "+c+" health."}:{text:"+25% Fishing XP for the next "+n.fed+" catches."}}case"breakfast":{let c={new:{take:"errand"},errand:{hear:"story",pool:"bowl",return:"refund"},story:{pool:"bowl",return:"refund",hire:"watch"},bowl:{feed:"jar"},watch:{feed:"hired"},refund:{return:"regulars"}}[n.breakfast]?.[t.choice];if(typeof c!="string")return{error:"That errand has changed."};if(t.choice==="feed"&&!t.stall){let h=xr(n,{fish:1});if(h)return{error:h}}if(n.breakfast=c,["jar","hired","regulars"].includes(c)){n.credit=!0;let h=!!xr(n,{},{grilled:1});return h&&(n.pending+=4),Us(n),{text:"Thaleia now pays 3 obols per sardine. "+(h?"4 obols held for a free slot.":"She wrapped up a grilled sardine for you.")}}return{}}default:return{error:"Unknown action."}}}var Zm=[-2,26],Xm={boar:{name:"Wild boar",level:3,hp:9,guard:8,attack:7,max:2,ticks:5,size:1,loot:[["pork",1],["tusk",.26]],examine:"It has dug up the boundary stone. Nobody has volunteered to put it back."},tusker:{name:"Old Tusk",level:7,hp:19,guard:13,attack:12,max:3,ticks:5,size:1.24,loot:[["pork",1],["tusk",1]],charge:5,examine:"The orchard wall has a gap exactly his width."}},Gv=[["boar",.7,25.8],["boar",3.45,29.1],["boar",-2.6,32.6],["boar",.9,36.8],["tusker",7.6,35.6]],Ma=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]),qm=(n,t)=>Math.atan2(t[0]-n[0],t[1]-n[1]),jm=n=>(n.size-1)*.85,Bf=(n,t)=>ri(n).reach+jm(t),Of=1.8;function M0(n){let t=ri(n),e=s=>yr(n.xp[s])+8+(s===n.style?gr[s].bonus:0),i=n.equipment.offhand?.id==="shield"?Nf.defense:0;return{attack:e("Attack")*(64+t.accuracy),guard:e("Defense")*(64+i),max:1+t.power+Math.floor((e("Strength")-9)/3),ticks:t.ticks,reach:t.reach}}function Wv(n,t){return n>t?1-(t+2)/(2*(n+1)):n/(2*(t+1))}function Ym(n,t,e,i){return n()<Wv(t,e)?1+Math.floor(n()*i):0}function Xv(n,t,e){if(!e)return[];let i=Nn(n),s=e*4+n.vitalityRemainder;n.vitalityRemainder=s%3;let r=[b0(n,t,4*e),b0(n,"Vitality",Math.floor(s/3))];return n.hp+=Nn(n)-i,r}function Jm(n,t,e=Math.random){let i=Gv.map(([b,y,v],M)=>({id:"game-"+M,type:b,spec:Xm[b],home:[y,v],point:[y,v],yaw:M*1.8,hp:Xm[b].hp,next:0,dead:0,steps:0,rest:3+M*2,goal:null})),s=null,r=!1,o=null,a=null,l=0,c=0,h=0,u=0,d=(b,y,v)=>Ma(b,y.point)<=v+.21+jm(y.spec)&&t.clear(b,y.point);function f(){s&&(s.rest=c+5),s=null,r=!1,o=a=null}function p(){r=!1,o=null}function g(b,y){let v=i.find(M=>M.id===b);return!v||v.dead||!d(y,v,Of)?!1:(s!==v&&(f(),s=v,v.goal=null,v.steps=0,v.next=Math.max(v.next,c+3)),r=!0,!0)}function x(b,y,v){let M=Ma(b.point,y);if(M<.001)return;let w=Math.min(1,v/M),A=b.point.map((T,S)=>T+(y[S]-T)*w);if(!t.clear(b.point,A)){b.goal=null;return}b.yaw=qm(b.point,y),b.point=A}function m(b,y,v){if(b.dead){if(c<b.dead)return;b.dead=0,b.point=b.home.slice(),b.hp=b.spec.hp,b.rest=c+4}if(!(v===b.id||c<b.rest)){if(b.hp<b.spec.hp&&b.hp++,!b.goal){let M=(y*7+c)*2.39996,w=1.34+.51*Math.sin(M*4),A=[b.home[0]+Math.sin(M)*w,b.home[1]+Math.cos(M)*w];b.goal=t.clear(b.point,A)?A:b.home.slice()}x(b,b.goal,.33),(!b.goal||Ma(b.point,b.goal)<.01)&&(b.goal=null,b.rest=c+5+(c+y)%8)}}function _(b,y,v){if(b<=c)return[];c=b;let M=[];if(i.forEach((R,F)=>{R!==s&&m(R,F,v)}),!s)return c>=u&&n.hp<Nn(n)&&(n.hp++,u=c+9,M.push({type:"heal"})),M;let w=s,A=w.spec;u=c+12;let T=Ma(y,w.point);if(T>5||Ma(y,w.home)>6||!t.clear(y,w.point))return f(),[{type:"escape"}];let S=(R,F={})=>M.push({type:R,id:w.id,...F});if(w.yaw=qm(w.point,a?.aim??y),o&&c>=o.at){if(d(y,w,o.reach)){let R=Math.min(w.hp,Ym(e,o.attack,A.guard*64,o.max));if(w.hp-=R,S("strike",{damage:R,gains:Xv(n,o.style,R)}),!w.hp){w.dead=c+24;let F=[];for(let[D,U]of A.loot)e()<U&&F.push(D);return S("slain",{drops:F}),f(),M}}o=null}if(a&&c>=a.at){let R=a.aim,F=R?Ma(y,R)<.89:d(y,w,Of),D=F?R?A.charge:Ym(e,A.attack*64,M0(n).guard,A.max):0;if(n.hp=Math.max(0,n.hp-D),S("hurt",{damage:D,avoided:!F,blocked:F&&D===0}),a=null,!n.hp)return n.hp=Nn(n),w.hp=A.hp,f(),S("defeat"),M}if(!r&&v===w.id)return M;let C=Bf(n,A);if(!a&&r&&T<C-.12&&T>.001&&x(w,y,Math.max(-.38,T-C)),!a&&!d(y,w,ri(n).reach))return!r&&T>3.2?(f(),S("escape"),M):(x(w,y,Math.min(.72,Math.max(0,T-C))),M);if(r&&!o&&c>=l&&d(y,w,ri(n).reach)){let R=M0(n);o={...R,style:n.style,at:c+1},l=c+R.ticks,S("swing",{weapon:n.equipment.weapon?.id,style:n.style})}if(!a&&c>=w.next&&d(y,w,Of)){let R=A.charge&&++w.steps%3===2;a={at:c+(R?3:1),aim:R?y.slice():null},w.next=c+A.ticks+(R?2:0),S(R?"charge":"lunge",{aim:a.aim})}return M}return{herd:i,engage:g,interrupt:p,step:_,leave:f,get active(){return s},get attacking(){return r},get canEat(){return c>=h},eat(){h=c+3,s&&(l=Math.max(c,l)+2)}}}var zc={value:0};function cs(n,t,e=1){let i=typeof t=="function"?t:s=>Math.max(0,t-s.y)*e;return n.traverse(s=>{s.isMesh&&(s.userData.wind=i)}),n}function Qm(n){n.uniforms.harborTime=zc,n.vertexShader=`attribute float freeEdge;
uniform float harborTime;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
if(abs(freeEdge)>0.00001){
  vec3 p = (modelMatrix*vec4(position,1.)).xyz;
  float phase = dot(p.xz,vec2(1.7,.83));
  float f = abs(freeEdge);
  float gust = .62+.38*sin(harborTime*1.42-.56*phase);
  float wave = sin(3.5*harborTime-1.65*phase-3.8*f)
             +.34*sin(6.1*harborTime-3.8*phase-5.4*f);
  float bend = f*gust*(.065+.055*wave);
  if(freeEdge>0.) transformed.z += bend;
  else transformed.x += bend;
  transformed.y += .55*abs(bend)*gust;
}`)}var $m=new aa({depthPacking:l0,side:Ce});$m.onBeforeCompile=Qm;var S0;function Km(n,t){if(!S0){let e=n.material;S0=e.clone(),S0.onBeforeCompile=(i,s)=>{e.onBeforeCompile(i,s),Qm(i)}}n.geometry.setAttribute("freeEdge",new Qe(t,1)),n.material=S0,n.customDepthMaterial=$m}var ft=Math.PI,Ct=ft*2,k=Math.sin,q=Math.cos,_t=(...n)=>new X(...n),Gt=(n,t,e)=>Math.max(t,Math.min(n,e));function Ue(n=92){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function G(n,t=0,e=0,i=0,s=0){let r=new ws;return r.position.set(t,e,i),r.rotation.y=s,n?.add(r),r}var t1=new si({vertexColors:!0,roughness:.91,side:Ce}),qv=new lr().toNonIndexed(),Yv=new ur(1,0),Zv=new ur(1,1);function bn(n,t,e,i=0,s=0,r=0){let o=new pe(t,e);return n.add(o),o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,o}function Vf(n,t,e,i,s,r,o=1,a=1,l=1){let c=bn(n,e,t1,i,s,r);return c.scale.set(o,a,l),c.userData.pigment=new Ht(t),c}var H=(n,t,e,i,s,r,o,a)=>Vf(n,t,qv,e,i,s,r,o,a),K=(n,t,e,i,s,r,o=r,a=r,l=!1)=>Vf(n,t,l?Zv:Yv,e,i,s,r,o,a);function $t(n,t,e){let i=new be;return i.setAttribute("position",new se(e.flat(),3)),i.computeVertexNormals(),Vf(n,t,i,0,0,0)}function tn(n,t,e,i=10,s=ft/i){let r=[],o=e.map(([a,l,c=l,h=0,u=0,d=0])=>Array.from({length:i},(f,p)=>{let g=p*Ct/i+s+d;return[h+l*k(g),a,u+c*q(g)]}));for(let a=1;a<o.length;a++){let l=o[a-1],c=o[a];for(let h=0;h<i;h++){let u=(h+1)%i;r.push(l[h],l[u],c[h],c[h],l[u],c[u]),a===1&&h&&u&&r.push(l[0],l[u],l[h]),a===o.length-1&&h&&u&&r.push(c[0],c[h],c[u])}}return $t(n,t,r)}function et(n,t,e,i,s,r,o,a=r,l=12){let c=tn(n,t,[[-o/2,r],[o/2,a]],l);return c.position.set(e,i,s),c}function ht(n,t,e,i,s,r=s,o=7){let a=_t(...e),l=_t(...i),c=a.clone().lerp(l,.5),h=et(n,t,c.x,c.y,c.z,s,a.distanceTo(l),r,o);return h.quaternion.setFromUnitVectors(_t(0,1,0),l.sub(a).normalize()),h}function we(n,t,e,i,s=i,r=7){for(let o=1;o<e.length;o++)ht(n,t,e[o-1],e[o],i+(s-i)*(o-1)/(e.length-1),i+(s-i)*o/(e.length-1),r)}function Ot(n){let t=0,e=[];n.traverse(d=>{d.isMesh&&(e.push(d),t+=d.geometry.attributes.position.count)});let i=e.some(d=>d.userData.wind||d.geometry.attributes.freeEdge)?new Float32Array(t):null,s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Float32Array(t*3),a=_t(),l=new de,c=new le;n.updateWorldMatrix(!0,!0);let h=n.matrixWorld.clone().invert(),u=0;for(let d of e){l.multiplyMatrices(h,d.matrixWorld),c.getNormalMatrix(l);let{position:f,normal:p,color:g}=d.geometry.attributes,x=d.userData.pigment;for(let m=0;m<f.count;m++)a.fromBufferAttribute(f,m).applyMatrix4(l),a.toArray(s,u),i&&(i[u/3]=d.userData.wind?.(a)??d.geometry.attributes.freeEdge?.getX(m)??0),a.fromBufferAttribute(p,m).applyNormalMatrix(c).toArray(r,u),g?a.fromBufferAttribute(g,m).toArray(o,u):x.toArray(o,u),u+=3}if(n.clear(),t){let d=new be;for(let[p,g]of Object.entries({position:s,normal:r,color:o}))d.setAttribute(p,new Qe(g,3));let f=bn(n,d,t1);i&&Km(f,i)}return n}var zf;function ls(n,t,e,i,s,r=s){if(!zf){let a=document.createElement("canvas");a.width=a.height=64;let l=a.getContext("2d"),c=l.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(40,18,24,.56)"),c.addColorStop(.55,"rgba(51,26,21,.22)"),c.addColorStop(1,"rgba(61,42,40,0)"),l.fillStyle=c,l.fillRect(0,0,64,64),zf=new De({map:new En(a),transparent:!0,depthWrite:!1})}let o=bn(n,new ln(s,r),zf,t,e,i);return o.castShadow=o.receiveShadow=!1,o.rotation.x=-ft/2,o}function w0(n){n.traverse(t=>t.geometry?.dispose()),n.removeFromParent()}var Re=(n,t=1)=>new Ht(n).multiplyScalar(t),lo=(n,t,e)=>new Ht(n).lerp(new Ht(t),e),Fn="#773e20",Yi="#472519",Mn="#d69236",Ns="#ffd577";var Hf=new Map;function jv(n,t){if(!Hf.has(t)){let s=Ue(4831),r=new Uint8Array(16384*4);for(let l=0;l<16384;l++){let h=255-(t?14*((l+(l>>7))%2)+7*((l>>7)%3):0)-s()*(t?56:39);r.set([h,h,h,255],4*l)}let o=new ss(r,128,128);o.wrapS=o.wrapT=is,o.generateMipmaps=!0,o.minFilter=Ai,o.magFilter=An,o.needsUpdate=!0;let a=n.material.clone();a.map=o,a.color.multiplyScalar(1.025),Hf.set(t,a)}n.material=Hf.get(t);let e=n.geometry.attributes.position,i=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let r=t?2.77:4.53;i[2*s]=r*(e.getX(s)+e.getZ(s)*.74),i[2*s+1]=r*(e.getY(s)-e.getZ(s)*.33)}n.geometry.setAttribute("uv",new se(i,2))}function Yn(n,t,e){let i=G(n);return i.name=t,e(i),Ot(i),jv(i.children[0],["linen","bordered","apron","Scarf ends","Tunic hem"].includes(t)),i}function Zi(n,t,e,{closed:i=!0,cap:s=i}={}){let r=[],o=[],a=[],l=Re(t),c=e[0].length,h=(...g)=>{for(let x of g){r.push(x),o.push([x[0],x[1],x[2]]);let m=x[3]??1;a.push(l.r*m,l.g*m,l.b*m)}};for(let g=1;g<e.length;g++){let x=e[g-1],m=e[g];for(let _=0;_<(i?c:c-1);_++){let b=(_+1)%c;(g+_)%2?(h(x[_],x[b],m[_]),h(x[b],m[b],m[_])):(h(x[_],x[b],m[b]),h(x[_],m[b],m[_])),s&&_>0&&b&&(g===1&&h(x[0],x[b],x[_]),g===e.length-1&&h(m[0],m[_],m[b]))}}let u=$t(n,t,o),d=u.geometry.attributes.normal,f=new Map,p=_t();for(let g=0;g<r.length;g++){let x=r[g];f.has(x)||f.set(x,_t()),f.get(x).add(p.fromBufferAttribute(d,g))}for(let g of f.values())g.normalize();for(let g=0;g<r.length;g++){let x=f.get(r[g]);p.fromBufferAttribute(d,g),p.dot(x)>.46&&p.lerp(x,i?.265:.155).normalize(),d.setXYZ(g,p.x,p.y,p.z)}return u.geometry.setAttribute("color",new se(a,3)),u}function Ne(n,t,e,i=12,s=null,r=!0){return Zi(n,t,e.map(([o,a,l=a,c=0,h=0,u=1],d)=>Array.from({length:i},(f,p)=>{let g=Ct*p/i,x=[c+a*k(g),o,h+l*q(g),u];return s?s(x,g,d,p):x})),{cap:r})}function Me(n,t,e,i=7,s=[0,0,1]){let r=_t(...s),o=e.map(l=>_t(l[0],l[1],l[2])),a=e.map(([l,c,h,u,d=u,f=1],p)=>{let g=o[Math.min(p+1,o.length-1)].clone().sub(o[Math.max(p-1,0)]).normalize();Math.abs(g.dot(r))>.998&&(r=Math.abs(g.x)<.8?_t(1,0,0):_t(0,1,0));let x=g.clone().cross(r).normalize();return r=x.clone().cross(g).normalize(),Array.from({length:i},(m,_)=>{let b=Ct*(_+.5)/i;return[...o[p].clone().addScaledVector(x,u*k(b)).addScaledVector(r,d*q(b)).toArray(),f*(.94+.06*q(b))]})});return Zi(n,t,a)}function ji(n,t,e){return Zi(n,t,e,{closed:!1})}var ho=n=>Gt(n,0,1);var Jv="#be7136",e1="#fdc779",Sa="#63351e",Gf="#934622",vr="#d79342",wa={offset:.178,radius:.023};function Wf(n){let t=G(n,.048,0,.094);t.name="Forearm strap";let e=[[.085,0],[.077,-.098]];for(let i=1;i<=12;i++)e.push([.077*q(ft*i/12),-.098-.077*k(ft*i/12)]);e.push([-.085,0]);for(let i=1;i<e.length;i++){let[s,r]=e[i-1],[o,a]=e[i],l=H(t,Sa,0,(s+o)/2,(r+a)/2,.064,Math.hypot(o-s,a-r)+.004,.012);l.rotation.x=Math.atan2(a-r,o-s);for(let c of[-1,1])ht(t,Gf,[c*.026,s,r-.005],[c*.026,o,a-.005],.003)}for(let i of[-1,1]){H(t,Gf,0,.096*i,-.006,.071,.04,.014);for(let s of[-.022,.022])K(t,vr,s,.098*i,-.015,.006)}return t}function Xf(n,t){if(t==="shield"){let c=-wa.offset;et(n,Sa,c,0,0,wa.radius,.244);for(let u of[-1,1])et(n,vr,c,.092*u,0,.026,.013);for(let u of[-1,1])H(n,Sa,c,u*.11,.057,.042,.028,.118);for(let u=-3;u<=3;u++){let d=u*.074,f=Math.sqrt(.277**2-(Math.abs(d)+.037)**2);H(n,u%2?"#94552d":"#a86635",d,0,.103,.071,2*f,.01)}for(let u of[-1,1]){H(n,Sa,0,.117*u,.094,.432,.033,.017);for(let d of[-.19,.19])K(n,vr,d,.117*u,.083,.009)}let h=G(n,0,0,.104);h.rotation.x=ft/2,tn(h,"#643720",[[0,.29],[.028,.311],[.055,.307],[.061,.277]],24),et(h,vr,0,.053,0,.305,.016,.302,24),et(h,"#6c3218",0,.061,0,.275,.01,.274,24);for(let u=-4;u<=4;u++){let d=.06*u,f=(p,g)=>[p,.068,g*Math.sqrt(.272**2-p*p)];for(let p=-2;p<2;p++){let g=d+p*.0146,x=g+.0146,m=f(g,-1),_=f(g,1),b=f(x,1),y=f(x,-1);$t(h,u%2?"#b97438":"#ca8843",[m,_,b,b,y,m])}}for(let u=0;u<12;u++){let d=Ct*u/12;K(h,e1,.288*k(d),.065,.288*q(d),.012);let f=(p,g)=>[g*k(d+p),.07,g*q(d+p)];$t(h,u%2?"#91492b":"#f0bd63",[f(-.19,.083),f(.19,.083),f(0,u%2?.17:.225)])}tn(h,vr,[[.067,.107],[.078,.112],[.087,.092],[.118,.061],[.13,.024]],14);return}let e=_a[t],i=e.hands===2,s=i?-.314:-.128,r=.11,o=i?.151:.105;ht(n,Sa,[0,s,0],[0,r,0],.026);for(let c=s+.014;c<r-.008;c+=.031)et(n,Gf,0,c,0,.028,.025,.027,9).rotation.z=.1;et(n,Jv,0,s,0,.041,.042,.038,9),et(n,vr,0,s+.02,0,.042,.014,.043,9),H(n,Sa,0,r,0,o*2,.043,.053);for(let c of[-1,1])H(n,vr,c*o,r+.007,0,.028,.057,.059).rotation.z=c*.24,et(n,vr,0,r,.029*c,.022,.008,.022,8).rotation.x=ft/2;let a=e.length,l=[[.126,.038],[.169,.046],[.127+.73*a,t==="dagger"?.054:.036],[.127+a,.003]];for(let c=1;c<l.length;c++){let[h,u]=l[c-1],[d,f]=l[c];for(let p of[-1,1])for(let g of[-1,1]){let x=[0,h,.021*g],m=[p*u,h,0],_=[p*f,d,0],b=[0,d,(c===3?.003:.021)*g];$t(n,p*g>0?"#e7a95e":"#bf723a",[x,m,_,_,b,x]),ht(n,e1,m,_,.0035,.0035,4)}}for(let c of[-1,1])ht(n,"#935022",[0,.184,.021*c],[0,.123+a*.673,.021*c],.004,.001)}function n1(n,t){let e=G(n);Xf(e,t),e.rotation.x=ft/2,t==="shield"?(Wf(e),e.rotation.x=-ft/2):e.position.z=-_a[t].length*.44}var Vc={brass:["#fff8b2","#ffd560","#d48723","#874021"],bronze:["#ffe299","#dc9148","#a35426","#5c2920"],ash:["#ffd795","#be7941","#8c4325","#482018"],iron:["#fffbea","#c2dfe1","#7293a2","#354056"],flax:["#ffffd8","#f8db94","#cd9551","#85532b"],pine:["#c8f09a","#80bd69","#43835c","#1f4544"],plum:["#ffe0f6","#db91cd","#99558e","#55345e"],sea:["#88e8ed","#4595bb","#23537b","#152e4c"],jade:["#a5eee1","#4fb7ac","#286770","#193445"],reef:["#ffde87","#ff8d51","#cc4841","#752438"],rose:["#ffc6a4","#ed806d","#c14756","#642745"],wine:["#ffab87","#d6533f","#9f2d2c","#541b28"],roast:["#fff0a0","#ffb444","#c86626","#763429"]};function T0(n){return n>=50?3:n>=10?2:n>1?1:0}function i1(n){let t=[],e=[],i=[];for(let a=0;a<n;a++){let l=t.length/3;for(let c=0;c<=9;c++)for(let h=0;h<8;h++){let u=h*Ct/8,d=c/9;if(t.push(q(u),d,k(u)),e.push(a*2.4,a?1:0,a?.64+.22*k(a*4.3):1),c<9){let f=l+c*8+h,p=l+c*8+(h+1)%8;i.push(f,f+8,p,p,f+8,p+8)}}}let o=new be;return o.setAttribute("position",new se(t,3)),o.setAttribute("part",new se(e,3)),o.setIndex(i),o.boundingSphere=new zi(_t(0,.57,0),1.75),o}var Qv=i1(8),$v=i1(1);function Kv(n,t){return new _n({uniforms:{clock:n,seed:{value:t}},transparent:!0,side:Ce,depthWrite:!1,forceSinglePass:!0,vertexShader:`
   attribute vec3 part;
   uniform float clock,seed;
   varying float height,heat;
   void main(){
     float h=position.y, t=clock*5.+seed, a=part.x;
     float f=t+a*4.;
     float rise=1.+.134*sin(f*1.21)+.102*sin(f*2.17+h*2.3);
     float w=h*6.-f*1.7;
     float radius=(.29+.18*sin(h*4.1))*(1.-h)*(.91-part.y*.39)*(1.+.18*sin(w));
     vec2 origin=vec2(cos(a),sin(a))*part.y*.32*(1.-.26*h);
     vec2 bend=vec2(.18+.14*sin(w*.71),.105*cos(w*.93))*h*h;
     vec2 p=origin+position.xz*radius+bend;
     float y=h*rise*part.z;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,y,p.y,1.);
     height=h;heat=clamp(.87-h*.98-part.y*.185+.072*sin(w+position.x*2.),0.,1.);
   }`,fragmentShader:`
   varying float height,heat;
   void main(){
     vec3 rgb=mix(vec3(.97,.068,.002),vec3(1.,.42,.016),smoothstep(.06,.52,heat));
     rgb=mix(rgb,vec3(1.,.95,.46),smoothstep(.46,.84,heat));
     gl_FragColor=vec4(rgb,(1.-smoothstep(.77,1.,height))*.83);
     #include <colorspace_fragment>
   }`})}function tb(n,t,e){let i=new be,s=[];for(let a=0;a<16;a++)s.push(k(a*8.37)*.26,a/16,q(a*3.82)*.27);i.setAttribute("position",new se(s,3));let r=new _n({uniforms:{clock:t,seed:{value:e}},transparent:!0,depthWrite:!1,vertexShader:`uniform float clock,seed; varying float life;
   void main(){
     float f=fract(position.y+clock*(.61+position.x)+seed);
     vec3 p=vec3(position.x+f*(.39+.21*sin(7.*f+seed+position.y*15.)),.24+f*1.68,position.z+f*.28*sin(f*4.));
     vec4 eye=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*eye;
     gl_PointSize=clamp(31.*length(modelMatrix[1].xyz)/max(.5,-eye.z),1.,4.);
     life=1.-smoothstep(.33,1.,f);
   }`,fragmentShader:`varying float life;
     void main(){gl_FragColor=vec4(1.,.42+.28*life,.033,life*(1.-smoothstep(.15,.5,length(gl_PointCoord-.5))));
     #include <colorspace_fragment>
   }`}),o=new hr(i,r);o.renderOrder=3,n.add(o)}function eb(){let n=document.createElement("canvas");n.width=n.height=96;let t=n.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);for(let[i,s]of[[0,1],[.11,.62],[.32,.21],[.62,.048],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,96,96),new En(n)}function qf(n){let t=G(n);et(t,"#76452b",0,.103,0,.032,.71,.05,9);for(let e=0;e<6;e++)et(t,e%2?"#4e3024":"#a56837",0,-.153+e*.049,0,.043,.044,.043,9);for(let e of[-.227,.176,.379])et(t,"#e89945",0,e,0,.053,.032,.054,10);et(t,"#44261c",0,.452,0,.054,.156,.102,10);for(let e=0;e<5;e++)et(t,e%2?"#66351d":"#bd652a",0,.415+e*.032,0,.077+e*.006,.029,.085+e*.006,9);return Ot(t)}function s1(n){let t={value:0},e={value:0},i=[],s=[],r=eb(),o=Array.from({length:6},()=>{let M=new la("#ffab5a",0,7,1.7);return n.add(M),M});function a(M,w,A,T,S,C=!1){let R=new vc(new ra({map:r,color:"#ff982c",transparent:!0,blending:Ic,depthWrite:!1}));R.scale.setScalar(S),R.position.y=w,R.raycast=()=>{},R.renderOrder=2,M.add(R);let F={parent:M,power:A,range:T,onlyNight:C,glow:R,position:_t(),seed:i.length*3.427};return i.push(F),F}function l(M,w,A,T,S,C=!1){let R=G(M);R.scale.set(A,w,A);let F=a(M,w*.37,T,S,Math.max(A*3,w*2.64)),D=new pe(C?$v:Qv,Kv(t,F.seed));return D.renderOrder=1,R.add(D),C||(tb(R,t,F.seed),s.push(F)),F}let c=new De({color:"#976034"}),h=new Ht("#b97630"),u=new Ht("#ffde79"),d=new De({color:"#ffbd53",transparent:!0,opacity:0,depthWrite:!1}),f=new ln(.99,1.168);function p(M){let w=new pe(f,d);M.localToWorld(w.position.set(0,0,.037)),M.getWorldQuaternion(w.quaternion),n.add(w)}function g(M,w,A,T=0){let S=G(n,M,w,A,T);H(S,"#462f26",0,.1,0,.17,.59,.128),ht(S,"#524032",[0,.39,0],[0,.39,.51],.036),ht(S,"#4b3931",[0,.13,.02],[0,.39,.39],.029),ht(S,"#b98c4a",[0,.39,.43],[0,.237,.43],.022);for(let R of[-1,1]){et(S,"#83502c",0,R*.18,.43,.177,.062,.167,8);for(let F of[-1,1])H(S,"#543323",R*.087,0,.43+F*.087,.028,.352,.028)}et(S,"#ac6932",0,.227,.43,.189,.087,.037,8),Ot(S);let C=G(S,0,0,.43);C.add(new pe(new Tc(.12,.12,.32,8),c)),a(C,0,6.4,6.2,2.13,!0)}let x=qf(n),m=l(G(x,0,.55,0),.52,.271,4.9,6.1);m.handheld=!0;let _=new la("#ffad57",0,6.1,1.29);n.add(_);let b=_t(0,1,0),y=_t(),v=0;return{night:e,fires:s,flame:l,lantern:g,windowAt:p,torch:x,setNight(M){v=Number(M)},update(M,w,A,T,S){t.value=M,e.value+=Gt(v-e.value,-w*.97,w*.97);let C=e.value;c.color.copy(h).lerp(u,C),d.opacity=C*.91,x.visible=m.active=S,S&&(y.set(.35+.034*k(3*M),1,.29).normalize().applyQuaternion(T.root.getWorldQuaternion(x.quaternion)),x.position.copy(T.carryTorch(M,y)),x.quaternion.setFromUnitVectors(b,y)),_.intensity=0;let R=[];for(let D of i){let{glow:U,seed:N,onlyNight:Q,power:V,range:st}=D;if(D===m&&!S)continue;U.getWorldPosition(D.position);let lt=.95+.061*k(M*8+N)+.043*k(M*13.73-N)+.033*k(M*2.17),ot=A.distanceTo(D.position);U.material.opacity=lt*(Q?C*.51:.18+.22*C),D.strength=lt*V*(Q?C:.49+.51*C),D===m?(_.position.copy(D.position).addScaledVector(y,.21),_.intensity=D.strength):ot<st+16&&D.strength>0&&(D.weight=D.strength/(4+ot*ot),R.push(D))}R.sort((D,U)=>U.weight-D.weight);let F=R[o.length]?.weight??0;for(let[D,U]of o.entries()){let N=R[D];if(!N){U.intensity=0;continue}U.position.copy(N.position),U.distance=N.range,U.intensity=N.strength*Gt(3*(1-F/N.weight),0,1)}}}}var{brass:Fs,bronze:r1,ash:uo,iron:Ta,flax:Ci,jade:o1,sea:nb,pine:Yf,reef:Zf,plum:c1,rose:Hc,wine:Jf,roast:jf}=Vc,E0="#352029";function ib(n,t){let e=[[[0,0,1]],[[-.065,-.027,1],[.058,.048,1]],[[-.093,-.05,3],[.09,.05,2],[-.052,.09,1]],[[-.098,-.06,6],[.094,-.04,3],[-.02,.093,2]]][t];for(let[i,s,r]of e){let o=G(n,i,0,s),a=t?.095:.133;for(let c=0;c<r;c++)et(o,Fs[2],0,.012+c*.027,0,a,.023,a,14),et(o,Fs[1],0,.023+c*.027,0,a,.006,a*.97,14);let l=.027*r;et(o,Fs[2],0,l,0,a*.77,.007,a*.77,14),K(o,Fs[0],-.012,l+.006,0,a*.41,.009,a*.175);for(let c of[-1,1])ht(o,Fs[0],[.012,l+.005,0],[.049,l+.005,c*.026],.006,.011,5)}}function sb(n){let t=(e,i)=>[i*q(e),.245-.77*i,i*k(e)];for(let e=0;e<14;e++){let i=e*Ct/14;for(let s of[.275,.214,.145,.084]){let r=t(i,s);for(let o of[-1,1])ht(n,Ci[1],r,t(i+o*.266,s-.066),.008,.008,5);ht(n,o1[2],r,t(i+Ct/14,s),.013,.013,5)}e%2===0&&K(n,Ta[2],...t(i,.278),.047,.036,.047,!0),$t(n,o1[e%3?2:1],[t(i,.278),t(i+Ct/14,.278),[0,.207,0]])}et(n,Jf[1],0,.225,0,.059,.063,.046),we(n,Ci[1],[[0,.24,0],[.081,.3,0],[.134,.269,0],[.101,.206,0],[0,.244,0]],.016)}function rb(n){let t=G(n,-.079,.077,-.035,-.23);H(t,uo[1],0,0,0,.156,.063,.39);for(let i of[-1,1]){H(t,uo[2],0,0,i*.192,.197,.089,.044);for(let s of[-1,1])H(t,uo[1],s*.074,0,i*.218,.048,.071,.069)}for(let i=-3;i<=3;i++)ht(t,i%2?Ci[0]:Ci[1],[0,0,i*.04-.02],[0,0,i*.04+.018],.097,.099,10).scale.z=.71;we(n,Ci[1],[[-.04,.14,.01],[.067,.063,-.092],[.131,.022,-.147],[.194,.019,-.112],[.173,.019,.02]],.008);let e=[[.174,.024,-.036],[.179,.024,.126],[.137,.024,.168],[.078,.024,.158],[.066,.024,.101],[.084,.024,.066]];we(n,Ta[1],e,.016,.011),ht(n,Ta[0],e.at(-1),[.11,.023,.094],.018,.002)}function ob(n){let t=G(n,0,.041,-.024);ht(t,Fs[1],[-.456,0,0],[.468,0,0],.034,.012),ht(t,uo[2],[-.457,0,0],[-.246,0,0],.044,.039);for(let e=0;e<7;e++){let i=-.434+e*.143,s=e<2?.047:.039-e*.003;ht(t,e<2?Fs[1]:uo[3],[i,0,0],[i+.033,0,0],s,s)}we(t,Ci[0],[[.468,0,0],[.37,-.016,.097],[.177,-.019,.131],[.043,0,.121]],.006),K(t,Jf[1],0,.007,.118,.092,.046,.043,!0),ht(t,Ci[0],[0,.007,.118],[.038,.007,.118],.048,.044,9)}function l1(n){for(let t=-1;t<=1;t++){let e=G(n,-.169,.021,0,t*.56);ht(e,Yf[2],[0,.01,0],[.385,.033,0],.015,.008);for(let i=1;i<=5;i++){let s=i%2?1:-1,r=G(e,.08+.045*i,.04+.006*i,s*.035,s*-.87);K(r,Yf[i%2?1:0],0,0,0,.066,.019,.041)}for(let i=0;i<4;i++)K(e,c1[1+i%2],.35+i*.019,.057+i%2*.023,.012*k(i*2),.033)}ht(n,Ci[1],[-.16,.036,0],[-.125,.036,0],.038,.041)}function ab(n){et(n,r1[1],0,.099,0,.129,.194,.18,14),et(n,uo[3],0,.112,0,.167,.06,.178,14),et(n,Ci[1],0,.117,0,.176,.021,.18,14),et(n,r1[2],0,.202,0,.187,.042,.197,14),et(n,E0,0,.223,0,.163,.007,.163,14);for(let t of[-1,1]){let e=G(n,0,0,0,t*1.47),i=[[.025,.237,.018],[.057,.285,-.026],[.128,.296,-.038],[.185,.251,.004],[.216,.158,.013],[.199,.121,.075],[.161,.134,.107]];we(e,Hc[1],i,.037,.021,7);for(let s of i)K(e,Zf[2],...s,.03)}}function A0(n,t,e){let i=e?jf:t?Zf:nb,s=G(n,0,.079,0);s.scale.z=t?1.19:1;let r=[[-.214,.026,.024],[-.138,.064,.047],[-.013,.098,.074],[.113,.099,.078],[.195,.071,.06],[.269,.015,.022]];function o([a,l,c],h){return[a,c*k(h*Ct/12),l*q(h*Ct/12)]}for(let a=0;a<12;a++)for(let l=1;l<r.length;l++){let c=r[l-1],h=r[l],u=a<2?e?Ci[1]:Ta[0]:a===2?e?jf[1]:t?Zf[1]:Ta[1]:a<5?i[1]:i[2];$t(s,u,[o(c,a),o(c,a+1),o(h,a),o(h,a),o(c,a+1),o(h,a+1)])}for(let a of[-1,1])$t(s,i[1],[[-.18,.003,0],[-.302,.009,a*.088],[-.277,.016,0]]),ht(s,i[2],[-.2,0,0],[-.302,.009,a*.088],.018,.007);if($t(s,i[2],[[-.094,0,-.061],[-.114,.011,-.148],[.045,0,-.08]]),K(s,Ci[0],.168,.054,-.018,.036,.017,.036,!0),K(s,E0,.174,.069,-.018,.019,.008,.021,!0),e){for(let a=-1;a<=1;a++)we(s,uo[3],[[a*.063-.024,.052,-.066],[a*.063,.078,0],[a*.063+.029,.056,.065]],.012,.008);if(t){let a=G(s,.056,.045,.075,-.58);a.scale.setScalar(.49),l1(a)}}else for(let a of t?[-.031,.011]:[0])we(s,t?Fs[1]:Ta[0],[[-.182,.035,a*.55],[-.081,.068,a],[.03,.078,a],[.117,.077,a]],.008)}function cb(n){for(let t=0;t<8;t++){let e=G(n,0,.032,0,t*Ct/8),i=[[0,.054,0],[.121,.022,.014],[.169,.013,.053],[.243,.007,.037],[.249,.001,-.032],[.204,.004,-.044]];we(e,Hc[2],i,.049,.013);for(let s of i.slice(1,4))K(e,Hc[0],s[0],s[1]+.025,s[2],.016)}K(n,Hc[1],0,.129,-.028,.141,.157,.136,!0);for(let t of[-1,1])K(n,Fs[1],t*.078,.125,.085,.044,.043,.034,!0),K(n,E0,t*.078,.129,.114,.032,.015,.013)}function lb(n){ht(n,Ci[1],[-.367,.067,0],[.357,.067,0],.017,.009);for(let t=-1;t<=1;t++){let e=t*.16;K(n,Jf[1],e,.077,0,.087,.079,.117,!0),K(n,jf[1],e,.131,-.012,.067,.029,.093);for(let i of[-.06,.004,.06])K(n,Hc[0],e,.154,i,.024,.01,.023);t<1&&H(n,Yf[1],e+.078,.069,0,.023,.111,.134)}}function a1(n,t){let e=t?"#f5d29a":"#ffefc7";Me(n,e,[[.017,.063,-.069,.045],[.119,.068,-.098,.033],[.197,.058,-.122,.026],[.233,.052,-.159,.033],[.246,.052,-.18,.03]],10),K(n,e,.248,.05,-.169,.035,.038,.027,!0),K(n,e,.225,.054,-.187,.032,.035,.027,!0);let i=[[-.179,.045],[-.143,.112],[-.069,.15],[.019,.156],[.1,.12],[.155,.04],[.191,-.061],[.17,-.123],[.107,-.15],[.01,-.162],[-.09,-.133],[-.151,-.077],[-.184,-.016]],s=(r,o,a,l=0,c=0)=>i.map(([h,u])=>[h*o+l-.061,r,u*o+c,a]);if(Zi(n,t?"#863824":"#b32f40",[s(.006,.87,.59),s(.026,.99,.83),s(.085,1,1),s(.104,.97,1.22)]),Zi(n,t?"#f19a45":"#ffe2bc",[s(.072,1.009,.65),s(.098,1.01,1),s(.12,.943,1.14),s(.121,.79,.89,.012,-.014)]),Zi(n,t?"#bc5720":"#e25051",[s(.119,.836,.68,.012,-.014),s(.13,.8,1,.012,-.014)]),t)for(let r of[-1,0,1]){let o=-.044+r*.063,a=-.016-r*.02,l=r===0?.092:.064;Me(n,"#65251b",[[o-.038,.131,a-l,.003],[o,.132,a,.011],[o+.037,.131,a+l,.005]])}else{let r="#ffc2a3";Me(n,r,[[-.174,.13,.032,.009],[-.119,.13,.018,.006],[-.052,.13,.045,.009],[.019,.13,.027,.007],[.084,.13,-.046,.003]]),Me(n,r,[[-.122,.13,.02,.006],[-.085,.13,-.023,.004],[-.068,.13,-.067,.002]]),Me(n,r,[[-.096,.13,-.137,.006],[-.078,.13,-.108,.005],[-.041,.13,-.09,.003],[.006,.13,-.048,.001]]),Me(n,"#a72a3a",[[-.12,.13,-.071,.002],[-.047,.13,-.092,.005],[.03,.13,-.093,.001]])}}function hb(n){Me(n,"#ffedbf",[[-.18,.082,-.048,.069,.07,.54],[-.145,.08,-.011,.069,.07,.75],[-.095,.069,.035,.063,.068,.89],[-.029,.057,.068,.054,.057],[.043,.049,.076,.042,.048],[.107,.048,.059,.033,.038],[.161,.057,.021,.02,.026],[.205,.077,-.047,.002,.003]],12,[0,1,0]);let t=_t(-.18,.082,-.048),e=_t(.69,0,.73),i=s=>t.clone().addScaledVector(e,s).toArray();ht(n,"#b57a49",i(-.006),i(.016),.079,.081,12),ht(n,"#e4b776",i(.016),i(.034),.081,.078,12),ht(n,"#94643d",i(-.008),i(-.006),.049,.05,12),ht(n,"#cd9356",i(.044),i(.051),.075,.075,12)}var ub={...Object.fromEntries(ao.map(n=>[n,t=>n1(t,n)])),ash(n){K(n,"#59515a",0,.028,0,.21,.043,.17),K(n,"#a89e97",-.023,.053,0,.153,.076,.126);for(let[t,e,i,s]of[[0,.131,0,.4],[-.096,.076,.072,-.35],[.11,.067,.05,.7]]){let r=G(n,t,e,i);r.rotation.set(.2,s,-.17),H(r,"#423b43",0,0,0,.091,.054,.068),H(r,"#ff843a",0,-.006,.034,.059,.013,.006),H(r,"#bcb4ae",-.008,.028,0,.069,.007,.043)}},pork:n=>a1(n,!1),chop:n=>a1(n,!0),tusk:hb,coin:ib,rod:ob,line:rb,net:sb,bait:ab,thyme:l1,fish:n=>A0(n,!1,!1),mullet:n=>A0(n,!0,!1),grilled:n=>A0(n,!1,!0),roast:n=>A0(n,!0,!0),octopus:cb,skewer:lb,pearl(n){K(n,c1[2],0,.097,0,.129,.098,.127,!0),K(n,"#ffb6bd",0,.139,0,.133,.13,.133,!0),K(n,"#fff5e3",.028,.241,.038,.052,.027,.047,!0)},torch(n){let t=qf(n);t.position.set(-.155,.069,0),t.rotation.z=-ft/2+.063,K(n,E0,.39,.108,0,.025,.104,.109)}};function fo(n,t,e=0){let i=G(n);return ub[t](i,e),Ot(i)}function Gc(n,t,e){let i=t,s=-1;for(let r of[.66,1.09,1.52,1.93])for(let o=0;o<18;o++){let a=.41+o*2.39996,l=[t[0]+r*q(a),t[1]+r*k(a)];if(!n.clear(t,l))continue;let c=Math.min(...e.map(({point:[h,u]})=>Math.hypot(h-l[0],u-l[1])));if(c>.61)return l;c>s&&(i=l,s=c)}return i}function h1(n,t){let e=new Map,i=new $r(1,10,7),s=new De({visible:!1});function r(a,l){let c=a+":"+l;if(!e.has(c)){let h=fo(null,a,l),u=h.children[0];u.geometry.computeBoundingBox();let d=u.geometry.boundingBox,f=d.getSize(_t()),p=d.getCenter(_t());u.position.y=-d.min.y;let g=Math.max(.39,f.x),x=Math.max(.38,f.z);ls(h,p.x,.001,p.z,g*1.42,x*1.48);let m=new pe(i,s);m.position.set(p.x,.083,p.z),m.scale.set(g*.59,Math.max(.143,f.y*.64),x*.59),h.add(m),e.set(c,h)}return e.get(c)}let o=Array.from({length:as},(a,l)=>{let c=G(n);return c.visible=!1,t("drop"+l,c,{verb:"Take",index:l,reach:.64,kind:"pickup"},["pickup"])});return a=>o.forEach((l,c)=>{let h=a.ground[c],u=l.root;if(u.visible=!!h,!h){u.clear(),l.model=null;return}let d=r(h.id,h.id==="coin"?T0(h.qty):0);l.model!==d&&(u.clear(),u.add(d.clone()),l.model=d),l.name=ke[h.id].name+(h.qty>1?" \xD7 "+h.qty:""),l.examine=ke[h.id].about,l.point=h.point.slice();let[f,p]=l.point,g=_t(Ln(f-.18,p)-Ln(f+.18,p),.36,Ln(f,p-.18)-Ln(f,p+.18)).normalize();u.position.set(f,Ln(f,p)+.016,p),u.quaternion.setFromUnitVectors(_t(0,1,0),g),u.rotateY(.48+.43*k(9*f+5*p))})}function u1(n,t,e){let i=G(n),s=G(i,0,.39),r=G(s),o=G(r,0,.151,.299);i.scale.setScalar(t.size);let a=t.charge?"#523933":["#885038","#81503b","#754834","#a06340"][e%4],l="#40282a",c="#23191b",h=t.charge?"#895d4a":"#ae714d",u="#fff0c5",d=G(r),f=G(o),p=(_,b,y)=>{tn(_,b,y,12).rotation.x=ft/2};p(d,a,[[-.555,.1,.128,0,-.035],[-.458,.244,.233,0,-.06],[-.24,.303,.284,0,-.072],[.01,.31,.316,0,-.095],[.223,.324,.336,0,-.143],[.39,.235,.26,0,-.157],[.47,.152,.157,0,-.14]]),K(d,"#59352a",0,-.046,-.036,.288,.178,.444,!0);for(let _=0;_<11;_++){let b=.39-.074*_,y=.49-.165*(.5-.5*q(_*.35));for(let v=-1;v<=1;v++){let M=v*.078,w=y-Math.abs(v)*.022,A=[M-.072,w-.074,b],T=[M+.072,w-.074,b],S=[M,w+.086+.019*k(3*_+v),b-.138],C=[M,w-.062,b+.127];$t(d,_%3===0?"#52302a":l,[A,T,S,T,C,S,C,A,S])}}for(let _ of[-1,1])if(K(d,a,.204*_,.005,-.32,.128,.218,.206,!0),K(d,a,.221*_,.051,.216,.13,.247,.195,!0),t.charge)for(let b=0;b<3;b++){let y=_*(.11+.038*b);ht(f,"#c98263",[y,.237-.015*b,.249-.019*b],[y+_*.047,.115,.306-.019*b],.009,.006,4)}Ot(d),p(f,a,[[-.047,.21,.22,0,-.075],[.144,.269,.27,0,-.074],[.281,.221,.215,0,-.021],[.422,.156,.131,0,.047],[.564,.127,.102,0,.055]]),K(f,"#56312a",0,-.143,.368,.153,.077,.19,!0),K(f,"#c47760",0,-.051,.559,.154,.102,.055,!0);for(let _ of[-1,1]){K(f,c,_*.064,-.048,.606,.029,.043,.013,!0);let b=[_*.082,.186,.15],y=[_*.231,.12,.159],v=[_*.314,.371,.052],M=[_*.155,.202,-.023];$t(f,l,[b,y,v,y,M,v,M,b,v]),$t(f,"#c87b64",[[_*.144,.196,.159],[_*.226,.161,.166],[_*.282,.322,.089]]),K(f,l,_*.164,.088,.307,.067,.054,.039,!0),K(f,"#e39d51",_*.171,.083,.337,.037,.032,.02,!0),K(f,c,_*.168,.083,.351,.021,.024,.013,!0),K(f,u,_*.164,.094,.361,.007),ht(f,l,[_*.094,.106,.36],[_*.226,.171,.241],.033,.052,6),K(f,h,_*.162,-.047,.248,.096,.106,.118);let w=t.charge?.26:.135;we(f,u,[[_*.119,-.15,.398],[_*.176,-.114,.457],[_*.214,-.055,.475],[_*.224,-.02+w*.32,.454],[_*.2,-.02+w,.412]],.046,.004,9)}Ot(f);let g=[];for(let _ of[-1,1])for(let b of[-1,1]){let y=G(r,_*.186,-.014,b*.304);tn(y,a,[[-.28,.044,.054,0,-.018*b],[-.183,.072,.08,0,-.046*b],[-.05,.1,.112],[.097,.088,.094]],8),et(y,l,0,-.29,0,.059,.102,.054,8);for(let v of[-1,1])K(y,c,v*.027,-.342,.025,.037,.04,.076);Ot(y),g.push({leg:y,sign:_*b})}let x=G(r,0,.094,-.504);we(x,l,[[0,0,0],[0,.004,-.124],[.052,-.103,-.151],[.007,-.206,-.132]],.025,.014),K(x,l,.01,-.196,-.144,.038,.068,.041),Ot(x),ls(i,0,.019,0,1.38,1.91);let m=0;return{root:i,pose(_,b,y,v,M,w,A,T=1.45,S=0,C=0){m+=b*8;let R=_+e*1.74,F=v*(1-S);r.position.set(.021*k(m)*y+.047*S,.01*k(3*R)+.032*y*Math.abs(k(m))-.055*M,Gt((T-.518+.24*C)/t.size-.943,0,.71)*F-.14*S-.134*M-.075*w),r.rotation.x=.092*M-.133*F+.09*w-.102*S,o.rotation.set(.28+.058*k(R*3)+.37*M-(.647-.45*(t.size-1))*F-.38*S-.25*w+.22*Math.max(0,k(R*1.46))*(1-y)*(1-v),.11*k(1.9*R)*(1-M)+.48*S,.052*k(2.12*R)-.245*S);for(let{leg:D,sign:U}of g)D.rotation.x=.52*U*y*k(m)+.21*M*U-.43*F*Math.sign(D.position.z)+.27*S*U,D.position.y=-.014+.066*y*Math.max(0,q(m)*U)+.041*M*Math.max(0,k(_*17)*U);x.rotation.y=.5*k(R*4),s.rotation.z=-1.49*A,s.position.y=.39-.119*A}}}function fb(n,t,e,i,s,r){let o=i.z,a=s+.019*r,l=i.x+t*a,c=i.y;Ne(n,e,[[c-.025,.016*r,.058*r,l,o],[c+.014,.022*r,.078*r,l,o],[c+.056,.034*r,.069*r,l*.78,o*.68],[-.012,.045*r,.052*r,0,o*.24],[.018,.039*r,.039*r,0]],10);for(let h=0;h<4;h++){let u=o+(.056-.037*h)*r,d=(h===3?.016:.019)*r,f=[.47,0,-.57,-1.24,-1.88,-2.54,-3.05,-3.28+h*.09];Me(n,e,f.map((p,g)=>{let x=g===7?.67:g===0?1.23:1;return[i.x+t*a*q(p),c+a*k(p),u-.004*g/7,d*x,d*x,g>5?.83:1]}),8)}Me(n,Re(e,1.025),[[.006*t,-.024,.026*r,.03*r,.034*r],[i.x*.72,c+a+.012,o+.046*r,.03*r,.031*r],[i.x-t*.56*a,c+a,o+.062*r,.026*r,.026*r],[i.x-t*(a+.016),c+.61*a,o+.058*r,.023*r,.023*r],[i.x-t*(a+.029),c+.005,o+.032*r,.021*r,.021*r],[i.x-t*(a+.027),c-.006,o+.021*r,.014*r,.015*r]],8)}function C0(n,t,e,i=!1){return i?_t(-n*(e+.006),-.092*t,.056*t):_t(-n*(e+.006),-.105*t-e*.33,0)}function f1(n,t,e,i,s){let r=.83+.19*s.arm,o=new Map,a;function l(){a&&(a.visible=!1),a=null,t.visible=!0}function c(h,u,d,f=!1){l();let p=C0(e,r,u,f),g=f?-u:u;if(!o.has(g)){let v=Yn(n,"Grip",M=>fb(M,e,i,p,u,r));v.matrixAutoUpdate=!1,o.set(g,v)}a=o.get(g),a.visible=!0,t.visible=!1,n.rotation.set(0,0,0),n.updateWorldMatrix(!0,!1);let x=_t().setFromMatrixPosition(n.matrixWorld),m=h.clone().normalize(),_=d?.clone()??_t(1,0,0).transformDirection(n.matrixWorld);Math.abs(_.dot(m))>.98&&_.copy(_t(0,1,0).transformDirection(n.matrixWorld));let b=_t().crossVectors(m,_).normalize();_.crossVectors(b,m);let y=new de().makeBasis(_,b,m).setPosition(x);return a.matrix.copy(n.matrixWorld).invert().multiply(y),a.matrixWorldNeedsUpdate=!0,p.applyMatrix4(y)}return{grip:c,relax:l,width:r}}var Os=.416,br=.412,Ri=.098;function db(n,t,e){Ne(n,e,[[-.092,.042,.061,-.003*t,.006,.85],[-.071,.046,.064],[-.029,.046,.054],[.016,.038,.041]],9);for(let i=0;i<4;i++){let s=.047-.029*i,r=[.163,.177,.165,.143][i],o=i===3?.014:.016;Me(n,e,[[.019*t,-.069,s,o*1.36,o,.89],[.021*t,-.11,s,o*1.12,o],[-.003*t,.024-r,s,o,o],[-.034*t,-r,s+.004,o*.88,o*.86,.82],[-.044*t,-r,s+.005,.008,.009,.61]],6)}Me(n,e,[[-.015*t,-.032,.02,.025,.029],[-.029*t,-.057,.057,.028,.026],[-.061*t,-.093,.07,.022,.02],[-.076*t,-.112,.048,.016,.014]],7)}function pb(n,t,e,i,s){Ne(n,t,[[-.122,.121,.128,0,0,.69],[-.105,.121,.127],[-.035,.115,.13,0,0,1.06],[.041,.097,.109,-e*.038,.003,1],[.053,.062,.072,-e*.069,0,.82]],11,([r,o,a,l],c,h,u)=>[r,o+.016*k(c)*e+(u%3===1?.012:0),a,l*(u%4===1?.89:1)]),Ne(n,s?i:Re(t,.854),[[-.126,.124,.132,0,0,.71],[-.116,.123,.131],[-.106,.121,.127,0,0,1.17]],11,([r,o,a,l],c,h,u)=>[r,o+.016*k(c)*e+(u%3===1?.012:0),a,l])}function d1(n,t,{fit:e,colors:i,clothing:s}){let{skin:r,cloth:o,scarf:a}=i,l=G(n,t*e.shoulder,.524,-.002);l.scale.y=.973+.066*e.arm,Yn(l,"Upper arm",p=>{Ne(p,r,[[-.354,.036,.037,0,-.003,.84],[-.325,.056,.056,.002*t,-.004],[-.277,.058,.065,-.007*t,.007],[-.198,.076,.082,.003*t,.014,1.06],[-.15,.083,.092,.006*t,.003,.72],[-.116,.084,.088,0,0,.39],[-.015,.094,.089]],10,([g,x,m,_],b,y)=>[g,x+(y>1&&y<5?.025*k(b+y*.9):0),m,_*(1+.07*k(b*3+y*.8))]),pb(p,o,t,a,s.top==="bordered")}).scale.set(e.arm,1,e.arm);let h=G(l,0,-.318,0);Yn(h,"Forearm",p=>{if(K(p,r,0,0,0,.058,.047,.058,!0),Ne(p,r,[[-.298,.039,.041],[-.263,.042,.042,.004*t,.002],[-.221,.047,.051,.015*t,.003],[-.119,.065,.074,.022*t,.006],[-.076,.076,.078,.017*t,.005,1.06],[-.041,.069,.071,.01*t,.004],[-.014,.061,.06,.005*t,-.005,.9],[.031,.047,.043,0,-.004,.86]],11),s.top==="apron"||s.neck==="mantle"){Ne(p,Fn,[[-.275,.05,.053],[-.162,.066,.07,.014*t,.008]],12);for(let g of[0,1,2])K(p,Mn,.071*t-g*.008*t,-.18-g*.038,.012,.008)}}).scale.set(e.arm,1,e.arm);let d=G(h,0,-.279,.002),f=Yn(d,"Hand",p=>db(p,t,r));return f.scale.set(e.arm*1.22,1.35*Math.pow(e.arm,.22),e.arm*1.18),{joint:l,fore:h,wrist:d,a:t,...f1(d,f,t,r,e)}}function mb(n,t,e){let i=t?[[.057,-.394],[.089,-.19],[.095,-.159]]:[[.056,-.392],[.058,-.318],[.063,-.263]];for(let[s,r]of i){let o=t?0:Math.max(0,Math.min(1,(r+.312)/.106)),a=t?0:e*(.016*o-.005*(1-o)*Math.max(0,1-Math.abs(r+.312)*19)),l=t?(r+.39)*-.065:-.012*o;Ne(n,Fn,[[r-.012,s,s*1.06,a,l,.62],[r-.008,s+.002,s*1.07,a,l,.93],[r+.012,s+.003,s*1.09,a,l,1.06],[r+.015,s+.002,s*1.07,a,l,.71]],12)}if(!t){Me(n,Yi,[[0,-.416,.051,.011,.006],[0,-.321,.063,.012,.007],[e*.006,-.26,.068,.012,.006]],6,[1,0,0]);return}for(let s of[-1,1]){let r=[];for(let o=0;o<9;o++){let a=o/8,l=(a-.5)*2.7*s,c=.061+a*(t?.033:.03)+.003*s;r.push([k(l)*c,-.375+a*.161,q(l)*c-.009*a,.012,.008])}Me(n,t?Yi:Fn,r,6)}}function gb(n,t,e,i){let s=G(n);if(Ne(s,Yi,[[-.098,.085,.162,0,.072,.68],[-.09,.089,.165,0,.072],[-.073,.089,.165,0,.072,1.26],[-.067,.085,.163,0,.072]],14),Ne(s,i?Fn:t,[[-.07,.081,.151,0,.068,.74],[-.036,.08,.135,0,.055],[-.006,.067,.108,0,.018],[.031,.049,.056]],12),i)K(s,Fn,0,-.044,.159,.084,.041,.074,!0);else for(let r=0;r<5;r++){let o=.02-r*.0016;K(s,t,e*(-.055+r*.03),-.051,.192-.005*r,o,.02,.044-r*.003,!0)}for(let r of[.019,.126]){let o=r>.1?-.021:.018;Me(s,i?Yi:Fn,[[-.079,-.07,r,.026,.01],[-.077,o-.029,r,.026,.012],[-.046,o-.003,r,.026,.012],[0,o+.008,r,.026,.012],[.046,o-.003,r,.026,.012],[.077,o-.029,r,.026,.012],[.079,-.07,r,.026,.01]],6,[1,0,0])}Me(s,Fn,[[0,.028,.044,.013,.006],[0,.009,.087,.012,.006],[0,-.008,.139,.013,.006]],6,[0,1,0]),K(s,Mn,0,.002,.113,.008,.008,.009)}function p1(n,t,{fit:e,colors:i,footwear:s}){let r=i.skin,o=s==="boots",a=G(n,t*e.hips*.53,0,0);Yn(a,"Thigh",f=>{Ne(f,r,[[-.467,.047,.052,0,.007,.9],[-.427,.065,.063,0,.015],[-.391,.066,.075,-t*.011,.012],[-.337,.074,.081,-t*.006,.008,1.079],[-.264,.095,.105,.013*t,.005,.82],[-.173,.098,.101,0,.006,.65],[-.095,.071,.074,0,0,.66]],11)}).scale.set(e.leg,1,e.leg);let c=G(a,0,-Os,0);Yn(c,"Calf",f=>{Ne(f,r,[[-.433,.05,.049],[-.365,.046,.05],[-.312,.043,.054,-.005*t],[-.206,.068,.074,.017*t,-.012],[-.148,.078,.089,.02*t,-.021],[-.096,.072,.077,.015*t,-.014],[-.041,.06,.067,0,-.005],[.019,.059,.058,0,0,.82]],10,([p,g,x,m],_,b)=>[p,g+(b>2&&b<7?.014*k(_*2+b*.59):0),x,m*(1+.067*q(_*3+b*.4))]),Ne(f,r,[[-.055,.025,.019,-t*.005,.042,.78],[-.026,.051,.033,0,.047],[.01,.055,.032,0,.053],[.046,.041,.023,0,.052]],7),o&&Ne(f,Fn,[[-.437,.063,.063],[-.321,.062,.064],[-.179,.097,.098,0,-.013],[-.129,.1,.103,0,-.018]],12),s!=="low"&&mb(f,o,t)}).scale.set(e.leg,1,e.leg);let u=G(c,0,-br,0);return Yn(u,"Footwear",f=>gb(f,r,t,o)).scale.set(e.leg*.83+.115,1,Math.sqrt(e.leg)),{hip:a,knee:c,foot:u,a:t}}var Wc=(n,t)=>n>=-5.27&&n<=Tn.east-.42&&t>=Tn.north+.42&&t<=Tn.south-.42||n>=-9.76&&n<=-5&&Math.abs(t+3.6)<=.91,Qf=(n,t)=>n>=-30&&n<=-8.17&&t>=-.03&&t<=17;function On(n,t){return Math.atan2(Math.sin(t-n),Math.cos(t-n))}function m1(n){let{x:t,bank:e,crossings:i,halfWidth:s}=Xe;n=n.slice();let r=Tn.north;for(let C of[...i,Tn.south+s]){let R=C-s;n.push([t,(r+R)/2,e,(R-r)/2]),r=C+s}let o=new Map,a=C=>Math.floor(C/4),l=(C,R)=>C+256*R;for(let C of n){let[R,F,D,U=D]=C;for(let N=a(F-U-.55);N<=a(F+U+.55);N++)for(let Q=a(R-D-.55);Q<=a(R+D+.55);Q++){let V=l(Q,N);o.has(V)||o.set(V,[]),o.get(V).push(C)}}let c=[],h=(C,R)=>o.get(l(a(C),a(R)))??c,u=.25,d=-11,f=Tn.north-1,p=Math.ceil((Tn.east-d)/u)+2,g=Math.ceil((Tn.south-f)/u)+2,x=(C,R)=>Math.round((C-d)/u)+p*Math.round((R-f)/u),m=C=>[C%p*u+d,Math.floor(C/p)*u+f],_=(C,R)=>Wc(C,R)&&!h(C,R).some(([F,D,U,N])=>N===void 0?(C-F)**2+(R-D)**2<U*U:Math.abs(F-C)<U&&Math.abs(D-R)<N),b=([C,R],[F,D])=>{if(!Wc(C,R)||!Wc(F,D))return!1;let U=F-C,N=D-R,Q=U*U+N*N;if(!Q)return _(C,R);if(C<-5.27!=F<-5.27&&Math.abs(R+N*(-5.27-C)/U+3.6)>.91)return!1;for(let[V,st,lt,ot]of Q<=.3?h(C,R):n){if(V+lt<Math.min(C,F)||V-lt>Math.max(C,F)||st+(ot??lt)<Math.min(R,D)||st-(ot??lt)>Math.max(R,D))continue;let yt=V-C,St=st-R;if(ot===void 0){let Y=Math.min(1,Math.max(0,(yt*U+St*N)/Q));if((yt-U*Y)**2+(St-N*Y)**2<lt*lt-1e-10)return!1}else{if(!U&&Math.abs(yt)>=lt||!N&&Math.abs(St)>=ot)continue;let Y=U?(yt-Math.sign(U)*lt)/U:-1/0,j=N?(St-Math.sign(N)*ot)/N:-1/0,z=U?(yt+Math.sign(U)*lt)/U:1/0,B=N?(St+Math.sign(N)*ot)/N:1/0;if(Math.max(0,Y,j)<Math.min(1,z,B)-1e-10)return!1}}return!0},y=new Int8Array(g*p),v=C=>C<0||C>=y.length?!1:(y[C]||(y[C]=_(...m(C))?1:-1),y[C]===1);function M(C){if(_(...C))return C;let R=Math.max(-9.76,Math.min(Tn.east,C[0])),F=Math.max(Tn.north,Math.min(Tn.south,C[1])),D=x(R,F),U=1/0,N=null;function Q(V,st){if(D%p+V<0||D%p+V>=p)return;let lt=D+V+st*p;if(!v(lt))return;let ot=m(lt),yt=Math.hypot(ot[0]-R,ot[1]-F);yt<U&&(U=yt,N=ot)}for(let V=0;V<Math.max(g,p)&&V*u<=U+u;V++){for(let st=-V;st<=V;st++)Q(st,V),Q(st,-V);for(let st=1-V;st<V;st++)Q(V,st),Q(-V,st)}return N}let w=[1,-1,p,-p,p+1,p-1,-p-1,-p+1],A=new Uint8Array(y.length),T=new Uint8Array(y.length);function S(C,R){if(R=M(R),!R||!_(...C))return[];if(b(C,R))return[R];let F=j=>Math.hypot(j[0]-R[0],j[1]-R[1]),D=j=>{if((j[0]-Xe.x)*(R[0]-Xe.x)>=0)return F(j);let z=1/0;for(let B of Xe.crossings){let it=dt=>Math.hypot(dt[0]-Xe.x,Math.max(0,Math.abs(dt[1]-B)-Xe.halfWidth));z=Math.min(z,it(j)+it(R))}return z},U=x(...C),N=new Map,Q=[];function V(j){N.set(j.h,j);let z=Q.length;for(;z;){let B=z-1>>1;if(Q[B].score<=j.score)break;Q[z]=Q[B],z=B}Q[z]=j}function st(){let j=Q[0],z=Q.pop();if(Q.length){let B=0;for(;B*2+1<Q.length;){let it=B*2+1;if(it+1<Q.length&&Q[it+1].score<Q[it].score&&it++,Q[it].score>=z.score)break;Q[B]=Q[it],B=it}Q[B]=z}return j}V({h:U,cost:0,score:0,p:C});let lt=U,ot=F(C);for(;Q.length;){let j=st(),{h:z,p:B}=j;if(N.get(z)!==j)continue;let it=F(B);if(it<ot&&(ot=it,lt=z),it<u*.75&&b(B,R)){lt=z;break}for(let dt=0;dt<8;dt++){let ct=z+w[dt],Lt=1<<dt;if(!v(ct))continue;let kt=m(ct),P=j.cost+(z===U?Math.hypot(kt[0]-B[0],kt[1]-B[1]):u*(dt<4?1:Math.SQRT2));if(!((N.get(ct)?.cost??1/0)<=P+1e-7)){if(z===U){if(!b(B,kt))continue}else if(T[z]&Lt||(T[z]|=Lt,b(B,kt)&&(A[z]|=Lt)),!(A[z]&Lt))continue;V({h:ct,from:z,p:kt,cost:P,score:P+1.16*D(kt)})}}}let yt=[];for(let j=lt;j!==U;j=N.get(j).from)yt.unshift(N.get(j).p);b(N.get(lt).p,R)&&yt.push(R);let St=[],Y=C;for(;yt.length;){let j=yt.length-1;for(;j>0&&!b(Y,yt[j]);)j--;St.push(Y=yt[j]),yt.splice(0,j+1)}return St}return{free:_,route:S,clear:b,nearest:M}}var Bs=600,R0=1.64,I0=3.92,go=[-9.32,-3.075],Aa=18,$f=21,po=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]),mo=(n,t)=>Math.atan2(t[0]-n[0],t[1]-n[1]),x1=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e];function xb(n,t,e,i,s){let r=[],o=0,a=n;for(let d of t){let f=po(a,d);f<1e-7||(r.push({a,b:d,from:o,d:f}),o+=f,a=d)}if(!r.length)return null;e=Math.min(e,Math.sqrt(2*Aa*o));let l=Math.min(i,Math.sqrt((2*o+e*e/$f)/(1/$f+1/Aa))),c=Math.abs(l-e)/$f,h=Math.max(0,(o-(e+l)*c/2-l*l/(2*Aa))/l),u=c+h+l/Aa;return{steps:r,length:o,speed:e,peak:l,start:s,ramp:c,cruise:h,duration:u}}function g1(n,t){let e=n.find(i=>t<i.from+i.d);return e?x1(e.a,e.b,(t-e.from)/e.d):n.at(-1).b}function yb(n,t){let{steps:e,length:i,start:s,duration:r,peak:o,ramp:a,cruise:l}=n,c=(t-s)/1e3,h,u;if(c>=r)return{point:e.at(-1).b,speed:0,d:i,heading:mo(e.at(-1).a,e.at(-1).b)};c<a?(h=n.speed+(o-n.speed)*c/a,u=(h+n.speed)*c/2):c<a+l?(h=o,u=(o+n.speed)*a/2+o*(c-a)):(h=Aa*(r-c),u=i-h*h/(2*Aa));let d=g1(e,u);return{point:d,speed:h,d:u,heading:mo(d,g1(e,u+.11*h+.02))}}function _b(n,t,e){let{point:i,reach:s=.94,landing:r}=e;if(r){let h=n.route(t,r);return po(h.at(-1)??t,r)<.19?h:null}let o=mo(i,t),a=[];po(t,i)<=s+.18&&po(t,i)>s-.24&&a.push(t);for(let h=0;h<20;h++){let u=o+Math.ceil(h/2)*(h%2?-1:1)*Math.PI/10,d=[i[0]+s*Math.sin(u),i[1]+s*Math.cos(u)];n.free(...d)&&a.push(d)}let l=a.filter(h=>e.solid||n.clear(h,x1(i,h,.56))),c=l.find(h=>n.clear(t,h));if(c)return[c];for(let h of l){let u=n.route(t,h);if(po(u.at(-1)??t,h)<=.12)return u}return null}function y1(n,t,e=[0,.29]){let i={at:0,point:e,heading:-.05,speed:0,metres:0,running:!1,route:null,action:null,focus:null},s=[],r=0,o=i;function a(d,f){if(!d.route)return{...d,at:f};let{point:p,speed:g,d:x,heading:m}=yb(d.route,f),_=d.action?.point,b=_?On(m,mo(p,_)):0,y=Math.max(0,1-(d.route.length-x)/.23);return{...d,at:f,point:p,speed:g,metres:d.route.base+x,route:g===0&&f>d.route.start?null:d.route,heading:m+b*y}}function l(d,f,p,g=d.running){let x=d.speed;f.length&&(x*=Math.max(0,Math.cos(On(d.heading,mo(d.point,f[0])))));let m=xb(d.point,f,x,g?I0:R0,d.at);return m&&(m.base=d.metres),{...d,action:p,running:g,route:m,speed:m?x:0,focus:p?.id??null,heading:m?mo(d.point,f[0]):p?mo(d.point,p.point):d.heading}}function c(d,f,p){switch(f.type){case"pace":{if(typeof f.running!="boolean")return null;if(!d.route)return{...d,running:f.running};let g=d.route.steps.filter(x=>x.from+x.d>d.metres-d.route.base+1e-7).map(x=>x.b);return l(d,g,d.action,f.running)}case"walk":return!Array.isArray(f.point)||f.point.length!==2||!f.point.every(Number.isFinite)?null:l(d,n.route(d.point,f.point),null);case"act":{let g=t.get(f.id);if(!g?.verbs.includes(f.verb))return null;let x={id:f.id,verb:f.verb,point:p},m=_b(n,d.point,{...g,point:p});return m&&l(d,m,x)}case"stop":return l(d,[],null);case"release":return{...d,focus:null};default:return null}}function h(d){let f=d.type==="act"?t.get(d.id)?.point.slice():void 0,p=c(o,d,f);return p?(s.push({at:r,input:{...d,point:d.point?.slice()},observed:f}),o=p,!0):!1}function u(d){r+=d;let f=[];for(;r+1e-7>=i.at+Bs;){let p=i.at+Bs;for(let g of s)i=a(i,g.at),i=c(i,g.input,g.observed)??i;if(s=[],i=a(i,p),!i.route&&i.action){let g=i.action,x=t.get(g.id);x&&po(x.point,g.point)<.15&&po(i.point,x.landing??x.point)<=(x.landing?.2:(x.reach??.94)+.2)?f.push({...g,tick:p/Bs}):(i.focus=null,f.push({verb:"miss"})),i.action=null}o=i}return o=a(o,r),f}return{send:h,advance:u,respawn(d){s=[],i={...l(i,[],null),point:d.slice()},o=a(i,r)},get view(){return o},get snapshot(){return i}}}var P0=1.483,L0=2.686,_1=10,v1=.586,vb=.305,un=(n,t,e)=>n+(t-n)*e,D0=n=>n*n*(3-2*n),Xc=n=>Gt(n,0,1),k0=(n,t,e)=>D0(Xc((n-t)/(e-t))),b1=n=>un(v1*P0,vb*L0,n);function bb(n,t,e){let i=b1(t),s=i/e,r=un(.341,.309,t),o=un(.75,.637,t),a=un(-.199,-.079,t),l=.551/e-.096*t*(1-t),c=8*t,h,u,d;if(n<s){let f=n/s,p=Xc((n-l)/(s-l));h=a*(1-k0(f,0,.182))+o*D0(p)-c*(s-l)*p*p*(1-p);let g=h>0?.218:-.084;d=Ri*q(h)+g*k(h),u=r-n*e+g*(1-q(h))+Ri*k(h)}else{let f=(n-s)/(1-s),p=r-i+.218*(1-q(o))+Ri*k(o),g=r-.084*(1-q(a))+Ri*k(a),x=e*(1-s);u=un(p,g,D0(f))-x*f*(f-1)*(2*f-1);let m=(f*(1-f))**2,_=4.15*(2*f-1)+.38,b=23*f**14;u-=t*m*(_+b);let y=Ri*q(o)+.218*k(o),v=Ri*q(a)-.084*k(a);d=un(y,v,D0(f))+un(.041,.237,t)*k(ft*f)**2*(1.33-.97*f)+t*.078*k(ft*Xc((f-.625)/.375))**2,h=o+un(.044,.59,t)*k(ft*Xc(f*1.81))**2,h=un(h,a,k0(f,.21,.884));let M=c*(1-s)*f*(1-f)**8;h+=M,d+=M*(.218*q(o)-Ri*k(o)),u+=M*y}return{z:u,y:d,roll:h}}function Kf(n,t){let e=Gt(Math.hypot(n,t),.08,Os+br-1e-5),i=Math.acos(Gt((e*e+Os*Os-br*br)/(2*e*Os),-1,1)),s=Math.acos(Gt((e*e-Os*Os-br*br)/(2*Os*br),-1,1)),r=-Math.atan2(t,n)-i;return{hip:r,knee:s,ankle:-r-s}}function M1({pelvis:n,torso:t,head:e,eyes:i,tail:s,arms:r,legs:o,drape:a,fit:l},c){let h=e.userData.unit,{phase:u=.18,blend:d=0,run:f=0,raise:p=0}=c;return function(x,m,_=0,b=!1,y=!1){let v=(x+.28*k(x*1.47)+15.6)%3.9;i.userData.blink=1-.97*k0(v,1.72,1.8)*(1-k0(v,1.81,1.939)),i.scale.y=h*(i.userData.aperture??1)*i.userData.blink;let{look:M=0,turn:w=0,manner:A=0}=c,T=m>0?_/m:0,S=1-Math.exp(-m*(T>.01?14:11));d+=(Xc(T/.84)-d)*S;let C=un(P0,L0,f);f+=(Number(b)-f)*(1-Math.exp(-_1*m)),p+=(Number(y)-p)*(1-Math.exp(-m*8));let R=un(P0,L0,f),F=b?L0:P0,D=(_+T*Math.log(R/C)/_1)/F,U=Math.abs(w)*(1-d);u=(u+D/l.height+U*m*1.24)%1;let N=d,Q=f*N,V=1-N,st=u*Ct,lt=k(x*2.2),ot=k(st-.162),yt=st+ft*(v1-b1(f)/R),St=q(yt+.065),Y=un(.078,.113,f)*St*N,j=un(.029,.014,f)*ot*N+V*(.011+.004*k(x*1.17)),z=un(.918+.0028*lt,un(.875-.025*q(2*st-.37),.855-.027*q(2*st-1.41),f),N);for(let B of o){let{a:it}=B,dt=(u+(it===1?.5:0))%1,ct=bb(dt,f,R),Lt=un(.032*it,ct.z,N)+k(Y)*B.hip.position.x,kt=un(Ri,ct.y,N)+.081*U*Math.max(0,it*ot),P=-j+it*(V*(.045+l.arm*.058)-N*.014),bt=z-kt,mt=Kf(Math.hypot(bt,P),Lt),{hip:ut,knee:pt,foot:Qt}=B;ut.rotation.order="ZXY",ut.rotation.set(mt.hip,0,Math.atan2(P,bt)),pt.rotation.x=mt.knee,Qt.rotation.set(mt.ankle+ct.roll*N,it*(.069+.355*V)-Y,-ut.rotation.z)}if(n.position.set(j,z,0),n.rotation.y=Y,t.rotation.set(.015+.061*N+.146*Q+.008*lt*V,-Y*2.06-.041*V+.017*k(x*1.04),-.022*ot*N-.012*V),e.rotation.set(-.036-.131*V-.061*N-.109*Q+.016*q(x*1.94)*V,Y*.945+.076*V*k(x*.8)-.094*V,.201*V+.017*ot*N),c.manner!==void 0){let B=k(x*1.27+A*3)*V;t.rotation.x+=.026*A*N,t.rotation.y+=.25*M-.032*ot*N,t.rotation.z-=.103*w*N+.027*B,e.rotation.y+=.77*M+.117*k(x*1.35+A)*N+.13*B,e.rotation.x+=.029*k(2*st+.7)*N+.047*B,e.rotation.z+=.049*w-.12*V+.025*A}s(x,N,Q,st,ot);for(let{a:B,joint:it,fore:dt,wrist:ct}of r){let Lt=B*q(yt),kt=.38*N+.264*Q,P=l.arm>1.3?.39:l.arm<.75?.263:.307;it.rotation.set(.162+.023*N+.316*Q-Lt*kt,B*(-.092-.13*Q),B*(P+.02*V*lt-.026*Lt*N)),dt.rotation.set(-.324-.206*N-.801*Q-.149*Lt*N+.026*lt*V,0,-B*(.04+.116*V)),ct.rotation.set(.037+.055*N*Lt,B*.318,-B*(.057+.018*lt)),c.manner!==void 0&&(it.rotation.x-=N*(.048*A*Lt+.046*B*k(yt-.13)),it.rotation.z+=B*(.043*ot*N+.036*A),dt.rotation.x+=N*(.105*A+.114*B*k(yt-.37)),ct.rotation.z+=.12*ot*N),B===-1&&p>.001&&(it.rotation.z=un(it.rotation.z,-1.1,p),it.rotation.x=un(it.rotation.x,-.42,p),dt.rotation.z=un(dt.rotation.z,-1.42+.21*k(x*9),p))}Object.assign(c,{phase:u,armCycle:yt,blend:d,run:f,raise:p}),a(-o[0].hip.rotation.x,-o[1].hip.rotation.x)}}function Te(n,t,e){let i=Gt((e-n)/(t-n),0,1);return i*i*(3-2*i)}var U0=(n,t,e,i)=>Te(0,t,n)*(1-Te(e,i,n)),w1=_t(0,-1,0);function S1(n,t,e,i=0){let{joint:s,wrist:r}=n,o=s.parent.worldToLocal(t.clone()).sub(s.position),a=s.scale.y,l=n.fore.position.length()*a,c=r.position.length()+i,h=Gt(o.length(),.085,l+c*a-1e-4),u=o.normalize(),d=e.clone().addScaledVector(u,-e.dot(u)).normalize(),f=1-1/(a*a),p=(l*l+h*h-c*c)/(2*h);for(let g=0;g<6;g++)p=(l*l+h*h-c*c-f*(h*p/l-l)**2)/(2*h);return u.multiplyScalar(p).addScaledVector(d,Math.sqrt(Math.max(0,l*l-p*p)))}function td(n,t,e,i,s=0,r=!1,o=0){let{a,joint:l,fore:c,width:h}=n,u=C0(a,h,i,r),d=Math.hypot(u.x,u.y),f=_t(a*(.64+.88*s),-1+1.12*s,-.49);o&&f.lerp(a>0&&r?_t(.64,-1,.16):_t(a*.13,-.28,-1),o);let p=S1(n,t,f,d),g=_t(),x=_t();for(let m=0;m<3;m++){let _=l.parent.localToWorld(p.clone().add(l.position)),b=t.clone().sub(_).projectOnPlane(e);b.lengthSq()<1e-9&&b.copy(f).negate().transformDirection(l.parent.matrixWorld).projectOnPlane(e),b.normalize(),x.copy(t).addScaledVector(b,-d).addScaledVector(e,-u.z),g.crossVectors(e,b).multiplyScalar(-u.y/d).addScaledVector(b,u.x/d),p=S1(n,x,f)}return l.quaternion.setFromUnitVectors(w1,p.normalize()),c.quaternion.identity(),c.quaternion.setFromUnitVectors(n.wrist.position.clone().normalize(),c.worldToLocal(x).normalize()),n.grip(e,i,g,r)}function T1(n,t,e,i){n.position.copy(t),n.quaternion.setFromRotationMatrix(n.matrix.makeBasis(i,e,_t().crossVectors(i,e)))}function Mb({pelvis:n,legs:t,drape:e},i,s,r,o){if(!(i<.001)){n.position.y-=i*(.047+.043*r+.057*o),n.position.z+=i*(.119*r-.059*s-.047*o);for(let{a,hip:l,knee:c,foot:h}of t){let u=.032*a+i*.162*a-n.position.z,d=Math.tan(l.rotation.z)*(.918-Ri),f=Kf(Math.hypot(n.position.y-Ri,d),u);l.rotation.x+=(f.hip-l.rotation.x)*i,c.rotation.x+=(f.knee-c.rotation.x)*i,h.rotation.x+=(f.ankle-h.rotation.x)*i,a===1&&(h.rotation.y-=.3*i)}e(-t[0].hip.rotation.x,-t[1].hip.rotation.x)}}var Ji=(n,t,e)=>n+(t-n)*e;function Rn(n,t,e,i,s,r=0){return{x:n,y:t,z:e,pitch:i,yaw:s,flare:r}}function xo(n,t,e,i=e){return Rn(Ji(n.x,t.x,e),Ji(n.y,t.y,e),Ji(n.z,t.z,e),Ji(n.pitch,t.pitch,i),Ji(n.yaw,t.yaw,i),Ji(n.flare,t.flare,e))}function Sb(n,t,e,i){let{armCycle:s,blend:r,run:o}=n.motion,{arms:a,fit:l,pelvis:c}=n.rig,h=r*o,u=-q(s)*r,d=-q(s-.15)*r,f=(1-r)*k(2.32*t),p=(1-r)*k(1.39*t);if(e){let x=Math.max(0,l.shoulder-.2),m=Math.max(0,.2-l.shoulder);return{blade:Rn(-.08-.03*r+.053*u+.012*p,c.position.y-.077+.43*x+.28*m+.036*u+.011*f+.055*h+.031*r,.365+.59*x-.15*m+.068*u+.061*r+.095*h+.012*f,-.243+.034*r+.112*h+.074*d+.02*f,-.67+.08*u+.034*p)}}function g(x){let{a:m,joint:_,fore:b,wrist:y,width:v}=x,M=-m,w=-.158-.15*h+M*u*(.24+.108*o)+.021*p,A=.23+.096*r+.235*h+M*d*(.28+.17*o)+.028*f;if(m>0)return{upper:w*.82,lower:A+.098};let T=n.root.worldToLocal(_.getWorldPosition(_t())).divideScalar(l.height),S=b.position.length()*_.scale.y,C=y.position.length()*_.scale.y,R=.11*v/l.height,F=T.x-(.078+.038*l.arm+.015*r)+(i?.017+.012*r:0),D=T.y-l.torso*(S*q(w)+C*q(A))-R*q(A)+.011,U=T.z+S*k(w)+(C+R)*k(A);return Rn(F,D,U,A-.62-.11*d,-.16+.036*p)}return{blade:g(a[0]),shield:g(a[1])}}function wb(n,t,e){let i=t?1.35:e?.94:1.12,s=Te(e?.637:.73,i,n),r=Te(0,.285,n),o=Te(.301,.608,n),a=Te(.352,.636,n),l=Te(.238,.544,n);return{wind:r,drive:o,edge:a,coil:Te(0,.245,n)*(1-l),push:l*(1-s),arc:4*o*(1-o),follow:e?0:Te(.55,.745,n)*(1-Te(.753,i,n)),settle:s}}function Tb(n,t,e,i,s){let{wind:r,drive:o,edge:a,arc:l,follow:c,settle:h}=i,u=Math.max(0,s-.21),d,f;e?(d=t?Rn(-.155,1.098,.405,.19,.08,.33):Rn(-s-.13,1.037,.212,.16,.084,.81),f=t?Rn(-.045,1.059,.894,-.411,.08,.8):Rn(-.061,1,.893,-.359,.059,.79)):(d=t?Rn(-.286+.35*u,1.71,.155+.65*u,2.209,.68,.36):Rn(-s-.237,1.682,.052+.49*u,2.284,.33,.66),f=t?Rn(-.019,1.047,.904,-.488,.01,.72):Rn(.018,1.009,.889,-.463,.08,.8));let p=xo(xo(n,d,r),f,o,a);p.x-=(e?.022:.089-.53*u)*l,p.y+=(e?.026:.164-.16*u)*l,p.z+=(e?.024:.14)*l,p.yaw-=(e?0:.46)*l;let g=xo(p,n,h);return g.x+=c*(t?.11:.15),g.y-=c*.139,g.z-=c*.122,g.pitch-=c*.155,g.yaw+=c*.36,g}function Ab(n,t,e,i,{guard:s,protect:r,push:o,coil:a,hit:l,block:c,shove:h}){let{arms:u,fit:d}=n.rig,f=u[1],{joint:p,fore:g,wrist:x}=f,m=p.getWorldPosition(_t()),_=n.root.worldToLocal(m.clone()).divideScalar(d.height),b=V=>V.transformDirection(n.root.matrixWorld),y=_t(.046+.017*d.arm,-.29*q(i.upper),.32*k(i.upper)),v=_t(d.shoulder+.047+.044*o,1.003+.055*a,.158-.111*o+.072*a-.062*l),M=_t(.197+.39*o+.108*a,1.064-.094*c+.047*h,.49-.38*o+.114*h-.062*c);y.lerp(v.lerp(M,r).sub(_),s),p.quaternion.setFromUnitVectors(w1,p.parent.worldToLocal(m.add(b(y))).sub(p.position).normalize());let w=Ji(i.lower,Ji(1.67+.12*o,1.37-.13*c+.13*h,r),s),A=Ji(-.044,Ji(.39-.32*o,1.16-.74*o,r),s),T=b(_t(q(A),0,k(A))),S=b(_t(k(A)*k(w),q(w),-q(A)*k(w))),C=_t().crossVectors(T,S),R=.095*(1-s);S.applyAxisAngle(C,R),T.applyAxisAngle(C,R);let F=g.getWorldPosition(_t());g.quaternion.setFromUnitVectors(x.position.clone().normalize(),p.worldToLocal(F.sub(S)).sub(g.position).normalize());let D=C0(f.a,f.width,wa.radius),U=T.multiplyScalar(-D.y).addScaledVector(S,-D.x).normalize(),N=f.grip(C,wa.radius,U);T1(t,N.addScaledVector(S,wa.offset),C,S);let Q=d.arm*d.height;e.scale.set(1,Q,(1+Q)*.5)}function A1(n){let t=Object.fromEntries(ao.map(i=>{let s=G(n);return s.name=i,Xf(s,i),Ot(s),s.visible=!1,[i,s]})),e=Wf(t.shield);return Ot(e),(i,s,r,o)=>{let{arms:a,torso:l,head:c,fit:h}=i.rig,u=s.equipment.weapon?.id,d=s.equipment.offhand?.id==="shield";for(let[kt,P]of Object.entries(t))P.visible=!o.busy&&(kt===u||kt==="shield"&&d);if(o.busy||!u&&o.guard<.001)return;let f=ri(s).hands===2,p=!u||u==="dagger"||o.style==="Attack",g=wb(o.swing,f,p),{coil:x}=g,m=U0(o.hurt,.094,.147,.44),_=Te(0,1,o.guard),b=o.block??10,y=U0(b,d?.15:.174,.31,.65),v=U0(b,.269,.306,.508),M=(o.incoming??0)*(1-y),w=y+.46*M,A=o.swing-b,T=A>.32&&A<.93,S=T&&!d?U0(b,.181,.316,.633):0,C=g.push*(1-S),R=g.follow*(1-S),F=i.motion.blend,D=h.shoulder,U=_*(-.18-(f?.48:.6)*x+(f?.574:.87)*C+.17*R)+.13*m-(d?.29:.12)*y,N=_*(.07-.125*x+.265*C+.046*R)-.16*m-.058*y+.094*v;l.rotation.y+=U,l.rotation.x+=N,l.rotation.z+=_*((p?.03:.107)*x-.072*C),c.rotation.y-=U*.87,c.rotation.x+=.42*_-N*.68,c.rotation.z-=.17*_,Mb(i.rig,_*(1-F),x,C,y);let Q=i.root;Q.updateWorldMatrix(!0,!1);let V=kt=>kt.transformDirection(Q.matrixWorld),st=kt=>Q.localToWorld(_t(kt.x,kt.y,kt.z).multiplyScalar(h.height)),lt=Sb(i,r,f,d),ot=.014*k(2.35*r),yt=f?Rn(-.104,1.192+ot,.437,1.047,.123):Rn(-D-.124,1.142+ot,.416,1.16,.094),St=xo(lt.blade,Tb(yt,f,p,g,D),_);if(St.y-=.047*m,St.z-=.086*m,d)St.x-=.045*w*C+.243*w*R,St.yaw-=.27*w*R,St.z-=.089*w*C;else{let kt=f?Rn(.024,.864,.566,.012,-1.21,.16):Rn(-.228,.862,.519,.015,1.154,.29);if(kt.y+=(1-h.height)*.61,f&&(kt.pitch+=Math.max(0,D-.21)*1.4),T){let P=Te(.078,.335,b),bt=Rn(-.112,1.115,.54,.835,.08,.2),mt=xo(bt,kt,P*(f?.61:.85));St=xo(St,mt,S)}else{kt.z+=.054*v,kt.y-=.033*v;let P=Math.abs(A)<.26?1-Te(.124,.437,b):1;!f&&p&&Math.abs(A)<.26&&(St.z+=.14*x,St.pitch+=.3*x),St=xo(St,kt,(y+.405*M*(1-C))*P)}}let{yaw:Y,pitch:j,flare:z}=St,B=u?j:1.35-.23*C,it=V(_t(k(Y)*q(B),k(B),q(Y)*q(B))),dt=V(_t(q(Y),0,-k(Y))),ct=p?0:(.12*g.arc+(f?.3:.43)*Te(.456,.608,o.swing)*(1-g.settle))*(1-S);dt.applyAxisAngle(it,Ji(1.38,Math.PI/2+ct,_));let Lt=td(a[0],st(St),it,u?.027:.006,z,!!u,1-_);if(u&&T1(t[u],Lt,it,dt),f)td(a[1],Lt.clone().addScaledVector(it,-.187),it,.027,z*(p?.47:.85)+.38*y*(1-S),!0,1-_);else if(d){let kt=w+(1-w)*(s.style==="Defense"?.28:0)*_;Ab(i,t.shield,e,lt.shield,{guard:_,protect:kt,push:C,coil:x,hit:m,block:y,shove:v})}else if(s.equipment.offhand?.id!=="torch"){let kt=a[1];if(u&&(kt.joint.rotation.z*=.71,kt.joint.rotation.x*=.54,kt.fore.rotation.x*=.65),!_)return;let P=st(Rn(D+.035-.12*y,1.14+.08*y+ot,.36-.108*C,0,0)),bt=Te(0,.86,_),mt=kt.joint.quaternion.clone(),ut=kt.fore.quaternion.clone();td(kt,P,V(_t(0,1,0)),.006),bt<1&&(kt.joint.quaternion.slerp(mt,1-bt),kt.fore.quaternion.slerp(ut,1-bt),bt<.78&&kt.relax())}}}function E1(){let n=document.createElement("div");n.className="world vitality",n.innerHTML="<div><i></i></div><b hidden></b>",n.hidden=!0,document.body.append(n);let t=n.querySelector("i"),e=n.querySelector("b"),i=-10;return{hit(s,r){i=s,e.textContent=String(r),e.classList.toggle("glance",r===0)},show(s,r,o,a,l,c,h){let u=s-i;if(n.hidden=!h&&u>1,n.hidden)return;let d=o.clone();if(d.y+=a,d.project(r),Math.abs(d.z)>1){n.hidden=!0;return}n.style.left=(d.x+1)*50+"%",n.style.top=(1-d.y)*50+"%",t.style.width=l*100/c+"%",e.hidden=u>=.94,e.hidden||(e.style.transform="translate(-50%,"+(32-22*u)+"px) scale("+(1+.28*Math.exp(-12*u))+")",e.style.opacity=String(1-Te(.58,.94,u)))}}}function C1(n,t,e,i,s){let r=e.life,o=Jm(r,t.nav),a=A1(n),l=E1(),c=new Map;for(let[v,M]of o.herd.entries()){let w=u1(n,M.spec,v),A=w.root,T={id:M.id,kind:"beast",root:A,point:M.point,name:M.spec.name+" (Lv "+M.spec.level+")",height:M.spec.size,examine:M.spec.examine,get reach(){return Bf(r,M.spec)},verb:"Attack",verbs:["attack"]};A.userData.targetId=M.id,A.position.set(M.point[0],Ln(...M.point),M.point[1]),A.rotation.y=M.yaw,c.set(M.id,{...w,target:T,m:M,bar:E1(),hit:-10,bite:-10,repelled:-10,connected:-10,killed:-10,rage:-10}),t.targets.set(M.id,T)}t.beasts=o.herd;let h=new pe(new Gi(.82,.9,40),new De({color:16743478,side:Ce,transparent:!0,depthWrite:!1}));n.add(h),h.rotation.x=-ft/2,h.visible=!1;let u=-10,d=-10,f=-10,p=r.style,g=0,x,m,_=-10;function b(v,M,w,A,T,S){let C=i.view,R=i.snapshot,F=v-(C.at-R.at)*.001,D=o.step(R.at/Bs,R.point,C.focus),U=!1,N=!1;for(let ot of D){let yt=c.get(ot.id);switch(ot.type){case"swing":u=F,p=ot.style,x=ot.weapon;break;case"charge":_=F,m=ot.id,yt.rage=F,yt.bite=F+1.2,h.position.set(ot.aim[0],Ln(...ot.aim)+.038,ot.aim[1]),s.impact("grunt",yt.root.position);break;case"lunge":yt.bite=F;break;case"strike":s.impact(ot.damage?"hit":"miss",yt.root.position),yt.bar.hit(v,ot.damage),ot.damage&&(yt.hit=F,U=!0);for(let St of ot.gains)St.up&&T(St.skill+" is now level "+St.level+".");break;case"hurt":if(ot.avoided)break;l.hit(v,ot.damage),ot.blocked?(f=yt.repelled=F,s.impact("block")):(d=yt.connected=F,U=!0,s.impact("hit"));break;case"heal":U=!0;break;case"slain":yt.killed=F,s.impact("grunt",yt.root.position);for(let St of ot.drops){if(r.ground.length>=as){T("Too many items on the ground. Pick some up first.");break}r.ground.push({id:St,qty:1,point:Gc(t.nav,yt.m.point,r.ground)})}N=!0,U=!0,i.send({type:"release"});break;case"defeat":i.respawn([0,.29]),A.stop(),A.close(),T("The dockhands carried you home. You kept your belongings."),u=d=f=-10,g=0,U=!0;break}}N&&t.sites.sync(r),U&&(e.save(),A.combatRefresh(N));let Q=o.active;(!Q||Q.id!==m)&&(_=-10);let V=x===r.equipment.weapon?.id?v-u:10,st=o.attacking||V<.94&&!C.route;g+=((st?1:0)-g)*(1-Math.exp(-(st?14:8)*M)),!st&&g<.001&&(g=0);let lt=Q?v-c.get(Q.id).bite:10;h.visible=!!Q&&v-_<1.8,h.visible&&(h.material.opacity=.64+.29*k(16*v));for(let ot of c.values()){let{m:yt,root:St,target:Y}=ot;if(Y.point=yt.point,Y.verbs=yt.dead?[]:["attack"],St.visible=!yt.dead||v-ot.killed<1.36,!St.visible)continue;let[j,z]=yt.point,B=_t(j,Ln(j,z),z),it=B.distanceTo(St.position),dt=Math.min(it,M*(yt===Q?1.89:.55));it>2.3?St.position.copy(B):it>0&&St.position.lerp(B,dt/it),St.rotation.y+=On(St.rotation.y,yt.yaw)*(1-Math.exp(-9*M));let ct=v-ot.bite,Lt=v-ot.rage,kt=v-ot.hit,P=v-ot.repelled,bt=v-ot.connected,mt=yt.dead?Te(0,.48,v-ot.killed):0;yt.dead&&(St.position.y-=Te(.83,1.36,v-ot.killed)),ot.pose(v,dt,Math.min(1,it*7),Te(.29,.6,ct)*(1-Te(.68,1.03,ct)),Te(0,.24,Lt)*(1-Te(1.47,1.8,Lt)),Te(0,.08,kt)*(1-Te(.1,.32,kt)),mt,Math.hypot(C.point[0]-j,C.point[1]-z),Te(.124,.318,P)*(1-Te(.375,.73,P)),Te(0,.102,bt)*(1-Te(.115,.31,bt)))}a(w,r,v,{busy:S,guard:g,style:p,swing:V,hurt:v-d,block:v-f,incoming:Te(.31,.59,lt)*(1-Te(.61,.78,lt))})}function y(v,M,w,A){l.show(v,M,w,A.height+.17,r.hp,Nn(r),!!o.active);for(let{root:T,bar:S,m:C}of c.values())S.show(v,M,T.position,C.spec.size+.18,C.hp,C.spec.hp,C===o.active)}return{fight:o,update:b,project:y}}function R1(n,t,e){let i=n.querySelector("#history"),s=n.querySelector("#fold"),r=Array.from(n.querySelectorAll("#channels button:not(#fold)")),o="All",a,l=!1,c=()=>{l=!i.clientHeight,l||(i.scrollTop=i.scrollHeight)};new ResizeObserver(()=>{l&&c()}).observe(i);function h(f){n.classList.toggle("folded",f),s.setAttribute("aria-expanded",!f),s.title=f?"Show chat":"Minimize chat",s.setAttribute("aria-label",s.title),f||c()}function u(f){o=f;for(let p of r)p.setAttribute("aria-pressed",p.textContent===o);for(let p of i.children)p.hidden=o!=="All"&&p.dataset.channel!==o;h(!1)}for(let f of r)f.onclick=()=>{e(),u(f.textContent)};s.onclick=()=>{e(),h(!n.classList.contains("folded"))};function d(f,p,g="Game",x){let m=i.scrollHeight-i.scrollTop-i.clientHeight<8;if(x&&a?.key===x.key&&a.channel===g)a.total+=x.quantity,a.row.textContent=x.summary(a.total);else{let _=document.createElement("div");if(_.dataset.channel=g,_.hidden=o!=="All"&&o!==g,p){let b=document.createElement("b");b.textContent=p+" \xB7 ",_.append(b)}_.append(f),i.append(_),i.children.length>100&&i.firstElementChild.remove(),a=x?{key:x.key,channel:g,row:_,total:x.quantity}:null}m&&c()}for(let f of t)d(f,null,"Local");return u("All"),d("Welcome to Portus Debitum."),{say:d,bottom:c}}var P1="The First Thing You Hear",Ea=[3,7,14,12],nd=[5,8,10,1];function L1(n=0){return{stage:"offer",layout:n,bells:nd[n],pulls:0}}function D1(n){return L1((n.layout+1)%nd.length)}var Sn={sale:{bion:"There\u2019s a chair free by the stove. The one by the door\u2019s taken.",nikos:"I made nine crossings yesterday. On the tenth I sat in the boat for an hour and let the man on the other side wave.",fee:5,role:"Wine seller",text:"Petrel sold. Bion has his bar. Nikos works the skiff."},grain:{fee:0,bion:"If you want work, put your name down. If you want to know how my hand is, ask me on the way home.",nikos:"He hired six men this morning. Sent two home for being drunk and another one for calling him sir.",role:"Hiring clerk",text:"Nikos found Bion lighter work. Petrel stayed in the family."},hands:{fee:0,bion:"The lad asked for a share of the catch. Good sign. He\u2019s seen us fish.",nikos:"I still wake up early to help him with the jars. By the time I get there he\u2019s sitting on one, eating his breakfast.",role:"Fisherman",text:"The brothers hired a lad to do the lifting. They kept Petrel."},signed:{bion:"Try the olives. Nikos brings me a jar every week. I\u2019m starting to think he\u2019s buying them back off the customers.",nikos:"If Damaris writes, tell her I\u2019ve put three aside already. Four if my brother ever pays for those olives.",fee:2,role:"Wine seller",text:"You witnessed the lease. Nikos kept Petrel and pledged his skiff."},baths:{fee:0,bion:"I went to look at that counter by the baths. I\u2019d have to sell towels as well. I can sell towels.",nikos:"Doros has offered to be our witness. I\u2019ve told him which day. I\u2019ve told his mother which day, too.",role:"Quay porter",text:"The lease went to someone else. The brothers are looking by the baths."}},k1={offer:["Bion","Speak to Bion"],bells:["arch","Quiet the bells at the shrine"],ready:["arch","Wave to Bion at the arch"],public:["Nikos","Answer Nikos at the arch"],figs:["Nikos","Hear what Nikos heard"],lease:["Damaris","Meet Nikos at the wine bar"]};function jc(n){return Sn[n.stage]?["Bion",n.visited?"Quest complete":"Find Bion the next day"]:k1[n.stage]}function U1(n){let t=n?.layout,e=L1(Number.isInteger(t)&&nd[t]?t:0);return!n||![...Object.keys(k1),...Object.keys(Sn)].includes(n.stage)||(e.stage=n.stage,e.stage==="bells"&&Number.isInteger(n.bells)&&n.bells>0&&n.bells<=15?(e.pulls=Number.isSafeInteger(n.pulls)&&n.pulls>0?n.pulls:0,(n.bells!==15||e.pulls>0)&&(e.bells=n.bells)):e.stage!=="offer"&&e.stage!=="bells"&&(e.bells=0),Sn[e.stage]&&n.visited===!0&&(e.visited=!0)),e}function N1(n){let t;for(let e=1;e<=15;e++){let i=n,s=[];Ea.forEach((r,o)=>{e&1<<o&&(i^=r,s.push(o))}),!i&&(!t||s.length<t.length)&&(t=s)}return t}var Eb={offer:{accept:"bells"},ready:{sell:"sale",expose:"public",listen:"figs"},public:{tell:"grain",private:"hands"},figs:{follow:"lease",decline:"baths"},lease:{witness:"signed",decline:"baths"}};function id({balance:n,pledge:t}){return n!==10?"Nikos taps the stack. \u201CThere\u2019s twenty there already. She only wants thirty in all.\u201D":t!=="skiff"?"\u201CPetrel\u2019s how I\u2019ll pay her back. It\u2019s the little skiff she can take if I don\u2019t.\u201D":null}function F1(n,t,e){if(t==="witness"&&(!e||id(e)))return n;if(n.stage==="bells"&&Number.isInteger(t)&&Ea[t]){let s=n.bells^Ea[t];return{...n,stage:s?"bells":"ready",bells:s,pulls:n.pulls+1}}if(Sn[n.stage]&&t==="finish"&&!n.visited)return{...n,visited:!0};let i=Eb[n.stage]?.[t];return typeof i!="string"?n:{...n,stage:i}}var Ca=(n,t,e)=>({who:n,text:t,mood:e}),he=(n,t)=>Ca("Bion",n,t),mi=(n,t)=>Ca("Nikos",n,t),qc=(n,t)=>Ca("Damaris",n,t),pi=(n,t)=>Ca("you",n,t),en=(n,t,e)=>({who:t,text:n,silent:!0,mood:e}),Zn=(n,t,e)=>({label:n,to:t,mood:e}),jn=(n,t,e)=>({label:n,to:t,event:e,silent:!0}),Ie=(n,...t)=>({lines:n,choices:t}),zs=jn("Walk away.","walk"),Zc=jn("Leave."),ed=Zn("What do you need the money for?","hand"),I1=Zn("Could Nikos buy your half?","short"),Yc=jn("Back to the harbor.",null,"finish"),Cb=jn("Leave without signing.","lost","decline"),Rb={offer:Ie([he("How loud can you shout?","wary")],Zn("HOW MUCH?","loud","shout"),Zn("What do you need shouted?","job"),jn("Pull your sleeve free.","walk")),loud:Ie([en("A dockhand drops a crate. Bion gives him a little wave.","Bion","startled"),he("Lovely. That\u2019s about right.","smile"),he("Five obols. Keep it down for a bit.","quiet")],Zn("What\u2019s the job?","job"),zs),walk:Ie([en("Bion steps aside. A moment later you hear him trying his luck with someone else.","Bion"),he("How loud can you shout?"),Ca("Ione","You know damn well how loud I can shout, Bion.","dry")],Zc),job:Ie([he("My brother Nikos is up at the shrine of Hermes. He\u2019s asking the god a question.","wary"),he("When he walks through the bell arch and takes his fingers out of his ears, shout \u201CSell it!\u201D"),he("Five obols if you do it.")],Zn("Why\u2019s he got his fingers in his ears?","hermes"),Zn("Sell what?","boat"),zs),hermes:Ie([he("You whisper a question to Hermes, stop up your ears and walk out of the market."),he("First thing you hear outside, that\u2019s his answer."),pi("And you want it to be me."),he("Well, he\u2019d know my voice.","dry")],Zn("What\u2019s he thinking of selling?","terms"),zs),terms:Ie([he("Our fishing boat, Petrel. Half his, half mine. We\u2019ve got a buyer offering sixty obols. I want my thirty."),pi("What will he do for work?"),he("He\u2019s still got his little skiff. Says there\u2019s no money in ferrying people across the bay.")],ed,zs),boat:Ie([he("Our fishing boat, Petrel. We own half each. There\u2019s a man offering sixty obols for her."),he("I want my thirty. Nikos says he can\u2019t make a living ferrying people in his little skiff."),he("So he\u2019s gone to ask Hermes."),pi("And if I shout, he\u2019ll take that for an answer?"),he("That\u2019s how it works here. You ask Hermes, cover your ears and walk out. First thing you hear outside is what the god says.")],ed,Zn("Why don\u2019t you shout it?","voice"),zs),voice:Ie([he("We shared a bed till I was fourteen. I can\u2019t so much as fart in the next room without him knowing it\u2019s me.","dry")],ed,zs),hand:Ie([en("Bion rests his right hand on the wall. With his left he straightens two of the fingers.","Bion"),he("Dropped a jar of oil yesterday. That\u2019s the third.","down"),he("The woman who runs the wine bar\u2019s giving up the lease. Thirty obols and the place is mine. I can do most of it sitting down.")],I1,Zn("Does he know about your hand?","oil"),zs),oil:Ie([he("He knows about the oil."),pi("What did you tell him?"),he("That I\u2019d been drinking.","down"),pi("And that\u2019s better?"),he("I can tell him I\u2019ve stopped drinking.","quiet")],I1,zs),short:Ie([he("He\u2019s got twenty. My half\u2019s worth thirty. I asked the landlady if she\u2019d wait for the other ten."),he("She\u2019s off to live with her son in Rhodes. She wants the lot before she goes."),pi("Where\u2019s my five coming from, then?"),en("Bion counts five obols into his palm.","Bion"),he("There goes the wine for opening night.","dry"),en("Four faint notes carry across the water from the town.","Bion"),he("Oh, hell. Last time those went off he took it to mean he should join the navy."),he("Head inland to the dolphin fountain. Follow the blue banners north. I\u2019ll meet you at the arch."),he("Tie up the bells before he comes through. Give me a wave when it\u2019s quiet.")],jn("Take the job. Quiet the bells.",null,"accept"),zs),waiting:Ie([he("Blue banners, north of the dolphin fountain. Give me a wave when you\u2019ve quieted the bells."),he("Five obols to shout \u201CSell it!\u201D as soon as his hands come down.","quiet")],Zc),question:Ie([mi("Give me a minute. I\u2019m trying to work out how to ask a god a question without telling him what to say.","down")],Zc),answer:Ie([en("A boy puts two figs back. Ione opens her mouth to call after him. Nikos lowers his hands. You can speak first.","Nikos","curious")],{...Zn("Sell it!","sold","shout"),event:"sell"},{...Zn("Bion offered me five obols to shout \u201CSell it!\u201D","public"),event:"expose"},jn("Keep quiet and listen.","figs","listen")),sold:Ie([en("Your voice echoes off the houses. Nikos looks up at the sky.","Nikos"),mi("All right, then.","down"),en("Nikos goes to shake hands with the buyer. Bion slips you five warm coins.","Bion"),he("Come by the wine bar tomorrow. I\u2019ll put out some olives.","smile")],jn("Let the evening pass.")),public:Ie([mi("Five? I\u2019ve been buying your bloody drinks all week.","stern"),he("Can we do this somewhere else?","wary"),mi("No, I think we\u2019ve got a pretty good crowd.","dry"),en("Bion walks off. Nikos watches him go.","Nikos")],{...Zn("He\u2019s having trouble with his hand.","told"),event:"tell"},{...Zn("Go after him. He ought to tell you himself.","alone"),event:"private"}),told:Ie([mi("His hand?"),pi("He\u2019s losing his grip. He wants to take over the wine bar."),en("Nikos looks at the oil stain down the front of Bion\u2019s tunic.","Nikos"),mi("Oh, shit. I made him pay for that jar.","down")],jn("Let him catch up with Bion.")),alone:Ie([en("Nikos follows Bion down the steps. Whatever they say to each other is lost in the noise of the market.","Nikos")],jn("Let the evening pass.")),figs:Ie([Ca("Ione","Take them, love. Your mother can pay me when she\u2019s got it.","smile"),en("The boy takes the figs. Nikos watches him run off.","Nikos"),mi("Did you hear that?"),pi("I did."),mi("Come with me to the wine bar. I want the landlady to hear that word for word.")],jn("Meet him at the wine bar.",null,"follow"),jn("Repeat the words and go.","lost","decline")),lease:Ie([en("Nikos sets twenty obols on the counter.","Nikos"),mi("I\u2019m buying Bion\u2019s half of our fishing boat. Here\u2019s twenty towards his lease. I\u2019ll owe you ten."),qc("I\u2019ve already told him. Thirty up front.","dry"),mi("I asked Hermes. Go on, tell her what he said.")],Zn("Take them, love. Your mother can pay me when she\u2019s got it.","termsOfLease")),termsOfLease:Ie([qc("That\u2019s very generous of my mother. She\u2019s been dead nine years.","dry"),mi("Look, if I don\u2019t pay by spring, you can have my skiff."),en("She runs her thumb down the little stack of coins.","Damaris"),qc("The little one tied up at the pier?"),mi("That\u2019s the one."),qc("All right. I\u2019ll give your friend here two obols to witness it.")],{...jn("Check the wax tablet.","seal","witness"),challenge:"lease"},Cb),seal:Ie([en("You press your seal into the wax. Damaris pays you from her own purse.","Damaris"),qc("Here\u2019s your two. You\u2019d be amazed how often a man forgets which boat he meant.","dry")],jn("Let the evening pass.")),lost:Ie([en("By the time Nikos returns with Doros as a witness, Damaris has already let the bar.","Nikos")],jn("Let the evening pass.")),sale:Ie([en("Bion\u2019s put a stool by the stove. There\u2019s a second one beside it.","Bion"),pi("Is Nikos coming?"),he("He\u2019s taking people across the bay in the skiff. Said he\u2019d come when he\u2019d earned what he used to make fishing.","down"),en("Bion stirs the pot.","Bion"),he("Have you eaten?")],Yc),grain:Ie([en("Bion is taking names for a crew to unload the grain boats. He holds the tablet steady with his knee.","Bion"),he("Nikos got me this. Reckons I can tell a lazy bastard when I see one."),pi("And the boat?"),he("Still ours."),en("He hands you the tablet.","Bion"),he("Next time somebody asks about my hand, send them to me.","quiet")],Yc),hands:Ie([he("We\u2019ve taken on a lad to do my lifting. Wages come out of my half of the catch."),pi("Did you tell Nikos?"),he("Showed him. He tried to straighten the fingers for me."),en("He looks towards the pier.","Bion"),he("He was always a bit thick about what he could mend.","smile")],Yc),signed:Ie([en("Bion is behind the counter, pouring with his left hand.","Bion"),pi("I thought you couldn\u2019t afford wine."),he("I had five obols left over, didn\u2019t I?","smile"),en("He gives you the first cup.","Bion")],Yc),baths:Ie([he("Nikos took Doros along to witness the lease. Too late. Somebody else got it."),pi("What will you do?"),he("There\u2019s another counter to let by the baths. I\u2019m taking a witness with me this time.")],Yc)};function O1(n,t){return t==="afterBion"?Ie([he(Sn[n.stage].bion)],Zc):t==="afterNikos"?Ie([mi(Sn[n.stage].nikos)],Zc):Rb[t]}function B1(n,t){if(Sn[n.stage]&&t==="Nikos")return"afterNikos";if(n.visited&&t==="Bion")return"afterBion";if(t==="Bion"){if(n.stage==="offer"||Sn[n.stage])return n.stage;if(n.stage==="bells"||n.stage==="ready")return"waiting"}if(t==="Nikos"){if(["public","figs","lease"].includes(n.stage))return n.stage;if(!Sn[n.stage])return"question"}if(t==="Damaris"&&n.stage==="lease")return"lease"}var z1="obol.port.player.v2";function V1(n){let t=!0;function e(l){try{return JSON.parse(n.getItem(l))}catch{return t=!1,null}}let i=e(z1),s=i?.oracle??e("obol.port.oracle.v1"),r=U1(s),o=Wm(i?.life);i||Us(o,Sn[r.stage]?.fee),o.issued||_r(o,{type:"kit"});let a={oracle:r,life:o,look:i?.look??e("obol.port.look.v1"),recent:Array.isArray(s?.recent)?s.recent.filter(l=>typeof l=="string").slice(-34):[],get saved(){return t},save(){try{n.setItem(z1,JSON.stringify({look:a.look,life:o,oracle:{...a.oracle,recent:a.recent}})),t=!0}catch{t=!1}return t}};return a}function H1(n,t=Math.random){let e=null,i=0,s=new Map;function r({type:u,id:d,station:f}){return co(n,u,d,f)}function o(u,d=i){let{spot:f,dish:p,once:g=!1,station:x}=u,m=f?"catch":p?"cook":u.type,_=f||p||u.id,b={type:m,id:_,station:x},{error:y,skill:v,tool:M,ticks:w}=r(b);return y?{error:y}:(e={command:b,skill:v,once:g,tool:M,start:d,ticks:w,spot:m==="catch"?_:null,dish:m==="cook"?_:null},{})}function a(){e=null}function l(){if(!e)return;let u=r(e.command);return e.tool!==u.tool?e.skill+" gear changed. Start again.":u.error}function c(u){let d=[];for(;i<u;){if(i++,n.tick++,!e)continue;let{spot:f,once:p,command:g,ticks:x}=e,m=i-e.start;if(f&&m===Math.max(1,Math.floor(x/2))){let v=r(g);!v.error&&v.tool===e.tool&&(s.has(f)||s.set(f,t()),e.hooked=x0(v,s.get(f)))}if(m<x)continue;let _=l(),b=_?{error:_}:_r(n,g,()=>s.get(f)??t());!b.error&&f&&s.delete(f);let y=b.error||l();p||y?a():(e.start=i,e.hooked=void 0),d.push({...b,finished:!e,reason:f?y:null})}return d}function h(u){return e?Math.max(0,Math.min(1,(u-e.start)/e.ticks)):0}return{start:o,cancel:a,advance:c,progress:h,invalid:l,get job(){return e}}}function Ii(n,t,e,i,s,r=0){return{inner:n,outer:t,bias:e,eyes:i,smile:s,crook:r}}var Qc={Wry:Ii(-1,0,6,1,9,12),Calm:Ii(5,-6,0,1,0),Warm:Ii(10,1,1,.84,23,1),Stern:Ii(-10,8,0,.75,-10),Curious:Ii(14,6,10,1.21,3,3),Weary:Ii(13,-13,-2,.64,-13,-2)},N0=Object.keys(Qc),Jc={smile:Qc.Warm,wary:Ii(2,2,-10,.88,-6,3),dry:Ii(-2,-2,12,.73,1,8),down:Ii(16,-10,0,.8,-17),quiet:Ii(4,-6,-3,.77,-3),shout:Ii(-7,10,0,1.19,-4),startled:Ii(20,10,1,1.35,-4),stern:Qc.Stern,curious:Qc.Curious};function sd(n,t,e){let i={};for(let s in n)i[s]=n[s]+(t[s]-n[s])*e;return i}function G1(n,t,e,i){let{look:s,features:r}=i,o=Qc[N0[s.expression]],a=e.children[0].geometry.attributes.position,l=a.array.slice(),c=n.userData.unit,h=t.scale.x,u=e.userData.span,d=n.getObjectByName("Portrait").children[0].geometry.attributes.position,f,p=0;function g(y){if(p!==y){if(p=y,!f){f=[];for(let v=0;v<d.count;v++){let M=d.getY(v),w=d.getZ(v),A=Gt((-M/c-88)/26,0,1)*Gt((w/c+12)/98,0,1);A&&f.push({i:v,y:M,z:w,weight:A})}}for(let{i:v,y:M,z:w,weight:A}of f)d.setXYZ(v,d.getX(v),M-c*A*y*14,w-c*A*y*1.5);d.needsUpdate=!0}}let x,m,_;function b(y,v=0,M=0,w=0){if(!(x===y&&p===v&&m===M&&_===w)){x=y,m=M,_=w,g(v),t.scale.y=c*y.eyes*(t.userData.blink??1),t.userData.aperture=y.eyes;for(let A=0;A<a.count;A++){let T=l[3*A],S=l[3*A+1],C=l[3*A+2],R=Math.abs(T)/h,F=Math.sign(T);if(S>0){let D=Gt((R-24)/69,0,1),U=y.inner*(1-D)+y.outer*D+F*y.bias+w*(F>0?1:.55);a.setXYZ(A,T,S+U*c,C+c*U*.14)}else{let D=Math.min(1,R/(67*u)),U=(y.smile+F*y.crook+r.smile*2)*D**1.55,N=1-D*D,V=Math.abs(S/c+96)<.001?Math.min(5,v*8)*N-1:S/c<-97?v*(3+21*N):0;a.setXYZ(A,T*(1-M*.24),S+c*(U-V),C+c*(M*(3+9*D)+Math.abs(U)*.07-1.5*v*N))}}a.needsUpdate=!0}}return b(o),{get rest(){return N0[s.expression]},get aperture(){return x.eyes},reset(){b(o)},react(y,v){if(v<=0||!Object.hasOwn(Jc,y)){this.reset();return}b(v>=1?Jc[y]:sd(o,Jc[y],v))},cue(y){let v=x,M=Object.hasOwn(Jc,y)?sd(o,Jc[y],.88):o;return(w,A,T,S,C=!1)=>{let R=C?1:Gt(w/.19,0,1);b(R===1?M:sd(v,M,R*R*(3-2*R)),A,T,S)}}}}var Mr={skin:["#f2ba86","#cf8350","#b66a3e","#935138","#653a2a","#42291f"],hair:["#291f20","#4c2a20","#9e4c29","#da9b40","#c8b5a4","#f4e8ca"],scarf:["#ac2f20","#cf8020","#196d70","#304a83","#73335c","#282732","#698040","#f4e3ba"],cloth:["#e9c997","#d49956","#538493","#494767","#914636","#4e6047","#a97789","#403438"]},W1=[{name:"Lean",height:1.091,torso:.843,cranium:1.144,shoulder:.15,waist:.113,depth:.109,hips:.124,arm:.565,leg:.644,head:.534,neck:.077},{name:"Classic",height:1,torso:.855,cranium:1.108,shoulder:.202,waist:.149,depth:.134,hips:.168,arm:.901,leg:.881,head:.686,neck:.084},{name:"Broad",height:.858,torso:.899,cranium:1.063,shoulder:.355,waist:.239,depth:.181,hips:.244,arm:1.516,leg:1.225,head:.986,neck:.068}],X1=[{name:"Attic",jaw:1,nose:1,brow:1,smile:1},{name:"Island",jaw:.83,nose:.71,brow:.67,smile:.56},{name:"Highland",jaw:1.13,nose:.9,brow:1.2,smile:-.22},{name:"Coastal",jaw:.91,nose:1.18,brow:.86,smile:.1}],q1=[{name:"Courier",top:"linen",neck:"shawl",bag:!0},{name:"Local",top:"linen"},{name:"Traveler",top:"linen",neck:"mantle"},{name:"Artisan",top:"apron"},{name:"Steward",top:"bordered",neck:"sash"}],Y1=[{name:"Sandals",part:"straps"},{name:"Buskins",part:"boots"},{name:"Low sandals",part:"low"}],gi={form:["Masculine","Feminine"],build:W1.map(n=>n.name),face:X1.map(n=>n.name),expression:N0,style:["Curls","Crop","Knot","Waves","Shaved","Twists"],beard:["None","Goatee","Full","Stubble"],outfit:q1.map(n=>n.name),shoes:Y1.map(n=>n.name)},Sr={...Object.fromEntries(Object.keys({...gi,...Mr}).map(n=>[n,0])),build:1,skin:1};function Z1(n={}){let t={...Sr};for(let[s,r]of Object.entries({...gi,...Mr}))Number.isInteger(n[s])&&r[n[s]]&&(t[s]=n[s]);let e=Object.fromEntries(Object.entries(Mr).map(([s,r])=>[s,r[t[s]]])),i={...W1[t.build]};return t.form&&(i.height*=.963,i.shoulder*=.855,i.waist*=.905,i.arm*=.872,i.hips*=1.072),{look:t,colors:e,fit:i,features:X1[t.face],clothing:q1[t.outfit],footwear:Y1[t.shoes].part}}function j1(n,{pick:t,choose:e,options:i,hover:s,drag:r,zoom:o,dismiss:a}){let l=new Map,c=!1,h,u=null;function d(){s(null),u=null}n.onwheel=g=>{g.preventDefault(),d(),a();let x=g.deltaY*(g.deltaMode===1?20:g.deltaMode===2?innerHeight:1);o(Math.exp(Math.max(-250,Math.min(250,x))*.0016))},n.oncontextmenu=g=>g.preventDefault(),n.onpointerdown=g=>{d(),a(),clearTimeout(h);let{pointerId:x,clientX:m,clientY:_}=g;n.setPointerCapture(x),l.set(x,{x:m,y:_}),c=l.size>1||g.button===1,!c&&g.pointerType!=="mouse"&&(h=setTimeout(()=>{c=!0,i(t(m,_,!0),m,_)},440))};function f(){let[g,x]=l.values();return Math.hypot(g.x-x.x,g.y-x.y)}n.onpointermove=g=>{let{clientX:x,clientY:m}=g,_=l.get(g.pointerId);if(!_){g.pointerType==="mouse"&&(u={x,y:m},s(t(x,m),x,m));return}let b=x-_.x,y=m-_.y;if(!c&&Math.hypot(b,y)<(g.pointerType==="mouse"?5:9))return;c=!0,clearTimeout(h);let v=l.size===2?f():0;_.x=x,_.y=m,l.size===1?(n.style.cursor="grabbing",r(b,y)):v&&f()&&o(v/f())},n.onpointerleave=d,n.onpointercancel=n.onlostpointercapture=g=>{l.delete(g.pointerId)&&(clearTimeout(h),c=!0,n.style.cursor="")},n.onpointerup=g=>{if(clearTimeout(h),!l.delete(g.pointerId)||(n.style.cursor="",c))return;let x=g.clientX,m=g.clientY,_=t(x,m,g.pointerType!=="mouse");g.button===2?i(_,x,m):g.button===0&&e(_[0])};let p=0;return function(x){u&&x-p>.09&&(s(t(u.x,u.y),u.x,u.y),p=x)}}function J1(n,{title:t,hint:e,primary:i,actions:s,menu:r,tip:o,confirmTouch:a}){n.setAttribute("aria-label",e),n.setAttribute("aria-haspopup","true");let l=!1,c,h,u=!1,d=()=>clearTimeout(c),f=p=>{if(d(),l)return;l=!0;let g=n.getBoundingClientRect();r(s(),p.clientX||g.left+g.width/2,p.clientY||g.top+g.height/2,t)};n.onpointerdown=p=>{d(),l=!1,u=p.pointerType!=="mouse",h=p,u&&(c=setTimeout(()=>{n.isConnected&&f(p)},440))},n.onpointerup=n.onpointercancel=d,n.onpointermove=p=>{p.pointerType==="mouse"&&!p.buttons&&o(e,p.clientX,p.clientY),h&&Math.hypot(h.clientX-p.clientX,h.clientY-p.clientY)>9&&d()},n.onpointerleave=()=>{d(),o(null)},n.oncontextmenu=p=>{p.preventDefault(),f(p)},n.onclick=p=>{p.detail||(l=!1),!l&&(o(null),i&&!(a&&u)?i():f(p))}}var Wt="#24161b",Ae="#582822",_e="#fff7ce",K1=n=>Vc[n]||n==="pearl"?"url(#@"+n+")":n,Yt=(n,t,e=Wt,i=2.5)=>'<path d="'+n+'" fill="'+K1(t)+'" stroke="'+e+'" stroke-width="'+i+'"/>',nn=(n,t)=>Yt(n,t,"none"),Mt=(n,t,e=1.7)=>Yt(n,"none",t,e),wr=(n,t,e,i,s,r="none",o=2)=>'<ellipse cx="'+n+'" cy="'+t+'" rx="'+e+'" ry="'+i+'" fill="'+K1(s)+'" stroke="'+r+'" stroke-width="'+o+'"/>',oe=(n,t,e,i,s,r)=>wr(n,t,e,e,i,s,r),He=(n,t)=>'<g transform="'+n+'">'+t+"</g>",Pa=(n,t)=>Array.from({length:n},(e,i)=>t(i)).join(""),Ia=(n,t,e)=>He("translate("+n+" "+t+") scale("+e+")",nn("M0 -1 .21 -.24 .86 0 .21 .21 0 1 -.2 .21 -.86 0 -.2 -.24Z",_e));function Ib(n){let t=Pa([0,2,4,6][n],i=>He("translate(0 "+i*-5+")",Yt("M5 43V49C6 58 41 58 41 49V43Z","bronze")+Mt("M10 48v3m4-2v3m5-2v3m6-2v2","#ffcd59",2)+wr(23,43,18,6,"brass",Ae,1.6)+Mt("M9 43Q17 36 36 41",_e))),e=oe(0,1,20,"bronze",Wt,2.6)+oe(-1,-1,19,"brass",Ae,1.4)+oe(-1,-1,14.8,"bronze","#ffe585",1.6)+oe(-2,-2,13.6,"brass","#9a501b",1.4)+Yt("M-13 2Q-10 -6 -4 -7L-5 -11Q1 -11 3 -7Q8 -6 9 0L12 -3 11 4 6 7 7 2Q3 -2 1 0L-3 5 -4 1 -9 1 -13 3Z","#ffec91","#a6561e",1.7)+oe(-7,-3,1.15,"#864318")+Mt("M-11 7Q-4 10 3 8","#b46524",1.8)+Mt("M-18 -4Q-15 -16 -5 -18",_e,2.1)+Ia(-13,-13,5);return t+He(n?"translate(41 37) rotate(-18) scale(.91)":"translate(32 32) rotate(-16) scale(1.31)",e)}var tg=Yt("M7 36C2 23 15 20 11 11Q17 12 18 18C24 11 23 9 22 3C36 10 35 21 32 24Q40 20 40 16C48 33 39 44 26 45Q14 47 7 36Z","#e7431d")+nn("M10 34Q10 28 15 24L17 28C18 21 29 18 26 10Q35 19 27 30Q34 29 39 24Q39 42 24 44Q12 44 10 34Z","#ff9722")+nn("M16 38Q15 32 24 24Q23 30 27 32L32 29Q33 42 24 44Z","#ffdf44")+nn("M19 40 24 33 27 41 24 44Z",_e)+oe(37,9,2,"#ffb33b")+oe(7,19,1.5,"#fff387"),Pb=He("rotate(40 32 32)",Yt("M27 19 38 19 36 62 32 66 27 63Z","ash")+Mt("M30 37 30 61","#eda354",2)+Pa(4,n=>He("translate(0 "+4*n+")",Yt("M26 40 38 37 38 41 26 44Z",n%2?"bronze":"ash",Wt,1.35)))+Yt("M25 56 38 53 38 58 26 61Z","brass",Ae,1.6)+Yt("M20 15 44 15 40 30 36 35 27 35 23 31Z","ash")+He("translate(18 -9) scale(.61 .7)",tg)+Yt("M20 17Q30 21 44 17L43 23Q32 26 21 23Z","bronze",Wt,2)+Yt("M23 26Q31 29 41 26L40 31 24 31Z","brass",Wt,2)+Mt("M25 20 32 21M27 28 32 29",_e)),Lb=Mt("M19 33C33 10 55 12 54 36",Wt,5)+Mt("M19 33C33 10 55 12 54 36","#ffdd90",2.4)+He("translate(26 26) rotate(37)",Yt("M-15 -23 -7 -25 -6 -20 7 -20 9 -25 16 -24 15 -14 11 -11 11 11 15 14 16 24 8 24 6 20 -6 20 -7 25 -15 24 -16 14 -11 11 -11 -12 -15 -14Z","ash")+Mt("M-12 -20V-16L-9 -14 M-12 20V15L-6 10","#ffcb75",2.4)+Pa(6,n=>He("translate(0 "+(n*4.4-11)+")",Yt("M-14 -1Q-16 -6 -8 -5L11 -2Q16 -1 13 4L-11 1Z","flax","#834621",1.3)+Mt("M-11 -3 -3 -2",_e,1.4)))+Mt("M-7 12 5 -12","#9c622e",4)+Mt("M-7 11 5 -12","#ffe4a4",2.3))+Yt("M51 37H57V46C56 65 31 63 32 46L34 39 43 48 37 48Q42 59 50 49Z","iron",Wt,2.2)+Mt("M54 41Q56 56 43 57","#eefaf7",1.9)+oe(54,35,4.5,"brass",Wt,2)+oe(54,35,1.8,Wt),Db=Mt("M54 8 49 42",Wt,4)+Mt("M54 8 49 42","#ffe3a3",1.9)+Yt("M5 54Q19 17 53 5L56 8Q26 24 13 60Z","brass")+Mt("M20 32Q34 14 53 7",_e,1.8)+Mt("M23 27 28 31M35 16 38 20M45 10 47 13",Ae,3.4)+Yt("M4 54 15 36 23 41 13 61 5 59Z","ash")+Mt("M7 50 15 54M13 39 21 44M11 44 16 47","#ffcb60",2.6)+He("rotate(10 49 44)",Mt("M49 29V59",Wt,5)+Mt("M49 29V59","#edbc59",2)+wr(49,44,7,11,"wine",Wt,2.5)+nn("M42 43Q43 33 49 33Q55 33 56 43Z","flax")+Mt("M43 45H55",_e,2)+oe(46,39,2,"white")),kb=Yt("M30 14C26 19 16 35 5 42Q9 56 38 57L58 47C47 41 42 27 37 15Z","jade")+nn("M12 45 29 40 35 22 45 44 56 46 43 54 28 56Z","#1d515f")+Mt("M16 33 37 55M24 24 49 49M35 20 50 40M44 30 20 51M38 23 11 43M51 39 34 56","#ffdb8c",2.2)+Mt("M7 42Q30 60 57 45",Wt,7)+Mt("M7 42Q30 60 57 45","#de933e",3.6)+[[8,44],[19,51],[33,54],[47,53],[56,47]].map(([n,t])=>oe(n,t,4.8,"iron",Wt,2)+oe(n-1,t-1.5,1.6,_e)).join("")+Mt("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18",Wt,6)+Mt("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18","#ffd27a",3)+Yt("M26 13 39 12 40 19 26 21Z","wine",Wt,2)+Mt("M28 15 36 14","#ff9163"),Q1=He("rotate(36 32 32)",Mt("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25",Wt,5)+Mt("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25","#baa64d",2.9)+[[30,42,-60],[34,46,54],[36,35,18],[23,35,-42],[27,29,-4],[41,33,56],[18,30,-76],[32,23,-41],[33,19,40],[45,25,-4]].map(([n,t,e])=>He("translate("+n+" "+t+") rotate("+e+")",Yt("M0 1Q-11 -8 0 -19Q11 -10 0 1Z","pine","#1b3527",1.9)+Mt("M-1 -5 0 -15","#c9eb8c",1.7))).join("")+[[31,6],[15,18],[44,15]].map(([n,t])=>He("translate("+n+" "+t+")",oe(0,0,4,"plum",Wt,1.3)+oe(-3,5,4,"plum",Wt,1.3)+oe(3,4,3,"#f7aada",Wt,1.1)+oe(-1,2,1.7,_e))).join("")+Yt("M24 47 39 44 38 51 26 54Z","bronze",Ae,1.9)+Mt("M26 49 35 47",_e,1.8));function rd(n){return Mt(n,Wt,10)+Mt(n,"#b83c3e",7)+He("translate(-.65 -1)",Mt(n,"#ff895e",5))+'<g stroke-dasharray="1 4">'+Mt(n,"#a64031",6)+"</g>"+He("translate(-1 -2)",Mt(n,"#ffc787",1.6))}var Ub=Yt("M11 26H52Q62 45 45 56Q31 62 17 56Q3 46 11 26Z","bronze")+nn("M13 32Q21 56 44 53L40 56Q9 62 10 33Z","#873025")+Mt("M10 40Q28 47 53 40","#663224",6)+Mt("M10 40Q28 47 53 40","#ffe598",2.3)+wr(31,26,24,10,"bronze",Wt,2.5)+wr(31,24,22,8,Wt,"#ffbf6f",2)+rd("M13 24C18 4 38 8 40 23")+rd("M24 24C39 8 58 21 51 36Q48 41 44 37")+rd("M8 46C-1 18 22 14 28 26");function $c(n,t){let e=t?"bronze":n?"reef":"sea",i=t?"roast":n?"reef":"iron";return He("translate(32 32) rotate(-39)",Yt(n?"M-8 -7 -5 -20 9 -10 18 -11 12 -4 -7 -1M-13 5 -14 14 0 9M5 9 7 17 15 8":"M-9 -6 -8 -15 6 -8M-8 6 -13 12 0 8",e,Wt,2.2)+Yt("M-19 -2 -35 -11 -31 0 -35 11 -19 3Z",e,Wt,2.4)+Mt("M-31 -6 -23 0 -31 6",n?"#ffca62":"#b2dbe1",1.5)+Yt(n?"M-24 -3C-8 -11 12 -23 28 -8L34 1Q22 18 0 12L-24 3Z":"M-24 -2Q9 -24 34 -1L33 2Q8 19 -24 2Z",i)+nn(n?"M-23 -2Q15 -24 32 -1Q4 -12 -23 2Z":"M-23 -1Q11 -22 33 0Q9 -7 -22 2Z",t?"#a54524":n?"#c23c30":"sea")+nn(n?"M-18 3Q13 10 30 2Q14 20 -18 3":"M-14 3Q13 6 29 3Q13 14 -14 3",t?"#ffd676":"#ffefd0")+(t?Mt("M-11 -4 -8 5M-3 -7 1 7M6 -8 10 6","#72301f",3.3)+Mt("M-9 -4 -7 2M-1 -6 2 4M8 -7 11 4","#ffe692",1.5):n?Mt("M-18 -2Q-4 -6 13 -6M-19 1Q2 -2 12 -1","#ffdf63",2.1)+Mt("M30 5q-2 10 -12 11M31 5q0 9 -6 12","#f5aa52",1.9):Mt("M-16 -2Q0 -9 14 -7","#79ecff",2.8)+Mt("M-12 0 10 -3","#fffde8",2.1)+Pa(5,s=>oe(-10+s*5,1.9,1.1,"#578189")))+Yt("M13 -8Q9 0 16 8L20 7Q13 2 15 -7",t?"#ffc76d":_e,n||t?Ae:"#294556",1.3)+Yt("M11 1 -1 9 3 3Z",e,n||t?Ae:"#284763",1.5)+oe(23,-2,5.3,t?"#ffc15a":_e,Wt,1.4)+oe(23.5,-2,3.4,"#17202c")+oe(22,-3.2,1.3,"white")+Mt("M29 2 33 1",Wt,1.6)+Mt("M-5 "+(n?"-10Q6 -15 16 -13":"-8Q5 -12 14 -9"),_e,1.6))}var Nb=["M24 30C3 22 1 40 12 37","M40 31C59 23 62 41 52 37","M26 33C-3 42 14 60 19 49","M39 33C65 46 49 55 46 48","M30 33C17 55 30 62 31 53","M34 33C35 53 48 60 51 56"].map((n,t)=>Mt(n,Wt,10)+Mt(n,t<2?"#b84056":"#e16464",6.4)+He("translate(-.5 -1.3)",Mt(n,"#ffad81",2))).join("")+Yt("M19 28C8 9 24 1 34 4Q55 10 45 29Q48 41 33 41Q17 42 19 28Z","rose")+nn("M18 25Q15 9 32 7Q19 16 22 26Z","#ffa473")+Mt("M21 16Q25 9 32 10","#ffdfb6",3)+[23,39].map(n=>oe(n,29,5.3,"brass","#662438",2)+wr(n,29,3.6,1.9,Wt)+oe(n-1,28,1,_e)).join("")+[[28,14],[33,13],[19,21],[43,19],[16,42],[12,46],[41,46],[26,50],[53,44]].map(([n,t])=>oe(n,t,1.6,"#ffc399")).join(""),Fb=oe(31,34,22,"pearl",Wt,3)+Mt("M12 36Q11 21 25 16","#fff6da",2.6)+nn("M17 44Q30 58 48 42Q34 62 17 44","#ffc49b")+wr(24,25,6,5,"white")+oe(18,34,2,_e)+Ia(48,12,10)+Ia(56,22,4),Ob=He("translate(32 32) rotate(42)",Yt("M-3 36V-28L0 -38 3 -28 3 36Z","flax")+Pa(3,n=>He("translate(0 "+(n*17-19)+") rotate("+(n%2?-9:6)+")",Yt("M-11 5 -16 0 -13 -7 -4 -9 9 -7 15 -3 13 6 6 10 -6 9Z","wine")+nn("M-14 0 -12 -6 -4 -8 9 -6 13 -2 5 2 -9 3Z","roast")+Mt("M-10 -4 -5 -5 2 -4",_e,1.8)+Mt("M-7 5 -5 8M1 4 3 8M8 2 10 5","#72232a",2.3)+oe(-9,0,2,"#ffbea1",Ae,1)+oe(-3,0,1.7,"#ffc994",Ae,.9)+(n<2?nn("M-6 9 -13 5 0 7 13 3 9 10Z","pine"):"")))),eg=[0,1,2,3].map(Ib);function Ra(n,t=!1){let e=n==="dagger",i=n==="longSword",s=e?35:i?43:40,r=e?13:2;return He("rotate(43 32 32)",Yt("M28 "+s+"h8v"+(58-s)+"h-8Z","ash")+Mt("M29 "+(s+5)+"l6 -2 m-6 7 6 -2 m-6 7 6 -2","#ffcd7d",1.6)+oe(32,58,4.1,"brass",Wt,2)+Yt("M26 "+s+" L"+(e?23:26)+" "+(r+12)+" 32 "+r+" "+(e?41:38)+" "+(r+12)+" 38 "+s+"Z",t?"iron":"ash")+nn("M27 "+(s-1)+"L"+(e?25:27)+" "+(r+12)+" 32 "+(r+3)+" 31 "+(s-1)+"Z",t?_e:"#ffe4a5")+Mt("M34 "+(r+15)+"l1 "+(s-r-18),t?"#526880":"#71301a",1.35)+He("translate(32 "+s+")",Yt(i?"M-16 4l2-8 14 2 14-2 2 8L0 2Z":"M-12 2v-6l12 2 12-2v6Z","bronze")+oe(0,0,3.6,i?"wine":"jade",Wt,1.5)))}var ng=oe(32,32,26,"bronze",Wt,3)+oe(32,32,21,"ash",Ae,2)+Mt("M22 14v36 M32 11v42 M42 14v36",Ae,1.5)+Mt("M24 15v34 M44 16v32","#f6b96b",1.3)+Pa(8,n=>He("rotate("+n*45+" 32 32)",oe(32,8,1.45,_e,Ae,.8)))+oe(32,32,11,"bronze",Wt,2)+oe(32,32,7,"brass",Ae,1.3)+Ia(29,28,3),Bb=Yt("M32 56C22 48 4 34 5 21Q6 8 18 8Q27 8 32 17Q37 7 46 8Q60 10 59 23Q58 36 32 56Z","wine",Wt,3)+nn("M10 23Q13 10 21 13L16 17L13 26Z","#ffcd9c")+Ia(15,18,4);function $1(n){let t=n?"#f7ce8d":"#ffedc6";return Yt("M32 20Q45 16 49 9C52 2 60 6 58 12Q62 17 55 19L38 26Z","flax",Wt,2.6)+Mt("M43 18L53 11",_e,2.8)+Yt("M6 36Q6 21 24 16L40 15Q53 15 52 31Q50 47 36 55C24 62 5 54 6 43Z",n?"roast":"wine",Wt,3)+Yt("M6 36C5 23 20 14 34 14C46 12 54 17 51 29Q46 45 33 50C19 54 7 48 6 36Z",t,Ae,1.8)+Yt("M12 34Q12 24 28 20Q46 15 46 25Q44 37 33 43C23 48 11 43 12 34Z",n?"roast":"wine",Ae,1.6)+(n?Mt("M18 31L23 40M24 25L31 38M32 22L38 33","#68261b",3.5)+Mt("M15 46Q23 50 30 47",_e,1.7):Mt("M12 34Q17 30 23 34Q32 40 45 26M22 34L26 27","#ffb697",2.1)+Mt("M16 34Q16 40 25 41","#ff897a",1.9)+Mt("M21 22Q27 18 36 17",_e,2.5))+Mt("M17 51L18 53M23 53L24 55",Ae,1.4)}var zb={dagger:Ra("dagger"),shortSword:Ra("shortSword"),longSword:Ra("longSword"),shield:ng,ash:Yt("M4 46L11 39L16 37L22 26L30 23L40 25L47 36L54 38L61 47L52 51L36 55L23 53L11 51Z","#817b82",Wt,3)+nn("M6 46L13 39L17 38L23 27L31 24L39 26L32 30L36 34L25 33L26 38L17 39L21 43Z","#e7dcd0")+nn("M26 51L37 43L42 45L48 37L55 41L58 47L40 52Z","#524953")+Yt("M22 26L21 19L27 14L40 19L39 28L31 31Z","#413c47")+nn("M22 20L27 15L38 19L31 23Z","#aba6a4")+Mt("M23 23L29 26L32 25M36 26L38 22M42 40L48 38","#ff8338",2.5)+Mt("M17 46L21 45M30 41L34 40",_e,2)+oe(42,12,2.3,"#ffbd4c",Ae,1)+oe(18,10,1.7,"#ff8d51",Wt,1),pork:$1(!1),chop:$1(!0),tusk:Yt("M13 6L34 13Q32 44 56 49Q36 61 19 43Q6 31 13 6Z","flax",Wt,3)+nn("M16 16Q13 39 38 48Q22 38 23 18Z",_e)+nn("M12 11L33 17L31 24L11 18Z","#c08c50")+Mt("M12 18L31 24M12 13L32 19",Ae,1.5)+Yt("M12 8Q13 3 25 7Q37 11 34 15Q32 18 21 14Q11 11 12 8Z","#dda663",Wt,2.4)+He("rotate(18 23 11)",wr(23,10.7,5,1.45,Ae))+Mt("M26 28Q28 45 46 49","#b58053",1.45),coin:eg[2],torch:Pb,line:Lb,rod:Db,net:kb,bait:Ub,thyme:Q1,fish:$c(!1,!1),mullet:$c(!0,!1),octopus:Nb,pearl:Fb,grilled:$c(!1,!0),roast:$c(!0,!0)+He("translate(25 30) scale(.51)",Q1),skewer:Ob},ig=Object.fromEntries(Object.entries(Vc).map(([n,t])=>[n,'<linearGradient id="@'+n+'" x1=".18" y1="0" x2=".61" y2="1">'+t.map((e,i)=>'<stop offset="'+[0,.31,.72,1][i]+'" stop-color="'+e+'"/>').join("")+"</linearGradient>"]));ig.pearl='<radialGradient id="@pearl" cx=".38" cy=".29" r=".74"><stop stop-color="#fffef3"/><stop offset=".29" stop-color="#ffe5db"/><stop offset=".57" stop-color="#f7a3a2"/><stop offset=".82" stop-color="#a05680"/><stop offset="1" stop-color="#e0a4d8"/></radialGradient>';var Vb=Mt("M19 24V13Q19 5 32 5T45 13V24",Wt,10)+Mt("M19 24V13Q19 5 32 5T45 13V24","#ce7e3f",5)+Mt("M22 8Q27 4 39 7",_e,2)+Yt("M7 23Q13 12 51 17L58 48 52 56 12 58 5 52Z","ash",Wt,3)+Yt("M11 25H51L50 53Q36 58 13 54Z","bronze",Ae,2)+Mt("M16 41V51L44 50","#f9ae5a",2)+Yt("M6 18Q25 11 55 17L52 35Q30 46 7 34Z","bronze",Wt,3)+Mt("M11 20Q25 16 49 19","#ffe299",2.4)+Yt("M26 15H37L36 47 31 52 26 47Z","ash",Ae,2)+Yt("M21 29H41V42H21Z","brass",Wt,2.6)+Mt("M27 35H35",Ae,4)+oe(13,29,2.2,_e)+oe(46,29,2.2,_e),Hb=Yt("M14 8 23 4Q33 16 41 4L51 9 57 24 48 32 50 53 32 60 13 53 16 32 6 23Z","bronze",Wt,3)+Yt("M18 6Q32 20 46 6L44 18 32 26 20 18Z",Wt,Ae,2)+Yt("M14 8 21 5Q21 14 32 20Q44 13 43 5L51 9Q48 18 56 25L48 34 32 31 15 34 7 25Q16 20 14 8Z","brass")+nn("M32 21 30 29 10 29 15 33 32 30 47 34 53 28 34 29Z","#924423")+Mt("M12 25 18 19 25 23M37 22 45 19 48 22",_e,2.7)+Mt("M16 37 32 42 48 37M16 45 32 50 48 45",Ae,5)+Mt("M16 36 32 41 48 36M16 44 32 49 48 44M16 52 32 57 48 52","#ffcf72",2.8),Gb=Yt("M12 9Q19 5 33 9L30 32Q35 37 50 40Q61 44 56 54L48 58 7 56 6 44 12 32Z","ash",Wt,3)+Yt("M7 46Q31 51 57 47L56 54 48 58 7 56Z","bronze")+Mt("M12 16 32 16M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48",Ae,7)+Mt("M12 15 32 15M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48","#eca052",4)+oe(21,36,4,"brass",Ae,1.8)+Mt("M9 50Q31 55 54 51","#ffda89",2),Wb=Yt("M13 6H53Q60 7 59 20H9Q5 8 13 6Z","ash",Wt,3)+Yt("M12 6H53Q44 7 49 33T40 57H11Q20 54 15 29T12 6Z","flax",Wt,3)+Yt("M6 44H37Q35 53 42 57H10Q3 57 6 44Z","bronze",Wt,2.6)+Mt("M21 16H40M22 23H41M23 30H33","#9b4d2b",3)+Yt("M40 40 35 61 45 57 53 61 52 42Z","wine")+oe(46,41,11,"wine",Wt,2.3)+oe(46,41,7,"#98282b","#ff9b46",2.4)+Ia(46,41,5),Xb=Yt("M5 13 23 5 40 12 57 6 59 51 42 59 24 52 6 59Z","flax",Wt,3)+nn("M7 37 16 27 27 29 39 37 48 31 57 17 58 50 42 58 23 50 7 57Z","jade")+Mt("M23 7 24 52M40 13 42 57","#66492d",2.6)+Mt("M8 35 16 26 27 29 38 36 48 30","#fff9ce",2.2)+Mt("M14 21 22 24 33 18 46 33","#833d27",2.5)+Mt("M39 28 53 42M39 42 53 28","#8a2422",7)+Mt("M39 27 53 41M39 41 53 27","#f56037",3),qb=["wine","jade","brass"].map((n,t)=>He("translate("+(6+t*18)+" 0)",Yt("M0 54V"+(33-t*13)+"h14V54Z",n,Wt,2.8)+Mt("M3 50V"+(36-t*13)+"h8",_e,1.9))).join("")+Yt("M4 53H60L56 59H6Z","bronze",Wt,2),Yb=oe(32,32,27,"brass",Wt,3)+oe(32,32,22,"jade",Ae,2.5)+Mt("M23 24C23 11 42 11 42 23C42 31 31 30 31 37",Wt,10)+Mt("M23 23C23 10 42 10 42 22C42 30 31 29 31 36",_e,6)+oe(31,46,4.6,_e,Wt,1.9),Zb=He("translate(-1 9) scale(1 .83)",$c(!1,!1))+Mt("M6 50Q11 45 18 50T30 50T42 50T55 50",Wt,7)+Mt("M6 49Q11 44 18 49T30 49T42 49T55 49","#70ded7",4),jb=He("translate(5 1) scale(1.12 1.11)",tg)+Mt("M10 46 54 56M54 46 10 56",Wt,10)+Mt("M10 46 54 56M54 46 10 56","#c17939",5)+oe(10,55,4,"brass",Ae,1.6)+oe(54,55,4,"brass",Ae,1.6),Jb={...zb,Attack:Ra("shortSword",!0),Strength:Yt("M6 34L14 23L24 28L28 36Q35 26 46 33L41 21L31 21L30 11L43 6L51 10L59 39Q52 56 29 56L9 48Z","bronze",Wt,3)+Mt("M27 36Q30 46 43 40M42 21L49 18M34 11L37 16",Ae,2)+nn("M29 37Q39 29 44 36L37 35Z",_e),Defense:ng,Vitality:Bb,combat:He("translate(64 0) scale(-1 1)",Ra("shortSword",!0))+Ra("longSword",!0),hunt:Yt("M5 33L13 32L22 22L18 11L32 17L42 15L55 23L59 39L43 48L19 46L7 41Z","ash",Wt,3)+Yt("M4 32L16 30L18 41L6 43Z","rose")+oe(24,28,3,_e,Wt,1.6)+Yt("M20 40L14 36L13 28Q8 42 20 46Z","flax",Wt,1.6)+Mt("M35 20L46 27M39 18L50 25",Ae,2),bag:Vb,gear:Hb,sandals:Gb,journalOpen:Wb,places:Xb,skills:qb,info:Yb,Fishing:Zb,Cooking:jb},Qb=0;function F0(n,t){let e=n==="coin"&&t!=null?eg[T0(t)]:Jb[n];if(typeof e!="string")throw Error("Missing icon "+n);let i=new Set(Array.from(e.matchAll(/#@(\w+)/g),r=>r[1]));return('<svg aria-hidden="true" viewBox="0 0 64 64"><defs>'+Array.from(i,r=>ig[r]).join("")+'</defs><g stroke="none" stroke-linecap="round" stroke-linejoin="round">'+e+"</g></svg>").replaceAll("@","obol"+ ++Qb+"-")}var Jn=n=>document.getElementById(n);function je(n,t,e,i){let s=document.createElement(t);return s.className=e,i&&(s.textContent=i),n.append(s),s}function O0(n,t,e,i=""){let s=je(n,"button",i,t);return s.onclick=e,s}function Pi(n,t,e){let i=je(n,"span","mini");i.innerHTML=F0(t,e)}function sg({sound:n,fight:t,account:e,world:i,player:s,travel:r,choose:o,say:a,away:l,clear:c,journal:h,menu:u,tip:d}){let f=e.life,p=Jn("ledger"),g=Jn("pages"),x=Jn("exchange"),m=Jn("stock"),_=Jn("receipt"),b=H1(f),y=null,v=null,M=null,w=Array.from(Jn("tabs").children),A={info:Jn("help"),journalOpen:Jn("journal"),gear:Jn("equipment")},T=window.matchMedia("(max-width: 720px), (max-height: 500px)"),S=[];for(let I of f.ground){let E=i.nav.nearest(I.point)??[0,.29];I.point=S.some(({point:[O,Z]})=>Math.hypot(O-E[0],Z-E[1])<.14)?Gc(i.nav,E,S):E,S.push(I)}i.sites.sync(f);function C(){return v?(c(),x.hidden=!0,v=null,y==="bag"&&Qt(),d(null),!0):!1}function R(I){c(),T.matches&&I!=="bag"&&C(),y=I,M=null,p.hidden=!y,p.dataset.tab=I||"";for(let E of w)E.setAttribute("aria-expanded",E.id===y);for(let[E,O]of Object.entries(A))O.hidden=E!==y;g.hidden=!!A[y],p.scrollTop=0,Qt()}function F(){return y?M!==null?(M=null,Qt(),!0):(R(null),!0):!1}for(let I of w)I.innerHTML=F0(I.id),I.title=I.getAttribute("aria-label"),I.setAttribute("aria-controls","ledger"),I.onclick=()=>R(y===I.id?null:I.id);function D(I){v=I,R("bag"),x.hidden=!1,_.textContent="",m.scrollTop=0,pt()}Jn("putAway").onclick=C;function U(I){if(I.type==="eat"&&!t.canEat){a("Finish chewing first.");return}let E=_r(f,I);if(I.type==="eat"&&!E.error&&t.eat(),!E.error){let Z=b.invalid();Z&&(N(),a(Z)),e.save(),i.sites.sync(f)}let O=!!I.shop;return E.error&&O?_.textContent=E.error:(_.textContent="",(E.error||E.text)&&a(E.error||E.text,null,O?"Trade":"Game")),Fe(),E}function N(){return b.job?(b.cancel(),y==="skills"&&Qt(),!0):!1}function Q(I){let{error:E}=b.start(I,r.snapshot.at/Bs);if(E){I.type==="cook"?_.textContent=E:a(E);return}C(),y==="skills"&&Qt()}function V({id:I,verb:E}){E==="fish"&&Q({type:"catch",id:I}),E==="trade"&&D(I),E==="cook"&&D("hearth"),E==="pickup"&&U({type:"pickup",index:i.targets.get(I).index})}function st(I){if(I.error)a(I.error);else if(I.failed){if(e.save(),I.residue==="ash"){let E=O=>O===1?"Your supper turns to ash.":O+" portions burnt to ash.";a(E(1),null,"Game",{key:"ash",quantity:1,summary:E})}I.reason&&a(I.reason)}else{e.save();let E=I.caught||I.cooked,O=I.quantity??1,Z=ke[E],nt=Z.name.toLowerCase(),tt=I.caught?"catch":"cook",Dt=gt=>{let Nt=/^[aeiou]/.test(nt)?"an":"a",zt=gt===1?Nt+" "+nt:gt+" "+(Z.plural||nt+"s");return"You "+tt+" "+zt+"."};a(Dt(O),null,"Game",{key:E,quantity:O,summary:Dt}),I.pearl&&a("You find a rose pearl."),I.up&&a(I.skill+" is now level "+I.level+"."),I.reason&&a(I.reason)}Qt()}let lt;function ot(I){for(let Z of b.advance(r.snapshot.at/Bs))st(Z);let E=b.job,O=b.progress(r.view.at/Bs);if(E&&E.start!==lt&&O>=(E.spot?.355:.1))if(lt=E.start,E.spot){let[Z,nt]=vn[E.spot].point;n.play(E.tool==="net"?"net":"float",{x:Z,y:-.6,z:nt})}else n.play("grill",i.targets.get("hearth").root.position);i.sites.update(I,f,s(),E,O)}function yt(I,E){if(l()){a("Return to the dock first.");return}o({id:I,verb:E}),T.matches&&R(null)}function St(I,E,O,Z,nt,tt=!1){J1(I,{title:E,hint:O,actions:Z,primary:nt,confirmTouch:tt,menu:u,tip:d})}function Y(I,E){T.matches&&R(null),a(I,E)}function j(I){let E=ke[I];return{label:"Examine",run:()=>{let O=E.about+(E.food?" Heals "+E.food+". +25% Fishing XP for "+E.food+" catches.":"");v?_.textContent=O:Y(O,E.name)}}}function z(I){return Object.entries(vn).filter(([,E])=>!I||E.gear.includes(I)).map(([E,O])=>({label:"Fish",name:O.name,run:()=>yt(E,"fish")}))}function B(){let I=je(g,"div","pack");function E(O,Z){M=null,U({type:"move",index:O,to:Z})}f.bag.forEach((O,Z)=>{let nt=je(I,"button","slot");if(nt.setAttribute("aria-pressed",M===Z),nt.ondragover=Bt=>Bt.preventDefault(),nt.ondrop=Bt=>{Bt.preventDefault();let W=Bt.dataTransfer.getData("application/x-obol");W!==""&&f.bag[+W]&&E(+W,Z)},O&&(Pi(nt,O.id,O.qty),O.qty>1&&je(nt,"b","",O.qty)),M!==null){nt.onclick=()=>E(M,Z),nt.setAttribute("aria-label","Move to slot "+(Z+1));return}if(!O){nt.setAttribute("aria-label","Empty slot "+(Z+1));return}let{id:tt,qty:Dt}=O,gt=ke[tt];nt.draggable=!0,nt.ondragstart=Bt=>{d(null),Bt.dataTransfer.setData("application/x-obol",String(Z))};let Nt=Bt=>()=>{f.bag[Z]?.id===tt&&U({type:Bt,index:Z,point:Bt==="drop"?Gc(i.nav,r.view.point,f.ground):void 0})},zt=ba[v],vt=zt?.buys[tt]!=null,Rt=!l()&&gt.food,te=!l()&&Object.values(_0).some(Bt=>Object.hasOwn(Bt.cost,tt))&&tt!=="thyme",Zt=()=>{let Bt=[];return zt?[...vt?bt(tt,!0):[],j(tt)]:(gt.slot&&Bt.push({label:"Equip",run:Nt("equip")}),l()||(Rt&&Bt.push({label:"Eat",run:Nt("eat")}),Bt.push(...z(tt)),te&&Bt.push({label:"Go to grill",run:()=>yt("hearth","cook")})),Bt.push({label:"Move",run:()=>{M=Z,Qt()}}),l()||Bt.push({label:"Drop",run:Nt("drop")}),Bt.push(j(tt)),Bt)},It=gt.name+(Dt>1?" \xD7 "+Dt:"");if(zt){let Bt=It+" \xB7 "+(vt?bt(tt,!0)[0].name:"Not traded here");St(nt,It,Bt,Zt,()=>{let W=nt.getBoundingClientRect();d(Bt,W.left,W.top)})}else{let Bt=gt.slot||Rt||te?Zt()[0]:null;St(nt,It,Bt?Bt.label+" \xB7 "+It:It,Zt,Bt?.run)}})}function it(){let I=Jn("worn");I.replaceChildren();let E=e.look||Sr;for(let[Z,nt]of[["outfit","gear"],["shoes","sandals"]]){let tt=je(I,"div","trip");Pi(tt,nt),je(tt,"span","label",gi[Z][E[Z]??Sr[Z]])}let O=je(I,"div","tools");for(let Z of Object.values(f.equipment)){if(!Z)continue;let{id:nt}=Z,tt=ke[nt].name,Dt=je(O,"button","slot");Pi(Dt,nt);let gt=()=>U({type:"unequip",id:nt});St(Dt,tt,"Remove \xB7 "+tt,()=>[{label:"Remove",run:gt},j(nt)],gt)}for(let Z of["line","rod","net"]){if(!di(f,Z))continue;let nt=je(O,"button","slot");Pi(nt,Z);let tt=ke[Z].name;St(nt,tt,tt,()=>[...l()?[]:z(Z),j(Z)])}}function dt(){l()||(o({verb:"walk",point:Zm}),T.matches&&R(null))}function ct(){let I=O0(g,"",dt,"trip trail");I.disabled=l(),Pi(I,"hunt"),je(I,"span","label","Boar pasture")}function Lt(){let I=ri(f),E=M0(f),O=je(g,"div","armName");Pi(O,f.equipment.weapon?.id??"Strength"),je(O,"h2","",I.name);let Z=(E.ticks*.6).toFixed(1)+"s \xB7 Max hit "+E.max+" \xB7 Guard "+E.guard;St(O,I.name,Z,()=>[{label:"Check stats",run:()=>Y(Z,I.name)}]);let nt=je(g,"div","pulse");Pi(nt,"Vitality"),je(nt,"span","",f.hp+" / "+Nn(f)).style.setProperty("--health",f.hp*100/Nn(f)+"%");let Dt=je(g,"div","stances");for(let[gt,Nt]of Object.entries(gr)){let zt=gt===f.style,vt=O0(Dt,"",()=>U({type:"stance",id:gt}),"stance");vt.setAttribute("aria-pressed",zt),Pi(vt,gt),je(vt,"span","",Nt.name);let Rt="Trains "+gt+" and Vitality \xB7 +"+Nt.bonus+" "+gt;St(vt,Nt.name,Nt.name+" \xB7 "+Rt,()=>[{label:"Select",name:Nt.name,run:()=>U({type:"stance",id:gt})},{label:"Check style",run:()=>Y(Rt,Nt.name)}],()=>U({type:"stance",id:gt}))}f.issued?ct():O0(g,"Claim practice set",()=>U({type:"kit"}),"goldButton")}function kt(){let I=je(g,"div","levels");for(let E of v0){let O=f.xp[E],Z=yr(O),nt=je(I,"button","level");Pi(nt,E),je(nt,"span","",String(Z));let tt=E+" \xB7 "+Z,Dt=tt+" \xB7 "+O+" / "+Gm(Z+1)+" XP";St(nt,tt,Dt,()=>{let gt=[];return l()||(b.job?.skill===E&&gt.push({label:Et(),run:N}),E==="Fishing"&&gt.push(...z()),E==="Cooking"&&gt.push({label:"Go to grill",run:()=>yt("hearth","cook")})),gt.push({label:"Check XP",run:()=>Y(Dt+(E==="Fishing"&&f.fed?" \xB7 +25% for "+f.fed+" catches":""))}),gt})}}function P(){function I(E,O,Z,nt){let tt=O0(g,"",()=>yt(E,O),"trip");tt.disabled=l(),tt.dataset.place=E,Pi(tt,nt),je(tt,"span","label",Z)}ct(),f.shrine&&I("arch","inspect","Bell arch","places"),I("hearth","cook","Quayside grill","grilled");for(let[E,O]of Object.entries(vn))I(E,"fish",O.name,O.catch);for(let[E,O]of Object.entries(ba))I(E,"trade",O.name,{fish:"rod",fruit:"thyme",counter:"skewer"}[E]);f.ground.forEach((E,O)=>I("drop"+O,"pickup",ke[E.id].name+" \xD7 "+E.qty,E.id))}function bt(I,E){let O=v,Z=Ff(f,O,I,E),nt=E?di(f,I):ke[I].stack?5:1;return(nt>1?[1,nt]:[1]).map(tt=>{let Dt=tt*Z;return{label:(E?"Sell ":"Buy ")+(E&&tt>1?"all":tt),name:Dt?Dt+" obol"+(Dt===1?"":"s"):"Free",run:()=>{O===v&&U({type:E?"sell":"buy",shop:O,id:I,qty:tt})}}})}function mt(){let I=ba[v],E=je(m,"div","wares");for(let O of Object.keys(I.stock)){let Z=je(E,"button","slot");Pi(Z,O);let nt=ke[O].name,tt=bt(O,!1)[0],Dt="Buy "+nt+" \xB7 "+tt.name;St(Z,nt,Dt,()=>[...bt(O,!1),j(O)],tt.run,!0)}}function ut(){let I=je(m,"div","wares");for(let[E,O]of Object.entries(_0)){let Z=ke[E].name,{error:nt,chance:tt,unlocked:Dt}=co(f,"cook",E,v),gt=je(I,"button","slot");nt&&gt.classList.add("unavailable"),Pi(gt,E);let Nt={type:"cook",id:E,station:v},zt=()=>Q({...Nt,once:!0}),vt="Cook "+Z+(nt?" \xB7 "+nt:"");St(gt,Z,vt,()=>[{label:"Cook one",run:zt},{label:"Cook all",run:()=>Q(Nt)},{label:"Recipe",run:()=>{_.textContent="Level "+O.level+" \xB7 "+Object.keys(O.cost).map(Rt=>ke[Rt].name).join(" + ")+(Dt?" \xB7 "+tt+"% success":"")}},j(E)],zt,!0)}}function pt(){if(!v)return;let I=m.scrollTop;m.replaceChildren(),Jn("ledgerTitle").textContent=v==="hearth"?"Quayside grill":ba[v].name,Jn("pocket").hidden=v==="hearth",Jn("pocket").innerHTML=F0("coin",di(f,"coin"))+di(f,"coin"),v==="hearth"?ut():mt(),m.scrollTop=I}function Qt(){if(!y)return;d(null);let I=p.scrollTop;M!==null&&!f.bag[M]&&(M=null),g.replaceChildren(),y==="bag"&&B(),y==="gear"&&it(),y==="combat"&&Lt(),y==="skills"&&kt(),y==="places"&&P(),y==="journalOpen"&&h(l()),p.scrollTop=I}function Et(){return b.job?"Stop "+b.job.skill.toLowerCase():null}let Xt=Jn("health");function Se(){let I=Nn(f);Xt.firstElementChild.textContent=f.hp,Xt.style.setProperty("--hp",100*f.hp/I+"%"),Xt.classList.toggle("low",f.hp*4<=I),Xt.title="Health "+f.hp+" / "+I,Xt.setAttribute("aria-valuemax",I),Xt.setAttribute("aria-valuenow",f.hp)}Se();function Fe(){Se(),Qt(),pt()}return R(T.matches?null:"bag"),{update:ot,stop:N,arrive:V,close:C,collapse:F,refresh:Fe,combatRefresh(I){if(Se(),(y==="skills"||I&&y==="places")&&Qt(),y==="combat"){let E=g.querySelector(".pulse>span:last-child");E.textContent=f.hp+" / "+Nn(f),E.style.setProperty("--health",f.hp*100/Nn(f)+"%")}},get fishing(){return!!b.job?.spot},get working(){return Et()}}}var Bn="#68412b",Vs="#e4ac51",Tr="#ffe3b7",B0="#275f62",$b="#ad4932";var on=Ue(422),xi=n=>n[Math.floor(on()*n.length)];function V0(n){let t=new Map;return{leaf(e,i,s,r,o,a,l,c){t.has(c)||t.set(c,[]);let h=[e,i,s],u=[e+o*q(r),i+l,s+o*k(r)],d=[e+.45*o*q(r),i+l*.48+a*.48,s+.45*o*k(r)];for(let f of[-1,1]){let p=[d[0]-f*a*k(r),d[1]-a*.65,d[2]+f*a*q(r)];t.get(c).push(h,d,p,d,u,p)}},finish(){for(let[e,i]of t)$t(n,e,i)}}}function z0(n,t,e,i,s=1){let r=V0(n);for(let o=0;o<15;o++){let a=o*2.4,l=(.16+on()*.46)*s,c=(.17+on()*.44)*s,h=t+c*k(a),u=i+c*q(a);ht(n,"#585c20",[t,e-.1*s,i],[h,e+l,u],s*.021,s*.009,4);for(let d=0;d<9;d++){let f=.32+on()*.7;r.leaf(t+f*(h-t),e+f*l,i+f*(u-i),a+d*2.4,.24*s,.072*s,s*(on()-.34)*.29,xi(["#788035","#99a349","#405a29"]))}for(let d=0;d<4;d++){let f=d*1.57+a,p=xi(["#b62c54","#e34667","#ef6984","#c93979"]);for(let g=0;g<3;g++)r.leaf(h+k(f)*s*.1,e+l,u+q(f)*s*.1,g*2.094+f,.117*s,.062*s,.1*s,p)}}r.finish()}function H0(n,t,e,i,s=.65){let r=G(n,t,0,e);r.scale.setScalar(i);let o=V0(r),a="#715038";tn(r,a,[[0,.36,.31],[.3,.22,.21,.055],[1.07,.168,.19,.24,.09],[1.7,.19,.15,-.03,.04],[2.48,.1,.09,.12,.1]],8);for(let l=0;l<7;l++){let c=l*2.4,h=k(c),u=q(c),d=1+on()*.49;we(r,l%2?a:"#886043",[[s*h,.01,s*u],[.19*h,.24,.18*u],[.24+.129*h,1.1,.075+.14*u],[.11*h,1.57,.09*u]],.09,.046,5);let f=[d*h,2.3+on()*.71,d*u];we(r,a,[[0,1.58,.04],[h*.52,1.87,u*.54],[h*1.03,2.02+on()*.14,u*.96],f],.145,.055,6);for(let p=0;p<4;p++){let g=c+1.75*p,x=p?.48:0,m=f[0]+x*k(g),_=f[2]+x*q(g),b=f[1]+on()*.45;K(r,xi(["#576636","#66743b","#788443"]),m,b,_,.64,.43,.58).rotation.set(g,.4*p,c*.17),K(r,xi(["#8b984d","#98a454","#b0af65"]),m-.1,b+.275,_,.59,.347,.56).rotation.y=g;for(let v=0;v<35;v++){let M=v*2.4+g,w=on()*1.9-1,A=Math.sqrt(1-w*w),T=m+.42*A*q(M),S=b+.11+w*.4,C=_+.42*A*k(M);o.leaf(T,S,C,M,.21+on()*.22,.076,(w-.16)*.32,w>0?xi(["#a2ad64","#b7bb71","#859452"]):xi(["#68773c","#819047","#485d37"]))}}}for(let l=0;l<4;l++){let c=.61*q(l*1.57),h=3.22+on()*.33,u=.61*k(l*1.57);K(r,"#91a053",c,h,u,.8,.56,.71);for(let d=0;d<62;d++){let f=d*2.4,p=Math.sqrt(on());o.leaf(c+.63*p*q(f),h+.44*Math.sqrt(1-p*p),u+.55*p*k(f),f,.27,.091,.18-.21*p,xi(["#869447","#aec16b","#abb763"]))}}o.finish()}function G0(n,t){tn(n,"#5a3928",[[-.18,.17],[.04,.15],[.32,.106],[1.33,.068]],9);let e=V0(n);for(let r=0;r<6;r++){let o=r*Ct/6;ht(n,r%2?"#644129":Bn,[.21*q(o),.01,.21*k(o)],[.064*q(o),.47,.064*k(o)],.048,.027)}let i=r=>.48*Math.sqrt(Math.min(1,r*6+.04))*(1-.971*r*r),s=r=>.52+(t-.52)*r;tn(n,"#324d32",Array.from({length:13},(r,o)=>[s(o/12),.85*i(o/12)]),9);for(let r=0;r<23;r++){let o=r*2.4,a=.48+.083*q(5*o),l=q(o),c=k(o),h=["#4e6635","#566e38","#395632"][r%3],u=G(n,0,a,0,ft/2-o);tn(u,h,[[0,.036,.046,0,.078],[.205,.093,.106,0,.229],[.432,.105,.1,0,.342],[.66+.09*l,.009,.012,0,.47]],5),e.leaf(.19*l,a+.142,.19*c,o,.32,.116,.51+.08*c,h)}for(let r=0;r<10;r++)for(let o=0;o<18;o++){let a=o*2.4+r,l=(r+.38+.32*q(a*4))/10,c=i(l),h=q(a),u=k(a),d=s(l),f=xi(r<3?["#425d32","#4d683a","#354e31"]:["#698348","#536e3a","#405b32"]),p=(t-.52)*Math.min(.154+.03*k(a*3),(1-l)*(.64+.23*k(a*5)));if(o%3===0){let g=c*.78,x=.39*c,m=G(n,g*h,d,g*u,ft/2-a);tn(m,f,[[0,.042],[p*.38,x,x,0,0,c*.11],[p,.02,.025,0,0,c*.11]],5)}e.leaf(c*.78*h,d,c*.78*u,a,c*(.32+.16*k(a*8)),.29*c,p*.79,f)}e.finish()}function rg(n,t,e,i,s,r){let o=xi([B0,"#406866","#82412c","#4b6c75"]);for(let l=0;l<4;l++){let c=l%2?i:t,h=G(n,0,0,0,l*ft/2),u=G(h,0,0,(l%2?t:i)/2),d=Math.max(1,Math.floor(c/2.8));for(let f=0;f<d;f++){let p=l?(f+.5)*c/d-c/2:t*.225;if(!l&&(f||s%4===0||t<4.7))continue;let g=G(u,p,e>4.8?3.55:2.32,.015);(s+f*2+l)%3!==1&&r.windowAt(g),H(g,"#392923",0,0,0,1.03,1.22,.07);for(let x of[-1,1]){H(g,Tr,x*.555,0,.024,.098,1.3,.159),H(g,Bn,x*.22,0,.049,.051,1.21,.05);let m=G(g,x*.59,0,.123,x*(-.19-on()*.49));for(let _=0;_<4;_++)H(m,o,x*(.063+_*.115),0,0,.108,1.15,.07);for(let _ of[-1,1])H(m,Bn,x*.244,.388*_,.04,.475,.065,.056)}H(g,"#c9a57c",0,.635,.08,1.32,.11,.27),H(g,Tr,0,-.63,.091,1.36,.131,.36),(s+f+l)%3===0&&(H(g,$b,0,-.444,.195,.93,.278,.25),z0(g,0,-.315,.202,.52))}if(l%2===0){for(let f=-t/2+.2;f<t/2;f+=.58)H(u,Bn,f,e-.195,.145,.128,.175,.41);H(u,Bn,0,e-.088,.095,t+.23,.113,.258)}for(let f=0;f<c*1.9;f++){let p=(on()-.5)*(c-.5),g=.38+on()*.53;H(u,xi(["#a75037","#bb6744","#be7551"]),p,g,.025,.09+on()*.27,.043+on()*.117,.005+f*42e-5)}}let a=G(n,-Math.min(.195*t,t/2-1.36),0,i/2);for(let l of[-1,1]){for(let c of[.83,2.46]){H(a,"#493932",.602*l,c,.171,.544,.069,.03);for(let h of[.43,.79])K(a,Vs,h*l,c,.193,.034)}et(a,"#4e3120",l*.196,1.552,.162,.128,.028,.128,12).rotation.x=ft/2;for(let c=0;c<9;c++){let h=u=>[l*.196+.082*k(u*Ct/9),1.47+.101*q(u*Ct/9),.241];ht(a,Vs,h(c),h(c+1),.016,.016,4)}}if(H(a,o,0,3.08,.36,2.12,.113,.042),H(a,Vs,0,3.08,.397,.173,.173,.04).rotation.z=ft/4,s%3===1){let l=G(n,t*.41,0,i*.5+.27);we(l,Bn,[[0,0,0],[-.17,1.6,0],[0,2.8,0],[-.48,e-.36,0],[-2.35,e-.42,0]],.056,.018,5);for(let c=0;c<7;c++)z0(l,-.41*c,e-.75-.42*k(c*.8),0,.61)}}function og(n,t){let e=G(n);for(let i=-5;i<=5;i++){let s=i*.311,r=i%2?t:"#ffe3b8",o=[],a=(c,h)=>[s+c*.1555,2.74-Math.abs(h)*.082-.084*k(Math.abs(h)*ft/5),h*.2],l=(c,h,u,d)=>o.push(c,h,u,c,u,d);for(let c=-5;c<5;c++)l(a(-1,c),a(1,c),a(1,c+1),a(-1,c+1));for(let c=0;c<6;c++){let h=d=>[s+.1555*(d/3-1),2.123-.109*k(d*ft/6),1.016],u=d=>[s+.1555*(d/3-1),2.33,1];l(u(c),u(c+1),h(c+1),h(c)),ht(e,"#efb767",h(c),h(c+1),.009,.009,4)}$t(e,r,o)}cs(e,2.33,1.25),ht(n,Bn,[-1.68,2.672,0],[1.68,2.672,0],.046);for(let i of[-1,1]){let s=i*1.43;H(n,Bn,s,2.218,0,.089,.088,1.92),et(n,Bn,s,2.45,0,.044,.444),H(n,Bn,0,2.216,.658*i,3.14,.094,.09),ht(n,Bn,[-1.688,2.279,i*.94],[1.688,2.279,i*.94],.04);for(let r of[-1,1]){let o=r*.658;et(n,Bn,s,1.1,o,.053,2.2),ht(n,Bn,[s,1.845,o],[i*1.058,2.198,o],.038),we(n,Bn,[[s,2.652,0],[s,2.356,r*.6],[s,2.278,r*.936]],.035);for(let a=0;a<3;a++)et(n,"#d6a367",s,2.085+a*.032,o,.062,.028,.062,9);K(n,Vs,s,2.218,o+r*.046,.027)}}}function Ar(n,t,e,i=1){let s=G(n,t,0,e);s.scale.setScalar(i);let r=(a,l,c)=>[l*k(a),c,l*q(a)];for(let a=0;a<14;a++){let l=a*Ct/14,c=l+.438,h=(u,d,f,p)=>[r(l,u,d),r(c,u,d),r(c,f,p),r(c,f,p),r(l,f,p),r(l,u,d)];$t(s,xi(["#97572c","#b37239","#c8884e"]),[...h(.365,0,.43,.52),...h(.43,.52,.365,1.04)])}et(s,Bn,0,.52,0,.354,1.024,.354,14),et(s,"#562f1e",0,1.026,0,.348,.02,.348,14);let o=a=>Math.sqrt(Math.max(0,.335**2-a*a));for(let a=-3;a<=3;a++){let l=[];for(let c=0;c<5;c++){let h=a*.095-.045+c*.018,u=h+.018,d=[-o(h),1.043,h],f=[o(h),1.043,h],p=[-o(u),1.043,u],g=[o(u),1.043,u];l.push(d,p,f,p,g,f)}$t(s,["#be8046","#b57b44","#ac6b37"][(a+3)%3],l)}et(s,"#764329",.06,1.05,0,.046,.018,.044,10),et(s,"#c28b51",.06,1.061,0,.034,.008,.034,9);for(let a=0;a<7;a++){let l=G(s,0,0,0,(a+.25)*Ct/7);for(let c of[.31,.77])H(l,"#a07c55",0,c,.414,.037,.034,.018)}for(let a of[.093,.31,.77,.967])et(s,"#484345",0,a,0,.384+.124*Math.min(a,1.04-a),.065,void 0,14);for(let a=0;a<14;a++){let l=a*Ct/14,c=l+.438,h=r(l,.365,1.04),u=r(c,.365,1.04),d=r(l,.337,1.047),f=r(c,.337,1.047);$t(s,"#d89855",[h,u,d,d,u,f])}}function Hs(n,t,e,i,s){let r=G(n,t,e,i,(t+e+i)*3.7);cg(r,l=>{let c=l*Ct,h=s*(.458+.206*l+.038*k(2*c)+.026*q(3*c)+2.43*Math.max(0,l-2.88)**2);return[k(c)*h*1.036,.002*k(c*3),q(c)*h*.94]},3.19,148,.092*s)}function ag(n){cg(n,e=>[k(e*Ct)*.17,.043*e,q(e*Ct)*.17],3.68,111,.021),we(n,"#b8834b",[[0,0,.17],[.039,.02,.185],[.083,.13,.16],[.089,.17,.135]],.018)}function cg(n,t,e,i,s){let r=[[],[],[]],o;for(let a=0;a<=i;a++){let l=e*a/i,[c,h,u]=t(l),d=t(l-.001),f=t(l+.001),p=Math.atan2(d[2]-f[2],f[0]-d[0]),g=Array.from({length:9},(x,m)=>{let _=m*Ct/9+a*.34,b=s*(m%3===0?.78:1.05);return[c+b*q(_)*k(p),h+b*k(_),u+b*q(_)*q(p)]});for(let x=0;x<9;x++){let m=(x+1)%9;o&&r[x%3].push(o[x],g[x],g[m],o[x],g[m],o[m]),(a===0||a===i)&&r[0].push([c,h,u],g[x],g[m])}o=g}r.forEach((a,l)=>$t(n,["#b57f45","#e4b879","#cf9859"][l],a))}function Er(n,t,e,i=3.31){let s=G(n,t,0,e);for(let[r,o,a,l]of[[.12,.419,.24,"#d6ad7c"],[.29,.363,.104,Tr],[.393,.315,.12,B0],[i-.31,.299,.144,B0],[i-.18,.371,.096,Tr],[i-.067,.424,.127,"#d2a46c"]])H(s,l,0,r,0,o*2,a,o*2);et(s,"#d7bc93",0,i/2,0,.273,i-.544,.231,14);for(let r=0;r<12;r++){let o=r*Ct/12;ht(s,Tr,[.264*k(o),.45,.264*q(o)],[.233*k(o),i-.39,.233*q(o)],.037,.031,5)}for(let r of[.49,i-.456])et(s,Vs,0,r,0,.313,.043)}function lg(n,t){let e=G(n,0,0,0,-t*.36);et(e,"#ad8d65",0,.15,0,.265,.3,.205,8),et(e,Bn,0,1.745,0,.052,3.46,.044,8),K(e,Vs,0,3.527,0,.093,.158,.093),ht(e,Vs,[-.077*t,3.29,0],[1.08*t,3.29,0],.039);let i=G(e),s=(r,o)=>[t*(.119+.111*r),3.29-o,(.014+.029*Math.min(o*3,1))*q(r*ft/2)+.045*o];for(let r=0;r<8;r++){let o=h=>1.61-Math.abs(4-h)*.082,a=h=>[0,.065,.096,.245,.395,.52,.64,.76,.88,1,1.17,o(h)-.092,o(h)-.058,o(h)],l=a(r),c=a(r+1);for(let h=1;h<l.length;h++){let u=s(r,l[h-1]),d=s(r+1,c[h-1]),f=s(r,l[h]),p=s(r+1,c[h]),g=r%2?"#235985":"#21547f",x=(b,y)=>Math.abs(b-4)+Math.abs(y-7)<=2||Math.abs(b-4)>2.7&&Math.abs(y-7)<.7,m=(b,y)=>h===2||h===12||x(b,y)?"#efbe61":g,_=r<4==h<=7;$t(i,m(r+.33,h-(_?.67:.33)),_?[u,d,f]:[u,p,f]),$t(i,m(r+.67,h-(_?.33:.67)),_?[f,d,p]:[u,d,p])}ht(i,Vs,s(r,o(r)),s(r+1,o(r+1)),.013,.013,5),r%2===0&&ht(e,"#154269",s(r,0),s(r+1,0),.048,.048,8)}cs(i,3.29,.82)}function hg(n,t,e){let i=V0(n);for(let s=0;s<110;s++){let r=on()*Ct,o=Math.sqrt(on()),a=t*o*k(r),l=e*o*q(r);if(s%3===0)K(n,xi(["#b29b77","#ccb994","#bda983"]),a,.032,l,.096,.082,.15);else for(let c=0;c<8;c++)i.leaf(a,0,l,c*2.4,.087+on()*.18,.046,.128+on()*.25,xi(["#9da043","#997f2c","#c6b448","#758031"]))}i.finish()}function ug(n){for(let t of[-3.33,-1.995,-.663,.663,1.995,3.33])Er(n,t,0,4.07);H(n,B0,0,4.19,0,7.97,.239,.88);for(let t=-11;t<=11;t++)H(n,Tr,.34*t,4.19,.464,.089,.248,.12);H(n,Tr,0,4.426,0,8.24,.23,.99);for(let t of[-1,1]){$t(n,"#b6593c",[[-4,4.53,.39*t],[4,4.53,.39*t],[0,5.76,.39*t]]);for(let e of[-1,1])ht(n,Tr,[0,5.78,t*.425],[4.14*e,4.487,t*.425],.138,.133,8)}for(let t=-2;t<=2;t++)K(n,Vs,t*.85,4.882,.404,.214,t===0?.286:.163,.065,!0)}var La=class n extends pe{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new dn;let i=this,s=e.color!==void 0?new Ht(e.color):new Ht(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||n.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new ei,u=new X,d=new X,f=new X,p=new de,g=new X(0,0,-1),x=new xe,m=new X,_=new X,b=new xe,y=new de,v=this.camera,M=new Ti(r,o,{samples:c,type:mr}),w=new _n({name:l.name!==void 0?l.name:"unspecified",uniforms:h0.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=M.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=y,this.material=w,this.onBeforeRender=function(A,T,S){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(S.matrixWorld),p.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(d,f),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(d),p.extractRotation(S.matrixWorld),g.set(0,0,-1),g.applyMatrix4(p),g.add(f),_.subVectors(d,g),_.reflect(u).negate(),_.add(d),v.position.copy(m),v.up.set(0,1,0),v.up.applyMatrix4(p),v.up.reflect(u),v.lookAt(_),v.far=S.far,v.updateMatrixWorld(),v.projectionMatrix.copy(S.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(v.projectionMatrix),y.multiply(v.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(v.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=v.projectionMatrix;b.x=(Math.sign(x.x)+R.elements[8])/R.elements[0],b.y=(Math.sign(x.y)+R.elements[9])/R.elements[5],b.z=-1,b.w=(1+R.elements[10])/R.elements[14],x.multiplyScalar(2/x.dot(b)),R.elements[2]=x.x,R.elements[6]=x.y,R.elements[10]=x.z+1-a,R.elements[14]=x.w,i.visible=!1;let F=A.getRenderTarget(),D=A.xr.enabled,U=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(M),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(T,v),A.xr.enabled=D,A.shadowMap.autoUpdate=U,A.setRenderTarget(F);let N=S.viewport;N!==void 0&&A.state.viewport(N),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),i.material.dispose()}}};La.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var yo=-.68;function nl(n,t,e){return yo+.056*k(1.45*n+.66*t-e*1.6)+.034*k(2.5*t-.75*n-e*1.95)+.016*q(4.1*n+2.9*t+e*2.3)}var od=13.5,ad=-4.35,dg={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},clock:{value:0},reflection:{value:1},night:{value:0},stream:{value:0},wake:{value:new xe}},vertexShader:`
 uniform float clock,night,stream;
 uniform mat4 textureMatrix;
 varying vec4 reflected;
 varying vec3 world;
 float tide(vec2 p,float t){
   return .056*sin(1.45*p.x+.66*p.y-t*1.6)+.034*sin(2.5*p.y-.75*p.x-t*1.95)+.016*cos(4.1*p.x+2.9*p.y+t*2.3);
 }
 void main(){
  vec3 pos=position;
  world=(modelMatrix*vec4(pos,1.)).xyz;
  reflected=textureMatrix*vec4(pos,1.);
  pos.z=tide(world.xz,clock)*mix(1.,.43,stream);world.y+=pos.z;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
 }`,fragmentShader:`
 uniform float clock,night,stream;
 uniform float reflection; uniform sampler2D tDiffuse;
 uniform vec4 wake;
 varying vec3 world;
 varying vec4 reflected;
 float ripple(vec2 p, float t){
  return sin(p.x*7.+sin(p.y*3.-t)+p.y*4.+t)*.6+sin(p.y*13.+2.*sin(p.x*4.+t)-1.8*t)*.38+sin(26.*p.x+13.*p.y-t)*.14;
 }
 void main(){
  vec2 p=world.xz;
  float t=clock;
  vec3 view=normalize(cameraPosition-world);
  // Continuous analytic slope even when a distant triangle spans several ripples.
  float a=.056*cos(1.45*p.x+.66*p.y-t*1.6);
  float b=.034*cos(2.5*p.y-.75*p.x-t*1.95);
  float c=-.016*sin(4.1*p.x+2.9*p.y+t*2.3);
  vec3 N=normalize(vec3(-1.45*a+.75*b-4.1*c,1.,-.66*a-2.5*b-2.9*c));
  float bank=abs(p.x-75.-.45*sin(p.y*.36)-.32*cos(p.y*.68));
  float eddy=sin(p.y*1.23+p.x*.84)+.68*cos(.87*p.y-p.x*2.4);
  vec2 drift=p;
  // Advect small crests faster along the deep channel. Periodic terms
  // keep the motion bounded even on a long-running session.
  if(stream>.5)drift+=vec2(.143*sin(p.y*2.-t*1.4)+.12*eddy,.18*sin(p.x*2.-t*.7)+.08*eddy);
  float r=ripple(drift,t);
  if(stream>.5){
    float u=p.y-t*.76;
    r=.47*r+.31*sin(u*9.+eddy+.7*sin(p.x*3.8+t))+.36*sin(u*5.1+drift.x*4.2);
    N=normalize(mix(N,vec3(0.,1.,0.),.31));
  }
  N=normalize(N+vec3(.088*r,0.,.094*ripple(drift.yx,t*.8)));
  float grazing=pow(1.-max(dot(N,view),0.),3.);
  vec2 uv=reflected.xy/reflected.w;
  vec3 mirrored=mix(vec3(.57,.75,.79),vec3(.027,.058,.14),night);
  if(reflection>0.)mirrored=mix(mirrored,texture2D(tDiffuse,clamp(uv+.041*N.xz,0.002,.998)).rgb,reflection);
  float coast=-p.x-5.5+.97*smoothstep(21.,34.,abs(p.y+1.));
  float deep=smoothstep(.0,16.,coast+r+.7*sin(p.x*1.34+p.y));
  vec3 col=mix(vec3(.005,.364,.361),vec3(.003,.088,.16),deep)*(.92+.16*r+N.x*.29);
  if(stream>.5){
    float bed=sin(4.*p.x+sin(3.4*p.y))+cos(5.7*p.y+sin(7.*p.x));
    float shoal=smoothstep(1.08,3.06,bank+.19*bed+.23*eddy);
    col=mix(vec3(.006,.141,.174),vec3(.113,.418,.312),shoal)*(.88+.14*r+.14*eddy+.081*bed);
    float span=min(abs(p.y+28.),abs(p.y-26.));
    col*=.62+.38*smoothstep(1.48,2.74,span+.08*r);
  }
  col*=mix(vec3(1.),vec3(.12,.132,.237),night);
  col=mix(col,mirrored,.115+.17*stream+grazing*.61);
  float highlight=max(0.,dot(reflect(-view,N),normalize(vec3(-.46,.65,-.47))));
  col+=mix(vec3(1.,.89,.62),vec3(.43,.64,.95),night)*(pow(highlight,168.)*.28+pow(highlight,890.)*1.45);
  if(stream>.5){
    float flashes=smoothstep(1.03,1.32,r+.34*sin(p.x*3.5+2.4*p.y-t*1.6));
    col+=mix(vec3(.46,.58,.52),vec3(.16,.23,.39),night)*flashes;
  }
  vec2 d=p-wake.xy;
  float along=-dot(d,wake.zw);
  float across=abs(dot(d,vec2(-wake.w,wake.z)));
  float trace=abs(across-(.53+along*.31))+.11*r;
  float foam=(1.-smoothstep(.02,.24,trace))*smoothstep(-1.6,.3,along)*(1.-smoothstep(.2,5.,along))*length(wake.zw);
  foam+=1.-smoothstep(.04,.29,coast+.135*r+.08*sin(p.y*4.+t));
  if(stream>.5){
    foam=smoothstep(2.51,2.81,bank+.079*r)*(.48+.28*r+.17*eddy);
    float i=floor((p.y+${-ad})/${od}+.5);
    vec2 rock=vec2(75.+1.34*sin(i*4.+.3),i*${od}-${-ad});
    vec2 delta=p-rock;
    float radius=.44+.105*cos(i*3.72);
    float nose=length(delta*vec2(1.,1.24));
    float riffle=abs(nose-radius-.084*r);
    float v=delta.y;
    float trail=abs(abs(delta.x-.103*sin(v*3.+t)+.049*eddy)-radius-v*.122);
    foam+=.87*(1.-smoothstep(.012,.15,riffle));
    foam+=smoothstep(-.14,.32,v)*(1.-smoothstep(.31,2.37,v))*(1.-smoothstep(.03,.32,trail))*
       smoothstep(-.25,.71,r+sin(v*9.-t*5.)*.67);
    col*=.58+.42*smoothstep(.029,.67,nose-radius);
  }
  col=mix(col,mix(vec3(.78,.99,.94),vec3(.079,.159,.26),night),clamp(foam*.61,0.,.8));
  col=mix(col,mix(vec3(.67,.78,.74),vec3(.0144,.0284,.0802),night),smoothstep(21.,64.-16.*night,distance(cameraPosition,world)));
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`};function Kb(){let n=new ln(2,2,168,168),t=n.attributes.position,e=i=>24*i+52*i**7;for(let i=0;i<t.count;i++)t.setXY(i,Math.min(11.42,e(t.getX(i))),1.7*e(t.getY(i)));return n}function pg(n){let t=n.onBeforeRender;n.onBeforeRender=function(...e){this.material.uniforms.reflection.value>0&&t.apply(this,e)}}function mg(n,t){let e=G(n);for(let s=-4;s<=4;s++){let r=75+1.34*k(s*4+.3),o=s*od+ad,a=.44+.105*q(s*3.72),l=G(e,r,-.53,o,s*2.17);K(l,"#665e53",0,-.119,0,a*1.13,a*.91,a*.94,!0),K(l,"#998770",-.032,.016,.014,a*.89,a*.79,a*.73).rotation.z=.21;for(let c=1;c<=3;c++){let h=c*2.38;K(l,c%2?"#635a4d":"#807061",q(h)*a*1.31,-.026,k(h)*a*1.31,a*.48,a*.39,a*.33)}}Ot(e);let i=new La(new ln(10,152,23,336),{textureWidth:576,textureHeight:336,shader:dg,clipBias:.001,multisample:0});return pg(i),i.material.uniforms.stream.value=1,i.material.uniforms.night=t,i.rotation.x=-ft/2,i.position.set(75,-.53,0),n.add(i),i}function gg(n,t){let e=new La(Kb(),{textureWidth:640,textureHeight:384,shader:dg,clipBias:.001,multisample:0});return pg(e),e.material.uniforms.night=t,e.rotation.x=-ft/2,e.position.set(-16,yo,0),e.raycast=()=>{},e.geometry.computeBoundingSphere(),n.add(e),(i,s,r,o)=>{e.material.uniforms.reflection.value=Gt((41-o.x)/11,0,1);let{clock:a,wake:l}=e.material.uniforms;a.value=i;let c=s.rotation.y;l.value.set(s.position.x,s.position.z,k(c)*r,q(c)*r)}}var hs="#744128",ka="#c88243",Kc="#874420",Da="#e8ae5b",fg="#22435a",el="#aa3524",tl="#ffedbd";function Ua(n,t,e,i,s=1,r=!1){let o=G(n,t,yo,e,i),a=G(o);o.scale.setScalar(s);let l=[[-2.19,.018,.81],[-1.86,.374,.55],[-1.36,.628,.446],[-.65,.739,.407],[.27,.749,.401],[1.09,.69,.424],[1.68,.47,.487],[2.19,.095,.691],[2.35,.025,.93]];for(let c=1;c<l.length;c++){let[h,u,d]=l[c-1],[f,p,g]=l[c];for(let x of[-1,1]){let m=[0,-.393,h*.84],_=[0,-.393,f*.84];for(let[v,M,w]of[[.68,.41,hs],[.87,.63,Kc],[.94,.73,ka],[.97,.8,fg],[1,.93,el],[1,1,Da]]){let A=[u*v*x,-.393+(d+.393)*M,h*(.84+.16*M)],T=[p*v*x,-.393+(g+.393)*M,f*(.84+.16*M)];$t(a,w,[m,_,A,A,_,T]),m=A,_=T}ht(a,ka,m,_,.048);let b=[u*.94*x,.22,h*.954],y=[p*.94*x,.22,f*.954];$t(a,hs,[m,_,y,y,b,m]),$t(a,"#be804c",[b,y,[0,.22,f*.954],[0,.22,h*.954],b,[0,.22,f*.954]]),ht(a,hs,[0,.223,h*.954],b,.009)}}for(let c of[-1,1])H(a,ka,0,.344,c*1.19,1.24,.086,.32),K(a,tl,c*.325,.285,1.855,.056,.089,.133,!0),K(a,fg,c*.357,.287,1.864,.047,.068,.071);we(a,Kc,[[0,.57,-2.085],[0,1.176,-2.235],[0,1.304,-2.08],[0,1.235,-1.93]],.113,.041),Hs(a,0,.242,-.735,.213);for(let c of[-1,1]){for(let h of[-1.19,1.19])et(a,Da,c*.49,.391,h,.032,.017,.032,7),ht(a,hs,[c*.508,.241,h],[c*.554,.324,h],.036);for(let[h,u,d]of l.slice(2,-2))K(a,Da,c*(u+.01),d-.078,h*.98,.023)}if(r){for(let u=0;u<4;u++)et(a,ka,0,.48+.041*u,0,.11,.031);for(let u=0;u<=9;u++){let d=f=>[(u/9-.5)*(2.9-f*.062),3.4-f*.269,.408*k(f*ft/8)+.05*f+.011];ht(a,hs,d(0),[d(0)[0],3.486,0],.019);for(let f=0;f<8;f++)ht(a,"#d59c61",d(f),d(f+1),.009,.009,4)}et(a,Kc,0,2,0,.083,3.8,.047),et(a,Da,0,3.85,0,.104,.114),ht(a,Kc,[-1.75,3.42,0],[1.75,3.42,0],.045);for(let u=0;u<9;u++)for(let d=0;d<8;d++){let f=(p,g)=>[(p/9-.5)*(2.9-g*.062),3.4-g*.269,.408*k(g*ft/8)+.05*g];$t(a,[el,tl,tl][u%3],[f(u,d),f(u+1,d),f(u,d+1),f(u,d+1),f(u+1,d),f(u+1,d+1)])}for(let u of[-1,1])u<0&&ht(a,hs,[0,3.74,0],[0,.651,u*2.11],.014),ht(a,hs,[1.45*u,3.42,0],[.64*u,.41,-.98],.014),ht(a,hs,[1.203*u,1.248,.4],[.56*u,.41,1.24],.014);let c=G(a),h=(u,d)=>[0,3.61+d*(1-u),-.89*u];for(let u=0;u<10;u++){let d=u/10,f=(u+1)/10;$t(c,u===1?tl:el,[h(d,.1),h(f,.1),h(d,-.13),h(d,-.13),h(f,.1),h(f,-.13)])}cs(c,u=>u.z*1.6)}else for(let c of[-1,1])ht(a,hs,[.48*c,.39,-1.55],[.49*c,.394,.87],.024),H(a,Da,.49*c,.395,1.09,.122,.045,.58);return Ot(a),o}function xg(n,t){let{x:e,z:i}=n.position,s=n.rotation.y,r=(o,a)=>nl(e+o*q(s)+a*k(s),i-o*k(s)+a*q(s),t);n.position.y=(r(0,0)*2+r(0,-1)+r(0,1))/4,n.rotation.order="YXZ",n.rotation.z=(r(.5,0)-r(-.5,0))*.59,n.rotation.x=(r(0,-1)-r(0,1))*.43}function yg(n){let t=G(n,0,.22,1.06),e=G(t);et(e,hs,0,1.42,0,.052,2.84,.031),et(e,Da,0,2.84,0,.065,.094);for(let a=0;a<3;a++)et(e,ka,0,.2+a*.054,0,.066,.035);Ot(e);let i=G(t,0,0,.029);ht(i,Kc,[-1.13,1.49,0],[.872,3.266,0],.032);for(let a=0;a<10;a++){let l=(c,h)=>{let u=c/10;return[-1.023+u*1.831,1.591+1.596*u*h,.232*k(h*ft)*k(ft*u*.76)]};for(let c=0;c<6;c++){let h=c/6,u=(c+1)/6;$t(i,a%3?tl:el,[l(a,h),l(a+1,h),l(a+1,u),l(a+1,u),l(a,u),l(a,h)])}}ht(i,ka,[-1.03,1.588,0],[.818,1.588,0],.023);let s=G(i),r=(a,l)=>[.803+.559*a,3.122+(1-a)*l,.036*a];for(let a=0;a<8;a++){let l=a/8,c=(a+1)/8;$t(s,el,[r(l,.091),r(c,.091),r(l,-.082),r(l,-.082),r(c,.091),r(c,-.082)])}cs(s,a=>Math.max(0,a.x-.803)*1.9),Ot(i);let o=0;return(a,l,c)=>{o=Gt(o+(c?l:-l)*1.8,0,1),t.visible=o>0,t.scale.y=Math.max(.001,o*o*(3-2*o)),i.rotation.y=.423+.081*k(a*2)}}function _g(n,t,e){let i=new Rc,s=new ei(_t(0,1,0),0),r=[...n.targets.values()].filter(h=>["pickup","beast"].includes(h.kind)),o=[...n.talk,...r],a=[...n.targets.values()].map(h=>h.root);a.push(t);function l(h,u){i.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},e);let d=i.intersectObjects(a,!0);for(let f of d){let p=f.object;if(!p.visible||p.material.transparent&&!p.userData.targetId)continue;for(;p&&p!==t&&!p.userData.targetId;)p=p.parent;if(!p)continue;if(p===t)return{id:"self"};let g=n.targets.get(p.userData.targetId);if(g.root.visible&&(g.kind!=="beast"||g.verbs.length))return g}}function c(h,u,d){if(i.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},e),!d){let p=i.intersectObjects(n.ground,!1)[0]?.point;if(p)return[p.x,p.z]}s.constant=d?-yo:0;let f=i.ray.intersectPlane(s,_t());return f?[f.x,f.z]:null}return(h,u,d,f)=>{let p=c(h,u,f);if(!p)return[];if(f)return[{verb:"sail",label:"Sail here",point:p},{verb:"board",label:"Return to dock"}];let g=l(h,u);if(!g||g.kind==="mosaic"){let y=d?23:10;for(let v of o){if(!v.root.visible)continue;let M=_t(v.point[0],v.root.position.y+(v.kind==="pickup"?.08:v.height*.53),v.point[1]).project(e),w=(M.x+1)*innerWidth/2,A=(1-M.y)*innerHeight/2,T=Math.hypot(w-h,A-u);T<y&&M.z<1&&l(w,A)===v&&(y=T,g=v)}}let x={verb:"walk",label:"Walk here",point:p};if(!g)return p[0]<-5.6&&!Wc(...p)?[{verb:"board",label:"Board",name:"Nikos\u2019s skiff"}]:[x];if(g.id==="self")return[{verb:"edit",label:"Edit character"},x];let m=(y,v)=>({verb:y,label:v,id:g.id,name:g.name}),_=g.verbs.map(y=>m(y,{talk:"Talk to",pet:"Pet",trade:"Trade at"}[y]??g.verb));if(g.kind==="pickup")for(let y of r)y.kind==="pickup"&&y!==g&&y.root.visible&&y.root.position.distanceTo(g.root.position)<.36&&_.push({verb:"pickup",label:"Take",id:y.id,name:y.name});g.kind&&g.kind!=="mosaic"&&(x.point=g.point.slice()),g.height&&(x.point=g.point.slice());let b=m("examine","Examine");return!_.length&&g.kind!=="mosaic"?_.push(b,x):_.push(x,b),_}}function tM(n,t,e,i,s){let r=Math.cos(e),o=Math.sin(e);return[i[0]+(n*r+t*o)/s,i[1]+(t*r-n*o)/s]}function cd(n){return{line:(i,s,r)=>{n.beginPath();for(let o of i)n.lineTo(...o);n.strokeStyle=s,n.lineWidth=r,n.stroke()},circle:(i,s,r,o,a,l=1)=>{n.beginPath(),n.arc(i,s,r,0,2*Math.PI),n.fillStyle=o,n.fill(),a&&(n.lineWidth=l,n.strokeStyle=a,n.stroke())}}}function vg(n,t){let e=n.getContext("2d"),i=n.width/2,{circle:s,line:r}=cd(e),o,a,l,c=eM(t),h=document.createElement("canvas");h.width=h.height=n.width;let u=h.getContext("2d");u.translate(i,i),cd(u).circle(0,0,i,"#15292b");for(let p=0;p<72;p++)u.rotate(Math.PI/36),u.fillStyle=p%3?"#aa8653":"#ffe0a0",u.fillRect(-1.5,190,3,p%3?6:11);function d(p,g,x,m,_,b){if(o=[p.x,p.z],a=g,l=_?6:8.4,e.save(),e.translate(i,i),e.rotate(g),e.drawImage(h,-i,-i),e.save(),s(0,0,182,"#569e9a","#eac17d",4),e.clip(),e.scale(l,l),e.translate(-p.x,-p.z),e.drawImage(c,-16,-80,144,160),e.save(),e.translate(t.boat.position.x,t.boat.position.z),e.rotate(-t.boat.rotation.y),e.beginPath(),e.ellipse(0,0,.72,1.94,0,0,Math.PI*2),e.fillStyle="#8a5031",e.fill(),e.strokeStyle="#ffe7a2",e.lineWidth=.16,e.stroke(),e.restore(),!_)for(let[y,v]of Object.entries(vn)){e.save(),e.translate(...v.point),e.rotate(-g-.42);let M=y===Bc(b)?"#ffe180":"#f2ffef";e.fillStyle=M,e.strokeStyle="#16474a",e.lineWidth=.14,e.beginPath(),e.moveTo(-.56,-.32),e.lineTo(-.56,.32),e.lineTo(-.25,.1),e.quadraticCurveTo(.15,.48,.61,0),e.quadraticCurveTo(.15,-.48,-.25,-.1),e.closePath(),e.stroke(),e.fill(),e.restore()}for(let y of t.beasts??[])y.dead||s(...y.point,4.8/l,"#ee6d49","#531a12",2.3/l);for(let y of t.talk)s(...y.point,4.6/l,"#ffdc52","#492d1f",2.8/l);m.length&&(e.setLineDash([5/l,6/l]),r([o,...m],"#a03223",3.6/l),e.setLineDash([]),s(...m.at(-1),7/l,"#ba3924","#fff6cd",3/l)),e.restore(),e.save(),e.translate(0,-169),e.rotate(-g),s(0,0,21,"#8e3927","#efd294",2.5),e.fillStyle="#fff3c0",e.font="26px Cinzel",e.textAlign="center",e.fillText("N",0,9),e.restore(),e.rotate(-x),e.beginPath(),e.moveTo(0,18),e.lineTo(-12,-11),e.lineTo(0,-6),e.lineTo(12,-11),e.closePath(),e.lineWidth=4,e.strokeStyle="#162629",e.stroke(),e.fillStyle="#fffbe0",e.fill(),e.restore()}function f(p){let g=n.getBoundingClientRect(),x=(p.clientX-g.left)/g.width*n.width-i,m=(p.clientY-g.top)/g.height*n.height-i;return Math.hypot(x,m)>182?null:tM(x,m,a,o,l)}return{draw:d,pick:f}}function eM(n){let t=document.createElement("canvas");t.width=1440,t.height=1600;let e=t.getContext("2d"),{circle:i,line:s}=cd(e);e.scale(10,10),e.translate(16,80),e.fillStyle="#98a361",e.fillRect(Tn.west,-80,134,160),e.fillStyle="#747849",e.fillRect(Tn.east,-80,18,160),e.fillRect(Tn.west,-80,116,12),e.fillRect(Tn.west,68,116,12),e.lineJoin=e.lineCap="round";for(let[f,p]of Ja.entries())s(p,"#e5c58b",f<4?2.87:1.98);for(let[f,p,g,x]of Qa)e.fillStyle="#d9a33c",e.fillRect(f-g/2,p-x/2,g,x);for(let[f,p,g]of ko)s([[f,p-g/2],[f,p+g/2]],"#5d7638",1.13);let r=Array.from({length:161},(f,p)=>[Xe.x+.45*Math.sin((p-80)*.36)+.32*Math.cos((p-80)*.68),p-80]);s(r,"#799853",7),s(r,"#4a9e9e",5.64);for(let f of Xe.crossings)s([[70.5,f],[79.5,f]],"#864728",4.05),s([[70.5,f],[79.5,f]],"#dfac69",3.54);for(let[f,p,g,x]of n.landmarks??[])i(f,p,g,x,"#65482d",.1);let{west:o,east:a,north:l,south:c}=Pe,h=a-o,u=c-l;e.lineJoin="round";for(let f=1;f<5;f++)s([[o-f*.43,-80],[o-f*.43,80]],"#a3d9b788",.093);e.fillStyle="#edd1a1",e.fillRect(o,l,h,u),e.strokeStyle="#734f3a",e.lineWidth=.15,e.strokeRect(o,l,h,u);for(let f=0;f<13;f++)e.fillStyle=f%2?"#bc8755":"#ce9962",e.fillRect(-10+f*.35,-4.72,.35,2.24);e.strokeRect(-10,-4.72,4.55,2.24);let d=[[o,l],[a,l],[a,c],[o,c]];s(d,"#936844",.77),s(d,"#d3ac7b",.47);for(let[f,p]of ja){let g=f===a;e.fillStyle="#e8c790",e.fillRect(f-(g?.59:1.97),p-(g?1.97:.59),g?1.18:3.94,g?3.94:1.18);for(let x of[-1,1])i(f+(g?0:x*2.14),p+(g?x*2.57:0),.49,"#e9c094","#a46949",.19)}for(let f of _l)s(f,"#fff0c4",2.09);i(41,8.5,4,"#d79956","#926640",.26);for(let f of n.targets.values()){let[p,g]=f.point;if(e.save(),e.translate(p,g),f.kind==="house"||f.kind==="fruit"||f.kind==="fish"){let x=f.w-.17,m=f.d-.17;if(e.fillStyle="#ad5436",e.fillRect(-x,-m,x*2,m*2),e.strokeStyle="#753f2e",e.lineWidth=.13,e.strokeRect(-x,-m,x*2,m*2),e.fillStyle="#da8450",e.fillRect(-x+.08,-m+.08,x*2-.16,m-.08),f.kind==="house")s([[-x,-m],[0,0],[x,-m]],"#e8a062",.09);else for(let _=-x+.19;_<x;_+=.5)e.fillStyle="#ffe7b5",e.fillRect(_,-m,.22,m*2)}if(f.kind==="temple"){e.fillStyle="#cda876",e.fillRect(-4,-.68,8,1.36);for(let x=0;x<6;x++)i(x*1.33-3.33,0,.38,"#fff2c5","#9c7d5a",.1)}if(f.kind==="cypress"&&i(0,0,.62,"#596d3a"),f.kind==="banner"&&i(0,0,.25,"#235985","#f5d295",.083),f.id==="arch"){s([[-1.81,0],[1.81,0]],"#cc9560",.54);for(let x of[-1,1])i(x*1.8,0,.46,"#f8e5bd","#8d6032",.13)}f.id==="counter"&&(e.fillStyle="#397367",e.fillRect(-1.58,-.96,3.16,1.48)),f.kind==="tree"&&i(0,0,.93,"#889451","#626637",.13),f.kind==="fountain"&&(i(0,0,1.49,"#52a5a4","#976941",.16),i(0,0,1.22,"#61b6b5","#f6e0ae",.16),i(0,0,.45,"#ffeab0")),f.kind==="mosaic"&&i(0,0,1.44,"#ecd09d","#b8794e",.15),f.kind==="crate"&&(e.fillStyle="#ab784f",e.fillRect(-.42,-.42,.84,.84)),e.restore()}return t}function nM(n,t){let e=[],i=.08;for(let s of n.toLowerCase().match(/[a-z’]+|[.,!?…—]/g)??[]){if(!/[a-z]/.test(s)){i+=s===","?.14:.24;continue}let r=s.match(/[aeiouy]+/g)??["a"];for(let o of r){let a=t==="shout"?.29:.143+Math.min(2,s.length/5)*.056;e.push({at:i,length:a,round:/[ou]/.test(o),size:/[aou]/.test(o)?1:.67}),i+=a}i+=/^[bmp]/.test(s)?.075:.023}return s=>{let r=e.find(a=>a.at<=s&&s<a.at+a.length);if(!r)return[0,0];let o=k(Math.PI*(s-r.at)/r.length);return[o*r.size*(t==="quiet"?.44:t==="shout"?1.36:1),r.round?o:0]}}var iM=n=>Gt(n,0,1);function bg(n){let t=new Rs,e=new Ps(-1,1,1,-1,.01,10),i=new Wi("#fff3d6",2.56);i.position.set(-3,4,5);let s=new Wi("#ffcd7f",3);s.position.set(2,1,-3),t.add(i,s,new Is("#fff8f2","#e2a080",1.72));let r=matchMedia("(prefers-reduced-motion: reduce)"),o,a,l,c,h,u,d,f,p,g,x;function m(){u?.face?.reset(),a?.removeFromParent(),c=l=a=u=null}function _(y,v,M){if(o||(o=new xa({canvas:n,antialias:!0,alpha:!0}),o.setSize(256,256,!1)),u!==y){m(),u=y,a=y.root.clone(),t.add(a),a.position.set(0,0,0),a.rotation.set(0,v.who==="you"?-.245:.245,0),c=a.getObjectByName("Head"),c&&(h=c.getObjectByName("Lids"),x=c.userData.unit);let w=c?c.getWorldPosition(_t()):_t(0,.28,0),A=c?303*c.userData.unit*c.getWorldScale(_t()).y:.302;Object.assign(e,{left:-A,right:A,top:A,bottom:-A}),e.position.set(w.x,w.y+.068,3),e.lookAt(w.x,w.y-(c?.075*A:0),0),e.updateProjectionMatrix()}g=v.mood,l=y.face?.cue(g),d=nM(v.silent?"":v.text,g),f=M,p=-1/0,b(M)}function b(y){if(!a||y-p<1/40||r.matches&&p>=f)return;p=y;let v=r.matches?0:y-f,[M,w]=d(v);if(c){let A=Math.max(0,1-Math.abs(y%3.77-.92)/.105),T=k(iM(v*1.38)*Math.PI),S=g==="wary"||g==="smile";c.rotation.set(-.04+.025*k(v*3)+M*.047+(g==="down"?.23:g==="quiet"?.107:g==="shout"?-.16:0),.04*k(1.9*v)+(S?-.46*T:0),-.036+(g==="dry"?.13:0)),l?.(v,M,w,T*(S?8:4),r.matches),h.scale.y=x*(u.face?.aperture??1)*(1-(r.matches?0:.968*A))}else a.rotation.z=.055*k(v*2);o.render(t,e)}return{begin:_,update:b,release:m}}var sM={new:["Nikos","Speak to Nikos about the cat"],errand:["Thaleia","Take the coin to Thaleia"],story:["Thaleia","Tell Thaleia about Myrto"],refund:["Nikos","Return the coin to Nikos"],bowl:["bowl","Put a sardine in the cat\u2019s bowl"],watch:["bowl","Feed the cat before the first shift"],jar:[null,"The cat\u2019s meals are paid for till summer."],regulars:[null,"Nikos buys his own dinner here now."],hired:[null,"There\u2019s a stool for the new gull keeper."]};function W0(n){let[t,e]=sM[n.breakfast];return{id:t,label:e,verb:t==="bowl"?"feed":"talk"}}var Mg=(n,t,e)=>({who:n,text:t,mood:e}),Qi=(n,t)=>Mg("you",n,t),il=(n,t)=>({who:n,text:t,silent:!0}),fn=(n,t)=>({label:n,run:t,silent:!0});function Sg({account:n,sequence:t,choose:e,say:i,leave:s,save:r,world:o}){let a=n.life,l=fn("Leave.",s),c=(d,f=!1)=>{let p=_r(a,{type:"breakfast",choice:d,stall:f});o.sites.sync(a),r(),s(),i(p.error??p.text??W0(a).label,a.credit?"Breakfast for One \xB7 Complete":"Breakfast for One")};function h(d,f){let p=fn("Ask about something else.",f),g=(x,m)=>Mg(d,x,m);if(d==="Nikos"&&a.breakfast==="new")return t([g("Here. Pay for the cat\u2019s breakfast tomorrow, would you? Don\u2019t say who sent it.","quiet")],[fn("Why can\u2019t you do it?",()=>t([Qi("Why can\u2019t you do it?","curious"),g("I tried. Bought a mullet, left an extra coin on the scales. Got halfway down the pier and there it was, tucked up under the gills."),g("She\u2019ll take it from you. Tell Thaleia you\u2019re fond of the cat.")],[fn("Take the coin.",()=>c("take")),l])),fn("Take the coin to Thaleia.",()=>c("take")),p,l]),!0;if(d==="Myrto"&&a.breakfast==="errand")return t([g("You\u2019re going to the fish stall? Take this along. It\u2019s for the cat.")],[fn("Somebody\u2019s paid for tomorrow.",()=>t([Qi("Somebody\u2019s paid for tomorrow."),g("Friday, then.","dry"),Qi("Is everybody doing this?","startled"),g("Oh, I hope so.","smile"),g("When I came here, I slept under the baths. Thaleia\u2019s father paid me a fish a day to keep the gulls off his stall."),Qi("Did it work?"),g("He gave me a stool. An hour in, I\u2019d be asleep."),il(d,"She wipes the wet coin on her skirt."),g("He\u2019d wake me up to pay me.","quiet")],[fn("I\u2019ll tell her about the stool. Keep your coin.",()=>c("hear"))])),p,l]),!0;if(d==="Thaleia"){let x=fn("Trade at the stall.",()=>e({verb:"trade",id:"fish"}));if(["errand","story"].includes(a.breakfast)){let _=[fn("Put it in the jar.",()=>t([g("I\u2019ll need a bigger jar. Here, would you put a sardine in his bowl while I finish this order?")],[fn("I\u2019ll feed him.",()=>c("pool"))])),fn("Would you like me to give it back?",()=>t([g("Please. Tell him the stall\u2019s doing all right."),Qi("Is it?","wary"),g("It will be if I can get them to buy their own bloody dinners.","dry")],[fn("Take the coin back.",()=>c("return"))])),fn("Let me think.",s)];return a.breakfast==="story"&&_.unshift(fn("Myrto told me about her first job.",()=>t([Qi("Your father used to pay Myrto in fish. Could you do that for somebody?"),g("Pay them to do what?"),Qi("Keep the gulls off tomorrow."),il(d,"Thaleia turns the jar over. She counts the coins into little piles of three."),g("There\u2019s a lad who comes round at closing time for the heads. Says he\u2019s got six cats at home."),g("I\u2019ll ask him. Here, give ours his fish. I\u2019m going to see if we\u2019ve still got that stool.")],[fn("I\u2019ll feed him.",()=>c("hire"))]))),t([g("Can I get you something?")],[fn("Somebody\u2019s paid for the cat\u2019s breakfast.",()=>t([Qi("Somebody\u2019s paid for the cat\u2019s breakfast."),g("Was it Nikos?"),Qi("I\u2019d rather keep that to myself."),il(d,"She lifts the lid of a jar. There are eleven coins inside."),g("That\u2019s just this week.")],_)),x,p,l]),!0}let m={jar:"He\u2019s paid up till the middle of summer.",hired:"Don\u2019t sit there. That\u2019s somebody\u2019s job.",regulars:"Nikos bought a whole mullet yesterday. I gave him his change in front of witnesses.",bowl:"His bowl\u2019s beside the stall. Mind your fingers.",watch:"There\u2019s his bowl. You can use one of mine."}[a.breakfast];if(m)return t([g(m)],[x,p,l]),!0}return d==="Nikos"&&a.breakfast==="refund"?(t([Qi("Thaleia says the stall\u2019s doing all right. She\u2019d like you to buy your own dinner."),g("Well. In that case, I\u2019ll have a mullet."),il(d,"He holds out the coin again."),Qi("You can do that bit yourself.")],[fn("Leave him to it.",()=>c("return"))]),!0):!1}function u(){let d=[];di(a,"fish")&&d.push(fn("Give him one of your sardines.",()=>c("feed"))),d.push(fn("Use the fish Thaleia set aside.",()=>c("feed",!0)),fn("Catch a fresh one at the inner pier.",()=>e({verb:"fish",id:"shallows"})),l),t([il("cat","You tap the rim of the bowl. A paw comes down on your hand to keep it there.")],d)}return{speak:h,bowl:u}}var ae=n=>document.getElementById(n),_o=(n,t,e)=>{let i=document.createElement("button");return i.textContent=n,i.onclick=t,e.append(i),i},sl=["I","II","III","IV"],rM={offer:"A porter on the quay is looking for a stranger with a good pair of lungs.",bells:"Bion offered me five obols to shout \u201CSell it!\u201D when Nikos lowers his hands. Nikos is praying at the shrine. Follow the blue banners north from the dolphin fountain and quiet the four bells.",ready:"The bells are quiet. I can signal Bion at the arch. The first words Nikos hears will be Hermes\u2019s answer about selling Petrel.",public:"I told Nikos about Bion\u2019s offer. Do I tell him about his brother\u2019s hand too?",figs:"I kept quiet. Nikos heard Ione offer a boy two figs on credit.",lease:"Ione said \u201CTake them, love. Your mother can pay me when she\u2019s got it.\u201D Meet Nikos at the green awning beyond the fruit stall."};function wg({sound:n,account:t,world:e,view:i,anchor:s,camera:r,choose:o,say:a,player:l,clock:c,release:h,closeJournal:u,clear:d}){let f=bg(ae("portrait")),p=ae("conversation"),g=ae("ritual"),x=e.ritual,m=P=>e.targets.get(P),_=t.oracle,b=t.recent,y=0,v=null,M=0,w=!1,A,T,S;function C(){t.oracle=_,t.recent=b,t.save()}let R=Sg({sequence:ot,choose:o,say:a,leave:V,save:C,world:e,account:t});function F(P){b.push(P),b=b.slice(-34)}function D(P,bt){let mt=F1(_,P,bt);if(mt===_)return!1;_=mt;let ut=Sn[_.stage];return ut&&P!=="finish"&&(y=t.life.paid?0:ut.fee,Us(t.life,y),F(ut.text+(y?" +"+y+" obols.":""))),C(),!0}function U(){let[,P]=jc(_);ae("beacon").title=P,ae("beacon").setAttribute("aria-label",P),ae("beacon").hidden=!!_.visited,x.arrange(_,t.life.shrine),w=!1}U();function N(){if(_.visited)return Q();let[P]=jc(_);o({verb:P==="arch"?"inspect":"talk",id:P})}ae("beacon").onclick=N;function Q(P=!1){let bt=Sn[_.stage];ae("recap").textContent=bt?.text??rM[_.stage],ae("purse").textContent="Purse \xB7 "+di(t.life,"coin")+" obols"+(t.life.pending?" \xB7 "+t.life.pending+" held for a free slot":"")+(t.saved?"":" \xB7 Saving unavailable on this device");let mt=W0(t.life),ut=!t.life.shrine&&mt.id==="Nikos"&&["offer","bells"].includes(_.stage);ae("errand").textContent=ut?"Find Nikos at the shrine of Hermes":mt.label,ae("errand").disabled=P||ut||!mt.id||!p.hidden,ae("errand").onclick=()=>{u(),o(mt)};let pt=!p.hidden||!!_.visited;ae("follow").hidden=!pt&&_.stage==="bells"&&!t.life.shrine,ae("follow").disabled=P&&!pt,ae("follow").textContent=pt?"Return":jc(_)[1],ae("follow").onclick=()=>{u(),pt||N()},ae("replay").hidden=!_.visited||!p.hidden,ae("replay").textContent="Replay quest",ae("replay").onclick=()=>{ae("replay").textContent="Replay? Fees are paid once.",ae("replay").onclick=()=>{u(),_=D1(_),b=[],C(),U()}}}function V(){if(p.hidden&&!v)return;f.release(),m("Kore").root.visible=!0,m("counter").root.visible=!0,A=null,T=null,ae("tablet").open&&ae("tablet").close(),p.hidden=g.hidden=!0,v=null,document.body.classList.remove("inScene"),C();let P=Sn[_.stage];w&&P&&!_.visited&&a("The next day \xB7 "+(y?"+"+y+" obols \xB7 ":"")+"Find Bion to see how things turned out.",P1),U(),h()}ae("leave").onclick=ae("breakOff").onclick=V;function st(P){d(),A=P,i.framePair(s.position,P.root.position),p.hidden=!1,Q()}function lt(P,bt){let mt=P.who==="you"?l():m(P.who),ut=P.who==="you"?"You":mt.name;T=P,ae("speaker").textContent=P.silent?"Portus Debitum":ut,ae("role").textContent=P.silent?"":mt.role??"",ae("line").textContent=P.text,p.classList.toggle("aside",!!P.silent),p.classList.toggle("player",P.who==="you");let pt=ae("replies");pt.replaceChildren();for(let Qt of bt){let Et=_o(Qt.label,()=>{T===P&&Et.isConnected&&Qt.run()},pt);Qt.silent&&(Et.className="action"),Qt.next&&(Et.className="next")}p.scrollTop=0,F((P.silent?"":ut+" \xB7 ")+P.text),a(P.text,P.silent?null:ut,"Local"),f.begin(mt,P,c())}p.querySelector(".speech").onclick=()=>p.querySelector(".next")?.click();function ot(P,bt,mt=0){mt+1<P.length?lt(P[mt],[{label:"Continue",next:!0,run:()=>ot(P,bt,mt+1)}]):lt(P[mt],bt)}function yt(P){let bt=ae("tablet"),mt=ae("sign"),ut={},pt="Nikos has paid 20 of the 30 obols. Fill in the two blank lines before you seal the tablet.",Qt=ae("waxHint");Qt.textContent=pt,mt.disabled=!0;for(let[Et,Xt,Se]of[["debt","balance",[[5,"5"],[10,"10"],[20,"20"],[30,"30"]]],["pledge","pledge",[["Petrel","Petrel"],["skiff","The skiff"]]]]){let Fe=ae(Et);Fe.replaceChildren();for(let[I,E]of Se){let O=_o(E,()=>{ut[Xt]=I;for(let Z of Fe.children)Z.setAttribute("aria-pressed",O===Z);mt.disabled=!(ut.balance&&ut.pledge),Qt.textContent=pt},Fe);O.setAttribute("aria-pressed",!1)}}ae("putBack").onclick=()=>bt.close(),mt.onclick=()=>{let Et=id(ut);if(Et){Qt.textContent=Et;return}D(P.event,ut)&&(bt.close(),F("\u203A Sealed for 10 obols against the skiff."),St(P.to))},bt.showModal()}function St(P,bt){let mt=O1(_,P),ut=mt.choices.map(pt=>({...pt,run(){if(pt.challenge==="lease")return yt(pt);if(pt.event&&!D(pt.event)||(pt.silent&&F("\u203A "+pt.label),!pt.to))return V();pt.to==="loud"&&(m("Bion").greet=c()+1.75,m("Doros").glance=c()+2.1),St(pt.to,pt.silent?null:{who:"you",text:pt.label,mood:pt.mood})}}));ot(bt?[bt,...mt.lines]:mt.lines,ut)}function Y(P){st(P);let bt=B1(_,P.id);!["lease","public","figs"].includes(bt)&&R.speak(P.id,()=>j(P,bt))||j(P,bt)}function j(P,bt){if(bt){w=!Sn[_.stage],St(bt);return}let mt=new Set;function ut(){let pt=[],Qt={Thaleia:"fish",Ione:"fruit"}[P.id];return Qt&&pt.push({label:"Trade at the stall.",silent:!0,run:()=>o({id:Qt,verb:"trade"})}),P.replies.forEach(([Et,Xt],Se)=>{mt.has(Se)||pt.push({label:Et,run(){mt.add(Se),ot([{who:"you",text:Et},{who:P.id,text:P.id==="cat"&&Se===0&&e.sites.fed?"One paw slides over the rim of the bowl. You take the hint.":Xt,silent:P.id==="cat"}],ut())}})}),pt.push({label:P.id==="cat"?"Leave him to it.":"Goodbye.",silent:!0,run:V}),pt}lt({who:P.id,text:P.opening,silent:P.id==="cat"},ut())}let z=sl.map((P,bt)=>_o(P,()=>{if(v!=="cords"||!D(bt))return;let mt=_.bells&Ea[bt];n.ring(mt||Ea[bt],!mt),B()},ae("cords")));g.addEventListener("click",P=>{if(v!=="cords"||_.stage!=="bells"||P.target!==g)return;let bt=z.map(ut=>ut.getBoundingClientRect()),mt=bt[1].x-bt[0].x;bt.forEach(({x:ut,y:pt,width:Qt},Et)=>{Math.abs(P.clientX-ut-Qt/2)<mt*.49&&P.clientY>=pt-mt&&P.clientY<pt+65&&z[Et].click()})});function B(){let P=_.stage==="ready",bt=sl.filter((ut,pt)=>_.bells&1<<pt);ae("chapter").textContent=P?"Bell arch \xB7 All quiet":"Bell arch \xB7 "+(4-bt.length)+" of 4 quiet",ae("task").textContent=P?"Nikos is waiting at the shrine. Wave when you\u2019re ready.":"Quiet all four bells. Each cord switches its own bell and its immediate neighbours between ringing and tied.",z.forEach((ut,pt)=>{let Qt=!!(_.bells&1<<pt);ut.textContent=sl[pt],ut.classList.toggle("tied",!Qt),ut.dataset.state=Qt?"Rings":"Tied",ut.setAttribute("aria-label","Pull cord "+sl[pt]+", "+ut.dataset.state),ut.hidden=P});let mt=ae("ritualActions");mt.replaceChildren(),P?_o("Wave to Bion",()=>{if(v="walk",M=c(),matchMedia("(prefers-reduced-motion: reduce)").matches)return ct();ae("chapter").textContent="The first thing you hear",ae("task").textContent="Nikos whispers to Hermes and covers his ears.",mt.replaceChildren(),_o("Skip scene",ct,mt)},mt):(_o("Hear loose bells",()=>n.ring(_.bells),mt),_o("Hint",()=>{let ut=N1(_.bells);ae("task").textContent="Try cord "+sl[ut[0]]+" first. "+(ut.length===1?"That\u2019s the last one.":"You\u2019ll need "+(ut.length-1)+" more pull"+(ut.length===2?"":"s")+" after that.")},mt))}function it(){if(_.stage==="lease")Y(m("Damaris"));else if(["signed","sale"].includes(_.stage))Y(m("Bion"));else return!1;return!0}function dt(){return["bells","ready"].includes(_.stage)?(d(),v="cords",document.body.classList.add("inScene"),g.hidden=!1,B(),!0):!1}function ct(){v==="walk"&&(x.procession(4.5,.03),v="answer",w=!0,g.hidden=!0,st(m("Nikos")),St("answer"))}function Lt(P,bt,mt){if(!mt&&!t.life.shrine&&Math.hypot(s.position.x-ti[0],s.position.z-ti[1])<5.7&&(t.life.shrine=!0,C(),x.arrange(_,!0),ae("journal").hidden||Q()),S=mt||!p.hidden||!!v||!ae("help").hidden,x.animate(P,bt,_.bells),f.update(P),m("Doros").glance>P&&A?.id==="Bion"&&(m("Doros").root.rotation.y=-1.72),!v){if(A&&Math.hypot(A.point[0]-ki[0],A.point[1]-ki[1])<2.2&&["Damaris","Nikos","Bion"].includes(A.id)){m("Kore").root.visible=!1;let Se=innerHeight<=500&&innerWidth>innerHeight;return{center:[ki[0]+(Se?1.06:.05),1.18,ki[1]-.15],yaw:2.74,pitch:.141,range:Math.max(6.1,4.65/r.aspect),shift:Se?0:Math.min(innerHeight*.19,p.offsetHeight*.46)}}return}m("counter").root.visible=!1;let ut=P-M,pt=r.aspect;if(v==="cords")return m("Doros").root.visible=!1,{center:[ti[0],2.42,ti[1]],yaw:0,pitch:.048,range:Math.max(5.32,5.47/pt),shift:Math.min(innerHeight*.175,ae("prompt").offsetHeight*.6)};v==="walk"?(x.procession(ut,bt),ut<1&&l().animate(P,bt,0,!1,!0),ut>=2&&!ae("task").textContent.startsWith("A boy")&&(ae("task").textContent="A boy puts two figs back in Ione\u2019s basket. She holds them out to him."),ut>=4.56&&ct()):x.procession(Math.max(4.56,ut),bt,!1);let Qt=innerHeight<=500&&innerWidth>innerHeight,Et=v==="walk"?Math.min(innerHeight*.16,85):Qt?0:Math.min(innerHeight*.2,p.offsetHeight*.47),Xt=v==="walk"?Gt(ut/4.5,0,1):1;return{center:[ti[0]+(Qt&&v==="answer"?-.4:1.16),1.25,ti[1]-.4+1.53*Xt],yaw:-.12+.24*Xt,pitch:.26,range:Math.max(7.9-1.25*Xt,7.61/pt),shift:Et}}function kt(){let P=(mt,ut)=>(ut.project(r),mt.style.left=(ut.x+1)*50+"%",mt.style.top=(1-ut.y)*50+"%",ut),bt=ae("beacon");if(v==="cords"&&x.bells.forEach(({pendulum:mt},ut)=>{let pt=mt.getWorldPosition(_t());pt.y-=.88,P(z[ut],pt)}),bt.hidden=!!(S||_.visited||_.stage==="bells"&&!t.life.shrine),!bt.hidden){let mt=m(jc(_)[0]),ut=P(bt,_t(mt.point[0],mt.height?mt.height+.42:3.56,mt.point[1]));bt.hidden=ut.z>1||Math.abs(ut.x)>.93||Math.abs(ut.y)>.9}}return{speak:Y,showJournal:Q,bowl(){W0(t.life).id==="bowl"?(st(m("cat")),R.bowl()):(h(),a(t.life.credit?"The cat is asleep. His ears are keeping watch.":"Nikos has been asking who pays for his breakfast.","The cat\u2019s bowl"))},leave:V,update:Lt,project:kt,atArch:dt,atCounter:it,get locked(){return!!v}}}function oM(n,t,e){let i=Math.atan2(e.x-t.x,e.z-t.z),s=Math.atan(Math.tan(n-i));return Math.sign(s||1)*Math.max(0,.72-Math.abs(s))}function Tg(n,t){let e=_t(0,.74,.29),i={yaw:.32,pitch:.759,zoom:1.033},s={...i},r={...i},o=[...t.targets.values()].filter(p=>p.kind==="house"),a=document.getElementById("conversation"),l=document.querySelector("#north svg"),c=0,h=0,u=0,d=0;function f(p,g,x,m){for(let C in r){let R=C==="yaw"?On(r[C],s[C]):s[C]-r[C];r[C]+=Math.abs(R)<1e-5?R:R*(1-Math.exp(-(C==="zoom"?15:22)*p))}a.hidden&&(c=0),h+=(c-h)*(1-Math.exp(-6*p)),Math.abs(h-c)<1e-5&&(h=c);let _=r.yaw+h,{pitch:b,zoom:y}=r,v=g.clone();v.y+=.83,e.lerp(v,1-Math.exp(-14*p));let M=(x?16.8:15.28)*y*Gt(1/Math.sqrt(n.aspect),1,1.34);if(m&&(e.set(...m.center),_=m.yaw,b=m.pitch,M=m.range),n.position.copy(e).addScaledVector(_t(k(_)*q(b),k(b),q(_)*q(b)),M),!m){let C=n.position;C.y=Math.max(C.y,Be(C.x,C.z)+.48);for(let{bounds:R}of o){let F=Math.max(0,R.min.x-C.x,C.x-R.max.x,R.min.z-C.z,C.z-R.max.z),D=Gt(1-F/2,0,1);C.y+=Math.max(0,R.max.y+.44-C.y)*D*D*(3-2*D)}}n.lookAt(e);let w=innerHeight<=500&&innerWidth>innerHeight,A=m?0:w&&!a.hidden?-Math.min(innerWidth*.22,a.offsetWidth*.52):0,T=m?m.shift:!w&&!a.hidden&&innerWidth<=940?Math.min(innerHeight*.155,a.offsetHeight*.46):0,S=1-Math.exp(-9*p);u+=(A-u)*S,d+=(T-d)*S,Math.abs(u)+Math.abs(d)>.05?n.setViewOffset(innerWidth,innerHeight,u,d,innerWidth,innerHeight):n.view?.enabled&&n.clearViewOffset(),n.updateMatrixWorld(),l.style.transform="rotate("+_+"rad)"}return{update:f,get yaw(){return r.yaw+h},framePair(p,g){c=oM(s.yaw,p,g)},reset(){c=0,Object.assign(s,i)},zoomBy(p){s.zoom=Gt(s.zoom*p,.37,1.62)},drag(p,g){s.yaw+=h,r.yaw+=h,c=h=0,s.yaw-=p*.007,s.pitch=Gt(s.pitch+g*.005,.23,1.34)}}}function aM(n,t,e){let i=Gt((n-t)/(e-t),0,1);return i*i*(3-2*i)}function Ag(n,t,e,i=!0){let s=(w,A)=>aM(t,w,A),r=(w,A,T,S)=>s(w,A)*(1-s(T,S)),o=r(0,.102,.105,.196),a=r(.096,.214,.235,.385),l=Gt((t-.17)/.192,0,1),c=(i?1:0)*r(.596,.631,.636,.67)+.45*r(.51,.532,.54,.56),h=(i?1:.26)*r(.627,.702,.718,.829),u=s(.713,.966),d=r(.782,.909,.921,1),f=s(.175,.356)*(1-u),p=1-s(0,.14)+s(.903,1),g=.029*k(e*3.44),x=n==="net",m=n==="rod",_=k(ft*u),b=.105+.164*a+.076*f-.084*o-.155*h-.09*d+g*.42,y=(x?.52:.245)*(o-a*.84)+.23*h-.21*_,v=m?[.54+.37*o+.47*a+.23*f+.2*h,.77+.84*o-.33*a+.57*h+.28*d,.22,.13]:[.29-.54*o+.91*a+.48*f-.32*h+.52*_,1.04+.15*o-.72*a-.47*f+.96*h+.62*d,.32+.35*a-.49*o,.16+(x?.57:.27)*o],M=m?[.36+.34*f+.21*a-.32*h,.96-.45*f+.82*h+.41*_,-.56,.085]:[.32+.33*o+.48*a+.44*h-.19*_,.95-.4*a+.52*_+.16*d,-.34-.21*h,.15];return{right:v,left:M,lean:b,turn:y,breath:g,out:f,ready:p,windup:o,cast:a,bite:c,strike:h,lift:d,flight:l,haul:u,pull:_,pitch:.71+.96*o-.52*a-.35*f-.14*c+.48*h+.17*d+g}}function Eg({arms:n,torso:t,head:e},i){t.rotation.set(i.lean,i.turn,-.046-.094*i.windup+.057*i.strike),e.rotation.set(.32-i.lean*.63+.1*i.lift-.16*i.windup,-i.turn*.81,.034);for(let s of n){let[r,o,a,l]=s.a<0?i.right:i.left;s.joint.rotation.set(-r+i.breath,a,l*s.a),s.fore.rotation.set(-o,a*.38,-s.a*.046)}}function Cg(n,{look:t,colors:e,features:i,fit:s},r,o){let a=G(n),{form:l,build:c,beard:h}=t,{skin:u,hair:d}=e,f=s.head*.001;a.scale.set(f*[.934,1,1.098][c],f,f),r.scale.copy(a.scale);let p=G(o);p.scale.copy(a.scale);let g=i.jaw*(l?.814:1)*[.999,1.075,1.139][c],x=lo(u,"#a63122",l?.56:.225),m=lo(u,"#b13517",.19),_=(l?-155:-183)+(1-i.jaw)*24,b=i.smile,v=[[_,81*g,148,129,99,23,.66],[_+14,96*g,160,145,107,13,.82],[-119,109*g,154,141,98,-21,.94],[-99,113*g,155,139,96,-55,1],[-72,120*g**.5,151,134,111,-91,.94],[-35,141,146,132,115,-121,.91],[-12,145,136,119,105,-140,.82],[7,145,137,112,95,-147,.63],[33,147,151,136,117,-147,.95],[71,148,145,131,102,-137,.99],[115,130,121,102,78,-115,.87],[143,91,88,70,56,-90,.83],[166,38,34,27,17,-35,.9]].map(([D,U,N,Q,V,st,lt],ot)=>{let yt=ot<3&&!l?h===3?.62:.89:1,Y=[[0,ot===4?D+3:D,N,1],[U*.287,D,N-3,.99],[U*.6,ot===5?D+5:D,Q,.965],[U*.845,ot===5?D+8:D,V,.96],[U,ot<5?D+(5-ot)*4:D,V*.61,.9],[U*.994,D+Math.max(0,5-ot)*5,st*.21,.81],[U*.8,D,st*.725,.84],[U*.473,D,st*.953,.9],[0,D,st,.87]];return[...Y,...Y.slice(1,-1).reverse().map(([j,z,B,it])=>[-j,z,B,it])].map(([j,z,B,it])=>[j,z,B,lt*it*yt])});Zi(a,u,v);let M=lo(d,"#170f12",.68),w=Re(M,.47);for(let D of[-1,1]){let U=G(a,153*D,-18,29,.41*D);K(U,m,D*6,0,0,38,47,26,!0),K(U,Re(m,.51),D*13,3,22,17,27,7,!0),Me(U,u,[[4*D,-10,24,5],[D*17,6,24,6],[D*6,15,22,4],[D,10,22,1]],5),l&&(K(U,Mn,11*D,-39,13,10),K(U,Ns,11*D,-53,13,7,15,7));let N=G(r,D*64,0,128,D*.393),Q=D===1?7*b:-4,V=l?1.105:1,st=(B,it,dt)=>[B*D,it*V,dt],lt=st(42,2,1),ot=st(-38,-3,1),yt=[ot,st(-14,11+Q*.34,9),st(9,13+Q*.43,11),st(26,10,6),lt],St=[ot,st(-14,-12,9),st(10,-12,10),st(27,-5,6),lt];ji(N,"#ffebc9",[St,yt]);let Y=G(N,9-4*D,1,12);K(Y,"#361c12",0,0,0,13,13,4,!0),K(Y,"#150f12",0,1,2,8.4,11,3,!0),K(Y,"#fff9df",-3,6,5.2,2.5,2.7,1.4),Me(N,w,yt.map(([B,it,dt],ct)=>[B,it,dt+3,[1,3,4,4,l?3:1][ct]]),5),Me(N,Re(m,.581),St.map(([B,it,dt],ct)=>[B,it-1,dt+1,ct&&ct<4?1.6:.3]),4),ji(N,Re(u,.755),[yt,yt.map(([B,it,dt],ct)=>[B,it+[4,11,11,10,3][ct],dt+1])]);let j=(l?.74:1)*i.brow,z=[[-55,42,13,2],[-37,28,15,12],[-23,28,17,14],[7,37,14,15],[27,39,10,10],[55,19,-9,1]];Me(G(p,D*64,0,128,D*.393),M,z.map(([B,it,dt,ct])=>[B*D,it+(D===1?1:-2),dt+5,ct*j,ct*1.17]),6)}cM(a,u,i.nose*(l?.77:1));for(let D of[-1,1]){let U=G(a,D*64,0,128,D*.393);Me(U,Re(u,.65),[[-21*D,-18,5,.7],[4*D,-23,10,1.8],[27*D,-18,7,1.3],[40*D,-11,3,.25]],5)}let A=G(p),T=Math.min(1.07,.19+.79*g);o.userData.span=T,A.scale.x=T;let S=[[-67,141],[-54,149],[-35,155],[-16,158],[0,159],[16,158],[35,155],[54,149],[67,141]],C=S.map(([D,U])=>[D,-95,U]),R=S.map(([D,U])=>[D,-99,U]);ji(A,Re(x,.16),[R,C]);let F=S.slice(1,-1);if(ji(A,"#ffe1b2",[F.map(([D,U])=>[D,-96,U+.7]),F.map(([D,U])=>[D,-95,U+.7])]),ji(A,x,[R.map(([D,U,N])=>[D,U-5*(1-(D/67)**2),N-1]),R]),Me(A,Re(x,.29),C.map(([D,U,N])=>[D,U,N,Math.abs(D)>65?.4:1.65]),6),Me(A,Re(u,.65),[[-21,-113,151,.2],[0,-115,153,2.1],[25,-111,151,.45]],5),h===1||h===2)lM(a,A,d,g,h);else if(!l||h===3){let D=Ue(371),U=[];for(let N=0;N<(h===3?1060:795);N++){let Q=Math.floor(D()*4),V=Math.floor(D()*4),st=D(),lt=D(),ot=D()<.5?-1:1,yt=(B,it)=>B[V][it]*(1-st)+B[V+1][it]*st,St=B=>yt(v[Q],B)*(1-lt)+yt(v[Q+1],B)*lt,Y=St(0)*ot,j=St(1),z=St(2)+1.41;j>-112+Math.max(0,Math.abs(Y)-66)*.63||j<_+2||Math.abs(Y)<31&&j>-119||U.push([Y-1.95,j-2,z],[Y+2,j-1.9,z],[Y+D()*2-1,j+3.4,z])}$t(a,Re(u,h===3?.22:.38),U)}}function cM(n,t,e){let i=[[-66.9,13,153,.64],[-65,16,161+22*e,.72],[-62,24,158+38*e,.78],[-57,27,155+45*e,.99],[-51,25,155+48*e,1.025],[-43,22,155+45*e,1.01],[-17,18,151+29*e,.99],[7,15,151+15*e,.93],[28,19,155,.91],[41,17,142,.86]],s=lo(t,"#b73e26",.27);Ne(n,s,i.map(([r,o,a,l])=>[r,o,(a-108)*.5,0,(a+108)*.5,l]),12,([r,o,a,l],c,h)=>[r,o,a-(h===2||h===3?7:0)*Math.sin(2*c)**2,l]);for(let r of[-1,1])K(n,Re(s,.88),r*19,-56,155,11,8,12,!0)}function lM(n,t,e,i,s){let r=s===2,o=G(n);o.scale.x=r?i:.46,o.position.z=r?0:4,Ne(o,e,[[-211,39,34,0,90,.65],[-176,r?98:79,65,0,94,.87],[-146,119,90,0,72],[-115,119,94,0,64,1.2]],13);for(let a of[-1,1])Me(t,e,[[0,-82,159,6],[a*23,-80,158,10],[a*45,-84,152,8],[a*65,-92,142,2]]),r&&Me(n,e,[[a*132,36,56,21],[a*136,-52,62,24],[a*109*i,-117,81,40],[a*74*i,-151,123,34],[a*31,-171,147,15]])}function Rg(n,{look:t,colors:e,fit:i}){let{style:s,build:r}=t;if(s===4)return;let o=G(n),a=i.head*.001;o.scale.set(a*[.934,1,1.098][r],a,a),s===0&&(o.scale.x*=1.061,o.scale.z*=1.022);let l=e.hair,c=Ue(237),h=(m,_=l,b=[0,0,1])=>Me(o,_,m,7,b),u=lo(l,"#d8aa87",.036);Ne(o,Re(l,.78),[[-114,74,39,0,-62],[-51,138,86,0,-65],[21,148,109,0,-45],[93,149,148,0,-9],[148,125,135],[175,65,66]],15);let d=s===1,f=s===2,p=s===3,g=s===5;for(let m of[-1,1])h([[m*115,123,87,29],[m*137,64,73,30],[m*132,20,82,23],[m*128,-28,90,8]],Re(l,.73));let x=g?25:16;for(let m=0;m<x;m++){let _=(m+.11)*Ct/x,b=q(_),y=k(_),v=b*78+34+13*k(m*3.3),M=(A,T,S,C,R=C)=>[k(_+S)*A,T,q(_+S)*A-8,C,R],w=Re(m%4?l:u,.97+.46*c());if(f||g){let A=g&&b<.54,T=[M(84,159,.16,29),M(142,106,.04,30),M(146,v,0,20)];if(A){for(let S=1;S<6;S++)T.push(M(167+8*k(S*2),v-S*(39+m%3*5),-.05+.05*k(S*1.6),S===5?8:17));m%3===0&&K(o,Mn,...T[6].slice(0,3),18,10,17)}h(T,w,[y,0,b])}else if(d)h([M(16,156+k(5*_)*7,.18,31),M(111,132+q(_*3)*11,.09,39),M(144,v+17,0,30),M(125,v-34,-.04,6)],w,[y,0,b]);else if(b<.65){let A=p?-169:-63,T=38+c()*21;h([M(99,138,-.14,45),M(142,119,.03,T),M(175,v+60,.088,T*.94),M(p?172:166,v+22,-.036,T*.76),M(p?154:153,v+A+(p?0:19*k(m*4.9)),-.192,24),M(p?181:171,v+A-19,-.33,5)],w,[y,0,b])}}if(f){K(o,l,0,165,-128,101,92,96,!0);for(let m=0;m<7;m++){let _=m*Ct/7;h([[28*k(_),133,-96+35*q(_),30],[74*k(_),157,-121+72*q(_),37],[57*k(_+.5),224,-147+62*q(_+.5),33],[0,237,-139,15]],Re(l,1+.28*(m%2)))}Ne(o,Mn,[[118,91,79,0,-106],[135,87,77,0,-116]])}if(s===0||p){let m=[[[33,94,56,53],[-19,167,89,58],[-84,162,134,39],[-104,120,138,34],[-134,98,141,26],[-159,120,129,6]],[[-33,122,87,39],[16,134,98,29],[60,149,114,33],[112,182,84,39],[157,164,60,29],[144,126,59,10]],[[43,139,67,39],[81,132,120,32],[117,109,122,33],[135,64,92,21],[130,32,83,3]],[[9,128,13,45],[1,195,64,46],[-51,218,49,37],[-97,175,-16,21]],[[42,142,-4,37],[95,178,-19,46],[132,149,-63,40],[163,114,-61,8]],[[-35,149,-51,30],[-88,174,24,52],[-140,150,40,38],[-164,100,69,29],[-154,71,83,5]],[[-48,138,139,25],[-85,115,161,31],[-87,68,182,19],[-128,39,174,14],[-157,-22,178,11],[-138,-63,172,8],[-106,-51,171,3]],[[-132,93,73,15],[-210,99,130,26],[-232,42,139,16],[-209,22,148,11],[-189,43,142,4]]];for(let[_,b]of m.entries())h(b,Re(_===1||_===5?u:l,_===6?.78:1.26));if(p||(h([[105,83,33,33],[159,87,65,34],[193,114,69,36],[237,100,57,24],[259,55,59,3]],Re(l,1.12)),h([[112,30,-62,29],[182,20,-41,35],[206,57,-8,24],[191,81,7,4]],l),h([[-83,159,62,43],[-170,185,111,36],[-196,146,140,31],[-136,97,169,20],[-143,66,185,6]],Re(l,1.32))),p)for(let _ of[-1,1])h([[_*148,57,47,26],[_*158,-12,91,31],[_*145,-95,109,23],[_*158,-152,73,14],[_*181,-164,67,3]],u)}}var ld=new Map;function hd(n,t,e){let i=[n,t,e].join("/");if(ld.has(i))return ld.get(i);let s=64,r=384,o=Ue(842),a=[n,t].map(u=>new Ht(u).getRGB({},Je)),l=new Uint8Array(s*r*4);for(let u=0;u<r;u++)for(let d=0;d<s;d++){let f=d/s,p=(u-309)/48,g=Math.abs(f-.5)+Math.abs(p-.5),x=0;p>=0&&p<1?e==="diamonds"?x=g<.38?1:0:e==="borderedDiamonds"?x=p<.14||p>.86||g<.36?1:0:x=p>.82||f<.13||f<.77&&p<.18||f>.64&&f<.77&&p<.64||f>.28&&f<.7&&p>.45&&p<.64||f>.28&&f<.41&&p>.29&&p<.61?1:0:e==="band"&&(p<-.22&&p>-.43||p>1.17&&p<1.26)&&(x=1);let{r:m,g:_,b}=a[x],y=e==="borderedDiamonds"?255:255-o()*34-(u+d)%2*14;l.set([m*y,_*y,b*y,255],4*(u*s+d))}let c=new ss(l,s,r);c.colorSpace=Je,c.wrapS=is,c.generateMipmaps=!0,c.magFilter=An,c.minFilter=Ai,c.needsUpdate=!0;let h=new si({map:c,vertexColors:!0,roughness:.98,flatShading:e==="key"||e==="band",side:Ce});return ld.set(i,h),h}function Pg(n,t,e,i,s,r,o){let a=[],l=[],c=[],h=[];i.forEach((g,x)=>{for(let m=0;m<=e;m++){let[_,b,y,v]=o(m/e,g);if(a.push(_,b,y),l.push(v,v,v),c.push(m/e*r,g),x&&m){let M=x*(e+1)+m;h.push(M-e-2,M-1,M,M-e-2,M,M-e-1)}}});let u=new be;u.setIndex(h);let d=new se(a,3);d.setUsage(Fc),u.setAttribute("position",d),u.setAttribute("color",new se(l,3)),u.setAttribute("uv",new se(c,2));let f=bn(n,u,s);f.name=t;let p=d.array.slice();return u.computeBoundingSphere(),u.boundingSphere.radius+=.39,{pos:d,rest:p,refresh(){d.needsUpdate=!0,(!s.flatShading||!u.attributes.normal)&&u.computeVertexNormals()}}}var X0=n=>n*n*(3-2*n),Ig=n=>Math.sign(n)*Math.abs(n)**.79;function Lg(n,{fit:t,colors:e,clothing:i}){let{hips:s,depth:r,waist:o,leg:a}=t,l=i.top==="bordered",c=l?.27:.216,h=[0,.095,.21,.33,.475,.62,.76,.88,1],{cloth:u,scarf:d}=e,f=l?"band":"key",p=[];function g(_){let b=_?hd("#834326","#c08148","diamonds"):hd(u,d,f),y=Pg(n,_?"Apron":"Tunic hem",_?13:38,h,b,_?6:22,(v,M)=>{let w=_?(v-.5)*1.71:v*Ct,A=.052*k(9*w+2.31*M)+.028*q(6*w-M)+.024*k(15*w-M*3),T=1+A*(.62+.38*M),S=X0(ho((M-.09)*1.83)),C=o*1.035+(s*.53+a*.111+.016-o*1.035)*S+.013*M,R=r*(.946+.352*M),F=T*(_?1.086:1);return[Ig(k(w))*C*F,.08-(c+.08)*M+.009*k(3*w+1)*M,Ig(q(w))*R*F,.53+.48*M+A*3.71]});p.push(y)}g(!1),i.top==="apron"&&g(!0);let x=NaN,m=NaN;return(_,b)=>{if(!(Math.abs(_-x)+Math.abs(b-m)<25e-5)){x=_,m=b;for(let y of p){let{rest:v,pos:M}=y;for(let w=0;w<v.length;w+=3){let A=v[w],T=v[w+1],S=v[w+2],C=S<0?-1:1,R=Math.max(0,C*_),F=Math.max(0,C*b),D=Math.max(R*X0(ho(.84-A/(s*1.27))),F*X0(ho(.84+A/(s*1.27)))),U=ho((.056-T)/(.056+c)),N=k(D),Q=ho(Math.abs(S)/r),V=N*U;M.array[w]=A*(1+.05*V),M.array[w+1]=T+V*Q*(.63*Math.abs(S)+.343*c*N),M.array[w+2]=S+C*(V*(.079+c*.73)+.089*Math.max(0,a-1)*N*X0(ho((.069-T)/.057)))*Math.min(1,Math.abs(S)/(.54*r))}y.refresh()}}}}function Dg(n,{fit:t,colors:e}){let{shoulder:i,depth:s}=t,r=Array.from({length:16},(l,c)=>c/15),o=hd(e.scarf,e.cloth,"borderedDiamonds"),a=Pg(n,"Mantle",36,r,o,16,(l,c)=>{let h=l*2-1,u=q(h*14+.48*k(c*3+h))+.34*k(24*h+c),d=1-Math.exp(-c*19),f=i*(.66+.18*d+.17*c)+.092*c;return[h*f,.639-c*(.834-.072*h*h)+.009*u*c,-s*(1.056+.234*d-.179*h*h)-.052*c-.019*u*d,.8+.16*u+.086*c]});return(l,c,h,u)=>{let{pos:d,rest:f}=a;for(let p=0;p<r.length;p++){let g=r[p],x=g*g,m=.085+.23*c+.21*h+.048*k(2.6*l-4*g)+.061*c*q(u*2-4*g);for(let _=0;_<=36;_++){let b=(p*37+_)*3,y=k(l*3+_*.34-g*4);d.array[b]=f[b]+x*(.031*k(l*1.77-g*4)+c*.056*k(u-3*g)),d.array[b+1]=f[b+1]+x*(m*m*.56+.012*y),d.array[b+2]=f[b+2]-x*(m+.039*y)}}a.refresh()}}function hM(n,{fit:t}){let{waist:e,depth:i}=t;Ne(n,Yi,[[.066,e*1.108,i*1.031,0,0,.7],[.078,e*1.124,i*1.05],[.125,e*1.114,i*1.041],[.134,e*1.095,i*1.041,0,0,1.3]],18);let s=G(n,-.012,.099,i*1.066,-.054);s.scale.setScalar(.834);for(let r of[-1,1])H(s,Mn,0,r*.029,0,.092,.011,.012),H(s,Mn,r*.042,0,0,.012,.059,.012),H(s,r>0?Ns:Fn,r*.071,0,-.009,.01,.062,.019);H(s,Ns,.024,0,.009,.044,.007,.008);for(let r=0;r<3;r++){let o=.46+.122*r;K(n,Mn,k(o)*e*1.124,.106,q(o)*i*1.055,.0058)}}function uM(n,{fit:t,look:e}){let{waist:i,shoulder:s,depth:r}=t,o=i+.054,a=r*.741;for(let c of[-1,1]){let h=e.form&&c>0?.035:0,u=[[-s*.679,.59,r*.756],[-s*.51,.452,r*.994+h],[-s*.21,.361,r*1.14+h],[-.003,.298,r*1.15+h*.48],[i*.41,.223,r*1.126],[i*.748,.163,r*1.055],...c>0?[[o-.026,.122,a+.019],[o+.009,.087,a+.014]]:[[i*.952,.128,r*.58],[i*1.104,.108,r*.29],[i*1.122,.097,-r*.17],[o-.012,.074,-a+.032]]];ji(n,Fn,u.map(([d,f,p],g)=>[-1,-.84,.84,1].map((x,m)=>[d+x*(g>5?.009:.021)*t.arm**.32,f+x*(g>5?.021:.014)*t.arm**.32,(p+(m===1||m===2?.017:.014)-(c<0?.019:0))*c,[.41,.94,.76,.35][m]])))}let l=G(n,o,-.007,a,1.196);l.rotation.z=.19,l.scale.set(.744*t.arm**.37,1.072,.75*t.arm**.44);for(let c=-4;c<=4;c++)H(l,Re(Fn,1.71),c*.021,.011,.077-.017*Math.abs(c/4)**1.7,.009,.003,.004);for(let c of[-.024,.024])H(l,Mn,c,.119,.034,.005,.055,.008);for(let c of[.092,.147])H(l,Ns,0,c,.034,.051,.006,.008);H(l,Fn,0,.12,.027,.043,.062,.014),l.rotation.x=-.066,Ne(l,Yi,[[-.104,.086,.038],[-.087,.121,.057],[.058,.117,.057],[.089,.105,.041]],10),Ne(l,Fn,[[-.013,.106,.048,0,.021,.7],[.012,.125,.057,0,.019],[.084,.121,.055,0,.016,1.12],[.101,.104,.044,0,.004]],10),H(l,Yi,0,-.019,.076,.041,.11,.014),H(l,Mn,0,-.026,.084,.038,.031,.009),H(l,Ns,0,-.023,.088,.025,.014,.006);for(let c of[-1,1])K(l,Mn,c*.089,.017,.058,.006)}function fM(n,{colors:t,fit:e,look:i,clothing:s}){let{cloth:r,skin:o}=t,{arm:a,waist:l,shoulder:c,depth:h,neck:u}=e;if(Ne(n,r,[[.081,l*.98,h*.964,0,0,.64],[.125,l*1.072,h*1.032,0,0,.66],[.158,l*1.18,h*1.11,0,0,1.045],[.198,l*1.092,h*1.074],[.248,l*1.039,h*1.035],[.341,c*.918,h*1.099,0,.01],[.424,c,h*1.126,0,i.form?.028:.008],[.512,c*1.036,h],[.572,c*.886,h*.836,0,-.003,.9],s.neck?[.612,.107,.101,0,-.002,.74]:[.608,.104*e.head,.09*e.head,0,-.006,.8]],18,([d,f,p,g],x,m,_)=>{let b=[0,0,1,.882,.81,.54,.36,.23,.3,0][m],y=k(7*x+m*1.12)*.084+k(5*x-m*.42)*.066;return[d*(1+b*y),f+b*(k(x*3+m)*.026+q(x*5)*.016),p*(1+b*y),g*(1+b*y*2.82)*(m===7?.7:m===6?.86:1)]}),Ne(n,o,[[.537,.102,.098,0,0,.71],[.608,.106*e.head,.092*e.head,0,-.006,.86],[.65+u,.085*e.head,.085*e.head,-.014,.013,.56],[.705+u,.08*e.head,.085*e.head,-.014,.014,.51]],12,([d,f,p,g],x,m)=>[d,f,p,g*(.91+.14*q(4*x+m*.65))]),s.top==="apron"){let d=[[.086,l*.854,h*1.047],[.154,l*.921,h*1.117],[.251,l*.866,h*1.183],[.435,c*.55,h*1.157],[.473,c*.49,h*1.136]];ji(n,Fn,d.map(([f,p,g])=>[-1,-.54,0,.54,1].map(x=>[x*p,f,g*(1-.285*x*x)+(f<.2?.006:i.form?.042:.014)])));for(let f of[-1,1])Me(n,Yi,[[f*c*.475,.426,h*1.022+(i.form?.044:.018),.021,.009],[f*c*.52,.515,h*.935,.021,.008],[f*c*.55,.573,h*.71,.021,.008],[f*c*.56,.604,0,.021,.009],[f*c*.55,.573,-h*.75,.021,.009],[f*c*.52,.51,-h*.93,.021,.009],[f*c*.503,.404,-h*1.026,.021,.009],[f*l*.651,.251,-h*.91,.021,.009],[f*l*.722,.108,-h*.847,.021,.009]]),K(n,Mn,f*c*.375,.447,h*.977+(i.form?.048:.029),.009)}}function dM(n,{fit:t,colors:e,clothing:i}){let{shoulder:s,depth:r}=t,{scarf:o}=e;Ne(n,Re(o,.92),[[.518,s*.79,r*1.07,0,-.015,.52],[.565,s*.941,r*1.194,0,-.012,.87],[.617,s*.901,r*1.183,0,-.015,.93],[.641,s*.74,r*1.052,0,-.006,1.06],[.642,.089*t.head,.094*t.head,0,-.002,.81]],20,([u,d,f,p],g,x)=>[u,d-.021*q(g)+.009*k(3*g+x*.5),f,p]);let a=i.neck==="sash"?.62:1,l=[[.63,.063,.01,.5],[.88,.153,.022,.61],[1,.169,.018,.74],[1.04,.133,.02,1.11],[.989,.109,.003,.86],[.968,.116,-.031,.52],[1.017,.079,-.04,.93],[.936,.049,-.04,1.16],[.834,.045,-.023,.82],[.821,.023,.018,.92],[.776,.005,.018,1.17],[.69,.003,.01,.79],[0,.032,0,.49],[0,.086,0,.47]].map(([u,d,f,p],g)=>Array.from({length:24},(x,m)=>{let _=m*Ct/24,b=k(_),y=q(_),v=Math.max(0,y),M=Math.max(0,-y),w=k(5*_+g*.31)*.029+.032*q(3*_+g*.5),A=u*(1+w),S=.642+.041*b**6+.046*M+.014*k(3*_+.25)+.009*q(6*_)+f*b*v*1.43-d*a*(.376+.82*v**3),C=u?s*A*1.067:t.head*.078,R=u?r*A*(1.364+.063*v):t.head*.079;return[b*C,S,y*R,p*(.938+w*2)]}));if(Zi(n,o,[...l,l[0]],{cap:!1}),i.neck==="shawl")for(let u of[-1,1])ji(n,Re(o,u===1?.96:.68),[0,.17,.45,.78,1].map(d=>[-1,-.64,-.21,.25,.74,1].map((f,p)=>[s*(.731+d*.209)+(.009+.056*d)*f+u*.022*d,.563-d*(u===1?.185:.231)+.008*f,r*(1.024-.134*d)+.003+.063*Math.min(1,3*d)+d*(u*.018+.025*q(6*f+.91*d)),[.73,1.09,.9,.64,.96,.77][p]])));let c=G(n,s*.754,.563,r*1.082+.037,.747);K(n,Re(o,.844),s*.674,.567,r*.924,.053,.045,.039,!0);let h=Gt(s/.29,.78,1.17);c.scale.set(h,h,h*.72),c.rotation.x=-.245,K(c,Yi,0,0,0,.054,.057,.024,!0),K(c,Mn,0,0,.008,.049,.052,.025,!0),K(c,Ns,-.004,.004,.018,.039,.041,.022,!0),K(c,Mn,-.004,.002,.021,.033,.035,.022,!0);for(let u=0;u<10;u++)K(c,Ns,.024*k(u*Ct/10),.024*q(u*Ct/10),.037,.003)}function kg(n,t){let{clothing:e,colors:i,fit:s}=t;if(Yn(n,e.top,o=>{fM(o,t),hM(o,t),e.bag&&uM(o,t),e.neck&&dM(o,t)}),e.neck==="mantle")return Dg(n,t);if(!e.neck)return()=>{};let r=G(n,s.shoulder*.55,.617,-s.depth*.99);return Yn(r,"Scarf ends",o=>{for(let a of[1,-1]){let l=[0,.22,.63,.87,1].map(c=>[-1,-.64,-.18,.27,.74,1].map((h,u)=>[(.045+.013*c)*h-.057*c+a*.017*c,-c*(a===1?.224:.183)-.022*h*c,-.008-.082*c+.019*q(h*6+c)+a*.012,u%2?.81:1]));ji(o,Re(i.scarf,a>0?.71:1.04),l)}}),(o,a,l,c,h)=>{r.rotation.x=.068+.159*a+.241*l+.044*k(o*3.2+c)*(.45+.55*a),r.rotation.z=.044*h*a}}function Gs(n,t={},{ground:e=!0,motion:i={}}={}){let s=Z1(t),{fit:r}=s,o=G(n),a=G(o),l=G(a),c=G(l);a.scale.setScalar(r.height),c.scale.y=r.torso;let h=G(c,-.014,.626+r.neck+.148*r.head,.031);h.scale.y=r.cranium;let u=G(h);u.name="Lids",h.name="Head",h.userData.unit=r.head*.001;let d=Yn(h,"Expression",b=>{Yn(h,"Portrait",y=>{Cg(y,s,u,b),Rg(y,s)})}),f=G1(h,u,d,s);Ot(u);let p=kg(c,s),g=Lg(l,s),x=[-1,1].map(b=>d1(c,b,s)),m=[-1,1].map(b=>p1(l,b,s));e&&ls(o,0,.018,0,1.032,.559);let _=M1({pelvis:l,torso:c,head:h,eyes:u,arms:x,legs:m,drape:g,tail:p,fit:r},i);return _(0,0),{root:o,face:f,motion:i,rig:{arms:x,legs:m,drape:g,torso:c,head:h,pelvis:l,fit:r},animate(...b){for(let y of x)y.relax();_(...b)},angle(b){Eg({arms:x,torso:c,head:h},b)},grip(b,y,v){return x[b==="left"?1:0].grip(y,v)},carryTorch(b,y=_t(0,1,0)){let{joint:v,fore:M}=x[1];return v.rotation.set(-.37+.025*Math.sin(b*3.12),-.23,.44),M.rotation.set(-1.72+.032*Math.cos(b*2.71),.07,.05),x[1].grip(y,.043)},reachForward(b){for(let{a:y,joint:v,fore:M,wrist:w}of x)v.rotation.x=-.5*b,v.rotation.z=y*(.12-.36*b),M.rotation.x=-.32-.87*b,w.rotation.z=y*1.3*b},coverEars(b){for(let{a:y,joint:v,fore:M,wrist:w}of x){let A=_t(0,-1,0),T=v.quaternion.clone(),S=T.clone().setFromUnitVectors(A,_t(.165*y,-.022,.27).normalize()),C=T.clone().setFromUnitVectors(A,_t(-.174*y,.174,-.173).normalize()),R=T.clone().setFromUnitVectors(A,_t(-.29*y,.87,-.36).normalize());v.quaternion.slerp(S,b),M.quaternion.slerp(S.invert().multiply(C),b),w.quaternion.slerp(C.invert().multiply(R),b)}},height:r.height*(.92+c.scale.y*(h.position.y+r.head*.239)),sockets:{head:h,torso:c,pelvis:l,rightHand:x[0].wrist,leftHand:x[1].wrist,rightFoot:m[0].foot,leftFoot:m[1].foot}}}function Ug(){let n=new Rs,t=new Ps(-1,1,1,-1,.1,25),e=document.createElement("canvas");e.width=e.height=768;let i=e.getContext("2d"),s=i.createRadialGradient(301,270,19,330,328,612);s.addColorStop(0,"#f6e2d1"),s.addColorStop(.67,"#e5cab6"),s.addColorStop(1,"#c59e89"),i.fillStyle=s,i.fillRect(0,0,768,768),n.background=new En(e),n.background.colorSpace=Je;let r=new Wi("#fff0da",2.84);r.position.set(2.37,5.3,5.4),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-2.65,right:2.65,top:2.6,bottom:-2,near:1,far:15}),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-26e-5,r.shadow.normalBias=.0045;let o=new Wi("#ffd39e",2.41);o.position.set(-3,4,-4),n.add(r,o,new Is("#f8f5ff","#f1b891",1.61));let a=new pe(new ln(16,16),new Ec({opacity:.222,color:"#744b32",depthWrite:!1}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,n.add(a);let l=1,c=new pe(new Gi(.439,.467,64),new De({color:11032366,side:Ce}));c.rotation.x=-Math.PI/2,c.scale.y=1.36,n.add(c);let h=1.29;function u(f){let p=t.left+f/innerWidth*(t.right-t.left),g=1+Math.round(p/h);if(g>=0&&g<=2)return g}function d(f,p,g,x,m){c.visible=m!==void 0,c.visible&&c.position.set((m-1)*h,.009,0);let _=innerWidth,b=innerHeight,y=document.getElementById("editor").getBoundingClientRect(),v=y.width>_*.74?_:y.left,M=document.getElementById("preview").getBoundingClientRect().top;l+=(1-Math.exp(-18*x))*(g-l);let w=Math.min(M/(p+.263),v/(c.visible?4.05:1.84))/l,A=Gt(1-l,0,.74)*p*.522,T=p*.5+A;t.left=-.5*v/w,t.right=t.left+_/w,t.top=M*.5/w,t.bottom=t.top-b/w,t.position.set(0,T+.478,6),t.lookAt(_t(0,T,0)),t.updateProjectionMatrix(),f.render(n,t)}return{scene:n,render:d,spacing:h,pickBuild:u}}function pM(n){let t=G(n);K(t,"#efefdb",0,0,0,.09,.085,.256),K(t,"#fff7da",0,.072,.18,.068),ht(t,"#f8b643",[0,.053,.215],[0,.045,.339],.036,.005,5),$t(t,"#e5eee8",[[0,0,-.12],[-.11,.024,-.374],[.106,.035,-.374]]),Ot(t);let e=[-1,1].map(i=>{let s=G(t);return $t(s,"#e9e4ce",[[0,0,.141],[i*.35,.095,.06],[0,0,-.107],[i*.35,.095,.06],[i*.32,.057,-.123],[0,0,-.107]]),$t(s,"#37464a",[[i*.35,.095,.06],[i*.65,.036,-.237],[i*.32,.057,-.123]]),Ot(s),s});return(i,s,r,o,a,l)=>{t.position.set(s,r,o),t.rotation.set(0,a,l,"YXZ");let c=.54*k(i*8.83)*Math.max(0,k(i*1.48))**2;e[0].rotation.z=-c,e[1].rotation.z=c}}function mM(n,t){let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d"),s=i.createRadialGradient(32,32,1,32,32,31);s.addColorStop(0,"#fff"),s.addColorStop(1,"#fff0"),i.fillStyle=s,i.fillRect(0,0,64,64);let r=new be,o=[[41,3,-11.92],[44.12,1.38,-5.76],[95,Be(95,35.81)+.46,35.81],[3,Be(3,-50)+10.22,-50]],a=new Qe(new Float32Array(o.length*12*3),3);r.setAttribute("position",a);let l=new Qe(new Float32Array(a.count),1);r.setAttribute("density",l);let c=new Jr({color:"#e5dfd1",map:new En(e),transparent:!0,size:1.69,depthWrite:!1});c.onBeforeCompile=u=>{u.vertexShader=`attribute float density; varying float fade;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 fade=density;`),u.fragmentShader=`varying float fade;
`+u.fragmentShader.replace("#include <map_particle_fragment>",`#include <map_particle_fragment>
 diffuseColor.a*=fade;`)};let h=new hr(r,c);return h.frustumCulled=!1,n.add(h),u=>{c.opacity=1-t.value*.73;for(let[d,[f,p,g]]of o.entries())for(let x=0;x<12;x++){let m=(x/12+u*.257)%1;a.setXYZ(d*12+x,f+m*m*2.89+.22*k(x+u*2)*m,p+m*3.19,g+.54*m+.19*q(x+u*1.43)*m),l.setX(d*12+x,.29*k(m*3.14)*(1-m))}a.needsUpdate=l.needsUpdate=!0}}function Ng(n,t){let e=mM(n,t),i=Array.from({length:9},()=>pM(n)),s=Ue(445),r=new be,o=[];for(let h=0;h<210;h++)o.push(s()*25,s()*4,s()*25);r.setAttribute("position",new se(o,3));let a=new hr(r,new Jr({color:"#ffeb97",onBeforeCompile(h){h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=1.-smoothstep(.065,.49,length(gl_PointCoord-.5));`)},size:.038,transparent:!0,opacity:.68,depthWrite:!1}));n.add(a);let l=new _n({uniforms:{night:t},side:Cn,depthWrite:!1,vertexShader:`varying vec3 direction;
     void main(){direction=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}`,fragmentShader:`varying vec3 direction;
     uniform float night;
     float star(vec2 p){
       vec2 id=floor(p);
       float seed=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.54);
       float d=length(fract(p)-.5);
       return step(.975,seed)*(1.-smoothstep(.012,.107,d));
     }
     void main(){
       vec3 n=normalize(direction);
       vec3 sky=mix(vec3(.67,.78,.74),vec3(.17,.5,.75),smoothstep(-.025,.46,n.y));
       float sun=pow(max(0.,dot(n,normalize(vec3(-.84,.33,.47)))),12.);
       float glow=max(0.,dot(n,normalize(vec3(-.92,.048,.38))));
       float stars=star(n.xz*114.+n.y*97.)*smoothstep(-.02,.12,n.y);
       vec3 blue=mix(vec3(.0144,.0284,.0802),vec3(.003,.008,.029),smoothstep(-.01,.31,n.y));
       blue+=vec3(.34,.58,.94)*(.21*pow(glow,123.)+smoothstep(.9995,.99968,glow)+.72*stars);
       gl_FragColor=vec4(mix(sky+sun*vec3(.32,.17,.058),blue,night),1.);
       #include <colorspace_fragment>
     }`}),c=bn(n,new $r(66,32,16),l);return c.castShadow=c.receiveShadow=!1,c.renderOrder=100,c.frustumCulled=!1,(h,u)=>{zc.value=h,c.position.copy(u),e(h),a.material.opacity=.68+.28*t.value,a.material.size=.052+.036*t.value;let d=r.attributes.position;for(let f=0;f<d.count;f++){let p=f*3,g=(b,y)=>b-25*Math.round((b-y)/25),x=g(o[p]+.64*h+.27*k(h+f),u.x),m=g(o[p+2]+.17*h+.23*q(f*.48+h),u.z),_=Be(x,m)+o[p+1]+k(f+h)*.24;d.setXYZ(f,x,x>46||Math.abs(m)>22?_:-4,m)}d.needsUpdate=!0,a.frustumCulled=!1;for(let f=0;f<i.length;f++){let p=h*(.22+.014*f)+f*1.8,g=-6+q(p)*(9+f%3),x=(f<4?0:f<7?-39:39)+k(p)*13;i[f](h+4*f,g,4.51+t.value*18+.61*(f%4)+1.26*q(p*2),x,Math.atan2(-k(p)*(9+f%3),q(p)*13),.24+.09*k(p*3))}}}var rl={Kore:{speed:1.24,stops:[[1.82,8.97,.3,1.55],[-2.62,8.93,3.2,-1.38],[-1.34,5.62,2.2,-2.69],[2.17,4.11,1.2,0],[5.97,9.31,3.7,0]]},Doros:{speed:1.31,stops:[[4.11,-2.38,2.1,-1.94],[.88,-.63,1,-1.37],[-1.43,.16,4.1,-.96],[.68,-1.53,1.54,.78]]},Phaon:{speed:1.47,stops:[[9.21,1.28,.2,1.57],[13.34,2.36,.46,1.31],[19.73,1.74,2.23,2.67],[24.58,5.23,.4,0],[21.7,10.39,5,0],[22.79,1.02,.7,-1.56],[15.42,2.41,.4,-1.6]]},Cleo:{speed:1.21,stops:[[41.26,-8.62,3.4,Math.PI],[41.89,-5.69,2.7,1.5],[37.08,-3.44,1,-1.2],[37.63,-8.31,3.1,2.71]]},Simo:{speed:1.54,stops:[[36.1,5.32,.8,Math.PI],[36.54,-1.07,1,1.54],[44.43,1.5,3.17,1.4],[37.18,2.24,.8,0],[38.74,9.91,5.8,.82]]},Lydos:{speed:1.28,stops:[[11,-32,1.23,.62],[16.2,-30.58,4.7,0],[21,-34.92,.5,1.24],[30,-36.52,3.14,1.57],[19.3,-33.47,1.07,-1.67]]},Thessa:{speed:1.16,stops:[[47.61,13.6,2.51,1.52],[48.62,6.27,.88,1.46],[57.71,6.17,.4,0],[58.66,14.32,4.19,-1.67],[57.31,24.08,2.95,-1.34],[50.07,23.17,1.33,Math.PI]]},Melas:{speed:1.42,stops:[[66.7,-28,1.48,1.48],[82.32,-27.96,3.1,1.91],[87.56,-31.69,2.91,Math.PI],[82.53,-27.63,.35,-1.58]]},Tima:{speed:1.39,stops:[[33.67,32,.41,-1.57],[22.3,33.01,2.7,0],[17.57,36.16,2.3,-1],[24.12,42.26,.62,1.57],[38.14,43.71,4.9,.22]]}},us=([n,t],[e,i])=>Math.hypot(e-n,i-t),Na=([n,t],[e,i],s)=>[n+s*(e-n),t+s*(i-t)];function Fg(n,t){let e=[t[0]];for(let s=1;s<t.length-1;s++){let r=t[s-1],o=t[s],a=t[s+1],l=us(r,o),c=us(o,a),h=Math.min(.78,.41*l,.41*c);if(h<.05){e.push(o);continue}let u=Na(o,r,h/l),d=Na(o,a,h/c),f=[u];for(let p=1;p<=6;p++){let g=p/6;f.push(Na(Na(u,o,g),Na(o,d,g),g))}f.every((p,g)=>n.clear(g?f[g-1]:e.at(-1),p))&&n.clear(d,a)?e.push(...f):e.push(o)}e.push(t.at(-1));let i=[0];for(let s=1;s<e.length;s++)i.push(i[s-1]+us(e[s-1],e[s]));return{length:i.at(-1),at(s){for(let r=1;r<e.length;r++)if(i[r]>s)return Na(e[r-1],e[r],(s-i[r-1])/(i[r]-i[r-1]));return e.at(-1)}}}function gM(n,t,e,i){let s=us(t,e);if(s<.86||s>2.32||us(i,e)<1.3)return;let r=(e[0]-t[0])/s,o=(e[1]-t[1])/s,l=(i[0]-t[0])*o-(i[1]-t[1])*r<0?-1:1;for(let c of[l,-l]){let h=g=>[e[0]+r*g+c*o*1.04,e[1]+o*g-c*r*1.04],u=h(-.54),d=h(.62);if(!n.clear(t,u)||!n.clear(u,d)||!n.clear(d,i))continue;let f=Fg(n,[t.slice(),u,d,i]),p=!0;for(let g=0;g<=f.length;g+=.071)if(us(f.at(g),e)<.88){p=!1;break}if(p)return f}}function Og(n,{stops:t,speed:e}){let i=t.map(([c,h],u)=>{let[d,f]=t[(u+1)%t.length];return Fg(n,[[c,h],...n.route([c,h],[d,f])])}),s=0,r=0,o=t[0][2],a=0,l=null;return(c,h,u,d)=>{let f=c.point,p=c.root.rotation.y;if(d)return a=0,[0,p];let g=l??i[s],x=[u.x,u.z],m=us(x,f);!l&&o<=0&&m<2.32&&us(x,g.at(r+m))<.82&&(l=gM(n,f,x,g.at(g.length)),l&&(g=l,r=0));let b=(A=>{let[T,S]=g.at(r+A);return Math.atan2(T-f[0],S-f[1])})(.42);if(o>0)return o-=h,[0,o<.235?b:t[s][3]];let y=g.length-r,v=On(p,b);a=Math.min(e,a+h*2.83,Math.sqrt(4.2*y));let M=Math.min(y,a*h*Math.max(0,Math.cos(v))),w=g.at(r+M);return us(x,w)<.805&&us(x,w)<m?(a=0,[0,Math.atan2(u.x-f[0],u.z-f[1])]):(r+=M,f[0]=w[0],f[1]=w[1],y-M<1e-6&&(l=null,r=a=0,s=(s+1)%t.length,o=t[s][2]),[M,b])}}var Bg="#32303a",q0="#9e422d",vo="#f0d19b";function zg(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t;let s=i.getContext("2d");e(s);let r=new En(i);return r.colorSpace=Je,r.anisotropy=4,new si({map:r,transparent:!0,roughness:1,depthWrite:!1})}function xM(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,1),n.fillStyle=Bg,n.strokeStyle=Bg,n.lineWidth=10,n.lineCap="round";let s=new Path2D("M -9 -55 L 13 -55 L 8 -15 L 26 8 L -21 8 L -8 -15 Z M -9 -54 L -6 -69 L 4 -69 L 4 -54 M -11 -68 Q -14 -86 9 -83 L 15 -71 L 11 -71 L 10 -64 Z");n.fill(s),n.stroke(new Path2D("M -8 5 L -18 35 L -39 54 L -32 56 M 11 4 L 29 22 L 27 56 L 36 56 M -6 -48 L -29 -37 L -33 -69 M 6 -48 L 31 -30 L 46 -50")),n.fill(new Path2D("M 35 -70 L 35 -64 Q 8 -63 39 -25 L 33 -22 L 55 -22 L 49 -25 Q 80 -63 53 -64 L 53 -70 Z")),n.strokeStyle=vo,n.lineWidth=2,n.stroke(new Path2D("M -18 3 L 20 3 M 31 -49 L 58 -49 M 5 -75 L 8 -75")),n.restore()}function Vg(n,t,e,i,s){let r=zg(1024,256,o=>{o.fillStyle=q0,o.fillRect(0,208,1024,46),o.fillStyle=vo;for(let a=0;a<20;a++)o.save(),o.translate(a*52,212),o.fill(new Path2D("M0 0 H47 V36 H12 V14 H31 V22 H21 V28 H38 V8 H7 V36 H0 Z")),o.restore();for(let a=0;a<7;a++)xM(o,64+a*146,123,a<4?1:-1)});bn(n,new ln(s,s/4),r,t,e,i).castShadow=!1}function Hg(n,t,e){let i=zg(768,768,r=>{r.translate(384,384);let o=(l,c)=>{r.fillStyle=c,r.beginPath(),r.arc(0,0,l,0,Ct),r.fill()};o(382,q0),o(373,vo),o(364,q0),o(293,vo),o(281,q0),o(274,vo),r.fillStyle=vo;for(let l=0;l<28;l++)r.rotate(Ct/28),r.fill(new Path2D("M -35 302 H 34 V 355 H -16 V 322 H 9 V 333 H -5 V 344 H 22 V 313 H -24 V 355 H -35 Z"));for(let l=0;l<2;l++)r.rotate(ft),r.fillStyle="#344256",r.fill(new Path2D("M -203 10 Q -137 -54 -70 -68 Q 30 -113 95 -58 L 147 -91 L 128 -51 Q 168 -47 217 40 Q 158 -8 66 -9 Q 49 25 2 34 L 17 -5 Q -70 7 -124 7 L -168 3 L -201 21 Z M 187 16 Q 230 -5 246 14 L 213 35 L 207 78 L 182 42 Z")),r.fillStyle=vo,r.fillRect(-137,-18,9,8),r.translate(0,116);r.resetTransform();let a=Ue(53);for(let l=0;l<768;l+=8)for(let c=0;c<768;c+=8)r.fillStyle=a()>.5?"#ffffff14":"#602b0619",r.fillRect(l,c,8,8),r.fillStyle="#9e83665c",r.fillRect(l,c,1,8),r.fillRect(l,c,8,1)}),s=bn(n,new Qr(1.88,72),i,t,.011,e);return s.rotation.x=-ft/2,s.castShadow=!1,s}function ol(n){let t=Ue(),e=new Uint8Array(256*256);for(let s=0;s<e.length;s++)e[s]=t()*255;let i=new ss(e,256,256,da);i.magFilter=An,i.minFilter=rf,i.generateMipmaps=!0,i.wrapS=i.wrapT=is,i.needsUpdate=!0,n.onBeforeCompile=s=>{s.uniforms.sand={value:i},s.uniforms.weather=zc,s.vertexShader=`varying vec3 local; varying vec3 worldAt; varying vec3 facet;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 local=position; facet=normal; worldAt=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`varying vec3 local; varying vec3 worldAt; varying vec3 facet; uniform sampler2D sand; uniform float weather;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 q=local.xz+local.y*vec2(.64,1.);
 float freckles=texture2D(sand,q*.431).r*.13+texture2D(sand,q*.086).r*.095+texture2D(sand,q*.014).r*.082;
 // Project into the dominant face of the batched part. Warm timber
 // gets long grain, limewash gets larger mottled patches and wear.
 vec3 n=abs(facet);
 vec2 face=n.y>.7 ? local.xz : vec2(n.x>n.z ? local.z : local.x,local.y);
 vec3 dye=diffuseColor.rgb;
 float wood=smoothstep(.014,.071,dye.r-dye.g)*(1.-smoothstep(.405,.59,dye.r))*
            (1.-smoothstep(.074,.164,dye.b));
 float warp=texture2D(sand,face*vec2(.019,.006)).r;
 float grain=texture2D(sand,face*vec2(.196,.011)+vec2(warp*.008,0.)).r;
 float knots=smoothstep(.62,.88,grain)*.21;
 float plaster=texture2D(sand,face*.009+vec2(.001*warp)).r;
 float flecks=texture2D(sand,face*.059).r;
 float worn=smoothstep(.63,.89,plaster*.58+warp*.25+flecks*.17);
 vec3 clay=mix(vec3(1.041),vec3(.859,.794,.697),worn);
 diffuseColor.rgb*=mix(clay,vec3(1.07-.14*grain-knots+.12*(warp-.41)),wood);
 float dust=(1.-smoothstep(-.2,.55+plaster*.32,worldAt.y))*(1.-n.y);
 diffuseColor.rgb*=1.-vec3(.18,.22,.24)*dust;
 vec2 p=worldAt.xz-vec2(.62,.26)*weather;
 float cover=.5+.24*sin(p.x*.21+.61*sin(p.y*.18))+.18*sin(p.y*.289+p.x*.13)+.15*sin(p.x*.376+p.y*.23);
 diffuseColor.rgb*=(.862+freckles)*(1.-vec3(.139,.109,.067)*smoothstep(.51,.93,cover));`)}}var Gg=Ja.flatMap((n,t)=>n.slice(1).map(([e,i],s)=>{let[r,o]=n[s],a=e-r,l=i-o;return{x:r,z:o,a,b:l,len:a*a+l*l,r:t<4?1.47:1}}));function So(n,t){let e=20;for(let i of Gg){let s=n-i.x,r=t-i.z;if(Math.abs(s)>Math.abs(i.a)+e+2||Math.abs(r)>Math.abs(i.b)+e+2)continue;let o=Gt((s*i.a+r*i.b)/i.len,0,1);e=Math.min(e,Math.hypot(s-o*i.a,r-o*i.b)-i.r)}return e}var al=(n,t,e)=>Object.values(lu).some(([i,s,r])=>Math.hypot(i-n,s-t)<r+e),bo=-10,Mo=-80,Fa=136,Oa=160;function yM(n){let t=document.createElement("canvas"),e=16;t.width=Fa*e,t.height=Oa*e;let i=t.getContext("2d",{willReadFrequently:!0}),s=Ue(3929);i.scale(e,e),i.translate(-bo,-Mo);function r(l,c,h,u){let d=i.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,u),d.addColorStop(.44,u+"aa"),d.addColorStop(1,u+"00"),i.fillStyle=d,i.fillRect(l-h,c-h,2*h,2*h)}i.fillStyle="#afaa5d",i.fillRect(bo,Mo,Fa,Oa);for(let l=0;l<5200;l++){let c=bo+Fa*s(),h=Mo+Oa*s(),u=s()+.16*q(c*.31)+.19*k(h*.24+c*.32),d=c<3?"#d6b175":c>87&&h>-17&&h<25?"#b9a07b":h<-36&&c>25&&c<71?"#76844c":Math.abs(c-75)<8?"#899c49":u<.36?"#9da355":u<.73?"#b9af60":"#cbaf67";r(c,h,.7+4*s(),d)}for(let[l,c,h]of Object.values(lu))r(l,c,h+1.3,"#c5a265");for(let[l,c,h,u]of Qa){i.fillStyle="#bc8f48",i.fillRect(l-h/2,c-u/2,h,u),i.fillStyle="#977039";for(let d=0;d<h;d+=.32)i.fillRect(l-h/2+d,c-u/2,.064,u)}for(let[l,c,h]of ko)i.fillStyle="#a57b44",i.fillRect(l-.48,c-h/2,.96,h),i.fillStyle="#98713d",i.fillRect(l-.22,c-h/2,.44,h);i.lineCap=i.lineJoin="round";for(let[l,c]of[[1.25,"#b6985f55"],[.68,"#caa86abf"],[.16,"#d5b278"],[-.42,"#dec08b"]])for(let[h,[u,...d]]of Ja.entries()){i.strokeStyle=c,i.lineWidth=(h<4?2.94:2)+l,i.beginPath(),i.moveTo(...u);for(let f of d)i.lineTo(...f);i.stroke()}for(let{x:l,z:c,a:h,b:u,r:d,len:f}of Gg){i.save(),i.translate(l,c),i.rotate(Math.atan2(u,h));for(let p=0;p<Math.sqrt(f)*29;p++){let g=s()*Math.sqrt(f),x=(s()-.5)*2*d;i.fillStyle=p%3?"#8a5e363b":"#f8dfb78d",i.fillRect(g,x,.046+s()**3*.283,.045+s()*.05)}i.restore()}for(let l=0;l<52500;l++){let c=bo+Fa*s(),h=Mo+Oa*s();i.fillStyle=l%3?"#77522c27":"#ffedb74a",i.beginPath(),i.ellipse(c,h,.042+.137*s(),.03+.07*s(),s()*Ct,0,Ct),i.fill()}for(let[l,c,h,u]of n){i.save(),i.translate(l,c),i.scale(h,u);let d=i.createRadialGradient(0,0,0,0,0,1.56);d.addColorStop(0,"#442814c9"),d.addColorStop(.5,"#52352073"),d.addColorStop(1,"#52352000"),i.fillStyle=d,i.fillRect(-1.56,-1.56,3.12,3.12),i.restore()}let o=new En(t);o.colorSpace=Je,o.anisotropy=4;let a=new si({map:o,roughness:1});return ol(a),a}function _M(n,t){let e=yM(t),i=[];for(let s=bo;s<bo+Fa;s+=16)for(let r=Mo;r<Mo+Oa;r+=16){let o=[],a=[],l=[];for(let u=0;u<=32;u++)for(let d=0;d<=32;d++){let f=s+d*.5,p=r+u*.5,g=Be(f,p);if(f<Pe.west&&(g-=Math.min(2,(Pe.west-f)*(p>=Pe.north&&p<=Pe.south?3.2:1.5))),uu(f,p)&&(g=Math.min(-.061,g)),o.push(f,g,p),a.push((f-bo)/Fa,1-(p-Mo)/Oa),!d||!u||$a(f-.25,p-.25))continue;let x=u*33+d;l.push(x-34,x-1,x-33,x-1,x,x-33)}if(!l.length)continue;let c=new be;c.setAttribute("position",new se(o,3)),c.setAttribute("uv",new se(a,2)),c.setIndex(l),c.computeVertexNormals();let h=bn(n,c,e);h.castShadow=!1,i.push(h)}return i}function vM(n,t){let e=Ue(107),i=new Map,s=new si({vertexColors:!0,side:Ce,roughness:.98});s.onBeforeCompile=a=>{a.uniforms.breeze=t,a.vertexShader=`uniform float breeze; attribute float tip;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     float gust=sin(position.x*.93+position.z*.57-breeze*1.76)+.47*sin(position.z*2.3-breeze*2.8);
     transformed.xz+=tip*vec2(.19,.07)*gust;
   `)};let r=["#7a8935","#a2aa45","#b9ba54","#d4be60","#cc9d44","#89934a","#fff1c1","#c74624","#cf924a","#869b49","#738038","#e8cc71","#ae8241"].map(a=>new Ht(a));function o(a,l,c,h,u,d=!1){let f=Math.floor(a/12)+32*Math.floor(l/12);i.has(f)||i.set(f,{p:[],c:[],t:[]});let{p,c:g,t:x}=i.get(f);function m(_,b,y,v,M,w){p.push(_,b,y),g.push(v.r*M,v.g*M,v.b*M),x.push(w)}for(let _=0;_<u;_++){let b=e()*Ct,y=c*e()*.86,v=c*(.53+e()*.67),M=.033+v*.079,w=a+y*q(b),A=l+y*k(b),T=Be(w,A)-.021;if(Math.abs(w-Xe.x)<4.93&&Xe.crossings.some(U=>Math.abs(A-U)<2.31))continue;let S=M*q(b),C=M*k(b),R=r[h],F=w+.36*v*k(b),D=A-.36*v*q(b);if(m(w-S,T,A-C,R,.44,0),m(w+S,T,A+C,R,.55,0),m(F,T+v,D,R,1.29,v),d&&_%3===0){let U=r[d];for(let N of[-1,1])m(F,T+v-.02,D,U,.7,v),m(F+N*S*1.13,T+v+.045,D+N*C*1.13,U,1.2,v),m(F-C,T+v+.042,D+S,U,1,v)}}}for(let a=0;a<24700;a++){let l=-4+117*e(),c=-69+138*e();if(l<47&&c>-22.52&&c<20.54||Ks(l,c)<3.1||So(l,c)<-.12||al(l,c,-.57))continue;let h=Math.abs(l-Xe.x)<6,u=h||c<-36&&l>29,d=k(l*.63+c*.14)+k(c*.77-l*.39),f=(.14+.23*e())*(h?1.68:1),p=u?9+a%2:d<0?a%3:2+a%4;if(o(l,c,f,p,6+Math.floor(e()*5),a%7===0?6+a%3:!1),a%15===0&&So(l,c)>1)for(let g=0;g<6;g++){let x=Ct*e(),m=e()*.86;o(l+m*k(x),c+m*q(x),f*1.19,p,7,a%2?6:7)}}for(let[a,l,c,h]of Qa)for(let u=0;u<c*h*21;u++)o(a+(e()-.5)*c,l+(e()-.5)*h,.73+e()*.29,u%3?11:12,5);for(let{p:a,c:l,t:c}of i.values()){let h=new be;h.setAttribute("position",new se(a,3)),h.setAttribute("color",new se(l,3)),h.setAttribute("tip",new se(c,1)),h.computeVertexNormals();let u=bn(n,h,s);u.castShadow=!1}}function Wg(n,t,e){let i={value:0},s=_M(n,t);vM(n,i);let r=mg(n,e);s.push(r);for(let o of Xe.crossings){let a=bn(n,new ln(9.12,3.7),new De({visible:!1}),Xe.x,0,o);a.rotation.x=-Math.PI/2,a.castShadow=!1,s.push(a)}return{ground:s,update(o,a){i.value=o,r.material.uniforms.reflection.value=Math.min(1,Math.max(0,(a.x-41)/10)),r.material.uniforms.clock.value=o}}}function Xg(n,t){let e=Ue(82);function i(a,l){let c=[],h=[],u=[];for(let d=0;d<13;d++){let f=d*2.4,p=.15+e()*.51,g=p*k(f),x=p*q(f),m=.75-.72*p+e()*.14;K(a,d%2?"#637536":"#7a893c",g,m-.123,x,.39,.247,.364).rotation.y=f;for(let _=0;_<10;_++){let b=_*2.4+f,y=.38*e(),v=g+y*q(b),M=x+y*k(b),w=m+.074-y*.46,A=_%3?c:h,T=.12*k(b),S=.12*q(b);if(A.push([v,w-.08,M],[v+T,w+.129,M+S],[v-S,w+.08,M+T]),l&&_===0)for(let C=0;C<3;C++){let R=C*Ct/3;u.push([v,w+.079,M],[v+.142*k(R),w+.176,M+.142*q(R)],[v+.11*k(R+1.51),w+.163,M+.11*q(R+1.51)])}}}$t(a,"#929e46",c),$t(a,"#b4bb5f",h),l&&$t(a,"#ffd79c",u)}let s=Array.from({length:4},(a,l)=>{let c=G(null);if(l<2)i(c,l===1);else if(l===2)for(let h=0;h<12;h++){let u=h*2.4,d=.12+e()*.51;K(c,h%3?"#aa8e6d":"#d2b590",k(u)*d,.024,q(u)*d,.068+e()*.14,.05+e()*.11,.117).rotation.y=u}else for(let h=0;h<19;h++){let u=h*2.4,d=.1+e()*.38,f=d*q(u),p=d*k(u),g=.59+e()*.48;$t(c,h%2?"#839338":"#b1ae47",[[f-.049,-.08,p],[f+.062,-.08,p],[f*1.52,g,p*1.37]]),h%4===0&&(ht(c,"#8d8342",[f,0,p],[f,g,p],.021,.013,4),K(c,"#8b522b",f,g,p,.048,.123,.048))}return Ot(c).children[0]}),r=new Map,o=(a,l,c,h)=>{let u=a+4*(Math.floor(l/23)+16*Math.floor(c/23));r.has(u)||r.set(u,{i:a,items:[]});let d=new de().makeRotationY(Ct*e()).scale(new X(h,h,h));r.get(u).items.push(d.setPosition(l,Be(l,c),c))};for(let a=0;a<2500;a++){let l=-4+112*e(),c=e()*132-66;$a(l,c)||Ks(l,c)<4||So(l,c)<-.32||o(2,l,c,.39+e()*.64)}for(let[a,l,c]of[...t])if(!(c>2.3||e()>.67))for(let h=0;h<3;h++){let u=e()*Ct,d=.67+e()*1.04,f=a+d*k(u),p=l+d*q(u);if(So(f,p)<.68||al(f,p,.69)||Ks(f,p)<3.4||$a(f,p))continue;let g=.39+e()*.62;o(h%2,f,p,g),t.push([f,p,g,g])}for(let a=0;a<300;a++){let l=e()*132-66,c=e()<.5?-1:1;if(Xe.crossings.some(u=>Math.abs(l-u)<2.84))continue;let h=75+.45*k(l*.36)+.32*q(l*.68)+c*(3.15+e()*.85);o(3,h,l,.53+e()*.74)}for(let{i:a,items:l}of r.values()){let c=s[a],h=new Mc(c.geometry,c.material,l.length);l.forEach((u,d)=>h.setMatrixAt(d,u)),h.receiveShadow=!0,h.castShadow=a!==2,n.add(h)}}function qg(n,t,{pot:e,crate:i}){let s=Ue(779);n(94,-40,r=>{let o=Be(94,-40);for(let a=-5;a<=5;a++)for(let l=-5;l<=5;l++){let c=94+a*.832,h=-40+l*.832;if(Math.hypot(a,l)>5.7||s()<.17)continue;let u=H(r,a%4&&l%4?"#c6ae88":"#b79070",c-94,Be(c,h)-o-.061,h+40,.79,.156,.789);u.rotation.z=Be(c+.5,h)-Be(c-.5,h),u.rotation.x=Be(c,h-.5)-Be(c,h+.5),u.rotation.y=s()*.041}});for(let[r,o]of[[89.78,-45.2],[98,-36.27],[95,-46.48],[90,-36.58]])n(r,o,a=>{for(let l=0;l<5;l++)H(a,l%2?"#b69971":"#dac297",.65*s(),s()*.26,s()*.61,.62,.28,.48).rotation.set(.12,.49*l,.16)}),t.push([r+.31,o+.33,.93]);for(let[r,o]of[[51,-.8],[56.37,-25.24],[65.48,23.92],[7.64,30.8],[38.46,-33.03],[-.29,-26.38],[82.35,-25.79],[84.32,23.77]])n(r,o,a=>{et(a,"#b69575",0,.11,0,.395,.5,.325,8),et(a,"#ecd1a1",0,.734,0,.253,.96,.209,8),et(a,"#52746a",0,1.18,0,.23,.13,.241,8),K(a,"#cb9242",0,1.32,0,.173,.167,.173);for(let l=0;l<4;l++)H(a,"#735232",0,.77-l*.072,.209,.16,.021,.043)},Math.atan2(14.5-r,-o)),t.push([r,o,.562]);for(let[r,o,a]of[[48.57,7.91,4],[43.16,25.48,3],[27.28,32.27,2],[40.63,32.98,4]])n(r,o,c=>{let h=Be(r,o);for(let u=0;u<=a;u++){let d=u*1.74,f=Be(r+d,o)-h;if(H(c,"#75432b",d,f+.387,0,.127,1.016,.14).rotation.z=s()*.076,u!==0)for(let p of[.33,.69])ht(c,"#ad7440",[d-1.74,Be(r+d-1.74,o)-h+p,.037],[d,f+p,.031],.059,.05,5)}}),t.push([r+a*1.74/2,o,a*1.74/2+.28,.338]);for(let[r,o]of[[91.33,42],[98,44],[53.88,-44.12],[3.91,-53.54],[37.26,49.5],[18.34,-29.5],[98,18.88]])n(r,o,a=>{i(a,0,0,0),e(a,.63,0,.46,.281),e(a,.15,0,.693,.204)}),t.push([r+.26,o+.24,1,1])}var sn="#75452d",Qn="#ad7040",Li="#e8b976",Cr="#987e63",hl="#ffe4b7",oi="#e8c397",za="#b34c31",bM="#43633b",ll="#305a6b",Ba="#eba641";function MM(n,t){let e="#754e39";tn(n,e,[[-.34,.38],[.52,.24],[2.04,.186,.159,.079],[3.59,.167,.13,-.165],[4,.116]],7);for(let i=0;i<9;i++){let s=i*2.399,r=1.55*(1-i/12),o=3.03+i*.189,a=r*q(s),l=r*k(s);ht(n,e,[0,o-.94,0],[a,o+.05,l],.106,.052,5),i<6&&ht(n,e,[0,.21,0],[.72*q(s),-.06,.72*k(s)],.14,.049,5);for(let c=0;c<4;c++){let h=a+.46*k(s+c*1.57),u=l+.46*q(s+c*1.57);K(n,c%2?"#335339":"#4b6939",h,o,u,.94,.61,.79).rotation.y=s,K(n,t()<.42?"#657d3d":"#788949",h,o+.31,u,.79,.48,.77).rotation.y=s}}}function SM(n,t,e){for(let i of[-t/2,0,t/2])H(n,sn,i,.53,0,.106,1.68,.131),H(n,Qn,i,1.19,0,.118,.106,.774);for(let i of[.81,1.22])H(n,Qn,0,i,0,t,.059,.058);for(let i=0;i<t;i++){let s=G(n,-t/2+i+.5,0,0);we(s,sn,[[.08,-.36,.03],[-.12,.45,0],[.08,1,0],[.34,1.18,.03]],.068,.043,5);for(let r=0;r<14;r++){let o=r*2.39,a=.44*k(o),l=.35*q(o),c=1.23+e()*.21-.18*Math.abs(q(o));K(s,["#628131","#809536","#49682b","#99ab42"][r%4],a,c,l,.278,.097,.29).rotation.set(.44*q(o),o,.27*k(o))}for(let r of[-1,1])for(let o=0;o<8;o++)K(s,o%2?"#613969":"#50305c",r*.23+.095*k(o*2.4),.971-o*.045,r*.295+.091*q(o*2.4),.081-o*.0035)}}function wM(n,t){for(let e of[-1,1]){for(let i=0;i<6;i++)H(n,i%3?t:"#f7cc8d",e*.91,.991,(i-2.5)*.568,2.78,.054,.573).rotation.z=-e*.843;for(let i=-3;i<=3;i++)ht(n,i%3?t:Li,[0,2.064,i*.568],[e*1.879,-.021,i*.568],.026,.037,5);for(let i of[-1,1]){let s=G(n,2.079*i,.044,e*2);et(s,sn,0,0,0,.047,.38,.046,6),et(s,Li,0,.097,0,.063,.092,.061,6)}H(n,sn,0,.923,e*1.78,.082,2.44,.105);for(let i of[-1,1])ht(n,Li,[0,2.09,e*1.72],[2.25*i,-.12,e*2.02],.027)}H(n,sn,0,2.09,0,.083,.105,4.07),$t(n,t,[[-1.86,-.1,-1.711],[0,2.11,-1.711],[1.86,-.1,-1.711]]),H(n,"#775c45",0,.035,0,3.82,.217,3.58),Ar(n,-.68,1.69,.8)}var cl=6.12;function Yg(n,t){let e=t?6.84:8.67,i=t?2.1:2.67;tn(n,"#eed1a2",[[-.83,i],[.25,i],[e,i*.71]],14);for(let r=0;r<6;r++){let o=i*(1-r*.057)+.036;et(n,r%2?oi:t?ll:za,0,e*r/5,0,o,r===5?.21:.145,o,14)}for(let r=0;r<7;r++){let o=G(n,0,0,0,r*Ct/7+ft/14);H(o,"#644538",0,e-.93,i*.73,.33,.76,.24),H(o,oi,0,e-1.31,i*.73,.44,.119,.33)}for(let r=0;r<14;r++){let o=G(n,0,0,0,r*Ct/14+ft/14);for(let a=0;a<6;a++){let l=(r*23+a*17)%29/29*(e-1.5)+.29;H(o,a%3?"#d8ad7b":"#d1a374",.67*k(r*12+a*7),l,i*(1-.29*l/e)*.975,.274,.112,.028)}r%2===0&&(H(o,t?ll:za,0,e-.86,i*.738,.04,.72,.16),H(o,hl,0,e-.521,i*.738,.62,.095,.38))}let s=G(n,0,0,0,t?-ft/14:ft/14);for(let r of[-1,1]){for(let o=0;o<4;o++)H(s,o%2?"#995434":"#a66937",r*(o+.5)*.158,1.056,i*1.014,.15,2.09,.031);for(let o of[.53,1.78])H(s,"#503936",r*.313,o,i*1.026,.586,.079,.049);K(s,Ba,r*.132,1.09,i*1.04,.066)}H(s,sn,0,1.04,i*.956,1.31,2.29,.22);for(let r=-1;r<=1;r+=2)H(s,oi,r*.732,1.09,i*.958,.173,2.35,.255);if(H(s,Qn,0,2.27,i*.952,1.89,.186,.33),t){for(let[r,o,a,l]of[[.27,2.17,.31,Cr],[2.49,1.976,.087,oi],[4.39,1.81,.124,Qn],[6.52,1.62,.29,sn],[6.81,1.79,.21,Qn]])et(n,l,0,r,0,o,a,o,14);for(let r=0;r<14;r++){let o=G(n,0,0,0,r*Ct/14+ft/14);if(H(o,Qn,0,6.53,1.61,.123,.59,.33),r%3===0){let a=G(o,0,3.66,1.769);a.rotation.x=-.09,H(a,"#44352c",0,0,0,.534,.938,.084);for(let l of[-1,1])H(a,hl,l*.309,0,0,.101,1.117,.13),H(a,sn,l*.105,0,.065,.051,.958,.071),H(a,oi,0,l*.49,.078,.79,.112,.26)}for(let a=0;a<3;a++)H(o,r%3?Cr:"#99795c",(a-1)*.298,.55,2.027,.288,.189,.097)}for(let r=0;r<6;r++){let o=2.027-r*.311;et(n,r%2?"#b85134":"#c95e3a",0,7.093+r*.245,0,o,.286,o-.342,28);for(let a=0;a<28;a++){let l=G(n,0,0,0,a*Ct/28);ht(l,"#e58959",[0,6.958+r*.245,o],[0,7.192+r*.245,o-.29],.032,.026,5)}}K(n,Ba,0,8.56,0,.137,.23,.137),ht(n,sn,[0,cl,1.26],[0,cl,2.61],.196,.16,10);for(let r of[1.72,2.17])ht(n,Ba,[0,cl,r],[0,cl,r+.09],.218,.218,12);for(let r=0;r<6;r++)H(s,r%2?Qn:sn,0,1.39+r*.121,2.192,.164,.094,.056);for(let r=0;r<3;r++)H(s,oi,0,.067+r*.116,2.212,1.94-r*.138,.128,.74-r*.189)}else{et(n,oi,0,8.81,0,2.37,.26,2.37,14),et(n,ll,0,9.05,0,2.29,.21,2.29,14);for(let r=0;r<8;r++){let o=r*ft/4;Er(G(n,0,9.15,0),1.71*q(o),1.71*k(o),2.91)}et(n,za,0,12.74,0,2.49,1.42,.23,12),et(n,Ba,0,13.53,0,.23,.47,.055,8),et(n,"#48382e",0,9.51,0,.47,.72,1.04)}}function TM(n,t){for(let e=-11;e<=11;e++){let i=G(n,e*.4,0,0);H(i,t?e%3?oi:"#f6dbb0":e%3?Qn:"#8f542e",0,-.102,0,.391,.194,3.76);for(let s of[-1,1])t?H(i,e%3?Cr:oi,0,.12,s*1.88,.39,.29,.32):et(i,"#594539",0,.003,s*1.6,.026,.015,.026,5)}if(t)for(let e of[-1,1]){for(let i=0;i<4;i++)H(n,i%2?Cr:oi,e*3.58,-.212-i*.388,0,1.33,.374,3.94);for(let i=-9;i<=9;i++){let s=i*ft/19,r=G(n,3.05*k(s),-.917+.651*q(s),1.693*e);H(r,i%3?oi:"#d4aa7f",0,0,0,.49*q(s)+.043,.478,.38).rotation.z=-.22*k(s)}}else for(let e=-11;e<=11;e++){let i=G(n,.4*e,.002,0);for(let s=0;s<3;s++){let r=k(e*16+s*2.17)*.142,o=k(e*12+s)*1.23;H(i,s===1?"#865332":"#bf804c",r,0,o,.013,.005,.39+.19*q(e*s)).rotation.y=.025*k(s+e)}}for(let e of[-1,1]){H(n,t?Cr:sn,0,-.282,e*1.47,9.11,.237,.284);for(let i=-2;i<=2;i++){let s=G(n,i*2.16,0,e*1.87);if(t)H(s,oi,0,.41,0,.391,.861,.412),H(s,hl,0,.891,0,.467,.131,.463);else{et(s,sn,0,-.438,0,.13,2.66,.131,8);for(let r=0;r<3;r++)et(s,Li,0,.661+r*.053,0,.15,.046,.148,8);et(s,Li,0,.897,0,.112,.023,.111,8),et(s,sn,0,.91,0,.058,.008,.055,8),et(s,"#583724",0,-.361,0,.139,.181,.143,8),i<2&&ht(s,sn,[0,-.753,0],[1.074,-.158,0],.075,.071,6),i>-2&&ht(s,sn,[0,-.753,0],[-1.074,-.158,0],.075,.071,6),i<2&&we(s,Li,[[0,.72,0],[1.08,.514,0],[2.16,.72,0]],.045)}}if(t)for(let i=-4;i<=4;i++)H(n,i%3?oi:"#f6d5ae",i*.961,.614,e*1.88,.946,.199,.27),Math.abs(i)%2===1&&H(n,Cr,i*.961,.761,e*1.88,.096,.092,.235)}}function Zg(n,t,e,{pot:i,crate:s,lights:r}){let o=Ue(227),a=[],l=[],c=[];function h(y,v,M,w=0){let A=G(n,y,Be(y,v),v,w);return M(A),Ot(A),A}function u(y,v,M,w,A,T,S="#c49665",C=0,R){let F=h(y,v,M,C);return t.push([y,v,w,R]),a.push([y,v,w*.84,S]),c.push([y,v,w,R??w]),e("site-"+y+"-"+v,F,{name:A,examine:T,kind:"site"},[]),F}for(let[y,v]of Xe.crossings.entries()){let M=G(n,Xe.x,0,v);TM(M,!y);let w=-4.32;et(M,sn,w,1.63,-1.87,.095,1.65,.087,8);for(let A of[1.01,1.93,2.32])et(M,Ba,w,A,-1.87,.108,.06,.108,8);r.lantern(Xe.x+w,1.985,v-1.79),Ot(M);for(let A of[-1,1])t.push([75,v+A*1.894,4.78,.344])}let d=u(3,-50,y=>Yg(y,!1),3,"The Pharos","The stone on the seaward side has worn as smooth as soap.","#c75c3e");r.flame(G(d,0,9.846,0),1.712,1.38,24,11),u(13,-27.8,y=>{H(y,sn,0,.41,0,8.4,.29,.15);for(let v=-4;v<=4;v++){let M=G(y,v,0,0),w=1.61-.061*v*v;H(M,Qn,0,.17,0,.263,.405,2.98);for(let A of[-1,1])we(M,sn,[[0,.48,0],[0,.71,A*w*.66],[0,1.19,A*w],[0,2,A*w*1.12]],.104,.079),ht(M,Qn,[0,0,A*1.67],[0,1.12,A*w],.096)}for(let v of[-1,1])for(let M=0;M<4;M++){let w=Array.from({length:9},(A,T)=>[T-4,.865+M*.196,v*(1.61-.061*(T-4)**2)*(.83+M*.097)]);we(y,M%2?Qn:"#cc9055",w,.104,.104,6)}},4.54,"Shipwright\u2019s cradle","A child has scratched a little fleet of warships into the keel.","#925032",0,2.06);for(let[y,v,M]of[[7,-29.1,.2],[20,-28,0],[32,-37.3,.05],[35,-43.6,.55],[42,-37.36,1.21]])u(y,v,w=>{for(let A=0;A<6;A++){let T=A<3?0:A<5?1:2,S=(A-[1,3.5,5][T])*.47,C=T*.398+.21;ht(w,sn,[S,C,-1.84],[S,C,1.84],.233,.224,9);for(let R of[-1,1])ht(w,Li,[S,C,1.837*R],[S,C,1.86*R],.19,.19,9),ht(w,Qn,[S,C,1.86*R],[S,C,1.87*R],.09,.088,9)}},M>1?2.23:1.28,"Seasoned pine","The red mark on the ends belongs to the shipyard.","#ac7245",M,M>1?1.3:2.26);let f=u(39,47,y=>Yg(y,!0),2.49,"Grain mill","A floury handprint on the latch. A much smaller one on the lintel.","#b47b48",ft),p=ft+3*ft/14;r.lantern(39+1.931*k(p),f.position.y+2.07,47+1.931*q(p),p);let g=G(f,0,cl,2.51);g.name="Mill sails";for(let y=0;y<8;y++){let v=G(g);v.rotation.z=y*ft/4,ht(v,sn,[0,.025,0],[0,3.36,0],.071,.039,7);for(let w of[.58,2.97,3.14])ht(v,Li,[0,w,0],[0,w+.046,0],.067,.064,8);let M=(w,A)=>[w*A*1.013,.69+2.46*A-w*A*.105,.022-.135*w+.17*A*k(ft*w)];for(let w=0;w<8;w++)for(let A=0;A<5;A++){let T=A/5,S=w/8,C=M(T,S),R=M(T+.2,S),F=M(T+.2,S+.125),D=M(T,S+.125);$t(v,w===7?y%2?za:ll:A%2?"#f1cb8c":hl,[C,R,F,F,D,C])}ht(v,Li,M(0,0),M(1,1),.022),ht(v,Li,M(1,1),[2.31,2.31,0],.019),ht(v,Li,[0,3.32,0],[2.35,2.35,0],.015)}ht(g,Qn,[0,0,-.13],[0,0,.146],.35,.279,12),ht(g,Ba,[0,0,.15],[0,0,.193],.259,.23,12),K(g,sn,0,0,.197,.129,.129,.081),Ot(g),l.push(y=>g.rotation.z=-.394*y+.103*k(y*.7));for(let[y,v,M]of ko)u(y,v,w=>SM(w,M,o),.72,"Grapevines","The fruit on the side facing the road has all been picked.","#687637",ft/2,M/2+.36);for(let[y,v]of[[16,40],[21,40],[11,44],[15,48],[22.8,48],[10.6,38.6],[17.1,51.1],[26.34,45.2],[24,36.1]])u(y,v,M=>H0(M,0,0,1.13),.733,"Olive tree","A strip of linen tied round the trunk bears a family name.","#687834",o()*Ct);for(let[y,v]of[[53,48.8],[60,42],[16,45.8]])u(y,v,M=>{for(let w of[-1,1])Ar(M,0,w*.47);Ar(M,.93,0),Hs(M,0,1.069,.47,.26)},1.44,"Cooper\u2019s barrels","They smell of resin and last year\u2019s wine.");for(let[y,v,M]of[[90,37,1],[95,45,0],[100.72,40,0],[56,-42,1]])u(y,v,w=>wM(w,M?za:ll),2.37,"Pitched tent","Sandals outside. A very loud snore inside.",M?"#b85a38":"#365d69",M?1.27:-1.98,2.41);h(95,35.81,y=>{for(let v=0;v<12;v++)K(y,Cr,.74*k(v*.524),.053,.74*q(v*.524),.236,.217,.23);et(y,"#493029",0,.055,0,.694,.123,.66,14);for(let v=0;v<7;v++){let M=G(y,0,.157+.026*v,0,v*2.41);ht(M,v%2?"#41281f":"#693826",[0,0,-.591],[0,0,.571],.107,.092,8);for(let w of[-1,1])ht(M,"#ae643a",[0,0,w*.554],[0,0,w*.599],.082,.081,8),ht(M,"#744128",[0,0,w*.598],[0,0,w*.603],.05,.046,8)}}),t.push([95,35.81,1.11]),r.flame(G(n,95,Be(95,35.81)+.223,35.81),1.21,1.04,11.9,7.82);for(let[y,v,M]of[[88,-39,4.88],[88,-42,4.8],[91,-45,1.33],[94,-46,4.14],[97,-45,3.48],[100,-42,1.24],[99,-37,3.34],[96,-35,1.27],[92,-35,3.86]])u(y,v,w=>{H(w,Cr,0,-.117,0,1.27,.4,1.27),Er(w,0,0,M);for(let A=0;A<12;A++){let T=2.4*A;K(w,A%3?bM:"#859143",.31*q(T),.09+.097*A,.31*k(T),.146,.19,.129)}},.964,"Old sanctuary","The name has been hammered off. A pair of carved feet remains.","#e3c595");h(88,-40.5,y=>{H(y,oi,0,4.89,0,.98,.554,4.22),H(y,hl,0,5.24,0,1.16,.164,4.48);for(let v=-9;v<=9;v++)H(y,za,-.5,4.92,v*.2,.036,.144,.142).rotation.x=ft/4});for(let[y,v]of[[91,14],[94,17.38],[101,17.84],[103,6],[104,12],[91.17,1.83]])u(y,v,M=>{for(let w=0;w<5;w++){let A=w*2.4,T=K(M,w%2?"#726153":"#998374",.67*q(A),.226,.75*k(A),.896,.655+.155*w,.84);T.rotation.y=A;for(let S=1;S<4;S++)K(M,S%2?"#c46b3a":"#69917d",1.18*q(A),.41+.14*S,1.22*k(A),.236,.211,.273).rotation.y=A}},1.94,"Copper outcrop","Green stains trace the seams of copper through the rock.","#9d7254");h(101,21,y=>{for(let v of[-1,1])H(y,sn,v*1.41,1.66,0,.28,3.62,.31),ht(y,Qn,[v*1.41,1.92,0],[v*.55,3.03,0],.11);H(y,Qn,0,3.21,0,3.82,.31,.316),et(y,sn,0,2.59,0,.27,.27).rotation.z=ft/2,ht(y,Li,[0,2.81,0],[0,1.16,0],.034),s(y,0,.31,0)}),t.push([101,21,1.86,.784]),qg(h,t,{pot:i,crate:s});let x=["#ac916e","#b49f83","#93816e","#d4b68d"],m=Array.from({length:5},(y,v)=>{let M=G(null);return v<3?MM(M,o):G0(M,4.48+o()),Ot(M),M}),_=[];for(let[y,v,M,w,A]of[[47,-49,22,14,147],[23,-49,13,10,38],[59,-19,8,13,24],[92,-51,16,12,41],[85,-14,5,14,23],[19,59,19,5,19],[52,55,17,8,28],[87,52,8,11,27],[9,-40,7,6,11],[15,26,12,3,15],[56,7,9,3,8],[99,27,6,3,6]])for(let T=0;T<A;T++){let S=y+M*(2*o()-1),C=v+w*(2*o()-1);if(S<-.3||S>108||Math.abs(C)>63||Ks(S,C)<4.9||So(S,C)<1.49||al(S,C,1.51)||t.some(([N,Q,V,st=V])=>Math.abs(S-N)<V+1.04&&Math.abs(C-Q)<st+1.04)||_.some(([N,Q])=>Math.hypot(N-S,Q-C)<2.91))continue;_.push([S,C]),c.push([S,C,1.63,1.63]);let R=C<-29||S>80,F=R?T%3:3+T%2,D=.79+o()*.47,U=m[F].clone();n.add(U),U.position.set(S,Be(S,C),C),U.rotation.y=o()*Ct,U.scale.setScalar(D),t.push([S,C,.61*D]),a.push([S,C,R?1.17:.67,R?"#43633b":"#4d7134"])}function b(y,v,M,w,A){h(y,v,T=>{for(let S=0;S<5;S++){let C=S*2.4,R=S?.64:0,F=K(T,x[Math.floor(o()*4)],M*R*q(C),-.34,M*R*k(C),M*(S?.73:1.09),S?w*(.4+o()*.36):w,M*.85);F.rotation.y=C,F.rotation.z=.11*o()}}),A&&(c.push([y,v,M*1.78,M*1.78]),t.push([y,v,M*1.26+.19]),a.push([y,v,M*1.12,"#ab967c"]))}for(let y=0;y<2;y++)for(let v=-4;v<=115;v+=2.6+o()*2.32)Math.abs(v-75)>3.6&&b(v,(y?1:-1)*(68+1.33*o()),2.54+o(),2+5*o(),!0);for(let y=-65;y<66;y+=3.36)b(111+o(),y,2.39+o(),3+6*o(),!0);for(let[y,v,M,w]of[[105,-4,3.4,6.2],[107,1,2.29,5.17],[107,8,2.1,4.2],[106,17,2.77,4.41],[105,21,1.85,2.9],[70,41,1.13,2.18],[7,57,2.9,2.77],[24,-41,2.17,3.11],[80,-17,1.34,1.71],[13.63,-46.2,2.13,2.28]])b(y,v,M,w,!0);for(let y=-65;y<66;y+=5)h(75,y,v=>{for(let M=0;M<20;M++){let w=o()*5,A=M%2?1:-1;if(Xe.crossings.some(C=>Math.abs(C-y-w)<2.17))continue;let T=75+A*(2.87+o()*.54)+.45*k((y+w)*.36)+.32*q((y+w)*.68),S=.14+o()*.316;K(v,x[M%4],T-75,Be(T,y+w)-Be(75,y),w,S,S*.9,S*.83)}}),!(y>=-25&&y<21)&&h(-6,y,v=>{for(let M=0;M<13;M++)K(v,x[M%4],-.36-o()*1.37,-.53-Be(-6,y),o()*5,.4+o()*.53,.44+o()*.42,.66)});return Xg(n,c),{landmarks:a,shade:c,update(y){for(let v of l)v(y)}}}var $i="#f2d8ac",Rr="#d0a372",Va="#b38761",Y0="#b04c33",yi="#764126",Ha="#e8ad49",ud="#286062",_i="#433b37",ul=Ue(301);function fd(n,t){et(n,"#745334",0,.082,0,t-.034,.164,t-.034,12);for(let i=0;i<12;i++){let s=i*Ct/12-ft/12+.008,r=s+ft/6-.016,o=(c,h,u)=>[h*k(c),u,h*q(c)],a=(c,h,u,d,f)=>$t(n,c,[h,u,d,h,d,f]),l=[[t-.078,0],[t+.069,0],[t+.069,.052],[t+.081,.066],[t+.081,.09],[t+.069,.099],[t+.069,.217],[t+.052,.235],[t-.078,.235]];for(let c=1;c<l.length;c++){let h=c===4?Rr:i%3?$i:"#ddb786",u=l[c-1],d=l[c];a(h,o(s,...u),o(r,...u),o(r,...d),o(s,...d));for(let f of[s,r])a(h,o(f,...u),o(f,...d),o(f,t-.078,d[1]),o(f,t-.078,u[1]))}a(Rr,o(s,t-.078,0),o(s,t-.078,.235),o(r,t-.078,.235),o(r,t-.078,0))}let e=G(n,0,.157,0);e.scale.setScalar(t*.94),hg(e,.61,.61)}function jg(n,t,{crate:e,pot:i,lights:s}){function r(a,l,c,h=0){let u=G(n,a,0,l,h);return c(u),Ot(u),u}function o(a,l,c,h=!1){let u=Math.ceil((l-a)/1.14),d=(l-a)/u,[f,p]=h?[c,(a+l)/2]:[(a+l)/2,c];t.push([f,p,...h?[.52,(l-a)/2]:[(l-a)/2,.52]]),r(f,p,g=>{let x=h?2.27:1.74;H(g,Va,0,x/2,0,d*u,x,.46);for(let m=0;m<u;m++){let _=G(g,(m-(u-1)/2)*d,0,0);for(let b=0;b<4;b++)H(_,["#daba8d","#e0c195","#cfa97b","#e6c39b"][Math.floor(ul()*4)],0,x*(b+.5)/4,0,d-.017,x/4-.019,.51+.04*ul());H(_,$i,0,x+.088,0,d-.012,.172,.68),m%2&&H(_,Rr,0,x+.396,0,.67,.46,.54)}},h?ft/2:0)}for(let a of[Pe.north,Pe.south]){let l=Pe.west;for(let[c]of ja.filter(h=>h[1]===a))o(l,c-1.93,a),l=c+1.93;o(l,Pe.east,a)}o(Pe.north,-.96,Pe.east,!0),o(3.92,Pe.south,Pe.east,!0);for(let[a,l]of ja){let c=a===Pe.east,h=c?2.95:2.14,u=c?5.04:3.03,d=c?1.54:.83;if(c)for(let f of[-1,1])s.lantern(a+d/2,2.47,l+f*h,ft/2);else s.lantern(a-h,2.03,l+Math.sign(l)*d/2,l<0?ft:0);r(a,l,f=>{for(let p of[-1,1]){let g=G(f,p*h,0,0);t.push([a+(c?0:p*h),l+(c?p*h:0),d/2+.29,d/2+.29]);for(let x=0;x<9;x++)H(g,x%3?Rr:$i,0,(x+.5)*u/9,0,d,u/9-.011,d);for(let x of[.24,u-.44,u])H(g,$i,0,x,0,d+.22,.2,d+.22);for(let x of[-1,1])H(g,c?Y0:ud,0,u*.64,x*(d*.5+.03),d*.59,u*.48,.055),H(g,Ha,0,u*.7,x*(d*.5+.07),d*.26,d*.26,.06).rotation.z=.785;if(c)for(let x of[-1,1])for(let m of[-1,1])H(g,Rr,x*.59,u+.35,m*.59,.45,.58,.45);else et(g,Ha,0,u+.21,0,.19,.29,.084,7)}if(c){H(f,Va,0,3.84,0,4.47,.56,1.04),H(f,$i,0,4.18,0,4.55,.17,1.29);for(let p=-6;p<7;p++){let g=p*.216;H(f,p%2?"#e9c59a":$i,k(g)*2.22,1.71+q(g)*2.22,0,.471,.42,1.18).rotation.z=-g}for(let p of[-1,1])K(f,Ha,0,3.89,p*.63,.29,.3,.07,!0)}},c?ft/2:0)}for(let[a,l,c,h]of[[25.78,-6.15,4.93,0],[25.78,7.46,4.52,0],[5.22,10.72,6.86,ft/2],[30.11,-11.79,5.73,ft/2]])r(a,l,u=>{let d=f=>3.86-.48*(1-(2*f/c)**2);for(let f=0;f<12;f++){let p=(f/12-.5)*c,g=p+c/12;ht(u,yi,[p,d(p),0],[g,d(g),0],.019,.019,4)}for(let f=0;f<4;f++){let p=(f-1.5)*.9,g=G(u),x=.57+.19*(f%3),m=[ud,$i,Y0,$i][f];for(let _=0;_<7;_++){let b=(y,v)=>[p+(y-3.5)*.104,d(p+(y-3.5)*.104)-x*v+.03*v*k(y*.71),v*(.071+.045*q(y*2.03))];for(let[y,v,M]of[[0,.22,m],[.22,.43,m],[.43,.61,m],[.61,.79,m],[.79,.85,Ha],[.85,1,m]])$t(g,M,[b(_,y),b(_,v),b(_+1,v),b(_,y),b(_+1,v),b(_+1,y)])}cs(g,_=>Math.max(0,d(_.x)-_.y));for(let _ of[-1,1])H(u,yi,p+_*.24,d(p+_*.24),.024,.042,.19,.057)}},h);r(41.24,4.37,a=>{for(let l of[-1,1])H(a,Va,l*.74,.244,0,.31,.49,.47);H(a,$i,0,.511,0,2.37,.141,.62)}),t.push([41.24,4.37,1.45,.58]),r(34.35,-3.8,a=>{for(let l of[-.47,.47])H(a,yi,l,.54,.63,.09,.128,3.17);for(let l=0;l<7;l++)H(a,l%2?"#aa6135":"#995c34",0,.64,(l-3)*.227,1.36,.11,.219);for(let l of[-1,1]){ht(a,yi,[.76*l,.536,0],[.9*l,.536,0],.092);for(let c=0;c<3;c++)H(a,yi,l*.67,.76+c*.144,0,.079,.118,1.67);for(let c=0;c<12;c++){let h=G(a,l*.81,.549,0);h.rotation.x=c*Ct/12,H(h,_i,0,.516,0,.095,.073,.29),H(h,yi,0,.46,0,.11,.086,.261),c%2&&H(h,yi,0,.216,0,.07,.446,.066)}i(a,0,.71,l*.35,.33)}}),t.push([34.35,-3.18,1.14,1.91]),r(41,8.5,a=>{for(let l=-2;l<=2;l++)Er(a,3.89,l*1.45,3.17),t.push([44.89,8.5+l*1.45,.66]);H(a,Y0,3.89,3.29,0,.87,.24,7),H(a,$i,3.89,3.5,0,1.12,.19,7.29);for(let l of[-1,1]){let c=G(a,l*1.48,0,3.57);t.push([41+l*1.48,12.07,1.24,.56]);for(let h of[-1,1])H(c,yi,h*.81,.68,0,.145,1.39,.15);H(c,yi,0,.89,0,1.94,.2,.22);for(let h of[-1,1]){let u=G(c,h*.42,.89,-.14);u.rotation.x=ft/2,et(u,Ha,0,0,0,.424,.124,.415,16),et(u,l===1?ud:Y0,0,-.08,0,.364,.069,.37,16),K(u,Ha,0,-.112,0,.118,.087,.118)}}}),r(41,-11.92,a=>{tn(a,"#b65734",[[-.03,1.57],[.95,1.58],[1.83,1.29],[2.45,.64],[3,.52]],16);for(let[l,c]of[[.22,1.58],[1,1.59],[1.84,1.31],[2.94,.61]])et(a,Rr,0,l,0,c,.14,c,16);et(a,_i,0,3.018,0,.418,.036,.422,16),H(a,_i,0,.58,1.54,.938,1.07,.11);for(let l=-3;l<=3;l++){let c=l*.442;H(a,$i,.61*k(c),.83+.61*q(c),1.53,.258,.244,.28).rotation.z=-c}for(let l=0;l<4;l++)i(a,-2.08-l*.19,0,l*.89,.35+.092*ul());for(let l=0;l<3;l++)Ar(a,2.1,1.21*l,.84)}),t.push([41,-11.92,1.94],[38.64,-10.6,.89,2],[43.14,-10.72,.71,1.81]),s.flame(G(n,41,.08,-10.21),.91,.63,5.8,5),r(44.3,-5.67,a=>{H(a,Va,0,.43,0,1.79,.86,2.3),H(a,_i,0,.922,0,1.86,.132,2.39);for(let l=0;l<33;l++)K(a,l%4?_i:"#ed5523",ul()-.53,1.04,ul()*1.52-.78,.141);for(let l=0;l<7;l++){for(let c=-2;c<=2;c++)H(a,(l+c)%3?"#944731":"#b46442",.77,.981+l*.187,c*.472,.273,.176,.456);for(let c of[-1,1])for(let h=0;h<3-l*.5;h++)H(a,l%2?"#8a4533":"#c1734a",.412-h*.423,.99+l*.184,c*1.071,.408,.169,.221)}for(let l=0;l<6;l++)H(a,"#c29261",.761,2.238,(l-2.5)*.425,.38,.138,.416);ht(a,_i,[.93,1.12,0],[.39,1.12,0],.142,.092,10);for(let l of[-1,1])for(let c=0;c<4;c++)H(a,c%2?Rr:Va,-.901,.132+c*.208,l*.54,.061,.184,1.061);et(a,yi,-1.68,.426,.8,.389,.852,.354,9),H(a,_i,-1.68,.961,.8,.47,.21,.49),H(a,_i,-1.68,1.11,.8,.52,.15,.88),ht(a,_i,[-1.68,1.1,.38],[-1.68,1.12,-.14],.105,.027),et(a,_i,-1.56,.341,-.92,.324,.68,.427,12);for(let l of[.123,.574,.672])et(a,"#85766a",-1.56,l,-.92,.354+l*.14,.043,.359+l*.14,12);et(a,"#377374",-1.56,.695,-.92,.391,.016,.399,12);for(let l of[-1,1])ht(a,_i,[-1.42,.708,-.89],[-1.68,.988,-.93+l*.09],.021)}),t.push([44.3,-5.67,1.25,1.61],[42.67,-4.87,.64],[42.88,-6.59,.69,.7]),s.flame(G(n,44.09,1.071,-5.67),1.07,.786,8.6,6.4);for(let a of[-1,1])s.flame(G(n,44.06,1.073,-5.67+a*.517),.55,.472,0,0);r(-4,-29,a=>{et(a,Va,0,.23,0,.985,.46,.9,10),et(a,yi,0,2.29,0,.23,4.24,.18,8),H(a,yi,-1.1,4,0,5.6,.24,.23),ht(a,yi,[0,1.66,0],[-3.27,4,0],.132);for(let l of[.48,1.72,3.82,4.16])et(a,_i,0,l,0,.256,.1);ht(a,_i,[-3.63,4,0],[-3.63,1.96,0],.032);for(let l=-1;l<=1;l++)ht(a,Rr,[-3.63,1.96,0],[-3.63,1.21,l*.66],.026);for(let l=0;l<2;l++)e(a,-3.63,.35,l*.89-.44);for(let l of[-1,1])Hs(a,.28,.032,l*1.26,.32)}),t.push([-4,-29,1.21])}function Jg(n){let{west:t,east:e,north:i,south:s}=Pe,r=e-t,o=s-i,a=52,l=document.createElement("canvas");l.width=r*a,l.height=o*a;let c=l.getContext("2d",{willReadFrequently:!0}),h=Ue(774),u=m=>m[Math.floor(h()*m.length)];c.scale(a,a),c.translate(-t,-i),c.fillStyle="#b79570",c.fillRect(t,i,r,o);for(let m=0;m<56;m++){let _=i+m*.75;for(let b=t-h();b<e;){let y=.65+Math.floor(h()*5)*.18,v=.038+h()*.086,M=b+y-.01,w=_+.74,A=new Path2D;A.moveTo(b+v,_+.009),A.lineTo(M-.052,_+.006),A.lineTo(M,_+v*.42),A.lineTo(M-.007,w-.054),A.lineTo(M-.071,w),A.lineTo(b+.049,w-.002),A.lineTo(b+.008,w-v),A.lineTo(b+.004,_+v),A.closePath(),c.fillStyle=u(["#e1c095","#eccfa3","#ddbe96","#e7c9a3","#dbbb94","#debc98","#ebc69a"]),c.fill(A),c.save(),c.clip(A),c.fillStyle="#fff4d496",c.fillRect(b,_,y,.023),c.fillStyle="#6f43242b",c.fillRect(b,w-.018,y,.04),c.fillStyle="#fff9e723",c.fillRect(b,_,.033,.75);for(let T=0;T<9;T++)c.fillStyle=T%3?"#8d623414":"#f9ebc742",c.fillRect(b+h()*y,_+h()*.75,h()*.087,.016+h()*.026);h()<.09&&(c.beginPath(),c.moveTo(b,_+.39),c.lineTo(b+.21,_+.3),c.lineTo(b+.24,_+.17),c.lineTo(b+.45,_),c.strokeStyle="#86613e89",c.lineWidth=.012,c.stroke()),c.restore(),b+=y}}let d=(m,_,b,y)=>{let v=c.createRadialGradient(m,_,0,m,_,b);v.addColorStop(0,y),v.addColorStop(1,y.slice(0,7)+"00"),c.fillStyle=v,c.fillRect(m-b,_-b,2*b,2*b)};for(let m=0;m<370;m++)d(t+r*h(),i+o*h(),.55+h()*2,m%3?"#a9794928":"#fff0c476");let f=document.createElement("canvas");f.width=l.width,f.height=l.height,f.getContext("2d").drawImage(l,0,0);let p=c.createPattern(f,"no-repeat");p.setTransform(c.getTransform().inverse()),c.lineJoin="round",c.lineCap="butt",c.beginPath();for(let[m,..._]of _l){c.moveTo(...m);for(let b of _)c.lineTo(...b)}for(let[m,_]of[[2.19,"#a26848"],[2.135,"#efdaa9"],[2.04,"#c59266"],[1.98,p],[1.98,"#fff3cf4d"]])c.lineWidth=m,c.strokeStyle=_,c.stroke();for(let[m,_,b]of[[14.5,0,3.15],[2.189,1.484,2.06],[14.5,-15.3,2.89]]){c.beginPath(),c.arc(m,_,b,0,Ct),c.fillStyle=p,c.fill(),c.fillStyle="#f5ddad77",c.fill();for(let[y,v]of[[.33,"#a77449"],[.29,"#eed4a7"],[.21,"#9c4b36"],[.14,"#ebd2a4"],[.09,"#427074"]])c.lineWidth=y,c.strokeStyle=v,c.stroke();c.setLineDash([.022,.114]),c.lineWidth=.276,c.strokeStyle="#efddbea8",c.stroke(),c.setLineDash([])}for(let[m,_]of[...vl,...bl]){d(m,_,1.42,"#78422198");for(let b=0;b<38;b++){let y=Ct*h(),v=.7+.52*h();c.fillStyle=u(["#85803994","#b2873ca8","#80593075"]),c.beginPath(),c.ellipse(m+v*q(y),_+v*k(y),.062,.019,y*2,0,Ct),c.fill()}}c.beginPath(),c.arc(41,8.5,4.04,0,Ct),c.fillStyle="#d9aa71",c.fill(),c.lineWidth=.19,c.strokeStyle="#9b6542",c.stroke();for(let m=0;m<1450;m++){let _=Ct*h(),b=3.9*Math.sqrt(h());c.fillStyle=u(["#96562d48","#ffe6aa91","#ac6f4e44"]),c.fillRect(41+q(_)*b,8.5+k(_)*b,.032+h()*.143,.027)}for(let m of[2.97,1.176])c.beginPath(),c.arc(41,8.5,m,0,Ct),c.lineWidth=.063,c.strokeStyle="#fae1a1",c.stroke();let g=new En(l);g.colorSpace=Je,g.anisotropy=4;let x=bn(n,new ln(r,o),new si({map:g,roughness:.99}),(t+e)/2,0,(i+s)/2);return x.rotation.x=-Math.PI/2,x.castShadow=!1,x}var Ir=_t(0,1,0),j0="#f2d49b",fl="#794126",Z0="#edaf53";function Qg(n){let e=new Qe(new Float32Array(180),3),i=new be,s=[];for(let u=0;u<56;u++){let d=u%4===3?u-3:u+1;s.push(u,d,d+4,u,d+4,u+4)}i.setIndex(s),i.setAttribute("position",e.setUsage(Fc));let r=new pe(i,new De({color:j0,side:Ce}));n.add(r),r.frustumCulled=!1;let o=_t(),a=_t(),l=_t(),c=_t(),h=_t();return(u,d,f,p)=>{let g=a.subVectors(d,u);Math.hypot(g.x,g.z)<1e-4?a.set(1,0,0):a.set(g.z,0,-g.x).normalize();for(let x=0;x<=14;x++){let m=x/14;c.lerpVectors(u,d,m).y-=f*4*m*(1-m),o.subVectors(d,u).y-=f*4*(1-2*m),l.crossVectors(a,o).normalize();for(let _=0;_<4;_++)h.copy(c).addScaledVector(_%2?a:l,_<2?p:-p),e.setXYZ(x*4+_,h.x,h.y,h.z)}e.needsUpdate=!0}}function AM(n){let t=G(n);et(t,fl,0,0,0,.026,.31,.026);for(let s of[-.144,-.108,.109,.142])et(t,Z0,0,s,0,.028,.014);Ot(t);let e=t,i=[];for(let s=0;s<6;s++){e=G(e,0,s?.229:.145,0);let r=.021-.0025*s;et(e,s%2?"#ce8744":"#d1974a",0,.114,0,r,.234,r-.0025,8),et(e,"#70381e",0,.216,0,r+.002,.031,r+.002,8),et(e,Z0,0,.213,0,r+.0025,.009,r+.0025,8),Ot(e),i.push(e)}return(s,r,o)=>(t.position.copy(s),t.rotation.set(ft/2-o.pitch,r,0,"YXZ"),i.forEach((a,l)=>{a.rotation.x=(l+1)*(.005+.024*o.bite+.023*o.strike-.016*o.cast)}),e.localToWorld(_t(0,.23,0)))}function EM(n){let t=G(n);et(t,fl,0,.043,0,.023,.314,.023);for(let e of[.097,.189])et(t,fl,0,e,0,.079,.017,.078,11);for(let e=0;e<6;e++)et(t,e%2?j0:"#d1995c",0,.11+.013*e,0,.061,.014,.061,14);return et(t,Z0,0,.202,0,.021,.014),Ot(t)}function CM(n){let t=G(n);return et(t,fl,0,.018,0,.011,.247),K(t,"#bf402b",0,0,0,.054,.091,.054,!0),et(t,"#fff4d2",0,.016,0,.055,.039),et(t,Z0,0,.122,0,.015,.032),Ot(t)}function RM(n){let t=G(n),e=G(n),i=16,s=7,r=(c,h)=>{let u=h/s,d=(c+.5*(h%2))*Ct/i,f=.06+.94*u;return[f*k(d),-u,f*q(d)]};for(let c=0;c<i;c++){for(let d=0;d<s;d++){let f=r(c,d);for(let p of[c,c+(d%2?1:-1)])ht(t,j0,f,r(p,d+1),.006,.006,4)}let h=r(c,s),u=r(c+1,s);ht(t,"#c18a49",h,u,.018,.018,5),ht(t,fl,r(c,0),r(c+1,0),.017,.017,5),c%4===0&&ht(t,"#f4c273",[0,.13,0],h,.012,.012,5),K(e,"#564835",h[0],0,h[2],.052,.036,.052,!0)}Ot(t),Ot(e);let o=t.children[0],a=o.geometry,l=a.attributes.position.clone();for(let c=0;c<l.count;c++){let h=Gt(-l.getY(c),0,1),u=.06+.94*h,f=(.06+.27*h+.79*k(h*ft*.88)**1.4)/u;l.setXYZ(c,l.getX(c)*f,l.getY(c),l.getZ(c)*f)}return a.morphAttributes.position=[l],o.updateMorphTargets(),(c,h)=>{let u=h.flight*h.flight*(3-2*h.flight)*(1-h.haul),d=.133+.539*u*(1-.53*h.strike-.44*h.pull),f=.454-.257*u+.159*h.strike;t.position.copy(c),t.scale.set(d,f,d),e.position.copy(c),e.position.y-=f;let p=1-Gt(h.flight*2,0,1)*(1-Gt(h.haul*2.7,0,1));o.morphTargetInfluences[0]=p;let g=d*(1-.475*p);return e.scale.set(g,.2+g,g),{bridle:c.clone().addScaledVector(Ir,.13*f),depth:f}}}function IM(n){let t=new De({color:15007733,transparent:!0,depthWrite:!1,side:Ce}),e=new pe(new Gi(.93,1,38),t);e.rotation.x=-ft/2,n.add(e);let i=G(n);for(let s=0;s<12;s++)K(i,"#c2f4ed",k(s*2.4),.42+.41*k(s*4),q(s*2.4),.052,.119,.052);return Ot(i),(s,r,o)=>{let a=Gt((r-.355)*7,0,1);if(e.visible=i.visible=a>0&&a<1,!e.visible)return;let l=(o?.49:.04)+.51*a;e.position.copy(s).y+=.034,e.scale.setScalar(l),t.opacity=.78*(1-a),i.position.copy(s),i.scale.set(l,4*a*(1-a)*(o?.39:.22),l)}}function PM(n){let t=G(n),e=new Map,i;return(s,r,o,a,l,c)=>{if(t.visible=r>.7&&r<1,!t.visible)return;let h=c>0;if(!e.has(s)){let d=fo(t,s);d.position.y=-.079,e.set(s,d)}i&&(i.visible=!1),i=e.get(s),i.visible=!0,i.position.x=h?0:-.269,t.position.copy(a);let u=k(21*o);h?(t.position.y-=c*(s==="octopus"?.69:.56),t.rotation.set(.07*u,l+.27*k(o*8),s==="octopus"?0:ft/2,"YXZ")):(t.position.y-=.106,t.rotation.set(.28*u,l+.43*k(o*10),ft/2+.18*u,"YXZ")),t.scale.setScalar((h?.47:.69)*Gt((r-.7)*45,0,1)*Gt((1-r)*34,0,1))}}function $g(n){let t=G(n),e=G(t),i=G(t),s=EM(t),r=CM(t),o=AM(e),a=RM(i),l=Qg(t),c=Qg(t),h=IM(t),u=G(t);et(u,j0,0,0,0,1,1,1,6),Ot(u);let d=PM(t);return t.name="Fishing tackle",(f,p,g,x)=>{if(t.visible=!!p?.spot,!t.visible)return;let m=i.visible=p.tool==="net",_=e.visible=p.tool==="rod";s.visible=!_,r.visible=!m;let b=Ag(p.tool,x,g,p.hooked);f.angle(b);let[y,v]=vn[p.spot].point,M=f.root.getWorldPosition(_t()),w=Math.atan2(y-M.x,v-M.z),A=_t(k(w),0,q(w)),T=_?A.clone().multiplyScalar(q(b.pitch)).addScaledVector(Ir,k(b.pitch)):Ir,S=f.grip("right",T,_?.026:m?.013:.008),C=f.grip("left",Ir,_?.009:.023);s.position.copy(C),u.position.copy(_?C:S);let R=m?.012:.007;u.scale.set(R,.185,R);let F=C.clone().addScaledVector(Ir,_?-.091:.146),D=_?S.clone().addScaledVector(T,.166):S.clone().addScaledVector(Ir,.09);l(F,D,.056+.105*b.ready,_?.006:.009);let U=_?o(S,w,b):S.clone().addScaledVector(Ir,-.083),N=_t(y,0,v).addScaledVector(A,_?.62:m?.113:.03);N.x+=.055*k(g*1.23),N.z+=.059*q(g),N.y=nl(N.x,N.z,g),h(N,x,m);let Q=_?F.clone():U.clone();Q.addScaledVector(A,.103).y-=m?.084:.154;let V=N.clone();V.y+=m?.178-.145*b.strike:.036-.165*b.bite;let st=b.flight,lt=Q.clone().lerp(V,st);lt.y+=4*st*(1-st)*(_?.97:m?.615:.57),lt.lerp(Q,b.haul),lt.y+=b.pull*(m?.462:.36);let ot=m?a(lt,b):null,yt=ot?.bridle??lt.clone().addScaledVector(Ir,.14);d(vn[p.spot].catch,p.hooked?x:0,g,lt,w,ot?.depth??0),r.position.copy(lt);let St=.018+.14*k(st*ft)+(_?.093:.014)*b.ready;c(U,yt,St,m?.013:.006)}}function dd(n,t){let e=G(n);K(e,t,0,0,0,.061,.086,.183,!0),K(e,"#ffe8ad",0,-.028,.024,.058,.066,.146);for(let i of[-1,1])K(e,"#253541",i*.048,.02,.09,.012),K(e,t,0,.037*i,-.184,.029,.04,.074).rotation.x=.68*i;return Ot(e)}function LM(n,t){let e=[];for(let[r,o]of Object.entries(vn)){let[a,l]=o.point,c=G(n,a,0,l);t(r,c,{name:o.name,verb:"Fish",landing:o.landing,examine:ke[o.catch].name+" water. Watch for the gull."},["fish"]);let h=new De({color:12515565}),u=[0,1].map(()=>{let p=new pe(new Ac(.68,.016,5,48),h);return p.rotation.x=-ft/2,c.add(p),p}),d=new pe(new Qr(.72,26),new De({visible:!1}));d.rotation.x=-ft/2,c.add(d);let f=["#3a90a8","#ec9357","#84c7be"].map(p=>dd(c,p));e.push((p,g)=>{c.position.y=nl(a,l,p)+.055,h.color.set(g===r?16771236:11725795),u.forEach((x,m)=>{let _=(.46*p+.5*m)%1;x.scale.setScalar(.42+_*.78),x.position.y=.046*(1-_)}),f.forEach((x,m)=>{let _=p*1.9+m*2.08;x.position.set(.42*k(_),.26*Math.max(0,k(_*1.5))-.059,-.39*q(_)),x.rotation.set(-.65*q(_*1.5),ft/2-_,0,"YXZ")})})}let i=G(n);K(i,"#fff4d8",0,0,0,.084,.089,.21,!0),K(i,"#fffeef",0,.067,.154,.073,.071,.088,!0),ht(i,"#e5952f",[0,.064,.228],[0,.05,.299],.03,.004),Ot(i);let s=[-1,1].map(r=>{let o=G(i);return ht(o,"#efe9d5",[0,0,0],[r*.22,.08,0],.076,.045),ht(o,"#45424a",[r*.22,.08,0],[r*.46,.02,-.108],.05,.001),Ot(o)});return(r,o)=>{let a=Bc(o),[l,c]=vn[a].point;e.forEach(f=>f(r,a));let[h,u]=vn[a].landing,d=Math.hypot(l-h,c-u);i.position.set(l+.88*(l-h)/d+.64*k(r*1.7),1.79+.16*k(r*2.5),c+.88*(c-u)/d+.64*q(r*1.7)),i.rotation.y=ft/2+r*1.7,s.forEach((f,p)=>f.rotation.z=(p?1:-1)*(.3+.56*k(8*r)))}}function DM(n,t,e,i){let o=G(n,-2.94,0,-1.07);et(o,"#87634f",0,.19,0,.395,.38,.47,14);for(let a=0;a<12;a++){let l=a*Ct/12;H(o,a%2?"#b48663":"#c29879",k(l)*.421,.201,q(l)*.421,.207,.254,.073).rotation.y=l}et(o,"#543b32",0,.104,0,.463,.038,.463,12),et(o,"#502e21",0,.383,0,.415,.035);for(let a=0;a<16;a++){let l=Ct*a/16;H(o,["#c87e54","#aa5534","#dc9263"][a%3],k(l)*.443,.409,q(l)*.443,.167,.125,.109).rotation.y=l,K(o,a%2?"#b44220":"#f18d22",k(l)*.246,.411,q(l)*.246,.1,.073,.1)}for(let a=-3;a<=3;a++)H(o,"#3e3030",a*.101,.52,0,.022,.024,.99-Math.abs(a)*.067);for(let a of[-1,1])H(o,"#58433b",0,.506,a*.307,.786,.035,.031);Ot(o),ls(o,0,.017,0,1.7),i.flame(G(o,0,.397,0),.453,.502,2.73,4),t("hearth",o,{name:"Quayside grill",verb:"Cook at",landing:[-2.04,-.94],examine:"Still hot. By long custom, the last cook cleans it."},["cook"]),e.push([-2.94,-1.07,.53])}function kM(n,t){let e=G(n,-1.83,0,3.44);et(e,"#b84f31",0,.081,0,.128,.142,.23),et(e,"#ffd487",0,.16,0,.235,.033),et(e,"#77351d",0,.18,0,.198,.01),Ot(e);let i=dd(e,"#70a7b2");i.position.y=.218,i.rotation.y=.88,t("bowl",e,{name:"The cat\u2019s bowl",verb:"Feed at",landing:[-1.25,3.33],examine:"An old soup bowl. Someone\u2019s scratched a fish into the bottom."},["feed"]);let s=G(n,-3.21,0,3.97);for(let o=0;o<3;o++)ht(s,"#7d4a2c",[k(o*2.1)*.213,0,q(o*2.1)*.213],[k(o*2.1)*.149,.427,q(o*2.1)*.149],.037);et(s,"#b7773d",0,.441,0,.274,.074),Ot(s);let r=G(n,-2.62,0,2.917);K(r,"#b76132",0,.17,0,.187,.199,.187,!0),et(r,"#f4bb76",0,.337,0,.111,.049,.136),et(r,"#986034",0,.365,0,.121,.01);for(let o=0;o<6;o++)et(r,"#ffce54",k(4*o)*.053,.381+o*.004,q(4*o)*.071,.033,.011);return Ot(r),o=>{i.visible=["jar","hired"].includes(o.breakfast),s.visible=o.breakfast==="hired",r.visible=o.breakfast==="jar"}}function UM(n){let t=_t(0,1,0);function e(l,c,h){let u=h.clone().sub(c);l.position.copy(c),l.scale.y=u.length(),l.quaternion.setFromUnitVectors(t,u.normalize())}let i=$g(n),s=G(n);et(s,"#794122",0,.5,0,.014,1),Ot(s);let r=dd(n,"#ee9859"),o=fo(n,"chop"),a=G(n);ht(a,"#93562c",[0,0,-.225],[0,0,.225],.01);for(let l=-1;l<=1;l++)K(a,"#d45c3d",0,0,.114*l,.073,.059,.054,!0),et(a,"#f7a163",0,.036,.114*l,.054,.027,.061,9);return Ot(a),(l,c,h,u)=>{if(i(l,c,h,u),s.visible=!!c?.dish,a.visible=c?.dish==="skewer",o.visible=c?.dish==="chop",r.visible=s.visible&&!a.visible&&!o.visible,!s.visible)return;let d=Math.max(0,1-6*Math.min(1-u,u))**2;l.reachForward(.66+.24*d+.032*k(h*4));let f=_t(-2.94,.667+d*.164,-1.07),p=l.sockets.rightHand.getWorldPosition(_t());e(s,p,f);let g=o.visible?o:a.visible?a:r;g.position.copy(f),g.rotation.set(h*2,ft/2,.14)}}function Kg(n,t,e,i,s){let r=LM(n,t),o=UM(n);DM(n,t,i,s);let a=kM(n,t),l=h1(n,t);for(let u of["fruit","fish"])e.get(u).verbs.unshift("trade");e.get("counter").verbs.push("trade");let c=e.get("cat"),h=c.examine;return{fed:!1,sync(u){a(u),l(u),this.fed=["jar","hired"].includes(u.breakfast),c.examine=this.fed?"He checks the bowl for a second sardine. Then he checks again.":h},update(u,d,f,p,g){r(u,d.tick),o(f,p,u,g)}}}var Ki="#efd6ad",In="#cf9852",J0="#b33421",vi="#ffd071",bi="#713e2c",Pr="#256461",[Ga,wo]=ti,Ws=n=>n*n*(3-2*n);function NM(n,t,e){let i=G(n,Ga,0,wo);for(let r of[-1.8,1.8]){t.push([r+Ga,wo,.59]);for(let[o,a,l,c]of[[.12,.82,.24,In],[.31,.69,.15,Ki],[.48,.56,.2,Pr],[2.72,.55,.13,Pr],[2.84,.68,.13,Ki],[2.94,.79,.09,In]])H(i,c,r,o,0,a,l,a);et(i,Ki,r,1.6,0,.286,2.17,.238,12);for(let o=0;o<12;o++){let a=o*ft/6;ht(i,"#ffeac6",[r+.267*q(a),.57,.267*k(a)],[r+.226*q(a),2.66,.226*k(a)],.03,.024)}for(let o of[.59,.66,2.56,2.65])et(i,In,r,o,0,o<1?.3:.265,.055)}for(let r=-6;r<=6;r++){let o=r===0,a=(f,p,g)=>{let x=(r+f*.5)*.156,m=1.99+p*(o?.315:.2105);return[m*k(x),1.78+m*q(x),g*(o?.34:.27)]},l=f=>[a(-1,-1,f),a(1,-1,f),a(1,1,f),a(-1,1,f)],c=l(1),h=l(-1),u=[],d=(f,p,g,x)=>u.push(f,p,g,f,g,x);d(...c),d(...h.slice().reverse());for(let f=0;f<4;f++){if(!o&&(f===1&&r<6||f===3&&r>-6))continue;let p=(f+1)%4;d(c[p],c[f],h[f],h[p])}$t(i,o?In:r%2?"#e5be91":Ki,u)}H(i,bi,0,3.04,0,4,.116,.27),H(i,Pr,0,3.14,0,4.12,.098,.33),H(i,vi,0,3.16,.17,4.1,.025,.022),K(i,Pr,0,3.78,.36,.226,.226,.047,!0);for(let r of[-1,1])for(let o=0;o<3;o++)K(i,vi,r*(.19+o*.069),3.77+o*.063,.39,.129,.037,.026).rotation.z=r*.38;H(i,vi,0,3.78,.417,.145,.145,.026).rotation.z=ft/4;for(let r=-5;r<=5;r++){if(!r)continue;let o=r*.156;H(i,In,1.996*k(o),1.78+1.996*q(o),.275,.061,.061,.024).rotation.z=ft/4-o}Ot(i);let s=[];for(let r=0;r<4;r++){let o=(r-1.5)*.685,a=G(i,o,3.04,.09);et(a,bi,0,-.163,0,.019,.33),K(a,vi,0,-.28,0,.066),tn(a,"#c77626",[[-.66,.207],[-.595,.174],[-.56,.145],[-.37,.114],[-.326,.064]],16);for(let h of[-.64,-.6,-.389])et(a,vi,0,h,0,h<-.62?.22:h<-.5?.185:.126,.027);et(a,bi,0,-.665,0,.182,.02),K(a,In,0,-.703,0,.056),Ot(a);let l=G(a);et(l,J0,0,-.871,0,.018,.335),et(l,J0,0,-1.05,0,.057,.142,.028),K(l,vi,0,-.97,0,.049),Ot(l);let c=G(i,o,2.52,.09);for(let h of[-.03,.033])et(c,Pr,0,h,0,.17,.066);H(c,vi,0,0,.175,.076,.076,.02).rotation.z=ft/4,Ot(c),s.push({pendulum:a,wrap:c,cord:l})}return e("arch",i,{name:"Bell arch",examine:"Four bronze bells. Each cord runs through the eyes of the bells beside it.",verb:"Check",landing:xs(.88,1.39),lines:["A salt-stiff cord hangs from each bell. Someone has tied a red tassel to the end."]},["inspect"],{bounds:new ii().setFromObject(i)}),s}function FM(n,t,e,i){let s=G(n,Ga-.32,0,wo-2.42);t.push([...xs(-.32,-2.42),.87,.6]);for(let[r,o,a,l]of[[.1,1.5,.2,In],[.58,1.19,.78,Pr],[1,1.38,.11,In],[1.1,1.48,.12,Ki]])H(s,l,0,r,0,o,a,.61);H(s,vi,0,.58,.32,.26,.26,.02).rotation.z=ft/4,et(s,Ki,0,1.35,0,.21,.375,.26),K(s,Ki,0,1.64,0,.221,.261,.209,!0),K(s,In,0,1.815,0,.36,.095,.28,!0),K(s,vi,0,1.91,0,.19,.12,.18),K(s,In,0,1.609,.209,.041,.07,.043);for(let r of[-1,1]){K(s,Ki,.203*r,1.622,0,.041,.066,.045);for(let o=0;o<3;o++)K(s,vi,r*(.29+o*.044),1.92+.064*o,0,.038,.133,.058).rotation.z=-r*.76;K(s,In,r*.077,1.694,.194,.07,.015,.015);for(let o=0;o<4;o++)K(s,"#d2a371",r*(.04+o*.05),1.762-o*o*.014,.164-o*.021,.051,.064,.061);for(let o=0;o<4;o++)H(s,In,r*(.265+o*.084),.584,.322,.045,.071,.024).rotation.z=.785}for(let r=0;r<7;r++)et(s,vi,.33*q(r*1.83),1.165,.14+.086*k(r),.044,.014);for(let r of[-1,1])K(s,Ki,r*.247,1.94,0,.055,.18,.064).rotation.z=-r*.62,K(s,bi,r*.077,1.65,.19,.024,.018,.016),K(s,J0,r*.52,1.22,.09,.163,.086,.147);Ot(s);for(let r of[-1,1])i.flame(G(s,r*.52,1.29,.09),.226,.155,1.14,2.92,!0);e("hermes",s,{name:"Hermes of the market",examine:"Two oil lamps burn at the feet of a small, winged god.",verb:"Read",lines:["Ask in a whisper. Cover your ears. Beyond the arch the first voice you hear is mine."]},["inspect"],{landing:xs(-1.49,-1.92)})}function OM(n,t,e){let i=G(n,ki[0],0,ki[1],ft);t.push([...ki,1.63,.54]),H(i,bi,0,.51,0,2.62,1,.52);for(let r=-6;r<=6;r++)H(i,r%2?"#9f5935":"#b16a37",r*.2,.51,.26,.185,.97,.046);H(i,In,0,1.04,0,2.82,.099,.644);for(let r of[-1.24,1.24]){et(i,bi,r,1.22,0,.061,2.44),H(i,bi,r,2.578,-.294,.085,.092,1.81).rotation.x=.254,ht(i,bi,[r,1.94,0],[r,2.72,-.96],.042),ht(i,bi,[r,1.99,0],[r*.69,2.39,0],.038),K(i,vi,r,2.365,.056,.039);for(let o of[.16,.84,2.27])et(i,In,r,o,0,.081,.08)}H(i,bi,0,2.402,0,2.89,.102,.1);for(let r of[-1.14,.53])H(i,bi,0,2.57-(r+.294)*.26,r,2.96,.066,.074);let s=G(i);for(let r=-6;r<=6;r++){let o=r%2?Pr:Ki;H(i,o,r*.234,2.68,-.294,.234,.07,1.87).rotation.x=.254;let a=(l,c)=>[(r+l/6-.5)*.234,2.479-c*(.257+.087*k(l*ft/6)),.62+.022*c];for(let l=0;l<6;l++)for(let[c,h,u]of[[0,.91,o],[.91,.958,In],[.958,1,o]]){let d=a(l,c),f=a(l+1,c),p=a(l,h),g=a(l+1,h);$t(s,u,[d,f,p,p,f,g])}}cs(s,2.479,1.2);for(let r of[-.978,-.636,.574,.958]){let o=G(i,r,1.1,.04);tn(o,r<0?J0:Pr,[[0,.078],[.18,.137],[.24,.06],[.31,.061]]),et(o,vi,0,.31,0,.076,.032),et(o,Ki,0,.165,0,.136,.027),et(o,"#592324",0,.327,0,.057,.01);for(let a of[-1,1])ht(o,In,[a*.069,.298,0],[a*.135,.178,0],.016)}for(let r=0;r<14;r++)K(i,r%2?"#683858":"#953752",-.284+.113*q(r*4),1.141+.057*k(r),.098+.095*k(r*3),.055);Ot(i),e("counter",i,{name:"Wine bar",examine:"A notice on the counter reads \u2018Lease to let. See Damaris.\u2019",verb:"Inspect",landing:Ui(.08,-.92),lines:["Two cups on the counter. One\u2019s still warm."]},["inspect"])}function t2(n,t,e,i,s){let r=NM(n,t,e);FM(n,t,e,s),OM(n,t,e);let o=Gs(n,{expression:4,build:0,style:0,outfit:1,hair:1,cloth:5,beard:0});o.root.scale.setScalar(.61),o.sockets.head.scale.setScalar(1.29),o.root.position.set(Ga+3.01,0,wo+1.78),o.root.rotation.y=-1.54;let a=G(n,Ga+2.51,.85,wo+1.77);et(a,In,0,0,0,.113,.161,.25);for(let g=0;g<12;g++)K(a,"#90334d",.148*q(g*2),.099+g*.005,.15*k(g*2),.073);Ot(a);let l=G(a);for(let g of[-.107,.107])for(let x of[-1,1])ht(l,bi,[g,-.85,x*.17],[g,-.055,-x*.119],.031);et(l,bi,0,-.036,0,.226,.063),Ot(l);let c=G(a);for(let g of[-.036,.047])K(c,"#743557",g,0,0,.055,.069,.055,!0);Ot(c);let h=g=>i.get(g);function u(g,x,m,_){let b=h(g);b.x=x,b.z=m,b.yaw=_,b.point=[x,m],b.root.position.set(x,0,m),b.root.rotation.y=_}function d(g,x=!1){for(let v of[h("Nikos"),h("Ione"),o])v.face.reset();let m=["sale","signed"].includes(g.stage),_=g.stage==="lease",b=Sn[g.stage];h("arch").verb=["ready","bells"].includes(g.stage)?"Tend":"Check",h("Bion").role=b?.role??"Quay porter",h("Bion").landing=m?Ui(-.77,-.94):null,h("Damaris").landing=b?null:Ui(.08,-.92),u("Damaris",...b?[-2.43,-3.99,-1.27]:[...Ui(.04,.81),ft]),h("Doros").root.visible=!0,h("Nikos").glance=0,h("Nikos").directed=!1,u("Bion",...m?[...Ui(-.75,.75),ft]:b?[-3.68,-3.94,1.25]:g.stage!=="offer"&&x?[...xs(2.38,-.34),-.74]:[1.58,-2.74,-.37]),u("Nikos",..._?[...Ui(1.28,-.95),-2]:b?[-5.013,-4.719,.9]:["public","figs"].includes(g.stage)?[...xs(-.21,1.18),1.2]:[...xs(-.15,-1.39),ft]);let y=["public","figs"].includes(g.stage);u("Ione",...y?[...xs(2.17,1.78),1.57]:[15.46,7.11,-2.479]),a.visible=o.root.visible=y,h("counter").examine=m?"The notice about the lease is gone. Someone has put out two clean cups.":"A faded price list is nailed to the counter.",h("Damaris").role=b?"Former landlady":"Landlady",h("counter").verb=_?"Witness lease at":m?"Visit":"Inspect",h("counter").landing=m?Ui(-.77,-.94):Ui(.08,-.92)}function f(g,x,m=!0){let _=h("Nikos"),b=_.root.position;_.directed=!0,h("Doros").root.visible=!1;let y=Gt((g-1.15)/2.44,0,1),v=Gt((g-.28)/.83,0,1),M=wo-1.39+2.57*Ws(y);_.root.rotation.y=ft*(1-Ws(v))+1.2*Ws(Gt((g-3.49)/.83,0,1)),_.animate(g,x,Math.abs(M-b.z)),b.z=M,_.point[1]=M,_.coverEars(Ws(Gt(g/.8,0,1))*(1-Ws(Gt((g-3.5)/.62,0,1))));let w=h("Ione");if(w.root.visible=a.visible=o.root.visible=!0,w.root.position.set(Ga+2.17,0,wo+1.78),w.point=xs(2.17,1.78),w.root.rotation.y=1.57,o.animate(g,x,0),m){let S=(C,R)=>Ws(Gt((g-C)/.28,0,1))*Ws(Gt((R-g)/.32,0,1));_.face.react("wary",S(.08,4.48)),o.face.react("down",S(1.35,3.86)),w.face.react("startled",S(2.4,4.48))}let A=Ws(Gt((g-1.6)/.85,0,1)),T=Ws(Gt((g-3.1)/1.15,0,1));o.reachForward(1-A*.74+T*.42),w.reachForward(.15+T*.72),c.position.set(.26*(1-A)+.09*T,.17+.094*T-.154*(1-A),.072),w.sockets.head.rotation.x=.25,o.sockets.head.rotation.x=-.19}function p(g,x,m){r.forEach(({pendulum:_,wrap:b,cord:y},v)=>{let M=!!(m&1<<v);b.visible=!M,_.rotation.z=M?.19*k(g*4.7+v*2):0,y.visible=M})}return{arrange:d,procession:f,animate:p,bells:r}}var pd={Phaon:{role:"Wine porter",examine:"There\u2019s a dark ring on his shoulder where the wine jar sits.",opening:"If Damaris asks, I went straight there.",replies:[["Straight where?","Fountain. She wants a jug of water. The two men finishing off her best red have decided to stay for dinner."],["Which way out of town?","East past the training yard. At the vines go left for the stone bridge or right for the wooden one. Either way, you\u2019ll be soaking your feet in the river by noon."]]},Cleo:{role:"Potter",examine:"A single blue fingernail has escaped the clay.",opening:"Will you look at the mouth on that one?",replies:[["The man at the gate?","The jar. Though now you mention it, he\u2019s got the same little chip."],["What are they for?","Ashes. Following a particularly good harvest you can sell twice as many for wine, if you keep your mouth shut."]]},Simo:{role:"Wrestling tutor",examine:"One ear has been folded over for some years.",opening:"Take those sandals off if you\u2019re going on the sand.",replies:[["Can anyone wrestle here?","Anyone. Even the magistrate\u2019s allowed a go. He likes to be called the Lion of Corinth. He likes it less when you pick him up."],["Where do I find a real fight?","Across the river, if you believe the stories. Or put your sandals back on and step onto my sand."]]},Lydos:{role:"Shipwright",examine:"A thin curl of pine hangs from his beard.",opening:"How tall are you? Stand still a moment.",replies:[["What for?","I need to know if a man can stand up under the deck. That\u2019s good. How long could you keep your head like that?"],["Where\u2019s the timber from?","The grove east of here. They float the best trunks down the river. We get the ones that swim back."]]},Thessa:{role:"Vine dresser",examine:"Her fingers are stained purple right up to the second knuckle.",opening:"You\u2019re a bit early. Another week and they\u2019ll be sweet.",replies:[["The grapes?","My sons. I\u2019ve sent them to their grandmother\u2019s. She\u2019s got a stick."],["Where\u2019s the mill?","Through the wheat, south of the city. Mind the sails. The miller ducks in his own kitchen out of habit."]]},Melas:{role:"Bridge keeper",examine:"His sandals are still wet from the river.",opening:"Did you come down from the old sanctuary?",replies:[["Why do you ask?","There\u2019s a stone up there with my name on it. My wife put it up after the war. We both feel it\u2019d be tempting fate to take it down."],["How do I get there?","Cross the stone bridge and take the left fork. You\u2019ll see the pillars up among the pines."]]},Tima:{role:"Miller\u2019s daughter",examine:"She leaves a white handprint on everything she touches.",opening:"If you see a black hen with a white tail, she\u2019s mine.",replies:[["Does she come when you call?","No. But she comes when you sit down to eat."],["How far\u2019s the sea?","Keep the mill behind you and follow the road through the olives. You\u2019ll smell the sea before you get there."]]},Thaleia:{role:"Fishmonger",examine:"She can gut a mullet without breaking eye contact. You look away first.",opening:"Give him a moment. I need those scales.",replies:[["What does the cat weigh?","If you go by what he tells them at the fruit stall, he\u2019s wasting away. Eight pounds of skin and bone."],["Is he yours?","My father\u2019s. Dad died last winter. I carried on giving the cat the first sardine off the boat. Took me a month to get the whistle right."],["What can I get for one obol?","A sandworm. Five for a sardine. Or sit down at the pier with a bit of line and see which of us gets the better deal."]]},Damaris:{role:"Landlady",examine:"Her traveling bag is tucked under the counter. The good cups are already packed.",opening:"Mind your feet. That bag\u2019s going to Rhodes.",replies:[["Are you going with it?","Depends how long my son takes to write back. I told him I\u2019d be staying a week. Let him get used to that first."]]},Doros:{role:"Clerk of weights",examine:"Twelve little scratches on his tablet. A thirteenth, very faint, that he\u2019s rubbed out.",opening:"I count fish for the city. She keeps selling them before I finish.",replies:[["Does the cat count?","Only up to three, if the business with the baskets is anything to go by."],["Have you tried counting the money?","I suggested that in spring. They sent a man to count me."]]},Nikos:{role:"Boatman",examine:"Salt has worked its way into every seam. So has the smell of oranges.",opening:"Take the skiff out if you like. Bring back at least as much boat as you borrowed.",replies:[["Why the oranges?","My wife peels one here every morning. Says the smell gets rid of the fish. I tell her it works. I like the company."],["What\u2019s it called?","The Other Woman. My wife named her. Put it on the bill of sale and made me sign twice."]]},Lysias:{role:"Revenue officer",examine:"His good sandals are already pointing towards home.",opening:"The tax office is closed for a religious holiday.",replies:[["Which god?","Whichever one lets us go home early."],["I\u2019ve come to pay.","A short holiday. Possibly over. What have you got?"],["I\u2019m due a refund.","A period of mourning has just begun."]]},Ione:{role:"Fruit seller",examine:"Purple thumbs. A single grape tucked behind one ear.",opening:"A satyr ate half the grapes. He left a very nice review.",replies:[["What did he say?","\u2018A fine, dry finish.\u2019 That was the wicker basket."],["The grape behind your ear\u2026","For my little girl. We play a game where she finds it and I have to be surprised. She\u2019s fourteen now. We still play."]]},Myrto:{role:"Keeper of the spring",examine:"There\u2019s a dry patch on the rim of the fountain exactly the shape of her elbow.",opening:"One obol for a wish. Two if you want her to keep it to herself.",replies:[["Which way to Hermes?","Follow the blue banners north. You\u2019ll hear the bells before you see the god."],["Who\u2019s listening?","The spring has a nymph. The dolphin\u2019s just the mouthpiece. Watch his little face when someone asks for a bigger one."],["What do people wish for?","In the morning, money. In the evening, someone to come home. By dark they\u2019re usually willing to swap."]]},Bion:{role:"Quay porter",examine:"He\u2019s worn a path in the stone between two places he\u2019d rather not be.",opening:"Give me a moment, will you?",replies:[["Where\u2019s the wine bar?","At the far end of the market. Green awning, just past the fruit stall."]]},Kore:{role:"Net mender",examine:"A knot in each end of her belt, in case she forgets. She\u2019s forgotten what.",opening:"My brother\u2019s been fishing for three days. So far he\u2019s caught a sandal.",replies:[["Just the one?","He\u2019s gone back for its mate. Says he knows where the shoal is."],["Was it any good?","Beautiful leather. Little wings at the heel. I told him to put it back before somebody comes looking."]]},cat:{name:"Harbor cat",role:"On the scales",examine:"A trace of blue on the left ear. A sardine in remarkably poor health.",opening:"The cat has declined to comment.",replies:[["Fish?","The cat sets down the sardine, very deliberately, on your foot."],["Who painted your ear?","He rubs his cheek against your shin. You now have a little blue mark, too."]]}},md={banner:{name:"Winged standard",examine:"Gold wings on blue linen. A line of them runs from the fountain to the shrine of Hermes."},column:{name:"Customs colonnade",examine:"A row of little cuts marks the height of the official\u2019s children."},temple:{name:"Court of Hermes",examine:"Coins are wedged between the paving stones. A bent spoon lies beside them."},cypress:{name:"Cypress",examine:"The branches smell of resin and hot dust."},barrel:{name:"Wine cask",examine:"The bung has a dozen little holes. Someone\u2019s been sampling it with a reed."},fountain:{name:"Dolphin fountain",verb:"Listen to",reach:1.96,solid:!0,examine:"The bronze is green except for the nose, polished bright by a thousand hopeful thumbs.",lines:["Beneath the splash of water, a woman whispers, \u201CI said a little bigger.\u201D","You hear a coin hit the bottom. A moment later, someone down there says, \u201COw.\u201D","For a moment the water falls upwards. Myrto carries on picking at her thumbnail."]},fish:{name:"Fish stall",verb:"Inspect",landing:[-2.16,.54],examine:"The price of sardines has been scratched out so often you can see daylight through the board.",lines:["One little tray under the counter is marked \u2018Losses\u2019. It\u2019s lined with a folded blanket."]},fruit:{name:"Fruit stall",verb:"Inspect",landing:[16.71,7.03],examine:"Figs at the front, suspiciously round apples at the back.",lines:["A notice reads \u2018No credit. No exceptions.\u2019 Below it, in a child\u2019s hand, \u2018Mum owes me two figs.\u2019"]},tree:{name:"Olive tree",examine:"Cloth strips tied to a low branch. Someone\u2019s written the name of a ship on each one."},house:{name:"Harbor house",examine:"Through an open shutter you hear a couple arguing in whispers. They stop when you do."},pot:{name:"Amphora",examine:"There\u2019s a hairline crack in the clay. Someone has mended it with the pitch they use on boats."},flowers:{name:"Bougainvillea",examine:"All that trouble to grow a flower the size of a fingernail. The pink bits are leaves."},crate:{name:"Cargo crate",examine:"\u2018This way up\u2019 is stamped on three different sides."},mosaic:{name:"Dolphin mosaic",examine:"Two dolphins chasing each other round the market. Neither has gained an inch since the founding of the city."},boat:{name:"Nikos\u2019s skiff",verb:"Board",examine:"The name on the stern has been painted over twice. You can still make out \u2018The Other Woman\u2019."}};var To="#ebc899",BM="#b73d29",Q0="#ca603b",Xs="#fff0c6",qs="#70402b",Ys="#bd7b44",$0="#975731",n2="#45281f",yd="#2e3b40",Wa="#e4a039";var zn=Ue(16);function Lr(n){return n[Math.floor(zn()*n.length)]}function gd(n,t,e,i,s){let r=G(n,t,e,i,zn()*Ct);r.scale.setScalar(s),tn(r,Lr([Q0,"#dd8145","#d89353"]),[[0,.48],[.16,.53],[1.3,1],[1.69,.98],[2.01,.51],[2.31,.5]],13);for(let[o,a,l]of[[.19,.59,.12],[1.4,1.014,.19],[1.65,1,.052],[1.98,.62,.08],[2.32,.61,.137]])et(r,yd,0,o,0,a,l,a,13);for(let o=0;o<13;o++){let a=G(r,0,1.4,0,o*Ct/13);H(a,"#edb96f",0,0,1.004,.091,.091,.018).rotation.z=ft/4}et(r,n2,0,2.391,0,.48,.01);for(let o of[-1,1])we(r,Q0,[[.46*o,2.2,0],[.89*o,2.19,0],[1.08*o,1.99,0],[.938*o,1.63,0]],.095)}function xd(n,t,e,i,s=.86){let r=G(n,t,e,i,(zn()-.5)*.32);H(r,qs,0,s/2,0,s,s,s);for(let o=0;o<5;o++)H(r,Ys,(o-2)*s/5,s,0,s*.19,.026,s);for(let o=0;o<4;o++){let a=G(r,0,s/2,0,o*ft/2);for(let l=0;l<5;l++)H(a,l%2?$0:"#a56a37",(l-2)*s/5,0,.505*s,s*.19,s,.023);for(let l of[-1,1])H(a,Ys,l*.448*s,0,.528*s,.084*s,s,.05),H(a,Ys,0,.448*s*l,.53*s,.84*s,.104*s,.05);for(let l of[-1,1])for(let c of[-1,1])K(a,"#533a29",l*.448*s,c*.399*s,.528*s+.026,.025);H(a,Ys,0,0,.547*s,.09*s,s*1.08,.048).rotation.z=.78}}function e2(n,t){H(n,qs,0,.418,0,2.92,.78,1.36);for(let e=0;e<17;e++)H(n,e%2?Ys:"#b16b39",1.36-.17*e,.43,.687,.158,.78,.036);for(let e of[-1,1])H(n,Ys,0,.885,.667*e,3.01,.156,.056);og(n,t?"#cc8235":BM);for(let e of[-1,1]){H(n,qs,1.29*e,.436,.733,.108,.83,.083);for(let i of[.156,.725])K(n,Wa,1.29*e,i,.789,.027)}for(let e=-1;e<=1;e++){let i=G(n,e*.918,.875,0);i.rotation.x=.24,H(i,qs,0,0,0,.895,.092,1.272);for(let s of[-1,1])H(i,Ys,s*.427,.023,0,.061,.19,1.29);if(t){let s=[["#b2bc50","#869b30","#a4b232"],["#d95527","#ee9633","#de7626"],["#733864","#943d67","#562e55"]][e+1];for(let r=0;r<39;r++){let o=r>=24,a=o?(r-24)%3:r%4,l=Math.floor(o?(r-24)/3:r/4),c=Lr(s),h=(a-(o?1:1.5))*.193+(zn()-.5)*.012,u=zn()*Ct,d=(l-(o?2:2.5))*.19+(zn()-.5)*.012,f=G(i,h,o?.272:.136,d,u);if(f.rotation.z=.18*k(u*4),K(f,c,0,0,0,.097,.094,.096,!0),!!o&&(ht(f,qs,[0,.078,0],[.009,.119,.003],.008,.006,5),r%3!==1)){let p=[.004,.103,0],g=[.098,.138,.012];$t(f,"#536729",[p,[.047,.13,-.022],g,g,[.053,.106,.028],p])}}}else for(let s=0;s<4;s++){let r=fo(i,e===0?"mullet":"fish");r.position.set(0,.046,.392-.271*s),r.rotation.y=ft+.14*(zn()-.5),r.scale.set(1.14,1,.91)}}}function zM(n,t,e,i,s,r){rg(n,t,e,i,s,r);let o=["#a84930","#486c6a","#bd7841","#994c37"][s%4];H(n,Lr(["#f5d49f","#f3dcb8","#e9be92","#efca9d"]),0,e/2,0,t,e,i),H(n,o,0,.57,0,t+.048,1.14,i+.047);for(let c of[.17,1.11,1.24,e-.1])H(n,c===.17?To:c===1.24?o:Xs,0,c,0,t+.145,c===.17?.34:.089,i+.145);for(let c of[-1,1])for(let h=0;h<Math.floor(e/.482);h++)H(n,h%2?Xs:To,c*(t/2-.154),.24+h*.482,i*.5,.39,.468,.23);let a=-Math.min(t*.195,t/2-1.36),l=G(n,a,0,i/2);H(l,n2,0,1.5,.026,1.95,2.95,.089);for(let c=-4;c<=4;c++)H(l,c%2?$0:"#91502e",c*.202,1.59,.093,.192,2.71,.055);for(let c of[-1,1]){H(l,Xs,c*.999,1.62,.147,.254,2.94,.33),H(l,qs,0,1.64+.822*c,.133,1.78,.123,.055);for(let h of[-1,1]){let u=G(l,c*.759,1.64+h*.822,.167);H(u,"#473a30",0,0,0,.314,.149,.023);for(let d of[-1,1])K(u,"#c69b5c",d*.091,0,.012,.028)}H(l,"#64402a",c*.197,1.533,.145,.136,.231,.053),K(l,Wa,c*.197,1.552,.162,.082)}H(l,Xs,0,3.06,.142,2.429,.32,.42);for(let c=0;c<3;c++)H(l,c%2?To:Xs,0,.085+.17*c,.517-c*.166,3.19-c*.22,.17,1.141-.33*c);if(s===0){ht(l,qs,[1.18,2.84,.09],[1.18,2.84,1.15],.049),we(l,Wa,[[1.18,2.84,1.1],[1.18,2.14,1.1],[1.18,2.14,.34],[1.18,2.84,.34]],.028);for(let c of[-1,1]){let h=.722+.38*c;for(let u of[-1,1])ht(l,Wa,[1.18,2.13,h],[1.18,1.772,h+u*.138],.014);et(l,Wa,1.18,1.761,h,.105,.05,.176)}}for(let c of[-1,1]){let h=i*.22;$t(n,To,[[t/2*c,e,-i/2],[t/2*c,e,i/2],[t/2*c,e+h,0]]);let u=Math.atan2(h,i/2),d=i*.59,f=G(n,0,e+h-d*.5*k(u),d*.5*q(u)*c);f.rotation.x=u*c,H(f,"#923f29",0,0,.014*c,t+.53,.166,d-.056);let p=Math.floor((t+.53)/.348);for(let g=0;g<=p;g++)et(f,Lr([Q0,"#db7444","#ce5833"]),-t/2-.26+g*(t+.52)/p,.08,0,.131,d,.134,7).rotation.x=ft/2;for(let g=0;g<p;g++){let x=(g+.5)*(t+.52)/p-t/2-.26;for(let m=-2;m<=2;m++)H(f,Lr(["#c45835","#b64c2d","#c5623d"]),x,.094,d*.195*m,.245,.038,.193*d)}for(let g=1;g<6;g++)H(f,"#b44e30",0,.093,i*.102*(g-3),t+.61,.073,.048)}et(n,Q0,0,e+i*.22+.132,0,.163,t+.91,.163,10).rotation.z=ft/2}function VM(n){for(let[t,e,i,s]of[[.13,1.592,.26,To],[.414,1.417,.473,"#e8c38f"],[.669,1.509,.148,Xs],[.75,1.319,.029,"#409c99"],[.943,.324,.51,To],[1.34,.266,.38,Xs],[1.55,.714,.111,To],[1.612,.614,.031,"#53b8b5"],[1.716,.143,.21,Xs]])et(n,s,0,t,0,e,i,e,22);for(let t=0;t<22;t++){let e=G(n,0,0,0,t*Ct/22);H(e,t%2?"#f7d69c":"#f8dfb7",0,.69,1.412,.411,.138,.241),H(e,"#306461",0,.459,1.403,.209,.209,.037).rotation.z=ft/4,K(e,"#db9e5c",0,.458,1.432,.072,.072,.027);let i=.48+zn()*.72;et(e,"#ffe094",0,.769,i,.039,.009,.039,7)}}function i2(n){let t=G(n),e=G(n),i=[],s=[],r=s1(n),o=gg(n,r.night),a=Ua(n,-9.85,-1.5,-ft/2),l=yg(a),h=[Ua(n,-10.7,-7.56,-.43,1.58,!0),Ua(n,-21,-10,1.48,1.31,!0),Ua(n,-18,20,1.97,1.8,!0),Ua(n,-35,1,.5,1.45,!0)],u=(Y,j,z,B)=>ls(n,Y,.013,j,z,B),d=new Map;function f(Y,j,z,B,it={}){let dt=[j.position.x,j.position.z],ct={id:Y,root:j,point:dt,verbs:B,...z,...it};return d.set(Y,ct),j.userData.targetId=Y,ct}f("boat",a,md.boat,["board"],{landing:go});function p(Y,j,z={}){let B=md[Y],it=B.verb?Y:Y+"-"+d.size;return f(it,j,B,B.verb?["inspect"]:[],{kind:Y,...z})}function g(Y,j,z,B,it,dt,ct){let Lt=G(n,j,0,z,B);it(Lt),Ot(Lt);let kt=Y==="house"?new ii().setFromObject(Lt):void 0;return p(Y,Lt,{w:dt,d:ct,yaw:B,bounds:kt}),dt&&(i.push([j,z,dt,ct]),u(j,z,dt*3,(ct||dt)*3)),Lt}let{west:x,east:m,north:_,south:b}=Pe,y=Jg(n);jg(n,i,{crate:xd,pot:gd,lights:r}),ol(y.material),H(t,"#ac8863",(x+m)/2,-.816,(_+b)/2,m-x,1.582,b-_);for(let Y=_;Y<b;Y++){H(t,Xs,-5.474,-.145,Y+.5,.372,.318,.98);for(let j=0;j<3;j++)H(t,j?"#977757":"#c59969",-5.493,-.526-j*.48,Y+.494,.272,.461,.973)}for(let Y=0;Y<13;Y++)H(t,Lr([$0,Ys,"#aa6d3b"]),-5.671-Y*.348,-.091,-3.6,.331,.182,2.26);for(let Y=1;Y<13;Y++)for(let j of[-1,1]){let z=-5.671-Y*.348;et(t,"#504138",z,.001,-3.6+j*.817,.025,.011,.025,6),H(t,"#905931",z+.09,.002,-3.6+j*.46,.011,.005,.26+zn()*.63)}Hs(t,-6.94,.022,-4.32,.217);for(let Y of[-6.25,-8.234,-9.862])for(let j of[-4.72,-2.48])et(t,qs,Y,-.619,j,.153,2.24),et(t,"#b98550",Y,.506,j,.133,.015,.133,10),et(t,$0,Y,.523,j,.065,.019,.065,8),ag(G(t,Y,.208,j,Y+j)),i.push([Y,j,.335]);p("mosaic",Hg(n,2.189,1.484));for(let[Y,[j,z,B,it,dt,ct]]of Vd.entries()){let Lt=Math.abs(ct)===1,kt=g("house",j,z,ct*ft/2,bt=>zM(bt,B,it,dt,Y,r),(Lt?dt:B)/2+.25,(Lt?B:dt)/2+.25);if(Y!==0&&Y!==8){let bt=kt.localToWorld(_t(-Math.min(B*.195,B/2-1.36)+1.038,2.51,dt/2+.31));r.lantern(bt.x,bt.y,bt.z,kt.rotation.y)}Y%4===0&&Vg(kt,B*.201,2.34,dt/2+.019,B*.415);let P=kt.localToWorld(_t(-Math.min(B*.195,B/2-1.36),0,dt/2+.53));i.push([P.x,P.z,Lt?.82:1.84,Lt?1.84:.82])}g("fish",-3.978,1.411,1.22,Y=>e2(Y,!1),1.364,1.956),g("fruit",...zd,-2.98,Y=>e2(Y,!0),1.96,1.26);for(let[Y,j,z]of vl)g("tree",Y,j,0,B=>{fd(B,.69),H0(G(B,0,.143,0),0,0,z,Math.min(.65,.54/z))},.99);for(let[Y,j]of bl)g("cypress",Y,j,0,z=>{fd(z,.445),G0(G(z,0,.14,0),4.2+zn()*1.9)},.714);for(let Y of[4.65,7.98])g("column",Y,-4.73,0,j=>Er(j,0,0),.7);for(let Y of[4.65,7.98])r.lantern(Y,2.32,-4.464);et(t,qs,-6.25,1.49,-4.72,.095,2.04,.089),et(t,Ys,-6.25,2.52,-4.72,.13,.08),r.lantern(-6.25,2.02,-4.72,ft);for(let Y of[-4.39,-8.73])for(let j of[-1,1])g("banner",zr[0]+j*2.53,Y,0,z=>lg(z,-j),.449);g("temple",zr[0],-19.36,0,ug,4,.68);for(let[Y,j,z,B]of[[-4.874,3.54,.4,!0],[-3.51,3.33,.277],[-4.76,-.772,.31],[.364,-5.54,.38,!0],[.945,-5.49,.249],[4.9,-5.31,.322],[7.61,-5.32,.399,!0],[10.88,-17.19,.31,!0],[5.78,3.13,.395,!0],[5.03,3.12,.282],[7.48,3.03,.276],[9.85,6.72,.45,!0],[.111,7.67,.43,!0],[-.58,7.75,.29],[20.182,-1.674,.45,!0],[21.01,-1.76,.28],[23.63,12.18,.464,!0],[17.77,14.02,.314],[26.92,6.2,.4,!0],[26.97,6.91,.234],[26.43,-6.63,.315,!0],[16.41,16.17,.412,!0],[8.127,14.32,.424],[4.1,13.31,.399,!0],[1.395,12.41,.314],[16.71,-18.42,.34]])g(B?"flowers":"pot",Y,j,0,it=>{gd(it,0,0,0,z),B&&z0(it,0,z*2.31,0,z*2.91)},z+.19);for(let[Y,j,z]of[[-4.232,-6.282,2],[-3.138,-6.383,1],[-4.675,-5.34,1],[-4.581,-1.624,1],[-3.55,4.629,2],[6.17,-5.28,1],[7.21,-10.83,2],[6.19,-10.94,1],[18.98,9.316,1],[18.94,8.29,1],[27.01,-2.8,2],[14.33,14.12,1]])g("crate",Y,j,0,B=>{for(let it=0;it<z;it++)xd(B,0,it*.876,0);z===1&&Y<0&&j<-2&&Hs(G(B,0,0,0,Y+j),0,.893,0,.215)},.714,.714);for(let[Y,j]of[[-2.12,-6.335],[-2.59,-5.44],[-3.9,5.69],[18.93,12.74],[18.89,13.61],[23.14,13.28],[2.57,12.223]])g("barrel",Y,j,0,z=>Ar(z,0,0),.66);let[v,M]=zr,w=G(n,v,0,M);VM(w),i.push([v,M,1.799]),u(v,M,5.15);for(let[Y,j]of[[.301,1.431],[.585,1.437],[1.152,.35],[1.478,.44],[1.604,.719]])et(w,"#bb8043",0,Y,0,j,.044,j,24);let A=[],T=G(w,0,1.688,0,-.831),S="#347c74",C="#65aca0";we(T,S,[[.146,.02,-.19],[.096,.198,-.22],[0,.391,-.198],[-.06,.516,-.036],[-.07,.522,.164],[-.048,.424,.28]],.088,.161),K(T,S,-.069,.447,.279,.153,.147,.181,!0),ht(T,C,[-.062,.408,.303],[-.059,.314,.547],.081,.037);for(let Y of[-1,1])K(T,Wa,Y*.123-.059,.454,.342,.018),$t(T,S,[[Y*.096-.059,.491,.2],[Y*.351,.321,-.048],[Y*.101,.428,.015]]);$t(T,S,[[-.067,.562,.164],[0,.801,-.213],[-.045,.572,-.113]]);for(let Y=0;Y<8;Y++){let j=G(w,0,0,0,Ct*Y/8);we(j,"#9be8e4",Array.from({length:9},(z,B)=>[0,1.632-.873*(B/8)**2,.631+.487*B/8]),.027,.014);for(let z=0;z<3;z++){let B=Y*Ct/8+z*.07,it=bn(n,new ur(.045,0),new De({color:"#d4ffef"}),v+k(B)*1.118,.768,M+q(B)*1.118);A.push(it)}}Ot(w),p("fountain",w);for(let Y=0;Y<29;Y++){let j=-76+Y*5.6;K(e,Lr(["#878962","#96866e","#728068"]),-42-zn()*8,-2,j,7+zn()*7,4+zn()*9,8,!0)}for(let[Y,j]of[[-28,-17],[-31,23],[-21,-48],[-25,51]]){K(e,"#b0976f",Y,-1.6,j,7.39,3.26,6,!0);for(let z=0;z<9;z++)K(e,Lr(["#65723e","#4a5b3b","#576631"]),Y+zn()*6-3,1.1,j+zn()*5-2.5,.41,2+zn()*2,.453,!0)}Ot(e),Ot(t),ol(t.children[0].material);function R(Y,j,z,B,it){let dt=Gs(n,{outfit:1,...it});dt.root.position.set(Y,Ln(Y,j),j),dt.root.rotation.y=z;let ct=f(B,dt.root,pd[B],["talk"],{...dt,name:B,x:Y,z:j,yaw:z});return s.push(ct),!rl[B]&&!["Nikos","Bion","Ione","Damaris"].includes(B)&&i.push([Y,j,.414]),ct}R(-2.363,1.7,1.419,"Thaleia",{expression:3,form:1,build:2,face:1,style:2,cloth:3,scarf:1,outfit:3,shoes:2}),R(4.11,-2.38,-1.94,"Doros",{expression:4,build:0,face:3,style:4,beard:1,hair:1,cloth:1,outfit:4}),R(-5.013,-4.719,.9,"Nikos",{expression:5,skin:2,face:2,beard:2,style:1,cloth:4,shoes:1}),R(6.3,-4.28,-.277,"Lysias",{expression:1,build:2,face:2,skin:3,style:1,beard:3,scarf:2,outfit:2,shoes:1}),R(15.46,7.11,-2.479,"Ione",{expression:2,form:1,style:5,skin:4,cloth:7,scarf:4,outfit:3}),R(16.427,-1.19,-1.64,"Myrto",{expression:0,form:1,face:3,style:2,hair:4,cloth:5,outfit:4,shoes:2}),R(-.834,-3.6,1.55,"Bion",{expression:0,beard:2,hair:2,build:0,cloth:2}),R(1.82,8.97,1.55,"Kore",{expression:4,style:3,hair:1,skin:3,form:1,cloth:6,face:1,shoes:2}),R(...Ui(.04,.81),ft,"Damaris",{expression:3,form:1,build:2,style:4,hair:4,skin:2,cloth:3,scarf:1,outfit:4});let F=t2(n,i,f,d,r),D=G(n,-2.4,0,3.326,.383);K(D,"#c06427",0,.196,0,.114,.115,.262,!0);for(let Y of[-1,1])for(let j of[-1,1])ht(D,"#e99550",[.066*Y,.174,.147*j],[.072*Y,.012,.158*j],.046,.031);we(D,"#b75520",[[0,.2,-.199],[0,.247,-.399],[.057,.473,-.458],[.142,.482,-.421]],.038,.027),Ot(D);let U=G(D,0,.305,.177);K(U,"#e88b34",0,.023,.019,.118,.112,.111,!0);for(let Y of[-1,1]){et(U,Y>0?"#c66527":"#468098",Y*.071,.126,0,.053,.119,.003,5),K(U,"#f7c284",Y*.029,-.008,.118,.042,.037,.031,!0),K(U,"#ffe986",Y*.049,.039,.111,.022,.024,.012,!0),K(U,yd,Y*.049,.039,.121,.009,.023,.005,!0);for(let j of[-1,1])ht(U,"#ebddae",[Y*.034,-.015,.143],[Y*.152,j*.021,.175],.002)}K(U,"#723b33",0,.007,.15,.017,.012,.009),Ot(U);let N=G(U);K(N,"#94b2b0",.019,-.052,.133,.184,.049,.048,!0),K(N,yd,-.107,-.039,.167,.009);for(let Y of[-1,1])K(N,"#50808c",.197,-.052+.025*Y,.132,.048,.027,.013).rotation.z=Y*.65;Ot(N),s.push(f("cat",D,pd.cat,["talk","pet"],{height:.51,reach:.79,yaw:.383})),i.push([-2.4,3.326,.36]);let Q=Kg(n,f,d,i,r),V=Zg(n,i,f,{pot:gd,crate:xd,lights:r}),st=Ng(n,r.night),lt=Wg(n,V.shade,r.night);lt.ground.push(y);let ot={Phaon:{expression:4,form:0,build:0,skin:2,hair:1,scarf:2,cloth:1,outfit:1},Cleo:{expression:2,form:1,build:1,skin:3,style:5,hair:1,cloth:2,outfit:3},Simo:{expression:3,build:2,skin:2,beard:3,style:1,scarf:0,cloth:0,outfit:2},Lydos:{expression:5,build:2,skin:1,hair:4,beard:2,style:3,cloth:5,outfit:4},Thessa:{expression:2,form:1,build:0,skin:1,hair:2,style:4,cloth:4,outfit:3},Melas:{expression:1,build:1,skin:3,beard:2,style:2,cloth:3,scarf:1,outfit:2},Tima:{expression:4,form:1,build:1,skin:1,hair:3,style:5,cloth:6,outfit:1}};for(let[Y,j]of Object.entries(ot)){let[z,B,,it]=rl[Y].stops[0];R(z,B,it,Y,j)}let yt=m1(i);for(let Y of s)rl[Y.id]&&(Y.step=Og(yt,rl[Y.id]));let St=d.get("cat");return St.z=3.326,St.animate=Y=>{let j=Q.fed;N.visible=!j,U.rotation.x=j?.46+.14*k(Y*5):.07*q(Y*2)},{sites:Q,lights:r,ground:lt.ground,landmarks:V.landmarks,boat:a,talk:s,targets:d,ritual:F,nav:yt,animate(Y,j,z,B,it,dt){lt.update(Y,dt),V.update(Y),st(Y,dt),l(Y,j,B);for(let ct of[a,...h])xg(ct,Y);o(Y,a,z,dt);for(let[ct,Lt]of A.entries())Lt.position.y=.743+.134*Math.abs(k(Y*4.48+ct));for(let ct of s){if(ct.directed)continue;let Lt=ct.root.position,kt=ct.id===it,P=Math.hypot(dt.x-Lt.x,dt.z-Lt.z),bt=ct===St&&Q.fed?1.376:ct.yaw,mt=0;ct.step&&([mt,bt]=ct.step(ct,j,dt,kt),Lt.set(ct.point[0],Ln(...ct.point),ct.point[1])),kt&&P<2.7&&(bt=Math.atan2(dt.x-Lt.x,dt.z-Lt.z));let ut=On(ct.root.rotation.y,bt);if(ct.step){let pt=Math.max(-4.12,Math.min(4.12,ut*7));ct.root.rotation.y+=Math.sign(ut)*Math.min(Math.abs(ut),Math.abs(pt)*j);let Qt=On(bt,Math.atan2(dt.x-Lt.x,dt.z-Lt.z)),Et=!kt&&P<3.2&&Math.abs(Qt)<1.32?.56*Qt:0,Xt=ct.motion;Xt.look=(Xt.look||0)+(Math.max(-.72,Math.min(.72,ut*.72+Et))-(Xt.look||0))*(1-Math.exp(-9*j)),Xt.turn=(Xt.turn||0)+(pt/4.12-(Xt.turn||0))*(1-Math.exp(-7*j)),Xt.manner=k(ct.x*4.76+ct.z*.59)}else ct.root.rotation.y+=ut*(1-Math.exp(-10*j));P>40&&!kt||(ct.animate?.(Y+ct.z,j,mt,!1,ct.greet>Y),ct.id==="Nikos"&&ct.point[1]<-14&&!kt&&(ct.reachForward(.85),ct.sockets.head.rotation.x=.21+.044*k(Y*2)))}}}}var ne=n=>document.getElementById(n),_d=ne("game"),Ao;try{Ao=new xa({canvas:_d,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(n){throw ne("loader").textContent="This harbor needs WebGL 2. Please enable hardware acceleration or try another browser.",n}Ao.shadowMap.enabled=!0;Ao.shadowMap.type=yh;var Vn=new Rs,Js=new dn(36,1,.24,69);Vn.background=new Ht("#cce5eb");Vn.fog=new yc("#d6e3db",16,64);var K0=new Is("#e0ebff","#e6c0b5",1.425);Vn.add(K0);var ts=new Wi("#ffe5ba",2.827),Ad=_t(-10,16,6).normalize(),a2=_t(0,1,0).cross(Ad).normalize(),HM=Ad.clone().cross(a2);function GM(n){let t=34/vd,e=ts.target.position.copy(n);for(let i of[a2,HM]){let s=e.dot(i);e.addScaledVector(i,Math.round(s/t)*t-s)}ts.position.copy(e).addScaledVector(Ad,31)}Vn.add(ts.target);ts.castShadow=!0;Object.assign(ts.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.1,far:69});var vd=innerWidth<720?1024:2048;ts.shadow.mapSize.set(vd,vd);ts.shadow.normalBias=.023;ts.shadow.bias=-24e-5;Vn.add(ts);var pl=Ug(),Gn=i2(Vn),{boat:js,nav:WM}=Gn,tu=ne("night");function XM(n){Gn.lights.setNight(n),tu.setAttribute("aria-pressed",String(n)),tu.title=n?"Switch to day":"Switch to night"}tu.onclick=()=>XM(tu.getAttribute("aria-pressed")!=="true");var qM=new Ht("#ffe6c2"),YM=new Ht("#9bbcff"),ZM=new Ht("#e0ebff"),jM=new Ht("#849ddd"),JM=new Ht("#e6c0b5"),QM=new Ht("#70648f"),$M=new Ht("#d6e3db"),KM=new Ht("#202f50");function t4(){let n=Gn.lights.night.value;K0.color.copy(ZM).lerp(jM,n),K0.groundColor.copy(JM).lerp(QM,n),K0.intensity=1.404-.791*n,ts.color.copy(qM).lerp(YM,n),ts.intensity=2.78-2.094*n,Vn.fog.color.copy($M).lerp(KM,n),Vn.background.copy(Vn.fog.color),Vn.fog.far=64-16*n}var ms=V1({getItem:n=>localStorage.getItem(n),setItem:(n,t)=>localStorage.setItem(n,t)}),qa={...Sr};try{let n=ms.look;for(let[t,e]of Object.entries({...gi,...Mr}))Number.isInteger(n?.[t])&&e[n[t]]&&(qa[t]=n[t])}catch{}var Ge=G(Vn,0,0,.29),ps=Gs(Ge,qa);Ge.rotation.y=-.05;var gn=0,Zs=[],dl=!1,qe=!1,$s=!1,Di=!1,Dr=0,bd=null,kr=Ge.rotation.y,iu=.095,Md=0,Eo=!1,Xa=!1,Sd=0,Co=1,wn=y1(WM,Gn.targets),su=Yd(),Ur=C1(Vn,Gn,ms,wn,su),Nr=Tg(Js,Gn),c2=vg(ne("map"),Gn),e4=_g(Gn,Ge,Js),Qs=G(Vn),l2=new De({color:"#fff2a0",side:Ce}),n4=new De({color:"#9b5124",side:Ce});function wd(n,t,e,i,s,r){let o=new pe(new Gi(n,t,32,1,e,i),s);o.rotation.x=-ft/2,o.position.y=r,Qs.add(o)}wd(.07,.107,0,ft*2,l2,.003);for(let n=0;n<4;n++){let t=n*ft/2;wd(.255,.34,t+.09,ft/2-.18,n4,0),wd(.276,.321,t+.11,ft/2-.22,l2,.004)}Qs.visible=!1;var h2=0;function u2(n){Qs.visible=!!n,h2=gn,n&&Qs.position.set(n[0],qe?yo+.133:Ln(...n)+.036,n[1])}function f2(){Ao.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(32e5/(innerWidth*innerHeight)))),Ao.setSize(innerWidth,innerHeight,!1),Js.aspect=innerWidth/innerHeight,Js.updateProjectionMatrix()}f2();addEventListener("resize",f2);function ru(){if(Di){Ya=!1,Co=1,iu=-.435;return}Nr.reset()}ne("north").onclick=ru;ne("pace").onclick=()=>{dl=!dl,wn.send({type:"pace",running:dl}),ne("pace").setAttribute("aria-pressed",dl),ne("pace").title=dl?"Walk":"Run",ne("pace").setAttribute("aria-label",ne("pace").title)};var d2=R1(ne("chat"),ms.recent,()=>ai.leave()),{say:Hn}=d2;function p2(n,t=null){Zs=n,bd=t,u2(Zs.at(-1))}var Ro=[-9.85,-1.5],$n;function m2(n){let t=Ge.getWorldPosition(_t());Vn.attach(Ge),$n={toSea:n,start:t,elapsed:0},kr=n?-.31:ft-.31,ne("sail").disabled=ne("edit").disabled=!0,an.refresh()}function i4(n){let{toSea:t,start:e}=$n;$n.elapsed+=n;let i=Gt($n.elapsed/.53,0,1),s=t?js.localToWorld(_t(0,.235,0)):_t(go[0],0,go[1]);Ge.position.copy(e).lerp(s,i),Ge.position.y+=k(i*ft)*.43,Ge.rotation.y+=On(Ge.rotation.y,kr)*(1-Math.exp(-16*n)),ps.animate(gn,n,n*1.16),i>=1&&($n=null,ne("sail").disabled=ne("edit").disabled=!1,s4(t))}function s4(n){qe=n,$s=!1,Dr=0,ne("sail").title=qe?"Return to dock":"Board skiff",ne("pace").hidden=ne("edit").hidden=qe,an.refresh(),ne("sail").setAttribute("aria-label",ne("sail").title),qe?(js.add(Ge),Ge.position.set(0,.235,0),Ge.rotation.set(0,0,0),kr=-ft/2,ru()):(Vn.add(Ge),Ge.position.set(go[0],0,go[1]),kr=ft/2,Ge.rotation.set(0,kr,0),js.rotation.y=-ft/2,js.position.x=Ro[0],js.position.z=Ro[1],wn.send({type:"stop"}),Hn("Back on the pier."))}function r4(){$s||$n||(qe?($s=!0,p2([[Ro[0],-.03],Ro],()=>m2(!1)),Hn("Heading back to the pier\u2026")):gl({type:"act",id:"boat",verb:"board"}))}ne("sail").onclick=()=>Fr({verb:"board"});var fs=ne("menu"),ds=ne("tag"),g2=ne("conversation");function Po(){fs.hidden=ds.hidden=!0}document.addEventListener("pointerdown",n=>{fs.contains(n.target)||Po()});var ai=wg({sound:su,account:ms,world:Gn,view:Nr,anchor:Ge,camera:Js,choose:Fr,say:Hn,player:()=>ps,clock:()=>gn,release(){wn.send({type:"release"}),an.refresh(),d2.bottom()},closeJournal:()=>an.collapse(),clear(){an.close(),Po()}}),Ed=ai.leave,an=sg({sound:su,fight:Ur.fight,account:ms,world:Gn,player:()=>ps,travel:wn,choose:Fr,say:Hn,away:()=>!!(qe||$n||$s),journal:ai.showJournal,menu:y2,tip(n,t,e){if(!n||!fs.hidden){ds.hidden=!0;return}Td=null,ds.textContent=n,ds.hidden=!1,Cd(ds,t+12,e>64?e-ds.offsetHeight-10:e+18)},clear:Po});function gl(n){if(n.verb==="attack"&&Ur.fight.attacking&&Ur.fight.active.id===n.id)return;Ur.fight.interrupt(),wn.send(n)||(wn.send({type:"stop"}),Hn("There\u2019s no clear way to get close enough.")),u2(wn.view.route?.steps.at(-1)?.b)}function o4(n){let t=Gn.targets.get(n.id);switch(n.verb){case"attack":Ur.fight.engage(n.id,wn.snapshot.point)||(wn.send({type:"release"}),Hn("It slipped away."));break;case"board":m2(!0);break;case"trade":case"fish":case"cook":case"pickup":an.arrive(n),wn.send({type:"release"});break;case"feed":ai.bowl();break;case"talk":ai.speak(t);break;case"pet":t.pets=(t.pets??0)+1,Hn(t.pets%2?"He leans into your hand. The purring starts before he\u2019s decided whether to let you hear it.":"You stop. A paw draws your hand back.","Harbor cat"),wn.send({type:"release"});break;case"inspect":if(t.id==="arch"&&ai.atArch()||t.id==="counter"&&ai.atCounter())break;t.line=((t.line??-1)+1)%t.lines.length,Hn(t.lines[t.line],t.name),wn.send({type:"release"});break;case"miss":Hn("They\u2019ve moved on. Try again.")}}function a4(n){if($s)return;Qf(...n)||Hn("Stay inside the bay. Select Return to dock to go ashore.");let t=[Gt(n[0],-30,-8.17),Gt(n[1],-.03,17)];p2(js.position.z<-.04?[[Ro[0],-.03],t]:[t])}function Fr(n){if(Po(),Di&&n?.verb==="build"){Pn.build=n.id,ml=Io[n.id].motion;for(let s of eu)s();return}if(!n||Di||$n||$s||ai.locked)return;let{verb:t,id:e,point:i}=n;if(!(qe&&!["sail","board","examine"].includes(t)))switch(t!=="examine"&&an.stop(),an.close(),Ed(),t){case"walk":gl({type:"walk",point:i});break;case"examine":{let s=Gn.targets.get(e),r=s.examine;if(Object.hasOwn(vn,e)){let{error:o,chance:a}=co(ms.life,"catch",e);r+=" "+(o||a+"% chance per cast.")}Hn(r,s.name);break}case"board":r4();break;case"sail":a4(i);break;case"stopWork":break;case"edit":Ld();break;default:gl({type:"act",id:e,verb:t})}}function x2(n,t){if(n.textContent=t.label,t.name){let e=document.createElement("b");e.textContent=t.name,n.append(" ",e)}}function Cd(n,t,e){n.style.left=Gt(t,5,innerWidth-n.offsetWidth-5)+"px",n.style.top=Gt(e,5,innerHeight-n.offsetHeight-5)+"px"}function y2(n,t,e,i){if(!n.length)return;ds.hidden=!0;let s=document.createElement("small");s.textContent=i||"Choose action",fs.classList.toggle("itemActions",!!i),fs.replaceChildren(s);for(let r of[...n,{label:"Cancel"}]){let o=document.createElement("button");x2(o,r),o.onclick=()=>{Po(),r.run?r.run():r.verb&&Fr(r)},fs.append(o)}fs.hidden=!1,Cd(fs,t-24,e-17)}var Td,c4=j1(_d,{pick:(n,t,e)=>{if(Di&&Eo){let s=pl.pickBuild(n);return s===void 0?[]:[{id:s,label:"Select",name:gi.build[s],verb:"build"}]}if(Di||$n||$s||ai.locked)return[];let i=e4(n,t,e,qe);return an.working&&i[0]?.verb==="edit"&&i.unshift({verb:"stopWork",label:an.working}),i},hover(n,t,e){let i=n?.[0],s=i&&fs.hidden&&i.verb!=="walk"&&i.verb!=="sail";if(ds.hidden=!s,_d.style.cursor=s?"pointer":"",s){let r=i.label+i.name;Td!==r&&(x2(ds,i),Td=r),Cd(ds,t+16,e-45)}},dismiss:Po,choose:Fr,options:y2,drag(n,t){Di?iu+=n*.013:Nr.drag(n,t)},zoom(n){Di?(Eo&&n<1&&Pd(!1),Ya=!1,Co=Gt(Co*n,.321,1.18)):Nr.zoomBy(n)}});ne("map").onclick=n=>{let t=c2.pick(n);if(!t){ru();return}if(qe&&!Qf(...t)&&!$s){Hn("Choose a spot in the bay, or return to dock.");return}if(!qe){for(let[e,i]of Object.entries(vn))if(Math.hypot(t[0]-i.point[0],t[1]-i.point[1])<.87){Fr({verb:"fish",id:e});return}}if(!qe&&t[0]<-5.6&&Math.abs(t[1]+3.6)>1.15){Math.hypot(t[0]-Ro[0],t[1]-Ro[1])<1.65?Fr({verb:"board"}):Hn("The skiff is tied up beside the pier.");return}Fr({verb:qe?"sail":"walk",point:t})};function Rd(n){ne("editor").classList.toggle("colors",n),ne("colors").setAttribute("aria-pressed",n),ne("body").setAttribute("aria-pressed",!n),ne("fields").scrollTop=0}ne("colors").onclick=()=>Rd(!0);ne("body").onclick=()=>Rd(!1);var Ya=!1,Pn,Io=[],ml,l4={form:"Frame",build:"Build",face:"Face",expression:"Expression",style:"Haircut",beard:"Beard",outfit:"Outfit",shoes:"Footwear",skin:"Skin",hair:"Hair",scarf:"Trim",cloth:"Tunic"},h4={skin:["Sand","Honey","Copper","Sienna","Umber","Espresso"],hair:["Black","Chestnut","Auburn","Gold","Silver","White"],scarf:["Madder","Ochre","Teal","Indigo","Plum","Charcoal","Olive","Ivory"],cloth:["Linen","Saffron","Sea","Iris","Rust","Moss","Rose","Bark"]},eu=[];for(let[n,t]of Object.entries(l4)){let o=function(a,l,c){let h=document.createElement("button");return h.textContent=a,h.setAttribute("aria-label",l),h.title=l,h.onclick=()=>{c(),n==="expression"&&!Eo?Ya||(Co=.36,iu=-.16,Ya=!0):["outfit","build","shoes","form"].includes(n)&&ou(),Id()},s.append(h),h},e=gi[n]||Mr[n],i=document.createElement("div"),s=document.createElement("div");i.className=gi[n]?"select":"palette",s.className="row";let r=document.createElement("span");if(r.textContent=t,i.append(r,s),ne("fields").append(i),gi[n]){let a=document.createElement("span");o("\u2039","Previous "+t,()=>Pn[n]=(Pn[n]+e.length-1)%e.length),n==="expression"&&a.setAttribute("aria-live","polite"),s.append(a),o("\u203A","Next "+t,()=>Pn[n]=(Pn[n]+1)%e.length),eu.push(()=>a.textContent=e[Pn[n]])}else e.forEach((a,l)=>{let c=o("",t+" \xB7 "+h4[n][l],()=>Pn[n]=l);c.style.setProperty("--swatch",a),eu.push(()=>c.setAttribute("aria-pressed",Pn[n]===l))})}function ou(){Ya&&(Co=1),Ya=!1}function Id(){for(let n of Io)w0(n.root);Io=Eo?gi.build.map((n,t)=>{let e=t===Pn.build?ml:{...ml},i=Gs(pl.scene,{...Pn,build:t},{motion:e});return i.root.position.x=(t-1)*pl.spacing,i}):[Gs(pl.scene,Pn,{motion:ml})];for(let n of eu)n()}var _2=document.querySelectorAll("#preview [data-motion]");function v2(n){Xa=n,ne("freeze").textContent=Xa?"Resume":"Pause",ne("freeze").title=Xa?"Resume animation":"Pause the pose",ne("freeze").setAttribute("aria-pressed",Xa)}function b2(n){ou(),Md=n,v2(!1),_2.forEach((t,e)=>t.setAttribute("aria-pressed",e===n))}function Pd(n){ou(),Eo=n,Co=1,ne("compare").setAttribute("aria-pressed",n),ne("preview").firstElementChild.textContent=n?"Select a build \xB7 Drag to rotate":"Drag to rotate \xB7 Zoom to inspect",Id()}_2.forEach((n,t)=>n.onclick=()=>b2(t));ne("compare").onclick=()=>Pd(!Eo);ne("freeze").onclick=()=>v2(!Xa);function Ld(n=!1){if(Ur.fight.active){Hn("Get clear of the fight first.");return}qe||Di||$n||(an.stop(),an.close(),Pn=n?{...Sr}:{...qa},Sd=0,ml={},Ed(),gl({type:"stop"}),Dr=0,Di=!0,Ge.visible=!1,ne("tag").hidden=!0,ne("preview").hidden=ne("editor").hidden=!1,document.body.classList.add("edit"),ru(),Rd(!1),b2(0),Pd(n||location.hash==="#builds"))}ne("edit").onclick=()=>Ld();function Dd(n){for(let t of Io)w0(t.root);Io=[],n&&(qa=Pn,w0(ps.root),ps=Gs(Ge,qa),ms.look=qa,ms.save()||Hn("Appearance changed for this visit only.")),(location.hash==="#builds"||location.hash==="#study")&&history.replaceState(null,"",location.pathname+location.search),Ge.visible=!0,Di=!1,an.refresh(),ne("preview").hidden=ne("editor").hidden=!0,document.body.classList.remove("edit")}ne("cancel").onclick=()=>Dd(!1);ne("done").onclick=()=>Dd(!0);ne("dice").onclick=()=>{ou();for(let[n,t]of Object.entries({...gi,...Mr}))Pn[n]=Math.floor(Math.random()*t.length);Pn.form&&(Pn.beard=0),Id()};addEventListener("keydown",n=>{if(n.key==="Escape"&&!ne("tablet").open)if(Di)Dd(!1);else if(!fs.hidden)Po();else if(ai.locked||!g2.hidden)Ed();else{if(an.close()||an.stop()||an.collapse())return;!qe&&!$n&&(an.stop(),gl({type:"stop"}))}});function u4(n,t){if($n){i4(n);return}if(!qe){let o=wn.view.metres,a=wn.advance(t),l=wn.view;Ge.position.set(l.point[0],Ln(...l.point),l.point[1]),Ge.rotation.y+=On(Ge.rotation.y,l.heading)*(1-Math.exp(-17*n)),ps.animate(gn,n,l.metres-o,l.running),l.route||(Qs.visible=!1);for(let c of a)o4(c);return}let e=js,i=js.position;Dr+=(Zs.length?4.82-Dr:-Dr)*(1-Math.exp(-4*n));let r=Dr*n;for(;Zs.length&&r>0;){let[o,a]=Zs[0],l=o-i.x,c=a-i.z,h=Math.hypot(l,c);h>.001&&(kr=Math.atan2(l,c));let u=Math.min(r,h);if(h>0&&(i.x+=l/h*u,i.z+=c/h*u),r-=u,u>=h)Zs.shift();else break}if(qe&&i.z<-.026&&(kr=-ft/2),e.rotation.y+=On(e.rotation.y,kr)*(1-Math.exp(-5*n)),!Zs.length){Qs.visible=!1,Dr=0;let o=bd;bd=null,o?.()}ps.animate(gn,n,0)}var s2=-1,r2,o2;function f4(n){let t=wn.view,e=qe?Zs:t.route?.steps.filter(r=>r.from+r.d>t.metres-t.route.base).map(r=>r.b)??[];if((t.route||Zs.length||gn-s2>.09||r2!==Nr.yaw||o2!==Ge.rotation.y)&&(s2=gn,r2=Nr.yaw,o2=Ge.rotation.y,c2.draw(n,Nr.yaw,qe?js.rotation.y:Ge.rotation.y,e,qe,ms.life.tick)),Qs.visible){let r=1+.45*Math.exp(-10*(gn-h2))+.045*k(gn*6);Qs.scale.setScalar(r),Qs.rotation.y=gn*.56}let i=Gn.targets.get(t.focus),s=ne("marker");if(s.hidden=!0,i?.height&&i.kind!=="beast"&&!qe&&g2.hidden&&!ai.locked){let r=i.root.position.clone();r.y+=i.height+.18,r.project(Js),r.z<1&&(s.hidden=!1,s.style.left=(r.x+1)*50+"%",s.style.top="calc("+(1-r.y)*50+"% + "+2*k(gn*4)+"px)")}}var nu=performance.now();document.addEventListener("visibilitychange",()=>{nu=performance.now()});function M2(n){let t=Math.max(0,Math.min(n-nu,500)),e=t*.001;if(nu=n,gn+=e,Di){let i=Xa?0:e;Sd+=i;for(let s of Io)s.root.rotation.y=iu,s.animate(Sd,i,[0,R0,I0][Md]*i,Md===2);pl.render(Ao,Math.max(...Io.map(s=>s.height)),Co,e,Eo?Pn.build:void 0)}else{u4(e,t);let i=Ge.getWorldPosition(_t());GM(i),Gn.animate(gn,e,qe?Dr/4.82:0,qe&&!$n,wn.view.focus,i),an.update(gn),Ur.update(gn,e,ps,an,Hn,!!(an.working||qe||$n||ai.locked));let s=ai.update(gn,e,qe||$n||$s);Gn.lights.update(gn,e,i,ps,!an.fishing&&ms.life.equipment.offhand?.id==="torch"),t4(),Nr.update(e,i,qe,s),su.update(i,Js,Gn.lights),ai.project(),Ur.project(gn,Js,i,ps),f4(i),c4(gn),Ao.render(Vn,Js)}requestAnimationFrame(M2)}(location.hash==="#builds"||location.hash==="#study")&&Ld(location.hash==="#study");M2(nu);ne("loader").hidden=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
