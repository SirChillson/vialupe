(()=>{var Lt={west:-5.5,east:46.5,north:-22,south:20},an={west:-5.5,east:110.5,north:-68,south:68},oi=[14.5,-13.5],cl=[14.5,0],ai=[21,12.5],Wf=[16.6,8.64],Oi=(i=0,e=0)=>[oi[0]+i,oi[1]+e],li=(i=0,e=0)=>[ai[0]+i,ai[1]+e],hl=[[[-5.5,-3.6],[2.19,-3.6],[2.19,1.48],[12,1.48],[14.5,0],[17,1.48],[46.5,1.48]],[[14.5,-15.3],[14.5,5.8],[21,5.8],[21,11.55]],[[2.19,1.48],[2.19,9.4],[12.36,9.4],[12.36,5.8],[14.5,5.8]],[[36,20],[36,-22]],[[36,-11],[25.6,-11],[25.6,1.48]],[[-2.55,-22],[-2.55,-12.95],[11,-12.95],[12,-11.11],[14.5,-11.11]],[[-2.55,-12.95],[-1.12,-9.25],[-1.12,-3.6]],[[2.19,9.4],[-2,9.4],[-2,20]],[[21,10.86],[25.6,10.86],[25.6,1.48]],[[25.6,10.86],[25.6,12.82],[36,12.82]]],Xf=[[4.3,-8,7.6,4.6,4.34,0],[7.91,-17.52,5.52,3.96,4.74,0],[1.94,-18.25,4.83,4.83,4.39,0],[21.34,-17.55,5.34,4.63,4.83,0],[29.11,-17.11,7.34,3.87,5.23,0],[21.37,-5.25,6.27,4.48,5.51,-1],[30.38,-5.12,8.4,4.12,4.47,-1],[30.12,7.27,7.49,5.54,4.5,-1],[21.82,16.93,8.94,4.91,4.76,2],[11.92,16.98,7.16,4.28,4.39,2],[4.04,16.31,6.64,3.91,4.87,2],[7.06,5.58,5.94,4.18,3.47,2],[30.52,17.32,6.41,4.18,3.83,2],[41.93,-17.98,5.97,4.17,4.12,0],[42.35,16.3,5.94,5.32,4.14,2]],ul=[[-4.1,8.09,.87],[-4.19,-9.52,.91],[2.28,-11.24,.75],[10.03,-4.8,.97],[11.08,3.51,.74],[18.5,3.62,.8],[15.23,12.29,.96],[6.69,11.62,.76],[26.68,14.19,.67],[26.89,-13.21,.77],[23.48,-9.55,.73],[10.12,-9.47,.81],[18.31,-10.57,.78],[34,-8.09,.68],[33.57,4.65,.85],[44.98,4.25,.65]],fl=[[11.42,-17.9],[17.66,-17.9],[11.15,-14.7],[17.86,-14.7],[16.56,16.34],[-4.41,14],[.08,11.67],[33.83,-16.82],[38.32,-16.82],[33.83,17.48],[38.32,17.48]],Jo=[[-2.55,-22],[36,-22],[-2,20],[36,20],[46.5,1.48]],Nt={x:75,bank:4,crossings:[-28,26],halfWidth:1.58},$o=[[[-2.55,-22],[-2.55,-26],[.5,-33],[3,-40],[3,-45.5],[7.7,-47],[9,-53],[16,-54],[26,-50],[32,-43],[36,-35],[36,-22]],[[.5,-33],[8,-35],[16,-35],[23,-33],[29,-34],[36,-35],[47,-32],[58,-28],[67,-28],[83,-28],[90,-25],[97,-19],[99,-10],[96,1],[88.5,11],[88.5,20],[86,26],[67,26],[60,25],[51,29],[43,31],[36,30],[36,20]],[[46.5,1.48],[51,1.48],[57,0],[62,-6],[63,-14],[60,-22],[58,-28]],[[57,0],[61,6],[62,17],[60,25],[57,34],[52,40],[44,44],[35,44],[27,41],[21,36],[15,33],[7,33],[1,30],[-2,26],[-2,20]],[[36,30],[29,30],[21,36]],[[7,33],[4,41],[6,48],[13,53],[23,55],[31,51],[35,44],[36,30]],[[36,-35],[40,-43],[48,-49],[56,-49],[63,-43],[61,-36],[58,-28]],[[83,-28],[86,-35],[86,-44],[91,-50],[100,-49],[103,-41],[100,-33],[90,-25]],[[86,26],[85,36],[89,45],[96,51],[105,46],[105,35],[98,27],[88.5,20]],[[96,1],[99,2.7],[98,11]],[[44,44],[50,51],[57,55],[64,52],[67,43],[65,34],[60,25]]],Lh={quay:[0,.29,1],workshops:[40.6,-6,1.51],palaestra:[41,8.5,3],beacon:[4,-44,2],shipyard:[14,-31.8,1.78],timber:[31.83,-40.79,1.12],grove:[50,-40,3.59],ruins:[94,-40,4.28],pit:[98,11,3.75],estate:[19.67,44.42,2.48],mill:[37.98,39,1.52],vineyard:[56,46,2],camp:[95,40,2.48],ford:[66,0,3]},Yr=[...[49,51.3,53.6,55.9].map(i=>[i,15,13]),...[43,45.3,47.6].map(i=>[i,21,7])],jo=[[27,34.5,4,3],[29.5,38,5,3],[40,36.5,3.6,6.2],[45,35.4,5,4]],Ko=(i,e)=>i>=Lt.west&&i<=Lt.east&&e>=Lt.north&&e<=Lt.south,qr=i=>i<=0?0:i>=1?1:i*i*(3-2*i),gs=(i,e)=>Math.abs(i-Nt.x-.45*Math.sin(e*.36)-.32*Math.cos(e*.68)),Dh=(i,e)=>Math.abs(i-Nt.x)<=4.55&&Nt.crossings.some(t=>Math.abs(e-t)<=1.85);function Mt(i,e){let t=Math.max(0,i-46.5,-22-e,e-20),n=gs(i,e),s=qr((t-4)/21)*qr((n-4)/16),r=.79+.64*Math.sin(.095*i+.04*e)+.58*Math.cos(.146*e-.031*i)+.16*Math.cos(.32*i)*Math.sin(.28*e),o=qr(Math.max((i-106)/11,(Math.abs(e)-62)/12));return r*s+o*(6+1.9*Math.sin(.43*i+.2*e))-1.62*qr((3.38-n)/1.3)-.53*qr((-i-3.7)/2.31)*qr((t-1)/9)}var xs=(i,e)=>Dh(i,e)?0:Mt(i,e);function qf(i,e,t){let n=i.querySelector("#history"),s=i.querySelector("#fold"),r=Array.from(i.querySelectorAll("#channels button:not(#fold)")),o="All",a,l=!1,c=()=>{l=!n.clientHeight,l||(n.scrollTop=n.scrollHeight)};new ResizeObserver(()=>{l&&c()}).observe(n);function h(f){i.classList.toggle("folded",f),s.setAttribute("aria-expanded",!f),s.title=f?"Show chat":"Minimize chat",s.setAttribute("aria-label",s.title),f||c()}function u(f){o=f;for(let g of r)g.setAttribute("aria-pressed",g.textContent===o);for(let g of n.children)g.hidden=o!=="All"&&g.dataset.channel!==o;h(!1)}for(let f of r)f.onclick=()=>{t(),u(f.textContent)};s.onclick=()=>{t(),h(!i.classList.contains("folded"))};function d(f,g,x="Game",m){let p=n.scrollHeight-n.scrollTop-n.clientHeight<8;if(m&&a?.key===m.key&&a.channel===x)a.total+=m.quantity,a.row.textContent=m.summary(a.total);else{let y=document.createElement("div");if(y.dataset.channel=x,y.hidden=o!=="All"&&o!==x,g){let _=document.createElement("b");_.textContent=g+" \xB7 ",y.append(_)}y.append(f),n.append(y),n.children.length>100&&n.firstElementChild.remove(),a=m?{key:m.key,channel:x,row:y,total:m.quantity}:null}p&&c()}for(let f of e)d(f,null,"Local");return u("All"),d("Welcome to Portus Debitum."),{say:d,bottom:c}}var Bt={coin:{name:"Obols",stack:!0,about:"Good at any counter in Portus Debitum."},line:{name:"Flax handline",about:"Enough for sardines. The fish stall keeps spare lines for newcomers."},rod:{name:"Reed rod",about:"Catches mullet. Replaces the handline automatically and saves one tick per cast."},net:{name:"Weighted net",about:"Unfurls at the cove for octopus. The fastest way to catch sardines."},bait:{name:"Sandworms",stack:!0,about:"One worm per cast at the outer pilings."},thyme:{name:"Wild thyme",stack:!0,about:"A pinch goes a long way on hot coals."},fish:{name:"Sardine",about:"Silver as a new coin. The wine bar pays four obols for it hot off the grill."},mullet:{name:"Red mullet",plural:"red mullet",about:"Two gold stripes along its flanks. Best with fresh thyme."},octopus:{name:"Octopus",plural:"octopuses",about:"You check the lid twice."},pearl:{name:"Rose pearl",about:"Found in the mouth of a fish under a feeding gull. Thaleia knows a buyer."},grilled:{name:"Grilled sardine",food:4,about:"Salty fingers for the rest of the day."},roast:{name:"Thyme mullet",plural:"thyme mullet",food:8,about:"A good reason to get up before sunrise."},skewer:{name:"Octopus skewer",food:14,about:"Crisp at the edges, tender in the middle."}},Xt={shallows:{name:"Inner pier",catch:"fish",level:1,gear:["line","rod","net"],ticks:7,xp:12,point:[-7.1,-1.69],landing:[-7.1,-2.87]},pilings:{name:"Outer pilings",catch:"mullet",level:2,gear:["rod"],cost:{bait:1},ticks:8,xp:24,point:[-7.92,-5.43],landing:[-7.92,-4.31]},cove:{name:"Potter\u2019s cove",catch:"octopus",level:4,gear:["net"],ticks:9,xp:40,point:[-6.69,5.51],landing:[-5.14,5.62]}},er={grilled:{level:1,cost:{fish:1},ticks:4,xp:12},roast:{level:2,cost:{mullet:1,thyme:1},ticks:5,xp:24},skewer:{level:4,cost:{octopus:1,thyme:1},ticks:6,xp:42}},Zr={fish:{name:"Thaleia\u2019s stall",stock:{line:0,bait:1,rod:14,net:62,fish:5},buys:{fish:2,mullet:6,octopus:11,pearl:34},line:"I\u2019ll buy anything from the sea. Except sandals. I\u2019ve got my own."},fruit:{name:"Ione\u2019s stall",stock:{thyme:2,grilled:7},buys:{fish:1,mullet:4,grilled:3,roast:8},line:"Rub a sprig between your fingers. There. Now imagine that on a mullet."},counter:{name:"The wine bar",stock:{grilled:6,roast:14,skewer:24},buys:{grilled:4,roast:10,skewer:17,pearl:24},line:"The first table\u2019s still waiting on its supper. What have you got?"}},Uh=["Fishing","Cooking"],Jf=i=>32*(i-1)*(i-1),Qo=i=>1+Math.floor(Math.sqrt(i/32)),ci=(i,e)=>i.bag.reduce((t,n)=>t+(n?.id===e?n.qty:0),0),Dm=i=>i.bag.filter(Boolean).length,dl=i=>Number.isSafeInteger(i)&&i>0&&i<=1e8;function Um(){let i=Array(28).fill(null);return i[0]={id:"line",qty:1},{bag:i,xp:{Fishing:0,Cooking:0},fed:0,pending:0,paid:!1,casts:0,tick:0,ground:[],breakfast:"new",credit:!1,shrine:!1}}var Nm=["new","errand","story","bowl","watch","refund","jar","hired","regulars"];function $f(i){let e=Um();if(!i||!Array.isArray(i.bag)||i.bag.length!==28)return e;let t=n=>Object.hasOwn(Bt,n?.id)&&dl(n.qty)&&(Bt[n.id].stack||n.qty===1);e.bag=i.bag.map(n=>t(n)?{id:n.id,qty:n.qty}:null);for(let n of["fed","pending","casts","tick"])dl(i[n])&&(e[n]=i[n]);for(let n of["credit","paid","shrine"])e[n]=i[n]===!0;for(let n of Uh)dl(i.xp?.[n])&&(e.xp[n]=i.xp[n]);return Nm.includes(i.breakfast)&&(e.breakfast=i.breakfast),Array.isArray(i.ground)&&(e.ground=i.ground.filter(n=>t(n)&&Array.isArray(n.point)&&n.point.length===2&&n.point.every(Number.isFinite)).slice(0,28)),e}function ys(i,e={},t={}){let n=i.bag.map(s=>s&&{...s});for(let[s,r]of Object.entries(e)){let o=r;for(let a=0;a<n.length&&o;a++){if(n[a]?.id!==s)continue;let l=Math.min(o,n[a].qty);o-=l,(n[a].qty-=l)||(n[a]=null)}if(o)return"You need "+r+" "+Bt[s].name.toLowerCase()+"."}for(let[s,r]of Object.entries(t)){let o=r;if(!o)continue;let a=Bt[s].stack,l=a&&n.find(c=>c?.id===s);if(l){l.qty+=o;continue}for(;o>0;){let c=n.indexOf(null);if(c<0)return"Bag full. Sell or drop something to make room.";let h=a?o:1;n[c]={id:s,qty:h},o-=h}}i.bag=n}function _s(i,e=0){e&&!i.paid&&(i.pending+=e,i.paid=!0),i.pending&&!ys(i,{},{coin:i.pending})&&(i.pending=0)}function Nh(i,e,t,n){let s=Zr[e],r=(n?s?.buys:s?.stock)?.[t];return Number.isFinite(r)?n&&e==="fish"&&t==="fish"&&i.credit?r+1:r:null}var Yf=Object.keys(Xt),ea=i=>Yf[Math.floor(i/50)%Yf.length];function ta(i,e){return Xt[e].gear.filter(t=>ci(i,t)).at(-1)}function tr(i,e,t){let n=Object.hasOwn(Xt,e)?Xt[e]:null,s=n||(Object.hasOwn(er,t)?er[t]:null),r=n?"Fishing":"Cooking";if(!s)return"Unknown task.";if(Qo(i.xp[r])<s.level)return"Requires "+r+" level "+s.level+".";if(n&&!ta(i,e))return"Get a "+Bt[n.gear[0]].name.toLowerCase()+" at the fish stall.";for(let[o,a]of Object.entries(s.cost??{}))if(ci(i,o)<a)return"Missing "+Bt[o].name.toLowerCase()+".";if(n&&Dm(i)===28)return"Bag full. Sell your catch at the fish stall."}function jf(i,e,t){if(!Xt[e])return er[t].ticks;let n=ta(i,e);return Xt[e].ticks-(n==="net"?2:n==="rod"?1:0)}function Zf(i,e,t){let n=Qo(i.xp[e]);i.xp[e]+=t;let s=Qo(i.xp[e]);return{skill:e,xp:t,level:s,up:n<s}}function Jr(i,e){let{type:t,id:n,shop:s,index:r}=e,o=Number.isInteger(r)?i.bag[r]:null;switch(t){case"buy":case"sell":{let a=t==="sell",l=e.qty??1,c=Nh(i,s,n,a);if(c===null||!dl(l)||l>1e4)return{error:"That trade isn\u2019t available."};if(!a&&["rod","net","line"].includes(n)&&(l>1||ci(i,n)))return{error:"You already have that tool."};let h={[n]:l},u={coin:c*l},d=ys(i,a?h:u,a?u:h);return d?{error:d}:(_s(i),{text:(a?"Sold ":"Bought ")+l+" \xD7 "+Bt[n].name+" \xB7 "+(a?"+":"\u2212")+l*c+" obols"})}case"move":return!o||!Number.isInteger(e.to)||e.to<0||e.to>=28?{error:"Choose another slot."}:([i.bag[r],i.bag[e.to]]=[i.bag[e.to],o],{});case"drop":return!o||!Array.isArray(e.point)||e.point.length!==2||!e.point.every(Number.isFinite)||i.ground.length>=28?{error:"Pick something up first."}:(i.ground.push({...o,point:e.point.slice()}),i.bag[r]=null,_s(i),{text:"Dropped "+Bt[o.id].name+"."});case"pickup":{let a=i.ground[r];if(!a||!Number.isInteger(r))return{error:"That\u2019s no longer there."};let l=ys(i,{},{[a.id]:a.qty});return l?{error:l}:(i.ground.splice(r,1),{text:"Picked up "+Bt[a.id].name+"."})}case"eat":{let a=Bt[o?.id]?.food;return a?(i.bag[r]=null,i.fed+=a,_s(i),{text:"+25% Fishing XP for the next "+i.fed+" catches."}):{error:"That isn\u2019t a meal."}}case"catch":{let a=Xt[n];if(!Object.hasOwn(Xt,n))return{error:"Choose a fishing spot."};let l=tr(i,n);if(l)return{error:l};let c=ea(i.tick)===n,h=c&&(i.casts+1)%7===0,u=ys(i,a.cost,{[a.catch]:1});if(u)return{error:u};i.casts++;let d=c&&!ys(i,{},{[h?"pearl":a.catch]:1}),f=a.xp+(c?a.xp/2:0)+(i.fed?a.xp/4:0);return i.fed&&i.fed--,{caught:a.catch,quantity:d&&!h?2:1,pearl:!!(d&&h),...Zf(i,"Fishing",f)}}case"cook":{let a=er[n];if(!Object.hasOwn(er,n))return{error:"Choose a recipe."};let l=tr(i,null,n)||ys(i,a.cost,{[n]:1});return l?{error:l}:{cooked:n,...Zf(i,"Cooking",a.xp)}}case"breakfast":{let l={new:{take:"errand"},errand:{hear:"story",pool:"bowl",return:"refund"},story:{pool:"bowl",return:"refund",hire:"watch"},bowl:{feed:"jar"},watch:{feed:"hired"},refund:{return:"regulars"}}[i.breakfast]?.[e.choice];if(typeof l!="string")return{error:"That errand has changed."};if(e.choice==="feed"&&!e.stall){let c=ys(i,{fish:1});if(c)return{error:c}}if(i.breakfast=l,["jar","hired","regulars"].includes(l)){i.credit=!0;let c=!!ys(i,{},{grilled:1});return c&&(i.pending+=4),_s(i),{text:"Thaleia now pays 3 obols per sardine. "+(c?"4 obols held for a free slot.":"She wrapped up a grilled sardine for you.")}}return{}}default:return{error:"Unknown action."}}}var Qf="The First Thing You Hear",$r=[3,7,14,12],Fh=[5,8,10,1];function ed(i=0){return{stage:"offer",layout:i,bells:Fh[i],pulls:0}}function td(i){return ed((i.layout+1)%Fh.length)}var Qt={sale:{bion:"There\u2019s a chair free by the stove. The one by the door\u2019s taken.",nikos:"I made nine crossings yesterday. On the tenth I sat in the boat for an hour and let the man on the other side wave.",fee:5,role:"Wine seller",text:"Petrel sold. Bion has his bar. Nikos works the skiff."},grain:{fee:0,bion:"If you want work, put your name down. If you want to know how my hand is, ask me on the way home.",nikos:"He hired six men this morning. Sent two home for being drunk and another one for calling him sir.",role:"Hiring clerk",text:"Nikos found Bion lighter work. Petrel stayed in the family."},hands:{fee:0,bion:"The lad asked for a share of the catch. Good sign. He\u2019s seen us fish.",nikos:"I still wake up early to help him with the jars. By the time I get there he\u2019s sitting on one, eating his breakfast.",role:"Fisherman",text:"The brothers hired a lad to do the lifting. They kept Petrel."},signed:{bion:"Try the olives. Nikos brings me a jar every week. I\u2019m starting to think he\u2019s buying them back off the customers.",nikos:"If Damaris writes, tell her I\u2019ve put three aside already. Four if my brother ever pays for those olives.",fee:2,role:"Wine seller",text:"You witnessed the lease. Nikos kept Petrel and pledged his skiff."},baths:{fee:0,bion:"I went to look at that counter by the baths. I\u2019d have to sell towels as well. I can sell towels.",nikos:"Doros has offered to be our witness. I\u2019ve told him which day. I\u2019ve told his mother which day, too.",role:"Quay porter",text:"The lease went to someone else. The brothers are looking by the baths."}},nd={offer:["Bion","Speak to Bion"],bells:["arch","Quiet the bells at the shrine"],ready:["arch","Wave to Bion at the arch"],public:["Nikos","Answer Nikos at the arch"],figs:["Nikos","Hear what Nikos heard"],lease:["Damaris","Meet Nikos at the wine bar"]};function ra(i){return Qt[i.stage]?["Bion",i.visited?"Quest complete":"Find Bion the next day"]:nd[i.stage]}function id(i){let e=i?.layout,t=ed(Number.isInteger(e)&&Fh[e]?e:0);return!i||![...Object.keys(nd),...Object.keys(Qt)].includes(i.stage)||(t.stage=i.stage,t.stage==="bells"&&Number.isInteger(i.bells)&&i.bells>0&&i.bells<=15?(t.pulls=Number.isSafeInteger(i.pulls)&&i.pulls>0?i.pulls:0,(i.bells!==15||t.pulls>0)&&(t.bells=i.bells)):t.stage!=="offer"&&t.stage!=="bells"&&(t.bells=0),Qt[t.stage]&&i.visited===!0&&(t.visited=!0)),t}function sd(i){let e;for(let t=1;t<=15;t++){let n=i,s=[];$r.forEach((r,o)=>{t&1<<o&&(n^=r,s.push(o))}),!n&&(!e||s.length<e.length)&&(e=s)}return e}var km={offer:{accept:"bells"},ready:{sell:"sale",expose:"public",listen:"figs"},public:{tell:"grain",private:"hands"},figs:{follow:"lease",decline:"baths"},lease:{witness:"signed",decline:"baths"}};function Oh({balance:i,pledge:e}){return i!==10?"Nikos taps the stack. \u201CThere\u2019s twenty there already. She only wants thirty in all.\u201D":e!=="skiff"?"\u201CPetrel\u2019s how I\u2019ll pay her back. It\u2019s the little skiff she can take if I don\u2019t.\u201D":null}function rd(i,e,t){if(e==="witness"&&(!t||Oh(t)))return i;if(i.stage==="bells"&&Number.isInteger(e)&&$r[e]){let s=i.bells^$r[e];return{...i,stage:s?"bells":"ready",bells:s,pulls:i.pulls+1}}if(Qt[i.stage]&&e==="finish"&&!i.visited)return{...i,visited:!0};let n=km[i.stage]?.[e];return typeof n!="string"?i:{...i,stage:n}}var jr=(i,e,t)=>({who:i,text:e,mood:t}),tt=(i,e)=>jr("Bion",i,e),Hn=(i,e)=>jr("Nikos",i,e),na=(i,e)=>jr("Damaris",i,e),zn=(i,e)=>jr("you",i,e),zt=(i,e)=>({who:e,text:i,silent:!0}),Mn=(i,e,t)=>({label:i,to:e,mood:t}),Sn=(i,e,t)=>({label:i,to:e,event:t,silent:!0}),xt=(i,...e)=>({lines:i,choices:e}),Bi=Sn("Walk away.","walk"),sa=Sn("Leave."),kh=Mn("What do you need the money for?","hand"),Kf=Mn("Could Nikos buy your half?","short"),ia=Sn("Back to the harbor.",null,"finish"),Fm=Sn("Leave without signing.","lost","decline"),Om={offer:xt([tt("How loud can you shout?","wary")],Mn("HOW MUCH?","loud","shout"),Mn("What do you need shouted?","job"),Sn("Pull your sleeve free.","walk")),loud:xt([zt("A dockhand drops a crate. Bion gives him a little wave.","Bion"),tt("Lovely. That\u2019s about right.","smile"),tt("Five obols. Keep it down for a bit.","quiet")],Mn("What\u2019s the job?","job"),Bi),walk:xt([zt("Bion steps aside. A moment later you hear him trying his luck with someone else.","Bion"),tt("How loud can you shout?"),jr("Ione","You know damn well how loud I can shout, Bion.","dry")],sa),job:xt([tt("My brother Nikos is up at the shrine of Hermes. He\u2019s asking the god a question.","wary"),tt("When he walks through the bell arch and takes his fingers out of his ears, shout \u201CSell it!\u201D"),tt("Five obols if you do it.")],Mn("Why\u2019s he got his fingers in his ears?","hermes"),Mn("Sell what?","boat"),Bi),hermes:xt([tt("You whisper a question to Hermes, stop up your ears and walk out of the market."),tt("First thing you hear outside, that\u2019s his answer."),zn("And you want it to be me."),tt("Well, he\u2019d know my voice.","dry")],Mn("What\u2019s he thinking of selling?","terms"),Bi),terms:xt([tt("Our fishing boat, Petrel. Half his, half mine. We\u2019ve got a buyer offering sixty obols. I want my thirty."),zn("What will he do for work?"),tt("He\u2019s still got his little skiff. Says there\u2019s no money in ferrying people across the bay.")],kh,Bi),boat:xt([tt("Our fishing boat, Petrel. We own half each. There\u2019s a man offering sixty obols for her."),tt("I want my thirty. Nikos says he can\u2019t make a living ferrying people in his little skiff."),tt("So he\u2019s gone to ask Hermes."),zn("And if I shout, he\u2019ll take that for an answer?"),tt("That\u2019s how it works here. You ask Hermes, cover your ears and walk out. First thing you hear outside is what the god says.")],kh,Mn("Why don\u2019t you shout it?","voice"),Bi),voice:xt([tt("We shared a bed till I was fourteen. I can\u2019t so much as fart in the next room without him knowing it\u2019s me.","dry")],kh,Bi),hand:xt([zt("Bion rests his right hand on the wall. With his left he straightens two of the fingers.","Bion"),tt("Dropped a jar of oil yesterday. That\u2019s the third.","down"),tt("The woman who runs the wine bar\u2019s giving up the lease. Thirty obols and the place is mine. I can do most of it sitting down.")],Kf,Mn("Does he know about your hand?","oil"),Bi),oil:xt([tt("He knows about the oil."),zn("What did you tell him?"),tt("That I\u2019d been drinking.","down"),zn("And that\u2019s better?"),tt("I can tell him I\u2019ve stopped drinking.","quiet")],Kf,Bi),short:xt([tt("He\u2019s got twenty. My half\u2019s worth thirty. I asked the landlady if she\u2019d wait for the other ten."),tt("She\u2019s off to live with her son in Rhodes. She wants the lot before she goes."),zn("Where\u2019s my five coming from, then?"),zt("Bion counts five obols into his palm.","Bion"),tt("There goes the wine for opening night.","dry"),zt("Four faint notes carry across the water from the town.","Bion"),tt("Oh, hell. Last time those went off he took it to mean he should join the navy."),tt("Head inland to the dolphin fountain. Follow the blue banners north. I\u2019ll meet you at the arch."),tt("Tie up the bells before he comes through. Give me a wave when it\u2019s quiet.")],Sn("Take the job. Quiet the bells.",null,"accept"),Bi),waiting:xt([tt("Blue banners, north of the dolphin fountain. Give me a wave when you\u2019ve quieted the bells."),tt("Five obols to shout \u201CSell it!\u201D as soon as his hands come down.","quiet")],sa),question:xt([Hn("Give me a minute. I\u2019m trying to work out how to ask a god a question without telling him what to say.","down")],sa),answer:xt([zt("A boy puts two figs back. Ione opens her mouth to call after him. Nikos lowers his hands. You can speak first.","Nikos")],{...Mn("Sell it!","sold","shout"),event:"sell"},{...Mn("Bion offered me five obols to shout \u201CSell it!\u201D","public"),event:"expose"},Sn("Keep quiet and listen.","figs","listen")),sold:xt([zt("Your voice echoes off the houses. Nikos looks up at the sky.","Nikos"),Hn("All right, then.","down"),zt("Nikos goes to shake hands with the buyer. Bion slips you five warm coins.","Bion"),tt("Come by the wine bar tomorrow. I\u2019ll put out some olives.","smile")],Sn("Let the evening pass.")),public:xt([Hn("Five? I\u2019ve been buying your bloody drinks all week.","dry"),tt("Can we do this somewhere else?","wary"),Hn("No, I think we\u2019ve got a pretty good crowd.","dry"),zt("Bion walks off. Nikos watches him go.","Nikos")],{...Mn("He\u2019s having trouble with his hand.","told"),event:"tell"},{...Mn("Go after him. He ought to tell you himself.","alone"),event:"private"}),told:xt([Hn("His hand?"),zn("He\u2019s losing his grip. He wants to take over the wine bar."),zt("Nikos looks at the oil stain down the front of Bion\u2019s tunic.","Nikos"),Hn("Oh, shit. I made him pay for that jar.","down")],Sn("Let him catch up with Bion.")),alone:xt([zt("Nikos follows Bion down the steps. Whatever they say to each other is lost in the noise of the market.","Nikos")],Sn("Let the evening pass.")),figs:xt([jr("Ione","Take them, love. Your mother can pay me when she\u2019s got it.","smile"),zt("The boy takes the figs. Nikos watches him run off.","Nikos"),Hn("Did you hear that?"),zn("I did."),Hn("Come with me to the wine bar. I want the landlady to hear that word for word.")],Sn("Meet him at the wine bar.",null,"follow"),Sn("Repeat the words and go.","lost","decline")),lease:xt([zt("Nikos sets twenty obols on the counter.","Nikos"),Hn("I\u2019m buying Bion\u2019s half of our fishing boat. Here\u2019s twenty towards his lease. I\u2019ll owe you ten."),na("I\u2019ve already told him. Thirty up front.","dry"),Hn("I asked Hermes. Go on, tell her what he said.")],Mn("Take them, love. Your mother can pay me when she\u2019s got it.","termsOfLease")),termsOfLease:xt([na("That\u2019s very generous of my mother. She\u2019s been dead nine years.","dry"),Hn("Look, if I don\u2019t pay by spring, you can have my skiff."),zt("She runs her thumb down the little stack of coins.","Damaris"),na("The little one tied up at the pier?"),Hn("That\u2019s the one."),na("All right. I\u2019ll give your friend here two obols to witness it.")],{...Sn("Check the wax tablet.","seal","witness"),challenge:"lease"},Fm),seal:xt([zt("You press your seal into the wax. Damaris pays you from her own purse.","Damaris"),na("Here\u2019s your two. You\u2019d be amazed how often a man forgets which boat he meant.","dry")],Sn("Let the evening pass.")),lost:xt([zt("By the time Nikos returns with Doros as a witness, Damaris has already let the bar.","Nikos")],Sn("Let the evening pass.")),sale:xt([zt("Bion\u2019s put a stool by the stove. There\u2019s a second one beside it.","Bion"),zn("Is Nikos coming?"),tt("He\u2019s taking people across the bay in the skiff. Said he\u2019d come when he\u2019d earned what he used to make fishing.","down"),zt("Bion stirs the pot.","Bion"),tt("Have you eaten?")],ia),grain:xt([zt("Bion is taking names for a crew to unload the grain boats. He holds the tablet steady with his knee.","Bion"),tt("Nikos got me this. Reckons I can tell a lazy bastard when I see one."),zn("And the boat?"),tt("Still ours."),zt("He hands you the tablet.","Bion"),tt("Next time somebody asks about my hand, send them to me.","quiet")],ia),hands:xt([tt("We\u2019ve taken on a lad to do my lifting. Wages come out of my half of the catch."),zn("Did you tell Nikos?"),tt("Showed him. He tried to straighten the fingers for me."),zt("He looks towards the pier.","Bion"),tt("He was always a bit thick about what he could mend.","smile")],ia),signed:xt([zt("Bion is behind the counter, pouring with his left hand.","Bion"),zn("I thought you couldn\u2019t afford wine."),tt("I had five obols left over, didn\u2019t I?","smile"),zt("He gives you the first cup.","Bion")],ia),baths:xt([tt("Nikos took Doros along to witness the lease. Too late. Somebody else got it."),zn("What will you do?"),tt("There\u2019s another counter to let by the baths. I\u2019m taking a witness with me this time.")],ia)};function od(i,e){return e==="afterBion"?xt([tt(Qt[i.stage].bion)],sa):e==="afterNikos"?xt([Hn(Qt[i.stage].nikos)],sa):Om[e]}function ad(i,e){if(Qt[i.stage]&&e==="Nikos")return"afterNikos";if(i.visited&&e==="Bion")return"afterBion";if(e==="Bion"){if(i.stage==="offer"||Qt[i.stage])return i.stage;if(i.stage==="bells"||i.stage==="ready")return"waiting"}if(e==="Nikos"){if(["public","figs","lease"].includes(i.stage))return i.stage;if(!Qt[i.stage])return"question"}if(e==="Damaris"&&i.stage==="lease")return"lease"}var ld="obol.port.player.v2";function cd(i){let e=!0;function t(l){try{return JSON.parse(i.getItem(l))}catch{return e=!1,null}}let n=t(ld),s=n?.oracle??t("obol.port.oracle.v1"),r=id(s),o=$f(n?.life);n||_s(o,Qt[r.stage]?.fee);let a={oracle:r,life:o,look:n?.look??t("obol.port.look.v1"),recent:Array.isArray(s?.recent)?s.recent.filter(l=>typeof l=="string").slice(-34):[],get saved(){return e},save(){try{i.setItem(ld,JSON.stringify({look:a.look,life:o,oracle:{...a.oracle,recent:a.recent}})),e=!0}catch{e=!1}return e}};return a}function hd(i){let e=null,t=0;function n({spot:l,dish:c,once:h=!1},u=t){let d=tr(i,l,c);return d?{error:d}:(e={spot:l,dish:c,once:h,tool:l&&ta(i,l),start:u,ticks:jf(i,l,c)},{})}function s(){e=null}function r(){if(e)return e.spot&&ta(i,e.spot)!==e.tool?"Fishing gear changed. Cast again.":tr(i,e.spot,e.dish)}function o(l){let c=[];for(;t<l;){if(t++,i.tick++,!e||t<e.start+e.ticks)continue;let{spot:h,dish:u,once:d}=e,f=r(),g=f?{error:f}:Jr(i,h?{type:"catch",id:h}:{type:"cook",id:u}),x=g.error||r();d||x?s():e.start=t,c.push({...g,finished:!e,reason:h?x:null})}return c}function a(l){return e?Math.max(0,Math.min(1,(l-e.start)/e.ticks)):0}return{start:n,cancel:s,advance:o,progress:a,invalid:r,get job(){return e}}}var oa=(i,e)=>i>=-5.27&&i<=an.east-.42&&e>=an.north+.42&&e<=an.south-.42||i>=-9.76&&i<=-5&&Math.abs(e+3.6)<=.91,Bh=(i,e)=>i>=-30&&i<=-8.17&&e>=-.03&&e<=17;function Vn(i,e){return Math.atan2(Math.sin(e-i),Math.cos(e-i))}function ud(i){let{x:e,bank:t,crossings:n,halfWidth:s}=Nt;i=i.slice();let r=an.north;for(let C of[...n,an.south+s]){let I=C-s;i.push([e,(r+I)/2,t,(I-r)/2]),r=C+s}let o=new Map,a=C=>Math.floor(C/4),l=(C,I)=>C+256*I;for(let C of i){let[I,F,D,B=D]=C;for(let k=a(F-B-.55);k<=a(F+B+.55);k++)for(let j=a(I-D-.55);j<=a(I+D+.55);j++){let H=l(j,k);o.has(H)||o.set(H,[]),o.get(H).push(C)}}let c=[],h=(C,I)=>o.get(l(a(C),a(I)))??c,u=.25,d=-11,f=an.north-1,g=Math.ceil((an.east-d)/u)+2,x=Math.ceil((an.south-f)/u)+2,m=(C,I)=>Math.round((C-d)/u)+g*Math.round((I-f)/u),p=C=>[C%g*u+d,Math.floor(C/g)*u+f],y=(C,I)=>oa(C,I)&&!h(C,I).some(([F,D,B,k])=>k===void 0?(C-F)**2+(I-D)**2<B*B:Math.abs(F-C)<B&&Math.abs(D-I)<k),_=([C,I],[F,D])=>{if(!oa(C,I)||!oa(F,D))return!1;let B=F-C,k=D-I,j=B*B+k*k;if(!j)return y(C,I);if(C<-5.27!=F<-5.27&&Math.abs(I+k*(-5.27-C)/B+3.6)>.91)return!1;for(let[H,oe,ce,xe]of j<=.3?h(C,I):i){if(H+ce<Math.min(C,F)||H-ce>Math.max(C,F)||oe+(xe??ce)<Math.min(I,D)||oe-(xe??ce)>Math.max(I,D))continue;let ge=H-C,Re=oe-I;if(xe===void 0){let q=Math.min(1,Math.max(0,(ge*B+Re*k)/j));if((ge-B*q)**2+(Re-k*q)**2<ce*ce-1e-10)return!1}else{if(!B&&Math.abs(ge)>=ce||!k&&Math.abs(Re)>=xe)continue;let q=B?(ge-Math.sign(B)*ce)/B:-1/0,$=k?(Re-Math.sign(k)*xe)/k:-1/0,U=B?(ge+Math.sign(B)*ce)/B:1/0,G=k?(Re+Math.sign(k)*xe)/k:1/0;if(Math.max(0,q,$)<Math.min(1,U,G)-1e-10)return!1}}return!0},v=new Int8Array(x*g),M=C=>C<0||C>=v.length?!1:(v[C]||(v[C]=y(...p(C))?1:-1),v[C]===1);function S(C){if(y(...C))return C;let I=Math.max(-9.76,Math.min(an.east,C[0])),F=Math.max(an.north,Math.min(an.south,C[1])),D=m(I,F),B=1/0,k=null;function j(H,oe){if(D%g+H<0||D%g+H>=g)return;let ce=D+H+oe*g;if(!M(ce))return;let xe=p(ce),ge=Math.hypot(xe[0]-I,xe[1]-F);ge<B&&(B=ge,k=xe)}for(let H=0;H<Math.max(x,g)&&H*u<=B+u;H++){for(let oe=-H;oe<=H;oe++)j(oe,H),j(oe,-H);for(let oe=1-H;oe<H;oe++)j(H,oe),j(-H,oe)}return k}let A=[1,-1,g,-g,g+1,g-1,-g-1,-g+1],E=new Uint8Array(v.length),b=new Uint8Array(v.length);function w(C,I){if(I=S(I),!I||!y(...C))return[];if(_(C,I))return[I];let F=$=>Math.hypot($[0]-I[0],$[1]-I[1]),D=$=>{if(($[0]-Nt.x)*(I[0]-Nt.x)>=0)return F($);let U=1/0;for(let G of Nt.crossings){let he=_e=>Math.hypot(_e[0]-Nt.x,Math.max(0,Math.abs(_e[1]-G)-Nt.halfWidth));U=Math.min(U,he($)+he(I))}return U},B=m(...C),k=new Map,j=[];function H($){k.set($.h,$);let U=j.length;for(;U;){let G=U-1>>1;if(j[G].score<=$.score)break;j[U]=j[G],U=G}j[U]=$}function oe(){let $=j[0],U=j.pop();if(j.length){let G=0;for(;G*2+1<j.length;){let he=G*2+1;if(he+1<j.length&&j[he+1].score<j[he].score&&he++,j[he].score>=U.score)break;j[G]=j[he],G=he}j[G]=U}return $}H({h:B,cost:0,score:0,p:C});let ce=B,xe=F(C);for(;j.length;){let $=oe(),{h:U,p:G}=$;if(k.get(U)!==$)continue;let he=F(G);if(he<xe&&(xe=he,ce=U),he<u*.75&&_(G,I)){ce=U;break}for(let _e=0;_e<8;_e++){let fe=U+A[_e],Ie=1<<_e;if(!M(fe))continue;let ae=p(fe),P=$.cost+(U===B?Math.hypot(ae[0]-G[0],ae[1]-G[1]):u*(_e<4?1:Math.SQRT2));if(!((k.get(fe)?.cost??1/0)<=P+1e-7)){if(U===B){if(!_(G,ae))continue}else if(b[U]&Ie||(b[U]|=Ie,_(G,ae)&&(E[U]|=Ie)),!(E[U]&Ie))continue;H({h:fe,from:U,p:ae,cost:P,score:P+1.16*D(ae)})}}}let ge=[];for(let $=ce;$!==B;$=k.get($).from)ge.unshift(k.get($).p);_(k.get(ce).p,I)&&ge.push(I);let Re=[],q=C;for(;ge.length;){let $=ge.length-1;for(;$>0&&!_(q,ge[$]);)$--;Re.push(q=ge[$]),ge.splice(0,$+1)}return Re}return{free:y,route:w,clear:_,nearest:S}}var sr=600,pl=1.64,ml=3.92,rr=[-9.32,-3.075],Kr=18,zh=21,nr=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]),ir=(i,e)=>Math.atan2(e[0]-i[0],e[1]-i[1]),dd=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t];function Bm(i,e,t,n,s){let r=[],o=0,a=i;for(let d of e){let f=nr(a,d);f<1e-7||(r.push({a,b:d,from:o,d:f}),o+=f,a=d)}if(!r.length)return null;t=Math.min(t,Math.sqrt(2*Kr*o));let l=Math.min(n,Math.sqrt((2*o+t*t/zh)/(1/zh+1/Kr))),c=Math.abs(l-t)/zh,h=Math.max(0,(o-(t+l)*c/2-l*l/(2*Kr))/l),u=c+h+l/Kr;return{steps:r,length:o,speed:t,peak:l,start:s,ramp:c,cruise:h,duration:u}}function fd(i,e){let t=i.find(n=>e<n.from+n.d);return t?dd(t.a,t.b,(e-t.from)/t.d):i.at(-1).b}function zm(i,e){let{steps:t,length:n,start:s,duration:r,peak:o,ramp:a,cruise:l}=i,c=(e-s)/1e3,h,u;if(c>=r)return{point:t.at(-1).b,speed:0,d:n,heading:ir(t.at(-1).a,t.at(-1).b)};c<a?(h=i.speed+(o-i.speed)*c/a,u=(h+i.speed)*c/2):c<a+l?(h=o,u=(o+i.speed)*a/2+o*(c-a)):(h=Kr*(r-c),u=n-h*h/(2*Kr));let d=fd(t,u);return{point:d,speed:h,d:u,heading:ir(d,fd(t,u+.11*h+.02))}}function Hm(i,e,t){let{point:n,reach:s=.94,landing:r}=t;if(r){let h=i.route(e,r);return nr(h.at(-1)??e,r)<.19?h:null}let o=ir(n,e),a=[];nr(e,n)<=s+.18&&nr(e,n)>s-.24&&a.push(e);for(let h=0;h<20;h++){let u=o+Math.ceil(h/2)*(h%2?-1:1)*Math.PI/10,d=[n[0]+s*Math.sin(u),n[1]+s*Math.cos(u)];i.free(...d)&&a.push(d)}let l=a.filter(h=>t.solid||i.clear(h,dd(n,h,.56))),c=l.find(h=>i.clear(e,h));if(c)return[c];for(let h of l){let u=i.route(e,h);if(nr(u.at(-1)??e,h)<=.12)return u}return null}function pd(i,e,t=[0,.29]){let n={at:0,point:t,heading:-.05,speed:0,metres:0,running:!1,route:null,action:null,focus:null},s=[],r=0,o=n;function a(d,f){if(!d.route)return{...d,at:f};let{point:g,speed:x,d:m,heading:p}=zm(d.route,f),y=d.action?.point,_=y?Vn(p,ir(g,y)):0,v=Math.max(0,1-(d.route.length-m)/.23);return{...d,at:f,point:g,speed:x,metres:d.route.base+m,route:x===0&&f>d.route.start?null:d.route,heading:p+_*v}}function l(d,f,g,x=d.running){let m=d.speed;f.length&&(m*=Math.max(0,Math.cos(Vn(d.heading,ir(d.point,f[0])))));let p=Bm(d.point,f,m,x?ml:pl,d.at);return p&&(p.base=d.metres),{...d,action:g,running:x,route:p,speed:p?m:0,focus:g?.id??null,heading:p?ir(d.point,f[0]):g?ir(d.point,g.point):d.heading}}function c(d,f,g){switch(f.type){case"pace":{if(typeof f.running!="boolean")return null;if(!d.route)return{...d,running:f.running};let x=d.route.steps.filter(m=>m.from+m.d>d.metres-d.route.base+1e-7).map(m=>m.b);return l(d,x,d.action,f.running)}case"walk":return!Array.isArray(f.point)||f.point.length!==2||!f.point.every(Number.isFinite)?null:l(d,i.route(d.point,f.point),null);case"act":{let x=e.get(f.id);if(!x?.verbs.includes(f.verb))return null;let m={id:f.id,verb:f.verb,point:g},p=Hm(i,d.point,{...x,point:g});return p&&l(d,p,m)}case"stop":return l(d,[],null);case"release":return{...d,focus:null};default:return null}}function h(d){let f=d.type==="act"?e.get(d.id)?.point.slice():void 0,g=c(o,d,f);return g?(s.push({at:r,input:{...d,point:d.point?.slice()},observed:f}),o=g,!0):!1}function u(d){r+=d;let f=[];for(;r+1e-7>=n.at+sr;){let g=n.at+sr;for(let x of s)n=a(n,x.at),n=c(n,x.input,x.observed)??n;if(s=[],n=a(n,g),!n.route&&n.action){let x=n.action,m=e.get(x.id);m&&nr(m.point,x.point)<.15&&nr(n.point,m.landing??m.point)<=(m.landing?.2:(m.reach??.94)+.2)?f.push({...x,tick:g/sr}):(n.focus=null,f.push({verb:"miss"})),n.action=null}o=n}return o=a(o,r),f}return{send:h,advance:u,get view(){return o},get snapshot(){return n}}}var vs={skin:["#f2ba86","#cf8350","#b66a3e","#935138","#653a2a","#42291f"],hair:["#291f20","#4c2a20","#9e4c29","#da9b40","#c8b5a4","#f4e8ca"],scarf:["#ac2f20","#cf8020","#196d70","#304a83","#73335c","#282732","#698040","#f4e3ba"],cloth:["#e9c997","#d49956","#538493","#494767","#914636","#4e6047","#a97789","#403438"]},md=[{name:"Lean",height:1.091,torso:.843,cranium:1.144,shoulder:.15,waist:.113,depth:.109,hips:.124,arm:.565,leg:.644,head:.534,neck:.077},{name:"Classic",height:1,torso:.855,cranium:1.108,shoulder:.202,waist:.149,depth:.134,hips:.168,arm:.901,leg:.881,head:.686,neck:.084},{name:"Broad",height:.858,torso:.899,cranium:1.063,shoulder:.355,waist:.239,depth:.181,hips:.244,arm:1.516,leg:1.225,head:.986,neck:.068}],gd=[{name:"Attic",jaw:1,nose:1,brow:1,smile:1},{name:"Island",jaw:.83,nose:.71,brow:.67,smile:.56},{name:"Highland",jaw:1.13,nose:.9,brow:1.2,smile:-.22},{name:"Coastal",jaw:.91,nose:1.18,brow:.86,smile:.1}],xd=[{name:"Courier",top:"linen",neck:"shawl",bag:!0},{name:"Local",top:"linen"},{name:"Traveler",top:"linen",neck:"mantle"},{name:"Artisan",top:"apron"},{name:"Steward",top:"bordered",neck:"sash"}],yd=[{name:"Sandals",part:"straps"},{name:"Buskins",part:"boots"},{name:"Low sandals",part:"low"}],Gn={form:["Masculine","Feminine"],build:md.map(i=>i.name),face:gd.map(i=>i.name),style:["Curls","Crop","Knot","Waves","Shaved","Twists"],beard:["None","Goatee","Full","Stubble"],outfit:xd.map(i=>i.name),shoes:yd.map(i=>i.name)},bs={...Object.fromEntries(Object.keys({...Gn,...vs}).map(i=>[i,0])),build:1,skin:1};function _d(i={}){let e={...bs};for(let[s,r]of Object.entries({...Gn,...vs}))Number.isInteger(i[s])&&r[i[s]]&&(e[s]=i[s]);let t=Object.fromEntries(Object.entries(vs).map(([s,r])=>[s,r[e[s]]])),n={...md[e.build]};return e.form&&(n.height*=.963,n.shoulder*=.855,n.waist*=.905,n.arm*=.872,n.hips*=1.072),{look:e,colors:t,fit:n,features:gd[e.face],clothing:xd[e.outfit],footwear:yd[e.shoes].part}}function vd(i,{pick:e,choose:t,options:n,hover:s,drag:r,zoom:o,dismiss:a}){let l=new Map,c=!1,h,u=null;function d(){s(null),u=null}i.onwheel=x=>{x.preventDefault(),d(),a();let m=x.deltaY*(x.deltaMode===1?20:x.deltaMode===2?innerHeight:1);o(Math.exp(Math.max(-250,Math.min(250,m))*.0016))},i.oncontextmenu=x=>x.preventDefault(),i.onpointerdown=x=>{d(),a(),clearTimeout(h);let{pointerId:m,clientX:p,clientY:y}=x;i.setPointerCapture(m),l.set(m,{x:p,y}),c=l.size>1||x.button===1,!c&&x.pointerType!=="mouse"&&(h=setTimeout(()=>{c=!0,n(e(p,y,!0),p,y)},440))};function f(){let[x,m]=l.values();return Math.hypot(x.x-m.x,x.y-m.y)}i.onpointermove=x=>{let{clientX:m,clientY:p}=x,y=l.get(x.pointerId);if(!y){x.pointerType==="mouse"&&(u={x:m,y:p},s(e(m,p),m,p));return}let _=m-y.x,v=p-y.y;if(!c&&Math.hypot(_,v)<(x.pointerType==="mouse"?5:9))return;c=!0,clearTimeout(h);let M=l.size===2?f():0;y.x=m,y.y=p,l.size===1?(i.style.cursor="grabbing",r(_,v)):M&&f()&&o(M/f())},i.onpointerleave=d,i.onpointercancel=i.onlostpointercapture=x=>{l.delete(x.pointerId)&&(clearTimeout(h),c=!0,i.style.cursor="")},i.onpointerup=x=>{if(clearTimeout(h),!l.delete(x.pointerId)||(i.style.cursor="",c))return;let m=x.clientX,p=x.clientY,y=e(m,p,x.pointerType!=="mouse");x.button===2?n(y,m,p):x.button===0&&t(y[0])};let g=0;return function(m){u&&m-g>.09&&(s(e(u.x,u.y),u.x,u.y),g=m)}}function bd(i,{title:e,hint:t,primary:n,actions:s,menu:r,tip:o,confirmTouch:a}){i.setAttribute("aria-label",t),i.setAttribute("aria-haspopup","true");let l=!1,c,h,u=!1,d=()=>clearTimeout(c),f=g=>{if(d(),l)return;l=!0;let x=i.getBoundingClientRect();r(s(),g.clientX||x.left+x.width/2,g.clientY||x.top+x.height/2,e)};i.onpointerdown=g=>{d(),l=!1,u=g.pointerType!=="mouse",h=g,u&&(c=setTimeout(()=>{i.isConnected&&f(g)},440))},i.onpointerup=i.onpointercancel=d,i.onpointermove=g=>{g.pointerType==="mouse"&&!g.buttons&&o(t,g.clientX,g.clientY),h&&Math.hypot(h.clientX-g.clientX,h.clientY-g.clientY)>9&&d()},i.onpointerleave=()=>{d(),o(null)},i.oncontextmenu=g=>{g.preventDefault(),f(g)},i.onclick=g=>{g.detail||(l=!1),!l&&(o(null),n&&!(a&&u)?n():f(g))}}var Md='<path stroke="#e2bb71" d="M12 39 33 6"/><path fill="#91b579" d="M17 31Q5 30 7 20Q17 20 17 31M17 31Q23 21 34 26Q26 35 17 31M22 22Q12 18 16 9Q24 13 22 22M24 19Q31 10 39 15Q35 23 24 19M29 13Q26 6 35 3Q39 10 29 13"/>';function aa(i,e,t=!1){return'<g transform="rotate(-38 22 22)"><path fill="'+e+'" d="M21 18 17 9Q26 9 29 16M23 29 18 34 16 28"/><path fill="'+i+'" d="M39 22Q30 6 11 20L3 14 5 22 3 30 11 24Q30 38 39 22Z"/><path fill="'+e+'" stroke="none" d="M12 23Q28 29 37 22Q29 35 12 23"/><path fill="none" d="M30 16Q25 22 30 28"/><circle fill="#202425" stroke="#f6df9a" cx="33" cy="21" r="2"/>'+(t?'<path stroke="#73381e" d="M14 20 17 25M19 18 22 26M24 18 26 25"/>':'<path stroke="#fff8dc" d="m16 20 8-2"/>')+"</g>"}var Vm={bag:`<path d="M14 13V9Q15 3 22 3Q30 3 30 13" stroke="#28180e" stroke-width="6" fill="none"/>
  <path d="M14 13V9Q15 3 22 3Q30 3 30 13" fill="none" stroke="#bd8852" stroke-width="3"/>
  <path fill="#6d341d" d="M6 14Q18 6 37 13L40 34 36 39Q19 43 5 37Z"/>
  <path fill="#a9572f" d="M8 15 34 13 35 37Q23 40 8 36Z"/>
  <path fill="#c68346" d="M6 12Q19 8 36 12L35 23Q22 29 6 23Z"/>
  <path stroke="#f0b96c" fill="none" d="M9 14Q20 11 33 14"/>
  <path fill="#66361b" d="M18 12H24V33H18Z"/>
  <rect x="16" y="21" width="10" height="8" rx="2" fill="#f3bf61"/><path stroke="#753f24" d="M19 25h4"/> `,gear:`<path fill="#ba8950" d="M10 5 16 3Q22 14 28 3L34 5Q32 16 40 17L34 27 36 37 23 41 8 37 10 26 4 17Q12 15 10 5Z"/>
  <path d="M16 6Q22 15 28 6L31 7Q26 16 22 16T13 7Z" fill="#633c29"/>
  <path fill="#e7b777" d="M8 18 13 11 22 16 31 11 36 18Q33 25 22 21 12 25 8 18"/>
  <path fill="#815238" d="M11 23 22 26 33 23 32 32 22 35 12 32Z"/>
  <path d="M22 16V21M13 26 22 28 31 26M13 30 22 32 31 30M11 35 22 38 33 35" fill="none" stroke="#eecc88"/>`,skills:`<path fill="#9d562f" d="M5 22H14V37H5Z"/><path fill="#70988d" d="M17 14H26V37H17Z"/><path fill="#d4a359" d="M29 6H38V37H29Z"/>
  <path fill="none" stroke="#ffdc9a" d="M7 34V24H12M19 34V16H24M31 34V8H36"/><path stroke="#b98c56" stroke-width="2" d="M3 39H41"/>`,journalOpen:`<path fill="#9b6641" d="M7 5H36Q42 6 40 14H9Q2 14 7 5Z"/>
  <path fill="#ebcd94" d="M7 5H37Q31 5 33 16L35 31Q36 39 29 39H7Q14 36 11 22L10 11Q10 6 7 5Z"/>
  <path fill="#bd9358" d="M6 39Q2 38 4 31H26Q24 38 30 39Z"/>
  <path d="M15 13H28M16 17H28M16 21H24" stroke="#976039"/>
  <path fill="#a33b25" d="M26 28 24 41 30 36 35 40 33 28Z"/><circle cx="30" cy="27" r="6" fill="#b84329"/><path stroke="#ef9456" d="M29 24l3 3-3 2"/>`,places:`<path fill="#d9b67b" d="M3 10 15 5 28 10 40 5 41 34 29 39 16 34 4 39Z"/>
  <path fill="#50817c" stroke="none" d="M4 23L12 18 17 19 24 28 31 26 40 15 40 33 29 38 16 33 5 37Z"/>
  <path fill="none" stroke="#654321" d="M15 6 16 33M28 11 29 38"/>
  <path d="M7 15L22 19 35 10" stroke="#9b4128" stroke-dasharray="2 3" fill="none" stroke-width="2"/><path d="M19 14 26 22M26 14 19 22" stroke="#9b3423" stroke-width="3"/>`,info:'<circle cx="22" cy="22" r="18" fill="#99693b"/><circle cx="22" cy="22" r="15" fill="#354f4c" stroke="#efd9a4"/><path d="M15 17C15 7 30 7 29 16Q29 19 24 22Q21 23 21 26" stroke="#f2d299" stroke-width="4" fill="none"/><circle cx="21" cy="32" r="2.6" fill="#ffe1a7" stroke="none"/>',sandals:`<path fill="#8e4529" d="M8 8H24L22 22 40 32Q41 39 29 39H6L5 31Z"/>
  <path fill="#e4b575" d="M5 34 39 33 37 38 5 39Z"/><path stroke="#deb27c" stroke-width="3" d="M9 12H23M9 18H22M9 23 19 32M22 23 10 32M32 29 30 33"/>`,coin:'<g fill="#cc7e18"><ellipse cx="16" cy="31" rx="12" ry="6"/><ellipse cx="16" cy="26" rx="12" ry="6"/><ellipse cx="16" cy="21" rx="12" ry="6"/><ellipse fill="#fbd36c" cx="16" cy="16" rx="12" ry="6"/><circle cx="29" cy="25" r="12" fill="#f7b839"/><circle cx="29" cy="25" r="8" fill="#d08927"/><path fill="#fff1a0" d="m29 19 4 6-4 6-4-6Z"/></g>',Cooking:'<path d="M20 40Q2 40 6 22L11 28Q9 17 23 3Q21 14 29 17L31 10Q44 33 28 39Z" fill="#d45027"/><path d="M20 39Q9 31 19 20L20 26Q27 25 25 18Q38 35 24 39" fill="#ffcb59" stroke="#9a4118"/><path fill="#ffedab" stroke="none" d="M21 39Q17 34 24 29Q23 33 26 34L24 39Z"/>',Fishing:aa("#94d9dc","#4888ae"),fish:aa("#94d9dc","#558baf"),mullet:aa("#ed8b59","#f6ca6e"),grilled:aa("#e6ac58","#a2532d",!0),roast:aa("#e18e45","#ffce7e",!0)+'<g transform="translate(23 19) scale(.53)">'+Md+"</g>",thyme:Md,octopus:'<path fill="none" stroke="#f18d82" stroke-width="4" d="M14 21Q10 32 4 28M18 22Q19 42 9 35M22 24Q21 42 29 37M26 23Q37 39 39 27M29 21Q41 26 39 17"/><path fill="#ca6365" d="M12 24Q3 5 22 4Q37 6 30 23Q24 30 12 24"/><path fill="none" stroke="#ffbba1" d="M13 14Q14 8 20 8"/><circle cx="17" cy="19" r="2" fill="#ffe8aa"/><circle cx="25" cy="19" r="2" fill="#ffe8aa"/>',skewer:'<path stroke-width="3" stroke="#edce7f" d="M5 39 39 5"/><g transform="rotate(45 22 22)" fill="#cf623a"><rect x="13" y="4" width="18" height="9" rx="4"/><rect x="12" y="15" width="20" height="9" rx="4"/><rect x="14" y="26" width="16" height="9" rx="4"/><path stroke="#ffc480" stroke-width="3" d="M18 8h7m-8 11h7m-6 11h5"/></g>',pearl:'<circle fill="#c88391" cx="21" cy="24" r="15"/><circle fill="#f9c8c1" cx="23" cy="21" r="12" stroke="none"/><circle cx="26" cy="17" r="5" fill="ivory" stroke="none"/><path fill="#fff7d8" d="M34 1 36 7 42 9 36 11 34 17 32 11 26 9 32 7Z"/>',line:'<g fill="#c7813e"><path d="M4 29 27 5 33 11 10 35Z"/><path stroke="#ffdc95" stroke-width="3" d="m10 20 9 9m-6-12 9 9m-6-12 9 9m-6-12 9 9"/></g><path fill="none" stroke="#fbe7b5" d="M21 17Q36 2 36 25"/><path fill="none" stroke="#b3d5d9" stroke-width="3" d="M36 24Q39 46 25 37Q22 36 23 30L27 33"/>',rod:'<path fill="#e5a757" d="M4 37Q19 10 36 4Q18 20 9 41Z"/><path stroke-width="3" d="m11 28 5 4m2-13 4 3"/><path stroke="#fff5c4" d="m36 5-3 21"/><ellipse fill="#dc562e" cx="33" cy="30" rx="4" ry="7"/>',net:'<path fill="#508087" stroke="#fac97b" d="M23 6Q25 18 39 31Q30 42 4 35Q16 23 23 6Z"/><path stroke="#ffda97" fill="none" d="m17 19 13 17m-18-9 7 10m10-18L13 36m20-11L23 37M23 6Q13 10 17 4Q22 0 23 6Q34 16 38 9"/>',bait:'<path fill="none" stroke="#6a3122" stroke-width="8" d="M8 13C2 35 37 1 33 18S6 28 14 35Q21 41 35 29"/><path fill="none" stroke="#ff9779" stroke-width="5" d="M8 13C2 35 37 1 33 18S6 28 14 35Q21 41 35 29"/>'};function gl(i){return'<svg aria-hidden="true" viewBox="0 0 44 44" stroke="#482b23" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">'+Vm[i]+"</svg>"}var Ln=i=>document.getElementById(i);function ln(i,e,t,n){let s=document.createElement(e);return s.className=t,n&&(s.textContent=n),i.append(s),s}function Gm(i,e,t,n=""){let s=ln(i,"button",n,e);return s.onclick=t,s}function or(i,e){let t=ln(i,"span","mini");t.innerHTML=gl(e)}function Sd({account:i,world:e,player:t,travel:n,choose:s,say:r,away:o,clear:a,journal:l,menu:c,tip:h}){let u=i.life,d=Ln("ledger"),f=Ln("pages"),g=Ln("exchange"),x=Ln("stock"),m=Ln("receipt"),p=hd(u),y=null,_=null,v=null,M=Array.from(Ln("tabs").children),S={info:Ln("help"),journalOpen:Ln("journal"),gear:Ln("equipment")},A=window.matchMedia("(max-width: 720px), (max-height: 500px)");for(let Z of u.ground)Z.point=e.nav.nearest(Z.point)??[0,.29];e.sites.sync(u);function E(){return _?(a(),g.hidden=!0,_=null,y==="bag"&&Ie(),h(null),!0):!1}function b(Z){a(),A.matches&&Z!=="bag"&&E(),y=Z,v=null,d.hidden=!y,d.dataset.tab=Z||"";for(let z of M)z.setAttribute("aria-expanded",z.id===y);for(let[z,K]of Object.entries(S))K.hidden=z!==y;f.hidden=!!S[y],d.scrollTop=0,Ie()}function w(){return y?v!==null?(v=null,Ie(),!0):(b(null),!0):!1}for(let Z of M)Z.innerHTML=gl(Z.id),Z.title=Z.getAttribute("aria-label"),Z.setAttribute("aria-controls","ledger"),Z.onclick=()=>b(y===Z.id?null:Z.id);function C(Z){_=Z,b("bag"),g.hidden=!1,m.textContent="",x.scrollTop=0,fe()}Ln("putAway").onclick=E;function I(Z){let z=Jr(u,Z);if(!z.error){let re=p.invalid();re&&(F(),r(re)),i.save(),e.sites.sync(u)}let K=!!Z.shop;return z.error&&K?m.textContent=z.error:(m.textContent="",(z.error||z.text)&&r(z.error||z.text,null,K?"Trade":"Game")),P(),z}function F(){return p.job?(p.cancel(),y==="skills"&&Ie(),!0):!1}function D(Z,z,K=!1){let{error:re}=p.start({spot:Z,dish:z,once:K},n.snapshot.at/sr);if(re){z?m.textContent=re:r(re);return}E(),y==="skills"&&Ie()}function B({id:Z,verb:z}){z==="fish"&&D(Z),z==="trade"&&C(Z),z==="cook"&&C("hearth"),z==="pickup"&&I({type:"pickup",index:e.targets.get(Z).index})}function k(Z){if(Z.error)r(Z.error);else{i.save();let z=Z.caught||Z.cooked,K=Z.quantity??1,re=Bt[z],Te=re.name.toLowerCase(),de=Z.caught?"catch":"cook",Ne=ct=>{let mt=/^[aeiou]/.test(Te)?"an":"a",L=ct===1?mt+" "+Te:ct+" "+(re.plural||Te+"s");return"You "+de+" "+L+"."};r(Ne(K),null,"Game",{key:z,quantity:K,summary:Ne}),Z.pearl&&r("You find a rose pearl."),Z.up&&r(Z.skill+" is now level "+Z.level+"."),Z.reason&&r(Z.reason)}Ie()}function j(Z){for(let z of p.advance(n.snapshot.at/sr))k(z);e.sites.update(Z,u,t(),p.job,p.progress(n.view.at/sr))}function H(Z,z){if(o()){r("Return to the dock first.");return}s({id:Z,verb:z}),A.matches&&b(null)}function oe(Z,z,K,re,Te,de=!1){bd(Z,{title:z,hint:K,actions:re,primary:Te,confirmTouch:de,menu:c,tip:h})}function ce(Z,z){A.matches&&b(null),r(Z,z)}function xe(Z){let z=Bt[Z];return{label:"Examine",run:()=>{let K=z.about+(z.food?" +25% Fishing XP for "+z.food+" catches.":"");_?m.textContent=K:ce(K,z.name)}}}function ge(Z){return Object.entries(Xt).filter(([,z])=>!Z||z.gear.includes(Z)).map(([z,K])=>({label:"Fish",name:K.name,run:()=>H(z,"fish")}))}function Re(){let Z=ln(f,"div","pack");function z(K,re){v=null,I({type:"move",index:K,to:re})}u.bag.forEach((K,re)=>{let Te=ln(Z,"button","slot");if(Te.setAttribute("aria-pressed",v===re),Te.ondragover=we=>we.preventDefault(),Te.ondrop=we=>{we.preventDefault();let be=we.dataTransfer.getData("application/x-obol");be!==""&&u.bag[+be]&&z(+be,re)},K&&(or(Te,K.id),K.qty>1&&ln(Te,"b","",K.qty)),v!==null){Te.onclick=()=>z(v,re),Te.setAttribute("aria-label","Move to slot "+(re+1));return}if(!K){Te.setAttribute("aria-label","Empty slot "+(re+1));return}let{id:de,qty:Ne}=K,ct=Bt[de];Te.draggable=!0,Te.ondragstart=we=>{h(null),we.dataTransfer.setData("application/x-obol",String(re))};let mt=we=>()=>{u.bag[re]?.id===de&&I({type:we,index:re,point:n.view.point})},L=Zr[_],T=L?.buys[de]!=null,J=!o()&&ct.food,le=!o()&&Object.values(Xt).some(we=>we.catch===de),pe=()=>{let we=[];return L?[...T?G(de,!0):[],xe(de)]:(o()||(J&&we.push({label:"Eat",run:mt("eat")}),we.push(...ge(de)),le&&we.push({label:"Go to grill",run:()=>H("hearth","cook")})),we.push({label:"Move",run:()=>{v=re,Ie()}}),o()||we.push({label:"Drop",run:mt("drop")}),we.push(xe(de)),we)},se=ct.name+(Ne>1?" \xD7 "+Ne:"");if(L){let we=se+" \xB7 "+(T?G(de,!0)[0].name:"Not traded here");oe(Te,se,we,pe,()=>{let be=Te.getBoundingClientRect();h(we,be.left,be.top)})}else{let we=J||le?pe()[0]:null;oe(Te,se,we?we.label+" \xB7 "+se:se,pe,we?.run)}})}function q(){let Z=Ln("worn");Z.replaceChildren();let z=i.look||bs;for(let[re,Te]of[["outfit","gear"],["shoes","sandals"]]){let de=ln(Z,"div","trip");or(de,Te),ln(de,"span","label",Gn[re][z[re]??bs[re]])}let K=ln(Z,"div","tools");for(let re of["line","rod","net"]){if(!ci(u,re))continue;let Te=ln(K,"button","slot");or(Te,re);let de=Bt[re].name;oe(Te,de,de,()=>[...o()?[]:ge(re),xe(re)])}}function $(){let Z=ln(f,"div","levels");for(let z of Uh){let K=u.xp[z],re=Qo(K),Te=ln(Z,"button","level");or(Te,z),ln(Te,"span","",String(re));let de=z+" \xB7 "+re,Ne=de+" \xB7 "+K+" / "+Jf(re+1)+" XP";oe(Te,de,Ne,()=>{let ct=[];return o()||(p.job&&(p.job.spot?"Fishing":"Cooking")===z&&ct.push({label:ae(),run:F}),z==="Fishing"&&ct.push(...ge()),z==="Cooking"&&ct.push({label:"Go to grill",run:()=>H("hearth","cook")})),ct.push({label:"Check XP",run:()=>ce(Ne+(z==="Fishing"&&u.fed?" \xB7 +25% for "+u.fed+" catches":""))}),ct})}}function U(){function Z(z,K,re,Te){let de=Gm(f,"",()=>H(z,K),"trip");de.disabled=o(),de.dataset.place=z,or(de,Te),ln(de,"span","label",re)}u.shrine&&Z("arch","inspect","Bell arch","places"),Z("hearth","cook","Quayside grill","grilled");for(let[z,K]of Object.entries(Xt))Z(z,"fish",K.name,K.catch);for(let[z,K]of Object.entries(Zr))Z(z,"trade",K.name,{fish:"rod",fruit:"thyme",counter:"skewer"}[z]);u.ground.forEach((z,K)=>Z("drop"+K,"pickup",Bt[z.id].name+" \xD7 "+z.qty,z.id))}function G(Z,z){let K=_,re=Nh(u,K,Z,z),Te=z?ci(u,Z):Bt[Z].stack?5:1;return(Te>1?[1,Te]:[1]).map(de=>{let Ne=de*re;return{label:(z?"Sell ":"Buy ")+(z&&de>1?"all":de),name:Ne?Ne+" obol"+(Ne===1?"":"s"):"Free",run:()=>{K===_&&I({type:z?"sell":"buy",shop:K,id:Z,qty:de})}}})}function he(){let Z=Zr[_],z=ln(x,"div","wares");for(let K of Object.keys(Z.stock)){let re=ln(z,"button","slot");or(re,K);let Te=Bt[K].name,de=G(K,!1)[0],Ne="Buy "+Te+" \xB7 "+de.name;oe(re,Te,Ne,()=>[...G(K,!1),xe(K)],de.run,!0)}}function _e(){let Z=ln(x,"div","wares");for(let[z,K]of Object.entries(er)){let re=Bt[z].name,Te=tr(u,null,z),de=ln(Z,"button","slot");Te&&de.classList.add("unavailable"),or(de,z);let Ne=()=>D(null,z,!0),ct="Cook "+re+(Te?" \xB7 "+Te:"");oe(de,re,ct,()=>[{label:"Cook one",run:Ne},{label:"Cook all",run:()=>D(null,z)},{label:"Recipe",run:()=>{m.textContent="Level "+K.level+" \xB7 "+Object.keys(K.cost).map(mt=>Bt[mt].name).join(" + ")}},xe(z)],Ne,!0)}}function fe(){if(!_)return;let Z=x.scrollTop;x.replaceChildren(),Ln("ledgerTitle").textContent=_==="hearth"?"Quayside grill":Zr[_].name,Ln("pocket").hidden=_==="hearth",Ln("pocket").innerHTML=gl("coin")+ci(u,"coin"),_==="hearth"?_e():he(),x.scrollTop=Z}function Ie(){if(!y)return;h(null);let Z=d.scrollTop;v!==null&&!u.bag[v]&&(v=null),f.replaceChildren(),y==="bag"&&Re(),y==="gear"&&q(),y==="skills"&&$(),y==="places"&&U(),y==="journalOpen"&&l(o()),d.scrollTop=Z}function ae(){return p.job?p.job.spot?"Stop fishing":"Stop cooking":null}function P(){Ie(),fe()}return b(A.matches?null:"bag"),{update:j,stop:F,arrive:B,close:E,collapse:w,refresh:P,get working(){return ae()}}}var Jd=0,bu=1,$d=2;var Mu=1,cc=2,Ii=3,Yi=0,un=1,Ht=2,es=0,fr=1,Su=2,wu=3,Tu=4,jd=5,Is=100,Kd=101,Qd=102,e0=103,t0=104,n0=200,i0=201,s0=202,r0=203,Bl=204,zl=205,o0=206,a0=207,l0=208,c0=209,h0=210,u0=211,f0=212,d0=213,p0=214,hc=0,uc=1,fc=2,dr=3,dc=4,pc=5,mc=6,gc=7,Au=0,m0=1,g0=2,ts=0,x0=1,y0=2,_0=3,v0=4,b0=5,M0=6,S0=7;var Eu=300,_r=301,vr=302,xc=303,yc=304,ka=306,Ei=1e3,Rs=1001,Hl=1002,Nn=1003,w0=1004;var Fa=1005;var cn=1006,_c=1007;var ni=1008,Cu=1008,gi=1009,Ru=1010,Iu=1011,Mo=1012,vc=1013,Ns=1014,xi=1015,ks=1016,bc=1017,Mc=1018,So=1020,Pu=35902,Lu=35899,Du=1021,Uu=1022,ii=1023,po=1026,wo=1027,To=1028,Sc=1029,Nu=1030,wc=1031;var Tc=1033,Oa=33776,Ba=33777,za=33778,Ha=33779,Ac=35840,Ec=35841,Cc=35842,Rc=35843,Ic=36196,Pc=37492,Lc=37496,Dc=37808,Uc=37809,Nc=37810,kc=37811,Fc=37812,Oc=37813,Bc=37814,zc=37815,Hc=37816,Vc=37817,Gc=37818,Wc=37819,Xc=37820,qc=37821,Yc=36492,Zc=36494,Jc=36495,$c=36283,jc=36284,Kc=36285,Qc=36286;var ma=2300,Vl=2301,Ol=2302,uu=2400,fu=2401,du=2402;var T0=3200,A0=3201;var ku=0,E0=1,ns="",kt="srgb",pr="srgb-linear",ga="linear",yt="srgb";var ur=7680;var pu=519,C0=512,R0=513,I0=514,Fu=515,P0=516,L0=517,D0=518,U0=519,mu=35044,Ou=35048;var Bu="300 es",di=2e3,xa=2001;var Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hh=Math.PI/180,Gl=180/Math.PI;function Va(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Wm(i,e){return(i%e+e)%e}function Vh(i,e,t){return(1-t)*i+t*e}function la(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ji=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),S=Math.atan2(M,p*y);m=Math.sin(m*S)/M,a=Math.sin(a*S)/M}let v=a*y;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gh.copy(this).projectOnVector(e),this.sub(Gh)}reflect(e){return this.sub(Gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gh=new V,wd=new Ji,nt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],_=s[4],v=s[7],M=s[2],S=s[5],A=s[8];return r[0]=o*x+a*y+l*M,r[3]=o*m+a*_+l*S,r[6]=o*p+a*v+l*A,r[1]=c*x+h*y+u*M,r[4]=c*m+h*_+u*S,r[7]=c*p+h*v+u*A,r[2]=d*x+f*y+g*M,r[5]=d*m+f*_+g*S,r[8]=d*p+f*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wh.makeScale(e,t)),this}rotate(e){return this.premultiply(Wh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wh=new nt;function zu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function N0(){let i=ya("canvas");return i.style.display="block",i}var Td={};function mo(i){i in Td||(Td[i]=!0,console.warn(i))}function k0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ad=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xm(){let i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return mo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return mo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:e,whitePoint:n,transfer:ga,toXYZ:Ad,fromXYZ:Ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Ad,fromXYZ:Ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var ft=Xm();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qr,Wl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qr===void 0&&(Qr=ya("canvas")),Qr.width=e.width,Qr.height=e.height;let s=Qr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ya("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qm=0,go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Va(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xh(s[o].image)):r.push(Xh(s[o]))}else r=Xh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ym=0,qh=new V,wn=class i extends Zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rs,s=Rs,r=cn,o=ni,a=ii,l=gi,c=i.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Va(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qh).x}get height(){return this.source.getSize(qh).y}get depth(){return this.source.getSize(qh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ei:e.x=e.x-Math.floor(e.x);break;case Rs:e.x=e.x<0?0:1;break;case Hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ei:e.y=e.y-Math.floor(e.y);break;case Rs:e.y=e.y<0?0:1;break;case Hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Eu;wn.DEFAULT_ANISOTROPY=1;var St=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(f+1)/2,M=(p+1)/2,S=(h+d)/4,A=(u+x)/4,E=(g+m)/4;return _>v&&_>M?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=A/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=E/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=A/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xl=class extends Zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new wn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new go(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Xl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ql=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xl.copy(n.boundingBox)),xl.applyMatrix4(e.matrixWorld),this.union(xl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),yl.subVectors(this.max,ca),eo.subVectors(e.a,ca),to.subVectors(e.b,ca),no.subVectors(e.c,ca),Ms.subVectors(to,eo),Ss.subVectors(no,to),ar.subVectors(eo,no);let t=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-ar.z,ar.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,ar.z,0,-ar.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-ar.y,ar.x,0];return!Yh(t,eo,to,no,yl)||(t=[1,0,0,0,1,0,0,0,1],!Yh(t,eo,to,no,yl))?!1:(_l.crossVectors(Ms,Ss),t=[_l.x,_l.y,_l.z],Yh(t,eo,to,no,yl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new V,new V,new V,new V,new V,new V,new V,new V],hi=new V,xl=new kn,eo=new V,to=new V,no=new V,Ms=new V,Ss=new V,ar=new V,ca=new V,yl=new V,_l=new V,lr=new V;function Yh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){lr.fromArray(i,r);let a=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),h=n.dot(lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Zm=new kn,ha=new V,Zh=new V,$i=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);let t=ha.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ha,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(Zh)),this.expandByPoint(ha.copy(e.center).sub(Zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hi=new V,Jh=new V,vl=new V,ws=new V,$h=new V,bl=new V,jh=new V,xo=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jh.copy(e).add(t).multiplyScalar(.5),vl.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(Jh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(vl),a=ws.dot(this.direction),l=-ws.dot(vl),c=ws.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jh).addScaledVector(vl,d),f}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,s,r){$h.subVectors(t,e),bl.subVectors(n,e),jh.crossVectors($h,bl);let o=this.direction.dot(jh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ws.subVectors(this.origin,e);let l=a*this.direction.dot(bl.crossVectors(ws,bl));if(l<0)return null;let c=a*this.direction.dot($h.cross(ws));if(c<0||l+c>o)return null;let h=-a*ws.dot(jh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/io.setFromMatrixColumn(e,0).length(),r=1/io.setFromMatrixColumn(e,1).length(),o=1/io.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jm,e,$m)}lookAt(e,t,n){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Ts.crossVectors(n,Wn),Ts.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Ts.crossVectors(n,Wn)),Ts.normalize(),Ml.crossVectors(Wn,Ts),s[0]=Ts.x,s[4]=Ml.x,s[8]=Wn.x,s[1]=Ts.y,s[5]=Ml.y,s[9]=Wn.y,s[2]=Ts.z,s[6]=Ml.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],_=n[7],v=n[11],M=n[15],S=s[0],A=s[4],E=s[8],b=s[12],w=s[1],C=s[5],I=s[9],F=s[13],D=s[2],B=s[6],k=s[10],j=s[14],H=s[3],oe=s[7],ce=s[11],xe=s[15];return r[0]=o*S+a*w+l*D+c*H,r[4]=o*A+a*C+l*B+c*oe,r[8]=o*E+a*I+l*k+c*ce,r[12]=o*b+a*F+l*j+c*xe,r[1]=h*S+u*w+d*D+f*H,r[5]=h*A+u*C+d*B+f*oe,r[9]=h*E+u*I+d*k+f*ce,r[13]=h*b+u*F+d*j+f*xe,r[2]=g*S+x*w+m*D+p*H,r[6]=g*A+x*C+m*B+p*oe,r[10]=g*E+x*I+m*k+p*ce,r[14]=g*b+x*F+m*j+p*xe,r[3]=y*S+_*w+v*D+M*H,r[7]=y*A+_*C+v*B+M*oe,r[11]=y*E+_*I+v*k+M*ce,r[15]=y*b+_*F+v*j+M*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,_=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,M=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,S=t*y+n*_+s*v+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=y*A,e[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*A,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*A,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*A,e[4]=_*A,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*A,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*A,e[8]=v*A,e[9]=(g*u*r-h*x*r-g*n*f+t*x*f+h*n*p-t*u*p)*A,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*A,e[12]=M*A,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*A,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=l*c,_=l*h,v=l*u,M=n.x,S=n.y,A=n.z;return s[0]=(1-(x+p))*M,s[1]=(f+v)*M,s[2]=(g-_)*M,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+p))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+_)*A,s[9]=(m-y)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=io.set(s[0],s[1],s[2]).length(),o=io.set(s[4],s[5],s[6]).length(),a=io.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ui.copy(this);let c=1/r,h=1/o,u=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,t.setFromRotationMatrix(ui),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=di,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===di)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===xa)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=di,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===di)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===xa)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},io=new V,ui=new dt,Jm=new V(0,0,0),$m=new V(1,1,1),Ts=new V,Ml=new V,Wn=new V,Cd=new dt,Rd=new Ji,pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jm=0,Id=new V,so=new Ji,Vi=new dt,Sl=new V,ua=new V,Km=new V,Qm=new Ji,Pd=new V(1,0,0),Ld=new V(0,1,0),Dd=new V(0,0,1),Ud={type:"added"},e1={type:"removed"},ro={type:"childadded",child:null},Kh={type:"childremoved",child:null},hn=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Va(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new pi,n=new Ji,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new nt}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(Pd,e)}rotateY(e){return this.rotateOnAxis(Ld,e)}rotateZ(e){return this.rotateOnAxis(Dd,e)}translateOnAxis(e,t){return Id.copy(e).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pd,e)}translateY(e){return this.translateOnAxis(Ld,e)}translateZ(e){return this.translateOnAxis(Dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sl.copy(e):Sl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(ua,Sl,this.up):Vi.lookAt(Sl,ua,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),so.setFromRotationMatrix(Vi),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ud),ro.child=e,this.dispatchEvent(ro),ro.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(e1),Kh.child=e,this.dispatchEvent(Kh),Kh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ud),ro.child=e,this.dispatchEvent(ro),ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,Km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,Qm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};hn.DEFAULT_UP=new V(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new V,Gi=new V,Qh=new V,Wi=new V,oo=new V,ao=new V,Nd=new V,eu=new V,tu=new V,nu=new V,iu=new St,su=new St,ru=new St,Cs=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fi.subVectors(s,t),Gi.subVectors(n,t),Qh.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(Gi),l=fi.dot(Qh),c=Gi.dot(Gi),h=Gi.dot(Qh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return iu.setScalar(0),su.setScalar(0),ru.setScalar(0),iu.fromBufferAttribute(e,t),su.fromBufferAttribute(e,n),ru.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(iu,r.x),o.addScaledVector(su,r.y),o.addScaledVector(ru,r.z),o}static isFrontFacing(e,t,n,s){return fi.subVectors(n,t),Gi.subVectors(e,t),fi.cross(Gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),fi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;oo.subVectors(s,n),ao.subVectors(r,n),eu.subVectors(e,n);let l=oo.dot(eu),c=ao.dot(eu);if(l<=0&&c<=0)return t.copy(n);tu.subVectors(e,s);let h=oo.dot(tu),u=ao.dot(tu);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(oo,o);nu.subVectors(e,r);let f=oo.dot(nu),g=ao.dot(nu);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ao,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Nd.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Nd,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(oo,o).addScaledVector(ao,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},F0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},wl={h:0,s:0,l:0};function ou(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Wm(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ou(o,r,e+1/3),this.g=ou(o,r,e),this.b=ou(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=F0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return ft.workingToColorSpace(pn.copy(this),e),Math.round(ut(pn.r*255,0,255))*65536+Math.round(ut(pn.g*255,0,255))*256+Math.round(ut(pn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=kt){ft.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(wl);let n=Vh(As.h,wl.h,t),s=Vh(As.s,wl.s,t),r=Vh(As.l,wl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new qe;qe.NAMES=F0;var t1=0,Ci=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Va(),this.name="",this.type="Material",this.blending=fr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=zl,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(n.blending=this.blending),this.side!==Yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bl&&(n.blendSrc=this.blendSrc),this.blendDst!==zl&&(n.blendDst=this.blendDst),this.blendEquation!==Is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},It=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new V,Tl=new lt,n1=0,Jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix3(e),this.setXY(t,Tl.x,Tl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=la(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=la(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=la(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=la(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=la(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array),s=Dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array),s=Dn(s,this.array),r=Dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mu&&(e.usage=this.usage),e}};var va=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ba=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},i1=0,ei=new dt,au=new hn,lo=new V,Xn=new kn,fa=new kn,en=new V,wt=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Va(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zu(e)?ba:va)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return au.lookAt(e),au.updateMatrix(),this.applyMatrix4(au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fa.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Xn.min,fa.min),Xn.expandByPoint(en),en.addVectors(Xn.max,fa.max),Xn.expandByPoint(en)):(Xn.expandByPoint(fa.min),Xn.expandByPoint(fa.max))}Xn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(lo.fromBufferAttribute(e,c),en.add(lo)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new V,l[E]=new V;let c=new V,h=new V,u=new V,d=new lt,f=new lt,g=new lt,x=new V,m=new V;function p(E,b,w){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[E].add(x),a[b].add(x),a[w].add(x),l[E].add(m),l[b].add(m),l[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,b=y.length;E<b;++E){let w=y[E],C=w.start,I=w.count;for(let F=C,D=C+I;F<D;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new V,v=new V,M=new V,S=new V;function A(E){M.fromBufferAttribute(s,E),S.copy(M);let b=a[E];_.copy(b),_.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(S,b);let C=v.dot(l[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,C)}for(let E=0,b=y.length;E<b;++E){let w=y[E],C=w.start,I=w.count;for(let F=C,D=C+I;F<D;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Jt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kd=new dt,cr=new xo,Al=new $i,Fd=new V,El=new V,Cl=new V,Rl=new V,lu=new V,Il=new V,Od=new V,Pl=new V,_t=class extends hn{constructor(e=new wt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Il.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(lu.fromBufferAttribute(u,e),o?Il.addScaledVector(lu,h):Il.addScaledVector(lu.sub(t),h))}t.add(Il)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(r),cr.copy(e.ray).recast(e.near),!(Al.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Al,Fd)===null||cr.origin.distanceToSquared(Fd)>(e.far-e.near)**2))&&(kd.copy(r).invert(),cr.copy(e.ray).applyMatrix4(kd),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,M=_;v<M;v+=3){let S=a.getX(v),A=a.getX(v+1),E=a.getX(v+2);s=Ll(this,p,e,n,c,h,u,S,A,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Ll(this,o,e,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,M=_;v<M;v+=3){let S=v,A=v+1,E=v+2;s=Ll(this,p,e,n,c,h,u,S,A,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,_=m+1,v=m+2;s=Ll(this,o,e,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function s1(i,e,t,n,s,r,o,a){let l;if(e.side===un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Yi,a),l===null)return null;Pl.copy(a),Pl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pl);return c<t.near||c>t.far?null:{distance:c,point:Pl.clone(),object:i}}function Ll(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,El),i.getVertexPosition(l,Cl),i.getVertexPosition(c,Rl);let h=s1(i,e,t,n,El,Cl,Rl,Od);if(h){let u=new V;Cs.getBarycoord(Od,El,Cl,Rl,u),s&&(h.uv=Cs.getInterpolatedAttribute(s,a,l,c,u,new lt)),r&&(h.uv1=Cs.getInterpolatedAttribute(r,a,l,c,u,new lt)),o&&(h.normal=Cs.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};Cs.getNormal(El,Cl,Rl,d.normal),h.face=d,h.barycoord=u}return h}var Ps=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function g(x,m,p,y,_,v,M,S,A,E,b){let w=v/A,C=M/E,I=v/2,F=M/2,D=S/2,B=A+1,k=E+1,j=0,H=0,oe=new V;for(let ce=0;ce<k;ce++){let xe=ce*C-F;for(let ge=0;ge<B;ge++){let Re=ge*w-I;oe[x]=Re*y,oe[m]=xe*_,oe[p]=D,c.push(oe.x,oe.y,oe.z),oe[x]=0,oe[m]=0,oe[p]=S>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(ge/A),u.push(1-ce/E),j+=1}}for(let ce=0;ce<E;ce++)for(let xe=0;xe<A;xe++){let ge=d+xe+B*ce,Re=d+xe+B*(ce+1),q=d+(xe+1)+B*(ce+1),$=d+(xe+1)+B*ce;l.push(ge,Re,$),l.push(Re,q,$),H+=6}a.addGroup(f,H,b),f+=H,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=br(i[t]);for(let s in n)e[s]=n[s]}return e}function r1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var eh={clone:br,merge:mn},o1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o1,this.fragmentShader=a1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=r1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ma=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Es=new V,Bd=new lt,zd=new lt,tn=class extends Ma{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(Hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,Bd,zd),t.subVectors(zd,Bd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},co=-90,ho=1,Yl=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(co,ho,e,t);s.layers=this.layers,this.add(s);let r=new tn(co,ho,e,t);r.layers=this.layers,this.add(r);let o=new tn(co,ho,e,t);o.layers=this.layers,this.add(o);let a=new tn(co,ho,e,t);a.layers=this.layers,this.add(a);let l=new tn(co,ho,e,t);l.layers=this.layers,this.add(l);let c=new tn(co,ho,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Sa=class extends wn{constructor(e=[],t=_r,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zl=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ps(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:es});r.uniforms.tEquirect.value=t;let o=new _t(s,r),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=cn),new Yl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Xi=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},l1={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(l1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var wa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ji=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ri=class extends wn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Nn,h=Nn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ta=class extends Jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},uo=new dt,Hd=new dt,Dl=[],Vd=new kn,c1=new dt,da=new _t,pa=new $i,Aa=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ta(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,c1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uo),Vd.copy(e.boundingBox).applyMatrix4(uo),this.boundingBox.union(Vd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uo),pa.copy(e.boundingSphere).applyMatrix4(uo),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),e.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,uo),Hd.multiplyMatrices(n,uo),da.matrixWorld=Hd,da.raycast(e,Dl);for(let o=0,a=Dl.length;o<a;o++){let l=Dl[o];l.instanceId=r,l.object=this,t.push(l)}Dl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ri(new Float32Array(s*this.count),s,this.count,To,xi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cu=new V,h1=new V,u1=new nt,Un=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cu.subVectors(n,t).cross(h1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(cu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||u1.getNormalMatrix(e),s=this.coplanarPoint(cu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new $i,f1=new lt(.5,.5),Ul=new V,vo=class{constructor(e=new Un,t=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],_=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-o,f-h,p-g,M-y).normalize(),s[1].setComponents(c+o,f+h,p+g,M+y).normalize(),s[2].setComponents(c+a,f+u,p+x,M+_).normalize(),s[3].setComponents(c-a,f-u,p-x,M-_).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,p-m,M-v).normalize();else if(s[4].setComponents(c-l,f-d,p-m,M-v).normalize(),t===di)s[5].setComponents(c+l,f+d,p+m,M+v).normalize();else if(t===xa)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);let t=f1.distanceTo(e.center);return hr.radius=.7071067811865476+t,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ul.x=s.normal.x>0?e.max.x:e.min.x,Ul.y=s.normal.y>0?e.max.y:e.min.y,Ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var mr=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gd=new dt,gu=new xo,Nl=new $i,kl=new V,bo=class extends hn{constructor(e=new wt,t=new mr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,e.ray.intersectsSphere(Nl)===!1)return;Gd.copy(s).invert(),gu.copy(e.ray).applyMatrix4(Gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);kl.fromBufferAttribute(u,m),Wd(kl,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)kl.fromBufferAttribute(u,g),Wd(kl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wd(i,e,t,n,s,r,o){let a=gu.distanceSqToPoint(i);if(a<t){let l=new V;gu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var An=class extends wn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ea=class extends wn{constructor(e,t,n=Ns,s,r,o,a=Nn,l=Nn,c,h=po,u=1){if(h!==po&&h!==wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ca=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var gr=class i extends wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new V,h=new lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jl=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function y(){let v=new V,M=new V,S=0,A=(t-e)/n;for(let E=0;E<=r;E++){let b=[],w=E/r,C=w*(t-e)+e;for(let I=0;I<=s;I++){let F=I/s,D=F*l+a,B=Math.sin(D),k=Math.cos(D);M.x=C*B,M.y=-w*n+m,M.z=C*k,u.push(M.x,M.y,M.z),v.set(B,A,k).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-w),b.push(g++)}x.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){let w=x[b][E],C=x[b+1][E],I=x[b+1][E+1],F=x[b][E+1];(e>0||b!==0)&&(h.push(w,C,F),S+=3),(t>0||b!==r-1)&&(h.push(C,I,F),S+=3)}c.addGroup(p,S,0),p+=S}function _(v){let M=g,S=new lt,A=new V,E=0,b=v===!0?e:t,w=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;let C=g;for(let I=0;I<=s;I++){let D=I/s*l+a,B=Math.cos(D),k=Math.sin(D);A.x=b*k,A.y=m*w,A.z=b*B,u.push(A.x,A.y,A.z),d.push(0,w,0),S.x=B*.5+.5,S.y=k*.5*w+.5,f.push(S.x,S.y),g++}for(let I=0;I<s;I++){let F=M+I,D=C+I;v===!0?h.push(D,D+1,F):h.push(D+1,D,F),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ra=class i extends Jl{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$l=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new V,v=new V,M=new V;for(let S=0;S<t.length;S+=3)f(t[S+0],_),f(t[S+1],v),f(t[S+2],M),l(_,v,M,y)}function l(y,_,v,M){let S=M+1,A=[];for(let E=0;E<=S;E++){A[E]=[];let b=y.clone().lerp(v,E/S),w=_.clone().lerp(v,E/S),C=S-E;for(let I=0;I<=C;I++)I===0&&E===S?A[E][I]=b:A[E][I]=b.clone().lerp(w,I/C)}for(let E=0;E<S;E++)for(let b=0;b<2*(S-E)-1;b++){let w=Math.floor(b/2);b%2===0?(d(A[E][w+1]),d(A[E+1][w]),d(A[E][w])):(d(A[E][w+1]),d(A[E+1][w+1]),d(A[E+1][w]))}}function c(y){let _=new V;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new V;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=m(y)/2/Math.PI+.5,M=p(y)/Math.PI+.5;o.push(v,1-M)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],M=o[y+4],S=Math.max(_,v,M),A=Math.min(_,v,M);S>.9&&A<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let y=new V,_=new V,v=new V,M=new V,S=new lt,A=new lt,E=new lt;for(let b=0,w=0;b<r.length;b+=9,w+=6){y.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),S.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),M.copy(y).add(_).add(v).divideScalar(3);let C=m(M);x(S,w+0,y,C),x(A,w+2,_,C),x(E,w+4,v,C)}}function x(y,_,v,M){M<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=M/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ls=class i extends $l{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var nn=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,v=y+c*(p+1),M=y+1+c*(p+1),S=y+1+c*p;f.push(_,v,S),f.push(v,M,S)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xr=class i extends wt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new V,g=new lt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,_=y,v=y+n+1,M=y+n+2,S=y+1;a.push(_,v,S),a.push(v,M,S)}}this.setIndex(a),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ia=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,d=new V,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let S=M/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(S+v,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let _=h[p][y+1],v=h[p][y],M=h[p+1][y],S=h[p+1][y+1];(p!==0||o>0)&&f.push(_,v,S),(p!==n-1||l<Math.PI)&&f.push(v,M,S)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pa=class i extends wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new V,u=new V,d=new V;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var La=class extends Ci{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var En=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ku,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var jl=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=T0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function d1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var yr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ql=class extends yr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fu:r=e,a=2*t-n;break;case du:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:o=e,l=2*n-t;break;case du:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+y*o[c+M]+_*o[l+M]+v*o[u+M];return r}},ec=class extends yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},tc=class extends yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fl(t,this.TimeBufferType),this.values=Fl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fl(e.times,Array),values:Fl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ql(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ma:t=this.InterpolantFactoryMethodDiscrete;break;case Vl:t=this.InterpolantFactoryMethodLinear;break;case Ol:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return Vl;case this.InterpolantFactoryMethodSmooth:return Ol}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&d1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ol,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Vl;var Ds=class extends qn{constructor(e,t,n){super(e,t,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=ma;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};nc.prototype.ValueTypeName="color";var ic=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};ic.prototype.ValueTypeName="number";var sc=class extends yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ji.slerpFlat(r,0,o,c-a,o,c,l);return r}},Da=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends qn{constructor(e,t,n){super(e,t,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=ma;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};rc.prototype.ValueTypeName="vector";var oc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},O0=new oc,ac=class{constructor(e){this.manager=e!==void 0?e:O0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ua=class extends hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ki=class extends Ua{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hu=new dt,Xd=new V,qd=new V,xu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xd),qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qd),t.updateMatrixWorld(),hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Qi=class extends Ma{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yu=class extends xu{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mi=class extends Ua{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new yu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var lc=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vu="\\[\\]\\.:\\/",p1=new RegExp("["+Vu+"]","g"),Gu="[^"+Vu+"]",m1="[^"+Vu.replace("\\.","")+"]",g1=/((?:WC+[\/:])*)/.source.replace("WC",Gu),x1=/(WCOD+)?/.source.replace("WCOD",m1),y1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),_1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),v1=new RegExp("^"+g1+x1+y1+_1+"$"),b1=["material","materials","bones","map"],_u=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p1,"")}static parseTrackName(e){let t=v1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);b1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=_u;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L2=new Float32Array(1);var Yd=new dt,Na=class{constructor(e,t,n=0,s=1/0){this.ray=new xo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yd),this}intersectObject(e,t=!0,n=[]){return vu(e,this,n,t),n.sort(Zd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)vu(e[s],this,n,t);return n.sort(Zd),n}};function Zd(i,e){return i.distance-e.distance}function vu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)vu(r[o],e,t,!0)}}function Wu(i,e,t,n){let s=M1(n);switch(t){case Du:return i*e;case To:return i*e/s.components*s.byteLength;case Sc:return i*e/s.components*s.byteLength;case Nu:return i*e*2/s.components*s.byteLength;case wc:return i*e*2/s.components*s.byteLength;case Uu:return i*e*3/s.components*s.byteLength;case ii:return i*e*4/s.components*s.byteLength;case Tc:return i*e*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case za:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:case Rc:return Math.max(i,16)*Math.max(e,8)/4;case Ac:case Cc:return Math.max(i,8)*Math.max(e,8)/2;case Ic:case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yc:case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $c:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function M1(i){switch(i){case gi:case Ru:return{byteLength:1,components:1};case Mo:case Iu:case ks:return{byteLength:2,components:1};case bc:case Mc:return{byteLength:2,components:4};case Ns:case vc:case xi:return{byteLength:4,components:1};case Pu:case Lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function lp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function w1(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var T1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A1=`#ifdef USE_ALPHAHASH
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
#endif`,E1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P1=`#ifdef USE_AOMAP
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
#endif`,L1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D1=`#ifdef USE_BATCHING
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
#endif`,U1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O1=`#ifdef USE_IRIDESCENCE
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
#endif`,B1=`#ifdef USE_BUMPMAP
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
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Z1=`#define PI 3.141592653589793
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
} // validated`,J1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$1=`vec3 transformedNormal = objectNormal;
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
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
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
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mg=`PhysicalMaterial material;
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
#endif`,Sg=`struct PhysicalMaterial {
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
}`,wg=`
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`#include <common>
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
}`,Px=`#if DEPTH_PACKING == 3200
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`uniform float scale;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 diffuse;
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
}`,zx=`#define LAMBERT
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
}`,Hx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Gx=`#define MATCAP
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,Yx=`#define PHONG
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
}`,Zx=`#define STANDARD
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
}`,Jx=`#define STANDARD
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
}`,$x=`#define TOON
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
}`,jx=`#define TOON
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
}`,Kx=`uniform float size;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ty=`uniform vec3 color;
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
}`,ny=`uniform float rotation;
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
}`,iy=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:T1,alphahash_pars_fragment:A1,alphamap_fragment:E1,alphamap_pars_fragment:C1,alphatest_fragment:R1,alphatest_pars_fragment:I1,aomap_fragment:P1,aomap_pars_fragment:L1,batching_pars_vertex:D1,batching_vertex:U1,begin_vertex:N1,beginnormal_vertex:k1,bsdfs:F1,iridescence_fragment:O1,bumpmap_pars_fragment:B1,clipping_planes_fragment:z1,clipping_planes_pars_fragment:H1,clipping_planes_pars_vertex:V1,clipping_planes_vertex:G1,color_fragment:W1,color_pars_fragment:X1,color_pars_vertex:q1,color_vertex:Y1,common:Z1,cube_uv_reflection_fragment:J1,defaultnormal_vertex:$1,displacementmap_pars_vertex:j1,displacementmap_vertex:K1,emissivemap_fragment:Q1,emissivemap_pars_fragment:eg,colorspace_fragment:tg,colorspace_pars_fragment:ng,envmap_fragment:ig,envmap_common_pars_fragment:sg,envmap_pars_fragment:rg,envmap_pars_vertex:og,envmap_physical_pars_fragment:xg,envmap_vertex:ag,fog_vertex:lg,fog_pars_vertex:cg,fog_fragment:hg,fog_pars_fragment:ug,gradientmap_pars_fragment:fg,lightmap_pars_fragment:dg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:yg,lights_toon_pars_fragment:_g,lights_phong_fragment:vg,lights_phong_pars_fragment:bg,lights_physical_fragment:Mg,lights_physical_pars_fragment:Sg,lights_fragment_begin:wg,lights_fragment_maps:Tg,lights_fragment_end:Ag,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Ig,map_fragment:Pg,map_pars_fragment:Lg,map_particle_fragment:Dg,map_particle_pars_fragment:Ug,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:kg,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:Bg,morphtarget_pars_vertex:zg,morphtarget_vertex:Hg,normal_fragment_begin:Vg,normal_fragment_maps:Gg,normal_pars_fragment:Wg,normal_pars_vertex:Xg,normal_vertex:qg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:Jg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:jg,opaque_fragment:Kg,packing:Qg,premultiplied_alpha_fragment:ex,project_vertex:tx,dithering_fragment:nx,dithering_pars_fragment:ix,roughnessmap_fragment:sx,roughnessmap_pars_fragment:rx,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:ax,shadowmap_vertex:lx,shadowmask_pars_fragment:cx,skinbase_vertex:hx,skinning_pars_vertex:ux,skinning_vertex:fx,skinnormal_vertex:dx,specularmap_fragment:px,specularmap_pars_fragment:mx,tonemapping_fragment:gx,tonemapping_pars_fragment:xx,transmission_fragment:yx,transmission_pars_fragment:_x,uv_pars_fragment:vx,uv_pars_vertex:bx,uv_vertex:Mx,worldpos_vertex:Sx,background_vert:wx,background_frag:Tx,backgroundCube_vert:Ax,backgroundCube_frag:Ex,cube_vert:Cx,cube_frag:Rx,depth_vert:Ix,depth_frag:Px,distanceRGBA_vert:Lx,distanceRGBA_frag:Dx,equirect_vert:Ux,equirect_frag:Nx,linedashed_vert:kx,linedashed_frag:Fx,meshbasic_vert:Ox,meshbasic_frag:Bx,meshlambert_vert:zx,meshlambert_frag:Hx,meshmatcap_vert:Vx,meshmatcap_frag:Gx,meshnormal_vert:Wx,meshnormal_frag:Xx,meshphong_vert:qx,meshphong_frag:Yx,meshphysical_vert:Zx,meshphysical_frag:Jx,meshtoon_vert:$x,meshtoon_frag:jx,points_vert:Kx,points_frag:Qx,shadow_vert:ey,shadow_frag:ty,sprite_vert:ny,sprite_frag:iy},Ce={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Pi={basic:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:mn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:mn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:mn([Ce.points,Ce.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:mn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:mn([Ce.common,Ce.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:mn([Ce.sprite,Ce.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:mn([Ce.common,Ce.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:mn([Ce.lights,Ce.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Pi.physical={uniforms:mn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var th={r:0,b:0,g:0},Mr=new pi,sy=new dt;function ry(i,e,t,n,s,r,o){let a=new qe(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,M=g(_);M===null?p(a,l):M&&M.isColor&&(p(M,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let M=g(v);M&&(M.isCubeTexture||M.mapping===ka)?(h===void 0&&(h=new _t(new Ps(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:br(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mr.copy(v.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sy.makeRotationFromEuler(Mr)),h.material.toneMapped=ft.getTransfer(M.colorSpace)!==yt,(u!==M||d!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new _t(new nn(2,2),new Tn({name:"BackgroundMaterial",uniforms:br(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ft.getTransfer(M.colorSpace)!==yt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(th,Hu(i)),n.buffers.color.setClear(th.r,th.g,th.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:m,dispose:y}}function oy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,C,I,F,D){let B=!1,k=u(F,I,C);r!==k&&(r=k,c(r.object)),B=f(w,F,I,D),B&&g(w,F,I,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(w,C,I,F),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,C,I){let F=I.wireframe===!0,D=n[w.id];D===void 0&&(D={},n[w.id]=D);let B=D[C.id];B===void 0&&(B={},D[C.id]=B);let k=B[F];return k===void 0&&(k=d(l()),B[F]=k),k}function d(w){let C=[],I=[],F=[];for(let D=0;D<t;D++)C[D]=0,I[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:F,object:w,attributes:{},index:null}}function f(w,C,I,F){let D=r.attributes,B=C.attributes,k=0,j=I.getAttributes();for(let H in j)if(j[H].location>=0){let ce=D[H],xe=B[H];if(xe===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(xe=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(xe=w.instanceColor)),ce===void 0||ce.attribute!==xe||xe&&ce.data!==xe.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function g(w,C,I,F){let D={},B=C.attributes,k=0,j=I.getAttributes();for(let H in j)if(j[H].location>=0){let ce=B[H];ce===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(ce=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(ce=w.instanceColor));let xe={};xe.attribute=ce,ce&&ce.data&&(xe.data=ce.data),D[H]=xe,k++}r.attributes=D,r.attributesNum=k,r.index=F}function x(){let w=r.newAttributes;for(let C=0,I=w.length;C<I;C++)w[C]=0}function m(w){p(w,0)}function p(w,C){let I=r.newAttributes,F=r.enabledAttributes,D=r.attributeDivisors;I[w]=1,F[w]===0&&(i.enableVertexAttribArray(w),F[w]=1),D[w]!==C&&(i.vertexAttribDivisor(w,C),D[w]=C)}function y(){let w=r.newAttributes,C=r.enabledAttributes;for(let I=0,F=C.length;I<F;I++)C[I]!==w[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function _(w,C,I,F,D,B,k){k===!0?i.vertexAttribIPointer(w,C,I,D,B):i.vertexAttribPointer(w,C,I,F,D,B)}function v(w,C,I,F){x();let D=F.attributes,B=I.getAttributes(),k=C.defaultAttributeValues;for(let j in B){let H=B[j];if(H.location>=0){let oe=D[j];if(oe===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(oe=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(oe=w.instanceColor)),oe!==void 0){let ce=oe.normalized,xe=oe.itemSize,ge=e.get(oe);if(ge===void 0)continue;let Re=ge.buffer,q=ge.type,$=ge.bytesPerElement,U=q===i.INT||q===i.UNSIGNED_INT||oe.gpuType===vc;if(oe.isInterleavedBufferAttribute){let G=oe.data,he=G.stride,_e=oe.offset;if(G.isInstancedInterleavedBuffer){for(let fe=0;fe<H.locationSize;fe++)p(H.location+fe,G.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let fe=0;fe<H.locationSize;fe++)m(H.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let fe=0;fe<H.locationSize;fe++)_(H.location+fe,xe/H.locationSize,q,ce,he*$,(_e+xe/H.locationSize*fe)*$,U)}else{if(oe.isInstancedBufferAttribute){for(let G=0;G<H.locationSize;G++)p(H.location+G,oe.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let G=0;G<H.locationSize;G++)m(H.location+G);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let G=0;G<H.locationSize;G++)_(H.location+G,xe/H.locationSize,q,ce,xe*$,xe/H.locationSize*G*$,U)}}else if(k!==void 0){let ce=k[j];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(H.location,ce);break;case 3:i.vertexAttrib3fv(H.location,ce);break;case 4:i.vertexAttrib4fv(H.location,ce);break;default:i.vertexAttrib1fv(H.location,ce)}}}}y()}function M(){E();for(let w in n){let C=n[w];for(let I in C){let F=C[I];for(let D in F)h(F[D].object),delete F[D];delete C[I]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let C=n[w.id];for(let I in C){let F=C[I];for(let D in F)h(F[D].object),delete F[D];delete C[I]}delete n[w.id]}function A(w){for(let C in n){let I=n[C];if(I[w.id]===void 0)continue;let F=I[w.id];for(let D in F)h(F[D].object),delete F[D];delete I[w.id]}}function E(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function ay(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ly(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==ii&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let E=A===ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==gi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==xi&&!E)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:M,maxSamples:S}}function cy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Un,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,_=y*4,v=p.clippingState||null;l.value=v,v=h(g,d,_,f);for(let M=0;M!==_;++M)v[M]=t[M];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function hy(i){let e=new WeakMap;function t(o,a){return a===xc?o.mapping=_r:a===yc&&(o.mapping=vr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===xc||a===yc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Zl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Eo=4,B0=[.125,.215,.35,.446,.526,.582],Tr=20,Xu=new Qi,z0=new qe,qu=null,Yu=0,Zu=0,Ju=!1,wr=(1+Math.sqrt(5))/2,Ao=1/wr,H0=[new V(-wr,Ao,0),new V(wr,Ao,0),new V(-Ao,0,wr),new V(Ao,0,wr),new V(0,wr,-Ao),new V(0,wr,Ao),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],uy=new V,sh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=uy}=r;qu=this._renderer.getRenderTarget(),Yu=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qu,Yu,Zu),this._renderer.xr.enabled=Ju,e.scissorTest=!1,nh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qu=this._renderer.getRenderTarget(),Yu=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:ks,format:ii,colorSpace:pr,depthBuffer:!1},s=V0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=V0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fy(r)),this._blurMaterial=dy(r,e,t)}return s}_compileMaterial(e){let t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,Xu)}_sceneToCubeUV(e,t,n,s,r){let l=new tn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(z0),u.toneMapping=ts,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new It({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new _t(new Ps,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(z0),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let M=this._cubeSize;nh(s,v*M,_>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===_r||e.mapping===vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=G0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;nh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Xu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=H0[(s-r-1)%H0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _t(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Tr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Tr;m>Tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Tr}`);let p=[],y=0;for(let A=0;A<Tr;++A){let E=A/x,b=Math.exp(-E*E/2);p.push(b),A===0?y+=b:A<m&&(y+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let v=this._sizeLods[s],M=3*v*(s>_-Eo?s-_+Eo:0),S=4*(this._cubeSize-v);nh(t,M,S,3*v,2*v),l.setRenderTarget(t),l.render(u,Xu)}};function fy(i){let e=[],t=[],n=[],s=i,r=i-Eo+1+B0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Eo?l=B0[o-i+Eo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),_=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let S=0;S<f;S++){let A=S%3*2/3-1,E=S>2?0:-1,b=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];y.set(b,x*g*S),_.set(d,m*g*S);let w=[S,S,S,S,S,S];v.set(w,p*g*S)}let M=new wt;M.setAttribute("position",new Jt(y,x)),M.setAttribute("uv",new Jt(_,m)),M.setAttribute("faceIndex",new Jt(v,p)),e.push(M),s>Eo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function V0(i,e,t){let n=new ti(i,e,t);return n.texture.mapping=ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function dy(i,e,t){let n=new Float32Array(Tr),s=new V(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:of(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function G0(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:of(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function W0(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function of(){return`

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
	`}function py(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===xc||l===yc,h=l===_r||l===vr;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new sh(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new sh(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function my(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gy(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let M=y[_+0],S=y[_+1],A=y[_+2];d.push(M,S,S,A,A,M)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let M=_+0,S=_+1,A=_+2;d.push(M,S,S,A,A,M)}}else return;let m=new(zu(d)?ba:va)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function xy(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _y(i,e,t){let n=new WeakMap,s=new St;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*M*4*u),A=new _a(S,v,M,u);A.type=xi,A.needsUpdate=!0;let E=_*4;for(let w=0;w<u;w++){let C=m[w],I=p[w],F=y[w],D=v*M*4*w;for(let B=0;B<C.count;B++){let k=B*E;f===!0&&(s.fromBufferAttribute(C,B),S[D+k+0]=s.x,S[D+k+1]=s.y,S[D+k+2]=s.z,S[D+k+3]=0),g===!0&&(s.fromBufferAttribute(I,B),S[D+k+4]=s.x,S[D+k+5]=s.y,S[D+k+6]=s.z,S[D+k+7]=0),x===!0&&(s.fromBufferAttribute(F,B),S[D+k+8]=s.x,S[D+k+9]=s.y,S[D+k+10]=s.z,S[D+k+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new lt(v,M)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function vy(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var cp=new wn,X0=new Ea(1,1),hp=new _a,up=new ql,fp=new Sa,q0=[],Y0=[],Z0=new Float32Array(16),J0=new Float32Array(9),$0=new Float32Array(4);function Io(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=q0[s];if(r===void 0&&(r=new Float32Array(s),q0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rh(i,e){let t=Y0[e];t===void 0&&(t=new Int32Array(e),Y0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function by(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Ty(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;$0.set(n),i.uniformMatrix2fv(this.addr,!1,$0),jt(t,n)}}function Ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;J0.set(n),i.uniformMatrix3fv(this.addr,!1,J0),jt(t,n)}}function Ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;Z0.set(n),i.uniformMatrix4fv(this.addr,!1,Z0),jt(t,n)}}function Cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Ly(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(X0.compareFunction=Fu,r=X0):r=cp,t.setTexture2D(e||r,s)}function Fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||up,s)}function Oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||fp,s)}function By(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hp,s)}function zy(i){switch(i){case 5126:return by;case 35664:return My;case 35665:return Sy;case 35666:return wy;case 35674:return Ty;case 35675:return Ay;case 35676:return Ey;case 5124:case 35670:return Cy;case 35667:case 35671:return Ry;case 35668:case 35672:return Iy;case 35669:case 35673:return Py;case 5125:return Ly;case 36294:return Dy;case 36295:return Uy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return By}}function Hy(i,e){i.uniform1fv(this.addr,e)}function Vy(i,e){let t=Io(e,this.size,2);i.uniform2fv(this.addr,t)}function Gy(i,e){let t=Io(e,this.size,3);i.uniform3fv(this.addr,t)}function Wy(i,e){let t=Io(e,this.size,4);i.uniform4fv(this.addr,t)}function Xy(i,e){let t=Io(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qy(i,e){let t=Io(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yy(i,e){let t=Io(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zy(i,e){i.uniform1iv(this.addr,e)}function Jy(i,e){i.uniform2iv(this.addr,e)}function $y(i,e){i.uniform3iv(this.addr,e)}function jy(i,e){i.uniform4iv(this.addr,e)}function Ky(i,e){i.uniform1uiv(this.addr,e)}function Qy(i,e){i.uniform2uiv(this.addr,e)}function e_(i,e){i.uniform3uiv(this.addr,e)}function t_(i,e){i.uniform4uiv(this.addr,e)}function n_(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cp,r[o])}function i_(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||up,r[o])}function s_(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fp,r[o])}function r_(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hp,r[o])}function o_(i){switch(i){case 5126:return Hy;case 35664:return Vy;case 35665:return Gy;case 35666:return Wy;case 35674:return Xy;case 35675:return qy;case 35676:return Yy;case 5124:case 35670:return Zy;case 35667:case 35671:return Jy;case 35668:case 35672:return $y;case 35669:case 35673:return jy;case 5125:return Ky;case 36294:return Qy;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}var ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zy(t.type)}},Ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},Qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},$u=/(\w+)(\])?(\[|\.)?/g;function j0(i,e){i.seq.push(e),i.map[e.id]=e}function a_(i,e,t){let n=i.name,s=n.length;for($u.lastIndex=0;;){let r=$u.exec(n),o=$u.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){j0(t,c===void 0?new ju(a,i,e):new Ku(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Qu(a),j0(t,u)),t=u}}}var Co=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);a_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function K0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var l_=37297,c_=0;function h_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Q0=new nt;function u_(i){ft._getMatrix(Q0,ft.workingColorSpace,i);let e=`mat3( ${Q0.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case ga:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ep(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+h_(i.getShaderSource(e),a)}else return r}function f_(i,e){let t=u_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function d_(i,e){let t;switch(e){case x0:t="Linear";break;case y0:t="Reinhard";break;case _0:t="Cineon";break;case v0:t="ACESFilmic";break;case M0:t="AgX";break;case S0:t="Neutral";break;case b0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ih=new V;function p_(){ft.getLuminanceCoefficients(ih);let i=ih.x.toFixed(4),e=ih.y.toFixed(4),t=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function g_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ga(i){return i!==""}function tp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function np(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ef(i){return i.replace(y_,v_)}var __=new Map;function v_(i,e){let t=ot[e];if(t===void 0){let n=__.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ef(t)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(i){return i.replace(b_,M_)}function M_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function S_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function w_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _r:case vr:e="ENVMAP_TYPE_CUBE";break;case ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function T_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===vr&&(e="ENVMAP_MODE_REFRACTION"),e}function A_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Au:e="ENVMAP_BLENDING_MULTIPLY";break;case m0:e="ENVMAP_BLENDING_MIX";break;case g0:e="ENVMAP_BLENDING_ADD";break}return e}function E_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function C_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=S_(t),c=w_(t),h=T_(t),u=A_(t),d=E_(t),f=m_(t),g=g_(r),x=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ga).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ga).join(`
`),p.length>0&&(p+=`
`)):(m=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),p=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?ot.tonemapping_pars_fragment:"",t.toneMapping!==ts?d_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),p_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),o=ef(o),o=tp(o,t),o=np(o,t),a=ef(a),a=tp(a,t),a=np(a,t),o=ip(o),a=ip(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+o,v=y+p+a,M=K0(s,s.VERTEX_SHADER,_),S=K0(s,s.FRAGMENT_SHADER,v);s.attachShader(x,M),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(S)||"",B=I.trim(),k=F.trim(),j=D.trim(),H=!0,oe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,S);else{let ce=ep(s,M,"vertex"),xe=ep(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+ce+`
`+xe)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||j==="")&&(oe=!1);oe&&(C.diagnostics={runnable:H,programLog:B,vertexShader:{log:k,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(M),s.deleteShader(S),E=new Co(s,x),b=x_(s,x)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,l_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var R_=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nf(e),t.set(e,n)),n}},nf=class{constructor(e){this.id=R_++,this.code=e,this.usedTimes=0}};function I_(i,e,t,n,s,r,o){let a=new yo,l=new tf,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,w,C,I,F){let D=I.fog,B=F.geometry,k=b.isMeshStandardMaterial?I.environment:null,j=(b.isMeshStandardMaterial?t:e).get(b.envMap||k),H=j&&j.mapping===ka?j.image.height:null,oe=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ce=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,xe=ce!==void 0?ce.length:0,ge=0;B.morphAttributes.position!==void 0&&(ge=1),B.morphAttributes.normal!==void 0&&(ge=2),B.morphAttributes.color!==void 0&&(ge=3);let Re,q,$,U;if(oe){let gt=Pi[oe];Re=gt.vertexShader,q=gt.fragmentShader}else Re=b.vertexShader,q=b.fragmentShader,l.update(b),$=l.getVertexShaderID(b),U=l.getFragmentShaderID(b);let G=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),_e=F.isInstancedMesh===!0,fe=F.isBatchedMesh===!0,Ie=!!b.map,ae=!!b.matcap,P=!!j,Z=!!b.aoMap,z=!!b.lightMap,K=!!b.bumpMap,re=!!b.normalMap,Te=!!b.displacementMap,de=!!b.emissiveMap,Ne=!!b.metalnessMap,ct=!!b.roughnessMap,mt=b.anisotropy>0,L=b.clearcoat>0,T=b.dispersion>0,J=b.iridescence>0,le=b.sheen>0,pe=b.transmission>0,se=mt&&!!b.anisotropyMap,we=L&&!!b.clearcoatMap,be=L&&!!b.clearcoatNormalMap,He=L&&!!b.clearcoatRoughnessMap,Ve=J&&!!b.iridescenceMap,Me=J&&!!b.iridescenceThicknessMap,De=le&&!!b.sheenColorMap,$e=le&&!!b.sheenRoughnessMap,Ge=!!b.specularMap,Pe=!!b.specularColorMap,st=!!b.specularIntensityMap,O=pe&&!!b.transmissionMap,Se=pe&&!!b.thicknessMap,Ae=!!b.gradientMap,Fe=!!b.alphaMap,ye=b.alphaTest>0,ue=!!b.alphaHash,ze=!!b.extensions,it=ts;b.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(it=i.toneMapping);let Rt={shaderID:oe,shaderType:b.type,shaderName:b.name,vertexShader:Re,fragmentShader:q,defines:b.defines,customVertexShaderID:$,customFragmentShaderID:U,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:fe,batchingColor:fe&&F._colorsTexture!==null,instancing:_e,instancingColor:_e&&F.instanceColor!==null,instancingMorph:_e&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:pr,alphaToCoverage:!!b.alphaToCoverage,map:Ie,matcap:ae,envMap:P,envMapMode:P&&j.mapping,envMapCubeUVHeight:H,aoMap:Z,lightMap:z,bumpMap:K,normalMap:re,displacementMap:d&&Te,emissiveMap:de,normalMapObjectSpace:re&&b.normalMapType===E0,normalMapTangentSpace:re&&b.normalMapType===ku,metalnessMap:Ne,roughnessMap:ct,anisotropy:mt,anisotropyMap:se,clearcoat:L,clearcoatMap:we,clearcoatNormalMap:be,clearcoatRoughnessMap:He,dispersion:T,iridescence:J,iridescenceMap:Ve,iridescenceThicknessMap:Me,sheen:le,sheenColorMap:De,sheenRoughnessMap:$e,specularMap:Ge,specularColorMap:Pe,specularIntensityMap:st,transmission:pe,transmissionMap:O,thicknessMap:Se,gradientMap:Ae,opaque:b.transparent===!1&&b.blending===fr&&b.alphaToCoverage===!1,alphaMap:Fe,alphaTest:ye,alphaHash:ue,combine:b.combine,mapUv:Ie&&x(b.map.channel),aoMapUv:Z&&x(b.aoMap.channel),lightMapUv:z&&x(b.lightMap.channel),bumpMapUv:K&&x(b.bumpMap.channel),normalMapUv:re&&x(b.normalMap.channel),displacementMapUv:Te&&x(b.displacementMap.channel),emissiveMapUv:de&&x(b.emissiveMap.channel),metalnessMapUv:Ne&&x(b.metalnessMap.channel),roughnessMapUv:ct&&x(b.roughnessMap.channel),anisotropyMapUv:se&&x(b.anisotropyMap.channel),clearcoatMapUv:we&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:be&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:De&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:$e&&x(b.sheenRoughnessMap.channel),specularMapUv:Ge&&x(b.specularMap.channel),specularColorMapUv:Pe&&x(b.specularColorMap.channel),specularIntensityMapUv:st&&x(b.specularIntensityMap.channel),transmissionMapUv:O&&x(b.transmissionMap.channel),thicknessMapUv:Se&&x(b.thicknessMap.channel),alphaMapUv:Fe&&x(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(re||mt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(Ie||Fe),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:F.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:ge,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ie&&b.map.isVideoTexture===!0&&ft.getTransfer(b.map.colorSpace)===yt,decodeVideoTextureEmissive:de&&b.emissiveMap.isVideoTexture===!0&&ft.getTransfer(b.emissiveMap.colorSpace)===yt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ht,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ze&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&b.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)w.push(C),w.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(y(w,b),_(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function y(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function _(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let w=g[b.type],C;if(w){let I=Pi[w];C=eh.clone(I.uniforms)}else C=b.uniforms;return C}function M(b,w){let C;for(let I=0,F=h.length;I<F;I++){let D=h[I];if(D.cacheKey===w){C=D,++C.usedTimes;break}}return C===void 0&&(C=new C_(i,w,b,r),h.push(C)),C}function S(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:E}}function P_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function L_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function rp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function op(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||L_),n.length>1&&n.sort(d||rp),s.length>1&&s.sort(d||rp)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function D_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new op,i.set(n,[o])):s>=r.length?(o=new op,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function U_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new qe};break;case"SpotLight":t={position:new V,direction:new V,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function N_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var k_=0;function F_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function O_(i){let e=new U_,t=N_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new dt,o=new dt;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,_=0,v=0,M=0,S=0,A=0;c.sort(F_);for(let b=0,w=c.length;b<w;b++){let C=c[b],I=C.color,F=C.intensity,D=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*F,u+=I.g*F,d+=I.b*F;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],F);A++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,H=t.get(C);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=k,f++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(I).multiplyScalar(F),k.distance=D,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[x]=k;let j=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,j.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[x]=j.matrix,C.castShadow){let H=t.get(C);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=B,v++}x++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(I).multiplyScalar(F),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let j=C.shadow,H=t.get(C);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=k,g++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(F),k.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==_||E.numSpotShadows!==v||E.numSpotMaps!==M||E.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,E.directionalLength=f,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=_,E.numSpotShadows=v,E.numSpotMaps=M,E.numLightProbes=A,n.version=k_++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function ap(i){let e=new O_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function B_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ap(i),e.set(s,[a])):r>=o.length?(a=new ap(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`;function V_(i,e,t){let n=new vo,s=new lt,r=new lt,o=new St,a=new jl({depthPacking:A0}),l=new Kl,c={},h=t.maxTextureSize,u={[Yi]:un,[un]:Yi,[Ht]:Ht},d=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:z_,fragmentShader:H_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _t(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mu;let p=this.type;this.render=function(S,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(es),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=p!==Ii&&this.type===Ii,D=p===Ii&&this.type!==Ii;for(let B=0,k=S.length;B<k;B++){let j=S[B],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let oe=H.getFrameExtents();if(s.multiply(oe),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,H.mapSize.y=r.y)),H.map===null||F===!0||D===!0){let xe=this.type!==Ii?{minFilter:Nn,magFilter:Nn}:{};H.map!==null&&H.map.dispose(),H.map=new ti(s.x,s.y,xe),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ce=H.getViewportCount();for(let xe=0;xe<ce;xe++){let ge=H.getViewport(xe);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),I.viewport(o),H.updateMatrices(j,xe),n=H.getFrustum(),v(A,E,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===Ii&&y(H,E),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,w,C)};function y(S,A){let E=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ti(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,E,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,E,f,x,null)}function _(S,A,E,b){let w=null,C=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)w=C;else if(w=E.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=w.uuid,F=A.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let B=D[F];B===void 0&&(B=w.clone(),D[F]=B,A.addEventListener("dispose",M)),w=B}if(w.visible=A.visible,w.wireframe=A.wireframe,b===Ii?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:u[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=i.properties.get(w);I.light=E}return w}function v(S,A,E,b,w){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Ii)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let F=e.update(S),D=S.material;if(Array.isArray(D)){let B=F.groups;for(let k=0,j=B.length;k<j;k++){let H=B[k],oe=D[H.materialIndex];if(oe&&oe.visible){let ce=_(S,oe,b,w);S.onBeforeShadow(i,S,A,E,F,ce,H),i.renderBufferDirect(E,null,F,ce,S,H),S.onAfterShadow(i,S,A,E,F,ce,H)}}}else if(D.visible){let B=_(S,D,b,w);S.onBeforeShadow(i,S,A,E,F,B,null),i.renderBufferDirect(E,null,F,B,S,null),S.onAfterShadow(i,S,A,E,F,B,null)}}let I=S.children;for(let F=0,D=I.length;F<D;F++)v(I[F],A,E,b,w)}function M(S){S.target.removeEventListener("dispose",M);for(let E in c){let b=c[E],w=S.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var G_={[hc]:uc,[fc]:mc,[dc]:gc,[dr]:pc,[uc]:hc,[mc]:fc,[gc]:dc,[pc]:dr};function W_(i,e){function t(){let O=!1,Se=new St,Ae=null,Fe=new St(0,0,0,0);return{setMask:function(ye){Ae!==ye&&!O&&(i.colorMask(ye,ye,ye,ye),Ae=ye)},setLocked:function(ye){O=ye},setClear:function(ye,ue,ze,it,Rt){Rt===!0&&(ye*=it,ue*=it,ze*=it),Se.set(ye,ue,ze,it),Fe.equals(Se)===!1&&(i.clearColor(ye,ue,ze,it),Fe.copy(Se))},reset:function(){O=!1,Ae=null,Fe.set(-1,0,0,0)}}}function n(){let O=!1,Se=!1,Ae=null,Fe=null,ye=null;return{setReversed:function(ue){if(Se!==ue){let ze=e.get("EXT_clip_control");ue?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Se=ue;let it=ye;ye=null,this.setClear(it)}},getReversed:function(){return Se},setTest:function(ue){ue?G(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(ue){Ae!==ue&&!O&&(i.depthMask(ue),Ae=ue)},setFunc:function(ue){if(Se&&(ue=G_[ue]),Fe!==ue){switch(ue){case hc:i.depthFunc(i.NEVER);break;case uc:i.depthFunc(i.ALWAYS);break;case fc:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case dc:i.depthFunc(i.EQUAL);break;case pc:i.depthFunc(i.GEQUAL);break;case mc:i.depthFunc(i.GREATER);break;case gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=ue}},setLocked:function(ue){O=ue},setClear:function(ue){ye!==ue&&(Se&&(ue=1-ue),i.clearDepth(ue),ye=ue)},reset:function(){O=!1,Ae=null,Fe=null,ye=null,Se=!1}}}function s(){let O=!1,Se=null,Ae=null,Fe=null,ye=null,ue=null,ze=null,it=null,Rt=null;return{setTest:function(gt){O||(gt?G(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(gt){Se!==gt&&!O&&(i.stencilMask(gt),Se=gt)},setFunc:function(gt,Fi,Ai){(Ae!==gt||Fe!==Fi||ye!==Ai)&&(i.stencilFunc(gt,Fi,Ai),Ae=gt,Fe=Fi,ye=Ai)},setOp:function(gt,Fi,Ai){(ue!==gt||ze!==Fi||it!==Ai)&&(i.stencilOp(gt,Fi,Ai),ue=gt,ze=Fi,it=Ai)},setLocked:function(gt){O=gt},setClear:function(gt){Rt!==gt&&(i.clearStencil(gt),Rt=gt)},reset:function(){O=!1,Se=null,Ae=null,Fe=null,ye=null,ue=null,ze=null,it=null,Rt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,M=null,S=null,A=new qe(0,0,0),E=0,b=!1,w=null,C=null,I=null,F=null,D=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=j>=2);let oe=null,ce={},xe=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),Re=new St().fromArray(xe),q=new St().fromArray(ge);function $(O,Se,Ae,Fe){let ye=new Uint8Array(4),ue=i.createTexture();i.bindTexture(O,ue),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<Ae;ze++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(Se+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return ue}let U={};U[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(dr),K(!1),re(bu),G(i.CULL_FACE),Z(es);function G(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function he(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function _e(O,Se){return u[O]!==Se?(i.bindFramebuffer(O,Se),u[O]=Se,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Se),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function fe(O,Se){let Ae=f,Fe=!1;if(O){Ae=d.get(Se),Ae===void 0&&(Ae=[],d.set(Se,Ae));let ye=O.textures;if(Ae.length!==ye.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,ze=ye.length;ue<ze;ue++)Ae[ue]=i.COLOR_ATTACHMENT0+ue;Ae.length=ye.length,Fe=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Ae)}function Ie(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let ae={[Is]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[Qd]:i.FUNC_REVERSE_SUBTRACT};ae[e0]=i.MIN,ae[t0]=i.MAX;let P={[n0]:i.ZERO,[i0]:i.ONE,[s0]:i.SRC_COLOR,[Bl]:i.SRC_ALPHA,[h0]:i.SRC_ALPHA_SATURATE,[l0]:i.DST_COLOR,[o0]:i.DST_ALPHA,[r0]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[c0]:i.ONE_MINUS_DST_COLOR,[a0]:i.ONE_MINUS_DST_ALPHA,[u0]:i.CONSTANT_COLOR,[f0]:i.ONE_MINUS_CONSTANT_COLOR,[d0]:i.CONSTANT_ALPHA,[p0]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(O,Se,Ae,Fe,ye,ue,ze,it,Rt,gt){if(O===es){x===!0&&(he(i.BLEND),x=!1);return}if(x===!1&&(G(i.BLEND),x=!0),O!==jd){if(O!==m||gt!==b){if((p!==Is||v!==Is)&&(i.blendEquation(i.FUNC_ADD),p=Is,v=Is),gt)switch(O){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Su:i.blendFunc(i.ONE,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Su:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,_=null,M=null,S=null,A.set(0,0,0),E=0,m=O,b=gt}return}ye=ye||Se,ue=ue||Ae,ze=ze||Fe,(Se!==p||ye!==v)&&(i.blendEquationSeparate(ae[Se],ae[ye]),p=Se,v=ye),(Ae!==y||Fe!==_||ue!==M||ze!==S)&&(i.blendFuncSeparate(P[Ae],P[Fe],P[ue],P[ze]),y=Ae,_=Fe,M=ue,S=ze),(it.equals(A)===!1||Rt!==E)&&(i.blendColor(it.r,it.g,it.b,Rt),A.copy(it),E=Rt),m=O,b=!1}function z(O,Se){O.side===Ht?he(i.CULL_FACE):G(i.CULL_FACE);let Ae=O.side===un;Se&&(Ae=!Ae),K(Ae),O.blending===fr&&O.transparent===!1?Z(es):Z(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Fe=O.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),de(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(O){w!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),w=O)}function re(O){O!==Jd?(G(i.CULL_FACE),O!==C&&(O===bu?i.cullFace(i.BACK):O===$d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),C=O}function Te(O){O!==I&&(k&&i.lineWidth(O),I=O)}function de(O,Se,Ae){O?(G(i.POLYGON_OFFSET_FILL),(F!==Se||D!==Ae)&&(i.polygonOffset(Se,Ae),F=Se,D=Ae)):he(i.POLYGON_OFFSET_FILL)}function Ne(O){O?G(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function ct(O){O===void 0&&(O=i.TEXTURE0+B-1),oe!==O&&(i.activeTexture(O),oe=O)}function mt(O,Se,Ae){Ae===void 0&&(oe===null?Ae=i.TEXTURE0+B-1:Ae=oe);let Fe=ce[Ae];Fe===void 0&&(Fe={type:void 0,texture:void 0},ce[Ae]=Fe),(Fe.type!==O||Fe.texture!==Se)&&(oe!==Ae&&(i.activeTexture(Ae),oe=Ae),i.bindTexture(O,Se||U[O]),Fe.type=O,Fe.texture=Se)}function L(){let O=ce[oe];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function He(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function De(O){Re.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Re.copy(O))}function $e(O){q.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),q.copy(O))}function Ge(O,Se){let Ae=c.get(Se);Ae===void 0&&(Ae=new WeakMap,c.set(Se,Ae));let Fe=Ae.get(O);Fe===void 0&&(Fe=i.getUniformBlockIndex(Se,O.name),Ae.set(O,Fe))}function Pe(O,Se){let Fe=c.get(Se).get(O);l.get(Se)!==Fe&&(i.uniformBlockBinding(Se,Fe,O.__bindingPointIndex),l.set(Se,Fe))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},oe=null,ce={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,M=null,S=null,A=new qe(0,0,0),E=0,b=!1,w=null,C=null,I=null,F=null,D=null,Re.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:he,bindFramebuffer:_e,drawBuffers:fe,useProgram:Ie,setBlending:Z,setMaterial:z,setFlipSided:K,setCullFace:re,setLineWidth:Te,setPolygonOffset:de,setScissorTest:Ne,activeTexture:ct,bindTexture:mt,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:J,texImage2D:Ve,texImage3D:Me,updateUBOMapping:Ge,uniformBlockBinding:Pe,texStorage2D:be,texStorage3D:He,texSubImage2D:le,texSubImage3D:pe,compressedTexSubImage2D:se,compressedTexSubImage3D:we,scissor:De,viewport:$e,reset:st}}function X_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return f?new OffscreenCanvas(L,T):ya("canvas")}function x(L,T,J){let le=1,pe=mt(L);if((pe.width>J||pe.height>J)&&(le=J/Math.max(pe.width,pe.height)),le<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let se=Math.floor(le*pe.width),we=Math.floor(le*pe.height);u===void 0&&(u=g(se,we));let be=T?g(se,we):u;return be.width=se,be.height=we,be.getContext("2d").drawImage(L,0,0,se,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+se+"x"+we+")."),be}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,T,J,le,pe=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let se=T;if(T===i.RED&&(J===i.FLOAT&&(se=i.R32F),J===i.HALF_FLOAT&&(se=i.R16F),J===i.UNSIGNED_BYTE&&(se=i.R8)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.R8UI),J===i.UNSIGNED_SHORT&&(se=i.R16UI),J===i.UNSIGNED_INT&&(se=i.R32UI),J===i.BYTE&&(se=i.R8I),J===i.SHORT&&(se=i.R16I),J===i.INT&&(se=i.R32I)),T===i.RG&&(J===i.FLOAT&&(se=i.RG32F),J===i.HALF_FLOAT&&(se=i.RG16F),J===i.UNSIGNED_BYTE&&(se=i.RG8)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.RG8UI),J===i.UNSIGNED_SHORT&&(se=i.RG16UI),J===i.UNSIGNED_INT&&(se=i.RG32UI),J===i.BYTE&&(se=i.RG8I),J===i.SHORT&&(se=i.RG16I),J===i.INT&&(se=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.RGB8UI),J===i.UNSIGNED_SHORT&&(se=i.RGB16UI),J===i.UNSIGNED_INT&&(se=i.RGB32UI),J===i.BYTE&&(se=i.RGB8I),J===i.SHORT&&(se=i.RGB16I),J===i.INT&&(se=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),J===i.UNSIGNED_INT&&(se=i.RGBA32UI),J===i.BYTE&&(se=i.RGBA8I),J===i.SHORT&&(se=i.RGBA16I),J===i.INT&&(se=i.RGBA32I)),T===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),T===i.RGBA){let we=pe?ga:ft.getTransfer(le);J===i.FLOAT&&(se=i.RGBA32F),J===i.HALF_FLOAT&&(se=i.RGBA16F),J===i.UNSIGNED_BYTE&&(se=we===yt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(L,T){let J;return L?T===null||T===Ns||T===So?J=i.DEPTH24_STENCIL8:T===xi?J=i.DEPTH32F_STENCIL8:T===Mo&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ns||T===So?J=i.DEPTH_COMPONENT24:T===xi?J=i.DEPTH_COMPONENT32F:T===Mo&&(J=i.DEPTH_COMPONENT16),J}function M(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Nn&&L.minFilter!==cn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function S(L){let T=L.target;T.removeEventListener("dispose",S),E(T),T.isVideoTexture&&h.delete(T)}function A(L){let T=L.target;T.removeEventListener("dispose",A),w(T)}function E(L){let T=n.get(L);if(T.__webglInit===void 0)return;let J=L.source,le=d.get(J);if(le){let pe=le[T.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&b(L),Object.keys(le).length===0&&d.delete(J)}n.remove(L)}function b(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let J=L.source,le=d.get(J);delete le[T.__cacheKey],o.memory.textures--}function w(L){let T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let pe=0;pe<T.__webglFramebuffer[le].length;pe++)i.deleteFramebuffer(T.__webglFramebuffer[le][pe]);else i.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)i.deleteFramebuffer(T.__webglFramebuffer[le]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let J=L.textures;for(let le=0,pe=J.length;le<pe;le++){let se=n.get(J[le]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(J[le])}n.remove(L)}let C=0;function I(){C=0}function F(){let L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function D(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function B(L,T){let J=n.get(L);if(L.isVideoTexture&&Ne(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){let le=L.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(J,L,T);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function k(L,T){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){U(J,L,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function j(L,T){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){U(J,L,T);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function H(L,T){let J=n.get(L);if(L.version>0&&J.__version!==L.version){G(J,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}let oe={[Ei]:i.REPEAT,[Rs]:i.CLAMP_TO_EDGE,[Hl]:i.MIRRORED_REPEAT},ce={[Nn]:i.NEAREST,[w0]:i.NEAREST_MIPMAP_NEAREST,[Fa]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[_c]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},xe={[C0]:i.NEVER,[U0]:i.ALWAYS,[R0]:i.LESS,[Fu]:i.LEQUAL,[I0]:i.EQUAL,[D0]:i.GEQUAL,[P0]:i.GREATER,[L0]:i.NOTEQUAL};function ge(L,T){if(T.type===xi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===cn||T.magFilter===_c||T.magFilter===Fa||T.magFilter===ni||T.minFilter===cn||T.minFilter===_c||T.minFilter===Fa||T.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,oe[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,oe[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,oe[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ce[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ce[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Nn||T.minFilter!==Fa&&T.minFilter!==ni||T.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Re(L,T){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",S));let le=T.source,pe=d.get(le);pe===void 0&&(pe={},d.set(le,pe));let se=D(T);if(se!==L.__cacheKey){pe[se]===void 0&&(pe[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),pe[se].usedTimes++;let we=pe[L.__cacheKey];we!==void 0&&(pe[L.__cacheKey].usedTimes--,we.usedTimes===0&&b(T)),L.__cacheKey=se,L.__webglTexture=pe[se].texture}return J}function q(L,T,J){return Math.floor(Math.floor(L/J)/T)}function $(L,T,J,le){let se=L.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,J,le,T.data);else{se.sort((Me,De)=>Me.start-De.start);let we=0;for(let Me=1;Me<se.length;Me++){let De=se[we],$e=se[Me],Ge=De.start+De.count,Pe=q($e.start,T.width,4),st=q(De.start,T.width,4);$e.start<=Ge+1&&Pe===st&&q($e.start+$e.count-1,T.width,4)===Pe?De.count=Math.max(De.count,$e.start+$e.count-De.start):(++we,se[we]=$e)}se.length=we+1;let be=i.getParameter(i.UNPACK_ROW_LENGTH),He=i.getParameter(i.UNPACK_SKIP_PIXELS),Ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Me=0,De=se.length;Me<De;Me++){let $e=se[Me],Ge=Math.floor($e.start/4),Pe=Math.ceil($e.count/4),st=Ge%T.width,O=Math.floor(Ge/T.width),Se=Pe,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,st),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,st,O,Se,Ae,J,le,T.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,be),i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ve)}}function U(L,T,J){let le=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=i.TEXTURE_3D);let pe=Re(L,T),se=T.source;t.bindTexture(le,L.__webglTexture,i.TEXTURE0+J);let we=n.get(se);if(se.version!==we.__version||pe===!0){t.activeTexture(i.TEXTURE0+J);let be=ft.getPrimaries(ft.workingColorSpace),He=T.colorSpace===ns?null:ft.getPrimaries(T.colorSpace),Ve=T.colorSpace===ns||be===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let Me=x(T.image,!1,s.maxTextureSize);Me=ct(T,Me);let De=r.convert(T.format,T.colorSpace),$e=r.convert(T.type),Ge=_(T.internalFormat,De,$e,T.colorSpace,T.isVideoTexture);ge(le,T);let Pe,st=T.mipmaps,O=T.isVideoTexture!==!0,Se=we.__version===void 0||pe===!0,Ae=se.dataReady,Fe=M(T,Me);if(T.isDepthTexture)Ge=v(T.format===wo,T.type),Se&&(O?t.texStorage2D(i.TEXTURE_2D,1,Ge,Me.width,Me.height):t.texImage2D(i.TEXTURE_2D,0,Ge,Me.width,Me.height,0,De,$e,null));else if(T.isDataTexture)if(st.length>0){O&&Se&&t.texStorage2D(i.TEXTURE_2D,Fe,Ge,st[0].width,st[0].height);for(let ye=0,ue=st.length;ye<ue;ye++)Pe=st[ye],O?Ae&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Pe.width,Pe.height,De,$e,Pe.data):t.texImage2D(i.TEXTURE_2D,ye,Ge,Pe.width,Pe.height,0,De,$e,Pe.data);T.generateMipmaps=!1}else O?(Se&&t.texStorage2D(i.TEXTURE_2D,Fe,Ge,Me.width,Me.height),Ae&&$(T,Me,De,$e)):t.texImage2D(i.TEXTURE_2D,0,Ge,Me.width,Me.height,0,De,$e,Me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Ge,st[0].width,st[0].height,Me.depth);for(let ye=0,ue=st.length;ye<ue;ye++)if(Pe=st[ye],T.format!==ii)if(De!==null)if(O){if(Ae)if(T.layerUpdates.size>0){let ze=Wu(Pe.width,Pe.height,T.format,T.type);for(let it of T.layerUpdates){let Rt=Pe.data.subarray(it*ze/Pe.data.BYTES_PER_ELEMENT,(it+1)*ze/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,it,Pe.width,Pe.height,1,De,Rt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Pe.width,Pe.height,Me.depth,De,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,Ge,Pe.width,Pe.height,Me.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Pe.width,Pe.height,Me.depth,De,$e,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,Ge,Pe.width,Pe.height,Me.depth,0,De,$e,Pe.data)}else{O&&Se&&t.texStorage2D(i.TEXTURE_2D,Fe,Ge,st[0].width,st[0].height);for(let ye=0,ue=st.length;ye<ue;ye++)Pe=st[ye],T.format!==ii?De!==null?O?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,Pe.width,Pe.height,De,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,Ge,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Ae&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Pe.width,Pe.height,De,$e,Pe.data):t.texImage2D(i.TEXTURE_2D,ye,Ge,Pe.width,Pe.height,0,De,$e,Pe.data)}else if(T.isDataArrayTexture)if(O){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Ge,Me.width,Me.height,Me.depth),Ae)if(T.layerUpdates.size>0){let ye=Wu(Me.width,Me.height,T.format,T.type);for(let ue of T.layerUpdates){let ze=Me.data.subarray(ue*ye/Me.data.BYTES_PER_ELEMENT,(ue+1)*ye/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,Me.width,Me.height,1,De,$e,ze)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,De,$e,Me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ge,Me.width,Me.height,Me.depth,0,De,$e,Me.data);else if(T.isData3DTexture)O?(Se&&t.texStorage3D(i.TEXTURE_3D,Fe,Ge,Me.width,Me.height,Me.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,De,$e,Me.data)):t.texImage3D(i.TEXTURE_3D,0,Ge,Me.width,Me.height,Me.depth,0,De,$e,Me.data);else if(T.isFramebufferTexture){if(Se)if(O)t.texStorage2D(i.TEXTURE_2D,Fe,Ge,Me.width,Me.height);else{let ye=Me.width,ue=Me.height;for(let ze=0;ze<Fe;ze++)t.texImage2D(i.TEXTURE_2D,ze,Ge,ye,ue,0,De,$e,null),ye>>=1,ue>>=1}}else if(st.length>0){if(O&&Se){let ye=mt(st[0]);t.texStorage2D(i.TEXTURE_2D,Fe,Ge,ye.width,ye.height)}for(let ye=0,ue=st.length;ye<ue;ye++)Pe=st[ye],O?Ae&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,De,$e,Pe):t.texImage2D(i.TEXTURE_2D,ye,Ge,De,$e,Pe);T.generateMipmaps=!1}else if(O){if(Se){let ye=mt(Me);t.texStorage2D(i.TEXTURE_2D,Fe,Ge,ye.width,ye.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,$e,Me)}else t.texImage2D(i.TEXTURE_2D,0,Ge,De,$e,Me);m(T)&&p(le),we.__version=se.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function G(L,T,J){if(T.image.length!==6)return;let le=Re(L,T),pe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+J);let se=n.get(pe);if(pe.version!==se.__version||le===!0){t.activeTexture(i.TEXTURE0+J);let we=ft.getPrimaries(ft.workingColorSpace),be=T.colorSpace===ns?null:ft.getPrimaries(T.colorSpace),He=T.colorSpace===ns||we===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let Ve=T.isCompressedTexture||T.image[0].isCompressedTexture,Me=T.image[0]&&T.image[0].isDataTexture,De=[];for(let ue=0;ue<6;ue++)!Ve&&!Me?De[ue]=x(T.image[ue],!0,s.maxCubemapSize):De[ue]=Me?T.image[ue].image:T.image[ue],De[ue]=ct(T,De[ue]);let $e=De[0],Ge=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type),st=_(T.internalFormat,Ge,Pe,T.colorSpace),O=T.isVideoTexture!==!0,Se=se.__version===void 0||le===!0,Ae=pe.dataReady,Fe=M(T,$e);ge(i.TEXTURE_CUBE_MAP,T);let ye;if(Ve){O&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,st,$e.width,$e.height);for(let ue=0;ue<6;ue++){ye=De[ue].mipmaps;for(let ze=0;ze<ye.length;ze++){let it=ye[ze];T.format!==ii?Ge!==null?O?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,0,0,it.width,it.height,Ge,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,st,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,0,0,it.width,it.height,Ge,Pe,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,st,it.width,it.height,0,Ge,Pe,it.data)}}}else{if(ye=T.mipmaps,O&&Se){ye.length>0&&Fe++;let ue=mt(De[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,st,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(Me){O?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,De[ue].width,De[ue].height,Ge,Pe,De[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,st,De[ue].width,De[ue].height,0,Ge,Pe,De[ue].data);for(let ze=0;ze<ye.length;ze++){let Rt=ye[ze].image[ue].image;O?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,0,0,Rt.width,Rt.height,Ge,Pe,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,st,Rt.width,Rt.height,0,Ge,Pe,Rt.data)}}else{O?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ge,Pe,De[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,st,Ge,Pe,De[ue]);for(let ze=0;ze<ye.length;ze++){let it=ye[ze];O?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,0,0,Ge,Pe,it.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,st,Ge,Pe,it.image[ue])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),se.__version=pe.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function he(L,T,J,le,pe,se){let we=r.convert(J.format,J.colorSpace),be=r.convert(J.type),He=_(J.internalFormat,we,be,J.colorSpace),Ve=n.get(T),Me=n.get(J);if(Me.__renderTarget=T,!Ve.__hasExternalTextures){let De=Math.max(1,T.width>>se),$e=Math.max(1,T.height>>se);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,se,He,De,$e,T.depth,0,we,be,null):t.texImage2D(pe,se,He,De,$e,0,we,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),de(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,pe,Me.__webglTexture,0,Te(T)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,pe,Me.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(L,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let le=T.depthTexture,pe=le&&le.isDepthTexture?le.type:null,se=v(T.stencilBuffer,pe),we=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=Te(T);de(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,se,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,L)}else{let le=T.textures;for(let pe=0;pe<le.length;pe++){let se=le[pe],we=r.convert(se.format,se.colorSpace),be=r.convert(se.type),He=_(se.internalFormat,we,be,se.colorSpace),Ve=Te(T);J&&de(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,He,T.width,T.height):de(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,He,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,He,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(T.depthTexture);le.__renderTarget=T,(!le.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let pe=le.__webglTexture,se=Te(T);if(T.depthTexture.format===po)de(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(T.depthTexture.format===wo)de(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function Ie(L){let T=n.get(L),J=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let le=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){let pe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",pe)};le.addEventListener("dispose",pe),T.__depthDisposeCallback=pe}T.__boundDepthTexture=le}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let le=L.texture.mipmaps;le&&le.length>0?fe(T.__webglFramebuffer[0],L):fe(T.__webglFramebuffer,L)}else if(J){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=i.createRenderbuffer(),_e(T.__webglDepthbuffer[le],L,!1);else{let pe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}else{let le=L.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),_e(T.__webglDepthbuffer,L,!1);else{let pe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(L,T,J){let le=n.get(L);T!==void 0&&he(le.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ie(L)}function P(L){let T=L.texture,J=n.get(L),le=n.get(T);L.addEventListener("dispose",A);let pe=L.textures,se=L.isWebGLCubeRenderTarget===!0,we=pe.length>1;if(we||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=T.version,o.memory.textures++),se){J.__webglFramebuffer=[];for(let be=0;be<6;be++)if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer[be]=[];for(let He=0;He<T.mipmaps.length;He++)J.__webglFramebuffer[be][He]=i.createFramebuffer()}else J.__webglFramebuffer[be]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer=[];for(let be=0;be<T.mipmaps.length;be++)J.__webglFramebuffer[be]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(we)for(let be=0,He=pe.length;be<He;be++){let Ve=n.get(pe[be]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&de(L)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let be=0;be<pe.length;be++){let He=pe[be];J.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[be]);let Ve=r.convert(He.format,He.colorSpace),Me=r.convert(He.type),De=_(He.internalFormat,Ve,Me,He.colorSpace,L.isXRRenderTarget===!0),$e=Te(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,De,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,J.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),ge(i.TEXTURE_CUBE_MAP,T);for(let be=0;be<6;be++)if(T.mipmaps&&T.mipmaps.length>0)for(let He=0;He<T.mipmaps.length;He++)he(J.__webglFramebuffer[be][He],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He);else he(J.__webglFramebuffer[be],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let be=0,He=pe.length;be<He;be++){let Ve=pe[be],Me=n.get(Ve),De=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(De=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(De,Me.__webglTexture),ge(De,Ve),he(J.__webglFramebuffer,L,Ve,i.COLOR_ATTACHMENT0+be,De,0),m(Ve)&&p(De)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(be=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,le.__webglTexture),ge(be,T),T.mipmaps&&T.mipmaps.length>0)for(let He=0;He<T.mipmaps.length;He++)he(J.__webglFramebuffer[He],L,T,i.COLOR_ATTACHMENT0,be,He);else he(J.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,be,0);m(T)&&p(be),t.unbindTexture()}L.depthBuffer&&Ie(L)}function Z(L){let T=L.textures;for(let J=0,le=T.length;J<le;J++){let pe=T[J];if(m(pe)){let se=y(L),we=n.get(pe).__webglTexture;t.bindTexture(se,we),p(se),t.unbindTexture()}}}let z=[],K=[];function re(L){if(L.samples>0){if(de(L)===!1){let T=L.textures,J=L.width,le=L.height,pe=i.COLOR_BUFFER_BIT,se=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(L),be=T.length>1;if(be)for(let Ve=0;Ve<T.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let He=L.texture.mipmaps;He&&He.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ve=0;Ve<T.length;Ve++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ve]);let Me=n.get(T[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Me,0)}i.blitFramebuffer(0,0,J,le,0,0,J,le,pe,i.NEAREST),l===!0&&(z.length=0,K.length=0,z.push(i.COLOR_ATTACHMENT0+Ve),L.depthBuffer&&L.resolveDepthBuffer===!1&&(z.push(se),K.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,z))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Ve=0;Ve<T.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ve]);let Me=n.get(T[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,Me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Te(L){return Math.min(s.maxSamples,L.samples)}function de(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ne(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function ct(L,T){let J=L.colorSpace,le=L.format,pe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==pr&&J!==ns&&(ft.getTransfer(J)===yt?(le!==ii||pe!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),T}function mt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=ae,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=he,this.useMultisampledRTT=de}function q_(i,e){function t(n,s=ns){let r,o=ft.getTransfer(s);if(n===gi)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return i.BYTE;if(n===Iu)return i.SHORT;if(n===Mo)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===Ns)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===ks)return i.HALF_FLOAT;if(n===Du)return i.ALPHA;if(n===Uu)return i.RGB;if(n===ii)return i.RGBA;if(n===po)return i.DEPTH_COMPONENT;if(n===wo)return i.DEPTH_STENCIL;if(n===To)return i.RED;if(n===Sc)return i.RED_INTEGER;if(n===Nu)return i.RG;if(n===wc)return i.RG_INTEGER;if(n===Tc)return i.RGBA_INTEGER;if(n===Oa||n===Ba||n===za||n===Ha)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ac||n===Ec||n===Cc||n===Rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ic||n===Pc||n===Lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ic||n===Pc)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dc||n===Uc||n===Nc||n===kc||n===Fc||n===Oc||n===Bc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yc||n===Zc||n===Jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yc)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===jc||n===Kc||n===Qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===So?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z_=`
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

}`,sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tn({vertexShader:Y_,fragmentShader:Z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends Zi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new sf,p={},y=t.getContextAttributes(),_=null,v=null,M=[],S=[],A=new lt,E=null,b=new tn;b.viewport=new St;let w=new tn;w.viewport=new St;let C=[b,w],I=new lc,F=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let G=M[U];return G===void 0&&(G=new _o,M[U]=G),G.getTargetRaySpace()},this.getControllerGrip=function(U){let G=M[U];return G===void 0&&(G=new _o,M[U]=G),G.getGripSpace()},this.getHand=function(U){let G=M[U];return G===void 0&&(G=new _o,M[U]=G),G.getHandSpace()};function B(U){let G=S.indexOf(U.inputSource);if(G===-1)return;let he=M[G];he!==void 0&&(he.update(U.inputSource,U.frame,c||o),he.dispatchEvent({type:U.type,data:U.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",j);for(let U=0;U<M.length;U++){let G=S[U];G!==null&&(S[U]=null,M[U].disconnect(G))}F=null,D=null,m.reset();for(let U in p)delete p[U];e.setRenderTarget(_),f=null,d=null,u=null,s=null,v=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,_e=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=y.stencil?wo:po,_e=y.stencil?So:Ns);let Ie={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new ti(d.textureWidth,d.textureHeight,{format:ii,type:gi,depthTexture:new Ea(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let he={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ti(f.framebufferWidth,f.framebufferHeight,{format:ii,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(U){for(let G=0;G<U.removed.length;G++){let he=U.removed[G],_e=S.indexOf(he);_e>=0&&(S[_e]=null,M[_e].disconnect(he))}for(let G=0;G<U.added.length;G++){let he=U.added[G],_e=S.indexOf(he);if(_e===-1){for(let Ie=0;Ie<M.length;Ie++)if(Ie>=S.length){S.push(he),_e=Ie;break}else if(S[Ie]===null){S[Ie]=he,_e=Ie;break}if(_e===-1)break}let fe=M[_e];fe&&fe.connect(he)}}let H=new V,oe=new V;function ce(U,G,he){H.setFromMatrixPosition(G.matrixWorld),oe.setFromMatrixPosition(he.matrixWorld);let _e=H.distanceTo(oe),fe=G.projectionMatrix.elements,Ie=he.projectionMatrix.elements,ae=fe[14]/(fe[10]-1),P=fe[14]/(fe[10]+1),Z=(fe[9]+1)/fe[5],z=(fe[9]-1)/fe[5],K=(fe[8]-1)/fe[0],re=(Ie[8]+1)/Ie[0],Te=ae*K,de=ae*re,Ne=_e/(-K+re),ct=Ne*-K;if(G.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(ct),U.translateZ(Ne),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),fe[10]===-1)U.projectionMatrix.copy(G.projectionMatrix),U.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let mt=ae+Ne,L=P+Ne,T=Te-ct,J=de+(_e-ct),le=Z*P/L*mt,pe=z*P/L*mt;U.projectionMatrix.makePerspective(T,J,le,pe,mt,L),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function xe(U,G){G===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(G.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let G=U.near,he=U.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(he=m.depthFar)),I.near=w.near=b.near=G,I.far=w.far=b.far=he,(F!==I.near||D!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,D=I.far),I.layers.mask=U.layers.mask|6,b.layers.mask=I.layers.mask&3,w.layers.mask=I.layers.mask&5;let _e=U.parent,fe=I.cameras;xe(I,_e);for(let Ie=0;Ie<fe.length;Ie++)xe(fe[Ie],_e);fe.length===2?ce(I,b,w):I.projectionMatrix.copy(b.projectionMatrix),ge(U,I,_e)};function ge(U,G,he){he===null?U.matrix.copy(G.matrixWorld):(U.matrix.copy(he.matrixWorld),U.matrix.invert(),U.matrix.multiply(G.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(G.projectionMatrix),U.projectionMatrixInverse.copy(G.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Gl*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(U){return p[U]};let Re=null;function q(U,G){if(h=G.getViewerPose(c||o),g=G,h!==null){let he=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let _e=!1;he.length!==I.cameras.length&&(I.cameras.length=0,_e=!0);for(let P=0;P<he.length;P++){let Z=he[P],z=null;if(f!==null)z=f.getViewport(Z);else{let re=u.getViewSubImage(d,Z);z=re.viewport,P===0&&(e.setRenderTargetTextures(v,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(v))}let K=C[P];K===void 0&&(K=new tn,K.layers.enable(P),K.viewport=new St,C[P]=K),K.matrix.fromArray(Z.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Z.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(z.x,z.y,z.width,z.height),P===0&&(I.matrix.copy(K.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),_e===!0&&I.cameras.push(K)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(he[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<he.length;P++){let Z=he[P].camera;if(Z){let z=p[Z];z||(z=new Ca,p[Z]=z);let K=u.getCameraImage(Z);z.sourceTexture=K}}}}for(let he=0;he<M.length;he++){let _e=S[he],fe=M[he];_e!==null&&fe!==void 0&&fe.update(_e,G,c||o)}Re&&Re(U,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}let $=new lp;$.setAnimationLoop(q),this.setAnimationLoop=function(U){Re=U},this.dispose=function(){}}},Sr=new pi,J_=new dt;function $_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,Sr.copy(v),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),m.envMapRotation.value.setFromMatrix4(J_.makeRotationFromEuler(Sr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let M=_.program;n.updateUBOMapping(y,M);let S=e.render.frame;r[y.id]!==S&&(d(y),r[y.id]=S)}function h(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),M=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],v=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,A=v.length;S<A;S++){let E=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,w=E.length;b<w;b++){let C=E[b];if(f(C,S,b,M)===!0){let I=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],D=0;for(let B=0;B<F.length;B++){let k=F[B],j=x(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,I+D,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,D),D+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,v,M){let S=y.value,A=_+"_"+v;if(M[A]===void 0)return typeof S=="number"||typeof S=="boolean"?M[A]=S:M[A]=S.clone(),!0;{let E=M[A];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return M[A]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function g(y){let _=y.uniforms,v=0,M=16;for(let A=0,E=_.length;A<E;A++){let b=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,C=b.length;w<C;w++){let I=b[w],F=Array.isArray(I.value)?I.value:[I.value];for(let D=0,B=F.length;D<B;D++){let k=F[D],j=x(k),H=v%M,oe=H%j.boundary,ce=H+oe;v+=oe,ce!==0&&M-ce<j.storage&&(v+=M-ce),I.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=j.storage}}}let S=v%M;return S>0&&(v+=M-S),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ro=class{constructor(e={}){let{canvas:t=N0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=kt;let S=0,A=0,E=null,b=-1,w=null,C=new St,I=new St,F=null,D=new qe(0),B=0,k=t.width,j=t.height,H=1,oe=null,ce=null,xe=new St(0,0,k,j),ge=new St(0,0,k,j),Re=!1,q=new vo,$=!1,U=!1,G=new dt,he=new V,_e=new St,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function ae(){return E===null?H:1}let P=n;function Z(R,W){return t.getContext(R,W)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),P===null){let W="webgl2";if(P=Z(W,R),P===null)throw Z(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let z,K,re,Te,de,Ne,ct,mt,L,T,J,le,pe,se,we,be,He,Ve,Me,De,$e,Ge,Pe,st;function O(){z=new my(P),z.init(),Ge=new q_(P,z),K=new ly(P,z,e,Ge),re=new W_(P,z),K.reversedDepthBuffer&&d&&re.buffers.depth.setReversed(!0),Te=new yy(P),de=new P_,Ne=new X_(P,z,re,de,K,Ge,Te),ct=new hy(v),mt=new py(v),L=new w1(P),Pe=new oy(P,L),T=new gy(P,L,Te,Pe),J=new vy(P,T,L,Te),Me=new _y(P,K,Ne),be=new cy(de),le=new I_(v,ct,mt,z,K,Pe,be),pe=new $_(v,de),se=new D_,we=new B_(z),Ve=new ry(v,ct,mt,re,J,f,l),He=new V_(v,J,K),st=new j_(P,Te,K,re),De=new ay(P,z,Te),$e=new xy(P,z,Te),Te.programs=le.programs,v.capabilities=K,v.extensions=z,v.properties=de,v.renderLists=se,v.shadowMap=He,v.state=re,v.info=Te}O();let Se=new rf(v,P);this.xr=Se,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=z.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=z.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R!==void 0&&(H=R,this.setSize(k,j,!1))},this.getSize=function(R){return R.set(k,j)},this.setSize=function(R,W,ee=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,j=W,t.width=Math.floor(R*H),t.height=Math.floor(W*H),ee===!0&&(t.style.width=R+"px",t.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(k*H,j*H).floor()},this.setDrawingBufferSize=function(R,W,ee){k=R,j=W,H=ee,t.width=Math.floor(R*ee),t.height=Math.floor(W*ee),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(xe)},this.setViewport=function(R,W,ee,te){R.isVector4?xe.set(R.x,R.y,R.z,R.w):xe.set(R,W,ee,te),re.viewport(C.copy(xe).multiplyScalar(H).round())},this.getScissor=function(R){return R.copy(ge)},this.setScissor=function(R,W,ee,te){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,W,ee,te),re.scissor(I.copy(ge).multiplyScalar(H).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(R){re.setScissorTest(Re=R)},this.setOpaqueSort=function(R){oe=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,ee=!0){let te=0;if(R){let X=!1;if(E!==null){let ve=E.texture.format;X=ve===Tc||ve===wc||ve===Sc}if(X){let ve=E.texture.type,Le=ve===gi||ve===Ns||ve===Mo||ve===So||ve===bc||ve===Mc,Be=Ve.getClearColor(),ke=Ve.getClearAlpha(),Je=Be.r,je=Be.g,Xe=Be.b;Le?(g[0]=Je,g[1]=je,g[2]=Xe,g[3]=ke,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Je,x[1]=je,x[2]=Xe,x[3]=ke,P.clearBufferiv(P.COLOR,0,x))}else te|=P.COLOR_BUFFER_BIT}W&&(te|=P.DEPTH_BUFFER_BIT),ee&&(te|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ve.dispose(),se.dispose(),we.dispose(),de.dispose(),ct.dispose(),mt.dispose(),J.dispose(),Pe.dispose(),st.dispose(),le.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Ai),Se.removeEventListener("sessionend",Of),Ks.stop()};function Ae(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=Te.autoReset,W=He.enabled,ee=He.autoUpdate,te=He.needsUpdate,X=He.type;O(),Te.autoReset=R,He.enabled=W,He.autoUpdate=ee,He.needsUpdate=te,He.type=X}function ye(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ue(R){let W=R.target;W.removeEventListener("dispose",ue),ze(W)}function ze(R){it(R),de.remove(R)}function it(R){let W=de.get(R).programs;W!==void 0&&(W.forEach(function(ee){le.releaseProgram(ee)}),R.isShaderMaterial&&le.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,ee,te,X,ve){W===null&&(W=fe);let Le=X.isMesh&&X.matrixWorld.determinant()<0,Be=Em(R,W,ee,te,X);re.setMaterial(te,Le);let ke=ee.index,Je=1;if(te.wireframe===!0){if(ke=T.getWireframeAttribute(ee),ke===void 0)return;Je=2}let je=ee.drawRange,Xe=ee.attributes.position,ht=je.start*Je,bt=(je.start+je.count)*Je;ve!==null&&(ht=Math.max(ht,ve.start*Je),bt=Math.min(bt,(ve.start+ve.count)*Je)),ke!==null?(ht=Math.max(ht,0),bt=Math.min(bt,ke.count)):Xe!=null&&(ht=Math.max(ht,0),bt=Math.min(bt,Xe.count));let Vt=bt-ht;if(Vt<0||Vt===1/0)return;Pe.setup(X,te,Be,ee,ke);let Pt,At=De;if(ke!==null&&(Pt=L.get(ke),At=$e,At.setIndex(Pt)),X.isMesh)te.wireframe===!0?(re.setLineWidth(te.wireframeLinewidth*ae()),At.setMode(P.LINES)):At.setMode(P.TRIANGLES);else if(X.isLine){let Ye=te.linewidth;Ye===void 0&&(Ye=1),re.setLineWidth(Ye*ae()),X.isLineSegments?At.setMode(P.LINES):X.isLineLoop?At.setMode(P.LINE_LOOP):At.setMode(P.LINE_STRIP)}else X.isPoints?At.setMode(P.POINTS):X.isSprite&&At.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)mo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))At.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ye=X._multiDrawStarts,Ft=X._multiDrawCounts,pt=X._multiDrawCount,On=ke?L.get(ke).bytesPerElement:1,Xr=de.get(te).currentProgram.getUniforms();for(let Bn=0;Bn<pt;Bn++)Xr.setValue(P,"_gl_DrawID",Bn),At.render(Ye[Bn]/On,Ft[Bn])}else if(X.isInstancedMesh)At.renderInstances(ht,Vt,X.count);else if(ee.isInstancedBufferGeometry){let Ye=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ft=Math.min(ee.instanceCount,Ye);At.renderInstances(ht,Vt,Ft)}else At.render(ht,Vt)};function Rt(R,W,ee){R.transparent===!0&&R.side===Ht&&R.forceSinglePass===!1?(R.side=un,R.needsUpdate=!0,ll(R,W,ee),R.side=Yi,R.needsUpdate=!0,ll(R,W,ee),R.side=Ht):ll(R,W,ee)}this.compile=function(R,W,ee=null){ee===null&&(ee=R),p=we.get(ee),p.init(W),_.push(p),ee.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),R!==ee&&R.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let te=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let Le=0;Le<ve.length;Le++){let Be=ve[Le];Rt(Be,ee,X),te.add(Be)}else Rt(ve,ee,X),te.add(ve)}),p=_.pop(),te},this.compileAsync=function(R,W,ee=null){let te=this.compile(R,W,ee);return new Promise(X=>{function ve(){if(te.forEach(function(Le){de.get(Le).currentProgram.isReady()&&te.delete(Le)}),te.size===0){X(R);return}setTimeout(ve,10)}z.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let gt=null;function Fi(R){gt&&gt(R)}function Ai(){Ks.stop()}function Of(){Ks.start()}let Ks=new lp;Ks.setAnimationLoop(Fi),typeof self<"u"&&Ks.setContext(self),this.setAnimationLoop=function(R){gt=R,Se.setAnimationLoop(R),R===null?Ks.stop():Ks.start()},Se.addEventListener("sessionstart",Ai),Se.addEventListener("sessionend",Of),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(W),W=Se.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,W,E),p=we.get(R,_.length),p.init(W),_.push(p),G.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),q.setFromProjectionMatrix(G,di,W.reversedDepth),U=this.localClippingEnabled,$=be.init(this.clippingPlanes,U),m=se.get(R,y.length),m.init(),y.push(m),Se.enabled===!0&&Se.isPresenting===!0){let ve=v.xr.getDepthSensingMesh();ve!==null&&Ih(ve,W,-1/0,v.sortObjects)}Ih(R,W,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(oe,ce),Ie=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Ie&&Ve.addToRenderList(m,R),this.info.render.frame++,$===!0&&be.beginShadows();let ee=p.state.shadowsArray;He.render(ee,R,W),$===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){let ve=W.cameras;if(X.length>0)for(let Le=0,Be=ve.length;Le<Be;Le++){let ke=ve[Le];zf(te,X,R,ke)}Ie&&Ve.render(R);for(let Le=0,Be=ve.length;Le<Be;Le++){let ke=ve[Le];Bf(m,R,ke,ke.viewport)}}else X.length>0&&zf(te,X,R,W),Ie&&Ve.render(R),Bf(m,R,W);E!==null&&A===0&&(Ne.updateMultisampleRenderTarget(E),Ne.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(v,R,W),Pe.resetDefaultState(),b=-1,w=null,_.pop(),_.length>0?(p=_[_.length-1],$===!0&&be.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ih(R,W,ee,te){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||q.intersectsSprite(R)){te&&_e.setFromMatrixPosition(R.matrixWorld).applyMatrix4(G);let Le=J.update(R),Be=R.material;Be.visible&&m.push(R,Le,Be,ee,_e.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||q.intersectsObject(R))){let Le=J.update(R),Be=R.material;if(te&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),_e.copy(R.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),_e.copy(Le.boundingSphere.center)),_e.applyMatrix4(R.matrixWorld).applyMatrix4(G)),Array.isArray(Be)){let ke=Le.groups;for(let Je=0,je=ke.length;Je<je;Je++){let Xe=ke[Je],ht=Be[Xe.materialIndex];ht&&ht.visible&&m.push(R,Le,ht,ee,_e.z,Xe)}}else Be.visible&&m.push(R,Le,Be,ee,_e.z,null)}}let ve=R.children;for(let Le=0,Be=ve.length;Le<Be;Le++)Ih(ve[Le],W,ee,te)}function Bf(R,W,ee,te){let X=R.opaque,ve=R.transmissive,Le=R.transparent;p.setupLightsView(ee),$===!0&&be.setGlobalState(v.clippingPlanes,ee),te&&re.viewport(C.copy(te)),X.length>0&&al(X,W,ee),ve.length>0&&al(ve,W,ee),Le.length>0&&al(Le,W,ee),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function zf(R,W,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new ti(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?ks:gi,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let ve=p.state.transmissionRenderTarget[te.id],Le=te.viewport||C;ve.setSize(Le.z*v.transmissionResolutionScale,Le.w*v.transmissionResolutionScale);let Be=v.getRenderTarget(),ke=v.getActiveCubeFace(),Je=v.getActiveMipmapLevel();v.setRenderTarget(ve),v.getClearColor(D),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Ie&&Ve.render(ee);let je=v.toneMapping;v.toneMapping=ts;let Xe=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),$===!0&&be.setGlobalState(v.clippingPlanes,te),al(R,ee,te),Ne.updateMultisampleRenderTarget(ve),Ne.updateRenderTargetMipmap(ve),z.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let bt=0,Vt=W.length;bt<Vt;bt++){let Pt=W[bt],At=Pt.object,Ye=Pt.geometry,Ft=Pt.material,pt=Pt.group;if(Ft.side===Ht&&At.layers.test(te.layers)){let On=Ft.side;Ft.side=un,Ft.needsUpdate=!0,Hf(At,ee,te,Ye,Ft,pt),Ft.side=On,Ft.needsUpdate=!0,ht=!0}}ht===!0&&(Ne.updateMultisampleRenderTarget(ve),Ne.updateRenderTargetMipmap(ve))}v.setRenderTarget(Be,ke,Je),v.setClearColor(D,B),Xe!==void 0&&(te.viewport=Xe),v.toneMapping=je}function al(R,W,ee){let te=W.isScene===!0?W.overrideMaterial:null;for(let X=0,ve=R.length;X<ve;X++){let Le=R[X],Be=Le.object,ke=Le.geometry,Je=Le.group,je=Le.material;je.allowOverride===!0&&te!==null&&(je=te),Be.layers.test(ee.layers)&&Hf(Be,W,ee,ke,je,Je)}}function Hf(R,W,ee,te,X,ve){R.onBeforeRender(v,W,ee,te,X,ve),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(v,W,ee,te,R,ve),X.transparent===!0&&X.side===Ht&&X.forceSinglePass===!1?(X.side=un,X.needsUpdate=!0,v.renderBufferDirect(ee,W,te,X,R,ve),X.side=Yi,X.needsUpdate=!0,v.renderBufferDirect(ee,W,te,X,R,ve),X.side=Ht):v.renderBufferDirect(ee,W,te,X,R,ve),R.onAfterRender(v,W,ee,te,X,ve)}function ll(R,W,ee){W.isScene!==!0&&(W=fe);let te=de.get(R),X=p.state.lights,ve=p.state.shadowsArray,Le=X.state.version,Be=le.getParameters(R,X.state,ve,W,ee),ke=le.getProgramCacheKey(Be),Je=te.programs;te.environment=R.isMeshStandardMaterial?W.environment:null,te.fog=W.fog,te.envMap=(R.isMeshStandardMaterial?mt:ct).get(R.envMap||te.environment),te.envMapRotation=te.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",ue),Je=new Map,te.programs=Je);let je=Je.get(ke);if(je!==void 0){if(te.currentProgram===je&&te.lightsStateVersion===Le)return Gf(R,Be),je}else Be.uniforms=le.getUniforms(R),R.onBeforeCompile(Be,v),je=le.acquireProgram(Be,ke),Je.set(ke,je),te.uniforms=Be.uniforms;let Xe=te.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=be.uniform),Gf(R,Be),te.needsLights=Rm(R),te.lightsStateVersion=Le,te.needsLights&&(Xe.ambientLightColor.value=X.state.ambient,Xe.lightProbe.value=X.state.probe,Xe.directionalLights.value=X.state.directional,Xe.directionalLightShadows.value=X.state.directionalShadow,Xe.spotLights.value=X.state.spot,Xe.spotLightShadows.value=X.state.spotShadow,Xe.rectAreaLights.value=X.state.rectArea,Xe.ltc_1.value=X.state.rectAreaLTC1,Xe.ltc_2.value=X.state.rectAreaLTC2,Xe.pointLights.value=X.state.point,Xe.pointLightShadows.value=X.state.pointShadow,Xe.hemisphereLights.value=X.state.hemi,Xe.directionalShadowMap.value=X.state.directionalShadowMap,Xe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xe.spotShadowMap.value=X.state.spotShadowMap,Xe.spotLightMatrix.value=X.state.spotLightMatrix,Xe.spotLightMap.value=X.state.spotLightMap,Xe.pointShadowMap.value=X.state.pointShadowMap,Xe.pointShadowMatrix.value=X.state.pointShadowMatrix),te.currentProgram=je,te.uniformsList=null,je}function Vf(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Co.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Gf(R,W){let ee=de.get(R);ee.outputColorSpace=W.outputColorSpace,ee.batching=W.batching,ee.batchingColor=W.batchingColor,ee.instancing=W.instancing,ee.instancingColor=W.instancingColor,ee.instancingMorph=W.instancingMorph,ee.skinning=W.skinning,ee.morphTargets=W.morphTargets,ee.morphNormals=W.morphNormals,ee.morphColors=W.morphColors,ee.morphTargetsCount=W.morphTargetsCount,ee.numClippingPlanes=W.numClippingPlanes,ee.numIntersection=W.numClipIntersection,ee.vertexAlphas=W.vertexAlphas,ee.vertexTangents=W.vertexTangents,ee.toneMapping=W.toneMapping}function Em(R,W,ee,te,X){W.isScene!==!0&&(W=fe),Ne.resetTextureUnits();let ve=W.fog,Le=te.isMeshStandardMaterial?W.environment:null,Be=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:pr,ke=(te.isMeshStandardMaterial?mt:ct).get(te.envMap||Le),Je=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,je=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Xe=!!ee.morphAttributes.position,ht=!!ee.morphAttributes.normal,bt=!!ee.morphAttributes.color,Vt=ts;te.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Vt=v.toneMapping);let Pt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,At=Pt!==void 0?Pt.length:0,Ye=de.get(te),Ft=p.state.lights;if($===!0&&(U===!0||R!==w)){let bn=R===w&&te.id===b;be.setState(te,R,bn)}let pt=!1;te.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Ft.state.version||Ye.outputColorSpace!==Be||X.isBatchedMesh&&Ye.batching===!1||!X.isBatchedMesh&&Ye.batching===!0||X.isBatchedMesh&&Ye.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ye.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ye.instancing===!1||!X.isInstancedMesh&&Ye.instancing===!0||X.isSkinnedMesh&&Ye.skinning===!1||!X.isSkinnedMesh&&Ye.skinning===!0||X.isInstancedMesh&&Ye.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ye.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ye.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ye.instancingMorph===!1&&X.morphTexture!==null||Ye.envMap!==ke||te.fog===!0&&Ye.fog!==ve||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==be.numPlanes||Ye.numIntersection!==be.numIntersection)||Ye.vertexAlphas!==Je||Ye.vertexTangents!==je||Ye.morphTargets!==Xe||Ye.morphNormals!==ht||Ye.morphColors!==bt||Ye.toneMapping!==Vt||Ye.morphTargetsCount!==At)&&(pt=!0):(pt=!0,Ye.__version=te.version);let On=Ye.currentProgram;pt===!0&&(On=ll(te,W,X));let Xr=!1,Bn=!1,Zo=!1,Ot=On.getUniforms(),Kn=Ye.uniforms;if(re.useProgram(On.program)&&(Xr=!0,Bn=!0,Zo=!0),te.id!==b&&(b=te.id,Bn=!0),Xr||w!==R){re.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ot.setValue(P,"projectionMatrix",R.projectionMatrix),Ot.setValue(P,"viewMatrix",R.matrixWorldInverse);let Pn=Ot.map.cameraPosition;Pn!==void 0&&Pn.setValue(P,he.setFromMatrixPosition(R.matrixWorld)),K.logarithmicDepthBuffer&&Ot.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Ot.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Bn=!0,Zo=!0)}if(X.isSkinnedMesh){Ot.setOptional(P,X,"bindMatrix"),Ot.setOptional(P,X,"bindMatrixInverse");let bn=X.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ot.setValue(P,"boneTexture",bn.boneTexture,Ne))}X.isBatchedMesh&&(Ot.setOptional(P,X,"batchingTexture"),Ot.setValue(P,"batchingTexture",X._matricesTexture,Ne),Ot.setOptional(P,X,"batchingIdTexture"),Ot.setValue(P,"batchingIdTexture",X._indirectTexture,Ne),Ot.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&Ot.setValue(P,"batchingColorTexture",X._colorsTexture,Ne));let Qn=ee.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&Me.update(X,ee,On),(Bn||Ye.receiveShadow!==X.receiveShadow)&&(Ye.receiveShadow=X.receiveShadow,Ot.setValue(P,"receiveShadow",X.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Kn.envMap.value=ke,Kn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&W.environment!==null&&(Kn.envMapIntensity.value=W.environmentIntensity),Bn&&(Ot.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ye.needsLights&&Cm(Kn,Zo),ve&&te.fog===!0&&pe.refreshFogUniforms(Kn,ve),pe.refreshMaterialUniforms(Kn,te,H,j,p.state.transmissionRenderTarget[R.id]),Co.upload(P,Vf(Ye),Kn,Ne)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Co.upload(P,Vf(Ye),Kn,Ne),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Ot.setValue(P,"center",X.center),Ot.setValue(P,"modelViewMatrix",X.modelViewMatrix),Ot.setValue(P,"normalMatrix",X.normalMatrix),Ot.setValue(P,"modelMatrix",X.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let bn=te.uniformsGroups;for(let Pn=0,Ph=bn.length;Pn<Ph;Pn++){let Qs=bn[Pn];st.update(Qs,On),st.bind(Qs,On)}}return On}function Cm(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Rm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,W,ee){let te=de.get(R);te.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),de.get(R.texture).__webglTexture=W,de.get(R.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ee,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let ee=de.get(R);ee.__webglFramebuffer=W,ee.__useDefaultFramebuffer=W===void 0};let Im=P.createFramebuffer();this.setRenderTarget=function(R,W=0,ee=0){E=R,S=W,A=ee;let te=!0,X=null,ve=!1,Le=!1;if(R){let ke=de.get(R);if(ke.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(P.FRAMEBUFFER,null),te=!1;else if(ke.__webglFramebuffer===void 0)Ne.setupRenderTarget(R);else if(ke.__hasExternalTextures)Ne.rebindTextures(R,de.get(R.texture).__webglTexture,de.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Xe=R.depthTexture;if(ke.__boundDepthTexture!==Xe){if(Xe!==null&&de.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(R)}}let Je=R.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Le=!0);let je=de.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(je[W])?X=je[W][ee]:X=je[W],ve=!0):R.samples>0&&Ne.useMultisampledRTT(R)===!1?X=de.get(R).__webglMultisampledFramebuffer:Array.isArray(je)?X=je[ee]:X=je,C.copy(R.viewport),I.copy(R.scissor),F=R.scissorTest}else C.copy(xe).multiplyScalar(H).floor(),I.copy(ge).multiplyScalar(H).floor(),F=Re;if(ee!==0&&(X=Im),re.bindFramebuffer(P.FRAMEBUFFER,X)&&te&&re.drawBuffers(R,X),re.viewport(C),re.scissor(I),re.setScissorTest(F),ve){let ke=de.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+W,ke.__webglTexture,ee)}else if(Le){let ke=W;for(let Je=0;Je<R.textures.length;Je++){let je=de.get(R.textures[Je]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Je,je.__webglTexture,ee,ke)}}else if(R!==null&&ee!==0){let ke=de.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ke.__webglTexture,ee)}b=-1},this.readRenderTargetPixels=function(R,W,ee,te,X,ve,Le,Be=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=de.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(ke=ke[Le]),ke){re.bindFramebuffer(P.FRAMEBUFFER,ke);try{let Je=R.textures[Be],je=Je.format,Xe=Je.type;if(!K.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-te&&ee>=0&&ee<=R.height-X&&(R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Be),P.readPixels(W,ee,te,X,Ge.convert(je),Ge.convert(Xe),ve))}finally{let Je=E!==null?de.get(E).__webglFramebuffer:null;re.bindFramebuffer(P.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,W,ee,te,X,ve,Le,Be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=de.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(ke=ke[Le]),ke)if(W>=0&&W<=R.width-te&&ee>=0&&ee<=R.height-X){re.bindFramebuffer(P.FRAMEBUFFER,ke);let Je=R.textures[Be],je=Je.format,Xe=Je.type;if(!K.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ht),P.bufferData(P.PIXEL_PACK_BUFFER,ve.byteLength,P.STREAM_READ),R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Be),P.readPixels(W,ee,te,X,Ge.convert(je),Ge.convert(Xe),0);let bt=E!==null?de.get(E).__webglFramebuffer:null;re.bindFramebuffer(P.FRAMEBUFFER,bt);let Vt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await k0(P,Vt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ht),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ve),P.deleteBuffer(ht),P.deleteSync(Vt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,ee=0){let te=Math.pow(2,-ee),X=Math.floor(R.image.width*te),ve=Math.floor(R.image.height*te),Le=W!==null?W.x:0,Be=W!==null?W.y:0;Ne.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,ee,0,0,Le,Be,X,ve),re.unbindTexture()};let Pm=P.createFramebuffer(),Lm=P.createFramebuffer();this.copyTextureToTexture=function(R,W,ee=null,te=null,X=0,ve=null){ve===null&&(X!==0?(mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=X,X=0):ve=0);let Le,Be,ke,Je,je,Xe,ht,bt,Vt,Pt=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(ee!==null)Le=ee.max.x-ee.min.x,Be=ee.max.y-ee.min.y,ke=ee.isBox3?ee.max.z-ee.min.z:1,Je=ee.min.x,je=ee.min.y,Xe=ee.isBox3?ee.min.z:0;else{let Qn=Math.pow(2,-X);Le=Math.floor(Pt.width*Qn),Be=Math.floor(Pt.height*Qn),R.isDataArrayTexture?ke=Pt.depth:R.isData3DTexture?ke=Math.floor(Pt.depth*Qn):ke=1,Je=0,je=0,Xe=0}te!==null?(ht=te.x,bt=te.y,Vt=te.z):(ht=0,bt=0,Vt=0);let At=Ge.convert(W.format),Ye=Ge.convert(W.type),Ft;W.isData3DTexture?(Ne.setTexture3D(W,0),Ft=P.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ne.setTexture2DArray(W,0),Ft=P.TEXTURE_2D_ARRAY):(Ne.setTexture2D(W,0),Ft=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,W.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,W.unpackAlignment);let pt=P.getParameter(P.UNPACK_ROW_LENGTH),On=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Xr=P.getParameter(P.UNPACK_SKIP_PIXELS),Bn=P.getParameter(P.UNPACK_SKIP_ROWS),Zo=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Pt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Je),P.pixelStorei(P.UNPACK_SKIP_ROWS,je),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xe);let Ot=R.isDataArrayTexture||R.isData3DTexture,Kn=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Qn=de.get(R),bn=de.get(W),Pn=de.get(Qn.__renderTarget),Ph=de.get(bn.__renderTarget);re.bindFramebuffer(P.READ_FRAMEBUFFER,Pn.__webglFramebuffer),re.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ph.__webglFramebuffer);for(let Qs=0;Qs<ke;Qs++)Ot&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,de.get(R).__webglTexture,X,Xe+Qs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,de.get(W).__webglTexture,ve,Vt+Qs)),P.blitFramebuffer(Je,je,Le,Be,ht,bt,Le,Be,P.DEPTH_BUFFER_BIT,P.NEAREST);re.bindFramebuffer(P.READ_FRAMEBUFFER,null),re.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||de.has(R)){let Qn=de.get(R),bn=de.get(W);re.bindFramebuffer(P.READ_FRAMEBUFFER,Pm),re.bindFramebuffer(P.DRAW_FRAMEBUFFER,Lm);for(let Pn=0;Pn<ke;Pn++)Ot?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qn.__webglTexture,X,Xe+Pn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Qn.__webglTexture,X),Kn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bn.__webglTexture,ve,Vt+Pn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,bn.__webglTexture,ve),X!==0?P.blitFramebuffer(Je,je,Le,Be,ht,bt,Le,Be,P.COLOR_BUFFER_BIT,P.NEAREST):Kn?P.copyTexSubImage3D(Ft,ve,ht,bt,Vt+Pn,Je,je,Le,Be):P.copyTexSubImage2D(Ft,ve,ht,bt,Je,je,Le,Be);re.bindFramebuffer(P.READ_FRAMEBUFFER,null),re.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Kn?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(Ft,ve,ht,bt,Vt,Le,Be,ke,At,Ye,Pt.data):W.isCompressedArrayTexture?P.compressedTexSubImage3D(Ft,ve,ht,bt,Vt,Le,Be,ke,At,Pt.data):P.texSubImage3D(Ft,ve,ht,bt,Vt,Le,Be,ke,At,Ye,Pt):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ve,ht,bt,Le,Be,At,Ye,Pt.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ve,ht,bt,Pt.width,Pt.height,At,Pt.data):P.texSubImage2D(P.TEXTURE_2D,ve,ht,bt,Le,Be,At,Ye,Pt);P.pixelStorei(P.UNPACK_ROW_LENGTH,pt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,On),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Bn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Zo),ve===0&&W.generateMipmaps&&P.generateMipmap(Ft),re.unbindTexture()},this.initRenderTarget=function(R){de.get(R).__webglFramebuffer===void 0&&Ne.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ne.setTextureCube(R,0):R.isData3DTexture?Ne.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ne.setTexture2DArray(R,0):Ne.setTexture2D(R,0),re.unbindTexture()},this.resetState=function(){S=0,A=0,E=null,re.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var Ee=Math.PI,Oe=Ee*2,N=Math.sin,Q=Math.cos,et=(...i)=>new V(...i),at=(i,e,t)=>Math.max(e,Math.min(i,t));function vt(i=92){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function ne(i,e=0,t=0,n=0,s=0){let r=new Xi;return r.position.set(e,t,n),r.rotation.y=s,i?.add(r),r}var dp=new En({vertexColors:!0,roughness:.91,side:Ht}),K_=new Ps().toNonIndexed(),Q_=new Ls(1,0),ev=new Ls(1,1);function Kt(i,e,t,n=0,s=0,r=0){let o=new _t(e,t);return i.add(o),o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,o}function lf(i,e,t,n,s,r,o=1,a=1,l=1){let c=Kt(i,t,dp,n,s,r);return c.scale.set(o,a,l),c.userData.pigment=new qe(e),c}var Y=(i,e,t,n,s,r,o,a)=>lf(i,e,K_,t,n,s,r,o,a),ie=(i,e,t,n,s,r,o=r,a=r,l=!1)=>lf(i,e,l?ev:Q_,t,n,s,r,o,a);function rt(i,e,t){let n=new wt;return n.setAttribute("position",new Ke(t.flat(),3)),n.computeVertexNormals(),lf(i,e,n,0,0,0)}function Yn(i,e,t,n=10,s=Ee/n){let r=[],o=t.map(([a,l,c=l,h=0,u=0,d=0])=>Array.from({length:n},(f,g)=>{let x=g*Oe/n+s+d;return[h+l*N(x),a,u+c*Q(x)]}));for(let a=1;a<o.length;a++){let l=o[a-1],c=o[a];for(let h=0;h<n;h++){let u=(h+1)%n;r.push(l[h],l[u],c[h],c[h],l[u],c[u]),a===1&&h&&u&&r.push(l[0],l[u],l[h]),a===o.length-1&&h&&u&&r.push(c[0],c[h],c[u])}}return rt(i,e,r)}function me(i,e,t,n,s,r,o,a=r,l=12){let c=Yn(i,e,[[-o/2,r],[o/2,a]],l);return c.position.set(t,n,s),c}function Ue(i,e,t,n,s,r=s,o=7){let a=et(...t),l=et(...n),c=a.clone().lerp(l,.5),h=me(i,e,c.x,c.y,c.z,s,a.distanceTo(l),r,o);return h.quaternion.setFromUnitVectors(et(0,1,0),l.sub(a).normalize()),h}function sn(i,e,t,n,s=n,r=7){for(let o=1;o<t.length;o++)Ue(i,e,t[o-1],t[o],n+(s-n)*(o-1)/(t.length-1),n+(s-n)*o/(t.length-1),r)}function We(i){let e=0,t=[];i.traverse(u=>{u.isMesh&&(t.push(u),e+=u.geometry.attributes.position.count)});let n=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e*3),o=et(),a=new dt,l=new nt;i.updateWorldMatrix(!0,!0);let c=i.matrixWorld.clone().invert(),h=0;for(let u of t){a.multiplyMatrices(c,u.matrixWorld),l.getNormalMatrix(a);let{position:d,normal:f,color:g}=u.geometry.attributes,x=u.userData.pigment;for(let m=0;m<d.count;m++)o.fromBufferAttribute(d,m).applyMatrix4(a),o.toArray(n,h),o.fromBufferAttribute(f,m).applyNormalMatrix(l).toArray(s,h),g?o.fromBufferAttribute(g,m).toArray(r,h):x.toArray(r,h),h+=3}if(i.clear(),e){let u=new wt;for(let[d,f]of Object.entries({position:n,normal:s,color:r}))u.setAttribute(d,new Jt(f,3));Kt(i,u,dp)}return i}var af;function Po(i,e,t,n,s,r=s){if(!af){let a=document.createElement("canvas");a.width=a.height=64;let l=a.getContext("2d"),c=l.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(40,18,24,.56)"),c.addColorStop(.55,"rgba(51,26,21,.22)"),c.addColorStop(1,"rgba(61,42,40,0)"),l.fillStyle=c,l.fillRect(0,0,64,64),af=new It({map:new An(a),transparent:!0,depthWrite:!1})}let o=Kt(i,new nn(s,r),af,e,t,n);return o.castShadow=o.receiveShadow=!1,o.rotation.x=-Ee/2,o}function oh(i){i.traverse(e=>e.geometry?.dispose()),i.removeFromParent()}var Li="#68412b",Fs="#e4ac51",Os="#ffe3b7",ah="#275f62",tv="#ad4932";var Gt=vt(422),Zn=i=>i[Math.floor(Gt()*i.length)];function ch(i){let e=new Map;return{leaf(t,n,s,r,o,a,l,c){e.has(c)||e.set(c,[]);let h=[t,n,s],u=[t+o*Q(r),n+l,s+o*N(r)],d=[t+.45*o*Q(r),n+l*.48+a*.48,s+.45*o*N(r)];for(let f of[-1,1]){let g=[d[0]-f*a*N(r),d[1]-a*.65,d[2]+f*a*Q(r)];e.get(c).push(h,d,g,d,u,g)}},finish(){for(let[t,n]of e)rt(i,t,n)}}}function lh(i,e,t,n,s=1){let r=ch(i);for(let o=0;o<15;o++){let a=o*2.4,l=(.16+Gt()*.46)*s,c=(.17+Gt()*.44)*s,h=e+c*N(a),u=n+c*Q(a);Ue(i,"#585c20",[e,t-.1*s,n],[h,t+l,u],s*.021,s*.009,4);for(let d=0;d<9;d++){let f=.32+Gt()*.7;r.leaf(e+f*(h-e),t+f*l,n+f*(u-n),a+d*2.4,.24*s,.072*s,s*(Gt()-.34)*.29,Zn(["#788035","#99a349","#405a29"]))}for(let d=0;d<4;d++){let f=d*1.57+a,g=Zn(["#b62c54","#e34667","#ef6984","#c93979"]);for(let x=0;x<3;x++)r.leaf(h+N(f)*s*.1,t+l,u+Q(f)*s*.1,x*2.094+f,.117*s,.062*s,.1*s,g)}}r.finish()}function hh(i,e,t,n){let s=ne(i,e,0,t);s.scale.setScalar(n);let r=ch(s),o="#715038";Yn(s,o,[[0,.36,.31],[.3,.22,.21,.055],[1.07,.168,.19,.24,.09],[1.7,.19,.15,-.03,.04],[2.48,.1,.09,.12,.1]],8);for(let a=0;a<7;a++){let l=a*2.4,c=N(l),h=Q(l),u=1+Gt()*.49;sn(s,a%2?o:"#886043",[[.65*c,.024,.65*h],[.19*c,.24,.18*h],[.24+.129*c,1.1,.075+.14*h],[.11*c,1.57,.09*h]],.09,.046,5);let d=[u*c,2.3+Gt()*.71,u*h];sn(s,o,[[0,1.58,.04],[c*.52,1.87,h*.54],[c*1.03,2.02+Gt()*.14,h*.96],d],.145,.055,6);for(let f=0;f<4;f++){let g=l+1.75*f,x=f?.48:0,m=d[0]+x*N(g),p=d[2]+x*Q(g),y=d[1]+Gt()*.45;ie(s,Zn(["#576636","#66743b","#788443"]),m,y,p,.64,.43,.58).rotation.set(g,.4*f,l*.17),ie(s,Zn(["#8b984d","#98a454","#b0af65"]),m-.1,y+.275,p,.59,.347,.56).rotation.y=g;for(let v=0;v<35;v++){let M=v*2.4+g,S=Gt()*1.9-1,A=Math.sqrt(1-S*S),E=m+.42*A*Q(M),b=y+.11+S*.4,w=p+.42*A*N(M);r.leaf(E,b,w,M,.21+Gt()*.22,.076,(S-.16)*.32,S>0?Zn(["#a2ad64","#b7bb71","#859452"]):Zn(["#68773c","#819047","#485d37"]))}}}for(let a=0;a<4;a++){let l=.61*Q(a*1.57),c=3.22+Gt()*.33,h=.61*N(a*1.57);ie(s,"#91a053",l,c,h,.8,.56,.71);for(let u=0;u<62;u++){let d=u*2.4,f=Math.sqrt(Gt());r.leaf(l+.63*f*Q(d),c+.44*Math.sqrt(1-f*f),h+.55*f*N(d),d,.27,.091,.18-.21*f,Zn(["#869447","#aec16b","#abb763"]))}}r.finish()}function uh(i,e){me(i,Li,0,.5,0,.138,1,.092,7);let t=ch(i);for(let n=0;n<10;n++){let s=n/10,r=.5*(1-s*s)+.06,o=.84+(e-1)*s;ie(i,s<.4?"#364f35":"#526936",0,o,0,r,e*.131,r).rotation.y=n;for(let a=0;a<18;a++){let l=a*2.4+n;t.leaf(r*.69*Q(l),o,r*.69*N(l),l,r*.38,.116,e*.108,Zn(["#667d45","#536a37","#405a32"]))}}t.finish()}function pp(i,e,t,n,s){let r=Zn([ah,"#406866","#82412c","#4b6c75"]);for(let a=0;a<4;a++){let l=a%2?n:e,c=ne(i,0,0,0,a*Ee/2),h=ne(c,0,0,(a%2?e:n)/2),u=Math.max(1,Math.floor(l/2.8));for(let d=0;d<u;d++){let f=a?(d+.5)*l/u-l/2:e*.225;if(!a&&(d||s%4===0||e<4.7))continue;let g=ne(h,f,t>4.8?3.55:2.32,.015);Y(g,"#392923",0,0,0,1.03,1.22,.07);for(let x of[-1,1]){Y(g,Os,x*.555,0,.024,.098,1.3,.159),Y(g,Li,x*.22,0,.049,.051,1.21,.05);let m=ne(g,x*.59,0,.123,x*(-.19-Gt()*.49));for(let p=0;p<4;p++)Y(m,r,x*(.063+p*.115),0,0,.108,1.15,.07);for(let p of[-1,1])Y(m,Li,x*.244,.388*p,.04,.475,.065,.056)}Y(g,"#c9a57c",0,.635,.08,1.32,.11,.27),Y(g,Os,0,-.63,.091,1.36,.131,.36),(s+d+a)%3===0&&(Y(g,tv,0,-.444,.195,.93,.278,.25),lh(g,0,-.315,.202,.52))}if(a%2===0){for(let d=-e/2+.2;d<e/2;d+=.58)Y(h,Li,d,t-.195,.145,.128,.175,.41);Y(h,Li,0,t-.088,.095,e+.23,.113,.258)}for(let d=0;d<l*1.9;d++){let f=(Gt()-.5)*(l-.5),g=.38+Gt()*.53;Y(h,Zn(["#a75037","#bb6744","#be7551"]),f,g,.025,.09+Gt()*.27,.043+Gt()*.117,.005+d*42e-5)}}let o=ne(i,-Math.min(.195*e,e/2-1.36),0,n/2);for(let a of[-1,1]){for(let l of[.83,2.46]){Y(o,"#493932",.602*a,l,.171,.544,.069,.03);for(let c of[.43,.79])ie(o,Fs,c*a,l,.193,.034)}me(o,"#4e3120",a*.196,1.552,.162,.128,.028,.128,12).rotation.x=Ee/2;for(let l=0;l<9;l++){let c=h=>[a*.196+.082*N(h*Oe/9),1.47+.101*Q(h*Oe/9),.241];Ue(o,Fs,c(l),c(l+1),.016,.016,4)}}if(Y(o,r,0,3.08,.36,2.12,.113,.042),Y(o,Fs,0,3.08,.397,.173,.173,.04).rotation.z=Ee/4,s%3===1){let a=ne(i,e*.41,0,n*.5+.27);sn(a,Li,[[0,0,0],[-.17,1.6,0],[0,2.8,0],[-.48,t-.36,0],[-2.35,t-.42,0]],.056,.018,5);for(let l=0;l<7;l++)lh(a,-.41*l,t-.75-.42*N(l*.8),0,.61)}}function mp(i,e){for(let t=-5;t<=5;t++){let n=t*.311,s=t%2?e:"#ffe3b8",r=[],o=(l,c)=>[n+l*.1555,2.74-Math.abs(c)*.082-.084*N(Math.abs(c)*Ee/5),c*.2],a=(l,c,h,u)=>r.push(l,c,h,l,h,u);for(let l=-5;l<5;l++)a(o(-1,l),o(1,l),o(1,l+1),o(-1,l+1));for(let l=0;l<6;l++){let c=u=>[n+.1555*(u/3-1),2.123-.109*N(u*Ee/6),1.016],h=u=>[n+.1555*(u/3-1),2.33,1];a(h(l),h(l+1),c(l+1),c(l)),Ue(i,"#efb767",c(l),c(l+1),.009,.009,4)}rt(i,s,r)}for(let t of[-1,1]){Ue(i,Li,[-1.76,2.29,t*.982],[1.76,2.29,t*.982],.04);for(let n of[-1,1]){Ue(i,Li,[1.426*t,2.24,.661*n],[1.68*t,2.29,.977*n],.037);for(let s=0;s<3;s++)me(i,"#d9aa68",1.43*t,2.15+.034*s,.658*n,.066,.026,.066,8)}}}function Bs(i,e,t,n=1){let s=ne(i,e,0,t);s.scale.setScalar(n);let r=(o,a,l)=>[a*N(o),l,a*Q(o)];for(let o=0;o<14;o++){let a=o*Oe/14,l=a+.438,c=(h,u,d,f)=>[r(a,h,u),r(l,h,u),r(l,d,f),r(l,d,f),r(a,d,f),r(a,h,u)];rt(s,Zn(["#97572c","#b37239","#c8884e"]),[...c(.365,0,.43,.52),...c(.43,.52,.365,1.04)])}me(s,Li,0,.52,0,.354,1.024,.354,14);for(let o of[.093,.31,.77,.967])me(s,"#484345",0,o,0,.384+.124*Math.min(o,1.04-o),.065,void 0,14);for(let o=-2;o<=2;o++)Y(s,"#b57b44",0,1.04,o*.124,Math.sqrt(.47-(o*.25)**2),.021,.116)}function is(i,e,t,n,s){for(let r=0;r<3;r++){let o=Array.from({length:19},(a,l)=>[e+N(l*Oe/18)*s,t+r*.036,n+Q(l*Oe/18)*s]);sn(i,"#d3a161",o,.024,.023,5)}}function zs(i,e,t,n=3.31){let s=ne(i,e,0,t);for(let[r,o,a,l]of[[.12,.419,.24,"#d6ad7c"],[.29,.363,.104,Os],[.393,.315,.12,ah],[n-.31,.299,.144,ah],[n-.18,.371,.096,Os],[n-.067,.424,.127,"#d2a46c"]])Y(s,l,0,r,0,o*2,a,o*2);me(s,"#d7bc93",0,n/2,0,.273,n-.544,.231,14);for(let r=0;r<12;r++){let o=r*Oe/12;Ue(s,Os,[.264*N(o),.45,.264*Q(o)],[.233*N(o),n-.39,.233*Q(o)],.037,.031,5)}for(let r of[.49,n-.456])me(s,Fs,0,r,0,.313,.043)}function gp(i,e){let t=ne(i,0,0,0,-e*.36);me(t,"#ad8d65",0,.15,0,.265,.3,.205,8),me(t,Li,0,1.745,0,.052,3.46,.044,8),ie(t,Fs,0,3.527,0,.093,.158,.093),Ue(t,Fs,[-.077*e,3.29,0],[1.08*e,3.29,0],.039);for(let s=0;s<8;s++){let r=(h,u)=>[e*(.119+.111*h),3.308-u,.044*Q(h*Ee/2)],o=r(s,0),a=r(s+1,0),l=r(s,1.61-Math.abs(4-s)*.082),c=r(s+1,1.61-Math.abs(3-s)*.082);rt(t,s%2?"#235985":"#21547f",[o,a,l,l,a,c]);for(let[h,u]of[[o,a],[l,c]])Ue(t,Fs,h,u,.019,.019,4)}let n=ne(t,e*.56,2.56,0);for(let s of[-1,1]){Y(n,"#ffdb80",0,0,s*.055,.166,.166,.021).rotation.z=Ee/4;for(let r of[-1,1])for(let o=0;o<3;o++)ie(n,"#ffe19e",r*(.161+.035*o),.02+o*.073,s*.061,.132,.035,.016).rotation.z=r*.36}}function xp(i,e,t){let n=ch(i);for(let s=0;s<110;s++){let r=Gt()*Oe,o=Math.sqrt(Gt()),a=e*o*N(r),l=t*o*Q(r);if(s%3===0)ie(i,Zn(["#b29b77","#ccb994","#bda983"]),a,.032,l,.096,.082,.15);else for(let c=0;c<8;c++)n.leaf(a,0,l,c*2.4,.087+Gt()*.18,.046,.128+Gt()*.25,Zn(["#9da043","#997f2c","#c6b448","#758031"]))}n.finish()}function yp(i){for(let e of[-3.33,-1.995,-.663,.663,1.995,3.33])zs(i,e,0,4.07);Y(i,ah,0,4.19,0,7.97,.239,.88);for(let e=-11;e<=11;e++)Y(i,Os,.34*e,4.19,.464,.089,.248,.12);Y(i,Os,0,4.426,0,8.24,.23,.99);for(let e of[-1,1]){rt(i,"#b6593c",[[-4,4.53,.39*e],[4,4.53,.39*e],[0,5.76,.39*e]]);for(let t of[-1,1])Ue(i,Os,[0,5.78,e*.425],[4.14*t,4.487,e*.425],.138,.133,8)}for(let e=-2;e<=2;e++)ie(i,Fs,e*.85,4.882,.404,.214,e===0?.286:.163,.065,!0)}var Wa=class i extends _t{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new tn;let n=this,s=t.color!==void 0?new qe(t.color):new qe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Un,u=new V,d=new V,f=new V,g=new dt,x=new V(0,0,-1),m=new St,p=new V,y=new V,_=new St,v=new dt,M=this.camera,S=new ti(r,o,{samples:c,type:ks}),A=new Tn({name:l.name!==void 0?l.name:"unspecified",uniforms:eh.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=S.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=v,this.material=A,this.onBeforeRender=function(E,b,w){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),g.extractRotation(w.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),y.subVectors(d,x),y.reflect(u).negate(),y.add(d),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(g),M.up.reflect(u),M.lookAt(y),M.far=w.far,M.updateMatrixWorld(),M.projectionMatrix.copy(w.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(M.projectionMatrix),v.multiply(M.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(M.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=M.projectionMatrix;_.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],_.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],_.z=-1,_.w=(1+I.elements[10])/I.elements[14],m.multiplyScalar(2/m.dot(_)),I.elements[2]=m.x,I.elements[6]=m.y,I.elements[10]=m.z+1-a,I.elements[14]=m.w,n.visible=!1;let F=E.getRenderTarget(),D=E.xr.enabled,B=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(S),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(b,M),E.xr.enabled=D,E.shadowMap.autoUpdate=B,E.setRenderTarget(F);let k=w.viewport;k!==void 0&&E.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};Wa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Ar=-.68;function dh(i,e,t){return Ar+.056*N(1.45*i+.66*e-t*1.6)+.034*N(2.5*e-.75*i-t*1.95)+.016*Q(4.1*i+2.9*e+t*2.3)}var nv={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},clock:{value:0},wake:{value:new St}},vertexShader:`
 uniform float clock;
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
  pos.z=tide(world.xz,clock);world.y+=pos.z;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
 }`,fragmentShader:`
 uniform float clock;
 uniform sampler2D tDiffuse;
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
  float r=ripple(p,t);
  N=normalize(N+vec3(.088*r,0.,.094*ripple(p.yx,t*.8)));
  float grazing=pow(1.-max(dot(N,view),0.),3.);
  vec2 uv=reflected.xy/reflected.w;
  vec3 mirrored=texture2D(tDiffuse,clamp(uv+.041*N.xz,0.002,.998)).rgb;
  float coast=-p.x-5.5+.97*smoothstep(21.,34.,abs(p.y+1.));
  float deep=smoothstep(.0,16.,coast+r+.7*sin(p.x*1.34+p.y));
  vec3 col=mix(vec3(.005,.364,.361),vec3(.003,.088,.16),deep)*(.92+.16*r+N.x*.29);
  col=mix(col,mirrored,.115+grazing*.76);
  float highlight=max(0.,dot(reflect(-view,N),normalize(vec3(-.46,.65,-.47))));
  col+=vec3(1.,.89,.62)*(pow(highlight,168.)*.28+pow(highlight,890.)*1.45);
  vec2 d=p-wake.xy;
  float along=-dot(d,wake.zw);
  float across=abs(dot(d,vec2(-wake.w,wake.z)));
  float trace=abs(across-(.53+along*.31))+.11*r;
  float foam=(1.-smoothstep(.02,.24,trace))*smoothstep(-1.6,.3,along)*(1.-smoothstep(.2,5.,along))*length(wake.zw);
  foam+=1.-smoothstep(.04,.29,coast+.135*r+.08*sin(p.y*4.+t));
  col=mix(col,vec3(.78,.99,.94),clamp(foam*.61,0.,.8));
  col=mix(col,vec3(.64,.826,.86),smoothstep(25.,67.,distance(cameraPosition,world)));
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`};function iv(){let i=new nn(2,2,168,168),e=i.attributes.position,t=n=>24*n+52*n**7;for(let n=0;n<e.count;n++)e.setXY(n,Math.min(11.42,t(e.getX(n))),1.7*t(e.getY(n)));return i}function vp(i){let e=new Wa(iv(),{textureWidth:640,textureHeight:384,shader:nv,clipBias:.001,multisample:0});return e.rotation.x=-Ee/2,e.position.set(-16,Ar,0),e.raycast=()=>{},e.geometry.computeBoundingSphere(),i.add(e),(t,n,s,r)=>{e.visible=r.x<45;let{clock:o,wake:a}=e.material.uniforms;o.value=t;let l=n.rotation.y;a.value.set(n.position.x,n.position.z,N(l)*s,Q(l)*s)}}var Di="#744128",Do="#c88243",Xa="#874420",Lo="#e8ae5b",_p="#22435a",qa="#aa3524",fh="#ffedbd";function Uo(i,e,t,n,s=1,r=!1){let o=ne(i,e,Ar,t,n),a=ne(o);o.scale.setScalar(s);let l=[[-2.19,.018,.81],[-1.86,.374,.55],[-1.36,.628,.446],[-.65,.739,.407],[.27,.749,.401],[1.09,.69,.424],[1.68,.47,.487],[2.19,.095,.691],[2.35,.025,.93]];for(let c=1;c<l.length;c++){let[h,u,d]=l[c-1],[f,g,x]=l[c];for(let m of[-1,1]){let p=[0,-.393,h*.84],y=[0,-.393,f*.84];for(let[M,S,A]of[[.68,.41,Di],[.87,.63,Xa],[.94,.73,Do],[.97,.8,_p],[1,.93,qa],[1,1,Lo]]){let E=[u*M*m,-.393+(d+.393)*S,h*(.84+.16*S)],b=[g*M*m,-.393+(x+.393)*S,f*(.84+.16*S)];rt(a,A,[p,y,E,E,y,b]),p=E,y=b}Ue(a,Do,p,y,.048);let _=[u*.94*m,.22,h*.954],v=[g*.94*m,.22,f*.954];rt(a,Di,[p,y,v,v,_,p]),rt(a,"#be804c",[_,v,[0,.22,f*.954],[0,.22,h*.954],_,[0,.22,f*.954]]),Ue(a,Di,[0,.223,h*.954],_,.009)}}for(let c of[-1,1])Y(a,Do,0,.344,c*1.19,1.24,.086,.32),ie(a,fh,c*.325,.285,1.855,.056,.089,.133,!0),ie(a,_p,c*.357,.287,1.864,.047,.068,.071);sn(a,Xa,[[0,.57,-2.085],[0,1.176,-2.235],[0,1.304,-2.08],[0,1.235,-1.93]],.113,.041),is(a,0,.25,-.805,.213);for(let c of[-1,1]){for(let h of[-1.19,1.19])me(a,Lo,c*.49,.391,h,.032,.017,.032,7),Ue(a,Di,[c*.508,.241,h],[c*.554,.324,h],.036);for(let[h,u,d]of l.slice(2,-2))ie(a,Lo,c*(u+.01),d-.078,h*.98,.023)}if(r){for(let c=0;c<4;c++)me(a,Do,0,.48+.041*c,0,.11,.031);for(let c=0;c<=9;c++){let h=u=>[(c/9-.5)*(2.9-u*.062),3.4-u*.269,.408*N(u*Ee/8)+.05*u+.011];Ue(a,Di,h(0),[h(0)[0],3.486,0],.019);for(let u=0;u<8;u++)Ue(a,"#d59c61",h(u),h(u+1),.009,.009,4)}me(a,Xa,0,2,0,.083,3.8,.047),me(a,Lo,0,3.85,0,.104,.114),Ue(a,Xa,[-1.75,3.42,0],[1.75,3.42,0],.045);for(let c=0;c<9;c++)for(let h=0;h<8;h++){let u=(d,f)=>[(d/9-.5)*(2.9-f*.062),3.4-f*.269,.408*N(f*Ee/8)+.05*f];rt(a,[qa,fh,fh][c%3],[u(c,h),u(c+1,h),u(c,h+1),u(c,h+1),u(c+1,h),u(c+1,h+1)])}for(let c of[-1,1])Ue(a,Di,[0,3.74,0],[0,.651,c*2.11],.014),Ue(a,Di,[1.45*c,3.42,0],[.64*c,.41,-.98],.014),Ue(a,Di,[1.203*c,1.248,.4],[.56*c,.41,1.24],.014);rt(a,qa,[[0,3.71,0],[0,3.48,0],[0,3.61,-.89]])}else for(let c of[-1,1])Ue(a,Di,[.48*c,.39,-1.55],[.49*c,.394,.87],.024),Y(a,Lo,.49*c,.395,1.09,.122,.045,.58);return We(a),o}function bp(i,e){let{x:t,z:n}=i.position,s=i.rotation.y,r=(o,a)=>dh(t+o*Q(s)+a*N(s),n-o*N(s)+a*Q(s),e);i.position.y=(r(0,0)*2+r(0,-1)+r(0,1))/4,i.rotation.order="YXZ",i.rotation.z=(r(.5,0)-r(-.5,0))*.59,i.rotation.x=(r(0,-1)-r(0,1))*.43}function Mp(i){let e=ne(i,0,.22,1.06),t=ne(e);me(t,Di,0,1.42,0,.052,2.84,.031),me(t,Lo,0,2.84,0,.065,.094);for(let r=0;r<3;r++)me(t,Do,0,.2+r*.054,0,.066,.035);We(t);let n=ne(e,0,0,.029);Ue(n,Xa,[-1.13,1.49,0],[.872,3.266,0],.032);for(let r=0;r<10;r++){let o=(a,l)=>{let c=a/10;return[-1.023+c*1.831,1.591+1.596*c*l,.232*N(l*Ee)*N(Ee*c*.76)]};for(let a=0;a<6;a++){let l=a/6,c=(a+1)/6;rt(n,r%3?fh:qa,[o(r,l),o(r+1,l),o(r+1,c),o(r+1,c),o(r,c),o(r,l)])}}Ue(n,Do,[-1.03,1.588,0],[.818,1.588,0],.023),rt(n,qa,[[.827,3.241,0],[.782,3.04,0],[1.362,3.122,.16]]),We(n);let s=0;return(r,o,a)=>{s=at(s+(a?o:-o)*1.8,0,1),e.visible=s>0,e.scale.y=Math.max(.001,s*s*(3-2*s)),n.rotation.y=.423+.081*N(r*2)}}function Sp(i,e,t){let n=new Na,s=new Un(et(0,1,0),0),r=[...i.targets.values()].map(l=>l.root);r.push(e);function o(l,c){n.setFromCamera({x:l/innerWidth*2-1,y:1-c/innerHeight*2},t);let h=n.intersectObjects(r,!0);for(let u of h){let d=u.object;if(!d.visible||d.material.transparent&&!d.userData.targetId)continue;for(;d&&d!==e&&!d.userData.targetId;)d=d.parent;if(!d)continue;if(d===e)return{id:"self"};let f=i.targets.get(d.userData.targetId);if(f.root.visible)return f}}function a(l,c,h){if(n.setFromCamera({x:l/innerWidth*2-1,y:1-c/innerHeight*2},t),!h){let d=n.intersectObjects(i.ground,!1)[0]?.point;if(d)return[d.x,d.z]}s.constant=h?-Ar:0;let u=n.ray.intersectPlane(s,et());return u?[u.x,u.z]:null}return(l,c,h,u)=>{let d=a(l,c,u);if(!d)return[];if(u)return[{verb:"sail",label:"Sail here",point:d},{verb:"board",label:"Return to dock"}];let f=o(l,c);if(!f||f.kind==="mosaic"){let y=h?23:10;for(let _ of i.talk){let v=et(_.point[0],_.root.position.y+_.height*.53,_.point[1]).project(t),M=(v.x+1)*innerWidth/2,S=(1-v.y)*innerHeight/2,A=Math.hypot(M-l,S-c);A<y&&v.z<1&&o(M,S)===_&&(y=A,f=_)}}let g={verb:"walk",label:"Walk here",point:d};if(!f)return d[0]<-5.6&&!oa(...d)?[{verb:"board",label:"Board",name:"Nikos\u2019s skiff"}]:[g];if(f.id==="self")return[{verb:"edit",label:"Edit character"},g];let x=(y,_)=>({verb:y,label:_,id:f.id,name:f.name}),m=f.verbs.map(y=>x(y,{talk:"Talk to",pet:"Pet",trade:"Trade at"}[y]??f.verb));f.kind&&f.kind!=="mosaic"&&(g.point=f.point.slice()),f.height&&(g.point=f.point.slice());let p=x("examine","Examine");return!m.length&&f.kind!=="mosaic"?m.push(p,g):m.push(g,p),m}}function sv(i,e,t,n,s){let r=Math.cos(t),o=Math.sin(t);return[n[0]+(i*r+e*o)/s,n[1]+(e*r-i*o)/s]}function cf(i){return{line:(n,s,r)=>{i.beginPath();for(let o of n)i.lineTo(...o);i.strokeStyle=s,i.lineWidth=r,i.stroke()},circle:(n,s,r,o,a,l=1)=>{i.beginPath(),i.arc(n,s,r,0,2*Math.PI),i.fillStyle=o,i.fill(),a&&(i.lineWidth=l,i.strokeStyle=a,i.stroke())}}}function wp(i,e){let t=i.getContext("2d"),n=i.width/2,{circle:s,line:r}=cf(t),o,a,l,c=rv(e),h=document.createElement("canvas");h.width=h.height=i.width;let u=h.getContext("2d");u.translate(n,n),cf(u).circle(0,0,n,"#15292b");for(let g=0;g<72;g++)u.rotate(Math.PI/36),u.fillStyle=g%3?"#aa8653":"#ffe0a0",u.fillRect(-1.5,190,3,g%3?6:11);function d(g,x,m,p,y,_){if(o=[g.x,g.z],a=x,l=y?6:8.4,t.save(),t.translate(n,n),t.rotate(x),t.drawImage(h,-n,-n),t.save(),s(0,0,182,"#569e9a","#eac17d",4),t.clip(),t.scale(l,l),t.translate(-g.x,-g.z),t.drawImage(c,-16,-80,144,160),t.save(),t.translate(e.boat.position.x,e.boat.position.z),t.rotate(-e.boat.rotation.y),t.beginPath(),t.ellipse(0,0,.72,1.94,0,0,Math.PI*2),t.fillStyle="#8a5031",t.fill(),t.strokeStyle="#ffe7a2",t.lineWidth=.16,t.stroke(),t.restore(),!y)for(let[v,M]of Object.entries(Xt)){t.save(),t.translate(...M.point),t.rotate(-x-.42);let S=v===ea(_)?"#ffe180":"#f2ffef";t.fillStyle=S,t.strokeStyle="#16474a",t.lineWidth=.14,t.beginPath(),t.moveTo(-.56,-.32),t.lineTo(-.56,.32),t.lineTo(-.25,.1),t.quadraticCurveTo(.15,.48,.61,0),t.quadraticCurveTo(.15,-.48,-.25,-.1),t.closePath(),t.stroke(),t.fill(),t.restore()}for(let v of e.talk)s(...v.point,4.6/l,"#ffdc52","#492d1f",2.8/l);p.length&&(t.setLineDash([5/l,6/l]),r([o,...p],"#a03223",3.6/l),t.setLineDash([]),s(...p.at(-1),7/l,"#ba3924","#fff6cd",3/l)),t.restore(),t.save(),t.translate(0,-169),t.rotate(-x),s(0,0,21,"#8e3927","#efd294",2.5),t.fillStyle="#fff3c0",t.font="26px Cinzel",t.textAlign="center",t.fillText("N",0,9),t.restore(),t.rotate(-m),t.beginPath(),t.moveTo(0,18),t.lineTo(-12,-11),t.lineTo(0,-6),t.lineTo(12,-11),t.closePath(),t.lineWidth=4,t.strokeStyle="#162629",t.stroke(),t.fillStyle="#fffbe0",t.fill(),t.restore()}function f(g){let x=i.getBoundingClientRect(),m=(g.clientX-x.left)/x.width*i.width-n,p=(g.clientY-x.top)/x.height*i.height-n;return Math.hypot(m,p)>182?null:sv(m,p,a,o,l)}return{draw:d,pick:f}}function rv(i){let e=document.createElement("canvas");e.width=1440,e.height=1600;let t=e.getContext("2d"),{circle:n,line:s}=cf(t);t.scale(10,10),t.translate(16,80),t.fillStyle="#98a361",t.fillRect(an.west,-80,134,160),t.fillStyle="#747849",t.fillRect(an.east,-80,18,160),t.fillRect(an.west,-80,116,12),t.fillRect(an.west,68,116,12),t.lineJoin=t.lineCap="round";for(let[f,g]of $o.entries())s(g,"#e5c58b",f<4?2.87:1.98);for(let[f,g,x,m]of jo)t.fillStyle="#d9a33c",t.fillRect(f-x/2,g-m/2,x,m);for(let[f,g,x]of Yr)s([[f,g-x/2],[f,g+x/2]],"#5d7638",1.13);let r=Array.from({length:161},(f,g)=>[Nt.x+.45*Math.sin((g-80)*.36)+.32*Math.cos((g-80)*.68),g-80]);s(r,"#799853",7),s(r,"#4a9e9e",5.64);for(let f of Nt.crossings)s([[70.5,f],[79.5,f]],"#864728",4.05),s([[70.5,f],[79.5,f]],"#dfac69",3.54);for(let[f,g,x,m]of i.landmarks??[])n(f,g,x,m,"#65482d",.1);let{west:o,east:a,north:l,south:c}=Lt,h=a-o,u=c-l;t.lineJoin="round";for(let f=1;f<5;f++)s([[o-f*.43,-80],[o-f*.43,80]],"#a3d9b788",.093);t.fillStyle="#edd1a1",t.fillRect(o,l,h,u),t.strokeStyle="#734f3a",t.lineWidth=.15,t.strokeRect(o,l,h,u);for(let f=0;f<13;f++)t.fillStyle=f%2?"#bc8755":"#ce9962",t.fillRect(-10+f*.35,-4.72,.35,2.24);t.strokeRect(-10,-4.72,4.55,2.24);let d=[[o,l],[a,l],[a,c],[o,c]];s(d,"#936844",.77),s(d,"#d3ac7b",.47);for(let[f,g]of Jo){let x=f===a;t.fillStyle="#e8c790",t.fillRect(f-(x?.59:1.97),g-(x?1.97:.59),x?1.18:3.94,x?3.94:1.18);for(let m of[-1,1])n(f+(x?0:m*2.14),g+(x?m*2.57:0),.49,"#e9c094","#a46949",.19)}for(let f of hl)s(f,"#fff0c4",2.09);n(41,8.5,4,"#d79956","#926640",.26);for(let f of i.targets.values()){let[g,x]=f.point;if(t.save(),t.translate(g,x),f.kind==="house"||f.kind==="fruit"||f.kind==="fish"){let m=f.w-.17,p=f.d-.17;if(t.fillStyle="#ad5436",t.fillRect(-m,-p,m*2,p*2),t.strokeStyle="#753f2e",t.lineWidth=.13,t.strokeRect(-m,-p,m*2,p*2),t.fillStyle="#da8450",t.fillRect(-m+.08,-p+.08,m*2-.16,p-.08),f.kind==="house")s([[-m,-p],[0,0],[m,-p]],"#e8a062",.09);else for(let y=-m+.19;y<m;y+=.5)t.fillStyle="#ffe7b5",t.fillRect(y,-p,.22,p*2)}if(f.kind==="temple"){t.fillStyle="#cda876",t.fillRect(-4,-.68,8,1.36);for(let m=0;m<6;m++)n(m*1.33-3.33,0,.38,"#fff2c5","#9c7d5a",.1)}if(f.kind==="cypress"&&n(0,0,.62,"#596d3a"),f.kind==="banner"&&n(0,0,.25,"#235985","#f5d295",.083),f.id==="arch"){s([[-1.81,0],[1.81,0]],"#cc9560",.54);for(let m of[-1,1])n(m*1.8,0,.46,"#f8e5bd","#8d6032",.13)}f.id==="counter"&&(t.fillStyle="#397367",t.fillRect(-1.58,-.96,3.16,1.48)),f.kind==="tree"&&n(0,0,.93,"#889451","#626637",.13),f.kind==="fountain"&&(n(0,0,1.49,"#52a5a4","#976941",.16),n(0,0,1.22,"#61b6b5","#f6e0ae",.16),n(0,0,.45,"#ffeab0")),f.kind==="mosaic"&&n(0,0,1.44,"#ecd09d","#b8794e",.15),f.kind==="crate"&&(t.fillStyle="#ab784f",t.fillRect(-.42,-.42,.84,.84)),t.restore()}return e}function ov(i,e){let t=[],n=.08;for(let s of i.toLowerCase().match(/[a-z’]+|[.,!?…—]/g)??[]){if(!/[a-z]/.test(s)){n+=s===","?.14:.24;continue}let r=s.match(/[aeiouy]+/g)??["a"];for(let o of r){let a=e==="shout"?.29:.143+Math.min(2,s.length/5)*.056;t.push({at:n,length:a,round:/[ou]/.test(o),size:/[aou]/.test(o)?1:.67}),n+=a}n+=/^[bmp]/.test(s)?.075:.023}return s=>{let r=t.find(a=>a.at<=s&&s<a.at+a.length);if(!r)return[0,0];let o=N(Math.PI*(s-r.at)/r.length);return[o*r.size*(e==="quiet"?.44:e==="shout"?1.36:1),r.round?o:0]}}var yi=i=>at(i,0,1);function av(i){let e=i.getObjectByName("Portrait"),t=e.children[0],n=t.geometry=t.geometry.clone(),s=n.attributes.position,r=i.userData.unit,o=e.userData.lips,a=[],l=[],c=new wt,h=new Ke(new Float32Array(o.length*6),3);c.setAttribute("position",h);for(let d=0;d<o.length-1;d++){let f=d*2;a.push(f,f+1,f+2,f+2,f+1,f+3)}c.setIndex(a);let u=new _t(c,new It({color:"#471e1c",side:Ht}));u.frustumCulled=!1,i.add(u);for(let d=0;d<s.count;d++){let f=s.getX(d),g=s.getY(d),x=s.getZ(d),m=g/r,p=Math.abs(f)/r,y=x/r,_=yi((-m-86)/25)*yi((y+12)/98),v=yi((61-p)/31)*yi((y-138)/11)*yi((36-Math.abs(m+98))/15),M=yi((y-119)/9)*yi((m-17)/11)*yi((70-m)/15)*yi((p-15)/12);(_||v||M)&&l.push({i:d,x:f,y:g,z:x,jaw:_,lip:v,brow:M})}return{dispose(){n.dispose(),c.dispose(),u.material.dispose()},set(d,f,g,x){for(let m of l){let p=d*(m.jaw*14+m.lip*4);s.setXYZ(m.i,m.x*(1-m.lip*f*.24),m.y+r*(m.brow*(x*(m.x<0?1:.52)+6*yi((78-Math.abs(m.x)/r)/46))+g*m.lip*(Math.abs(m.x)/r)*.22-p),m.z+r*(m.lip*f*5-m.jaw*d*1.5))}s.needsUpdate=!0,o.forEach(([m,p,y],_)=>{let v=N(Math.PI*_/(o.length-1)),M=m*(1-f*.26*v),S=p+r*(2+g*Math.abs(m)/r*.2);h.setXYZ(_*2,M,S,y+r*(4+f*6)),h.setXYZ(_*2+1,M,S-r*(d*22+3)*v,y+r*(5+f*6))}),h.needsUpdate=!0}}}function Tp(i){let e=new ji,t=new Qi(-1,1,1,-1,.01,10),n=new mi("#fff3d6",2.56);n.position.set(-3,4,5);let s=new mi("#ffcd7f",3);s.position.set(2,1,-3),e.add(n,s,new Ki("#fff8f2","#e2a080",1.72));let r=matchMedia("(prefers-reduced-motion: reduce)"),o,a,l,c,h,u,d,f,g,x,m;function p(){l?.dispose(),a?.removeFromParent(),c=l=a=u=null}function y(v,M,S){if(o||(o=new Ro({canvas:i,antialias:!0,alpha:!0}),o.setSize(256,256,!1)),u!==v){p(),u=v,a=v.root.clone(),e.add(a),a.position.set(0,0,0),a.rotation.set(0,M.who==="you"?-.245:.245,0),c=a.getObjectByName("Head"),c&&(l=av(c),h=c.getObjectByName("Lids"),m=c.userData.unit);let A=c?c.getWorldPosition(et()):et(0,.28,0),E=c?303*c.userData.unit*c.getWorldScale(et()).y:.302;Object.assign(t,{left:-E,right:E,top:E,bottom:-E}),t.position.set(A.x,A.y+.068,3),t.lookAt(A.x,A.y-(c?.075*E:0),0),t.updateProjectionMatrix()}x=M.mood,d=ov(M.silent?"":M.text,x),f=S,g=-1/0,_(S)}function _(v){if(!a||v-g<1/40||r.matches&&g>=f)return;g=v;let M=r.matches?0:v-f,[S,A]=d(M);if(c){let E=Math.max(0,1-Math.abs(v%3.77-.92)/.105);h.scale.y=m*(1-(r.matches?0:.968*E));let b=N(yi(M*1.38)*Math.PI),w=x==="wary"||x==="smile";c.rotation.set(-.04+.025*N(M*3)+S*.047+(x==="down"?.23:x==="quiet"?.107:x==="shout"?-.16:0),.04*N(1.9*M)+(w?-.46*b:0),-.036+(x==="dry"?.13:0)),l.set(S,A,x==="smile"?1:x==="down"?-.45:0,(x==="dry"?-7:2)+b*(w?13:6))}else a.rotation.z=.055*N(M*2);o.render(e,t)}return{begin:y,update:_,release:p}}var lv={new:["Nikos","Speak to Nikos about the cat"],errand:["Thaleia","Take the coin to Thaleia"],story:["Thaleia","Tell Thaleia about Myrto"],refund:["Nikos","Return the coin to Nikos"],bowl:["bowl","Put a sardine in the cat\u2019s bowl"],watch:["bowl","Feed the cat before the first shift"],jar:[null,"The cat\u2019s meals are paid for till summer."],regulars:[null,"Nikos buys his own dinner here now."],hired:[null,"There\u2019s a stool for the new gull keeper."]};function ph(i){let[e,t]=lv[i.breakfast];return{id:e,label:t,verb:e==="bowl"?"feed":"talk"}}var Ap=(i,e)=>({who:i,text:e}),_i=i=>Ap("you",i),Ya=(i,e)=>({who:i,text:e,silent:!0}),Yt=(i,e)=>({label:i,run:e,silent:!0});function Ep({account:i,sequence:e,choose:t,say:n,leave:s,save:r,world:o}){let a=i.life,l=Yt("Leave.",s),c=(d,f=!1)=>{let g=Jr(a,{type:"breakfast",choice:d,stall:f});o.sites.sync(a),r(),s(),n(g.error??g.text??ph(a).label,a.credit?"Breakfast for One \xB7 Complete":"Breakfast for One")};function h(d,f){let g=Yt("Ask about something else.",f),x=m=>Ap(d,m);if(d==="Nikos"&&a.breakfast==="new")return e([x("Here. Pay for the cat\u2019s breakfast tomorrow, would you? Don\u2019t say who sent it.")],[Yt("Why can\u2019t you do it?",()=>e([_i("Why can\u2019t you do it?"),x("I tried. Bought a mullet, left an extra coin on the scales. Got halfway down the pier and there it was, tucked up under the gills."),x("She\u2019ll take it from you. Tell Thaleia you\u2019re fond of the cat.")],[Yt("Take the coin.",()=>c("take")),l])),Yt("Take the coin to Thaleia.",()=>c("take")),g,l]),!0;if(d==="Myrto"&&a.breakfast==="errand")return e([x("You\u2019re going to the fish stall? Take this along. It\u2019s for the cat.")],[Yt("Somebody\u2019s paid for tomorrow.",()=>e([_i("Somebody\u2019s paid for tomorrow."),x("Friday, then."),_i("Is everybody doing this?"),x("Oh, I hope so."),x("When I came here, I slept under the baths. Thaleia\u2019s father paid me a fish a day to keep the gulls off his stall."),_i("Did it work?"),x("He gave me a stool. An hour in, I\u2019d be asleep."),Ya(d,"She wipes the wet coin on her skirt."),x("He\u2019d wake me up to pay me.")],[Yt("I\u2019ll tell her about the stool. Keep your coin.",()=>c("hear"))])),g,l]),!0;if(d==="Thaleia"){let m=Yt("Trade at the stall.",()=>t({verb:"trade",id:"fish"}));if(["errand","story"].includes(a.breakfast)){let y=[Yt("Put it in the jar.",()=>e([x("I\u2019ll need a bigger jar. Here, would you put a sardine in his bowl while I finish this order?")],[Yt("I\u2019ll feed him.",()=>c("pool"))])),Yt("Would you like me to give it back?",()=>e([x("Please. Tell him the stall\u2019s doing all right."),_i("Is it?"),x("It will be if I can get them to buy their own bloody dinners.")],[Yt("Take the coin back.",()=>c("return"))])),Yt("Let me think.",s)];return a.breakfast==="story"&&y.unshift(Yt("Myrto told me about her first job.",()=>e([_i("Your father used to pay Myrto in fish. Could you do that for somebody?"),x("Pay them to do what?"),_i("Keep the gulls off tomorrow."),Ya(d,"Thaleia turns the jar over. She counts the coins into little piles of three."),x("There\u2019s a lad who comes round at closing time for the heads. Says he\u2019s got six cats at home."),x("I\u2019ll ask him. Here, give ours his fish. I\u2019m going to see if we\u2019ve still got that stool.")],[Yt("I\u2019ll feed him.",()=>c("hire"))]))),e([x("Can I get you something?")],[Yt("Somebody\u2019s paid for the cat\u2019s breakfast.",()=>e([_i("Somebody\u2019s paid for the cat\u2019s breakfast."),x("Was it Nikos?"),_i("I\u2019d rather keep that to myself."),Ya(d,"She lifts the lid of a jar. There are eleven coins inside."),x("That\u2019s just this week.")],y)),m,g,l]),!0}let p={jar:"He\u2019s paid up till the middle of summer.",hired:"Don\u2019t sit there. That\u2019s somebody\u2019s job.",regulars:"Nikos bought a whole mullet yesterday. I gave him his change in front of witnesses.",bowl:"His bowl\u2019s beside the stall. Mind your fingers.",watch:"There\u2019s his bowl. You can use one of mine."}[a.breakfast];if(p)return e([x(p)],[m,g,l]),!0}return d==="Nikos"&&a.breakfast==="refund"?(e([_i("Thaleia says the stall\u2019s doing all right. She\u2019d like you to buy your own dinner."),x("Well. In that case, I\u2019ll have a mullet."),Ya(d,"He holds out the coin again."),_i("You can do that bit yourself.")],[Yt("Leave him to it.",()=>c("return"))]),!0):!1}function u(){let d=[];ci(a,"fish")&&d.push(Yt("Give him one of your sardines.",()=>c("feed"))),d.push(Yt("Use the fish Thaleia set aside.",()=>c("feed",!0)),Yt("Catch a fresh one at the inner pier.",()=>t({verb:"fish",id:"shallows"})),l),e([Ya("cat","You tap the rim of the bowl. A paw comes down on your hand to keep it there.")],d)}return{speak:h,bowl:u}}var Qe=i=>document.getElementById(i),Er=(i,e,t)=>{let n=document.createElement("button");return n.textContent=i,n.onclick=e,t.append(n),n},Za=["I","II","III","IV"],Hs;function Cp(i,e=!1){if(window.AudioContext)try{Hs??(Hs=new AudioContext),Hs.state==="suspended"&&Hs.resume();for(let t=0;t<4;t++){if(!(i&1<<t))continue;let n=Hs.currentTime+.058*t;for(let[s,r,o]of[[1,.07,1.4],[2.014,.025,.61],[3.8,.012,.24]]){let a=Hs.createOscillator(),l=Hs.createGain();a.frequency.value=[392,493.88,587.33,783.99][t]*s,a.connect(l).connect(Hs.destination);let c=l.gain;c.setValueAtTime(1e-4,n),c.exponentialRampToValueAtTime(e?r*.32:r,n+.007),c.exponentialRampToValueAtTime(1e-4,n+(e?.1:o)),a.start(n),a.stop(n+o+.03)}}}catch{}}var cv={offer:"A porter on the quay is looking for a stranger with a good pair of lungs.",bells:"Bion offered me five obols to shout \u201CSell it!\u201D when Nikos lowers his hands. Nikos is praying at the shrine. Follow the blue banners north from the dolphin fountain and quiet the four bells.",ready:"The bells are quiet. I can signal Bion at the arch. The first words Nikos hears will be Hermes\u2019s answer about selling Petrel.",public:"I told Nikos about Bion\u2019s offer. Do I tell him about his brother\u2019s hand too?",figs:"I kept quiet. Nikos heard Ione offer a boy two figs on credit.",lease:"Ione said \u201CTake them, love. Your mother can pay me when she\u2019s got it.\u201D Meet Nikos at the green awning beyond the fruit stall."};function Rp({account:i,world:e,view:t,anchor:n,camera:s,choose:r,say:o,player:a,clock:l,release:c,closeJournal:h,clear:u}){let d=Tp(Qe("portrait")),f=Qe("conversation"),g=Qe("ritual"),x=e.ritual,m=ae=>e.targets.get(ae),p=i.oracle,y=i.recent,_=0,v=null,M=0,S=!1,A,E,b;function w(){i.oracle=p,i.recent=y,i.save()}let C=Ep({sequence:ce,choose:r,say:o,leave:j,save:w,world:e,account:i});function I(ae){y.push(ae),y=y.slice(-34)}function F(ae,P){let Z=rd(p,ae,P);if(Z===p)return!1;p=Z;let z=Qt[p.stage];return z&&ae!=="finish"&&(_=i.life.paid?0:z.fee,_s(i.life,_),I(z.text+(_?" +"+_+" obols.":""))),w(),!0}function D(){let[,ae]=ra(p);Qe("beacon").title=ae,Qe("beacon").setAttribute("aria-label",ae),Qe("beacon").hidden=!!p.visited,x.arrange(p,i.life.shrine),S=!1}D();function B(){if(p.visited)return k();let[ae]=ra(p);r({verb:ae==="arch"?"inspect":"talk",id:ae})}Qe("beacon").onclick=B;function k(ae=!1){let P=Qt[p.stage];Qe("recap").textContent=P?.text??cv[p.stage],Qe("purse").textContent="Purse \xB7 "+ci(i.life,"coin")+" obols"+(i.life.pending?" \xB7 "+i.life.pending+" held for a free slot":"")+(i.saved?"":" \xB7 Saving unavailable on this device");let Z=ph(i.life),z=!i.life.shrine&&Z.id==="Nikos"&&["offer","bells"].includes(p.stage);Qe("errand").textContent=z?"Find Nikos at the shrine of Hermes":Z.label,Qe("errand").disabled=ae||z||!Z.id||!f.hidden,Qe("errand").onclick=()=>{h(),r(Z)};let K=!f.hidden||!!p.visited;Qe("follow").hidden=!K&&p.stage==="bells"&&!i.life.shrine,Qe("follow").disabled=ae&&!K,Qe("follow").textContent=K?"Return":ra(p)[1],Qe("follow").onclick=()=>{h(),K||B()},Qe("replay").hidden=!p.visited||!f.hidden,Qe("replay").textContent="Replay quest",Qe("replay").onclick=()=>{Qe("replay").textContent="Replay? Fees are paid once.",Qe("replay").onclick=()=>{h(),p=td(p),y=[],w(),D()}}}function j(){if(f.hidden&&!v)return;d.release(),m("Kore").root.visible=!0,m("counter").root.visible=!0,A=null,E=null,Qe("tablet").open&&Qe("tablet").close(),f.hidden=g.hidden=!0,v=null,document.body.classList.remove("inScene"),w();let ae=Qt[p.stage];S&&ae&&!p.visited&&o("The next day \xB7 "+(_?"+"+_+" obols \xB7 ":"")+"Find Bion to see how things turned out.",Qf),D(),c()}Qe("leave").onclick=Qe("breakOff").onclick=j;function H(ae){u(),A=ae,t.framePair(n.position,ae.root.position),f.hidden=!1,k()}function oe(ae,P){let Z=ae.who==="you"?a():m(ae.who),z=ae.who==="you"?"You":Z.name;E=ae,Qe("speaker").textContent=ae.silent?"Portus Debitum":z,Qe("role").textContent=ae.silent?"":Z.role??"",Qe("line").textContent=ae.text,f.classList.toggle("aside",!!ae.silent),f.classList.toggle("player",ae.who==="you");let K=Qe("replies");K.replaceChildren();for(let re of P){let Te=Er(re.label,()=>{E===ae&&Te.isConnected&&re.run()},K);re.silent&&(Te.className="action"),re.next&&(Te.className="next")}f.scrollTop=0,I((ae.silent?"":z+" \xB7 ")+ae.text),o(ae.text,ae.silent?null:z,"Local"),d.begin(Z,ae,l())}f.querySelector(".speech").onclick=()=>f.querySelector(".next")?.click();function ce(ae,P,Z=0){Z+1<ae.length?oe(ae[Z],[{label:"Continue",next:!0,run:()=>ce(ae,P,Z+1)}]):oe(ae[Z],P)}function xe(ae){let P=Qe("tablet"),Z=Qe("sign"),z={},K="Nikos has paid 20 of the 30 obols. Fill in the two blank lines before you seal the tablet.",re=Qe("waxHint");re.textContent=K,Z.disabled=!0;for(let[Te,de,Ne]of[["debt","balance",[[5,"5"],[10,"10"],[20,"20"],[30,"30"]]],["pledge","pledge",[["Petrel","Petrel"],["skiff","The skiff"]]]]){let ct=Qe(Te);ct.replaceChildren();for(let[mt,L]of Ne){let T=Er(L,()=>{z[de]=mt;for(let J of ct.children)J.setAttribute("aria-pressed",T===J);Z.disabled=!(z.balance&&z.pledge),re.textContent=K},ct);T.setAttribute("aria-pressed",!1)}}Qe("putBack").onclick=()=>P.close(),Z.onclick=()=>{let Te=Oh(z);if(Te){re.textContent=Te;return}F(ae.event,z)&&(P.close(),I("\u203A Sealed for 10 obols against the skiff."),ge(ae.to))},P.showModal()}function ge(ae,P){let Z=od(p,ae),z=Z.choices.map(K=>({...K,run(){if(K.challenge==="lease")return xe(K);if(K.event&&!F(K.event)||(K.silent&&I("\u203A "+K.label),!K.to))return j();K.to==="loud"&&(m("Bion").greet=l()+1.75,m("Doros").glance=l()+2.1),ge(K.to,K.silent?null:{who:"you",text:K.label,mood:K.mood})}}));ce(P?[P,...Z.lines]:Z.lines,z)}function Re(ae){H(ae);let P=ad(p,ae.id);!["lease","public","figs"].includes(P)&&C.speak(ae.id,()=>q(ae,P))||q(ae,P)}function q(ae,P){if(P){S=!Qt[p.stage],ge(P);return}let Z=new Set;function z(){let K=[],re={Thaleia:"fish",Ione:"fruit"}[ae.id];return re&&K.push({label:"Trade at the stall.",silent:!0,run:()=>r({id:re,verb:"trade"})}),ae.replies.forEach(([Te,de],Ne)=>{Z.has(Ne)||K.push({label:Te,run(){Z.add(Ne),ce([{who:"you",text:Te},{who:ae.id,text:ae.id==="cat"&&Ne===0&&e.sites.fed?"One paw slides over the rim of the bowl. You take the hint.":de,silent:ae.id==="cat"}],z())}})}),K.push({label:ae.id==="cat"?"Leave him to it.":"Goodbye.",silent:!0,run:j}),K}oe({who:ae.id,text:ae.opening,silent:ae.id==="cat"},z())}let $=Za.map((ae,P)=>Er(ae,()=>{if(v!=="cords"||!F(P))return;let Z=p.bells&$r[P];Cp(Z||$r[P],!Z),U()},Qe("cords")));g.addEventListener("click",ae=>{if(v!=="cords"||p.stage!=="bells"||ae.target!==g)return;let P=$.map(z=>z.getBoundingClientRect()),Z=P[1].x-P[0].x;P.forEach(({x:z,y:K,width:re},Te)=>{Math.abs(ae.clientX-z-re/2)<Z*.49&&ae.clientY>=K-Z&&ae.clientY<K+65&&$[Te].click()})});function U(){let ae=p.stage==="ready",P=Za.filter((z,K)=>p.bells&1<<K);Qe("chapter").textContent=ae?"Bell arch \xB7 All quiet":"Bell arch \xB7 "+(4-P.length)+" of 4 quiet",Qe("task").textContent=ae?"Nikos is waiting at the shrine. Wave when you\u2019re ready.":"Quiet all four bells. Each cord switches its own bell and its immediate neighbours between ringing and tied.",$.forEach((z,K)=>{let re=!!(p.bells&1<<K);z.textContent=Za[K],z.classList.toggle("tied",!re),z.dataset.state=re?"Rings":"Tied",z.setAttribute("aria-label","Pull cord "+Za[K]+", "+z.dataset.state),z.hidden=ae});let Z=Qe("ritualActions");Z.replaceChildren(),ae?Er("Wave to Bion",()=>{if(v="walk",M=l(),matchMedia("(prefers-reduced-motion: reduce)").matches)return _e();Qe("chapter").textContent="The first thing you hear",Qe("task").textContent="Nikos whispers to Hermes and covers his ears.",Z.replaceChildren(),Er("Skip scene",_e,Z)},Z):(Er("Hear loose bells",()=>Cp(p.bells),Z),Er("Hint",()=>{let z=sd(p.bells);Qe("task").textContent="Try cord "+Za[z[0]]+" first. "+(z.length===1?"That\u2019s the last one.":"You\u2019ll need "+(z.length-1)+" more pull"+(z.length===2?"":"s")+" after that.")},Z))}function G(){if(p.stage==="lease")Re(m("Damaris"));else if(["signed","sale"].includes(p.stage))Re(m("Bion"));else return!1;return!0}function he(){return["bells","ready"].includes(p.stage)?(u(),v="cords",document.body.classList.add("inScene"),g.hidden=!1,U(),!0):!1}function _e(){v==="walk"&&(x.procession(4.5,.03),v="answer",S=!0,g.hidden=!0,H(m("Nikos")),ge("answer"))}function fe(ae,P,Z){if(!Z&&!i.life.shrine&&Math.hypot(n.position.x-oi[0],n.position.z-oi[1])<5.7&&(i.life.shrine=!0,w(),x.arrange(p,!0),Qe("journal").hidden||k()),b=Z||!f.hidden||!!v||!Qe("help").hidden,x.animate(ae,P,p.bells),d.update(ae),m("Doros").glance>ae&&A?.id==="Bion"&&(m("Doros").root.rotation.y=-1.72),!v){if(A&&Math.hypot(A.point[0]-ai[0],A.point[1]-ai[1])<2.2&&["Damaris","Nikos","Bion"].includes(A.id)){m("Kore").root.visible=!1;let Ne=innerHeight<=500&&innerWidth>innerHeight;return{center:[ai[0]+(Ne?1.06:.05),1.18,ai[1]-.15],yaw:2.74,pitch:.141,range:Math.max(6.1,4.65/s.aspect),shift:Ne?0:Math.min(innerHeight*.19,f.offsetHeight*.46)}}return}m("counter").root.visible=!1;let z=ae-M,K=s.aspect;if(v==="cords")return m("Doros").root.visible=!1,{center:[oi[0],2.42,oi[1]],yaw:0,pitch:.048,range:Math.max(5.32,5.47/K),shift:Math.min(innerHeight*.175,Qe("prompt").offsetHeight*.6)};v==="walk"?(x.procession(z,P),z<1&&a().animate(ae,P,0,!1,!0),z>=2&&!Qe("task").textContent.startsWith("A boy")&&(Qe("task").textContent="A boy puts two figs back in Ione\u2019s basket. She holds them out to him."),z>=4.56&&_e()):x.procession(Math.max(4.56,z),P);let re=innerHeight<=500&&innerWidth>innerHeight,Te=v==="walk"?Math.min(innerHeight*.16,85):re?0:Math.min(innerHeight*.2,f.offsetHeight*.47),de=v==="walk"?at(z/4.5,0,1):1;return{center:[oi[0]+(re&&v==="answer"?-.4:1.16),1.25,oi[1]-.4+1.53*de],yaw:-.12+.24*de,pitch:.26,range:Math.max(7.9-1.25*de,7.61/K),shift:Te}}function Ie(){let ae=(Z,z)=>(z.project(s),Z.style.left=(z.x+1)*50+"%",Z.style.top=(1-z.y)*50+"%",z),P=Qe("beacon");if(v==="cords"&&x.bells.forEach(({pendulum:Z},z)=>{let K=Z.getWorldPosition(et());K.y-=.88,ae($[z],K)}),P.hidden=!!(b||p.visited||p.stage==="bells"&&!i.life.shrine),!P.hidden){let Z=m(ra(p)[0]),z=ae(P,et(Z.point[0],Z.height?Z.height+.42:3.56,Z.point[1]));P.hidden=z.z>1||Math.abs(z.x)>.93||Math.abs(z.y)>.9}}return{speak:Re,showJournal:k,bowl(){ph(i.life).id==="bowl"?(H(m("cat")),C.bowl()):(c(),o(i.life.credit?"The cat is asleep. His ears are keeping watch.":"Nikos has been asking who pays for his breakfast.","The cat\u2019s bowl"))},leave:j,update:fe,project:Ie,atArch:he,atCounter:G,get locked(){return!!v}}}function hv(i,e,t){let n=Math.atan2(t.x-e.x,t.z-e.z),s=Math.atan(Math.tan(i-n));return Math.sign(s||1)*Math.max(0,.72-Math.abs(s))}function Ip(i,e){let t=et(0,.74,.29),n={yaw:.32,pitch:.759,zoom:1.033},s={...n},r={...n},o=[...e.targets.values()].filter(g=>g.kind==="house"),a=document.getElementById("conversation"),l=document.querySelector("#north svg"),c=0,h=0,u=0,d=0;function f(g,x,m,p){for(let C in r){let I=C==="yaw"?Vn(r[C],s[C]):s[C]-r[C];r[C]+=Math.abs(I)<1e-5?I:I*(1-Math.exp(-(C==="zoom"?15:22)*g))}a.hidden&&(c=0),h+=(c-h)*(1-Math.exp(-6*g)),Math.abs(h-c)<1e-5&&(h=c);let y=r.yaw+h,{pitch:_,zoom:v}=r,M=x.clone();M.y+=.83,t.lerp(M,1-Math.exp(-14*g));let S=(m?16.8:15.28)*v*at(1/Math.sqrt(i.aspect),1,1.34);if(p&&(t.set(...p.center),y=p.yaw,_=p.pitch,S=p.range),i.position.copy(t).addScaledVector(et(N(y)*Q(_),N(_),Q(y)*Q(_)),S),!p){let C=i.position;C.y=Math.max(C.y,Mt(C.x,C.z)+.48);for(let{bounds:I}of o){let F=Math.max(0,I.min.x-C.x,C.x-I.max.x,I.min.z-C.z,C.z-I.max.z),D=at(1-F/2,0,1);C.y+=Math.max(0,I.max.y+.44-C.y)*D*D*(3-2*D)}}i.lookAt(t);let A=innerHeight<=500&&innerWidth>innerHeight,E=p?0:A&&!a.hidden?-Math.min(innerWidth*.22,a.offsetWidth*.52):0,b=p?p.shift:!A&&!a.hidden&&innerWidth<=940?Math.min(innerHeight*.155,a.offsetHeight*.46):0,w=1-Math.exp(-9*g);u+=(E-u)*w,d+=(b-d)*w,Math.abs(u)+Math.abs(d)>.05?i.setViewOffset(innerWidth,innerHeight,u,d,innerWidth,innerHeight):i.view?.enabled&&i.clearViewOffset(),i.updateMatrixWorld(),l.style.transform="rotate("+y+"rad)"}return{update:f,get yaw(){return r.yaw+h},framePair(g,x){c=hv(s.yaw,g,x)},reset(){c=0,Object.assign(s,n)},zoomBy(g){s.zoom=at(s.zoom*g,.37,1.62)},drag(g,x){s.yaw+=h,r.yaw+=h,c=h=0,s.yaw-=g*.007,s.pitch=at(s.pitch+x*.005,.23,1.34)}}}var Tt=(i,e=1)=>new qe(i).multiplyScalar(e),Cr=(i,e,t)=>new qe(i).lerp(new qe(e),t),xn="#773e20",vi="#472519",rn="#d69236",ss="#ffd577";var hf=new Map;function uv(i,e){if(!hf.has(e)){let s=vt(4831),r=new Uint8Array(16384*4);for(let l=0;l<16384;l++){let h=255-(e?14*((l+(l>>7))%2)+7*((l>>7)%3):0)-s()*(e?56:39);r.set([h,h,h,255],4*l)}let o=new Ri(r,128,128);o.wrapS=o.wrapT=Ei,o.generateMipmaps=!0,o.minFilter=ni,o.magFilter=cn,o.needsUpdate=!0;let a=i.material.clone();a.map=o,a.color.multiplyScalar(1.025),hf.set(e,a)}i.material=hf.get(e);let t=i.geometry.attributes.position,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=e?2.77:4.53;n[2*s]=r*(t.getX(s)+t.getZ(s)*.74),n[2*s+1]=r*(t.getY(s)-t.getZ(s)*.33)}i.geometry.setAttribute("uv",new Ke(n,2))}function si(i,e,t){let n=ne(i);return n.name=e,t(n),We(n),uv(n.children[0],["linen","bordered","apron","Scarf ends","Tunic hem"].includes(e)),n}function Rr(i,e,t,{closed:n=!0,cap:s=n}={}){let r=[],o=[],a=[],l=Tt(e),c=t[0].length,h=(...x)=>{for(let m of x){r.push(m),o.push([m[0],m[1],m[2]]);let p=m[3]??1;a.push(l.r*p,l.g*p,l.b*p)}};for(let x=1;x<t.length;x++){let m=t[x-1],p=t[x];for(let y=0;y<(n?c:c-1);y++){let _=(y+1)%c;(x+y)%2?(h(m[y],m[_],p[y]),h(m[_],p[_],p[y])):(h(m[y],m[_],p[_]),h(m[y],p[_],p[y])),s&&y>0&&_&&(x===1&&h(m[0],m[_],m[y]),x===t.length-1&&h(p[0],p[y],p[_]))}}let u=rt(i,e,o),d=u.geometry.attributes.normal,f=new Map,g=et();for(let x=0;x<r.length;x++){let m=r[x];f.has(m)||f.set(m,et()),f.get(m).add(g.fromBufferAttribute(d,x))}for(let x of f.values())x.normalize();for(let x=0;x<r.length;x++){let m=f.get(r[x]);g.fromBufferAttribute(d,x),g.dot(m)>.46&&g.lerp(m,n?.265:.155).normalize(),d.setXYZ(x,g.x,g.y,g.z)}return u.geometry.setAttribute("color",new Ke(a,3)),u}function Et(i,e,t,n=12,s=null,r=!0){return Rr(i,e,t.map(([o,a,l=a,c=0,h=0,u=1],d)=>Array.from({length:n},(f,g)=>{let x=Oe*g/n,m=[c+a*N(x),o,h+l*Q(x),u];return s?s(m,x,d,g):m})),{cap:r})}function Wt(i,e,t,n=7,s=[0,0,1]){let r=et(...s),o=t.map(l=>et(l[0],l[1],l[2])),a=t.map(([l,c,h,u,d=u,f=1],g)=>{let x=o[Math.min(g+1,o.length-1)].clone().sub(o[Math.max(g-1,0)]).normalize();Math.abs(x.dot(r))>.998&&(r=Math.abs(x.x)<.8?et(1,0,0):et(0,1,0));let m=x.clone().cross(r).normalize();return r=m.clone().cross(x).normalize(),Array.from({length:n},(p,y)=>{let _=Oe*(y+.5)/n;return[...o[g].clone().addScaledVector(m,u*N(_)).addScaledVector(r,d*Q(_)).toArray(),f*(.94+.06*Q(_))]})});return Rr(i,e,a)}function rs(i,e,t){return Rr(i,e,t,{closed:!1})}var Ir=i=>at(i,0,1);function Pp(i,{look:e,colors:t,features:n,fit:s},r){let o=ne(i),{form:a,build:l,beard:c}=e,{skin:h,hair:u}=t,d=s.head*.001;o.scale.set(d*[.934,1,1.098][l],d,d),r.scale.copy(o.scale);let f=n.jaw*(a?.814:1)*[.999,1.075,1.139][l],g=Cr(h,"#a63122",a?.56:.225),x=Cr(h,"#b13517",.19),m=(a?-155:-183)+(1-n.jaw)*24,p=n.smile,_=[[m,81*f,148,129,99,23,.66],[m+14,96*f,160,145,107,13,.82],[-119,109*f,154,141,98,-21,.94],[-99,113*f,155,139,96,-55,1],[-72,120*f**.5,151,134,111,-91,.94],[-35,141,146,132,115,-121,.91],[-12,145,136,119,105,-140,.82],[7,145,137,112,95,-147,.63],[33,147,151,136,117,-147,.95],[71,148,145,131,102,-137,.99],[115,130,121,102,78,-115,.87],[143,91,88,70,56,-90,.83],[166,38,34,27,17,-35,.9]].map(([b,w,C,I,F,D,B],k)=>{let j=k<3&&!a?c===3?.62:.89:1,oe=[[0,k===4?b+3:b,C,1],[w*.287,b,C-3,.99],[w*.6,k===5?b+5:b,I,.965],[w*.845,k===5?b+8:b,F,.96],[w,k<5?b+(5-k)*4:b,F*.61,.9],[w*.994,b+Math.max(0,5-k)*5,D*.21,.81],[w*.8,b,D*.725,.84],[w*.473,b,D*.953,.9],[0,b,D,.87]];return[...oe,...oe.slice(1,-1).reverse().map(([ce,xe,ge,Re])=>[-ce,xe,ge,Re])].map(([ce,xe,ge,Re])=>[ce,xe,ge,B*Re*j])});Rr(o,h,_);let v=Cr(u,"#170f12",.68),M=Tt(v,.47);for(let b of[-1,1]){let w=ne(o,153*b,-18,29,.41*b);ie(w,x,b*6,0,0,38,47,26,!0),ie(w,Tt(x,.51),b*13,3,22,17,27,7,!0),Wt(w,h,[[4*b,-10,24,5],[b*17,6,24,6],[b*6,15,22,4],[b,10,22,1]],5),a&&(ie(w,rn,11*b,-39,13,10),ie(w,ss,11*b,-53,13,7,15,7));let C=ne(r,b*64,0,128,b*.393),I=b===1?7*p:-4,F=a?1.105:1,D=(ge,Re,q)=>[ge*b,Re*F,q],B=D(42,2,1),k=D(-38,-3,1),j=[k,D(-14,11+I*.34,9),D(9,13+I*.43,11),D(26,10,6),B],H=[k,D(-14,-12,9),D(10,-12,10),D(27,-5,6),B];rs(C,"#ffebc9",[H,j]);let oe=ne(C,9-4*b,1,12);ie(oe,"#361c12",0,0,0,13,13,4,!0),ie(oe,"#150f12",0,1,2,8.4,11,3,!0),ie(oe,"#fff9df",-3,6,5.2,2.5,2.7,1.4),Wt(C,M,j.map(([ge,Re,q],$)=>[ge,Re,q+3,[1,3,4,4,a?3:1][$]]),5),Wt(C,Tt(x,.581),H.map(([ge,Re,q],$)=>[ge,Re-1,q+1,$&&$<4?1.6:.3]),4),rs(C,Tt(h,.755),[j,j.map(([ge,Re,q],$)=>[ge,Re+[4,11,11,10,3][$],q+1])]);let ce=(a?.74:1)*n.brow,xe=[[-55,42,13,2],[-37,28,15,12],[-23,28,17,14],[7,37+I,14,15],[27,39+I,10,10],[55,19,-9,1]];Wt(ne(o,b*64,0,128,b*.393),v,xe.map(([ge,Re,q,$])=>[ge*b,Re+(b===1?1:-2),q+5,$*ce,$*1.17]),6)}fv(o,h,n.nose*(a?.77:1));for(let b of[-1,1]){let w=ne(o,b*64,0,128,b*.393);Wt(w,Tt(h,.65),[[-21*b,-18,5,.7],[4*b,-23,10,1.8],[27*b,-18,7,1.3],[40*b,-11,3,.25]],5)}let S=-94+21*p,A=[[-62,-99,146],[-38,-99,154],[0,-96,157],[36,-94+p*4,155],[63,S-3,147],[79,S+7,140]],E=A.map(([b,w,C],I)=>[b,w-[0,5,8,6,2,0][I],C-[0,1,0,0,1,0][I]]);if(i.userData.lips=A.map(([b,w,C])=>[b*o.scale.x,w*d,C*d]),rs(o,g,[E,A]),Wt(o,Tt(g,.256),A.map(([b,w,C],I)=>[b,w,C+1,[1.5,3.45,3.6,3.5,3.15,.55][I]]),6),Wt(o,Tt(h,.65),[[-21,-113,151,.2],[0,-115,153,2.1],[25,-111,151,.45]],5),Wt(o,Tt(x,.64),[[52,S+11,148,.3],[72,S+12,144,2],[89,S,132,.3]],5),c===1||c===2)dv(o,u,f,c);else if(!a||c===3){let b=vt(371),w=[];for(let C=0;C<(c===3?1060:795);C++){let I=Math.floor(b()*4),F=Math.floor(b()*4),D=b(),B=b(),k=b()<.5?-1:1,j=(ge,Re)=>ge[F][Re]*(1-D)+ge[F+1][Re]*D,H=ge=>j(_[I],ge)*(1-B)+j(_[I+1],ge)*B,oe=H(0)*k,ce=H(1),xe=H(2)+1.41;ce>-112+Math.max(0,Math.abs(oe)-66)*.63||ce<m+2||Math.abs(oe)<31&&ce>-119||w.push([oe-1.95,ce-2,xe],[oe+2,ce-1.9,xe],[oe+b()*2-1,ce+3.4,xe])}rt(o,Tt(h,c===3?.22:.38),w)}}function fv(i,e,t){let n=[[-66.9,13,153,.64],[-65,16,161+22*t,.72],[-62,24,158+38*t,.78],[-57,27,155+45*t,.99],[-51,25,155+48*t,1.025],[-43,22,155+45*t,1.01],[-17,18,151+29*t,.99],[7,15,151+15*t,.93],[28,19,155,.91],[41,17,142,.86]],s=Cr(e,"#b73e26",.27);Et(i,s,n.map(([r,o,a,l])=>[r,o,(a-108)*.5,0,(a+108)*.5,l]),12,([r,o,a,l],c,h)=>[r,o,a-(h===2||h===3?7:0)*Math.sin(2*c)**2,l]);for(let r of[-1,1])ie(i,Tt(s,.88),r*19,-56,155,11,8,12,!0)}function dv(i,e,t,n){let s=n===2,r=ne(i);r.scale.x=s?t:.46,r.position.z=s?0:4,Et(r,e,[[-211,39,34,0,90,.65],[-176,s?98:79,65,0,94,.87],[-146,119,90,0,72],[-115,119,94,0,64,1.2]],13);for(let o of[-1,1])Wt(i,e,[[0,-82,159,6],[o*23,-81,158,10],[o*45,-87,149,9],[o*65,-104,134,3]]),s&&Wt(i,e,[[o*132,36,56,21],[o*136,-52,62,24],[o*109*t,-117,81,40],[o*74*t,-151,123,34],[o*31,-171,147,15]])}function Lp(i,{look:e,colors:t,fit:n}){let{style:s,build:r}=e;if(s===4)return;let o=ne(i),a=n.head*.001;o.scale.set(a*[.934,1,1.098][r],a,a),s===0&&(o.scale.x*=1.061,o.scale.z*=1.022);let l=t.hair,c=vt(237),h=(p,y=l,_=[0,0,1])=>Wt(o,y,p,7,_),u=Cr(l,"#d8aa87",.036);Et(o,Tt(l,.78),[[-114,74,39,0,-62],[-51,138,86,0,-65],[21,148,109,0,-45],[93,149,148,0,-9],[148,125,135],[175,65,66]],15);let d=s===1,f=s===2,g=s===3,x=s===5;for(let p of[-1,1])h([[p*115,123,87,29],[p*137,64,73,30],[p*132,20,82,23],[p*128,-28,90,8]],Tt(l,.73));let m=x?25:16;for(let p=0;p<m;p++){let y=(p+.11)*Oe/m,_=Q(y),v=N(y),M=_*78+34+13*N(p*3.3),S=(E,b,w,C,I=C)=>[N(y+w)*E,b,Q(y+w)*E-8,C,I],A=Tt(p%4?l:u,.97+.46*c());if(f||x){let E=x&&_<.54,b=[S(84,159,.16,29),S(142,106,.04,30),S(146,M,0,20)];if(E){for(let w=1;w<6;w++)b.push(S(167+8*N(w*2),M-w*(39+p%3*5),-.05+.05*N(w*1.6),w===5?8:17));p%3===0&&ie(o,rn,...b[6].slice(0,3),18,10,17)}h(b,A,[v,0,_])}else if(d)h([S(16,156+N(5*y)*7,.18,31),S(111,132+Q(y*3)*11,.09,39),S(144,M+17,0,30),S(125,M-34,-.04,6)],A,[v,0,_]);else if(_<.65){let E=g?-169:-63,b=38+c()*21;h([S(99,138,-.14,45),S(142,119,.03,b),S(175,M+60,.088,b*.94),S(g?172:166,M+22,-.036,b*.76),S(g?154:153,M+E+(g?0:19*N(p*4.9)),-.192,24),S(g?181:171,M+E-19,-.33,5)],A,[v,0,_])}}if(f){ie(o,l,0,165,-128,101,92,96,!0);for(let p=0;p<7;p++){let y=p*Oe/7;h([[28*N(y),133,-96+35*Q(y),30],[74*N(y),157,-121+72*Q(y),37],[57*N(y+.5),224,-147+62*Q(y+.5),33],[0,237,-139,15]],Tt(l,1+.28*(p%2)))}Et(o,rn,[[118,91,79,0,-106],[135,87,77,0,-116]])}if(s===0||g){let p=[[[33,94,56,53],[-19,167,89,58],[-84,162,134,39],[-104,120,138,34],[-134,98,141,26],[-159,120,129,6]],[[-33,122,87,39],[16,134,98,29],[60,149,114,33],[112,182,84,39],[157,164,60,29],[144,126,59,10]],[[43,139,67,39],[81,132,120,32],[117,109,122,33],[135,64,92,21],[130,32,83,3]],[[9,128,13,45],[1,195,64,46],[-51,218,49,37],[-97,175,-16,21]],[[42,142,-4,37],[95,178,-19,46],[132,149,-63,40],[163,114,-61,8]],[[-35,149,-51,30],[-88,174,24,52],[-140,150,40,38],[-164,100,69,29],[-154,71,83,5]],[[-48,138,139,25],[-85,115,161,31],[-87,68,182,19],[-128,39,174,14],[-157,-22,178,11],[-138,-63,172,8],[-106,-51,171,3]],[[-132,93,73,15],[-210,99,130,26],[-232,42,139,16],[-209,22,148,11],[-189,43,142,4]]];for(let[y,_]of p.entries())h(_,Tt(y===1||y===5?u:l,y===6?.78:1.26));if(g||(h([[105,83,33,33],[159,87,65,34],[193,114,69,36],[237,100,57,24],[259,55,59,3]],Tt(l,1.12)),h([[112,30,-62,29],[182,20,-41,35],[206,57,-8,24],[191,81,7,4]],l),h([[-83,159,62,43],[-170,185,111,36],[-196,146,140,31],[-136,97,169,20],[-143,66,185,6]],Tt(l,1.32))),g)for(let y of[-1,1])h([[y*148,57,47,26],[y*158,-12,91,31],[y*145,-95,109,23],[y*158,-152,73,14],[y*181,-164,67,3]],u)}}var os=.416,Vs=.412,as=.098;function pv(i,e,t){Et(i,t,[[-.092,.042,.061,-.003*e,.006,.85],[-.071,.046,.064],[-.029,.046,.054],[.016,.038,.041]],9);for(let n=0;n<4;n++){let s=.047-.029*n,r=[.163,.177,.165,.143][n],o=n===3?.014:.016;Wt(i,t,[[.019*e,-.069,s,o*1.36,o,.89],[.021*e,-.11,s,o*1.12,o],[-.003*e,.024-r,s,o,o],[-.034*e,-r,s+.004,o*.88,o*.86,.82],[-.044*e,-r,s+.005,.008,.009,.61]],6)}Wt(i,t,[[-.015*e,-.032,.02,.025,.029],[-.029*e,-.057,.057,.028,.026],[-.061*e,-.093,.07,.022,.02],[-.076*e,-.112,.048,.016,.014]],7)}function mv(i,e,t,n,s){Et(i,e,[[-.122,.121,.128,0,0,.69],[-.105,.121,.127],[-.035,.115,.13,0,0,1.06],[.041,.097,.109,-t*.038,.003,1],[.053,.062,.072,-t*.069,0,.82]],11,([r,o,a,l],c,h,u)=>[r,o+.016*N(c)*t+(u%3===1?.012:0),a,l*(u%4===1?.89:1)]),Et(i,s?n:Tt(e,.854),[[-.126,.124,.132,0,0,.71],[-.116,.123,.131],[-.106,.121,.127,0,0,1.17]],11,([r,o,a,l],c,h,u)=>[r,o+.016*N(c)*t+(u%3===1?.012:0),a,l])}function Dp(i,e,{fit:t,colors:n,clothing:s}){let{skin:r,cloth:o,scarf:a}=n,l=ne(i,e*t.shoulder,.524,-.002);l.scale.y=.973+.066*t.arm,si(l,"Upper arm",g=>{Et(g,r,[[-.354,.036,.037,0,-.003,.84],[-.325,.056,.056,.002*e,-.004],[-.277,.058,.065,-.007*e,.007],[-.198,.076,.082,.003*e,.014,1.06],[-.15,.083,.092,.006*e,.003,.72],[-.116,.084,.088,0,0,.39],[-.015,.094,.089]],10,([x,m,p,y],_,v)=>[x,m+(v>1&&v<5?.025*N(_+v*.9):0),p,y*(1+.07*N(_*3+v*.8))]),mv(g,o,e,a,s.top==="bordered")}).scale.set(t.arm,1,t.arm);let h=ne(l,0,-.318,0);si(h,"Forearm",g=>{if(ie(g,r,0,0,0,.058,.047,.058,!0),Et(g,r,[[-.298,.039,.041],[-.263,.042,.042,.004*e,.002],[-.221,.047,.051,.015*e,.003],[-.119,.065,.074,.022*e,.006],[-.076,.076,.078,.017*e,.005,1.06],[-.041,.069,.071,.01*e,.004],[-.014,.061,.06,.005*e,-.005,.9],[.031,.047,.043,0,-.004,.86]],11),s.top==="apron"||s.neck==="mantle"){Et(g,xn,[[-.275,.05,.053],[-.162,.066,.07,.014*e,.008]],12);for(let x of[0,1,2])ie(g,rn,.071*e-x*.008*e,-.18-x*.038,.012,.008)}}).scale.set(t.arm,1,t.arm);let d=ne(h,0,-.279,.002);return si(d,"Hand",g=>pv(g,e,r)).scale.set(t.arm*1.22,1.35*Math.pow(t.arm,.22),t.arm*1.18),{joint:l,fore:h,wrist:d,a:e}}function gv(i,e,t){let n=e?[[.057,-.394],[.089,-.19],[.095,-.159]]:[[.056,-.392],[.058,-.318],[.063,-.263]];for(let[s,r]of n){let o=e?0:Math.max(0,Math.min(1,(r+.312)/.106)),a=e?0:t*(.016*o-.005*(1-o)*Math.max(0,1-Math.abs(r+.312)*19)),l=e?(r+.39)*-.065:-.012*o;Et(i,xn,[[r-.012,s,s*1.06,a,l,.62],[r-.008,s+.002,s*1.07,a,l,.93],[r+.012,s+.003,s*1.09,a,l,1.06],[r+.015,s+.002,s*1.07,a,l,.71]],12)}if(!e){Wt(i,vi,[[0,-.416,.051,.011,.006],[0,-.321,.063,.012,.007],[t*.006,-.26,.068,.012,.006]],6,[1,0,0]);return}for(let s of[-1,1]){let r=[];for(let o=0;o<9;o++){let a=o/8,l=(a-.5)*2.7*s,c=.061+a*(e?.033:.03)+.003*s;r.push([N(l)*c,-.375+a*.161,Q(l)*c-.009*a,.012,.008])}Wt(i,e?vi:xn,r,6)}}function xv(i,e,t,n){let s=ne(i);if(Et(s,vi,[[-.098,.085,.162,0,.072,.68],[-.09,.089,.165,0,.072],[-.073,.089,.165,0,.072,1.26],[-.067,.085,.163,0,.072]],14),Et(s,n?xn:e,[[-.07,.081,.151,0,.068,.74],[-.036,.08,.135,0,.055],[-.006,.067,.108,0,.018],[.031,.049,.056]],12),n)ie(s,xn,0,-.044,.159,.084,.041,.074,!0);else for(let r=0;r<5;r++){let o=.02-r*.0016;ie(s,e,t*(-.055+r*.03),-.051,.192-.005*r,o,.02,.044-r*.003,!0)}for(let r of[.019,.126]){let o=r>.1?-.021:.018;Wt(s,n?vi:xn,[[-.079,-.07,r,.026,.01],[-.077,o-.029,r,.026,.012],[-.046,o-.003,r,.026,.012],[0,o+.008,r,.026,.012],[.046,o-.003,r,.026,.012],[.077,o-.029,r,.026,.012],[.079,-.07,r,.026,.01]],6,[1,0,0])}Wt(s,xn,[[0,.028,.044,.013,.006],[0,.009,.087,.012,.006],[0,-.008,.139,.013,.006]],6,[0,1,0]),ie(s,rn,0,.002,.113,.008,.008,.009)}function Up(i,e,{fit:t,colors:n,footwear:s}){let r=n.skin,o=s==="boots",a=ne(i,e*t.hips*.53,0,0);si(a,"Thigh",f=>{Et(f,r,[[-.467,.047,.052,0,.007,.9],[-.427,.065,.063,0,.015],[-.391,.066,.075,-e*.011,.012],[-.337,.074,.081,-e*.006,.008,1.079],[-.264,.095,.105,.013*e,.005,.82],[-.173,.098,.101,0,.006,.65],[-.095,.071,.074,0,0,.66]],11)}).scale.set(t.leg,1,t.leg);let c=ne(a,0,-os,0);si(c,"Calf",f=>{Et(f,r,[[-.433,.05,.049],[-.365,.046,.05],[-.312,.043,.054,-.005*e],[-.206,.068,.074,.017*e,-.012],[-.148,.078,.089,.02*e,-.021],[-.096,.072,.077,.015*e,-.014],[-.041,.06,.067,0,-.005],[.019,.059,.058,0,0,.82]],10,([g,x,m,p],y,_)=>[g,x+(_>2&&_<7?.014*N(y*2+_*.59):0),m,p*(1+.067*Q(y*3+_*.4))]),Et(f,r,[[-.055,.025,.019,-e*.005,.042,.78],[-.026,.051,.033,0,.047],[.01,.055,.032,0,.053],[.046,.041,.023,0,.052]],7),o&&Et(f,xn,[[-.437,.063,.063],[-.321,.062,.064],[-.179,.097,.098,0,-.013],[-.129,.1,.103,0,-.018]],12),s!=="low"&&gv(f,o,e)}).scale.set(t.leg,1,t.leg);let u=ne(c,0,-Vs,0);return si(u,"Footwear",f=>xv(f,r,e,o)).scale.set(t.leg*.83+.115,1,Math.sqrt(t.leg)),{hip:a,knee:c,foot:u,a:e}}var uf=new Map;function ff(i,e,t){let n=[i,e,t].join("/");if(uf.has(n))return uf.get(n);let s=64,r=384,o=vt(842),a=[i,e].map(u=>new qe(u).getRGB({},kt)),l=new Uint8Array(s*r*4);for(let u=0;u<r;u++)for(let d=0;d<s;d++){let f=d/s,g=(u-309)/48,x=Math.abs(f-.5)+Math.abs(g-.5),m=0;g>=0&&g<1?t==="diamonds"?m=x<.38?1:0:t==="borderedDiamonds"?m=g<.14||g>.86||x<.36?1:0:m=g>.82||f<.13||f<.77&&g<.18||f>.64&&f<.77&&g<.64||f>.28&&f<.7&&g>.45&&g<.64||f>.28&&f<.41&&g>.29&&g<.61?1:0:t==="band"&&(g<-.22&&g>-.43||g>1.17&&g<1.26)&&(m=1);let{r:p,g:y,b:_}=a[m],v=t==="borderedDiamonds"?255:255-o()*34-(u+d)%2*14;l.set([p*v,y*v,_*v,255],4*(u*s+d))}let c=new Ri(l,s,r);c.colorSpace=kt,c.wrapS=Ei,c.generateMipmaps=!0,c.magFilter=cn,c.minFilter=ni,c.needsUpdate=!0;let h=new En({map:c,vertexColors:!0,roughness:.98,flatShading:t==="key"||t==="band",side:Ht});return uf.set(n,h),h}function kp(i,e,t,n,s,r,o){let a=[],l=[],c=[],h=[];n.forEach((x,m)=>{for(let p=0;p<=t;p++){let[y,_,v,M]=o(p/t,x);if(a.push(y,_,v),l.push(M,M,M),c.push(p/t*r,x),m&&p){let S=m*(t+1)+p;h.push(S-t-2,S-1,S,S-t-2,S,S-t-1)}}});let u=new wt;u.setIndex(h);let d=new Ke(a,3);d.setUsage(Ou),u.setAttribute("position",d),u.setAttribute("color",new Ke(l,3)),u.setAttribute("uv",new Ke(c,2));let f=Kt(i,u,s);f.name=e;let g=d.array.slice();return u.computeBoundingSphere(),u.boundingSphere.radius+=.39,{pos:d,rest:g,refresh(){d.needsUpdate=!0,(!s.flatShading||!u.attributes.normal)&&u.computeVertexNormals()}}}var mh=i=>i*i*(3-2*i),Np=i=>Math.sign(i)*Math.abs(i)**.79;function Fp(i,{fit:e,colors:t,clothing:n}){let{hips:s,depth:r,waist:o,leg:a}=e,l=n.top==="bordered",c=l?.27:.216,h=[0,.095,.21,.33,.475,.62,.76,.88,1],{cloth:u,scarf:d}=t,f=l?"band":"key",g=[];function x(y){let _=y?ff("#834326","#c08148","diamonds"):ff(u,d,f),v=kp(i,y?"Apron":"Tunic hem",y?13:38,h,_,y?6:22,(M,S)=>{let A=y?(M-.5)*1.71:M*Oe,E=.052*N(9*A+2.31*S)+.028*Q(6*A-S)+.024*N(15*A-S*3),b=1+E*(.62+.38*S),w=mh(Ir((S-.09)*1.83)),C=o*1.035+(s*.53+a*.111+.016-o*1.035)*w+.013*S,I=r*(.946+.352*S),F=b*(y?1.086:1);return[Np(N(A))*C*F,.08-(c+.08)*S+.009*N(3*A+1)*S,Np(Q(A))*I*F,.53+.48*S+E*3.71]});g.push(v)}x(!1),n.top==="apron"&&x(!0);let m=NaN,p=NaN;return(y,_)=>{if(!(Math.abs(y-m)+Math.abs(_-p)<25e-5)){m=y,p=_;for(let v of g){let{rest:M,pos:S}=v;for(let A=0;A<M.length;A+=3){let E=M[A],b=M[A+1],w=M[A+2],C=w<0?-1:1,I=Math.max(0,C*y),F=Math.max(0,C*_),D=Math.max(I*mh(Ir(.84-E/(s*1.27))),F*mh(Ir(.84+E/(s*1.27)))),B=Ir((.056-b)/(.056+c)),k=N(D),j=Ir(Math.abs(w)/r),H=k*B;S.array[A]=E*(1+.05*H),S.array[A+1]=b+H*j*(.63*Math.abs(w)+.343*c*k),S.array[A+2]=w+C*(H*(.079+c*.73)+.089*Math.max(0,a-1)*k*mh(Ir((.069-b)/.057)))*Math.min(1,Math.abs(w)/(.54*r))}v.refresh()}}}}function Op(i,{fit:e,colors:t}){let{shoulder:n,depth:s}=e,r=Array.from({length:16},(l,c)=>c/15),o=ff(t.scarf,t.cloth,"borderedDiamonds"),a=kp(i,"Mantle",36,r,o,16,(l,c)=>{let h=l*2-1,u=Q(h*14+.48*N(c*3+h))+.34*N(24*h+c),d=1-Math.exp(-c*19),f=n*(.66+.18*d+.17*c)+.092*c;return[h*f,.639-c*(.834-.072*h*h)+.009*u*c,-s*(1.056+.234*d-.179*h*h)-.052*c-.019*u*d,.8+.16*u+.086*c]});return(l,c,h,u)=>{let{pos:d,rest:f}=a;for(let g=0;g<r.length;g++){let x=r[g],m=x*x,p=.085+.23*c+.21*h+.048*N(2.6*l-4*x)+.061*c*Q(u*2-4*x);for(let y=0;y<=36;y++){let _=(g*37+y)*3,v=N(l*3+y*.34-x*4);d.array[_]=f[_]+m*(.031*N(l*1.77-x*4)+c*.056*N(u-3*x)),d.array[_+1]=f[_+1]+m*(p*p*.56+.012*v),d.array[_+2]=f[_+2]-m*(p+.039*v)}}a.refresh()}}function yv(i,{fit:e}){let{waist:t,depth:n}=e;Et(i,vi,[[.066,t*1.108,n*1.031,0,0,.7],[.078,t*1.124,n*1.05],[.125,t*1.114,n*1.041],[.134,t*1.095,n*1.041,0,0,1.3]],18);let s=ne(i,-.012,.099,n*1.066,-.054);s.scale.setScalar(.834);for(let r of[-1,1])Y(s,rn,0,r*.029,0,.092,.011,.012),Y(s,rn,r*.042,0,0,.012,.059,.012),Y(s,r>0?ss:xn,r*.071,0,-.009,.01,.062,.019);Y(s,ss,.024,0,.009,.044,.007,.008);for(let r=0;r<3;r++){let o=.46+.122*r;ie(i,rn,N(o)*t*1.124,.106,Q(o)*n*1.055,.0058)}}function _v(i,{fit:e,look:t}){let{waist:n,shoulder:s,depth:r}=e,o=n+.054,a=r*.741;for(let c of[-1,1]){let h=t.form&&c>0?.035:0,u=[[-s*.679,.59,r*.756],[-s*.51,.452,r*.994+h],[-s*.21,.361,r*1.14+h],[-.003,.298,r*1.15+h*.48],[n*.41,.223,r*1.126],[n*.748,.163,r*1.055],...c>0?[[o-.026,.122,a+.019],[o+.009,.087,a+.014]]:[[n*.952,.128,r*.58],[n*1.104,.108,r*.29],[n*1.122,.097,-r*.17],[o-.012,.074,-a+.032]]];rs(i,xn,u.map(([d,f,g],x)=>[-1,-.84,.84,1].map((m,p)=>[d+m*(x>5?.009:.021)*e.arm**.32,f+m*(x>5?.021:.014)*e.arm**.32,(g+(p===1||p===2?.017:.014)-(c<0?.019:0))*c,[.41,.94,.76,.35][p]])))}let l=ne(i,o,-.007,a,1.196);l.rotation.z=.19,l.scale.set(.744*e.arm**.37,1.072,.75*e.arm**.44);for(let c=-4;c<=4;c++)Y(l,Tt(xn,1.71),c*.021,.011,.077-.017*Math.abs(c/4)**1.7,.009,.003,.004);for(let c of[-.024,.024])Y(l,rn,c,.119,.034,.005,.055,.008);for(let c of[.092,.147])Y(l,ss,0,c,.034,.051,.006,.008);Y(l,xn,0,.12,.027,.043,.062,.014),l.rotation.x=-.066,Et(l,vi,[[-.104,.086,.038],[-.087,.121,.057],[.058,.117,.057],[.089,.105,.041]],10),Et(l,xn,[[-.013,.106,.048,0,.021,.7],[.012,.125,.057,0,.019],[.084,.121,.055,0,.016,1.12],[.101,.104,.044,0,.004]],10),Y(l,vi,0,-.019,.076,.041,.11,.014),Y(l,rn,0,-.026,.084,.038,.031,.009),Y(l,ss,0,-.023,.088,.025,.014,.006);for(let c of[-1,1])ie(l,rn,c*.089,.017,.058,.006)}function vv(i,{colors:e,fit:t,look:n,clothing:s}){let{cloth:r,skin:o}=e,{arm:a,waist:l,shoulder:c,depth:h,neck:u}=t;if(Et(i,r,[[.081,l*.98,h*.964,0,0,.64],[.125,l*1.072,h*1.032,0,0,.66],[.158,l*1.18,h*1.11,0,0,1.045],[.198,l*1.092,h*1.074],[.248,l*1.039,h*1.035],[.341,c*.918,h*1.099,0,.01],[.424,c,h*1.126,0,n.form?.028:.008],[.512,c*1.036,h],[.572,c*.886,h*.836,0,-.003,.9],s.neck?[.612,.107,.101,0,-.002,.74]:[.608,.104*t.head,.09*t.head,0,-.006,.8]],18,([d,f,g,x],m,p,y)=>{let _=[0,0,1,.882,.81,.54,.36,.23,.3,0][p],v=N(7*m+p*1.12)*.084+N(5*m-p*.42)*.066;return[d*(1+_*v),f+_*(N(m*3+p)*.026+Q(m*5)*.016),g*(1+_*v),x*(1+_*v*2.82)*(p===7?.7:p===6?.86:1)]}),Et(i,o,[[.537,.102,.098,0,0,.71],[.608,.106*t.head,.092*t.head,0,-.006,.86],[.65+u,.085*t.head,.085*t.head,-.014,.013,.56],[.705+u,.08*t.head,.085*t.head,-.014,.014,.51]],12,([d,f,g,x],m,p)=>[d,f,g,x*(.91+.14*Q(4*m+p*.65))]),s.top==="apron"){let d=[[.086,l*.854,h*1.047],[.154,l*.921,h*1.117],[.251,l*.866,h*1.183],[.435,c*.55,h*1.157],[.473,c*.49,h*1.136]];rs(i,xn,d.map(([f,g,x])=>[-1,-.54,0,.54,1].map(m=>[m*g,f,x*(1-.285*m*m)+(f<.2?.006:n.form?.042:.014)])));for(let f of[-1,1])Wt(i,vi,[[f*c*.475,.426,h*1.022+(n.form?.044:.018),.021,.009],[f*c*.52,.515,h*.935,.021,.008],[f*c*.55,.573,h*.71,.021,.008],[f*c*.56,.604,0,.021,.009],[f*c*.55,.573,-h*.75,.021,.009],[f*c*.52,.51,-h*.93,.021,.009],[f*c*.503,.404,-h*1.026,.021,.009],[f*l*.651,.251,-h*.91,.021,.009],[f*l*.722,.108,-h*.847,.021,.009]]),ie(i,rn,f*c*.375,.447,h*.977+(n.form?.048:.029),.009)}}function bv(i,{fit:e,colors:t,clothing:n}){let{shoulder:s,depth:r}=e,{scarf:o}=t;Et(i,Tt(o,.92),[[.518,s*.79,r*1.07,0,-.015,.52],[.565,s*.941,r*1.194,0,-.012,.87],[.617,s*.901,r*1.183,0,-.015,.93],[.641,s*.74,r*1.052,0,-.006,1.06],[.642,.089*e.head,.094*e.head,0,-.002,.81]],20,([u,d,f,g],x,m)=>[u,d-.021*Q(x)+.009*N(3*x+m*.5),f,g]);let a=n.neck==="sash"?.62:1,l=[[.63,.063,.01,.5],[.88,.153,.022,.61],[1,.169,.018,.74],[1.04,.133,.02,1.11],[.989,.109,.003,.86],[.968,.116,-.031,.52],[1.017,.079,-.04,.93],[.936,.049,-.04,1.16],[.834,.045,-.023,.82],[.821,.023,.018,.92],[.776,.005,.018,1.17],[.69,.003,.01,.79],[0,.032,0,.49],[0,.086,0,.47]].map(([u,d,f,g],x)=>Array.from({length:24},(m,p)=>{let y=p*Oe/24,_=N(y),v=Q(y),M=Math.max(0,v),S=Math.max(0,-v),A=N(5*y+x*.31)*.029+.032*Q(3*y+x*.5),E=u*(1+A),w=.642+.041*_**6+.046*S+.014*N(3*y+.25)+.009*Q(6*y)+f*_*M*1.43-d*a*(.376+.82*M**3),C=u?s*E*1.067:e.head*.078,I=u?r*E*(1.364+.063*M):e.head*.079;return[_*C,w,v*I,g*(.938+A*2)]}));if(Rr(i,o,[...l,l[0]],{cap:!1}),n.neck==="shawl")for(let u of[-1,1])rs(i,Tt(o,u===1?.96:.68),[0,.17,.45,.78,1].map(d=>[-1,-.64,-.21,.25,.74,1].map((f,g)=>[s*(.731+d*.209)+(.009+.056*d)*f+u*.022*d,.563-d*(u===1?.185:.231)+.008*f,r*(1.024-.134*d)+.003+.063*Math.min(1,3*d)+d*(u*.018+.025*Q(6*f+.91*d)),[.73,1.09,.9,.64,.96,.77][g]])));let c=ne(i,s*.754,.563,r*1.082+.037,.747);ie(i,Tt(o,.844),s*.674,.567,r*.924,.053,.045,.039,!0);let h=at(s/.29,.78,1.17);c.scale.set(h,h,h*.72),c.rotation.x=-.245,ie(c,vi,0,0,0,.054,.057,.024,!0),ie(c,rn,0,0,.008,.049,.052,.025,!0),ie(c,ss,-.004,.004,.018,.039,.041,.022,!0),ie(c,rn,-.004,.002,.021,.033,.035,.022,!0);for(let u=0;u<10;u++)ie(c,ss,.024*N(u*Oe/10),.024*Q(u*Oe/10),.037,.003)}function Bp(i,e){let{clothing:t,colors:n,fit:s}=e;if(si(i,t.top,o=>{vv(o,e),yv(o,e),t.bag&&_v(o,e),t.neck&&bv(o,e)}),t.neck==="mantle")return Op(i,e);if(!t.neck)return()=>{};let r=ne(i,s.shoulder*.55,.617,-s.depth*.99);return si(r,"Scarf ends",o=>{for(let a of[1,-1]){let l=[0,.22,.63,.87,1].map(c=>[-1,-.64,-.18,.27,.74,1].map((h,u)=>[(.045+.013*c)*h-.057*c+a*.017*c,-c*(a===1?.224:.183)-.022*h*c,-.008-.082*c+.019*Q(h*6+c)+a*.012,u%2?.81:1]));rs(o,Tt(n.scarf,a>0?.71:1.04),l)}}),(o,a,l,c,h)=>{r.rotation.x=.068+.159*a+.241*l+.044*N(o*3.2+c)*(.45+.55*a),r.rotation.z=.044*h*a}}var gh=1.483,xh=2.686,zp=10,Zt=(i,e,t)=>i+(e-i)*t,yh=i=>i*i*(3-2*i),Ja=i=>at(i,0,1),_h=(i,e,t)=>yh(Ja((i-e)/(t-e)));function Mv(i,e,t){let n=Zt(.586*gh,.305*xh,e),s=n/t,r=Zt(.341,.309,e),o=Zt(.75,.637,e),a=Zt(-.199,-.079,e),l=.551/t-.096*e*(1-e),c=8*e,h,u,d;if(i<s){let f=i/s,g=Ja((i-l)/(s-l));h=a*(1-_h(f,0,.182))+o*yh(g)-c*(s-l)*g*g*(1-g);let x=h>0?.218:-.084;d=as*Q(h)+x*N(h),u=r-i*t+x*(1-Q(h))+as*N(h)}else{let f=(i-s)/(1-s),g=r-n+.218*(1-Q(o))+as*N(o),x=r-.084*(1-Q(a))+as*N(a),m=t*(1-s);u=Zt(g,x,yh(f))-m*f*(f-1)*(2*f-1);let p=(f*(1-f))**2,y=4.15*(2*f-1)+.38,_=23*f**14;u-=e*p*(y+_);let v=as*Q(o)+.218*N(o),M=as*Q(a)-.084*N(a);d=Zt(v,M,yh(f))+Zt(.041,.237,e)*N(Ee*f)**2*(1.33-.97*f)+e*.078*N(Ee*Ja((f-.625)/.375))**2,h=o+Zt(.044,.59,e)*N(Ee*Ja(f*1.81))**2,h=Zt(h,a,_h(f,.21,.884));let S=c*(1-s)*f*(1-f)**8;h+=S,d+=S*(.218*Q(o)-as*N(o)),u+=S*v}return{z:u,y:d,roll:h}}function Sv(i,e){let t=at(Math.hypot(i,e),.08,os+Vs-1e-5),n=Math.acos(at((t*t+os*os-Vs*Vs)/(2*t*os),-1,1)),s=Math.acos(at((t*t-os*os-Vs*Vs)/(2*os*Vs),-1,1)),r=-Math.atan2(e,i)-n;return{hip:r,knee:s,ankle:-r-s}}function Hp({pelvis:i,torso:e,head:t,eyes:n,tail:s,arms:r,legs:o,drape:a,fit:l},c){let h=n.scale.y,{phase:u=.18,blend:d=0,run:f=0,raise:g=0}=c;return function(m,p,y=0,_=!1,v=!1){let M=(m+.28*N(m*1.47)+15.6)%3.9;n.scale.y=h*(1-.97*_h(M,1.72,1.8)*(1-_h(M,1.81,1.939)));let S=p>0?y/p:0,A=1-Math.exp(-p*(S>.01?14:11));d+=(Ja(S/.84)-d)*A;let E=Zt(gh,xh,f);f+=(Number(_)-f)*(1-Math.exp(-zp*p)),g+=(Number(v)-g)*(1-Math.exp(-p*8));let b=Zt(gh,xh,f),w=_?xh:gh,C=(y+S*Math.log(b/E)/zp)/w;u=(u+C/l.height)%1;let I=d,F=f*I,D=1-I,B=u*Oe,k=N(m*2.2),j=N(B-.162),H=Q(B-.21),oe=Zt(.078,.113,f)*H*I,ce=Zt(.029,.014,f)*j*I+D*(.011+.004*N(m*1.17)),xe=Zt(.918+.0028*k,Zt(.875-.025*Q(2*B-.37),.855-.027*Q(2*B-1.41),f),I);for(let ge of o){let{a:Re}=ge,q=(u+(Re===1?.5:0))%1,$=Mv(q,f,b),U=Zt(.032*Re,$.z,I)+N(oe)*ge.hip.position.x,G=Zt(as,$.y,I),he=-ce+Re*(D*(.045+l.arm*.058)-I*.014),_e=xe-G,fe=Sv(Math.hypot(_e,he),U),{hip:Ie,knee:ae,foot:P}=ge;Ie.rotation.order="ZXY",Ie.rotation.set(fe.hip,0,Math.atan2(he,_e)),ae.rotation.x=fe.knee,P.rotation.set(fe.ankle+$.roll*I,Re*(.069+.355*D)-oe,-Ie.rotation.z)}i.position.set(ce,xe,0),i.rotation.y=oe,e.rotation.set(.015+.061*I+.146*F+.008*k*D,-oe*2.06-.041*D+.017*N(m*1.04),-.022*j*I-.012*D),t.rotation.set(-.036-.131*D-.061*I-.109*F+.016*Q(m*1.94)*D,oe*.945+.076*D*N(m*.8)-.094*D,.201*D+.017*j*I),s(m,I,F,B,j);for(let{a:ge,joint:Re,fore:q,wrist:$}of r){let U=ge*Q(B-.3),G=.38*I+.264*F,he=l.arm>1.3?.39:l.arm<.75?.263:.307;Re.rotation.set(.162+.023*I+.316*F-U*G,ge*(-.092-.13*F),ge*(he+.02*D*k-.026*U*I)),q.rotation.set(-.324-.206*I-.801*F-.149*U*I+.026*k*D,0,-ge*(.04+.116*D)),$.rotation.set(.037+.055*I*U,ge*.318,-ge*(.057+.018*k)),ge===-1&&g>.001&&(Re.rotation.z=Zt(Re.rotation.z,-1.1,g),Re.rotation.x=Zt(Re.rotation.x,-.42,g),q.rotation.z=Zt(q.rotation.z,-1.42+.21*N(m*9),g))}Object.assign(c,{phase:u,blend:d,run:f,raise:g}),a(-o[0].hip.rotation.x,-o[1].hip.rotation.x)}}function ls(i,e={},{ground:t=!0,motion:n={}}={}){let s=_d(e),{fit:r}=s,o=ne(i),a=ne(o),l=ne(a),c=ne(l);a.scale.setScalar(r.height),c.scale.y=r.torso;let h=ne(c,-.014,.626+r.neck+.148*r.head,.031);h.scale.y=r.cranium;let u=ne(h);u.name="Lids",h.name="Head",h.userData.unit=r.head*.001,si(h,"Portrait",p=>{Pp(p,s,u),Lp(p,s)}),We(u);let d=Bp(c,s),f=Fp(l,s),g=[-1,1].map(p=>Dp(c,p,s)),x=[-1,1].map(p=>Up(l,p,s));t&&Po(o,0,.018,0,1.032,.559);let m=Hp({pelvis:l,torso:c,head:h,eyes:u,arms:g,legs:x,drape:f,tail:d,fit:r},n);return m(0,0),{root:o,motion:n,animate:m,reachForward(p){for(let{a:y,joint:_,fore:v,wrist:M}of g)_.rotation.x=-.5*p,_.rotation.z=y*(.12-.36*p),v.rotation.x=-.32-.87*p,M.rotation.z=y*1.3*p},coverEars(p){for(let{a:y,joint:_,fore:v,wrist:M}of g){let S=et(0,-1,0),A=_.quaternion.clone(),E=A.clone().setFromUnitVectors(S,et(.165*y,-.022,.27).normalize()),b=A.clone().setFromUnitVectors(S,et(-.174*y,.174,-.173).normalize()),w=A.clone().setFromUnitVectors(S,et(-.29*y,.87,-.36).normalize());_.quaternion.slerp(E,p),v.quaternion.slerp(E.invert().multiply(b),p),M.quaternion.slerp(b.invert().multiply(w),p)}},height:r.height*(.92+c.scale.y*(h.position.y+r.head*.239)),sockets:{head:h,torso:c,pelvis:l,rightHand:g[0].wrist,leftHand:g[1].wrist,rightFoot:x[0].foot,leftFoot:x[1].foot}}}function Vp(){let i=new ji,e=new Qi(-1,1,1,-1,.1,25),t=document.createElement("canvas");t.width=t.height=768;let n=t.getContext("2d"),s=n.createRadialGradient(301,270,19,330,328,612);s.addColorStop(0,"#f6e2d1"),s.addColorStop(.67,"#e5cab6"),s.addColorStop(1,"#c59e89"),n.fillStyle=s,n.fillRect(0,0,768,768),i.background=new An(t),i.background.colorSpace=kt;let r=new mi("#fff0da",2.84);r.position.set(2.37,5.3,5.4),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-2.65,right:2.65,top:2.6,bottom:-2,near:1,far:15}),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-26e-5,r.shadow.normalBias=.0045;let o=new mi("#ffd39e",2.41);o.position.set(-3,4,-4),i.add(r,o,new Ki("#f8f5ff","#f1b891",1.61));let a=new _t(new nn(16,16),new La({opacity:.222,color:"#744b32",depthWrite:!1}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a);let l=1,c=new _t(new xr(.439,.467,64),new It({color:11032366,side:Ht}));c.rotation.x=-Math.PI/2,c.scale.y=1.36,i.add(c);let h=1.29;function u(f){let g=e.left+f/innerWidth*(e.right-e.left),x=1+Math.round(g/h);if(x>=0&&x<=2)return x}function d(f,g,x,m,p){c.visible=p!==void 0,c.visible&&c.position.set((p-1)*h,.009,0);let y=innerWidth,_=innerHeight,v=document.getElementById("editor").getBoundingClientRect(),M=v.width>y*.74?y:v.left,S=document.getElementById("preview").getBoundingClientRect().top;l+=(1-Math.exp(-18*m))*(x-l);let A=Math.min(S/(g+.263),M/(c.visible?4.05:1.84))/l,E=at(1-l,0,.74)*g*.522,b=g*.5+E;e.left=-.5*M/A,e.right=e.left+y/A,e.top=S*.5/A,e.bottom=e.top-_/A,e.position.set(0,b+.478,6),e.lookAt(et(0,b,0)),e.updateProjectionMatrix(),f.render(i,e)}return{scene:i,render:d,spacing:h,pickBuild:u}}var Gp="#32303a",vh="#9e422d",Pr="#f0d19b";function Wp(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s);let r=new An(n);return r.colorSpace=kt,r.anisotropy=4,new En({map:r,transparent:!0,roughness:1,depthWrite:!1})}function wv(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,1),i.fillStyle=Gp,i.strokeStyle=Gp,i.lineWidth=10,i.lineCap="round";let s=new Path2D("M -9 -55 L 13 -55 L 8 -15 L 26 8 L -21 8 L -8 -15 Z M -9 -54 L -6 -69 L 4 -69 L 4 -54 M -11 -68 Q -14 -86 9 -83 L 15 -71 L 11 -71 L 10 -64 Z");i.fill(s),i.stroke(new Path2D("M -8 5 L -18 35 L -39 54 L -32 56 M 11 4 L 29 22 L 27 56 L 36 56 M -6 -48 L -29 -37 L -33 -69 M 6 -48 L 31 -30 L 46 -50")),i.fill(new Path2D("M 35 -70 L 35 -64 Q 8 -63 39 -25 L 33 -22 L 55 -22 L 49 -25 Q 80 -63 53 -64 L 53 -70 Z")),i.strokeStyle=Pr,i.lineWidth=2,i.stroke(new Path2D("M -18 3 L 20 3 M 31 -49 L 58 -49 M 5 -75 L 8 -75")),i.restore()}function Xp(i,e,t,n,s){let r=Wp(1024,256,o=>{o.fillStyle=vh,o.fillRect(0,208,1024,46),o.fillStyle=Pr;for(let a=0;a<20;a++)o.save(),o.translate(a*52,212),o.fill(new Path2D("M0 0 H47 V36 H12 V14 H31 V22 H21 V28 H38 V8 H7 V36 H0 Z")),o.restore();for(let a=0;a<7;a++)wv(o,64+a*146,123,a<4?1:-1)});Kt(i,new nn(s,s/4),r,e,t,n).castShadow=!1}function qp(i,e,t){let n=Wp(768,768,r=>{r.translate(384,384);let o=(l,c)=>{r.fillStyle=c,r.beginPath(),r.arc(0,0,l,0,Oe),r.fill()};o(382,vh),o(373,Pr),o(364,vh),o(293,Pr),o(281,vh),o(274,Pr),r.fillStyle=Pr;for(let l=0;l<28;l++)r.rotate(Oe/28),r.fill(new Path2D("M -35 302 H 34 V 355 H -16 V 322 H 9 V 333 H -5 V 344 H 22 V 313 H -24 V 355 H -35 Z"));for(let l=0;l<2;l++)r.rotate(Ee),r.fillStyle="#344256",r.fill(new Path2D("M -203 10 Q -137 -54 -70 -68 Q 30 -113 95 -58 L 147 -91 L 128 -51 Q 168 -47 217 40 Q 158 -8 66 -9 Q 49 25 2 34 L 17 -5 Q -70 7 -124 7 L -168 3 L -201 21 Z M 187 16 Q 230 -5 246 14 L 213 35 L 207 78 L 182 42 Z")),r.fillStyle=Pr,r.fillRect(-137,-18,9,8),r.translate(0,116);r.resetTransform();let a=vt(53);for(let l=0;l<768;l+=8)for(let c=0;c<768;c+=8)r.fillStyle=a()>.5?"#ffffff14":"#602b0619",r.fillRect(l,c,8,8),r.fillStyle="#9e83665c",r.fillRect(l,c,1,8),r.fillRect(l,c,8,1)}),s=Kt(i,new gr(1.88,72),n,e,.011,t);return s.rotation.x=-Ee/2,s.castShadow=!1,s}var df={value:0};function $a(i){let e=vt(),t=new Uint8Array(256*256);for(let s=0;s<t.length;s++)t[s]=e()*255;let n=new Ri(t,256,256,To);n.magFilter=cn,n.minFilter=Cu,n.generateMipmaps=!0,n.wrapS=n.wrapT=Ei,n.needsUpdate=!0,i.onBeforeCompile=s=>{s.uniforms.sand={value:n},s.uniforms.weather=df,s.vertexShader=`varying vec3 local; varying vec3 worldAt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 local=position; worldAt=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`varying vec3 local; varying vec3 worldAt; uniform sampler2D sand; uniform float weather;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 q=local.xz+local.y*vec2(.64,1.);
 float freckles=texture2D(sand,q*.431).r*.13+texture2D(sand,q*.086).r*.095+texture2D(sand,q*.014).r*.082;
 vec2 p=worldAt.xz-vec2(.62,.26)*weather;
 float cover=.5+.24*sin(p.x*.21+.61*sin(p.y*.18))+.18*sin(p.y*.289+p.x*.13)+.15*sin(p.x*.376+p.y*.23);
 diffuseColor.rgb*=(.862+freckles)*(1.-vec3(.139,.109,.067)*smoothstep(.51,.93,cover));`)}}function Tv(i){let e=ne(i);ie(e,"#efefdb",0,0,0,.09,.085,.256),ie(e,"#fff7da",0,.072,.18,.068),Ue(e,"#f8b643",[0,.053,.215],[0,.045,.339],.036,.005,5),rt(e,"#e5eee8",[[0,0,-.12],[-.11,.024,-.374],[.106,.035,-.374]]),We(e);let t=[-1,1].map(n=>{let s=ne(e);return rt(s,"#e9e4ce",[[0,0,.141],[n*.35,.095,.06],[0,0,-.107],[n*.35,.095,.06],[n*.32,.057,-.123],[0,0,-.107]]),rt(s,"#37464a",[[n*.35,.095,.06],[n*.65,.036,-.237],[n*.32,.057,-.123]]),We(s),s});return(n,s,r,o,a,l)=>{e.position.set(s,r,o),e.rotation.set(0,a,l,"YXZ");let c=.54*N(n*8.83)*Math.max(0,N(n*1.48))**2;t[0].rotation.z=-c,t[1].rotation.z=c}}function Av(i){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,31);n.addColorStop(0,"#fff"),n.addColorStop(1,"#fff0"),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new wt,r=[[41,3,-11.92],[44.12,1.38,-5.76],[95,Mt(95,35.81)+.46,35.81],[3,Mt(3,-50)+10.22,-50]],o=new Jt(new Float32Array(r.length*12*3),3);s.setAttribute("position",o);let a=new Jt(new Float32Array(o.count),1);s.setAttribute("density",a);let l=new mr({color:"#e5dfd1",map:new An(e),transparent:!0,size:1.69,depthWrite:!1});l.onBeforeCompile=h=>{h.vertexShader=`attribute float density; varying float fade;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 fade=density;`),h.fragmentShader=`varying float fade;
`+h.fragmentShader.replace("#include <map_particle_fragment>",`#include <map_particle_fragment>
 diffuseColor.a*=fade;`)};let c=new bo(s,l);return c.frustumCulled=!1,i.add(c),h=>{for(let[u,[d,f,g]]of r.entries())for(let x=0;x<12;x++){let m=(x/12+h*.257)%1;o.setXYZ(u*12+x,d+m*m*2.89+.22*N(x+h*2)*m,f+m*3.19,g+.54*m+.19*Q(x+h*1.43)*m),a.setX(u*12+x,.29*N(m*3.14)*(1-m))}o.needsUpdate=a.needsUpdate=!0}}function Yp(i){let e=Av(i),t=Array.from({length:9},()=>Tv(i)),n=vt(445),s=new wt,r=[];for(let c=0;c<210;c++)r.push(n()*25,n()*4,n()*25);s.setAttribute("position",new Ke(r,3));let o=new bo(s,new mr({color:"#ffeb97",size:.038,transparent:!0,opacity:.68,depthWrite:!1}));i.add(o);let a=new Tn({side:un,depthWrite:!1,vertexShader:`varying vec3 direction;
     void main(){direction=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}`,fragmentShader:`varying vec3 direction;
     void main(){
       vec3 n=normalize(direction);
       vec3 sky=mix(vec3(.67,.78,.74),vec3(.17,.5,.75),smoothstep(-.025,.46,n.y));
       float sun=pow(max(0.,dot(n,normalize(vec3(-.84,.33,.47)))),12.);
       gl_FragColor=vec4(sky+sun*vec3(.32,.17,.058),1.);
       #include <colorspace_fragment>
     }`}),l=Kt(i,new Ia(66,32,16),a);return l.castShadow=l.receiveShadow=!1,l.renderOrder=100,l.frustumCulled=!1,(c,h)=>{df.value=c,l.position.copy(h),e(c);let u=s.attributes.position;for(let d=0;d<u.count;d++){let f=d*3,g=(y,_)=>y-25*Math.round((y-_)/25),x=g(r[f]+.64*c+.27*N(c+d),h.x),m=g(r[f+2]+.17*c+.23*Q(d*.48+c),h.z),p=Mt(x,m)+r[f+1]+N(d+c)*.24;u.setXYZ(d,x,x>46||Math.abs(m)>22?p:-4,m)}u.needsUpdate=!0,o.frustumCulled=!1;for(let d=0;d<t.length;d++){let f=c*(.22+.014*d)+d*1.8,g=-6+Q(f)*(9+d%3),x=(d<4?0:d<7?-39:39)+N(f)*13;t[d](c+4*d,g,4.51+.61*(d%4)+1.26*Q(f*2),x,Math.atan2(-N(f)*(9+d%3),Q(f)*13),.24+.09*N(f*3))}}}var ja={Kore:{speed:1.24,stops:[[1.82,8.97,.3,1.55],[-2.62,8.93,3.2,-1.38],[-1.34,5.62,2.2,-2.69],[2.17,4.11,1.2,0],[5.97,9.31,3.7,0]]},Doros:{speed:1.31,stops:[[4.11,-2.38,2.1,-1.94],[.88,-.63,1,-1.37],[-1.43,.16,4.1,-.96],[.68,-1.53,1.54,.78]]},Phaon:{speed:1.47,stops:[[9.21,1.28,.2,1.57],[13.34,2.36,.46,1.31],[19.73,1.74,2.23,2.67],[24.58,5.23,.4,0],[21.7,10.39,5,0],[22.79,1.02,.7,-1.56],[15.42,2.41,.4,-1.6]]},Cleo:{speed:1.21,stops:[[41.26,-8.62,3.4,Math.PI],[41.89,-5.69,2.7,1.5],[37.08,-3.44,1,-1.2],[37.63,-8.31,3.1,2.71]]},Simo:{speed:1.54,stops:[[36.1,5.32,.8,Math.PI],[36.54,-1.07,1,1.54],[44.43,1.5,3.17,1.4],[37.18,2.24,.8,0],[38.74,9.91,5.8,.82]]},Lydos:{speed:1.28,stops:[[11,-32,1.23,.62],[16.2,-30.58,4.7,0],[21,-34.92,.5,1.24],[30,-36.52,3.14,1.57],[19.3,-33.47,1.07,-1.67]]},Thessa:{speed:1.16,stops:[[47.61,13.6,2.51,1.52],[48.62,6.27,.88,1.46],[57.71,6.17,.4,0],[58.66,14.32,4.19,-1.67],[57.31,24.08,2.95,-1.34],[50.07,23.17,1.33,Math.PI]]},Melas:{speed:1.42,stops:[[66.7,-28,1.48,1.48],[82.32,-27.96,3.1,1.91],[87.56,-31.69,2.91,Math.PI],[82.53,-27.63,.35,-1.58]]},Tima:{speed:1.39,stops:[[33.67,32,.41,-1.57],[22.3,33.01,2.7,0],[17.57,36.16,2.3,-1],[24.12,42.26,.62,1.57],[38.14,43.71,4.9,.22]]}};function Zp(i,{stops:e,speed:t}){let n=e.map(([c,h],u)=>{let[d,f]=e[(u+1)%e.length];return i.route([c,h],[d,f])}),s=0,r=0,o=e[0][2],a=0,l=0;return(c,h,u,d)=>{let f=c.point,g=e[s][3],x=0;if(d)return a=0,[0,c.root.rotation.y];if(o>0)o-=h;else{let m=n[s][r];if(m){let p=m[0]-f[0],y=m[1]-f[1],_=Math.hypot(p,y);g=Math.atan2(p,y);let v=Vn(c.root.rotation.y,g);a=Math.min(t,a+h*4.1,Math.sqrt(7*_));let M=Math.min(_,a*h*Math.max(0,Math.cos(v))),S=f[0]+Math.sin(g)*M,A=f[1]+Math.cos(g)*M,E=Math.hypot(u.x-S,u.z-A);if(E<.71&&E<Math.hypot(u.x-f[0],u.z-f[1])&&l<1.93)return a=0,l+=h,[0,g];f[0]=S,f[1]=A,x=M,E>1&&(l=0),_-M<1e-6&&r++}r===n[s].length&&(r=0,s=(s+1)%e.length,a=0,o=e[s][2])}return[x,g]}}var Jp=$o.flatMap((i,e)=>i.slice(1).map(([t,n],s)=>{let[r,o]=i[s],a=t-r,l=n-o;return{x:r,z:o,a,b:l,len:a*a+l*l,r:e<4?1.47:1}}));function Ur(i,e){let t=20;for(let n of Jp){let s=i-n.x,r=e-n.z;if(Math.abs(s)>Math.abs(n.a)+t+2||Math.abs(r)>Math.abs(n.b)+t+2)continue;let o=at((s*n.a+r*n.b)/n.len,0,1);t=Math.min(t,Math.hypot(s-o*n.a,r-o*n.b)-n.r)}return t}var Ka=(i,e,t)=>Object.values(Lh).some(([n,s,r])=>Math.hypot(n-i,s-e)<r+t),Lr=-10,Dr=-80,No=136,ko=160;function Ev(i){let e=document.createElement("canvas"),t=16;e.width=No*t,e.height=ko*t;let n=e.getContext("2d",{willReadFrequently:!0}),s=vt(3929);n.scale(t,t),n.translate(-Lr,-Dr);function r(l,c,h,u){let d=n.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,u),d.addColorStop(.44,u+"aa"),d.addColorStop(1,u+"00"),n.fillStyle=d,n.fillRect(l-h,c-h,2*h,2*h)}n.fillStyle="#afaa5d",n.fillRect(Lr,Dr,No,ko);for(let l=0;l<5200;l++){let c=Lr+No*s(),h=Dr+ko*s(),u=s()+.16*Q(c*.31)+.19*N(h*.24+c*.32),d=c<3?"#d6b175":c>87&&h>-17&&h<25?"#b9a07b":h<-36&&c>25&&c<71?"#76844c":Math.abs(c-75)<8?"#899c49":u<.36?"#9da355":u<.73?"#b9af60":"#cbaf67";r(c,h,.7+4*s(),d)}for(let[l,c,h]of Object.values(Lh))r(l,c,h+1.3,"#c5a265");for(let[l,c,h,u]of jo){n.fillStyle="#bc8f48",n.fillRect(l-h/2,c-u/2,h,u),n.fillStyle="#977039";for(let d=0;d<h;d+=.32)n.fillRect(l-h/2+d,c-u/2,.064,u)}for(let[l,c,h]of Yr)n.fillStyle="#a57b44",n.fillRect(l-.48,c-h/2,.96,h),n.fillStyle="#98713d",n.fillRect(l-.22,c-h/2,.44,h);n.lineCap=n.lineJoin="round";for(let[l,c]of[[1.25,"#b6985f55"],[.68,"#caa86abf"],[.16,"#d5b278"],[-.42,"#dec08b"]])for(let[h,[u,...d]]of $o.entries()){n.strokeStyle=c,n.lineWidth=(h<4?2.94:2)+l,n.beginPath(),n.moveTo(...u);for(let f of d)n.lineTo(...f);n.stroke()}for(let{x:l,z:c,a:h,b:u,r:d,len:f}of Jp){n.save(),n.translate(l,c),n.rotate(Math.atan2(u,h));for(let g=0;g<Math.sqrt(f)*29;g++){let x=s()*Math.sqrt(f),m=(s()-.5)*2*d;n.fillStyle=g%3?"#8a5e363b":"#f8dfb78d",n.fillRect(x,m,.046+s()**3*.283,.045+s()*.05)}n.restore()}for(let l=0;l<52500;l++){let c=Lr+No*s(),h=Dr+ko*s();n.fillStyle=l%3?"#77522c27":"#ffedb74a",n.beginPath(),n.ellipse(c,h,.042+.137*s(),.03+.07*s(),s()*Oe,0,Oe),n.fill()}for(let[l,c,h,u]of i){n.save(),n.translate(l,c),n.scale(h,u);let d=n.createRadialGradient(0,0,0,0,0,1.56);d.addColorStop(0,"#442814c9"),d.addColorStop(.5,"#52352073"),d.addColorStop(1,"#52352000"),n.fillStyle=d,n.fillRect(-1.56,-1.56,3.12,3.12),n.restore()}let o=new An(e);o.colorSpace=kt,o.anisotropy=4;let a=new En({map:o,roughness:1});return $a(a),a}function Cv(i,e){let t=Ev(e),n=[];for(let s=Lr;s<Lr+No;s+=16)for(let r=Dr;r<Dr+ko;r+=16){let o=[],a=[],l=[];for(let u=0;u<=32;u++)for(let d=0;d<=32;d++){let f=s+d*.5,g=r+u*.5,x=Mt(f,g);if(f<Lt.west&&(x-=Math.min(2,(Lt.west-f)*(g>=Lt.north&&g<=Lt.south?3.2:1.5))),Dh(f,g)&&(x=Math.min(-.061,x)),o.push(f,x,g),a.push((f-Lr)/No,1-(g-Dr)/ko),!d||!u||Ko(f-.25,g-.25))continue;let m=u*33+d;l.push(m-34,m-1,m-33,m-1,m,m-33)}if(!l.length)continue;let c=new wt;c.setAttribute("position",new Ke(o,3)),c.setAttribute("uv",new Ke(a,2)),c.setIndex(l),c.computeVertexNormals();let h=Kt(i,c,t);h.castShadow=!1,n.push(h)}return n}function Rv(i,e){let t=vt(107),n=new Map,s=new En({vertexColors:!0,side:Ht,roughness:.98});s.onBeforeCompile=a=>{a.uniforms.breeze=e,a.vertexShader=`uniform float breeze; attribute float tip;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     float gust=sin(position.x*.93+position.z*.57-breeze*1.76)+.47*sin(position.z*2.3-breeze*2.8);
     transformed.xz+=tip*vec2(.19,.07)*gust;
   `)};let r=["#7a8935","#a2aa45","#b9ba54","#d4be60","#cc9d44","#89934a","#fff1c1","#c74624","#cf924a","#869b49","#738038","#e8cc71","#ae8241"].map(a=>new qe(a));function o(a,l,c,h,u,d=!1){let f=Math.floor(a/12)+32*Math.floor(l/12);n.has(f)||n.set(f,{p:[],c:[],t:[]});let{p:g,c:x,t:m}=n.get(f);function p(y,_,v,M,S,A){g.push(y,_,v),x.push(M.r*S,M.g*S,M.b*S),m.push(A)}for(let y=0;y<u;y++){let _=t()*Oe,v=c*t()*.86,M=c*(.53+t()*.67),S=.033+M*.079,A=a+v*Q(_),E=l+v*N(_),b=Mt(A,E)-.021,w=S*Q(_),C=S*N(_),I=r[h],F=A+.36*M*N(_),D=E-.36*M*Q(_);if(p(A-w,b,E-C,I,.44,0),p(A+w,b,E+C,I,.55,0),p(F,b+M,D,I,1.29,M),d&&y%3===0){let B=r[d];for(let k of[-1,1])p(F,b+M-.02,D,B,.7,M),p(F+k*w*1.13,b+M+.045,D+k*C*1.13,B,1.2,M),p(F-C,b+M+.042,D+w,B,1,M)}}}for(let a=0;a<24700;a++){let l=-4+117*t(),c=-69+138*t();if(l<47&&c>-22.52&&c<20.54||gs(l,c)<3.1||Ur(l,c)<-.12||Ka(l,c,-.57))continue;let h=Math.abs(l-Nt.x)<6,u=h||c<-36&&l>29,d=N(l*.63+c*.14)+N(c*.77-l*.39),f=(.14+.23*t())*(h?1.68:1),g=u?9+a%2:d<0?a%3:2+a%4;if(o(l,c,f,g,6+Math.floor(t()*5),a%7===0?6+a%3:!1),a%15===0&&Ur(l,c)>1)for(let x=0;x<6;x++){let m=Oe*t(),p=t()*.86;o(l+p*N(m),c+p*Q(m),f*1.19,g,7,a%2?6:7)}}for(let[a,l,c,h]of jo)for(let u=0;u<c*h*21;u++)o(a+(t()-.5)*c,l+(t()-.5)*h,.73+t()*.29,u%3?11:12,5);for(let{p:a,c:l,t:c}of n.values()){let h=new wt;h.setAttribute("position",new Ke(a,3)),h.setAttribute("color",new Ke(l,3)),h.setAttribute("tip",new Ke(c,1)),h.computeVertexNormals();let u=Kt(i,h,s);u.castShadow=!1}}function Iv(i,e){let t=new En({color:"#2a8988",roughness:.31});t.onBeforeCompile=s=>{s.uniforms.time=e,s.fragmentShader=`uniform float time;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     vec2 p=vUv*vec2(10.,152.);
     float u=p.y+time*.78;
     float width=abs(p.x-5.-.45*sin((76.-p.y)*.36)-.32*cos((76.-p.y)*.68));
     float warp=sin(p.x*.8+u*1.3)+.4*sin(3.1*p.x+1.41*u)+.16*sin(5.3*p.x-4.*u);
     float glint=sin(u*16.+3.7*warp)+.67*sin(31.6*u+4.1*warp+2.8*p.x)+.68*sin(p.x*3.97+u*7.6);
     diffuseColor.rgb=mix(vec3(.009,.107,.142),vec3(.061,.421,.358),smoothstep(0.,3.,width+warp*.36));
     diffuseColor.rgb*=1.+.088*glint;
     diffuseColor.rgb+=vec3(.36,.54,.47)*(smoothstep(2.03,2.33,glint)+smoothstep(2.46,2.75,width+.058*glint));
   `)},t.defines={USE_UV:""};let n=Kt(i,new nn(10,152),t,Nt.x,-.53,0);return n.rotation.x=-Math.PI/2,n.castShadow=!1,n}function $p(i,e){let t={value:0},n=Cv(i,e);Rv(i,t),n.push(Iv(i,t));for(let s of Nt.crossings){let r=Kt(i,new nn(9.12,3.7),new It({visible:!1}),Nt.x,0,s);r.rotation.x=-Math.PI/2,r.castShadow=!1,n.push(r)}return{ground:n,update:s=>t.value=s}}function jp(i,e){let t=vt(82);function n(a,l){let c=[],h=[],u=[];for(let d=0;d<13;d++){let f=d*2.4,g=.15+t()*.51,x=g*N(f),m=g*Q(f),p=.75-.72*g+t()*.14;ie(a,d%2?"#637536":"#7a893c",x,p-.123,m,.39,.247,.364).rotation.y=f;for(let y=0;y<10;y++){let _=y*2.4+f,v=.38*t(),M=x+v*Q(_),S=m+v*N(_),A=p+.074-v*.46,E=y%3?c:h,b=.12*N(_),w=.12*Q(_);if(E.push([M,A-.08,S],[M+b,A+.129,S+w],[M-w,A+.08,S+b]),l&&y===0)for(let C=0;C<3;C++){let I=C*Oe/3;u.push([M,A+.079,S],[M+.142*N(I),A+.176,S+.142*Q(I)],[M+.11*N(I+1.51),A+.163,S+.11*Q(I+1.51)])}}}rt(a,"#929e46",c),rt(a,"#b4bb5f",h),l&&rt(a,"#ffd79c",u)}let s=Array.from({length:4},(a,l)=>{let c=ne(null);if(l<2)n(c,l===1);else if(l===2)for(let h=0;h<12;h++){let u=h*2.4,d=.12+t()*.51;ie(c,h%3?"#aa8e6d":"#d2b590",N(u)*d,.024,Q(u)*d,.068+t()*.14,.05+t()*.11,.117).rotation.y=u}else for(let h=0;h<19;h++){let u=h*2.4,d=.1+t()*.38,f=d*Q(u),g=d*N(u),x=.59+t()*.48;rt(c,h%2?"#839338":"#b1ae47",[[f-.049,-.08,g],[f+.062,-.08,g],[f*1.52,x,g*1.37]]),h%4===0&&(Ue(c,"#8d8342",[f,0,g],[f,x,g],.021,.013,4),ie(c,"#8b522b",f,x,g,.048,.123,.048))}return We(c).children[0]}),r=new Map,o=(a,l,c,h)=>{let u=a+4*(Math.floor(l/23)+16*Math.floor(c/23));r.has(u)||r.set(u,{i:a,items:[]});let d=new dt().makeRotationY(Oe*t()).scale(new V(h,h,h));r.get(u).items.push(d.setPosition(l,Mt(l,c),c))};for(let a=0;a<2500;a++){let l=-4+112*t(),c=t()*132-66;Ko(l,c)||gs(l,c)<4||Ur(l,c)<-.32||o(2,l,c,.39+t()*.64)}for(let[a,l,c]of[...e])if(!(c>2.3||t()>.67))for(let h=0;h<3;h++){let u=t()*Oe,d=.67+t()*1.04,f=a+d*N(u),g=l+d*Q(u);if(Ur(f,g)<.68||Ka(f,g,.69)||gs(f,g)<3.4||Ko(f,g))continue;let x=.39+t()*.62;o(h%2,f,g,x),e.push([f,g,x,x])}for(let a=0;a<300;a++){let l=t()*132-66,c=t()<.5?-1:1;if(Nt.crossings.some(u=>Math.abs(l-u)<2.84))continue;let h=75+.45*N(l*.36)+.32*Q(l*.68)+c*(3.15+t()*.85);o(3,h,l,.53+t()*.74)}for(let{i:a,items:l}of r.values()){let c=s[a],h=new Aa(c.geometry,c.material,l.length);l.forEach((u,d)=>h.setMatrixAt(d,u)),h.receiveShadow=!0,h.castShadow=a!==2,i.add(h)}}function Kp(i,e,{pot:t,crate:n}){let s=vt(779);i(94,-40,r=>{let o=Mt(94,-40);for(let a=-5;a<=5;a++)for(let l=-5;l<=5;l++){let c=94+a*.832,h=-40+l*.832;if(Math.hypot(a,l)>5.7||s()<.17)continue;let u=Y(r,a%4&&l%4?"#c6ae88":"#b79070",c-94,Mt(c,h)-o-.061,h+40,.79,.156,.789);u.rotation.z=Mt(c+.5,h)-Mt(c-.5,h),u.rotation.x=Mt(c,h-.5)-Mt(c,h+.5),u.rotation.y=s()*.041}});for(let[r,o]of[[89.78,-45.2],[98,-36.27],[95,-46.48],[90,-36.58]])i(r,o,a=>{for(let l=0;l<5;l++)Y(a,l%2?"#b69971":"#dac297",.65*s(),s()*.26,s()*.61,.62,.28,.48).rotation.set(.12,.49*l,.16)}),e.push([r+.31,o+.33,.93]);for(let[r,o]of[[51,-.8],[56.37,-25.24],[65.48,23.92],[7.64,30.8],[38.46,-33.03],[-.29,-26.38],[82.35,-25.79],[84.32,23.77]])i(r,o,a=>{me(a,"#b69575",0,.11,0,.395,.5,.325,8),me(a,"#ecd1a1",0,.734,0,.253,.96,.209,8),me(a,"#52746a",0,1.18,0,.23,.13,.241,8),ie(a,"#cb9242",0,1.32,0,.173,.167,.173);for(let l=0;l<4;l++)Y(a,"#735232",0,.77-l*.072,.209,.16,.021,.043)},Math.atan2(14.5-r,-o)),e.push([r,o,.562]);for(let[r,o,a]of[[48.57,7.91,4],[43.16,25.48,3],[27.28,32.27,2],[40.63,32.98,4]])i(r,o,c=>{let h=Mt(r,o);for(let u=0;u<=a;u++){let d=u*1.74,f=Mt(r+d,o)-h;if(Y(c,"#75432b",d,f+.387,0,.127,1.016,.14).rotation.z=s()*.076,u!==0)for(let g of[.33,.69])Ue(c,"#ad7440",[d-1.74,Mt(r+d-1.74,o)-h+g,.037],[d,f+g,.031],.059,.05,5)}}),e.push([r+a*1.74/2,o,a*1.74/2+.28,.338]);for(let[r,o]of[[91.33,42],[98,44],[53.88,-44.12],[3.91,-53.54],[37.26,49.5],[18.34,-29.5],[98,18.88]])i(r,o,a=>{n(a,0,0,0),t(a,.63,0,.46,.281),t(a,.15,0,.693,.204)}),e.push([r+.26,o+.24,1,1])}var bi="#f2d8ac",Oo="#d0a372",Qa="#b38761",el="#b04c33",Cn="#764126",Fo="#e8ad49",pf="#286062",Ui="#433b37",Bo=vt(301);function mf(i,e){me(i,"#745334",0,.082,0,e,.164,e,12);for(let t=0;t<12;t++){let n=t*Oe/12,s=ne(i,N(n)*e,0,Q(n)*e,n);Y(s,t%3?bi:"#ddb786",0,.117,0,e*.51,.234,.136),Y(s,Oo,0,.061,.073,e*.51,.035,.017)}xp(ne(i,0,.159,0),e*.86,e*.86)}function tl(i,e=1){let t=ne(i);for(let n=0;n<7;n++){let s=ne(t,0,0,0,n*2.4);ie(s,n%2?"#ff9c21":"#ffce4d",.143,.23,.067,.116,.28+.21*Bo(),.095).rotation.z=n%3*.23}return We(t),t.children[0].material=new It({vertexColors:!0}),n=>t.scale.set(e,e*(1+.19*N(n*9)+.11*N(n*7)),e)}function Qp(i,e,{crate:t,pot:n}){let s=[];function r(a,l,c,h=0){let u=ne(i,a,0,l,h);return c(u),We(u),u}function o(a,l,c,h=!1){let u=Math.ceil((l-a)/1.14),d=(l-a)/u,[f,g]=h?[c,(a+l)/2]:[(a+l)/2,c];e.push([f,g,...h?[.52,(l-a)/2]:[(l-a)/2,.52]]),r(f,g,x=>{let m=h?2.27:1.74;Y(x,Qa,0,m/2,0,d*u,m,.46);for(let p=0;p<u;p++){let y=ne(x,(p-(u-1)/2)*d,0,0);for(let _=0;_<4;_++)Y(y,["#daba8d","#e0c195","#cfa97b","#e6c39b"][Math.floor(Bo()*4)],0,m*(_+.5)/4,0,d-.017,m/4-.019,.51+.04*Bo());Y(y,bi,0,m+.088,0,d-.012,.172,.68),p%2&&Y(y,Oo,0,m+.396,0,.67,.46,.54)}},h?Ee/2:0)}for(let a of[Lt.north,Lt.south]){let l=Lt.west;for(let[c]of Jo.filter(h=>h[1]===a))o(l,c-1.93,a),l=c+1.93;o(l,Lt.east,a)}o(Lt.north,-.96,Lt.east,!0),o(3.92,Lt.south,Lt.east,!0);for(let[a,l]of Jo){let c=a===Lt.east,h=c?2.95:2.14,u=c?5.04:3.03,d=c?1.54:.83;r(a,l,f=>{for(let g of[-1,1]){let x=ne(f,g*h,0,0);e.push([a+(c?0:g*h),l+(c?g*h:0),d/2+.29,d/2+.29]);for(let m=0;m<9;m++)Y(x,m%3?Oo:bi,0,(m+.5)*u/9,0,d,u/9-.011,d);for(let m of[.24,u-.44,u])Y(x,bi,0,m,0,d+.22,.2,d+.22);for(let m of[-1,1])Y(x,c?el:pf,0,u*.64,m*(d*.5+.03),d*.59,u*.48,.055),Y(x,Fo,0,u*.7,m*(d*.5+.07),d*.26,d*.26,.06).rotation.z=.785;if(c)for(let m of[-1,1])for(let p of[-1,1])Y(x,Oo,m*.59,u+.35,p*.59,.45,.58,.45);else me(x,Fo,0,u+.21,0,.19,.29,.084,7)}if(c){Y(f,Qa,0,3.84,0,4.47,.56,1.04),Y(f,bi,0,4.18,0,4.55,.17,1.29);for(let g=-6;g<7;g++){let x=g*.216;Y(f,g%2?"#e9c59a":bi,N(x)*2.22,1.71+Q(x)*2.22,0,.471,.42,1.18).rotation.z=-x}for(let g of[-1,1])ie(f,Fo,0,3.89,g*.63,.29,.3,.07,!0)}},c?Ee/2:0)}for(let[a,l,c,h]of[[25.78,-6.15,4.93,0],[25.78,7.46,4.52,0],[5.22,10.72,6.86,Ee/2],[30.11,-11.79,5.73,Ee/2]])r(a,l,u=>{let d=f=>3.86-.48*(1-(2*f/c)**2);for(let f=0;f<12;f++){let g=(f/12-.5)*c,x=g+c/12;Ue(u,Cn,[g,d(g),0],[x,d(x),0],.019,.019,4)}for(let f=0;f<4;f++){let g=(f-1.5)*.9,x=d(g),m=.57+.19*(f%3),p=[pf,bi,el,bi][f];for(let y=0;y<7;y++){let _=(v,M)=>[g+(v-3.5)*.104,x-m*M+.043*N(v*.71),M*.17+.064*Q(v*2.03)];for(let[v,M,S]of[[0,.79,p],[.79,.85,Fo],[.85,1,p]])rt(u,S,[_(y,v),_(y,M),_(y+1,M),_(y,v),_(y+1,M),_(y+1,v)])}for(let y of[-1,1])Y(u,Cn,g+y*.24,x,.024,.042,.19,.057)}},h);return r(41.24,4.37,a=>{for(let l of[-1,1])Y(a,Qa,l*.74,.244,0,.31,.49,.47);Y(a,bi,0,.511,0,2.37,.141,.62)}),e.push([41.24,4.37,1.45,.58]),r(34.35,-3.8,a=>{for(let l of[-.47,.47])Y(a,Cn,l,.54,.63,.09,.128,3.17);for(let l=0;l<7;l++)Y(a,l%2?"#aa6135":"#995c34",0,.64,(l-3)*.227,1.36,.11,.219);for(let l of[-1,1]){Ue(a,Cn,[.76*l,.536,0],[.9*l,.536,0],.092);for(let c=0;c<3;c++)Y(a,Cn,l*.67,.76+c*.144,0,.079,.118,1.67);for(let c=0;c<12;c++){let h=ne(a,l*.81,.549,0);h.rotation.x=c*Oe/12,Y(h,Ui,0,.516,0,.095,.073,.29),Y(h,Cn,0,.46,0,.11,.086,.261),c%2&&Y(h,Cn,0,.216,0,.07,.446,.066)}n(a,0,.71,l*.35,.33)}}),e.push([34.35,-3.18,1.14,1.91]),r(41,8.5,a=>{for(let l=-2;l<=2;l++)zs(a,3.89,l*1.45,3.17),e.push([44.89,8.5+l*1.45,.66]);Y(a,el,3.89,3.29,0,.87,.24,7),Y(a,bi,3.89,3.5,0,1.12,.19,7.29);for(let l of[-1,1]){let c=ne(a,l*1.48,0,3.57);e.push([41+l*1.48,12.07,1.24,.56]);for(let h of[-1,1])Y(c,Cn,h*.81,.68,0,.145,1.39,.15);Y(c,Cn,0,.89,0,1.94,.2,.22);for(let h of[-1,1]){let u=ne(c,h*.42,.89,-.14);u.rotation.x=Ee/2,me(u,Fo,0,0,0,.424,.124,.415,16),me(u,l===1?pf:el,0,-.08,0,.364,.069,.37,16),ie(u,Fo,0,-.112,0,.118,.087,.118)}}}),r(41,-11.92,a=>{Yn(a,"#b65734",[[-.03,1.57],[.95,1.58],[1.83,1.29],[2.45,.64],[3,.52]],16);for(let[l,c]of[[.22,1.58],[1,1.59],[1.84,1.31],[2.94,.61]])me(a,Oo,0,l,0,c,.14,c,16);me(a,Ui,0,3.018,0,.418,.036,.422,16),Y(a,Ui,0,.58,1.54,.938,1.07,.11);for(let l=-3;l<=3;l++){let c=l*.442;Y(a,bi,.61*N(c),.83+.61*Q(c),1.53,.258,.244,.28).rotation.z=-c}for(let l=0;l<4;l++)n(a,-2.08-l*.19,0,l*.89,.35+.092*Bo());for(let l=0;l<3;l++)Bs(a,2.1,1.21*l,.84)}),e.push([41,-11.92,1.94],[38.64,-10.6,.89,2],[43.14,-10.72,.71,1.81]),s.push(tl(ne(i,41,.17,-10.27),1.17)),r(44.3,-5.67,a=>{Y(a,Qa,0,.43,0,1.79,.86,2.3),Y(a,Ui,0,.922,0,1.86,.132,2.39);for(let l=0;l<33;l++)ie(a,l%4?Ui:"#ed5523",Bo()-.53,1.04,Bo()*1.52-.78,.141);for(let l of[-1,1])Y(a,Cn,.768,1.56,l*1.23,.17,3.12,.17),Ue(a,Cn,[.78,3.1,l*1.23],[-1.46,2.61,l*1.23],.1);for(let l=0;l<11;l++)Y(a,l%3?el:"#f4c994",-.36,2.93,(l-5)*.269,2.57,.111,.266).rotation.z=.219;me(a,Cn,-1.68,.426,.8,.389,.852,.354,9),Y(a,Ui,-1.68,.961,.8,.47,.21,.49),Y(a,Ui,-1.68,1.11,.8,.52,.15,.88),Ue(a,Ui,[-1.68,1.1,.38],[-1.68,1.12,-.14],.105,.027),t(a,-1.42,0,-.92)}),e.push([44.3,-5.67,1.25,1.61],[42.67,-4.87,.64],[42.88,-6.59,.69,.7]),s.push(tl(ne(i,44.16,1.06,-5.67),1.34)),r(-4,-29,a=>{me(a,Qa,0,.23,0,.985,.46,.9,10),me(a,Cn,0,2.29,0,.23,4.24,.18,8),Y(a,Cn,-1.1,4,0,5.6,.24,.23),Ue(a,Cn,[0,1.66,0],[-3.27,4,0],.132);for(let l of[.48,1.72,3.82,4.16])me(a,Ui,0,l,0,.256,.1);Ue(a,Ui,[-3.63,4,0],[-3.63,1.96,0],.032);for(let l=-1;l<=1;l++)Ue(a,Oo,[-3.63,1.96,0],[-3.63,1.21,l*.66],.026);for(let l=0;l<2;l++)t(a,-3.63,.35,l*.89-.44);for(let l of[-1,1])is(a,.28,.06,l*1.26,.32)}),e.push([-4,-29,1.21]),a=>s.forEach(l=>l(a))}var Rn="#75452d",Mi="#ad7040",Ho="#e8b976",Mh="#987e63",Sh="#ffe4b7",cs="#e8c397",zo="#b34c31",Pv="#43633b",bh="#305a6b",gf="#eba641";function Lv(i,e){let t="#754e39";Yn(i,t,[[-.34,.38],[.52,.24],[2.04,.186,.159,.079],[3.59,.167,.13,-.165],[4,.116]],7);for(let n=0;n<9;n++){let s=n*2.399,r=1.55*(1-n/12),o=3.03+n*.189,a=r*Q(s),l=r*N(s);Ue(i,t,[0,o-.94,0],[a,o+.05,l],.106,.052,5),n<6&&Ue(i,t,[0,.21,0],[.72*Q(s),-.06,.72*N(s)],.14,.049,5);for(let c=0;c<4;c++){let h=a+.46*N(s+c*1.57),u=l+.46*Q(s+c*1.57);ie(i,c%2?"#335339":"#4b6939",h,o,u,.94,.61,.79).rotation.y=s,ie(i,e()<.42?"#657d3d":"#788949",h,o+.31,u,.79,.48,.77).rotation.y=s}}}function Dv(i,e,t){for(let n of[-e/2,0,e/2])Y(i,Rn,n,.53,0,.106,1.68,.131),Y(i,Mi,n,1.19,0,.118,.106,.774);for(let n of[.81,1.22])Y(i,Mi,0,n,0,e,.059,.058);for(let n=0;n<e;n++){let s=ne(i,-e/2+n+.5,0,0);sn(s,Rn,[[.08,-.36,.03],[-.12,.45,0],[.08,1,0],[.34,1.18,.03]],.068,.043,5);for(let r=0;r<14;r++){let o=r*2.39,a=.44*N(o),l=.35*Q(o),c=1.23+t()*.21-.18*Math.abs(Q(o));ie(s,["#628131","#809536","#49682b","#99ab42"][r%4],a,c,l,.278,.097,.29).rotation.set(.44*Q(o),o,.27*N(o))}for(let r of[-1,1])for(let o=0;o<8;o++)ie(s,o%2?"#613969":"#50305c",r*.23+.095*N(o*2.4),.971-o*.045,r*.295+.091*Q(o*2.4),.081-o*.0035)}}function Uv(i,e){for(let t of[-1,1]){for(let n=0;n<6;n++)Y(i,n%3?e:"#f7cc8d",t*.91,.991,(n-2.5)*.568,2.78,.054,.573).rotation.z=-t*.843;Y(i,Rn,0,.923,t*1.78,.082,2.44,.105);for(let n of[-1,1])Ue(i,Ho,[0,2.09,t*1.72],[2.25*n,-.12,t*2.02],.027)}Y(i,Rn,0,2.09,0,.083,.105,4.07),rt(i,e,[[-1.86,-.1,-1.711],[0,2.11,-1.711],[1.86,-.1,-1.711]]),Y(i,"#775c45",0,.035,0,3.82,.217,3.58),Bs(i,-.68,1.69,.8)}function em(i,e){let t=e?3.97:8.67,n=e?2.1:2.67;Yn(i,"#eed1a2",[[-.83,n],[.25,n],[t,n*.71]],14);for(let r=0;r<6;r++){let o=n*(1-r*.057)+.036;me(i,r%2?cs:e?bh:zo,0,t*r/5,0,o,r===5?.21:.145,o,14)}for(let r=0;r<7;r++){let o=ne(i,0,0,0,r*Oe/7+Ee/14);Y(o,"#644538",0,t-.93,n*.73,.33,.76,.24),Y(o,cs,0,t-1.31,n*.73,.44,.119,.33)}for(let r=0;r<14;r++){let o=ne(i,0,0,0,r*Oe/14+Ee/14);for(let a=0;a<6;a++){let l=(r*23+a*17)%29/29*(t-1.5)+.29;Y(o,a%3?"#d8ad7b":"#d1a374",.67*N(r*12+a*7),l,n*(1-.29*l/t)*.975,.274,.112,.028)}r%2===0&&(Y(o,e?bh:zo,0,t-.86,n*.738,.04,.72,.16),Y(o,Sh,0,t-.521,n*.738,.62,.095,.38))}let s=ne(i,0,0,0,Ee/14);for(let r of[-1,1]){for(let o=0;o<4;o++)Y(s,o%2?"#995434":"#a66937",r*(o+.5)*.158,1.056,n*1.014,.15,2.09,.031);for(let o of[.53,1.78])Y(s,"#503936",r*.313,o,n*1.026,.586,.079,.049);ie(s,gf,r*.132,1.09,n*1.04,.066)}Y(s,Rn,0,1.04,n*.956,1.31,2.29,.22);for(let r=-1;r<=1;r+=2)Y(s,cs,r*.732,1.09,n*.958,.173,2.35,.255);if(Y(s,Mi,0,2.27,n*.952,1.89,.186,.33),e)me(i,zo,0,4.71,0,1.98,1.42,.12,14),ie(i,gf,0,5.46,0,.137),Ue(i,Rn,[0,3.56,1.35],[0,3.56,2.37],.157);else{me(i,cs,0,8.81,0,2.37,.26,2.37,14),me(i,bh,0,9.05,0,2.29,.21,2.29,14);for(let r=0;r<8;r++){let o=r*Ee/4;zs(ne(i,0,9.15,0),1.71*Q(o),1.71*N(o),2.91)}me(i,zo,0,12.74,0,2.49,1.42,.23,12),me(i,gf,0,13.53,0,.23,.47,.055,8),me(i,"#48382e",0,9.51,0,.47,.72,1.04)}}function Nv(i,e){for(let t=-11;t<=11;t++){let n=ne(i,t*.4,0,0);Y(n,e?t%3?cs:"#f6dbb0":t%3?Mi:"#8f542e",0,-.102,0,.391,.194,3.76);for(let s of[-1,1])e?Y(n,t%3?Mh:cs,0,.12,s*1.88,.39,.29,.32):me(n,"#594539",0,.003,s*1.6,.026,.015,.026,5)}for(let t of[-1,1]){Y(i,e?Mh:Rn,0,-.282,t*1.47,9.11,.237,.284);for(let n=-2;n<=2;n++){let s=ne(i,n*2.16,0,t*1.87);if(e)Y(s,cs,0,.41,0,.391,.861,.412),Y(s,Sh,0,.891,0,.467,.131,.463);else{me(s,Rn,0,-.438,0,.13,2.66,.131,8);for(let r=0;r<3;r++)me(s,Ho,0,.661+r*.053,0,.15,.046,.148,8);n<2&&sn(s,Ho,[[0,.72,0],[1.08,.514,0],[2.16,.72,0]],.045)}}e&&Y(i,cs,0,.614,t*1.88,8.59,.19,.266)}}function tm(i,e,t,{pot:n,crate:s}){let r=vt(227),o=[],a=[],l=[];function c(y,_,v,M=0){let S=ne(i,y,Mt(y,_),_,M);return v(S),We(S),S}function h(y,_,v,M,S,A,E="#c49665",b=0,w){let C=c(y,_,v,b);return e.push([y,_,M,w]),o.push([y,_,M*.84,E]),l.push([y,_,M,w??M]),t("site-"+y+"-"+_,C,{name:S,examine:A,kind:"site"},[]),C}for(let[y,_]of Nt.crossings.entries()){let v=ne(i,Nt.x,0,_);Nv(v,!y),We(v);for(let M of[-1,1])e.push([75,_+M*1.894,4.78,.344])}let u=h(3,-50,y=>em(y,!1),3,"The Pharos","The stone on the seaward side has worn as smooth as soap.","#c75c3e");a.push(tl(ne(u,0,9.9,0),2.67)),h(13,-27.8,y=>{Y(y,Rn,0,.41,0,8.4,.29,.15);for(let _=-4;_<=4;_++){let v=ne(y,_,0,0),M=1.61-.061*_*_;Y(v,Mi,0,.17,0,.263,.405,2.98);for(let S of[-1,1])sn(v,Rn,[[0,.48,0],[0,.71,S*M*.66],[0,1.19,S*M],[0,2,S*M*1.12]],.104,.079),Ue(v,Mi,[0,0,S*1.67],[0,1.12,S*M],.096)}for(let _ of[-1,1])for(let v=0;v<4;v++){let M=Array.from({length:9},(S,A)=>[A-4,.865+v*.196,_*(1.61-.061*(A-4)**2)*(.83+v*.097)]);sn(y,v%2?Mi:"#cc9055",M,.104,.104,6)}},4.54,"Shipwright\u2019s cradle","A child has scratched a little fleet of warships into the keel.","#925032",0,2.06);for(let[y,_,v]of[[7,-29.1,.2],[20,-28,0],[32,-37.3,.05],[35,-43.6,.55],[42,-37.36,1.21]])h(y,_,M=>{for(let S=0;S<6;S++){let A=S<3?0:S<5?1:2,E=(S-[1,3.5,5][A])*.47,b=A*.398+.21;Ue(M,Rn,[E,b,-1.84],[E,b,1.84],.233,.224,9);for(let w of[-1,1])Ue(M,Ho,[E,b,1.837*w],[E,b,1.86*w],.19,.19,9),Ue(M,Mi,[E,b,1.86*w],[E,b,1.87*w],.09,.088,9)}},v>1?2.23:1.28,"Seasoned pine","The red mark on the ends belongs to the shipyard.","#ac7245",v,v>1?1.3:2.26);let d=h(39,47,y=>em(y,!0),2.49,"Grain mill","A floury handprint on the latch. A much smaller one on the lintel.","#b47b48",Ee),f=ne(d,0,3.56,2.32);for(let y=0;y<8;y++){let _=ne(f);_.rotation.z=y*Ee/4,Y(_,Rn,0,1.54,0,.058,3.17,.058),rt(_,Sh,[[0,.57,0],[0,3.12,0],[.877,3.03,-.145]]),Ue(_,Ho,[0,.57,0],[.88,3.03,-.145],.023)}ie(f,Mi,0,0,0,.23),We(f),a.push(y=>f.rotation.z=-.44*y);for(let[y,_,v]of Yr)h(y,_,M=>Dv(M,v,r),.72,"Grapevines","The fruit on the side facing the road has all been picked.","#687637",Ee/2,v/2+.36);for(let[y,_]of[[16,40],[21,40],[11,44],[15,48],[22.8,48],[10.6,38.6],[17.1,51.1],[26.34,45.2],[24,36.1]])h(y,_,v=>hh(v,0,0,1.13),.733,"Olive tree","A strip of linen tied round the trunk bears a family name.","#687834",r()*Oe);for(let[y,_]of[[53,48.8],[60,42],[16,45.8]])h(y,_,v=>{for(let M of[-1,1])Bs(v,0,M*.47);Bs(v,.93,0),is(v,0,1.03,.47,.26)},1.44,"Cooper\u2019s barrels","They smell of resin and last year\u2019s wine.");for(let[y,_,v]of[[90,37,1],[95,45,0],[100.72,40,0],[56,-42,1]])h(y,_,M=>Uv(M,v?zo:bh),2.37,"Pitched tent","Sandals outside. A very loud snore inside.",v?"#b85a38":"#365d69",v?1.27:-1.98,2.41);c(95,35.81,y=>{for(let _=0;_<12;_++)ie(y,Mh,.74*N(_*.524),.053,.74*Q(_*.524),.236,.217,.23);for(let _=0;_<6;_++)Y(ne(y,0,.11,0,_*.594),Rn,0,.028*_,0,1.14,.131,.153)}),e.push([95,35.81,1.11]),a.push(tl(ne(i,95,Mt(95,35.81)+.19,35.81),1.48));for(let[y,_,v]of[[88,-39,4.88],[88,-42,4.8],[91,-45,1.33],[94,-46,4.14],[97,-45,3.48],[100,-42,1.24],[99,-37,3.34],[96,-35,1.27],[92,-35,3.86]])h(y,_,M=>{Y(M,Mh,0,-.117,0,1.27,.4,1.27),zs(M,0,0,v);for(let S=0;S<12;S++){let A=2.4*S;ie(M,S%3?Pv:"#859143",.31*Q(A),.09+.097*S,.31*N(A),.146,.19,.129)}},.964,"Old sanctuary","The name has been hammered off. A pair of carved feet remains.","#e3c595");c(88,-40.5,y=>{Y(y,cs,0,4.89,0,.98,.554,4.22),Y(y,Sh,0,5.24,0,1.16,.164,4.48);for(let _=-9;_<=9;_++)Y(y,zo,-.5,4.92,_*.2,.036,.144,.142).rotation.x=Ee/4});for(let[y,_]of[[91,14],[94,17.38],[101,17.84],[103,6],[104,12],[91.17,1.83]])h(y,_,v=>{for(let M=0;M<5;M++){let S=M*2.4,A=ie(v,M%2?"#726153":"#998374",.67*Q(S),.226,.75*N(S),.896,.655+.155*M,.84);A.rotation.y=S;for(let E=1;E<4;E++)ie(v,E%2?"#c46b3a":"#69917d",1.18*Q(S),.41+.14*E,1.22*N(S),.236,.211,.273).rotation.y=S}},1.94,"Copper outcrop","Green stains trace the seams of copper through the rock.","#9d7254");c(101,21,y=>{for(let _ of[-1,1])Y(y,Rn,_*1.41,1.66,0,.28,3.62,.31),Ue(y,Mi,[_*1.41,1.92,0],[_*.55,3.03,0],.11);Y(y,Mi,0,3.21,0,3.82,.31,.316),me(y,Rn,0,2.59,0,.27,.27).rotation.z=Ee/2,Ue(y,Ho,[0,2.81,0],[0,1.16,0],.034),s(y,0,.31,0)}),e.push([101,21,1.86,.784]),Kp(c,e,{pot:n,crate:s});let g=["#ac916e","#b49f83","#93816e","#d4b68d"],x=Array.from({length:5},(y,_)=>{let v=ne(null);return _<3?Lv(v,r):uh(v,4.48+r()),We(v),v}),m=[];for(let[y,_,v,M,S]of[[47,-49,22,14,147],[23,-49,13,10,38],[59,-19,8,13,24],[92,-51,16,12,41],[85,-14,5,14,23],[19,59,19,5,19],[52,55,17,8,28],[87,52,8,11,27],[9,-40,7,6,11],[15,26,12,3,15],[56,7,9,3,8],[99,27,6,3,6]])for(let A=0;A<S;A++){let E=y+v*(2*r()-1),b=_+M*(2*r()-1);if(E<-.3||E>108||Math.abs(b)>63||gs(E,b)<4.9||Ur(E,b)<1.49||Ka(E,b,1.51)||e.some(([D,B,k,j=k])=>Math.abs(E-D)<k+1.04&&Math.abs(b-B)<j+1.04)||m.some(([D,B])=>Math.hypot(D-E,B-b)<2.91))continue;m.push([E,b]),l.push([E,b,1.63,1.63]);let w=b<-29||E>80,C=w?A%3:3+A%2,I=.79+r()*.47,F=x[C].clone();i.add(F),F.position.set(E,Mt(E,b),b),F.rotation.y=r()*Oe,F.scale.setScalar(I),e.push([E,b,.61*I]),o.push([E,b,w?1.17:.67,w?"#43633b":"#4d7134"])}function p(y,_,v,M,S){c(y,_,A=>{for(let E=0;E<5;E++){let b=E*2.4,w=E?.64:0,C=ie(A,g[Math.floor(r()*4)],v*w*Q(b),-.34,v*w*N(b),v*(E?.73:1.09),E?M*(.4+r()*.36):M,v*.85);C.rotation.y=b,C.rotation.z=.11*r()}}),S&&(l.push([y,_,v*1.78,v*1.78]),e.push([y,_,v*1.26+.19]),o.push([y,_,v*1.12,"#ab967c"]))}for(let y=0;y<2;y++)for(let _=-4;_<=115;_+=2.6+r()*2.32)Math.abs(_-75)>3.6&&p(_,(y?1:-1)*(68+1.33*r()),2.54+r(),2+5*r(),!0);for(let y=-65;y<66;y+=3.36)p(111+r(),y,2.39+r(),3+6*r(),!0);for(let[y,_,v,M]of[[105,-4,3.4,6.2],[107,1,2.29,5.17],[107,8,2.1,4.2],[106,17,2.77,4.41],[105,21,1.85,2.9],[70,41,1.13,2.18],[7,57,2.9,2.77],[24,-41,2.17,3.11],[80,-17,1.34,1.71],[13.63,-46.2,2.13,2.28]])p(y,_,v,M,!0);for(let y=-65;y<66;y+=5)c(75,y,_=>{for(let v=0;v<20;v++){let M=r()*5,S=v%2?1:-1;if(Nt.crossings.some(b=>Math.abs(b-y-M)<2.17))continue;let A=75+S*(2.87+r()*.54)+.45*N((y+M)*.36)+.32*Q((y+M)*.68),E=.14+r()*.316;ie(_,g[v%4],A-75,Mt(A,y+M)-Mt(75,y),M,E,E*.9,E*.83)}}),!(y>=-25&&y<21)&&c(-6,y,_=>{for(let v=0;v<13;v++)ie(_,g[v%4],-.36-r()*1.37,-.53-Mt(-6,y),r()*5,.4+r()*.53,.44+r()*.42,.66)});return jp(i,l),{landmarks:o,shade:l,update(y){for(let _ of a)_(y)}}}function nm(i){let{west:e,east:t,north:n,south:s}=Lt,r=t-e,o=s-n,a=52,l=document.createElement("canvas");l.width=r*a,l.height=o*a;let c=l.getContext("2d",{willReadFrequently:!0}),h=vt(774),u=p=>p[Math.floor(h()*p.length)];c.scale(a,a),c.translate(-e,-n),c.fillStyle="#b79570",c.fillRect(e,n,r,o);for(let p=0;p<56;p++){let y=n+p*.75;for(let _=e-h();_<t;){let v=.65+Math.floor(h()*5)*.18,M=.038+h()*.086,S=_+v-.01,A=y+.74,E=new Path2D;E.moveTo(_+M,y+.009),E.lineTo(S-.052,y+.006),E.lineTo(S,y+M*.42),E.lineTo(S-.007,A-.054),E.lineTo(S-.071,A),E.lineTo(_+.049,A-.002),E.lineTo(_+.008,A-M),E.lineTo(_+.004,y+M),E.closePath(),c.fillStyle=u(["#e1c095","#eccfa3","#ddbe96","#e7c9a3","#dbbb94","#debc98","#ebc69a"]),c.fill(E),c.save(),c.clip(E),c.fillStyle="#fff4d496",c.fillRect(_,y,v,.023),c.fillStyle="#6f43242b",c.fillRect(_,A-.018,v,.04),c.fillStyle="#fff9e723",c.fillRect(_,y,.033,.75);for(let b=0;b<9;b++)c.fillStyle=b%3?"#8d623414":"#f9ebc742",c.fillRect(_+h()*v,y+h()*.75,h()*.087,.016+h()*.026);h()<.09&&(c.beginPath(),c.moveTo(_,y+.39),c.lineTo(_+.21,y+.3),c.lineTo(_+.24,y+.17),c.lineTo(_+.45,y),c.strokeStyle="#86613e89",c.lineWidth=.012,c.stroke()),c.restore(),_+=v}}let d=(p,y,_,v)=>{let M=c.createRadialGradient(p,y,0,p,y,_);M.addColorStop(0,v),M.addColorStop(1,v.slice(0,7)+"00"),c.fillStyle=M,c.fillRect(p-_,y-_,2*_,2*_)};for(let p=0;p<370;p++)d(e+r*h(),n+o*h(),.55+h()*2,p%3?"#a9794928":"#fff0c476");let f=document.createElement("canvas");f.width=l.width,f.height=l.height,f.getContext("2d").drawImage(l,0,0);let g=c.createPattern(f,"no-repeat");g.setTransform(c.getTransform().inverse()),c.lineJoin="round",c.lineCap="butt",c.beginPath();for(let[p,...y]of hl){c.moveTo(...p);for(let _ of y)c.lineTo(..._)}for(let[p,y]of[[2.19,"#a26848"],[2.135,"#efdaa9"],[2.04,"#c59266"],[1.98,g],[1.98,"#fff3cf4d"]])c.lineWidth=p,c.strokeStyle=y,c.stroke();for(let[p,y,_]of[[14.5,0,3.15],[2.189,1.484,2.06],[14.5,-15.3,2.89]]){c.beginPath(),c.arc(p,y,_,0,Oe),c.fillStyle=g,c.fill(),c.fillStyle="#f5ddad77",c.fill();for(let[v,M]of[[.33,"#a77449"],[.29,"#eed4a7"],[.21,"#9c4b36"],[.14,"#ebd2a4"],[.09,"#427074"]])c.lineWidth=v,c.strokeStyle=M,c.stroke();c.setLineDash([.022,.114]),c.lineWidth=.276,c.strokeStyle="#efddbea8",c.stroke(),c.setLineDash([])}for(let[p,y]of[...ul,...fl]){d(p,y,1.42,"#78422198");for(let _=0;_<38;_++){let v=Oe*h(),M=.7+.52*h();c.fillStyle=u(["#85803994","#b2873ca8","#80593075"]),c.beginPath(),c.ellipse(p+M*Q(v),y+M*N(v),.062,.019,v*2,0,Oe),c.fill()}}c.beginPath(),c.arc(41,8.5,4.04,0,Oe),c.fillStyle="#d9aa71",c.fill(),c.lineWidth=.19,c.strokeStyle="#9b6542",c.stroke();for(let p=0;p<1450;p++){let y=Oe*h(),_=3.9*Math.sqrt(h());c.fillStyle=u(["#96562d48","#ffe6aa91","#ac6f4e44"]),c.fillRect(41+Q(y)*_,8.5+N(y)*_,.032+h()*.143,.027)}for(let p of[2.97,1.176])c.beginPath(),c.arc(41,8.5,p,0,Oe),c.lineWidth=.063,c.strokeStyle="#fae1a1",c.stroke();let x=new An(l);x.colorSpace=kt,x.anisotropy=4;let m=Kt(i,new nn(r,o),new En({map:x,roughness:.99}),(e+t)/2,0,(n+s)/2);return m.rotation.x=-Math.PI/2,m.castShadow=!1,m}function xf(i,e){let t=ne(i);ie(t,e,0,0,0,.061,.086,.183,!0),ie(t,"#ffe8ad",0,-.028,.024,.058,.066,.146);for(let n of[-1,1])ie(t,"#253541",n*.048,.02,.09,.012),ie(t,e,0,.037*n,-.184,.029,.04,.074).rotation.x=.68*n;return We(t)}function Fv(i,e){let t=[];for(let[r,o]of Object.entries(Xt)){let[a,l]=o.point,c=ne(i,a,0,l);e(r,c,{name:o.name,verb:"Fish",landing:o.landing,examine:Bt[o.catch].name+" water. Watch for the gull."},["fish"]);let h=new It({color:12515565}),u=[0,1].map(()=>{let g=new _t(new Pa(.68,.016,5,48),h);return g.rotation.x=-Ee/2,c.add(g),g}),d=new _t(new gr(.72,26),new It({visible:!1}));d.rotation.x=-Ee/2,c.add(d);let f=["#3a90a8","#ec9357","#84c7be"].map(g=>xf(c,g));t.push((g,x)=>{c.position.y=dh(a,l,g)+.055,h.color.set(x===r?16771236:11725795),u.forEach((m,p)=>{let y=(.46*g+.5*p)%1;m.scale.setScalar(.42+y*.78),m.position.y=.046*(1-y)}),f.forEach((m,p)=>{let y=g*1.9+p*2.08;m.position.set(.42*N(y),.26*Math.max(0,N(y*1.5))-.059,-.39*Q(y)),m.rotation.set(-.65*Q(y*1.5),Ee/2-y,0,"YXZ")})})}let n=ne(i);ie(n,"#fff4d8",0,0,0,.084,.089,.21,!0),ie(n,"#fffeef",0,.067,.154,.073,.071,.088,!0),Ue(n,"#e5952f",[0,.064,.228],[0,.05,.299],.03,.004),We(n);let s=[-1,1].map(r=>{let o=ne(n);return Ue(o,"#efe9d5",[0,0,0],[r*.22,.08,0],.076,.045),Ue(o,"#45424a",[r*.22,.08,0],[r*.46,.02,-.108],.05,.001),We(o)});return(r,o)=>{let a=ea(o),[l,c]=Xt[a].point;t.forEach(h=>h(r,a)),n.position.set(l+.59*N(r*1.7),.65+.16*N(r*2.5),c+.59*Q(r*1.7)),n.rotation.y=Ee/2+r*1.7,s.forEach((h,u)=>h.rotation.z=(u?1:-1)*(.3+.56*N(8*r)))}}function Ov(i,e,t){let r=ne(i,-2.94,0,-1.07);me(r,"#87634f",0,.19,0,.395,.38,.47,14);for(let a=0;a<12;a++){let l=a*Oe/12;Y(r,a%2?"#b48663":"#c29879",N(l)*.421,.201,Q(l)*.421,.207,.254,.073).rotation.y=l}me(r,"#543b32",0,.104,0,.463,.038,.463,12),me(r,"#502e21",0,.383,0,.415,.035);for(let a=0;a<16;a++){let l=Oe*a/16;Y(r,["#c87e54","#aa5534","#dc9263"][a%3],N(l)*.443,.409,Q(l)*.443,.167,.125,.109).rotation.y=l,ie(r,a%2?"#b44220":"#f18d22",N(l)*.246,.411,Q(l)*.246,.1,.073,.1)}for(let a=-3;a<=3;a++)Y(r,"#3e3030",a*.101,.52,0,.022,.024,.99-Math.abs(a)*.067);for(let a of[-1,1])Y(r,"#58433b",0,.506,a*.307,.786,.035,.031);We(r),Po(r,0,.017,0,1.7);let o=Array.from({length:7},(a,l)=>{let c=new _t(new Ra(.077,.32,5),new It({color:l%2?16764488:16742179}));return c.position.set(.234*N(4*l),.546,.194*Q(4*l)),r.add(c),c});return e("hearth",r,{name:"Quayside grill",verb:"Cook at",landing:[-2.04,-.94],examine:"Still hot. By long custom, the last cook cleans it."},["cook"]),t.push([-2.94,-1.07,.53]),a=>o.forEach((l,c)=>{l.scale.y=.73+.34*N(a*7+c*12)+.22*Q(a*13+c),l.position.y=.39+.152*l.scale.y,l.rotation.z=.19*Q(a*7+c)})}function Bv(i,e){let t=ne(i,-1.83,0,3.44);me(t,"#b84f31",0,.081,0,.128,.142,.23),me(t,"#ffd487",0,.16,0,.235,.033),me(t,"#77351d",0,.18,0,.198,.01),We(t);let n=xf(t,"#70a7b2");n.position.y=.218,n.rotation.y=.88,e("bowl",t,{name:"The cat\u2019s bowl",verb:"Feed at",landing:[-1.25,3.33],examine:"An old soup bowl. Someone\u2019s scratched a fish into the bottom."},["feed"]);let s=ne(i,-3.21,0,3.97);for(let o=0;o<3;o++)Ue(s,"#7d4a2c",[N(o*2.1)*.213,0,Q(o*2.1)*.213],[N(o*2.1)*.149,.427,Q(o*2.1)*.149],.037);me(s,"#b7773d",0,.441,0,.274,.074),We(s);let r=ne(i,-2.62,0,2.917);ie(r,"#b76132",0,.17,0,.187,.199,.187,!0),me(r,"#f4bb76",0,.337,0,.111,.049,.136),me(r,"#986034",0,.365,0,.121,.01);for(let o=0;o<6;o++)me(r,"#ffce54",N(4*o)*.053,.381+o*.004,Q(4*o)*.071,.033,.011);return We(r),o=>{n.visible=["jar","hired"].includes(o.breakfast),s.visible=o.breakfast==="hired",r.visible=o.breakfast==="jar"}}function zv(i,e){let t=ne();ie(t,"#ae6330",0,.131,0,.173,.152,.173,!0),me(t,"#e9b15e",0,.28,0,.057,.082,.12),me(t,"#664129",0,.244,0,.081,.031),me(t,"#f4c25f",0,.326,0,.096,.016),We(t);let n=Array.from({length:28},(s,r)=>{let o=t.clone();return i.add(o),o.visible=!1,e("drop"+r,o,{verb:"Take",index:r,reach:.64},["pickup"])});return s=>n.forEach((r,o)=>{let a=s.ground[o];if(r.root.visible=!!a,!a)return;let l=Bt[a.id];r.name=l.name+(a.qty>1?" \xD7 "+a.qty:""),r.examine=l.about,r.point=a.point.slice(),r.root.position.set(r.point[0],xs(...r.point)+.05*(o%4),r.point[1])})}function Hv(i){let e=et(0,1,0);function t(h,u,d){let f=d.clone().sub(u);h.position.copy(u),h.scale.y=f.length(),h.quaternion.setFromUnitVectors(e,f.normalize())}let n=ne(i),s=ne(i),r=ne(i);me(n,"#bc823d",0,.47,0,.021,1.16,.008);for(let h=0;h<4;h++)me(n,"#483429",0,.23*h,0,.023-h*.003,.026);me(s,"#ffedb8",0,.5,0,.005,1),me(r,"#794122",0,.5,0,.014,1),We(n),We(s),We(r);let o=ne(i);ie(o,"#be3e29",0,.02,0,.057,.098,.057),me(o,"#fff2c2",0,.04,0,.059,.04),We(o);let a=xf(i,"#ee9859"),l=ne(i);Ue(l,"#93562c",[0,0,-.225],[0,0,.225],.01);for(let h=-1;h<=1;h++)ie(l,"#d45c3d",0,0,.114*h,.073,.059,.054,!0),me(l,"#f7a163",0,.036,.114*h,.054,.027,.061,9);We(l);let c=ne(i);for(let h=0;h<12;h++){let u=Oe*h/12,d=f=>[.43*N(f),0,.43*Q(f)];Ue(c,"#e9c185",d(u),d(u+Oe/12),.013),Ue(c,"#e1d0a7",[0,.24,0],d(u),.006),Ue(c,"#e1d0a7",d(u),d(u+Oe/3),.005),ie(c,"#754d34",...d(u),.026)}return We(c),(h,u,d,f)=>{let g=!!u?.spot;if(n.visible=g&&u.tool==="rod",c.visible=g&&u.tool==="net",s.visible=g,o.visible=g&&!c.visible,r.visible=!!u&&!g,l.visible=u?.dish==="skewer",a.visible=r.visible&&!l.visible,!u)return;let x=Math.max(0,1-6*Math.min(1-f,f))**2;h.reachForward(.66+.24*x+.032*N(d*4));let m=h.sockets.rightHand.getWorldPosition(et());if(g){let[p,y]=Xt[u.spot].point,_=et(p+.12*N(d),dh(p,y,d)+.041,y+.109*Q(d)),v=m;if(n.visible&&(v=m.clone().lerp(_,.68),v.y=m.y+.34+x*.49,t(n,m,v)),_.lerp(v,x*.84),c.visible){let M=1-.74*x;c.scale.set(M,1,M),c.position.copy(_),c.position.y-=.02+.17*x,_.y=c.position.y+.24}o.position.copy(_),t(s,v,_)}else{let p=et(-2.94,.667+x*.164,-1.07);t(r,m,p);let y=l.visible?l:a;y.position.copy(p),y.rotation.set(d*2,Ee/2,.14)}}}function im(i,e,t,n){let s=Fv(i,e),r=Ov(i,e,n),o=Hv(i),a=Bv(i,e),l=zv(i,e);for(let u of["fruit","fish"])t.get(u).verbs.unshift("trade");t.get("counter").verbs.push("trade");let c=t.get("cat"),h=c.examine;return{fed:!1,sync(u){a(u),l(u),this.fed=["jar","hired"].includes(u.breakfast),c.examine=this.fed?"He checks the bowl for a second sardine. Then he checks again.":h},update(u,d,f,g,x){s(u,d.tick),r(u),o(f,g,u,x)}}}var Si="#efd6ad",yn="#cf9852",wh="#b33421",Jn="#ffd071",Ws="#713e2c",Gs="#256461",[Vo,kr]=oi,Nr=i=>i*i*(3-2*i);function Vv(i,e,t){let n=ne(i,Vo,0,kr);for(let r of[-1.8,1.8]){e.push([r+Vo,kr,.59]);for(let[o,a,l,c]of[[.12,.82,.24,yn],[.31,.69,.15,Si],[.48,.56,.2,Gs],[2.72,.55,.13,Gs],[2.84,.68,.13,Si],[2.94,.79,.09,yn]])Y(n,c,r,o,0,a,l,a);me(n,Si,r,1.6,0,.286,2.17,.238,12);for(let o=0;o<12;o++){let a=o*Ee/6;Ue(n,"#ffeac6",[r+.267*Q(a),.57,.267*N(a)],[r+.226*Q(a),2.66,.226*N(a)],.03,.024)}for(let o of[.59,.66,2.56,2.65])me(n,yn,r,o,0,o<1?.3:.265,.055)}for(let r=-6;r<=6;r++){let o=r===0,a=(f,g,x)=>{let m=(r+f*.5)*.156,p=1.99+g*(o?.315:.2105);return[p*N(m),1.78+p*Q(m),x*(o?.34:.27)]},l=f=>[a(-1,-1,f),a(1,-1,f),a(1,1,f),a(-1,1,f)],c=l(1),h=l(-1),u=[],d=(f,g,x,m)=>u.push(f,g,x,f,x,m);d(...c),d(...h.slice().reverse());for(let f=0;f<4;f++){if(!o&&(f===1&&r<6||f===3&&r>-6))continue;let g=(f+1)%4;d(c[g],c[f],h[f],h[g])}rt(n,o?yn:r%2?"#e5be91":Si,u)}Y(n,Ws,0,3.04,0,4,.116,.27),Y(n,Gs,0,3.14,0,4.12,.098,.33),Y(n,Jn,0,3.16,.17,4.1,.025,.022),ie(n,Gs,0,3.78,.36,.226,.226,.047,!0);for(let r of[-1,1])for(let o=0;o<3;o++)ie(n,Jn,r*(.19+o*.069),3.77+o*.063,.39,.129,.037,.026).rotation.z=r*.38;Y(n,Jn,0,3.78,.417,.145,.145,.026).rotation.z=Ee/4;for(let r=-5;r<=5;r++){if(!r)continue;let o=r*.156;Y(n,yn,1.996*N(o),1.78+1.996*Q(o),.275,.061,.061,.024).rotation.z=Ee/4-o}We(n);let s=[];for(let r=0;r<4;r++){let o=(r-1.5)*.685,a=ne(n,o,3.04,.09);me(a,Ws,0,-.163,0,.019,.33),ie(a,Jn,0,-.28,0,.066),Yn(a,"#c77626",[[-.66,.207],[-.595,.174],[-.56,.145],[-.37,.114],[-.326,.064]],16);for(let h of[-.64,-.6,-.389])me(a,Jn,0,h,0,h<-.62?.22:h<-.5?.185:.126,.027);me(a,Ws,0,-.665,0,.182,.02),ie(a,yn,0,-.703,0,.056),We(a);let l=ne(a);me(l,wh,0,-.871,0,.018,.335),me(l,wh,0,-1.05,0,.057,.142,.028),ie(l,Jn,0,-.97,0,.049),We(l);let c=ne(n,o,2.52,.09);for(let h of[-.03,.033])me(c,Gs,0,h,0,.17,.066);Y(c,Jn,0,0,.175,.076,.076,.02).rotation.z=Ee/4,We(c),s.push({pendulum:a,wrap:c,cord:l})}return t("arch",n,{name:"Bell arch",examine:"Four bronze bells. Each cord runs through the eyes of the bells beside it.",verb:"Check",landing:Oi(.88,1.39),lines:["A salt-stiff cord hangs from each bell. Someone has tied a red tassel to the end."]},["inspect"],{bounds:new kn().setFromObject(n)}),s}function Gv(i,e,t){let n=ne(i,Vo-.32,0,kr-2.42);e.push([...Oi(-.32,-2.42),.87,.6]);for(let[r,o,a,l]of[[.1,1.5,.2,yn],[.58,1.19,.78,Gs],[1,1.38,.11,yn],[1.1,1.48,.12,Si]])Y(n,l,0,r,0,o,a,.61);Y(n,Jn,0,.58,.32,.26,.26,.02).rotation.z=Ee/4,me(n,Si,0,1.35,0,.21,.375,.26),ie(n,Si,0,1.64,0,.221,.261,.209,!0),ie(n,yn,0,1.815,0,.36,.095,.28,!0),ie(n,Jn,0,1.91,0,.19,.12,.18),ie(n,yn,0,1.609,.209,.041,.07,.043);for(let r of[-1,1]){ie(n,Si,.203*r,1.622,0,.041,.066,.045);for(let o=0;o<3;o++)ie(n,Jn,r*(.29+o*.044),1.92+.064*o,0,.038,.133,.058).rotation.z=-r*.76;ie(n,yn,r*.077,1.694,.194,.07,.015,.015);for(let o=0;o<4;o++)ie(n,"#d2a371",r*(.04+o*.05),1.762-o*o*.014,.164-o*.021,.051,.064,.061);for(let o=0;o<4;o++)Y(n,yn,r*(.265+o*.084),.584,.322,.045,.071,.024).rotation.z=.785}for(let r=0;r<7;r++)me(n,Jn,.33*Q(r*1.83),1.165,.14+.086*N(r),.044,.014);let s=[];for(let r of[-1,1])ie(n,Si,r*.247,1.94,0,.055,.18,.064).rotation.z=-r*.62,ie(n,Ws,r*.077,1.65,.19,.024,.018,.016),ie(n,wh,r*.52,1.22,.09,.163,.086,.147);We(n);for(let r of[-1,1]){let o=ne(n,r*.52,1.31,.09);ie(o,"#ff9d25",0,.081,0,.066,.168,.065),ie(o,"#fff39b",0,.047,.043,.047,.11,.046),We(o),o.children[0].material=new It({vertexColors:!0}),s.push(o)}return t("hermes",n,{name:"Hermes of the market",examine:"Two oil lamps burn at the feet of a small, winged god.",verb:"Read",lines:["Ask in a whisper. Cover your ears. Beyond the arch the first voice you hear is mine."]},["inspect"],{landing:Oi(-1.49,-1.92)}),s}function Wv(i,e,t){let n=ne(i,ai[0],0,ai[1],Ee);e.push([...ai,1.63,.54]),Y(n,Ws,0,.51,0,2.62,1,.52);for(let s=-6;s<=6;s++)Y(n,s%2?"#9f5935":"#b16a37",s*.2,.51,.26,.185,.97,.046);Y(n,yn,0,1.04,0,2.82,.099,.644);for(let s of[-1.24,1.24]){me(n,Ws,s,1.46,0,.061,2.92),ie(n,Jn,s,2.94,0,.1);for(let r of[.16,.84,2.48])me(n,yn,s,r,0,.081,.08)}for(let s=-6;s<=6;s++){let r=s%2?Gs:Si;Y(n,r,s*.234,2.68,-.294,.234,.07,1.87).rotation.x=.254,Y(n,r,s*.234,2.34,.61,.234,.239,.045),ie(n,r,s*.234,2.222,.61,.118,.098,.025)}for(let s of[-.99,-.73,.58,.9]){let r=ne(n,s,1.1,.04);Yn(r,s<0?wh:Gs,[[0,.078],[.18,.137],[.24,.06],[.31,.061]]),me(r,Jn,0,.31,0,.076,.032),me(r,Si,0,.165,0,.136,.027),me(r,"#592324",0,.327,0,.057,.01);for(let o of[-1,1])Ue(r,yn,[o*.069,.298,0],[o*.135,.178,0],.016)}for(let s=0;s<14;s++)ie(n,s%2?"#683858":"#953752",-.483+.113*Q(s*4),1.141+.057*N(s),.098+.095*N(s*3),.055);We(n),t("counter",n,{name:"Wine bar",examine:"A notice on the counter reads \u2018Lease to let. See Damaris.\u2019",verb:"Inspect",landing:li(.08,-.92),lines:["Two cups on the counter. One\u2019s still warm."]},["inspect"])}function sm(i,e,t,n){let s=Vv(i,e,t),r=Gv(i,e,t);Wv(i,e,t);let o=ls(i,{build:0,style:0,outfit:1,hair:1,cloth:5,beard:0});o.root.scale.setScalar(.61),o.sockets.head.scale.setScalar(1.29),o.root.position.set(Vo+3.01,0,kr+1.78),o.root.rotation.y=-1.54;let a=ne(i,Vo+2.51,.85,kr+1.77);me(a,yn,0,0,0,.113,.161,.25);for(let x=0;x<12;x++)ie(a,"#90334d",.148*Q(x*2),.099+x*.005,.15*N(x*2),.073);We(a);let l=ne(a);for(let x of[-.107,.107])for(let m of[-1,1])Ue(l,Ws,[x,-.85,m*.17],[x,-.055,-m*.119],.031);me(l,Ws,0,-.036,0,.226,.063),We(l);let c=ne(a);for(let x of[-.036,.047])ie(c,"#743557",x,0,0,.055,.069,.055,!0);We(c);let h=x=>n.get(x);function u(x,m,p,y){let _=h(x);_.x=m,_.z=p,_.yaw=y,_.point=[m,p],_.root.position.set(m,0,p),_.root.rotation.y=y}function d(x,m=!1){let p=["sale","signed"].includes(x.stage),y=x.stage==="lease",_=Qt[x.stage];h("arch").verb=["ready","bells"].includes(x.stage)?"Tend":"Check",h("Bion").role=_?.role??"Quay porter",h("Bion").landing=p?li(-.77,-.94):null,h("Damaris").landing=_?null:li(.08,-.92),u("Damaris",..._?[-2.43,-3.99,-1.27]:[...li(.04,.81),Ee]),h("Doros").root.visible=!0,h("Nikos").glance=0,h("Nikos").directed=!1,u("Bion",...p?[...li(-.75,.75),Ee]:_?[-3.68,-3.94,1.25]:x.stage!=="offer"&&m?[...Oi(2.38,-.34),-.74]:[1.58,-2.74,-.37]),u("Nikos",...y?[...li(1.28,-.95),-2]:_?[-5.013,-4.719,.9]:["public","figs"].includes(x.stage)?[...Oi(-.21,1.18),1.2]:[...Oi(-.15,-1.39),Ee]);let v=["public","figs"].includes(x.stage);u("Ione",...v?[...Oi(2.17,1.78),1.57]:[15.46,7.11,-2.479]),a.visible=o.root.visible=v,h("counter").examine=p?"The notice about the lease is gone. Someone has put out two clean cups.":"A faded price list is nailed to the counter.",h("Damaris").role=_?"Former landlady":"Landlady",h("counter").verb=y?"Witness lease at":p?"Visit":"Inspect",h("counter").landing=p?li(-.77,-.94):li(.08,-.92)}function f(x,m){let p=h("Nikos"),y=p.root.position;p.directed=!0,h("Doros").root.visible=!1;let _=at((x-1.15)/2.44,0,1),v=at((x-.28)/.83,0,1),M=kr-1.39+2.57*Nr(_);p.root.rotation.y=Ee*(1-Nr(v))+1.2*Nr(at((x-3.49)/.83,0,1)),p.animate(x,m,Math.abs(M-y.z)),y.z=M,p.point[1]=M,p.coverEars(Nr(at(x/.8,0,1))*(1-Nr(at((x-3.5)/.62,0,1))));let S=h("Ione");S.root.visible=a.visible=o.root.visible=!0,S.root.position.set(Vo+2.17,0,kr+1.78),S.point=Oi(2.17,1.78),S.root.rotation.y=1.57,o.animate(x,m,0);let A=Nr(at((x-1.6)/.85,0,1)),E=Nr(at((x-3.1)/1.15,0,1));o.reachForward(1-A*.74+E*.42),S.reachForward(.15+E*.72),c.position.set(.26*(1-A)+.09*E,.17+.094*E-.154*(1-A),.072),S.sockets.head.rotation.x=.25,o.sockets.head.rotation.x=-.19}function g(x,m,p){for(let y of r)y.scale.y=1+.11*N(x*13+y.position.x);s.forEach(({pendulum:y,wrap:_,cord:v},M)=>{let S=!!(p&1<<M);_.visible=!S,y.rotation.z=S?.19*N(x*4.7+M*2):0,v.visible=S})}return{arrange:d,procession:f,animate:g,bells:s}}var yf={Phaon:{role:"Wine porter",examine:"There\u2019s a dark ring on his shoulder where the wine jar sits.",opening:"If Damaris asks, I went straight there.",replies:[["Straight where?","Fountain. She wants a jug of water. The two men finishing off her best red have decided to stay for dinner."],["Which way out of town?","East past the training yard. At the vines go left for the stone bridge or right for the wooden one. Either way, you\u2019ll be soaking your feet in the river by noon."]]},Cleo:{role:"Potter",examine:"A single blue fingernail has escaped the clay.",opening:"Will you look at the mouth on that one?",replies:[["The man at the gate?","The jar. Though now you mention it, he\u2019s got the same little chip."],["What are they for?","Ashes. Following a particularly good harvest you can sell twice as many for wine, if you keep your mouth shut."]]},Simo:{role:"Wrestling tutor",examine:"One ear has been folded over for some years.",opening:"Take those sandals off if you\u2019re going on the sand.",replies:[["Can anyone wrestle here?","Anyone. Even the magistrate\u2019s allowed a go. He likes to be called the Lion of Corinth. He likes it less when you pick him up."],["Where do I find a real fight?","Across the river, if you believe the stories. Or put your sandals back on and step onto my sand."]]},Lydos:{role:"Shipwright",examine:"A thin curl of pine hangs from his beard.",opening:"How tall are you? Stand still a moment.",replies:[["What for?","I need to know if a man can stand up under the deck. That\u2019s good. How long could you keep your head like that?"],["Where\u2019s the timber from?","The grove east of here. They float the best trunks down the river. We get the ones that swim back."]]},Thessa:{role:"Vine dresser",examine:"Her fingers are stained purple right up to the second knuckle.",opening:"You\u2019re a bit early. Another week and they\u2019ll be sweet.",replies:[["The grapes?","My sons. I\u2019ve sent them to their grandmother\u2019s. She\u2019s got a stick."],["Where\u2019s the mill?","Through the wheat, south of the city. Mind the sails. The miller ducks in his own kitchen out of habit."]]},Melas:{role:"Bridge keeper",examine:"His sandals are still wet from the river.",opening:"Did you come down from the old sanctuary?",replies:[["Why do you ask?","There\u2019s a stone up there with my name on it. My wife put it up after the war. We both feel it\u2019d be tempting fate to take it down."],["How do I get there?","Cross the stone bridge and take the left fork. You\u2019ll see the pillars up among the pines."]]},Tima:{role:"Miller\u2019s daughter",examine:"She leaves a white handprint on everything she touches.",opening:"If you see a black hen with a white tail, she\u2019s mine.",replies:[["Does she come when you call?","No. But she comes when you sit down to eat."],["How far\u2019s the sea?","Keep the mill behind you and follow the road through the olives. You\u2019ll smell the sea before you get there."]]},Thaleia:{role:"Fishmonger",examine:"She can gut a mullet without breaking eye contact. You look away first.",opening:"Give him a moment. I need those scales.",replies:[["What does the cat weigh?","If you go by what he tells them at the fruit stall, he\u2019s wasting away. Eight pounds of skin and bone."],["Is he yours?","My father\u2019s. Dad died last winter. I carried on giving the cat the first sardine off the boat. Took me a month to get the whistle right."],["What can I get for one obol?","A sandworm. Five for a sardine. Or sit down at the pier with a bit of line and see which of us gets the better deal."]]},Damaris:{role:"Landlady",examine:"Her traveling bag is tucked under the counter. The good cups are already packed.",opening:"Mind your feet. That bag\u2019s going to Rhodes.",replies:[["Are you going with it?","Depends how long my son takes to write back. I told him I\u2019d be staying a week. Let him get used to that first."]]},Doros:{role:"Clerk of weights",examine:"Twelve little scratches on his tablet. A thirteenth, very faint, that he\u2019s rubbed out.",opening:"I count fish for the city. She keeps selling them before I finish.",replies:[["Does the cat count?","Only up to three, if the business with the baskets is anything to go by."],["Have you tried counting the money?","I suggested that in spring. They sent a man to count me."]]},Nikos:{role:"Boatman",examine:"Salt has worked its way into every seam. So has the smell of oranges.",opening:"Take the skiff out if you like. Bring back at least as much boat as you borrowed.",replies:[["Why the oranges?","My wife peels one here every morning. Says the smell gets rid of the fish. I tell her it works. I like the company."],["What\u2019s it called?","The Other Woman. My wife named her. Put it on the bill of sale and made me sign twice."]]},Lysias:{role:"Revenue officer",examine:"His good sandals are already pointing towards home.",opening:"The tax office is closed for a religious holiday.",replies:[["Which god?","Whichever one lets us go home early."],["I\u2019ve come to pay.","A short holiday. Possibly over. What have you got?"],["I\u2019m due a refund.","A period of mourning has just begun."]]},Ione:{role:"Fruit seller",examine:"Purple thumbs. A single grape tucked behind one ear.",opening:"A satyr ate half the grapes. He left a very nice review.",replies:[["What did he say?","\u2018A fine, dry finish.\u2019 That was the wicker basket."],["The grape behind your ear\u2026","For my little girl. We play a game where she finds it and I have to be surprised. She\u2019s fourteen now. We still play."]]},Myrto:{role:"Keeper of the spring",examine:"There\u2019s a dry patch on the rim of the fountain exactly the shape of her elbow.",opening:"One obol for a wish. Two if you want her to keep it to herself.",replies:[["Which way to Hermes?","Follow the blue banners north. You\u2019ll hear the bells before you see the god."],["Who\u2019s listening?","The spring has a nymph. The dolphin\u2019s just the mouthpiece. Watch his little face when someone asks for a bigger one."],["What do people wish for?","In the morning, money. In the evening, someone to come home. By dark they\u2019re usually willing to swap."]]},Bion:{role:"Quay porter",examine:"He\u2019s worn a path in the stone between two places he\u2019d rather not be.",opening:"Give me a moment, will you?",replies:[["Where\u2019s the wine bar?","At the far end of the market. Green awning, just past the fruit stall."]]},Kore:{role:"Net mender",examine:"A knot in each end of her belt, in case she forgets. She\u2019s forgotten what.",opening:"My brother\u2019s been fishing for three days. So far he\u2019s caught a sandal.",replies:[["Just the one?","He\u2019s gone back for its mate. Says he knows where the shoal is."],["Was it any good?","Beautiful leather. Little wings at the heel. I told him to put it back before somebody comes looking."]]},cat:{name:"Harbor cat",role:"On the scales",examine:"A trace of blue on the left ear. A sardine in remarkably poor health.",opening:"The cat has declined to comment.",replies:[["Fish?","The cat sets down the sardine, very deliberately, on your foot."],["Who painted your ear?","He rubs his cheek against your shin. You now have a little blue mark, too."]]}},_f={banner:{name:"Winged standard",examine:"Gold wings on blue linen. A line of them runs from the fountain to the shrine of Hermes."},column:{name:"Customs colonnade",examine:"A row of little cuts marks the height of the official\u2019s children."},temple:{name:"Court of Hermes",examine:"Coins are wedged between the paving stones. A bent spoon lies beside them."},cypress:{name:"Cypress",examine:"The branches smell of resin and hot dust."},barrel:{name:"Wine cask",examine:"The bung has a dozen little holes. Someone\u2019s been sampling it with a reed."},fountain:{name:"Dolphin fountain",verb:"Listen to",reach:1.96,solid:!0,examine:"The bronze is green except for the nose, polished bright by a thousand hopeful thumbs.",lines:["Beneath the splash of water, a woman whispers, \u201CI said a little bigger.\u201D","You hear a coin hit the bottom. A moment later, someone down there says, \u201COw.\u201D","For a moment the water falls upwards. Myrto carries on picking at her thumbnail."]},fish:{name:"Fish stall",verb:"Inspect",landing:[-2.16,.54],examine:"The price of sardines has been scratched out so often you can see daylight through the board.",lines:["One little tray under the counter is marked \u2018Losses\u2019. It\u2019s lined with a folded blanket."]},fruit:{name:"Fruit stall",verb:"Inspect",landing:[16.71,7.03],examine:"Figs at the front, suspiciously round apples at the back.",lines:["A notice reads \u2018No credit. No exceptions.\u2019 Below it, in a child\u2019s hand, \u2018Mum owes me two figs.\u2019"]},tree:{name:"Olive tree",examine:"Cloth strips tied to a low branch. Someone\u2019s written the name of a ship on each one."},house:{name:"Harbor house",examine:"Through an open shutter you hear a couple arguing in whispers. They stop when you do."},pot:{name:"Amphora",examine:"There\u2019s a hairline crack in the clay. Someone has mended it with the pitch they use on boats."},flowers:{name:"Bougainvillea",examine:"All that trouble to grow a flower the size of a fingernail. The pink bits are leaves."},crate:{name:"Cargo crate",examine:"\u2018This way up\u2019 is stamped on three different sides."},mosaic:{name:"Dolphin mosaic",examine:"Two dolphins chasing each other round the market. Neither has gained an inch since the founding of the city."},boat:{name:"Nikos\u2019s skiff",verb:"Board",examine:"The name on the stern has been painted over twice. You can still make out \u2018The Other Woman\u2019."}};var Fr="#ebc899",Xv="#b73d29",Th="#ca603b",hs="#fff0c6",Xs="#70402b",qs="#bd7b44",Wo="#975731",om="#45281f",Ah="#2e3b40",Go="#e4a039";var _n=vt(16);function Ys(i){return i[Math.floor(_n()*i.length)]}function vf(i,e,t,n,s){let r=ne(i,e,t,n,_n()*Oe);r.scale.setScalar(s),Yn(r,Ys([Th,"#dd8145","#d89353"]),[[0,.48],[.16,.53],[1.3,1],[1.69,.98],[2.01,.51],[2.31,.5]],13);for(let[o,a,l]of[[.19,.59,.12],[1.4,1.014,.19],[1.65,1,.052],[1.98,.62,.08],[2.32,.61,.137]])me(r,Ah,0,o,0,a,l,a,13);for(let o=0;o<13;o++){let a=ne(r,0,1.4,0,o*Oe/13);Y(a,"#edb96f",0,0,1.004,.091,.091,.018).rotation.z=Ee/4}me(r,om,0,2.391,0,.48,.01);for(let o of[-1,1])sn(r,Th,[[.46*o,2.2,0],[.89*o,2.19,0],[1.08*o,1.99,0],[.938*o,1.63,0]],.095)}function bf(i,e,t,n,s=.86){let r=ne(i,e,t,n,(_n()-.5)*.32);Y(r,Xs,0,s/2,0,s,s,s);for(let o=0;o<5;o++)Y(r,qs,(o-2)*s/5,s,0,s*.19,.026,s);for(let o=0;o<4;o++){let a=ne(r,0,s/2,0,o*Ee/2);for(let l=0;l<5;l++)Y(a,l%2?Wo:"#a56a37",(l-2)*s/5,0,.505*s,s*.19,s,.023);for(let l of[-1,1])Y(a,qs,l*.448*s,0,.528*s,.084*s,s,.05),Y(a,qs,0,.448*s*l,.53*s,.84*s,.104*s,.05);for(let l of[-1,1])for(let c of[-1,1])ie(a,"#533a29",l*.448*s,c*.399*s,.528*s+.026,.025);Y(a,qs,0,0,.547*s,.09*s,s*1.08,.048).rotation.z=.78}}function rm(i,e){for(let t of[-1,1])for(let n of[-1,1])me(i,Wo,t*1.43,1.233,n*.658,.052,2.46);Y(i,Xs,0,.418,0,2.92,.78,1.36);for(let t=0;t<17;t++)Y(i,t%2?qs:"#b16b39",1.36-.17*t,.43,.687,.158,.78,.036);for(let t of[-1,1])Y(i,qs,0,.885,.667*t,3.01,.156,.056);mp(i,e?"#cc8235":Xv);for(let t of[-1,1]){Y(i,Xs,1.29*t,.436,.733,.108,.83,.083);for(let n of[.156,.725])ie(i,Go,1.29*t,n,.789,.027);Ue(i,Xs,[t*1.43,1.86,.654],[t*.997,2.43,.661],.043)}Ue(i,Wo,[-1.86,2.72,0],[1.86,2.72,0],.063);for(let t=-1;t<=1;t++){let n=ne(i,t*.918,.875,0);n.rotation.x=.24,Y(n,Xs,0,0,0,.895,.092,1.272);for(let s of[-1,1])Y(n,qs,s*.427,.023,0,.061,.19,1.29);if(e)for(let s=0;s<40;s++)ie(n,Ys([["#a5ac3d","#708923"],["#ce542a","#e89729"],["#623058","#843962"]][t+1]),_n()*.66-.33,.1+_n()*.123,_n()-.5,.104);else for(let s=0;s<4;s++){let r=ne(n,0,.106,.406-.274*s,_n()*.27);ie(r,s%2?"#85b7be":"#5e8e9a",-.054,0,0,.327,.084,.106,!0),ie(r,Ah,-.237,.071,.012,.027),ie(r,"#dcebd0",-.24,.067,.013,.041,.011,.041),Ue(r,"#d1e6d7",[-.162,.078,.049],[.156,.066,.028],.01);for(let o of[-1,1])rt(r,"#435e6e",[[-.12,.064,.041*o],[.014,.044,.161*o],[.038,.019,.063*o]]);rt(r,"#68939d",[[.146,0,0],[.403,.012,-.141],[.403,.015,.145]])}}}function qv(i,e,t,n,s=0){pp(i,e,t,n,s);let r=["#a84930","#486c6a","#bd7841","#994c37"][s%4];Y(i,Ys(["#f5d49f","#f3dcb8","#e9be92","#efca9d"]),0,t/2,0,e,t,n),Y(i,r,0,.57,0,e+.048,1.14,n+.047);for(let l of[.17,1.11,1.24,t-.1])Y(i,l===.17?Fr:l===1.24?r:hs,0,l,0,e+.145,l===.17?.34:.089,n+.145);for(let l of[-1,1])for(let c=0;c<Math.floor(t/.482);c++)Y(i,c%2?hs:Fr,l*(e/2-.154),.24+c*.482,n*.5,.39,.468,.23);let o=-Math.min(e*.195,e/2-1.36),a=ne(i,o,0,n/2);Y(a,om,0,1.5,.026,1.95,2.95,.089);for(let l=-4;l<=4;l++)Y(a,l%2?Wo:"#91502e",l*.202,1.59,.093,.192,2.71,.055);for(let l of[-1,1])Y(a,hs,l*.999,1.62,.147,.254,2.94,.33),Y(a,Xs,0,1.64+.822*l,.133,1.78,.123,.055),ie(a,Go,l*.197,1.552,.162,.082);Y(a,hs,0,3.06,.142,2.429,.32,.42);for(let l=0;l<3;l++)Y(a,l%2?Fr:hs,0,.085+.17*l,.517-l*.166,3.19-l*.22,.17,1.141-.33*l);if(s===0){Ue(a,Xs,[1.18,2.84,.09],[1.18,2.84,1.15],.049),sn(a,Go,[[1.18,2.84,1.1],[1.18,2.14,1.1],[1.18,2.14,.34],[1.18,2.84,.34]],.028);for(let l of[-1,1]){let c=.722+.38*l;for(let h of[-1,1])Ue(a,Go,[1.18,2.13,c],[1.18,1.772,c+h*.138],.014);me(a,Go,1.18,1.761,c,.105,.05,.176)}}for(let l of[-1,1]){let c=n*.22;rt(i,Fr,[[e/2*l,t,-n/2],[e/2*l,t,n/2],[e/2*l,t+c,0]]);let h=Math.atan2(c,n/2),u=n*.59,d=ne(i,0,t+c-u*.5*N(h),u*.5*Q(h)*l);d.rotation.x=h*l,Y(d,"#923f29",0,0,.014*l,e+.53,.166,u-.056);let f=Math.floor((e+.53)/.348);for(let g=0;g<=f;g++)me(d,Ys([Th,"#db7444","#ce5833"]),-e/2-.26+g*(e+.52)/f,.08,0,.131,u,.134,7).rotation.x=Ee/2;for(let g=0;g<f;g++){let x=(g+.5)*(e+.52)/f-e/2-.26;for(let m=-2;m<=2;m++)Y(d,Ys(["#c45835","#b64c2d","#c5623d"]),x,.094,u*.195*m,.245,.038,.193*u)}for(let g=1;g<6;g++)Y(d,"#b44e30",0,.093,n*.102*(g-3),e+.61,.073,.048)}me(i,Th,0,t+n*.22+.132,0,.163,e+.91,.163,10).rotation.z=Ee/2}function Yv(i){for(let[e,t,n,s]of[[.13,1.592,.26,Fr],[.414,1.417,.473,"#e8c38f"],[.669,1.509,.148,hs],[.75,1.319,.029,"#409c99"],[.943,.324,.51,Fr],[1.34,.266,.38,hs],[1.55,.714,.111,Fr],[1.612,.614,.031,"#53b8b5"],[1.716,.143,.21,hs]])me(i,s,0,e,0,t,n,t,22);for(let e=0;e<22;e++){let t=ne(i,0,0,0,e*Oe/22);Y(t,e%2?"#f7d69c":"#f8dfb7",0,.69,1.412,.411,.138,.241),Y(t,"#306461",0,.459,1.403,.209,.209,.037).rotation.z=Ee/4,ie(t,"#db9e5c",0,.458,1.432,.072,.072,.027);let n=.48+_n()*.72;me(t,"#ffe094",0,.769,n,.039,.009,.039,7)}}function am(i){let e=ne(i),t=ne(i),n=[],s=[],r=vp(i),o=Uo(i,-9.85,-1.5,-Ee/2),a=Mp(o),c=[Uo(i,-10.7,-7.56,-.43,1.58,!0),Uo(i,-21,-10,1.48,1.31,!0),Uo(i,-18,20,1.97,1.8,!0),Uo(i,-35,1,.5,1.45,!0)],h=(q,$,U,G)=>Po(i,q,.013,$,U,G),u=new Map;function d(q,$,U,G,he={}){let _e=[$.position.x,$.position.z],fe={id:q,root:$,point:_e,verbs:G,...U,...he};return u.set(q,fe),$.userData.targetId=q,fe}d("boat",o,_f.boat,["board"],{landing:rr});function f(q,$,U={}){let G=_f[q],he=G.verb?q:q+"-"+u.size;return d(he,$,G,G.verb?["inspect"]:[],{kind:q,...U})}function g(q,$,U,G,he,_e,fe){let Ie=ne(i,$,0,U,G);he(Ie),We(Ie);let ae=q==="house"?new kn().setFromObject(Ie):void 0;return f(q,Ie,{w:_e,d:fe,yaw:G,bounds:ae}),_e&&(n.push([$,U,_e,fe]),h($,U,_e*3,(fe||_e)*3)),Ie}let{west:x,east:m,north:p,south:y}=Lt,_=nm(i),v=Qp(i,n,{crate:bf,pot:vf});$a(_.material),Y(e,"#ac8863",(x+m)/2,-.816,(p+y)/2,m-x,1.582,y-p);for(let q=p;q<y;q++){Y(e,hs,-5.474,-.145,q+.5,.372,.318,.98);for(let $=0;$<3;$++)Y(e,$?"#977757":"#c59969",-5.493,-.526-$*.48,q+.494,.272,.461,.973)}for(let q=0;q<13;q++)Y(e,Ys([Wo,qs,"#aa6d3b"]),-5.671-q*.348,-.091,-3.6,.331,.182,2.26);for(let q=1;q<13;q++)for(let $ of[-1,1]){let U=-5.671-q*.348;me(e,"#504138",U,.001,-3.6+$*.817,.025,.011,.025,6),Y(e,"#905931",U+.09,.002,-3.6+$*.46,.011,.005,.26+_n()*.63)}is(e,-6.94,.022,-4.32,.217);for(let q of[-6.25,-8.234,-9.862])for(let $ of[-4.72,-2.48]){me(e,Xs,q,-.619,$,.153,2.24),me(e,"#b98550",q,.506,$,.133,.015,.133,10),me(e,Wo,q,.523,$,.065,.019,.065,8);for(let U=0;U<4;U++)me(e,"#d7aa6b",q,.245+.045*U,$,.163,.037);n.push([q,$,.335])}f("mosaic",qp(i,2.189,1.484));for(let[q,[$,U,G,he,_e,fe]]of Xf.entries()){let Ie=Math.abs(fe)===1,ae=g("house",$,U,fe*Ee/2,Z=>qv(Z,G,he,_e,q),(Ie?_e:G)/2+.25,(Ie?G:_e)/2+.25);q%4===0&&Xp(ae,G*.201,2.34,_e/2+.019,G*.415);let P=ae.localToWorld(et(-Math.min(G*.195,G/2-1.36),0,_e/2+.53));n.push([P.x,P.z,Ie?.82:1.84,Ie?1.84:.82])}g("fish",-3.978,1.411,1.22,q=>rm(q,!1),1.364,1.956),g("fruit",...Wf,-2.98,q=>rm(q,!0),1.96,1.26);for(let[q,$,U]of ul)g("tree",q,$,0,G=>{mf(G,.69),hh(ne(G,0,.143,0),0,0,U)},.99);for(let[q,$]of fl)g("cypress",q,$,0,U=>{mf(U,.445),uh(ne(U,0,.14,0),4.2+_n()*1.9)},.714);for(let q of[4.65,7.98])g("column",q,-4.73,0,$=>zs($,0,0),.7);for(let q of[-4.39,-8.73])for(let $ of[-1,1])g("banner",cl[0]+$*2.53,q,0,U=>gp(U,-$),.449);g("temple",cl[0],-19.36,0,yp,4,.68);for(let[q,$,U,G]of[[-4.874,3.54,.4,!0],[-3.51,3.33,.277],[-4.76,-.772,.31],[.364,-5.54,.38,!0],[.945,-5.49,.249],[4.9,-5.31,.322],[7.61,-5.32,.399,!0],[10.88,-17.19,.31,!0],[5.78,3.13,.395,!0],[5.03,3.12,.282],[7.48,3.03,.276],[9.85,6.72,.45,!0],[.111,7.67,.43,!0],[-.58,7.75,.29],[20.182,-1.674,.45,!0],[21.01,-1.76,.28],[23.63,12.18,.464,!0],[17.77,14.02,.314],[26.92,6.2,.4,!0],[26.97,6.91,.234],[26.43,-6.63,.315,!0],[16.41,16.17,.412,!0],[8.127,14.32,.424],[4.1,13.31,.399,!0],[1.395,12.41,.314],[16.71,-18.42,.34]])g(G?"flowers":"pot",q,$,0,he=>{vf(he,0,0,0,U),G&&lh(he,0,U*2.31,0,U*2.91)},U+.19);for(let[q,$,U]of[[-4.232,-6.282,2],[-3.138,-6.383,1],[-4.675,-5.34,1],[-4.581,-1.624,1],[-3.55,4.629,2],[6.17,-5.28,1],[7.21,-10.83,2],[6.19,-10.94,1],[18.98,9.316,1],[18.94,8.29,1],[27.01,-2.8,2],[14.33,14.12,1]])g("crate",q,$,0,G=>{for(let he=0;he<U;he++)bf(G,0,he*.876,0);U===1&&is(G,0,.893,0,.215)},.714,.714);for(let[q,$]of[[-2.12,-6.335],[-2.59,-5.44],[-3.9,5.69],[18.93,12.74],[18.89,13.61],[23.14,13.28],[2.57,12.223]])g("barrel",q,$,0,U=>Bs(U,0,0),.66);let[M,S]=cl,A=ne(i,M,0,S);Yv(A),n.push([M,S,1.799]),h(M,S,5.15);for(let[q,$]of[[.301,1.431],[.585,1.437],[1.152,.35],[1.478,.44],[1.604,.719]])me(A,"#bb8043",0,q,0,$,.044,$,24);let E=[],b=ne(A,0,1.688,0,-.831),w="#347c74",C="#65aca0";sn(b,w,[[.146,.02,-.19],[.096,.198,-.22],[0,.391,-.198],[-.06,.516,-.036],[-.07,.522,.164],[-.048,.424,.28]],.088,.161),ie(b,w,-.069,.447,.279,.153,.147,.181,!0),Ue(b,C,[-.062,.408,.303],[-.059,.314,.547],.081,.037);for(let q of[-1,1])ie(b,Go,q*.123-.059,.454,.342,.018),rt(b,w,[[q*.096-.059,.491,.2],[q*.351,.321,-.048],[q*.101,.428,.015]]);rt(b,w,[[-.067,.562,.164],[0,.801,-.213],[-.045,.572,-.113]]);for(let q=0;q<8;q++){let $=ne(A,0,0,0,Oe*q/8);sn($,"#9be8e4",Array.from({length:9},(U,G)=>[0,1.632-.873*(G/8)**2,.631+.487*G/8]),.027,.014);for(let U=0;U<3;U++){let G=q*Oe/8+U*.07,he=Kt(i,new Ls(.045,0),new It({color:"#d4ffef"}),M+N(G)*1.118,.768,S+Q(G)*1.118);E.push(he)}}We(A),f("fountain",A);for(let q=0;q<29;q++){let $=-76+q*5.6;ie(t,Ys(["#878962","#96866e","#728068"]),-42-_n()*8,-2,$,7+_n()*7,4+_n()*9,8,!0)}for(let[q,$]of[[-28,-17],[-31,23],[-21,-48],[-25,51]]){ie(t,"#b0976f",q,-1.6,$,7.39,3.26,6,!0);for(let U=0;U<9;U++)ie(t,Ys(["#65723e","#4a5b3b","#576631"]),q+_n()*6-3,1.1,$+_n()*5-2.5,.41,2+_n()*2,.453,!0)}We(t),We(e),$a(e.children[0].material);function I(q,$,U,G,he){let _e=ls(i,{outfit:1,...he});_e.root.position.set(q,xs(q,$),$),_e.root.rotation.y=U;let fe=d(G,_e.root,yf[G],["talk"],{..._e,name:G,x:q,z:$,yaw:U});return s.push(fe),!ja[G]&&!["Nikos","Bion","Ione","Damaris"].includes(G)&&n.push([q,$,.414]),fe}I(-2.363,1.7,1.419,"Thaleia",{form:1,build:2,face:1,style:2,cloth:3,scarf:1,outfit:3,shoes:2}),I(4.11,-2.38,-1.94,"Doros",{build:0,face:3,style:4,beard:1,hair:1,cloth:1,outfit:4}),I(-5.013,-4.719,.9,"Nikos",{skin:2,face:2,beard:2,style:1,cloth:4,shoes:1}),I(6.3,-4.28,-.277,"Lysias",{build:2,face:2,skin:3,style:1,beard:3,scarf:2,outfit:2,shoes:1}),I(15.46,7.11,-2.479,"Ione",{form:1,style:5,skin:4,cloth:7,scarf:4,outfit:3}),I(16.427,-1.19,-1.64,"Myrto",{form:1,face:3,style:2,hair:4,cloth:5,outfit:4,shoes:2}),I(-.834,-3.6,1.55,"Bion",{beard:2,hair:2,build:0,cloth:2}),I(1.82,8.97,1.55,"Kore",{style:3,hair:1,skin:3,form:1,cloth:6,face:1,shoes:2}),I(...li(.04,.81),Ee,"Damaris",{form:1,build:2,style:4,hair:4,skin:2,cloth:3,scarf:1,outfit:4});let F=sm(i,n,d,u),D=ne(i,-2.4,0,3.326,.383);ie(D,"#c06427",0,.196,0,.114,.115,.262,!0);for(let q of[-1,1])for(let $ of[-1,1])Ue(D,"#e99550",[.066*q,.174,.147*$],[.072*q,.012,.158*$],.046,.031);sn(D,"#b75520",[[0,.2,-.199],[0,.247,-.399],[.057,.473,-.458],[.142,.482,-.421]],.038,.027),We(D);let B=ne(D,0,.305,.177);ie(B,"#e88b34",0,.023,.019,.118,.112,.111,!0);for(let q of[-1,1]){me(B,q>0?"#c66527":"#468098",q*.071,.126,0,.053,.119,.003,5),ie(B,"#f7c284",q*.029,-.008,.118,.042,.037,.031,!0),ie(B,"#ffe986",q*.049,.039,.111,.022,.024,.012,!0),ie(B,Ah,q*.049,.039,.121,.009,.023,.005,!0);for(let $ of[-1,1])Ue(B,"#ebddae",[q*.034,-.015,.143],[q*.152,$*.021,.175],.002)}ie(B,"#723b33",0,.007,.15,.017,.012,.009),We(B);let k=ne(B);ie(k,"#94b2b0",.019,-.052,.133,.184,.049,.048,!0),ie(k,Ah,-.107,-.039,.167,.009);for(let q of[-1,1])ie(k,"#50808c",.197,-.052+.025*q,.132,.048,.027,.013).rotation.z=q*.65;We(k),s.push(d("cat",D,yf.cat,["talk","pet"],{height:.51,reach:.79,yaw:.383})),n.push([-2.4,3.326,.36]);let j=im(i,d,u,n),H=tm(i,n,d,{pot:vf,crate:bf}),oe=Yp(i),ce=$p(i,H.shade);ce.ground.push(_);let xe={Phaon:{form:0,build:0,skin:2,hair:1,scarf:2,cloth:1,outfit:1},Cleo:{form:1,build:1,skin:3,style:5,hair:1,cloth:2,outfit:3},Simo:{build:2,skin:2,beard:3,style:1,scarf:0,cloth:0,outfit:2},Lydos:{build:2,skin:1,hair:4,beard:2,style:3,cloth:5,outfit:4},Thessa:{form:1,build:0,skin:1,hair:2,style:4,cloth:4,outfit:3},Melas:{build:1,skin:3,beard:2,style:2,cloth:3,scarf:1,outfit:2},Tima:{form:1,build:1,skin:1,hair:3,style:5,cloth:6,outfit:1}};for(let[q,$]of Object.entries(xe)){let[U,G,,he]=ja[q].stops[0];I(U,G,he,q,$)}let ge=ud(n);for(let q of s)ja[q.id]&&(q.step=Zp(ge,ja[q.id]));let Re=u.get("cat");return Re.z=3.326,Re.animate=q=>{let $=j.fed;k.visible=!$,B.rotation.x=$?.46+.14*N(q*5):.07*Q(q*2)},{sites:j,ground:ce.ground,landmarks:H.landmarks,boat:o,talk:s,targets:u,ritual:F,nav:ge,animate(q,$,U,G,he,_e){ce.update(q),v(q),H.update(q),oe(q,_e),a(q,$,G);for(let fe of[o,...c])bp(fe,q);r(q,o,U,_e);for(let[fe,Ie]of E.entries())Ie.position.y=.743+.134*Math.abs(N(q*4.48+fe));for(let fe of s){if(fe.directed)continue;let Ie=fe.root.position,ae=fe.id===he,P=Math.hypot(_e.x-Ie.x,_e.z-Ie.z),Z=fe===Re&&j.fed?1.376:fe.yaw,z=0;fe.step&&([z,Z]=fe.step(fe,$,_e,ae),Ie.set(fe.point[0],xs(...fe.point),fe.point[1])),ae&&P<2.7&&(Z=Math.atan2(_e.x-Ie.x,_e.z-Ie.z)),fe.root.rotation.y+=Vn(fe.root.rotation.y,Z)*(1-Math.exp(-10*$)),!(P>40&&!ae)&&(fe.animate?.(q+fe.z,$,z,!1,fe.greet>q),fe.id==="Nikos"&&fe.point[1]<-14&&!ae&&(fe.reachForward(.85),fe.sockets.head.rotation.x=.21+.044*N(q*2)))}}}}var Ze=i=>document.getElementById(i),Mf=Ze("game"),Or;try{Or=new Ro({canvas:Mf,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(i){throw Ze("loader").textContent="This harbor needs WebGL 2. Please enable hardware acceleration or try another browser.",i}Or.shadowMap.enabled=!0;Or.shadowMap.type=cc;var wi=new ji,Br=new tn(36,1,.24,69);wi.background=new qe("#cce5eb");wi.fog=new wa("#d6e3db",16,64);wi.add(new Ki("#e0ebff","#e6c0b5",1.425));var ps=new mi("#ffe5ba",2.827),Rf=et(-10,16,6).normalize(),um=et(0,1,0).cross(Rf).normalize(),Zv=Rf.clone().cross(um);function Jv(i){let e=34/Sf,t=ps.target.position.copy(i);for(let n of[um,Zv]){let s=t.dot(n);t.addScaledVector(n,Math.round(s/e)*e-s)}ps.position.copy(t).addScaledVector(Rf,31)}wi.add(ps.target);ps.castShadow=!0;Object.assign(ps.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.1,far:69});var Sf=innerWidth<720?1024:2048;ps.shadow.mapSize.set(Sf,Sf);ps.shadow.normalBias=.023;ps.shadow.bias=-24e-5;wi.add(ps);var il=Vp(),Ti=am(wi),{boat:fs,nav:$v}=Ti,zr=cd({getItem:i=>localStorage.getItem(i),setItem:(i,e)=>localStorage.setItem(i,e)}),qo={...bs};try{let i=zr.look;for(let[e,t]of Object.entries({...Gn,...vs}))Number.isInteger(i?.[e])&&t[i[e]]&&(qo[e]=i[e])}catch{}var Ct=ne(wi,0,0,.29),Hr=ls(Ct,qo);Ct.rotation.y=-.05;var vn=0,us=[],nl=!1,Ut=!1,ms=!1,ri=!1,Zs=0,wf=null,Js=Ct.rotation.y,If=.095,Tf=0,Yo=!1,Xo=!1,Af=0,rl=1,In=pd($v,Ti.targets),$s=Ip(Br,Ti),fm=wp(Ze("map"),Ti),jv=Sp(Ti,Ct,Br),ds=ne(wi),dm=new It({color:"#fff2a0",side:Ht}),Kv=new It({color:"#9b5124",side:Ht});function Ef(i,e,t,n,s,r){let o=new _t(new xr(i,e,32,1,t,n),s);o.rotation.x=-Ee/2,o.position.y=r,ds.add(o)}Ef(.07,.107,0,Ee*2,dm,.003);for(let i=0;i<4;i++){let e=i*Ee/2;Ef(.255,.34,e+.09,Ee/2-.18,Kv,0),Ef(.276,.321,e+.11,Ee/2-.22,dm,.004)}ds.visible=!1;var pm=0;function mm(i){ds.visible=!!i,pm=vn,i&&ds.position.set(i[0],Ut?Ar+.133:xs(...i)+.036,i[1])}function gm(){Or.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(32e5/(innerWidth*innerHeight)))),Or.setSize(innerWidth,innerHeight,!1),Br.aspect=innerWidth/innerHeight,Br.updateProjectionMatrix()}gm();addEventListener("resize",gm);function Rh(){if(ri){rl=1,If=-.435;return}$s.reset()}Ze("north").onclick=Rh;Ze("pace").onclick=()=>{nl=!nl,In.send({type:"pace",running:nl}),Ze("pace").setAttribute("aria-pressed",nl),Ze("pace").title=nl?"Walk":"Run",Ze("pace").setAttribute("aria-label",Ze("pace").title)};var xm=qf(Ze("chat"),zr.recent,()=>$n.leave()),{say:jn}=xm;function ym(i,e=null){us=i,wf=e,mm(us.at(-1))}var Vr=[-9.85,-1.5],Fn;function _m(i){let e=Ct.getWorldPosition(et());wi.attach(Ct),Fn={toSea:i,start:e,elapsed:0},Js=i?-.31:Ee-.31,Ze("sail").disabled=Ze("edit").disabled=!0,on.refresh()}function Qv(i){let{toSea:e,start:t}=Fn;Fn.elapsed+=i;let n=at(Fn.elapsed/.53,0,1),s=e?fs.localToWorld(et(0,.235,0)):et(rr[0],0,rr[1]);Ct.position.copy(t).lerp(s,n),Ct.position.y+=N(n*Ee)*.43,Ct.rotation.y+=Vn(Ct.rotation.y,Js)*(1-Math.exp(-16*i)),Hr.animate(vn,i,i*1.16),n>=1&&(Fn=null,Ze("sail").disabled=Ze("edit").disabled=!1,e2(e))}function e2(i){Ut=i,ms=!1,Zs=0,Ze("sail").title=Ut?"Return to dock":"Board skiff",Ze("pace").hidden=Ze("edit").hidden=Ut,on.refresh(),Ze("sail").setAttribute("aria-label",Ze("sail").title),Ut?(fs.add(Ct),Ct.position.set(0,.235,0),Ct.rotation.set(0,0,0),Js=-Ee/2,Rh()):(wi.add(Ct),Ct.position.set(rr[0],0,rr[1]),Js=Ee/2,Ct.rotation.set(0,Js,0),fs.rotation.y=-Ee/2,fs.position.x=Vr[0],fs.position.z=Vr[1],In.send({type:"stop"}),jn("Back on the pier."))}function t2(){ms||Fn||(Ut?(ms=!0,ym([[Vr[0],-.03],Vr],()=>_m(!1)),jn("Heading back to the pier\u2026")):ol({type:"act",id:"boat",verb:"board"}))}Ze("sail").onclick=()=>js({verb:"board"});var Ni=Ze("menu"),ki=Ze("tag"),vm=Ze("conversation");function Wr(){Ni.hidden=ki.hidden=!0}document.addEventListener("pointerdown",i=>{Ni.contains(i.target)||Wr()});var $n=Rp({account:zr,world:Ti,view:$s,anchor:Ct,camera:Br,choose:js,say:jn,player:()=>Hr,clock:()=>vn,release(){In.send({type:"release"}),on.refresh(),xm.bottom()},closeJournal:()=>on.collapse(),clear(){on.close(),Wr()}}),Pf=$n.leave,on=Sd({account:zr,world:Ti,player:()=>Hr,travel:In,choose:js,say:jn,away:()=>!!(Ut||Fn||ms),journal:$n.showJournal,menu:Mm,tip(i,e,t){if(!i||!Ni.hidden){ki.hidden=!0;return}Cf=null,ki.textContent=i,ki.hidden=!1,Lf(ki,e+12,t>64?t-ki.offsetHeight-10:t+18)},clear:Wr});function ol(i){In.send(i)||(In.send({type:"stop"}),jn("There\u2019s no clear way to get close enough.")),mm(In.view.route?.steps.at(-1)?.b)}function n2(i){let e=Ti.targets.get(i.id);switch(i.verb){case"board":_m(!0);break;case"trade":case"fish":case"cook":case"pickup":on.arrive(i),In.send({type:"release"});break;case"feed":$n.bowl();break;case"talk":$n.speak(e);break;case"pet":e.pets=(e.pets??0)+1,jn(e.pets%2?"He leans into your hand. The purring starts before he\u2019s decided whether to let you hear it.":"You stop. A paw draws your hand back.","Harbor cat"),In.send({type:"release"});break;case"inspect":if(e.id==="arch"&&$n.atArch()||e.id==="counter"&&$n.atCounter())break;e.line=((e.line??-1)+1)%e.lines.length,jn(e.lines[e.line],e.name),In.send({type:"release"});break;case"miss":jn("They\u2019ve moved on. Try again.")}}function i2(i){if(ms)return;Bh(...i)||jn("Stay inside the bay. Select Return to dock to go ashore.");let e=[at(i[0],-30,-8.17),at(i[1],-.03,17)];ym(fs.position.z<-.04?[[Vr[0],-.03],e]:[e])}function js(i){if(Wr(),ri&&i?.verb==="build"){fn.build=i.id,sl=Gr[i.id].motion;for(let s of Eh)s();return}if(!i||ri||Fn||ms||$n.locked)return;let{verb:e,id:t,point:n}=i;if(!(Ut&&!["sail","board","examine"].includes(e)))switch(e!=="examine"&&on.stop(),on.close(),Pf(),e){case"walk":ol({type:"walk",point:n});break;case"examine":{let s=Ti.targets.get(t);jn(s.examine,s.name);break}case"board":t2();break;case"sail":i2(n);break;case"stopWork":break;case"edit":kf();break;default:ol({type:"act",id:t,verb:e})}}function bm(i,e){if(i.textContent=e.label,e.name){let t=document.createElement("b");t.textContent=e.name,i.append(" ",t)}}function Lf(i,e,t){i.style.left=at(e,5,innerWidth-i.offsetWidth-5)+"px",i.style.top=at(t,5,innerHeight-i.offsetHeight-5)+"px"}function Mm(i,e,t,n){if(!i.length)return;ki.hidden=!0;let s=document.createElement("small");s.textContent=n||"Choose action",Ni.classList.toggle("itemActions",!!n),Ni.replaceChildren(s);for(let r of[...i,{label:"Cancel"}]){let o=document.createElement("button");bm(o,r),o.onclick=()=>{Wr(),r.run?r.run():r.verb&&js(r)},Ni.append(o)}Ni.hidden=!1,Lf(Ni,e-24,t-17)}var Cf,s2=vd(Mf,{pick:(i,e,t)=>{if(ri&&Yo){let s=il.pickBuild(i);return s===void 0?[]:[{id:s,label:"Select",name:Gn.build[s],verb:"build"}]}if(ri||Fn||ms||$n.locked)return[];let n=jv(i,e,t,Ut);return on.working&&n[0]?.verb==="edit"&&n.unshift({verb:"stopWork",label:on.working}),n},hover(i,e,t){let n=i?.[0],s=n&&Ni.hidden&&n.verb!=="walk"&&n.verb!=="sail";if(ki.hidden=!s,Mf.style.cursor=s?"pointer":"",s){let r=n.label+n.name;Cf!==r&&(bm(ki,n),Cf=r),Lf(ki,e+16,t-45)}},dismiss:Wr,choose:js,options:Mm,drag(i,e){ri?If+=i*.013:$s.drag(i,e)},zoom(i){ri?(Yo&&i<1&&Nf(!1),rl=at(rl*i,.321,1.18)):$s.zoomBy(i)}});Ze("map").onclick=i=>{let e=fm.pick(i);if(!e){Rh();return}if(Ut&&!Bh(...e)&&!ms){jn("Choose a spot in the bay, or return to dock.");return}if(!Ut){for(let[t,n]of Object.entries(Xt))if(Math.hypot(e[0]-n.point[0],e[1]-n.point[1])<.87){js({verb:"fish",id:t});return}}if(!Ut&&e[0]<-5.6&&Math.abs(e[1]+3.6)>1.15){Math.hypot(e[0]-Vr[0],e[1]-Vr[1])<1.65?js({verb:"board"}):jn("The skiff is tied up beside the pier.");return}js({verb:Ut?"sail":"walk",point:e})};function Df(i){Ze("editor").classList.toggle("colors",i),Ze("colors").setAttribute("aria-pressed",i),Ze("body").setAttribute("aria-pressed",!i),Ze("fields").scrollTop=0}Ze("colors").onclick=()=>Df(!0);Ze("body").onclick=()=>Df(!1);var fn,Gr=[],sl,r2={form:"Frame",build:"Build",face:"Face",style:"Haircut",beard:"Beard",outfit:"Outfit",shoes:"Footwear",skin:"Skin",hair:"Hair",scarf:"Trim",cloth:"Tunic"},o2={skin:["Sand","Honey","Copper","Sienna","Umber","Espresso"],hair:["Black","Chestnut","Auburn","Gold","Silver","White"],scarf:["Madder","Ochre","Teal","Indigo","Plum","Charcoal","Olive","Ivory"],cloth:["Linen","Saffron","Sea","Iris","Rust","Moss","Rose","Bark"]},Eh=[];for(let[i,e]of Object.entries(r2)){let o=function(a,l,c){let h=document.createElement("button");return h.textContent=a,h.setAttribute("aria-label",l),h.title=l,h.onclick=()=>{c(),Uf()},s.append(h),h},t=Gn[i]||vs[i],n=document.createElement("div"),s=document.createElement("div");n.className=Gn[i]?"select":"palette",s.className="row";let r=document.createElement("span");if(r.textContent=e,n.append(r,s),Ze("fields").append(n),Gn[i]){let a=document.createElement("span");o("\u2039","Previous "+e,()=>fn[i]=(fn[i]+t.length-1)%t.length),s.append(a),o("\u203A","Next "+e,()=>fn[i]=(fn[i]+1)%t.length),Eh.push(()=>a.textContent=t[fn[i]])}else t.forEach((a,l)=>{let c=o("",e+" \xB7 "+o2[i][l],()=>fn[i]=l);c.style.setProperty("--swatch",a),Eh.push(()=>c.setAttribute("aria-pressed",fn[i]===l))})}function Uf(){for(let i of Gr)oh(i.root);Gr=Yo?Gn.build.map((i,e)=>{let t=e===fn.build?sl:{...sl},n=ls(il.scene,{...fn,build:e},{motion:t});return n.root.position.x=(e-1)*il.spacing,n}):[ls(il.scene,fn,{motion:sl})];for(let i of Eh)i()}var Sm=document.querySelectorAll("#preview [data-motion]");function wm(i){Xo=i,Ze("freeze").textContent=Xo?"Resume":"Pause",Ze("freeze").title=Xo?"Resume animation":"Pause the pose",Ze("freeze").setAttribute("aria-pressed",Xo)}function Tm(i){Tf=i,wm(!1),Sm.forEach((e,t)=>e.setAttribute("aria-pressed",t===i))}function Nf(i){Yo=i,rl=1,Ze("compare").setAttribute("aria-pressed",i),Ze("preview").firstElementChild.textContent=i?"Select a build \xB7 Drag to rotate":"Drag to rotate \xB7 Zoom to inspect",Uf()}Sm.forEach((i,e)=>i.onclick=()=>Tm(e));Ze("compare").onclick=()=>Nf(!Yo);Ze("freeze").onclick=()=>wm(!Xo);function kf(i=!1){Ut||ri||Fn||(on.stop(),on.close(),fn=i?{...bs}:{...qo},Af=0,sl={},Pf(),ol({type:"stop"}),Zs=0,ri=!0,Ct.visible=!1,Ze("tag").hidden=!0,Ze("preview").hidden=Ze("editor").hidden=!1,document.body.classList.add("edit"),Rh(),Df(!1),Tm(0),Nf(i||location.hash==="#builds"))}Ze("edit").onclick=()=>kf();function Ff(i){for(let e of Gr)oh(e.root);Gr=[],i&&(qo=fn,oh(Hr.root),Hr=ls(Ct,qo),zr.look=qo,zr.save()||jn("Appearance changed for this visit only.")),(location.hash==="#builds"||location.hash==="#study")&&history.replaceState(null,"",location.pathname+location.search),Ct.visible=!0,ri=!1,on.refresh(),Ze("preview").hidden=Ze("editor").hidden=!0,document.body.classList.remove("edit")}Ze("cancel").onclick=()=>Ff(!1);Ze("done").onclick=()=>Ff(!0);Ze("dice").onclick=()=>{for(let[i,e]of Object.entries({...Gn,...vs}))fn[i]=Math.floor(Math.random()*e.length);fn.form&&(fn.beard=0),Uf()};addEventListener("keydown",i=>{if(i.key==="Escape"&&!Ze("tablet").open)if(ri)Ff(!1);else if(!Ni.hidden)Wr();else if($n.locked||!vm.hidden)Pf();else{if(on.close()||on.stop()||on.collapse())return;!Ut&&!Fn&&(on.stop(),ol({type:"stop"}))}});function a2(i,e){if(Fn){Qv(i);return}if(!Ut){let o=In.view.metres,a=In.advance(e),l=In.view;Ct.position.set(l.point[0],xs(...l.point),l.point[1]),Ct.rotation.y+=Vn(Ct.rotation.y,l.heading)*(1-Math.exp(-17*i)),Hr.animate(vn,i,l.metres-o,l.running),l.route||(ds.visible=!1);for(let c of a)n2(c);return}let t=fs,n=fs.position;Zs+=(us.length?4.82-Zs:-Zs)*(1-Math.exp(-4*i));let r=Zs*i;for(;us.length&&r>0;){let[o,a]=us[0],l=o-n.x,c=a-n.z,h=Math.hypot(l,c);h>.001&&(Js=Math.atan2(l,c));let u=Math.min(r,h);if(h>0&&(n.x+=l/h*u,n.z+=c/h*u),r-=u,u>=h)us.shift();else break}if(Ut&&n.z<-.026&&(Js=-Ee/2),t.rotation.y+=Vn(t.rotation.y,Js)*(1-Math.exp(-5*i)),!us.length){ds.visible=!1,Zs=0;let o=wf;wf=null,o?.()}Hr.animate(vn,i,0)}var lm=-1,cm,hm;function l2(i){let e=In.view,t=Ut?us:e.route?.steps.filter(r=>r.from+r.d>e.metres-e.route.base).map(r=>r.b)??[];if((e.route||us.length||vn-lm>.09||cm!==$s.yaw||hm!==Ct.rotation.y)&&(lm=vn,cm=$s.yaw,hm=Ct.rotation.y,fm.draw(i,$s.yaw,Ut?fs.rotation.y:Ct.rotation.y,t,Ut,zr.life.tick)),ds.visible){let r=1+.45*Math.exp(-10*(vn-pm))+.045*N(vn*6);ds.scale.setScalar(r),ds.rotation.y=vn*.56}let n=Ti.targets.get(e.focus),s=Ze("marker");if(s.hidden=!0,n?.height&&!Ut&&vm.hidden&&!$n.locked){let r=n.root.position.clone();r.y+=n.height+.18,r.project(Br),r.z<1&&(s.hidden=!1,s.style.left=(r.x+1)*50+"%",s.style.top="calc("+(1-r.y)*50+"% + "+2*N(vn*4)+"px)")}}var Ch=performance.now();document.addEventListener("visibilitychange",()=>{Ch=performance.now()});function Am(i){let e=Math.max(0,Math.min(i-Ch,500)),t=e*.001;if(Ch=i,vn+=t,ri){let n=Xo?0:t;Af+=n;for(let s of Gr)s.root.rotation.y=If,s.animate(Af,n,[0,pl,ml][Tf]*n,Tf===2);il.render(Or,Math.max(...Gr.map(s=>s.height)),rl,t,Yo?fn.build:void 0)}else{a2(t,e);let n=Ct.getWorldPosition(et());Jv(n),Ti.animate(vn,t,Ut?Zs/4.82:0,Ut&&!Fn,In.view.focus,n),on.update(vn);let s=$n.update(vn,t,Ut||Fn||ms);$s.update(t,n,Ut,s),$n.project(),l2(n),s2(vn),Or.render(wi,Br)}requestAnimationFrame(Am)}(location.hash==="#builds"||location.hash==="#study")&&kf(location.hash==="#study");Am(Ch);Ze("loader").hidden=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
