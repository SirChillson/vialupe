(()=>{var Ce={west:-5.5,east:46.5,north:-22,south:20},Tn={west:-5.5,east:110.5,north:-68,south:68},Kn=[14.5,-13.5],Vr=[14.5,0],ki=[21,12.5],Bd=[16.6,8.64],gs=(n=0,t=0)=>[Kn[0]+n,Kn[1]+t],Ui=(n=0,t=0)=>[ki[0]+n,ki[1]+t],Sl=[[[-5.5,-3.6],[2.19,-3.6],[2.19,1.48],[12,1.48],[14.5,0],[17,1.48],[46.5,1.48]],[[14.5,-15.3],[14.5,5.8],[21,5.8],[21,11.55]],[[2.19,1.48],[2.19,9.4],[12.36,9.4],[12.36,5.8],[14.5,5.8]],[[36,20],[36,-22]],[[36,-11],[25.6,-11],[25.6,1.48]],[[-2.55,-22],[-2.55,-12.95],[11,-12.95],[12,-11.11],[14.5,-11.11]],[[-2.55,-12.95],[-1.12,-9.25],[-1.12,-3.6]],[[2.19,9.4],[-2,9.4],[-2,20]],[[21,10.86],[25.6,10.86],[25.6,1.48]],[[25.6,10.86],[25.6,12.82],[36,12.82]]],zd=[[4.3,-8,7.6,4.6,4.34,0],[7.91,-17.52,5.52,3.96,4.74,0],[1.94,-18.25,4.83,4.83,4.39,0],[21.34,-17.55,5.34,4.63,4.83,0],[29.11,-17.11,7.34,3.87,5.23,0],[21.37,-5.25,6.27,4.48,5.51,-1],[30.38,-5.12,8.4,4.12,4.47,-1],[30.12,7.27,7.49,5.54,4.5,-1],[21.82,16.93,8.94,4.91,4.76,2],[11.92,16.98,7.16,4.28,4.39,2],[4.04,16.31,6.64,3.91,4.87,2],[7.06,5.58,5.94,4.18,3.47,2],[30.52,17.32,6.41,4.18,3.83,2],[41.93,-17.98,5.97,4.17,4.12,0],[42.35,16.3,5.94,5.32,4.14,2]],wl=[[-4.1,8.09,.87],[-4.19,-9.52,.91],[2.28,-11.24,.75],[10.03,-4.8,.97],[11.08,3.51,.74],[18.5,3.62,.8],[15.23,12.29,.96],[6.69,11.62,.76],[26.68,14.19,.67],[26.89,-13.21,.77],[23.48,-9.55,.73],[10.12,-9.47,.81],[18.31,-10.57,.78],[34,-8.09,.68],[33.57,4.65,.85],[44.98,4.25,.65]],Tl=[[11.42,-17.9],[17.66,-17.9],[11.15,-14.7],[17.86,-14.7],[16.56,16.34],[-4.41,14],[.08,11.67],[33.83,-16.82],[38.32,-16.82],[33.83,17.48],[38.32,17.48]],$a=[[-2.55,-22],[36,-22],[-2,20],[36,20],[46.5,1.48]],qe={x:75,bank:4,crossings:[-28,26],halfWidth:1.58},Ka=[[[-2.55,-22],[-2.55,-26],[.5,-33],[3,-40],[3,-45.5],[7.7,-47],[9,-53],[16,-54],[26,-50],[32,-43],[36,-35],[36,-22]],[[.5,-33],[8,-35],[16,-35],[23,-33],[29,-34],[36,-35],[47,-32],[58,-28],[67,-28],[83,-28],[90,-25],[97,-19],[99,-10],[96,1],[88.5,11],[88.5,20],[86,26],[67,26],[60,25],[51,29],[43,31],[36,30],[36,20]],[[46.5,1.48],[51,1.48],[57,0],[62,-6],[63,-14],[60,-22],[58,-28]],[[57,0],[61,6],[62,17],[60,25],[57,34],[52,40],[44,44],[35,44],[27,41],[21,36],[15,33],[7,33],[1,30],[-2,26],[-2,20]],[[36,30],[29,30],[21,36]],[[7,33],[4,41],[6,48],[13,53],[23,55],[31,51],[35,44],[36,30]],[[36,-35],[40,-43],[48,-49],[56,-49],[63,-43],[61,-36],[58,-28]],[[83,-28],[86,-35],[86,-44],[91,-50],[100,-49],[103,-41],[100,-33],[90,-25]],[[86,26],[85,36],[89,45],[96,51],[105,46],[105,35],[98,27],[88.5,20]],[[96,1],[99,2.7],[98,11]],[[44,44],[50,51],[57,55],[64,52],[67,43],[65,34],[60,25]]],lu={quay:[0,.29,1],workshops:[40.6,-6,1.51],palaestra:[41,8.5,3],beacon:[4,-44,2],shipyard:[14,-31.8,1.78],timber:[31.83,-40.79,1.12],grove:[50,-40,3.59],ruins:[94,-40,4.28],pit:[98,11,3.75],estate:[19.67,44.42,2.48],mill:[37.98,39,1.52],vineyard:[56,46,2],camp:[95,40,2.48],ford:[66,0,3]},No=[...[49,51.3,53.6,55.9].map(n=>[n,15,13]),...[43,45.3,47.6].map(n=>[n,21,7])],tc=[[27,34.5,4,3],[29.5,38,5,3],[40,36.5,3.6,6.2],[45,35.4,5,4]],Hr=(n,t)=>n>=Ce.west&&n<=Ce.east&&t>=Ce.north&&t<=Ce.south,Uo=n=>n<=0?0:n>=1?1:n*n*(3-2*n),hu=n=>qe.x+.45*Math.sin(n*.36)+.32*Math.cos(n*.68),tr=(n,t)=>Math.abs(n-hu(t)),Fo=(n,t)=>Math.abs(n-qe.x)<=4.55&&qe.crossings.some(e=>Math.abs(t-e)<=1.85);function Oe(n,t){let e=Math.max(0,n-46.5,-22-t,t-20),i=tr(n,t),s=Uo((e-4)/21)*Uo((i-4)/16),r=.79+.64*Math.sin(.095*n+.04*t)+.58*Math.cos(.146*t-.031*n)+.16*Math.cos(.32*n)*Math.sin(.28*t),a=Uo(Math.max((n-106)/11,(Math.abs(t)-62)/12));return r*s+a*(6+1.9*Math.sin(.43*n+.2*t))-1.62*Uo((3.38-i)/1.3)-.53*Uo((-n-3.7)/2.31)*Uo((e-1)/9)}var Ln=(n,t)=>Fo(n,t)?0:Oe(n,t);var uu={aegean:{file:"aegean",seconds:10080/70,overlap:1.55,gain:.47}},Vd={stone:[0,.45,.103],wood:[2,.45,.12],earth:[4,.45,.097],float:[6,.85,.12],net:[7,.85,.18],grill:[8,.85,.13],tap:[9,.3,.09],bird:[10,1.65,.034],gull:[12,1.7,.038],creak:[14,1.75,.037],miss:[16,.6,.15],hit:[17,.6,.36],block:[18,.6,.38]},R2={music:58,ambience:70,effects:72,interface:55,muted:!1};function fu(n){let t={...R2};for(let e of Object.keys(t)){let i=n?.[e];e==="muted"?t.muted=i===!0:Number.isFinite(i)&&(t[e]=Math.min(100,Math.max(0,i)))}return t}function Hd(n,{seconds:t,overlap:e=.65}={}){let i=n.sampleRate,s=t?Math.round(t*i):n.length-Math.round((e+.06)*i),r=Math.round(e*i);if(s<r||s+r>n.length||r<2)throw new RangeError("Invalid loop region");for(let a=0;a<n.numberOfChannels;a++){let o=n.getChannelData(a);for(let l=0;l<r;l++){let c=l/(r-1)*Math.PI/2;o[s+l]=o[s+l]*Math.cos(c)+o[l]*Math.sin(c)}}return{loopStart:r/i,loopEnd:(s+r)/i}}function Gd(n,t){return n<Ce.west||Fo(n,t)&&t>0?"wood":Hr(n,t)||Fo(n,t)?"stone":"earth"}function du(n,t,e,i){let s=Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z),r=Math.max(0,Math.min(1,(i-s)/(i-e)));return r*r*(3-2*r)}function Wd(n,t,e){let{x:i,z:s}=n,r=Math.min(1,Math.max(0,(i-39)/18)),a=[{key:"wind",volume:.026+.026*r},{key:"crickets",volume:t*(.012+.034*r)}];function o(l,c,h,u,d,f){let p=f*du(n,h,u,d);p>1e-4&&a.push({key:l,id:c,position:h,volume:p})}o("surf","sea",{x:Math.min(i-1,Ce.west-1),y:-.6,z:s},5,27,.094),o("current","river",{x:hu(s),y:-.8,z:s},5,19,.076),o("spring","fountain",{x:Vr[0],y:1,z:Vr[1]},2.2,12,.079);for(let[l,c]of e.entries())c.handheld&&!c.active||o("fire","flame"+l,c.position,1.6,7.4,c.handheld?.051:.156);return a}var Gr=(n,t,e,i=.035)=>n.setTargetAtTime(t,e,i);function pu(n,{x:t,y:e,z:i},s,r=!1){if(!n.positionX)return n.setPosition(t,e,i);for(let[a,o]of[[n.positionX,t],[n.positionY,e],[n.positionZ,i]])r?a.setValueAtTime(o,s):Gr(a,o,s)}function Xd(n){let t=n.createGain();t.connect(n.destination);let e={};for(let b of["music","ambience","effects","interface"]){let w=n.createGain();w.connect(t),e[b]=w}let i,s="aegean",r=-1,a=4,o,l=-1,c={x:0,y:1.45,z:0},h=new Map,u=new Map;function d(b){i=b;let w=n.currentTime;Gr(t.gain,i.muted?0:.88,w,.012);for(let[A,T]of Object.entries(e))Gr(T.gain,(i[A]/100)**1.6,w,.018);r=-1}function f(b,w){let A=h.get(b);return A&&(!A.retry||A.retry>n.currentTime)||(A={},h.set(b,A),fetch("./audio/"+b+".mp3").then(T=>{if(!T.ok)throw new Error(T.statusText);return T.arrayBuffer()}).then(T=>n.decodeAudioData(T)).then(T=>{w&&(A.region=Hd(T,w)),A.buffer=T,r=-1}).catch(T=>{A.retry=n.currentTime+45,console.warn("Audio unavailable",b,T)})),A}function p(b,w){if(!w)return e[b];let A=n.createPanner();return A.panningModel="equalpower",A.rolloffFactor=0,pu(A,w,n.currentTime,!0),A.connect(e[b]),A}function g(b,w,A=1,T="effects",S=1){if(!i?.[T]||i.muted||n.state!=="running")return;let{buffer:E}=f("foley");if(!E)return;let[R,F,D]=Vd[b],k=n.createBufferSource(),N=n.createGain(),Z=p(T,w);k.buffer=E,k.playbackRate.value=S*(.945+.11*Math.random()),N.gain.value=D*A*(w?du(c,w,3,20):1),k.connect(N).connect(Z),k.onended=()=>{N.disconnect(),w&&Z.disconnect()};let O=["stone","wood","earth"].includes(b)&&Math.random()<.5;k.start(0,R+Number(O),F)}function x({key:b,id:w=b,position:A,volume:T},S){let{buffer:E,region:R}=f(b,S||{});if(!E)return!1;let F=u.get(w),D=n.currentTime;if(!F){let k=n.createBufferSource(),N=n.createGain();k.buffer=E,k.loop=!0,k.loopStart=R.loopStart,k.loopEnd=R.loopEnd,N.gain.value=0;let Z=p(S?"music":"ambience",A);k.connect(N).connect(Z),k.onended=()=>{N.disconnect(),A&&Z.disconnect()},k.start(0,S?0:R.loopStart+Math.random()*(R.loopEnd-R.loopStart)),F={src:k,gain:N,dest:Z,music:S},u.set(w,F)}return F.keep=!0,A&&pu(F.dest,A,D),F.volume!==T&&(Gr(F.gain.gain,T,D,S?.56:.14),F.volume=T),!0}function m(b,w,A){let T=n.currentTime;for(let E of u.values())E.keep=!1;let S=uu[s];if(S&&(i.music||u.has("music:"+s))&&!x({key:S.file,id:"music:"+s,volume:S.gain},S))for(let E of u.values())E.music&&(E.keep=!0);if(i.ambience){for(let E of Wd(c,w,A))E.volume>0&&x(E);if(T>=a){let E=b.x<8,R=E&&Math.random()<.35;(R||w<.4)&&g(R?"creak":E?"gull":"bird",{x:E?Math.min(b.x-3,Ce.west-2):b.x+Math.random()*16-8,y:R?1:b.y+5,z:b.z+Math.random()*18-9},R?1:1-w,"ambience"),a=T+12+Math.random()*20}}for(let[E,R]of u)R.keep||(Gr(R.gain.gain,0,T,R.music?.56:.14),R.src.stop(T+(R.music?3.5:.9)),R.music&&h.delete(R.music.file),u.delete(E))}function _(b,w,A,T,S){if(!i||i.muted||n.state!=="running")return;let E=n.currentTime;if(E>=r){let F=o===void 0;r=E+.04;let D=n.listener;Object.assign(c,{x:b.x,y:b.y+1.45,z:b.z}),pu(D,c,E,F);let k=w.matrixWorld.elements,N=Math.hypot(k[8],k[10])||1;D.forwardX?(Gr(D.forwardX,-k[8]/N,E),Gr(D.forwardZ,-k[10]/N,E)):D.setOrientation(-k[8]/N,0,-k[10]/N,0,1,0),f("foley"),m(b,A.night.value,A.fires)}let R=Math.floor(T.phase*2);S&&o!==void 0&&R!==o&&T.blend>.4&&E-l>.19&&(g(Gd(b.x,b.z),null,T.blend*(.79+T.run*.27)),l=E),o=R}function v(b,w,A,T,S,E=0,R="sine"){let F=n.currentTime+E,D=n.createOscillator(),k=n.createGain();D.type=R,D.frequency.setValueAtTime(w,F),D.frequency.exponentialRampToValueAtTime(A,F+S),k.gain.setValueAtTime(1e-4,F),k.gain.exponentialRampToValueAtTime(T,F+.008),k.gain.exponentialRampToValueAtTime(1e-4,F+S),D.connect(k).connect(b),D.start(F),D.stop(F+S+.01)}function y(b,w=!1){if(n.state!=="running")return;let A=p("effects",{x:Kn[0],y:2.6,z:Kn[1]});for(let T=0;T<4;T++)if(b&1<<T)for(let[S,E,R]of[[1,.12,1.4],[2.014,.048,.61],[3.8,.022,.24]]){let F=[392,493.88,587.33,783.99][T]*S;v(A,F,F,w?E*.32:E,w?.1:R,.058*T)}}function M(b,w){if(n.state!=="running")return;if(b!=="grunt")return g(b,w);let A=p("effects",w);v(A,127,58,.067,.33,0,"sawtooth"),v(A,86,47,.07,.32,0,"sawtooth")}return{update:_,ring:y,impact:M,mix:d,sound:g,setMusic(b){(b===null||Object.hasOwn(uu,b))&&s!==b&&(s=b,r=-1)}}}var qd="obol.port.sound.v1",mu=n=>document.getElementById(n);function Yd(){let n=fu(),t,e,i="aegean";try{n=fu(JSON.parse(localStorage.getItem(qd)))}catch{}let s=mu("audioButton"),r=mu("mixer"),a=mu("mute");function o(){s.classList.toggle("silent",n.muted),a.setAttribute("aria-pressed",String(n.muted)),a.textContent=n.muted?"Unmute":"Mute all",t?.mix(n)}function l(){o();try{localStorage.setItem(qd,JSON.stringify(n))}catch{}}function c(){if(!(document.hidden||n.muted))try{e||(e=new AudioContext,t=Xd(e),t.mix(n),t.setMusic(i)),e.state!=="running"&&e.resume().catch(()=>{})}catch{s.disabled=!0,s.title="Audio unavailable in this browser";for(let d of h)document.removeEventListener(d,c,!0)}}let h=["pointerdown","pointerup","keydown","click"];for(let d of h)document.addEventListener(d,c,!0);document.addEventListener("visibilitychange",()=>{e&&(document.hidden?e.suspend().catch(()=>{}):c())});function u(d){r.hidden=!d,s.setAttribute("aria-expanded",String(d))}s.onclick=()=>u(r.hidden),a.onclick=()=>{n.muted=!n.muted,l(),n.muted||c()};for(let d of r.querySelectorAll("input"))d.value=n[d.name],d.oninput=()=>{n[d.name]=Number(d.value),l()};return document.addEventListener("pointerdown",d=>{!r.hidden&&!r.contains(d.target)&&!s.contains(d.target)&&u(!1)}),document.addEventListener("keydown",d=>{d.key==="Escape"&&!r.hidden&&(d.stopPropagation(),u(!1),s.focus())}),document.addEventListener("click",d=>{d.target.closest("button")&&!d.target.closest("#mute")&&t?.sound("tap",null,1,"interface")}),o(),{update:(...d)=>t?.update(...d),impact:(...d)=>t?.impact(...d),ring:(...d)=>t?.ring(...d),play:(...d)=>t?.sound(...d),setMusic(d){i=d,t?.setMusic(d)}}}var Mp=0,Qu=1,Sp=2;var $u=1,Mh=2,os=3,Ts=0,Cn=1,Re=2,Ps=0,jr=1,Lc=2,Ku=3,tf=4,wp=5,lr=100,Tp=101,Ap=102,Ep=103,Cp=104,Rp=200,Ip=201,Pp=202,Lp=203,Ql=204,$l=205,Dp=206,kp=207,Up=208,Np=209,Fp=210,Op=211,Bp=212,zp=213,Vp=214,Sh=0,wh=1,Th=2,Jr=3,Ah=4,Eh=5,Ch=6,Rh=7,ef=0,Hp=1,Gp=2,Ls=0,Wp=1,Xp=2,qp=3,Yp=4,Zp=5,jp=6,Jp=7;var nf=300,no=301,io=302,Ih=303,Ph=304,Dc=306,ss=1e3,ar=1001,Kl=1002,ei=1003,Qp=1004;var kc=1005;var An=1006,Lh=1007;var Ai=1008,sf=1008,Xi=1009,rf=1010,of=1011,da=1012,Dh=1013,mr=1014,qi=1015,gr=1016,kh=1017,Uh=1018,pa=1020,af=35902,cf=35899,lf=1021,hf=1022,Ei=1023,na=1026,ma=1027,ga=1028,Nh=1029,uf=1030,Fh=1031;var Oh=1033,Uc=33776,Nc=33777,Fc=33778,Oc=33779,Bh=35840,zh=35841,Vh=35842,Hh=35843,Gh=36196,Wh=37492,Xh=37496,qh=37808,Yh=37809,Zh=37810,jh=37811,Jh=37812,Qh=37813,$h=37814,Kh=37815,t0=37816,e0=37817,n0=37818,i0=37819,s0=37820,r0=37821,o0=36492,a0=36494,c0=36495,l0=36283,h0=36284,u0=36285,f0=36286;var uc=2300,th=2301,Jl=2302,Hu=2400,Gu=2401,Wu=2402;var $p=3200,d0=3201;var ff=0,Kp=1,Ds="",Je="srgb",Qr="srgb-linear",fc="linear",De="srgb";var Zr=7680;var Xu=519,tm=512,em=513,nm=514,df=515,im=516,sm=517,rm=518,om=519,eh=35044,Bc=35048;var pf="300 es",Bi=2e3,dc=2001;var As=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gu=Math.PI/180,nh=180/Math.PI;function cr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function ye(n,t,e){return Math.max(t,Math.min(e,n))}function I2(n,t){return(n%t+t)%t}function xu(n,t,e){return(1-e)*n+e*t}function is(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Be(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ce=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Es=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==p){let x=1-o,m=l*d+c*f+h*p+u*g,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let M=Math.sqrt(v),b=Math.atan2(M,m*_);x=Math.sin(x*b)/M,o=Math.sin(o*b)/M}let y=o*_;if(l=l*x+d*y,c=c*x+f*y,h=h*x+p*y,u=u*x+g*y,x===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yu.copy(this).projectOnVector(t),this.sub(yu)}reflect(t){return this.sub(yu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yu=new W,Zd=new Es,he=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],g=s[0],x=s[3],m=s[6],_=s[1],v=s[4],y=s[7],M=s[2],b=s[5],w=s[8];return r[0]=a*g+o*_+l*M,r[3]=a*x+o*v+l*b,r[6]=a*m+o*y+l*w,r[1]=c*g+h*_+u*M,r[4]=c*x+h*v+u*b,r[7]=c*m+h*y+u*w,r[2]=d*g+f*_+p*M,r[5]=d*x+f*v+p*b,r[8]=d*m+f*y+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_u.makeScale(t,e)),this}rotate(t){return this.premultiply(_u.makeRotation(-t)),this}translate(t,e){return this.premultiply(_u.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_u=new he;function mf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function pc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function am(){let n=pc("canvas");return n.style.display="block",n}var jd={};function ia(n){n in jd||(jd[n]=!0,console.warn(n))}function cm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Jd=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qd=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P2(){let n={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===De&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===De&&(s.r=ea(s.r),s.g=ea(s.g),s.b=ea(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ds?fc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ia("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ia("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qr]:{primaries:t,whitePoint:i,transfer:fc,toXYZ:Jd,fromXYZ:Qd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:i,transfer:De,toXYZ:Jd,fromXYZ:Qd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),n}var ve=P2();function ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ea(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Oo,ih=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Oo===void 0&&(Oo=pc("canvas")),Oo.width=t.width,Oo.height=t.height;let s=Oo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Oo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ws(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ws(e[i]/255)*255):e[i]=ws(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},L2=0,sa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vu(s[a].image)):r.push(vu(s[a]))}else r=vu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function vu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ih.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var D2=0,bu=new W,qn=class n extends As{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ar,s=ar,r=An,a=Ai,o=Ei,l=Xi,c=n.DEFAULT_ANISOTROPY,h=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D2++}),this.uuid=cr(),this.name="",this.source=new sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bu).x}get height(){return this.source.getSize(bu).y}get depth(){return this.source.getSize(bu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ss:t.x=t.x-Math.floor(t.x);break;case ar:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ss:t.y=t.y-Math.floor(t.y);break;case ar:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=nf;qn.DEFAULT_ANISOTROPY=1;var _e=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],g=l[2],x=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(p+x)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,M=(m+1)/2,b=(h+d)/4,w=(u+g)/4,A=(p+x)/4;return v>y&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=b/i,r=w/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=A/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=w/r,s=A/r),this.set(i,s,r,e),this}let _=Math.sqrt((x-p)*(x-p)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sh=class extends As{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new qn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends sh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},mc=class extends qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rh=class extends qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ni):Ni.fromBufferAttribute(r,a),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Al.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Al.copy(i.boundingBox)),Al.applyMatrix4(t.matrixWorld),this.union(Al)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ec),El.subVectors(this.max,ec),Bo.subVectors(t.a,ec),zo.subVectors(t.b,ec),Vo.subVectors(t.c,ec),er.subVectors(zo,Bo),nr.subVectors(Vo,zo),Wr.subVectors(Bo,Vo);let e=[0,-er.z,er.y,0,-nr.z,nr.y,0,-Wr.z,Wr.y,er.z,0,-er.x,nr.z,0,-nr.x,Wr.z,0,-Wr.x,-er.y,er.x,0,-nr.y,nr.x,0,-Wr.y,Wr.x,0];return!Mu(e,Bo,zo,Vo,El)||(e=[1,0,0,0,1,0,0,0,1],!Mu(e,Bo,zo,Vo,El))?!1:(Cl.crossVectors(er,nr),e=[Cl.x,Cl.y,Cl.z],Mu(e,Bo,zo,Vo,El))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xs=[new W,new W,new W,new W,new W,new W,new W,new W],Ni=new W,Al=new ni,Bo=new W,zo=new W,Vo=new W,er=new W,nr=new W,Wr=new W,ec=new W,El=new W,Cl=new W,Xr=new W;function Mu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Xr.fromArray(n,r);let o=s.x*Math.abs(Xr.x)+s.y*Math.abs(Xr.y)+s.z*Math.abs(Xr.z),l=t.dot(Xr),c=e.dot(Xr),h=i.dot(Xr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var k2=new ni,nc=new W,Su=new W,zi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):k2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nc.subVectors(t,this.center);let e=nc.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(nc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nc.copy(t.center).add(Su)),this.expandByPoint(nc.copy(t.center).sub(Su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ys=new W,wu=new W,Rl=new W,ir=new W,Tu=new W,Il=new W,Au=new W,ra=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ys)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ys.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ys.copy(this.origin).addScaledVector(this.direction,e),ys.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){wu.copy(t).add(e).multiplyScalar(.5),Rl.copy(e).sub(t).normalize(),ir.copy(this.origin).sub(wu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Rl),o=ir.dot(this.direction),l=-ir.dot(Rl),c=ir.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wu).addScaledVector(Rl,d),f}intersectSphere(t,e){ys.subVectors(t.center,this.origin);let i=ys.dot(this.direction),s=ys.dot(ys)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ys)!==null}intersectTriangle(t,e,i,s,r){Tu.subVectors(e,t),Il.subVectors(i,t),Au.crossVectors(Tu,Il);let a=this.direction.dot(Au),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ir.subVectors(this.origin,t);let l=o*this.direction.dot(Il.crossVectors(ir,Il));if(l<0)return null;let c=o*this.direction.dot(Tu.cross(ir));if(c<0||l+c>a)return null;let h=-o*ir.dot(Au);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,p,g,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,g,x)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ho.setFromMatrixColumn(t,0).length(),r=1/Ho.setFromMatrixColumn(t,1).length(),a=1/Ho.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,g=c*u;e[0]=d+g*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,g=c*u;e[0]=d-g*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=g-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U2,t,N2)}lookAt(t,e,i){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),sr.crossVectors(i,hi),sr.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),sr.crossVectors(i,hi)),sr.normalize(),Pl.crossVectors(hi,sr),s[0]=sr.x,s[4]=Pl.x,s[8]=hi.x,s[1]=sr.y,s[5]=Pl.y,s[9]=hi.y,s[2]=sr.z,s[6]=Pl.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],g=i[6],x=i[10],m=i[14],_=i[3],v=i[7],y=i[11],M=i[15],b=s[0],w=s[4],A=s[8],T=s[12],S=s[1],E=s[5],R=s[9],F=s[13],D=s[2],k=s[6],N=s[10],Z=s[14],O=s[3],it=s[7],lt=s[11],rt=s[15];return r[0]=a*b+o*S+l*D+c*O,r[4]=a*w+o*E+l*k+c*it,r[8]=a*A+o*R+l*N+c*lt,r[12]=a*T+o*F+l*Z+c*rt,r[1]=h*b+u*S+d*D+f*O,r[5]=h*w+u*E+d*k+f*it,r[9]=h*A+u*R+d*N+f*lt,r[13]=h*T+u*F+d*Z+f*rt,r[2]=p*b+g*S+x*D+m*O,r[6]=p*w+g*E+x*k+m*it,r[10]=p*A+g*R+x*N+m*lt,r[14]=p*T+g*F+x*Z+m*rt,r[3]=_*b+v*S+y*D+M*O,r[7]=_*w+v*E+y*k+M*it,r[11]=_*A+v*R+y*N+M*lt,r[15]=_*T+v*F+y*Z+M*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],g=t[7],x=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+g*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+x*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+m*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],g=t[13],x=t[14],m=t[15],_=u*x*c-g*d*c+g*l*f-o*x*f-u*l*m+o*d*m,v=p*d*c-h*x*c-p*l*f+a*x*f+h*l*m-a*d*m,y=h*g*c-p*u*c+p*o*f-a*g*f-h*o*m+a*u*m,M=p*u*l-h*g*l-p*o*d+a*g*d+h*o*x-a*u*x,b=e*_+i*v+s*y+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=_*w,t[1]=(g*d*r-u*x*r-g*s*f+i*x*f+u*s*m-i*d*m)*w,t[2]=(o*x*r-g*l*r+g*s*c-i*x*c-o*s*m+i*l*m)*w,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*w,t[4]=v*w,t[5]=(h*x*r-p*d*r+p*s*f-e*x*f-h*s*m+e*d*m)*w,t[6]=(p*l*r-a*x*r-p*s*c+e*x*c+a*s*m-e*l*m)*w,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*w,t[8]=y*w,t[9]=(p*u*r-h*g*r-p*i*f+e*g*f+h*i*m-e*u*m)*w,t[10]=(a*g*r-p*o*r+p*i*c-e*g*c-a*i*m+e*o*m)*w,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*w,t[12]=M*w,t[13]=(h*g*s-p*u*s+p*i*d-e*g*d-h*i*x+e*u*x)*w,t[14]=(p*o*s-a*g*s-p*i*l+e*g*l+a*i*x-e*o*x)*w,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,g=a*h,x=a*u,m=o*u,_=l*c,v=l*h,y=l*u,M=i.x,b=i.y,w=i.z;return s[0]=(1-(g+m))*M,s[1]=(f+y)*M,s[2]=(p-v)*M,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+m))*b,s[6]=(x+_)*b,s[7]=0,s[8]=(p+v)*w,s[9]=(x-_)*w,s[10]=(1-(d+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ho.set(s[0],s[1],s[2]).length(),a=Ho.set(s[4],s[5],s[6]).length(),o=Ho.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Fi.copy(this);let c=1/r,h=1/a,u=1/o;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,e.setFromRotationMatrix(Fi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Bi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===Bi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===dc)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Bi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===Bi)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===dc)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ho=new W,Fi=new me,U2=new W(0,0,0),N2=new W(1,1,1),sr=new W,Pl=new W,hi=new W,$d=new me,Kd=new Es,Vi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kd.setFromEuler(this),this.setFromQuaternion(Kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},F2=0,tp=new W,Go=new Es,_s=new me,Ll=new W,ic=new W,O2=new W,B2=new Es,ep=new W(1,0,0),np=new W(0,1,0),ip=new W(0,0,1),sp={type:"added"},z2={type:"removed"},Wo={type:"childadded",child:null},Eu={type:"childremoved",child:null},_n=class n extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F2++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new Vi,i=new Es,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new he}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Go.setFromAxisAngle(t,e),this.quaternion.multiply(Go),this}rotateOnWorldAxis(t,e){return Go.setFromAxisAngle(t,e),this.quaternion.premultiply(Go),this}rotateX(t){return this.rotateOnAxis(ep,t)}rotateY(t){return this.rotateOnAxis(np,t)}rotateZ(t){return this.rotateOnAxis(ip,t)}translateOnAxis(t,e){return tp.copy(t).applyQuaternion(this.quaternion),this.position.add(tp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ep,t)}translateY(t){return this.translateOnAxis(np,t)}translateZ(t){return this.translateOnAxis(ip,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ll.copy(t):Ll.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ic.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(ic,Ll,this.up):_s.lookAt(Ll,ic,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),Go.setFromRotationMatrix(_s),this.quaternion.premultiply(Go.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sp),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(z2),Eu.child=t,this.dispatchEvent(Eu),Eu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_s.multiply(t.parent.matrixWorld)),t.applyMatrix4(_s),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sp),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,t,O2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,B2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};_n.DEFAULT_UP=new W(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=new W,vs=new W,Cu=new W,bs=new W,Xo=new W,qo=new W,rp=new W,Ru=new W,Iu=new W,Pu=new W,Lu=new _e,Du=new _e,ku=new _e,Ms=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Oi.subVectors(t,e),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Oi.subVectors(s,e),vs.subVectors(i,e),Cu.subVectors(t,e);let a=Oi.dot(Oi),o=Oi.dot(vs),l=Oi.dot(Cu),c=vs.dot(vs),h=vs.dot(Cu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bs.x),l.addScaledVector(a,bs.y),l.addScaledVector(o,bs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Lu.setScalar(0),Du.setScalar(0),ku.setScalar(0),Lu.fromBufferAttribute(t,e),Du.fromBufferAttribute(t,i),ku.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lu,r.x),a.addScaledVector(Du,r.y),a.addScaledVector(ku,r.z),a}static isFrontFacing(t,e,i,s){return Oi.subVectors(i,e),vs.subVectors(t,e),Oi.cross(vs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Oi.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Xo.subVectors(s,i),qo.subVectors(r,i),Ru.subVectors(t,i);let l=Xo.dot(Ru),c=qo.dot(Ru);if(l<=0&&c<=0)return e.copy(i);Iu.subVectors(t,s);let h=Xo.dot(Iu),u=qo.dot(Iu);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Xo,a);Pu.subVectors(t,r);let f=Xo.dot(Pu),p=qo.dot(Pu);if(p>=0&&f<=p)return e.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(qo,o);let x=h*p-f*u;if(x<=0&&u-h>=0&&f-p>=0)return rp.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(rp,o);let m=1/(x+g+d);return a=g*m,o=d*m,e.copy(i).addScaledVector(Xo,a).addScaledVector(qo,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Dl={h:0,s:0,l:0};function Uu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=I2(t,1),e=ye(e,0,1),i=ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Uu(a,r,t+1/3),this.g=Uu(a,r,t),this.b=Uu(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=lm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}copyLinearToSRGB(t){return this.r=ea(t.r),this.g=ea(t.g),this.b=ea(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ve.workingToColorSpace(kn.copy(this),t),Math.round(ye(kn.r*255,0,255))*65536+Math.round(ye(kn.g*255,0,255))*256+Math.round(ye(kn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(kn.copy(this),e);let i=kn.r,s=kn.g,r=kn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=Je){ve.workingToColorSpace(kn.copy(this),t);let e=kn.r,i=kn.g,s=kn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(rr),this.setHSL(rr.h+t,rr.s+e,rr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(rr),t.getHSL(Dl);let i=xu(rr.h,Dl.h,e),s=xu(rr.s,Dl.s,e),r=xu(rr.l,Dl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Gt;Gt.NAMES=lm;var V2=0,Hi=class extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V2++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=jr,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=$l,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==jr&&(i.blending=this.blending),this.side!==Ts&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ql&&(i.blendSrc=this.blendSrc),this.blendDst!==$l&&(i.blendDst=this.blendDst),this.blendEquation!==lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ke=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var cn=new W,kl=new ce,H2=0,Qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=eh,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)kl.fromBufferAttribute(this,e),kl.applyMatrix3(t),this.setXY(e,kl.x,kl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=is(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=is(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=is(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=is(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eh&&(t.usage=this.usage),t}};var gc=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xc=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var re=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},G2=0,wi=new me,Nu=new _n,Yo=new W,ui=new ni,sc=new ni,yn=new W,Me=class n extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G2++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mf(t)?xc:gc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new he().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return Nu.lookAt(t),Nu.updateMatrix(),this.applyMatrix4(Nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yo).negate(),this.translate(Yo.x,Yo.y,Yo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sc.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(ui.min,sc.min),ui.expandByPoint(yn),yn.addVectors(ui.max,sc.max),ui.expandByPoint(yn)):(ui.expandByPoint(sc.min),ui.expandByPoint(sc.max))}ui.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yn.fromBufferAttribute(o,c),l&&(Yo.fromBufferAttribute(t,c),yn.add(Yo)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new W,l[A]=new W;let c=new W,h=new W,u=new W,d=new ce,f=new ce,p=new ce,g=new W,x=new W;function m(A,T,S){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let E=1/(f.x*p.y-p.x*f.y);isFinite(E)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(E),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(E),o[A].add(g),o[T].add(g),o[S].add(g),l[A].add(x),l[T].add(x),l[S].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,T=_.length;A<T;++A){let S=_[A],E=S.start,R=S.count;for(let F=E,D=E+R;F<D;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new W,y=new W,M=new W,b=new W;function w(A){M.fromBufferAttribute(s,A),b.copy(M);let T=o[A];v.copy(T),v.sub(M.multiplyScalar(M.dot(T))).normalize(),y.crossVectors(b,T);let E=y.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,E)}for(let A=0,T=_.length;A<T;++A){let S=_[A],E=S.start,R=S.count;for(let F=E,D=E+R;F<D;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),g=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},op=new me,qr=new ra,Ul=new zi,ap=new W,Nl=new W,Fl=new W,Ol=new W,Fu=new W,Bl=new W,cp=new W,zl=new W,ge=class extends _n{constructor(t=new Me,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Fu.fromBufferAttribute(u,t),a?Bl.addScaledVector(Fu,h):Bl.addScaledVector(Fu.sub(e),h))}e.add(Bl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(r),qr.copy(t.ray).recast(t.near),!(Ul.containsPoint(qr.origin)===!1&&(qr.intersectSphere(Ul,ap)===null||qr.origin.distanceToSquared(ap)>(t.far-t.near)**2))&&(op.copy(r).invert(),qr.copy(t.ray).applyMatrix4(op),!(i.boundingBox!==null&&qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let x=d[p],m=a[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let y=_,M=v;y<M;y+=3){let b=o.getX(y),w=o.getX(y+1),A=o.getX(y+2);s=Vl(this,m,t,i,c,h,u,b,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let x=p,m=g;x<m;x+=3){let _=o.getX(x),v=o.getX(x+1),y=o.getX(x+2);s=Vl(this,a,t,i,c,h,u,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let x=d[p],m=a[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let y=_,M=v;y<M;y+=3){let b=y,w=y+1,A=y+2;s=Vl(this,m,t,i,c,h,u,b,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let x=p,m=g;x<m;x+=3){let _=x,v=x+1,y=x+2;s=Vl(this,a,t,i,c,h,u,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function W2(n,t,e,i,s,r,a,o){let l;if(t.side===Cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ts,o),l===null)return null;zl.copy(o),zl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(zl);return c<e.near||c>e.far?null:{distance:c,point:zl.clone(),object:n}}function Vl(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Nl),n.getVertexPosition(l,Fl),n.getVertexPosition(c,Ol);let h=W2(n,t,e,i,Nl,Fl,Ol,cp);if(h){let u=new W;Ms.getBarycoord(cp,Nl,Fl,Ol,u),s&&(h.uv=Ms.getInterpolatedAttribute(s,o,l,c,u,new ce)),r&&(h.uv1=Ms.getInterpolatedAttribute(r,o,l,c,u,new ce)),a&&(h.normal=Ms.getInterpolatedAttribute(a,o,l,c,u,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new W,materialIndex:0};Ms.getNormal(Nl,Fl,Ol,d.normal),h.face=d,h.barycoord=u}return h}var hr=class n extends Me{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function p(g,x,m,_,v,y,M,b,w,A,T){let S=y/w,E=M/A,R=y/2,F=M/2,D=b/2,k=w+1,N=A+1,Z=0,O=0,it=new W;for(let lt=0;lt<N;lt++){let rt=lt*E-F;for(let _t=0;_t<k;_t++){let Mt=_t*S-R;it[g]=Mt*_,it[x]=rt*v,it[m]=D,c.push(it.x,it.y,it.z),it[g]=0,it[x]=0,it[m]=b>0?1:-1,h.push(it.x,it.y,it.z),u.push(_t/w),u.push(1-lt/A),Z+=1}}for(let lt=0;lt<A;lt++)for(let rt=0;rt<w;rt++){let _t=d+rt+k*lt,Mt=d+rt+k*(lt+1),Y=d+(rt+1)+k*(lt+1),j=d+(rt+1)+k*lt;l.push(_t,Mt,j),l.push(Mt,Y,j),O+=6}o.addGroup(f,O,T),f+=O,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function so(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Un(n){let t={};for(let e=0;e<n.length;e++){let i=so(n[e]);for(let s in i)t[s]=i[s]}return t}function X2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function gf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var p0={clone:so,merge:Un},q2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q2,this.fragmentShader=Y2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=so(t.uniforms),this.uniformsGroups=X2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},yc=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},or=new W,lp=new ce,hp=new ce,pn=class extends yc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nh*2*Math.atan(Math.tan(gu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(or.x,or.y).multiplyScalar(-t/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(or.x,or.y).multiplyScalar(-t/or.z)}getViewSize(t,e){return this.getViewBounds(t,lp,hp),e.subVectors(hp,lp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zo=-90,jo=1,oh=class extends _n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Zo,jo,t,e);s.layers=this.layers,this.add(s);let r=new pn(Zo,jo,t,e);r.layers=this.layers,this.add(r);let a=new pn(Zo,jo,t,e);a.layers=this.layers,this.add(a);let o=new pn(Zo,jo,t,e);o.layers=this.layers,this.add(o);let l=new pn(Zo,jo,t,e);l.layers=this.layers,this.add(l);let c=new pn(Zo,jo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},_c=class extends qn{constructor(t=[],e=no,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ah=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new _c(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hr(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:so(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Ps});r.uniforms.tEquirect.value=e;let a=new ge(s,r),o=e.minFilter;return e.minFilter===Ai&&(e.minFilter=An),new oh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ss=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z2={type:"move"},aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,i),m=this._getHandJoint(c,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Z2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ss;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var vc=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cs=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ch=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=eh,this.updateRanges=[],this.version=0,this.uuid=cr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xn=new W,bc=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix4(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyNormalMatrix(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.transformDirection(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=is(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Be(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=is(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=is(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=is(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=is(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),s=Be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ca=class extends Hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jo,rc=new W,Qo=new W,$o=new W,Ko=new ce,oc=new ce,hm=new me,Hl=new W,ac=new W,Gl=new W,up=new ce,Ou=new ce,fp=new ce,Mc=class extends _n{constructor(t=new ca){if(super(),this.isSprite=!0,this.type="Sprite",Jo===void 0){Jo=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ch(e,5);Jo.setIndex([0,1,2,0,2,3]),Jo.setAttribute("position",new bc(i,3,0,!1)),Jo.setAttribute("uv",new bc(i,2,3,!1))}this.geometry=Jo,this.material=t,this.center=new ce(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qo.setFromMatrixScale(this.matrixWorld),hm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$o.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qo.multiplyScalar(-$o.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Wl(Hl.set(-.5,-.5,0),$o,a,Qo,s,r),Wl(ac.set(.5,-.5,0),$o,a,Qo,s,r),Wl(Gl.set(.5,.5,0),$o,a,Qo,s,r),up.set(0,0),Ou.set(1,0),fp.set(1,1);let o=t.ray.intersectTriangle(Hl,ac,Gl,!1,rc);if(o===null&&(Wl(ac.set(-.5,.5,0),$o,a,Qo,s,r),Ou.set(0,1),o=t.ray.intersectTriangle(Hl,Gl,ac,!1,rc),o===null))return;let l=t.ray.origin.distanceTo(rc);l<t.near||l>t.far||e.push({distance:l,point:rc.clone(),uv:Ms.getInterpolation(rc,Hl,ac,Gl,up,Ou,fp,new ce),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Wl(n,t,e,i,s,r){Ko.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(oc.x=r*Ko.x-s*Ko.y,oc.y=s*Ko.x+r*Ko.y):oc.copy(Ko),n.copy(t),n.x+=oc.x,n.y+=oc.y,n.applyMatrix4(hm)}var rs=class extends qn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ei,h=ei,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sc=class extends Qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ta=new me,dp=new me,Xl=[],pp=new ni,j2=new me,cc=new ge,lc=new zi,wc=class extends ge{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,j2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ta),pp.copy(t.boundingBox).applyMatrix4(ta),this.boundingBox.union(pp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ta),lc.copy(t.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(lc)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(cc.geometry=this.geometry,cc.material=this.material,cc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lc.copy(this.boundingSphere),lc.applyMatrix4(i),t.ray.intersectsSphere(lc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ta),dp.multiplyMatrices(i,ta),cc.matrixWorld=dp,cc.raycast(t,Xl);for(let a=0,o=Xl.length;a<o;a++){let l=Xl[a];l.instanceId=r,l.object=this,e.push(l)}Xl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rs(new Float32Array(s*this.count),s,this.count,ga,qi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bu=new W,J2=new W,Q2=new he,ti=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Bu.subVectors(i,e).cross(J2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Bu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Q2.getNormalMatrix(t),s=this.coplanarPoint(Bu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yr=new zi,$2=new ce(.5,.5),ql=new W,la=class{constructor(t=new ti,e=new ti,i=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],x=r[10],m=r[11],_=r[12],v=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-a,f-h,m-p,M-_).normalize(),s[1].setComponents(c+a,f+h,m+p,M+_).normalize(),s[2].setComponents(c+o,f+u,m+g,M+v).normalize(),s[3].setComponents(c-o,f-u,m-g,M-v).normalize(),i)s[4].setComponents(l,d,x,y).normalize(),s[5].setComponents(c-l,f-d,m-x,M-y).normalize();else if(s[4].setComponents(c-l,f-d,m-x,M-y).normalize(),e===Bi)s[5].setComponents(c+l,f+d,m+x,M+y).normalize();else if(e===dc)s[5].setComponents(l,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(t){Yr.center.set(0,0,0);let e=$2.distanceTo(t.center);return Yr.radius=.7071067811865476+e,Yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ql.x=s.normal.x>0?t.max.x:t.min.x,ql.y=s.normal.y>0?t.max.y:t.min.y,ql.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ql)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $r=class extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mp=new me,qu=new ra,Yl=new zi,Zl=new W,ur=class extends _n{constructor(t=new Me,e=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yl.copy(i.boundingSphere),Yl.applyMatrix4(s),Yl.radius+=r,t.ray.intersectsSphere(Yl)===!1)return;mp.copy(s).invert(),qu.copy(t.ray).applyMatrix4(mp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,g=f;p<g;p++){let x=c.getX(p);Zl.fromBufferAttribute(u,x),gp(Zl,x,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,g=f;p<g;p++)Zl.fromBufferAttribute(u,p),gp(Zl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gp(n,t,e,i,s,r,a){let o=qu.distanceSqToPoint(n);if(o<e){let l=new W;qu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var En=class extends qn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tc=class extends qn{constructor(t,e,i=mr,s,r,a,o=ei,l=ei,c,h=na,u=1){if(h!==na&&h!==ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ac=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Kr=class n extends Me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new W,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ec=class n extends Me{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,g=[],x=i/2,m=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function _(){let y=new W,M=new W,b=0,w=(e-t)/i;for(let A=0;A<=r;A++){let T=[],S=A/r,E=S*(e-t)+t;for(let R=0;R<=s;R++){let F=R/s,D=F*l+o,k=Math.sin(D),N=Math.cos(D);M.x=E*k,M.y=-S*i+x,M.z=E*N,u.push(M.x,M.y,M.z),y.set(k,w,N).normalize(),d.push(y.x,y.y,y.z),f.push(F,1-S),T.push(p++)}g.push(T)}for(let A=0;A<s;A++)for(let T=0;T<r;T++){let S=g[T][A],E=g[T+1][A],R=g[T+1][A+1],F=g[T][A+1];(t>0||T!==0)&&(h.push(S,E,F),b+=3),(e>0||T!==r-1)&&(h.push(E,R,F),b+=3)}c.addGroup(m,b,0),m+=b}function v(y){let M=p,b=new ce,w=new W,A=0,T=y===!0?t:e,S=y===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,x*S,0),d.push(0,S,0),f.push(.5,.5),p++;let E=p;for(let R=0;R<=s;R++){let D=R/s*l+o,k=Math.cos(D),N=Math.sin(D);w.x=T*N,w.y=x*S,w.z=T*k,u.push(w.x,w.y,w.z),d.push(0,S,0),b.x=k*.5+.5,b.y=N*.5*S+.5,f.push(b.x,b.y),p++}for(let R=0;R<s;R++){let F=M+R,D=E+R;y===!0?h.push(D,D+1,F):h.push(D+1,D,F),A+=3}c.addGroup(m,A,y===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var lh=class n extends Me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new W,y=new W,M=new W;for(let b=0;b<e.length;b+=3)f(e[b+0],v),f(e[b+1],y),f(e[b+2],M),l(v,y,M,_)}function l(_,v,y,M){let b=M+1,w=[];for(let A=0;A<=b;A++){w[A]=[];let T=_.clone().lerp(y,A/b),S=v.clone().lerp(y,A/b),E=b-A;for(let R=0;R<=E;R++)R===0&&A===b?w[A][R]=T:w[A][R]=T.clone().lerp(S,R/E)}for(let A=0;A<b;A++)for(let T=0;T<2*(b-A)-1;T++){let S=Math.floor(T/2);T%2===0?(d(w[A][S+1]),d(w[A+1][S]),d(w[A][S])):(d(w[A][S+1]),d(w[A+1][S+1]),d(w[A+1][S]))}}function c(_){let v=new W;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new W;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=x(_)/2/Math.PI+.5,M=m(_)/Math.PI+.5;a.push(y,1-M)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let v=a[_+0],y=a[_+2],M=a[_+4],b=Math.max(v,y,M),w=Math.min(v,y,M);b>.9&&w<.1&&(v<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),M<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function p(){let _=new W,v=new W,y=new W,M=new W,b=new ce,w=new ce,A=new ce;for(let T=0,S=0;T<r.length;T+=9,S+=6){_.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),b.set(a[S+0],a[S+1]),w.set(a[S+2],a[S+3]),A.set(a[S+4],a[S+5]),M.copy(_).add(v).add(y).divideScalar(3);let E=x(M);g(b,S+0,_,E),g(w,S+2,v,E),g(A,S+4,y,E)}}function g(_,v,y,M){M<0&&_.x===1&&(a[v]=_.x-1),y.x===0&&y.z===0&&(a[v]=M/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var fr=class n extends lh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ln=class n extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],g=[],x=[];for(let m=0;m<h;m++){let _=m*d-a;for(let v=0;v<c;v++){let y=v*u-r;p.push(y,-_,0),g.push(0,0,1),x.push(v/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let v=_+c*m,y=_+c*(m+1),M=_+1+c*(m+1),b=_+1+c*m;f.push(v,y,b),f.push(y,M,b)}this.setIndex(f),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(g,3)),this.setAttribute("uv",new re(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Gi=class n extends Me{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new W,p=new ce;for(let g=0;g<=s;g++){for(let x=0;x<=i;x++){let m=r+x/i*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let g=0;g<s;g++){let x=g*(i+1);for(let m=0;m<i;m++){let _=m+x,v=_,y=_+i+1,M=_+i+2,b=_+1;o.push(v,y,b),o.push(y,M,b)}}this.setIndex(o),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var to=class n extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new W,d=new W,f=[],p=[],g=[],x=[];for(let m=0;m<=i;m++){let _=[],v=m/i,y=0;m===0&&a===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let b=M/e;u.x=-t*Math.cos(s+b*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+b*r)*Math.sin(a+v*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),x.push(b+y,1-v),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let v=h[m][_+1],y=h[m][_],M=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&f.push(v,y,b),(m!==i-1||l<Math.PI)&&f.push(y,M,b)}this.setIndex(f),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(g,3)),this.setAttribute("uv",new re(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Cc=class n extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new W,u=new W,d=new W;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){let g=p/s*r,x=f/i*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){let g=(s+1)*f+p-1,x=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,_=(s+1)*f+p;a.push(g,x,_),a.push(x,m,_)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Rc=class extends Hi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Gt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var ii=class extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ff,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ha=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hh=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function jl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function K2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var eo=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uh=class extends eo{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gu:r=t,o=2*e-i;break;case Wu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gu:a=t,l=2*i-e;break;case Wu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),g=p*p,x=g*p,m=-d*x+2*d*g-d*p,_=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*p+1,v=(-1-f)*x+(1.5+f)*g+.5*p,y=f*x-f*g;for(let M=0;M!==o;++M)r[M]=m*a[h+M]+_*a[c+M]+v*a[l+M]+y*a[u+M];return r}},fh=class extends eo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},dh=class extends eo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jl(e,this.TimeBufferType),this.values=jl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:jl(t.times,Array),values:jl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case uc:e=this.InterpolantFactoryMethodDiscrete;break;case th:e=this.InterpolantFactoryMethodLinear;break;case Jl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uc;case this.InterpolantFactoryMethodLinear:return th;case this.InterpolantFactoryMethodSmooth:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&K2(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let g=e[u+p];if(g!==e[d+p]||g!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=th;var dr=class extends fi{constructor(t,e,i){super(t,e,i)}};dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=uc;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};ph.prototype.ValueTypeName="color";var mh=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};mh.prototype.ValueTypeName="number";var gh=class extends eo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Es.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ic=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new gh(this.times,this.values,this.getValueSize(),t)}};Ic.prototype.ValueTypeName="quaternion";Ic.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends fi{constructor(t,e,i){super(t,e,i)}};pr.prototype.ValueTypeName="string";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=uc;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};xh.prototype.ValueTypeName="vector";var yh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},um=new yh,_h=class{constructor(t){this.manager=t!==void 0?t:um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};_h.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Rs=class extends ua{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zu=new me,xp=new W,yp=new W,vh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new la,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;xp.setFromMatrixPosition(t.matrixWorld),e.position.copy(xp),yp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yp),e.updateMatrixWorld(),zu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _p=new me,hc=new W,Vu=new W,Yu=class extends vh{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),hc.setFromMatrixPosition(t.matrixWorld),i.position.copy(hc),Vu.copy(i.position),Vu.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Vu),i.updateMatrixWorld(),s.makeTranslation(-hc.x,-hc.y,-hc.z),_p.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_p,i.coordinateSystem,i.reversedDepth)}},fa=class extends ua{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Yu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Is=class extends yc{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zu=class extends vh{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Zu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var bh=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var xf="\\[\\]\\.:\\/",tx=new RegExp("["+xf+"]","g"),yf="[^"+xf+"]",ex="[^"+xf.replace("\\.","")+"]",nx=/((?:WC+[\/:])*)/.source.replace("WC",yf),ix=/(WCOD+)?/.source.replace("WCOD",ex),sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),rx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),ox=new RegExp("^"+nx+ix+sx+rx+"$"),ax=["material","materials","bones","map"],ju=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(t){let e=ox.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ax.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=ju;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v4=new Float32Array(1);var vp=new me,Pc=class{constructor(t,e,i=0,s=1/0){this.ray=new ra(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vp),this}intersectObject(t,e=!0,i=[]){return Ju(t,this,i,e),i.sort(bp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ju(t[s],this,i,e);return i.sort(bp),i}};function bp(n,t){return n.distance-t.distance}function Ju(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Ju(r[a],t,e,!0)}}function _f(n,t,e,i){let s=cx(i);switch(e){case lf:return n*t;case ga:return n*t/s.components*s.byteLength;case Nh:return n*t/s.components*s.byteLength;case uf:return n*t*2/s.components*s.byteLength;case Fh:return n*t*2/s.components*s.byteLength;case hf:return n*t*3/s.components*s.byteLength;case Ei:return n*t*4/s.components*s.byteLength;case Oh:return n*t*4/s.components*s.byteLength;case Uc:case Nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fc:case Oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zh:case Hh:return Math.max(n,16)*Math.max(t,8)/4;case Bh:case Vh:return Math.max(n,8)*Math.max(t,8)/2;case Gh:case Wh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case jh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Qh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $h:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case t0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case e0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case n0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case i0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case s0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case r0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case o0:case a0:case c0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case l0:case h0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case u0:case f0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cx(n){switch(n){case Xi:case rf:return{byteLength:1,components:1};case da:case of:case gr:return{byteLength:2,components:1};case kh:case Uh:return{byteLength:2,components:4};case mr:case Dh:case qi:return{byteLength:4,components:1};case af:case cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Um(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function hx(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],g=u[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let g=u[f];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ux=`#ifdef USE_ALPHAHASH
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
}`,pe={alphahash_fragment:ux,alphahash_pars_fragment:fx,alphamap_fragment:dx,alphamap_pars_fragment:px,alphatest_fragment:mx,alphatest_pars_fragment:gx,aomap_fragment:xx,aomap_pars_fragment:yx,batching_pars_vertex:_x,batching_vertex:vx,begin_vertex:bx,beginnormal_vertex:Mx,bsdfs:Sx,iridescence_fragment:wx,bumpmap_pars_fragment:Tx,clipping_planes_fragment:Ax,clipping_planes_pars_fragment:Ex,clipping_planes_pars_vertex:Cx,clipping_planes_vertex:Rx,color_fragment:Ix,color_pars_fragment:Px,color_pars_vertex:Lx,color_vertex:Dx,common:kx,cube_uv_reflection_fragment:Ux,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Fx,displacementmap_vertex:Ox,emissivemap_fragment:Bx,emissivemap_pars_fragment:zx,colorspace_fragment:Vx,colorspace_pars_fragment:Hx,envmap_fragment:Gx,envmap_common_pars_fragment:Wx,envmap_pars_fragment:Xx,envmap_pars_vertex:qx,envmap_physical_pars_fragment:iy,envmap_vertex:Yx,fog_vertex:Zx,fog_pars_vertex:jx,fog_fragment:Jx,fog_pars_fragment:Qx,gradientmap_pars_fragment:$x,lightmap_pars_fragment:Kx,lights_lambert_fragment:ty,lights_lambert_pars_fragment:ey,lights_pars_begin:ny,lights_toon_fragment:sy,lights_toon_pars_fragment:ry,lights_phong_fragment:oy,lights_phong_pars_fragment:ay,lights_physical_fragment:cy,lights_physical_pars_fragment:ly,lights_fragment_begin:hy,lights_fragment_maps:uy,lights_fragment_end:fy,logdepthbuf_fragment:dy,logdepthbuf_pars_fragment:py,logdepthbuf_pars_vertex:my,logdepthbuf_vertex:gy,map_fragment:xy,map_pars_fragment:yy,map_particle_fragment:_y,map_particle_pars_fragment:vy,metalnessmap_fragment:by,metalnessmap_pars_fragment:My,morphinstance_vertex:Sy,morphcolor_vertex:wy,morphnormal_vertex:Ty,morphtarget_pars_vertex:Ay,morphtarget_vertex:Ey,normal_fragment_begin:Cy,normal_fragment_maps:Ry,normal_pars_fragment:Iy,normal_pars_vertex:Py,normal_vertex:Ly,normalmap_pars_fragment:Dy,clearcoat_normal_fragment_begin:ky,clearcoat_normal_fragment_maps:Uy,clearcoat_pars_fragment:Ny,iridescence_pars_fragment:Fy,opaque_fragment:Oy,packing:By,premultiplied_alpha_fragment:zy,project_vertex:Vy,dithering_fragment:Hy,dithering_pars_fragment:Gy,roughnessmap_fragment:Wy,roughnessmap_pars_fragment:Xy,shadowmap_pars_fragment:qy,shadowmap_pars_vertex:Yy,shadowmap_vertex:Zy,shadowmask_pars_fragment:jy,skinbase_vertex:Jy,skinning_pars_vertex:Qy,skinning_vertex:$y,skinnormal_vertex:Ky,specularmap_fragment:t3,specularmap_pars_fragment:e3,tonemapping_fragment:n3,tonemapping_pars_fragment:i3,transmission_fragment:s3,transmission_pars_fragment:r3,uv_pars_fragment:o3,uv_pars_vertex:a3,uv_vertex:c3,worldpos_vertex:l3,background_vert:h3,background_frag:u3,backgroundCube_vert:f3,backgroundCube_frag:d3,cube_vert:p3,cube_frag:m3,depth_vert:g3,depth_frag:x3,distanceRGBA_vert:y3,distanceRGBA_frag:_3,equirect_vert:v3,equirect_frag:b3,linedashed_vert:M3,linedashed_frag:S3,meshbasic_vert:w3,meshbasic_frag:T3,meshlambert_vert:A3,meshlambert_frag:E3,meshmatcap_vert:C3,meshmatcap_frag:R3,meshnormal_vert:I3,meshnormal_frag:P3,meshphong_vert:L3,meshphong_frag:D3,meshphysical_vert:k3,meshphysical_frag:U3,meshtoon_vert:N3,meshtoon_frag:F3,points_vert:O3,points_frag:B3,shadow_vert:z3,shadow_frag:V3,sprite_vert:H3,sprite_frag:G3},Ft={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},as={basic:{uniforms:Un([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Un([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Gt(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Un([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Un([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Un([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Gt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Un([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Un([Ft.points,Ft.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Un([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Un([Ft.common,Ft.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Un([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Un([Ft.sprite,Ft.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Un([Ft.common,Ft.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Un([Ft.lights,Ft.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};as.physical={uniforms:Un([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var m0={r:0,b:0,g:0},ro=new Vi,W3=new me;function X3(n,t,e,i,s,r,a){let o=new Gt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,M=p(v);M===null?m(o,l):M&&M.isColor&&(m(M,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,y){let M=p(y);M&&(M.isCubeTexture||M.mapping===Dc)?(h===void 0&&(h=new ge(new hr(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:so(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ro.copy(y.backgroundRotation),ro.x*=-1,ro.y*=-1,ro.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W3.makeRotationFromEuler(ro)),h.material.toneMapped=ve.getTransfer(M.colorSpace)!==De,(u!==M||d!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ge(new ln(2,2),new vn({name:"BackgroundMaterial",uniforms:so(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ve.getTransfer(M.colorSpace)!==De,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,y){v.getRGB(m0,gf(n)),i.buffers.color.setClear(m0.r,m0.g,m0.b,y,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(o,l)},render:g,addToRenderList:x,dispose:_}}function q3(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(S,E,R,F,D){let k=!1,N=u(F,R,E);r!==N&&(r=N,c(r.object)),k=f(S,F,R,D),k&&p(S,F,R,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(S,E,R,F),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,E,R){let F=R.wireframe===!0,D=i[S.id];D===void 0&&(D={},i[S.id]=D);let k=D[E.id];k===void 0&&(k={},D[E.id]=k);let N=k[F];return N===void 0&&(N=d(l()),k[F]=N),N}function d(S){let E=[],R=[],F=[];for(let D=0;D<e;D++)E[D]=0,R[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:F,object:S,attributes:{},index:null}}function f(S,E,R,F){let D=r.attributes,k=E.attributes,N=0,Z=R.getAttributes();for(let O in Z)if(Z[O].location>=0){let lt=D[O],rt=k[O];if(rt===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),lt===void 0||lt.attribute!==rt||rt&&lt.data!==rt.data)return!0;N++}return r.attributesNum!==N||r.index!==F}function p(S,E,R,F){let D={},k=E.attributes,N=0,Z=R.getAttributes();for(let O in Z)if(Z[O].location>=0){let lt=k[O];lt===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor));let rt={};rt.attribute=lt,lt&&lt.data&&(rt.data=lt.data),D[O]=rt,N++}r.attributes=D,r.attributesNum=N,r.index=F}function g(){let S=r.newAttributes;for(let E=0,R=S.length;E<R;E++)S[E]=0}function x(S){m(S,0)}function m(S,E){let R=r.newAttributes,F=r.enabledAttributes,D=r.attributeDivisors;R[S]=1,F[S]===0&&(n.enableVertexAttribArray(S),F[S]=1),D[S]!==E&&(n.vertexAttribDivisor(S,E),D[S]=E)}function _(){let S=r.newAttributes,E=r.enabledAttributes;for(let R=0,F=E.length;R<F;R++)E[R]!==S[R]&&(n.disableVertexAttribArray(R),E[R]=0)}function v(S,E,R,F,D,k,N){N===!0?n.vertexAttribIPointer(S,E,R,D,k):n.vertexAttribPointer(S,E,R,F,D,k)}function y(S,E,R,F){g();let D=F.attributes,k=R.getAttributes(),N=E.defaultAttributeValues;for(let Z in k){let O=k[Z];if(O.location>=0){let it=D[Z];if(it===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),it!==void 0){let lt=it.normalized,rt=it.itemSize,_t=t.get(it);if(_t===void 0)continue;let Mt=_t.buffer,Y=_t.type,j=_t.bytesPerElement,z=Y===n.INT||Y===n.UNSIGNED_INT||it.gpuType===Dh;if(it.isInterleavedBufferAttribute){let B=it.data,nt=B.stride,mt=it.offset;if(B.isInstancedInterleavedBuffer){for(let at=0;at<O.locationSize;at++)m(O.location+at,B.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let at=0;at<O.locationSize;at++)x(O.location+at);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let at=0;at<O.locationSize;at++)v(O.location+at,rt/O.locationSize,Y,lt,nt*j,(mt+rt/O.locationSize*at)*j,z)}else{if(it.isInstancedBufferAttribute){for(let B=0;B<O.locationSize;B++)m(O.location+B,it.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let B=0;B<O.locationSize;B++)x(O.location+B);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let B=0;B<O.locationSize;B++)v(O.location+B,rt/O.locationSize,Y,lt,rt*j,rt/O.locationSize*B*j,z)}}else if(N!==void 0){let lt=N[Z];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(O.location,lt);break;case 3:n.vertexAttrib3fv(O.location,lt);break;case 4:n.vertexAttrib4fv(O.location,lt);break;default:n.vertexAttrib1fv(O.location,lt)}}}}_()}function M(){A();for(let S in i){let E=i[S];for(let R in E){let F=E[R];for(let D in F)h(F[D].object),delete F[D];delete E[R]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;let E=i[S.id];for(let R in E){let F=E[R];for(let D in F)h(F[D].object),delete F[D];delete E[R]}delete i[S.id]}function w(S){for(let E in i){let R=i[E];if(R[S.id]===void 0)continue;let F=R[S.id];for(let D in F)h(F[D].object),delete F[D];delete R[S.id]}}function A(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function Y3(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g]*d[g];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Z3(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Ei&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let A=w===gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Xi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==qi&&!A)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:M,maxSamples:b}}function j3(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ti,o=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let _=r?0:i,v=_*4,y=m.clippingState||null;l.value=y,y=h(p,d,v,f);for(let M=0;M!==v;++M)y[M]=e[M];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,p!==!0||x===null){let m=f+g*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<m)&&(x=new Float32Array(m));for(let v=0,y=f;v!==g;++v,y+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(x,y),x[y+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function J3(n){let t=new WeakMap;function e(a,o){return o===Ih?a.mapping=no:o===Ph&&(a.mapping=io),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ih||o===Ph)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ah(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ya=4,fm=[.125,.215,.35,.446,.526,.582],co=20,vf=new Is,dm=new Gt,bf=null,Mf=0,Sf=0,wf=!1,ao=(1+Math.sqrt(5))/2,xa=1/ao,pm=[new W(-ao,xa,0),new W(ao,xa,0),new W(-xa,0,ao),new W(xa,0,ao),new W(0,ao,-xa),new W(0,ao,xa),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Q3=new W,y0=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Q3}=r;bf=this._renderer.getRenderTarget(),Mf=this._renderer.getActiveCubeFace(),Sf=this._renderer.getActiveMipmapLevel(),wf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bf,Mf,Sf),this._renderer.xr.enabled=wf,t.scissorTest=!1,g0(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===no||t.mapping===io?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bf=this._renderer.getRenderTarget(),Mf=this._renderer.getActiveCubeFace(),Sf=this._renderer.getActiveMipmapLevel(),wf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:gr,format:Ei,colorSpace:Qr,depthBuffer:!1},s=mm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mm(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$3(r)),this._blurMaterial=K3(r,t,e)}return s}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,vf)}_sceneToCubeUV(t,e,i,s,r){let l=new pn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(dm),u.toneMapping=Ls,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new ke({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),x=new ge(new hr,g),m=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,m=!0):(g.color.copy(dm),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let M=this._cubeSize;g0(s,y*M,v>2?M:0,M,M),u.setRenderTarget(s),m&&u.render(x,l),u.render(t,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===no||t.mapping===io;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;g0(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,vf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=pm[(s-r-1)%pm.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ge(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*co-1),g=r/p,x=isFinite(r)?1+Math.floor(h*g):co;x>co&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${co}`);let m=[],_=0;for(let w=0;w<co;++w){let A=w/g,T=Math.exp(-A*A/2);m.push(T),w===0?_+=T:w<x&&(_+=2*T)}for(let w=0;w<m.length;w++)m[w]=m[w]/_;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-i;let y=this._sizeLods[s],M=3*y*(s>v-ya?s-v+ya:0),b=4*(this._cubeSize-y);g0(e,M,b,3*y,2*y),l.setRenderTarget(e),l.render(u,vf)}};function $3(n){let t=[],e=[],i=[],s=n,r=n-ya+1+fm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-ya?l=fm[a-n+ya-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,g=3,x=2,m=1,_=new Float32Array(g*p*f),v=new Float32Array(x*p*f),y=new Float32Array(m*p*f);for(let b=0;b<f;b++){let w=b%3*2/3-1,A=b>2?0:-1,T=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];_.set(T,g*p*b),v.set(d,x*p*b);let S=[b,b,b,b,b,b];y.set(S,m*p*b)}let M=new Me;M.setAttribute("position",new Qe(_,g)),M.setAttribute("uv",new Qe(v,x)),M.setAttribute("faceIndex",new Qe(y,m)),t.push(M),s>ya&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function mm(n,t,e){let i=new Ti(n,t,e);return i.texture.mapping=Dc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function g0(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function K3(n,t,e){let i=new Float32Array(co),s=new W(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:co,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kf(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function gm(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kf(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function xm(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function kf(){return`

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
	`}function t_(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ih||l===Ph,h=l===no||l===io;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new y0(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new y0(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function e_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ia("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function n_(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,g=0;if(f!==null){let _=f.array;g=f.version;for(let v=0,y=_.length;v<y;v+=3){let M=_[v+0],b=_[v+1],w=_[v+2];d.push(M,b,b,w,w,M)}}else if(p!==void 0){let _=p.array;g=p.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let M=v+0,b=v+1,w=v+2;d.push(M,b,b,w,w,M)}}else return;let x=new(mf(d)?xc:gc)(d,1);x.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function i_(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*a,p),e.update(f,i,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];e.update(x,i,1)}function u(d,f,p,g){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,g,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*g[_];e.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function s_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function r_(n,t,e){let i=new WeakMap,s=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let T=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),g===!0&&(v=3);let y=o.attributes.position.count*v,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*M*4*u),w=new mc(b,y,M,u);w.type=qi,w.needsUpdate=!0;let A=v*4;for(let S=0;S<u;S++){let E=x[S],R=m[S],F=_[S],D=y*M*4*S;for(let k=0;k<E.count;k++){let N=k*A;f===!0&&(s.fromBufferAttribute(E,k),b[D+N+0]=s.x,b[D+N+1]=s.y,b[D+N+2]=s.z,b[D+N+3]=0),p===!0&&(s.fromBufferAttribute(R,k),b[D+N+4]=s.x,b[D+N+5]=s.y,b[D+N+6]=s.z,b[D+N+7]=0),g===!0&&(s.fromBufferAttribute(F,k),b[D+N+8]=s.x,b[D+N+9]=s.y,b[D+N+10]=s.z,b[D+N+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new ce(y,M)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function o_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Nm=new qn,ym=new Tc(1,1),Fm=new mc,Om=new rh,Bm=new _c,_m=[],vm=[],bm=new Float32Array(16),Mm=new Float32Array(9),Sm=new Float32Array(4);function ba(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=_m[s];if(r===void 0&&(r=new Float32Array(s),_m[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function gn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _0(n,t){let e=vm[t];e===void 0&&(e=new Int32Array(t),vm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function a_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2fv(this.addr,t),gn(e,t)}}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;n.uniform3fv(this.addr,t),gn(e,t)}}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4fv(this.addr,t),gn(e,t)}}function u_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;Sm.set(i),n.uniformMatrix2fv(this.addr,!1,Sm),gn(e,i)}}function f_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;Mm.set(i),n.uniformMatrix3fv(this.addr,!1,Mm),gn(e,i)}}function d_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;bm.set(i),n.uniformMatrix4fv(this.addr,!1,bm),gn(e,i)}}function p_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2iv(this.addr,t),gn(e,t)}}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3iv(this.addr,t),gn(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4iv(this.addr,t),gn(e,t)}}function y_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2uiv(this.addr,t),gn(e,t)}}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3uiv(this.addr,t),gn(e,t)}}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4uiv(this.addr,t),gn(e,t)}}function M_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ym.compareFunction=df,r=ym):r=Nm,e.setTexture2D(t||r,s)}function S_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Om,s)}function w_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Bm,s)}function T_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Fm,s)}function A_(n){switch(n){case 5126:return a_;case 35664:return c_;case 35665:return l_;case 35666:return h_;case 35674:return u_;case 35675:return f_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return y_;case 36294:return __;case 36295:return v_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}function E_(n,t){n.uniform1fv(this.addr,t)}function C_(n,t){let e=ba(t,this.size,2);n.uniform2fv(this.addr,e)}function R_(n,t){let e=ba(t,this.size,3);n.uniform3fv(this.addr,e)}function I_(n,t){let e=ba(t,this.size,4);n.uniform4fv(this.addr,e)}function P_(n,t){let e=ba(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function L_(n,t){let e=ba(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function D_(n,t){let e=ba(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function k_(n,t){n.uniform1iv(this.addr,t)}function U_(n,t){n.uniform2iv(this.addr,t)}function N_(n,t){n.uniform3iv(this.addr,t)}function F_(n,t){n.uniform4iv(this.addr,t)}function O_(n,t){n.uniform1uiv(this.addr,t)}function B_(n,t){n.uniform2uiv(this.addr,t)}function z_(n,t){n.uniform3uiv(this.addr,t)}function V_(n,t){n.uniform4uiv(this.addr,t)}function H_(n,t,e){let i=this.cache,s=t.length,r=_0(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Nm,r[a])}function G_(n,t,e){let i=this.cache,s=t.length,r=_0(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Om,r[a])}function W_(n,t,e){let i=this.cache,s=t.length,r=_0(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Bm,r[a])}function X_(n,t,e){let i=this.cache,s=t.length,r=_0(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Fm,r[a])}function q_(n){switch(n){case 5126:return E_;case 35664:return C_;case 35665:return R_;case 35666:return I_;case 35674:return P_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return k_;case 35667:case 35671:return U_;case 35668:case 35672:return N_;case 35669:case 35673:return F_;case 5125:return O_;case 36294:return B_;case 36295:return z_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}var Af=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=A_(e.type)}},Ef=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q_(e.type)}},Cf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Tf=/(\w+)(\])?(\[|\.)?/g;function wm(n,t){n.seq.push(t),n.map[t.id]=t}function Y_(n,t,e){let i=n.name,s=i.length;for(Tf.lastIndex=0;;){let r=Tf.exec(i),a=Tf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wm(e,c===void 0?new Af(o,n,t):new Ef(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Cf(o),wm(e,u)),e=u}}}var _a=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Y_(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Tm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Z_=37297,j_=0;function J_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Am=new he;function Q_(n){ve._getMatrix(Am,ve.workingColorSpace,n);let t=`mat3( ${Am.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case fc:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Em(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+J_(n.getShaderSource(t),o)}else return r}function $_(n,t){let e=Q_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function K_(n,t){let e;switch(t){case Wp:e="Linear";break;case Xp:e="Reinhard";break;case qp:e="Cineon";break;case Yp:e="ACESFilmic";break;case jp:e="AgX";break;case Jp:e="Neutral";break;case Zp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var x0=new W;function tv(){ve.getLuminanceCoefficients(x0);let n=x0.x.toFixed(4),t=x0.y.toFixed(4),e=x0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zc).join(`
`)}function nv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function iv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function zc(n){return n!==""}function Cm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rf(n){return n.replace(sv,ov)}var rv=new Map;function ov(n,t){let e=pe[t];if(e===void 0){let i=rv.get(t);if(i!==void 0)e=pe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Rf(e)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Im(n){return n.replace(av,cv)}function cv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function lv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$u?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===os&&(t="SHADOWMAP_TYPE_VSM"),t}function hv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case no:case io:t="ENVMAP_TYPE_CUBE";break;case Dc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function uv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===io&&(t="ENVMAP_MODE_REFRACTION"),t}function fv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ef:t="ENVMAP_BLENDING_MULTIPLY";break;case Hp:t="ENVMAP_BLENDING_MIX";break;case Gp:t="ENVMAP_BLENDING_ADD";break}return t}function dv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function pv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=lv(e),c=hv(e),h=uv(e),u=fv(e),d=dv(e),f=ev(e),p=nv(r),g=s.createProgram(),x,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zc).join(`
`),m.length>0&&(m+=`
`)):(x=[Pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zc).join(`
`),m=[Pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ls?"#define TONE_MAPPING":"",e.toneMapping!==Ls?pe.tonemapping_pars_fragment:"",e.toneMapping!==Ls?K_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,$_("linearToOutputTexel",e.outputColorSpace),tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zc).join(`
`)),a=Rf(a),a=Cm(a,e),a=Rm(a,e),o=Rf(o),o=Cm(o,e),o=Rm(o,e),a=Im(a),o=Im(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+x+a,y=_+m+o,M=Tm(s,s.VERTEX_SHADER,v),b=Tm(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(E){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(b)||"",k=R.trim(),N=F.trim(),Z=D.trim(),O=!0,it=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,b);else{let lt=Em(s,M,"vertex"),rt=Em(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+lt+`
`+rt)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||Z==="")&&(it=!1);it&&(E.diagnostics={runnable:O,programLog:k,vertexShader:{log:N,prefix:x},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(M),s.deleteShader(b),A=new _a(s,g),T=iv(s,g)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Z_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var mv=0,If=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Pf(t),e.set(t,i)),i}},Pf=class{constructor(t){this.id=mv++,this.code=t,this.usedTimes=0}};function gv(n,t,e,i,s,r,a){let o=new oa,l=new If,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return c.add(T),T===0?"uv":`uv${T}`}function x(T,S,E,R,F){let D=R.fog,k=F.geometry,N=T.isMeshStandardMaterial?R.environment:null,Z=(T.isMeshStandardMaterial?e:t).get(T.envMap||N),O=Z&&Z.mapping===Dc?Z.image.height:null,it=p[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let lt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,rt=lt!==void 0?lt.length:0,_t=0;k.morphAttributes.position!==void 0&&(_t=1),k.morphAttributes.normal!==void 0&&(_t=2),k.morphAttributes.color!==void 0&&(_t=3);let Mt,Y,j,z;if(it){let Ee=as[it];Mt=Ee.vertexShader,Y=Ee.fragmentShader}else Mt=T.vertexShader,Y=T.fragmentShader,l.update(T),j=l.getVertexShaderID(T),z=l.getFragmentShaderID(T);let B=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),mt=F.isInstancedMesh===!0,at=F.isBatchedMesh===!0,kt=!!T.map,Ut=!!T.matcap,I=!!Z,bt=!!T.aoMap,xt=!!T.lightMap,dt=!!T.bumpMap,gt=!!T.normalMap,Qt=!!T.displacementMap,It=!!T.emissiveMap,$t=!!T.metalnessMap,ft=!!T.roughnessMap,ct=T.anisotropy>0,P=T.clearcoat>0,C=T.dispersion>0,V=T.iridescence>0,K=T.sheen>0,ht=T.transmission>0,et=ct&&!!T.anisotropyMap,Bt=P&&!!T.clearcoatMap,At=P&&!!T.clearcoatNormalMap,Vt=P&&!!T.clearcoatRoughnessMap,Xt=V&&!!T.iridescenceMap,wt=V&&!!T.iridescenceThicknessMap,Nt=K&&!!T.sheenColorMap,te=K&&!!T.sheenRoughnessMap,Rt=!!T.specularMap,Pt=!!T.specularColorMap,de=!!T.specularIntensityMap,X=ht&&!!T.transmissionMap,Ct=ht&&!!T.thicknessMap,Dt=!!T.gradientMap,qt=!!T.alphaMap,Tt=T.alphaTest>0,yt=!!T.alphaHash,jt=!!T.extensions,fe=Ls;T.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(fe=n.toneMapping);let Xe={shaderID:it,shaderType:T.type,shaderName:T.name,vertexShader:Mt,fragmentShader:Y,defines:T.defines,customVertexShaderID:j,customFragmentShaderID:z,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:at,batchingColor:at&&F._colorsTexture!==null,instancing:mt,instancingColor:mt&&F.instanceColor!==null,instancingMorph:mt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:B===null?n.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Qr,alphaToCoverage:!!T.alphaToCoverage,map:kt,matcap:Ut,envMap:I,envMapMode:I&&Z.mapping,envMapCubeUVHeight:O,aoMap:bt,lightMap:xt,bumpMap:dt,normalMap:gt,displacementMap:d&&Qt,emissiveMap:It,normalMapObjectSpace:gt&&T.normalMapType===Kp,normalMapTangentSpace:gt&&T.normalMapType===ff,metalnessMap:$t,roughnessMap:ft,anisotropy:ct,anisotropyMap:et,clearcoat:P,clearcoatMap:Bt,clearcoatNormalMap:At,clearcoatRoughnessMap:Vt,dispersion:C,iridescence:V,iridescenceMap:Xt,iridescenceThicknessMap:wt,sheen:K,sheenColorMap:Nt,sheenRoughnessMap:te,specularMap:Rt,specularColorMap:Pt,specularIntensityMap:de,transmission:ht,transmissionMap:X,thicknessMap:Ct,gradientMap:Dt,opaque:T.transparent===!1&&T.blending===jr&&T.alphaToCoverage===!1,alphaMap:qt,alphaTest:Tt,alphaHash:yt,combine:T.combine,mapUv:kt&&g(T.map.channel),aoMapUv:bt&&g(T.aoMap.channel),lightMapUv:xt&&g(T.lightMap.channel),bumpMapUv:dt&&g(T.bumpMap.channel),normalMapUv:gt&&g(T.normalMap.channel),displacementMapUv:Qt&&g(T.displacementMap.channel),emissiveMapUv:It&&g(T.emissiveMap.channel),metalnessMapUv:$t&&g(T.metalnessMap.channel),roughnessMapUv:ft&&g(T.roughnessMap.channel),anisotropyMapUv:et&&g(T.anisotropyMap.channel),clearcoatMapUv:Bt&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:At&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:te&&g(T.sheenRoughnessMap.channel),specularMapUv:Rt&&g(T.specularMap.channel),specularColorMapUv:Pt&&g(T.specularColorMap.channel),specularIntensityMapUv:de&&g(T.specularIntensityMap.channel),transmissionMapUv:X&&g(T.transmissionMap.channel),thicknessMapUv:Ct&&g(T.thicknessMap.channel),alphaMapUv:qt&&g(T.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(gt||ct),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(kt||qt),fog:!!D,useFog:T.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:F.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:_t,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:kt&&T.map.isVideoTexture===!0&&ve.getTransfer(T.map.colorSpace)===De,decodeVideoTextureEmissive:It&&T.emissiveMap.isVideoTexture===!0&&ve.getTransfer(T.emissiveMap.colorSpace)===De,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Re,flipSided:T.side===Cn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:jt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&T.extensions.multiDraw===!0||at)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function m(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let E in T.defines)S.push(E),S.push(T.defines[E]);return T.isRawShaderMaterial===!1&&(_(S,T),v(S,T),S.push(n.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function _(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function v(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let S=p[T.type],E;if(S){let R=as[S];E=p0.clone(R.uniforms)}else E=T.uniforms;return E}function M(T,S){let E;for(let R=0,F=h.length;R<F;R++){let D=h[R];if(D.cacheKey===S){E=D,++E.usedTimes;break}}return E===void 0&&(E=new pv(n,S,T,r),h.push(E)),E}function b(T){if(--T.usedTimes===0){let S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function w(T){l.remove(T)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:A}}function xv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function yv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Lm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Dm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,p,g,x){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:g,group:x},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=g,m.group=x),t++,m}function o(u,d,f,p,g,x){let m=a(u,d,f,p,g,x);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,p,g,x){let m=a(u,d,f,p,g,x);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||yv),i.length>1&&i.sort(d||Lm),s.length>1&&s.sort(d||Lm)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function _v(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Dm,n.set(i,[a])):s>=r.length?(a=new Dm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function vv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Gt};break;case"SpotLight":e={position:new W,direction:new W,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function bv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Mv=0;function Sv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function wv(n){let t=new vv,e=bv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);let s=new W,r=new me,a=new me;function o(c){let h=0,u=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,p=0,g=0,x=0,m=0,_=0,v=0,y=0,M=0,b=0,w=0;c.sort(Sv);for(let T=0,S=c.length;T<S;T++){let E=c[T],R=E.color,F=E.intensity,D=E.distance,k=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=R.r*F,u+=R.g*F,d+=R.b*F;else if(E.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(E.sh.coefficients[N],F);w++}else if(E.isDirectionalLight){let N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let Z=E.shadow,O=e.get(E);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,i.directionalShadow[f]=O,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=E.shadow.matrix,_++}i.directional[f]=N,f++}else if(E.isSpotLight){let N=t.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(R).multiplyScalar(F),N.distance=D,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,i.spot[g]=N;let Z=E.shadow;if(E.map&&(i.spotLightMap[M]=E.map,M++,Z.updateMatrices(E),E.castShadow&&b++),i.spotLightMatrix[g]=Z.matrix,E.castShadow){let O=e.get(E);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,i.spotShadow[g]=O,i.spotShadowMap[g]=k,y++}g++}else if(E.isRectAreaLight){let N=t.get(E);N.color.copy(R).multiplyScalar(F),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),i.rectArea[x]=N,x++}else if(E.isPointLight){let N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){let Z=E.shadow,O=e.get(E);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,O.shadowCameraNear=Z.camera.near,O.shadowCameraFar=Z.camera.far,i.pointShadow[p]=O,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=E.shadow.matrix,v++}i.point[p]=N,p++}else if(E.isHemisphereLight){let N=t.get(E);N.skyColor.copy(E.color).multiplyScalar(F),N.groundColor.copy(E.groundColor).multiplyScalar(F),i.hemi[m]=N,m++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==f||A.pointLength!==p||A.spotLength!==g||A.rectAreaLength!==x||A.hemiLength!==m||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==M||A.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=x,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,A.directionalLength=f,A.pointLength=p,A.spotLength=g,A.rectAreaLength=x,A.hemiLength=m,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=M,A.numLightProbes=w,i.version=Mv++)}function l(c,h){let u=0,d=0,f=0,p=0,g=0,x=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let v=c[m];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(v.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function km(n){let t=new wv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Tv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new km(n),t.set(s,[o])):r>=a.length?(o=new km(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Av=`void main() {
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
}`;function Cv(n,t,e){let i=new la,s=new ce,r=new ce,a=new _e,o=new ha({depthPacking:d0}),l=new hh,c={},h=e.maxTextureSize,u={[Ts]:Cn,[Cn]:Ts,[Re]:Re},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Av,fragmentShader:Ev}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Me;p.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ge(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$u;let m=this.type;this.render=function(b,w,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;let T=n.getRenderTarget(),S=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ps),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let F=m!==os&&this.type===os,D=m===os&&this.type!==os;for(let k=0,N=b.length;k<N;k++){let Z=b[k],O=Z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let it=O.getFrameExtents();if(s.multiply(it),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,O.mapSize.y=r.y)),O.map===null||F===!0||D===!0){let rt=this.type!==os?{minFilter:ei,magFilter:ei}:{};O.map!==null&&O.map.dispose(),O.map=new Ti(s.x,s.y,rt),O.map.texture.name=Z.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let lt=O.getViewportCount();for(let rt=0;rt<lt;rt++){let _t=O.getViewport(rt);a.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),R.viewport(a),O.updateMatrices(Z,rt),i=O.getFrustum(),y(w,A,O.camera,Z,this.type)}O.isPointLightShadow!==!0&&this.type===os&&_(O,A),O.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(T,S,E)};function _(b,w){let A=t.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ti(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,A,d,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,A,f,g,null)}function v(b,w,A,T){let S=null,E=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)S=E;else if(S=A.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let R=S.uuid,F=w.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let k=D[F];k===void 0&&(k=S.clone(),D[F]=k,w.addEventListener("dispose",M)),S=k}if(S.visible=w.visible,S.wireframe=w.wireframe,T===os?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:u[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=n.properties.get(S);R.light=A}return S}function y(b,w,A,T,S){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===os)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let F=t.update(b),D=b.material;if(Array.isArray(D)){let k=F.groups;for(let N=0,Z=k.length;N<Z;N++){let O=k[N],it=D[O.materialIndex];if(it&&it.visible){let lt=v(b,it,T,S);b.onBeforeShadow(n,b,w,A,F,lt,O),n.renderBufferDirect(A,null,F,lt,b,O),b.onAfterShadow(n,b,w,A,F,lt,O)}}}else if(D.visible){let k=v(b,D,T,S);b.onBeforeShadow(n,b,w,A,F,k,null),n.renderBufferDirect(A,null,F,k,b,null),b.onAfterShadow(n,b,w,A,F,k,null)}}let R=b.children;for(let F=0,D=R.length;F<D;F++)y(R[F],w,A,T,S)}function M(b){b.target.removeEventListener("dispose",M);for(let A in c){let T=c[A],S=b.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var Rv={[Sh]:wh,[Th]:Ch,[Ah]:Rh,[Jr]:Eh,[wh]:Sh,[Ch]:Th,[Rh]:Ah,[Eh]:Jr};function Iv(n,t){function e(){let X=!1,Ct=new _e,Dt=null,qt=new _e(0,0,0,0);return{setMask:function(Tt){Dt!==Tt&&!X&&(n.colorMask(Tt,Tt,Tt,Tt),Dt=Tt)},setLocked:function(Tt){X=Tt},setClear:function(Tt,yt,jt,fe,Xe){Xe===!0&&(Tt*=fe,yt*=fe,jt*=fe),Ct.set(Tt,yt,jt,fe),qt.equals(Ct)===!1&&(n.clearColor(Tt,yt,jt,fe),qt.copy(Ct))},reset:function(){X=!1,Dt=null,qt.set(-1,0,0,0)}}}function i(){let X=!1,Ct=!1,Dt=null,qt=null,Tt=null;return{setReversed:function(yt){if(Ct!==yt){let jt=t.get("EXT_clip_control");yt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),Ct=yt;let fe=Tt;Tt=null,this.setClear(fe)}},getReversed:function(){return Ct},setTest:function(yt){yt?B(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(yt){Dt!==yt&&!X&&(n.depthMask(yt),Dt=yt)},setFunc:function(yt){if(Ct&&(yt=Rv[yt]),qt!==yt){switch(yt){case Sh:n.depthFunc(n.NEVER);break;case wh:n.depthFunc(n.ALWAYS);break;case Th:n.depthFunc(n.LESS);break;case Jr:n.depthFunc(n.LEQUAL);break;case Ah:n.depthFunc(n.EQUAL);break;case Eh:n.depthFunc(n.GEQUAL);break;case Ch:n.depthFunc(n.GREATER);break;case Rh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}qt=yt}},setLocked:function(yt){X=yt},setClear:function(yt){Tt!==yt&&(Ct&&(yt=1-yt),n.clearDepth(yt),Tt=yt)},reset:function(){X=!1,Dt=null,qt=null,Tt=null,Ct=!1}}}function s(){let X=!1,Ct=null,Dt=null,qt=null,Tt=null,yt=null,jt=null,fe=null,Xe=null;return{setTest:function(Ee){X||(Ee?B(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(Ee){Ct!==Ee&&!X&&(n.stencilMask(Ee),Ct=Ee)},setFunc:function(Ee,ms,ns){(Dt!==Ee||qt!==ms||Tt!==ns)&&(n.stencilFunc(Ee,ms,ns),Dt=Ee,qt=ms,Tt=ns)},setOp:function(Ee,ms,ns){(yt!==Ee||jt!==ms||fe!==ns)&&(n.stencilOp(Ee,ms,ns),yt=Ee,jt=ms,fe=ns)},setLocked:function(Ee){X=Ee},setClear:function(Ee){Xe!==Ee&&(n.clearStencil(Ee),Xe=Ee)},reset:function(){X=!1,Ct=null,Dt=null,qt=null,Tt=null,yt=null,jt=null,fe=null,Xe=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,g=!1,x=null,m=null,_=null,v=null,y=null,M=null,b=null,w=new Gt(0,0,0),A=0,T=!1,S=null,E=null,R=null,F=null,D=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Z=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=Z>=2);let it=null,lt={},rt=n.getParameter(n.SCISSOR_BOX),_t=n.getParameter(n.VIEWPORT),Mt=new _e().fromArray(rt),Y=new _e().fromArray(_t);function j(X,Ct,Dt,qt){let Tt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(X,yt),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let jt=0;jt<Dt;jt++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Ct,0,n.RGBA,1,1,qt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(Ct+jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return yt}let z={};z[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(n.DEPTH_TEST),a.setFunc(Jr),dt(!1),gt(Qu),B(n.CULL_FACE),bt(Ps);function B(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function nt(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function mt(X,Ct){return u[X]!==Ct?(n.bindFramebuffer(X,Ct),u[X]=Ct,X===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ct),X===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ct),!0):!1}function at(X,Ct){let Dt=f,qt=!1;if(X){Dt=d.get(Ct),Dt===void 0&&(Dt=[],d.set(Ct,Dt));let Tt=X.textures;if(Dt.length!==Tt.length||Dt[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,jt=Tt.length;yt<jt;yt++)Dt[yt]=n.COLOR_ATTACHMENT0+yt;Dt.length=Tt.length,qt=!0}}else Dt[0]!==n.BACK&&(Dt[0]=n.BACK,qt=!0);qt&&n.drawBuffers(Dt)}function kt(X){return p!==X?(n.useProgram(X),p=X,!0):!1}let Ut={[lr]:n.FUNC_ADD,[Tp]:n.FUNC_SUBTRACT,[Ap]:n.FUNC_REVERSE_SUBTRACT};Ut[Ep]=n.MIN,Ut[Cp]=n.MAX;let I={[Rp]:n.ZERO,[Ip]:n.ONE,[Pp]:n.SRC_COLOR,[Ql]:n.SRC_ALPHA,[Fp]:n.SRC_ALPHA_SATURATE,[Up]:n.DST_COLOR,[Dp]:n.DST_ALPHA,[Lp]:n.ONE_MINUS_SRC_COLOR,[$l]:n.ONE_MINUS_SRC_ALPHA,[Np]:n.ONE_MINUS_DST_COLOR,[kp]:n.ONE_MINUS_DST_ALPHA,[Op]:n.CONSTANT_COLOR,[Bp]:n.ONE_MINUS_CONSTANT_COLOR,[zp]:n.CONSTANT_ALPHA,[Vp]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(X,Ct,Dt,qt,Tt,yt,jt,fe,Xe,Ee){if(X===Ps){g===!0&&(nt(n.BLEND),g=!1);return}if(g===!1&&(B(n.BLEND),g=!0),X!==wp){if(X!==x||Ee!==T){if((m!==lr||y!==lr)&&(n.blendEquation(n.FUNC_ADD),m=lr,y=lr),Ee)switch(X){case jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lc:n.blendFunc(n.ONE,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ku:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}_=null,v=null,M=null,b=null,w.set(0,0,0),A=0,x=X,T=Ee}return}Tt=Tt||Ct,yt=yt||Dt,jt=jt||qt,(Ct!==m||Tt!==y)&&(n.blendEquationSeparate(Ut[Ct],Ut[Tt]),m=Ct,y=Tt),(Dt!==_||qt!==v||yt!==M||jt!==b)&&(n.blendFuncSeparate(I[Dt],I[qt],I[yt],I[jt]),_=Dt,v=qt,M=yt,b=jt),(fe.equals(w)===!1||Xe!==A)&&(n.blendColor(fe.r,fe.g,fe.b,Xe),w.copy(fe),A=Xe),x=X,T=!1}function xt(X,Ct){X.side===Re?nt(n.CULL_FACE):B(n.CULL_FACE);let Dt=X.side===Cn;Ct&&(Dt=!Dt),dt(Dt),X.blending===jr&&X.transparent===!1?bt(Ps):bt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let qt=X.stencilWrite;o.setTest(qt),qt&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),It(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?B(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(X){S!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),S=X)}function gt(X){X!==Mp?(B(n.CULL_FACE),X!==E&&(X===Qu?n.cullFace(n.BACK):X===Sp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),E=X}function Qt(X){X!==R&&(N&&n.lineWidth(X),R=X)}function It(X,Ct,Dt){X?(B(n.POLYGON_OFFSET_FILL),(F!==Ct||D!==Dt)&&(n.polygonOffset(Ct,Dt),F=Ct,D=Dt)):nt(n.POLYGON_OFFSET_FILL)}function $t(X){X?B(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function ft(X){X===void 0&&(X=n.TEXTURE0+k-1),it!==X&&(n.activeTexture(X),it=X)}function ct(X,Ct,Dt){Dt===void 0&&(it===null?Dt=n.TEXTURE0+k-1:Dt=it);let qt=lt[Dt];qt===void 0&&(qt={type:void 0,texture:void 0},lt[Dt]=qt),(qt.type!==X||qt.texture!==Ct)&&(it!==Dt&&(n.activeTexture(Dt),it=Dt),n.bindTexture(X,Ct||z[X]),qt.type=X,qt.texture=Ct)}function P(){let X=lt[it];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function K(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ht(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function et(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Bt(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Vt(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Nt(X){Mt.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),Mt.copy(X))}function te(X){Y.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),Y.copy(X))}function Rt(X,Ct){let Dt=c.get(Ct);Dt===void 0&&(Dt=new WeakMap,c.set(Ct,Dt));let qt=Dt.get(X);qt===void 0&&(qt=n.getUniformBlockIndex(Ct,X.name),Dt.set(X,qt))}function Pt(X,Ct){let qt=c.get(Ct).get(X);l.get(Ct)!==qt&&(n.uniformBlockBinding(Ct,qt,X.__bindingPointIndex),l.set(Ct,qt))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},it=null,lt={},u={},d=new WeakMap,f=[],p=null,g=!1,x=null,m=null,_=null,v=null,y=null,M=null,b=null,w=new Gt(0,0,0),A=0,T=!1,S=null,E=null,R=null,F=null,D=null,Mt.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:B,disable:nt,bindFramebuffer:mt,drawBuffers:at,useProgram:kt,setBlending:bt,setMaterial:xt,setFlipSided:dt,setCullFace:gt,setLineWidth:Qt,setPolygonOffset:It,setScissorTest:$t,activeTexture:ft,bindTexture:ct,unbindTexture:P,compressedTexImage2D:C,compressedTexImage3D:V,texImage2D:Xt,texImage3D:wt,updateUBOMapping:Rt,uniformBlockBinding:Pt,texStorage2D:At,texStorage3D:Vt,texSubImage2D:K,texSubImage3D:ht,compressedTexSubImage2D:et,compressedTexSubImage3D:Bt,scissor:Nt,viewport:te,reset:de}}function Pv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,C){return f?new OffscreenCanvas(P,C):pc("canvas")}function g(P,C,V){let K=1,ht=ct(P);if((ht.width>V||ht.height>V)&&(K=V/Math.max(ht.width,ht.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let et=Math.floor(K*ht.width),Bt=Math.floor(K*ht.height);u===void 0&&(u=p(et,Bt));let At=C?p(et,Bt):u;return At.width=et,At.height=Bt,At.getContext("2d").drawImage(P,0,0,et,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+et+"x"+Bt+")."),At}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),P;return P}function x(P){return P.generateMipmaps}function m(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,C,V,K,ht=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let et=C;if(C===n.RED&&(V===n.FLOAT&&(et=n.R32F),V===n.HALF_FLOAT&&(et=n.R16F),V===n.UNSIGNED_BYTE&&(et=n.R8)),C===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.R8UI),V===n.UNSIGNED_SHORT&&(et=n.R16UI),V===n.UNSIGNED_INT&&(et=n.R32UI),V===n.BYTE&&(et=n.R8I),V===n.SHORT&&(et=n.R16I),V===n.INT&&(et=n.R32I)),C===n.RG&&(V===n.FLOAT&&(et=n.RG32F),V===n.HALF_FLOAT&&(et=n.RG16F),V===n.UNSIGNED_BYTE&&(et=n.RG8)),C===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.RG8UI),V===n.UNSIGNED_SHORT&&(et=n.RG16UI),V===n.UNSIGNED_INT&&(et=n.RG32UI),V===n.BYTE&&(et=n.RG8I),V===n.SHORT&&(et=n.RG16I),V===n.INT&&(et=n.RG32I)),C===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.RGB8UI),V===n.UNSIGNED_SHORT&&(et=n.RGB16UI),V===n.UNSIGNED_INT&&(et=n.RGB32UI),V===n.BYTE&&(et=n.RGB8I),V===n.SHORT&&(et=n.RGB16I),V===n.INT&&(et=n.RGB32I)),C===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),V===n.UNSIGNED_INT&&(et=n.RGBA32UI),V===n.BYTE&&(et=n.RGBA8I),V===n.SHORT&&(et=n.RGBA16I),V===n.INT&&(et=n.RGBA32I)),C===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),C===n.RGBA){let Bt=ht?fc:ve.getTransfer(K);V===n.FLOAT&&(et=n.RGBA32F),V===n.HALF_FLOAT&&(et=n.RGBA16F),V===n.UNSIGNED_BYTE&&(et=Bt===De?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(P,C){let V;return P?C===null||C===mr||C===pa?V=n.DEPTH24_STENCIL8:C===qi?V=n.DEPTH32F_STENCIL8:C===da&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===mr||C===pa?V=n.DEPTH_COMPONENT24:C===qi?V=n.DEPTH_COMPONENT32F:C===da&&(V=n.DEPTH_COMPONENT16),V}function M(P,C){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==ei&&P.minFilter!==An?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function b(P){let C=P.target;C.removeEventListener("dispose",b),A(C),C.isVideoTexture&&h.delete(C)}function w(P){let C=P.target;C.removeEventListener("dispose",w),S(C)}function A(P){let C=i.get(P);if(C.__webglInit===void 0)return;let V=P.source,K=d.get(V);if(K){let ht=K[C.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&T(P),Object.keys(K).length===0&&d.delete(V)}i.remove(P)}function T(P){let C=i.get(P);n.deleteTexture(C.__webglTexture);let V=P.source,K=d.get(V);delete K[C.__cacheKey],a.memory.textures--}function S(P){let C=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(C.__webglFramebuffer[K]))for(let ht=0;ht<C.__webglFramebuffer[K].length;ht++)n.deleteFramebuffer(C.__webglFramebuffer[K][ht]);else n.deleteFramebuffer(C.__webglFramebuffer[K]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[K])}else{if(Array.isArray(C.__webglFramebuffer))for(let K=0;K<C.__webglFramebuffer.length;K++)n.deleteFramebuffer(C.__webglFramebuffer[K]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let K=0;K<C.__webglColorRenderbuffer.length;K++)C.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[K]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let V=P.textures;for(let K=0,ht=V.length;K<ht;K++){let et=i.get(V[K]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),a.memory.textures--),i.remove(V[K])}i.remove(P)}let E=0;function R(){E=0}function F(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function D(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function k(P,C){let V=i.get(P);if(P.isVideoTexture&&$t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(V,P,C);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+C)}function N(P,C){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){z(V,P,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+C)}function Z(P,C){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){z(V,P,C);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+C)}function O(P,C){let V=i.get(P);if(P.version>0&&V.__version!==P.version){B(V,P,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+C)}let it={[ss]:n.REPEAT,[ar]:n.CLAMP_TO_EDGE,[Kl]:n.MIRRORED_REPEAT},lt={[ei]:n.NEAREST,[Qp]:n.NEAREST_MIPMAP_NEAREST,[kc]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Lh]:n.LINEAR_MIPMAP_NEAREST,[Ai]:n.LINEAR_MIPMAP_LINEAR},rt={[tm]:n.NEVER,[om]:n.ALWAYS,[em]:n.LESS,[df]:n.LEQUAL,[nm]:n.EQUAL,[rm]:n.GEQUAL,[im]:n.GREATER,[sm]:n.NOTEQUAL};function _t(P,C){if(C.type===qi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===An||C.magFilter===Lh||C.magFilter===kc||C.magFilter===Ai||C.minFilter===An||C.minFilter===Lh||C.minFilter===kc||C.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,it[C.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,it[C.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,it[C.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,lt[C.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,lt[C.minFilter]),C.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,rt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ei||C.minFilter!==kc&&C.minFilter!==Ai||C.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Mt(P,C){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",b));let K=C.source,ht=d.get(K);ht===void 0&&(ht={},d.set(K,ht));let et=D(C);if(et!==P.__cacheKey){ht[et]===void 0&&(ht[et]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ht[et].usedTimes++;let Bt=ht[P.__cacheKey];Bt!==void 0&&(ht[P.__cacheKey].usedTimes--,Bt.usedTimes===0&&T(C)),P.__cacheKey=et,P.__webglTexture=ht[et].texture}return V}function Y(P,C,V){return Math.floor(Math.floor(P/V)/C)}function j(P,C,V,K){let et=P.updateRanges;if(et.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,V,K,C.data);else{et.sort((wt,Nt)=>wt.start-Nt.start);let Bt=0;for(let wt=1;wt<et.length;wt++){let Nt=et[Bt],te=et[wt],Rt=Nt.start+Nt.count,Pt=Y(te.start,C.width,4),de=Y(Nt.start,C.width,4);te.start<=Rt+1&&Pt===de&&Y(te.start+te.count-1,C.width,4)===Pt?Nt.count=Math.max(Nt.count,te.start+te.count-Nt.start):(++Bt,et[Bt]=te)}et.length=Bt+1;let At=n.getParameter(n.UNPACK_ROW_LENGTH),Vt=n.getParameter(n.UNPACK_SKIP_PIXELS),Xt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let wt=0,Nt=et.length;wt<Nt;wt++){let te=et[wt],Rt=Math.floor(te.start/4),Pt=Math.ceil(te.count/4),de=Rt%C.width,X=Math.floor(Rt/C.width),Ct=Pt,Dt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,de),n.pixelStorei(n.UNPACK_SKIP_ROWS,X),e.texSubImage2D(n.TEXTURE_2D,0,de,X,Ct,Dt,V,K,C.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,At),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Xt)}}function z(P,C,V){let K=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(K=n.TEXTURE_3D);let ht=Mt(P,C),et=C.source;e.bindTexture(K,P.__webglTexture,n.TEXTURE0+V);let Bt=i.get(et);if(et.version!==Bt.__version||ht===!0){e.activeTexture(n.TEXTURE0+V);let At=ve.getPrimaries(ve.workingColorSpace),Vt=C.colorSpace===Ds?null:ve.getPrimaries(C.colorSpace),Xt=C.colorSpace===Ds||At===Vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let wt=g(C.image,!1,s.maxTextureSize);wt=ft(C,wt);let Nt=r.convert(C.format,C.colorSpace),te=r.convert(C.type),Rt=v(C.internalFormat,Nt,te,C.colorSpace,C.isVideoTexture);_t(K,C);let Pt,de=C.mipmaps,X=C.isVideoTexture!==!0,Ct=Bt.__version===void 0||ht===!0,Dt=et.dataReady,qt=M(C,wt);if(C.isDepthTexture)Rt=y(C.format===ma,C.type),Ct&&(X?e.texStorage2D(n.TEXTURE_2D,1,Rt,wt.width,wt.height):e.texImage2D(n.TEXTURE_2D,0,Rt,wt.width,wt.height,0,Nt,te,null));else if(C.isDataTexture)if(de.length>0){X&&Ct&&e.texStorage2D(n.TEXTURE_2D,qt,Rt,de[0].width,de[0].height);for(let Tt=0,yt=de.length;Tt<yt;Tt++)Pt=de[Tt],X?Dt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Pt.width,Pt.height,Nt,te,Pt.data):e.texImage2D(n.TEXTURE_2D,Tt,Rt,Pt.width,Pt.height,0,Nt,te,Pt.data);C.generateMipmaps=!1}else X?(Ct&&e.texStorage2D(n.TEXTURE_2D,qt,Rt,wt.width,wt.height),Dt&&j(C,wt,Nt,te)):e.texImage2D(n.TEXTURE_2D,0,Rt,wt.width,wt.height,0,Nt,te,wt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){X&&Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,Rt,de[0].width,de[0].height,wt.depth);for(let Tt=0,yt=de.length;Tt<yt;Tt++)if(Pt=de[Tt],C.format!==Ei)if(Nt!==null)if(X){if(Dt)if(C.layerUpdates.size>0){let jt=_f(Pt.width,Pt.height,C.format,C.type);for(let fe of C.layerUpdates){let Xe=Pt.data.subarray(fe*jt/Pt.data.BYTES_PER_ELEMENT,(fe+1)*jt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,fe,Pt.width,Pt.height,1,Nt,Xe)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,Pt.width,Pt.height,wt.depth,Nt,Pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Tt,Rt,Pt.width,Pt.height,wt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,Pt.width,Pt.height,wt.depth,Nt,te,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Tt,Rt,Pt.width,Pt.height,wt.depth,0,Nt,te,Pt.data)}else{X&&Ct&&e.texStorage2D(n.TEXTURE_2D,qt,Rt,de[0].width,de[0].height);for(let Tt=0,yt=de.length;Tt<yt;Tt++)Pt=de[Tt],C.format!==Ei?Nt!==null?X?Dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Tt,0,0,Pt.width,Pt.height,Nt,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,Tt,Rt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Dt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Pt.width,Pt.height,Nt,te,Pt.data):e.texImage2D(n.TEXTURE_2D,Tt,Rt,Pt.width,Pt.height,0,Nt,te,Pt.data)}else if(C.isDataArrayTexture)if(X){if(Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,Rt,wt.width,wt.height,wt.depth),Dt)if(C.layerUpdates.size>0){let Tt=_f(wt.width,wt.height,C.format,C.type);for(let yt of C.layerUpdates){let jt=wt.data.subarray(yt*Tt/wt.data.BYTES_PER_ELEMENT,(yt+1)*Tt/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,yt,wt.width,wt.height,1,Nt,te,jt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Nt,te,wt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Rt,wt.width,wt.height,wt.depth,0,Nt,te,wt.data);else if(C.isData3DTexture)X?(Ct&&e.texStorage3D(n.TEXTURE_3D,qt,Rt,wt.width,wt.height,wt.depth),Dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Nt,te,wt.data)):e.texImage3D(n.TEXTURE_3D,0,Rt,wt.width,wt.height,wt.depth,0,Nt,te,wt.data);else if(C.isFramebufferTexture){if(Ct)if(X)e.texStorage2D(n.TEXTURE_2D,qt,Rt,wt.width,wt.height);else{let Tt=wt.width,yt=wt.height;for(let jt=0;jt<qt;jt++)e.texImage2D(n.TEXTURE_2D,jt,Rt,Tt,yt,0,Nt,te,null),Tt>>=1,yt>>=1}}else if(de.length>0){if(X&&Ct){let Tt=ct(de[0]);e.texStorage2D(n.TEXTURE_2D,qt,Rt,Tt.width,Tt.height)}for(let Tt=0,yt=de.length;Tt<yt;Tt++)Pt=de[Tt],X?Dt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Nt,te,Pt):e.texImage2D(n.TEXTURE_2D,Tt,Rt,Nt,te,Pt);C.generateMipmaps=!1}else if(X){if(Ct){let Tt=ct(wt);e.texStorage2D(n.TEXTURE_2D,qt,Rt,Tt.width,Tt.height)}Dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,te,wt)}else e.texImage2D(n.TEXTURE_2D,0,Rt,Nt,te,wt);x(C)&&m(K),Bt.__version=et.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function B(P,C,V){if(C.image.length!==6)return;let K=Mt(P,C),ht=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);let et=i.get(ht);if(ht.version!==et.__version||K===!0){e.activeTexture(n.TEXTURE0+V);let Bt=ve.getPrimaries(ve.workingColorSpace),At=C.colorSpace===Ds?null:ve.getPrimaries(C.colorSpace),Vt=C.colorSpace===Ds||Bt===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Xt=C.isCompressedTexture||C.image[0].isCompressedTexture,wt=C.image[0]&&C.image[0].isDataTexture,Nt=[];for(let yt=0;yt<6;yt++)!Xt&&!wt?Nt[yt]=g(C.image[yt],!0,s.maxCubemapSize):Nt[yt]=wt?C.image[yt].image:C.image[yt],Nt[yt]=ft(C,Nt[yt]);let te=Nt[0],Rt=r.convert(C.format,C.colorSpace),Pt=r.convert(C.type),de=v(C.internalFormat,Rt,Pt,C.colorSpace),X=C.isVideoTexture!==!0,Ct=et.__version===void 0||K===!0,Dt=ht.dataReady,qt=M(C,te);_t(n.TEXTURE_CUBE_MAP,C);let Tt;if(Xt){X&&Ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,de,te.width,te.height);for(let yt=0;yt<6;yt++){Tt=Nt[yt].mipmaps;for(let jt=0;jt<Tt.length;jt++){let fe=Tt[jt];C.format!==Ei?Rt!==null?X?Dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,0,0,fe.width,fe.height,Rt,fe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,de,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,0,0,fe.width,fe.height,Rt,Pt,fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,de,fe.width,fe.height,0,Rt,Pt,fe.data)}}}else{if(Tt=C.mipmaps,X&&Ct){Tt.length>0&&qt++;let yt=ct(Nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,de,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(wt){X?Dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Nt[yt].width,Nt[yt].height,Rt,Pt,Nt[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,de,Nt[yt].width,Nt[yt].height,0,Rt,Pt,Nt[yt].data);for(let jt=0;jt<Tt.length;jt++){let Xe=Tt[jt].image[yt].image;X?Dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,0,0,Xe.width,Xe.height,Rt,Pt,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,de,Xe.width,Xe.height,0,Rt,Pt,Xe.data)}}else{X?Dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Rt,Pt,Nt[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,de,Rt,Pt,Nt[yt]);for(let jt=0;jt<Tt.length;jt++){let fe=Tt[jt];X?Dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,0,0,Rt,Pt,fe.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,de,Rt,Pt,fe.image[yt])}}}x(C)&&m(n.TEXTURE_CUBE_MAP),et.__version=ht.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function nt(P,C,V,K,ht,et){let Bt=r.convert(V.format,V.colorSpace),At=r.convert(V.type),Vt=v(V.internalFormat,Bt,At,V.colorSpace),Xt=i.get(C),wt=i.get(V);if(wt.__renderTarget=C,!Xt.__hasExternalTextures){let Nt=Math.max(1,C.width>>et),te=Math.max(1,C.height>>et);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,et,Vt,Nt,te,C.depth,0,Bt,At,null):e.texImage2D(ht,et,Vt,Nt,te,0,Bt,At,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),It(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ht,wt.__webglTexture,0,Qt(C)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ht,wt.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(P,C,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),C.depthBuffer){let K=C.depthTexture,ht=K&&K.isDepthTexture?K.type:null,et=y(C.stencilBuffer,ht),Bt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=Qt(C);It(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,et,C.width,C.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,et,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,et,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,P)}else{let K=C.textures;for(let ht=0;ht<K.length;ht++){let et=K[ht],Bt=r.convert(et.format,et.colorSpace),At=r.convert(et.type),Vt=v(et.internalFormat,Bt,At,et.colorSpace),Xt=Qt(C);V&&It(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,Vt,C.width,C.height):It(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt,Vt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Vt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(C.depthTexture);K.__renderTarget=C,(!K.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),k(C.depthTexture,0);let ht=K.__webglTexture,et=Qt(C);if(C.depthTexture.format===na)It(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0);else if(C.depthTexture.format===ma)It(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function kt(P){let C=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),K){let ht=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,K.removeEventListener("dispose",ht)};K.addEventListener("dispose",ht),C.__depthDisposeCallback=ht}C.__boundDepthTexture=K}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?at(C.__webglFramebuffer[0],P):at(C.__webglFramebuffer,P)}else if(V){C.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[K]),C.__webglDepthbuffer[K]===void 0)C.__webglDepthbuffer[K]=n.createRenderbuffer(),mt(C.__webglDepthbuffer[K],P,!1);else{let ht=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=C.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,et)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),mt(C.__webglDepthbuffer,P,!1);else{let ht=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,et)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(P,C,V){let K=i.get(P);C!==void 0&&nt(K.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&kt(P)}function I(P){let C=P.texture,V=i.get(P),K=i.get(C);P.addEventListener("dispose",w);let ht=P.textures,et=P.isWebGLCubeRenderTarget===!0,Bt=ht.length>1;if(Bt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=C.version,a.memory.textures++),et){V.__webglFramebuffer=[];for(let At=0;At<6;At++)if(C.mipmaps&&C.mipmaps.length>0){V.__webglFramebuffer[At]=[];for(let Vt=0;Vt<C.mipmaps.length;Vt++)V.__webglFramebuffer[At][Vt]=n.createFramebuffer()}else V.__webglFramebuffer[At]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){V.__webglFramebuffer=[];for(let At=0;At<C.mipmaps.length;At++)V.__webglFramebuffer[At]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let At=0,Vt=ht.length;At<Vt;At++){let Xt=i.get(ht[At]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&It(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let At=0;At<ht.length;At++){let Vt=ht[At];V.__webglColorRenderbuffer[At]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[At]);let Xt=r.convert(Vt.format,Vt.colorSpace),wt=r.convert(Vt.type),Nt=v(Vt.internalFormat,Xt,wt,Vt.colorSpace,P.isXRRenderTarget===!0),te=Qt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,Nt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,V.__webglColorRenderbuffer[At])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),_t(n.TEXTURE_CUBE_MAP,C);for(let At=0;At<6;At++)if(C.mipmaps&&C.mipmaps.length>0)for(let Vt=0;Vt<C.mipmaps.length;Vt++)nt(V.__webglFramebuffer[At][Vt],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Vt);else nt(V.__webglFramebuffer[At],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);x(C)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let At=0,Vt=ht.length;At<Vt;At++){let Xt=ht[At],wt=i.get(Xt),Nt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Nt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Nt,wt.__webglTexture),_t(Nt,Xt),nt(V.__webglFramebuffer,P,Xt,n.COLOR_ATTACHMENT0+At,Nt,0),x(Xt)&&m(Nt)}e.unbindTexture()}else{let At=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(At=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,K.__webglTexture),_t(At,C),C.mipmaps&&C.mipmaps.length>0)for(let Vt=0;Vt<C.mipmaps.length;Vt++)nt(V.__webglFramebuffer[Vt],P,C,n.COLOR_ATTACHMENT0,At,Vt);else nt(V.__webglFramebuffer,P,C,n.COLOR_ATTACHMENT0,At,0);x(C)&&m(At),e.unbindTexture()}P.depthBuffer&&kt(P)}function bt(P){let C=P.textures;for(let V=0,K=C.length;V<K;V++){let ht=C[V];if(x(ht)){let et=_(P),Bt=i.get(ht).__webglTexture;e.bindTexture(et,Bt),m(et),e.unbindTexture()}}}let xt=[],dt=[];function gt(P){if(P.samples>0){if(It(P)===!1){let C=P.textures,V=P.width,K=P.height,ht=n.COLOR_BUFFER_BIT,et=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(P),At=C.length>1;if(At)for(let Xt=0;Xt<C.length;Xt++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);let Vt=P.texture.mipmaps;Vt&&Vt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Xt=0;Xt<C.length;Xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),At){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Xt]);let wt=i.get(C[Xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,wt,0)}n.blitFramebuffer(0,0,V,K,0,0,V,K,ht,n.NEAREST),l===!0&&(xt.length=0,dt.length=0,xt.push(n.COLOR_ATTACHMENT0+Xt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(xt.push(et),dt.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,dt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),At)for(let Xt=0;Xt<C.length;Xt++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Xt]);let wt=i.get(C[Xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let C=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Qt(P){return Math.min(s.maxSamples,P.samples)}function It(P){let C=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function $t(P){let C=a.render.frame;h.get(P)!==C&&(h.set(P,C),P.update())}function ft(P,C){let V=P.colorSpace,K=P.format,ht=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Qr&&V!==Ds&&(ve.getTransfer(V)===De?(K!==Ei||ht!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),C}function ct(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=R,this.setTexture2D=k,this.setTexture2DArray=N,this.setTexture3D=Z,this.setTextureCube=O,this.rebindTextures=Ut,this.setupRenderTarget=I,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=It}function Lv(n,t){function e(i,s=Ds){let r,a=ve.getTransfer(s);if(i===Xi)return n.UNSIGNED_BYTE;if(i===kh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===af)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rf)return n.BYTE;if(i===of)return n.SHORT;if(i===da)return n.UNSIGNED_SHORT;if(i===Dh)return n.INT;if(i===mr)return n.UNSIGNED_INT;if(i===qi)return n.FLOAT;if(i===gr)return n.HALF_FLOAT;if(i===lf)return n.ALPHA;if(i===hf)return n.RGB;if(i===Ei)return n.RGBA;if(i===na)return n.DEPTH_COMPONENT;if(i===ma)return n.DEPTH_STENCIL;if(i===ga)return n.RED;if(i===Nh)return n.RED_INTEGER;if(i===uf)return n.RG;if(i===Fh)return n.RG_INTEGER;if(i===Oh)return n.RGBA_INTEGER;if(i===Uc||i===Nc||i===Fc||i===Oc)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bh||i===zh||i===Vh||i===Hh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gh||i===Wh||i===Xh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gh||i===Wh)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qh||i===Yh||i===Zh||i===jh||i===Jh||i===Qh||i===$h||i===Kh||i===t0||i===e0||i===n0||i===i0||i===s0||i===r0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$h)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===t0)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===e0)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===n0)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===i0)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===s0)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===r0)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===o0||i===a0||i===c0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===o0)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===a0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===c0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===l0||i===h0||i===u0||i===f0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===l0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===h0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===u0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===f0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Dv=`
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

}`,Lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ac(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new vn({vertexShader:Dv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Df=class extends As{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,g=typeof XRWebGLBinding<"u",x=new Lf,m={},_=e.getContextAttributes(),v=null,y=null,M=[],b=[],w=new ce,A=null,T=new pn;T.viewport=new _e;let S=new pn;S.viewport=new _e;let E=[T,S],R=new bh,F=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let B=M[z];return B===void 0&&(B=new aa,M[z]=B),B.getTargetRaySpace()},this.getControllerGrip=function(z){let B=M[z];return B===void 0&&(B=new aa,M[z]=B),B.getGripSpace()},this.getHand=function(z){let B=M[z];return B===void 0&&(B=new aa,M[z]=B),B.getHandSpace()};function k(z){let B=b.indexOf(z.inputSource);if(B===-1)return;let nt=M[B];nt!==void 0&&(nt.update(z.inputSource,z.frame,c||a),nt.dispatchEvent({type:z.type,data:z.inputSource}))}function N(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Z);for(let z=0;z<M.length;z++){let B=b[z];B!==null&&(b[z]=null,M[z].disconnect(B))}F=null,D=null,x.reset();for(let z in m)delete m[z];t.setRenderTarget(v),f=null,d=null,u=null,s=null,y=null,j.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,mt=null,at=null;_.depth&&(at=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=_.stencil?ma:na,mt=_.stencil?pa:mr);let kt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ti(d.textureWidth,d.textureHeight,{format:Ei,type:Xi,depthTexture:new Tc(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let nt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ti(f.framebufferWidth,f.framebufferHeight,{format:Ei,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),j.setContext(s),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(z){for(let B=0;B<z.removed.length;B++){let nt=z.removed[B],mt=b.indexOf(nt);mt>=0&&(b[mt]=null,M[mt].disconnect(nt))}for(let B=0;B<z.added.length;B++){let nt=z.added[B],mt=b.indexOf(nt);if(mt===-1){for(let kt=0;kt<M.length;kt++)if(kt>=b.length){b.push(nt),mt=kt;break}else if(b[kt]===null){b[kt]=nt,mt=kt;break}if(mt===-1)break}let at=M[mt];at&&at.connect(nt)}}let O=new W,it=new W;function lt(z,B,nt){O.setFromMatrixPosition(B.matrixWorld),it.setFromMatrixPosition(nt.matrixWorld);let mt=O.distanceTo(it),at=B.projectionMatrix.elements,kt=nt.projectionMatrix.elements,Ut=at[14]/(at[10]-1),I=at[14]/(at[10]+1),bt=(at[9]+1)/at[5],xt=(at[9]-1)/at[5],dt=(at[8]-1)/at[0],gt=(kt[8]+1)/kt[0],Qt=Ut*dt,It=Ut*gt,$t=mt/(-dt+gt),ft=$t*-dt;if(B.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(ft),z.translateZ($t),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),at[10]===-1)z.projectionMatrix.copy(B.projectionMatrix),z.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let ct=Ut+$t,P=I+$t,C=Qt-ft,V=It+(mt-ft),K=bt*I/P*ct,ht=xt*I/P*ct;z.projectionMatrix.makePerspective(C,V,K,ht,ct,P),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function rt(z,B){B===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(B.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let B=z.near,nt=z.far;x.texture!==null&&(x.depthNear>0&&(B=x.depthNear),x.depthFar>0&&(nt=x.depthFar)),R.near=S.near=T.near=B,R.far=S.far=T.far=nt,(F!==R.near||D!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,D=R.far),R.layers.mask=z.layers.mask|6,T.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let mt=z.parent,at=R.cameras;rt(R,mt);for(let kt=0;kt<at.length;kt++)rt(at[kt],mt);at.length===2?lt(R,T,S):R.projectionMatrix.copy(T.projectionMatrix),_t(z,R,mt)};function _t(z,B,nt){nt===null?z.matrix.copy(B.matrixWorld):(z.matrix.copy(nt.matrixWorld),z.matrix.invert(),z.matrix.multiply(B.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(B.projectionMatrix),z.projectionMatrixInverse.copy(B.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=nh*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(z){return m[z]};let Mt=null;function Y(z,B){if(h=B.getViewerPose(c||a),p=B,h!==null){let nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let mt=!1;nt.length!==R.cameras.length&&(R.cameras.length=0,mt=!0);for(let I=0;I<nt.length;I++){let bt=nt[I],xt=null;if(f!==null)xt=f.getViewport(bt);else{let gt=u.getViewSubImage(d,bt);xt=gt.viewport,I===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let dt=E[I];dt===void 0&&(dt=new pn,dt.layers.enable(I),dt.viewport=new _e,E[I]=dt),dt.matrix.fromArray(bt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(bt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(xt.x,xt.y,xt.width,xt.height),I===0&&(R.matrix.copy(dt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),mt===!0&&R.cameras.push(dt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let I=u.getDepthInformation(nt[0]);I&&I.isValid&&I.texture&&x.init(I,s.renderState)}if(at&&at.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let I=0;I<nt.length;I++){let bt=nt[I].camera;if(bt){let xt=m[bt];xt||(xt=new Ac,m[bt]=xt);let dt=u.getCameraImage(bt);xt.sourceTexture=dt}}}}for(let nt=0;nt<M.length;nt++){let mt=b[nt],at=M[nt];mt!==null&&at!==void 0&&at.update(mt,B,c||a)}Mt&&Mt(z,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),p=null}let j=new Um;j.setAnimationLoop(Y),this.setAnimationLoop=function(z){Mt=z},this.dispose=function(){}}},oo=new Vi,Uv=new me;function Nv(n,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,gf(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,_,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&f(x,m,y)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,_,v):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Cn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Cn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let _=t.get(m),v=_.envMap,y=_.envMapRotation;v&&(x.envMap.value=v,oo.copy(y),oo.x*=-1,oo.y*=-1,oo.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(oo.y*=-1,oo.z*=-1),x.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(oo)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,_,v){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*_,x.scale.value=v*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function f(x,m,_){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let _=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fv(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function c(_,v){let y=s[_.id];y===void 0&&(p(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",x));let M=v.program;i.updateUBOMapping(_,M);let b=t.render.frame;r[_.id]!==b&&(d(_),r[_.id]=b)}function h(_){let v=u();_.__bindingPointIndex=v;let y=n.createBuffer(),M=_.__size,b=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=s[_.id],y=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let b=0,w=y.length;b<w;b++){let A=Array.isArray(y[b])?y[b]:[y[b]];for(let T=0,S=A.length;T<S;T++){let E=A[T];if(f(E,b,T,M)===!0){let R=E.__offset,F=Array.isArray(E.value)?E.value:[E.value],D=0;for(let k=0;k<F.length;k++){let N=F[k],Z=g(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,R+D,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,D),D+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,v,y,M){let b=_.value,w=v+"_"+y;if(M[w]===void 0)return typeof b=="number"||typeof b=="boolean"?M[w]=b:M[w]=b.clone(),!0;{let A=M[w];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return M[w]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function p(_){let v=_.uniforms,y=0,M=16;for(let w=0,A=v.length;w<A;w++){let T=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,E=T.length;S<E;S++){let R=T[S],F=Array.isArray(R.value)?R.value:[R.value];for(let D=0,k=F.length;D<k;D++){let N=F[D],Z=g(N),O=y%M,it=O%Z.boundary,lt=O+it;y+=it,lt!==0&&M-lt<Z.storage&&(y+=M-lt),R.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=Z.storage}}}let b=y%M;return b>0&&(y+=M-b),_.__size=y,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function x(_){let v=_.target;v.removeEventListener("dispose",x);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var va=class{constructor(t={}){let{canvas:e=am(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Je;let b=0,w=0,A=null,T=-1,S=null,E=new _e,R=new _e,F=null,D=new Gt(0),k=0,N=e.width,Z=e.height,O=1,it=null,lt=null,rt=new _e(0,0,N,Z),_t=new _e(0,0,N,Z),Mt=!1,Y=new la,j=!1,z=!1,B=new me,nt=new W,mt=new _e,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Ut(){return A===null?O:1}let I=i;function bt(L,J){return e.getContext(L,J)}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),I===null){let J="webgl2";if(I=bt(J,L),I===null)throw bt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let xt,dt,gt,Qt,It,$t,ft,ct,P,C,V,K,ht,et,Bt,At,Vt,Xt,wt,Nt,te,Rt,Pt,de;function X(){xt=new e_(I),xt.init(),Rt=new Lv(I,xt),dt=new Z3(I,xt,t,Rt),gt=new Iv(I,xt),dt.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),Qt=new s_(I),It=new xv,$t=new Pv(I,xt,gt,It,dt,Rt,Qt),ft=new J3(y),ct=new t_(y),P=new hx(I),Pt=new q3(I,P),C=new n_(I,P,Qt,Pt),V=new o_(I,C,P,Qt),wt=new r_(I,dt,$t),At=new j3(It),K=new gv(y,ft,ct,xt,dt,Pt,At),ht=new Nv(y,It),et=new _v,Bt=new Tv(xt),Xt=new X3(y,ft,ct,gt,V,f,l),Vt=new Cv(y,V,dt),de=new Fv(I,Qt,dt,gt),Nt=new Y3(I,xt,Qt),te=new i_(I,xt,Qt),Qt.programs=K.programs,y.capabilities=dt,y.extensions=xt,y.properties=It,y.renderLists=et,y.shadowMap=Vt,y.state=gt,y.info=Qt}X();let Ct=new Df(y,I);this.xr=Ct,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let L=xt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=xt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(L){L!==void 0&&(O=L,this.setSize(N,Z,!1))},this.getSize=function(L){return L.set(N,Z)},this.setSize=function(L,J,st=!0){if(Ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=L,Z=J,e.width=Math.floor(L*O),e.height=Math.floor(J*O),st===!0&&(e.style.width=L+"px",e.style.height=J+"px"),this.setViewport(0,0,L,J)},this.getDrawingBufferSize=function(L){return L.set(N*O,Z*O).floor()},this.setDrawingBufferSize=function(L,J,st){N=L,Z=J,O=st,e.width=Math.floor(L*st),e.height=Math.floor(J*st),this.setViewport(0,0,L,J)},this.getCurrentViewport=function(L){return L.copy(E)},this.getViewport=function(L){return L.copy(rt)},this.setViewport=function(L,J,st,ot){L.isVector4?rt.set(L.x,L.y,L.z,L.w):rt.set(L,J,st,ot),gt.viewport(E.copy(rt).multiplyScalar(O).round())},this.getScissor=function(L){return L.copy(_t)},this.setScissor=function(L,J,st,ot){L.isVector4?_t.set(L.x,L.y,L.z,L.w):_t.set(L,J,st,ot),gt.scissor(R.copy(_t).multiplyScalar(O).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(L){gt.setScissorTest(Mt=L)},this.setOpaqueSort=function(L){it=L},this.setTransparentSort=function(L){lt=L},this.getClearColor=function(L){return L.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(L=!0,J=!0,st=!0){let ot=0;if(L){let Q=!1;if(A!==null){let Et=A.texture.format;Q=Et===Oh||Et===Fh||Et===Nh}if(Q){let Et=A.texture.type,Ot=Et===Xi||Et===mr||Et===da||Et===pa||Et===kh||Et===Uh,Zt=Xt.getClearColor(),Ht=Xt.getClearAlpha(),se=Zt.r,oe=Zt.g,ee=Zt.b;Ot?(p[0]=se,p[1]=oe,p[2]=ee,p[3]=Ht,I.clearBufferuiv(I.COLOR,0,p)):(g[0]=se,g[1]=oe,g[2]=ee,g[3]=Ht,I.clearBufferiv(I.COLOR,0,g))}else ot|=I.COLOR_BUFFER_BIT}J&&(ot|=I.DEPTH_BUFFER_BIT),st&&(ot|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Xt.dispose(),et.dispose(),Bt.dispose(),It.dispose(),ft.dispose(),ct.dispose(),V.dispose(),Pt.dispose(),de.dispose(),K.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",ns),Ct.removeEventListener("sessionend",Dd),Br.stop()};function Dt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let L=Qt.autoReset,J=Vt.enabled,st=Vt.autoUpdate,ot=Vt.needsUpdate,Q=Vt.type;X(),Qt.autoReset=L,Vt.enabled=J,Vt.autoUpdate=st,Vt.needsUpdate=ot,Vt.type=Q}function Tt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function yt(L){let J=L.target;J.removeEventListener("dispose",yt),jt(J)}function jt(L){fe(L),It.remove(L)}function fe(L){let J=It.get(L).programs;J!==void 0&&(J.forEach(function(st){K.releaseProgram(st)}),L.isShaderMaterial&&K.releaseShaderCache(L))}this.renderBufferDirect=function(L,J,st,ot,Q,Et){J===null&&(J=at);let Ot=Q.isMesh&&Q.matrixWorld.determinant()<0,Zt=S2(L,J,st,ot,Q);gt.setMaterial(ot,Ot);let Ht=st.index,se=1;if(ot.wireframe===!0){if(Ht=C.getWireframeAttribute(st),Ht===void 0)return;se=2}let oe=st.drawRange,ee=st.attributes.position,xe=oe.start*se,Fe=(oe.start+oe.count)*se;Et!==null&&(xe=Math.max(xe,Et.start*se),Fe=Math.min(Fe,(Et.start+Et.count)*se)),Ht!==null?(xe=Math.max(xe,0),Fe=Math.min(Fe,Ht.count)):ee!=null&&(xe=Math.max(xe,0),Fe=Math.min(Fe,ee.count));let rn=Fe-xe;if(rn<0||rn===1/0)return;Pt.setup(Q,ot,Zt,st,Ht);let Ye,Ve=Nt;if(Ht!==null&&(Ye=P.get(Ht),Ve=te,Ve.setIndex(Ye)),Q.isMesh)ot.wireframe===!0?(gt.setLineWidth(ot.wireframeLinewidth*Ut()),Ve.setMode(I.LINES)):Ve.setMode(I.TRIANGLES);else if(Q.isLine){let ne=ot.linewidth;ne===void 0&&(ne=1),gt.setLineWidth(ne*Ut()),Q.isLineSegments?Ve.setMode(I.LINES):Q.isLineLoop?Ve.setMode(I.LINE_LOOP):Ve.setMode(I.LINE_STRIP)}else Q.isPoints?Ve.setMode(I.POINTS):Q.isSprite&&Ve.setMode(I.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)ia("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ve.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))Ve.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ne=Q._multiDrawStarts,$e=Q._multiDrawCounts,be=Q._multiDrawCount,ci=Ht?P.get(Ht).bytesPerElement:1,ko=It.get(ot).currentProgram.getUniforms();for(let li=0;li<be;li++)ko.setValue(I,"_gl_DrawID",li),Ve.render(ne[li]/ci,$e[li])}else if(Q.isInstancedMesh)Ve.renderInstances(xe,rn,Q.count);else if(st.isInstancedBufferGeometry){let ne=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,$e=Math.min(st.instanceCount,ne);Ve.renderInstances(xe,rn,$e)}else Ve.render(xe,rn)};function Xe(L,J,st){L.transparent===!0&&L.side===Re&&L.forceSinglePass===!1?(L.side=Cn,L.needsUpdate=!0,Ml(L,J,st),L.side=Ts,L.needsUpdate=!0,Ml(L,J,st),L.side=Re):Ml(L,J,st)}this.compile=function(L,J,st=null){st===null&&(st=L),m=Bt.get(st),m.init(J),v.push(m),st.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))}),L!==st&&L.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))}),m.setupLights();let ot=new Set;return L.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Et=Q.material;if(Et)if(Array.isArray(Et))for(let Ot=0;Ot<Et.length;Ot++){let Zt=Et[Ot];Xe(Zt,st,Q),ot.add(Zt)}else Xe(Et,st,Q),ot.add(Et)}),m=v.pop(),ot},this.compileAsync=function(L,J,st=null){let ot=this.compile(L,J,st);return new Promise(Q=>{function Et(){if(ot.forEach(function(Ot){It.get(Ot).currentProgram.isReady()&&ot.delete(Ot)}),ot.size===0){Q(L);return}setTimeout(Et,10)}xt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Ee=null;function ms(L){Ee&&Ee(L)}function ns(){Br.stop()}function Dd(){Br.start()}let Br=new Um;Br.setAnimationLoop(ms),typeof self<"u"&&Br.setContext(self),this.setAnimationLoop=function(L){Ee=L,Ct.setAnimationLoop(L),L===null?Br.stop():Br.start()},Ct.addEventListener("sessionstart",ns),Ct.addEventListener("sessionend",Dd),this.render=function(L,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(J),J=Ct.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,J,A),m=Bt.get(L,v.length),m.init(J),v.push(m),B.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Y.setFromProjectionMatrix(B,Bi,J.reversedDepth),z=this.localClippingEnabled,j=At.init(this.clippingPlanes,z),x=et.get(L,_.length),x.init(),_.push(x),Ct.enabled===!0&&Ct.isPresenting===!0){let Et=y.xr.getDepthSensingMesh();Et!==null&&au(Et,J,-1/0,y.sortObjects)}au(L,J,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(it,lt),kt=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,kt&&Xt.addToRenderList(x,L),this.info.render.frame++,j===!0&&At.beginShadows();let st=m.state.shadowsArray;Vt.render(st,L,J),j===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();let ot=x.opaque,Q=x.transmissive;if(m.setupLights(),J.isArrayCamera){let Et=J.cameras;if(Q.length>0)for(let Ot=0,Zt=Et.length;Ot<Zt;Ot++){let Ht=Et[Ot];Ud(ot,Q,L,Ht)}kt&&Xt.render(L);for(let Ot=0,Zt=Et.length;Ot<Zt;Ot++){let Ht=Et[Ot];kd(x,L,Ht,Ht.viewport)}}else Q.length>0&&Ud(ot,Q,L,J),kt&&Xt.render(L),kd(x,L,J);A!==null&&w===0&&($t.updateMultisampleRenderTarget(A),$t.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(y,L,J),Pt.resetDefaultState(),T=-1,S=null,v.pop(),v.length>0?(m=v[v.length-1],j===!0&&At.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function au(L,J,st,ot){if(L.visible===!1)return;if(L.layers.test(J.layers)){if(L.isGroup)st=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(J);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Y.intersectsSprite(L)){ot&&mt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(B);let Ot=V.update(L),Zt=L.material;Zt.visible&&x.push(L,Ot,Zt,st,mt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Y.intersectsObject(L))){let Ot=V.update(L),Zt=L.material;if(ot&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),mt.copy(L.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),mt.copy(Ot.boundingSphere.center)),mt.applyMatrix4(L.matrixWorld).applyMatrix4(B)),Array.isArray(Zt)){let Ht=Ot.groups;for(let se=0,oe=Ht.length;se<oe;se++){let ee=Ht[se],xe=Zt[ee.materialIndex];xe&&xe.visible&&x.push(L,Ot,xe,st,mt.z,ee)}}else Zt.visible&&x.push(L,Ot,Zt,st,mt.z,null)}}let Et=L.children;for(let Ot=0,Zt=Et.length;Ot<Zt;Ot++)au(Et[Ot],J,st,ot)}function kd(L,J,st,ot){let Q=L.opaque,Et=L.transmissive,Ot=L.transparent;m.setupLightsView(st),j===!0&&At.setGlobalState(y.clippingPlanes,st),ot&&gt.viewport(E.copy(ot)),Q.length>0&&bl(Q,J,st),Et.length>0&&bl(Et,J,st),Ot.length>0&&bl(Ot,J,st),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Ud(L,J,st,ot){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ot.id]===void 0&&(m.state.transmissionRenderTarget[ot.id]=new Ti(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?gr:Xi,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let Et=m.state.transmissionRenderTarget[ot.id],Ot=ot.viewport||E;Et.setSize(Ot.z*y.transmissionResolutionScale,Ot.w*y.transmissionResolutionScale);let Zt=y.getRenderTarget(),Ht=y.getActiveCubeFace(),se=y.getActiveMipmapLevel();y.setRenderTarget(Et),y.getClearColor(D),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),kt&&Xt.render(st);let oe=y.toneMapping;y.toneMapping=Ls;let ee=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),m.setupLightsView(ot),j===!0&&At.setGlobalState(y.clippingPlanes,ot),bl(L,st,ot),$t.updateMultisampleRenderTarget(Et),$t.updateRenderTargetMipmap(Et),xt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Fe=0,rn=J.length;Fe<rn;Fe++){let Ye=J[Fe],Ve=Ye.object,ne=Ye.geometry,$e=Ye.material,be=Ye.group;if($e.side===Re&&Ve.layers.test(ot.layers)){let ci=$e.side;$e.side=Cn,$e.needsUpdate=!0,Nd(Ve,st,ot,ne,$e,be),$e.side=ci,$e.needsUpdate=!0,xe=!0}}xe===!0&&($t.updateMultisampleRenderTarget(Et),$t.updateRenderTargetMipmap(Et))}y.setRenderTarget(Zt,Ht,se),y.setClearColor(D,k),ee!==void 0&&(ot.viewport=ee),y.toneMapping=oe}function bl(L,J,st){let ot=J.isScene===!0?J.overrideMaterial:null;for(let Q=0,Et=L.length;Q<Et;Q++){let Ot=L[Q],Zt=Ot.object,Ht=Ot.geometry,se=Ot.group,oe=Ot.material;oe.allowOverride===!0&&ot!==null&&(oe=ot),Zt.layers.test(st.layers)&&Nd(Zt,J,st,Ht,oe,se)}}function Nd(L,J,st,ot,Q,Et){L.onBeforeRender(y,J,st,ot,Q,Et),L.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Q.onBeforeRender(y,J,st,ot,L,Et),Q.transparent===!0&&Q.side===Re&&Q.forceSinglePass===!1?(Q.side=Cn,Q.needsUpdate=!0,y.renderBufferDirect(st,J,ot,Q,L,Et),Q.side=Ts,Q.needsUpdate=!0,y.renderBufferDirect(st,J,ot,Q,L,Et),Q.side=Re):y.renderBufferDirect(st,J,ot,Q,L,Et),L.onAfterRender(y,J,st,ot,Q,Et)}function Ml(L,J,st){J.isScene!==!0&&(J=at);let ot=It.get(L),Q=m.state.lights,Et=m.state.shadowsArray,Ot=Q.state.version,Zt=K.getParameters(L,Q.state,Et,J,st),Ht=K.getProgramCacheKey(Zt),se=ot.programs;ot.environment=L.isMeshStandardMaterial?J.environment:null,ot.fog=J.fog,ot.envMap=(L.isMeshStandardMaterial?ct:ft).get(L.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&L.envMap===null?J.environmentRotation:L.envMapRotation,se===void 0&&(L.addEventListener("dispose",yt),se=new Map,ot.programs=se);let oe=se.get(Ht);if(oe!==void 0){if(ot.currentProgram===oe&&ot.lightsStateVersion===Ot)return Od(L,Zt),oe}else Zt.uniforms=K.getUniforms(L),L.onBeforeCompile(Zt,y),oe=K.acquireProgram(Zt,Ht),se.set(Ht,oe),ot.uniforms=Zt.uniforms;let ee=ot.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ee.clippingPlanes=At.uniform),Od(L,Zt),ot.needsLights=T2(L),ot.lightsStateVersion=Ot,ot.needsLights&&(ee.ambientLightColor.value=Q.state.ambient,ee.lightProbe.value=Q.state.probe,ee.directionalLights.value=Q.state.directional,ee.directionalLightShadows.value=Q.state.directionalShadow,ee.spotLights.value=Q.state.spot,ee.spotLightShadows.value=Q.state.spotShadow,ee.rectAreaLights.value=Q.state.rectArea,ee.ltc_1.value=Q.state.rectAreaLTC1,ee.ltc_2.value=Q.state.rectAreaLTC2,ee.pointLights.value=Q.state.point,ee.pointLightShadows.value=Q.state.pointShadow,ee.hemisphereLights.value=Q.state.hemi,ee.directionalShadowMap.value=Q.state.directionalShadowMap,ee.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ee.spotShadowMap.value=Q.state.spotShadowMap,ee.spotLightMatrix.value=Q.state.spotLightMatrix,ee.spotLightMap.value=Q.state.spotLightMap,ee.pointShadowMap.value=Q.state.pointShadowMap,ee.pointShadowMatrix.value=Q.state.pointShadowMatrix),ot.currentProgram=oe,ot.uniformsList=null,oe}function Fd(L){if(L.uniformsList===null){let J=L.currentProgram.getUniforms();L.uniformsList=_a.seqWithValue(J.seq,L.uniforms)}return L.uniformsList}function Od(L,J){let st=It.get(L);st.outputColorSpace=J.outputColorSpace,st.batching=J.batching,st.batchingColor=J.batchingColor,st.instancing=J.instancing,st.instancingColor=J.instancingColor,st.instancingMorph=J.instancingMorph,st.skinning=J.skinning,st.morphTargets=J.morphTargets,st.morphNormals=J.morphNormals,st.morphColors=J.morphColors,st.morphTargetsCount=J.morphTargetsCount,st.numClippingPlanes=J.numClippingPlanes,st.numIntersection=J.numClipIntersection,st.vertexAlphas=J.vertexAlphas,st.vertexTangents=J.vertexTangents,st.toneMapping=J.toneMapping}function S2(L,J,st,ot,Q){J.isScene!==!0&&(J=at),$t.resetTextureUnits();let Et=J.fog,Ot=ot.isMeshStandardMaterial?J.environment:null,Zt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Qr,Ht=(ot.isMeshStandardMaterial?ct:ft).get(ot.envMap||Ot),se=ot.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,oe=!!st.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),ee=!!st.morphAttributes.position,xe=!!st.morphAttributes.normal,Fe=!!st.morphAttributes.color,rn=Ls;ot.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(rn=y.toneMapping);let Ye=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Ve=Ye!==void 0?Ye.length:0,ne=It.get(ot),$e=m.state.lights;if(j===!0&&(z===!0||L!==S)){let Wn=L===S&&ot.id===T;At.setState(ot,L,Wn)}let be=!1;ot.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==$e.state.version||ne.outputColorSpace!==Zt||Q.isBatchedMesh&&ne.batching===!1||!Q.isBatchedMesh&&ne.batching===!0||Q.isBatchedMesh&&ne.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&ne.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&ne.instancing===!1||!Q.isInstancedMesh&&ne.instancing===!0||Q.isSkinnedMesh&&ne.skinning===!1||!Q.isSkinnedMesh&&ne.skinning===!0||Q.isInstancedMesh&&ne.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&ne.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&ne.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&ne.instancingMorph===!1&&Q.morphTexture!==null||ne.envMap!==Ht||ot.fog===!0&&ne.fog!==Et||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==At.numPlanes||ne.numIntersection!==At.numIntersection)||ne.vertexAlphas!==se||ne.vertexTangents!==oe||ne.morphTargets!==ee||ne.morphNormals!==xe||ne.morphColors!==Fe||ne.toneMapping!==rn||ne.morphTargetsCount!==Ve)&&(be=!0):(be=!0,ne.__version=ot.version);let ci=ne.currentProgram;be===!0&&(ci=Ml(ot,J,Q));let ko=!1,li=!1,Qa=!1,Ke=ci.getUniforms(),Mi=ne.uniforms;if(gt.useProgram(ci.program)&&(ko=!0,li=!0,Qa=!0),ot.id!==T&&(T=ot.id,li=!0),ko||S!==L){gt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ke.setValue(I,"projectionMatrix",L.projectionMatrix),Ke.setValue(I,"viewMatrix",L.matrixWorldInverse);let $n=Ke.map.cameraPosition;$n!==void 0&&$n.setValue(I,nt.setFromMatrixPosition(L.matrixWorld)),dt.logarithmicDepthBuffer&&Ke.setValue(I,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Ke.setValue(I,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,li=!0,Qa=!0)}if(Q.isSkinnedMesh){Ke.setOptional(I,Q,"bindMatrix"),Ke.setOptional(I,Q,"bindMatrixInverse");let Wn=Q.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Ke.setValue(I,"boneTexture",Wn.boneTexture,$t))}Q.isBatchedMesh&&(Ke.setOptional(I,Q,"batchingTexture"),Ke.setValue(I,"batchingTexture",Q._matricesTexture,$t),Ke.setOptional(I,Q,"batchingIdTexture"),Ke.setValue(I,"batchingIdTexture",Q._indirectTexture,$t),Ke.setOptional(I,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ke.setValue(I,"batchingColorTexture",Q._colorsTexture,$t));let Si=st.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&wt.update(Q,st,ci),(li||ne.receiveShadow!==Q.receiveShadow)&&(ne.receiveShadow=Q.receiveShadow,Ke.setValue(I,"receiveShadow",Q.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(Mi.envMap.value=Ht,Mi.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&J.environment!==null&&(Mi.envMapIntensity.value=J.environmentIntensity),li&&(Ke.setValue(I,"toneMappingExposure",y.toneMappingExposure),ne.needsLights&&w2(Mi,Qa),Et&&ot.fog===!0&&ht.refreshFogUniforms(Mi,Et),ht.refreshMaterialUniforms(Mi,ot,O,Z,m.state.transmissionRenderTarget[L.id]),_a.upload(I,Fd(ne),Mi,$t)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(_a.upload(I,Fd(ne),Mi,$t),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Ke.setValue(I,"center",Q.center),Ke.setValue(I,"modelViewMatrix",Q.modelViewMatrix),Ke.setValue(I,"normalMatrix",Q.normalMatrix),Ke.setValue(I,"modelMatrix",Q.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let Wn=ot.uniformsGroups;for(let $n=0,cu=Wn.length;$n<cu;$n++){let zr=Wn[$n];de.update(zr,ci),de.bind(zr,ci)}}return ci}function w2(L,J){L.ambientLightColor.needsUpdate=J,L.lightProbe.needsUpdate=J,L.directionalLights.needsUpdate=J,L.directionalLightShadows.needsUpdate=J,L.pointLights.needsUpdate=J,L.pointLightShadows.needsUpdate=J,L.spotLights.needsUpdate=J,L.spotLightShadows.needsUpdate=J,L.rectAreaLights.needsUpdate=J,L.hemisphereLights.needsUpdate=J}function T2(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,J,st){let ot=It.get(L);ot.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),It.get(L.texture).__webglTexture=J,It.get(L.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:st,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,J){let st=It.get(L);st.__webglFramebuffer=J,st.__useDefaultFramebuffer=J===void 0};let A2=I.createFramebuffer();this.setRenderTarget=function(L,J=0,st=0){A=L,b=J,w=st;let ot=!0,Q=null,Et=!1,Ot=!1;if(L){let Ht=It.get(L);if(Ht.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(I.FRAMEBUFFER,null),ot=!1;else if(Ht.__webglFramebuffer===void 0)$t.setupRenderTarget(L);else if(Ht.__hasExternalTextures)$t.rebindTextures(L,It.get(L.texture).__webglTexture,It.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ee=L.depthTexture;if(Ht.__boundDepthTexture!==ee){if(ee!==null&&It.has(ee)&&(L.width!==ee.image.width||L.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(L)}}let se=L.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ot=!0);let oe=It.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(oe[J])?Q=oe[J][st]:Q=oe[J],Et=!0):L.samples>0&&$t.useMultisampledRTT(L)===!1?Q=It.get(L).__webglMultisampledFramebuffer:Array.isArray(oe)?Q=oe[st]:Q=oe,E.copy(L.viewport),R.copy(L.scissor),F=L.scissorTest}else E.copy(rt).multiplyScalar(O).floor(),R.copy(_t).multiplyScalar(O).floor(),F=Mt;if(st!==0&&(Q=A2),gt.bindFramebuffer(I.FRAMEBUFFER,Q)&&ot&&gt.drawBuffers(L,Q),gt.viewport(E),gt.scissor(R),gt.setScissorTest(F),Et){let Ht=It.get(L.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ht.__webglTexture,st)}else if(Ot){let Ht=J;for(let se=0;se<L.textures.length;se++){let oe=It.get(L.textures[se]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+se,oe.__webglTexture,st,Ht)}}else if(L!==null&&st!==0){let Ht=It.get(L.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ht.__webglTexture,st)}T=-1},this.readRenderTargetPixels=function(L,J,st,ot,Q,Et,Ot,Zt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=It.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ht=Ht[Ot]),Ht){gt.bindFramebuffer(I.FRAMEBUFFER,Ht);try{let se=L.textures[Zt],oe=se.format,ee=se.type;if(!dt.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=L.width-ot&&st>=0&&st<=L.height-Q&&(L.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Zt),I.readPixels(J,st,ot,Q,Rt.convert(oe),Rt.convert(ee),Et))}finally{let se=A!==null?It.get(A).__webglFramebuffer:null;gt.bindFramebuffer(I.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(L,J,st,ot,Q,Et,Ot,Zt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=It.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ht=Ht[Ot]),Ht)if(J>=0&&J<=L.width-ot&&st>=0&&st<=L.height-Q){gt.bindFramebuffer(I.FRAMEBUFFER,Ht);let se=L.textures[Zt],oe=se.format,ee=se.type;if(!dt.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,xe),I.bufferData(I.PIXEL_PACK_BUFFER,Et.byteLength,I.STREAM_READ),L.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Zt),I.readPixels(J,st,ot,Q,Rt.convert(oe),Rt.convert(ee),0);let Fe=A!==null?It.get(A).__webglFramebuffer:null;gt.bindFramebuffer(I.FRAMEBUFFER,Fe);let rn=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await cm(I,rn,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,xe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Et),I.deleteBuffer(xe),I.deleteSync(rn),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,J=null,st=0){let ot=Math.pow(2,-st),Q=Math.floor(L.image.width*ot),Et=Math.floor(L.image.height*ot),Ot=J!==null?J.x:0,Zt=J!==null?J.y:0;$t.setTexture2D(L,0),I.copyTexSubImage2D(I.TEXTURE_2D,st,0,0,Ot,Zt,Q,Et),gt.unbindTexture()};let E2=I.createFramebuffer(),C2=I.createFramebuffer();this.copyTextureToTexture=function(L,J,st=null,ot=null,Q=0,Et=null){Et===null&&(Q!==0?(ia("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=Q,Q=0):Et=0);let Ot,Zt,Ht,se,oe,ee,xe,Fe,rn,Ye=L.isCompressedTexture?L.mipmaps[Et]:L.image;if(st!==null)Ot=st.max.x-st.min.x,Zt=st.max.y-st.min.y,Ht=st.isBox3?st.max.z-st.min.z:1,se=st.min.x,oe=st.min.y,ee=st.isBox3?st.min.z:0;else{let Si=Math.pow(2,-Q);Ot=Math.floor(Ye.width*Si),Zt=Math.floor(Ye.height*Si),L.isDataArrayTexture?Ht=Ye.depth:L.isData3DTexture?Ht=Math.floor(Ye.depth*Si):Ht=1,se=0,oe=0,ee=0}ot!==null?(xe=ot.x,Fe=ot.y,rn=ot.z):(xe=0,Fe=0,rn=0);let Ve=Rt.convert(J.format),ne=Rt.convert(J.type),$e;J.isData3DTexture?($t.setTexture3D(J,0),$e=I.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?($t.setTexture2DArray(J,0),$e=I.TEXTURE_2D_ARRAY):($t.setTexture2D(J,0),$e=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,J.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,J.unpackAlignment);let be=I.getParameter(I.UNPACK_ROW_LENGTH),ci=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ko=I.getParameter(I.UNPACK_SKIP_PIXELS),li=I.getParameter(I.UNPACK_SKIP_ROWS),Qa=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ye.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ye.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,se),I.pixelStorei(I.UNPACK_SKIP_ROWS,oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ee);let Ke=L.isDataArrayTexture||L.isData3DTexture,Mi=J.isDataArrayTexture||J.isData3DTexture;if(L.isDepthTexture){let Si=It.get(L),Wn=It.get(J),$n=It.get(Si.__renderTarget),cu=It.get(Wn.__renderTarget);gt.bindFramebuffer(I.READ_FRAMEBUFFER,$n.__webglFramebuffer),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,cu.__webglFramebuffer);for(let zr=0;zr<Ht;zr++)Ke&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,It.get(L).__webglTexture,Q,ee+zr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,It.get(J).__webglTexture,Et,rn+zr)),I.blitFramebuffer(se,oe,Ot,Zt,xe,Fe,Ot,Zt,I.DEPTH_BUFFER_BIT,I.NEAREST);gt.bindFramebuffer(I.READ_FRAMEBUFFER,null),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Q!==0||L.isRenderTargetTexture||It.has(L)){let Si=It.get(L),Wn=It.get(J);gt.bindFramebuffer(I.READ_FRAMEBUFFER,E2),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,C2);for(let $n=0;$n<Ht;$n++)Ke?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Si.__webglTexture,Q,ee+$n):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Si.__webglTexture,Q),Mi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wn.__webglTexture,Et,rn+$n):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wn.__webglTexture,Et),Q!==0?I.blitFramebuffer(se,oe,Ot,Zt,xe,Fe,Ot,Zt,I.COLOR_BUFFER_BIT,I.NEAREST):Mi?I.copyTexSubImage3D($e,Et,xe,Fe,rn+$n,se,oe,Ot,Zt):I.copyTexSubImage2D($e,Et,xe,Fe,se,oe,Ot,Zt);gt.bindFramebuffer(I.READ_FRAMEBUFFER,null),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Mi?L.isDataTexture||L.isData3DTexture?I.texSubImage3D($e,Et,xe,Fe,rn,Ot,Zt,Ht,Ve,ne,Ye.data):J.isCompressedArrayTexture?I.compressedTexSubImage3D($e,Et,xe,Fe,rn,Ot,Zt,Ht,Ve,Ye.data):I.texSubImage3D($e,Et,xe,Fe,rn,Ot,Zt,Ht,Ve,ne,Ye):L.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Et,xe,Fe,Ot,Zt,Ve,ne,Ye.data):L.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Et,xe,Fe,Ye.width,Ye.height,Ve,Ye.data):I.texSubImage2D(I.TEXTURE_2D,Et,xe,Fe,Ot,Zt,Ve,ne,Ye);I.pixelStorei(I.UNPACK_ROW_LENGTH,be),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ci),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ko),I.pixelStorei(I.UNPACK_SKIP_ROWS,li),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Qa),Et===0&&J.generateMipmaps&&I.generateMipmap($e),gt.unbindTexture()},this.initRenderTarget=function(L){It.get(L).__webglFramebuffer===void 0&&$t.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?$t.setTextureCube(L,0):L.isData3DTexture?$t.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?$t.setTexture2DArray(L,0):$t.setTexture2D(L,0),gt.unbindTexture()},this.resetState=function(){b=0,w=0,A=null,gt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var xr={Attack:{name:"Accurate",move:"Thrust",bonus:3},Strength:{name:"Aggressive",bonus:3},Defense:{name:"Defensive",bonus:3}},Ma={fists:{name:"Unarmed",hands:0,ticks:4,accuracy:0,power:0,reach:1.34},dagger:{name:"Wooden dagger",hands:1,ticks:3,accuracy:10,power:1,reach:1.49,length:.335},shortSword:{name:"Wooden short sword",hands:1,ticks:4,accuracy:18,power:2,reach:1.63,length:.63},longSword:{name:"Wooden longsword",hands:2,ticks:6,accuracy:24,power:4,reach:1.79,length:.98}},Uf={name:"Wooden shield",slot:"offhand",defense:24,about:"Strapped willow planks. Requires a one-handed weapon. +24 guard."},lo=["dagger","shortSword","longSword","shield"],v0=Object.fromEntries(lo.map(n=>{if(n==="shield")return[n,Uf];let t=Ma[n];return[n,{name:t.name,slot:"weapon",about:(t.hands===1?"One hand":"Two hands")+" \xB7 "+(t.ticks*.6).toFixed(1)+"s \xB7 +"+t.accuracy+" accuracy \xB7 +"+t.power+" power."}]})),si=n=>Ma[n.equipment.weapon?.id??"fists"];function zm(n,t,e){let i=e?v0[e]?.slot??(e==="torch"?"offhand":null):null;if(e&&(!i||n.equipment[i]?.id!==e))return"That isn\u2019t equipped.";let s=e?null:n.bag[t],r=i??(s?.id==="torch"?"offhand":v0[s?.id]?.slot);if(!r)return"You can\u2019t equip that.";if(s?.id==="shield"&&si(n).hands!==1)return"Equip a one-handed weapon first.";if(s&&r==="offhand"&&si(n).hands===2)return"The longsword takes both hands.";let a={...n.equipment,[r]:s},o=n.bag.slice();s&&(o[t]=null);let l=[n.equipment[r]],c=Ma[a.weapon?.id??"fists"].hands;a.offhand&&(c===2||!c&&a.offhand.id==="shield")&&(l.push(a.offhand),a.offhand=null);for(let h of l){if(!h)continue;let u=s&&!o[t]?t:o.indexOf(null);if(u<0)return"Make room in your bag first.";o[u]=h}n.equipment=a,n.bag=o}var cs=28,ze={...v0,pork:{name:"Boar cut",about:"A thick cut of wild pork. Roast it at the quayside grill."},chop:{name:"Roast chop",food:6,about:"Crackling on one side. Charcoal on the other."},tusk:{name:"Boar tusk",about:"Ione buys these for the carver who makes her hairpins."},coin:{name:"Obols",stack:!0,about:"Good at any counter in Portus Debitum."},torch:{name:"Pitch torch",slot:"offhand",about:"Pine heartwood bound in pitch-soaked linen. Equip it to light the way."},line:{name:"Flax handline",about:"Enough for sardines. The fish stall keeps spare lines for newcomers."},rod:{name:"Reed rod",about:"Catches mullet. Replaces the handline automatically and saves one tick per cast."},net:{name:"Weighted net",about:"Unfurls at the cove for octopus. The fastest way to catch sardines."},bait:{name:"Sandworms",stack:!0,about:"One worm per cast at the outer pilings."},thyme:{name:"Wild thyme",stack:!0,about:"A pinch goes a long way on hot coals."},fish:{name:"Sardine",about:"Silver as a new coin. The wine bar pays four obols for it hot off the grill."},mullet:{name:"Red mullet",plural:"red mullet",about:"Two gold stripes along its flanks. Best with fresh thyme."},octopus:{name:"Octopus",plural:"octopuses",about:"You check the lid twice."},pearl:{name:"Rose pearl",about:"Found in the mouth of a fish under a feeding gull. Thaleia knows a buyer."},grilled:{name:"Grilled sardine",food:4,about:"Salty fingers for the rest of the day."},roast:{name:"Thyme mullet",plural:"thyme mullet",food:8,about:"A good reason to get up before sunrise."},skewer:{name:"Octopus skewer",food:14,about:"Crisp at the edges, tender in the middle."}},tn={shallows:{name:"Inner pier",catch:"fish",level:1,gear:["line","rod","net"],ticks:7,xp:12,point:[-7.1,-1.69],landing:[-7.1,-2.87]},pilings:{name:"Outer pilings",catch:"mullet",level:2,gear:["rod"],cost:{bait:1},ticks:8,xp:24,point:[-7.92,-5.43],landing:[-7.92,-4.31]},cove:{name:"Potter\u2019s cove",catch:"octopus",level:4,gear:["net"],ticks:9,xp:40,point:[-6.69,5.51],landing:[-5.14,5.62]}},yr={chop:{level:1,cost:{pork:1},ticks:5,xp:15},grilled:{level:1,cost:{fish:1},ticks:4,xp:12},roast:{level:2,cost:{mullet:1,thyme:1},ticks:5,xp:24},skewer:{level:4,cost:{octopus:1,thyme:1},ticks:6,xp:42}},wa={fish:{name:"Thaleia\u2019s stall",stock:{line:0,bait:1,rod:14,net:62,fish:5},buys:{fish:2,mullet:6,octopus:11,pearl:34},line:"I\u2019ll buy anything from the sea. Except sandals. I\u2019ve got my own."},fruit:{name:"Ione\u2019s stall",stock:{thyme:2,grilled:7},buys:{tusk:9,pork:3,fish:1,mullet:4,grilled:3,roast:8},line:"Rub a sprig between your fingers. There. Now imagine that on a mullet."},counter:{name:"The wine bar",stock:{grilled:6,roast:14,skewer:24},buys:{chop:7,grilled:4,roast:10,skewer:17,pearl:24},line:"The first table\u2019s still waiting on its supper. What have you got?"}},b0=["Fishing","Cooking",...Object.keys(xr),"Vitality"],Yn=n=>9+_r(n.xp.Vitality),Hm=n=>32*(n-1)*(n-1),_r=n=>1+Math.floor(Math.sqrt(n/32)),di=(n,t)=>n.bag.reduce((e,i)=>e+(i?.id===t?i.qty:0),0),Ov=n=>n.bag.filter(Boolean).length,Sa=n=>Number.isSafeInteger(n)&&n>0&&n<=1e8;function Bv(){let n=Array(cs).fill(null);return n[0]={id:"line",qty:1},n[1]={id:"torch",qty:1},{equipment:{weapon:null,offhand:null},hp:10,style:"Attack",vitalityRemainder:0,issued:!1,bag:n,xp:Object.fromEntries(b0.map(t=>[t,0])),fed:0,pending:0,paid:!1,casts:0,tick:0,ground:[],breakfast:"new",credit:!1,shrine:!1}}var zv=["new","errand","story","bowl","watch","refund","jar","hired","regulars"];function Gm(n){let t=Bv();if(!n||!Array.isArray(n.bag)||n.bag.length!==cs)return t;let e=r=>Object.hasOwn(ze,r?.id)&&Sa(r.qty)&&(ze[r.id].stack||r.qty===1);t.bag=n.bag.map(r=>e(r)?{id:r.id,qty:r.qty}:null);for(let r of["fed","pending","casts","tick"])Sa(n[r])&&(t[r]=n[r]);for(let r of["credit","paid","shrine"])t[r]=n[r]===!0;for(let r of b0)Sa(n.xp?.[r])&&(t.xp[r]=n.xp[r]);zv.includes(n.breakfast)&&(t.breakfast=n.breakfast),Array.isArray(n.ground)&&(t.ground=n.ground.filter(r=>e(r)&&Array.isArray(r.point)&&r.point.length===2&&r.point.every(Number.isFinite)).slice(0,cs)),t.issued=n.issued===!0,Object.hasOwn(xr,n.style)&&(t.style=n.style),t.hp=Sa(n.hp)?Math.min(n.hp,Yn(t)):Yn(t),t.vitalityRemainder=Sa(n.vitalityRemainder)?n.vitalityRemainder%3:0;let i=n.equipment?.weapon;e(i)&&ze[i.id].slot==="weapon"&&(t.equipment.weapon={id:i.id,qty:1});let s=n.equipment?.offhand;if(e(s)&&ze[s.id].slot==="offhand"&&si(t).hands!==2&&(s.id!=="shield"||si(t).hands===1)&&(t.equipment.offhand={id:s.id,qty:1}),!n.equipment&&!di(t,"torch")&&!t.ground.some(r=>r.id==="torch")){let r=t.bag.indexOf(null),a={id:"torch",qty:1};r<0?t.equipment.offhand=a:t.bag[r]=a}return t}function ks(n,t={},e={}){let i=n.bag.map(s=>s&&{...s});for(let[s,r]of Object.entries(t)){let a=r;for(let o=0;o<i.length&&a;o++){if(i[o]?.id!==s)continue;let l=Math.min(a,i[o].qty);a-=l,(i[o].qty-=l)||(i[o]=null)}if(a)return"You need "+r+" "+ze[s].name.toLowerCase()+"."}for(let[s,r]of Object.entries(e)){let a=r;if(!a)continue;let o=ze[s].stack,l=o&&i.find(c=>c?.id===s);if(l){l.qty+=a;continue}for(;a>0;){let c=i.indexOf(null);if(c<0)return"Bag full. Sell or drop something to make room.";let h=o?a:1;i[c]={id:s,qty:h},a-=h}}n.bag=i}function Us(n,t=0){t&&!n.paid&&(n.pending+=t,n.paid=!0),n.pending&&!ks(n,{},{coin:n.pending})&&(n.pending=0)}function Nf(n,t,e,i){let s=wa[t],r=(i?s?.buys:s?.stock)?.[e];return Number.isFinite(r)?i&&t==="fish"&&e==="fish"&&n.credit?r+1:r:null}var Vm=Object.keys(tn),Hc=n=>Vm[Math.floor(n/50)%Vm.length];function Gc(n,t){return tn[t].gear.filter(e=>di(n,e)).at(-1)}function ho(n,t,e){let i=Object.hasOwn(tn,t)?tn[t]:null,s=i||(Object.hasOwn(yr,e)?yr[e]:null),r=i?"Fishing":"Cooking";if(!s)return"Unknown task.";if(_r(n.xp[r])<s.level)return"Requires "+r+" level "+s.level+".";if(i&&!Gc(n,t))return"Get a "+ze[i.gear[0]].name.toLowerCase()+" at the fish stall.";for(let[a,o]of Object.entries(s.cost??{}))if(di(n,a)<o)return"Missing "+ze[a].name.toLowerCase()+".";if(i&&Ov(n)===cs)return"Bag full. Sell your catch at the fish stall."}function Wm(n,t,e){if(!tn[t])return yr[e].ticks;let i=Gc(n,t);return tn[t].ticks-(i==="net"?2:i==="rod"?1:0)}function Vc(n,t,e){let i=_r(n.xp[t]);n.xp[t]+=e;let s=_r(n.xp[t]);return{skill:t,xp:e,level:s,up:i<s}}function vr(n,t){let{type:e,id:i,shop:s,index:r}=t,a=Number.isInteger(r)?n.bag[r]:null;switch(e){case"buy":case"sell":{let o=e==="sell",l=t.qty??1,c=Nf(n,s,i,o);if(c===null||!Sa(l)||l>1e4)return{error:"That trade isn\u2019t available."};if(!o&&["rod","net","line"].includes(i)&&(l>1||di(n,i)))return{error:"You already have that tool."};let h={[i]:l},u={coin:c*l},d=ks(n,o?h:u,o?u:h);return d?{error:d}:(Us(n),{text:(o?"Sold ":"Bought ")+l+" \xD7 "+ze[i].name+" \xB7 "+(o?"+":"\u2212")+l*c+" obols"})}case"kit":return n.issued?{error:"You already have the practice set."}:ks(n,{},Object.fromEntries(lo.map(l=>[l,1])))?{error:"Free four bag slots for the practice set."}:(n.issued=!0,{});case"stance":return Object.hasOwn(xr,i)?(n.style=i,{}):{error:"Unknown attack style."};case"equip":case"unequip":{if(e==="unequip"&&!i)return{error:"That isn\u2019t equipped."};if(e==="equip"&&!a)return{error:"Choose an item."};let o=zm(n,r,e==="unequip"?i:null);return o?{error:o}:(Us(n),{})}case"move":return!a||!Number.isInteger(t.to)||t.to<0||t.to>=cs?{error:"Choose another slot."}:([n.bag[r],n.bag[t.to]]=[n.bag[t.to],a],{});case"drop":return!a||!Array.isArray(t.point)||t.point.length!==2||!t.point.every(Number.isFinite)||n.ground.length>=cs?{error:"Pick something up first."}:(n.ground.push({...a,point:t.point.slice()}),n.bag[r]=null,Us(n),{text:"Dropped "+ze[a.id].name+"."});case"pickup":{let o=n.ground[r];if(!o||!Number.isInteger(r))return{error:"That\u2019s no longer there."};let l=ks(n,{},{[o.id]:o.qty});return l?{error:l}:(n.ground.splice(r,1),{text:"Picked up "+ze[o.id].name+"."})}case"eat":{let o=ze[a?.id]?.food;if(!o)return{error:"That isn\u2019t a meal."};n.bag[r]=null;let l=Math.min(Yn(n)-n.hp,o);return n.hp+=l,n.fed+=o,Us(n),l?{text:"You recover "+l+" health."}:{text:"+25% Fishing XP for the next "+n.fed+" catches."}}case"catch":{let o=tn[i];if(!Object.hasOwn(tn,i))return{error:"Choose a fishing spot."};let l=ho(n,i);if(l)return{error:l};let c=Hc(n.tick)===i,h=c&&(n.casts+1)%7===0,u=ks(n,o.cost,{[o.catch]:1});if(u)return{error:u};n.casts++;let d=c&&!ks(n,{},{[h?"pearl":o.catch]:1}),f=o.xp+(c?o.xp/2:0)+(n.fed?o.xp/4:0);return n.fed&&n.fed--,{caught:o.catch,quantity:d&&!h?2:1,pearl:!!(d&&h),...Vc(n,"Fishing",f)}}case"cook":{let o=yr[i];if(!Object.hasOwn(yr,i))return{error:"Choose a recipe."};let l=ho(n,null,i)||ks(n,o.cost,{[i]:1});return l?{error:l}:{cooked:i,...Vc(n,"Cooking",o.xp)}}case"breakfast":{let l={new:{take:"errand"},errand:{hear:"story",pool:"bowl",return:"refund"},story:{pool:"bowl",return:"refund",hire:"watch"},bowl:{feed:"jar"},watch:{feed:"hired"},refund:{return:"regulars"}}[n.breakfast]?.[t.choice];if(typeof l!="string")return{error:"That errand has changed."};if(t.choice==="feed"&&!t.stall){let c=ks(n,{fish:1});if(c)return{error:c}}if(n.breakfast=l,["jar","hired","regulars"].includes(l)){n.credit=!0;let c=!!ks(n,{},{grilled:1});return c&&(n.pending+=4),Us(n),{text:"Thaleia now pays 3 obols per sardine. "+(c?"4 obols held for a free slot.":"She wrapped up a grilled sardine for you.")}}return{}}default:return{error:"Unknown action."}}}var Zm=[-2,26],Xm={boar:{name:"Wild boar",level:3,hp:9,guard:8,attack:7,max:2,ticks:5,size:1,loot:[["pork",1],["tusk",.26]],examine:"It has dug up the boundary stone. Nobody has volunteered to put it back."},tusker:{name:"Old Tusk",level:7,hp:19,guard:13,attack:12,max:3,ticks:5,size:1.24,loot:[["pork",1],["tusk",1]],charge:5,examine:"The orchard wall has a gap exactly his width."}},Vv=[["boar",.7,25.8],["boar",3.45,29.1],["boar",-2.6,32.6],["boar",.9,36.8],["tusker",7.6,35.6]],Ta=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]),qm=(n,t)=>Math.atan2(t[0]-n[0],t[1]-n[1]),jm=n=>(n.size-1)*.85,Of=(n,t)=>si(n).reach+jm(t),Ff=1.8;function M0(n){let t=si(n),e=s=>_r(n.xp[s])+8+(s===n.style?xr[s].bonus:0),i=n.equipment.offhand?.id==="shield"?Uf.defense:0;return{attack:e("Attack")*(64+t.accuracy),guard:e("Defense")*(64+i),max:1+t.power+Math.floor((e("Strength")-9)/3),ticks:t.ticks,reach:t.reach}}function Hv(n,t){return n>t?1-(t+2)/(2*(n+1)):n/(2*(t+1))}function Ym(n,t,e,i){return n()<Hv(t,e)?1+Math.floor(n()*i):0}function Gv(n,t,e){if(!e)return[];let i=Yn(n),s=e*4+n.vitalityRemainder;n.vitalityRemainder=s%3;let r=[Vc(n,t,4*e),Vc(n,"Vitality",Math.floor(s/3))];return n.hp+=Yn(n)-i,r}function Jm(n,t,e=Math.random){let i=Vv.map(([v,y,M],b)=>({id:"game-"+b,type:v,spec:Xm[v],home:[y,M],point:[y,M],yaw:b*1.8,hp:Xm[v].hp,next:0,dead:0,steps:0,rest:3+b*2,goal:null})),s=null,r=!1,a=null,o=null,l=0,c=0,h=0,u=0,d=(v,y,M)=>Ta(v,y.point)<=M+.21+jm(y.spec)&&t.clear(v,y.point);function f(){s&&(s.rest=c+5),s=null,r=!1,a=o=null}function p(){r=!1,a=null}function g(v,y){let M=i.find(b=>b.id===v);return!M||M.dead||!d(y,M,Ff)?!1:(s!==M&&(f(),s=M,M.goal=null,M.steps=0,M.next=Math.max(M.next,c+3)),r=!0,!0)}function x(v,y,M){let b=Ta(v.point,y);if(b<.001)return;let w=Math.min(1,M/b),A=v.point.map((T,S)=>T+(y[S]-T)*w);if(!t.clear(v.point,A)){v.goal=null;return}v.yaw=qm(v.point,y),v.point=A}function m(v,y,M){if(v.dead){if(c<v.dead)return;v.dead=0,v.point=v.home.slice(),v.hp=v.spec.hp,v.rest=c+4}if(!(M===v.id||c<v.rest)){if(v.hp<v.spec.hp&&v.hp++,!v.goal){let b=(y*7+c)*2.39996,w=1.34+.51*Math.sin(b*4),A=[v.home[0]+Math.sin(b)*w,v.home[1]+Math.cos(b)*w];v.goal=t.clear(v.point,A)?A:v.home.slice()}x(v,v.goal,.33),(!v.goal||Ta(v.point,v.goal)<.01)&&(v.goal=null,v.rest=c+5+(c+y)%8)}}function _(v,y,M){if(v<=c)return[];c=v;let b=[];if(i.forEach((R,F)=>{R!==s&&m(R,F,M)}),!s)return c>=u&&n.hp<Yn(n)&&(n.hp++,u=c+9,b.push({type:"heal"})),b;let w=s,A=w.spec;u=c+12;let T=Ta(y,w.point);if(T>5||Ta(y,w.home)>6||!t.clear(y,w.point))return f(),[{type:"escape"}];let S=(R,F={})=>b.push({type:R,id:w.id,...F});if(w.yaw=qm(w.point,o?.aim??y),a&&c>=a.at){if(d(y,w,a.reach)){let R=Math.min(w.hp,Ym(e,a.attack,A.guard*64,a.max));if(w.hp-=R,S("strike",{damage:R,gains:Gv(n,a.style,R)}),!w.hp){w.dead=c+24;let F=[];for(let[D,k]of A.loot)e()<k&&F.push(D);return S("slain",{drops:F}),f(),b}}a=null}if(o&&c>=o.at){let R=o.aim,F=R?Ta(y,R)<.89:d(y,w,Ff),D=F?R?A.charge:Ym(e,A.attack*64,M0(n).guard,A.max):0;if(n.hp=Math.max(0,n.hp-D),S("hurt",{damage:D,avoided:!F,blocked:F&&D===0}),o=null,!n.hp)return n.hp=Yn(n),w.hp=A.hp,f(),S("defeat"),b}if(!r&&M===w.id)return b;let E=Of(n,A);if(!o&&r&&T<E-.12&&T>.001&&x(w,y,Math.max(-.38,T-E)),!o&&!d(y,w,si(n).reach))return!r&&T>3.2?(f(),S("escape"),b):(x(w,y,Math.min(.72,Math.max(0,T-E))),b);if(r&&!a&&c>=l&&d(y,w,si(n).reach)){let R=M0(n);a={...R,style:n.style,at:c+1},l=c+R.ticks,S("swing",{weapon:n.equipment.weapon?.id,style:n.style})}if(!o&&c>=w.next&&d(y,w,Ff)){let R=A.charge&&++w.steps%3===2;o={at:c+(R?3:1),aim:R?y.slice():null},w.next=c+A.ticks+(R?2:0),S(R?"charge":"lunge",{aim:o.aim})}return b}return{herd:i,engage:g,interrupt:p,step:_,leave:f,get active(){return s},get attacking(){return r},get canEat(){return c>=h},eat(){h=c+3,s&&(l=Math.max(c,l)+2)}}}var Wc={value:0};function ls(n,t,e=1){let i=typeof t=="function"?t:s=>Math.max(0,t-s.y)*e;return n.traverse(s=>{s.isMesh&&(s.userData.wind=i)}),n}function Qm(n){n.uniforms.harborTime=Wc,n.vertexShader=`attribute float freeEdge;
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
}`)}var $m=new ha({depthPacking:d0,side:Re});$m.onBeforeCompile=Qm;var S0;function Km(n,t){if(!S0){let e=n.material;S0=e.clone(),S0.onBeforeCompile=(i,s)=>{e.onBeforeCompile(i,s),Qm(i)}}n.geometry.setAttribute("freeEdge",new Qe(t,1)),n.material=S0,n.customDepthMaterial=$m}var pt=Math.PI,Lt=pt*2,U=Math.sin,q=Math.cos,vt=(...n)=>new W(...n),Wt=(n,t,e)=>Math.max(t,Math.min(n,e));function Ue(n=92){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function H(n,t=0,e=0,i=0,s=0){let r=new Ss;return r.position.set(t,e,i),r.rotation.y=s,n?.add(r),r}var t1=new ii({vertexColors:!0,roughness:.91,side:Re}),Wv=new hr().toNonIndexed(),Xv=new fr(1,0),qv=new fr(1,1);function bn(n,t,e,i=0,s=0,r=0){let a=new ge(t,e);return n.add(a),a.position.set(i,s,r),a.castShadow=a.receiveShadow=!0,a}function zf(n,t,e,i,s,r,a=1,o=1,l=1){let c=bn(n,e,t1,i,s,r);return c.scale.set(a,o,l),c.userData.pigment=new Gt(t),c}var G=(n,t,e,i,s,r,a,o)=>zf(n,t,Wv,e,i,s,r,a,o),$=(n,t,e,i,s,r,a=r,o=r,l=!1)=>zf(n,t,l?qv:Xv,e,i,s,r,a,o);function Kt(n,t,e){let i=new Me;return i.setAttribute("position",new re(e.flat(),3)),i.computeVertexNormals(),zf(n,t,i,0,0,0)}function en(n,t,e,i=10,s=pt/i){let r=[],a=e.map(([o,l,c=l,h=0,u=0,d=0])=>Array.from({length:i},(f,p)=>{let g=p*Lt/i+s+d;return[h+l*U(g),o,u+c*q(g)]}));for(let o=1;o<a.length;o++){let l=a[o-1],c=a[o];for(let h=0;h<i;h++){let u=(h+1)%i;r.push(l[h],l[u],c[h],c[h],l[u],c[u]),o===1&&h&&u&&r.push(l[0],l[u],l[h]),o===a.length-1&&h&&u&&r.push(c[0],c[h],c[u])}}return Kt(n,t,r)}function tt(n,t,e,i,s,r,a,o=r,l=12){let c=en(n,t,[[-a/2,r],[a/2,o]],l);return c.position.set(e,i,s),c}function ut(n,t,e,i,s,r=s,a=7){let o=vt(...e),l=vt(...i),c=o.clone().lerp(l,.5),h=tt(n,t,c.x,c.y,c.z,s,o.distanceTo(l),r,a);return h.quaternion.setFromUnitVectors(vt(0,1,0),l.sub(o).normalize()),h}function Te(n,t,e,i,s=i,r=7){for(let a=1;a<e.length;a++)ut(n,t,e[a-1],e[a],i+(s-i)*(a-1)/(e.length-1),i+(s-i)*a/(e.length-1),r)}function zt(n){let t=0,e=[];n.traverse(d=>{d.isMesh&&(e.push(d),t+=d.geometry.attributes.position.count)});let i=e.some(d=>d.userData.wind||d.geometry.attributes.freeEdge)?new Float32Array(t):null,s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*3),o=vt(),l=new me,c=new he;n.updateWorldMatrix(!0,!0);let h=n.matrixWorld.clone().invert(),u=0;for(let d of e){l.multiplyMatrices(h,d.matrixWorld),c.getNormalMatrix(l);let{position:f,normal:p,color:g}=d.geometry.attributes,x=d.userData.pigment;for(let m=0;m<f.count;m++)o.fromBufferAttribute(f,m).applyMatrix4(l),o.toArray(s,u),i&&(i[u/3]=d.userData.wind?.(o)??d.geometry.attributes.freeEdge?.getX(m)??0),o.fromBufferAttribute(p,m).applyNormalMatrix(c).toArray(r,u),g?o.fromBufferAttribute(g,m).toArray(a,u):x.toArray(a,u),u+=3}if(n.clear(),t){let d=new Me;for(let[p,g]of Object.entries({position:s,normal:r,color:a}))d.setAttribute(p,new Qe(g,3));let f=bn(n,d,t1);i&&Km(f,i)}return n}var Bf;function hs(n,t,e,i,s,r=s){if(!Bf){let o=document.createElement("canvas");o.width=o.height=64;let l=o.getContext("2d"),c=l.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(40,18,24,.56)"),c.addColorStop(.55,"rgba(51,26,21,.22)"),c.addColorStop(1,"rgba(61,42,40,0)"),l.fillStyle=c,l.fillRect(0,0,64,64),Bf=new ke({map:new En(o),transparent:!0,depthWrite:!1})}let a=bn(n,new ln(s,r),Bf,t,e,i);return a.castShadow=a.receiveShadow=!1,a.rotation.x=-pt/2,a}function w0(n){n.traverse(t=>t.geometry?.dispose()),n.removeFromParent()}var Ie=(n,t=1)=>new Gt(n).multiplyScalar(t),uo=(n,t,e)=>new Gt(n).lerp(new Gt(t),e),Nn="#773e20",Yi="#472519",Mn="#d69236",Ns="#ffd577";var Vf=new Map;function Yv(n,t){if(!Vf.has(t)){let s=Ue(4831),r=new Uint8Array(16384*4);for(let l=0;l<16384;l++){let h=255-(t?14*((l+(l>>7))%2)+7*((l>>7)%3):0)-s()*(t?56:39);r.set([h,h,h,255],4*l)}let a=new rs(r,128,128);a.wrapS=a.wrapT=ss,a.generateMipmaps=!0,a.minFilter=Ai,a.magFilter=An,a.needsUpdate=!0;let o=n.material.clone();o.map=a,o.color.multiplyScalar(1.025),Vf.set(t,o)}n.material=Vf.get(t);let e=n.geometry.attributes.position,i=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let r=t?2.77:4.53;i[2*s]=r*(e.getX(s)+e.getZ(s)*.74),i[2*s+1]=r*(e.getY(s)-e.getZ(s)*.33)}n.geometry.setAttribute("uv",new re(i,2))}function Zn(n,t,e){let i=H(n);return i.name=t,e(i),zt(i),Yv(i.children[0],["linen","bordered","apron","Scarf ends","Tunic hem"].includes(t)),i}function Zi(n,t,e,{closed:i=!0,cap:s=i}={}){let r=[],a=[],o=[],l=Ie(t),c=e[0].length,h=(...g)=>{for(let x of g){r.push(x),a.push([x[0],x[1],x[2]]);let m=x[3]??1;o.push(l.r*m,l.g*m,l.b*m)}};for(let g=1;g<e.length;g++){let x=e[g-1],m=e[g];for(let _=0;_<(i?c:c-1);_++){let v=(_+1)%c;(g+_)%2?(h(x[_],x[v],m[_]),h(x[v],m[v],m[_])):(h(x[_],x[v],m[v]),h(x[_],m[v],m[_])),s&&_>0&&v&&(g===1&&h(x[0],x[v],x[_]),g===e.length-1&&h(m[0],m[_],m[v]))}}let u=Kt(n,t,a),d=u.geometry.attributes.normal,f=new Map,p=vt();for(let g=0;g<r.length;g++){let x=r[g];f.has(x)||f.set(x,vt()),f.get(x).add(p.fromBufferAttribute(d,g))}for(let g of f.values())g.normalize();for(let g=0;g<r.length;g++){let x=f.get(r[g]);p.fromBufferAttribute(d,g),p.dot(x)>.46&&p.lerp(x,i?.265:.155).normalize(),d.setXYZ(g,p.x,p.y,p.z)}return u.geometry.setAttribute("color",new re(o,3)),u}function Ne(n,t,e,i=12,s=null,r=!0){return Zi(n,t,e.map(([a,o,l=o,c=0,h=0,u=1],d)=>Array.from({length:i},(f,p)=>{let g=Lt*p/i,x=[c+o*U(g),a,h+l*q(g),u];return s?s(x,g,d,p):x})),{cap:r})}function Se(n,t,e,i=7,s=[0,0,1]){let r=vt(...s),a=e.map(l=>vt(l[0],l[1],l[2])),o=e.map(([l,c,h,u,d=u,f=1],p)=>{let g=a[Math.min(p+1,a.length-1)].clone().sub(a[Math.max(p-1,0)]).normalize();Math.abs(g.dot(r))>.998&&(r=Math.abs(g.x)<.8?vt(1,0,0):vt(0,1,0));let x=g.clone().cross(r).normalize();return r=x.clone().cross(g).normalize(),Array.from({length:i},(m,_)=>{let v=Lt*(_+.5)/i;return[...a[p].clone().addScaledVector(x,u*U(v)).addScaledVector(r,d*q(v)).toArray(),f*(.94+.06*q(v))]})});return Zi(n,t,o)}function ji(n,t,e){return Zi(n,t,e,{closed:!1})}var fo=n=>Wt(n,0,1);var Zv="#be7136",e1="#fdc779",Aa="#63351e",Hf="#934622",br="#d79342",Ea={offset:.178,radius:.023};function Gf(n){let t=H(n,.048,0,.094);t.name="Forearm strap";let e=[[.085,0],[.077,-.098]];for(let i=1;i<=12;i++)e.push([.077*q(pt*i/12),-.098-.077*U(pt*i/12)]);e.push([-.085,0]);for(let i=1;i<e.length;i++){let[s,r]=e[i-1],[a,o]=e[i],l=G(t,Aa,0,(s+a)/2,(r+o)/2,.064,Math.hypot(a-s,o-r)+.004,.012);l.rotation.x=Math.atan2(o-r,a-s);for(let c of[-1,1])ut(t,Hf,[c*.026,s,r-.005],[c*.026,a,o-.005],.003)}for(let i of[-1,1]){G(t,Hf,0,.096*i,-.006,.071,.04,.014);for(let s of[-.022,.022])$(t,br,s,.098*i,-.015,.006)}return t}function Wf(n,t){if(t==="shield"){let c=-Ea.offset;tt(n,Aa,c,0,0,Ea.radius,.244);for(let u of[-1,1])tt(n,br,c,.092*u,0,.026,.013);for(let u of[-1,1])G(n,Aa,c,u*.11,.057,.042,.028,.118);for(let u=-3;u<=3;u++){let d=u*.074,f=Math.sqrt(.277**2-(Math.abs(d)+.037)**2);G(n,u%2?"#94552d":"#a86635",d,0,.103,.071,2*f,.01)}for(let u of[-1,1]){G(n,Aa,0,.117*u,.094,.432,.033,.017);for(let d of[-.19,.19])$(n,br,d,.117*u,.083,.009)}let h=H(n,0,0,.104);h.rotation.x=pt/2,en(h,"#643720",[[0,.29],[.028,.311],[.055,.307],[.061,.277]],24),tt(h,br,0,.053,0,.305,.016,.302,24),tt(h,"#6c3218",0,.061,0,.275,.01,.274,24);for(let u=-4;u<=4;u++){let d=.06*u,f=(p,g)=>[p,.068,g*Math.sqrt(.272**2-p*p)];for(let p=-2;p<2;p++){let g=d+p*.0146,x=g+.0146,m=f(g,-1),_=f(g,1),v=f(x,1),y=f(x,-1);Kt(h,u%2?"#b97438":"#ca8843",[m,_,v,v,y,m])}}for(let u=0;u<12;u++){let d=Lt*u/12;$(h,e1,.288*U(d),.065,.288*q(d),.012);let f=(p,g)=>[g*U(d+p),.07,g*q(d+p)];Kt(h,u%2?"#91492b":"#f0bd63",[f(-.19,.083),f(.19,.083),f(0,u%2?.17:.225)])}en(h,br,[[.067,.107],[.078,.112],[.087,.092],[.118,.061],[.13,.024]],14);return}let e=Ma[t],i=e.hands===2,s=i?-.314:-.128,r=.11,a=i?.151:.105;ut(n,Aa,[0,s,0],[0,r,0],.026);for(let c=s+.014;c<r-.008;c+=.031)tt(n,Hf,0,c,0,.028,.025,.027,9).rotation.z=.1;tt(n,Zv,0,s,0,.041,.042,.038,9),tt(n,br,0,s+.02,0,.042,.014,.043,9),G(n,Aa,0,r,0,a*2,.043,.053);for(let c of[-1,1])G(n,br,c*a,r+.007,0,.028,.057,.059).rotation.z=c*.24,tt(n,br,0,r,.029*c,.022,.008,.022,8).rotation.x=pt/2;let o=e.length,l=[[.126,.038],[.169,.046],[.127+.73*o,t==="dagger"?.054:.036],[.127+o,.003]];for(let c=1;c<l.length;c++){let[h,u]=l[c-1],[d,f]=l[c];for(let p of[-1,1])for(let g of[-1,1]){let x=[0,h,.021*g],m=[p*u,h,0],_=[p*f,d,0],v=[0,d,(c===3?.003:.021)*g];Kt(n,p*g>0?"#e7a95e":"#bf723a",[x,m,_,_,v,x]),ut(n,e1,m,_,.0035,.0035,4)}}for(let c of[-1,1])ut(n,"#935022",[0,.184,.021*c],[0,.123+o*.673,.021*c],.004,.001)}function n1(n,t){let e=H(n);Wf(e,t),e.rotation.x=pt/2,t==="shield"?(Gf(e),e.rotation.x=-pt/2):e.position.z=-Ma[t].length*.44}var Xc={brass:["#fff8b2","#ffd560","#d48723","#874021"],bronze:["#ffe299","#dc9148","#a35426","#5c2920"],ash:["#ffd795","#be7941","#8c4325","#482018"],iron:["#fffbea","#c2dfe1","#7293a2","#354056"],flax:["#ffffd8","#f8db94","#cd9551","#85532b"],pine:["#c8f09a","#80bd69","#43835c","#1f4544"],plum:["#ffe0f6","#db91cd","#99558e","#55345e"],sea:["#88e8ed","#4595bb","#23537b","#152e4c"],jade:["#a5eee1","#4fb7ac","#286770","#193445"],reef:["#ffde87","#ff8d51","#cc4841","#752438"],rose:["#ffc6a4","#ed806d","#c14756","#642745"],wine:["#ffab87","#d6533f","#9f2d2c","#541b28"],roast:["#fff0a0","#ffb444","#c86626","#763429"]};function T0(n){return n>=50?3:n>=10?2:n>1?1:0}function i1(n){let t=[],e=[],i=[];for(let o=0;o<n;o++){let l=t.length/3;for(let c=0;c<=9;c++)for(let h=0;h<8;h++){let u=h*Lt/8,d=c/9;if(t.push(q(u),d,U(u)),e.push(o*2.4,o?1:0,o?.64+.22*U(o*4.3):1),c<9){let f=l+c*8+h,p=l+c*8+(h+1)%8;i.push(f,f+8,p,p,f+8,p+8)}}}let a=new Me;return a.setAttribute("position",new re(t,3)),a.setAttribute("part",new re(e,3)),a.setIndex(i),a.boundingSphere=new zi(vt(0,.57,0),1.75),a}var jv=i1(8),Jv=i1(1);function Qv(n,t){return new vn({uniforms:{clock:n,seed:{value:t}},transparent:!0,side:Re,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
   }`})}function $v(n,t,e){let i=new Me,s=[];for(let o=0;o<16;o++)s.push(U(o*8.37)*.26,o/16,q(o*3.82)*.27);i.setAttribute("position",new re(s,3));let r=new vn({uniforms:{clock:t,seed:{value:e}},transparent:!0,depthWrite:!1,vertexShader:`uniform float clock,seed; varying float life;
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
   }`}),a=new ur(i,r);a.renderOrder=3,n.add(a)}function Kv(){let n=document.createElement("canvas");n.width=n.height=96;let t=n.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);for(let[i,s]of[[0,1],[.11,.62],[.32,.21],[.62,.048],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,96,96),new En(n)}function Xf(n){let t=H(n);tt(t,"#76452b",0,.103,0,.032,.71,.05,9);for(let e=0;e<6;e++)tt(t,e%2?"#4e3024":"#a56837",0,-.153+e*.049,0,.043,.044,.043,9);for(let e of[-.227,.176,.379])tt(t,"#e89945",0,e,0,.053,.032,.054,10);tt(t,"#44261c",0,.452,0,.054,.156,.102,10);for(let e=0;e<5;e++)tt(t,e%2?"#66351d":"#bd652a",0,.415+e*.032,0,.077+e*.006,.029,.085+e*.006,9);return zt(t)}function s1(n){let t={value:0},e={value:0},i=[],s=[],r=Kv(),a=Array.from({length:6},()=>{let b=new fa("#ffab5a",0,7,1.7);return n.add(b),b});function o(b,w,A,T,S,E=!1){let R=new Mc(new ca({map:r,color:"#ff982c",transparent:!0,blending:Lc,depthWrite:!1}));R.scale.setScalar(S),R.position.y=w,R.raycast=()=>{},R.renderOrder=2,b.add(R);let F={parent:b,power:A,range:T,onlyNight:E,glow:R,position:vt(),seed:i.length*3.427};return i.push(F),F}function l(b,w,A,T,S,E=!1){let R=H(b);R.scale.set(A,w,A);let F=o(b,w*.37,T,S,Math.max(A*3,w*2.64)),D=new ge(E?Jv:jv,Qv(t,F.seed));return D.renderOrder=1,R.add(D),E||($v(R,t,F.seed),s.push(F)),F}let c=new ke({color:"#976034"}),h=new Gt("#b97630"),u=new Gt("#ffde79"),d=new ke({color:"#ffbd53",transparent:!0,opacity:0,depthWrite:!1}),f=new ln(.99,1.168);function p(b){let w=new ge(f,d);b.localToWorld(w.position.set(0,0,.037)),b.getWorldQuaternion(w.quaternion),n.add(w)}function g(b,w,A,T=0){let S=H(n,b,w,A,T);G(S,"#462f26",0,.1,0,.17,.59,.128),ut(S,"#524032",[0,.39,0],[0,.39,.51],.036),ut(S,"#4b3931",[0,.13,.02],[0,.39,.39],.029),ut(S,"#b98c4a",[0,.39,.43],[0,.237,.43],.022);for(let R of[-1,1]){tt(S,"#83502c",0,R*.18,.43,.177,.062,.167,8);for(let F of[-1,1])G(S,"#543323",R*.087,0,.43+F*.087,.028,.352,.028)}tt(S,"#ac6932",0,.227,.43,.189,.087,.037,8),zt(S);let E=H(S,0,0,.43);E.add(new ge(new Ec(.12,.12,.32,8),c)),o(E,0,6.4,6.2,2.13,!0)}let x=Xf(n),m=l(H(x,0,.55,0),.52,.271,4.9,6.1);m.handheld=!0;let _=new fa("#ffad57",0,6.1,1.29);n.add(_);let v=vt(0,1,0),y=vt(),M=0;return{night:e,fires:s,flame:l,lantern:g,windowAt:p,torch:x,setNight(b){M=Number(b)},update(b,w,A,T,S){t.value=b,e.value+=Wt(M-e.value,-w*.97,w*.97);let E=e.value;c.color.copy(h).lerp(u,E),d.opacity=E*.91,x.visible=m.active=S,S&&(y.set(.35+.034*U(3*b),1,.29).normalize().applyQuaternion(T.root.getWorldQuaternion(x.quaternion)),x.position.copy(T.carryTorch(b,y)),x.quaternion.setFromUnitVectors(v,y)),_.intensity=0;let R=[];for(let D of i){let{glow:k,seed:N,onlyNight:Z,power:O,range:it}=D;if(D===m&&!S)continue;k.getWorldPosition(D.position);let lt=.95+.061*U(b*8+N)+.043*U(b*13.73-N)+.033*U(b*2.17),rt=A.distanceTo(D.position);k.material.opacity=lt*(Z?E*.51:.18+.22*E),D.strength=lt*O*(Z?E:.49+.51*E),D===m?(_.position.copy(D.position).addScaledVector(y,.21),_.intensity=D.strength):rt<it+16&&D.strength>0&&(D.weight=D.strength/(4+rt*rt),R.push(D))}R.sort((D,k)=>k.weight-D.weight);let F=R[a.length]?.weight??0;for(let[D,k]of a.entries()){let N=R[D];if(!N){k.intensity=0;continue}k.position.copy(N.position),k.distance=N.range,k.intensity=N.strength*Wt(3*(1-F/N.weight),0,1)}}}}var{brass:Fs,bronze:r1,ash:po,iron:Ca,flax:Ci,jade:o1,sea:tb,pine:qf,reef:Yf,plum:c1,rose:qc,wine:jf,roast:Zf}=Xc,E0="#352029";function eb(n,t){let e=[[[0,0,1]],[[-.065,-.027,1],[.058,.048,1]],[[-.093,-.05,3],[.09,.05,2],[-.052,.09,1]],[[-.098,-.06,6],[.094,-.04,3],[-.02,.093,2]]][t];for(let[i,s,r]of e){let a=H(n,i,0,s),o=t?.095:.133;for(let c=0;c<r;c++)tt(a,Fs[2],0,.012+c*.027,0,o,.023,o,14),tt(a,Fs[1],0,.023+c*.027,0,o,.006,o*.97,14);let l=.027*r;tt(a,Fs[2],0,l,0,o*.77,.007,o*.77,14),$(a,Fs[0],-.012,l+.006,0,o*.41,.009,o*.175);for(let c of[-1,1])ut(a,Fs[0],[.012,l+.005,0],[.049,l+.005,c*.026],.006,.011,5)}}function nb(n){let t=(e,i)=>[i*q(e),.245-.77*i,i*U(e)];for(let e=0;e<14;e++){let i=e*Lt/14;for(let s of[.275,.214,.145,.084]){let r=t(i,s);for(let a of[-1,1])ut(n,Ci[1],r,t(i+a*.266,s-.066),.008,.008,5);ut(n,o1[2],r,t(i+Lt/14,s),.013,.013,5)}e%2===0&&$(n,Ca[2],...t(i,.278),.047,.036,.047,!0),Kt(n,o1[e%3?2:1],[t(i,.278),t(i+Lt/14,.278),[0,.207,0]])}tt(n,jf[1],0,.225,0,.059,.063,.046),Te(n,Ci[1],[[0,.24,0],[.081,.3,0],[.134,.269,0],[.101,.206,0],[0,.244,0]],.016)}function ib(n){let t=H(n,-.079,.077,-.035,-.23);G(t,po[1],0,0,0,.156,.063,.39);for(let i of[-1,1]){G(t,po[2],0,0,i*.192,.197,.089,.044);for(let s of[-1,1])G(t,po[1],s*.074,0,i*.218,.048,.071,.069)}for(let i=-3;i<=3;i++)ut(t,i%2?Ci[0]:Ci[1],[0,0,i*.04-.02],[0,0,i*.04+.018],.097,.099,10).scale.z=.71;Te(n,Ci[1],[[-.04,.14,.01],[.067,.063,-.092],[.131,.022,-.147],[.194,.019,-.112],[.173,.019,.02]],.008);let e=[[.174,.024,-.036],[.179,.024,.126],[.137,.024,.168],[.078,.024,.158],[.066,.024,.101],[.084,.024,.066]];Te(n,Ca[1],e,.016,.011),ut(n,Ca[0],e.at(-1),[.11,.023,.094],.018,.002)}function sb(n){let t=H(n,0,.041,-.024);ut(t,Fs[1],[-.456,0,0],[.468,0,0],.034,.012),ut(t,po[2],[-.457,0,0],[-.246,0,0],.044,.039);for(let e=0;e<7;e++){let i=-.434+e*.143,s=e<2?.047:.039-e*.003;ut(t,e<2?Fs[1]:po[3],[i,0,0],[i+.033,0,0],s,s)}Te(t,Ci[0],[[.468,0,0],[.37,-.016,.097],[.177,-.019,.131],[.043,0,.121]],.006),$(t,jf[1],0,.007,.118,.092,.046,.043,!0),ut(t,Ci[0],[0,.007,.118],[.038,.007,.118],.048,.044,9)}function l1(n){for(let t=-1;t<=1;t++){let e=H(n,-.169,.021,0,t*.56);ut(e,qf[2],[0,.01,0],[.385,.033,0],.015,.008);for(let i=1;i<=5;i++){let s=i%2?1:-1,r=H(e,.08+.045*i,.04+.006*i,s*.035,s*-.87);$(r,qf[i%2?1:0],0,0,0,.066,.019,.041)}for(let i=0;i<4;i++)$(e,c1[1+i%2],.35+i*.019,.057+i%2*.023,.012*U(i*2),.033)}ut(n,Ci[1],[-.16,.036,0],[-.125,.036,0],.038,.041)}function rb(n){tt(n,r1[1],0,.099,0,.129,.194,.18,14),tt(n,po[3],0,.112,0,.167,.06,.178,14),tt(n,Ci[1],0,.117,0,.176,.021,.18,14),tt(n,r1[2],0,.202,0,.187,.042,.197,14),tt(n,E0,0,.223,0,.163,.007,.163,14);for(let t of[-1,1]){let e=H(n,0,0,0,t*1.47),i=[[.025,.237,.018],[.057,.285,-.026],[.128,.296,-.038],[.185,.251,.004],[.216,.158,.013],[.199,.121,.075],[.161,.134,.107]];Te(e,qc[1],i,.037,.021,7);for(let s of i)$(e,Yf[2],...s,.03)}}function A0(n,t,e){let i=e?Zf:t?Yf:tb,s=H(n,0,.079,0);s.scale.z=t?1.19:1;let r=[[-.214,.026,.024],[-.138,.064,.047],[-.013,.098,.074],[.113,.099,.078],[.195,.071,.06],[.269,.015,.022]];function a([o,l,c],h){return[o,c*U(h*Lt/12),l*q(h*Lt/12)]}for(let o=0;o<12;o++)for(let l=1;l<r.length;l++){let c=r[l-1],h=r[l],u=o<2?e?Ci[1]:Ca[0]:o===2?e?Zf[1]:t?Yf[1]:Ca[1]:o<5?i[1]:i[2];Kt(s,u,[a(c,o),a(c,o+1),a(h,o),a(h,o),a(c,o+1),a(h,o+1)])}for(let o of[-1,1])Kt(s,i[1],[[-.18,.003,0],[-.302,.009,o*.088],[-.277,.016,0]]),ut(s,i[2],[-.2,0,0],[-.302,.009,o*.088],.018,.007);if(Kt(s,i[2],[[-.094,0,-.061],[-.114,.011,-.148],[.045,0,-.08]]),$(s,Ci[0],.168,.054,-.018,.036,.017,.036,!0),$(s,E0,.174,.069,-.018,.019,.008,.021,!0),e){for(let o=-1;o<=1;o++)Te(s,po[3],[[o*.063-.024,.052,-.066],[o*.063,.078,0],[o*.063+.029,.056,.065]],.012,.008);if(t){let o=H(s,.056,.045,.075,-.58);o.scale.setScalar(.49),l1(o)}}else for(let o of t?[-.031,.011]:[0])Te(s,t?Fs[1]:Ca[0],[[-.182,.035,o*.55],[-.081,.068,o],[.03,.078,o],[.117,.077,o]],.008)}function ob(n){for(let t=0;t<8;t++){let e=H(n,0,.032,0,t*Lt/8),i=[[0,.054,0],[.121,.022,.014],[.169,.013,.053],[.243,.007,.037],[.249,.001,-.032],[.204,.004,-.044]];Te(e,qc[2],i,.049,.013);for(let s of i.slice(1,4))$(e,qc[0],s[0],s[1]+.025,s[2],.016)}$(n,qc[1],0,.129,-.028,.141,.157,.136,!0);for(let t of[-1,1])$(n,Fs[1],t*.078,.125,.085,.044,.043,.034,!0),$(n,E0,t*.078,.129,.114,.032,.015,.013)}function ab(n){ut(n,Ci[1],[-.367,.067,0],[.357,.067,0],.017,.009);for(let t=-1;t<=1;t++){let e=t*.16;$(n,jf[1],e,.077,0,.087,.079,.117,!0),$(n,Zf[1],e,.131,-.012,.067,.029,.093);for(let i of[-.06,.004,.06])$(n,qc[0],e,.154,i,.024,.01,.023);t<1&&G(n,qf[1],e+.078,.069,0,.023,.111,.134)}}function a1(n,t){let e=t?"#f5d29a":"#ffefc7";Se(n,e,[[.017,.063,-.069,.045],[.119,.068,-.098,.033],[.197,.058,-.122,.026],[.233,.052,-.159,.033],[.246,.052,-.18,.03]],10),$(n,e,.248,.05,-.169,.035,.038,.027,!0),$(n,e,.225,.054,-.187,.032,.035,.027,!0);let i=[[-.179,.045],[-.143,.112],[-.069,.15],[.019,.156],[.1,.12],[.155,.04],[.191,-.061],[.17,-.123],[.107,-.15],[.01,-.162],[-.09,-.133],[-.151,-.077],[-.184,-.016]],s=(r,a,o,l=0,c=0)=>i.map(([h,u])=>[h*a+l-.061,r,u*a+c,o]);if(Zi(n,t?"#863824":"#b32f40",[s(.006,.87,.59),s(.026,.99,.83),s(.085,1,1),s(.104,.97,1.22)]),Zi(n,t?"#f19a45":"#ffe2bc",[s(.072,1.009,.65),s(.098,1.01,1),s(.12,.943,1.14),s(.121,.79,.89,.012,-.014)]),Zi(n,t?"#bc5720":"#e25051",[s(.119,.836,.68,.012,-.014),s(.13,.8,1,.012,-.014)]),t)for(let r of[-1,0,1]){let a=-.044+r*.063,o=-.016-r*.02,l=r===0?.092:.064;Se(n,"#65251b",[[a-.038,.131,o-l,.003],[a,.132,o,.011],[a+.037,.131,o+l,.005]])}else{let r="#ffc2a3";Se(n,r,[[-.174,.13,.032,.009],[-.119,.13,.018,.006],[-.052,.13,.045,.009],[.019,.13,.027,.007],[.084,.13,-.046,.003]]),Se(n,r,[[-.122,.13,.02,.006],[-.085,.13,-.023,.004],[-.068,.13,-.067,.002]]),Se(n,r,[[-.096,.13,-.137,.006],[-.078,.13,-.108,.005],[-.041,.13,-.09,.003],[.006,.13,-.048,.001]]),Se(n,"#a72a3a",[[-.12,.13,-.071,.002],[-.047,.13,-.092,.005],[.03,.13,-.093,.001]])}}function cb(n){Se(n,"#ffedbf",[[-.18,.082,-.048,.069,.07,.54],[-.145,.08,-.011,.069,.07,.75],[-.095,.069,.035,.063,.068,.89],[-.029,.057,.068,.054,.057],[.043,.049,.076,.042,.048],[.107,.048,.059,.033,.038],[.161,.057,.021,.02,.026],[.205,.077,-.047,.002,.003]],12,[0,1,0]);let t=vt(-.18,.082,-.048),e=vt(.69,0,.73),i=s=>t.clone().addScaledVector(e,s).toArray();ut(n,"#b57a49",i(-.006),i(.016),.079,.081,12),ut(n,"#e4b776",i(.016),i(.034),.081,.078,12),ut(n,"#94643d",i(-.008),i(-.006),.049,.05,12),ut(n,"#cd9356",i(.044),i(.051),.075,.075,12)}var lb={...Object.fromEntries(lo.map(n=>[n,t=>n1(t,n)])),pork:n=>a1(n,!1),chop:n=>a1(n,!0),tusk:cb,coin:eb,rod:sb,line:ib,net:nb,bait:rb,thyme:l1,fish:n=>A0(n,!1,!1),mullet:n=>A0(n,!0,!1),grilled:n=>A0(n,!1,!0),roast:n=>A0(n,!0,!0),octopus:ob,skewer:ab,pearl(n){$(n,c1[2],0,.097,0,.129,.098,.127,!0),$(n,"#ffb6bd",0,.139,0,.133,.13,.133,!0),$(n,"#fff5e3",.028,.241,.038,.052,.027,.047,!0)},torch(n){let t=Xf(n);t.position.set(-.155,.069,0),t.rotation.z=-pt/2+.063,$(n,E0,.39,.108,0,.025,.104,.109)}};function mo(n,t,e=0){let i=H(n);return lb[t](i,e),zt(i)}function Yc(n,t,e){let i=t,s=-1;for(let r of[.66,1.09,1.52,1.93])for(let a=0;a<18;a++){let o=.41+a*2.39996,l=[t[0]+r*q(o),t[1]+r*U(o)];if(!n.clear(t,l))continue;let c=Math.min(...e.map(({point:[h,u]})=>Math.hypot(h-l[0],u-l[1])));if(c>.61)return l;c>s&&(i=l,s=c)}return i}function h1(n,t){let e=new Map,i=new to(1,10,7),s=new ke({visible:!1});function r(o,l){let c=o+":"+l;if(!e.has(c)){let h=mo(null,o,l),u=h.children[0];u.geometry.computeBoundingBox();let d=u.geometry.boundingBox,f=d.getSize(vt()),p=d.getCenter(vt());u.position.y=-d.min.y;let g=Math.max(.39,f.x),x=Math.max(.38,f.z);hs(h,p.x,.001,p.z,g*1.42,x*1.48);let m=new ge(i,s);m.position.set(p.x,.083,p.z),m.scale.set(g*.59,Math.max(.143,f.y*.64),x*.59),h.add(m),e.set(c,h)}return e.get(c)}let a=Array.from({length:cs},(o,l)=>{let c=H(n);return c.visible=!1,t("drop"+l,c,{verb:"Take",index:l,reach:.64,kind:"pickup"},["pickup"])});return o=>a.forEach((l,c)=>{let h=o.ground[c],u=l.root;if(u.visible=!!h,!h){u.clear(),l.model=null;return}let d=r(h.id,h.id==="coin"?T0(h.qty):0);l.model!==d&&(u.clear(),u.add(d.clone()),l.model=d),l.name=ze[h.id].name+(h.qty>1?" \xD7 "+h.qty:""),l.examine=ze[h.id].about,l.point=h.point.slice();let[f,p]=l.point,g=vt(Ln(f-.18,p)-Ln(f+.18,p),.36,Ln(f,p-.18)-Ln(f,p+.18)).normalize();u.position.set(f,Ln(f,p)+.016,p),u.quaternion.setFromUnitVectors(vt(0,1,0),g),u.rotateY(.48+.43*U(9*f+5*p))})}function u1(n,t,e){let i=H(n),s=H(i,0,.39),r=H(s),a=H(r,0,.151,.299);i.scale.setScalar(t.size);let o=t.charge?"#523933":["#885038","#81503b","#754834","#a06340"][e%4],l="#40282a",c="#23191b",h=t.charge?"#895d4a":"#ae714d",u="#fff0c5",d=H(r),f=H(a),p=(_,v,y)=>{en(_,v,y,12).rotation.x=pt/2};p(d,o,[[-.555,.1,.128,0,-.035],[-.458,.244,.233,0,-.06],[-.24,.303,.284,0,-.072],[.01,.31,.316,0,-.095],[.223,.324,.336,0,-.143],[.39,.235,.26,0,-.157],[.47,.152,.157,0,-.14]]),$(d,"#59352a",0,-.046,-.036,.288,.178,.444,!0);for(let _=0;_<11;_++){let v=.39-.074*_,y=.49-.165*(.5-.5*q(_*.35));for(let M=-1;M<=1;M++){let b=M*.078,w=y-Math.abs(M)*.022,A=[b-.072,w-.074,v],T=[b+.072,w-.074,v],S=[b,w+.086+.019*U(3*_+M),v-.138],E=[b,w-.062,v+.127];Kt(d,_%3===0?"#52302a":l,[A,T,S,T,E,S,E,A,S])}}for(let _ of[-1,1])if($(d,o,.204*_,.005,-.32,.128,.218,.206,!0),$(d,o,.221*_,.051,.216,.13,.247,.195,!0),t.charge)for(let v=0;v<3;v++){let y=_*(.11+.038*v);ut(f,"#c98263",[y,.237-.015*v,.249-.019*v],[y+_*.047,.115,.306-.019*v],.009,.006,4)}zt(d),p(f,o,[[-.047,.21,.22,0,-.075],[.144,.269,.27,0,-.074],[.281,.221,.215,0,-.021],[.422,.156,.131,0,.047],[.564,.127,.102,0,.055]]),$(f,"#56312a",0,-.143,.368,.153,.077,.19,!0),$(f,"#c47760",0,-.051,.559,.154,.102,.055,!0);for(let _ of[-1,1]){$(f,c,_*.064,-.048,.606,.029,.043,.013,!0);let v=[_*.082,.186,.15],y=[_*.231,.12,.159],M=[_*.314,.371,.052],b=[_*.155,.202,-.023];Kt(f,l,[v,y,M,y,b,M,b,v,M]),Kt(f,"#c87b64",[[_*.144,.196,.159],[_*.226,.161,.166],[_*.282,.322,.089]]),$(f,l,_*.164,.088,.307,.067,.054,.039,!0),$(f,"#e39d51",_*.171,.083,.337,.037,.032,.02,!0),$(f,c,_*.168,.083,.351,.021,.024,.013,!0),$(f,u,_*.164,.094,.361,.007),ut(f,l,[_*.094,.106,.36],[_*.226,.171,.241],.033,.052,6),$(f,h,_*.162,-.047,.248,.096,.106,.118);let w=t.charge?.26:.135;Te(f,u,[[_*.119,-.15,.398],[_*.176,-.114,.457],[_*.214,-.055,.475],[_*.224,-.02+w*.32,.454],[_*.2,-.02+w,.412]],.046,.004,9)}zt(f);let g=[];for(let _ of[-1,1])for(let v of[-1,1]){let y=H(r,_*.186,-.014,v*.304);en(y,o,[[-.28,.044,.054,0,-.018*v],[-.183,.072,.08,0,-.046*v],[-.05,.1,.112],[.097,.088,.094]],8),tt(y,l,0,-.29,0,.059,.102,.054,8);for(let M of[-1,1])$(y,c,M*.027,-.342,.025,.037,.04,.076);zt(y),g.push({leg:y,sign:_*v})}let x=H(r,0,.094,-.504);Te(x,l,[[0,0,0],[0,.004,-.124],[.052,-.103,-.151],[.007,-.206,-.132]],.025,.014),$(x,l,.01,-.196,-.144,.038,.068,.041),zt(x),hs(i,0,.019,0,1.38,1.91);let m=0;return{root:i,pose(_,v,y,M,b,w,A,T=1.45,S=0,E=0){m+=v*8;let R=_+e*1.74,F=M*(1-S);r.position.set(.021*U(m)*y+.047*S,.01*U(3*R)+.032*y*Math.abs(U(m))-.055*b,Wt((T-.518+.24*E)/t.size-.943,0,.71)*F-.14*S-.134*b-.075*w),r.rotation.x=.092*b-.133*F+.09*w-.102*S,a.rotation.set(.28+.058*U(R*3)+.37*b-(.647-.45*(t.size-1))*F-.38*S-.25*w+.22*Math.max(0,U(R*1.46))*(1-y)*(1-M),.11*U(1.9*R)*(1-b)+.48*S,.052*U(2.12*R)-.245*S);for(let{leg:D,sign:k}of g)D.rotation.x=.52*k*y*U(m)+.21*b*k-.43*F*Math.sign(D.position.z)+.27*S*k,D.position.y=-.014+.066*y*Math.max(0,q(m)*k)+.041*b*Math.max(0,U(_*17)*k);x.rotation.y=.5*U(R*4),s.rotation.z=-1.49*A,s.position.y=.39-.119*A}}}function hb(n,t,e,i,s,r){let a=i.z,o=s+.019*r,l=i.x+t*o,c=i.y;Ne(n,e,[[c-.025,.016*r,.058*r,l,a],[c+.014,.022*r,.078*r,l,a],[c+.056,.034*r,.069*r,l*.78,a*.68],[-.012,.045*r,.052*r,0,a*.24],[.018,.039*r,.039*r,0]],10);for(let h=0;h<4;h++){let u=a+(.056-.037*h)*r,d=(h===3?.016:.019)*r,f=[.47,0,-.57,-1.24,-1.88,-2.54,-3.05,-3.28+h*.09];Se(n,e,f.map((p,g)=>{let x=g===7?.67:g===0?1.23:1;return[i.x+t*o*q(p),c+o*U(p),u-.004*g/7,d*x,d*x,g>5?.83:1]}),8)}Se(n,Ie(e,1.025),[[.006*t,-.024,.026*r,.03*r,.034*r],[i.x*.72,c+o+.012,a+.046*r,.03*r,.031*r],[i.x-t*.56*o,c+o,a+.062*r,.026*r,.026*r],[i.x-t*(o+.016),c+.61*o,a+.058*r,.023*r,.023*r],[i.x-t*(o+.029),c+.005,a+.032*r,.021*r,.021*r],[i.x-t*(o+.027),c-.006,a+.021*r,.014*r,.015*r]],8)}function C0(n,t,e,i=!1){return i?vt(-n*(e+.006),-.092*t,.056*t):vt(-n*(e+.006),-.105*t-e*.33,0)}function f1(n,t,e,i,s){let r=.83+.19*s.arm,a=new Map,o;function l(){o&&(o.visible=!1),o=null,t.visible=!0}function c(h,u,d,f=!1){l();let p=C0(e,r,u,f),g=f?-u:u;if(!a.has(g)){let M=Zn(n,"Grip",b=>hb(b,e,i,p,u,r));M.matrixAutoUpdate=!1,a.set(g,M)}o=a.get(g),o.visible=!0,t.visible=!1,n.rotation.set(0,0,0),n.updateWorldMatrix(!0,!1);let x=vt().setFromMatrixPosition(n.matrixWorld),m=h.clone().normalize(),_=d?.clone()??vt(1,0,0).transformDirection(n.matrixWorld);Math.abs(_.dot(m))>.98&&_.copy(vt(0,1,0).transformDirection(n.matrixWorld));let v=vt().crossVectors(m,_).normalize();_.crossVectors(v,m);let y=new me().makeBasis(_,v,m).setPosition(x);return o.matrix.copy(n.matrixWorld).invert().multiply(y),o.matrixWorldNeedsUpdate=!0,p.applyMatrix4(y)}return{grip:c,relax:l,width:r}}var Os=.416,Mr=.412,Ri=.098;function ub(n,t,e){Ne(n,e,[[-.092,.042,.061,-.003*t,.006,.85],[-.071,.046,.064],[-.029,.046,.054],[.016,.038,.041]],9);for(let i=0;i<4;i++){let s=.047-.029*i,r=[.163,.177,.165,.143][i],a=i===3?.014:.016;Se(n,e,[[.019*t,-.069,s,a*1.36,a,.89],[.021*t,-.11,s,a*1.12,a],[-.003*t,.024-r,s,a,a],[-.034*t,-r,s+.004,a*.88,a*.86,.82],[-.044*t,-r,s+.005,.008,.009,.61]],6)}Se(n,e,[[-.015*t,-.032,.02,.025,.029],[-.029*t,-.057,.057,.028,.026],[-.061*t,-.093,.07,.022,.02],[-.076*t,-.112,.048,.016,.014]],7)}function fb(n,t,e,i,s){Ne(n,t,[[-.122,.121,.128,0,0,.69],[-.105,.121,.127],[-.035,.115,.13,0,0,1.06],[.041,.097,.109,-e*.038,.003,1],[.053,.062,.072,-e*.069,0,.82]],11,([r,a,o,l],c,h,u)=>[r,a+.016*U(c)*e+(u%3===1?.012:0),o,l*(u%4===1?.89:1)]),Ne(n,s?i:Ie(t,.854),[[-.126,.124,.132,0,0,.71],[-.116,.123,.131],[-.106,.121,.127,0,0,1.17]],11,([r,a,o,l],c,h,u)=>[r,a+.016*U(c)*e+(u%3===1?.012:0),o,l])}function d1(n,t,{fit:e,colors:i,clothing:s}){let{skin:r,cloth:a,scarf:o}=i,l=H(n,t*e.shoulder,.524,-.002);l.scale.y=.973+.066*e.arm,Zn(l,"Upper arm",p=>{Ne(p,r,[[-.354,.036,.037,0,-.003,.84],[-.325,.056,.056,.002*t,-.004],[-.277,.058,.065,-.007*t,.007],[-.198,.076,.082,.003*t,.014,1.06],[-.15,.083,.092,.006*t,.003,.72],[-.116,.084,.088,0,0,.39],[-.015,.094,.089]],10,([g,x,m,_],v,y)=>[g,x+(y>1&&y<5?.025*U(v+y*.9):0),m,_*(1+.07*U(v*3+y*.8))]),fb(p,a,t,o,s.top==="bordered")}).scale.set(e.arm,1,e.arm);let h=H(l,0,-.318,0);Zn(h,"Forearm",p=>{if($(p,r,0,0,0,.058,.047,.058,!0),Ne(p,r,[[-.298,.039,.041],[-.263,.042,.042,.004*t,.002],[-.221,.047,.051,.015*t,.003],[-.119,.065,.074,.022*t,.006],[-.076,.076,.078,.017*t,.005,1.06],[-.041,.069,.071,.01*t,.004],[-.014,.061,.06,.005*t,-.005,.9],[.031,.047,.043,0,-.004,.86]],11),s.top==="apron"||s.neck==="mantle"){Ne(p,Nn,[[-.275,.05,.053],[-.162,.066,.07,.014*t,.008]],12);for(let g of[0,1,2])$(p,Mn,.071*t-g*.008*t,-.18-g*.038,.012,.008)}}).scale.set(e.arm,1,e.arm);let d=H(h,0,-.279,.002),f=Zn(d,"Hand",p=>ub(p,t,r));return f.scale.set(e.arm*1.22,1.35*Math.pow(e.arm,.22),e.arm*1.18),{joint:l,fore:h,wrist:d,a:t,...f1(d,f,t,r,e)}}function db(n,t,e){let i=t?[[.057,-.394],[.089,-.19],[.095,-.159]]:[[.056,-.392],[.058,-.318],[.063,-.263]];for(let[s,r]of i){let a=t?0:Math.max(0,Math.min(1,(r+.312)/.106)),o=t?0:e*(.016*a-.005*(1-a)*Math.max(0,1-Math.abs(r+.312)*19)),l=t?(r+.39)*-.065:-.012*a;Ne(n,Nn,[[r-.012,s,s*1.06,o,l,.62],[r-.008,s+.002,s*1.07,o,l,.93],[r+.012,s+.003,s*1.09,o,l,1.06],[r+.015,s+.002,s*1.07,o,l,.71]],12)}if(!t){Se(n,Yi,[[0,-.416,.051,.011,.006],[0,-.321,.063,.012,.007],[e*.006,-.26,.068,.012,.006]],6,[1,0,0]);return}for(let s of[-1,1]){let r=[];for(let a=0;a<9;a++){let o=a/8,l=(o-.5)*2.7*s,c=.061+o*(t?.033:.03)+.003*s;r.push([U(l)*c,-.375+o*.161,q(l)*c-.009*o,.012,.008])}Se(n,t?Yi:Nn,r,6)}}function pb(n,t,e,i){let s=H(n);if(Ne(s,Yi,[[-.098,.085,.162,0,.072,.68],[-.09,.089,.165,0,.072],[-.073,.089,.165,0,.072,1.26],[-.067,.085,.163,0,.072]],14),Ne(s,i?Nn:t,[[-.07,.081,.151,0,.068,.74],[-.036,.08,.135,0,.055],[-.006,.067,.108,0,.018],[.031,.049,.056]],12),i)$(s,Nn,0,-.044,.159,.084,.041,.074,!0);else for(let r=0;r<5;r++){let a=.02-r*.0016;$(s,t,e*(-.055+r*.03),-.051,.192-.005*r,a,.02,.044-r*.003,!0)}for(let r of[.019,.126]){let a=r>.1?-.021:.018;Se(s,i?Yi:Nn,[[-.079,-.07,r,.026,.01],[-.077,a-.029,r,.026,.012],[-.046,a-.003,r,.026,.012],[0,a+.008,r,.026,.012],[.046,a-.003,r,.026,.012],[.077,a-.029,r,.026,.012],[.079,-.07,r,.026,.01]],6,[1,0,0])}Se(s,Nn,[[0,.028,.044,.013,.006],[0,.009,.087,.012,.006],[0,-.008,.139,.013,.006]],6,[0,1,0]),$(s,Mn,0,.002,.113,.008,.008,.009)}function p1(n,t,{fit:e,colors:i,footwear:s}){let r=i.skin,a=s==="boots",o=H(n,t*e.hips*.53,0,0);Zn(o,"Thigh",f=>{Ne(f,r,[[-.467,.047,.052,0,.007,.9],[-.427,.065,.063,0,.015],[-.391,.066,.075,-t*.011,.012],[-.337,.074,.081,-t*.006,.008,1.079],[-.264,.095,.105,.013*t,.005,.82],[-.173,.098,.101,0,.006,.65],[-.095,.071,.074,0,0,.66]],11)}).scale.set(e.leg,1,e.leg);let c=H(o,0,-Os,0);Zn(c,"Calf",f=>{Ne(f,r,[[-.433,.05,.049],[-.365,.046,.05],[-.312,.043,.054,-.005*t],[-.206,.068,.074,.017*t,-.012],[-.148,.078,.089,.02*t,-.021],[-.096,.072,.077,.015*t,-.014],[-.041,.06,.067,0,-.005],[.019,.059,.058,0,0,.82]],10,([p,g,x,m],_,v)=>[p,g+(v>2&&v<7?.014*U(_*2+v*.59):0),x,m*(1+.067*q(_*3+v*.4))]),Ne(f,r,[[-.055,.025,.019,-t*.005,.042,.78],[-.026,.051,.033,0,.047],[.01,.055,.032,0,.053],[.046,.041,.023,0,.052]],7),a&&Ne(f,Nn,[[-.437,.063,.063],[-.321,.062,.064],[-.179,.097,.098,0,-.013],[-.129,.1,.103,0,-.018]],12),s!=="low"&&db(f,a,t)}).scale.set(e.leg,1,e.leg);let u=H(c,0,-Mr,0);return Zn(u,"Footwear",f=>pb(f,r,t,a)).scale.set(e.leg*.83+.115,1,Math.sqrt(e.leg)),{hip:o,knee:c,foot:u,a:t}}var Zc=(n,t)=>n>=-5.27&&n<=Tn.east-.42&&t>=Tn.north+.42&&t<=Tn.south-.42||n>=-9.76&&n<=-5&&Math.abs(t+3.6)<=.91,Jf=(n,t)=>n>=-30&&n<=-8.17&&t>=-.03&&t<=17;function Fn(n,t){return Math.atan2(Math.sin(t-n),Math.cos(t-n))}function m1(n){let{x:t,bank:e,crossings:i,halfWidth:s}=qe;n=n.slice();let r=Tn.north;for(let E of[...i,Tn.south+s]){let R=E-s;n.push([t,(r+R)/2,e,(R-r)/2]),r=E+s}let a=new Map,o=E=>Math.floor(E/4),l=(E,R)=>E+256*R;for(let E of n){let[R,F,D,k=D]=E;for(let N=o(F-k-.55);N<=o(F+k+.55);N++)for(let Z=o(R-D-.55);Z<=o(R+D+.55);Z++){let O=l(Z,N);a.has(O)||a.set(O,[]),a.get(O).push(E)}}let c=[],h=(E,R)=>a.get(l(o(E),o(R)))??c,u=.25,d=-11,f=Tn.north-1,p=Math.ceil((Tn.east-d)/u)+2,g=Math.ceil((Tn.south-f)/u)+2,x=(E,R)=>Math.round((E-d)/u)+p*Math.round((R-f)/u),m=E=>[E%p*u+d,Math.floor(E/p)*u+f],_=(E,R)=>Zc(E,R)&&!h(E,R).some(([F,D,k,N])=>N===void 0?(E-F)**2+(R-D)**2<k*k:Math.abs(F-E)<k&&Math.abs(D-R)<N),v=([E,R],[F,D])=>{if(!Zc(E,R)||!Zc(F,D))return!1;let k=F-E,N=D-R,Z=k*k+N*N;if(!Z)return _(E,R);if(E<-5.27!=F<-5.27&&Math.abs(R+N*(-5.27-E)/k+3.6)>.91)return!1;for(let[O,it,lt,rt]of Z<=.3?h(E,R):n){if(O+lt<Math.min(E,F)||O-lt>Math.max(E,F)||it+(rt??lt)<Math.min(R,D)||it-(rt??lt)>Math.max(R,D))continue;let _t=O-E,Mt=it-R;if(rt===void 0){let Y=Math.min(1,Math.max(0,(_t*k+Mt*N)/Z));if((_t-k*Y)**2+(Mt-N*Y)**2<lt*lt-1e-10)return!1}else{if(!k&&Math.abs(_t)>=lt||!N&&Math.abs(Mt)>=rt)continue;let Y=k?(_t-Math.sign(k)*lt)/k:-1/0,j=N?(Mt-Math.sign(N)*rt)/N:-1/0,z=k?(_t+Math.sign(k)*lt)/k:1/0,B=N?(Mt+Math.sign(N)*rt)/N:1/0;if(Math.max(0,Y,j)<Math.min(1,z,B)-1e-10)return!1}}return!0},y=new Int8Array(g*p),M=E=>E<0||E>=y.length?!1:(y[E]||(y[E]=_(...m(E))?1:-1),y[E]===1);function b(E){if(_(...E))return E;let R=Math.max(-9.76,Math.min(Tn.east,E[0])),F=Math.max(Tn.north,Math.min(Tn.south,E[1])),D=x(R,F),k=1/0,N=null;function Z(O,it){if(D%p+O<0||D%p+O>=p)return;let lt=D+O+it*p;if(!M(lt))return;let rt=m(lt),_t=Math.hypot(rt[0]-R,rt[1]-F);_t<k&&(k=_t,N=rt)}for(let O=0;O<Math.max(g,p)&&O*u<=k+u;O++){for(let it=-O;it<=O;it++)Z(it,O),Z(it,-O);for(let it=1-O;it<O;it++)Z(O,it),Z(-O,it)}return N}let w=[1,-1,p,-p,p+1,p-1,-p-1,-p+1],A=new Uint8Array(y.length),T=new Uint8Array(y.length);function S(E,R){if(R=b(R),!R||!_(...E))return[];if(v(E,R))return[R];let F=j=>Math.hypot(j[0]-R[0],j[1]-R[1]),D=j=>{if((j[0]-qe.x)*(R[0]-qe.x)>=0)return F(j);let z=1/0;for(let B of qe.crossings){let nt=mt=>Math.hypot(mt[0]-qe.x,Math.max(0,Math.abs(mt[1]-B)-qe.halfWidth));z=Math.min(z,nt(j)+nt(R))}return z},k=x(...E),N=new Map,Z=[];function O(j){N.set(j.h,j);let z=Z.length;for(;z;){let B=z-1>>1;if(Z[B].score<=j.score)break;Z[z]=Z[B],z=B}Z[z]=j}function it(){let j=Z[0],z=Z.pop();if(Z.length){let B=0;for(;B*2+1<Z.length;){let nt=B*2+1;if(nt+1<Z.length&&Z[nt+1].score<Z[nt].score&&nt++,Z[nt].score>=z.score)break;Z[B]=Z[nt],B=nt}Z[B]=z}return j}O({h:k,cost:0,score:0,p:E});let lt=k,rt=F(E);for(;Z.length;){let j=it(),{h:z,p:B}=j;if(N.get(z)!==j)continue;let nt=F(B);if(nt<rt&&(rt=nt,lt=z),nt<u*.75&&v(B,R)){lt=z;break}for(let mt=0;mt<8;mt++){let at=z+w[mt],kt=1<<mt;if(!M(at))continue;let Ut=m(at),I=j.cost+(z===k?Math.hypot(Ut[0]-B[0],Ut[1]-B[1]):u*(mt<4?1:Math.SQRT2));if(!((N.get(at)?.cost??1/0)<=I+1e-7)){if(z===k){if(!v(B,Ut))continue}else if(T[z]&kt||(T[z]|=kt,v(B,Ut)&&(A[z]|=kt)),!(A[z]&kt))continue;O({h:at,from:z,p:Ut,cost:I,score:I+1.16*D(Ut)})}}}let _t=[];for(let j=lt;j!==k;j=N.get(j).from)_t.unshift(N.get(j).p);v(N.get(lt).p,R)&&_t.push(R);let Mt=[],Y=E;for(;_t.length;){let j=_t.length-1;for(;j>0&&!v(Y,_t[j]);)j--;Mt.push(Y=_t[j]),_t.splice(0,j+1)}return Mt}return{free:_,route:S,clear:v,nearest:b}}var Bs=600,R0=1.64,I0=3.92,yo=[-9.32,-3.075],Ra=18,Qf=21,go=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]),xo=(n,t)=>Math.atan2(t[0]-n[0],t[1]-n[1]),x1=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e];function mb(n,t,e,i,s){let r=[],a=0,o=n;for(let d of t){let f=go(o,d);f<1e-7||(r.push({a:o,b:d,from:a,d:f}),a+=f,o=d)}if(!r.length)return null;e=Math.min(e,Math.sqrt(2*Ra*a));let l=Math.min(i,Math.sqrt((2*a+e*e/Qf)/(1/Qf+1/Ra))),c=Math.abs(l-e)/Qf,h=Math.max(0,(a-(e+l)*c/2-l*l/(2*Ra))/l),u=c+h+l/Ra;return{steps:r,length:a,speed:e,peak:l,start:s,ramp:c,cruise:h,duration:u}}function g1(n,t){let e=n.find(i=>t<i.from+i.d);return e?x1(e.a,e.b,(t-e.from)/e.d):n.at(-1).b}function gb(n,t){let{steps:e,length:i,start:s,duration:r,peak:a,ramp:o,cruise:l}=n,c=(t-s)/1e3,h,u;if(c>=r)return{point:e.at(-1).b,speed:0,d:i,heading:xo(e.at(-1).a,e.at(-1).b)};c<o?(h=n.speed+(a-n.speed)*c/o,u=(h+n.speed)*c/2):c<o+l?(h=a,u=(a+n.speed)*o/2+a*(c-o)):(h=Ra*(r-c),u=i-h*h/(2*Ra));let d=g1(e,u);return{point:d,speed:h,d:u,heading:xo(d,g1(e,u+.11*h+.02))}}function xb(n,t,e){let{point:i,reach:s=.94,landing:r}=e;if(r){let h=n.route(t,r);return go(h.at(-1)??t,r)<.19?h:null}let a=xo(i,t),o=[];go(t,i)<=s+.18&&go(t,i)>s-.24&&o.push(t);for(let h=0;h<20;h++){let u=a+Math.ceil(h/2)*(h%2?-1:1)*Math.PI/10,d=[i[0]+s*Math.sin(u),i[1]+s*Math.cos(u)];n.free(...d)&&o.push(d)}let l=o.filter(h=>e.solid||n.clear(h,x1(i,h,.56))),c=l.find(h=>n.clear(t,h));if(c)return[c];for(let h of l){let u=n.route(t,h);if(go(u.at(-1)??t,h)<=.12)return u}return null}function y1(n,t,e=[0,.29]){let i={at:0,point:e,heading:-.05,speed:0,metres:0,running:!1,route:null,action:null,focus:null},s=[],r=0,a=i;function o(d,f){if(!d.route)return{...d,at:f};let{point:p,speed:g,d:x,heading:m}=gb(d.route,f),_=d.action?.point,v=_?Fn(m,xo(p,_)):0,y=Math.max(0,1-(d.route.length-x)/.23);return{...d,at:f,point:p,speed:g,metres:d.route.base+x,route:g===0&&f>d.route.start?null:d.route,heading:m+v*y}}function l(d,f,p,g=d.running){let x=d.speed;f.length&&(x*=Math.max(0,Math.cos(Fn(d.heading,xo(d.point,f[0])))));let m=mb(d.point,f,x,g?I0:R0,d.at);return m&&(m.base=d.metres),{...d,action:p,running:g,route:m,speed:m?x:0,focus:p?.id??null,heading:m?xo(d.point,f[0]):p?xo(d.point,p.point):d.heading}}function c(d,f,p){switch(f.type){case"pace":{if(typeof f.running!="boolean")return null;if(!d.route)return{...d,running:f.running};let g=d.route.steps.filter(x=>x.from+x.d>d.metres-d.route.base+1e-7).map(x=>x.b);return l(d,g,d.action,f.running)}case"walk":return!Array.isArray(f.point)||f.point.length!==2||!f.point.every(Number.isFinite)?null:l(d,n.route(d.point,f.point),null);case"act":{let g=t.get(f.id);if(!g?.verbs.includes(f.verb))return null;let x={id:f.id,verb:f.verb,point:p},m=xb(n,d.point,{...g,point:p});return m&&l(d,m,x)}case"stop":return l(d,[],null);case"release":return{...d,focus:null};default:return null}}function h(d){let f=d.type==="act"?t.get(d.id)?.point.slice():void 0,p=c(a,d,f);return p?(s.push({at:r,input:{...d,point:d.point?.slice()},observed:f}),a=p,!0):!1}function u(d){r+=d;let f=[];for(;r+1e-7>=i.at+Bs;){let p=i.at+Bs;for(let g of s)i=o(i,g.at),i=c(i,g.input,g.observed)??i;if(s=[],i=o(i,p),!i.route&&i.action){let g=i.action,x=t.get(g.id);x&&go(x.point,g.point)<.15&&go(i.point,x.landing??x.point)<=(x.landing?.2:(x.reach??.94)+.2)?f.push({...g,tick:p/Bs}):(i.focus=null,f.push({verb:"miss"})),i.action=null}a=i}return a=o(a,r),f}return{send:h,advance:u,respawn(d){s=[],i={...l(i,[],null),point:d.slice()},a=o(i,r)},get view(){return a},get snapshot(){return i}}}var P0=1.483,L0=2.686,_1=10,v1=.586,yb=.305,un=(n,t,e)=>n+(t-n)*e,D0=n=>n*n*(3-2*n),jc=n=>Wt(n,0,1),k0=(n,t,e)=>D0(jc((n-t)/(e-t))),b1=n=>un(v1*P0,yb*L0,n);function _b(n,t,e){let i=b1(t),s=i/e,r=un(.341,.309,t),a=un(.75,.637,t),o=un(-.199,-.079,t),l=.551/e-.096*t*(1-t),c=8*t,h,u,d;if(n<s){let f=n/s,p=jc((n-l)/(s-l));h=o*(1-k0(f,0,.182))+a*D0(p)-c*(s-l)*p*p*(1-p);let g=h>0?.218:-.084;d=Ri*q(h)+g*U(h),u=r-n*e+g*(1-q(h))+Ri*U(h)}else{let f=(n-s)/(1-s),p=r-i+.218*(1-q(a))+Ri*U(a),g=r-.084*(1-q(o))+Ri*U(o),x=e*(1-s);u=un(p,g,D0(f))-x*f*(f-1)*(2*f-1);let m=(f*(1-f))**2,_=4.15*(2*f-1)+.38,v=23*f**14;u-=t*m*(_+v);let y=Ri*q(a)+.218*U(a),M=Ri*q(o)-.084*U(o);d=un(y,M,D0(f))+un(.041,.237,t)*U(pt*f)**2*(1.33-.97*f)+t*.078*U(pt*jc((f-.625)/.375))**2,h=a+un(.044,.59,t)*U(pt*jc(f*1.81))**2,h=un(h,o,k0(f,.21,.884));let b=c*(1-s)*f*(1-f)**8;h+=b,d+=b*(.218*q(a)-Ri*U(a)),u+=b*y}return{z:u,y:d,roll:h}}function $f(n,t){let e=Wt(Math.hypot(n,t),.08,Os+Mr-1e-5),i=Math.acos(Wt((e*e+Os*Os-Mr*Mr)/(2*e*Os),-1,1)),s=Math.acos(Wt((e*e-Os*Os-Mr*Mr)/(2*Os*Mr),-1,1)),r=-Math.atan2(t,n)-i;return{hip:r,knee:s,ankle:-r-s}}function M1({pelvis:n,torso:t,head:e,eyes:i,tail:s,arms:r,legs:a,drape:o,fit:l},c){let h=e.userData.unit,{phase:u=.18,blend:d=0,run:f=0,raise:p=0}=c;return function(x,m,_=0,v=!1,y=!1){let M=(x+.28*U(x*1.47)+15.6)%3.9;i.userData.blink=1-.97*k0(M,1.72,1.8)*(1-k0(M,1.81,1.939)),i.scale.y=h*(i.userData.aperture??1)*i.userData.blink;let{look:b=0,turn:w=0,manner:A=0}=c,T=m>0?_/m:0,S=1-Math.exp(-m*(T>.01?14:11));d+=(jc(T/.84)-d)*S;let E=un(P0,L0,f);f+=(Number(v)-f)*(1-Math.exp(-_1*m)),p+=(Number(y)-p)*(1-Math.exp(-m*8));let R=un(P0,L0,f),F=v?L0:P0,D=(_+T*Math.log(R/E)/_1)/F,k=Math.abs(w)*(1-d);u=(u+D/l.height+k*m*1.24)%1;let N=d,Z=f*N,O=1-N,it=u*Lt,lt=U(x*2.2),rt=U(it-.162),_t=it+pt*(v1-b1(f)/R),Mt=q(_t+.065),Y=un(.078,.113,f)*Mt*N,j=un(.029,.014,f)*rt*N+O*(.011+.004*U(x*1.17)),z=un(.918+.0028*lt,un(.875-.025*q(2*it-.37),.855-.027*q(2*it-1.41),f),N);for(let B of a){let{a:nt}=B,mt=(u+(nt===1?.5:0))%1,at=_b(mt,f,R),kt=un(.032*nt,at.z,N)+U(Y)*B.hip.position.x,Ut=un(Ri,at.y,N)+.081*k*Math.max(0,nt*rt),I=-j+nt*(O*(.045+l.arm*.058)-N*.014),bt=z-Ut,xt=$f(Math.hypot(bt,I),kt),{hip:dt,knee:gt,foot:Qt}=B;dt.rotation.order="ZXY",dt.rotation.set(xt.hip,0,Math.atan2(I,bt)),gt.rotation.x=xt.knee,Qt.rotation.set(xt.ankle+at.roll*N,nt*(.069+.355*O)-Y,-dt.rotation.z)}if(n.position.set(j,z,0),n.rotation.y=Y,t.rotation.set(.015+.061*N+.146*Z+.008*lt*O,-Y*2.06-.041*O+.017*U(x*1.04),-.022*rt*N-.012*O),e.rotation.set(-.036-.131*O-.061*N-.109*Z+.016*q(x*1.94)*O,Y*.945+.076*O*U(x*.8)-.094*O,.201*O+.017*rt*N),c.manner!==void 0){let B=U(x*1.27+A*3)*O;t.rotation.x+=.026*A*N,t.rotation.y+=.25*b-.032*rt*N,t.rotation.z-=.103*w*N+.027*B,e.rotation.y+=.77*b+.117*U(x*1.35+A)*N+.13*B,e.rotation.x+=.029*U(2*it+.7)*N+.047*B,e.rotation.z+=.049*w-.12*O+.025*A}s(x,N,Z,it,rt);for(let{a:B,joint:nt,fore:mt,wrist:at}of r){let kt=B*q(_t),Ut=.38*N+.264*Z,I=l.arm>1.3?.39:l.arm<.75?.263:.307;nt.rotation.set(.162+.023*N+.316*Z-kt*Ut,B*(-.092-.13*Z),B*(I+.02*O*lt-.026*kt*N)),mt.rotation.set(-.324-.206*N-.801*Z-.149*kt*N+.026*lt*O,0,-B*(.04+.116*O)),at.rotation.set(.037+.055*N*kt,B*.318,-B*(.057+.018*lt)),c.manner!==void 0&&(nt.rotation.x-=N*(.048*A*kt+.046*B*U(_t-.13)),nt.rotation.z+=B*(.043*rt*N+.036*A),mt.rotation.x+=N*(.105*A+.114*B*U(_t-.37)),at.rotation.z+=.12*rt*N),B===-1&&p>.001&&(nt.rotation.z=un(nt.rotation.z,-1.1,p),nt.rotation.x=un(nt.rotation.x,-.42,p),mt.rotation.z=un(mt.rotation.z,-1.42+.21*U(x*9),p))}Object.assign(c,{phase:u,armCycle:_t,blend:d,run:f,raise:p}),o(-a[0].hip.rotation.x,-a[1].hip.rotation.x)}}function Ae(n,t,e){let i=Wt((e-n)/(t-n),0,1);return i*i*(3-2*i)}var U0=(n,t,e,i)=>Ae(0,t,n)*(1-Ae(e,i,n)),w1=vt(0,-1,0);function S1(n,t,e,i=0){let{joint:s,wrist:r}=n,a=s.parent.worldToLocal(t.clone()).sub(s.position),o=s.scale.y,l=n.fore.position.length()*o,c=r.position.length()+i,h=Wt(a.length(),.085,l+c*o-1e-4),u=a.normalize(),d=e.clone().addScaledVector(u,-e.dot(u)).normalize(),f=1-1/(o*o),p=(l*l+h*h-c*c)/(2*h);for(let g=0;g<6;g++)p=(l*l+h*h-c*c-f*(h*p/l-l)**2)/(2*h);return u.multiplyScalar(p).addScaledVector(d,Math.sqrt(Math.max(0,l*l-p*p)))}function Kf(n,t,e,i,s=0,r=!1,a=0){let{a:o,joint:l,fore:c,width:h}=n,u=C0(o,h,i,r),d=Math.hypot(u.x,u.y),f=vt(o*(.64+.88*s),-1+1.12*s,-.49);a&&f.lerp(o>0&&r?vt(.64,-1,.16):vt(o*.13,-.28,-1),a);let p=S1(n,t,f,d),g=vt(),x=vt();for(let m=0;m<3;m++){let _=l.parent.localToWorld(p.clone().add(l.position)),v=t.clone().sub(_).projectOnPlane(e);v.lengthSq()<1e-9&&v.copy(f).negate().transformDirection(l.parent.matrixWorld).projectOnPlane(e),v.normalize(),x.copy(t).addScaledVector(v,-d).addScaledVector(e,-u.z),g.crossVectors(e,v).multiplyScalar(-u.y/d).addScaledVector(v,u.x/d),p=S1(n,x,f)}return l.quaternion.setFromUnitVectors(w1,p.normalize()),c.quaternion.identity(),c.quaternion.setFromUnitVectors(n.wrist.position.clone().normalize(),c.worldToLocal(x).normalize()),n.grip(e,i,g,r)}function T1(n,t,e,i){n.position.copy(t),n.quaternion.setFromRotationMatrix(n.matrix.makeBasis(i,e,vt().crossVectors(i,e)))}function vb({pelvis:n,legs:t,drape:e},i,s,r,a){if(!(i<.001)){n.position.y-=i*(.047+.043*r+.057*a),n.position.z+=i*(.119*r-.059*s-.047*a);for(let{a:o,hip:l,knee:c,foot:h}of t){let u=.032*o+i*.162*o-n.position.z,d=Math.tan(l.rotation.z)*(.918-Ri),f=$f(Math.hypot(n.position.y-Ri,d),u);l.rotation.x+=(f.hip-l.rotation.x)*i,c.rotation.x+=(f.knee-c.rotation.x)*i,h.rotation.x+=(f.ankle-h.rotation.x)*i,o===1&&(h.rotation.y-=.3*i)}e(-t[0].hip.rotation.x,-t[1].hip.rotation.x)}}var Ji=(n,t,e)=>n+(t-n)*e;function Rn(n,t,e,i,s,r=0){return{x:n,y:t,z:e,pitch:i,yaw:s,flare:r}}function _o(n,t,e,i=e){return Rn(Ji(n.x,t.x,e),Ji(n.y,t.y,e),Ji(n.z,t.z,e),Ji(n.pitch,t.pitch,i),Ji(n.yaw,t.yaw,i),Ji(n.flare,t.flare,e))}function bb(n,t,e,i){let{armCycle:s,blend:r,run:a}=n.motion,{arms:o,fit:l,pelvis:c}=n.rig,h=r*a,u=-q(s)*r,d=-q(s-.15)*r,f=(1-r)*U(2.32*t),p=(1-r)*U(1.39*t);if(e){let x=Math.max(0,l.shoulder-.2),m=Math.max(0,.2-l.shoulder);return{blade:Rn(-.08-.03*r+.053*u+.012*p,c.position.y-.077+.43*x+.28*m+.036*u+.011*f+.055*h+.031*r,.365+.59*x-.15*m+.068*u+.061*r+.095*h+.012*f,-.243+.034*r+.112*h+.074*d+.02*f,-.67+.08*u+.034*p)}}function g(x){let{a:m,joint:_,fore:v,wrist:y,width:M}=x,b=-m,w=-.158-.15*h+b*u*(.24+.108*a)+.021*p,A=.23+.096*r+.235*h+b*d*(.28+.17*a)+.028*f;if(m>0)return{upper:w*.82,lower:A+.098};let T=n.root.worldToLocal(_.getWorldPosition(vt())).divideScalar(l.height),S=v.position.length()*_.scale.y,E=y.position.length()*_.scale.y,R=.11*M/l.height,F=T.x-(.078+.038*l.arm+.015*r)+(i?.017+.012*r:0),D=T.y-l.torso*(S*q(w)+E*q(A))-R*q(A)+.011,k=T.z+S*U(w)+(E+R)*U(A);return Rn(F,D,k,A-.62-.11*d,-.16+.036*p)}return{blade:g(o[0]),shield:g(o[1])}}function Mb(n,t,e){let i=t?1.35:e?.94:1.12,s=Ae(e?.637:.73,i,n),r=Ae(0,.285,n),a=Ae(.301,.608,n),o=Ae(.352,.636,n),l=Ae(.238,.544,n);return{wind:r,drive:a,edge:o,coil:Ae(0,.245,n)*(1-l),push:l*(1-s),arc:4*a*(1-a),follow:e?0:Ae(.55,.745,n)*(1-Ae(.753,i,n)),settle:s}}function Sb(n,t,e,i,s){let{wind:r,drive:a,edge:o,arc:l,follow:c,settle:h}=i,u=Math.max(0,s-.21),d,f;e?(d=t?Rn(-.155,1.098,.405,.19,.08,.33):Rn(-s-.13,1.037,.212,.16,.084,.81),f=t?Rn(-.045,1.059,.894,-.411,.08,.8):Rn(-.061,1,.893,-.359,.059,.79)):(d=t?Rn(-.286+.35*u,1.71,.155+.65*u,2.209,.68,.36):Rn(-s-.237,1.682,.052+.49*u,2.284,.33,.66),f=t?Rn(-.019,1.047,.904,-.488,.01,.72):Rn(.018,1.009,.889,-.463,.08,.8));let p=_o(_o(n,d,r),f,a,o);p.x-=(e?.022:.089-.53*u)*l,p.y+=(e?.026:.164-.16*u)*l,p.z+=(e?.024:.14)*l,p.yaw-=(e?0:.46)*l;let g=_o(p,n,h);return g.x+=c*(t?.11:.15),g.y-=c*.139,g.z-=c*.122,g.pitch-=c*.155,g.yaw+=c*.36,g}function wb(n,t,e,i,{guard:s,protect:r,push:a,coil:o,hit:l,block:c,shove:h}){let{arms:u,fit:d}=n.rig,f=u[1],{joint:p,fore:g,wrist:x}=f,m=p.getWorldPosition(vt()),_=n.root.worldToLocal(m.clone()).divideScalar(d.height),v=O=>O.transformDirection(n.root.matrixWorld),y=vt(.046+.017*d.arm,-.29*q(i.upper),.32*U(i.upper)),M=vt(d.shoulder+.047+.044*a,1.003+.055*o,.158-.111*a+.072*o-.062*l),b=vt(.197+.39*a+.108*o,1.064-.094*c+.047*h,.49-.38*a+.114*h-.062*c);y.lerp(M.lerp(b,r).sub(_),s),p.quaternion.setFromUnitVectors(w1,p.parent.worldToLocal(m.add(v(y))).sub(p.position).normalize());let w=Ji(i.lower,Ji(1.67+.12*a,1.37-.13*c+.13*h,r),s),A=Ji(-.044,Ji(.39-.32*a,1.16-.74*a,r),s),T=v(vt(q(A),0,U(A))),S=v(vt(U(A)*U(w),q(w),-q(A)*U(w))),E=vt().crossVectors(T,S),R=.095*(1-s);S.applyAxisAngle(E,R),T.applyAxisAngle(E,R);let F=g.getWorldPosition(vt());g.quaternion.setFromUnitVectors(x.position.clone().normalize(),p.worldToLocal(F.sub(S)).sub(g.position).normalize());let D=C0(f.a,f.width,Ea.radius),k=T.multiplyScalar(-D.y).addScaledVector(S,-D.x).normalize(),N=f.grip(E,Ea.radius,k);T1(t,N.addScaledVector(S,Ea.offset),E,S);let Z=d.arm*d.height;e.scale.set(1,Z,(1+Z)*.5)}function A1(n){let t=Object.fromEntries(lo.map(i=>{let s=H(n);return s.name=i,Wf(s,i),zt(s),s.visible=!1,[i,s]})),e=Gf(t.shield);return zt(e),(i,s,r,a)=>{let{arms:o,torso:l,head:c,fit:h}=i.rig,u=s.equipment.weapon?.id,d=s.equipment.offhand?.id==="shield";for(let[Ut,I]of Object.entries(t))I.visible=!a.busy&&(Ut===u||Ut==="shield"&&d);if(a.busy||!u&&a.guard<.001)return;let f=si(s).hands===2,p=!u||u==="dagger"||a.style==="Attack",g=Mb(a.swing,f,p),{coil:x}=g,m=U0(a.hurt,.094,.147,.44),_=Ae(0,1,a.guard),v=a.block??10,y=U0(v,d?.15:.174,.31,.65),M=U0(v,.269,.306,.508),b=(a.incoming??0)*(1-y),w=y+.46*b,A=a.swing-v,T=A>.32&&A<.93,S=T&&!d?U0(v,.181,.316,.633):0,E=g.push*(1-S),R=g.follow*(1-S),F=i.motion.blend,D=h.shoulder,k=_*(-.18-(f?.48:.6)*x+(f?.574:.87)*E+.17*R)+.13*m-(d?.29:.12)*y,N=_*(.07-.125*x+.265*E+.046*R)-.16*m-.058*y+.094*M;l.rotation.y+=k,l.rotation.x+=N,l.rotation.z+=_*((p?.03:.107)*x-.072*E),c.rotation.y-=k*.87,c.rotation.x+=.42*_-N*.68,c.rotation.z-=.17*_,vb(i.rig,_*(1-F),x,E,y);let Z=i.root;Z.updateWorldMatrix(!0,!1);let O=Ut=>Ut.transformDirection(Z.matrixWorld),it=Ut=>Z.localToWorld(vt(Ut.x,Ut.y,Ut.z).multiplyScalar(h.height)),lt=bb(i,r,f,d),rt=.014*U(2.35*r),_t=f?Rn(-.104,1.192+rt,.437,1.047,.123):Rn(-D-.124,1.142+rt,.416,1.16,.094),Mt=_o(lt.blade,Sb(_t,f,p,g,D),_);if(Mt.y-=.047*m,Mt.z-=.086*m,d)Mt.x-=.045*w*E+.243*w*R,Mt.yaw-=.27*w*R,Mt.z-=.089*w*E;else{let Ut=f?Rn(.024,.864,.566,.012,-1.21,.16):Rn(-.228,.862,.519,.015,1.154,.29);if(Ut.y+=(1-h.height)*.61,f&&(Ut.pitch+=Math.max(0,D-.21)*1.4),T){let I=Ae(.078,.335,v),bt=Rn(-.112,1.115,.54,.835,.08,.2),xt=_o(bt,Ut,I*(f?.61:.85));Mt=_o(Mt,xt,S)}else{Ut.z+=.054*M,Ut.y-=.033*M;let I=Math.abs(A)<.26?1-Ae(.124,.437,v):1;!f&&p&&Math.abs(A)<.26&&(Mt.z+=.14*x,Mt.pitch+=.3*x),Mt=_o(Mt,Ut,(y+.405*b*(1-E))*I)}}let{yaw:Y,pitch:j,flare:z}=Mt,B=u?j:1.35-.23*E,nt=O(vt(U(Y)*q(B),U(B),q(Y)*q(B))),mt=O(vt(q(Y),0,-U(Y))),at=p?0:(.12*g.arc+(f?.3:.43)*Ae(.456,.608,a.swing)*(1-g.settle))*(1-S);mt.applyAxisAngle(nt,Ji(1.38,Math.PI/2+at,_));let kt=Kf(o[0],it(Mt),nt,u?.027:.006,z,!!u,1-_);if(u&&T1(t[u],kt,nt,mt),f)Kf(o[1],kt.clone().addScaledVector(nt,-.187),nt,.027,z*(p?.47:.85)+.38*y*(1-S),!0,1-_);else if(d){let Ut=w+(1-w)*(s.style==="Defense"?.28:0)*_;wb(i,t.shield,e,lt.shield,{guard:_,protect:Ut,push:E,coil:x,hit:m,block:y,shove:M})}else if(s.equipment.offhand?.id!=="torch"){let Ut=o[1];if(u&&(Ut.joint.rotation.z*=.71,Ut.joint.rotation.x*=.54,Ut.fore.rotation.x*=.65),!_)return;let I=it(Rn(D+.035-.12*y,1.14+.08*y+rt,.36-.108*E,0,0)),bt=Ae(0,.86,_),xt=Ut.joint.quaternion.clone(),dt=Ut.fore.quaternion.clone();Kf(Ut,I,O(vt(0,1,0)),.006),bt<1&&(Ut.joint.quaternion.slerp(xt,1-bt),Ut.fore.quaternion.slerp(dt,1-bt),bt<.78&&Ut.relax())}}}function E1(){let n=document.createElement("div");n.className="world vitality",n.innerHTML="<div><i></i></div><b hidden></b>",n.hidden=!0,document.body.append(n);let t=n.querySelector("i"),e=n.querySelector("b"),i=-10;return{hit(s,r){i=s,e.textContent=String(r),e.classList.toggle("glance",r===0)},show(s,r,a,o,l,c,h){let u=s-i;if(n.hidden=!h&&u>1,n.hidden)return;let d=a.clone();if(d.y+=o,d.project(r),Math.abs(d.z)>1){n.hidden=!0;return}n.style.left=(d.x+1)*50+"%",n.style.top=(1-d.y)*50+"%",t.style.width=l*100/c+"%",e.hidden=u>=.94,e.hidden||(e.style.transform="translate(-50%,"+(32-22*u)+"px) scale("+(1+.28*Math.exp(-12*u))+")",e.style.opacity=String(1-Ae(.58,.94,u)))}}}function C1(n,t,e,i,s){let r=e.life,a=Jm(r,t.nav),o=A1(n),l=E1(),c=new Map;for(let[M,b]of a.herd.entries()){let w=u1(n,b.spec,M),A=w.root,T={id:b.id,kind:"beast",root:A,point:b.point,name:b.spec.name+" (Lv "+b.spec.level+")",height:b.spec.size,examine:b.spec.examine,get reach(){return Of(r,b.spec)},verb:"Attack",verbs:["attack"]};A.userData.targetId=b.id,A.position.set(b.point[0],Ln(...b.point),b.point[1]),A.rotation.y=b.yaw,c.set(b.id,{...w,target:T,m:b,bar:E1(),hit:-10,bite:-10,repelled:-10,connected:-10,killed:-10,rage:-10}),t.targets.set(b.id,T)}t.beasts=a.herd;let h=new ge(new Gi(.82,.9,40),new ke({color:16743478,side:Re,transparent:!0,depthWrite:!1}));n.add(h),h.rotation.x=-pt/2,h.visible=!1;let u=-10,d=-10,f=-10,p=r.style,g=0,x,m,_=-10;function v(M,b,w,A,T,S){let E=i.view,R=i.snapshot,F=M-(E.at-R.at)*.001,D=a.step(R.at/Bs,R.point,E.focus),k=!1,N=!1;for(let rt of D){let _t=c.get(rt.id);switch(rt.type){case"swing":u=F,p=rt.style,x=rt.weapon;break;case"charge":_=F,m=rt.id,_t.rage=F,_t.bite=F+1.2,h.position.set(rt.aim[0],Ln(...rt.aim)+.038,rt.aim[1]),s.impact("grunt",_t.root.position);break;case"lunge":_t.bite=F;break;case"strike":s.impact(rt.damage?"hit":"miss",_t.root.position),_t.bar.hit(M,rt.damage),rt.damage&&(_t.hit=F,k=!0);for(let Mt of rt.gains)Mt.up&&T(Mt.skill+" is now level "+Mt.level+".");break;case"hurt":if(rt.avoided)break;l.hit(M,rt.damage),rt.blocked?(f=_t.repelled=F,s.impact("block")):(d=_t.connected=F,k=!0,s.impact("hit"));break;case"heal":k=!0;break;case"slain":_t.killed=F,s.impact("grunt",_t.root.position);for(let Mt of rt.drops){if(r.ground.length>=cs){T("Too many items on the ground. Pick some up first.");break}r.ground.push({id:Mt,qty:1,point:Yc(t.nav,_t.m.point,r.ground)})}N=!0,k=!0,i.send({type:"release"});break;case"defeat":i.respawn([0,.29]),A.stop(),A.close(),T("The dockhands carried you home. You kept your belongings."),u=d=f=-10,g=0,k=!0;break}}N&&t.sites.sync(r),k&&(e.save(),A.combatRefresh(N));let Z=a.active;(!Z||Z.id!==m)&&(_=-10);let O=x===r.equipment.weapon?.id?M-u:10,it=a.attacking||O<.94&&!E.route;g+=((it?1:0)-g)*(1-Math.exp(-(it?14:8)*b)),!it&&g<.001&&(g=0);let lt=Z?M-c.get(Z.id).bite:10;h.visible=!!Z&&M-_<1.8,h.visible&&(h.material.opacity=.64+.29*U(16*M));for(let rt of c.values()){let{m:_t,root:Mt,target:Y}=rt;if(Y.point=_t.point,Y.verbs=_t.dead?[]:["attack"],Mt.visible=!_t.dead||M-rt.killed<1.36,!Mt.visible)continue;let[j,z]=_t.point,B=vt(j,Ln(j,z),z),nt=B.distanceTo(Mt.position),mt=Math.min(nt,b*(_t===Z?1.89:.55));nt>2.3?Mt.position.copy(B):nt>0&&Mt.position.lerp(B,mt/nt),Mt.rotation.y+=Fn(Mt.rotation.y,_t.yaw)*(1-Math.exp(-9*b));let at=M-rt.bite,kt=M-rt.rage,Ut=M-rt.hit,I=M-rt.repelled,bt=M-rt.connected,xt=_t.dead?Ae(0,.48,M-rt.killed):0;_t.dead&&(Mt.position.y-=Ae(.83,1.36,M-rt.killed)),rt.pose(M,mt,Math.min(1,nt*7),Ae(.29,.6,at)*(1-Ae(.68,1.03,at)),Ae(0,.24,kt)*(1-Ae(1.47,1.8,kt)),Ae(0,.08,Ut)*(1-Ae(.1,.32,Ut)),xt,Math.hypot(E.point[0]-j,E.point[1]-z),Ae(.124,.318,I)*(1-Ae(.375,.73,I)),Ae(0,.102,bt)*(1-Ae(.115,.31,bt)))}o(w,r,M,{busy:S,guard:g,style:p,swing:O,hurt:M-d,block:M-f,incoming:Ae(.31,.59,lt)*(1-Ae(.61,.78,lt))})}function y(M,b,w,A){l.show(M,b,w,A.height+.17,r.hp,Yn(r),!!a.active);for(let{root:T,bar:S,m:E}of c.values())S.show(M,b,T.position,E.spec.size+.18,E.hp,E.spec.hp,E===a.active)}return{fight:a,update:v,project:y}}function R1(n,t,e){let i=n.querySelector("#history"),s=n.querySelector("#fold"),r=Array.from(n.querySelectorAll("#channels button:not(#fold)")),a="All",o,l=!1,c=()=>{l=!i.clientHeight,l||(i.scrollTop=i.scrollHeight)};new ResizeObserver(()=>{l&&c()}).observe(i);function h(f){n.classList.toggle("folded",f),s.setAttribute("aria-expanded",!f),s.title=f?"Show chat":"Minimize chat",s.setAttribute("aria-label",s.title),f||c()}function u(f){a=f;for(let p of r)p.setAttribute("aria-pressed",p.textContent===a);for(let p of i.children)p.hidden=a!=="All"&&p.dataset.channel!==a;h(!1)}for(let f of r)f.onclick=()=>{e(),u(f.textContent)};s.onclick=()=>{e(),h(!n.classList.contains("folded"))};function d(f,p,g="Game",x){let m=i.scrollHeight-i.scrollTop-i.clientHeight<8;if(x&&o?.key===x.key&&o.channel===g)o.total+=x.quantity,o.row.textContent=x.summary(o.total);else{let _=document.createElement("div");if(_.dataset.channel=g,_.hidden=a!=="All"&&a!==g,p){let v=document.createElement("b");v.textContent=p+" \xB7 ",_.append(v)}_.append(f),i.append(_),i.children.length>100&&i.firstElementChild.remove(),o=x?{key:x.key,channel:g,row:_,total:x.quantity}:null}m&&c()}for(let f of t)d(f,null,"Local");return u("All"),d("Welcome to Portus Debitum."),{say:d,bottom:c}}var P1="The First Thing You Hear",Ia=[3,7,14,12],ed=[5,8,10,1];function L1(n=0){return{stage:"offer",layout:n,bells:ed[n],pulls:0}}function D1(n){return L1((n.layout+1)%ed.length)}var Sn={sale:{bion:"There\u2019s a chair free by the stove. The one by the door\u2019s taken.",nikos:"I made nine crossings yesterday. On the tenth I sat in the boat for an hour and let the man on the other side wave.",fee:5,role:"Wine seller",text:"Petrel sold. Bion has his bar. Nikos works the skiff."},grain:{fee:0,bion:"If you want work, put your name down. If you want to know how my hand is, ask me on the way home.",nikos:"He hired six men this morning. Sent two home for being drunk and another one for calling him sir.",role:"Hiring clerk",text:"Nikos found Bion lighter work. Petrel stayed in the family."},hands:{fee:0,bion:"The lad asked for a share of the catch. Good sign. He\u2019s seen us fish.",nikos:"I still wake up early to help him with the jars. By the time I get there he\u2019s sitting on one, eating his breakfast.",role:"Fisherman",text:"The brothers hired a lad to do the lifting. They kept Petrel."},signed:{bion:"Try the olives. Nikos brings me a jar every week. I\u2019m starting to think he\u2019s buying them back off the customers.",nikos:"If Damaris writes, tell her I\u2019ve put three aside already. Four if my brother ever pays for those olives.",fee:2,role:"Wine seller",text:"You witnessed the lease. Nikos kept Petrel and pledged his skiff."},baths:{fee:0,bion:"I went to look at that counter by the baths. I\u2019d have to sell towels as well. I can sell towels.",nikos:"Doros has offered to be our witness. I\u2019ve told him which day. I\u2019ve told his mother which day, too.",role:"Quay porter",text:"The lease went to someone else. The brothers are looking by the baths."}},k1={offer:["Bion","Speak to Bion"],bells:["arch","Quiet the bells at the shrine"],ready:["arch","Wave to Bion at the arch"],public:["Nikos","Answer Nikos at the arch"],figs:["Nikos","Hear what Nikos heard"],lease:["Damaris","Meet Nikos at the wine bar"]};function Kc(n){return Sn[n.stage]?["Bion",n.visited?"Quest complete":"Find Bion the next day"]:k1[n.stage]}function U1(n){let t=n?.layout,e=L1(Number.isInteger(t)&&ed[t]?t:0);return!n||![...Object.keys(k1),...Object.keys(Sn)].includes(n.stage)||(e.stage=n.stage,e.stage==="bells"&&Number.isInteger(n.bells)&&n.bells>0&&n.bells<=15?(e.pulls=Number.isSafeInteger(n.pulls)&&n.pulls>0?n.pulls:0,(n.bells!==15||e.pulls>0)&&(e.bells=n.bells)):e.stage!=="offer"&&e.stage!=="bells"&&(e.bells=0),Sn[e.stage]&&n.visited===!0&&(e.visited=!0)),e}function N1(n){let t;for(let e=1;e<=15;e++){let i=n,s=[];Ia.forEach((r,a)=>{e&1<<a&&(i^=r,s.push(a))}),!i&&(!t||s.length<t.length)&&(t=s)}return t}var Tb={offer:{accept:"bells"},ready:{sell:"sale",expose:"public",listen:"figs"},public:{tell:"grain",private:"hands"},figs:{follow:"lease",decline:"baths"},lease:{witness:"signed",decline:"baths"}};function nd({balance:n,pledge:t}){return n!==10?"Nikos taps the stack. \u201CThere\u2019s twenty there already. She only wants thirty in all.\u201D":t!=="skiff"?"\u201CPetrel\u2019s how I\u2019ll pay her back. It\u2019s the little skiff she can take if I don\u2019t.\u201D":null}function F1(n,t,e){if(t==="witness"&&(!e||nd(e)))return n;if(n.stage==="bells"&&Number.isInteger(t)&&Ia[t]){let s=n.bells^Ia[t];return{...n,stage:s?"bells":"ready",bells:s,pulls:n.pulls+1}}if(Sn[n.stage]&&t==="finish"&&!n.visited)return{...n,visited:!0};let i=Tb[n.stage]?.[t];return typeof i!="string"?n:{...n,stage:i}}var Pa=(n,t,e)=>({who:n,text:t,mood:e}),ue=(n,t)=>Pa("Bion",n,t),mi=(n,t)=>Pa("Nikos",n,t),Jc=(n,t)=>Pa("Damaris",n,t),pi=(n,t)=>Pa("you",n,t),nn=(n,t,e)=>({who:t,text:n,silent:!0,mood:e}),jn=(n,t,e)=>({label:n,to:t,mood:e}),Jn=(n,t,e)=>({label:n,to:t,event:e,silent:!0}),Pe=(n,...t)=>({lines:n,choices:t}),zs=Jn("Walk away.","walk"),$c=Jn("Leave."),td=jn("What do you need the money for?","hand"),I1=jn("Could Nikos buy your half?","short"),Qc=Jn("Back to the harbor.",null,"finish"),Ab=Jn("Leave without signing.","lost","decline"),Eb={offer:Pe([ue("How loud can you shout?","wary")],jn("HOW MUCH?","loud","shout"),jn("What do you need shouted?","job"),Jn("Pull your sleeve free.","walk")),loud:Pe([nn("A dockhand drops a crate. Bion gives him a little wave.","Bion","startled"),ue("Lovely. That\u2019s about right.","smile"),ue("Five obols. Keep it down for a bit.","quiet")],jn("What\u2019s the job?","job"),zs),walk:Pe([nn("Bion steps aside. A moment later you hear him trying his luck with someone else.","Bion"),ue("How loud can you shout?"),Pa("Ione","You know damn well how loud I can shout, Bion.","dry")],$c),job:Pe([ue("My brother Nikos is up at the shrine of Hermes. He\u2019s asking the god a question.","wary"),ue("When he walks through the bell arch and takes his fingers out of his ears, shout \u201CSell it!\u201D"),ue("Five obols if you do it.")],jn("Why\u2019s he got his fingers in his ears?","hermes"),jn("Sell what?","boat"),zs),hermes:Pe([ue("You whisper a question to Hermes, stop up your ears and walk out of the market."),ue("First thing you hear outside, that\u2019s his answer."),pi("And you want it to be me."),ue("Well, he\u2019d know my voice.","dry")],jn("What\u2019s he thinking of selling?","terms"),zs),terms:Pe([ue("Our fishing boat, Petrel. Half his, half mine. We\u2019ve got a buyer offering sixty obols. I want my thirty."),pi("What will he do for work?"),ue("He\u2019s still got his little skiff. Says there\u2019s no money in ferrying people across the bay.")],td,zs),boat:Pe([ue("Our fishing boat, Petrel. We own half each. There\u2019s a man offering sixty obols for her."),ue("I want my thirty. Nikos says he can\u2019t make a living ferrying people in his little skiff."),ue("So he\u2019s gone to ask Hermes."),pi("And if I shout, he\u2019ll take that for an answer?"),ue("That\u2019s how it works here. You ask Hermes, cover your ears and walk out. First thing you hear outside is what the god says.")],td,jn("Why don\u2019t you shout it?","voice"),zs),voice:Pe([ue("We shared a bed till I was fourteen. I can\u2019t so much as fart in the next room without him knowing it\u2019s me.","dry")],td,zs),hand:Pe([nn("Bion rests his right hand on the wall. With his left he straightens two of the fingers.","Bion"),ue("Dropped a jar of oil yesterday. That\u2019s the third.","down"),ue("The woman who runs the wine bar\u2019s giving up the lease. Thirty obols and the place is mine. I can do most of it sitting down.")],I1,jn("Does he know about your hand?","oil"),zs),oil:Pe([ue("He knows about the oil."),pi("What did you tell him?"),ue("That I\u2019d been drinking.","down"),pi("And that\u2019s better?"),ue("I can tell him I\u2019ve stopped drinking.","quiet")],I1,zs),short:Pe([ue("He\u2019s got twenty. My half\u2019s worth thirty. I asked the landlady if she\u2019d wait for the other ten."),ue("She\u2019s off to live with her son in Rhodes. She wants the lot before she goes."),pi("Where\u2019s my five coming from, then?"),nn("Bion counts five obols into his palm.","Bion"),ue("There goes the wine for opening night.","dry"),nn("Four faint notes carry across the water from the town.","Bion"),ue("Oh, hell. Last time those went off he took it to mean he should join the navy."),ue("Head inland to the dolphin fountain. Follow the blue banners north. I\u2019ll meet you at the arch."),ue("Tie up the bells before he comes through. Give me a wave when it\u2019s quiet.")],Jn("Take the job. Quiet the bells.",null,"accept"),zs),waiting:Pe([ue("Blue banners, north of the dolphin fountain. Give me a wave when you\u2019ve quieted the bells."),ue("Five obols to shout \u201CSell it!\u201D as soon as his hands come down.","quiet")],$c),question:Pe([mi("Give me a minute. I\u2019m trying to work out how to ask a god a question without telling him what to say.","down")],$c),answer:Pe([nn("A boy puts two figs back. Ione opens her mouth to call after him. Nikos lowers his hands. You can speak first.","Nikos","curious")],{...jn("Sell it!","sold","shout"),event:"sell"},{...jn("Bion offered me five obols to shout \u201CSell it!\u201D","public"),event:"expose"},Jn("Keep quiet and listen.","figs","listen")),sold:Pe([nn("Your voice echoes off the houses. Nikos looks up at the sky.","Nikos"),mi("All right, then.","down"),nn("Nikos goes to shake hands with the buyer. Bion slips you five warm coins.","Bion"),ue("Come by the wine bar tomorrow. I\u2019ll put out some olives.","smile")],Jn("Let the evening pass.")),public:Pe([mi("Five? I\u2019ve been buying your bloody drinks all week.","stern"),ue("Can we do this somewhere else?","wary"),mi("No, I think we\u2019ve got a pretty good crowd.","dry"),nn("Bion walks off. Nikos watches him go.","Nikos")],{...jn("He\u2019s having trouble with his hand.","told"),event:"tell"},{...jn("Go after him. He ought to tell you himself.","alone"),event:"private"}),told:Pe([mi("His hand?"),pi("He\u2019s losing his grip. He wants to take over the wine bar."),nn("Nikos looks at the oil stain down the front of Bion\u2019s tunic.","Nikos"),mi("Oh, shit. I made him pay for that jar.","down")],Jn("Let him catch up with Bion.")),alone:Pe([nn("Nikos follows Bion down the steps. Whatever they say to each other is lost in the noise of the market.","Nikos")],Jn("Let the evening pass.")),figs:Pe([Pa("Ione","Take them, love. Your mother can pay me when she\u2019s got it.","smile"),nn("The boy takes the figs. Nikos watches him run off.","Nikos"),mi("Did you hear that?"),pi("I did."),mi("Come with me to the wine bar. I want the landlady to hear that word for word.")],Jn("Meet him at the wine bar.",null,"follow"),Jn("Repeat the words and go.","lost","decline")),lease:Pe([nn("Nikos sets twenty obols on the counter.","Nikos"),mi("I\u2019m buying Bion\u2019s half of our fishing boat. Here\u2019s twenty towards his lease. I\u2019ll owe you ten."),Jc("I\u2019ve already told him. Thirty up front.","dry"),mi("I asked Hermes. Go on, tell her what he said.")],jn("Take them, love. Your mother can pay me when she\u2019s got it.","termsOfLease")),termsOfLease:Pe([Jc("That\u2019s very generous of my mother. She\u2019s been dead nine years.","dry"),mi("Look, if I don\u2019t pay by spring, you can have my skiff."),nn("She runs her thumb down the little stack of coins.","Damaris"),Jc("The little one tied up at the pier?"),mi("That\u2019s the one."),Jc("All right. I\u2019ll give your friend here two obols to witness it.")],{...Jn("Check the wax tablet.","seal","witness"),challenge:"lease"},Ab),seal:Pe([nn("You press your seal into the wax. Damaris pays you from her own purse.","Damaris"),Jc("Here\u2019s your two. You\u2019d be amazed how often a man forgets which boat he meant.","dry")],Jn("Let the evening pass.")),lost:Pe([nn("By the time Nikos returns with Doros as a witness, Damaris has already let the bar.","Nikos")],Jn("Let the evening pass.")),sale:Pe([nn("Bion\u2019s put a stool by the stove. There\u2019s a second one beside it.","Bion"),pi("Is Nikos coming?"),ue("He\u2019s taking people across the bay in the skiff. Said he\u2019d come when he\u2019d earned what he used to make fishing.","down"),nn("Bion stirs the pot.","Bion"),ue("Have you eaten?")],Qc),grain:Pe([nn("Bion is taking names for a crew to unload the grain boats. He holds the tablet steady with his knee.","Bion"),ue("Nikos got me this. Reckons I can tell a lazy bastard when I see one."),pi("And the boat?"),ue("Still ours."),nn("He hands you the tablet.","Bion"),ue("Next time somebody asks about my hand, send them to me.","quiet")],Qc),hands:Pe([ue("We\u2019ve taken on a lad to do my lifting. Wages come out of my half of the catch."),pi("Did you tell Nikos?"),ue("Showed him. He tried to straighten the fingers for me."),nn("He looks towards the pier.","Bion"),ue("He was always a bit thick about what he could mend.","smile")],Qc),signed:Pe([nn("Bion is behind the counter, pouring with his left hand.","Bion"),pi("I thought you couldn\u2019t afford wine."),ue("I had five obols left over, didn\u2019t I?","smile"),nn("He gives you the first cup.","Bion")],Qc),baths:Pe([ue("Nikos took Doros along to witness the lease. Too late. Somebody else got it."),pi("What will you do?"),ue("There\u2019s another counter to let by the baths. I\u2019m taking a witness with me this time.")],Qc)};function O1(n,t){return t==="afterBion"?Pe([ue(Sn[n.stage].bion)],$c):t==="afterNikos"?Pe([mi(Sn[n.stage].nikos)],$c):Eb[t]}function B1(n,t){if(Sn[n.stage]&&t==="Nikos")return"afterNikos";if(n.visited&&t==="Bion")return"afterBion";if(t==="Bion"){if(n.stage==="offer"||Sn[n.stage])return n.stage;if(n.stage==="bells"||n.stage==="ready")return"waiting"}if(t==="Nikos"){if(["public","figs","lease"].includes(n.stage))return n.stage;if(!Sn[n.stage])return"question"}if(t==="Damaris"&&n.stage==="lease")return"lease"}var z1="obol.port.player.v2";function V1(n){let t=!0;function e(l){try{return JSON.parse(n.getItem(l))}catch{return t=!1,null}}let i=e(z1),s=i?.oracle??e("obol.port.oracle.v1"),r=U1(s),a=Gm(i?.life);i||Us(a,Sn[r.stage]?.fee),a.issued||vr(a,{type:"kit"});let o={oracle:r,life:a,look:i?.look??e("obol.port.look.v1"),recent:Array.isArray(s?.recent)?s.recent.filter(l=>typeof l=="string").slice(-34):[],get saved(){return t},save(){try{n.setItem(z1,JSON.stringify({look:o.look,life:a,oracle:{...o.oracle,recent:o.recent}})),t=!0}catch{t=!1}return t}};return o}function H1(n){let t=null,e=0;function i({spot:l,dish:c,once:h=!1},u=e){let d=ho(n,l,c);return d?{error:d}:(t={spot:l,dish:c,once:h,tool:l&&Gc(n,l),start:u,ticks:Wm(n,l,c)},{})}function s(){t=null}function r(){if(t)return t.spot&&Gc(n,t.spot)!==t.tool?"Fishing gear changed. Cast again.":ho(n,t.spot,t.dish)}function a(l){let c=[];for(;e<l;){if(e++,n.tick++,!t||e<t.start+t.ticks)continue;let{spot:h,dish:u,once:d}=t,f=r(),p=f?{error:f}:vr(n,h?{type:"catch",id:h}:{type:"cook",id:u}),g=p.error||r();d||g?s():t.start=e,c.push({...p,finished:!t,reason:h?g:null})}return c}function o(l){return t?Math.max(0,Math.min(1,(l-t.start)/t.ticks)):0}return{start:i,cancel:s,advance:a,progress:o,invalid:r,get job(){return t}}}function Ii(n,t,e,i,s,r=0){return{inner:n,outer:t,bias:e,eyes:i,smile:s,crook:r}}var el={Wry:Ii(-1,0,6,1,9,12),Calm:Ii(5,-6,0,1,0),Warm:Ii(10,1,1,.84,23,1),Stern:Ii(-10,8,0,.75,-10),Curious:Ii(14,6,10,1.21,3,3),Weary:Ii(13,-13,-2,.64,-13,-2)},N0=Object.keys(el),tl={smile:el.Warm,wary:Ii(2,2,-10,.88,-6,3),dry:Ii(-2,-2,12,.73,1,8),down:Ii(16,-10,0,.8,-17),quiet:Ii(4,-6,-3,.77,-3),shout:Ii(-7,10,0,1.19,-4),startled:Ii(20,10,1,1.35,-4),stern:el.Stern,curious:el.Curious};function id(n,t,e){let i={};for(let s in n)i[s]=n[s]+(t[s]-n[s])*e;return i}function G1(n,t,e,i){let{look:s,features:r}=i,a=el[N0[s.expression]],o=e.children[0].geometry.attributes.position,l=o.array.slice(),c=n.userData.unit,h=t.scale.x,u=e.userData.span,d=n.getObjectByName("Portrait").children[0].geometry.attributes.position,f,p=0;function g(y){if(p!==y){if(p=y,!f){f=[];for(let M=0;M<d.count;M++){let b=d.getY(M),w=d.getZ(M),A=Wt((-b/c-88)/26,0,1)*Wt((w/c+12)/98,0,1);A&&f.push({i:M,y:b,z:w,weight:A})}}for(let{i:M,y:b,z:w,weight:A}of f)d.setXYZ(M,d.getX(M),b-c*A*y*14,w-c*A*y*1.5);d.needsUpdate=!0}}let x,m,_;function v(y,M=0,b=0,w=0){if(!(x===y&&p===M&&m===b&&_===w)){x=y,m=b,_=w,g(M),t.scale.y=c*y.eyes*(t.userData.blink??1),t.userData.aperture=y.eyes;for(let A=0;A<o.count;A++){let T=l[3*A],S=l[3*A+1],E=l[3*A+2],R=Math.abs(T)/h,F=Math.sign(T);if(S>0){let D=Wt((R-24)/69,0,1),k=y.inner*(1-D)+y.outer*D+F*y.bias+w*(F>0?1:.55);o.setXYZ(A,T,S+k*c,E+c*k*.14)}else{let D=Math.min(1,R/(67*u)),k=(y.smile+F*y.crook+r.smile*2)*D**1.55,N=1-D*D,O=Math.abs(S/c+96)<.001?Math.min(5,M*8)*N-1:S/c<-97?M*(3+21*N):0;o.setXYZ(A,T*(1-b*.24),S+c*(k-O),E+c*(b*(3+9*D)+Math.abs(k)*.07-1.5*M*N))}}o.needsUpdate=!0}}return v(a),{get rest(){return N0[s.expression]},get aperture(){return x.eyes},reset(){v(a)},react(y,M){if(M<=0||!Object.hasOwn(tl,y)){this.reset();return}v(M>=1?tl[y]:id(a,tl[y],M))},cue(y){let M=x,b=Object.hasOwn(tl,y)?id(a,tl[y],.88):a;return(w,A,T,S,E=!1)=>{let R=E?1:Wt(w/.19,0,1);v(R===1?b:id(M,b,R*R*(3-2*R)),A,T,S)}}}}var Sr={skin:["#f2ba86","#cf8350","#b66a3e","#935138","#653a2a","#42291f"],hair:["#291f20","#4c2a20","#9e4c29","#da9b40","#c8b5a4","#f4e8ca"],scarf:["#ac2f20","#cf8020","#196d70","#304a83","#73335c","#282732","#698040","#f4e3ba"],cloth:["#e9c997","#d49956","#538493","#494767","#914636","#4e6047","#a97789","#403438"]},W1=[{name:"Lean",height:1.091,torso:.843,cranium:1.144,shoulder:.15,waist:.113,depth:.109,hips:.124,arm:.565,leg:.644,head:.534,neck:.077},{name:"Classic",height:1,torso:.855,cranium:1.108,shoulder:.202,waist:.149,depth:.134,hips:.168,arm:.901,leg:.881,head:.686,neck:.084},{name:"Broad",height:.858,torso:.899,cranium:1.063,shoulder:.355,waist:.239,depth:.181,hips:.244,arm:1.516,leg:1.225,head:.986,neck:.068}],X1=[{name:"Attic",jaw:1,nose:1,brow:1,smile:1},{name:"Island",jaw:.83,nose:.71,brow:.67,smile:.56},{name:"Highland",jaw:1.13,nose:.9,brow:1.2,smile:-.22},{name:"Coastal",jaw:.91,nose:1.18,brow:.86,smile:.1}],q1=[{name:"Courier",top:"linen",neck:"shawl",bag:!0},{name:"Local",top:"linen"},{name:"Traveler",top:"linen",neck:"mantle"},{name:"Artisan",top:"apron"},{name:"Steward",top:"bordered",neck:"sash"}],Y1=[{name:"Sandals",part:"straps"},{name:"Buskins",part:"boots"},{name:"Low sandals",part:"low"}],gi={form:["Masculine","Feminine"],build:W1.map(n=>n.name),face:X1.map(n=>n.name),expression:N0,style:["Curls","Crop","Knot","Waves","Shaved","Twists"],beard:["None","Goatee","Full","Stubble"],outfit:q1.map(n=>n.name),shoes:Y1.map(n=>n.name)},wr={...Object.fromEntries(Object.keys({...gi,...Sr}).map(n=>[n,0])),build:1,skin:1};function Z1(n={}){let t={...wr};for(let[s,r]of Object.entries({...gi,...Sr}))Number.isInteger(n[s])&&r[n[s]]&&(t[s]=n[s]);let e=Object.fromEntries(Object.entries(Sr).map(([s,r])=>[s,r[t[s]]])),i={...W1[t.build]};return t.form&&(i.height*=.963,i.shoulder*=.855,i.waist*=.905,i.arm*=.872,i.hips*=1.072),{look:t,colors:e,fit:i,features:X1[t.face],clothing:q1[t.outfit],footwear:Y1[t.shoes].part}}function j1(n,{pick:t,choose:e,options:i,hover:s,drag:r,zoom:a,dismiss:o}){let l=new Map,c=!1,h,u=null;function d(){s(null),u=null}n.onwheel=g=>{g.preventDefault(),d(),o();let x=g.deltaY*(g.deltaMode===1?20:g.deltaMode===2?innerHeight:1);a(Math.exp(Math.max(-250,Math.min(250,x))*.0016))},n.oncontextmenu=g=>g.preventDefault(),n.onpointerdown=g=>{d(),o(),clearTimeout(h);let{pointerId:x,clientX:m,clientY:_}=g;n.setPointerCapture(x),l.set(x,{x:m,y:_}),c=l.size>1||g.button===1,!c&&g.pointerType!=="mouse"&&(h=setTimeout(()=>{c=!0,i(t(m,_,!0),m,_)},440))};function f(){let[g,x]=l.values();return Math.hypot(g.x-x.x,g.y-x.y)}n.onpointermove=g=>{let{clientX:x,clientY:m}=g,_=l.get(g.pointerId);if(!_){g.pointerType==="mouse"&&(u={x,y:m},s(t(x,m),x,m));return}let v=x-_.x,y=m-_.y;if(!c&&Math.hypot(v,y)<(g.pointerType==="mouse"?5:9))return;c=!0,clearTimeout(h);let M=l.size===2?f():0;_.x=x,_.y=m,l.size===1?(n.style.cursor="grabbing",r(v,y)):M&&f()&&a(M/f())},n.onpointerleave=d,n.onpointercancel=n.onlostpointercapture=g=>{l.delete(g.pointerId)&&(clearTimeout(h),c=!0,n.style.cursor="")},n.onpointerup=g=>{if(clearTimeout(h),!l.delete(g.pointerId)||(n.style.cursor="",c))return;let x=g.clientX,m=g.clientY,_=t(x,m,g.pointerType!=="mouse");g.button===2?i(_,x,m):g.button===0&&e(_[0])};let p=0;return function(x){u&&x-p>.09&&(s(t(u.x,u.y),u.x,u.y),p=x)}}function J1(n,{title:t,hint:e,primary:i,actions:s,menu:r,tip:a,confirmTouch:o}){n.setAttribute("aria-label",e),n.setAttribute("aria-haspopup","true");let l=!1,c,h,u=!1,d=()=>clearTimeout(c),f=p=>{if(d(),l)return;l=!0;let g=n.getBoundingClientRect();r(s(),p.clientX||g.left+g.width/2,p.clientY||g.top+g.height/2,t)};n.onpointerdown=p=>{d(),l=!1,u=p.pointerType!=="mouse",h=p,u&&(c=setTimeout(()=>{n.isConnected&&f(p)},440))},n.onpointerup=n.onpointercancel=d,n.onpointermove=p=>{p.pointerType==="mouse"&&!p.buttons&&a(e,p.clientX,p.clientY),h&&Math.hypot(h.clientX-p.clientX,h.clientY-p.clientY)>9&&d()},n.onpointerleave=()=>{d(),a(null)},n.oncontextmenu=p=>{p.preventDefault(),f(p)},n.onclick=p=>{p.detail||(l=!1),!l&&(a(null),i&&!(o&&u)?i():f(p))}}var Yt="#24161b",Le="#582822",we="#fff7ce",K1=n=>Xc[n]||n==="pearl"?"url(#@"+n+")":n,Jt=(n,t,e=Yt,i=2.5)=>'<path d="'+n+'" fill="'+K1(t)+'" stroke="'+e+'" stroke-width="'+i+'"/>',fn=(n,t)=>Jt(n,t,"none"),St=(n,t,e=1.7)=>Jt(n,"none",t,e),Tr=(n,t,e,i,s,r="none",a=2)=>'<ellipse cx="'+n+'" cy="'+t+'" rx="'+e+'" ry="'+i+'" fill="'+K1(s)+'" stroke="'+r+'" stroke-width="'+a+'"/>',le=(n,t,e,i,s,r)=>Tr(n,t,e,e,i,s,r),He=(n,t)=>'<g transform="'+n+'">'+t+"</g>",ka=(n,t)=>Array.from({length:n},(e,i)=>t(i)).join(""),Da=(n,t,e)=>He("translate("+n+" "+t+") scale("+e+")",fn("M0 -1 .21 -.24 .86 0 .21 .21 0 1 -.2 .21 -.86 0 -.2 -.24Z",we));function Cb(n){let t=ka([0,2,4,6][n],i=>He("translate(0 "+i*-5+")",Jt("M5 43V49C6 58 41 58 41 49V43Z","bronze")+St("M10 48v3m4-2v3m5-2v3m6-2v2","#ffcd59",2)+Tr(23,43,18,6,"brass",Le,1.6)+St("M9 43Q17 36 36 41",we))),e=le(0,1,20,"bronze",Yt,2.6)+le(-1,-1,19,"brass",Le,1.4)+le(-1,-1,14.8,"bronze","#ffe585",1.6)+le(-2,-2,13.6,"brass","#9a501b",1.4)+Jt("M-13 2Q-10 -6 -4 -7L-5 -11Q1 -11 3 -7Q8 -6 9 0L12 -3 11 4 6 7 7 2Q3 -2 1 0L-3 5 -4 1 -9 1 -13 3Z","#ffec91","#a6561e",1.7)+le(-7,-3,1.15,"#864318")+St("M-11 7Q-4 10 3 8","#b46524",1.8)+St("M-18 -4Q-15 -16 -5 -18",we,2.1)+Da(-13,-13,5);return t+He(n?"translate(41 37) rotate(-18) scale(.91)":"translate(32 32) rotate(-16) scale(1.31)",e)}var tg=Jt("M7 36C2 23 15 20 11 11Q17 12 18 18C24 11 23 9 22 3C36 10 35 21 32 24Q40 20 40 16C48 33 39 44 26 45Q14 47 7 36Z","#e7431d")+fn("M10 34Q10 28 15 24L17 28C18 21 29 18 26 10Q35 19 27 30Q34 29 39 24Q39 42 24 44Q12 44 10 34Z","#ff9722")+fn("M16 38Q15 32 24 24Q23 30 27 32L32 29Q33 42 24 44Z","#ffdf44")+fn("M19 40 24 33 27 41 24 44Z",we)+le(37,9,2,"#ffb33b")+le(7,19,1.5,"#fff387"),Rb=He("rotate(40 32 32)",Jt("M27 19 38 19 36 62 32 66 27 63Z","ash")+St("M30 37 30 61","#eda354",2)+ka(4,n=>He("translate(0 "+4*n+")",Jt("M26 40 38 37 38 41 26 44Z",n%2?"bronze":"ash",Yt,1.35)))+Jt("M25 56 38 53 38 58 26 61Z","brass",Le,1.6)+Jt("M20 15 44 15 40 30 36 35 27 35 23 31Z","ash")+He("translate(18 -9) scale(.61 .7)",tg)+Jt("M20 17Q30 21 44 17L43 23Q32 26 21 23Z","bronze",Yt,2)+Jt("M23 26Q31 29 41 26L40 31 24 31Z","brass",Yt,2)+St("M25 20 32 21M27 28 32 29",we)),Ib=St("M19 33C33 10 55 12 54 36",Yt,5)+St("M19 33C33 10 55 12 54 36","#ffdd90",2.4)+He("translate(26 26) rotate(37)",Jt("M-15 -23 -7 -25 -6 -20 7 -20 9 -25 16 -24 15 -14 11 -11 11 11 15 14 16 24 8 24 6 20 -6 20 -7 25 -15 24 -16 14 -11 11 -11 -12 -15 -14Z","ash")+St("M-12 -20V-16L-9 -14 M-12 20V15L-6 10","#ffcb75",2.4)+ka(6,n=>He("translate(0 "+(n*4.4-11)+")",Jt("M-14 -1Q-16 -6 -8 -5L11 -2Q16 -1 13 4L-11 1Z","flax","#834621",1.3)+St("M-11 -3 -3 -2",we,1.4)))+St("M-7 12 5 -12","#9c622e",4)+St("M-7 11 5 -12","#ffe4a4",2.3))+Jt("M51 37H57V46C56 65 31 63 32 46L34 39 43 48 37 48Q42 59 50 49Z","iron",Yt,2.2)+St("M54 41Q56 56 43 57","#eefaf7",1.9)+le(54,35,4.5,"brass",Yt,2)+le(54,35,1.8,Yt),Pb=St("M54 8 49 42",Yt,4)+St("M54 8 49 42","#ffe3a3",1.9)+Jt("M5 54Q19 17 53 5L56 8Q26 24 13 60Z","brass")+St("M20 32Q34 14 53 7",we,1.8)+St("M23 27 28 31M35 16 38 20M45 10 47 13",Le,3.4)+Jt("M4 54 15 36 23 41 13 61 5 59Z","ash")+St("M7 50 15 54M13 39 21 44M11 44 16 47","#ffcb60",2.6)+He("rotate(10 49 44)",St("M49 29V59",Yt,5)+St("M49 29V59","#edbc59",2)+Tr(49,44,7,11,"wine",Yt,2.5)+fn("M42 43Q43 33 49 33Q55 33 56 43Z","flax")+St("M43 45H55",we,2)+le(46,39,2,"white")),Lb=Jt("M30 14C26 19 16 35 5 42Q9 56 38 57L58 47C47 41 42 27 37 15Z","jade")+fn("M12 45 29 40 35 22 45 44 56 46 43 54 28 56Z","#1d515f")+St("M16 33 37 55M24 24 49 49M35 20 50 40M44 30 20 51M38 23 11 43M51 39 34 56","#ffdb8c",2.2)+St("M7 42Q30 60 57 45",Yt,7)+St("M7 42Q30 60 57 45","#de933e",3.6)+[[8,44],[19,51],[33,54],[47,53],[56,47]].map(([n,t])=>le(n,t,4.8,"iron",Yt,2)+le(n-1,t-1.5,1.6,we)).join("")+St("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18",Yt,6)+St("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18","#ffd27a",3)+Jt("M26 13 39 12 40 19 26 21Z","wine",Yt,2)+St("M28 15 36 14","#ff9163"),Q1=He("rotate(36 32 32)",St("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25",Yt,5)+St("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25","#baa64d",2.9)+[[30,42,-60],[34,46,54],[36,35,18],[23,35,-42],[27,29,-4],[41,33,56],[18,30,-76],[32,23,-41],[33,19,40],[45,25,-4]].map(([n,t,e])=>He("translate("+n+" "+t+") rotate("+e+")",Jt("M0 1Q-11 -8 0 -19Q11 -10 0 1Z","pine","#1b3527",1.9)+St("M-1 -5 0 -15","#c9eb8c",1.7))).join("")+[[31,6],[15,18],[44,15]].map(([n,t])=>He("translate("+n+" "+t+")",le(0,0,4,"plum",Yt,1.3)+le(-3,5,4,"plum",Yt,1.3)+le(3,4,3,"#f7aada",Yt,1.1)+le(-1,2,1.7,we))).join("")+Jt("M24 47 39 44 38 51 26 54Z","bronze",Le,1.9)+St("M26 49 35 47",we,1.8));function sd(n){return St(n,Yt,10)+St(n,"#b83c3e",7)+He("translate(-.65 -1)",St(n,"#ff895e",5))+'<g stroke-dasharray="1 4">'+St(n,"#a64031",6)+"</g>"+He("translate(-1 -2)",St(n,"#ffc787",1.6))}var Db=Jt("M11 26H52Q62 45 45 56Q31 62 17 56Q3 46 11 26Z","bronze")+fn("M13 32Q21 56 44 53L40 56Q9 62 10 33Z","#873025")+St("M10 40Q28 47 53 40","#663224",6)+St("M10 40Q28 47 53 40","#ffe598",2.3)+Tr(31,26,24,10,"bronze",Yt,2.5)+Tr(31,24,22,8,Yt,"#ffbf6f",2)+sd("M13 24C18 4 38 8 40 23")+sd("M24 24C39 8 58 21 51 36Q48 41 44 37")+sd("M8 46C-1 18 22 14 28 26");function nl(n,t){let e=t?"bronze":n?"reef":"sea",i=t?"roast":n?"reef":"iron";return He("translate(32 32) rotate(-39)",Jt(n?"M-8 -7 -5 -20 9 -10 18 -11 12 -4 -7 -1M-13 5 -14 14 0 9M5 9 7 17 15 8":"M-9 -6 -8 -15 6 -8M-8 6 -13 12 0 8",e,Yt,2.2)+Jt("M-19 -2 -35 -11 -31 0 -35 11 -19 3Z",e,Yt,2.4)+St("M-31 -6 -23 0 -31 6",n?"#ffca62":"#b2dbe1",1.5)+Jt(n?"M-24 -3C-8 -11 12 -23 28 -8L34 1Q22 18 0 12L-24 3Z":"M-24 -2Q9 -24 34 -1L33 2Q8 19 -24 2Z",i)+fn(n?"M-23 -2Q15 -24 32 -1Q4 -12 -23 2Z":"M-23 -1Q11 -22 33 0Q9 -7 -22 2Z",t?"#a54524":n?"#c23c30":"sea")+fn(n?"M-18 3Q13 10 30 2Q14 20 -18 3":"M-14 3Q13 6 29 3Q13 14 -14 3",t?"#ffd676":"#ffefd0")+(t?St("M-11 -4 -8 5M-3 -7 1 7M6 -8 10 6","#72301f",3.3)+St("M-9 -4 -7 2M-1 -6 2 4M8 -7 11 4","#ffe692",1.5):n?St("M-18 -2Q-4 -6 13 -6M-19 1Q2 -2 12 -1","#ffdf63",2.1)+St("M30 5q-2 10 -12 11M31 5q0 9 -6 12","#f5aa52",1.9):St("M-16 -2Q0 -9 14 -7","#79ecff",2.8)+St("M-12 0 10 -3","#fffde8",2.1)+ka(5,s=>le(-10+s*5,1.9,1.1,"#578189")))+Jt("M13 -8Q9 0 16 8L20 7Q13 2 15 -7",t?"#ffc76d":we,n||t?Le:"#294556",1.3)+Jt("M11 1 -1 9 3 3Z",e,n||t?Le:"#284763",1.5)+le(23,-2,5.3,t?"#ffc15a":we,Yt,1.4)+le(23.5,-2,3.4,"#17202c")+le(22,-3.2,1.3,"white")+St("M29 2 33 1",Yt,1.6)+St("M-5 "+(n?"-10Q6 -15 16 -13":"-8Q5 -12 14 -9"),we,1.6))}var kb=["M24 30C3 22 1 40 12 37","M40 31C59 23 62 41 52 37","M26 33C-3 42 14 60 19 49","M39 33C65 46 49 55 46 48","M30 33C17 55 30 62 31 53","M34 33C35 53 48 60 51 56"].map((n,t)=>St(n,Yt,10)+St(n,t<2?"#b84056":"#e16464",6.4)+He("translate(-.5 -1.3)",St(n,"#ffad81",2))).join("")+Jt("M19 28C8 9 24 1 34 4Q55 10 45 29Q48 41 33 41Q17 42 19 28Z","rose")+fn("M18 25Q15 9 32 7Q19 16 22 26Z","#ffa473")+St("M21 16Q25 9 32 10","#ffdfb6",3)+[23,39].map(n=>le(n,29,5.3,"brass","#662438",2)+Tr(n,29,3.6,1.9,Yt)+le(n-1,28,1,we)).join("")+[[28,14],[33,13],[19,21],[43,19],[16,42],[12,46],[41,46],[26,50],[53,44]].map(([n,t])=>le(n,t,1.6,"#ffc399")).join(""),Ub=le(31,34,22,"pearl",Yt,3)+St("M12 36Q11 21 25 16","#fff6da",2.6)+fn("M17 44Q30 58 48 42Q34 62 17 44","#ffc49b")+Tr(24,25,6,5,"white")+le(18,34,2,we)+Da(48,12,10)+Da(56,22,4),Nb=He("translate(32 32) rotate(42)",Jt("M-3 36V-28L0 -38 3 -28 3 36Z","flax")+ka(3,n=>He("translate(0 "+(n*17-19)+") rotate("+(n%2?-9:6)+")",Jt("M-11 5 -16 0 -13 -7 -4 -9 9 -7 15 -3 13 6 6 10 -6 9Z","wine")+fn("M-14 0 -12 -6 -4 -8 9 -6 13 -2 5 2 -9 3Z","roast")+St("M-10 -4 -5 -5 2 -4",we,1.8)+St("M-7 5 -5 8M1 4 3 8M8 2 10 5","#72232a",2.3)+le(-9,0,2,"#ffbea1",Le,1)+le(-3,0,1.7,"#ffc994",Le,.9)+(n<2?fn("M-6 9 -13 5 0 7 13 3 9 10Z","pine"):"")))),eg=[0,1,2,3].map(Cb);function La(n,t=!1){let e=n==="dagger",i=n==="longSword",s=e?35:i?43:40,r=e?13:2;return He("rotate(43 32 32)",Jt("M28 "+s+"h8v"+(58-s)+"h-8Z","ash")+St("M29 "+(s+5)+"l6 -2 m-6 7 6 -2 m-6 7 6 -2","#ffcd7d",1.6)+le(32,58,4.1,"brass",Yt,2)+Jt("M26 "+s+" L"+(e?23:26)+" "+(r+12)+" 32 "+r+" "+(e?41:38)+" "+(r+12)+" 38 "+s+"Z",t?"iron":"ash")+fn("M27 "+(s-1)+"L"+(e?25:27)+" "+(r+12)+" 32 "+(r+3)+" 31 "+(s-1)+"Z",t?we:"#ffe4a5")+St("M34 "+(r+15)+"l1 "+(s-r-18),t?"#526880":"#71301a",1.35)+He("translate(32 "+s+")",Jt(i?"M-16 4l2-8 14 2 14-2 2 8L0 2Z":"M-12 2v-6l12 2 12-2v6Z","bronze")+le(0,0,3.6,i?"wine":"jade",Yt,1.5)))}var ng=le(32,32,26,"bronze",Yt,3)+le(32,32,21,"ash",Le,2)+St("M22 14v36 M32 11v42 M42 14v36",Le,1.5)+St("M24 15v34 M44 16v32","#f6b96b",1.3)+ka(8,n=>He("rotate("+n*45+" 32 32)",le(32,8,1.45,we,Le,.8)))+le(32,32,11,"bronze",Yt,2)+le(32,32,7,"brass",Le,1.3)+Da(29,28,3),Fb=Jt("M32 56C22 48 4 34 5 21Q6 8 18 8Q27 8 32 17Q37 7 46 8Q60 10 59 23Q58 36 32 56Z","wine",Yt,3)+fn("M10 23Q13 10 21 13L16 17L13 26Z","#ffcd9c")+Da(15,18,4);function $1(n){let t=n?"#f7ce8d":"#ffedc6";return Jt("M32 20Q45 16 49 9C52 2 60 6 58 12Q62 17 55 19L38 26Z","flax",Yt,2.6)+St("M43 18L53 11",we,2.8)+Jt("M6 36Q6 21 24 16L40 15Q53 15 52 31Q50 47 36 55C24 62 5 54 6 43Z",n?"roast":"wine",Yt,3)+Jt("M6 36C5 23 20 14 34 14C46 12 54 17 51 29Q46 45 33 50C19 54 7 48 6 36Z",t,Le,1.8)+Jt("M12 34Q12 24 28 20Q46 15 46 25Q44 37 33 43C23 48 11 43 12 34Z",n?"roast":"wine",Le,1.6)+(n?St("M18 31L23 40M24 25L31 38M32 22L38 33","#68261b",3.5)+St("M15 46Q23 50 30 47",we,1.7):St("M12 34Q17 30 23 34Q32 40 45 26M22 34L26 27","#ffb697",2.1)+St("M16 34Q16 40 25 41","#ff897a",1.9)+St("M21 22Q27 18 36 17",we,2.5))+St("M17 51L18 53M23 53L24 55",Le,1.4)}var Ob={dagger:La("dagger"),shortSword:La("shortSword"),longSword:La("longSword"),shield:ng,pork:$1(!1),chop:$1(!0),tusk:Jt("M13 6L34 13Q32 44 56 49Q36 61 19 43Q6 31 13 6Z","flax",Yt,3)+fn("M16 16Q13 39 38 48Q22 38 23 18Z",we)+fn("M12 11L33 17L31 24L11 18Z","#c08c50")+St("M12 18L31 24M12 13L32 19",Le,1.5)+Jt("M12 8Q13 3 25 7Q37 11 34 15Q32 18 21 14Q11 11 12 8Z","#dda663",Yt,2.4)+He("rotate(18 23 11)",Tr(23,10.7,5,1.45,Le))+St("M26 28Q28 45 46 49","#b58053",1.45),coin:eg[2],torch:Rb,line:Ib,rod:Pb,net:Lb,bait:Db,thyme:Q1,fish:nl(!1,!1),mullet:nl(!0,!1),octopus:kb,pearl:Ub,grilled:nl(!1,!0),roast:nl(!0,!0)+He("translate(25 30) scale(.51)",Q1),skewer:Nb},ig=Object.fromEntries(Object.entries(Xc).map(([n,t])=>[n,'<linearGradient id="@'+n+'" x1=".18" y1="0" x2=".61" y2="1">'+t.map((e,i)=>'<stop offset="'+[0,.31,.72,1][i]+'" stop-color="'+e+'"/>').join("")+"</linearGradient>"]));ig.pearl='<radialGradient id="@pearl" cx=".38" cy=".29" r=".74"><stop stop-color="#fffef3"/><stop offset=".29" stop-color="#ffe5db"/><stop offset=".57" stop-color="#f7a3a2"/><stop offset=".82" stop-color="#a05680"/><stop offset="1" stop-color="#e0a4d8"/></radialGradient>';var Bb=St("M19 24V13Q19 5 32 5T45 13V24",Yt,10)+St("M19 24V13Q19 5 32 5T45 13V24","#ce7e3f",5)+St("M22 8Q27 4 39 7",we,2)+Jt("M7 23Q13 12 51 17L58 48 52 56 12 58 5 52Z","ash",Yt,3)+Jt("M11 25H51L50 53Q36 58 13 54Z","bronze",Le,2)+St("M16 41V51L44 50","#f9ae5a",2)+Jt("M6 18Q25 11 55 17L52 35Q30 46 7 34Z","bronze",Yt,3)+St("M11 20Q25 16 49 19","#ffe299",2.4)+Jt("M26 15H37L36 47 31 52 26 47Z","ash",Le,2)+Jt("M21 29H41V42H21Z","brass",Yt,2.6)+St("M27 35H35",Le,4)+le(13,29,2.2,we)+le(46,29,2.2,we),zb=Jt("M14 8 23 4Q33 16 41 4L51 9 57 24 48 32 50 53 32 60 13 53 16 32 6 23Z","bronze",Yt,3)+Jt("M18 6Q32 20 46 6L44 18 32 26 20 18Z",Yt,Le,2)+Jt("M14 8 21 5Q21 14 32 20Q44 13 43 5L51 9Q48 18 56 25L48 34 32 31 15 34 7 25Q16 20 14 8Z","brass")+fn("M32 21 30 29 10 29 15 33 32 30 47 34 53 28 34 29Z","#924423")+St("M12 25 18 19 25 23M37 22 45 19 48 22",we,2.7)+St("M16 37 32 42 48 37M16 45 32 50 48 45",Le,5)+St("M16 36 32 41 48 36M16 44 32 49 48 44M16 52 32 57 48 52","#ffcf72",2.8),Vb=Jt("M12 9Q19 5 33 9L30 32Q35 37 50 40Q61 44 56 54L48 58 7 56 6 44 12 32Z","ash",Yt,3)+Jt("M7 46Q31 51 57 47L56 54 48 58 7 56Z","bronze")+St("M12 16 32 16M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48",Le,7)+St("M12 15 32 15M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48","#eca052",4)+le(21,36,4,"brass",Le,1.8)+St("M9 50Q31 55 54 51","#ffda89",2),Hb=Jt("M13 6H53Q60 7 59 20H9Q5 8 13 6Z","ash",Yt,3)+Jt("M12 6H53Q44 7 49 33T40 57H11Q20 54 15 29T12 6Z","flax",Yt,3)+Jt("M6 44H37Q35 53 42 57H10Q3 57 6 44Z","bronze",Yt,2.6)+St("M21 16H40M22 23H41M23 30H33","#9b4d2b",3)+Jt("M40 40 35 61 45 57 53 61 52 42Z","wine")+le(46,41,11,"wine",Yt,2.3)+le(46,41,7,"#98282b","#ff9b46",2.4)+Da(46,41,5),Gb=Jt("M5 13 23 5 40 12 57 6 59 51 42 59 24 52 6 59Z","flax",Yt,3)+fn("M7 37 16 27 27 29 39 37 48 31 57 17 58 50 42 58 23 50 7 57Z","jade")+St("M23 7 24 52M40 13 42 57","#66492d",2.6)+St("M8 35 16 26 27 29 38 36 48 30","#fff9ce",2.2)+St("M14 21 22 24 33 18 46 33","#833d27",2.5)+St("M39 28 53 42M39 42 53 28","#8a2422",7)+St("M39 27 53 41M39 41 53 27","#f56037",3),Wb=["wine","jade","brass"].map((n,t)=>He("translate("+(6+t*18)+" 0)",Jt("M0 54V"+(33-t*13)+"h14V54Z",n,Yt,2.8)+St("M3 50V"+(36-t*13)+"h8",we,1.9))).join("")+Jt("M4 53H60L56 59H6Z","bronze",Yt,2),Xb=le(32,32,27,"brass",Yt,3)+le(32,32,22,"jade",Le,2.5)+St("M23 24C23 11 42 11 42 23C42 31 31 30 31 37",Yt,10)+St("M23 23C23 10 42 10 42 22C42 30 31 29 31 36",we,6)+le(31,46,4.6,we,Yt,1.9),qb=He("translate(-1 9) scale(1 .83)",nl(!1,!1))+St("M6 50Q11 45 18 50T30 50T42 50T55 50",Yt,7)+St("M6 49Q11 44 18 49T30 49T42 49T55 49","#70ded7",4),Yb=He("translate(5 1) scale(1.12 1.11)",tg)+St("M10 46 54 56M54 46 10 56",Yt,10)+St("M10 46 54 56M54 46 10 56","#c17939",5)+le(10,55,4,"brass",Le,1.6)+le(54,55,4,"brass",Le,1.6),Zb={...Ob,Attack:La("shortSword",!0),Strength:Jt("M6 34L14 23L24 28L28 36Q35 26 46 33L41 21L31 21L30 11L43 6L51 10L59 39Q52 56 29 56L9 48Z","bronze",Yt,3)+St("M27 36Q30 46 43 40M42 21L49 18M34 11L37 16",Le,2)+fn("M29 37Q39 29 44 36L37 35Z",we),Defense:ng,Vitality:Fb,combat:He("translate(64 0) scale(-1 1)",La("shortSword",!0))+La("longSword",!0),hunt:Jt("M5 33L13 32L22 22L18 11L32 17L42 15L55 23L59 39L43 48L19 46L7 41Z","ash",Yt,3)+Jt("M4 32L16 30L18 41L6 43Z","rose")+le(24,28,3,we,Yt,1.6)+Jt("M20 40L14 36L13 28Q8 42 20 46Z","flax",Yt,1.6)+St("M35 20L46 27M39 18L50 25",Le,2),bag:Bb,gear:zb,sandals:Vb,journalOpen:Hb,places:Gb,skills:Wb,info:Xb,Fishing:qb,Cooking:Yb},jb=0;function F0(n,t){let e=n==="coin"&&t!=null?eg[T0(t)]:Zb[n];if(typeof e!="string")throw Error("Missing icon "+n);let i=new Set(Array.from(e.matchAll(/#@(\w+)/g),r=>r[1]));return('<svg aria-hidden="true" viewBox="0 0 64 64"><defs>'+Array.from(i,r=>ig[r]).join("")+'</defs><g stroke="none" stroke-linecap="round" stroke-linejoin="round">'+e+"</g></svg>").replaceAll("@","obol"+ ++jb+"-")}var ri=n=>document.getElementById(n);function je(n,t,e,i){let s=document.createElement(t);return s.className=e,i&&(s.textContent=i),n.append(s),s}function O0(n,t,e,i=""){let s=je(n,"button",i,t);return s.onclick=e,s}function Pi(n,t,e){let i=je(n,"span","mini");i.innerHTML=F0(t,e)}function sg({sound:n,fight:t,account:e,world:i,player:s,travel:r,choose:a,say:o,away:l,clear:c,journal:h,menu:u,tip:d}){let f=e.life,p=ri("ledger"),g=ri("pages"),x=ri("exchange"),m=ri("stock"),_=ri("receipt"),v=H1(f),y=null,M=null,b=null,w=Array.from(ri("tabs").children),A={info:ri("help"),journalOpen:ri("journal"),gear:ri("equipment")},T=window.matchMedia("(max-width: 720px), (max-height: 500px)"),S=[];for(let ft of f.ground){let ct=i.nav.nearest(ft.point)??[0,.29];ft.point=S.some(({point:[P,C]})=>Math.hypot(P-ct[0],C-ct[1])<.14)?Yc(i.nav,ct,S):ct,S.push(ft)}i.sites.sync(f);function E(){return M?(c(),x.hidden=!0,M=null,y==="bag"&&Qt(),d(null),!0):!1}function R(ft){c(),T.matches&&ft!=="bag"&&E(),y=ft,b=null,p.hidden=!y,p.dataset.tab=ft||"";for(let ct of w)ct.setAttribute("aria-expanded",ct.id===y);for(let[ct,P]of Object.entries(A))P.hidden=ct!==y;g.hidden=!!A[y],p.scrollTop=0,Qt()}function F(){return y?b!==null?(b=null,Qt(),!0):(R(null),!0):!1}for(let ft of w)ft.innerHTML=F0(ft.id),ft.title=ft.getAttribute("aria-label"),ft.setAttribute("aria-controls","ledger"),ft.onclick=()=>R(y===ft.id?null:ft.id);function D(ft){M=ft,R("bag"),x.hidden=!1,_.textContent="",m.scrollTop=0,gt()}ri("putAway").onclick=E;function k(ft){if(ft.type==="eat"&&!t.canEat){o("Finish chewing first.");return}let ct=vr(f,ft);if(ft.type==="eat"&&!ct.error&&t.eat(),!ct.error){let C=v.invalid();C&&(N(),o(C)),e.save(),i.sites.sync(f)}let P=!!ft.shop;return ct.error&&P?_.textContent=ct.error:(_.textContent="",(ct.error||ct.text)&&o(ct.error||ct.text,null,P?"Trade":"Game")),$t(),ct}function N(){return v.job?(v.cancel(),y==="skills"&&Qt(),!0):!1}function Z(ft,ct,P=!1){let{error:C}=v.start({spot:ft,dish:ct,once:P},r.snapshot.at/Bs);if(C){ct?_.textContent=C:o(C);return}E(),y==="skills"&&Qt()}function O({id:ft,verb:ct}){ct==="fish"&&Z(ft),ct==="trade"&&D(ft),ct==="cook"&&D("hearth"),ct==="pickup"&&k({type:"pickup",index:i.targets.get(ft).index})}function it(ft){if(ft.error)o(ft.error);else{e.save();let ct=ft.caught||ft.cooked,P=ft.quantity??1,C=ze[ct],V=C.name.toLowerCase(),K=ft.caught?"catch":"cook",ht=et=>{let Bt=/^[aeiou]/.test(V)?"an":"a",At=et===1?Bt+" "+V:et+" "+(C.plural||V+"s");return"You "+K+" "+At+"."};o(ht(P),null,"Game",{key:ct,quantity:P,summary:ht}),ft.pearl&&o("You find a rose pearl."),ft.up&&o(ft.skill+" is now level "+ft.level+"."),ft.reason&&o(ft.reason)}Qt()}let lt;function rt(ft){for(let C of v.advance(r.snapshot.at/Bs))it(C);let ct=v.job,P=v.progress(r.view.at/Bs);if(ct&&ct.start!==lt&&P>=(ct.spot?.355:.1))if(lt=ct.start,ct.spot){let[C,V]=tn[ct.spot].point;n.play(ct.tool==="net"?"net":"float",{x:C,y:-.6,z:V})}else n.play("grill",i.targets.get("hearth").root.position);i.sites.update(ft,f,s(),ct,P)}function _t(ft,ct){if(l()){o("Return to the dock first.");return}a({id:ft,verb:ct}),T.matches&&R(null)}function Mt(ft,ct,P,C,V,K=!1){J1(ft,{title:ct,hint:P,actions:C,primary:V,confirmTouch:K,menu:u,tip:d})}function Y(ft,ct){T.matches&&R(null),o(ft,ct)}function j(ft){let ct=ze[ft];return{label:"Examine",run:()=>{let P=ct.about+(ct.food?" Heals "+ct.food+". +25% Fishing XP for "+ct.food+" catches.":"");M?_.textContent=P:Y(P,ct.name)}}}function z(ft){return Object.entries(tn).filter(([,ct])=>!ft||ct.gear.includes(ft)).map(([ct,P])=>({label:"Fish",name:P.name,run:()=>_t(ct,"fish")}))}function B(){let ft=je(g,"div","pack");function ct(P,C){b=null,k({type:"move",index:P,to:C})}f.bag.forEach((P,C)=>{let V=je(ft,"button","slot");if(V.setAttribute("aria-pressed",b===C),V.ondragover=Rt=>Rt.preventDefault(),V.ondrop=Rt=>{Rt.preventDefault();let Pt=Rt.dataTransfer.getData("application/x-obol");Pt!==""&&f.bag[+Pt]&&ct(+Pt,C)},P&&(Pi(V,P.id,P.qty),P.qty>1&&je(V,"b","",P.qty)),b!==null){V.onclick=()=>ct(b,C),V.setAttribute("aria-label","Move to slot "+(C+1));return}if(!P){V.setAttribute("aria-label","Empty slot "+(C+1));return}let{id:K,qty:ht}=P,et=ze[K];V.draggable=!0,V.ondragstart=Rt=>{d(null),Rt.dataTransfer.setData("application/x-obol",String(C))};let Bt=Rt=>()=>{f.bag[C]?.id===K&&k({type:Rt,index:C,point:Rt==="drop"?Yc(i.nav,r.view.point,f.ground):void 0})},At=wa[M],Vt=At?.buys[K]!=null,Xt=!l()&&et.food,wt=!l()&&Object.values(yr).some(Rt=>Object.hasOwn(Rt.cost,K))&&K!=="thyme",Nt=()=>{let Rt=[];return At?[...Vt?bt(K,!0):[],j(K)]:(et.slot&&Rt.push({label:"Equip",run:Bt("equip")}),l()||(Xt&&Rt.push({label:"Eat",run:Bt("eat")}),Rt.push(...z(K)),wt&&Rt.push({label:"Go to grill",run:()=>_t("hearth","cook")})),Rt.push({label:"Move",run:()=>{b=C,Qt()}}),l()||Rt.push({label:"Drop",run:Bt("drop")}),Rt.push(j(K)),Rt)},te=et.name+(ht>1?" \xD7 "+ht:"");if(At){let Rt=te+" \xB7 "+(Vt?bt(K,!0)[0].name:"Not traded here");Mt(V,te,Rt,Nt,()=>{let Pt=V.getBoundingClientRect();d(Rt,Pt.left,Pt.top)})}else{let Rt=et.slot||Xt||wt?Nt()[0]:null;Mt(V,te,Rt?Rt.label+" \xB7 "+te:te,Nt,Rt?.run)}})}function nt(){let ft=ri("worn");ft.replaceChildren();let ct=e.look||wr;for(let[C,V]of[["outfit","gear"],["shoes","sandals"]]){let K=je(ft,"div","trip");Pi(K,V),je(K,"span","label",gi[C][ct[C]??wr[C]])}let P=je(ft,"div","tools");for(let C of Object.values(f.equipment)){if(!C)continue;let{id:V}=C,K=ze[V].name,ht=je(P,"button","slot");Pi(ht,V);let et=()=>k({type:"unequip",id:V});Mt(ht,K,"Remove \xB7 "+K,()=>[{label:"Remove",run:et},j(V)],et)}for(let C of["line","rod","net"]){if(!di(f,C))continue;let V=je(P,"button","slot");Pi(V,C);let K=ze[C].name;Mt(V,K,K,()=>[...l()?[]:z(C),j(C)])}}function mt(){l()||(a({verb:"walk",point:Zm}),T.matches&&R(null))}function at(){let ft=O0(g,"",mt,"trip trail");ft.disabled=l(),Pi(ft,"hunt"),je(ft,"span","label","Boar pasture")}function kt(){let ft=si(f),ct=M0(f),P=je(g,"div","armName");Pi(P,f.equipment.weapon?.id??"Strength"),je(P,"h2","",ft.name);let C=(ct.ticks*.6).toFixed(1)+"s \xB7 Max hit "+ct.max+" \xB7 Guard "+ct.guard;Mt(P,ft.name,C,()=>[{label:"Check stats",run:()=>Y(C,ft.name)}]);let V=je(g,"div","pulse");Pi(V,"Vitality"),je(V,"span","",f.hp+" / "+Yn(f)).style.setProperty("--health",f.hp*100/Yn(f)+"%");let ht=je(g,"div","stances");for(let[et,Bt]of Object.entries(xr)){let At=et===f.style,Vt=O0(ht,"",()=>k({type:"stance",id:et}),"stance");Vt.setAttribute("aria-pressed",At),Pi(Vt,et),je(Vt,"span","",Bt.name);let Xt="Trains "+et+" and Vitality \xB7 +"+Bt.bonus+" "+et;Mt(Vt,Bt.name,Bt.name+" \xB7 "+Xt,()=>[{label:"Select",name:Bt.name,run:()=>k({type:"stance",id:et})},{label:"Check style",run:()=>Y(Xt,Bt.name)}],()=>k({type:"stance",id:et}))}f.issued?at():O0(g,"Claim practice set",()=>k({type:"kit"}),"goldButton")}function Ut(){let ft=je(g,"div","levels");for(let ct of b0){let P=f.xp[ct],C=_r(P),V=je(ft,"button","level");Pi(V,ct),je(V,"span","",String(C));let K=ct+" \xB7 "+C,ht=K+" \xB7 "+P+" / "+Hm(C+1)+" XP";Mt(V,K,ht,()=>{let et=[];return l()||(v.job&&(v.job.spot?"Fishing":"Cooking")===ct&&et.push({label:It(),run:N}),ct==="Fishing"&&et.push(...z()),ct==="Cooking"&&et.push({label:"Go to grill",run:()=>_t("hearth","cook")})),et.push({label:"Check XP",run:()=>Y(ht+(ct==="Fishing"&&f.fed?" \xB7 +25% for "+f.fed+" catches":""))}),et})}}function I(){function ft(ct,P,C,V){let K=O0(g,"",()=>_t(ct,P),"trip");K.disabled=l(),K.dataset.place=ct,Pi(K,V),je(K,"span","label",C)}at(),f.shrine&&ft("arch","inspect","Bell arch","places"),ft("hearth","cook","Quayside grill","grilled");for(let[ct,P]of Object.entries(tn))ft(ct,"fish",P.name,P.catch);for(let[ct,P]of Object.entries(wa))ft(ct,"trade",P.name,{fish:"rod",fruit:"thyme",counter:"skewer"}[ct]);f.ground.forEach((ct,P)=>ft("drop"+P,"pickup",ze[ct.id].name+" \xD7 "+ct.qty,ct.id))}function bt(ft,ct){let P=M,C=Nf(f,P,ft,ct),V=ct?di(f,ft):ze[ft].stack?5:1;return(V>1?[1,V]:[1]).map(K=>{let ht=K*C;return{label:(ct?"Sell ":"Buy ")+(ct&&K>1?"all":K),name:ht?ht+" obol"+(ht===1?"":"s"):"Free",run:()=>{P===M&&k({type:ct?"sell":"buy",shop:P,id:ft,qty:K})}}})}function xt(){let ft=wa[M],ct=je(m,"div","wares");for(let P of Object.keys(ft.stock)){let C=je(ct,"button","slot");Pi(C,P);let V=ze[P].name,K=bt(P,!1)[0],ht="Buy "+V+" \xB7 "+K.name;Mt(C,V,ht,()=>[...bt(P,!1),j(P)],K.run,!0)}}function dt(){let ft=je(m,"div","wares");for(let[ct,P]of Object.entries(yr)){let C=ze[ct].name,V=ho(f,null,ct),K=je(ft,"button","slot");V&&K.classList.add("unavailable"),Pi(K,ct);let ht=()=>Z(null,ct,!0),et="Cook "+C+(V?" \xB7 "+V:"");Mt(K,C,et,()=>[{label:"Cook one",run:ht},{label:"Cook all",run:()=>Z(null,ct)},{label:"Recipe",run:()=>{_.textContent="Level "+P.level+" \xB7 "+Object.keys(P.cost).map(Bt=>ze[Bt].name).join(" + ")}},j(ct)],ht,!0)}}function gt(){if(!M)return;let ft=m.scrollTop;m.replaceChildren(),ri("ledgerTitle").textContent=M==="hearth"?"Quayside grill":wa[M].name,ri("pocket").hidden=M==="hearth",ri("pocket").innerHTML=F0("coin",di(f,"coin"))+di(f,"coin"),M==="hearth"?dt():xt(),m.scrollTop=ft}function Qt(){if(!y)return;d(null);let ft=p.scrollTop;b!==null&&!f.bag[b]&&(b=null),g.replaceChildren(),y==="bag"&&B(),y==="gear"&&nt(),y==="combat"&&kt(),y==="skills"&&Ut(),y==="places"&&I(),y==="journalOpen"&&h(l()),p.scrollTop=ft}function It(){return v.job?v.job.spot?"Stop fishing":"Stop cooking":null}function $t(){Qt(),gt()}return R(T.matches?null:"bag"),{update:rt,stop:N,arrive:O,close:E,collapse:F,refresh:$t,combatRefresh(ft){if((y==="skills"||ft&&y==="places")&&Qt(),y==="combat"){let ct=g.querySelector(".pulse>span:last-child");ct.textContent=f.hp+" / "+Yn(f),ct.style.setProperty("--health",f.hp*100/Yn(f)+"%")}},get fishing(){return!!v.job?.spot},get working(){return It()}}}var On="#68412b",Vs="#e4ac51",Ar="#ffe3b7",B0="#275f62",Jb="#ad4932";var on=Ue(422),xi=n=>n[Math.floor(on()*n.length)];function V0(n){let t=new Map;return{leaf(e,i,s,r,a,o,l,c){t.has(c)||t.set(c,[]);let h=[e,i,s],u=[e+a*q(r),i+l,s+a*U(r)],d=[e+.45*a*q(r),i+l*.48+o*.48,s+.45*a*U(r)];for(let f of[-1,1]){let p=[d[0]-f*o*U(r),d[1]-o*.65,d[2]+f*o*q(r)];t.get(c).push(h,d,p,d,u,p)}},finish(){for(let[e,i]of t)Kt(n,e,i)}}}function z0(n,t,e,i,s=1){let r=V0(n);for(let a=0;a<15;a++){let o=a*2.4,l=(.16+on()*.46)*s,c=(.17+on()*.44)*s,h=t+c*U(o),u=i+c*q(o);ut(n,"#585c20",[t,e-.1*s,i],[h,e+l,u],s*.021,s*.009,4);for(let d=0;d<9;d++){let f=.32+on()*.7;r.leaf(t+f*(h-t),e+f*l,i+f*(u-i),o+d*2.4,.24*s,.072*s,s*(on()-.34)*.29,xi(["#788035","#99a349","#405a29"]))}for(let d=0;d<4;d++){let f=d*1.57+o,p=xi(["#b62c54","#e34667","#ef6984","#c93979"]);for(let g=0;g<3;g++)r.leaf(h+U(f)*s*.1,e+l,u+q(f)*s*.1,g*2.094+f,.117*s,.062*s,.1*s,p)}}r.finish()}function H0(n,t,e,i,s=.65){let r=H(n,t,0,e);r.scale.setScalar(i);let a=V0(r),o="#715038";en(r,o,[[0,.36,.31],[.3,.22,.21,.055],[1.07,.168,.19,.24,.09],[1.7,.19,.15,-.03,.04],[2.48,.1,.09,.12,.1]],8);for(let l=0;l<7;l++){let c=l*2.4,h=U(c),u=q(c),d=1+on()*.49;Te(r,l%2?o:"#886043",[[s*h,.01,s*u],[.19*h,.24,.18*u],[.24+.129*h,1.1,.075+.14*u],[.11*h,1.57,.09*u]],.09,.046,5);let f=[d*h,2.3+on()*.71,d*u];Te(r,o,[[0,1.58,.04],[h*.52,1.87,u*.54],[h*1.03,2.02+on()*.14,u*.96],f],.145,.055,6);for(let p=0;p<4;p++){let g=c+1.75*p,x=p?.48:0,m=f[0]+x*U(g),_=f[2]+x*q(g),v=f[1]+on()*.45;$(r,xi(["#576636","#66743b","#788443"]),m,v,_,.64,.43,.58).rotation.set(g,.4*p,c*.17),$(r,xi(["#8b984d","#98a454","#b0af65"]),m-.1,v+.275,_,.59,.347,.56).rotation.y=g;for(let M=0;M<35;M++){let b=M*2.4+g,w=on()*1.9-1,A=Math.sqrt(1-w*w),T=m+.42*A*q(b),S=v+.11+w*.4,E=_+.42*A*U(b);a.leaf(T,S,E,b,.21+on()*.22,.076,(w-.16)*.32,w>0?xi(["#a2ad64","#b7bb71","#859452"]):xi(["#68773c","#819047","#485d37"]))}}}for(let l=0;l<4;l++){let c=.61*q(l*1.57),h=3.22+on()*.33,u=.61*U(l*1.57);$(r,"#91a053",c,h,u,.8,.56,.71);for(let d=0;d<62;d++){let f=d*2.4,p=Math.sqrt(on());a.leaf(c+.63*p*q(f),h+.44*Math.sqrt(1-p*p),u+.55*p*U(f),f,.27,.091,.18-.21*p,xi(["#869447","#aec16b","#abb763"]))}}a.finish()}function G0(n,t){en(n,"#5a3928",[[-.18,.17],[.04,.15],[.32,.106],[1.33,.068]],9);let e=V0(n);for(let r=0;r<6;r++){let a=r*Lt/6;ut(n,r%2?"#644129":On,[.21*q(a),.01,.21*U(a)],[.064*q(a),.47,.064*U(a)],.048,.027)}let i=r=>.48*Math.sqrt(Math.min(1,r*6+.04))*(1-.971*r*r),s=r=>.52+(t-.52)*r;en(n,"#324d32",Array.from({length:13},(r,a)=>[s(a/12),.85*i(a/12)]),9);for(let r=0;r<23;r++){let a=r*2.4,o=.48+.083*q(5*a),l=q(a),c=U(a),h=["#4e6635","#566e38","#395632"][r%3],u=H(n,0,o,0,pt/2-a);en(u,h,[[0,.036,.046,0,.078],[.205,.093,.106,0,.229],[.432,.105,.1,0,.342],[.66+.09*l,.009,.012,0,.47]],5),e.leaf(.19*l,o+.142,.19*c,a,.32,.116,.51+.08*c,h)}for(let r=0;r<10;r++)for(let a=0;a<18;a++){let o=a*2.4+r,l=(r+.38+.32*q(o*4))/10,c=i(l),h=q(o),u=U(o),d=s(l),f=xi(r<3?["#425d32","#4d683a","#354e31"]:["#698348","#536e3a","#405b32"]),p=(t-.52)*Math.min(.154+.03*U(o*3),(1-l)*(.64+.23*U(o*5)));if(a%3===0){let g=c*.78,x=.39*c,m=H(n,g*h,d,g*u,pt/2-o);en(m,f,[[0,.042],[p*.38,x,x,0,0,c*.11],[p,.02,.025,0,0,c*.11]],5)}e.leaf(c*.78*h,d,c*.78*u,o,c*(.32+.16*U(o*8)),.29*c,p*.79,f)}e.finish()}function rg(n,t,e,i,s,r){let a=xi([B0,"#406866","#82412c","#4b6c75"]);for(let l=0;l<4;l++){let c=l%2?i:t,h=H(n,0,0,0,l*pt/2),u=H(h,0,0,(l%2?t:i)/2),d=Math.max(1,Math.floor(c/2.8));for(let f=0;f<d;f++){let p=l?(f+.5)*c/d-c/2:t*.225;if(!l&&(f||s%4===0||t<4.7))continue;let g=H(u,p,e>4.8?3.55:2.32,.015);(s+f*2+l)%3!==1&&r.windowAt(g),G(g,"#392923",0,0,0,1.03,1.22,.07);for(let x of[-1,1]){G(g,Ar,x*.555,0,.024,.098,1.3,.159),G(g,On,x*.22,0,.049,.051,1.21,.05);let m=H(g,x*.59,0,.123,x*(-.19-on()*.49));for(let _=0;_<4;_++)G(m,a,x*(.063+_*.115),0,0,.108,1.15,.07);for(let _ of[-1,1])G(m,On,x*.244,.388*_,.04,.475,.065,.056)}G(g,"#c9a57c",0,.635,.08,1.32,.11,.27),G(g,Ar,0,-.63,.091,1.36,.131,.36),(s+f+l)%3===0&&(G(g,Jb,0,-.444,.195,.93,.278,.25),z0(g,0,-.315,.202,.52))}if(l%2===0){for(let f=-t/2+.2;f<t/2;f+=.58)G(u,On,f,e-.195,.145,.128,.175,.41);G(u,On,0,e-.088,.095,t+.23,.113,.258)}for(let f=0;f<c*1.9;f++){let p=(on()-.5)*(c-.5),g=.38+on()*.53;G(u,xi(["#a75037","#bb6744","#be7551"]),p,g,.025,.09+on()*.27,.043+on()*.117,.005+f*42e-5)}}let o=H(n,-Math.min(.195*t,t/2-1.36),0,i/2);for(let l of[-1,1]){for(let c of[.83,2.46]){G(o,"#493932",.602*l,c,.171,.544,.069,.03);for(let h of[.43,.79])$(o,Vs,h*l,c,.193,.034)}tt(o,"#4e3120",l*.196,1.552,.162,.128,.028,.128,12).rotation.x=pt/2;for(let c=0;c<9;c++){let h=u=>[l*.196+.082*U(u*Lt/9),1.47+.101*q(u*Lt/9),.241];ut(o,Vs,h(c),h(c+1),.016,.016,4)}}if(G(o,a,0,3.08,.36,2.12,.113,.042),G(o,Vs,0,3.08,.397,.173,.173,.04).rotation.z=pt/4,s%3===1){let l=H(n,t*.41,0,i*.5+.27);Te(l,On,[[0,0,0],[-.17,1.6,0],[0,2.8,0],[-.48,e-.36,0],[-2.35,e-.42,0]],.056,.018,5);for(let c=0;c<7;c++)z0(l,-.41*c,e-.75-.42*U(c*.8),0,.61)}}function og(n,t){let e=H(n);for(let i=-5;i<=5;i++){let s=i*.311,r=i%2?t:"#ffe3b8",a=[],o=(c,h)=>[s+c*.1555,2.74-Math.abs(h)*.082-.084*U(Math.abs(h)*pt/5),h*.2],l=(c,h,u,d)=>a.push(c,h,u,c,u,d);for(let c=-5;c<5;c++)l(o(-1,c),o(1,c),o(1,c+1),o(-1,c+1));for(let c=0;c<6;c++){let h=d=>[s+.1555*(d/3-1),2.123-.109*U(d*pt/6),1.016],u=d=>[s+.1555*(d/3-1),2.33,1];l(u(c),u(c+1),h(c+1),h(c)),ut(e,"#efb767",h(c),h(c+1),.009,.009,4)}Kt(e,r,a)}ls(e,2.33,1.25),ut(n,On,[-1.68,2.672,0],[1.68,2.672,0],.046);for(let i of[-1,1]){let s=i*1.43;G(n,On,s,2.218,0,.089,.088,1.92),tt(n,On,s,2.45,0,.044,.444),G(n,On,0,2.216,.658*i,3.14,.094,.09),ut(n,On,[-1.688,2.279,i*.94],[1.688,2.279,i*.94],.04);for(let r of[-1,1]){let a=r*.658;tt(n,On,s,1.1,a,.053,2.2),ut(n,On,[s,1.845,a],[i*1.058,2.198,a],.038),Te(n,On,[[s,2.652,0],[s,2.356,r*.6],[s,2.278,r*.936]],.035);for(let o=0;o<3;o++)tt(n,"#d6a367",s,2.085+o*.032,a,.062,.028,.062,9);$(n,Vs,s,2.218,a+r*.046,.027)}}}function Er(n,t,e,i=1){let s=H(n,t,0,e);s.scale.setScalar(i);let r=(o,l,c)=>[l*U(o),c,l*q(o)];for(let o=0;o<14;o++){let l=o*Lt/14,c=l+.438,h=(u,d,f,p)=>[r(l,u,d),r(c,u,d),r(c,f,p),r(c,f,p),r(l,f,p),r(l,u,d)];Kt(s,xi(["#97572c","#b37239","#c8884e"]),[...h(.365,0,.43,.52),...h(.43,.52,.365,1.04)])}tt(s,On,0,.52,0,.354,1.024,.354,14),tt(s,"#562f1e",0,1.026,0,.348,.02,.348,14);let a=o=>Math.sqrt(Math.max(0,.335**2-o*o));for(let o=-3;o<=3;o++){let l=[];for(let c=0;c<5;c++){let h=o*.095-.045+c*.018,u=h+.018,d=[-a(h),1.043,h],f=[a(h),1.043,h],p=[-a(u),1.043,u],g=[a(u),1.043,u];l.push(d,p,f,p,g,f)}Kt(s,["#be8046","#b57b44","#ac6b37"][(o+3)%3],l)}tt(s,"#764329",.06,1.05,0,.046,.018,.044,10),tt(s,"#c28b51",.06,1.061,0,.034,.008,.034,9);for(let o=0;o<7;o++){let l=H(s,0,0,0,(o+.25)*Lt/7);for(let c of[.31,.77])G(l,"#a07c55",0,c,.414,.037,.034,.018)}for(let o of[.093,.31,.77,.967])tt(s,"#484345",0,o,0,.384+.124*Math.min(o,1.04-o),.065,void 0,14);for(let o=0;o<14;o++){let l=o*Lt/14,c=l+.438,h=r(l,.365,1.04),u=r(c,.365,1.04),d=r(l,.337,1.047),f=r(c,.337,1.047);Kt(s,"#d89855",[h,u,d,d,u,f])}}function Hs(n,t,e,i,s){let r=H(n,t,e,i,(t+e+i)*3.7);cg(r,l=>{let c=l*Lt,h=s*(.458+.206*l+.038*U(2*c)+.026*q(3*c)+2.43*Math.max(0,l-2.88)**2);return[U(c)*h*1.036,.002*U(c*3),q(c)*h*.94]},3.19,148,.092*s)}function ag(n){cg(n,e=>[U(e*Lt)*.17,.043*e,q(e*Lt)*.17],3.68,111,.021),Te(n,"#b8834b",[[0,0,.17],[.039,.02,.185],[.083,.13,.16],[.089,.17,.135]],.018)}function cg(n,t,e,i,s){let r=[[],[],[]],a;for(let o=0;o<=i;o++){let l=e*o/i,[c,h,u]=t(l),d=t(l-.001),f=t(l+.001),p=Math.atan2(d[2]-f[2],f[0]-d[0]),g=Array.from({length:9},(x,m)=>{let _=m*Lt/9+o*.34,v=s*(m%3===0?.78:1.05);return[c+v*q(_)*U(p),h+v*U(_),u+v*q(_)*q(p)]});for(let x=0;x<9;x++){let m=(x+1)%9;a&&r[x%3].push(a[x],g[x],g[m],a[x],g[m],a[m]),(o===0||o===i)&&r[0].push([c,h,u],g[x],g[m])}a=g}r.forEach((o,l)=>Kt(n,["#b57f45","#e4b879","#cf9859"][l],o))}function Cr(n,t,e,i=3.31){let s=H(n,t,0,e);for(let[r,a,o,l]of[[.12,.419,.24,"#d6ad7c"],[.29,.363,.104,Ar],[.393,.315,.12,B0],[i-.31,.299,.144,B0],[i-.18,.371,.096,Ar],[i-.067,.424,.127,"#d2a46c"]])G(s,l,0,r,0,a*2,o,a*2);tt(s,"#d7bc93",0,i/2,0,.273,i-.544,.231,14);for(let r=0;r<12;r++){let a=r*Lt/12;ut(s,Ar,[.264*U(a),.45,.264*q(a)],[.233*U(a),i-.39,.233*q(a)],.037,.031,5)}for(let r of[.49,i-.456])tt(s,Vs,0,r,0,.313,.043)}function lg(n,t){let e=H(n,0,0,0,-t*.36);tt(e,"#ad8d65",0,.15,0,.265,.3,.205,8),tt(e,On,0,1.745,0,.052,3.46,.044,8),$(e,Vs,0,3.527,0,.093,.158,.093),ut(e,Vs,[-.077*t,3.29,0],[1.08*t,3.29,0],.039);let i=H(e),s=(r,a)=>[t*(.119+.111*r),3.29-a,(.014+.029*Math.min(a*3,1))*q(r*pt/2)+.045*a];for(let r=0;r<8;r++){let a=h=>1.61-Math.abs(4-h)*.082,o=h=>[0,.065,.096,.245,.395,.52,.64,.76,.88,1,1.17,a(h)-.092,a(h)-.058,a(h)],l=o(r),c=o(r+1);for(let h=1;h<l.length;h++){let u=s(r,l[h-1]),d=s(r+1,c[h-1]),f=s(r,l[h]),p=s(r+1,c[h]),g=r%2?"#235985":"#21547f",x=(v,y)=>Math.abs(v-4)+Math.abs(y-7)<=2||Math.abs(v-4)>2.7&&Math.abs(y-7)<.7,m=(v,y)=>h===2||h===12||x(v,y)?"#efbe61":g,_=r<4==h<=7;Kt(i,m(r+.33,h-(_?.67:.33)),_?[u,d,f]:[u,p,f]),Kt(i,m(r+.67,h-(_?.33:.67)),_?[f,d,p]:[u,d,p])}ut(i,Vs,s(r,a(r)),s(r+1,a(r+1)),.013,.013,5),r%2===0&&ut(e,"#154269",s(r,0),s(r+1,0),.048,.048,8)}ls(i,3.29,.82)}function hg(n,t,e){let i=V0(n);for(let s=0;s<110;s++){let r=on()*Lt,a=Math.sqrt(on()),o=t*a*U(r),l=e*a*q(r);if(s%3===0)$(n,xi(["#b29b77","#ccb994","#bda983"]),o,.032,l,.096,.082,.15);else for(let c=0;c<8;c++)i.leaf(o,0,l,c*2.4,.087+on()*.18,.046,.128+on()*.25,xi(["#9da043","#997f2c","#c6b448","#758031"]))}i.finish()}function ug(n){for(let t of[-3.33,-1.995,-.663,.663,1.995,3.33])Cr(n,t,0,4.07);G(n,B0,0,4.19,0,7.97,.239,.88);for(let t=-11;t<=11;t++)G(n,Ar,.34*t,4.19,.464,.089,.248,.12);G(n,Ar,0,4.426,0,8.24,.23,.99);for(let t of[-1,1]){Kt(n,"#b6593c",[[-4,4.53,.39*t],[4,4.53,.39*t],[0,5.76,.39*t]]);for(let e of[-1,1])ut(n,Ar,[0,5.78,t*.425],[4.14*e,4.487,t*.425],.138,.133,8)}for(let t=-2;t<=2;t++)$(n,Vs,t*.85,4.882,.404,.214,t===0?.286:.163,.065,!0)}var Ua=class n extends ge{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new pn;let i=this,s=e.color!==void 0?new Gt(e.color):new Gt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||n.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new ti,u=new W,d=new W,f=new W,p=new me,g=new W(0,0,-1),x=new _e,m=new W,_=new W,v=new _e,y=new me,M=this.camera,b=new Ti(r,a,{samples:c,type:gr}),w=new vn({name:l.name!==void 0?l.name:"unspecified",uniforms:p0.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=b.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=y,this.material=w,this.onBeforeRender=function(A,T,S){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(S.matrixWorld),p.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(d,f),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(d),p.extractRotation(S.matrixWorld),g.set(0,0,-1),g.applyMatrix4(p),g.add(f),_.subVectors(d,g),_.reflect(u).negate(),_.add(d),M.position.copy(m),M.up.set(0,1,0),M.up.applyMatrix4(p),M.up.reflect(u),M.lookAt(_),M.far=S.far,M.updateMatrixWorld(),M.projectionMatrix.copy(S.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(M.projectionMatrix),y.multiply(M.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(M.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=M.projectionMatrix;v.x=(Math.sign(x.x)+R.elements[8])/R.elements[0],v.y=(Math.sign(x.y)+R.elements[9])/R.elements[5],v.z=-1,v.w=(1+R.elements[10])/R.elements[14],x.multiplyScalar(2/x.dot(v)),R.elements[2]=x.x,R.elements[6]=x.y,R.elements[10]=x.z+1-o,R.elements[14]=x.w,i.visible=!1;let F=A.getRenderTarget(),D=A.xr.enabled,k=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(b),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(T,M),A.xr.enabled=D,A.shadowMap.autoUpdate=k,A.setRenderTarget(F);let N=S.viewport;N!==void 0&&A.state.viewport(N),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),i.material.dispose()}}};Ua.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var vo=-.68;function ol(n,t,e){return vo+.056*U(1.45*n+.66*t-e*1.6)+.034*U(2.5*t-.75*n-e*1.95)+.016*q(4.1*n+2.9*t+e*2.3)}var rd=13.5,od=-4.35,dg={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},clock:{value:0},reflection:{value:1},night:{value:0},stream:{value:0},wake:{value:new _e}},vertexShader:`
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
    float i=floor((p.y+${-od})/${rd}+.5);
    vec2 rock=vec2(75.+1.34*sin(i*4.+.3),i*${rd}-${-od});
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
 }`};function Qb(){let n=new ln(2,2,168,168),t=n.attributes.position,e=i=>24*i+52*i**7;for(let i=0;i<t.count;i++)t.setXY(i,Math.min(11.42,e(t.getX(i))),1.7*e(t.getY(i)));return n}function pg(n){let t=n.onBeforeRender;n.onBeforeRender=function(...e){this.material.uniforms.reflection.value>0&&t.apply(this,e)}}function mg(n,t){let e=H(n);for(let s=-4;s<=4;s++){let r=75+1.34*U(s*4+.3),a=s*rd+od,o=.44+.105*q(s*3.72),l=H(e,r,-.53,a,s*2.17);$(l,"#665e53",0,-.119,0,o*1.13,o*.91,o*.94,!0),$(l,"#998770",-.032,.016,.014,o*.89,o*.79,o*.73).rotation.z=.21;for(let c=1;c<=3;c++){let h=c*2.38;$(l,c%2?"#635a4d":"#807061",q(h)*o*1.31,-.026,U(h)*o*1.31,o*.48,o*.39,o*.33)}}zt(e);let i=new Ua(new ln(10,152,23,336),{textureWidth:576,textureHeight:336,shader:dg,clipBias:.001,multisample:0});return pg(i),i.material.uniforms.stream.value=1,i.material.uniforms.night=t,i.rotation.x=-pt/2,i.position.set(75,-.53,0),n.add(i),i}function gg(n,t){let e=new Ua(Qb(),{textureWidth:640,textureHeight:384,shader:dg,clipBias:.001,multisample:0});return pg(e),e.material.uniforms.night=t,e.rotation.x=-pt/2,e.position.set(-16,vo,0),e.raycast=()=>{},e.geometry.computeBoundingSphere(),n.add(e),(i,s,r,a)=>{e.material.uniforms.reflection.value=Wt((41-a.x)/11,0,1);let{clock:o,wake:l}=e.material.uniforms;o.value=i;let c=s.rotation.y;l.value.set(s.position.x,s.position.z,U(c)*r,q(c)*r)}}var us="#744128",Fa="#c88243",il="#874420",Na="#e8ae5b",fg="#22435a",rl="#aa3524",sl="#ffedbd";function Oa(n,t,e,i,s=1,r=!1){let a=H(n,t,vo,e,i),o=H(a);a.scale.setScalar(s);let l=[[-2.19,.018,.81],[-1.86,.374,.55],[-1.36,.628,.446],[-.65,.739,.407],[.27,.749,.401],[1.09,.69,.424],[1.68,.47,.487],[2.19,.095,.691],[2.35,.025,.93]];for(let c=1;c<l.length;c++){let[h,u,d]=l[c-1],[f,p,g]=l[c];for(let x of[-1,1]){let m=[0,-.393,h*.84],_=[0,-.393,f*.84];for(let[M,b,w]of[[.68,.41,us],[.87,.63,il],[.94,.73,Fa],[.97,.8,fg],[1,.93,rl],[1,1,Na]]){let A=[u*M*x,-.393+(d+.393)*b,h*(.84+.16*b)],T=[p*M*x,-.393+(g+.393)*b,f*(.84+.16*b)];Kt(o,w,[m,_,A,A,_,T]),m=A,_=T}ut(o,Fa,m,_,.048);let v=[u*.94*x,.22,h*.954],y=[p*.94*x,.22,f*.954];Kt(o,us,[m,_,y,y,v,m]),Kt(o,"#be804c",[v,y,[0,.22,f*.954],[0,.22,h*.954],v,[0,.22,f*.954]]),ut(o,us,[0,.223,h*.954],v,.009)}}for(let c of[-1,1])G(o,Fa,0,.344,c*1.19,1.24,.086,.32),$(o,sl,c*.325,.285,1.855,.056,.089,.133,!0),$(o,fg,c*.357,.287,1.864,.047,.068,.071);Te(o,il,[[0,.57,-2.085],[0,1.176,-2.235],[0,1.304,-2.08],[0,1.235,-1.93]],.113,.041),Hs(o,0,.242,-.735,.213);for(let c of[-1,1]){for(let h of[-1.19,1.19])tt(o,Na,c*.49,.391,h,.032,.017,.032,7),ut(o,us,[c*.508,.241,h],[c*.554,.324,h],.036);for(let[h,u,d]of l.slice(2,-2))$(o,Na,c*(u+.01),d-.078,h*.98,.023)}if(r){for(let u=0;u<4;u++)tt(o,Fa,0,.48+.041*u,0,.11,.031);for(let u=0;u<=9;u++){let d=f=>[(u/9-.5)*(2.9-f*.062),3.4-f*.269,.408*U(f*pt/8)+.05*f+.011];ut(o,us,d(0),[d(0)[0],3.486,0],.019);for(let f=0;f<8;f++)ut(o,"#d59c61",d(f),d(f+1),.009,.009,4)}tt(o,il,0,2,0,.083,3.8,.047),tt(o,Na,0,3.85,0,.104,.114),ut(o,il,[-1.75,3.42,0],[1.75,3.42,0],.045);for(let u=0;u<9;u++)for(let d=0;d<8;d++){let f=(p,g)=>[(p/9-.5)*(2.9-g*.062),3.4-g*.269,.408*U(g*pt/8)+.05*g];Kt(o,[rl,sl,sl][u%3],[f(u,d),f(u+1,d),f(u,d+1),f(u,d+1),f(u+1,d),f(u+1,d+1)])}for(let u of[-1,1])u<0&&ut(o,us,[0,3.74,0],[0,.651,u*2.11],.014),ut(o,us,[1.45*u,3.42,0],[.64*u,.41,-.98],.014),ut(o,us,[1.203*u,1.248,.4],[.56*u,.41,1.24],.014);let c=H(o),h=(u,d)=>[0,3.61+d*(1-u),-.89*u];for(let u=0;u<10;u++){let d=u/10,f=(u+1)/10;Kt(c,u===1?sl:rl,[h(d,.1),h(f,.1),h(d,-.13),h(d,-.13),h(f,.1),h(f,-.13)])}ls(c,u=>u.z*1.6)}else for(let c of[-1,1])ut(o,us,[.48*c,.39,-1.55],[.49*c,.394,.87],.024),G(o,Na,.49*c,.395,1.09,.122,.045,.58);return zt(o),a}function xg(n,t){let{x:e,z:i}=n.position,s=n.rotation.y,r=(a,o)=>ol(e+a*q(s)+o*U(s),i-a*U(s)+o*q(s),t);n.position.y=(r(0,0)*2+r(0,-1)+r(0,1))/4,n.rotation.order="YXZ",n.rotation.z=(r(.5,0)-r(-.5,0))*.59,n.rotation.x=(r(0,-1)-r(0,1))*.43}function yg(n){let t=H(n,0,.22,1.06),e=H(t);tt(e,us,0,1.42,0,.052,2.84,.031),tt(e,Na,0,2.84,0,.065,.094);for(let o=0;o<3;o++)tt(e,Fa,0,.2+o*.054,0,.066,.035);zt(e);let i=H(t,0,0,.029);ut(i,il,[-1.13,1.49,0],[.872,3.266,0],.032);for(let o=0;o<10;o++){let l=(c,h)=>{let u=c/10;return[-1.023+u*1.831,1.591+1.596*u*h,.232*U(h*pt)*U(pt*u*.76)]};for(let c=0;c<6;c++){let h=c/6,u=(c+1)/6;Kt(i,o%3?sl:rl,[l(o,h),l(o+1,h),l(o+1,u),l(o+1,u),l(o,u),l(o,h)])}}ut(i,Fa,[-1.03,1.588,0],[.818,1.588,0],.023);let s=H(i),r=(o,l)=>[.803+.559*o,3.122+(1-o)*l,.036*o];for(let o=0;o<8;o++){let l=o/8,c=(o+1)/8;Kt(s,rl,[r(l,.091),r(c,.091),r(l,-.082),r(l,-.082),r(c,.091),r(c,-.082)])}ls(s,o=>Math.max(0,o.x-.803)*1.9),zt(i);let a=0;return(o,l,c)=>{a=Wt(a+(c?l:-l)*1.8,0,1),t.visible=a>0,t.scale.y=Math.max(.001,a*a*(3-2*a)),i.rotation.y=.423+.081*U(o*2)}}function _g(n,t,e){let i=new Pc,s=new ti(vt(0,1,0),0),r=[...n.targets.values()].filter(h=>["pickup","beast"].includes(h.kind)),a=[...n.talk,...r],o=[...n.targets.values()].map(h=>h.root);o.push(t);function l(h,u){i.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},e);let d=i.intersectObjects(o,!0);for(let f of d){let p=f.object;if(!p.visible||p.material.transparent&&!p.userData.targetId)continue;for(;p&&p!==t&&!p.userData.targetId;)p=p.parent;if(!p)continue;if(p===t)return{id:"self"};let g=n.targets.get(p.userData.targetId);if(g.root.visible&&(g.kind!=="beast"||g.verbs.length))return g}}function c(h,u,d){if(i.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},e),!d){let p=i.intersectObjects(n.ground,!1)[0]?.point;if(p)return[p.x,p.z]}s.constant=d?-vo:0;let f=i.ray.intersectPlane(s,vt());return f?[f.x,f.z]:null}return(h,u,d,f)=>{let p=c(h,u,f);if(!p)return[];if(f)return[{verb:"sail",label:"Sail here",point:p},{verb:"board",label:"Return to dock"}];let g=l(h,u);if(!g||g.kind==="mosaic"){let y=d?23:10;for(let M of a){if(!M.root.visible)continue;let b=vt(M.point[0],M.root.position.y+(M.kind==="pickup"?.08:M.height*.53),M.point[1]).project(e),w=(b.x+1)*innerWidth/2,A=(1-b.y)*innerHeight/2,T=Math.hypot(w-h,A-u);T<y&&b.z<1&&l(w,A)===M&&(y=T,g=M)}}let x={verb:"walk",label:"Walk here",point:p};if(!g)return p[0]<-5.6&&!Zc(...p)?[{verb:"board",label:"Board",name:"Nikos\u2019s skiff"}]:[x];if(g.id==="self")return[{verb:"edit",label:"Edit character"},x];let m=(y,M)=>({verb:y,label:M,id:g.id,name:g.name}),_=g.verbs.map(y=>m(y,{talk:"Talk to",pet:"Pet",trade:"Trade at"}[y]??g.verb));if(g.kind==="pickup")for(let y of r)y.kind==="pickup"&&y!==g&&y.root.visible&&y.root.position.distanceTo(g.root.position)<.36&&_.push({verb:"pickup",label:"Take",id:y.id,name:y.name});g.kind&&g.kind!=="mosaic"&&(x.point=g.point.slice()),g.height&&(x.point=g.point.slice());let v=m("examine","Examine");return!_.length&&g.kind!=="mosaic"?_.push(v,x):_.push(x,v),_}}function $b(n,t,e,i,s){let r=Math.cos(e),a=Math.sin(e);return[i[0]+(n*r+t*a)/s,i[1]+(t*r-n*a)/s]}function ad(n){return{line:(i,s,r)=>{n.beginPath();for(let a of i)n.lineTo(...a);n.strokeStyle=s,n.lineWidth=r,n.stroke()},circle:(i,s,r,a,o,l=1)=>{n.beginPath(),n.arc(i,s,r,0,2*Math.PI),n.fillStyle=a,n.fill(),o&&(n.lineWidth=l,n.strokeStyle=o,n.stroke())}}}function vg(n,t){let e=n.getContext("2d"),i=n.width/2,{circle:s,line:r}=ad(e),a,o,l,c=Kb(t),h=document.createElement("canvas");h.width=h.height=n.width;let u=h.getContext("2d");u.translate(i,i),ad(u).circle(0,0,i,"#15292b");for(let p=0;p<72;p++)u.rotate(Math.PI/36),u.fillStyle=p%3?"#aa8653":"#ffe0a0",u.fillRect(-1.5,190,3,p%3?6:11);function d(p,g,x,m,_,v){if(a=[p.x,p.z],o=g,l=_?6:8.4,e.save(),e.translate(i,i),e.rotate(g),e.drawImage(h,-i,-i),e.save(),s(0,0,182,"#569e9a","#eac17d",4),e.clip(),e.scale(l,l),e.translate(-p.x,-p.z),e.drawImage(c,-16,-80,144,160),e.save(),e.translate(t.boat.position.x,t.boat.position.z),e.rotate(-t.boat.rotation.y),e.beginPath(),e.ellipse(0,0,.72,1.94,0,0,Math.PI*2),e.fillStyle="#8a5031",e.fill(),e.strokeStyle="#ffe7a2",e.lineWidth=.16,e.stroke(),e.restore(),!_)for(let[y,M]of Object.entries(tn)){e.save(),e.translate(...M.point),e.rotate(-g-.42);let b=y===Hc(v)?"#ffe180":"#f2ffef";e.fillStyle=b,e.strokeStyle="#16474a",e.lineWidth=.14,e.beginPath(),e.moveTo(-.56,-.32),e.lineTo(-.56,.32),e.lineTo(-.25,.1),e.quadraticCurveTo(.15,.48,.61,0),e.quadraticCurveTo(.15,-.48,-.25,-.1),e.closePath(),e.stroke(),e.fill(),e.restore()}for(let y of t.beasts??[])y.dead||s(...y.point,4.8/l,"#ee6d49","#531a12",2.3/l);for(let y of t.talk)s(...y.point,4.6/l,"#ffdc52","#492d1f",2.8/l);m.length&&(e.setLineDash([5/l,6/l]),r([a,...m],"#a03223",3.6/l),e.setLineDash([]),s(...m.at(-1),7/l,"#ba3924","#fff6cd",3/l)),e.restore(),e.save(),e.translate(0,-169),e.rotate(-g),s(0,0,21,"#8e3927","#efd294",2.5),e.fillStyle="#fff3c0",e.font="26px Cinzel",e.textAlign="center",e.fillText("N",0,9),e.restore(),e.rotate(-x),e.beginPath(),e.moveTo(0,18),e.lineTo(-12,-11),e.lineTo(0,-6),e.lineTo(12,-11),e.closePath(),e.lineWidth=4,e.strokeStyle="#162629",e.stroke(),e.fillStyle="#fffbe0",e.fill(),e.restore()}function f(p){let g=n.getBoundingClientRect(),x=(p.clientX-g.left)/g.width*n.width-i,m=(p.clientY-g.top)/g.height*n.height-i;return Math.hypot(x,m)>182?null:$b(x,m,o,a,l)}return{draw:d,pick:f}}function Kb(n){let t=document.createElement("canvas");t.width=1440,t.height=1600;let e=t.getContext("2d"),{circle:i,line:s}=ad(e);e.scale(10,10),e.translate(16,80),e.fillStyle="#98a361",e.fillRect(Tn.west,-80,134,160),e.fillStyle="#747849",e.fillRect(Tn.east,-80,18,160),e.fillRect(Tn.west,-80,116,12),e.fillRect(Tn.west,68,116,12),e.lineJoin=e.lineCap="round";for(let[f,p]of Ka.entries())s(p,"#e5c58b",f<4?2.87:1.98);for(let[f,p,g,x]of tc)e.fillStyle="#d9a33c",e.fillRect(f-g/2,p-x/2,g,x);for(let[f,p,g]of No)s([[f,p-g/2],[f,p+g/2]],"#5d7638",1.13);let r=Array.from({length:161},(f,p)=>[qe.x+.45*Math.sin((p-80)*.36)+.32*Math.cos((p-80)*.68),p-80]);s(r,"#799853",7),s(r,"#4a9e9e",5.64);for(let f of qe.crossings)s([[70.5,f],[79.5,f]],"#864728",4.05),s([[70.5,f],[79.5,f]],"#dfac69",3.54);for(let[f,p,g,x]of n.landmarks??[])i(f,p,g,x,"#65482d",.1);let{west:a,east:o,north:l,south:c}=Ce,h=o-a,u=c-l;e.lineJoin="round";for(let f=1;f<5;f++)s([[a-f*.43,-80],[a-f*.43,80]],"#a3d9b788",.093);e.fillStyle="#edd1a1",e.fillRect(a,l,h,u),e.strokeStyle="#734f3a",e.lineWidth=.15,e.strokeRect(a,l,h,u);for(let f=0;f<13;f++)e.fillStyle=f%2?"#bc8755":"#ce9962",e.fillRect(-10+f*.35,-4.72,.35,2.24);e.strokeRect(-10,-4.72,4.55,2.24);let d=[[a,l],[o,l],[o,c],[a,c]];s(d,"#936844",.77),s(d,"#d3ac7b",.47);for(let[f,p]of $a){let g=f===o;e.fillStyle="#e8c790",e.fillRect(f-(g?.59:1.97),p-(g?1.97:.59),g?1.18:3.94,g?3.94:1.18);for(let x of[-1,1])i(f+(g?0:x*2.14),p+(g?x*2.57:0),.49,"#e9c094","#a46949",.19)}for(let f of Sl)s(f,"#fff0c4",2.09);i(41,8.5,4,"#d79956","#926640",.26);for(let f of n.targets.values()){let[p,g]=f.point;if(e.save(),e.translate(p,g),f.kind==="house"||f.kind==="fruit"||f.kind==="fish"){let x=f.w-.17,m=f.d-.17;if(e.fillStyle="#ad5436",e.fillRect(-x,-m,x*2,m*2),e.strokeStyle="#753f2e",e.lineWidth=.13,e.strokeRect(-x,-m,x*2,m*2),e.fillStyle="#da8450",e.fillRect(-x+.08,-m+.08,x*2-.16,m-.08),f.kind==="house")s([[-x,-m],[0,0],[x,-m]],"#e8a062",.09);else for(let _=-x+.19;_<x;_+=.5)e.fillStyle="#ffe7b5",e.fillRect(_,-m,.22,m*2)}if(f.kind==="temple"){e.fillStyle="#cda876",e.fillRect(-4,-.68,8,1.36);for(let x=0;x<6;x++)i(x*1.33-3.33,0,.38,"#fff2c5","#9c7d5a",.1)}if(f.kind==="cypress"&&i(0,0,.62,"#596d3a"),f.kind==="banner"&&i(0,0,.25,"#235985","#f5d295",.083),f.id==="arch"){s([[-1.81,0],[1.81,0]],"#cc9560",.54);for(let x of[-1,1])i(x*1.8,0,.46,"#f8e5bd","#8d6032",.13)}f.id==="counter"&&(e.fillStyle="#397367",e.fillRect(-1.58,-.96,3.16,1.48)),f.kind==="tree"&&i(0,0,.93,"#889451","#626637",.13),f.kind==="fountain"&&(i(0,0,1.49,"#52a5a4","#976941",.16),i(0,0,1.22,"#61b6b5","#f6e0ae",.16),i(0,0,.45,"#ffeab0")),f.kind==="mosaic"&&i(0,0,1.44,"#ecd09d","#b8794e",.15),f.kind==="crate"&&(e.fillStyle="#ab784f",e.fillRect(-.42,-.42,.84,.84)),e.restore()}return t}function tM(n,t){let e=[],i=.08;for(let s of n.toLowerCase().match(/[a-z’]+|[.,!?…—]/g)??[]){if(!/[a-z]/.test(s)){i+=s===","?.14:.24;continue}let r=s.match(/[aeiouy]+/g)??["a"];for(let a of r){let o=t==="shout"?.29:.143+Math.min(2,s.length/5)*.056;e.push({at:i,length:o,round:/[ou]/.test(a),size:/[aou]/.test(a)?1:.67}),i+=o}i+=/^[bmp]/.test(s)?.075:.023}return s=>{let r=e.find(o=>o.at<=s&&s<o.at+o.length);if(!r)return[0,0];let a=U(Math.PI*(s-r.at)/r.length);return[a*r.size*(t==="quiet"?.44:t==="shout"?1.36:1),r.round?a:0]}}var eM=n=>Wt(n,0,1);function bg(n){let t=new Cs,e=new Is(-1,1,1,-1,.01,10),i=new Wi("#fff3d6",2.56);i.position.set(-3,4,5);let s=new Wi("#ffcd7f",3);s.position.set(2,1,-3),t.add(i,s,new Rs("#fff8f2","#e2a080",1.72));let r=matchMedia("(prefers-reduced-motion: reduce)"),a,o,l,c,h,u,d,f,p,g,x;function m(){u?.face?.reset(),o?.removeFromParent(),c=l=o=u=null}function _(y,M,b){if(a||(a=new va({canvas:n,antialias:!0,alpha:!0}),a.setSize(256,256,!1)),u!==y){m(),u=y,o=y.root.clone(),t.add(o),o.position.set(0,0,0),o.rotation.set(0,M.who==="you"?-.245:.245,0),c=o.getObjectByName("Head"),c&&(h=c.getObjectByName("Lids"),x=c.userData.unit);let w=c?c.getWorldPosition(vt()):vt(0,.28,0),A=c?303*c.userData.unit*c.getWorldScale(vt()).y:.302;Object.assign(e,{left:-A,right:A,top:A,bottom:-A}),e.position.set(w.x,w.y+.068,3),e.lookAt(w.x,w.y-(c?.075*A:0),0),e.updateProjectionMatrix()}g=M.mood,l=y.face?.cue(g),d=tM(M.silent?"":M.text,g),f=b,p=-1/0,v(b)}function v(y){if(!o||y-p<1/40||r.matches&&p>=f)return;p=y;let M=r.matches?0:y-f,[b,w]=d(M);if(c){let A=Math.max(0,1-Math.abs(y%3.77-.92)/.105),T=U(eM(M*1.38)*Math.PI),S=g==="wary"||g==="smile";c.rotation.set(-.04+.025*U(M*3)+b*.047+(g==="down"?.23:g==="quiet"?.107:g==="shout"?-.16:0),.04*U(1.9*M)+(S?-.46*T:0),-.036+(g==="dry"?.13:0)),l?.(M,b,w,T*(S?8:4),r.matches),h.scale.y=x*(u.face?.aperture??1)*(1-(r.matches?0:.968*A))}else o.rotation.z=.055*U(M*2);a.render(t,e)}return{begin:_,update:v,release:m}}var nM={new:["Nikos","Speak to Nikos about the cat"],errand:["Thaleia","Take the coin to Thaleia"],story:["Thaleia","Tell Thaleia about Myrto"],refund:["Nikos","Return the coin to Nikos"],bowl:["bowl","Put a sardine in the cat\u2019s bowl"],watch:["bowl","Feed the cat before the first shift"],jar:[null,"The cat\u2019s meals are paid for till summer."],regulars:[null,"Nikos buys his own dinner here now."],hired:[null,"There\u2019s a stool for the new gull keeper."]};function W0(n){let[t,e]=nM[n.breakfast];return{id:t,label:e,verb:t==="bowl"?"feed":"talk"}}var Mg=(n,t,e)=>({who:n,text:t,mood:e}),Qi=(n,t)=>Mg("you",n,t),al=(n,t)=>({who:n,text:t,silent:!0}),dn=(n,t)=>({label:n,run:t,silent:!0});function Sg({account:n,sequence:t,choose:e,say:i,leave:s,save:r,world:a}){let o=n.life,l=dn("Leave.",s),c=(d,f=!1)=>{let p=vr(o,{type:"breakfast",choice:d,stall:f});a.sites.sync(o),r(),s(),i(p.error??p.text??W0(o).label,o.credit?"Breakfast for One \xB7 Complete":"Breakfast for One")};function h(d,f){let p=dn("Ask about something else.",f),g=(x,m)=>Mg(d,x,m);if(d==="Nikos"&&o.breakfast==="new")return t([g("Here. Pay for the cat\u2019s breakfast tomorrow, would you? Don\u2019t say who sent it.","quiet")],[dn("Why can\u2019t you do it?",()=>t([Qi("Why can\u2019t you do it?","curious"),g("I tried. Bought a mullet, left an extra coin on the scales. Got halfway down the pier and there it was, tucked up under the gills."),g("She\u2019ll take it from you. Tell Thaleia you\u2019re fond of the cat.")],[dn("Take the coin.",()=>c("take")),l])),dn("Take the coin to Thaleia.",()=>c("take")),p,l]),!0;if(d==="Myrto"&&o.breakfast==="errand")return t([g("You\u2019re going to the fish stall? Take this along. It\u2019s for the cat.")],[dn("Somebody\u2019s paid for tomorrow.",()=>t([Qi("Somebody\u2019s paid for tomorrow."),g("Friday, then.","dry"),Qi("Is everybody doing this?","startled"),g("Oh, I hope so.","smile"),g("When I came here, I slept under the baths. Thaleia\u2019s father paid me a fish a day to keep the gulls off his stall."),Qi("Did it work?"),g("He gave me a stool. An hour in, I\u2019d be asleep."),al(d,"She wipes the wet coin on her skirt."),g("He\u2019d wake me up to pay me.","quiet")],[dn("I\u2019ll tell her about the stool. Keep your coin.",()=>c("hear"))])),p,l]),!0;if(d==="Thaleia"){let x=dn("Trade at the stall.",()=>e({verb:"trade",id:"fish"}));if(["errand","story"].includes(o.breakfast)){let _=[dn("Put it in the jar.",()=>t([g("I\u2019ll need a bigger jar. Here, would you put a sardine in his bowl while I finish this order?")],[dn("I\u2019ll feed him.",()=>c("pool"))])),dn("Would you like me to give it back?",()=>t([g("Please. Tell him the stall\u2019s doing all right."),Qi("Is it?","wary"),g("It will be if I can get them to buy their own bloody dinners.","dry")],[dn("Take the coin back.",()=>c("return"))])),dn("Let me think.",s)];return o.breakfast==="story"&&_.unshift(dn("Myrto told me about her first job.",()=>t([Qi("Your father used to pay Myrto in fish. Could you do that for somebody?"),g("Pay them to do what?"),Qi("Keep the gulls off tomorrow."),al(d,"Thaleia turns the jar over. She counts the coins into little piles of three."),g("There\u2019s a lad who comes round at closing time for the heads. Says he\u2019s got six cats at home."),g("I\u2019ll ask him. Here, give ours his fish. I\u2019m going to see if we\u2019ve still got that stool.")],[dn("I\u2019ll feed him.",()=>c("hire"))]))),t([g("Can I get you something?")],[dn("Somebody\u2019s paid for the cat\u2019s breakfast.",()=>t([Qi("Somebody\u2019s paid for the cat\u2019s breakfast."),g("Was it Nikos?"),Qi("I\u2019d rather keep that to myself."),al(d,"She lifts the lid of a jar. There are eleven coins inside."),g("That\u2019s just this week.")],_)),x,p,l]),!0}let m={jar:"He\u2019s paid up till the middle of summer.",hired:"Don\u2019t sit there. That\u2019s somebody\u2019s job.",regulars:"Nikos bought a whole mullet yesterday. I gave him his change in front of witnesses.",bowl:"His bowl\u2019s beside the stall. Mind your fingers.",watch:"There\u2019s his bowl. You can use one of mine."}[o.breakfast];if(m)return t([g(m)],[x,p,l]),!0}return d==="Nikos"&&o.breakfast==="refund"?(t([Qi("Thaleia says the stall\u2019s doing all right. She\u2019d like you to buy your own dinner."),g("Well. In that case, I\u2019ll have a mullet."),al(d,"He holds out the coin again."),Qi("You can do that bit yourself.")],[dn("Leave him to it.",()=>c("return"))]),!0):!1}function u(){let d=[];di(o,"fish")&&d.push(dn("Give him one of your sardines.",()=>c("feed"))),d.push(dn("Use the fish Thaleia set aside.",()=>c("feed",!0)),dn("Catch a fresh one at the inner pier.",()=>e({verb:"fish",id:"shallows"})),l),t([al("cat","You tap the rim of the bowl. A paw comes down on your hand to keep it there.")],d)}return{speak:h,bowl:u}}var ae=n=>document.getElementById(n),bo=(n,t,e)=>{let i=document.createElement("button");return i.textContent=n,i.onclick=t,e.append(i),i},cl=["I","II","III","IV"],iM={offer:"A porter on the quay is looking for a stranger with a good pair of lungs.",bells:"Bion offered me five obols to shout \u201CSell it!\u201D when Nikos lowers his hands. Nikos is praying at the shrine. Follow the blue banners north from the dolphin fountain and quiet the four bells.",ready:"The bells are quiet. I can signal Bion at the arch. The first words Nikos hears will be Hermes\u2019s answer about selling Petrel.",public:"I told Nikos about Bion\u2019s offer. Do I tell him about his brother\u2019s hand too?",figs:"I kept quiet. Nikos heard Ione offer a boy two figs on credit.",lease:"Ione said \u201CTake them, love. Your mother can pay me when she\u2019s got it.\u201D Meet Nikos at the green awning beyond the fruit stall."};function wg({sound:n,account:t,world:e,view:i,anchor:s,camera:r,choose:a,say:o,player:l,clock:c,release:h,closeJournal:u,clear:d}){let f=bg(ae("portrait")),p=ae("conversation"),g=ae("ritual"),x=e.ritual,m=I=>e.targets.get(I),_=t.oracle,v=t.recent,y=0,M=null,b=0,w=!1,A,T,S;function E(){t.oracle=_,t.recent=v,t.save()}let R=Sg({sequence:rt,choose:a,say:o,leave:O,save:E,world:e,account:t});function F(I){v.push(I),v=v.slice(-34)}function D(I,bt){let xt=F1(_,I,bt);if(xt===_)return!1;_=xt;let dt=Sn[_.stage];return dt&&I!=="finish"&&(y=t.life.paid?0:dt.fee,Us(t.life,y),F(dt.text+(y?" +"+y+" obols.":""))),E(),!0}function k(){let[,I]=Kc(_);ae("beacon").title=I,ae("beacon").setAttribute("aria-label",I),ae("beacon").hidden=!!_.visited,x.arrange(_,t.life.shrine),w=!1}k();function N(){if(_.visited)return Z();let[I]=Kc(_);a({verb:I==="arch"?"inspect":"talk",id:I})}ae("beacon").onclick=N;function Z(I=!1){let bt=Sn[_.stage];ae("recap").textContent=bt?.text??iM[_.stage],ae("purse").textContent="Purse \xB7 "+di(t.life,"coin")+" obols"+(t.life.pending?" \xB7 "+t.life.pending+" held for a free slot":"")+(t.saved?"":" \xB7 Saving unavailable on this device");let xt=W0(t.life),dt=!t.life.shrine&&xt.id==="Nikos"&&["offer","bells"].includes(_.stage);ae("errand").textContent=dt?"Find Nikos at the shrine of Hermes":xt.label,ae("errand").disabled=I||dt||!xt.id||!p.hidden,ae("errand").onclick=()=>{u(),a(xt)};let gt=!p.hidden||!!_.visited;ae("follow").hidden=!gt&&_.stage==="bells"&&!t.life.shrine,ae("follow").disabled=I&&!gt,ae("follow").textContent=gt?"Return":Kc(_)[1],ae("follow").onclick=()=>{u(),gt||N()},ae("replay").hidden=!_.visited||!p.hidden,ae("replay").textContent="Replay quest",ae("replay").onclick=()=>{ae("replay").textContent="Replay? Fees are paid once.",ae("replay").onclick=()=>{u(),_=D1(_),v=[],E(),k()}}}function O(){if(p.hidden&&!M)return;f.release(),m("Kore").root.visible=!0,m("counter").root.visible=!0,A=null,T=null,ae("tablet").open&&ae("tablet").close(),p.hidden=g.hidden=!0,M=null,document.body.classList.remove("inScene"),E();let I=Sn[_.stage];w&&I&&!_.visited&&o("The next day \xB7 "+(y?"+"+y+" obols \xB7 ":"")+"Find Bion to see how things turned out.",P1),k(),h()}ae("leave").onclick=ae("breakOff").onclick=O;function it(I){d(),A=I,i.framePair(s.position,I.root.position),p.hidden=!1,Z()}function lt(I,bt){let xt=I.who==="you"?l():m(I.who),dt=I.who==="you"?"You":xt.name;T=I,ae("speaker").textContent=I.silent?"Portus Debitum":dt,ae("role").textContent=I.silent?"":xt.role??"",ae("line").textContent=I.text,p.classList.toggle("aside",!!I.silent),p.classList.toggle("player",I.who==="you");let gt=ae("replies");gt.replaceChildren();for(let Qt of bt){let It=bo(Qt.label,()=>{T===I&&It.isConnected&&Qt.run()},gt);Qt.silent&&(It.className="action"),Qt.next&&(It.className="next")}p.scrollTop=0,F((I.silent?"":dt+" \xB7 ")+I.text),o(I.text,I.silent?null:dt,"Local"),f.begin(xt,I,c())}p.querySelector(".speech").onclick=()=>p.querySelector(".next")?.click();function rt(I,bt,xt=0){xt+1<I.length?lt(I[xt],[{label:"Continue",next:!0,run:()=>rt(I,bt,xt+1)}]):lt(I[xt],bt)}function _t(I){let bt=ae("tablet"),xt=ae("sign"),dt={},gt="Nikos has paid 20 of the 30 obols. Fill in the two blank lines before you seal the tablet.",Qt=ae("waxHint");Qt.textContent=gt,xt.disabled=!0;for(let[It,$t,ft]of[["debt","balance",[[5,"5"],[10,"10"],[20,"20"],[30,"30"]]],["pledge","pledge",[["Petrel","Petrel"],["skiff","The skiff"]]]]){let ct=ae(It);ct.replaceChildren();for(let[P,C]of ft){let V=bo(C,()=>{dt[$t]=P;for(let K of ct.children)K.setAttribute("aria-pressed",V===K);xt.disabled=!(dt.balance&&dt.pledge),Qt.textContent=gt},ct);V.setAttribute("aria-pressed",!1)}}ae("putBack").onclick=()=>bt.close(),xt.onclick=()=>{let It=nd(dt);if(It){Qt.textContent=It;return}D(I.event,dt)&&(bt.close(),F("\u203A Sealed for 10 obols against the skiff."),Mt(I.to))},bt.showModal()}function Mt(I,bt){let xt=O1(_,I),dt=xt.choices.map(gt=>({...gt,run(){if(gt.challenge==="lease")return _t(gt);if(gt.event&&!D(gt.event)||(gt.silent&&F("\u203A "+gt.label),!gt.to))return O();gt.to==="loud"&&(m("Bion").greet=c()+1.75,m("Doros").glance=c()+2.1),Mt(gt.to,gt.silent?null:{who:"you",text:gt.label,mood:gt.mood})}}));rt(bt?[bt,...xt.lines]:xt.lines,dt)}function Y(I){it(I);let bt=B1(_,I.id);!["lease","public","figs"].includes(bt)&&R.speak(I.id,()=>j(I,bt))||j(I,bt)}function j(I,bt){if(bt){w=!Sn[_.stage],Mt(bt);return}let xt=new Set;function dt(){let gt=[],Qt={Thaleia:"fish",Ione:"fruit"}[I.id];return Qt&&gt.push({label:"Trade at the stall.",silent:!0,run:()=>a({id:Qt,verb:"trade"})}),I.replies.forEach(([It,$t],ft)=>{xt.has(ft)||gt.push({label:It,run(){xt.add(ft),rt([{who:"you",text:It},{who:I.id,text:I.id==="cat"&&ft===0&&e.sites.fed?"One paw slides over the rim of the bowl. You take the hint.":$t,silent:I.id==="cat"}],dt())}})}),gt.push({label:I.id==="cat"?"Leave him to it.":"Goodbye.",silent:!0,run:O}),gt}lt({who:I.id,text:I.opening,silent:I.id==="cat"},dt())}let z=cl.map((I,bt)=>bo(I,()=>{if(M!=="cords"||!D(bt))return;let xt=_.bells&Ia[bt];n.ring(xt||Ia[bt],!xt),B()},ae("cords")));g.addEventListener("click",I=>{if(M!=="cords"||_.stage!=="bells"||I.target!==g)return;let bt=z.map(dt=>dt.getBoundingClientRect()),xt=bt[1].x-bt[0].x;bt.forEach(({x:dt,y:gt,width:Qt},It)=>{Math.abs(I.clientX-dt-Qt/2)<xt*.49&&I.clientY>=gt-xt&&I.clientY<gt+65&&z[It].click()})});function B(){let I=_.stage==="ready",bt=cl.filter((dt,gt)=>_.bells&1<<gt);ae("chapter").textContent=I?"Bell arch \xB7 All quiet":"Bell arch \xB7 "+(4-bt.length)+" of 4 quiet",ae("task").textContent=I?"Nikos is waiting at the shrine. Wave when you\u2019re ready.":"Quiet all four bells. Each cord switches its own bell and its immediate neighbours between ringing and tied.",z.forEach((dt,gt)=>{let Qt=!!(_.bells&1<<gt);dt.textContent=cl[gt],dt.classList.toggle("tied",!Qt),dt.dataset.state=Qt?"Rings":"Tied",dt.setAttribute("aria-label","Pull cord "+cl[gt]+", "+dt.dataset.state),dt.hidden=I});let xt=ae("ritualActions");xt.replaceChildren(),I?bo("Wave to Bion",()=>{if(M="walk",b=c(),matchMedia("(prefers-reduced-motion: reduce)").matches)return at();ae("chapter").textContent="The first thing you hear",ae("task").textContent="Nikos whispers to Hermes and covers his ears.",xt.replaceChildren(),bo("Skip scene",at,xt)},xt):(bo("Hear loose bells",()=>n.ring(_.bells),xt),bo("Hint",()=>{let dt=N1(_.bells);ae("task").textContent="Try cord "+cl[dt[0]]+" first. "+(dt.length===1?"That\u2019s the last one.":"You\u2019ll need "+(dt.length-1)+" more pull"+(dt.length===2?"":"s")+" after that.")},xt))}function nt(){if(_.stage==="lease")Y(m("Damaris"));else if(["signed","sale"].includes(_.stage))Y(m("Bion"));else return!1;return!0}function mt(){return["bells","ready"].includes(_.stage)?(d(),M="cords",document.body.classList.add("inScene"),g.hidden=!1,B(),!0):!1}function at(){M==="walk"&&(x.procession(4.5,.03),M="answer",w=!0,g.hidden=!0,it(m("Nikos")),Mt("answer"))}function kt(I,bt,xt){if(!xt&&!t.life.shrine&&Math.hypot(s.position.x-Kn[0],s.position.z-Kn[1])<5.7&&(t.life.shrine=!0,E(),x.arrange(_,!0),ae("journal").hidden||Z()),S=xt||!p.hidden||!!M||!ae("help").hidden,x.animate(I,bt,_.bells),f.update(I),m("Doros").glance>I&&A?.id==="Bion"&&(m("Doros").root.rotation.y=-1.72),!M){if(A&&Math.hypot(A.point[0]-ki[0],A.point[1]-ki[1])<2.2&&["Damaris","Nikos","Bion"].includes(A.id)){m("Kore").root.visible=!1;let ft=innerHeight<=500&&innerWidth>innerHeight;return{center:[ki[0]+(ft?1.06:.05),1.18,ki[1]-.15],yaw:2.74,pitch:.141,range:Math.max(6.1,4.65/r.aspect),shift:ft?0:Math.min(innerHeight*.19,p.offsetHeight*.46)}}return}m("counter").root.visible=!1;let dt=I-b,gt=r.aspect;if(M==="cords")return m("Doros").root.visible=!1,{center:[Kn[0],2.42,Kn[1]],yaw:0,pitch:.048,range:Math.max(5.32,5.47/gt),shift:Math.min(innerHeight*.175,ae("prompt").offsetHeight*.6)};M==="walk"?(x.procession(dt,bt),dt<1&&l().animate(I,bt,0,!1,!0),dt>=2&&!ae("task").textContent.startsWith("A boy")&&(ae("task").textContent="A boy puts two figs back in Ione\u2019s basket. She holds them out to him."),dt>=4.56&&at()):x.procession(Math.max(4.56,dt),bt,!1);let Qt=innerHeight<=500&&innerWidth>innerHeight,It=M==="walk"?Math.min(innerHeight*.16,85):Qt?0:Math.min(innerHeight*.2,p.offsetHeight*.47),$t=M==="walk"?Wt(dt/4.5,0,1):1;return{center:[Kn[0]+(Qt&&M==="answer"?-.4:1.16),1.25,Kn[1]-.4+1.53*$t],yaw:-.12+.24*$t,pitch:.26,range:Math.max(7.9-1.25*$t,7.61/gt),shift:It}}function Ut(){let I=(xt,dt)=>(dt.project(r),xt.style.left=(dt.x+1)*50+"%",xt.style.top=(1-dt.y)*50+"%",dt),bt=ae("beacon");if(M==="cords"&&x.bells.forEach(({pendulum:xt},dt)=>{let gt=xt.getWorldPosition(vt());gt.y-=.88,I(z[dt],gt)}),bt.hidden=!!(S||_.visited||_.stage==="bells"&&!t.life.shrine),!bt.hidden){let xt=m(Kc(_)[0]),dt=I(bt,vt(xt.point[0],xt.height?xt.height+.42:3.56,xt.point[1]));bt.hidden=dt.z>1||Math.abs(dt.x)>.93||Math.abs(dt.y)>.9}}return{speak:Y,showJournal:Z,bowl(){W0(t.life).id==="bowl"?(it(m("cat")),R.bowl()):(h(),o(t.life.credit?"The cat is asleep. His ears are keeping watch.":"Nikos has been asking who pays for his breakfast.","The cat\u2019s bowl"))},leave:O,update:kt,project:Ut,atArch:mt,atCounter:nt,get locked(){return!!M}}}function sM(n,t,e){let i=Math.atan2(e.x-t.x,e.z-t.z),s=Math.atan(Math.tan(n-i));return Math.sign(s||1)*Math.max(0,.72-Math.abs(s))}function Tg(n,t){let e=vt(0,.74,.29),i={yaw:.32,pitch:.759,zoom:1.033},s={...i},r={...i},a=[...t.targets.values()].filter(p=>p.kind==="house"),o=document.getElementById("conversation"),l=document.querySelector("#north svg"),c=0,h=0,u=0,d=0;function f(p,g,x,m){for(let E in r){let R=E==="yaw"?Fn(r[E],s[E]):s[E]-r[E];r[E]+=Math.abs(R)<1e-5?R:R*(1-Math.exp(-(E==="zoom"?15:22)*p))}o.hidden&&(c=0),h+=(c-h)*(1-Math.exp(-6*p)),Math.abs(h-c)<1e-5&&(h=c);let _=r.yaw+h,{pitch:v,zoom:y}=r,M=g.clone();M.y+=.83,e.lerp(M,1-Math.exp(-14*p));let b=(x?16.8:15.28)*y*Wt(1/Math.sqrt(n.aspect),1,1.34);if(m&&(e.set(...m.center),_=m.yaw,v=m.pitch,b=m.range),n.position.copy(e).addScaledVector(vt(U(_)*q(v),U(v),q(_)*q(v)),b),!m){let E=n.position;E.y=Math.max(E.y,Oe(E.x,E.z)+.48);for(let{bounds:R}of a){let F=Math.max(0,R.min.x-E.x,E.x-R.max.x,R.min.z-E.z,E.z-R.max.z),D=Wt(1-F/2,0,1);E.y+=Math.max(0,R.max.y+.44-E.y)*D*D*(3-2*D)}}n.lookAt(e);let w=innerHeight<=500&&innerWidth>innerHeight,A=m?0:w&&!o.hidden?-Math.min(innerWidth*.22,o.offsetWidth*.52):0,T=m?m.shift:!w&&!o.hidden&&innerWidth<=940?Math.min(innerHeight*.155,o.offsetHeight*.46):0,S=1-Math.exp(-9*p);u+=(A-u)*S,d+=(T-d)*S,Math.abs(u)+Math.abs(d)>.05?n.setViewOffset(innerWidth,innerHeight,u,d,innerWidth,innerHeight):n.view?.enabled&&n.clearViewOffset(),n.updateMatrixWorld(),l.style.transform="rotate("+_+"rad)"}return{update:f,get yaw(){return r.yaw+h},framePair(p,g){c=sM(s.yaw,p,g)},reset(){c=0,Object.assign(s,i)},zoomBy(p){s.zoom=Wt(s.zoom*p,.37,1.62)},drag(p,g){s.yaw+=h,r.yaw+=h,c=h=0,s.yaw-=p*.007,s.pitch=Wt(s.pitch+g*.005,.23,1.34)}}}function rM(n,t,e){let i=Wt((n-t)/(e-t),0,1);return i*i*(3-2*i)}function Ag(n,t,e){let i=(b,w)=>rM(t,b,w),s=(b,w,A,T)=>i(b,w)*(1-i(A,T)),r=s(0,.102,.105,.196),a=s(.096,.214,.235,.385),o=Wt((t-.17)/.192,0,1),l=s(.596,.631,.636,.67)+.45*s(.51,.532,.54,.56),c=s(.627,.702,.718,.829),h=i(.713,.966),u=s(.782,.909,.921,1),d=i(.175,.356)*(1-h),f=1-i(0,.14)+i(.903,1),p=.029*U(e*3.44),g=n==="net",x=n==="rod",m=U(pt*h),_=.105+.164*a+.076*d-.084*r-.155*c-.09*u+p*.42,v=(g?.52:.245)*(r-a*.84)+.23*c-.21*m,y=x?[.54+.37*r+.47*a+.23*d+.2*c,.77+.84*r-.33*a+.57*c+.28*u,.22,.13]:[.29-.54*r+.91*a+.48*d-.32*c+.52*m,1.04+.15*r-.72*a-.47*d+.96*c+.62*u,.32+.35*a-.49*r,.16+(g?.57:.27)*r],M=x?[.36+.34*d+.21*a-.32*c,.96-.45*d+.82*c+.41*m,-.56,.085]:[.32+.33*r+.48*a+.44*c-.19*m,.95-.4*a+.52*m+.16*u,-.34-.21*c,.15];return{right:y,left:M,lean:_,turn:v,breath:p,out:d,ready:f,windup:r,cast:a,bite:l,strike:c,lift:u,flight:o,haul:h,pull:m,pitch:.71+.96*r-.52*a-.35*d-.14*l+.48*c+.17*u+p}}function Eg({arms:n,torso:t,head:e},i){t.rotation.set(i.lean,i.turn,-.046-.094*i.windup+.057*i.strike),e.rotation.set(.32-i.lean*.63+.1*i.lift-.16*i.windup,-i.turn*.81,.034);for(let s of n){let[r,a,o,l]=s.a<0?i.right:i.left;s.joint.rotation.set(-r+i.breath,o,l*s.a),s.fore.rotation.set(-a,o*.38,-s.a*.046)}}function Cg(n,{look:t,colors:e,features:i,fit:s},r,a){let o=H(n),{form:l,build:c,beard:h}=t,{skin:u,hair:d}=e,f=s.head*.001;o.scale.set(f*[.934,1,1.098][c],f,f),r.scale.copy(o.scale);let p=H(a);p.scale.copy(o.scale);let g=i.jaw*(l?.814:1)*[.999,1.075,1.139][c],x=uo(u,"#a63122",l?.56:.225),m=uo(u,"#b13517",.19),_=(l?-155:-183)+(1-i.jaw)*24,v=i.smile,M=[[_,81*g,148,129,99,23,.66],[_+14,96*g,160,145,107,13,.82],[-119,109*g,154,141,98,-21,.94],[-99,113*g,155,139,96,-55,1],[-72,120*g**.5,151,134,111,-91,.94],[-35,141,146,132,115,-121,.91],[-12,145,136,119,105,-140,.82],[7,145,137,112,95,-147,.63],[33,147,151,136,117,-147,.95],[71,148,145,131,102,-137,.99],[115,130,121,102,78,-115,.87],[143,91,88,70,56,-90,.83],[166,38,34,27,17,-35,.9]].map(([D,k,N,Z,O,it,lt],rt)=>{let _t=rt<3&&!l?h===3?.62:.89:1,Y=[[0,rt===4?D+3:D,N,1],[k*.287,D,N-3,.99],[k*.6,rt===5?D+5:D,Z,.965],[k*.845,rt===5?D+8:D,O,.96],[k,rt<5?D+(5-rt)*4:D,O*.61,.9],[k*.994,D+Math.max(0,5-rt)*5,it*.21,.81],[k*.8,D,it*.725,.84],[k*.473,D,it*.953,.9],[0,D,it,.87]];return[...Y,...Y.slice(1,-1).reverse().map(([j,z,B,nt])=>[-j,z,B,nt])].map(([j,z,B,nt])=>[j,z,B,lt*nt*_t])});Zi(o,u,M);let b=uo(d,"#170f12",.68),w=Ie(b,.47);for(let D of[-1,1]){let k=H(o,153*D,-18,29,.41*D);$(k,m,D*6,0,0,38,47,26,!0),$(k,Ie(m,.51),D*13,3,22,17,27,7,!0),Se(k,u,[[4*D,-10,24,5],[D*17,6,24,6],[D*6,15,22,4],[D,10,22,1]],5),l&&($(k,Mn,11*D,-39,13,10),$(k,Ns,11*D,-53,13,7,15,7));let N=H(r,D*64,0,128,D*.393),Z=D===1?7*v:-4,O=l?1.105:1,it=(B,nt,mt)=>[B*D,nt*O,mt],lt=it(42,2,1),rt=it(-38,-3,1),_t=[rt,it(-14,11+Z*.34,9),it(9,13+Z*.43,11),it(26,10,6),lt],Mt=[rt,it(-14,-12,9),it(10,-12,10),it(27,-5,6),lt];ji(N,"#ffebc9",[Mt,_t]);let Y=H(N,9-4*D,1,12);$(Y,"#361c12",0,0,0,13,13,4,!0),$(Y,"#150f12",0,1,2,8.4,11,3,!0),$(Y,"#fff9df",-3,6,5.2,2.5,2.7,1.4),Se(N,w,_t.map(([B,nt,mt],at)=>[B,nt,mt+3,[1,3,4,4,l?3:1][at]]),5),Se(N,Ie(m,.581),Mt.map(([B,nt,mt],at)=>[B,nt-1,mt+1,at&&at<4?1.6:.3]),4),ji(N,Ie(u,.755),[_t,_t.map(([B,nt,mt],at)=>[B,nt+[4,11,11,10,3][at],mt+1])]);let j=(l?.74:1)*i.brow,z=[[-55,42,13,2],[-37,28,15,12],[-23,28,17,14],[7,37,14,15],[27,39,10,10],[55,19,-9,1]];Se(H(p,D*64,0,128,D*.393),b,z.map(([B,nt,mt,at])=>[B*D,nt+(D===1?1:-2),mt+5,at*j,at*1.17]),6)}oM(o,u,i.nose*(l?.77:1));for(let D of[-1,1]){let k=H(o,D*64,0,128,D*.393);Se(k,Ie(u,.65),[[-21*D,-18,5,.7],[4*D,-23,10,1.8],[27*D,-18,7,1.3],[40*D,-11,3,.25]],5)}let A=H(p),T=Math.min(1.07,.19+.79*g);a.userData.span=T,A.scale.x=T;let S=[[-67,141],[-54,149],[-35,155],[-16,158],[0,159],[16,158],[35,155],[54,149],[67,141]],E=S.map(([D,k])=>[D,-95,k]),R=S.map(([D,k])=>[D,-99,k]);ji(A,Ie(x,.16),[R,E]);let F=S.slice(1,-1);if(ji(A,"#ffe1b2",[F.map(([D,k])=>[D,-96,k+.7]),F.map(([D,k])=>[D,-95,k+.7])]),ji(A,x,[R.map(([D,k,N])=>[D,k-5*(1-(D/67)**2),N-1]),R]),Se(A,Ie(x,.29),E.map(([D,k,N])=>[D,k,N,Math.abs(D)>65?.4:1.65]),6),Se(A,Ie(u,.65),[[-21,-113,151,.2],[0,-115,153,2.1],[25,-111,151,.45]],5),h===1||h===2)aM(o,A,d,g,h);else if(!l||h===3){let D=Ue(371),k=[];for(let N=0;N<(h===3?1060:795);N++){let Z=Math.floor(D()*4),O=Math.floor(D()*4),it=D(),lt=D(),rt=D()<.5?-1:1,_t=(B,nt)=>B[O][nt]*(1-it)+B[O+1][nt]*it,Mt=B=>_t(M[Z],B)*(1-lt)+_t(M[Z+1],B)*lt,Y=Mt(0)*rt,j=Mt(1),z=Mt(2)+1.41;j>-112+Math.max(0,Math.abs(Y)-66)*.63||j<_+2||Math.abs(Y)<31&&j>-119||k.push([Y-1.95,j-2,z],[Y+2,j-1.9,z],[Y+D()*2-1,j+3.4,z])}Kt(o,Ie(u,h===3?.22:.38),k)}}function oM(n,t,e){let i=[[-66.9,13,153,.64],[-65,16,161+22*e,.72],[-62,24,158+38*e,.78],[-57,27,155+45*e,.99],[-51,25,155+48*e,1.025],[-43,22,155+45*e,1.01],[-17,18,151+29*e,.99],[7,15,151+15*e,.93],[28,19,155,.91],[41,17,142,.86]],s=uo(t,"#b73e26",.27);Ne(n,s,i.map(([r,a,o,l])=>[r,a,(o-108)*.5,0,(o+108)*.5,l]),12,([r,a,o,l],c,h)=>[r,a,o-(h===2||h===3?7:0)*Math.sin(2*c)**2,l]);for(let r of[-1,1])$(n,Ie(s,.88),r*19,-56,155,11,8,12,!0)}function aM(n,t,e,i,s){let r=s===2,a=H(n);a.scale.x=r?i:.46,a.position.z=r?0:4,Ne(a,e,[[-211,39,34,0,90,.65],[-176,r?98:79,65,0,94,.87],[-146,119,90,0,72],[-115,119,94,0,64,1.2]],13);for(let o of[-1,1])Se(t,e,[[0,-82,159,6],[o*23,-80,158,10],[o*45,-84,152,8],[o*65,-92,142,2]]),r&&Se(n,e,[[o*132,36,56,21],[o*136,-52,62,24],[o*109*i,-117,81,40],[o*74*i,-151,123,34],[o*31,-171,147,15]])}function Rg(n,{look:t,colors:e,fit:i}){let{style:s,build:r}=t;if(s===4)return;let a=H(n),o=i.head*.001;a.scale.set(o*[.934,1,1.098][r],o,o),s===0&&(a.scale.x*=1.061,a.scale.z*=1.022);let l=e.hair,c=Ue(237),h=(m,_=l,v=[0,0,1])=>Se(a,_,m,7,v),u=uo(l,"#d8aa87",.036);Ne(a,Ie(l,.78),[[-114,74,39,0,-62],[-51,138,86,0,-65],[21,148,109,0,-45],[93,149,148,0,-9],[148,125,135],[175,65,66]],15);let d=s===1,f=s===2,p=s===3,g=s===5;for(let m of[-1,1])h([[m*115,123,87,29],[m*137,64,73,30],[m*132,20,82,23],[m*128,-28,90,8]],Ie(l,.73));let x=g?25:16;for(let m=0;m<x;m++){let _=(m+.11)*Lt/x,v=q(_),y=U(_),M=v*78+34+13*U(m*3.3),b=(A,T,S,E,R=E)=>[U(_+S)*A,T,q(_+S)*A-8,E,R],w=Ie(m%4?l:u,.97+.46*c());if(f||g){let A=g&&v<.54,T=[b(84,159,.16,29),b(142,106,.04,30),b(146,M,0,20)];if(A){for(let S=1;S<6;S++)T.push(b(167+8*U(S*2),M-S*(39+m%3*5),-.05+.05*U(S*1.6),S===5?8:17));m%3===0&&$(a,Mn,...T[6].slice(0,3),18,10,17)}h(T,w,[y,0,v])}else if(d)h([b(16,156+U(5*_)*7,.18,31),b(111,132+q(_*3)*11,.09,39),b(144,M+17,0,30),b(125,M-34,-.04,6)],w,[y,0,v]);else if(v<.65){let A=p?-169:-63,T=38+c()*21;h([b(99,138,-.14,45),b(142,119,.03,T),b(175,M+60,.088,T*.94),b(p?172:166,M+22,-.036,T*.76),b(p?154:153,M+A+(p?0:19*U(m*4.9)),-.192,24),b(p?181:171,M+A-19,-.33,5)],w,[y,0,v])}}if(f){$(a,l,0,165,-128,101,92,96,!0);for(let m=0;m<7;m++){let _=m*Lt/7;h([[28*U(_),133,-96+35*q(_),30],[74*U(_),157,-121+72*q(_),37],[57*U(_+.5),224,-147+62*q(_+.5),33],[0,237,-139,15]],Ie(l,1+.28*(m%2)))}Ne(a,Mn,[[118,91,79,0,-106],[135,87,77,0,-116]])}if(s===0||p){let m=[[[33,94,56,53],[-19,167,89,58],[-84,162,134,39],[-104,120,138,34],[-134,98,141,26],[-159,120,129,6]],[[-33,122,87,39],[16,134,98,29],[60,149,114,33],[112,182,84,39],[157,164,60,29],[144,126,59,10]],[[43,139,67,39],[81,132,120,32],[117,109,122,33],[135,64,92,21],[130,32,83,3]],[[9,128,13,45],[1,195,64,46],[-51,218,49,37],[-97,175,-16,21]],[[42,142,-4,37],[95,178,-19,46],[132,149,-63,40],[163,114,-61,8]],[[-35,149,-51,30],[-88,174,24,52],[-140,150,40,38],[-164,100,69,29],[-154,71,83,5]],[[-48,138,139,25],[-85,115,161,31],[-87,68,182,19],[-128,39,174,14],[-157,-22,178,11],[-138,-63,172,8],[-106,-51,171,3]],[[-132,93,73,15],[-210,99,130,26],[-232,42,139,16],[-209,22,148,11],[-189,43,142,4]]];for(let[_,v]of m.entries())h(v,Ie(_===1||_===5?u:l,_===6?.78:1.26));if(p||(h([[105,83,33,33],[159,87,65,34],[193,114,69,36],[237,100,57,24],[259,55,59,3]],Ie(l,1.12)),h([[112,30,-62,29],[182,20,-41,35],[206,57,-8,24],[191,81,7,4]],l),h([[-83,159,62,43],[-170,185,111,36],[-196,146,140,31],[-136,97,169,20],[-143,66,185,6]],Ie(l,1.32))),p)for(let _ of[-1,1])h([[_*148,57,47,26],[_*158,-12,91,31],[_*145,-95,109,23],[_*158,-152,73,14],[_*181,-164,67,3]],u)}}var cd=new Map;function ld(n,t,e){let i=[n,t,e].join("/");if(cd.has(i))return cd.get(i);let s=64,r=384,a=Ue(842),o=[n,t].map(u=>new Gt(u).getRGB({},Je)),l=new Uint8Array(s*r*4);for(let u=0;u<r;u++)for(let d=0;d<s;d++){let f=d/s,p=(u-309)/48,g=Math.abs(f-.5)+Math.abs(p-.5),x=0;p>=0&&p<1?e==="diamonds"?x=g<.38?1:0:e==="borderedDiamonds"?x=p<.14||p>.86||g<.36?1:0:x=p>.82||f<.13||f<.77&&p<.18||f>.64&&f<.77&&p<.64||f>.28&&f<.7&&p>.45&&p<.64||f>.28&&f<.41&&p>.29&&p<.61?1:0:e==="band"&&(p<-.22&&p>-.43||p>1.17&&p<1.26)&&(x=1);let{r:m,g:_,b:v}=o[x],y=e==="borderedDiamonds"?255:255-a()*34-(u+d)%2*14;l.set([m*y,_*y,v*y,255],4*(u*s+d))}let c=new rs(l,s,r);c.colorSpace=Je,c.wrapS=ss,c.generateMipmaps=!0,c.magFilter=An,c.minFilter=Ai,c.needsUpdate=!0;let h=new ii({map:c,vertexColors:!0,roughness:.98,flatShading:e==="key"||e==="band",side:Re});return cd.set(i,h),h}function Pg(n,t,e,i,s,r,a){let o=[],l=[],c=[],h=[];i.forEach((g,x)=>{for(let m=0;m<=e;m++){let[_,v,y,M]=a(m/e,g);if(o.push(_,v,y),l.push(M,M,M),c.push(m/e*r,g),x&&m){let b=x*(e+1)+m;h.push(b-e-2,b-1,b,b-e-2,b,b-e-1)}}});let u=new Me;u.setIndex(h);let d=new re(o,3);d.setUsage(Bc),u.setAttribute("position",d),u.setAttribute("color",new re(l,3)),u.setAttribute("uv",new re(c,2));let f=bn(n,u,s);f.name=t;let p=d.array.slice();return u.computeBoundingSphere(),u.boundingSphere.radius+=.39,{pos:d,rest:p,refresh(){d.needsUpdate=!0,(!s.flatShading||!u.attributes.normal)&&u.computeVertexNormals()}}}var X0=n=>n*n*(3-2*n),Ig=n=>Math.sign(n)*Math.abs(n)**.79;function Lg(n,{fit:t,colors:e,clothing:i}){let{hips:s,depth:r,waist:a,leg:o}=t,l=i.top==="bordered",c=l?.27:.216,h=[0,.095,.21,.33,.475,.62,.76,.88,1],{cloth:u,scarf:d}=e,f=l?"band":"key",p=[];function g(_){let v=_?ld("#834326","#c08148","diamonds"):ld(u,d,f),y=Pg(n,_?"Apron":"Tunic hem",_?13:38,h,v,_?6:22,(M,b)=>{let w=_?(M-.5)*1.71:M*Lt,A=.052*U(9*w+2.31*b)+.028*q(6*w-b)+.024*U(15*w-b*3),T=1+A*(.62+.38*b),S=X0(fo((b-.09)*1.83)),E=a*1.035+(s*.53+o*.111+.016-a*1.035)*S+.013*b,R=r*(.946+.352*b),F=T*(_?1.086:1);return[Ig(U(w))*E*F,.08-(c+.08)*b+.009*U(3*w+1)*b,Ig(q(w))*R*F,.53+.48*b+A*3.71]});p.push(y)}g(!1),i.top==="apron"&&g(!0);let x=NaN,m=NaN;return(_,v)=>{if(!(Math.abs(_-x)+Math.abs(v-m)<25e-5)){x=_,m=v;for(let y of p){let{rest:M,pos:b}=y;for(let w=0;w<M.length;w+=3){let A=M[w],T=M[w+1],S=M[w+2],E=S<0?-1:1,R=Math.max(0,E*_),F=Math.max(0,E*v),D=Math.max(R*X0(fo(.84-A/(s*1.27))),F*X0(fo(.84+A/(s*1.27)))),k=fo((.056-T)/(.056+c)),N=U(D),Z=fo(Math.abs(S)/r),O=N*k;b.array[w]=A*(1+.05*O),b.array[w+1]=T+O*Z*(.63*Math.abs(S)+.343*c*N),b.array[w+2]=S+E*(O*(.079+c*.73)+.089*Math.max(0,o-1)*N*X0(fo((.069-T)/.057)))*Math.min(1,Math.abs(S)/(.54*r))}y.refresh()}}}}function Dg(n,{fit:t,colors:e}){let{shoulder:i,depth:s}=t,r=Array.from({length:16},(l,c)=>c/15),a=ld(e.scarf,e.cloth,"borderedDiamonds"),o=Pg(n,"Mantle",36,r,a,16,(l,c)=>{let h=l*2-1,u=q(h*14+.48*U(c*3+h))+.34*U(24*h+c),d=1-Math.exp(-c*19),f=i*(.66+.18*d+.17*c)+.092*c;return[h*f,.639-c*(.834-.072*h*h)+.009*u*c,-s*(1.056+.234*d-.179*h*h)-.052*c-.019*u*d,.8+.16*u+.086*c]});return(l,c,h,u)=>{let{pos:d,rest:f}=o;for(let p=0;p<r.length;p++){let g=r[p],x=g*g,m=.085+.23*c+.21*h+.048*U(2.6*l-4*g)+.061*c*q(u*2-4*g);for(let _=0;_<=36;_++){let v=(p*37+_)*3,y=U(l*3+_*.34-g*4);d.array[v]=f[v]+x*(.031*U(l*1.77-g*4)+c*.056*U(u-3*g)),d.array[v+1]=f[v+1]+x*(m*m*.56+.012*y),d.array[v+2]=f[v+2]-x*(m+.039*y)}}o.refresh()}}function cM(n,{fit:t}){let{waist:e,depth:i}=t;Ne(n,Yi,[[.066,e*1.108,i*1.031,0,0,.7],[.078,e*1.124,i*1.05],[.125,e*1.114,i*1.041],[.134,e*1.095,i*1.041,0,0,1.3]],18);let s=H(n,-.012,.099,i*1.066,-.054);s.scale.setScalar(.834);for(let r of[-1,1])G(s,Mn,0,r*.029,0,.092,.011,.012),G(s,Mn,r*.042,0,0,.012,.059,.012),G(s,r>0?Ns:Nn,r*.071,0,-.009,.01,.062,.019);G(s,Ns,.024,0,.009,.044,.007,.008);for(let r=0;r<3;r++){let a=.46+.122*r;$(n,Mn,U(a)*e*1.124,.106,q(a)*i*1.055,.0058)}}function lM(n,{fit:t,look:e}){let{waist:i,shoulder:s,depth:r}=t,a=i+.054,o=r*.741;for(let c of[-1,1]){let h=e.form&&c>0?.035:0,u=[[-s*.679,.59,r*.756],[-s*.51,.452,r*.994+h],[-s*.21,.361,r*1.14+h],[-.003,.298,r*1.15+h*.48],[i*.41,.223,r*1.126],[i*.748,.163,r*1.055],...c>0?[[a-.026,.122,o+.019],[a+.009,.087,o+.014]]:[[i*.952,.128,r*.58],[i*1.104,.108,r*.29],[i*1.122,.097,-r*.17],[a-.012,.074,-o+.032]]];ji(n,Nn,u.map(([d,f,p],g)=>[-1,-.84,.84,1].map((x,m)=>[d+x*(g>5?.009:.021)*t.arm**.32,f+x*(g>5?.021:.014)*t.arm**.32,(p+(m===1||m===2?.017:.014)-(c<0?.019:0))*c,[.41,.94,.76,.35][m]])))}let l=H(n,a,-.007,o,1.196);l.rotation.z=.19,l.scale.set(.744*t.arm**.37,1.072,.75*t.arm**.44);for(let c=-4;c<=4;c++)G(l,Ie(Nn,1.71),c*.021,.011,.077-.017*Math.abs(c/4)**1.7,.009,.003,.004);for(let c of[-.024,.024])G(l,Mn,c,.119,.034,.005,.055,.008);for(let c of[.092,.147])G(l,Ns,0,c,.034,.051,.006,.008);G(l,Nn,0,.12,.027,.043,.062,.014),l.rotation.x=-.066,Ne(l,Yi,[[-.104,.086,.038],[-.087,.121,.057],[.058,.117,.057],[.089,.105,.041]],10),Ne(l,Nn,[[-.013,.106,.048,0,.021,.7],[.012,.125,.057,0,.019],[.084,.121,.055,0,.016,1.12],[.101,.104,.044,0,.004]],10),G(l,Yi,0,-.019,.076,.041,.11,.014),G(l,Mn,0,-.026,.084,.038,.031,.009),G(l,Ns,0,-.023,.088,.025,.014,.006);for(let c of[-1,1])$(l,Mn,c*.089,.017,.058,.006)}function hM(n,{colors:t,fit:e,look:i,clothing:s}){let{cloth:r,skin:a}=t,{arm:o,waist:l,shoulder:c,depth:h,neck:u}=e;if(Ne(n,r,[[.081,l*.98,h*.964,0,0,.64],[.125,l*1.072,h*1.032,0,0,.66],[.158,l*1.18,h*1.11,0,0,1.045],[.198,l*1.092,h*1.074],[.248,l*1.039,h*1.035],[.341,c*.918,h*1.099,0,.01],[.424,c,h*1.126,0,i.form?.028:.008],[.512,c*1.036,h],[.572,c*.886,h*.836,0,-.003,.9],s.neck?[.612,.107,.101,0,-.002,.74]:[.608,.104*e.head,.09*e.head,0,-.006,.8]],18,([d,f,p,g],x,m,_)=>{let v=[0,0,1,.882,.81,.54,.36,.23,.3,0][m],y=U(7*x+m*1.12)*.084+U(5*x-m*.42)*.066;return[d*(1+v*y),f+v*(U(x*3+m)*.026+q(x*5)*.016),p*(1+v*y),g*(1+v*y*2.82)*(m===7?.7:m===6?.86:1)]}),Ne(n,a,[[.537,.102,.098,0,0,.71],[.608,.106*e.head,.092*e.head,0,-.006,.86],[.65+u,.085*e.head,.085*e.head,-.014,.013,.56],[.705+u,.08*e.head,.085*e.head,-.014,.014,.51]],12,([d,f,p,g],x,m)=>[d,f,p,g*(.91+.14*q(4*x+m*.65))]),s.top==="apron"){let d=[[.086,l*.854,h*1.047],[.154,l*.921,h*1.117],[.251,l*.866,h*1.183],[.435,c*.55,h*1.157],[.473,c*.49,h*1.136]];ji(n,Nn,d.map(([f,p,g])=>[-1,-.54,0,.54,1].map(x=>[x*p,f,g*(1-.285*x*x)+(f<.2?.006:i.form?.042:.014)])));for(let f of[-1,1])Se(n,Yi,[[f*c*.475,.426,h*1.022+(i.form?.044:.018),.021,.009],[f*c*.52,.515,h*.935,.021,.008],[f*c*.55,.573,h*.71,.021,.008],[f*c*.56,.604,0,.021,.009],[f*c*.55,.573,-h*.75,.021,.009],[f*c*.52,.51,-h*.93,.021,.009],[f*c*.503,.404,-h*1.026,.021,.009],[f*l*.651,.251,-h*.91,.021,.009],[f*l*.722,.108,-h*.847,.021,.009]]),$(n,Mn,f*c*.375,.447,h*.977+(i.form?.048:.029),.009)}}function uM(n,{fit:t,colors:e,clothing:i}){let{shoulder:s,depth:r}=t,{scarf:a}=e;Ne(n,Ie(a,.92),[[.518,s*.79,r*1.07,0,-.015,.52],[.565,s*.941,r*1.194,0,-.012,.87],[.617,s*.901,r*1.183,0,-.015,.93],[.641,s*.74,r*1.052,0,-.006,1.06],[.642,.089*t.head,.094*t.head,0,-.002,.81]],20,([u,d,f,p],g,x)=>[u,d-.021*q(g)+.009*U(3*g+x*.5),f,p]);let o=i.neck==="sash"?.62:1,l=[[.63,.063,.01,.5],[.88,.153,.022,.61],[1,.169,.018,.74],[1.04,.133,.02,1.11],[.989,.109,.003,.86],[.968,.116,-.031,.52],[1.017,.079,-.04,.93],[.936,.049,-.04,1.16],[.834,.045,-.023,.82],[.821,.023,.018,.92],[.776,.005,.018,1.17],[.69,.003,.01,.79],[0,.032,0,.49],[0,.086,0,.47]].map(([u,d,f,p],g)=>Array.from({length:24},(x,m)=>{let _=m*Lt/24,v=U(_),y=q(_),M=Math.max(0,y),b=Math.max(0,-y),w=U(5*_+g*.31)*.029+.032*q(3*_+g*.5),A=u*(1+w),S=.642+.041*v**6+.046*b+.014*U(3*_+.25)+.009*q(6*_)+f*v*M*1.43-d*o*(.376+.82*M**3),E=u?s*A*1.067:t.head*.078,R=u?r*A*(1.364+.063*M):t.head*.079;return[v*E,S,y*R,p*(.938+w*2)]}));if(Zi(n,a,[...l,l[0]],{cap:!1}),i.neck==="shawl")for(let u of[-1,1])ji(n,Ie(a,u===1?.96:.68),[0,.17,.45,.78,1].map(d=>[-1,-.64,-.21,.25,.74,1].map((f,p)=>[s*(.731+d*.209)+(.009+.056*d)*f+u*.022*d,.563-d*(u===1?.185:.231)+.008*f,r*(1.024-.134*d)+.003+.063*Math.min(1,3*d)+d*(u*.018+.025*q(6*f+.91*d)),[.73,1.09,.9,.64,.96,.77][p]])));let c=H(n,s*.754,.563,r*1.082+.037,.747);$(n,Ie(a,.844),s*.674,.567,r*.924,.053,.045,.039,!0);let h=Wt(s/.29,.78,1.17);c.scale.set(h,h,h*.72),c.rotation.x=-.245,$(c,Yi,0,0,0,.054,.057,.024,!0),$(c,Mn,0,0,.008,.049,.052,.025,!0),$(c,Ns,-.004,.004,.018,.039,.041,.022,!0),$(c,Mn,-.004,.002,.021,.033,.035,.022,!0);for(let u=0;u<10;u++)$(c,Ns,.024*U(u*Lt/10),.024*q(u*Lt/10),.037,.003)}function kg(n,t){let{clothing:e,colors:i,fit:s}=t;if(Zn(n,e.top,a=>{hM(a,t),cM(a,t),e.bag&&lM(a,t),e.neck&&uM(a,t)}),e.neck==="mantle")return Dg(n,t);if(!e.neck)return()=>{};let r=H(n,s.shoulder*.55,.617,-s.depth*.99);return Zn(r,"Scarf ends",a=>{for(let o of[1,-1]){let l=[0,.22,.63,.87,1].map(c=>[-1,-.64,-.18,.27,.74,1].map((h,u)=>[(.045+.013*c)*h-.057*c+o*.017*c,-c*(o===1?.224:.183)-.022*h*c,-.008-.082*c+.019*q(h*6+c)+o*.012,u%2?.81:1]));ji(a,Ie(i.scarf,o>0?.71:1.04),l)}}),(a,o,l,c,h)=>{r.rotation.x=.068+.159*o+.241*l+.044*U(a*3.2+c)*(.45+.55*o),r.rotation.z=.044*h*o}}function Gs(n,t={},{ground:e=!0,motion:i={}}={}){let s=Z1(t),{fit:r}=s,a=H(n),o=H(a),l=H(o),c=H(l);o.scale.setScalar(r.height),c.scale.y=r.torso;let h=H(c,-.014,.626+r.neck+.148*r.head,.031);h.scale.y=r.cranium;let u=H(h);u.name="Lids",h.name="Head",h.userData.unit=r.head*.001;let d=Zn(h,"Expression",v=>{Zn(h,"Portrait",y=>{Cg(y,s,u,v),Rg(y,s)})}),f=G1(h,u,d,s);zt(u);let p=kg(c,s),g=Lg(l,s),x=[-1,1].map(v=>d1(c,v,s)),m=[-1,1].map(v=>p1(l,v,s));e&&hs(a,0,.018,0,1.032,.559);let _=M1({pelvis:l,torso:c,head:h,eyes:u,arms:x,legs:m,drape:g,tail:p,fit:r},i);return _(0,0),{root:a,face:f,motion:i,rig:{arms:x,legs:m,drape:g,torso:c,head:h,pelvis:l,fit:r},animate(...v){for(let y of x)y.relax();_(...v)},angle(v){Eg({arms:x,torso:c,head:h},v)},grip(v,y,M){return x[v==="left"?1:0].grip(y,M)},carryTorch(v,y=vt(0,1,0)){let{joint:M,fore:b}=x[1];return M.rotation.set(-.37+.025*Math.sin(v*3.12),-.23,.44),b.rotation.set(-1.72+.032*Math.cos(v*2.71),.07,.05),x[1].grip(y,.043)},reachForward(v){for(let{a:y,joint:M,fore:b,wrist:w}of x)M.rotation.x=-.5*v,M.rotation.z=y*(.12-.36*v),b.rotation.x=-.32-.87*v,w.rotation.z=y*1.3*v},coverEars(v){for(let{a:y,joint:M,fore:b,wrist:w}of x){let A=vt(0,-1,0),T=M.quaternion.clone(),S=T.clone().setFromUnitVectors(A,vt(.165*y,-.022,.27).normalize()),E=T.clone().setFromUnitVectors(A,vt(-.174*y,.174,-.173).normalize()),R=T.clone().setFromUnitVectors(A,vt(-.29*y,.87,-.36).normalize());M.quaternion.slerp(S,v),b.quaternion.slerp(S.invert().multiply(E),v),w.quaternion.slerp(E.invert().multiply(R),v)}},height:r.height*(.92+c.scale.y*(h.position.y+r.head*.239)),sockets:{head:h,torso:c,pelvis:l,rightHand:x[0].wrist,leftHand:x[1].wrist,rightFoot:m[0].foot,leftFoot:m[1].foot}}}function Ug(){let n=new Cs,t=new Is(-1,1,1,-1,.1,25),e=document.createElement("canvas");e.width=e.height=768;let i=e.getContext("2d"),s=i.createRadialGradient(301,270,19,330,328,612);s.addColorStop(0,"#f6e2d1"),s.addColorStop(.67,"#e5cab6"),s.addColorStop(1,"#c59e89"),i.fillStyle=s,i.fillRect(0,0,768,768),n.background=new En(e),n.background.colorSpace=Je;let r=new Wi("#fff0da",2.84);r.position.set(2.37,5.3,5.4),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-2.65,right:2.65,top:2.6,bottom:-2,near:1,far:15}),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-26e-5,r.shadow.normalBias=.0045;let a=new Wi("#ffd39e",2.41);a.position.set(-3,4,-4),n.add(r,a,new Rs("#f8f5ff","#f1b891",1.61));let o=new ge(new ln(16,16),new Rc({opacity:.222,color:"#744b32",depthWrite:!1}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o);let l=1,c=new ge(new Gi(.439,.467,64),new ke({color:11032366,side:Re}));c.rotation.x=-Math.PI/2,c.scale.y=1.36,n.add(c);let h=1.29;function u(f){let p=t.left+f/innerWidth*(t.right-t.left),g=1+Math.round(p/h);if(g>=0&&g<=2)return g}function d(f,p,g,x,m){c.visible=m!==void 0,c.visible&&c.position.set((m-1)*h,.009,0);let _=innerWidth,v=innerHeight,y=document.getElementById("editor").getBoundingClientRect(),M=y.width>_*.74?_:y.left,b=document.getElementById("preview").getBoundingClientRect().top;l+=(1-Math.exp(-18*x))*(g-l);let w=Math.min(b/(p+.263),M/(c.visible?4.05:1.84))/l,A=Wt(1-l,0,.74)*p*.522,T=p*.5+A;t.left=-.5*M/w,t.right=t.left+_/w,t.top=b*.5/w,t.bottom=t.top-v/w,t.position.set(0,T+.478,6),t.lookAt(vt(0,T,0)),t.updateProjectionMatrix(),f.render(n,t)}return{scene:n,render:d,spacing:h,pickBuild:u}}function fM(n){let t=H(n);$(t,"#efefdb",0,0,0,.09,.085,.256),$(t,"#fff7da",0,.072,.18,.068),ut(t,"#f8b643",[0,.053,.215],[0,.045,.339],.036,.005,5),Kt(t,"#e5eee8",[[0,0,-.12],[-.11,.024,-.374],[.106,.035,-.374]]),zt(t);let e=[-1,1].map(i=>{let s=H(t);return Kt(s,"#e9e4ce",[[0,0,.141],[i*.35,.095,.06],[0,0,-.107],[i*.35,.095,.06],[i*.32,.057,-.123],[0,0,-.107]]),Kt(s,"#37464a",[[i*.35,.095,.06],[i*.65,.036,-.237],[i*.32,.057,-.123]]),zt(s),s});return(i,s,r,a,o,l)=>{t.position.set(s,r,a),t.rotation.set(0,o,l,"YXZ");let c=.54*U(i*8.83)*Math.max(0,U(i*1.48))**2;e[0].rotation.z=-c,e[1].rotation.z=c}}function dM(n,t){let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d"),s=i.createRadialGradient(32,32,1,32,32,31);s.addColorStop(0,"#fff"),s.addColorStop(1,"#fff0"),i.fillStyle=s,i.fillRect(0,0,64,64);let r=new Me,a=[[41,3,-11.92],[44.12,1.38,-5.76],[95,Oe(95,35.81)+.46,35.81],[3,Oe(3,-50)+10.22,-50]],o=new Qe(new Float32Array(a.length*12*3),3);r.setAttribute("position",o);let l=new Qe(new Float32Array(o.count),1);r.setAttribute("density",l);let c=new $r({color:"#e5dfd1",map:new En(e),transparent:!0,size:1.69,depthWrite:!1});c.onBeforeCompile=u=>{u.vertexShader=`attribute float density; varying float fade;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 fade=density;`),u.fragmentShader=`varying float fade;
`+u.fragmentShader.replace("#include <map_particle_fragment>",`#include <map_particle_fragment>
 diffuseColor.a*=fade;`)};let h=new ur(r,c);return h.frustumCulled=!1,n.add(h),u=>{c.opacity=1-t.value*.73;for(let[d,[f,p,g]]of a.entries())for(let x=0;x<12;x++){let m=(x/12+u*.257)%1;o.setXYZ(d*12+x,f+m*m*2.89+.22*U(x+u*2)*m,p+m*3.19,g+.54*m+.19*q(x+u*1.43)*m),l.setX(d*12+x,.29*U(m*3.14)*(1-m))}o.needsUpdate=l.needsUpdate=!0}}function Ng(n,t){let e=dM(n,t),i=Array.from({length:9},()=>fM(n)),s=Ue(445),r=new Me,a=[];for(let h=0;h<210;h++)a.push(s()*25,s()*4,s()*25);r.setAttribute("position",new re(a,3));let o=new ur(r,new $r({color:"#ffeb97",onBeforeCompile(h){h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=1.-smoothstep(.065,.49,length(gl_PointCoord-.5));`)},size:.038,transparent:!0,opacity:.68,depthWrite:!1}));n.add(o);let l=new vn({uniforms:{night:t},side:Cn,depthWrite:!1,vertexShader:`varying vec3 direction;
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
     }`}),c=bn(n,new to(66,32,16),l);return c.castShadow=c.receiveShadow=!1,c.renderOrder=100,c.frustumCulled=!1,(h,u)=>{Wc.value=h,c.position.copy(u),e(h),o.material.opacity=.68+.28*t.value,o.material.size=.052+.036*t.value;let d=r.attributes.position;for(let f=0;f<d.count;f++){let p=f*3,g=(v,y)=>v-25*Math.round((v-y)/25),x=g(a[p]+.64*h+.27*U(h+f),u.x),m=g(a[p+2]+.17*h+.23*q(f*.48+h),u.z),_=Oe(x,m)+a[p+1]+U(f+h)*.24;d.setXYZ(f,x,x>46||Math.abs(m)>22?_:-4,m)}d.needsUpdate=!0,o.frustumCulled=!1;for(let f=0;f<i.length;f++){let p=h*(.22+.014*f)+f*1.8,g=-6+q(p)*(9+f%3),x=(f<4?0:f<7?-39:39)+U(p)*13;i[f](h+4*f,g,4.51+t.value*18+.61*(f%4)+1.26*q(p*2),x,Math.atan2(-U(p)*(9+f%3),q(p)*13),.24+.09*U(p*3))}}}var ll={Kore:{speed:1.24,stops:[[1.82,8.97,.3,1.55],[-2.62,8.93,3.2,-1.38],[-1.34,5.62,2.2,-2.69],[2.17,4.11,1.2,0],[5.97,9.31,3.7,0]]},Doros:{speed:1.31,stops:[[4.11,-2.38,2.1,-1.94],[.88,-.63,1,-1.37],[-1.43,.16,4.1,-.96],[.68,-1.53,1.54,.78]]},Phaon:{speed:1.47,stops:[[9.21,1.28,.2,1.57],[13.34,2.36,.46,1.31],[19.73,1.74,2.23,2.67],[24.58,5.23,.4,0],[21.7,10.39,5,0],[22.79,1.02,.7,-1.56],[15.42,2.41,.4,-1.6]]},Cleo:{speed:1.21,stops:[[41.26,-8.62,3.4,Math.PI],[41.89,-5.69,2.7,1.5],[37.08,-3.44,1,-1.2],[37.63,-8.31,3.1,2.71]]},Simo:{speed:1.54,stops:[[36.1,5.32,.8,Math.PI],[36.54,-1.07,1,1.54],[44.43,1.5,3.17,1.4],[37.18,2.24,.8,0],[38.74,9.91,5.8,.82]]},Lydos:{speed:1.28,stops:[[11,-32,1.23,.62],[16.2,-30.58,4.7,0],[21,-34.92,.5,1.24],[30,-36.52,3.14,1.57],[19.3,-33.47,1.07,-1.67]]},Thessa:{speed:1.16,stops:[[47.61,13.6,2.51,1.52],[48.62,6.27,.88,1.46],[57.71,6.17,.4,0],[58.66,14.32,4.19,-1.67],[57.31,24.08,2.95,-1.34],[50.07,23.17,1.33,Math.PI]]},Melas:{speed:1.42,stops:[[66.7,-28,1.48,1.48],[82.32,-27.96,3.1,1.91],[87.56,-31.69,2.91,Math.PI],[82.53,-27.63,.35,-1.58]]},Tima:{speed:1.39,stops:[[33.67,32,.41,-1.57],[22.3,33.01,2.7,0],[17.57,36.16,2.3,-1],[24.12,42.26,.62,1.57],[38.14,43.71,4.9,.22]]}},fs=([n,t],[e,i])=>Math.hypot(e-n,i-t),Ba=([n,t],[e,i],s)=>[n+s*(e-n),t+s*(i-t)];function Fg(n,t){let e=[t[0]];for(let s=1;s<t.length-1;s++){let r=t[s-1],a=t[s],o=t[s+1],l=fs(r,a),c=fs(a,o),h=Math.min(.78,.41*l,.41*c);if(h<.05){e.push(a);continue}let u=Ba(a,r,h/l),d=Ba(a,o,h/c),f=[u];for(let p=1;p<=6;p++){let g=p/6;f.push(Ba(Ba(u,a,g),Ba(a,d,g),g))}f.every((p,g)=>n.clear(g?f[g-1]:e.at(-1),p))&&n.clear(d,o)?e.push(...f):e.push(a)}e.push(t.at(-1));let i=[0];for(let s=1;s<e.length;s++)i.push(i[s-1]+fs(e[s-1],e[s]));return{length:i.at(-1),at(s){for(let r=1;r<e.length;r++)if(i[r]>s)return Ba(e[r-1],e[r],(s-i[r-1])/(i[r]-i[r-1]));return e.at(-1)}}}function pM(n,t,e,i){let s=fs(t,e);if(s<.86||s>2.32||fs(i,e)<1.3)return;let r=(e[0]-t[0])/s,a=(e[1]-t[1])/s,l=(i[0]-t[0])*a-(i[1]-t[1])*r<0?-1:1;for(let c of[l,-l]){let h=g=>[e[0]+r*g+c*a*1.04,e[1]+a*g-c*r*1.04],u=h(-.54),d=h(.62);if(!n.clear(t,u)||!n.clear(u,d)||!n.clear(d,i))continue;let f=Fg(n,[t.slice(),u,d,i]),p=!0;for(let g=0;g<=f.length;g+=.071)if(fs(f.at(g),e)<.88){p=!1;break}if(p)return f}}function Og(n,{stops:t,speed:e}){let i=t.map(([c,h],u)=>{let[d,f]=t[(u+1)%t.length];return Fg(n,[[c,h],...n.route([c,h],[d,f])])}),s=0,r=0,a=t[0][2],o=0,l=null;return(c,h,u,d)=>{let f=c.point,p=c.root.rotation.y;if(d)return o=0,[0,p];let g=l??i[s],x=[u.x,u.z],m=fs(x,f);!l&&a<=0&&m<2.32&&fs(x,g.at(r+m))<.82&&(l=pM(n,f,x,g.at(g.length)),l&&(g=l,r=0));let v=(A=>{let[T,S]=g.at(r+A);return Math.atan2(T-f[0],S-f[1])})(.42);if(a>0)return a-=h,[0,a<.235?v:t[s][3]];let y=g.length-r,M=Fn(p,v);o=Math.min(e,o+h*2.83,Math.sqrt(4.2*y));let b=Math.min(y,o*h*Math.max(0,Math.cos(M))),w=g.at(r+b);return fs(x,w)<.805&&fs(x,w)<m?(o=0,[0,Math.atan2(u.x-f[0],u.z-f[1])]):(r+=b,f[0]=w[0],f[1]=w[1],y-b<1e-6&&(l=null,r=o=0,s=(s+1)%t.length,a=t[s][2]),[b,v])}}var Bg="#32303a",q0="#9e422d",Mo="#f0d19b";function zg(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t;let s=i.getContext("2d");e(s);let r=new En(i);return r.colorSpace=Je,r.anisotropy=4,new ii({map:r,transparent:!0,roughness:1,depthWrite:!1})}function mM(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,1),n.fillStyle=Bg,n.strokeStyle=Bg,n.lineWidth=10,n.lineCap="round";let s=new Path2D("M -9 -55 L 13 -55 L 8 -15 L 26 8 L -21 8 L -8 -15 Z M -9 -54 L -6 -69 L 4 -69 L 4 -54 M -11 -68 Q -14 -86 9 -83 L 15 -71 L 11 -71 L 10 -64 Z");n.fill(s),n.stroke(new Path2D("M -8 5 L -18 35 L -39 54 L -32 56 M 11 4 L 29 22 L 27 56 L 36 56 M -6 -48 L -29 -37 L -33 -69 M 6 -48 L 31 -30 L 46 -50")),n.fill(new Path2D("M 35 -70 L 35 -64 Q 8 -63 39 -25 L 33 -22 L 55 -22 L 49 -25 Q 80 -63 53 -64 L 53 -70 Z")),n.strokeStyle=Mo,n.lineWidth=2,n.stroke(new Path2D("M -18 3 L 20 3 M 31 -49 L 58 -49 M 5 -75 L 8 -75")),n.restore()}function Vg(n,t,e,i,s){let r=zg(1024,256,a=>{a.fillStyle=q0,a.fillRect(0,208,1024,46),a.fillStyle=Mo;for(let o=0;o<20;o++)a.save(),a.translate(o*52,212),a.fill(new Path2D("M0 0 H47 V36 H12 V14 H31 V22 H21 V28 H38 V8 H7 V36 H0 Z")),a.restore();for(let o=0;o<7;o++)mM(a,64+o*146,123,o<4?1:-1)});bn(n,new ln(s,s/4),r,t,e,i).castShadow=!1}function Hg(n,t,e){let i=zg(768,768,r=>{r.translate(384,384);let a=(l,c)=>{r.fillStyle=c,r.beginPath(),r.arc(0,0,l,0,Lt),r.fill()};a(382,q0),a(373,Mo),a(364,q0),a(293,Mo),a(281,q0),a(274,Mo),r.fillStyle=Mo;for(let l=0;l<28;l++)r.rotate(Lt/28),r.fill(new Path2D("M -35 302 H 34 V 355 H -16 V 322 H 9 V 333 H -5 V 344 H 22 V 313 H -24 V 355 H -35 Z"));for(let l=0;l<2;l++)r.rotate(pt),r.fillStyle="#344256",r.fill(new Path2D("M -203 10 Q -137 -54 -70 -68 Q 30 -113 95 -58 L 147 -91 L 128 -51 Q 168 -47 217 40 Q 158 -8 66 -9 Q 49 25 2 34 L 17 -5 Q -70 7 -124 7 L -168 3 L -201 21 Z M 187 16 Q 230 -5 246 14 L 213 35 L 207 78 L 182 42 Z")),r.fillStyle=Mo,r.fillRect(-137,-18,9,8),r.translate(0,116);r.resetTransform();let o=Ue(53);for(let l=0;l<768;l+=8)for(let c=0;c<768;c+=8)r.fillStyle=o()>.5?"#ffffff14":"#602b0619",r.fillRect(l,c,8,8),r.fillStyle="#9e83665c",r.fillRect(l,c,1,8),r.fillRect(l,c,8,1)}),s=bn(n,new Kr(1.88,72),i,t,.011,e);return s.rotation.x=-pt/2,s.castShadow=!1,s}function hl(n){let t=Ue(),e=new Uint8Array(256*256);for(let s=0;s<e.length;s++)e[s]=t()*255;let i=new rs(e,256,256,ga);i.magFilter=An,i.minFilter=sf,i.generateMipmaps=!0,i.wrapS=i.wrapT=ss,i.needsUpdate=!0,n.onBeforeCompile=s=>{s.uniforms.sand={value:i},s.uniforms.weather=Wc,s.vertexShader=`varying vec3 local; varying vec3 worldAt; varying vec3 facet;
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
 diffuseColor.rgb*=(.862+freckles)*(1.-vec3(.139,.109,.067)*smoothstep(.51,.93,cover));`)}}var Gg=Ka.flatMap((n,t)=>n.slice(1).map(([e,i],s)=>{let[r,a]=n[s],o=e-r,l=i-a;return{x:r,z:a,a:o,b:l,len:o*o+l*l,r:t<4?1.47:1}}));function To(n,t){let e=20;for(let i of Gg){let s=n-i.x,r=t-i.z;if(Math.abs(s)>Math.abs(i.a)+e+2||Math.abs(r)>Math.abs(i.b)+e+2)continue;let a=Wt((s*i.a+r*i.b)/i.len,0,1);e=Math.min(e,Math.hypot(s-a*i.a,r-a*i.b)-i.r)}return e}var ul=(n,t,e)=>Object.values(lu).some(([i,s,r])=>Math.hypot(i-n,s-t)<r+e),So=-10,wo=-80,za=136,Va=160;function gM(n){let t=document.createElement("canvas"),e=16;t.width=za*e,t.height=Va*e;let i=t.getContext("2d",{willReadFrequently:!0}),s=Ue(3929);i.scale(e,e),i.translate(-So,-wo);function r(l,c,h,u){let d=i.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,u),d.addColorStop(.44,u+"aa"),d.addColorStop(1,u+"00"),i.fillStyle=d,i.fillRect(l-h,c-h,2*h,2*h)}i.fillStyle="#afaa5d",i.fillRect(So,wo,za,Va);for(let l=0;l<5200;l++){let c=So+za*s(),h=wo+Va*s(),u=s()+.16*q(c*.31)+.19*U(h*.24+c*.32),d=c<3?"#d6b175":c>87&&h>-17&&h<25?"#b9a07b":h<-36&&c>25&&c<71?"#76844c":Math.abs(c-75)<8?"#899c49":u<.36?"#9da355":u<.73?"#b9af60":"#cbaf67";r(c,h,.7+4*s(),d)}for(let[l,c,h]of Object.values(lu))r(l,c,h+1.3,"#c5a265");for(let[l,c,h,u]of tc){i.fillStyle="#bc8f48",i.fillRect(l-h/2,c-u/2,h,u),i.fillStyle="#977039";for(let d=0;d<h;d+=.32)i.fillRect(l-h/2+d,c-u/2,.064,u)}for(let[l,c,h]of No)i.fillStyle="#a57b44",i.fillRect(l-.48,c-h/2,.96,h),i.fillStyle="#98713d",i.fillRect(l-.22,c-h/2,.44,h);i.lineCap=i.lineJoin="round";for(let[l,c]of[[1.25,"#b6985f55"],[.68,"#caa86abf"],[.16,"#d5b278"],[-.42,"#dec08b"]])for(let[h,[u,...d]]of Ka.entries()){i.strokeStyle=c,i.lineWidth=(h<4?2.94:2)+l,i.beginPath(),i.moveTo(...u);for(let f of d)i.lineTo(...f);i.stroke()}for(let{x:l,z:c,a:h,b:u,r:d,len:f}of Gg){i.save(),i.translate(l,c),i.rotate(Math.atan2(u,h));for(let p=0;p<Math.sqrt(f)*29;p++){let g=s()*Math.sqrt(f),x=(s()-.5)*2*d;i.fillStyle=p%3?"#8a5e363b":"#f8dfb78d",i.fillRect(g,x,.046+s()**3*.283,.045+s()*.05)}i.restore()}for(let l=0;l<52500;l++){let c=So+za*s(),h=wo+Va*s();i.fillStyle=l%3?"#77522c27":"#ffedb74a",i.beginPath(),i.ellipse(c,h,.042+.137*s(),.03+.07*s(),s()*Lt,0,Lt),i.fill()}for(let[l,c,h,u]of n){i.save(),i.translate(l,c),i.scale(h,u);let d=i.createRadialGradient(0,0,0,0,0,1.56);d.addColorStop(0,"#442814c9"),d.addColorStop(.5,"#52352073"),d.addColorStop(1,"#52352000"),i.fillStyle=d,i.fillRect(-1.56,-1.56,3.12,3.12),i.restore()}let a=new En(t);a.colorSpace=Je,a.anisotropy=4;let o=new ii({map:a,roughness:1});return hl(o),o}function xM(n,t){let e=gM(t),i=[];for(let s=So;s<So+za;s+=16)for(let r=wo;r<wo+Va;r+=16){let a=[],o=[],l=[];for(let u=0;u<=32;u++)for(let d=0;d<=32;d++){let f=s+d*.5,p=r+u*.5,g=Oe(f,p);if(f<Ce.west&&(g-=Math.min(2,(Ce.west-f)*(p>=Ce.north&&p<=Ce.south?3.2:1.5))),Fo(f,p)&&(g=Math.min(-.061,g)),a.push(f,g,p),o.push((f-So)/za,1-(p-wo)/Va),!d||!u||Hr(f-.25,p-.25))continue;let x=u*33+d;l.push(x-34,x-1,x-33,x-1,x,x-33)}if(!l.length)continue;let c=new Me;c.setAttribute("position",new re(a,3)),c.setAttribute("uv",new re(o,2)),c.setIndex(l),c.computeVertexNormals();let h=bn(n,c,e);h.castShadow=!1,i.push(h)}return i}function yM(n,t){let e=Ue(107),i=new Map,s=new ii({vertexColors:!0,side:Re,roughness:.98});s.onBeforeCompile=o=>{o.uniforms.breeze=t,o.vertexShader=`uniform float breeze; attribute float tip;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     float gust=sin(position.x*.93+position.z*.57-breeze*1.76)+.47*sin(position.z*2.3-breeze*2.8);
     transformed.xz+=tip*vec2(.19,.07)*gust;
   `)};let r=["#7a8935","#a2aa45","#b9ba54","#d4be60","#cc9d44","#89934a","#fff1c1","#c74624","#cf924a","#869b49","#738038","#e8cc71","#ae8241"].map(o=>new Gt(o));function a(o,l,c,h,u,d=!1){let f=Math.floor(o/12)+32*Math.floor(l/12);i.has(f)||i.set(f,{p:[],c:[],t:[]});let{p,c:g,t:x}=i.get(f);function m(_,v,y,M,b,w){p.push(_,v,y),g.push(M.r*b,M.g*b,M.b*b),x.push(w)}for(let _=0;_<u;_++){let v=e()*Lt,y=c*e()*.86,M=c*(.53+e()*.67),b=.033+M*.079,w=o+y*q(v),A=l+y*U(v),T=Oe(w,A)-.021;if(Math.abs(w-qe.x)<4.93&&qe.crossings.some(k=>Math.abs(A-k)<2.31))continue;let S=b*q(v),E=b*U(v),R=r[h],F=w+.36*M*U(v),D=A-.36*M*q(v);if(m(w-S,T,A-E,R,.44,0),m(w+S,T,A+E,R,.55,0),m(F,T+M,D,R,1.29,M),d&&_%3===0){let k=r[d];for(let N of[-1,1])m(F,T+M-.02,D,k,.7,M),m(F+N*S*1.13,T+M+.045,D+N*E*1.13,k,1.2,M),m(F-E,T+M+.042,D+S,k,1,M)}}}for(let o=0;o<24700;o++){let l=-4+117*e(),c=-69+138*e();if(l<47&&c>-22.52&&c<20.54||tr(l,c)<3.1||To(l,c)<-.12||ul(l,c,-.57))continue;let h=Math.abs(l-qe.x)<6,u=h||c<-36&&l>29,d=U(l*.63+c*.14)+U(c*.77-l*.39),f=(.14+.23*e())*(h?1.68:1),p=u?9+o%2:d<0?o%3:2+o%4;if(a(l,c,f,p,6+Math.floor(e()*5),o%7===0?6+o%3:!1),o%15===0&&To(l,c)>1)for(let g=0;g<6;g++){let x=Lt*e(),m=e()*.86;a(l+m*U(x),c+m*q(x),f*1.19,p,7,o%2?6:7)}}for(let[o,l,c,h]of tc)for(let u=0;u<c*h*21;u++)a(o+(e()-.5)*c,l+(e()-.5)*h,.73+e()*.29,u%3?11:12,5);for(let{p:o,c:l,t:c}of i.values()){let h=new Me;h.setAttribute("position",new re(o,3)),h.setAttribute("color",new re(l,3)),h.setAttribute("tip",new re(c,1)),h.computeVertexNormals();let u=bn(n,h,s);u.castShadow=!1}}function Wg(n,t,e){let i={value:0},s=xM(n,t);yM(n,i);let r=mg(n,e);s.push(r);for(let a of qe.crossings){let o=bn(n,new ln(9.12,3.7),new ke({visible:!1}),qe.x,0,a);o.rotation.x=-Math.PI/2,o.castShadow=!1,s.push(o)}return{ground:s,update(a,o){i.value=a,r.material.uniforms.reflection.value=Math.min(1,Math.max(0,(o.x-41)/10)),r.material.uniforms.clock.value=a}}}function Xg(n,t){let e=Ue(82);function i(o,l){let c=[],h=[],u=[];for(let d=0;d<13;d++){let f=d*2.4,p=.15+e()*.51,g=p*U(f),x=p*q(f),m=.75-.72*p+e()*.14;$(o,d%2?"#637536":"#7a893c",g,m-.123,x,.39,.247,.364).rotation.y=f;for(let _=0;_<10;_++){let v=_*2.4+f,y=.38*e(),M=g+y*q(v),b=x+y*U(v),w=m+.074-y*.46,A=_%3?c:h,T=.12*U(v),S=.12*q(v);if(A.push([M,w-.08,b],[M+T,w+.129,b+S],[M-S,w+.08,b+T]),l&&_===0)for(let E=0;E<3;E++){let R=E*Lt/3;u.push([M,w+.079,b],[M+.142*U(R),w+.176,b+.142*q(R)],[M+.11*U(R+1.51),w+.163,b+.11*q(R+1.51)])}}}Kt(o,"#929e46",c),Kt(o,"#b4bb5f",h),l&&Kt(o,"#ffd79c",u)}let s=Array.from({length:4},(o,l)=>{let c=H(null);if(l<2)i(c,l===1);else if(l===2)for(let h=0;h<12;h++){let u=h*2.4,d=.12+e()*.51;$(c,h%3?"#aa8e6d":"#d2b590",U(u)*d,.024,q(u)*d,.068+e()*.14,.05+e()*.11,.117).rotation.y=u}else for(let h=0;h<19;h++){let u=h*2.4,d=.1+e()*.38,f=d*q(u),p=d*U(u),g=.59+e()*.48;Kt(c,h%2?"#839338":"#b1ae47",[[f-.049,-.08,p],[f+.062,-.08,p],[f*1.52,g,p*1.37]]),h%4===0&&(ut(c,"#8d8342",[f,0,p],[f,g,p],.021,.013,4),$(c,"#8b522b",f,g,p,.048,.123,.048))}return zt(c).children[0]}),r=new Map,a=(o,l,c,h)=>{let u=o+4*(Math.floor(l/23)+16*Math.floor(c/23));r.has(u)||r.set(u,{i:o,items:[]});let d=new me().makeRotationY(Lt*e()).scale(new W(h,h,h));r.get(u).items.push(d.setPosition(l,Oe(l,c),c))};for(let o=0;o<2500;o++){let l=-4+112*e(),c=e()*132-66;Hr(l,c)||tr(l,c)<4||To(l,c)<-.32||a(2,l,c,.39+e()*.64)}for(let[o,l,c]of[...t])if(!(c>2.3||e()>.67))for(let h=0;h<3;h++){let u=e()*Lt,d=.67+e()*1.04,f=o+d*U(u),p=l+d*q(u);if(To(f,p)<.68||ul(f,p,.69)||tr(f,p)<3.4||Hr(f,p))continue;let g=.39+e()*.62;a(h%2,f,p,g),t.push([f,p,g,g])}for(let o=0;o<300;o++){let l=e()*132-66,c=e()<.5?-1:1;if(qe.crossings.some(u=>Math.abs(l-u)<2.84))continue;let h=75+.45*U(l*.36)+.32*q(l*.68)+c*(3.15+e()*.85);a(3,h,l,.53+e()*.74)}for(let{i:o,items:l}of r.values()){let c=s[o],h=new wc(c.geometry,c.material,l.length);l.forEach((u,d)=>h.setMatrixAt(d,u)),h.receiveShadow=!0,h.castShadow=o!==2,n.add(h)}}function qg(n,t,{pot:e,crate:i}){let s=Ue(779);n(94,-40,r=>{let a=Oe(94,-40);for(let o=-5;o<=5;o++)for(let l=-5;l<=5;l++){let c=94+o*.832,h=-40+l*.832;if(Math.hypot(o,l)>5.7||s()<.17)continue;let u=G(r,o%4&&l%4?"#c6ae88":"#b79070",c-94,Oe(c,h)-a-.061,h+40,.79,.156,.789);u.rotation.z=Oe(c+.5,h)-Oe(c-.5,h),u.rotation.x=Oe(c,h-.5)-Oe(c,h+.5),u.rotation.y=s()*.041}});for(let[r,a]of[[89.78,-45.2],[98,-36.27],[95,-46.48],[90,-36.58]])n(r,a,o=>{for(let l=0;l<5;l++)G(o,l%2?"#b69971":"#dac297",.65*s(),s()*.26,s()*.61,.62,.28,.48).rotation.set(.12,.49*l,.16)}),t.push([r+.31,a+.33,.93]);for(let[r,a]of[[51,-.8],[56.37,-25.24],[65.48,23.92],[7.64,30.8],[38.46,-33.03],[-.29,-26.38],[82.35,-25.79],[84.32,23.77]])n(r,a,o=>{tt(o,"#b69575",0,.11,0,.395,.5,.325,8),tt(o,"#ecd1a1",0,.734,0,.253,.96,.209,8),tt(o,"#52746a",0,1.18,0,.23,.13,.241,8),$(o,"#cb9242",0,1.32,0,.173,.167,.173);for(let l=0;l<4;l++)G(o,"#735232",0,.77-l*.072,.209,.16,.021,.043)},Math.atan2(14.5-r,-a)),t.push([r,a,.562]);for(let[r,a,o]of[[48.57,7.91,4],[43.16,25.48,3],[27.28,32.27,2],[40.63,32.98,4]])n(r,a,c=>{let h=Oe(r,a);for(let u=0;u<=o;u++){let d=u*1.74,f=Oe(r+d,a)-h;if(G(c,"#75432b",d,f+.387,0,.127,1.016,.14).rotation.z=s()*.076,u!==0)for(let p of[.33,.69])ut(c,"#ad7440",[d-1.74,Oe(r+d-1.74,a)-h+p,.037],[d,f+p,.031],.059,.05,5)}}),t.push([r+o*1.74/2,a,o*1.74/2+.28,.338]);for(let[r,a]of[[91.33,42],[98,44],[53.88,-44.12],[3.91,-53.54],[37.26,49.5],[18.34,-29.5],[98,18.88]])n(r,a,o=>{i(o,0,0,0),e(o,.63,0,.46,.281),e(o,.15,0,.693,.204)}),t.push([r+.26,a+.24,1,1])}var sn="#75452d",Qn="#ad7040",Li="#e8b976",Rr="#987e63",pl="#ffe4b7",oi="#e8c397",Ga="#b34c31",_M="#43633b",dl="#305a6b",Ha="#eba641";function vM(n,t){let e="#754e39";en(n,e,[[-.34,.38],[.52,.24],[2.04,.186,.159,.079],[3.59,.167,.13,-.165],[4,.116]],7);for(let i=0;i<9;i++){let s=i*2.399,r=1.55*(1-i/12),a=3.03+i*.189,o=r*q(s),l=r*U(s);ut(n,e,[0,a-.94,0],[o,a+.05,l],.106,.052,5),i<6&&ut(n,e,[0,.21,0],[.72*q(s),-.06,.72*U(s)],.14,.049,5);for(let c=0;c<4;c++){let h=o+.46*U(s+c*1.57),u=l+.46*q(s+c*1.57);$(n,c%2?"#335339":"#4b6939",h,a,u,.94,.61,.79).rotation.y=s,$(n,t()<.42?"#657d3d":"#788949",h,a+.31,u,.79,.48,.77).rotation.y=s}}}function bM(n,t,e){for(let i of[-t/2,0,t/2])G(n,sn,i,.53,0,.106,1.68,.131),G(n,Qn,i,1.19,0,.118,.106,.774);for(let i of[.81,1.22])G(n,Qn,0,i,0,t,.059,.058);for(let i=0;i<t;i++){let s=H(n,-t/2+i+.5,0,0);Te(s,sn,[[.08,-.36,.03],[-.12,.45,0],[.08,1,0],[.34,1.18,.03]],.068,.043,5);for(let r=0;r<14;r++){let a=r*2.39,o=.44*U(a),l=.35*q(a),c=1.23+e()*.21-.18*Math.abs(q(a));$(s,["#628131","#809536","#49682b","#99ab42"][r%4],o,c,l,.278,.097,.29).rotation.set(.44*q(a),a,.27*U(a))}for(let r of[-1,1])for(let a=0;a<8;a++)$(s,a%2?"#613969":"#50305c",r*.23+.095*U(a*2.4),.971-a*.045,r*.295+.091*q(a*2.4),.081-a*.0035)}}function MM(n,t){for(let e of[-1,1]){for(let i=0;i<6;i++)G(n,i%3?t:"#f7cc8d",e*.91,.991,(i-2.5)*.568,2.78,.054,.573).rotation.z=-e*.843;for(let i=-3;i<=3;i++)ut(n,i%3?t:Li,[0,2.064,i*.568],[e*1.879,-.021,i*.568],.026,.037,5);for(let i of[-1,1]){let s=H(n,2.079*i,.044,e*2);tt(s,sn,0,0,0,.047,.38,.046,6),tt(s,Li,0,.097,0,.063,.092,.061,6)}G(n,sn,0,.923,e*1.78,.082,2.44,.105);for(let i of[-1,1])ut(n,Li,[0,2.09,e*1.72],[2.25*i,-.12,e*2.02],.027)}G(n,sn,0,2.09,0,.083,.105,4.07),Kt(n,t,[[-1.86,-.1,-1.711],[0,2.11,-1.711],[1.86,-.1,-1.711]]),G(n,"#775c45",0,.035,0,3.82,.217,3.58),Er(n,-.68,1.69,.8)}var fl=6.12;function Yg(n,t){let e=t?6.84:8.67,i=t?2.1:2.67;en(n,"#eed1a2",[[-.83,i],[.25,i],[e,i*.71]],14);for(let r=0;r<6;r++){let a=i*(1-r*.057)+.036;tt(n,r%2?oi:t?dl:Ga,0,e*r/5,0,a,r===5?.21:.145,a,14)}for(let r=0;r<7;r++){let a=H(n,0,0,0,r*Lt/7+pt/14);G(a,"#644538",0,e-.93,i*.73,.33,.76,.24),G(a,oi,0,e-1.31,i*.73,.44,.119,.33)}for(let r=0;r<14;r++){let a=H(n,0,0,0,r*Lt/14+pt/14);for(let o=0;o<6;o++){let l=(r*23+o*17)%29/29*(e-1.5)+.29;G(a,o%3?"#d8ad7b":"#d1a374",.67*U(r*12+o*7),l,i*(1-.29*l/e)*.975,.274,.112,.028)}r%2===0&&(G(a,t?dl:Ga,0,e-.86,i*.738,.04,.72,.16),G(a,pl,0,e-.521,i*.738,.62,.095,.38))}let s=H(n,0,0,0,t?-pt/14:pt/14);for(let r of[-1,1]){for(let a=0;a<4;a++)G(s,a%2?"#995434":"#a66937",r*(a+.5)*.158,1.056,i*1.014,.15,2.09,.031);for(let a of[.53,1.78])G(s,"#503936",r*.313,a,i*1.026,.586,.079,.049);$(s,Ha,r*.132,1.09,i*1.04,.066)}G(s,sn,0,1.04,i*.956,1.31,2.29,.22);for(let r=-1;r<=1;r+=2)G(s,oi,r*.732,1.09,i*.958,.173,2.35,.255);if(G(s,Qn,0,2.27,i*.952,1.89,.186,.33),t){for(let[r,a,o,l]of[[.27,2.17,.31,Rr],[2.49,1.976,.087,oi],[4.39,1.81,.124,Qn],[6.52,1.62,.29,sn],[6.81,1.79,.21,Qn]])tt(n,l,0,r,0,a,o,a,14);for(let r=0;r<14;r++){let a=H(n,0,0,0,r*Lt/14+pt/14);if(G(a,Qn,0,6.53,1.61,.123,.59,.33),r%3===0){let o=H(a,0,3.66,1.769);o.rotation.x=-.09,G(o,"#44352c",0,0,0,.534,.938,.084);for(let l of[-1,1])G(o,pl,l*.309,0,0,.101,1.117,.13),G(o,sn,l*.105,0,.065,.051,.958,.071),G(o,oi,0,l*.49,.078,.79,.112,.26)}for(let o=0;o<3;o++)G(a,r%3?Rr:"#99795c",(o-1)*.298,.55,2.027,.288,.189,.097)}for(let r=0;r<6;r++){let a=2.027-r*.311;tt(n,r%2?"#b85134":"#c95e3a",0,7.093+r*.245,0,a,.286,a-.342,28);for(let o=0;o<28;o++){let l=H(n,0,0,0,o*Lt/28);ut(l,"#e58959",[0,6.958+r*.245,a],[0,7.192+r*.245,a-.29],.032,.026,5)}}$(n,Ha,0,8.56,0,.137,.23,.137),ut(n,sn,[0,fl,1.26],[0,fl,2.61],.196,.16,10);for(let r of[1.72,2.17])ut(n,Ha,[0,fl,r],[0,fl,r+.09],.218,.218,12);for(let r=0;r<6;r++)G(s,r%2?Qn:sn,0,1.39+r*.121,2.192,.164,.094,.056);for(let r=0;r<3;r++)G(s,oi,0,.067+r*.116,2.212,1.94-r*.138,.128,.74-r*.189)}else{tt(n,oi,0,8.81,0,2.37,.26,2.37,14),tt(n,dl,0,9.05,0,2.29,.21,2.29,14);for(let r=0;r<8;r++){let a=r*pt/4;Cr(H(n,0,9.15,0),1.71*q(a),1.71*U(a),2.91)}tt(n,Ga,0,12.74,0,2.49,1.42,.23,12),tt(n,Ha,0,13.53,0,.23,.47,.055,8),tt(n,"#48382e",0,9.51,0,.47,.72,1.04)}}function SM(n,t){for(let e=-11;e<=11;e++){let i=H(n,e*.4,0,0);G(i,t?e%3?oi:"#f6dbb0":e%3?Qn:"#8f542e",0,-.102,0,.391,.194,3.76);for(let s of[-1,1])t?G(i,e%3?Rr:oi,0,.12,s*1.88,.39,.29,.32):tt(i,"#594539",0,.003,s*1.6,.026,.015,.026,5)}if(t)for(let e of[-1,1]){for(let i=0;i<4;i++)G(n,i%2?Rr:oi,e*3.58,-.212-i*.388,0,1.33,.374,3.94);for(let i=-9;i<=9;i++){let s=i*pt/19,r=H(n,3.05*U(s),-.917+.651*q(s),1.693*e);G(r,i%3?oi:"#d4aa7f",0,0,0,.49*q(s)+.043,.478,.38).rotation.z=-.22*U(s)}}else for(let e=-11;e<=11;e++){let i=H(n,.4*e,.002,0);for(let s=0;s<3;s++){let r=U(e*16+s*2.17)*.142,a=U(e*12+s)*1.23;G(i,s===1?"#865332":"#bf804c",r,0,a,.013,.005,.39+.19*q(e*s)).rotation.y=.025*U(s+e)}}for(let e of[-1,1]){G(n,t?Rr:sn,0,-.282,e*1.47,9.11,.237,.284);for(let i=-2;i<=2;i++){let s=H(n,i*2.16,0,e*1.87);if(t)G(s,oi,0,.41,0,.391,.861,.412),G(s,pl,0,.891,0,.467,.131,.463);else{tt(s,sn,0,-.438,0,.13,2.66,.131,8);for(let r=0;r<3;r++)tt(s,Li,0,.661+r*.053,0,.15,.046,.148,8);tt(s,Li,0,.897,0,.112,.023,.111,8),tt(s,sn,0,.91,0,.058,.008,.055,8),tt(s,"#583724",0,-.361,0,.139,.181,.143,8),i<2&&ut(s,sn,[0,-.753,0],[1.074,-.158,0],.075,.071,6),i>-2&&ut(s,sn,[0,-.753,0],[-1.074,-.158,0],.075,.071,6),i<2&&Te(s,Li,[[0,.72,0],[1.08,.514,0],[2.16,.72,0]],.045)}}if(t)for(let i=-4;i<=4;i++)G(n,i%3?oi:"#f6d5ae",i*.961,.614,e*1.88,.946,.199,.27),Math.abs(i)%2===1&&G(n,Rr,i*.961,.761,e*1.88,.096,.092,.235)}}function Zg(n,t,e,{pot:i,crate:s,lights:r}){let a=Ue(227),o=[],l=[],c=[];function h(y,M,b,w=0){let A=H(n,y,Oe(y,M),M,w);return b(A),zt(A),A}function u(y,M,b,w,A,T,S="#c49665",E=0,R){let F=h(y,M,b,E);return t.push([y,M,w,R]),o.push([y,M,w*.84,S]),c.push([y,M,w,R??w]),e("site-"+y+"-"+M,F,{name:A,examine:T,kind:"site"},[]),F}for(let[y,M]of qe.crossings.entries()){let b=H(n,qe.x,0,M);SM(b,!y);let w=-4.32;tt(b,sn,w,1.63,-1.87,.095,1.65,.087,8);for(let A of[1.01,1.93,2.32])tt(b,Ha,w,A,-1.87,.108,.06,.108,8);r.lantern(qe.x+w,1.985,M-1.79),zt(b);for(let A of[-1,1])t.push([75,M+A*1.894,4.78,.344])}let d=u(3,-50,y=>Yg(y,!1),3,"The Pharos","The stone on the seaward side has worn as smooth as soap.","#c75c3e");r.flame(H(d,0,9.846,0),1.712,1.38,24,11),u(13,-27.8,y=>{G(y,sn,0,.41,0,8.4,.29,.15);for(let M=-4;M<=4;M++){let b=H(y,M,0,0),w=1.61-.061*M*M;G(b,Qn,0,.17,0,.263,.405,2.98);for(let A of[-1,1])Te(b,sn,[[0,.48,0],[0,.71,A*w*.66],[0,1.19,A*w],[0,2,A*w*1.12]],.104,.079),ut(b,Qn,[0,0,A*1.67],[0,1.12,A*w],.096)}for(let M of[-1,1])for(let b=0;b<4;b++){let w=Array.from({length:9},(A,T)=>[T-4,.865+b*.196,M*(1.61-.061*(T-4)**2)*(.83+b*.097)]);Te(y,b%2?Qn:"#cc9055",w,.104,.104,6)}},4.54,"Shipwright\u2019s cradle","A child has scratched a little fleet of warships into the keel.","#925032",0,2.06);for(let[y,M,b]of[[7,-29.1,.2],[20,-28,0],[32,-37.3,.05],[35,-43.6,.55],[42,-37.36,1.21]])u(y,M,w=>{for(let A=0;A<6;A++){let T=A<3?0:A<5?1:2,S=(A-[1,3.5,5][T])*.47,E=T*.398+.21;ut(w,sn,[S,E,-1.84],[S,E,1.84],.233,.224,9);for(let R of[-1,1])ut(w,Li,[S,E,1.837*R],[S,E,1.86*R],.19,.19,9),ut(w,Qn,[S,E,1.86*R],[S,E,1.87*R],.09,.088,9)}},b>1?2.23:1.28,"Seasoned pine","The red mark on the ends belongs to the shipyard.","#ac7245",b,b>1?1.3:2.26);let f=u(39,47,y=>Yg(y,!0),2.49,"Grain mill","A floury handprint on the latch. A much smaller one on the lintel.","#b47b48",pt),p=pt+3*pt/14;r.lantern(39+1.931*U(p),f.position.y+2.07,47+1.931*q(p),p);let g=H(f,0,fl,2.51);g.name="Mill sails";for(let y=0;y<8;y++){let M=H(g);M.rotation.z=y*pt/4,ut(M,sn,[0,.025,0],[0,3.36,0],.071,.039,7);for(let w of[.58,2.97,3.14])ut(M,Li,[0,w,0],[0,w+.046,0],.067,.064,8);let b=(w,A)=>[w*A*1.013,.69+2.46*A-w*A*.105,.022-.135*w+.17*A*U(pt*w)];for(let w=0;w<8;w++)for(let A=0;A<5;A++){let T=A/5,S=w/8,E=b(T,S),R=b(T+.2,S),F=b(T+.2,S+.125),D=b(T,S+.125);Kt(M,w===7?y%2?Ga:dl:A%2?"#f1cb8c":pl,[E,R,F,F,D,E])}ut(M,Li,b(0,0),b(1,1),.022),ut(M,Li,b(1,1),[2.31,2.31,0],.019),ut(M,Li,[0,3.32,0],[2.35,2.35,0],.015)}ut(g,Qn,[0,0,-.13],[0,0,.146],.35,.279,12),ut(g,Ha,[0,0,.15],[0,0,.193],.259,.23,12),$(g,sn,0,0,.197,.129,.129,.081),zt(g),l.push(y=>g.rotation.z=-.394*y+.103*U(y*.7));for(let[y,M,b]of No)u(y,M,w=>bM(w,b,a),.72,"Grapevines","The fruit on the side facing the road has all been picked.","#687637",pt/2,b/2+.36);for(let[y,M]of[[16,40],[21,40],[11,44],[15,48],[22.8,48],[10.6,38.6],[17.1,51.1],[26.34,45.2],[24,36.1]])u(y,M,b=>H0(b,0,0,1.13),.733,"Olive tree","A strip of linen tied round the trunk bears a family name.","#687834",a()*Lt);for(let[y,M]of[[53,48.8],[60,42],[16,45.8]])u(y,M,b=>{for(let w of[-1,1])Er(b,0,w*.47);Er(b,.93,0),Hs(b,0,1.069,.47,.26)},1.44,"Cooper\u2019s barrels","They smell of resin and last year\u2019s wine.");for(let[y,M,b]of[[90,37,1],[95,45,0],[100.72,40,0],[56,-42,1]])u(y,M,w=>MM(w,b?Ga:dl),2.37,"Pitched tent","Sandals outside. A very loud snore inside.",b?"#b85a38":"#365d69",b?1.27:-1.98,2.41);h(95,35.81,y=>{for(let M=0;M<12;M++)$(y,Rr,.74*U(M*.524),.053,.74*q(M*.524),.236,.217,.23);tt(y,"#493029",0,.055,0,.694,.123,.66,14);for(let M=0;M<7;M++){let b=H(y,0,.157+.026*M,0,M*2.41);ut(b,M%2?"#41281f":"#693826",[0,0,-.591],[0,0,.571],.107,.092,8);for(let w of[-1,1])ut(b,"#ae643a",[0,0,w*.554],[0,0,w*.599],.082,.081,8),ut(b,"#744128",[0,0,w*.598],[0,0,w*.603],.05,.046,8)}}),t.push([95,35.81,1.11]),r.flame(H(n,95,Oe(95,35.81)+.223,35.81),1.21,1.04,11.9,7.82);for(let[y,M,b]of[[88,-39,4.88],[88,-42,4.8],[91,-45,1.33],[94,-46,4.14],[97,-45,3.48],[100,-42,1.24],[99,-37,3.34],[96,-35,1.27],[92,-35,3.86]])u(y,M,w=>{G(w,Rr,0,-.117,0,1.27,.4,1.27),Cr(w,0,0,b);for(let A=0;A<12;A++){let T=2.4*A;$(w,A%3?_M:"#859143",.31*q(T),.09+.097*A,.31*U(T),.146,.19,.129)}},.964,"Old sanctuary","The name has been hammered off. A pair of carved feet remains.","#e3c595");h(88,-40.5,y=>{G(y,oi,0,4.89,0,.98,.554,4.22),G(y,pl,0,5.24,0,1.16,.164,4.48);for(let M=-9;M<=9;M++)G(y,Ga,-.5,4.92,M*.2,.036,.144,.142).rotation.x=pt/4});for(let[y,M]of[[91,14],[94,17.38],[101,17.84],[103,6],[104,12],[91.17,1.83]])u(y,M,b=>{for(let w=0;w<5;w++){let A=w*2.4,T=$(b,w%2?"#726153":"#998374",.67*q(A),.226,.75*U(A),.896,.655+.155*w,.84);T.rotation.y=A;for(let S=1;S<4;S++)$(b,S%2?"#c46b3a":"#69917d",1.18*q(A),.41+.14*S,1.22*U(A),.236,.211,.273).rotation.y=A}},1.94,"Copper outcrop","Green stains trace the seams of copper through the rock.","#9d7254");h(101,21,y=>{for(let M of[-1,1])G(y,sn,M*1.41,1.66,0,.28,3.62,.31),ut(y,Qn,[M*1.41,1.92,0],[M*.55,3.03,0],.11);G(y,Qn,0,3.21,0,3.82,.31,.316),tt(y,sn,0,2.59,0,.27,.27).rotation.z=pt/2,ut(y,Li,[0,2.81,0],[0,1.16,0],.034),s(y,0,.31,0)}),t.push([101,21,1.86,.784]),qg(h,t,{pot:i,crate:s});let x=["#ac916e","#b49f83","#93816e","#d4b68d"],m=Array.from({length:5},(y,M)=>{let b=H(null);return M<3?vM(b,a):G0(b,4.48+a()),zt(b),b}),_=[];for(let[y,M,b,w,A]of[[47,-49,22,14,147],[23,-49,13,10,38],[59,-19,8,13,24],[92,-51,16,12,41],[85,-14,5,14,23],[19,59,19,5,19],[52,55,17,8,28],[87,52,8,11,27],[9,-40,7,6,11],[15,26,12,3,15],[56,7,9,3,8],[99,27,6,3,6]])for(let T=0;T<A;T++){let S=y+b*(2*a()-1),E=M+w*(2*a()-1);if(S<-.3||S>108||Math.abs(E)>63||tr(S,E)<4.9||To(S,E)<1.49||ul(S,E,1.51)||t.some(([N,Z,O,it=O])=>Math.abs(S-N)<O+1.04&&Math.abs(E-Z)<it+1.04)||_.some(([N,Z])=>Math.hypot(N-S,Z-E)<2.91))continue;_.push([S,E]),c.push([S,E,1.63,1.63]);let R=E<-29||S>80,F=R?T%3:3+T%2,D=.79+a()*.47,k=m[F].clone();n.add(k),k.position.set(S,Oe(S,E),E),k.rotation.y=a()*Lt,k.scale.setScalar(D),t.push([S,E,.61*D]),o.push([S,E,R?1.17:.67,R?"#43633b":"#4d7134"])}function v(y,M,b,w,A){h(y,M,T=>{for(let S=0;S<5;S++){let E=S*2.4,R=S?.64:0,F=$(T,x[Math.floor(a()*4)],b*R*q(E),-.34,b*R*U(E),b*(S?.73:1.09),S?w*(.4+a()*.36):w,b*.85);F.rotation.y=E,F.rotation.z=.11*a()}}),A&&(c.push([y,M,b*1.78,b*1.78]),t.push([y,M,b*1.26+.19]),o.push([y,M,b*1.12,"#ab967c"]))}for(let y=0;y<2;y++)for(let M=-4;M<=115;M+=2.6+a()*2.32)Math.abs(M-75)>3.6&&v(M,(y?1:-1)*(68+1.33*a()),2.54+a(),2+5*a(),!0);for(let y=-65;y<66;y+=3.36)v(111+a(),y,2.39+a(),3+6*a(),!0);for(let[y,M,b,w]of[[105,-4,3.4,6.2],[107,1,2.29,5.17],[107,8,2.1,4.2],[106,17,2.77,4.41],[105,21,1.85,2.9],[70,41,1.13,2.18],[7,57,2.9,2.77],[24,-41,2.17,3.11],[80,-17,1.34,1.71],[13.63,-46.2,2.13,2.28]])v(y,M,b,w,!0);for(let y=-65;y<66;y+=5)h(75,y,M=>{for(let b=0;b<20;b++){let w=a()*5,A=b%2?1:-1;if(qe.crossings.some(E=>Math.abs(E-y-w)<2.17))continue;let T=75+A*(2.87+a()*.54)+.45*U((y+w)*.36)+.32*q((y+w)*.68),S=.14+a()*.316;$(M,x[b%4],T-75,Oe(T,y+w)-Oe(75,y),w,S,S*.9,S*.83)}}),!(y>=-25&&y<21)&&h(-6,y,M=>{for(let b=0;b<13;b++)$(M,x[b%4],-.36-a()*1.37,-.53-Oe(-6,y),a()*5,.4+a()*.53,.44+a()*.42,.66)});return Xg(n,c),{landmarks:o,shade:c,update(y){for(let M of l)M(y)}}}var $i="#f2d8ac",Ir="#d0a372",Wa="#b38761",Y0="#b04c33",yi="#764126",Xa="#e8ad49",hd="#286062",_i="#433b37",ml=Ue(301);function ud(n,t){tt(n,"#745334",0,.082,0,t-.034,.164,t-.034,12);for(let i=0;i<12;i++){let s=i*Lt/12-pt/12+.008,r=s+pt/6-.016,a=(c,h,u)=>[h*U(c),u,h*q(c)],o=(c,h,u,d,f)=>Kt(n,c,[h,u,d,h,d,f]),l=[[t-.078,0],[t+.069,0],[t+.069,.052],[t+.081,.066],[t+.081,.09],[t+.069,.099],[t+.069,.217],[t+.052,.235],[t-.078,.235]];for(let c=1;c<l.length;c++){let h=c===4?Ir:i%3?$i:"#ddb786",u=l[c-1],d=l[c];o(h,a(s,...u),a(r,...u),a(r,...d),a(s,...d));for(let f of[s,r])o(h,a(f,...u),a(f,...d),a(f,t-.078,d[1]),a(f,t-.078,u[1]))}o(Ir,a(s,t-.078,0),a(s,t-.078,.235),a(r,t-.078,.235),a(r,t-.078,0))}let e=H(n,0,.157,0);e.scale.setScalar(t*.94),hg(e,.61,.61)}function jg(n,t,{crate:e,pot:i,lights:s}){function r(o,l,c,h=0){let u=H(n,o,0,l,h);return c(u),zt(u),u}function a(o,l,c,h=!1){let u=Math.ceil((l-o)/1.14),d=(l-o)/u,[f,p]=h?[c,(o+l)/2]:[(o+l)/2,c];t.push([f,p,...h?[.52,(l-o)/2]:[(l-o)/2,.52]]),r(f,p,g=>{let x=h?2.27:1.74;G(g,Wa,0,x/2,0,d*u,x,.46);for(let m=0;m<u;m++){let _=H(g,(m-(u-1)/2)*d,0,0);for(let v=0;v<4;v++)G(_,["#daba8d","#e0c195","#cfa97b","#e6c39b"][Math.floor(ml()*4)],0,x*(v+.5)/4,0,d-.017,x/4-.019,.51+.04*ml());G(_,$i,0,x+.088,0,d-.012,.172,.68),m%2&&G(_,Ir,0,x+.396,0,.67,.46,.54)}},h?pt/2:0)}for(let o of[Ce.north,Ce.south]){let l=Ce.west;for(let[c]of $a.filter(h=>h[1]===o))a(l,c-1.93,o),l=c+1.93;a(l,Ce.east,o)}a(Ce.north,-.96,Ce.east,!0),a(3.92,Ce.south,Ce.east,!0);for(let[o,l]of $a){let c=o===Ce.east,h=c?2.95:2.14,u=c?5.04:3.03,d=c?1.54:.83;if(c)for(let f of[-1,1])s.lantern(o+d/2,2.47,l+f*h,pt/2);else s.lantern(o-h,2.03,l+Math.sign(l)*d/2,l<0?pt:0);r(o,l,f=>{for(let p of[-1,1]){let g=H(f,p*h,0,0);t.push([o+(c?0:p*h),l+(c?p*h:0),d/2+.29,d/2+.29]);for(let x=0;x<9;x++)G(g,x%3?Ir:$i,0,(x+.5)*u/9,0,d,u/9-.011,d);for(let x of[.24,u-.44,u])G(g,$i,0,x,0,d+.22,.2,d+.22);for(let x of[-1,1])G(g,c?Y0:hd,0,u*.64,x*(d*.5+.03),d*.59,u*.48,.055),G(g,Xa,0,u*.7,x*(d*.5+.07),d*.26,d*.26,.06).rotation.z=.785;if(c)for(let x of[-1,1])for(let m of[-1,1])G(g,Ir,x*.59,u+.35,m*.59,.45,.58,.45);else tt(g,Xa,0,u+.21,0,.19,.29,.084,7)}if(c){G(f,Wa,0,3.84,0,4.47,.56,1.04),G(f,$i,0,4.18,0,4.55,.17,1.29);for(let p=-6;p<7;p++){let g=p*.216;G(f,p%2?"#e9c59a":$i,U(g)*2.22,1.71+q(g)*2.22,0,.471,.42,1.18).rotation.z=-g}for(let p of[-1,1])$(f,Xa,0,3.89,p*.63,.29,.3,.07,!0)}},c?pt/2:0)}for(let[o,l,c,h]of[[25.78,-6.15,4.93,0],[25.78,7.46,4.52,0],[5.22,10.72,6.86,pt/2],[30.11,-11.79,5.73,pt/2]])r(o,l,u=>{let d=f=>3.86-.48*(1-(2*f/c)**2);for(let f=0;f<12;f++){let p=(f/12-.5)*c,g=p+c/12;ut(u,yi,[p,d(p),0],[g,d(g),0],.019,.019,4)}for(let f=0;f<4;f++){let p=(f-1.5)*.9,g=H(u),x=.57+.19*(f%3),m=[hd,$i,Y0,$i][f];for(let _=0;_<7;_++){let v=(y,M)=>[p+(y-3.5)*.104,d(p+(y-3.5)*.104)-x*M+.03*M*U(y*.71),M*(.071+.045*q(y*2.03))];for(let[y,M,b]of[[0,.22,m],[.22,.43,m],[.43,.61,m],[.61,.79,m],[.79,.85,Xa],[.85,1,m]])Kt(g,b,[v(_,y),v(_,M),v(_+1,M),v(_,y),v(_+1,M),v(_+1,y)])}ls(g,_=>Math.max(0,d(_.x)-_.y));for(let _ of[-1,1])G(u,yi,p+_*.24,d(p+_*.24),.024,.042,.19,.057)}},h);r(41.24,4.37,o=>{for(let l of[-1,1])G(o,Wa,l*.74,.244,0,.31,.49,.47);G(o,$i,0,.511,0,2.37,.141,.62)}),t.push([41.24,4.37,1.45,.58]),r(34.35,-3.8,o=>{for(let l of[-.47,.47])G(o,yi,l,.54,.63,.09,.128,3.17);for(let l=0;l<7;l++)G(o,l%2?"#aa6135":"#995c34",0,.64,(l-3)*.227,1.36,.11,.219);for(let l of[-1,1]){ut(o,yi,[.76*l,.536,0],[.9*l,.536,0],.092);for(let c=0;c<3;c++)G(o,yi,l*.67,.76+c*.144,0,.079,.118,1.67);for(let c=0;c<12;c++){let h=H(o,l*.81,.549,0);h.rotation.x=c*Lt/12,G(h,_i,0,.516,0,.095,.073,.29),G(h,yi,0,.46,0,.11,.086,.261),c%2&&G(h,yi,0,.216,0,.07,.446,.066)}i(o,0,.71,l*.35,.33)}}),t.push([34.35,-3.18,1.14,1.91]),r(41,8.5,o=>{for(let l=-2;l<=2;l++)Cr(o,3.89,l*1.45,3.17),t.push([44.89,8.5+l*1.45,.66]);G(o,Y0,3.89,3.29,0,.87,.24,7),G(o,$i,3.89,3.5,0,1.12,.19,7.29);for(let l of[-1,1]){let c=H(o,l*1.48,0,3.57);t.push([41+l*1.48,12.07,1.24,.56]);for(let h of[-1,1])G(c,yi,h*.81,.68,0,.145,1.39,.15);G(c,yi,0,.89,0,1.94,.2,.22);for(let h of[-1,1]){let u=H(c,h*.42,.89,-.14);u.rotation.x=pt/2,tt(u,Xa,0,0,0,.424,.124,.415,16),tt(u,l===1?hd:Y0,0,-.08,0,.364,.069,.37,16),$(u,Xa,0,-.112,0,.118,.087,.118)}}}),r(41,-11.92,o=>{en(o,"#b65734",[[-.03,1.57],[.95,1.58],[1.83,1.29],[2.45,.64],[3,.52]],16);for(let[l,c]of[[.22,1.58],[1,1.59],[1.84,1.31],[2.94,.61]])tt(o,Ir,0,l,0,c,.14,c,16);tt(o,_i,0,3.018,0,.418,.036,.422,16),G(o,_i,0,.58,1.54,.938,1.07,.11);for(let l=-3;l<=3;l++){let c=l*.442;G(o,$i,.61*U(c),.83+.61*q(c),1.53,.258,.244,.28).rotation.z=-c}for(let l=0;l<4;l++)i(o,-2.08-l*.19,0,l*.89,.35+.092*ml());for(let l=0;l<3;l++)Er(o,2.1,1.21*l,.84)}),t.push([41,-11.92,1.94],[38.64,-10.6,.89,2],[43.14,-10.72,.71,1.81]),s.flame(H(n,41,.08,-10.21),.91,.63,5.8,5),r(44.3,-5.67,o=>{G(o,Wa,0,.43,0,1.79,.86,2.3),G(o,_i,0,.922,0,1.86,.132,2.39);for(let l=0;l<33;l++)$(o,l%4?_i:"#ed5523",ml()-.53,1.04,ml()*1.52-.78,.141);for(let l=0;l<7;l++){for(let c=-2;c<=2;c++)G(o,(l+c)%3?"#944731":"#b46442",.77,.981+l*.187,c*.472,.273,.176,.456);for(let c of[-1,1])for(let h=0;h<3-l*.5;h++)G(o,l%2?"#8a4533":"#c1734a",.412-h*.423,.99+l*.184,c*1.071,.408,.169,.221)}for(let l=0;l<6;l++)G(o,"#c29261",.761,2.238,(l-2.5)*.425,.38,.138,.416);ut(o,_i,[.93,1.12,0],[.39,1.12,0],.142,.092,10);for(let l of[-1,1])for(let c=0;c<4;c++)G(o,c%2?Ir:Wa,-.901,.132+c*.208,l*.54,.061,.184,1.061);tt(o,yi,-1.68,.426,.8,.389,.852,.354,9),G(o,_i,-1.68,.961,.8,.47,.21,.49),G(o,_i,-1.68,1.11,.8,.52,.15,.88),ut(o,_i,[-1.68,1.1,.38],[-1.68,1.12,-.14],.105,.027),tt(o,_i,-1.56,.341,-.92,.324,.68,.427,12);for(let l of[.123,.574,.672])tt(o,"#85766a",-1.56,l,-.92,.354+l*.14,.043,.359+l*.14,12);tt(o,"#377374",-1.56,.695,-.92,.391,.016,.399,12);for(let l of[-1,1])ut(o,_i,[-1.42,.708,-.89],[-1.68,.988,-.93+l*.09],.021)}),t.push([44.3,-5.67,1.25,1.61],[42.67,-4.87,.64],[42.88,-6.59,.69,.7]),s.flame(H(n,44.09,1.071,-5.67),1.07,.786,8.6,6.4);for(let o of[-1,1])s.flame(H(n,44.06,1.073,-5.67+o*.517),.55,.472,0,0);r(-4,-29,o=>{tt(o,Wa,0,.23,0,.985,.46,.9,10),tt(o,yi,0,2.29,0,.23,4.24,.18,8),G(o,yi,-1.1,4,0,5.6,.24,.23),ut(o,yi,[0,1.66,0],[-3.27,4,0],.132);for(let l of[.48,1.72,3.82,4.16])tt(o,_i,0,l,0,.256,.1);ut(o,_i,[-3.63,4,0],[-3.63,1.96,0],.032);for(let l=-1;l<=1;l++)ut(o,Ir,[-3.63,1.96,0],[-3.63,1.21,l*.66],.026);for(let l=0;l<2;l++)e(o,-3.63,.35,l*.89-.44);for(let l of[-1,1])Hs(o,.28,.032,l*1.26,.32)}),t.push([-4,-29,1.21])}function Jg(n){let{west:t,east:e,north:i,south:s}=Ce,r=e-t,a=s-i,o=52,l=document.createElement("canvas");l.width=r*o,l.height=a*o;let c=l.getContext("2d",{willReadFrequently:!0}),h=Ue(774),u=m=>m[Math.floor(h()*m.length)];c.scale(o,o),c.translate(-t,-i),c.fillStyle="#b79570",c.fillRect(t,i,r,a);for(let m=0;m<56;m++){let _=i+m*.75;for(let v=t-h();v<e;){let y=.65+Math.floor(h()*5)*.18,M=.038+h()*.086,b=v+y-.01,w=_+.74,A=new Path2D;A.moveTo(v+M,_+.009),A.lineTo(b-.052,_+.006),A.lineTo(b,_+M*.42),A.lineTo(b-.007,w-.054),A.lineTo(b-.071,w),A.lineTo(v+.049,w-.002),A.lineTo(v+.008,w-M),A.lineTo(v+.004,_+M),A.closePath(),c.fillStyle=u(["#e1c095","#eccfa3","#ddbe96","#e7c9a3","#dbbb94","#debc98","#ebc69a"]),c.fill(A),c.save(),c.clip(A),c.fillStyle="#fff4d496",c.fillRect(v,_,y,.023),c.fillStyle="#6f43242b",c.fillRect(v,w-.018,y,.04),c.fillStyle="#fff9e723",c.fillRect(v,_,.033,.75);for(let T=0;T<9;T++)c.fillStyle=T%3?"#8d623414":"#f9ebc742",c.fillRect(v+h()*y,_+h()*.75,h()*.087,.016+h()*.026);h()<.09&&(c.beginPath(),c.moveTo(v,_+.39),c.lineTo(v+.21,_+.3),c.lineTo(v+.24,_+.17),c.lineTo(v+.45,_),c.strokeStyle="#86613e89",c.lineWidth=.012,c.stroke()),c.restore(),v+=y}}let d=(m,_,v,y)=>{let M=c.createRadialGradient(m,_,0,m,_,v);M.addColorStop(0,y),M.addColorStop(1,y.slice(0,7)+"00"),c.fillStyle=M,c.fillRect(m-v,_-v,2*v,2*v)};for(let m=0;m<370;m++)d(t+r*h(),i+a*h(),.55+h()*2,m%3?"#a9794928":"#fff0c476");let f=document.createElement("canvas");f.width=l.width,f.height=l.height,f.getContext("2d").drawImage(l,0,0);let p=c.createPattern(f,"no-repeat");p.setTransform(c.getTransform().inverse()),c.lineJoin="round",c.lineCap="butt",c.beginPath();for(let[m,..._]of Sl){c.moveTo(...m);for(let v of _)c.lineTo(...v)}for(let[m,_]of[[2.19,"#a26848"],[2.135,"#efdaa9"],[2.04,"#c59266"],[1.98,p],[1.98,"#fff3cf4d"]])c.lineWidth=m,c.strokeStyle=_,c.stroke();for(let[m,_,v]of[[14.5,0,3.15],[2.189,1.484,2.06],[14.5,-15.3,2.89]]){c.beginPath(),c.arc(m,_,v,0,Lt),c.fillStyle=p,c.fill(),c.fillStyle="#f5ddad77",c.fill();for(let[y,M]of[[.33,"#a77449"],[.29,"#eed4a7"],[.21,"#9c4b36"],[.14,"#ebd2a4"],[.09,"#427074"]])c.lineWidth=y,c.strokeStyle=M,c.stroke();c.setLineDash([.022,.114]),c.lineWidth=.276,c.strokeStyle="#efddbea8",c.stroke(),c.setLineDash([])}for(let[m,_]of[...wl,...Tl]){d(m,_,1.42,"#78422198");for(let v=0;v<38;v++){let y=Lt*h(),M=.7+.52*h();c.fillStyle=u(["#85803994","#b2873ca8","#80593075"]),c.beginPath(),c.ellipse(m+M*q(y),_+M*U(y),.062,.019,y*2,0,Lt),c.fill()}}c.beginPath(),c.arc(41,8.5,4.04,0,Lt),c.fillStyle="#d9aa71",c.fill(),c.lineWidth=.19,c.strokeStyle="#9b6542",c.stroke();for(let m=0;m<1450;m++){let _=Lt*h(),v=3.9*Math.sqrt(h());c.fillStyle=u(["#96562d48","#ffe6aa91","#ac6f4e44"]),c.fillRect(41+q(_)*v,8.5+U(_)*v,.032+h()*.143,.027)}for(let m of[2.97,1.176])c.beginPath(),c.arc(41,8.5,m,0,Lt),c.lineWidth=.063,c.strokeStyle="#fae1a1",c.stroke();let g=new En(l);g.colorSpace=Je,g.anisotropy=4;let x=bn(n,new ln(r,a),new ii({map:g,roughness:.99}),(t+e)/2,0,(i+s)/2);return x.rotation.x=-Math.PI/2,x.castShadow=!1,x}var Pr=vt(0,1,0),j0="#f2d49b",gl="#794126",Z0="#edaf53";function Qg(n){let e=new Qe(new Float32Array(180),3),i=new Me,s=[];for(let u=0;u<56;u++){let d=u%4===3?u-3:u+1;s.push(u,d,d+4,u,d+4,u+4)}i.setIndex(s),i.setAttribute("position",e.setUsage(Bc));let r=new ge(i,new ke({color:j0,side:Re}));n.add(r),r.frustumCulled=!1;let a=vt(),o=vt(),l=vt(),c=vt(),h=vt();return(u,d,f,p)=>{let g=o.subVectors(d,u);Math.hypot(g.x,g.z)<1e-4?o.set(1,0,0):o.set(g.z,0,-g.x).normalize();for(let x=0;x<=14;x++){let m=x/14;c.lerpVectors(u,d,m).y-=f*4*m*(1-m),a.subVectors(d,u).y-=f*4*(1-2*m),l.crossVectors(o,a).normalize();for(let _=0;_<4;_++)h.copy(c).addScaledVector(_%2?o:l,_<2?p:-p),e.setXYZ(x*4+_,h.x,h.y,h.z)}e.needsUpdate=!0}}function wM(n){let t=H(n);tt(t,gl,0,0,0,.026,.31,.026);for(let s of[-.144,-.108,.109,.142])tt(t,Z0,0,s,0,.028,.014);zt(t);let e=t,i=[];for(let s=0;s<6;s++){e=H(e,0,s?.229:.145,0);let r=.021-.0025*s;tt(e,s%2?"#ce8744":"#d1974a",0,.114,0,r,.234,r-.0025,8),tt(e,"#70381e",0,.216,0,r+.002,.031,r+.002,8),tt(e,Z0,0,.213,0,r+.0025,.009,r+.0025,8),zt(e),i.push(e)}return(s,r,a)=>(t.position.copy(s),t.rotation.set(pt/2-a.pitch,r,0,"YXZ"),i.forEach((o,l)=>{o.rotation.x=(l+1)*(.005+.024*a.bite+.023*a.strike-.016*a.cast)}),e.localToWorld(vt(0,.23,0)))}function TM(n){let t=H(n);tt(t,gl,0,.043,0,.023,.314,.023);for(let e of[.097,.189])tt(t,gl,0,e,0,.079,.017,.078,11);for(let e=0;e<6;e++)tt(t,e%2?j0:"#d1995c",0,.11+.013*e,0,.061,.014,.061,14);return tt(t,Z0,0,.202,0,.021,.014),zt(t)}function AM(n){let t=H(n);return tt(t,gl,0,.018,0,.011,.247),$(t,"#bf402b",0,0,0,.054,.091,.054,!0),tt(t,"#fff4d2",0,.016,0,.055,.039),tt(t,Z0,0,.122,0,.015,.032),zt(t)}function EM(n){let t=H(n),e=H(n),i=16,s=7,r=(c,h)=>{let u=h/s,d=(c+.5*(h%2))*Lt/i,f=.06+.94*u;return[f*U(d),-u,f*q(d)]};for(let c=0;c<i;c++){for(let d=0;d<s;d++){let f=r(c,d);for(let p of[c,c+(d%2?1:-1)])ut(t,j0,f,r(p,d+1),.006,.006,4)}let h=r(c,s),u=r(c+1,s);ut(t,"#c18a49",h,u,.018,.018,5),ut(t,gl,r(c,0),r(c+1,0),.017,.017,5),c%4===0&&ut(t,"#f4c273",[0,.13,0],h,.012,.012,5),$(e,"#564835",h[0],0,h[2],.052,.036,.052,!0)}zt(t),zt(e);let a=t.children[0],o=a.geometry,l=o.attributes.position.clone();for(let c=0;c<l.count;c++){let h=Wt(-l.getY(c),0,1),u=.06+.94*h,f=(.06+.27*h+.79*U(h*pt*.88)**1.4)/u;l.setXYZ(c,l.getX(c)*f,l.getY(c),l.getZ(c)*f)}return o.morphAttributes.position=[l],a.updateMorphTargets(),(c,h)=>{let u=h.flight*h.flight*(3-2*h.flight)*(1-h.haul),d=.133+.539*u*(1-.53*h.strike-.44*h.pull),f=.454-.257*u+.159*h.strike;t.position.copy(c),t.scale.set(d,f,d),e.position.copy(c),e.position.y-=f;let p=1-Wt(h.flight*2,0,1)*(1-Wt(h.haul*2.7,0,1));a.morphTargetInfluences[0]=p;let g=d*(1-.475*p);return e.scale.set(g,.2+g,g),{bridle:c.clone().addScaledVector(Pr,.13*f),depth:f}}}function CM(n){let t=new ke({color:15007733,transparent:!0,depthWrite:!1,side:Re}),e=new ge(new Gi(.93,1,38),t);e.rotation.x=-pt/2,n.add(e);let i=H(n);for(let s=0;s<12;s++)$(i,"#c2f4ed",U(s*2.4),.42+.41*U(s*4),q(s*2.4),.052,.119,.052);return zt(i),(s,r,a)=>{let o=Wt((r-.355)*7,0,1);if(e.visible=i.visible=o>0&&o<1,!e.visible)return;let l=(a?.49:.04)+.51*o;e.position.copy(s).y+=.034,e.scale.setScalar(l),t.opacity=.78*(1-o),i.position.copy(s),i.scale.set(l,4*o*(1-o)*(a?.39:.22),l)}}function RM(n){let t=H(n),e=new Map,i;return(s,r,a,o,l,c)=>{if(t.visible=r>.7&&r<1,!t.visible)return;let h=c>0;if(!e.has(s)){let d=mo(t,s);d.position.y=-.079,e.set(s,d)}i&&(i.visible=!1),i=e.get(s),i.visible=!0,i.position.x=h?0:-.269,t.position.copy(o);let u=U(21*a);h?(t.position.y-=c*(s==="octopus"?.69:.56),t.rotation.set(.07*u,l+.27*U(a*8),s==="octopus"?0:pt/2,"YXZ")):(t.position.y-=.106,t.rotation.set(.28*u,l+.43*U(a*10),pt/2+.18*u,"YXZ")),t.scale.setScalar((h?.47:.69)*Wt((r-.7)*45,0,1)*Wt((1-r)*34,0,1))}}function $g(n){let t=H(n),e=H(t),i=H(t),s=TM(t),r=AM(t),a=wM(e),o=EM(i),l=Qg(t),c=Qg(t),h=CM(t),u=H(t);tt(u,j0,0,0,0,1,1,1,6),zt(u);let d=RM(t);return t.name="Fishing tackle",(f,p,g,x)=>{if(t.visible=!!p?.spot,!t.visible)return;let m=i.visible=p.tool==="net",_=e.visible=p.tool==="rod";s.visible=!_,r.visible=!m;let v=Ag(p.tool,x,g);f.angle(v);let[y,M]=tn[p.spot].point,b=f.root.getWorldPosition(vt()),w=Math.atan2(y-b.x,M-b.z),A=vt(U(w),0,q(w)),T=_?A.clone().multiplyScalar(q(v.pitch)).addScaledVector(Pr,U(v.pitch)):Pr,S=f.grip("right",T,_?.026:m?.013:.008),E=f.grip("left",Pr,_?.009:.023);s.position.copy(E),u.position.copy(_?E:S);let R=m?.012:.007;u.scale.set(R,.185,R);let F=E.clone().addScaledVector(Pr,_?-.091:.146),D=_?S.clone().addScaledVector(T,.166):S.clone().addScaledVector(Pr,.09);l(F,D,.056+.105*v.ready,_?.006:.009);let k=_?a(S,w,v):S.clone().addScaledVector(Pr,-.083),N=vt(y,0,M).addScaledVector(A,_?.62:m?.113:.03);N.x+=.055*U(g*1.23),N.z+=.059*q(g),N.y=ol(N.x,N.z,g),h(N,x,m);let Z=_?F.clone():k.clone();Z.addScaledVector(A,.103).y-=m?.084:.154;let O=N.clone();O.y+=m?.178-.145*v.strike:.036-.165*v.bite;let it=v.flight,lt=Z.clone().lerp(O,it);lt.y+=4*it*(1-it)*(_?.97:m?.615:.57),lt.lerp(Z,v.haul),lt.y+=v.pull*(m?.462:.36);let rt=m?o(lt,v):null,_t=rt?.bridle??lt.clone().addScaledVector(Pr,.14);d(tn[p.spot].catch,x,g,lt,w,rt?.depth??0),r.position.copy(lt);let Mt=.018+.14*U(it*pt)+(_?.093:.014)*v.ready;c(k,_t,Mt,m?.013:.006)}}function fd(n,t){let e=H(n);$(e,t,0,0,0,.061,.086,.183,!0),$(e,"#ffe8ad",0,-.028,.024,.058,.066,.146);for(let i of[-1,1])$(e,"#253541",i*.048,.02,.09,.012),$(e,t,0,.037*i,-.184,.029,.04,.074).rotation.x=.68*i;return zt(e)}function IM(n,t){let e=[];for(let[r,a]of Object.entries(tn)){let[o,l]=a.point,c=H(n,o,0,l);t(r,c,{name:a.name,verb:"Fish",landing:a.landing,examine:ze[a.catch].name+" water. Watch for the gull."},["fish"]);let h=new ke({color:12515565}),u=[0,1].map(()=>{let p=new ge(new Cc(.68,.016,5,48),h);return p.rotation.x=-pt/2,c.add(p),p}),d=new ge(new Kr(.72,26),new ke({visible:!1}));d.rotation.x=-pt/2,c.add(d);let f=["#3a90a8","#ec9357","#84c7be"].map(p=>fd(c,p));e.push((p,g)=>{c.position.y=ol(o,l,p)+.055,h.color.set(g===r?16771236:11725795),u.forEach((x,m)=>{let _=(.46*p+.5*m)%1;x.scale.setScalar(.42+_*.78),x.position.y=.046*(1-_)}),f.forEach((x,m)=>{let _=p*1.9+m*2.08;x.position.set(.42*U(_),.26*Math.max(0,U(_*1.5))-.059,-.39*q(_)),x.rotation.set(-.65*q(_*1.5),pt/2-_,0,"YXZ")})})}let i=H(n);$(i,"#fff4d8",0,0,0,.084,.089,.21,!0),$(i,"#fffeef",0,.067,.154,.073,.071,.088,!0),ut(i,"#e5952f",[0,.064,.228],[0,.05,.299],.03,.004),zt(i);let s=[-1,1].map(r=>{let a=H(i);return ut(a,"#efe9d5",[0,0,0],[r*.22,.08,0],.076,.045),ut(a,"#45424a",[r*.22,.08,0],[r*.46,.02,-.108],.05,.001),zt(a)});return(r,a)=>{let o=Hc(a),[l,c]=tn[o].point;e.forEach(f=>f(r,o));let[h,u]=tn[o].landing,d=Math.hypot(l-h,c-u);i.position.set(l+.88*(l-h)/d+.64*U(r*1.7),1.79+.16*U(r*2.5),c+.88*(c-u)/d+.64*q(r*1.7)),i.rotation.y=pt/2+r*1.7,s.forEach((f,p)=>f.rotation.z=(p?1:-1)*(.3+.56*U(8*r)))}}function PM(n,t,e,i){let a=H(n,-2.94,0,-1.07);tt(a,"#87634f",0,.19,0,.395,.38,.47,14);for(let o=0;o<12;o++){let l=o*Lt/12;G(a,o%2?"#b48663":"#c29879",U(l)*.421,.201,q(l)*.421,.207,.254,.073).rotation.y=l}tt(a,"#543b32",0,.104,0,.463,.038,.463,12),tt(a,"#502e21",0,.383,0,.415,.035);for(let o=0;o<16;o++){let l=Lt*o/16;G(a,["#c87e54","#aa5534","#dc9263"][o%3],U(l)*.443,.409,q(l)*.443,.167,.125,.109).rotation.y=l,$(a,o%2?"#b44220":"#f18d22",U(l)*.246,.411,q(l)*.246,.1,.073,.1)}for(let o=-3;o<=3;o++)G(a,"#3e3030",o*.101,.52,0,.022,.024,.99-Math.abs(o)*.067);for(let o of[-1,1])G(a,"#58433b",0,.506,o*.307,.786,.035,.031);zt(a),hs(a,0,.017,0,1.7),i.flame(H(a,0,.397,0),.453,.502,2.73,4),t("hearth",a,{name:"Quayside grill",verb:"Cook at",landing:[-2.04,-.94],examine:"Still hot. By long custom, the last cook cleans it."},["cook"]),e.push([-2.94,-1.07,.53])}function LM(n,t){let e=H(n,-1.83,0,3.44);tt(e,"#b84f31",0,.081,0,.128,.142,.23),tt(e,"#ffd487",0,.16,0,.235,.033),tt(e,"#77351d",0,.18,0,.198,.01),zt(e);let i=fd(e,"#70a7b2");i.position.y=.218,i.rotation.y=.88,t("bowl",e,{name:"The cat\u2019s bowl",verb:"Feed at",landing:[-1.25,3.33],examine:"An old soup bowl. Someone\u2019s scratched a fish into the bottom."},["feed"]);let s=H(n,-3.21,0,3.97);for(let a=0;a<3;a++)ut(s,"#7d4a2c",[U(a*2.1)*.213,0,q(a*2.1)*.213],[U(a*2.1)*.149,.427,q(a*2.1)*.149],.037);tt(s,"#b7773d",0,.441,0,.274,.074),zt(s);let r=H(n,-2.62,0,2.917);$(r,"#b76132",0,.17,0,.187,.199,.187,!0),tt(r,"#f4bb76",0,.337,0,.111,.049,.136),tt(r,"#986034",0,.365,0,.121,.01);for(let a=0;a<6;a++)tt(r,"#ffce54",U(4*a)*.053,.381+a*.004,q(4*a)*.071,.033,.011);return zt(r),a=>{i.visible=["jar","hired"].includes(a.breakfast),s.visible=a.breakfast==="hired",r.visible=a.breakfast==="jar"}}function DM(n){let t=vt(0,1,0);function e(l,c,h){let u=h.clone().sub(c);l.position.copy(c),l.scale.y=u.length(),l.quaternion.setFromUnitVectors(t,u.normalize())}let i=$g(n),s=H(n);tt(s,"#794122",0,.5,0,.014,1),zt(s);let r=fd(n,"#ee9859"),a=mo(n,"chop"),o=H(n);ut(o,"#93562c",[0,0,-.225],[0,0,.225],.01);for(let l=-1;l<=1;l++)$(o,"#d45c3d",0,0,.114*l,.073,.059,.054,!0),tt(o,"#f7a163",0,.036,.114*l,.054,.027,.061,9);return zt(o),(l,c,h,u)=>{if(i(l,c,h,u),s.visible=!!c?.dish,o.visible=c?.dish==="skewer",a.visible=c?.dish==="chop",r.visible=s.visible&&!o.visible&&!a.visible,!s.visible)return;let d=Math.max(0,1-6*Math.min(1-u,u))**2;l.reachForward(.66+.24*d+.032*U(h*4));let f=vt(-2.94,.667+d*.164,-1.07),p=l.sockets.rightHand.getWorldPosition(vt());e(s,p,f);let g=a.visible?a:o.visible?o:r;g.position.copy(f),g.rotation.set(h*2,pt/2,.14)}}function Kg(n,t,e,i,s){let r=IM(n,t),a=DM(n);PM(n,t,i,s);let o=LM(n,t),l=h1(n,t);for(let u of["fruit","fish"])e.get(u).verbs.unshift("trade");e.get("counter").verbs.push("trade");let c=e.get("cat"),h=c.examine;return{fed:!1,sync(u){o(u),l(u),this.fed=["jar","hired"].includes(u.breakfast),c.examine=this.fed?"He checks the bowl for a second sardine. Then he checks again.":h},update(u,d,f,p,g){r(u,d.tick),a(f,p,u,g)}}}var Ki="#efd6ad",In="#cf9852",J0="#b33421",vi="#ffd071",bi="#713e2c",Lr="#256461",[qa,Ao]=Kn,Ws=n=>n*n*(3-2*n);function kM(n,t,e){let i=H(n,qa,0,Ao);for(let r of[-1.8,1.8]){t.push([r+qa,Ao,.59]);for(let[a,o,l,c]of[[.12,.82,.24,In],[.31,.69,.15,Ki],[.48,.56,.2,Lr],[2.72,.55,.13,Lr],[2.84,.68,.13,Ki],[2.94,.79,.09,In]])G(i,c,r,a,0,o,l,o);tt(i,Ki,r,1.6,0,.286,2.17,.238,12);for(let a=0;a<12;a++){let o=a*pt/6;ut(i,"#ffeac6",[r+.267*q(o),.57,.267*U(o)],[r+.226*q(o),2.66,.226*U(o)],.03,.024)}for(let a of[.59,.66,2.56,2.65])tt(i,In,r,a,0,a<1?.3:.265,.055)}for(let r=-6;r<=6;r++){let a=r===0,o=(f,p,g)=>{let x=(r+f*.5)*.156,m=1.99+p*(a?.315:.2105);return[m*U(x),1.78+m*q(x),g*(a?.34:.27)]},l=f=>[o(-1,-1,f),o(1,-1,f),o(1,1,f),o(-1,1,f)],c=l(1),h=l(-1),u=[],d=(f,p,g,x)=>u.push(f,p,g,f,g,x);d(...c),d(...h.slice().reverse());for(let f=0;f<4;f++){if(!a&&(f===1&&r<6||f===3&&r>-6))continue;let p=(f+1)%4;d(c[p],c[f],h[f],h[p])}Kt(i,a?In:r%2?"#e5be91":Ki,u)}G(i,bi,0,3.04,0,4,.116,.27),G(i,Lr,0,3.14,0,4.12,.098,.33),G(i,vi,0,3.16,.17,4.1,.025,.022),$(i,Lr,0,3.78,.36,.226,.226,.047,!0);for(let r of[-1,1])for(let a=0;a<3;a++)$(i,vi,r*(.19+a*.069),3.77+a*.063,.39,.129,.037,.026).rotation.z=r*.38;G(i,vi,0,3.78,.417,.145,.145,.026).rotation.z=pt/4;for(let r=-5;r<=5;r++){if(!r)continue;let a=r*.156;G(i,In,1.996*U(a),1.78+1.996*q(a),.275,.061,.061,.024).rotation.z=pt/4-a}zt(i);let s=[];for(let r=0;r<4;r++){let a=(r-1.5)*.685,o=H(i,a,3.04,.09);tt(o,bi,0,-.163,0,.019,.33),$(o,vi,0,-.28,0,.066),en(o,"#c77626",[[-.66,.207],[-.595,.174],[-.56,.145],[-.37,.114],[-.326,.064]],16);for(let h of[-.64,-.6,-.389])tt(o,vi,0,h,0,h<-.62?.22:h<-.5?.185:.126,.027);tt(o,bi,0,-.665,0,.182,.02),$(o,In,0,-.703,0,.056),zt(o);let l=H(o);tt(l,J0,0,-.871,0,.018,.335),tt(l,J0,0,-1.05,0,.057,.142,.028),$(l,vi,0,-.97,0,.049),zt(l);let c=H(i,a,2.52,.09);for(let h of[-.03,.033])tt(c,Lr,0,h,0,.17,.066);G(c,vi,0,0,.175,.076,.076,.02).rotation.z=pt/4,zt(c),s.push({pendulum:o,wrap:c,cord:l})}return e("arch",i,{name:"Bell arch",examine:"Four bronze bells. Each cord runs through the eyes of the bells beside it.",verb:"Check",landing:gs(.88,1.39),lines:["A salt-stiff cord hangs from each bell. Someone has tied a red tassel to the end."]},["inspect"],{bounds:new ni().setFromObject(i)}),s}function UM(n,t,e,i){let s=H(n,qa-.32,0,Ao-2.42);t.push([...gs(-.32,-2.42),.87,.6]);for(let[r,a,o,l]of[[.1,1.5,.2,In],[.58,1.19,.78,Lr],[1,1.38,.11,In],[1.1,1.48,.12,Ki]])G(s,l,0,r,0,a,o,.61);G(s,vi,0,.58,.32,.26,.26,.02).rotation.z=pt/4,tt(s,Ki,0,1.35,0,.21,.375,.26),$(s,Ki,0,1.64,0,.221,.261,.209,!0),$(s,In,0,1.815,0,.36,.095,.28,!0),$(s,vi,0,1.91,0,.19,.12,.18),$(s,In,0,1.609,.209,.041,.07,.043);for(let r of[-1,1]){$(s,Ki,.203*r,1.622,0,.041,.066,.045);for(let a=0;a<3;a++)$(s,vi,r*(.29+a*.044),1.92+.064*a,0,.038,.133,.058).rotation.z=-r*.76;$(s,In,r*.077,1.694,.194,.07,.015,.015);for(let a=0;a<4;a++)$(s,"#d2a371",r*(.04+a*.05),1.762-a*a*.014,.164-a*.021,.051,.064,.061);for(let a=0;a<4;a++)G(s,In,r*(.265+a*.084),.584,.322,.045,.071,.024).rotation.z=.785}for(let r=0;r<7;r++)tt(s,vi,.33*q(r*1.83),1.165,.14+.086*U(r),.044,.014);for(let r of[-1,1])$(s,Ki,r*.247,1.94,0,.055,.18,.064).rotation.z=-r*.62,$(s,bi,r*.077,1.65,.19,.024,.018,.016),$(s,J0,r*.52,1.22,.09,.163,.086,.147);zt(s);for(let r of[-1,1])i.flame(H(s,r*.52,1.29,.09),.226,.155,1.14,2.92,!0);e("hermes",s,{name:"Hermes of the market",examine:"Two oil lamps burn at the feet of a small, winged god.",verb:"Read",lines:["Ask in a whisper. Cover your ears. Beyond the arch the first voice you hear is mine."]},["inspect"],{landing:gs(-1.49,-1.92)})}function NM(n,t,e){let i=H(n,ki[0],0,ki[1],pt);t.push([...ki,1.63,.54]),G(i,bi,0,.51,0,2.62,1,.52);for(let r=-6;r<=6;r++)G(i,r%2?"#9f5935":"#b16a37",r*.2,.51,.26,.185,.97,.046);G(i,In,0,1.04,0,2.82,.099,.644);for(let r of[-1.24,1.24]){tt(i,bi,r,1.22,0,.061,2.44),G(i,bi,r,2.578,-.294,.085,.092,1.81).rotation.x=.254,ut(i,bi,[r,1.94,0],[r,2.72,-.96],.042),ut(i,bi,[r,1.99,0],[r*.69,2.39,0],.038),$(i,vi,r,2.365,.056,.039);for(let a of[.16,.84,2.27])tt(i,In,r,a,0,.081,.08)}G(i,bi,0,2.402,0,2.89,.102,.1);for(let r of[-1.14,.53])G(i,bi,0,2.57-(r+.294)*.26,r,2.96,.066,.074);let s=H(i);for(let r=-6;r<=6;r++){let a=r%2?Lr:Ki;G(i,a,r*.234,2.68,-.294,.234,.07,1.87).rotation.x=.254;let o=(l,c)=>[(r+l/6-.5)*.234,2.479-c*(.257+.087*U(l*pt/6)),.62+.022*c];for(let l=0;l<6;l++)for(let[c,h,u]of[[0,.91,a],[.91,.958,In],[.958,1,a]]){let d=o(l,c),f=o(l+1,c),p=o(l,h),g=o(l+1,h);Kt(s,u,[d,f,p,p,f,g])}}ls(s,2.479,1.2);for(let r of[-.978,-.636,.574,.958]){let a=H(i,r,1.1,.04);en(a,r<0?J0:Lr,[[0,.078],[.18,.137],[.24,.06],[.31,.061]]),tt(a,vi,0,.31,0,.076,.032),tt(a,Ki,0,.165,0,.136,.027),tt(a,"#592324",0,.327,0,.057,.01);for(let o of[-1,1])ut(a,In,[o*.069,.298,0],[o*.135,.178,0],.016)}for(let r=0;r<14;r++)$(i,r%2?"#683858":"#953752",-.284+.113*q(r*4),1.141+.057*U(r),.098+.095*U(r*3),.055);zt(i),e("counter",i,{name:"Wine bar",examine:"A notice on the counter reads \u2018Lease to let. See Damaris.\u2019",verb:"Inspect",landing:Ui(.08,-.92),lines:["Two cups on the counter. One\u2019s still warm."]},["inspect"])}function t2(n,t,e,i,s){let r=kM(n,t,e);UM(n,t,e,s),NM(n,t,e);let a=Gs(n,{expression:4,build:0,style:0,outfit:1,hair:1,cloth:5,beard:0});a.root.scale.setScalar(.61),a.sockets.head.scale.setScalar(1.29),a.root.position.set(qa+3.01,0,Ao+1.78),a.root.rotation.y=-1.54;let o=H(n,qa+2.51,.85,Ao+1.77);tt(o,In,0,0,0,.113,.161,.25);for(let g=0;g<12;g++)$(o,"#90334d",.148*q(g*2),.099+g*.005,.15*U(g*2),.073);zt(o);let l=H(o);for(let g of[-.107,.107])for(let x of[-1,1])ut(l,bi,[g,-.85,x*.17],[g,-.055,-x*.119],.031);tt(l,bi,0,-.036,0,.226,.063),zt(l);let c=H(o);for(let g of[-.036,.047])$(c,"#743557",g,0,0,.055,.069,.055,!0);zt(c);let h=g=>i.get(g);function u(g,x,m,_){let v=h(g);v.x=x,v.z=m,v.yaw=_,v.point=[x,m],v.root.position.set(x,0,m),v.root.rotation.y=_}function d(g,x=!1){for(let M of[h("Nikos"),h("Ione"),a])M.face.reset();let m=["sale","signed"].includes(g.stage),_=g.stage==="lease",v=Sn[g.stage];h("arch").verb=["ready","bells"].includes(g.stage)?"Tend":"Check",h("Bion").role=v?.role??"Quay porter",h("Bion").landing=m?Ui(-.77,-.94):null,h("Damaris").landing=v?null:Ui(.08,-.92),u("Damaris",...v?[-2.43,-3.99,-1.27]:[...Ui(.04,.81),pt]),h("Doros").root.visible=!0,h("Nikos").glance=0,h("Nikos").directed=!1,u("Bion",...m?[...Ui(-.75,.75),pt]:v?[-3.68,-3.94,1.25]:g.stage!=="offer"&&x?[...gs(2.38,-.34),-.74]:[1.58,-2.74,-.37]),u("Nikos",..._?[...Ui(1.28,-.95),-2]:v?[-5.013,-4.719,.9]:["public","figs"].includes(g.stage)?[...gs(-.21,1.18),1.2]:[...gs(-.15,-1.39),pt]);let y=["public","figs"].includes(g.stage);u("Ione",...y?[...gs(2.17,1.78),1.57]:[15.46,7.11,-2.479]),o.visible=a.root.visible=y,h("counter").examine=m?"The notice about the lease is gone. Someone has put out two clean cups.":"A faded price list is nailed to the counter.",h("Damaris").role=v?"Former landlady":"Landlady",h("counter").verb=_?"Witness lease at":m?"Visit":"Inspect",h("counter").landing=m?Ui(-.77,-.94):Ui(.08,-.92)}function f(g,x,m=!0){let _=h("Nikos"),v=_.root.position;_.directed=!0,h("Doros").root.visible=!1;let y=Wt((g-1.15)/2.44,0,1),M=Wt((g-.28)/.83,0,1),b=Ao-1.39+2.57*Ws(y);_.root.rotation.y=pt*(1-Ws(M))+1.2*Ws(Wt((g-3.49)/.83,0,1)),_.animate(g,x,Math.abs(b-v.z)),v.z=b,_.point[1]=b,_.coverEars(Ws(Wt(g/.8,0,1))*(1-Ws(Wt((g-3.5)/.62,0,1))));let w=h("Ione");if(w.root.visible=o.visible=a.root.visible=!0,w.root.position.set(qa+2.17,0,Ao+1.78),w.point=gs(2.17,1.78),w.root.rotation.y=1.57,a.animate(g,x,0),m){let S=(E,R)=>Ws(Wt((g-E)/.28,0,1))*Ws(Wt((R-g)/.32,0,1));_.face.react("wary",S(.08,4.48)),a.face.react("down",S(1.35,3.86)),w.face.react("startled",S(2.4,4.48))}let A=Ws(Wt((g-1.6)/.85,0,1)),T=Ws(Wt((g-3.1)/1.15,0,1));a.reachForward(1-A*.74+T*.42),w.reachForward(.15+T*.72),c.position.set(.26*(1-A)+.09*T,.17+.094*T-.154*(1-A),.072),w.sockets.head.rotation.x=.25,a.sockets.head.rotation.x=-.19}function p(g,x,m){r.forEach(({pendulum:_,wrap:v,cord:y},M)=>{let b=!!(m&1<<M);v.visible=!b,_.rotation.z=b?.19*U(g*4.7+M*2):0,y.visible=b})}return{arrange:d,procession:f,animate:p,bells:r}}var dd={Phaon:{role:"Wine porter",examine:"There\u2019s a dark ring on his shoulder where the wine jar sits.",opening:"If Damaris asks, I went straight there.",replies:[["Straight where?","Fountain. She wants a jug of water. The two men finishing off her best red have decided to stay for dinner."],["Which way out of town?","East past the training yard. At the vines go left for the stone bridge or right for the wooden one. Either way, you\u2019ll be soaking your feet in the river by noon."]]},Cleo:{role:"Potter",examine:"A single blue fingernail has escaped the clay.",opening:"Will you look at the mouth on that one?",replies:[["The man at the gate?","The jar. Though now you mention it, he\u2019s got the same little chip."],["What are they for?","Ashes. Following a particularly good harvest you can sell twice as many for wine, if you keep your mouth shut."]]},Simo:{role:"Wrestling tutor",examine:"One ear has been folded over for some years.",opening:"Take those sandals off if you\u2019re going on the sand.",replies:[["Can anyone wrestle here?","Anyone. Even the magistrate\u2019s allowed a go. He likes to be called the Lion of Corinth. He likes it less when you pick him up."],["Where do I find a real fight?","Across the river, if you believe the stories. Or put your sandals back on and step onto my sand."]]},Lydos:{role:"Shipwright",examine:"A thin curl of pine hangs from his beard.",opening:"How tall are you? Stand still a moment.",replies:[["What for?","I need to know if a man can stand up under the deck. That\u2019s good. How long could you keep your head like that?"],["Where\u2019s the timber from?","The grove east of here. They float the best trunks down the river. We get the ones that swim back."]]},Thessa:{role:"Vine dresser",examine:"Her fingers are stained purple right up to the second knuckle.",opening:"You\u2019re a bit early. Another week and they\u2019ll be sweet.",replies:[["The grapes?","My sons. I\u2019ve sent them to their grandmother\u2019s. She\u2019s got a stick."],["Where\u2019s the mill?","Through the wheat, south of the city. Mind the sails. The miller ducks in his own kitchen out of habit."]]},Melas:{role:"Bridge keeper",examine:"His sandals are still wet from the river.",opening:"Did you come down from the old sanctuary?",replies:[["Why do you ask?","There\u2019s a stone up there with my name on it. My wife put it up after the war. We both feel it\u2019d be tempting fate to take it down."],["How do I get there?","Cross the stone bridge and take the left fork. You\u2019ll see the pillars up among the pines."]]},Tima:{role:"Miller\u2019s daughter",examine:"She leaves a white handprint on everything she touches.",opening:"If you see a black hen with a white tail, she\u2019s mine.",replies:[["Does she come when you call?","No. But she comes when you sit down to eat."],["How far\u2019s the sea?","Keep the mill behind you and follow the road through the olives. You\u2019ll smell the sea before you get there."]]},Thaleia:{role:"Fishmonger",examine:"She can gut a mullet without breaking eye contact. You look away first.",opening:"Give him a moment. I need those scales.",replies:[["What does the cat weigh?","If you go by what he tells them at the fruit stall, he\u2019s wasting away. Eight pounds of skin and bone."],["Is he yours?","My father\u2019s. Dad died last winter. I carried on giving the cat the first sardine off the boat. Took me a month to get the whistle right."],["What can I get for one obol?","A sandworm. Five for a sardine. Or sit down at the pier with a bit of line and see which of us gets the better deal."]]},Damaris:{role:"Landlady",examine:"Her traveling bag is tucked under the counter. The good cups are already packed.",opening:"Mind your feet. That bag\u2019s going to Rhodes.",replies:[["Are you going with it?","Depends how long my son takes to write back. I told him I\u2019d be staying a week. Let him get used to that first."]]},Doros:{role:"Clerk of weights",examine:"Twelve little scratches on his tablet. A thirteenth, very faint, that he\u2019s rubbed out.",opening:"I count fish for the city. She keeps selling them before I finish.",replies:[["Does the cat count?","Only up to three, if the business with the baskets is anything to go by."],["Have you tried counting the money?","I suggested that in spring. They sent a man to count me."]]},Nikos:{role:"Boatman",examine:"Salt has worked its way into every seam. So has the smell of oranges.",opening:"Take the skiff out if you like. Bring back at least as much boat as you borrowed.",replies:[["Why the oranges?","My wife peels one here every morning. Says the smell gets rid of the fish. I tell her it works. I like the company."],["What\u2019s it called?","The Other Woman. My wife named her. Put it on the bill of sale and made me sign twice."]]},Lysias:{role:"Revenue officer",examine:"His good sandals are already pointing towards home.",opening:"The tax office is closed for a religious holiday.",replies:[["Which god?","Whichever one lets us go home early."],["I\u2019ve come to pay.","A short holiday. Possibly over. What have you got?"],["I\u2019m due a refund.","A period of mourning has just begun."]]},Ione:{role:"Fruit seller",examine:"Purple thumbs. A single grape tucked behind one ear.",opening:"A satyr ate half the grapes. He left a very nice review.",replies:[["What did he say?","\u2018A fine, dry finish.\u2019 That was the wicker basket."],["The grape behind your ear\u2026","For my little girl. We play a game where she finds it and I have to be surprised. She\u2019s fourteen now. We still play."]]},Myrto:{role:"Keeper of the spring",examine:"There\u2019s a dry patch on the rim of the fountain exactly the shape of her elbow.",opening:"One obol for a wish. Two if you want her to keep it to herself.",replies:[["Which way to Hermes?","Follow the blue banners north. You\u2019ll hear the bells before you see the god."],["Who\u2019s listening?","The spring has a nymph. The dolphin\u2019s just the mouthpiece. Watch his little face when someone asks for a bigger one."],["What do people wish for?","In the morning, money. In the evening, someone to come home. By dark they\u2019re usually willing to swap."]]},Bion:{role:"Quay porter",examine:"He\u2019s worn a path in the stone between two places he\u2019d rather not be.",opening:"Give me a moment, will you?",replies:[["Where\u2019s the wine bar?","At the far end of the market. Green awning, just past the fruit stall."]]},Kore:{role:"Net mender",examine:"A knot in each end of her belt, in case she forgets. She\u2019s forgotten what.",opening:"My brother\u2019s been fishing for three days. So far he\u2019s caught a sandal.",replies:[["Just the one?","He\u2019s gone back for its mate. Says he knows where the shoal is."],["Was it any good?","Beautiful leather. Little wings at the heel. I told him to put it back before somebody comes looking."]]},cat:{name:"Harbor cat",role:"On the scales",examine:"A trace of blue on the left ear. A sardine in remarkably poor health.",opening:"The cat has declined to comment.",replies:[["Fish?","The cat sets down the sardine, very deliberately, on your foot."],["Who painted your ear?","He rubs his cheek against your shin. You now have a little blue mark, too."]]}},pd={banner:{name:"Winged standard",examine:"Gold wings on blue linen. A line of them runs from the fountain to the shrine of Hermes."},column:{name:"Customs colonnade",examine:"A row of little cuts marks the height of the official\u2019s children."},temple:{name:"Court of Hermes",examine:"Coins are wedged between the paving stones. A bent spoon lies beside them."},cypress:{name:"Cypress",examine:"The branches smell of resin and hot dust."},barrel:{name:"Wine cask",examine:"The bung has a dozen little holes. Someone\u2019s been sampling it with a reed."},fountain:{name:"Dolphin fountain",verb:"Listen to",reach:1.96,solid:!0,examine:"The bronze is green except for the nose, polished bright by a thousand hopeful thumbs.",lines:["Beneath the splash of water, a woman whispers, \u201CI said a little bigger.\u201D","You hear a coin hit the bottom. A moment later, someone down there says, \u201COw.\u201D","For a moment the water falls upwards. Myrto carries on picking at her thumbnail."]},fish:{name:"Fish stall",verb:"Inspect",landing:[-2.16,.54],examine:"The price of sardines has been scratched out so often you can see daylight through the board.",lines:["One little tray under the counter is marked \u2018Losses\u2019. It\u2019s lined with a folded blanket."]},fruit:{name:"Fruit stall",verb:"Inspect",landing:[16.71,7.03],examine:"Figs at the front, suspiciously round apples at the back.",lines:["A notice reads \u2018No credit. No exceptions.\u2019 Below it, in a child\u2019s hand, \u2018Mum owes me two figs.\u2019"]},tree:{name:"Olive tree",examine:"Cloth strips tied to a low branch. Someone\u2019s written the name of a ship on each one."},house:{name:"Harbor house",examine:"Through an open shutter you hear a couple arguing in whispers. They stop when you do."},pot:{name:"Amphora",examine:"There\u2019s a hairline crack in the clay. Someone has mended it with the pitch they use on boats."},flowers:{name:"Bougainvillea",examine:"All that trouble to grow a flower the size of a fingernail. The pink bits are leaves."},crate:{name:"Cargo crate",examine:"\u2018This way up\u2019 is stamped on three different sides."},mosaic:{name:"Dolphin mosaic",examine:"Two dolphins chasing each other round the market. Neither has gained an inch since the founding of the city."},boat:{name:"Nikos\u2019s skiff",verb:"Board",examine:"The name on the stern has been painted over twice. You can still make out \u2018The Other Woman\u2019."}};var Eo="#ebc899",FM="#b73d29",Q0="#ca603b",Xs="#fff0c6",qs="#70402b",Ys="#bd7b44",$0="#975731",n2="#45281f",xd="#2e3b40",Ya="#e4a039";var Bn=Ue(16);function Dr(n){return n[Math.floor(Bn()*n.length)]}function md(n,t,e,i,s){let r=H(n,t,e,i,Bn()*Lt);r.scale.setScalar(s),en(r,Dr([Q0,"#dd8145","#d89353"]),[[0,.48],[.16,.53],[1.3,1],[1.69,.98],[2.01,.51],[2.31,.5]],13);for(let[a,o,l]of[[.19,.59,.12],[1.4,1.014,.19],[1.65,1,.052],[1.98,.62,.08],[2.32,.61,.137]])tt(r,xd,0,a,0,o,l,o,13);for(let a=0;a<13;a++){let o=H(r,0,1.4,0,a*Lt/13);G(o,"#edb96f",0,0,1.004,.091,.091,.018).rotation.z=pt/4}tt(r,n2,0,2.391,0,.48,.01);for(let a of[-1,1])Te(r,Q0,[[.46*a,2.2,0],[.89*a,2.19,0],[1.08*a,1.99,0],[.938*a,1.63,0]],.095)}function gd(n,t,e,i,s=.86){let r=H(n,t,e,i,(Bn()-.5)*.32);G(r,qs,0,s/2,0,s,s,s);for(let a=0;a<5;a++)G(r,Ys,(a-2)*s/5,s,0,s*.19,.026,s);for(let a=0;a<4;a++){let o=H(r,0,s/2,0,a*pt/2);for(let l=0;l<5;l++)G(o,l%2?$0:"#a56a37",(l-2)*s/5,0,.505*s,s*.19,s,.023);for(let l of[-1,1])G(o,Ys,l*.448*s,0,.528*s,.084*s,s,.05),G(o,Ys,0,.448*s*l,.53*s,.84*s,.104*s,.05);for(let l of[-1,1])for(let c of[-1,1])$(o,"#533a29",l*.448*s,c*.399*s,.528*s+.026,.025);G(o,Ys,0,0,.547*s,.09*s,s*1.08,.048).rotation.z=.78}}function e2(n,t){G(n,qs,0,.418,0,2.92,.78,1.36);for(let e=0;e<17;e++)G(n,e%2?Ys:"#b16b39",1.36-.17*e,.43,.687,.158,.78,.036);for(let e of[-1,1])G(n,Ys,0,.885,.667*e,3.01,.156,.056);og(n,t?"#cc8235":FM);for(let e of[-1,1]){G(n,qs,1.29*e,.436,.733,.108,.83,.083);for(let i of[.156,.725])$(n,Ya,1.29*e,i,.789,.027)}for(let e=-1;e<=1;e++){let i=H(n,e*.918,.875,0);i.rotation.x=.24,G(i,qs,0,0,0,.895,.092,1.272);for(let s of[-1,1])G(i,Ys,s*.427,.023,0,.061,.19,1.29);if(t){let s=[["#b2bc50","#869b30","#a4b232"],["#d95527","#ee9633","#de7626"],["#733864","#943d67","#562e55"]][e+1];for(let r=0;r<39;r++){let a=r>=24,o=a?(r-24)%3:r%4,l=Math.floor(a?(r-24)/3:r/4),c=Dr(s),h=(o-(a?1:1.5))*.193+(Bn()-.5)*.012,u=Bn()*Lt,d=(l-(a?2:2.5))*.19+(Bn()-.5)*.012,f=H(i,h,a?.272:.136,d,u);if(f.rotation.z=.18*U(u*4),$(f,c,0,0,0,.097,.094,.096,!0),!!a&&(ut(f,qs,[0,.078,0],[.009,.119,.003],.008,.006,5),r%3!==1)){let p=[.004,.103,0],g=[.098,.138,.012];Kt(f,"#536729",[p,[.047,.13,-.022],g,g,[.053,.106,.028],p])}}}else for(let s=0;s<4;s++){let r=mo(i,e===0?"mullet":"fish");r.position.set(0,.046,.392-.271*s),r.rotation.y=pt+.14*(Bn()-.5),r.scale.set(1.14,1,.91)}}}function OM(n,t,e,i,s,r){rg(n,t,e,i,s,r);let a=["#a84930","#486c6a","#bd7841","#994c37"][s%4];G(n,Dr(["#f5d49f","#f3dcb8","#e9be92","#efca9d"]),0,e/2,0,t,e,i),G(n,a,0,.57,0,t+.048,1.14,i+.047);for(let c of[.17,1.11,1.24,e-.1])G(n,c===.17?Eo:c===1.24?a:Xs,0,c,0,t+.145,c===.17?.34:.089,i+.145);for(let c of[-1,1])for(let h=0;h<Math.floor(e/.482);h++)G(n,h%2?Xs:Eo,c*(t/2-.154),.24+h*.482,i*.5,.39,.468,.23);let o=-Math.min(t*.195,t/2-1.36),l=H(n,o,0,i/2);G(l,n2,0,1.5,.026,1.95,2.95,.089);for(let c=-4;c<=4;c++)G(l,c%2?$0:"#91502e",c*.202,1.59,.093,.192,2.71,.055);for(let c of[-1,1]){G(l,Xs,c*.999,1.62,.147,.254,2.94,.33),G(l,qs,0,1.64+.822*c,.133,1.78,.123,.055);for(let h of[-1,1]){let u=H(l,c*.759,1.64+h*.822,.167);G(u,"#473a30",0,0,0,.314,.149,.023);for(let d of[-1,1])$(u,"#c69b5c",d*.091,0,.012,.028)}G(l,"#64402a",c*.197,1.533,.145,.136,.231,.053),$(l,Ya,c*.197,1.552,.162,.082)}G(l,Xs,0,3.06,.142,2.429,.32,.42);for(let c=0;c<3;c++)G(l,c%2?Eo:Xs,0,.085+.17*c,.517-c*.166,3.19-c*.22,.17,1.141-.33*c);if(s===0){ut(l,qs,[1.18,2.84,.09],[1.18,2.84,1.15],.049),Te(l,Ya,[[1.18,2.84,1.1],[1.18,2.14,1.1],[1.18,2.14,.34],[1.18,2.84,.34]],.028);for(let c of[-1,1]){let h=.722+.38*c;for(let u of[-1,1])ut(l,Ya,[1.18,2.13,h],[1.18,1.772,h+u*.138],.014);tt(l,Ya,1.18,1.761,h,.105,.05,.176)}}for(let c of[-1,1]){let h=i*.22;Kt(n,Eo,[[t/2*c,e,-i/2],[t/2*c,e,i/2],[t/2*c,e+h,0]]);let u=Math.atan2(h,i/2),d=i*.59,f=H(n,0,e+h-d*.5*U(u),d*.5*q(u)*c);f.rotation.x=u*c,G(f,"#923f29",0,0,.014*c,t+.53,.166,d-.056);let p=Math.floor((t+.53)/.348);for(let g=0;g<=p;g++)tt(f,Dr([Q0,"#db7444","#ce5833"]),-t/2-.26+g*(t+.52)/p,.08,0,.131,d,.134,7).rotation.x=pt/2;for(let g=0;g<p;g++){let x=(g+.5)*(t+.52)/p-t/2-.26;for(let m=-2;m<=2;m++)G(f,Dr(["#c45835","#b64c2d","#c5623d"]),x,.094,d*.195*m,.245,.038,.193*d)}for(let g=1;g<6;g++)G(f,"#b44e30",0,.093,i*.102*(g-3),t+.61,.073,.048)}tt(n,Q0,0,e+i*.22+.132,0,.163,t+.91,.163,10).rotation.z=pt/2}function BM(n){for(let[t,e,i,s]of[[.13,1.592,.26,Eo],[.414,1.417,.473,"#e8c38f"],[.669,1.509,.148,Xs],[.75,1.319,.029,"#409c99"],[.943,.324,.51,Eo],[1.34,.266,.38,Xs],[1.55,.714,.111,Eo],[1.612,.614,.031,"#53b8b5"],[1.716,.143,.21,Xs]])tt(n,s,0,t,0,e,i,e,22);for(let t=0;t<22;t++){let e=H(n,0,0,0,t*Lt/22);G(e,t%2?"#f7d69c":"#f8dfb7",0,.69,1.412,.411,.138,.241),G(e,"#306461",0,.459,1.403,.209,.209,.037).rotation.z=pt/4,$(e,"#db9e5c",0,.458,1.432,.072,.072,.027);let i=.48+Bn()*.72;tt(e,"#ffe094",0,.769,i,.039,.009,.039,7)}}function i2(n){let t=H(n),e=H(n),i=[],s=[],r=s1(n),a=gg(n,r.night),o=Oa(n,-9.85,-1.5,-pt/2),l=yg(o),h=[Oa(n,-10.7,-7.56,-.43,1.58,!0),Oa(n,-21,-10,1.48,1.31,!0),Oa(n,-18,20,1.97,1.8,!0),Oa(n,-35,1,.5,1.45,!0)],u=(Y,j,z,B)=>hs(n,Y,.013,j,z,B),d=new Map;function f(Y,j,z,B,nt={}){let mt=[j.position.x,j.position.z],at={id:Y,root:j,point:mt,verbs:B,...z,...nt};return d.set(Y,at),j.userData.targetId=Y,at}f("boat",o,pd.boat,["board"],{landing:yo});function p(Y,j,z={}){let B=pd[Y],nt=B.verb?Y:Y+"-"+d.size;return f(nt,j,B,B.verb?["inspect"]:[],{kind:Y,...z})}function g(Y,j,z,B,nt,mt,at){let kt=H(n,j,0,z,B);nt(kt),zt(kt);let Ut=Y==="house"?new ni().setFromObject(kt):void 0;return p(Y,kt,{w:mt,d:at,yaw:B,bounds:Ut}),mt&&(i.push([j,z,mt,at]),u(j,z,mt*3,(at||mt)*3)),kt}let{west:x,east:m,north:_,south:v}=Ce,y=Jg(n);jg(n,i,{crate:gd,pot:md,lights:r}),hl(y.material),G(t,"#ac8863",(x+m)/2,-.816,(_+v)/2,m-x,1.582,v-_);for(let Y=_;Y<v;Y++){G(t,Xs,-5.474,-.145,Y+.5,.372,.318,.98);for(let j=0;j<3;j++)G(t,j?"#977757":"#c59969",-5.493,-.526-j*.48,Y+.494,.272,.461,.973)}for(let Y=0;Y<13;Y++)G(t,Dr([$0,Ys,"#aa6d3b"]),-5.671-Y*.348,-.091,-3.6,.331,.182,2.26);for(let Y=1;Y<13;Y++)for(let j of[-1,1]){let z=-5.671-Y*.348;tt(t,"#504138",z,.001,-3.6+j*.817,.025,.011,.025,6),G(t,"#905931",z+.09,.002,-3.6+j*.46,.011,.005,.26+Bn()*.63)}Hs(t,-6.94,.022,-4.32,.217);for(let Y of[-6.25,-8.234,-9.862])for(let j of[-4.72,-2.48])tt(t,qs,Y,-.619,j,.153,2.24),tt(t,"#b98550",Y,.506,j,.133,.015,.133,10),tt(t,$0,Y,.523,j,.065,.019,.065,8),ag(H(t,Y,.208,j,Y+j)),i.push([Y,j,.335]);p("mosaic",Hg(n,2.189,1.484));for(let[Y,[j,z,B,nt,mt,at]]of zd.entries()){let kt=Math.abs(at)===1,Ut=g("house",j,z,at*pt/2,bt=>OM(bt,B,nt,mt,Y,r),(kt?mt:B)/2+.25,(kt?B:mt)/2+.25);if(Y!==0&&Y!==8){let bt=Ut.localToWorld(vt(-Math.min(B*.195,B/2-1.36)+1.038,2.51,mt/2+.31));r.lantern(bt.x,bt.y,bt.z,Ut.rotation.y)}Y%4===0&&Vg(Ut,B*.201,2.34,mt/2+.019,B*.415);let I=Ut.localToWorld(vt(-Math.min(B*.195,B/2-1.36),0,mt/2+.53));i.push([I.x,I.z,kt?.82:1.84,kt?1.84:.82])}g("fish",-3.978,1.411,1.22,Y=>e2(Y,!1),1.364,1.956),g("fruit",...Bd,-2.98,Y=>e2(Y,!0),1.96,1.26);for(let[Y,j,z]of wl)g("tree",Y,j,0,B=>{ud(B,.69),H0(H(B,0,.143,0),0,0,z,Math.min(.65,.54/z))},.99);for(let[Y,j]of Tl)g("cypress",Y,j,0,z=>{ud(z,.445),G0(H(z,0,.14,0),4.2+Bn()*1.9)},.714);for(let Y of[4.65,7.98])g("column",Y,-4.73,0,j=>Cr(j,0,0),.7);for(let Y of[4.65,7.98])r.lantern(Y,2.32,-4.464);tt(t,qs,-6.25,1.49,-4.72,.095,2.04,.089),tt(t,Ys,-6.25,2.52,-4.72,.13,.08),r.lantern(-6.25,2.02,-4.72,pt);for(let Y of[-4.39,-8.73])for(let j of[-1,1])g("banner",Vr[0]+j*2.53,Y,0,z=>lg(z,-j),.449);g("temple",Vr[0],-19.36,0,ug,4,.68);for(let[Y,j,z,B]of[[-4.874,3.54,.4,!0],[-3.51,3.33,.277],[-4.76,-.772,.31],[.364,-5.54,.38,!0],[.945,-5.49,.249],[4.9,-5.31,.322],[7.61,-5.32,.399,!0],[10.88,-17.19,.31,!0],[5.78,3.13,.395,!0],[5.03,3.12,.282],[7.48,3.03,.276],[9.85,6.72,.45,!0],[.111,7.67,.43,!0],[-.58,7.75,.29],[20.182,-1.674,.45,!0],[21.01,-1.76,.28],[23.63,12.18,.464,!0],[17.77,14.02,.314],[26.92,6.2,.4,!0],[26.97,6.91,.234],[26.43,-6.63,.315,!0],[16.41,16.17,.412,!0],[8.127,14.32,.424],[4.1,13.31,.399,!0],[1.395,12.41,.314],[16.71,-18.42,.34]])g(B?"flowers":"pot",Y,j,0,nt=>{md(nt,0,0,0,z),B&&z0(nt,0,z*2.31,0,z*2.91)},z+.19);for(let[Y,j,z]of[[-4.232,-6.282,2],[-3.138,-6.383,1],[-4.675,-5.34,1],[-4.581,-1.624,1],[-3.55,4.629,2],[6.17,-5.28,1],[7.21,-10.83,2],[6.19,-10.94,1],[18.98,9.316,1],[18.94,8.29,1],[27.01,-2.8,2],[14.33,14.12,1]])g("crate",Y,j,0,B=>{for(let nt=0;nt<z;nt++)gd(B,0,nt*.876,0);z===1&&Y<0&&j<-2&&Hs(H(B,0,0,0,Y+j),0,.893,0,.215)},.714,.714);for(let[Y,j]of[[-2.12,-6.335],[-2.59,-5.44],[-3.9,5.69],[18.93,12.74],[18.89,13.61],[23.14,13.28],[2.57,12.223]])g("barrel",Y,j,0,z=>Er(z,0,0),.66);let[M,b]=Vr,w=H(n,M,0,b);BM(w),i.push([M,b,1.799]),u(M,b,5.15);for(let[Y,j]of[[.301,1.431],[.585,1.437],[1.152,.35],[1.478,.44],[1.604,.719]])tt(w,"#bb8043",0,Y,0,j,.044,j,24);let A=[],T=H(w,0,1.688,0,-.831),S="#347c74",E="#65aca0";Te(T,S,[[.146,.02,-.19],[.096,.198,-.22],[0,.391,-.198],[-.06,.516,-.036],[-.07,.522,.164],[-.048,.424,.28]],.088,.161),$(T,S,-.069,.447,.279,.153,.147,.181,!0),ut(T,E,[-.062,.408,.303],[-.059,.314,.547],.081,.037);for(let Y of[-1,1])$(T,Ya,Y*.123-.059,.454,.342,.018),Kt(T,S,[[Y*.096-.059,.491,.2],[Y*.351,.321,-.048],[Y*.101,.428,.015]]);Kt(T,S,[[-.067,.562,.164],[0,.801,-.213],[-.045,.572,-.113]]);for(let Y=0;Y<8;Y++){let j=H(w,0,0,0,Lt*Y/8);Te(j,"#9be8e4",Array.from({length:9},(z,B)=>[0,1.632-.873*(B/8)**2,.631+.487*B/8]),.027,.014);for(let z=0;z<3;z++){let B=Y*Lt/8+z*.07,nt=bn(n,new fr(.045,0),new ke({color:"#d4ffef"}),M+U(B)*1.118,.768,b+q(B)*1.118);A.push(nt)}}zt(w),p("fountain",w);for(let Y=0;Y<29;Y++){let j=-76+Y*5.6;$(e,Dr(["#878962","#96866e","#728068"]),-42-Bn()*8,-2,j,7+Bn()*7,4+Bn()*9,8,!0)}for(let[Y,j]of[[-28,-17],[-31,23],[-21,-48],[-25,51]]){$(e,"#b0976f",Y,-1.6,j,7.39,3.26,6,!0);for(let z=0;z<9;z++)$(e,Dr(["#65723e","#4a5b3b","#576631"]),Y+Bn()*6-3,1.1,j+Bn()*5-2.5,.41,2+Bn()*2,.453,!0)}zt(e),zt(t),hl(t.children[0].material);function R(Y,j,z,B,nt){let mt=Gs(n,{outfit:1,...nt});mt.root.position.set(Y,Ln(Y,j),j),mt.root.rotation.y=z;let at=f(B,mt.root,dd[B],["talk"],{...mt,name:B,x:Y,z:j,yaw:z});return s.push(at),!ll[B]&&!["Nikos","Bion","Ione","Damaris"].includes(B)&&i.push([Y,j,.414]),at}R(-2.363,1.7,1.419,"Thaleia",{expression:3,form:1,build:2,face:1,style:2,cloth:3,scarf:1,outfit:3,shoes:2}),R(4.11,-2.38,-1.94,"Doros",{expression:4,build:0,face:3,style:4,beard:1,hair:1,cloth:1,outfit:4}),R(-5.013,-4.719,.9,"Nikos",{expression:5,skin:2,face:2,beard:2,style:1,cloth:4,shoes:1}),R(6.3,-4.28,-.277,"Lysias",{expression:1,build:2,face:2,skin:3,style:1,beard:3,scarf:2,outfit:2,shoes:1}),R(15.46,7.11,-2.479,"Ione",{expression:2,form:1,style:5,skin:4,cloth:7,scarf:4,outfit:3}),R(16.427,-1.19,-1.64,"Myrto",{expression:0,form:1,face:3,style:2,hair:4,cloth:5,outfit:4,shoes:2}),R(-.834,-3.6,1.55,"Bion",{expression:0,beard:2,hair:2,build:0,cloth:2}),R(1.82,8.97,1.55,"Kore",{expression:4,style:3,hair:1,skin:3,form:1,cloth:6,face:1,shoes:2}),R(...Ui(.04,.81),pt,"Damaris",{expression:3,form:1,build:2,style:4,hair:4,skin:2,cloth:3,scarf:1,outfit:4});let F=t2(n,i,f,d,r),D=H(n,-2.4,0,3.326,.383);$(D,"#c06427",0,.196,0,.114,.115,.262,!0);for(let Y of[-1,1])for(let j of[-1,1])ut(D,"#e99550",[.066*Y,.174,.147*j],[.072*Y,.012,.158*j],.046,.031);Te(D,"#b75520",[[0,.2,-.199],[0,.247,-.399],[.057,.473,-.458],[.142,.482,-.421]],.038,.027),zt(D);let k=H(D,0,.305,.177);$(k,"#e88b34",0,.023,.019,.118,.112,.111,!0);for(let Y of[-1,1]){tt(k,Y>0?"#c66527":"#468098",Y*.071,.126,0,.053,.119,.003,5),$(k,"#f7c284",Y*.029,-.008,.118,.042,.037,.031,!0),$(k,"#ffe986",Y*.049,.039,.111,.022,.024,.012,!0),$(k,xd,Y*.049,.039,.121,.009,.023,.005,!0);for(let j of[-1,1])ut(k,"#ebddae",[Y*.034,-.015,.143],[Y*.152,j*.021,.175],.002)}$(k,"#723b33",0,.007,.15,.017,.012,.009),zt(k);let N=H(k);$(N,"#94b2b0",.019,-.052,.133,.184,.049,.048,!0),$(N,xd,-.107,-.039,.167,.009);for(let Y of[-1,1])$(N,"#50808c",.197,-.052+.025*Y,.132,.048,.027,.013).rotation.z=Y*.65;zt(N),s.push(f("cat",D,dd.cat,["talk","pet"],{height:.51,reach:.79,yaw:.383})),i.push([-2.4,3.326,.36]);let Z=Kg(n,f,d,i,r),O=Zg(n,i,f,{pot:md,crate:gd,lights:r}),it=Ng(n,r.night),lt=Wg(n,O.shade,r.night);lt.ground.push(y);let rt={Phaon:{expression:4,form:0,build:0,skin:2,hair:1,scarf:2,cloth:1,outfit:1},Cleo:{expression:2,form:1,build:1,skin:3,style:5,hair:1,cloth:2,outfit:3},Simo:{expression:3,build:2,skin:2,beard:3,style:1,scarf:0,cloth:0,outfit:2},Lydos:{expression:5,build:2,skin:1,hair:4,beard:2,style:3,cloth:5,outfit:4},Thessa:{expression:2,form:1,build:0,skin:1,hair:2,style:4,cloth:4,outfit:3},Melas:{expression:1,build:1,skin:3,beard:2,style:2,cloth:3,scarf:1,outfit:2},Tima:{expression:4,form:1,build:1,skin:1,hair:3,style:5,cloth:6,outfit:1}};for(let[Y,j]of Object.entries(rt)){let[z,B,,nt]=ll[Y].stops[0];R(z,B,nt,Y,j)}let _t=m1(i);for(let Y of s)ll[Y.id]&&(Y.step=Og(_t,ll[Y.id]));let Mt=d.get("cat");return Mt.z=3.326,Mt.animate=Y=>{let j=Z.fed;N.visible=!j,k.rotation.x=j?.46+.14*U(Y*5):.07*q(Y*2)},{sites:Z,lights:r,ground:lt.ground,landmarks:O.landmarks,boat:o,talk:s,targets:d,ritual:F,nav:_t,animate(Y,j,z,B,nt,mt){lt.update(Y,mt),O.update(Y),it(Y,mt),l(Y,j,B);for(let at of[o,...h])xg(at,Y);a(Y,o,z,mt);for(let[at,kt]of A.entries())kt.position.y=.743+.134*Math.abs(U(Y*4.48+at));for(let at of s){if(at.directed)continue;let kt=at.root.position,Ut=at.id===nt,I=Math.hypot(mt.x-kt.x,mt.z-kt.z),bt=at===Mt&&Z.fed?1.376:at.yaw,xt=0;at.step&&([xt,bt]=at.step(at,j,mt,Ut),kt.set(at.point[0],Ln(...at.point),at.point[1])),Ut&&I<2.7&&(bt=Math.atan2(mt.x-kt.x,mt.z-kt.z));let dt=Fn(at.root.rotation.y,bt);if(at.step){let gt=Math.max(-4.12,Math.min(4.12,dt*7));at.root.rotation.y+=Math.sign(dt)*Math.min(Math.abs(dt),Math.abs(gt)*j);let Qt=Fn(bt,Math.atan2(mt.x-kt.x,mt.z-kt.z)),It=!Ut&&I<3.2&&Math.abs(Qt)<1.32?.56*Qt:0,$t=at.motion;$t.look=($t.look||0)+(Math.max(-.72,Math.min(.72,dt*.72+It))-($t.look||0))*(1-Math.exp(-9*j)),$t.turn=($t.turn||0)+(gt/4.12-($t.turn||0))*(1-Math.exp(-7*j)),$t.manner=U(at.x*4.76+at.z*.59)}else at.root.rotation.y+=dt*(1-Math.exp(-10*j));I>40&&!Ut||(at.animate?.(Y+at.z,j,xt,!1,at.greet>Y),at.id==="Nikos"&&at.point[1]<-14&&!Ut&&(at.reachForward(.85),at.sockets.head.rotation.x=.21+.044*U(Y*2)))}}}}var ie=n=>document.getElementById(n),yd=ie("game"),Co;try{Co=new va({canvas:yd,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(n){throw ie("loader").textContent="This harbor needs WebGL 2. Please enable hardware acceleration or try another browser.",n}Co.shadowMap.enabled=!0;Co.shadowMap.type=Mh;var zn=new Cs,Js=new pn(36,1,.24,69);zn.background=new Gt("#cce5eb");zn.fog=new vc("#d6e3db",16,64);var K0=new Rs("#e0ebff","#e6c0b5",1.425);zn.add(K0);var es=new Wi("#ffe5ba",2.827),Td=vt(-10,16,6).normalize(),a2=vt(0,1,0).cross(Td).normalize(),zM=Td.clone().cross(a2);function VM(n){let t=34/_d,e=es.target.position.copy(n);for(let i of[a2,zM]){let s=e.dot(i);e.addScaledVector(i,Math.round(s/t)*t-s)}es.position.copy(e).addScaledVector(Td,31)}zn.add(es.target);es.castShadow=!0;Object.assign(es.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.1,far:69});var _d=innerWidth<720?1024:2048;es.shadow.mapSize.set(_d,_d);es.shadow.normalBias=.023;es.shadow.bias=-24e-5;zn.add(es);var yl=Ug(),Gn=i2(zn),{boat:js,nav:HM}=Gn,tu=ie("night");function GM(n){Gn.lights.setNight(n),tu.setAttribute("aria-pressed",String(n)),tu.title=n?"Switch to day":"Switch to night"}tu.onclick=()=>GM(tu.getAttribute("aria-pressed")!=="true");var WM=new Gt("#ffe6c2"),XM=new Gt("#9bbcff"),qM=new Gt("#e0ebff"),YM=new Gt("#849ddd"),ZM=new Gt("#e6c0b5"),jM=new Gt("#70648f"),JM=new Gt("#d6e3db"),QM=new Gt("#202f50");function $M(){let n=Gn.lights.night.value;K0.color.copy(qM).lerp(YM,n),K0.groundColor.copy(ZM).lerp(jM,n),K0.intensity=1.404-.791*n,es.color.copy(WM).lerp(XM,n),es.intensity=2.78-2.094*n,zn.fog.color.copy(JM).lerp(QM,n),zn.background.copy(zn.fog.color),zn.fog.far=64-16*n}var $s=V1({getItem:n=>localStorage.getItem(n),setItem:(n,t)=>localStorage.setItem(n,t)}),ja={...wr};try{let n=$s.look;for(let[t,e]of Object.entries({...gi,...Sr}))Number.isInteger(n?.[t])&&e[n[t]]&&(ja[t]=n[t])}catch{}var Ge=H(zn,0,0,.29),ts=Gs(Ge,ja);Ge.rotation.y=-.05;var xn=0,Zs=[],xl=!1,We=!1,Ks=!1,Di=!1,kr=0,vd=null,Ur=Ge.rotation.y,iu=.095,bd=0,Ro=!1,Za=!1,Md=0,Io=1,wn=y1(HM,Gn.targets),su=Yd(),Nr=C1(zn,Gn,$s,wn,su),Fr=Tg(Js,Gn),c2=vg(ie("map"),Gn),KM=_g(Gn,Ge,Js),Qs=H(zn),l2=new ke({color:"#fff2a0",side:Re}),t4=new ke({color:"#9b5124",side:Re});function Sd(n,t,e,i,s,r){let a=new ge(new Gi(n,t,32,1,e,i),s);a.rotation.x=-pt/2,a.position.y=r,Qs.add(a)}Sd(.07,.107,0,pt*2,l2,.003);for(let n=0;n<4;n++){let t=n*pt/2;Sd(.255,.34,t+.09,pt/2-.18,t4,0),Sd(.276,.321,t+.11,pt/2-.22,l2,.004)}Qs.visible=!1;var h2=0;function u2(n){Qs.visible=!!n,h2=xn,n&&Qs.position.set(n[0],We?vo+.133:Ln(...n)+.036,n[1])}function f2(){Co.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(32e5/(innerWidth*innerHeight)))),Co.setSize(innerWidth,innerHeight,!1),Js.aspect=innerWidth/innerHeight,Js.updateProjectionMatrix()}f2();addEventListener("resize",f2);function ru(){if(Di){Ja=!1,Io=1,iu=-.435;return}Fr.reset()}ie("north").onclick=ru;ie("pace").onclick=()=>{xl=!xl,wn.send({type:"pace",running:xl}),ie("pace").setAttribute("aria-pressed",xl),ie("pace").title=xl?"Walk":"Run",ie("pace").setAttribute("aria-label",ie("pace").title)};var d2=R1(ie("chat"),$s.recent,()=>ai.leave()),{say:Vn}=d2;function p2(n,t=null){Zs=n,vd=t,u2(Zs.at(-1))}var Po=[-9.85,-1.5],Hn;function m2(n){let t=Ge.getWorldPosition(vt());zn.attach(Ge),Hn={toSea:n,start:t,elapsed:0},Ur=n?-.31:pt-.31,ie("sail").disabled=ie("edit").disabled=!0,an.refresh()}function e4(n){let{toSea:t,start:e}=Hn;Hn.elapsed+=n;let i=Wt(Hn.elapsed/.53,0,1),s=t?js.localToWorld(vt(0,.235,0)):vt(yo[0],0,yo[1]);Ge.position.copy(e).lerp(s,i),Ge.position.y+=U(i*pt)*.43,Ge.rotation.y+=Fn(Ge.rotation.y,Ur)*(1-Math.exp(-16*n)),ts.animate(xn,n,n*1.16),i>=1&&(Hn=null,ie("sail").disabled=ie("edit").disabled=!1,n4(t))}function n4(n){We=n,Ks=!1,kr=0,ie("sail").title=We?"Return to dock":"Board skiff",ie("pace").hidden=ie("edit").hidden=We,an.refresh(),ie("sail").setAttribute("aria-label",ie("sail").title),We?(js.add(Ge),Ge.position.set(0,.235,0),Ge.rotation.set(0,0,0),Ur=-pt/2,ru()):(zn.add(Ge),Ge.position.set(yo[0],0,yo[1]),Ur=pt/2,Ge.rotation.set(0,Ur,0),js.rotation.y=-pt/2,js.position.x=Po[0],js.position.z=Po[1],wn.send({type:"stop"}),Vn("Back on the pier."))}function i4(){Ks||Hn||(We?(Ks=!0,p2([[Po[0],-.03],Po],()=>m2(!1)),Vn("Heading back to the pier\u2026")):vl({type:"act",id:"boat",verb:"board"}))}ie("sail").onclick=()=>Or({verb:"board"});var ds=ie("menu"),ps=ie("tag"),g2=ie("conversation");function Do(){ds.hidden=ps.hidden=!0}document.addEventListener("pointerdown",n=>{ds.contains(n.target)||Do()});var ai=wg({sound:su,account:$s,world:Gn,view:Fr,anchor:Ge,camera:Js,choose:Or,say:Vn,player:()=>ts,clock:()=>xn,release(){wn.send({type:"release"}),an.refresh(),d2.bottom()},closeJournal:()=>an.collapse(),clear(){an.close(),Do()}}),Ad=ai.leave,an=sg({sound:su,fight:Nr.fight,account:$s,world:Gn,player:()=>ts,travel:wn,choose:Or,say:Vn,away:()=>!!(We||Hn||Ks),journal:ai.showJournal,menu:y2,tip(n,t,e){if(!n||!ds.hidden){ps.hidden=!0;return}wd=null,ps.textContent=n,ps.hidden=!1,Ed(ps,t+12,e>64?e-ps.offsetHeight-10:e+18)},clear:Do});function vl(n){if(n.verb==="attack"&&Nr.fight.attacking&&Nr.fight.active.id===n.id)return;Nr.fight.interrupt(),wn.send(n)||(wn.send({type:"stop"}),Vn("There\u2019s no clear way to get close enough.")),u2(wn.view.route?.steps.at(-1)?.b)}function s4(n){let t=Gn.targets.get(n.id);switch(n.verb){case"attack":Nr.fight.engage(n.id,wn.snapshot.point)||(wn.send({type:"release"}),Vn("It slipped away."));break;case"board":m2(!0);break;case"trade":case"fish":case"cook":case"pickup":an.arrive(n),wn.send({type:"release"});break;case"feed":ai.bowl();break;case"talk":ai.speak(t);break;case"pet":t.pets=(t.pets??0)+1,Vn(t.pets%2?"He leans into your hand. The purring starts before he\u2019s decided whether to let you hear it.":"You stop. A paw draws your hand back.","Harbor cat"),wn.send({type:"release"});break;case"inspect":if(t.id==="arch"&&ai.atArch()||t.id==="counter"&&ai.atCounter())break;t.line=((t.line??-1)+1)%t.lines.length,Vn(t.lines[t.line],t.name),wn.send({type:"release"});break;case"miss":Vn("They\u2019ve moved on. Try again.")}}function r4(n){if(Ks)return;Jf(...n)||Vn("Stay inside the bay. Select Return to dock to go ashore.");let t=[Wt(n[0],-30,-8.17),Wt(n[1],-.03,17)];p2(js.position.z<-.04?[[Po[0],-.03],t]:[t])}function Or(n){if(Do(),Di&&n?.verb==="build"){Pn.build=n.id,_l=Lo[n.id].motion;for(let s of eu)s();return}if(!n||Di||Hn||Ks||ai.locked)return;let{verb:t,id:e,point:i}=n;if(!(We&&!["sail","board","examine"].includes(t)))switch(t!=="examine"&&an.stop(),an.close(),Ad(),t){case"walk":vl({type:"walk",point:i});break;case"examine":{let s=Gn.targets.get(e);Vn(s.examine,s.name);break}case"board":i4();break;case"sail":r4(i);break;case"stopWork":break;case"edit":Pd();break;default:vl({type:"act",id:e,verb:t})}}function x2(n,t){if(n.textContent=t.label,t.name){let e=document.createElement("b");e.textContent=t.name,n.append(" ",e)}}function Ed(n,t,e){n.style.left=Wt(t,5,innerWidth-n.offsetWidth-5)+"px",n.style.top=Wt(e,5,innerHeight-n.offsetHeight-5)+"px"}function y2(n,t,e,i){if(!n.length)return;ps.hidden=!0;let s=document.createElement("small");s.textContent=i||"Choose action",ds.classList.toggle("itemActions",!!i),ds.replaceChildren(s);for(let r of[...n,{label:"Cancel"}]){let a=document.createElement("button");x2(a,r),a.onclick=()=>{Do(),r.run?r.run():r.verb&&Or(r)},ds.append(a)}ds.hidden=!1,Ed(ds,t-24,e-17)}var wd,o4=j1(yd,{pick:(n,t,e)=>{if(Di&&Ro){let s=yl.pickBuild(n);return s===void 0?[]:[{id:s,label:"Select",name:gi.build[s],verb:"build"}]}if(Di||Hn||Ks||ai.locked)return[];let i=KM(n,t,e,We);return an.working&&i[0]?.verb==="edit"&&i.unshift({verb:"stopWork",label:an.working}),i},hover(n,t,e){let i=n?.[0],s=i&&ds.hidden&&i.verb!=="walk"&&i.verb!=="sail";if(ps.hidden=!s,yd.style.cursor=s?"pointer":"",s){let r=i.label+i.name;wd!==r&&(x2(ps,i),wd=r),Ed(ps,t+16,e-45)}},dismiss:Do,choose:Or,options:y2,drag(n,t){Di?iu+=n*.013:Fr.drag(n,t)},zoom(n){Di?(Ro&&n<1&&Id(!1),Ja=!1,Io=Wt(Io*n,.321,1.18)):Fr.zoomBy(n)}});ie("map").onclick=n=>{let t=c2.pick(n);if(!t){ru();return}if(We&&!Jf(...t)&&!Ks){Vn("Choose a spot in the bay, or return to dock.");return}if(!We){for(let[e,i]of Object.entries(tn))if(Math.hypot(t[0]-i.point[0],t[1]-i.point[1])<.87){Or({verb:"fish",id:e});return}}if(!We&&t[0]<-5.6&&Math.abs(t[1]+3.6)>1.15){Math.hypot(t[0]-Po[0],t[1]-Po[1])<1.65?Or({verb:"board"}):Vn("The skiff is tied up beside the pier.");return}Or({verb:We?"sail":"walk",point:t})};function Cd(n){ie("editor").classList.toggle("colors",n),ie("colors").setAttribute("aria-pressed",n),ie("body").setAttribute("aria-pressed",!n),ie("fields").scrollTop=0}ie("colors").onclick=()=>Cd(!0);ie("body").onclick=()=>Cd(!1);var Ja=!1,Pn,Lo=[],_l,a4={form:"Frame",build:"Build",face:"Face",expression:"Expression",style:"Haircut",beard:"Beard",outfit:"Outfit",shoes:"Footwear",skin:"Skin",hair:"Hair",scarf:"Trim",cloth:"Tunic"},c4={skin:["Sand","Honey","Copper","Sienna","Umber","Espresso"],hair:["Black","Chestnut","Auburn","Gold","Silver","White"],scarf:["Madder","Ochre","Teal","Indigo","Plum","Charcoal","Olive","Ivory"],cloth:["Linen","Saffron","Sea","Iris","Rust","Moss","Rose","Bark"]},eu=[];for(let[n,t]of Object.entries(a4)){let a=function(o,l,c){let h=document.createElement("button");return h.textContent=o,h.setAttribute("aria-label",l),h.title=l,h.onclick=()=>{c(),n==="expression"&&!Ro?Ja||(Io=.36,iu=-.16,Ja=!0):["outfit","build","shoes","form"].includes(n)&&ou(),Rd()},s.append(h),h},e=gi[n]||Sr[n],i=document.createElement("div"),s=document.createElement("div");i.className=gi[n]?"select":"palette",s.className="row";let r=document.createElement("span");if(r.textContent=t,i.append(r,s),ie("fields").append(i),gi[n]){let o=document.createElement("span");a("\u2039","Previous "+t,()=>Pn[n]=(Pn[n]+e.length-1)%e.length),n==="expression"&&o.setAttribute("aria-live","polite"),s.append(o),a("\u203A","Next "+t,()=>Pn[n]=(Pn[n]+1)%e.length),eu.push(()=>o.textContent=e[Pn[n]])}else e.forEach((o,l)=>{let c=a("",t+" \xB7 "+c4[n][l],()=>Pn[n]=l);c.style.setProperty("--swatch",o),eu.push(()=>c.setAttribute("aria-pressed",Pn[n]===l))})}function ou(){Ja&&(Io=1),Ja=!1}function Rd(){for(let n of Lo)w0(n.root);Lo=Ro?gi.build.map((n,t)=>{let e=t===Pn.build?_l:{..._l},i=Gs(yl.scene,{...Pn,build:t},{motion:e});return i.root.position.x=(t-1)*yl.spacing,i}):[Gs(yl.scene,Pn,{motion:_l})];for(let n of eu)n()}var _2=document.querySelectorAll("#preview [data-motion]");function v2(n){Za=n,ie("freeze").textContent=Za?"Resume":"Pause",ie("freeze").title=Za?"Resume animation":"Pause the pose",ie("freeze").setAttribute("aria-pressed",Za)}function b2(n){ou(),bd=n,v2(!1),_2.forEach((t,e)=>t.setAttribute("aria-pressed",e===n))}function Id(n){ou(),Ro=n,Io=1,ie("compare").setAttribute("aria-pressed",n),ie("preview").firstElementChild.textContent=n?"Select a build \xB7 Drag to rotate":"Drag to rotate \xB7 Zoom to inspect",Rd()}_2.forEach((n,t)=>n.onclick=()=>b2(t));ie("compare").onclick=()=>Id(!Ro);ie("freeze").onclick=()=>v2(!Za);function Pd(n=!1){if(Nr.fight.active){Vn("Get clear of the fight first.");return}We||Di||Hn||(an.stop(),an.close(),Pn=n?{...wr}:{...ja},Md=0,_l={},Ad(),vl({type:"stop"}),kr=0,Di=!0,Ge.visible=!1,ie("tag").hidden=!0,ie("preview").hidden=ie("editor").hidden=!1,document.body.classList.add("edit"),ru(),Cd(!1),b2(0),Id(n||location.hash==="#builds"))}ie("edit").onclick=()=>Pd();function Ld(n){for(let t of Lo)w0(t.root);Lo=[],n&&(ja=Pn,w0(ts.root),ts=Gs(Ge,ja),$s.look=ja,$s.save()||Vn("Appearance changed for this visit only.")),(location.hash==="#builds"||location.hash==="#study")&&history.replaceState(null,"",location.pathname+location.search),Ge.visible=!0,Di=!1,an.refresh(),ie("preview").hidden=ie("editor").hidden=!0,document.body.classList.remove("edit")}ie("cancel").onclick=()=>Ld(!1);ie("done").onclick=()=>Ld(!0);ie("dice").onclick=()=>{ou();for(let[n,t]of Object.entries({...gi,...Sr}))Pn[n]=Math.floor(Math.random()*t.length);Pn.form&&(Pn.beard=0),Rd()};addEventListener("keydown",n=>{if(n.key==="Escape"&&!ie("tablet").open)if(Di)Ld(!1);else if(!ds.hidden)Do();else if(ai.locked||!g2.hidden)Ad();else{if(an.close()||an.stop()||an.collapse())return;!We&&!Hn&&(an.stop(),vl({type:"stop"}))}});function l4(n,t){if(Hn){e4(n);return}if(!We){let a=wn.view.metres,o=wn.advance(t),l=wn.view;Ge.position.set(l.point[0],Ln(...l.point),l.point[1]),Ge.rotation.y+=Fn(Ge.rotation.y,l.heading)*(1-Math.exp(-17*n)),ts.animate(xn,n,l.metres-a,l.running),l.route||(Qs.visible=!1);for(let c of o)s4(c);return}let e=js,i=js.position;kr+=(Zs.length?4.82-kr:-kr)*(1-Math.exp(-4*n));let r=kr*n;for(;Zs.length&&r>0;){let[a,o]=Zs[0],l=a-i.x,c=o-i.z,h=Math.hypot(l,c);h>.001&&(Ur=Math.atan2(l,c));let u=Math.min(r,h);if(h>0&&(i.x+=l/h*u,i.z+=c/h*u),r-=u,u>=h)Zs.shift();else break}if(We&&i.z<-.026&&(Ur=-pt/2),e.rotation.y+=Fn(e.rotation.y,Ur)*(1-Math.exp(-5*n)),!Zs.length){Qs.visible=!1,kr=0;let a=vd;vd=null,a?.()}ts.animate(xn,n,0)}var s2=-1,r2,o2;function h4(n){let t=wn.view,e=We?Zs:t.route?.steps.filter(r=>r.from+r.d>t.metres-t.route.base).map(r=>r.b)??[];if((t.route||Zs.length||xn-s2>.09||r2!==Fr.yaw||o2!==Ge.rotation.y)&&(s2=xn,r2=Fr.yaw,o2=Ge.rotation.y,c2.draw(n,Fr.yaw,We?js.rotation.y:Ge.rotation.y,e,We,$s.life.tick)),Qs.visible){let r=1+.45*Math.exp(-10*(xn-h2))+.045*U(xn*6);Qs.scale.setScalar(r),Qs.rotation.y=xn*.56}let i=Gn.targets.get(t.focus),s=ie("marker");if(s.hidden=!0,i?.height&&i.kind!=="beast"&&!We&&g2.hidden&&!ai.locked){let r=i.root.position.clone();r.y+=i.height+.18,r.project(Js),r.z<1&&(s.hidden=!1,s.style.left=(r.x+1)*50+"%",s.style.top="calc("+(1-r.y)*50+"% + "+2*U(xn*4)+"px)")}}var nu=performance.now();document.addEventListener("visibilitychange",()=>{nu=performance.now()});function M2(n){let t=Math.max(0,Math.min(n-nu,500)),e=t*.001;if(nu=n,xn+=e,Di){let i=Za?0:e;Md+=i;for(let s of Lo)s.root.rotation.y=iu,s.animate(Md,i,[0,R0,I0][bd]*i,bd===2);yl.render(Co,Math.max(...Lo.map(s=>s.height)),Io,e,Ro?Pn.build:void 0)}else{l4(e,t);let i=Ge.getWorldPosition(vt());VM(i),Gn.animate(xn,e,We?kr/4.82:0,We&&!Hn,wn.view.focus,i),an.update(xn),Nr.update(xn,e,ts,an,Vn,!!(an.working||We||Hn||ai.locked));let s=ai.update(xn,e,We||Hn||Ks);Gn.lights.update(xn,e,i,ts,!an.fishing&&$s.life.equipment.offhand?.id==="torch"),$M(),Fr.update(e,i,We,s),su.update(i,Js,Gn.lights,ts.motion,!We&&!Hn),ai.project(),Nr.project(xn,Js,i,ts),h4(i),o4(xn),Co.render(zn,Js)}requestAnimationFrame(M2)}(location.hash==="#builds"||location.hash==="#study")&&Pd(location.hash==="#study");M2(nu);ie("loader").hidden=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
