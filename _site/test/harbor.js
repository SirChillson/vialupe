(()=>{var zt={west:-5.5,east:46.5,north:-22,south:20},_n={west:-5.5,east:110.5,north:-68,south:68},wi=[14.5,-13.5],Wl=[14.5,0],Ti=[21,12.5],Hd=[16.6,8.64],ts=(i=0,e=0)=>[wi[0]+i,wi[1]+e],Ai=(i=0,e=0)=>[Ti[0]+i,Ti[1]+e],Xl=[[[-5.5,-3.6],[2.19,-3.6],[2.19,1.48],[12,1.48],[14.5,0],[17,1.48],[46.5,1.48]],[[14.5,-15.3],[14.5,5.8],[21,5.8],[21,11.55]],[[2.19,1.48],[2.19,9.4],[12.36,9.4],[12.36,5.8],[14.5,5.8]],[[36,20],[36,-22]],[[36,-11],[25.6,-11],[25.6,1.48]],[[-2.55,-22],[-2.55,-12.95],[11,-12.95],[12,-11.11],[14.5,-11.11]],[[-2.55,-12.95],[-1.12,-9.25],[-1.12,-3.6]],[[2.19,9.4],[-2,9.4],[-2,20]],[[21,10.86],[25.6,10.86],[25.6,1.48]],[[25.6,10.86],[25.6,12.82],[36,12.82]]],Gd=[[4.3,-8,7.6,4.6,4.34,0],[7.91,-17.52,5.52,3.96,4.74,0],[1.94,-18.25,4.83,4.83,4.39,0],[21.34,-17.55,5.34,4.63,4.83,0],[29.11,-17.11,7.34,3.87,5.23,0],[21.37,-5.25,6.27,4.48,5.51,-1],[30.38,-5.12,8.4,4.12,4.47,-1],[30.12,7.27,7.49,5.54,4.5,-1],[21.82,16.93,8.94,4.91,4.76,2],[11.92,16.98,7.16,4.28,4.39,2],[4.04,16.31,6.64,3.91,4.87,2],[7.06,5.58,5.94,4.18,3.47,2],[30.52,17.32,6.41,4.18,3.83,2],[41.93,-17.98,5.97,4.17,4.12,0],[42.35,16.3,5.94,5.32,4.14,2]],ql=[[-4.1,8.09,.87],[-4.19,-9.52,.91],[2.28,-11.24,.75],[10.03,-4.8,.97],[11.08,3.51,.74],[18.5,3.62,.8],[15.23,12.29,.96],[6.69,11.62,.76],[26.68,14.19,.67],[26.89,-13.21,.77],[23.48,-9.55,.73],[10.12,-9.47,.81],[18.31,-10.57,.78],[34,-8.09,.68],[33.57,4.65,.85],[44.98,4.25,.65]],Yl=[[11.42,-17.9],[17.66,-17.9],[11.15,-14.7],[17.86,-14.7],[16.56,16.34],[-4.41,14],[.08,11.67],[33.83,-16.82],[38.32,-16.82],[33.83,17.48],[38.32,17.48]],wa=[[-2.55,-22],[36,-22],[-2,20],[36,20],[46.5,1.48]],Ft={x:75,bank:4,crossings:[-28,26],halfWidth:1.58},Ta=[[[-2.55,-22],[-2.55,-26],[.5,-33],[3,-40],[3,-45.5],[7.7,-47],[9,-53],[16,-54],[26,-50],[32,-43],[36,-35],[36,-22]],[[.5,-33],[8,-35],[16,-35],[23,-33],[29,-34],[36,-35],[47,-32],[58,-28],[67,-28],[83,-28],[90,-25],[97,-19],[99,-10],[96,1],[88.5,11],[88.5,20],[86,26],[67,26],[60,25],[51,29],[43,31],[36,30],[36,20]],[[46.5,1.48],[51,1.48],[57,0],[62,-6],[63,-14],[60,-22],[58,-28]],[[57,0],[61,6],[62,17],[60,25],[57,34],[52,40],[44,44],[35,44],[27,41],[21,36],[15,33],[7,33],[1,30],[-2,26],[-2,20]],[[36,30],[29,30],[21,36]],[[7,33],[4,41],[6,48],[13,53],[23,55],[31,51],[35,44],[36,30]],[[36,-35],[40,-43],[48,-49],[56,-49],[63,-43],[61,-36],[58,-28]],[[83,-28],[86,-35],[86,-44],[91,-50],[100,-49],[103,-41],[100,-33],[90,-25]],[[86,26],[85,36],[89,45],[96,51],[105,46],[105,35],[98,27],[88.5,20]],[[96,1],[99,2.7],[98,11]],[[44,44],[50,51],[57,55],[64,52],[67,43],[65,34],[60,25]]],Mu={quay:[0,.29,1],workshops:[40.6,-6,1.51],palaestra:[41,8.5,3],beacon:[4,-44,2],shipyard:[14,-31.8,1.78],timber:[31.83,-40.79,1.12],grove:[50,-40,3.59],ruins:[94,-40,4.28],pit:[98,11,3.75],estate:[19.67,44.42,2.48],mill:[37.98,39,1.52],vineyard:[56,46,2],camp:[95,40,2.48],ford:[66,0,3]},xo=[...[49,51.3,53.6,55.9].map(i=>[i,15,13]),...[43,45.3,47.6].map(i=>[i,21,7])],Aa=[[27,34.5,4,3],[29.5,38,5,3],[40,36.5,3.6,6.2],[45,35.4,5,4]],Ea=(i,e)=>i>=zt.west&&i<=zt.east&&e>=zt.north&&e<=zt.south,go=i=>i<=0?0:i>=1?1:i*i*(3-2*i),ks=(i,e)=>Math.abs(i-Ft.x-.45*Math.sin(e*.36)-.32*Math.cos(e*.68)),Su=(i,e)=>Math.abs(i-Ft.x)<=4.55&&Ft.crossings.some(t=>Math.abs(e-t)<=1.85);function Rt(i,e){let t=Math.max(0,i-46.5,-22-e,e-20),n=ks(i,e),s=go((t-4)/21)*go((n-4)/16),r=.79+.64*Math.sin(.095*i+.04*e)+.58*Math.cos(.146*e-.031*i)+.16*Math.cos(.32*i)*Math.sin(.28*e),o=go(Math.max((i-106)/11,(Math.abs(e)-62)/12));return r*s+o*(6+1.9*Math.sin(.43*i+.2*e))-1.62*go((3.38-n)/1.3)-.53*go((-i-3.7)/2.31)*go((t-1)/9)}var mi=(i,e)=>Su(i,e)?0:Rt(i,e);function Wd(i,e,t){let n=i.querySelector("#history"),s=i.querySelector("#fold"),r=Array.from(i.querySelectorAll("#channels button:not(#fold)")),o="All",a,c=!1,l=()=>{c=!n.clientHeight,c||(n.scrollTop=n.scrollHeight)};new ResizeObserver(()=>{c&&l()}).observe(n);function h(f){i.classList.toggle("folded",f),s.setAttribute("aria-expanded",!f),s.title=f?"Show chat":"Minimize chat",s.setAttribute("aria-label",s.title),f||l()}function u(f){o=f;for(let g of r)g.setAttribute("aria-pressed",g.textContent===o);for(let g of n.children)g.hidden=o!=="All"&&g.dataset.channel!==o;h(!1)}for(let f of r)f.onclick=()=>{t(),u(f.textContent)};s.onclick=()=>{t(),h(!i.classList.contains("folded"))};function d(f,g,x="Game",m){let p=n.scrollHeight-n.scrollTop-n.clientHeight<8;if(m&&a?.key===m.key&&a.channel===x)a.total+=m.quantity,a.row.textContent=m.summary(a.total);else{let _=document.createElement("div");if(_.dataset.channel=x,_.hidden=o!=="All"&&o!==x,g){let v=document.createElement("b");v.textContent=g+" \xB7 ",_.append(v)}_.append(f),n.append(_),n.children.length>100&&n.firstElementChild.remove(),a=m?{key:m.key,channel:x,row:_,total:m.quantity}:null}p&&l()}for(let f of e)d(f,null,"Local");return u("All"),d("Welcome to Portus Debitum."),{say:d,bottom:l}}var Tt={coin:{name:"Obols",stack:!0,about:"Good at any counter in Portus Debitum."},torch:{name:"Pitch torch",slot:"offhand",about:"Pine heartwood bound in pitch-soaked linen. Equip it to light the way."},line:{name:"Flax handline",about:"Enough for sardines. The fish stall keeps spare lines for newcomers."},rod:{name:"Reed rod",about:"Catches mullet. Replaces the handline automatically and saves one tick per cast."},net:{name:"Weighted net",about:"Unfurls at the cove for octopus. The fastest way to catch sardines."},bait:{name:"Sandworms",stack:!0,about:"One worm per cast at the outer pilings."},thyme:{name:"Wild thyme",stack:!0,about:"A pinch goes a long way on hot coals."},fish:{name:"Sardine",about:"Silver as a new coin. The wine bar pays four obols for it hot off the grill."},mullet:{name:"Red mullet",plural:"red mullet",about:"Two gold stripes along its flanks. Best with fresh thyme."},octopus:{name:"Octopus",plural:"octopuses",about:"You check the lid twice."},pearl:{name:"Rose pearl",about:"Found in the mouth of a fish under a feeding gull. Thaleia knows a buyer."},grilled:{name:"Grilled sardine",food:4,about:"Salty fingers for the rest of the day."},roast:{name:"Thyme mullet",plural:"thyme mullet",food:8,about:"A good reason to get up before sunrise."},skewer:{name:"Octopus skewer",food:14,about:"Crisp at the edges, tender in the middle."}},en={shallows:{name:"Inner pier",catch:"fish",level:1,gear:["line","rod","net"],ticks:7,xp:12,point:[-7.1,-1.69],landing:[-7.1,-2.87]},pilings:{name:"Outer pilings",catch:"mullet",level:2,gear:["rod"],cost:{bait:1},ticks:8,xp:24,point:[-7.92,-5.43],landing:[-7.92,-4.31]},cove:{name:"Potter\u2019s cove",catch:"octopus",level:4,gear:["net"],ticks:9,xp:40,point:[-6.69,5.51],landing:[-5.14,5.62]}},br={grilled:{level:1,cost:{fish:1},ticks:4,xp:12},roast:{level:2,cost:{mullet:1,thyme:1},ticks:5,xp:24},skewer:{level:4,cost:{octopus:1,thyme:1},ticks:6,xp:42}},yo={fish:{name:"Thaleia\u2019s stall",stock:{line:0,bait:1,rod:14,net:62,fish:5},buys:{fish:2,mullet:6,octopus:11,pearl:34},line:"I\u2019ll buy anything from the sea. Except sandals. I\u2019ve got my own."},fruit:{name:"Ione\u2019s stall",stock:{thyme:2,grilled:7},buys:{fish:1,mullet:4,grilled:3,roast:8},line:"Rub a sprig between your fingers. There. Now imagine that on a mullet."},counter:{name:"The wine bar",stock:{grilled:6,roast:14,skewer:24},buys:{grilled:4,roast:10,skewer:17,pearl:24},line:"The first table\u2019s still waiting on its supper. What have you got?"}},wu=["Fishing","Cooking"],Yd=i=>32*(i-1)*(i-1),Ca=i=>1+Math.floor(Math.sqrt(i/32)),Qn=(i,e)=>i.bag.reduce((t,n)=>t+(n?.id===e?n.qty:0),0),J1=i=>i.bag.filter(Boolean).length,Zl=i=>Number.isSafeInteger(i)&&i>0&&i<=1e8;function $1(){let i=Array(28).fill(null);return i[0]={id:"line",qty:1},i[1]={id:"torch",qty:1},{equipment:{offhand:null},bag:i,xp:{Fishing:0,Cooking:0},fed:0,pending:0,paid:!1,casts:0,tick:0,ground:[],breakfast:"new",credit:!1,shrine:!1}}var K1=["new","errand","story","bowl","watch","refund","jar","hired","regulars"];function Zd(i){let e=$1();if(!i||!Array.isArray(i.bag)||i.bag.length!==28)return e;let t=s=>Object.hasOwn(Tt,s?.id)&&Zl(s.qty)&&(Tt[s.id].stack||s.qty===1);e.bag=i.bag.map(s=>t(s)?{id:s.id,qty:s.qty}:null);for(let s of["fed","pending","casts","tick"])Zl(i[s])&&(e[s]=i[s]);for(let s of["credit","paid","shrine"])e[s]=i[s]===!0;for(let s of wu)Zl(i.xp?.[s])&&(e.xp[s]=i.xp[s]);K1.includes(i.breakfast)&&(e.breakfast=i.breakfast),Array.isArray(i.ground)&&(e.ground=i.ground.filter(s=>t(s)&&Array.isArray(s.point)&&s.point.length===2&&s.point.every(Number.isFinite)).slice(0,28));let n=i.equipment?.offhand;if(t(n)&&Tt[n.id].slot==="offhand"&&(e.equipment.offhand={id:n.id,qty:1}),!i.equipment&&!Qn(e,"torch")&&!e.ground.some(s=>s.id==="torch")){let s=e.bag.indexOf(null),r={id:"torch",qty:1};s<0?e.equipment.offhand=r:e.bag[s]=r}return e}function ns(i,e={},t={}){let n=i.bag.map(s=>s&&{...s});for(let[s,r]of Object.entries(e)){let o=r;for(let a=0;a<n.length&&o;a++){if(n[a]?.id!==s)continue;let c=Math.min(o,n[a].qty);o-=c,(n[a].qty-=c)||(n[a]=null)}if(o)return"You need "+r+" "+Tt[s].name.toLowerCase()+"."}for(let[s,r]of Object.entries(t)){let o=r;if(!o)continue;let a=Tt[s].stack,c=a&&n.find(l=>l?.id===s);if(c){c.qty+=o;continue}for(;o>0;){let l=n.indexOf(null);if(l<0)return"Bag full. Sell or drop something to make room.";let h=a?o:1;n[l]={id:s,qty:h},o-=h}}i.bag=n}function is(i,e=0){e&&!i.paid&&(i.pending+=e,i.paid=!0),i.pending&&!ns(i,{},{coin:i.pending})&&(i.pending=0)}function Tu(i,e,t,n){let s=yo[e],r=(n?s?.buys:s?.stock)?.[t];return Number.isFinite(r)?n&&e==="fish"&&t==="fish"&&i.credit?r+1:r:null}var Xd=Object.keys(en),Ra=i=>Xd[Math.floor(i/50)%Xd.length];function Ia(i,e){return en[e].gear.filter(t=>Qn(i,t)).at(-1)}function Mr(i,e,t){let n=Object.hasOwn(en,e)?en[e]:null,s=n||(Object.hasOwn(br,t)?br[t]:null),r=n?"Fishing":"Cooking";if(!s)return"Unknown task.";if(Ca(i.xp[r])<s.level)return"Requires "+r+" level "+s.level+".";if(n&&!Ia(i,e))return"Get a "+Tt[n.gear[0]].name.toLowerCase()+" at the fish stall.";for(let[o,a]of Object.entries(s.cost??{}))if(Qn(i,o)<a)return"Missing "+Tt[o].name.toLowerCase()+".";if(n&&J1(i)===28)return"Bag full. Sell your catch at the fish stall."}function jd(i,e,t){if(!en[e])return br[t].ticks;let n=Ia(i,e);return en[e].ticks-(n==="net"?2:n==="rod"?1:0)}function qd(i,e,t){let n=Ca(i.xp[e]);i.xp[e]+=t;let s=Ca(i.xp[e]);return{skill:e,xp:t,level:s,up:n<s}}function _o(i,e){let{type:t,id:n,shop:s,index:r}=e,o=Number.isInteger(r)?i.bag[r]:null;switch(t){case"buy":case"sell":{let a=t==="sell",c=e.qty??1,l=Tu(i,s,n,a);if(l===null||!Zl(c)||c>1e4)return{error:"That trade isn\u2019t available."};if(!a&&["rod","net","line"].includes(n)&&(c>1||Qn(i,n)))return{error:"You already have that tool."};let h={[n]:c},u={coin:l*c},d=ns(i,a?h:u,a?u:h);return d?{error:d}:(is(i),{text:(a?"Sold ":"Bought ")+c+" \xD7 "+Tt[n].name+" \xB7 "+(a?"+":"\u2212")+c*l+" obols"})}case"equip":{let a=Tt[o?.id]?.slot;return a?([i.equipment[a],i.bag[r]]=[o,i.equipment[a]],is(i),{}):{error:"You can\u2019t equip that."}}case"unequip":{let a=Tt[n]?.slot;if(!a||i.equipment[a]?.id!==n)return{error:"That isn\u2019t equipped."};let c=ns(i,{},{[n]:1});return c?{error:c}:(i.equipment[a]=null,{})}case"move":return!o||!Number.isInteger(e.to)||e.to<0||e.to>=28?{error:"Choose another slot."}:([i.bag[r],i.bag[e.to]]=[i.bag[e.to],o],{});case"drop":return!o||!Array.isArray(e.point)||e.point.length!==2||!e.point.every(Number.isFinite)||i.ground.length>=28?{error:"Pick something up first."}:(i.ground.push({...o,point:e.point.slice()}),i.bag[r]=null,is(i),{text:"Dropped "+Tt[o.id].name+"."});case"pickup":{let a=i.ground[r];if(!a||!Number.isInteger(r))return{error:"That\u2019s no longer there."};let c=ns(i,{},{[a.id]:a.qty});return c?{error:c}:(i.ground.splice(r,1),{text:"Picked up "+Tt[a.id].name+"."})}case"eat":{let a=Tt[o?.id]?.food;return a?(i.bag[r]=null,i.fed+=a,is(i),{text:"+25% Fishing XP for the next "+i.fed+" catches."}):{error:"That isn\u2019t a meal."}}case"catch":{let a=en[n];if(!Object.hasOwn(en,n))return{error:"Choose a fishing spot."};let c=Mr(i,n);if(c)return{error:c};let l=Ra(i.tick)===n,h=l&&(i.casts+1)%7===0,u=ns(i,a.cost,{[a.catch]:1});if(u)return{error:u};i.casts++;let d=l&&!ns(i,{},{[h?"pearl":a.catch]:1}),f=a.xp+(l?a.xp/2:0)+(i.fed?a.xp/4:0);return i.fed&&i.fed--,{caught:a.catch,quantity:d&&!h?2:1,pearl:!!(d&&h),...qd(i,"Fishing",f)}}case"cook":{let a=br[n];if(!Object.hasOwn(br,n))return{error:"Choose a recipe."};let c=Mr(i,null,n)||ns(i,a.cost,{[n]:1});return c?{error:c}:{cooked:n,...qd(i,"Cooking",a.xp)}}case"breakfast":{let c={new:{take:"errand"},errand:{hear:"story",pool:"bowl",return:"refund"},story:{pool:"bowl",return:"refund",hire:"watch"},bowl:{feed:"jar"},watch:{feed:"hired"},refund:{return:"regulars"}}[i.breakfast]?.[e.choice];if(typeof c!="string")return{error:"That errand has changed."};if(e.choice==="feed"&&!e.stall){let l=ns(i,{fish:1});if(l)return{error:l}}if(i.breakfast=c,["jar","hired","regulars"].includes(c)){i.credit=!0;let l=!!ns(i,{},{grilled:1});return l&&(i.pending+=4),is(i),{text:"Thaleia now pays 3 obols per sardine. "+(l?"4 obols held for a free slot.":"She wrapped up a grilled sardine for you.")}}return{}}default:return{error:"Unknown action."}}}var $d="The First Thing You Hear",vo=[3,7,14,12],Eu=[5,8,10,1];function Kd(i=0){return{stage:"offer",layout:i,bells:Eu[i],pulls:0}}function Qd(i){return Kd((i.layout+1)%Eu.length)}var un={sale:{bion:"There\u2019s a chair free by the stove. The one by the door\u2019s taken.",nikos:"I made nine crossings yesterday. On the tenth I sat in the boat for an hour and let the man on the other side wave.",fee:5,role:"Wine seller",text:"Petrel sold. Bion has his bar. Nikos works the skiff."},grain:{fee:0,bion:"If you want work, put your name down. If you want to know how my hand is, ask me on the way home.",nikos:"He hired six men this morning. Sent two home for being drunk and another one for calling him sir.",role:"Hiring clerk",text:"Nikos found Bion lighter work. Petrel stayed in the family."},hands:{fee:0,bion:"The lad asked for a share of the catch. Good sign. He\u2019s seen us fish.",nikos:"I still wake up early to help him with the jars. By the time I get there he\u2019s sitting on one, eating his breakfast.",role:"Fisherman",text:"The brothers hired a lad to do the lifting. They kept Petrel."},signed:{bion:"Try the olives. Nikos brings me a jar every week. I\u2019m starting to think he\u2019s buying them back off the customers.",nikos:"If Damaris writes, tell her I\u2019ve put three aside already. Four if my brother ever pays for those olives.",fee:2,role:"Wine seller",text:"You witnessed the lease. Nikos kept Petrel and pledged his skiff."},baths:{fee:0,bion:"I went to look at that counter by the baths. I\u2019d have to sell towels as well. I can sell towels.",nikos:"Doros has offered to be our witness. I\u2019ve told him which day. I\u2019ve told his mother which day, too.",role:"Quay porter",text:"The lease went to someone else. The brothers are looking by the baths."}},e0={offer:["Bion","Speak to Bion"],bells:["arch","Quiet the bells at the shrine"],ready:["arch","Wave to Bion at the arch"],public:["Nikos","Answer Nikos at the arch"],figs:["Nikos","Hear what Nikos heard"],lease:["Damaris","Meet Nikos at the wine bar"]};function Ua(i){return un[i.stage]?["Bion",i.visited?"Quest complete":"Find Bion the next day"]:e0[i.stage]}function t0(i){let e=i?.layout,t=Kd(Number.isInteger(e)&&Eu[e]?e:0);return!i||![...Object.keys(e0),...Object.keys(un)].includes(i.stage)||(t.stage=i.stage,t.stage==="bells"&&Number.isInteger(i.bells)&&i.bells>0&&i.bells<=15?(t.pulls=Number.isSafeInteger(i.pulls)&&i.pulls>0?i.pulls:0,(i.bells!==15||t.pulls>0)&&(t.bells=i.bells)):t.stage!=="offer"&&t.stage!=="bells"&&(t.bells=0),un[t.stage]&&i.visited===!0&&(t.visited=!0)),t}function n0(i){let e;for(let t=1;t<=15;t++){let n=i,s=[];vo.forEach((r,o)=>{t&1<<o&&(n^=r,s.push(o))}),!n&&(!e||s.length<e.length)&&(e=s)}return e}var Q1={offer:{accept:"bells"},ready:{sell:"sale",expose:"public",listen:"figs"},public:{tell:"grain",private:"hands"},figs:{follow:"lease",decline:"baths"},lease:{witness:"signed",decline:"baths"}};function Cu({balance:i,pledge:e}){return i!==10?"Nikos taps the stack. \u201CThere\u2019s twenty there already. She only wants thirty in all.\u201D":e!=="skiff"?"\u201CPetrel\u2019s how I\u2019ll pay her back. It\u2019s the little skiff she can take if I don\u2019t.\u201D":null}function i0(i,e,t){if(e==="witness"&&(!t||Cu(t)))return i;if(i.stage==="bells"&&Number.isInteger(e)&&vo[e]){let s=i.bells^vo[e];return{...i,stage:s?"bells":"ready",bells:s,pulls:i.pulls+1}}if(un[i.stage]&&e==="finish"&&!i.visited)return{...i,visited:!0};let n=Q1[i.stage]?.[e];return typeof n!="string"?i:{...i,stage:n}}var bo=(i,e,t)=>({who:i,text:e,mood:t}),ot=(i,e)=>bo("Bion",i,e),ti=(i,e)=>bo("Nikos",i,e),Pa=(i,e)=>bo("Damaris",i,e),ei=(i,e)=>bo("you",i,e),Zt=(i,e)=>({who:e,text:i,silent:!0}),Dn=(i,e,t)=>({label:i,to:e,mood:t}),Un=(i,e,t)=>({label:i,to:e,event:t,silent:!0}),wt=(i,...e)=>({lines:i,choices:e}),ss=Un("Walk away.","walk"),Da=Un("Leave."),Au=Dn("What do you need the money for?","hand"),Jd=Dn("Could Nikos buy your half?","short"),La=Un("Back to the harbor.",null,"finish"),eg=Un("Leave without signing.","lost","decline"),tg={offer:wt([ot("How loud can you shout?","wary")],Dn("HOW MUCH?","loud","shout"),Dn("What do you need shouted?","job"),Un("Pull your sleeve free.","walk")),loud:wt([Zt("A dockhand drops a crate. Bion gives him a little wave.","Bion"),ot("Lovely. That\u2019s about right.","smile"),ot("Five obols. Keep it down for a bit.","quiet")],Dn("What\u2019s the job?","job"),ss),walk:wt([Zt("Bion steps aside. A moment later you hear him trying his luck with someone else.","Bion"),ot("How loud can you shout?"),bo("Ione","You know damn well how loud I can shout, Bion.","dry")],Da),job:wt([ot("My brother Nikos is up at the shrine of Hermes. He\u2019s asking the god a question.","wary"),ot("When he walks through the bell arch and takes his fingers out of his ears, shout \u201CSell it!\u201D"),ot("Five obols if you do it.")],Dn("Why\u2019s he got his fingers in his ears?","hermes"),Dn("Sell what?","boat"),ss),hermes:wt([ot("You whisper a question to Hermes, stop up your ears and walk out of the market."),ot("First thing you hear outside, that\u2019s his answer."),ei("And you want it to be me."),ot("Well, he\u2019d know my voice.","dry")],Dn("What\u2019s he thinking of selling?","terms"),ss),terms:wt([ot("Our fishing boat, Petrel. Half his, half mine. We\u2019ve got a buyer offering sixty obols. I want my thirty."),ei("What will he do for work?"),ot("He\u2019s still got his little skiff. Says there\u2019s no money in ferrying people across the bay.")],Au,ss),boat:wt([ot("Our fishing boat, Petrel. We own half each. There\u2019s a man offering sixty obols for her."),ot("I want my thirty. Nikos says he can\u2019t make a living ferrying people in his little skiff."),ot("So he\u2019s gone to ask Hermes."),ei("And if I shout, he\u2019ll take that for an answer?"),ot("That\u2019s how it works here. You ask Hermes, cover your ears and walk out. First thing you hear outside is what the god says.")],Au,Dn("Why don\u2019t you shout it?","voice"),ss),voice:wt([ot("We shared a bed till I was fourteen. I can\u2019t so much as fart in the next room without him knowing it\u2019s me.","dry")],Au,ss),hand:wt([Zt("Bion rests his right hand on the wall. With his left he straightens two of the fingers.","Bion"),ot("Dropped a jar of oil yesterday. That\u2019s the third.","down"),ot("The woman who runs the wine bar\u2019s giving up the lease. Thirty obols and the place is mine. I can do most of it sitting down.")],Jd,Dn("Does he know about your hand?","oil"),ss),oil:wt([ot("He knows about the oil."),ei("What did you tell him?"),ot("That I\u2019d been drinking.","down"),ei("And that\u2019s better?"),ot("I can tell him I\u2019ve stopped drinking.","quiet")],Jd,ss),short:wt([ot("He\u2019s got twenty. My half\u2019s worth thirty. I asked the landlady if she\u2019d wait for the other ten."),ot("She\u2019s off to live with her son in Rhodes. She wants the lot before she goes."),ei("Where\u2019s my five coming from, then?"),Zt("Bion counts five obols into his palm.","Bion"),ot("There goes the wine for opening night.","dry"),Zt("Four faint notes carry across the water from the town.","Bion"),ot("Oh, hell. Last time those went off he took it to mean he should join the navy."),ot("Head inland to the dolphin fountain. Follow the blue banners north. I\u2019ll meet you at the arch."),ot("Tie up the bells before he comes through. Give me a wave when it\u2019s quiet.")],Un("Take the job. Quiet the bells.",null,"accept"),ss),waiting:wt([ot("Blue banners, north of the dolphin fountain. Give me a wave when you\u2019ve quieted the bells."),ot("Five obols to shout \u201CSell it!\u201D as soon as his hands come down.","quiet")],Da),question:wt([ti("Give me a minute. I\u2019m trying to work out how to ask a god a question without telling him what to say.","down")],Da),answer:wt([Zt("A boy puts two figs back. Ione opens her mouth to call after him. Nikos lowers his hands. You can speak first.","Nikos")],{...Dn("Sell it!","sold","shout"),event:"sell"},{...Dn("Bion offered me five obols to shout \u201CSell it!\u201D","public"),event:"expose"},Un("Keep quiet and listen.","figs","listen")),sold:wt([Zt("Your voice echoes off the houses. Nikos looks up at the sky.","Nikos"),ti("All right, then.","down"),Zt("Nikos goes to shake hands with the buyer. Bion slips you five warm coins.","Bion"),ot("Come by the wine bar tomorrow. I\u2019ll put out some olives.","smile")],Un("Let the evening pass.")),public:wt([ti("Five? I\u2019ve been buying your bloody drinks all week.","dry"),ot("Can we do this somewhere else?","wary"),ti("No, I think we\u2019ve got a pretty good crowd.","dry"),Zt("Bion walks off. Nikos watches him go.","Nikos")],{...Dn("He\u2019s having trouble with his hand.","told"),event:"tell"},{...Dn("Go after him. He ought to tell you himself.","alone"),event:"private"}),told:wt([ti("His hand?"),ei("He\u2019s losing his grip. He wants to take over the wine bar."),Zt("Nikos looks at the oil stain down the front of Bion\u2019s tunic.","Nikos"),ti("Oh, shit. I made him pay for that jar.","down")],Un("Let him catch up with Bion.")),alone:wt([Zt("Nikos follows Bion down the steps. Whatever they say to each other is lost in the noise of the market.","Nikos")],Un("Let the evening pass.")),figs:wt([bo("Ione","Take them, love. Your mother can pay me when she\u2019s got it.","smile"),Zt("The boy takes the figs. Nikos watches him run off.","Nikos"),ti("Did you hear that?"),ei("I did."),ti("Come with me to the wine bar. I want the landlady to hear that word for word.")],Un("Meet him at the wine bar.",null,"follow"),Un("Repeat the words and go.","lost","decline")),lease:wt([Zt("Nikos sets twenty obols on the counter.","Nikos"),ti("I\u2019m buying Bion\u2019s half of our fishing boat. Here\u2019s twenty towards his lease. I\u2019ll owe you ten."),Pa("I\u2019ve already told him. Thirty up front.","dry"),ti("I asked Hermes. Go on, tell her what he said.")],Dn("Take them, love. Your mother can pay me when she\u2019s got it.","termsOfLease")),termsOfLease:wt([Pa("That\u2019s very generous of my mother. She\u2019s been dead nine years.","dry"),ti("Look, if I don\u2019t pay by spring, you can have my skiff."),Zt("She runs her thumb down the little stack of coins.","Damaris"),Pa("The little one tied up at the pier?"),ti("That\u2019s the one."),Pa("All right. I\u2019ll give your friend here two obols to witness it.")],{...Un("Check the wax tablet.","seal","witness"),challenge:"lease"},eg),seal:wt([Zt("You press your seal into the wax. Damaris pays you from her own purse.","Damaris"),Pa("Here\u2019s your two. You\u2019d be amazed how often a man forgets which boat he meant.","dry")],Un("Let the evening pass.")),lost:wt([Zt("By the time Nikos returns with Doros as a witness, Damaris has already let the bar.","Nikos")],Un("Let the evening pass.")),sale:wt([Zt("Bion\u2019s put a stool by the stove. There\u2019s a second one beside it.","Bion"),ei("Is Nikos coming?"),ot("He\u2019s taking people across the bay in the skiff. Said he\u2019d come when he\u2019d earned what he used to make fishing.","down"),Zt("Bion stirs the pot.","Bion"),ot("Have you eaten?")],La),grain:wt([Zt("Bion is taking names for a crew to unload the grain boats. He holds the tablet steady with his knee.","Bion"),ot("Nikos got me this. Reckons I can tell a lazy bastard when I see one."),ei("And the boat?"),ot("Still ours."),Zt("He hands you the tablet.","Bion"),ot("Next time somebody asks about my hand, send them to me.","quiet")],La),hands:wt([ot("We\u2019ve taken on a lad to do my lifting. Wages come out of my half of the catch."),ei("Did you tell Nikos?"),ot("Showed him. He tried to straighten the fingers for me."),Zt("He looks towards the pier.","Bion"),ot("He was always a bit thick about what he could mend.","smile")],La),signed:wt([Zt("Bion is behind the counter, pouring with his left hand.","Bion"),ei("I thought you couldn\u2019t afford wine."),ot("I had five obols left over, didn\u2019t I?","smile"),Zt("He gives you the first cup.","Bion")],La),baths:wt([ot("Nikos took Doros along to witness the lease. Too late. Somebody else got it."),ei("What will you do?"),ot("There\u2019s another counter to let by the baths. I\u2019m taking a witness with me this time.")],La)};function s0(i,e){return e==="afterBion"?wt([ot(un[i.stage].bion)],Da):e==="afterNikos"?wt([ti(un[i.stage].nikos)],Da):tg[e]}function r0(i,e){if(un[i.stage]&&e==="Nikos")return"afterNikos";if(i.visited&&e==="Bion")return"afterBion";if(e==="Bion"){if(i.stage==="offer"||un[i.stage])return i.stage;if(i.stage==="bells"||i.stage==="ready")return"waiting"}if(e==="Nikos"){if(["public","figs","lease"].includes(i.stage))return i.stage;if(!un[i.stage])return"question"}if(e==="Damaris"&&i.stage==="lease")return"lease"}var o0="obol.port.player.v2";function a0(i){let e=!0;function t(c){try{return JSON.parse(i.getItem(c))}catch{return e=!1,null}}let n=t(o0),s=n?.oracle??t("obol.port.oracle.v1"),r=t0(s),o=Zd(n?.life);n||is(o,un[r.stage]?.fee);let a={oracle:r,life:o,look:n?.look??t("obol.port.look.v1"),recent:Array.isArray(s?.recent)?s.recent.filter(c=>typeof c=="string").slice(-34):[],get saved(){return e},save(){try{i.setItem(o0,JSON.stringify({look:a.look,life:o,oracle:{...a.oracle,recent:a.recent}})),e=!0}catch{e=!1}return e}};return a}var k0=0,uf=1,F0=2;var ff=1,qc=2,Yi=3,ds=0,Mn=1,Ht=2,_s=0,Cr=1,fl=2,df=3,pf=4,B0=5,Xs=100,O0=101,z0=102,V0=103,H0=104,G0=200,W0=201,X0=202,q0=203,vc=204,bc=205,Y0=206,Z0=207,j0=208,J0=209,$0=210,K0=211,Q0=212,ep=213,tp=214,Yc=0,Zc=1,jc=2,Rr=3,Jc=4,$c=5,Kc=6,Qc=7,mf=0,np=1,ip=2,vs=0,sp=1,rp=2,op=3,ap=4,lp=5,cp=6,hp=7;var gf=300,kr=301,Fr=302,eh=303,th=304,dl=306,Xi=1e3,Gs=1001,Mc=1002,Gn=1003,up=1004;var pl=1005;var vn=1006,nh=1007;var yi=1008,xf=1008,Ni=1009,yf=1010,_f=1011,Jo=1012,ih=1013,$s=1014,ki=1015,Ks=1016,sh=1017,rh=1018,$o=1020,vf=35902,bf=35899,Mf=1021,Sf=1022,_i=1023,zo=1026,Ko=1027,Qo=1028,oh=1029,wf=1030,ah=1031;var lh=1033,ml=33776,gl=33777,xl=33778,yl=33779,ch=35840,hh=35841,uh=35842,fh=35843,dh=36196,ph=37492,mh=37496,gh=37808,xh=37809,yh=37810,_h=37811,vh=37812,bh=37813,Mh=37814,Sh=37815,wh=37816,Th=37817,Ah=37818,Eh=37819,Ch=37820,Rh=37821,Ih=36492,Ph=36494,Lh=36495,Dh=36283,Uh=36284,Nh=36285,kh=36286;var Xa=2300,Sc=2301,_c=2302,tf=2400,nf=2401,sf=2402;var fp=3200,dp=3201;var Tf=0,pp=1,bs="",Wt="srgb",Ir="srgb-linear",qa="linear",At="srgb";var Er=7680;var rf=519,mp=512,gp=513,xp=514,Af=515,yp=516,_p=517,vp=518,bp=519,wc=35044,Ef=35048;var Cf="300 es",Ii=2e3,Ya=2001;var ps=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ru=Math.PI/180,Tc=180/Math.PI;function Ws(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function ng(i,e){return(i%e+e)%e}function Iu(i,e,t){return(1-t)*i+t*e}function Wi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function It(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var it=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ms=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let b=Math.sqrt(v),S=Math.atan2(b,p*_);m=Math.sin(m*S)/b,a=Math.sin(a*S)/b}let y=a*_;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(l0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(l0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pu.copy(this).projectOnVector(e),this.sub(Pu)}reflect(e){return this.sub(Pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pu=new O,l0=new ms,at=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],_=s[1],v=s[4],y=s[7],b=s[2],S=s[5],T=s[8];return r[0]=o*x+a*_+c*b,r[3]=o*m+a*v+c*S,r[6]=o*p+a*y+c*T,r[1]=l*x+h*_+u*b,r[4]=l*m+h*v+u*S,r[7]=l*p+h*y+u*T,r[2]=d*x+f*_+g*b,r[5]=d*m+f*v+g*S,r[8]=d*p+f*y+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Lu.makeScale(e,t)),this}rotate(e){return this.premultiply(Lu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lu=new at;function Rf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mp(){let i=Za("canvas");return i.style.display="block",i}var c0={};function Vo(i){i in c0||(c0[i]=!0,console.warn(i))}function Sp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var h0=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),u0=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ig(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(s.r=Oo(s.r),s.g=Oo(s.g),s.b=Oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:e,whitePoint:n,transfer:qa,toXYZ:h0,fromXYZ:u0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:h0,fromXYZ:u0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var vt=ig();function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mo,Ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mo===void 0&&(Mo=Za("canvas")),Mo.width=e.width,Mo.height=e.height;let s=Mo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Mo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Za("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sg=0,Ho=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Du(s[o].image)):r.push(Du(s[o]))}else r=Du(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Du(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rg=0,Uu=new O,kn=class i extends ps{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gs,s=Gs,r=vn,o=yi,a=_i,c=Ni,l=i.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Ws(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uu).x}get height(){return this.source.getSize(Uu).y}get depth(){return this.source.getSize(Uu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xi:e.x=e.x-Math.floor(e.x);break;case Gs:e.x=e.x<0?0:1;break;case Mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xi:e.y=e.y-Math.floor(e.y);break;case Gs:e.y=e.y<0?0:1;break;case Mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=gf;kn.DEFAULT_ANISOTROPY=1;var yt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(f+1)/2,b=(p+1)/2,S=(h+d)/4,T=(u+x)/4,C=(g+m)/4;return v>y&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=T/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=C/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=T/r,s=C/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends ps{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new kn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ho(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ja=class extends kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jl.copy(n.boundingBox)),jl.applyMatrix4(e.matrixWorld),this.union(jl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Na),Jl.subVectors(this.max,Na),So.subVectors(e.a,Na),wo.subVectors(e.b,Na),To.subVectors(e.c,Na),Fs.subVectors(wo,So),Bs.subVectors(To,wo),Sr.subVectors(So,To);let t=[0,-Fs.z,Fs.y,0,-Bs.z,Bs.y,0,-Sr.z,Sr.y,Fs.z,0,-Fs.x,Bs.z,0,-Bs.x,Sr.z,0,-Sr.x,-Fs.y,Fs.x,0,-Bs.y,Bs.x,0,-Sr.y,Sr.x,0];return!Nu(t,So,wo,To,Jl)||(t=[1,0,0,0,1,0,0,0,1],!Nu(t,So,wo,To,Jl))?!1:($l.crossVectors(Fs,Bs),t=[$l.x,$l.y,$l.z],Nu(t,So,wo,To,Jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new O,new O,new O,new O,new O,new O,new O,new O],Ei=new O,jl=new Wn,So=new O,wo=new O,To=new O,Fs=new O,Bs=new O,Sr=new O,Na=new O,Jl=new O,$l=new O,wr=new O;function Nu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){wr.fromArray(i,r);let a=s.x*Math.abs(wr.x)+s.y*Math.abs(wr.y)+s.z*Math.abs(wr.z),c=e.dot(wr),l=t.dot(wr),h=n.dot(wr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var og=new Wn,ka=new O,ku=new O,Pi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):og.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);let t=ka.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ka,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(ku)),this.expandByPoint(ka.copy(e.center).sub(ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},os=new O,Fu=new O,Kl=new O,Os=new O,Bu=new O,Ql=new O,Ou=new O,Go=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fu.copy(e).add(t).multiplyScalar(.5),Kl.copy(t).sub(e).normalize(),Os.copy(this.origin).sub(Fu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Kl),a=Os.dot(this.direction),c=-Os.dot(Kl),l=Os.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fu).addScaledVector(Kl,d),f}intersectSphere(e,t){os.subVectors(e.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,s,r){Bu.subVectors(t,e),Ql.subVectors(n,e),Ou.crossVectors(Bu,Ql);let o=this.direction.dot(Ou),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Os.subVectors(this.origin,e);let c=a*this.direction.dot(Ql.crossVectors(Os,Ql));if(c<0)return null;let l=a*this.direction.dot(Bu.cross(Os));if(l<0||c+l>o)return null;let h=-a*Os.dot(Ou);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ao.setFromMatrixColumn(e,0).length(),r=1/Ao.setFromMatrixColumn(e,1).length(),o=1/Ao.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ag,e,lg)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),zs.crossVectors(n,ni),zs.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),zs.crossVectors(n,ni)),zs.normalize(),ec.crossVectors(ni,zs),s[0]=zs.x,s[4]=ec.x,s[8]=ni.x,s[1]=zs.y,s[5]=ec.y,s[9]=ni.y,s[2]=zs.z,s[6]=ec.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],v=n[7],y=n[11],b=n[15],S=s[0],T=s[4],C=s[8],M=s[12],w=s[1],A=s[5],I=s[9],N=s[13],F=s[2],z=s[6],D=s[10],Q=s[14],B=s[3],re=s[7],le=s[11],be=s[15];return r[0]=o*S+a*w+c*F+l*B,r[4]=o*T+a*A+c*z+l*re,r[8]=o*C+a*I+c*D+l*le,r[12]=o*M+a*N+c*Q+l*be,r[1]=h*S+u*w+d*F+f*B,r[5]=h*T+u*A+d*z+f*re,r[9]=h*C+u*I+d*D+f*le,r[13]=h*M+u*N+d*Q+f*be,r[2]=g*S+x*w+m*F+p*B,r[6]=g*T+x*A+m*z+p*re,r[10]=g*C+x*I+m*D+p*le,r[14]=g*M+x*N+m*Q+p*be,r[3]=_*S+v*w+y*F+b*B,r[7]=_*T+v*A+y*z+b*re,r[11]=_*C+v*I+y*D+b*le,r[15]=_*M+v*N+y*Q+b*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,v=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,y=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,b=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,S=t*_+n*v+s*y+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=_*T,e[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*T,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*T,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*T,e[4]=v*T,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*T,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*T,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*T,e[8]=y*T,e[9]=(g*u*r-h*x*r-g*n*f+t*x*f+h*n*p-t*u*p)*T,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*T,e[12]=b*T,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*T,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,_=c*l,v=c*h,y=c*u,b=n.x,S=n.y,T=n.z;return s[0]=(1-(x+p))*b,s[1]=(f+y)*b,s[2]=(g-v)*b,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+p))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+v)*T,s[9]=(m-_)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ao.set(s[0],s[1],s[2]).length(),o=Ao.set(s[4],s[5],s[6]).length(),a=Ao.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ci.copy(this);let l=1/r,h=1/o,u=1/a;return Ci.elements[0]*=l,Ci.elements[1]*=l,Ci.elements[2]*=l,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,t.setFromRotationMatrix(Ci),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ii,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Ii)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ya)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ii,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Ii)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ya)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ao=new O,Ci=new xt,ag=new O(0,0,0),lg=new O(1,1,1),zs=new O,ec=new O,ni=new O,f0=new xt,d0=new ms,Li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return f0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(f0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return d0.setFromEuler(this),this.setFromQuaternion(d0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var Wo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cg=0,p0=new O,Eo=new ms,as=new xt,tc=new O,Fa=new O,hg=new O,ug=new ms,m0=new O(1,0,0),g0=new O(0,1,0),x0=new O(0,0,1),y0={type:"added"},fg={type:"removed"},Co={type:"childadded",child:null},zu={type:"childremoved",child:null},dn=class i extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Li,n=new ms,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new at}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.premultiply(Eo),this}rotateX(e){return this.rotateOnAxis(m0,e)}rotateY(e){return this.rotateOnAxis(g0,e)}rotateZ(e){return this.rotateOnAxis(x0,e)}translateOnAxis(e,t){return p0.copy(e).applyQuaternion(this.quaternion),this.position.add(p0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(m0,e)}translateY(e){return this.translateOnAxis(g0,e)}translateZ(e){return this.translateOnAxis(x0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tc.copy(e):tc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Fa,tc,this.up):as.lookAt(tc,Fa,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Eo.setFromRotationMatrix(as),this.quaternion.premultiply(Eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(y0),Co.child=e,this.dispatchEvent(Co),Co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fg),zu.child=e,this.dispatchEvent(zu),zu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(y0),Co.child=e,this.dispatchEvent(Co),Co.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,e,hg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};dn.DEFAULT_UP=new O(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new O,ls=new O,Vu=new O,cs=new O,Ro=new O,Io=new O,_0=new O,Hu=new O,Gu=new O,Wu=new O,Xu=new yt,qu=new yt,Yu=new yt,hs=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ri.subVectors(e,t),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ri.subVectors(s,t),ls.subVectors(n,t),Vu.subVectors(e,t);let o=Ri.dot(Ri),a=Ri.dot(ls),c=Ri.dot(Vu),l=ls.dot(ls),h=ls.dot(Vu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,cs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,cs.x),c.addScaledVector(o,cs.y),c.addScaledVector(a,cs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Xu.setScalar(0),qu.setScalar(0),Yu.setScalar(0),Xu.fromBufferAttribute(e,t),qu.fromBufferAttribute(e,n),Yu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xu,r.x),o.addScaledVector(qu,r.y),o.addScaledVector(Yu,r.z),o}static isFrontFacing(e,t,n,s){return Ri.subVectors(n,t),ls.subVectors(e,t),Ri.cross(ls).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Ri.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ro.subVectors(s,n),Io.subVectors(r,n),Hu.subVectors(e,n);let c=Ro.dot(Hu),l=Io.dot(Hu);if(c<=0&&l<=0)return t.copy(n);Gu.subVectors(e,s);let h=Ro.dot(Gu),u=Io.dot(Gu);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ro,o);Wu.subVectors(e,r);let f=Ro.dot(Wu),g=Io.dot(Wu);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Io,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return _0.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(_0,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Ro,o).addScaledVector(Io,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},nc={h:0,s:0,l:0};function Zu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=ng(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zu(o,r,e+1/3),this.g=Zu(o,r,e),this.b=Zu(o,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=wp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=Oo(e.r),this.g=Oo(e.g),this.b=Oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return vt.workingToColorSpace(En.copy(this),e),Math.round(gt(En.r*255,0,255))*65536+Math.round(gt(En.g*255,0,255))*256+Math.round(gt(En.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(En.copy(this),t);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Wt){vt.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vs),this.setHSL(Vs.h+e,Vs.s+t,Vs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vs),e.getHSL(nc);let n=Iu(Vs.h,nc.h,t),s=Iu(Vs.s,nc.s,t),r=Iu(Vs.l,nc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Oe;Oe.NAMES=wp;var dg=0,Di=class extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=Cr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=bc,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cr&&(n.blending=this.blending),this.side!==ds&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vc&&(n.blendSrc=this.blendSrc),this.blendDst!==bc&&(n.blendDst=this.blendDst),this.blendEquation!==Xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bt=class extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=new O,ic=new it,pg=0,nn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wc,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wc&&(e.usage=this.usage),e}};var Ja=class extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $a=class extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},mg=0,gi=new xt,ju=new dn,Po=new O,ii=new Wn,Ba=new Wn,fn=new O,Mt=class i extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rf(e)?$a:Ja)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,n){return gi.makeTranslation(e,t,n),this.applyMatrix4(gi),this}scale(e,t,n){return gi.makeScale(e,t,n),this.applyMatrix4(gi),this}lookAt(e){return ju.lookAt(e),ju.updateMatrix(),this.applyMatrix4(ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Po).negate(),this.translate(Po.x,Po.y,Po.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ba.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(ii.min,Ba.min),ii.expandByPoint(fn),fn.addVectors(ii.max,Ba.max),ii.expandByPoint(fn)):(ii.expandByPoint(Ba.min),ii.expandByPoint(Ba.max))}ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)fn.fromBufferAttribute(a,l),c&&(Po.fromBufferAttribute(e,l),fn.add(Po)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new O,c[C]=new O;let l=new O,h=new O,u=new O,d=new it,f=new it,g=new it,x=new O,m=new O;function p(C,M,w){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,w),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),a[C].add(x),a[M].add(x),a[w].add(x),c[C].add(m),c[M].add(m),c[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,M=_.length;C<M;++C){let w=_[C],A=w.start,I=w.count;for(let N=A,F=A+I;N<F;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new O,y=new O,b=new O,S=new O;function T(C){b.fromBufferAttribute(s,C),S.copy(b);let M=a[C];v.copy(M),v.sub(b.multiplyScalar(b.dot(M))).normalize(),y.crossVectors(S,M);let A=y.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,A)}for(let C=0,M=_.length;C<M;++C){let w=_[C],A=w.start,I=w.count;for(let N=A,F=A+I;N<F;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new nn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},v0=new xt,Tr=new Go,sc=new Pi,b0=new O,rc=new O,oc=new O,ac=new O,Ju=new O,lc=new O,M0=new O,cc=new O,_t=class extends dn{constructor(e=new Mt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){lc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ju.fromBufferAttribute(u,e),o?lc.addScaledVector(Ju,h):lc.addScaledVector(Ju.sub(t),h))}t.add(lc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(r),Tr.copy(e.ray).recast(e.near),!(sc.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(sc,b0)===null||Tr.origin.distanceToSquared(b0)>(e.far-e.near)**2))&&(v0.copy(r).invert(),Tr.copy(e.ray).applyMatrix4(v0),!(n.boundingBox!==null&&Tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Tr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,b=v;y<b;y+=3){let S=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);s=hc(this,p,e,n,l,h,u,S,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=hc(this,o,e,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,b=v;y<b;y+=3){let S=y,T=y+1,C=y+2;s=hc(this,p,e,n,l,h,u,S,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=m,v=m+1,y=m+2;s=hc(this,o,e,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function gg(i,e,t,n,s,r,o,a){let c;if(e.side===Mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ds,a),c===null)return null;cc.copy(a),cc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(cc);return l<t.near||l>t.far?null:{distance:l,point:cc.clone(),object:i}}function hc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,rc),i.getVertexPosition(c,oc),i.getVertexPosition(l,ac);let h=gg(i,e,t,n,rc,oc,ac,M0);if(h){let u=new O;hs.getBarycoord(M0,rc,oc,ac,u),s&&(h.uv=hs.getInterpolatedAttribute(s,a,c,l,u,new it)),r&&(h.uv1=hs.getInterpolatedAttribute(r,a,c,l,u,new it)),o&&(h.normal=hs.getInterpolatedAttribute(o,a,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};hs.getNormal(rc,oc,ac,d.normal),h.face=d,h.barycoord=u}return h}var qs=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function g(x,m,p,_,v,y,b,S,T,C,M){let w=y/T,A=b/C,I=y/2,N=b/2,F=S/2,z=T+1,D=C+1,Q=0,B=0,re=new O;for(let le=0;le<D;le++){let be=le*A-N;for(let Me=0;Me<z;Me++){let Ne=Me*w-I;re[x]=Ne*_,re[m]=be*v,re[p]=F,l.push(re.x,re.y,re.z),re[x]=0,re[m]=0,re[p]=S>0?1:-1,h.push(re.x,re.y,re.z),u.push(Me/T),u.push(1-le/C),Q+=1}}for(let le=0;le<C;le++)for(let be=0;be<T;be++){let Me=d+be+z*le,Ne=d+be+z*(le+1),Z=d+(be+1)+z*(le+1),$=d+(be+1)+z*le;c.push(Me,Ne,$),c.push(Ne,Z,$),B+=6}a.addGroup(f,B,M),f+=B,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=Br(i[t]);for(let s in n)e[s]=n[s]}return e}function xg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function If(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Fh={clone:Br,merge:Cn},yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yg,this.fragmentShader=_g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=xg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ka=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hs=new O,S0=new it,w0=new it,an=class extends Ka{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tc*2*Math.atan(Math.tan(Ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z)}getViewSize(e,t){return this.getViewBounds(e,S0,w0),t.subVectors(w0,S0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ru*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lo=-90,Do=1,Rc=class extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Lo,Do,e,t);s.layers=this.layers,this.add(s);let r=new an(Lo,Do,e,t);r.layers=this.layers,this.add(r);let o=new an(Lo,Do,e,t);o.layers=this.layers,this.add(o);let a=new an(Lo,Do,e,t);a.layers=this.layers,this.add(a);let c=new an(Lo,Do,e,t);c.layers=this.layers,this.add(c);let l=new an(Lo,Do,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qa=class extends kn{constructor(e=[],t=kr,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ic=class extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qs(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:_s});r.uniforms.tEquirect.value=t;let o=new _t(s,r),a=t.minFilter;return t.minFilter===yi&&(t.minFilter=vn),new Rc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},us=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vg={type:"move"},Xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new us,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new us,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new us,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new us;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var el=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gs=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wc,this.updateRanges=[],this.version=0,this.uuid=Ws()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ws()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ws()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nn=new O,tl=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array),r=It(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},qo=class extends Di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uo,Oa=new O,No=new O,ko=new O,Fo=new it,za=new it,Tp=new xt,uc=new O,Va=new O,fc=new O,T0=new it,$u=new it,A0=new it,nl=class extends dn{constructor(e=new qo){if(super(),this.isSprite=!0,this.type="Sprite",Uo===void 0){Uo=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pc(t,5);Uo.setIndex([0,1,2,0,2,3]),Uo.setAttribute("position",new tl(n,3,0,!1)),Uo.setAttribute("uv",new tl(n,2,3,!1))}this.geometry=Uo,this.material=e,this.center=new it(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),No.setFromMatrixScale(this.matrixWorld),Tp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ko.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&No.multiplyScalar(-ko.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;dc(uc.set(-.5,-.5,0),ko,o,No,s,r),dc(Va.set(.5,-.5,0),ko,o,No,s,r),dc(fc.set(.5,.5,0),ko,o,No,s,r),T0.set(0,0),$u.set(1,0),A0.set(1,1);let a=e.ray.intersectTriangle(uc,Va,fc,!1,Oa);if(a===null&&(dc(Va.set(-.5,.5,0),ko,o,No,s,r),$u.set(0,1),a=e.ray.intersectTriangle(uc,fc,Va,!1,Oa),a===null))return;let c=e.ray.origin.distanceTo(Oa);c<e.near||c>e.far||t.push({distance:c,point:Oa.clone(),uv:hs.getInterpolation(Oa,uc,Va,fc,T0,$u,A0,new it),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function dc(i,e,t,n,s,r){Fo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(za.x=r*Fo.x-s*Fo.y,za.y=s*Fo.x+r*Fo.y):za.copy(Fo),i.copy(e),i.x+=za.x,i.y+=za.y,i.applyMatrix4(Tp)}var qi=class extends kn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Gn,h=Gn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var il=class extends nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bo=new xt,E0=new xt,pc=[],C0=new Wn,bg=new xt,Ha=new _t,Ga=new Pi,sl=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bo),C0.copy(e.boundingBox).applyMatrix4(Bo),this.boundingBox.union(C0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bo),Ga.copy(e.boundingSphere).applyMatrix4(Bo),this.boundingSphere.union(Ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(n),e.ray.intersectsSphere(Ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bo),E0.multiplyMatrices(n,Bo),Ha.matrixWorld=E0,Ha.raycast(e,pc);for(let o=0,a=pc.length;o<a;o++){let c=pc[o];c.instanceId=r,c.object=this,t.push(c)}pc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qi(new Float32Array(s*this.count),s,this.count,Qo,ki));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ku=new O,Mg=new O,Sg=new at,Hn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ku.subVectors(n,t).cross(Mg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ku),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sg.getNormalMatrix(e),s=this.coplanarPoint(Ku).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ar=new Pi,wg=new it(.5,.5),mc=new O,Yo=class{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ii,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],v=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,f-h,p-g,b-_).normalize(),s[1].setComponents(l+o,f+h,p+g,b+_).normalize(),s[2].setComponents(l+a,f+u,p+x,b+v).normalize(),s[3].setComponents(l-a,f-u,p-x,b-v).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,f-d,p-m,b-y).normalize();else if(s[4].setComponents(l-c,f-d,p-m,b-y).normalize(),t===Ii)s[5].setComponents(l+c,f+d,p+m,b+y).normalize();else if(t===Ya)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(e){Ar.center.set(0,0,0);let t=wg.distanceTo(e.center);return Ar.radius=.7071067811865476+t,Ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(mc.x=s.normal.x>0?e.max.x:e.min.x,mc.y=s.normal.y>0?e.max.y:e.min.y,mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pr=class extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},R0=new xt,of=new Go,gc=new Pi,xc=new O,Ys=class extends dn{constructor(e=new Mt,t=new Pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;R0.copy(s).invert(),of.copy(e.ray).applyMatrix4(R0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);xc.fromBufferAttribute(u,m),I0(xc,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)xc.fromBufferAttribute(u,g),I0(xc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function I0(i,e,t,n,s,r,o){let a=of.distanceSqToPoint(i);if(a<t){let c=new O;of.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var bn=class extends kn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},rl=class extends kn{constructor(e,t,n=$s,s,r,o,a=Gn,c=Gn,l,h=zo,u=1){if(h!==zo&&h!==Ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ol=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Lr=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new O,h=new it;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},al=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function _(){let y=new O,b=new O,S=0,T=(t-e)/n;for(let C=0;C<=r;C++){let M=[],w=C/r,A=w*(t-e)+e;for(let I=0;I<=s;I++){let N=I/s,F=N*c+a,z=Math.sin(F),D=Math.cos(F);b.x=A*z,b.y=-w*n+m,b.z=A*D,u.push(b.x,b.y,b.z),y.set(z,T,D).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-w),M.push(g++)}x.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let w=x[M][C],A=x[M+1][C],I=x[M+1][C+1],N=x[M][C+1];(e>0||M!==0)&&(h.push(w,A,N),S+=3),(t>0||M!==r-1)&&(h.push(A,I,N),S+=3)}l.addGroup(p,S,0),p+=S}function v(y){let b=g,S=new it,T=new O,C=0,M=y===!0?e:t,w=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;let A=g;for(let I=0;I<=s;I++){let F=I/s*c+a,z=Math.cos(F),D=Math.sin(F);T.x=M*D,T.y=m*w,T.z=M*z,u.push(T.x,T.y,T.z),d.push(0,w,0),S.x=z*.5+.5,S.y=D*.5*w+.5,f.push(S.x,S.y),g++}for(let I=0;I<s;I++){let N=b+I,F=A+I;y===!0?h.push(F,F+1,N):h.push(F+1,F,N),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Lc=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new O,y=new O,b=new O;for(let S=0;S<t.length;S+=3)f(t[S+0],v),f(t[S+1],y),f(t[S+2],b),c(v,y,b,_)}function c(_,v,y,b){let S=b+1,T=[];for(let C=0;C<=S;C++){T[C]=[];let M=_.clone().lerp(y,C/S),w=v.clone().lerp(y,C/S),A=S-C;for(let I=0;I<=A;I++)I===0&&C===S?T[C][I]=M:T[C][I]=M.clone().lerp(w,I/A)}for(let C=0;C<S;C++)for(let M=0;M<2*(S-C)-1;M++){let w=Math.floor(M/2);M%2===0?(d(T[C][w+1]),d(T[C+1][w]),d(T[C][w])):(d(T[C][w+1]),d(T[C+1][w+1]),d(T[C+1][w]))}}function l(_){let v=new O;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new O;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(y,1-b)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],b=o[_+4],S=Math.max(v,y,b),T=Math.min(v,y,b);S>.9&&T<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let _=new O,v=new O,y=new O,b=new O,S=new it,T=new it,C=new it;for(let M=0,w=0;M<r.length;M+=9,w+=6){_.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),S.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),b.copy(_).add(v).add(y).divideScalar(3);let A=m(b);x(S,w+0,_,A),x(T,w+2,v,A),x(C,w+4,y,A)}}function x(_,v,y,b){b<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Zs=class i extends Lc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var sn=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let v=0;v<l;v++){let y=v*u-r;g.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),b=_+1+l*(p+1),S=_+1+l*p;f.push(v,y,S),f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Dr=class i extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new O,g=new it;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let _=p+m,v=_,y=_+n+1,b=_+n+2,S=_+1;a.push(v,y,S),a.push(y,b,S)}}this.setIndex(a),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ur=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,d=new O,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],v=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let S=b/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(S+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let v=h[p][_+1],y=h[p][_],b=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&f.push(v,y,S),(p!==n-1||c<Math.PI)&&f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ll=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new O,u=new O,d=new O;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var cl=class extends Di{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Oe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Xn=class extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tf,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Dc=class extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uc=class extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Tg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Nr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nc=class extends Nr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tf,endingEnd:tf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nf:r=e,a=2*t-n;break;case sf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nf:o=e,c=2*n-t;break;case sf:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+_*o[l+b]+v*o[c+b]+y*o[u+b];return r}},kc=class extends Nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Fc=class extends Nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},si=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yc(t,this.TimeBufferType),this.values=yc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yc(e.times,Array),values:yc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xa:t=this.InterpolantFactoryMethodDiscrete;break;case Sc:t=this.InterpolantFactoryMethodLinear;break;case _c:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return _c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Tg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_c,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Sc;var js=class extends si{constructor(e,t,n){super(e,t,n)}};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Xa;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends si{constructor(e,t,n,s){super(e,t,n,s)}};Bc.prototype.ValueTypeName="color";var Oc=class extends si{constructor(e,t,n,s){super(e,t,n,s)}};Oc.prototype.ValueTypeName="number";var zc=class extends Nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)ms.slerpFlat(r,0,o,l-a,o,l,c);return r}},hl=class extends si{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}};hl.prototype.ValueTypeName="quaternion";hl.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends si{constructor(e,t,n){super(e,t,n)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Xa;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends si{constructor(e,t,n,s){super(e,t,n,s)}};Vc.prototype.ValueTypeName="vector";var Hc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ap=new Hc,Gc=class{constructor(e){this.manager=e!==void 0?e:Ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zo=class extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xs=class extends Zo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Qu=new xt,P0=new O,L0=new O,Wc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yo,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;P0.setFromMatrixPosition(e.matrixWorld),t.position.copy(P0),L0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(L0),t.updateMatrixWorld(),Qu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var D0=new xt,Wa=new O,ef=new O,af=class extends Wc{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Wa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Wa),ef.copy(n.position),ef.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ef),n.updateMatrixWorld(),s.makeTranslation(-Wa.x,-Wa.y,-Wa.z),D0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(D0,n.coordinateSystem,n.reversedDepth)}},jo=class extends Zo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new af}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ys=class extends Ka{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lf=class extends Wc{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ui=class extends Zo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new lf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xc=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Pf="\\[\\]\\.:\\/",Ag=new RegExp("["+Pf+"]","g"),Lf="[^"+Pf+"]",Eg="[^"+Pf.replace("\\.","")+"]",Cg=/((?:WC+[\/:])*)/.source.replace("WC",Lf),Rg=/(WCOD+)?/.source.replace("WCOD",Eg),Ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lf),Pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lf),Lg=new RegExp("^"+Cg+Rg+Ig+Pg+"$"),Dg=["material","materials","bones","map"],cf=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ag,"")}static parseTrackName(e){let t=Lg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=cf;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b3=new Float32Array(1);var U0=new xt,ul=class{constructor(e,t,n=0,s=1/0){this.ray=new Go(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return U0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(U0),this}intersectObject(e,t=!0,n=[]){return hf(e,this,n,t),n.sort(N0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)hf(e[s],this,n,t);return n.sort(N0),n}};function N0(i,e){return i.distance-e.distance}function hf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)hf(r[o],e,t,!0)}}function Df(i,e,t,n){let s=Ug(n);switch(t){case Mf:return i*e;case Qo:return i*e/s.components*s.byteLength;case oh:return i*e/s.components*s.byteLength;case wf:return i*e*2/s.components*s.byteLength;case ah:return i*e*2/s.components*s.byteLength;case Sf:return i*e*3/s.components*s.byteLength;case _i:return i*e*4/s.components*s.byteLength;case lh:return i*e*4/s.components*s.byteLength;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xl:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hh:case fh:return Math.max(i,16)*Math.max(e,8)/4;case ch:case uh:return Math.max(i,8)*Math.max(e,8)/2;case dh:case ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _h:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Th:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ch:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ih:case Ph:case Lh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dh:case Uh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nh:case kh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ug(i){switch(i){case Ni:case yf:return{byteLength:1,components:1};case Jo:case _f:case Ks:return{byteLength:2,components:1};case sh:case rh:return{byteLength:2,components:4};case $s:case ih:case ki:return{byteLength:4,components:1};case vf:case bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Jp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kg(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bg=`#ifdef USE_ALPHAHASH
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
#endif`,Og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gg=`#ifdef USE_AOMAP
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
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xg=`#ifdef USE_BATCHING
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
#endif`,qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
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
#endif`,$g=`#ifdef USE_BUMPMAP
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
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,r2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,o2=`#define PI 3.141592653589793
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
} // validated`,a2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l2=`vec3 transformedNormal = objectNormal;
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
#endif`,c2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d2="gl_FragColor = linearToOutputTexel( gl_FragColor );",p2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m2=`#ifdef USE_ENVMAP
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
#endif`,g2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,x2=`#ifdef USE_ENVMAP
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
#endif`,y2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_2=`#ifdef USE_ENVMAP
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
#endif`,v2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w2=`#ifdef USE_GRADIENTMAP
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
}`,T2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C2=`uniform bool receiveShadow;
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
#endif`,R2=`#ifdef USE_ENVMAP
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
#endif`,I2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U2=`PhysicalMaterial material;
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
#endif`,N2=`struct PhysicalMaterial {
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
}`,k2=`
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
#endif`,F2=`#if defined( RE_IndirectDiffuse )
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
#endif`,B2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q2=`#if defined( USE_POINTS_UV )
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
#endif`,Y2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K2=`#ifdef USE_MORPHTARGETS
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
#endif`,Q2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bx=`float getShadowMask() {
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
}`,Mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fx=`uniform sampler2D t2D;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`#include <common>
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
}`,Gx=`#if DEPTH_PACKING == 3200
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
}`,Wx=`#define DISTANCE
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
}`,Xx=`#define DISTANCE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`uniform float scale;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,$x=`uniform vec3 diffuse;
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
}`,Kx=`#define LAMBERT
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
}`,Qx=`#define LAMBERT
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
}`,ey=`#define MATCAP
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
}`,ty=`#define MATCAP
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
}`,ny=`#define NORMAL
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
}`,iy=`#define NORMAL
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
}`,sy=`#define PHONG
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
}`,ry=`#define PHONG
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
}`,oy=`#define STANDARD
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
}`,ay=`#define STANDARD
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
}`,ly=`#define TOON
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
}`,cy=`#define TOON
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
}`,hy=`uniform float size;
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
}`,uy=`uniform vec3 diffuse;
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
}`,fy=`#include <common>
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
}`,dy=`uniform vec3 color;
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
}`,py=`uniform float rotation;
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
}`,my=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Fg,alphahash_pars_fragment:Bg,alphamap_fragment:Og,alphamap_pars_fragment:zg,alphatest_fragment:Vg,alphatest_pars_fragment:Hg,aomap_fragment:Gg,aomap_pars_fragment:Wg,batching_pars_vertex:Xg,batching_vertex:qg,begin_vertex:Yg,beginnormal_vertex:Zg,bsdfs:jg,iridescence_fragment:Jg,bumpmap_pars_fragment:$g,clipping_planes_fragment:Kg,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:e2,clipping_planes_vertex:t2,color_fragment:n2,color_pars_fragment:i2,color_pars_vertex:s2,color_vertex:r2,common:o2,cube_uv_reflection_fragment:a2,defaultnormal_vertex:l2,displacementmap_pars_vertex:c2,displacementmap_vertex:h2,emissivemap_fragment:u2,emissivemap_pars_fragment:f2,colorspace_fragment:d2,colorspace_pars_fragment:p2,envmap_fragment:m2,envmap_common_pars_fragment:g2,envmap_pars_fragment:x2,envmap_pars_vertex:y2,envmap_physical_pars_fragment:R2,envmap_vertex:_2,fog_vertex:v2,fog_pars_vertex:b2,fog_fragment:M2,fog_pars_fragment:S2,gradientmap_pars_fragment:w2,lightmap_pars_fragment:T2,lights_lambert_fragment:A2,lights_lambert_pars_fragment:E2,lights_pars_begin:C2,lights_toon_fragment:I2,lights_toon_pars_fragment:P2,lights_phong_fragment:L2,lights_phong_pars_fragment:D2,lights_physical_fragment:U2,lights_physical_pars_fragment:N2,lights_fragment_begin:k2,lights_fragment_maps:F2,lights_fragment_end:B2,logdepthbuf_fragment:O2,logdepthbuf_pars_fragment:z2,logdepthbuf_pars_vertex:V2,logdepthbuf_vertex:H2,map_fragment:G2,map_pars_fragment:W2,map_particle_fragment:X2,map_particle_pars_fragment:q2,metalnessmap_fragment:Y2,metalnessmap_pars_fragment:Z2,morphinstance_vertex:j2,morphcolor_vertex:J2,morphnormal_vertex:$2,morphtarget_pars_vertex:K2,morphtarget_vertex:Q2,normal_fragment_begin:ex,normal_fragment_maps:tx,normal_pars_fragment:nx,normal_pars_vertex:ix,normal_vertex:sx,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:ax,clearcoat_pars_fragment:lx,iridescence_pars_fragment:cx,opaque_fragment:hx,packing:ux,premultiplied_alpha_fragment:fx,project_vertex:dx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:xx,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:_x,shadowmap_vertex:vx,shadowmask_pars_fragment:bx,skinbase_vertex:Mx,skinning_pars_vertex:Sx,skinning_vertex:wx,skinnormal_vertex:Tx,specularmap_fragment:Ax,specularmap_pars_fragment:Ex,tonemapping_fragment:Cx,tonemapping_pars_fragment:Rx,transmission_fragment:Ix,transmission_pars_fragment:Px,uv_pars_fragment:Lx,uv_pars_vertex:Dx,uv_vertex:Ux,worldpos_vertex:Nx,background_vert:kx,background_frag:Fx,backgroundCube_vert:Bx,backgroundCube_frag:Ox,cube_vert:zx,cube_frag:Vx,depth_vert:Hx,depth_frag:Gx,distanceRGBA_vert:Wx,distanceRGBA_frag:Xx,equirect_vert:qx,equirect_frag:Yx,linedashed_vert:Zx,linedashed_frag:jx,meshbasic_vert:Jx,meshbasic_frag:$x,meshlambert_vert:Kx,meshlambert_frag:Qx,meshmatcap_vert:ey,meshmatcap_frag:ty,meshnormal_vert:ny,meshnormal_frag:iy,meshphong_vert:sy,meshphong_frag:ry,meshphysical_vert:oy,meshphysical_frag:ay,meshtoon_vert:ly,meshtoon_frag:cy,points_vert:hy,points_frag:uy,shadow_vert:fy,shadow_frag:dy,sprite_vert:py,sprite_frag:my},Pe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Zi={basic:{uniforms:Cn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Cn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Cn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Cn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Cn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Cn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Cn([Pe.points,Pe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Cn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Cn([Pe.common,Pe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Cn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Cn([Pe.sprite,Pe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Cn([Pe.common,Pe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Cn([Pe.lights,Pe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Zi.physical={uniforms:Cn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Bh={r:0,b:0,g:0},Or=new Li,gy=new xt;function xy(i,e,t,n,s,r,o){let a=new Oe(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,b=g(v);b===null?p(a,c):b&&b.isColor&&(p(b,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let b=g(y);b&&(b.isCubeTexture||b.mapping===dl)?(h===void 0&&(h=new _t(new qs(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Br(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Or.copy(y.backgroundRotation),Or.x*=-1,Or.y*=-1,Or.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gy.makeRotationFromEuler(Or)),h.material.toneMapped=vt.getTransfer(b.colorSpace)!==At,(u!==b||d!==b.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new _t(new sn(2,2),new pn({name:"BackgroundMaterial",uniforms:Br(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=vt.getTransfer(b.colorSpace)!==At,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Bh,If(i)),n.buffers.color.setClear(Bh.r,Bh.g,Bh.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:_}}function yy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,A,I,N,F){let z=!1,D=u(N,I,A);r!==D&&(r=D,l(r.object)),z=f(w,N,I,F),z&&g(w,N,I,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(w,A,I,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,A,I){let N=I.wireframe===!0,F=n[w.id];F===void 0&&(F={},n[w.id]=F);let z=F[A.id];z===void 0&&(z={},F[A.id]=z);let D=z[N];return D===void 0&&(D=d(c()),z[N]=D),D}function d(w){let A=[],I=[],N=[];for(let F=0;F<t;F++)A[F]=0,I[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:N,object:w,attributes:{},index:null}}function f(w,A,I,N){let F=r.attributes,z=A.attributes,D=0,Q=I.getAttributes();for(let B in Q)if(Q[B].location>=0){let le=F[B],be=z[B];if(be===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(be=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(be=w.instanceColor)),le===void 0||le.attribute!==be||be&&le.data!==be.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function g(w,A,I,N){let F={},z=A.attributes,D=0,Q=I.getAttributes();for(let B in Q)if(Q[B].location>=0){let le=z[B];le===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(le=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(le=w.instanceColor));let be={};be.attribute=le,le&&le.data&&(be.data=le.data),F[B]=be,D++}r.attributes=F,r.attributesNum=D,r.index=N}function x(){let w=r.newAttributes;for(let A=0,I=w.length;A<I;A++)w[A]=0}function m(w){p(w,0)}function p(w,A){let I=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;I[w]=1,N[w]===0&&(i.enableVertexAttribArray(w),N[w]=1),F[w]!==A&&(i.vertexAttribDivisor(w,A),F[w]=A)}function _(){let w=r.newAttributes,A=r.enabledAttributes;for(let I=0,N=A.length;I<N;I++)A[I]!==w[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function v(w,A,I,N,F,z,D){D===!0?i.vertexAttribIPointer(w,A,I,F,z):i.vertexAttribPointer(w,A,I,N,F,z)}function y(w,A,I,N){x();let F=N.attributes,z=I.getAttributes(),D=A.defaultAttributeValues;for(let Q in z){let B=z[Q];if(B.location>=0){let re=F[Q];if(re===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(re=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(re=w.instanceColor)),re!==void 0){let le=re.normalized,be=re.itemSize,Me=e.get(re);if(Me===void 0)continue;let Ne=Me.buffer,Z=Me.type,$=Me.bytesPerElement,k=Z===i.INT||Z===i.UNSIGNED_INT||re.gpuType===ih;if(re.isInterleavedBufferAttribute){let X=re.data,fe=X.stride,ye=re.offset;if(X.isInstancedInterleavedBuffer){for(let he=0;he<B.locationSize;he++)p(B.location+he,X.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let he=0;he<B.locationSize;he++)m(B.location+he);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let he=0;he<B.locationSize;he++)v(B.location+he,be/B.locationSize,Z,le,fe*$,(ye+be/B.locationSize*he)*$,k)}else{if(re.isInstancedBufferAttribute){for(let X=0;X<B.locationSize;X++)p(B.location+X,re.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let X=0;X<B.locationSize;X++)m(B.location+X);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let X=0;X<B.locationSize;X++)v(B.location+X,be/B.locationSize,Z,le,be*$,be/B.locationSize*X*$,k)}}else if(D!==void 0){let le=D[Q];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(B.location,le);break;case 3:i.vertexAttrib3fv(B.location,le);break;case 4:i.vertexAttrib4fv(B.location,le);break;default:i.vertexAttrib1fv(B.location,le)}}}}_()}function b(){C();for(let w in n){let A=n[w];for(let I in A){let N=A[I];for(let F in N)h(N[F].object),delete N[F];delete A[I]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let A=n[w.id];for(let I in A){let N=A[I];for(let F in N)h(N[F].object),delete N[F];delete A[I]}delete n[w.id]}function T(w){for(let A in n){let I=n[A];if(I[w.id]===void 0)continue;let N=I[w.id];for(let F in N)h(N[F].object),delete N[F];delete I[w.id]}}function C(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function _y(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function vy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==_i&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===Ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ni&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ki&&!C)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:b,maxSamples:S}}function by(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Hn,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,v=_*4,y=p.clippingState||null;c.value=y,y=h(g,d,v,f);for(let b=0;b!==v;++b)y[b]=t[b];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function My(i){let e=new WeakMap;function t(o,a){return a===eh?o.mapping=kr:a===th&&(o.mapping=Fr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===eh||a===th)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ic(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ta=4,Ep=[.125,.215,.35,.446,.526,.582],Hr=20,Uf=new ys,Cp=new Oe,Nf=null,kf=0,Ff=0,Bf=!1,Vr=(1+Math.sqrt(5))/2,ea=1/Vr,Rp=[new O(-Vr,ea,0),new O(Vr,ea,0),new O(-ea,0,Vr),new O(ea,0,Vr),new O(0,Vr,-ea),new O(0,Vr,ea),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Sy=new O,Vh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Sy}=r;Nf=this._renderer.getRenderTarget(),kf=this._renderer.getActiveCubeFace(),Ff=this._renderer.getActiveMipmapLevel(),Bf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nf,kf,Ff),this._renderer.xr.enabled=Bf,e.scissorTest=!1,Oh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===kr||e.mapping===Fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nf=this._renderer.getRenderTarget(),kf=this._renderer.getActiveCubeFace(),Ff=this._renderer.getActiveMipmapLevel(),Bf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Ks,format:_i,colorSpace:Ir,depthBuffer:!1},s=Ip(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ip(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wy(r)),this._blurMaterial=Ty(r,e,t)}return s}_compileMaterial(e){let t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,Uf)}_sceneToCubeUV(e,t,n,s,r){let c=new an(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Cp),u.toneMapping=vs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Bt({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),m=new _t(new qs,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(Cp),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let b=this._cubeSize;Oh(s,y*b,v>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===kr||e.mapping===Fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Oh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Uf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rp[(s-r-1)%Rp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _t(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Hr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Hr;m>Hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hr}`);let p=[],_=0;for(let T=0;T<Hr;++T){let C=T/x,M=Math.exp(-C*C/2);p.push(M),T===0?_+=M:T<m&&(_+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let y=this._sizeLods[s],b=3*y*(s>v-ta?s-v+ta:0),S=4*(this._cubeSize-y);Oh(t,b,S,3*y,2*y),c.setRenderTarget(t),c.render(u,Uf)}};function wy(i){let e=[],t=[],n=[],s=i,r=i-ta+1+Ep.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ta?c=Ep[o-i+ta-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*f),v=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,C=S>2?0:-1,M=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];_.set(M,x*g*S),v.set(d,m*g*S);let w=[S,S,S,S,S,S];y.set(w,p*g*S)}let b=new Mt;b.setAttribute("position",new nn(_,x)),b.setAttribute("uv",new nn(v,m)),b.setAttribute("faceIndex",new nn(y,p)),e.push(b),s>ta&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ip(i,e,t){let n=new xi(i,e,t);return n.texture.mapping=dl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ty(i,e,t){let n=new Float32Array(Hr),s=new O(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zf(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Pp(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zf(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Lp(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Zf(){return`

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
	`}function Ay(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===eh||c===th,h=c===kr||c===Fr;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Vh(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Vh(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ey(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cy(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let v=0,y=_.length;v<y;v+=3){let b=_[v+0],S=_[v+1],T=_[v+2];d.push(b,S,S,T,T,b)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let b=v+0,S=v+1,T=v+2;d.push(b,S,S,T,T,b)}}else return;let m=new(Rf(d)?$a:Ja)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ry(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*x[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Iy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Py(i,e,t){let n=new WeakMap,s=new yt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*b*4*u),T=new ja(S,y,b,u);T.type=ki,T.needsUpdate=!0;let C=v*4;for(let w=0;w<u;w++){let A=m[w],I=p[w],N=_[w],F=y*b*4*w;for(let z=0;z<A.count;z++){let D=z*C;f===!0&&(s.fromBufferAttribute(A,z),S[F+D+0]=s.x,S[F+D+1]=s.y,S[F+D+2]=s.z,S[F+D+3]=0),g===!0&&(s.fromBufferAttribute(I,z),S[F+D+4]=s.x,S[F+D+5]=s.y,S[F+D+6]=s.z,S[F+D+7]=0),x===!0&&(s.fromBufferAttribute(N,z),S[F+D+8]=s.x,S[F+D+9]=s.y,S[F+D+10]=s.z,S[F+D+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new it(y,b)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ly(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var $p=new kn,Dp=new rl(1,1),Kp=new ja,Qp=new Cc,em=new Qa,Up=[],Np=[],kp=new Float32Array(16),Fp=new Float32Array(9),Bp=new Float32Array(4);function sa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Up[s];if(r===void 0&&(r=new Float32Array(s),Up[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hh(i,e){let t=Np[e];t===void 0&&(t=new Int32Array(e),Np[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function Fy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Bp.set(n),i.uniformMatrix2fv(this.addr,!1,Bp),cn(t,n)}}function By(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Fp.set(n),i.uniformMatrix3fv(this.addr,!1,Fp),cn(t,n)}}function Oy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;kp.set(n),i.uniformMatrix4fv(this.addr,!1,kp),cn(t,n)}}function zy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function Wy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function Zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dp.compareFunction=Af,r=Dp):r=$p,t.setTexture2D(e||r,s)}function jy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qp,s)}function Jy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||em,s)}function $y(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kp,s)}function Ky(i){switch(i){case 5126:return Dy;case 35664:return Uy;case 35665:return Ny;case 35666:return ky;case 35674:return Fy;case 35675:return By;case 35676:return Oy;case 5124:case 35670:return zy;case 35667:case 35671:return Vy;case 35668:case 35672:return Hy;case 35669:case 35673:return Gy;case 5125:return Wy;case 36294:return Xy;case 36295:return qy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return Zy;case 35679:case 36299:case 36307:return jy;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return $y}}function Qy(i,e){i.uniform1fv(this.addr,e)}function e_(i,e){let t=sa(e,this.size,2);i.uniform2fv(this.addr,t)}function t_(i,e){let t=sa(e,this.size,3);i.uniform3fv(this.addr,t)}function n_(i,e){let t=sa(e,this.size,4);i.uniform4fv(this.addr,t)}function i_(i,e){let t=sa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function s_(i,e){let t=sa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function r_(i,e){let t=sa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function o_(i,e){i.uniform1iv(this.addr,e)}function a_(i,e){i.uniform2iv(this.addr,e)}function l_(i,e){i.uniform3iv(this.addr,e)}function c_(i,e){i.uniform4iv(this.addr,e)}function h_(i,e){i.uniform1uiv(this.addr,e)}function u_(i,e){i.uniform2uiv(this.addr,e)}function f_(i,e){i.uniform3uiv(this.addr,e)}function d_(i,e){i.uniform4uiv(this.addr,e)}function p_(i,e,t){let n=this.cache,s=e.length,r=Hh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||$p,r[o])}function m_(i,e,t){let n=this.cache,s=e.length,r=Hh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Qp,r[o])}function g_(i,e,t){let n=this.cache,s=e.length,r=Hh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||em,r[o])}function x_(i,e,t){let n=this.cache,s=e.length,r=Hh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Kp,r[o])}function y_(i){switch(i){case 5126:return Qy;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}var zf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ky(t.type)}},Vf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y_(t.type)}},Hf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Of=/(\w+)(\])?(\[|\.)?/g;function Op(i,e){i.seq.push(e),i.map[e.id]=e}function __(i,e,t){let n=i.name,s=n.length;for(Of.lastIndex=0;;){let r=Of.exec(n),o=Of.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Op(t,l===void 0?new zf(a,i,e):new Vf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Hf(a),Op(t,u)),t=u}}}var na=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);__(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var v_=37297,b_=0;function M_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Vp=new at;function S_(i){vt._getMatrix(Vp,vt.workingColorSpace,i);let e=`mat3( ${Vp.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case qa:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+M_(i.getShaderSource(e),a)}else return r}function w_(i,e){let t=S_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function T_(i,e){let t;switch(e){case sp:t="Linear";break;case rp:t="Reinhard";break;case op:t="Cineon";break;case ap:t="ACESFilmic";break;case cp:t="AgX";break;case hp:t="Neutral";break;case lp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zh=new O;function A_(){vt.getLuminanceCoefficients(zh);let i=zh.x.toFixed(4),e=zh.y.toFixed(4),t=zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function C_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _l(i){return i!==""}function Gp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var I_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gf(i){return i.replace(I_,L_)}var P_=new Map;function L_(i,e){let t=dt[e];if(t===void 0){let n=P_.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gf(t)}var D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xp(i){return i.replace(D_,U_)}function U_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function N_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ff?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===qc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yi&&(e="SHADOWMAP_TYPE_VSM"),e}function k_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case kr:case Fr:e="ENVMAP_TYPE_CUBE";break;case dl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function F_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Fr&&(e="ENVMAP_MODE_REFRACTION"),e}function B_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mf:e="ENVMAP_BLENDING_MULTIPLY";break;case np:e="ENVMAP_BLENDING_MIX";break;case ip:e="ENVMAP_BLENDING_ADD";break}return e}function O_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function z_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=N_(t),l=k_(t),h=F_(t),u=B_(t),d=O_(t),f=E_(t),g=C_(r),x=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_l).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_l).join(`
`),p.length>0&&(p+=`
`)):(m=[qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),p=[qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vs?"#define TONE_MAPPING":"",t.toneMapping!==vs?dt.tonemapping_pars_fragment:"",t.toneMapping!==vs?T_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,w_("linearToOutputTexel",t.outputColorSpace),A_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_l).join(`
`)),o=Gf(o),o=Gp(o,t),o=Wp(o,t),a=Gf(a),a=Gp(a,t),a=Wp(a,t),o=Xp(o),a=Xp(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+m+o,y=_+p+a,b=zp(s,s.VERTEX_SHADER,v),S=zp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,b),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(S)||"",z=I.trim(),D=N.trim(),Q=F.trim(),B=!0,re=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,S);else{let le=Hp(s,b,"vertex"),be=Hp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+le+`
`+be)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(D===""||Q==="")&&(re=!1);re&&(A.diagnostics={runnable:B,programLog:z,vertexShader:{log:D,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(b),s.deleteShader(S),C=new na(s,x),M=R_(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,v_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}var V_=0,Wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xf(e),t.set(e,n)),n}},Xf=class{constructor(e){this.id=V_++,this.code=e,this.usedTimes=0}};function H_(i,e,t,n,s,r,o){let a=new Wo,c=new Wf,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,w,A,I,N){let F=I.fog,z=N.geometry,D=M.isMeshStandardMaterial?I.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||D),B=Q&&Q.mapping===dl?Q.image.height:null,re=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let le=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,be=le!==void 0?le.length:0,Me=0;z.morphAttributes.position!==void 0&&(Me=1),z.morphAttributes.normal!==void 0&&(Me=2),z.morphAttributes.color!==void 0&&(Me=3);let Ne,Z,$,k;if(re){let St=Zi[re];Ne=St.vertexShader,Z=St.fragmentShader}else Ne=M.vertexShader,Z=M.fragmentShader,c.update(M),$=c.getVertexShaderID(M),k=c.getFragmentShaderID(M);let X=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),ye=N.isInstancedMesh===!0,he=N.isBatchedMesh===!0,ke=!!M.map,se=!!M.matcap,P=!!Q,_e=!!M.aoMap,G=!!M.lightMap,W=!!M.bumpMap,te=!!M.normalMap,ve=!!M.displacementMap,ue=!!M.emissiveMap,xe=!!M.metalnessMap,lt=!!M.roughnessMap,ut=M.anisotropy>0,L=M.clearcoat>0,E=M.dispersion>0,J=M.iridescence>0,ce=M.sheen>0,ge=M.transmission>0,ae=ut&&!!M.anisotropyMap,Ve=L&&!!M.clearcoatMap,de=L&&!!M.clearcoatNormalMap,Fe=L&&!!M.clearcoatRoughnessMap,qe=J&&!!M.iridescenceMap,Ae=J&&!!M.iridescenceThicknessMap,Ue=ce&&!!M.sheenColorMap,et=ce&&!!M.sheenRoughnessMap,Ye=!!M.specularMap,Le=!!M.specularColorMap,ft=!!M.specularIntensityMap,V=ge&&!!M.transmissionMap,Ee=ge&&!!M.thicknessMap,Ce=!!M.gradientMap,ze=!!M.alphaMap,Se=M.alphaTest>0,pe=!!M.alphaHash,Ge=!!M.extensions,ct=vs;M.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ct=i.toneMapping);let kt={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:Ne,fragmentShader:Z,defines:M.defines,customVertexShaderID:$,customFragmentShaderID:k,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:he,batchingColor:he&&N._colorsTexture!==null,instancing:ye,instancingColor:ye&&N.instanceColor!==null,instancingMorph:ye&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ir,alphaToCoverage:!!M.alphaToCoverage,map:ke,matcap:se,envMap:P,envMapMode:P&&Q.mapping,envMapCubeUVHeight:B,aoMap:_e,lightMap:G,bumpMap:W,normalMap:te,displacementMap:d&&ve,emissiveMap:ue,normalMapObjectSpace:te&&M.normalMapType===pp,normalMapTangentSpace:te&&M.normalMapType===Tf,metalnessMap:xe,roughnessMap:lt,anisotropy:ut,anisotropyMap:ae,clearcoat:L,clearcoatMap:Ve,clearcoatNormalMap:de,clearcoatRoughnessMap:Fe,dispersion:E,iridescence:J,iridescenceMap:qe,iridescenceThicknessMap:Ae,sheen:ce,sheenColorMap:Ue,sheenRoughnessMap:et,specularMap:Ye,specularColorMap:Le,specularIntensityMap:ft,transmission:ge,transmissionMap:V,thicknessMap:Ee,gradientMap:Ce,opaque:M.transparent===!1&&M.blending===Cr&&M.alphaToCoverage===!1,alphaMap:ze,alphaTest:Se,alphaHash:pe,combine:M.combine,mapUv:ke&&x(M.map.channel),aoMapUv:_e&&x(M.aoMap.channel),lightMapUv:G&&x(M.lightMap.channel),bumpMapUv:W&&x(M.bumpMap.channel),normalMapUv:te&&x(M.normalMap.channel),displacementMapUv:ve&&x(M.displacementMap.channel),emissiveMapUv:ue&&x(M.emissiveMap.channel),metalnessMapUv:xe&&x(M.metalnessMap.channel),roughnessMapUv:lt&&x(M.roughnessMap.channel),anisotropyMapUv:ae&&x(M.anisotropyMap.channel),clearcoatMapUv:Ve&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:et&&x(M.sheenRoughnessMap.channel),specularMapUv:Ye&&x(M.specularMap.channel),specularColorMapUv:Le&&x(M.specularColorMap.channel),specularIntensityMapUv:ft&&x(M.specularIntensityMap.channel),transmissionMapUv:V&&x(M.transmissionMap.channel),thicknessMapUv:Ee&&x(M.thicknessMap.channel),alphaMapUv:ze&&x(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(te||ut),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(ke||ze),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Me,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:ke&&M.map.isVideoTexture===!0&&vt.getTransfer(M.map.colorSpace)===At,decodeVideoTextureEmissive:ue&&M.emissiveMap.isVideoTexture===!0&&vt.getTransfer(M.emissiveMap.colorSpace)===At,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ht,flipSided:M.side===Mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ge&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&M.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)w.push(A),w.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(_(w,M),v(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function v(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let w=g[M.type],A;if(w){let I=Zi[w];A=Fh.clone(I.uniforms)}else A=M.uniforms;return A}function b(M,w){let A;for(let I=0,N=h.length;I<N;I++){let F=h[I];if(F.cacheKey===w){A=F,++A.usedTimes;break}}return A===void 0&&(A=new z_(i,w,M,r),h.push(A)),A}function S(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:C}}function G_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function W_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Yp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||W_),n.length>1&&n.sort(d||Yp),s.length>1&&s.sort(d||Yp)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function X_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Zp,i.set(n,[o])):s>=r.length?(o=new Zp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function q_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Oe};break;case"SpotLight":t={position:new O,direction:new O,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Y_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z_=0;function j_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function J_(i){let e=new q_,t=Y_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new xt,o=new xt;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,_=0,v=0,y=0,b=0,S=0,T=0;l.sort(j_);for(let M=0,w=l.length;M<w;M++){let A=l[M],I=A.color,N=A.intensity,F=A.distance,z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*N,u+=I.g*N,d+=I.b*N;else if(A.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(A.sh.coefficients[D],N);T++}else if(A.isDirectionalLight){let D=e.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Q=A.shadow,B=t.get(A);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=A.shadow.matrix,_++}n.directional[f]=D,f++}else if(A.isSpotLight){let D=e.get(A);D.position.setFromMatrixPosition(A.matrixWorld),D.color.copy(I).multiplyScalar(N),D.distance=F,D.coneCos=Math.cos(A.angle),D.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),D.decay=A.decay,n.spot[x]=D;let Q=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,Q.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[x]=Q.matrix,A.castShadow){let B=t.get(A);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=z,y++}x++}else if(A.isRectAreaLight){let D=e.get(A);D.color.copy(I).multiplyScalar(N),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=D,m++}else if(A.isPointLight){let D=e.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),D.distance=A.distance,D.decay=A.decay,A.castShadow){let Q=A.shadow,B=t.get(A);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,B.shadowCameraNear=Q.camera.near,B.shadowCameraFar=Q.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=A.shadow.matrix,v++}n.point[g]=D,g++}else if(A.isHemisphereLight){let D=e.get(A);D.skyColor.copy(A.color).multiplyScalar(N),D.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[p]=D,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==b||C.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=b,C.numLightProbes=T,n.version=Z_++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function jp(i){let e=new J_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function $_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new jp(i),e.set(s,[a])):r>=o.length?(a=new jp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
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
}`;function ev(i,e,t){let n=new Yo,s=new it,r=new it,o=new yt,a=new Dc({depthPacking:dp}),c=new Uc,l={},h=t.maxTextureSize,u={[ds]:Mn,[Mn]:ds,[Ht]:Ht},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:K_,fragmentShader:Q_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _t(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ff;let p=this.type;this.render=function(S,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),w=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(_s),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=p!==Yi&&this.type===Yi,F=p===Yi&&this.type!==Yi;for(let z=0,D=S.length;z<D;z++){let Q=S[z],B=Q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let re=B.getFrameExtents();if(s.multiply(re),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,B.mapSize.y=r.y)),B.map===null||N===!0||F===!0){let be=this.type!==Yi?{minFilter:Gn,magFilter:Gn}:{};B.map!==null&&B.map.dispose(),B.map=new xi(s.x,s.y,be),B.map.texture.name=Q.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let le=B.getViewportCount();for(let be=0;be<le;be++){let Me=B.getViewport(be);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),I.viewport(o),B.updateMatrices(Q,be),n=B.getFrustum(),y(T,C,B.camera,Q,this.type)}B.isPointLightShadow!==!0&&this.type===Yi&&_(B,C),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,w,A)};function _(S,T){let C=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new xi(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,C,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,C,f,x,null)}function v(S,T,C,M){let w=null,A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)w=A;else if(w=C.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let I=w.uuid,N=T.uuid,F=l[I];F===void 0&&(F={},l[I]=F);let z=F[N];z===void 0&&(z=w.clone(),F[N]=z,T.addEventListener("dispose",b)),w=z}if(w.visible=T.visible,w.wireframe=T.wireframe,M===Yi?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=i.properties.get(w);I.light=C}return w}function y(S,T,C,M,w){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Yi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let N=e.update(S),F=S.material;if(Array.isArray(F)){let z=N.groups;for(let D=0,Q=z.length;D<Q;D++){let B=z[D],re=F[B.materialIndex];if(re&&re.visible){let le=v(S,re,M,w);S.onBeforeShadow(i,S,T,C,N,le,B),i.renderBufferDirect(C,null,N,le,S,B),S.onAfterShadow(i,S,T,C,N,le,B)}}}else if(F.visible){let z=v(S,F,M,w);S.onBeforeShadow(i,S,T,C,N,z,null),i.renderBufferDirect(C,null,N,z,S,null),S.onAfterShadow(i,S,T,C,N,z,null)}}let I=S.children;for(let N=0,F=I.length;N<F;N++)y(I[N],T,C,M,w)}function b(S){S.target.removeEventListener("dispose",b);for(let C in l){let M=l[C],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var tv={[Yc]:Zc,[jc]:Kc,[Jc]:Qc,[Rr]:$c,[Zc]:Yc,[Kc]:jc,[Qc]:Jc,[$c]:Rr};function nv(i,e){function t(){let V=!1,Ee=new yt,Ce=null,ze=new yt(0,0,0,0);return{setMask:function(Se){Ce!==Se&&!V&&(i.colorMask(Se,Se,Se,Se),Ce=Se)},setLocked:function(Se){V=Se},setClear:function(Se,pe,Ge,ct,kt){kt===!0&&(Se*=ct,pe*=ct,Ge*=ct),Ee.set(Se,pe,Ge,ct),ze.equals(Ee)===!1&&(i.clearColor(Se,pe,Ge,ct),ze.copy(Ee))},reset:function(){V=!1,Ce=null,ze.set(-1,0,0,0)}}}function n(){let V=!1,Ee=!1,Ce=null,ze=null,Se=null;return{setReversed:function(pe){if(Ee!==pe){let Ge=e.get("EXT_clip_control");pe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Ee=pe;let ct=Se;Se=null,this.setClear(ct)}},getReversed:function(){return Ee},setTest:function(pe){pe?X(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(pe){Ce!==pe&&!V&&(i.depthMask(pe),Ce=pe)},setFunc:function(pe){if(Ee&&(pe=tv[pe]),ze!==pe){switch(pe){case Yc:i.depthFunc(i.NEVER);break;case Zc:i.depthFunc(i.ALWAYS);break;case jc:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case Jc:i.depthFunc(i.EQUAL);break;case $c:i.depthFunc(i.GEQUAL);break;case Kc:i.depthFunc(i.GREATER);break;case Qc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ze=pe}},setLocked:function(pe){V=pe},setClear:function(pe){Se!==pe&&(Ee&&(pe=1-pe),i.clearDepth(pe),Se=pe)},reset:function(){V=!1,Ce=null,ze=null,Se=null,Ee=!1}}}function s(){let V=!1,Ee=null,Ce=null,ze=null,Se=null,pe=null,Ge=null,ct=null,kt=null;return{setTest:function(St){V||(St?X(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(St){Ee!==St&&!V&&(i.stencilMask(St),Ee=St)},setFunc:function(St,es,Gi){(Ce!==St||ze!==es||Se!==Gi)&&(i.stencilFunc(St,es,Gi),Ce=St,ze=es,Se=Gi)},setOp:function(St,es,Gi){(pe!==St||Ge!==es||ct!==Gi)&&(i.stencilOp(St,es,Gi),pe=St,Ge=es,ct=Gi)},setLocked:function(St){V=St},setClear:function(St){kt!==St&&(i.clearStencil(St),kt=St)},reset:function(){V=!1,Ee=null,Ce=null,ze=null,Se=null,pe=null,Ge=null,ct=null,kt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,b=null,S=null,T=new Oe(0,0,0),C=0,M=!1,w=null,A=null,I=null,N=null,F=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,Q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(B)[1]),D=Q>=1):B.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),D=Q>=2);let re=null,le={},be=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),Ne=new yt().fromArray(be),Z=new yt().fromArray(Me);function $(V,Ee,Ce,ze){let Se=new Uint8Array(4),pe=i.createTexture();i.bindTexture(V,pe),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<Ce;Ge++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,ze,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(Ee+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return pe}let k={};k[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(i.DEPTH_TEST),o.setFunc(Rr),W(!1),te(uf),X(i.CULL_FACE),_e(_s);function X(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function fe(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function ye(V,Ee){return u[V]!==Ee?(i.bindFramebuffer(V,Ee),u[V]=Ee,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ee),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function he(V,Ee){let Ce=f,ze=!1;if(V){Ce=d.get(Ee),Ce===void 0&&(Ce=[],d.set(Ee,Ce));let Se=V.textures;if(Ce.length!==Se.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Ge=Se.length;pe<Ge;pe++)Ce[pe]=i.COLOR_ATTACHMENT0+pe;Ce.length=Se.length,ze=!0}}else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,ze=!0);ze&&i.drawBuffers(Ce)}function ke(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let se={[Xs]:i.FUNC_ADD,[O0]:i.FUNC_SUBTRACT,[z0]:i.FUNC_REVERSE_SUBTRACT};se[V0]=i.MIN,se[H0]=i.MAX;let P={[G0]:i.ZERO,[W0]:i.ONE,[X0]:i.SRC_COLOR,[vc]:i.SRC_ALPHA,[$0]:i.SRC_ALPHA_SATURATE,[j0]:i.DST_COLOR,[Y0]:i.DST_ALPHA,[q0]:i.ONE_MINUS_SRC_COLOR,[bc]:i.ONE_MINUS_SRC_ALPHA,[J0]:i.ONE_MINUS_DST_COLOR,[Z0]:i.ONE_MINUS_DST_ALPHA,[K0]:i.CONSTANT_COLOR,[Q0]:i.ONE_MINUS_CONSTANT_COLOR,[ep]:i.CONSTANT_ALPHA,[tp]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(V,Ee,Ce,ze,Se,pe,Ge,ct,kt,St){if(V===_s){x===!0&&(fe(i.BLEND),x=!1);return}if(x===!1&&(X(i.BLEND),x=!0),V!==B0){if(V!==m||St!==M){if((p!==Xs||y!==Xs)&&(i.blendEquation(i.FUNC_ADD),p=Xs,y=Xs),St)switch(V){case Cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFunc(i.ONE,i.ONE);break;case df:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case df:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}_=null,v=null,b=null,S=null,T.set(0,0,0),C=0,m=V,M=St}return}Se=Se||Ee,pe=pe||Ce,Ge=Ge||ze,(Ee!==p||Se!==y)&&(i.blendEquationSeparate(se[Ee],se[Se]),p=Ee,y=Se),(Ce!==_||ze!==v||pe!==b||Ge!==S)&&(i.blendFuncSeparate(P[Ce],P[ze],P[pe],P[Ge]),_=Ce,v=ze,b=pe,S=Ge),(ct.equals(T)===!1||kt!==C)&&(i.blendColor(ct.r,ct.g,ct.b,kt),T.copy(ct),C=kt),m=V,M=!1}function G(V,Ee){V.side===Ht?fe(i.CULL_FACE):X(i.CULL_FACE);let Ce=V.side===Mn;Ee&&(Ce=!Ce),W(Ce),V.blending===Cr&&V.transparent===!1?_e(_s):_e(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let ze=V.stencilWrite;a.setTest(ze),ze&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ue(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(V){w!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),w=V)}function te(V){V!==k0?(X(i.CULL_FACE),V!==A&&(V===uf?i.cullFace(i.BACK):V===F0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),A=V}function ve(V){V!==I&&(D&&i.lineWidth(V),I=V)}function ue(V,Ee,Ce){V?(X(i.POLYGON_OFFSET_FILL),(N!==Ee||F!==Ce)&&(i.polygonOffset(Ee,Ce),N=Ee,F=Ce)):fe(i.POLYGON_OFFSET_FILL)}function xe(V){V?X(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function lt(V){V===void 0&&(V=i.TEXTURE0+z-1),re!==V&&(i.activeTexture(V),re=V)}function ut(V,Ee,Ce){Ce===void 0&&(re===null?Ce=i.TEXTURE0+z-1:Ce=re);let ze=le[Ce];ze===void 0&&(ze={type:void 0,texture:void 0},le[Ce]=ze),(ze.type!==V||ze.texture!==Ee)&&(re!==Ce&&(i.activeTexture(Ce),re=Ce),i.bindTexture(V,Ee||k[V]),ze.type=V,ze.texture=Ee)}function L(){let V=le[re];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Fe(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qe(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ue(V){Ne.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ne.copy(V))}function et(V){Z.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Z.copy(V))}function Ye(V,Ee){let Ce=l.get(Ee);Ce===void 0&&(Ce=new WeakMap,l.set(Ee,Ce));let ze=Ce.get(V);ze===void 0&&(ze=i.getUniformBlockIndex(Ee,V.name),Ce.set(V,ze))}function Le(V,Ee){let ze=l.get(Ee).get(V);c.get(Ee)!==ze&&(i.uniformBlockBinding(Ee,ze,V.__bindingPointIndex),c.set(Ee,ze))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,le={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,b=null,S=null,T=new Oe(0,0,0),C=0,M=!1,w=null,A=null,I=null,N=null,F=null,Ne.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:fe,bindFramebuffer:ye,drawBuffers:he,useProgram:ke,setBlending:_e,setMaterial:G,setFlipSided:W,setCullFace:te,setLineWidth:ve,setPolygonOffset:ue,setScissorTest:xe,activeTexture:lt,bindTexture:ut,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:J,texImage2D:qe,texImage3D:Ae,updateUBOMapping:Ye,uniformBlockBinding:Le,texStorage2D:de,texStorage3D:Fe,texSubImage2D:ce,texSubImage3D:ge,compressedTexSubImage2D:ae,compressedTexSubImage3D:Ve,scissor:Ue,viewport:et,reset:ft}}function iv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return f?new OffscreenCanvas(L,E):Za("canvas")}function x(L,E,J){let ce=1,ge=ut(L);if((ge.width>J||ge.height>J)&&(ce=J/Math.max(ge.width,ge.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ae=Math.floor(ce*ge.width),Ve=Math.floor(ce*ge.height);u===void 0&&(u=g(ae,Ve));let de=E?g(ae,Ve):u;return de.width=ae,de.height=Ve,de.getContext("2d").drawImage(L,0,0,ae,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+ae+"x"+Ve+")."),de}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,E,J,ce,ge=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ae=E;if(E===i.RED&&(J===i.FLOAT&&(ae=i.R32F),J===i.HALF_FLOAT&&(ae=i.R16F),J===i.UNSIGNED_BYTE&&(ae=i.R8)),E===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.R8UI),J===i.UNSIGNED_SHORT&&(ae=i.R16UI),J===i.UNSIGNED_INT&&(ae=i.R32UI),J===i.BYTE&&(ae=i.R8I),J===i.SHORT&&(ae=i.R16I),J===i.INT&&(ae=i.R32I)),E===i.RG&&(J===i.FLOAT&&(ae=i.RG32F),J===i.HALF_FLOAT&&(ae=i.RG16F),J===i.UNSIGNED_BYTE&&(ae=i.RG8)),E===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RG8UI),J===i.UNSIGNED_SHORT&&(ae=i.RG16UI),J===i.UNSIGNED_INT&&(ae=i.RG32UI),J===i.BYTE&&(ae=i.RG8I),J===i.SHORT&&(ae=i.RG16I),J===i.INT&&(ae=i.RG32I)),E===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),J===i.UNSIGNED_INT&&(ae=i.RGB32UI),J===i.BYTE&&(ae=i.RGB8I),J===i.SHORT&&(ae=i.RGB16I),J===i.INT&&(ae=i.RGB32I)),E===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),J===i.UNSIGNED_INT&&(ae=i.RGBA32UI),J===i.BYTE&&(ae=i.RGBA8I),J===i.SHORT&&(ae=i.RGBA16I),J===i.INT&&(ae=i.RGBA32I)),E===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),E===i.RGBA){let Ve=ge?qa:vt.getTransfer(ce);J===i.FLOAT&&(ae=i.RGBA32F),J===i.HALF_FLOAT&&(ae=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ae=Ve===At?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function y(L,E){let J;return L?E===null||E===$s||E===$o?J=i.DEPTH24_STENCIL8:E===ki?J=i.DEPTH32F_STENCIL8:E===Jo&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$s||E===$o?J=i.DEPTH_COMPONENT24:E===ki?J=i.DEPTH_COMPONENT32F:E===Jo&&(J=i.DEPTH_COMPONENT16),J}function b(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Gn&&L.minFilter!==vn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function S(L){let E=L.target;E.removeEventListener("dispose",S),C(E),E.isVideoTexture&&h.delete(E)}function T(L){let E=L.target;E.removeEventListener("dispose",T),w(E)}function C(L){let E=n.get(L);if(E.__webglInit===void 0)return;let J=L.source,ce=d.get(J);if(ce){let ge=ce[E.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&M(L),Object.keys(ce).length===0&&d.delete(J)}n.remove(L)}function M(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let J=L.source,ce=d.get(J);delete ce[E.__cacheKey],o.memory.textures--}function w(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(E.__webglFramebuffer[ce]))for(let ge=0;ge<E.__webglFramebuffer[ce].length;ge++)i.deleteFramebuffer(E.__webglFramebuffer[ce][ge]);else i.deleteFramebuffer(E.__webglFramebuffer[ce]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ce])}else{if(Array.isArray(E.__webglFramebuffer))for(let ce=0;ce<E.__webglFramebuffer.length;ce++)i.deleteFramebuffer(E.__webglFramebuffer[ce]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ce=0;ce<E.__webglColorRenderbuffer.length;ce++)E.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ce]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let J=L.textures;for(let ce=0,ge=J.length;ce<ge;ce++){let ae=n.get(J[ce]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(J[ce])}n.remove(L)}let A=0;function I(){A=0}function N(){let L=A;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),A+=1,L}function F(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function z(L,E){let J=n.get(L);if(L.isVideoTexture&&xe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){let ce=L.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(J,L,E);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+E)}function D(L,E){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){k(J,L,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+E)}function Q(L,E){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){k(J,L,E);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+E)}function B(L,E){let J=n.get(L);if(L.version>0&&J.__version!==L.version){X(J,L,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+E)}let re={[Xi]:i.REPEAT,[Gs]:i.CLAMP_TO_EDGE,[Mc]:i.MIRRORED_REPEAT},le={[Gn]:i.NEAREST,[up]:i.NEAREST_MIPMAP_NEAREST,[pl]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[nh]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},be={[mp]:i.NEVER,[bp]:i.ALWAYS,[gp]:i.LESS,[Af]:i.LEQUAL,[xp]:i.EQUAL,[vp]:i.GEQUAL,[yp]:i.GREATER,[_p]:i.NOTEQUAL};function Me(L,E){if(E.type===ki&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===vn||E.magFilter===nh||E.magFilter===pl||E.magFilter===yi||E.minFilter===vn||E.minFilter===nh||E.minFilter===pl||E.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,re[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,re[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,re[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,le[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,le[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,be[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Gn||E.minFilter!==pl&&E.minFilter!==yi||E.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ne(L,E){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",S));let ce=E.source,ge=d.get(ce);ge===void 0&&(ge={},d.set(ce,ge));let ae=F(E);if(ae!==L.__cacheKey){ge[ae]===void 0&&(ge[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ge[ae].usedTimes++;let Ve=ge[L.__cacheKey];Ve!==void 0&&(ge[L.__cacheKey].usedTimes--,Ve.usedTimes===0&&M(E)),L.__cacheKey=ae,L.__webglTexture=ge[ae].texture}return J}function Z(L,E,J){return Math.floor(Math.floor(L/J)/E)}function $(L,E,J,ce){let ae=L.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,J,ce,E.data);else{ae.sort((Ae,Ue)=>Ae.start-Ue.start);let Ve=0;for(let Ae=1;Ae<ae.length;Ae++){let Ue=ae[Ve],et=ae[Ae],Ye=Ue.start+Ue.count,Le=Z(et.start,E.width,4),ft=Z(Ue.start,E.width,4);et.start<=Ye+1&&Le===ft&&Z(et.start+et.count-1,E.width,4)===Le?Ue.count=Math.max(Ue.count,et.start+et.count-Ue.start):(++Ve,ae[Ve]=et)}ae.length=Ve+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Fe=i.getParameter(i.UNPACK_SKIP_PIXELS),qe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ae=0,Ue=ae.length;Ae<Ue;Ae++){let et=ae[Ae],Ye=Math.floor(et.start/4),Le=Math.ceil(et.count/4),ft=Ye%E.width,V=Math.floor(Ye/E.width),Ee=Le,Ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,ft,V,Ee,Ce,J,ce,E.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,qe)}}function k(L,E,J){let ce=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=i.TEXTURE_3D);let ge=Ne(L,E),ae=E.source;t.bindTexture(ce,L.__webglTexture,i.TEXTURE0+J);let Ve=n.get(ae);if(ae.version!==Ve.__version||ge===!0){t.activeTexture(i.TEXTURE0+J);let de=vt.getPrimaries(vt.workingColorSpace),Fe=E.colorSpace===bs?null:vt.getPrimaries(E.colorSpace),qe=E.colorSpace===bs||de===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let Ae=x(E.image,!1,s.maxTextureSize);Ae=lt(E,Ae);let Ue=r.convert(E.format,E.colorSpace),et=r.convert(E.type),Ye=v(E.internalFormat,Ue,et,E.colorSpace,E.isVideoTexture);Me(ce,E);let Le,ft=E.mipmaps,V=E.isVideoTexture!==!0,Ee=Ve.__version===void 0||ge===!0,Ce=ae.dataReady,ze=b(E,Ae);if(E.isDepthTexture)Ye=y(E.format===Ko,E.type),Ee&&(V?t.texStorage2D(i.TEXTURE_2D,1,Ye,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,Ye,Ae.width,Ae.height,0,Ue,et,null));else if(E.isDataTexture)if(ft.length>0){V&&Ee&&t.texStorage2D(i.TEXTURE_2D,ze,Ye,ft[0].width,ft[0].height);for(let Se=0,pe=ft.length;Se<pe;Se++)Le=ft[Se],V?Ce&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Le.width,Le.height,Ue,et,Le.data):t.texImage2D(i.TEXTURE_2D,Se,Ye,Le.width,Le.height,0,Ue,et,Le.data);E.generateMipmaps=!1}else V?(Ee&&t.texStorage2D(i.TEXTURE_2D,ze,Ye,Ae.width,Ae.height),Ce&&$(E,Ae,Ue,et)):t.texImage2D(i.TEXTURE_2D,0,Ye,Ae.width,Ae.height,0,Ue,et,Ae.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){V&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,Ye,ft[0].width,ft[0].height,Ae.depth);for(let Se=0,pe=ft.length;Se<pe;Se++)if(Le=ft[Se],E.format!==_i)if(Ue!==null)if(V){if(Ce)if(E.layerUpdates.size>0){let Ge=Df(Le.width,Le.height,E.format,E.type);for(let ct of E.layerUpdates){let kt=Le.data.subarray(ct*Ge/Le.data.BYTES_PER_ELEMENT,(ct+1)*Ge/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,ct,Le.width,Le.height,1,Ue,kt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Le.width,Le.height,Ae.depth,Ue,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,Ye,Le.width,Le.height,Ae.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Le.width,Le.height,Ae.depth,Ue,et,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,Ye,Le.width,Le.height,Ae.depth,0,Ue,et,Le.data)}else{V&&Ee&&t.texStorage2D(i.TEXTURE_2D,ze,Ye,ft[0].width,ft[0].height);for(let Se=0,pe=ft.length;Se<pe;Se++)Le=ft[Se],E.format!==_i?Ue!==null?V?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,Le.width,Le.height,Ue,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,Ye,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Ce&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Le.width,Le.height,Ue,et,Le.data):t.texImage2D(i.TEXTURE_2D,Se,Ye,Le.width,Le.height,0,Ue,et,Le.data)}else if(E.isDataArrayTexture)if(V){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,Ye,Ae.width,Ae.height,Ae.depth),Ce)if(E.layerUpdates.size>0){let Se=Df(Ae.width,Ae.height,E.format,E.type);for(let pe of E.layerUpdates){let Ge=Ae.data.subarray(pe*Se/Ae.data.BYTES_PER_ELEMENT,(pe+1)*Se/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,Ae.width,Ae.height,1,Ue,et,Ge)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ue,et,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ye,Ae.width,Ae.height,Ae.depth,0,Ue,et,Ae.data);else if(E.isData3DTexture)V?(Ee&&t.texStorage3D(i.TEXTURE_3D,ze,Ye,Ae.width,Ae.height,Ae.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ue,et,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,Ye,Ae.width,Ae.height,Ae.depth,0,Ue,et,Ae.data);else if(E.isFramebufferTexture){if(Ee)if(V)t.texStorage2D(i.TEXTURE_2D,ze,Ye,Ae.width,Ae.height);else{let Se=Ae.width,pe=Ae.height;for(let Ge=0;Ge<ze;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,Ye,Se,pe,0,Ue,et,null),Se>>=1,pe>>=1}}else if(ft.length>0){if(V&&Ee){let Se=ut(ft[0]);t.texStorage2D(i.TEXTURE_2D,ze,Ye,Se.width,Se.height)}for(let Se=0,pe=ft.length;Se<pe;Se++)Le=ft[Se],V?Ce&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ue,et,Le):t.texImage2D(i.TEXTURE_2D,Se,Ye,Ue,et,Le);E.generateMipmaps=!1}else if(V){if(Ee){let Se=ut(Ae);t.texStorage2D(i.TEXTURE_2D,ze,Ye,Se.width,Se.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,et,Ae)}else t.texImage2D(i.TEXTURE_2D,0,Ye,Ue,et,Ae);m(E)&&p(ce),Ve.__version=ae.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function X(L,E,J){if(E.image.length!==6)return;let ce=Ne(L,E),ge=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+J);let ae=n.get(ge);if(ge.version!==ae.__version||ce===!0){t.activeTexture(i.TEXTURE0+J);let Ve=vt.getPrimaries(vt.workingColorSpace),de=E.colorSpace===bs?null:vt.getPrimaries(E.colorSpace),Fe=E.colorSpace===bs||Ve===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let qe=E.isCompressedTexture||E.image[0].isCompressedTexture,Ae=E.image[0]&&E.image[0].isDataTexture,Ue=[];for(let pe=0;pe<6;pe++)!qe&&!Ae?Ue[pe]=x(E.image[pe],!0,s.maxCubemapSize):Ue[pe]=Ae?E.image[pe].image:E.image[pe],Ue[pe]=lt(E,Ue[pe]);let et=Ue[0],Ye=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),ft=v(E.internalFormat,Ye,Le,E.colorSpace),V=E.isVideoTexture!==!0,Ee=ae.__version===void 0||ce===!0,Ce=ge.dataReady,ze=b(E,et);Me(i.TEXTURE_CUBE_MAP,E);let Se;if(qe){V&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ft,et.width,et.height);for(let pe=0;pe<6;pe++){Se=Ue[pe].mipmaps;for(let Ge=0;Ge<Se.length;Ge++){let ct=Se[Ge];E.format!==_i?Ye!==null?V?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge,0,0,ct.width,ct.height,Ye,ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge,ft,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge,0,0,ct.width,ct.height,Ye,Le,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge,ft,ct.width,ct.height,0,Ye,Le,ct.data)}}}else{if(Se=E.mipmaps,V&&Ee){Se.length>0&&ze++;let pe=ut(Ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ft,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Ae){V?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ue[pe].width,Ue[pe].height,Ye,Le,Ue[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ft,Ue[pe].width,Ue[pe].height,0,Ye,Le,Ue[pe].data);for(let Ge=0;Ge<Se.length;Ge++){let kt=Se[Ge].image[pe].image;V?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge+1,0,0,kt.width,kt.height,Ye,Le,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge+1,ft,kt.width,kt.height,0,Ye,Le,kt.data)}}else{V?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ye,Le,Ue[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ft,Ye,Le,Ue[pe]);for(let Ge=0;Ge<Se.length;Ge++){let ct=Se[Ge];V?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge+1,0,0,Ye,Le,ct.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge+1,ft,Ye,Le,ct.image[pe])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),ae.__version=ge.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function fe(L,E,J,ce,ge,ae){let Ve=r.convert(J.format,J.colorSpace),de=r.convert(J.type),Fe=v(J.internalFormat,Ve,de,J.colorSpace),qe=n.get(E),Ae=n.get(J);if(Ae.__renderTarget=E,!qe.__hasExternalTextures){let Ue=Math.max(1,E.width>>ae),et=Math.max(1,E.height>>ae);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,ae,Fe,Ue,et,E.depth,0,Ve,de,null):t.texImage2D(ge,ae,Fe,Ue,et,0,Ve,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ue(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ge,Ae.__webglTexture,0,ve(E)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ge,Ae.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(L,E,J){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let ce=E.depthTexture,ge=ce&&ce.isDepthTexture?ce.type:null,ae=y(E.stencilBuffer,ge),Ve=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=ve(E);ue(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,ae,E.width,E.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ae,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ae,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ve,i.RENDERBUFFER,L)}else{let ce=E.textures;for(let ge=0;ge<ce.length;ge++){let ae=ce[ge],Ve=r.convert(ae.format,ae.colorSpace),de=r.convert(ae.type),Fe=v(ae.internalFormat,Ve,de,ae.colorSpace),qe=ve(E);J&&ue(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Fe,E.width,E.height):ue(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,Fe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=n.get(E.depthTexture);ce.__renderTarget=E,(!ce.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);let ge=ce.__webglTexture,ae=ve(E);if(E.depthTexture.format===zo)ue(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(E.depthTexture.format===Ko)ue(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function ke(L){let E=n.get(L),J=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){let ge=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",ge)};ce.addEventListener("dispose",ge),E.__depthDisposeCallback=ge}E.__boundDepthTexture=ce}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let ce=L.texture.mipmaps;ce&&ce.length>0?he(E.__webglFramebuffer[0],L):he(E.__webglFramebuffer,L)}else if(J){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=i.createRenderbuffer(),ye(E.__webglDepthbuffer[ce],L,!1);else{let ge=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,ae)}}else{let ce=L.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ye(E.__webglDepthbuffer,L,!1);else{let ge=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,ae)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(L,E,J){let ce=n.get(L);E!==void 0&&fe(ce.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ke(L)}function P(L){let E=L.texture,J=n.get(L),ce=n.get(E);L.addEventListener("dispose",T);let ge=L.textures,ae=L.isWebGLCubeRenderTarget===!0,Ve=ge.length>1;if(Ve||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=E.version,o.memory.textures++),ae){J.__webglFramebuffer=[];for(let de=0;de<6;de++)if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer[de]=[];for(let Fe=0;Fe<E.mipmaps.length;Fe++)J.__webglFramebuffer[de][Fe]=i.createFramebuffer()}else J.__webglFramebuffer[de]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer=[];for(let de=0;de<E.mipmaps.length;de++)J.__webglFramebuffer[de]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ve)for(let de=0,Fe=ge.length;de<Fe;de++){let qe=n.get(ge[de]);qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ue(L)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let de=0;de<ge.length;de++){let Fe=ge[de];J.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[de]);let qe=r.convert(Fe.format,Fe.colorSpace),Ae=r.convert(Fe.type),Ue=v(Fe.internalFormat,qe,Ae,Fe.colorSpace,L.isXRRenderTarget===!0),et=ve(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,Ue,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,J.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Me(i.TEXTURE_CUBE_MAP,E);for(let de=0;de<6;de++)if(E.mipmaps&&E.mipmaps.length>0)for(let Fe=0;Fe<E.mipmaps.length;Fe++)fe(J.__webglFramebuffer[de][Fe],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe);else fe(J.__webglFramebuffer[de],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let de=0,Fe=ge.length;de<Fe;de++){let qe=ge[de],Ae=n.get(qe),Ue=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ue=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ue,Ae.__webglTexture),Me(Ue,qe),fe(J.__webglFramebuffer,L,qe,i.COLOR_ATTACHMENT0+de,Ue,0),m(qe)&&p(Ue)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(de=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ce.__webglTexture),Me(de,E),E.mipmaps&&E.mipmaps.length>0)for(let Fe=0;Fe<E.mipmaps.length;Fe++)fe(J.__webglFramebuffer[Fe],L,E,i.COLOR_ATTACHMENT0,de,Fe);else fe(J.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,de,0);m(E)&&p(de),t.unbindTexture()}L.depthBuffer&&ke(L)}function _e(L){let E=L.textures;for(let J=0,ce=E.length;J<ce;J++){let ge=E[J];if(m(ge)){let ae=_(L),Ve=n.get(ge).__webglTexture;t.bindTexture(ae,Ve),p(ae),t.unbindTexture()}}}let G=[],W=[];function te(L){if(L.samples>0){if(ue(L)===!1){let E=L.textures,J=L.width,ce=L.height,ge=i.COLOR_BUFFER_BIT,ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=n.get(L),de=E.length>1;if(de)for(let qe=0;qe<E.length;qe++)t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer);let Fe=L.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let qe=0;qe<E.length;qe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[qe]);let Ae=n.get(E[qe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,J,ce,0,0,J,ce,ge,i.NEAREST),c===!0&&(G.length=0,W.length=0,G.push(i.COLOR_ATTACHMENT0+qe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(G.push(ae),W.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let qe=0;qe<E.length;qe++){t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[qe]);let Ae=n.get(E[qe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ve(L){return Math.min(s.maxSamples,L.samples)}function ue(L){let E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xe(L){let E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function lt(L,E){let J=L.colorSpace,ce=L.format,ge=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==Ir&&J!==bs&&(vt.getTransfer(J)===At?(ce!==_i||ge!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),E}function ut(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=D,this.setTexture3D=Q,this.setTextureCube=B,this.rebindTextures=se,this.setupRenderTarget=P,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ue}function sv(i,e){function t(n,s=bs){let r,o=vt.getTransfer(s);if(n===Ni)return i.UNSIGNED_BYTE;if(n===sh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yf)return i.BYTE;if(n===_f)return i.SHORT;if(n===Jo)return i.UNSIGNED_SHORT;if(n===ih)return i.INT;if(n===$s)return i.UNSIGNED_INT;if(n===ki)return i.FLOAT;if(n===Ks)return i.HALF_FLOAT;if(n===Mf)return i.ALPHA;if(n===Sf)return i.RGB;if(n===_i)return i.RGBA;if(n===zo)return i.DEPTH_COMPONENT;if(n===Ko)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===oh)return i.RED_INTEGER;if(n===wf)return i.RG;if(n===ah)return i.RG_INTEGER;if(n===lh)return i.RGBA_INTEGER;if(n===ml||n===gl||n===xl||n===yl)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ch||n===hh||n===uh||n===fh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dh||n===ph||n===mh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dh||n===ph)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gh||n===xh||n===yh||n===_h||n===vh||n===bh||n===Mh||n===Sh||n===wh||n===Th||n===Ah||n===Eh||n===Ch||n===Rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_h)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Th)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ah)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ch)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ih||n===Ph||n===Lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ih)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dh||n===Uh||n===Nh||n===kh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$o?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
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

}`,qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ol(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:rv,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yf=class extends ps{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new qf,p={},_=t.getContextAttributes(),v=null,y=null,b=[],S=[],T=new it,C=null,M=new an;M.viewport=new yt;let w=new an;w.viewport=new yt;let A=[M,w],I=new Xc,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let X=b[k];return X===void 0&&(X=new Xo,b[k]=X),X.getTargetRaySpace()},this.getControllerGrip=function(k){let X=b[k];return X===void 0&&(X=new Xo,b[k]=X),X.getGripSpace()},this.getHand=function(k){let X=b[k];return X===void 0&&(X=new Xo,b[k]=X),X.getHandSpace()};function z(k){let X=S.indexOf(k.inputSource);if(X===-1)return;let fe=b[X];fe!==void 0&&(fe.update(k.inputSource,k.frame,l||o),fe.dispatchEvent({type:k.type,data:k.inputSource}))}function D(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",Q);for(let k=0;k<b.length;k++){let X=S[k];X!==null&&(S[k]=null,b[k].disconnect(X))}N=null,F=null,m.reset();for(let k in p)delete p[k];e.setRenderTarget(v),f=null,d=null,u=null,s=null,y=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",D),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ye=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=_.stencil?Ko:zo,ye=_.stencil?$o:$s);let ke={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new xi(d.textureWidth,d.textureHeight,{format:_i,type:Ni,depthTexture:new rl(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new xi(f.framebufferWidth,f.framebufferHeight,{format:_i,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(k){for(let X=0;X<k.removed.length;X++){let fe=k.removed[X],ye=S.indexOf(fe);ye>=0&&(S[ye]=null,b[ye].disconnect(fe))}for(let X=0;X<k.added.length;X++){let fe=k.added[X],ye=S.indexOf(fe);if(ye===-1){for(let ke=0;ke<b.length;ke++)if(ke>=S.length){S.push(fe),ye=ke;break}else if(S[ke]===null){S[ke]=fe,ye=ke;break}if(ye===-1)break}let he=b[ye];he&&he.connect(fe)}}let B=new O,re=new O;function le(k,X,fe){B.setFromMatrixPosition(X.matrixWorld),re.setFromMatrixPosition(fe.matrixWorld);let ye=B.distanceTo(re),he=X.projectionMatrix.elements,ke=fe.projectionMatrix.elements,se=he[14]/(he[10]-1),P=he[14]/(he[10]+1),_e=(he[9]+1)/he[5],G=(he[9]-1)/he[5],W=(he[8]-1)/he[0],te=(ke[8]+1)/ke[0],ve=se*W,ue=se*te,xe=ye/(-W+te),lt=xe*-W;if(X.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(lt),k.translateZ(xe),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),he[10]===-1)k.projectionMatrix.copy(X.projectionMatrix),k.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let ut=se+xe,L=P+xe,E=ve-lt,J=ue+(ye-lt),ce=_e*P/L*ut,ge=G*P/L*ut;k.projectionMatrix.makePerspective(E,J,ce,ge,ut,L),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function be(k,X){X===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(X.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let X=k.near,fe=k.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),I.near=w.near=M.near=X,I.far=w.far=M.far=fe,(N!==I.near||F!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,F=I.far),I.layers.mask=k.layers.mask|6,M.layers.mask=I.layers.mask&3,w.layers.mask=I.layers.mask&5;let ye=k.parent,he=I.cameras;be(I,ye);for(let ke=0;ke<he.length;ke++)be(he[ke],ye);he.length===2?le(I,M,w):I.projectionMatrix.copy(M.projectionMatrix),Me(k,I,ye)};function Me(k,X,fe){fe===null?k.matrix.copy(X.matrixWorld):(k.matrix.copy(fe.matrixWorld),k.matrix.invert(),k.matrix.multiply(X.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(X.projectionMatrix),k.projectionMatrixInverse.copy(X.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Tc*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(k){return p[k]};let Ne=null;function Z(k,X){if(h=X.getViewerPose(l||o),g=X,h!==null){let fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ye=!1;fe.length!==I.cameras.length&&(I.cameras.length=0,ye=!0);for(let P=0;P<fe.length;P++){let _e=fe[P],G=null;if(f!==null)G=f.getViewport(_e);else{let te=u.getViewSubImage(d,_e);G=te.viewport,P===0&&(e.setRenderTargetTextures(y,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(y))}let W=A[P];W===void 0&&(W=new an,W.layers.enable(P),W.viewport=new yt,A[P]=W),W.matrix.fromArray(_e.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(_e.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(G.x,G.y,G.width,G.height),P===0&&(I.matrix.copy(W.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ye===!0&&I.cameras.push(W)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(fe[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<fe.length;P++){let _e=fe[P].camera;if(_e){let G=p[_e];G||(G=new ol,p[_e]=G);let W=u.getCameraImage(_e);G.sourceTexture=W}}}}for(let fe=0;fe<b.length;fe++){let ye=S[fe],he=b[fe];ye!==null&&he!==void 0&&he.update(ye,X,l||o)}Ne&&Ne(k,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}let $=new Jp;$.setAnimationLoop(Z),this.setAnimationLoop=function(k){Ne=k},this.dispose=function(){}}},zr=new Li,av=new xt;function lv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,If(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,zr.copy(y),zr.x*=-1,zr.y*=-1,zr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),m.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(zr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));let b=v.program;n.updateUBOMapping(_,b);let S=e.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){let v=u();_.__bindingPointIndex=v;let y=i.createBuffer(),b=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=s[_.id],y=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,T=y.length;S<T;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,w=C.length;M<w;M++){let A=C[M];if(f(A,S,M,b)===!0){let I=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],F=0;for(let z=0;z<N.length;z++){let D=N[z],Q=x(D);typeof D=="number"||typeof D=="boolean"?(A.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,I+F,A.__data)):D.isMatrix3?(A.__data[0]=D.elements[0],A.__data[1]=D.elements[1],A.__data[2]=D.elements[2],A.__data[3]=0,A.__data[4]=D.elements[3],A.__data[5]=D.elements[4],A.__data[6]=D.elements[5],A.__data[7]=0,A.__data[8]=D.elements[6],A.__data[9]=D.elements[7],A.__data[10]=D.elements[8],A.__data[11]=0):(D.toArray(A.__data,F),F+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,v,y,b){let S=_.value,T=v+"_"+y;if(b[T]===void 0)return typeof S=="number"||typeof S=="boolean"?b[T]=S:b[T]=S.clone(),!0;{let C=b[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return b[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(_){let v=_.uniforms,y=0,b=16;for(let T=0,C=v.length;T<C;T++){let M=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,A=M.length;w<A;w++){let I=M[w],N=Array.isArray(I.value)?I.value:[I.value];for(let F=0,z=N.length;F<z;F++){let D=N[F],Q=x(D),B=y%b,re=B%Q.boundary,le=B+re;y+=re,le!==0&&b-le<Q.storage&&(y+=b-le),I.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=Q.storage}}}let S=y%b;return S>0&&(y+=b-S),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ia=class{constructor(e={}){let{canvas:t=Mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Wt;let S=0,T=0,C=null,M=-1,w=null,A=new yt,I=new yt,N=null,F=new Oe(0),z=0,D=t.width,Q=t.height,B=1,re=null,le=null,be=new yt(0,0,D,Q),Me=new yt(0,0,D,Q),Ne=!1,Z=new Yo,$=!1,k=!1,X=new xt,fe=new O,ye=new yt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function se(){return C===null?B:1}let P=n;function _e(R,q){return t.getContext(R,q)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Se,!1),P===null){let q="webgl2";if(P=_e(q,R),P===null)throw _e(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let G,W,te,ve,ue,xe,lt,ut,L,E,J,ce,ge,ae,Ve,de,Fe,qe,Ae,Ue,et,Ye,Le,ft;function V(){G=new Ey(P),G.init(),Ye=new sv(P,G),W=new vy(P,G,e,Ye),te=new nv(P,G),W.reversedDepthBuffer&&d&&te.buffers.depth.setReversed(!0),ve=new Iy(P),ue=new G_,xe=new iv(P,G,te,ue,W,Ye,ve),lt=new My(y),ut=new Ay(y),L=new kg(P),Le=new yy(P,L),E=new Cy(P,L,ve,Le),J=new Ly(P,E,L,ve),Ae=new Py(P,W,xe),de=new by(ue),ce=new H_(y,lt,ut,G,W,Le,de),ge=new lv(y,ue),ae=new X_,Ve=new $_(G),qe=new xy(y,lt,ut,te,J,f,c),Fe=new ev(y,J,W),ft=new cv(P,ve,W,te),Ue=new _y(P,G,ve),et=new Ry(P,G,ve),ve.programs=ce.programs,y.capabilities=W,y.extensions=G,y.properties=ue,y.renderLists=ae,y.shadowMap=Fe,y.state=te,y.info=ve}V();let Ee=new Yf(y,P);this.xr=Ee,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=G.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=G.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(D,Q,!1))},this.getSize=function(R){return R.set(D,Q)},this.setSize=function(R,q,ne=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=R,Q=q,t.width=Math.floor(R*B),t.height=Math.floor(q*B),ne===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(D*B,Q*B).floor()},this.setDrawingBufferSize=function(R,q,ne){D=R,Q=q,B=ne,t.width=Math.floor(R*ne),t.height=Math.floor(q*ne),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(be)},this.setViewport=function(R,q,ne,ie){R.isVector4?be.set(R.x,R.y,R.z,R.w):be.set(R,q,ne,ie),te.viewport(A.copy(be).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(Me)},this.setScissor=function(R,q,ne,ie){R.isVector4?Me.set(R.x,R.y,R.z,R.w):Me.set(R,q,ne,ie),te.scissor(I.copy(Me).multiplyScalar(B).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(R){te.setScissorTest(Ne=R)},this.setOpaqueSort=function(R){re=R},this.setTransparentSort=function(R){le=R},this.getClearColor=function(R){return R.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,ne=!0){let ie=0;if(R){let Y=!1;if(C!==null){let we=C.texture.format;Y=we===lh||we===ah||we===oh}if(Y){let we=C.texture.type,De=we===Ni||we===$s||we===Jo||we===$o||we===sh||we===rh,He=qe.getClearColor(),Be=qe.getClearAlpha(),Ke=He.r,tt=He.g,Ze=He.b;De?(g[0]=Ke,g[1]=tt,g[2]=Ze,g[3]=Be,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Ke,x[1]=tt,x[2]=Ze,x[3]=Be,P.clearBufferiv(P.COLOR,0,x))}else ie|=P.COLOR_BUFFER_BIT}q&&(ie|=P.DEPTH_BUFFER_BIT),ne&&(ie|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),qe.dispose(),ae.dispose(),Ve.dispose(),ue.dispose(),lt.dispose(),ut.dispose(),J.dispose(),Le.dispose(),ft.dispose(),ce.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Gi),Ee.removeEventListener("sessionend",kd),_r.stop()};function Ce(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=ve.autoReset,q=Fe.enabled,ne=Fe.autoUpdate,ie=Fe.needsUpdate,Y=Fe.type;V(),ve.autoReset=R,Fe.enabled=q,Fe.autoUpdate=ne,Fe.needsUpdate=ie,Fe.type=Y}function Se(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pe(R){let q=R.target;q.removeEventListener("dispose",pe),Ge(q)}function Ge(R){ct(R),ue.remove(R)}function ct(R){let q=ue.get(R).programs;q!==void 0&&(q.forEach(function(ne){ce.releaseProgram(ne)}),R.isShaderMaterial&&ce.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,ne,ie,Y,we){q===null&&(q=he);let De=Y.isMesh&&Y.matrixWorld.determinant()<0,He=W1(R,q,ne,ie,Y);te.setMaterial(ie,De);let Be=ne.index,Ke=1;if(ie.wireframe===!0){if(Be=E.getWireframeAttribute(ne),Be===void 0)return;Ke=2}let tt=ne.drawRange,Ze=ne.attributes.position,mt=tt.start*Ke,Ct=(tt.start+tt.count)*Ke;we!==null&&(mt=Math.max(mt,we.start*Ke),Ct=Math.min(Ct,(we.start+we.count)*Ke)),Be!==null?(mt=Math.max(mt,0),Ct=Math.min(Ct,Be.count)):Ze!=null&&(mt=Math.max(mt,0),Ct=Math.min(Ct,Ze.count));let Jt=Ct-mt;if(Jt<0||Jt===1/0)return;Le.setup(Y,ie,He,ne,Be);let Ot,Dt=Ue;if(Be!==null&&(Ot=L.get(Be),Dt=et,Dt.setIndex(Ot)),Y.isMesh)ie.wireframe===!0?(te.setLineWidth(ie.wireframeLinewidth*se()),Dt.setMode(P.LINES)):Dt.setMode(P.TRIANGLES);else if(Y.isLine){let je=ie.linewidth;je===void 0&&(je=1),te.setLineWidth(je*se()),Y.isLineSegments?Dt.setMode(P.LINES):Y.isLineLoop?Dt.setMode(P.LINE_LOOP):Dt.setMode(P.LINE_STRIP)}else Y.isPoints?Dt.setMode(P.POINTS):Y.isSprite&&Dt.setMode(P.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let je=Y._multiDrawStarts,qt=Y._multiDrawCounts,bt=Y._multiDrawCount,$n=Be?L.get(Be).bytesPerElement:1,mo=ue.get(ie).currentProgram.getUniforms();for(let Kn=0;Kn<bt;Kn++)mo.setValue(P,"_gl_DrawID",Kn),Dt.render(je[Kn]/$n,qt[Kn])}else if(Y.isInstancedMesh)Dt.renderInstances(mt,Jt,Y.count);else if(ne.isInstancedBufferGeometry){let je=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,qt=Math.min(ne.instanceCount,je);Dt.renderInstances(mt,Jt,qt)}else Dt.render(mt,Jt)};function kt(R,q,ne){R.transparent===!0&&R.side===Ht&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,Gl(R,q,ne),R.side=ds,R.needsUpdate=!0,Gl(R,q,ne),R.side=Ht):Gl(R,q,ne)}this.compile=function(R,q,ne=null){ne===null&&(ne=R),p=Ve.get(ne),p.init(q),v.push(p),ne.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),R!==ne&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let ie=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let we=Y.material;if(we)if(Array.isArray(we))for(let De=0;De<we.length;De++){let He=we[De];kt(He,ne,Y),ie.add(He)}else kt(we,ne,Y),ie.add(we)}),p=v.pop(),ie},this.compileAsync=function(R,q,ne=null){let ie=this.compile(R,q,ne);return new Promise(Y=>{function we(){if(ie.forEach(function(De){ue.get(De).currentProgram.isReady()&&ie.delete(De)}),ie.size===0){Y(R);return}setTimeout(we,10)}G.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let St=null;function es(R){St&&St(R)}function Gi(){_r.stop()}function kd(){_r.start()}let _r=new Jp;_r.setAnimationLoop(es),typeof self<"u"&&_r.setContext(self),this.setAnimationLoop=function(R){St=R,Ee.setAnimationLoop(R),R===null?_r.stop():_r.start()},Ee.addEventListener("sessionstart",Gi),Ee.addEventListener("sessionend",kd),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(q),q=Ee.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,q,C),p=Ve.get(R,v.length),p.init(q),v.push(p),X.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Z.setFromProjectionMatrix(X,Ii,q.reversedDepth),k=this.localClippingEnabled,$=de.init(this.clippingPlanes,k),m=ae.get(R,_.length),m.init(),_.push(m),Ee.enabled===!0&&Ee.isPresenting===!0){let we=y.xr.getDepthSensingMesh();we!==null&&vu(we,q,-1/0,y.sortObjects)}vu(R,q,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(re,le),ke=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,ke&&qe.addToRenderList(m,R),this.info.render.frame++,$===!0&&de.beginShadows();let ne=p.state.shadowsArray;Fe.render(ne,R,q),$===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,Y=m.transmissive;if(p.setupLights(),q.isArrayCamera){let we=q.cameras;if(Y.length>0)for(let De=0,He=we.length;De<He;De++){let Be=we[De];Bd(ie,Y,R,Be)}ke&&qe.render(R);for(let De=0,He=we.length;De<He;De++){let Be=we[De];Fd(m,R,Be,Be.viewport)}}else Y.length>0&&Bd(ie,Y,R,q),ke&&qe.render(R),Fd(m,R,q);C!==null&&T===0&&(xe.updateMultisampleRenderTarget(C),xe.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(y,R,q),Le.resetDefaultState(),M=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],$===!0&&de.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function vu(R,q,ne,ie){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){ie&&ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(X);let De=J.update(R),He=R.material;He.visible&&m.push(R,De,He,ne,ye.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){let De=J.update(R),He=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ye.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ye.copy(De.boundingSphere.center)),ye.applyMatrix4(R.matrixWorld).applyMatrix4(X)),Array.isArray(He)){let Be=De.groups;for(let Ke=0,tt=Be.length;Ke<tt;Ke++){let Ze=Be[Ke],mt=He[Ze.materialIndex];mt&&mt.visible&&m.push(R,De,mt,ne,ye.z,Ze)}}else He.visible&&m.push(R,De,He,ne,ye.z,null)}}let we=R.children;for(let De=0,He=we.length;De<He;De++)vu(we[De],q,ne,ie)}function Fd(R,q,ne,ie){let Y=R.opaque,we=R.transmissive,De=R.transparent;p.setupLightsView(ne),$===!0&&de.setGlobalState(y.clippingPlanes,ne),ie&&te.viewport(A.copy(ie)),Y.length>0&&Hl(Y,q,ne),we.length>0&&Hl(we,q,ne),De.length>0&&Hl(De,q,ne),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Bd(R,q,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new xi(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?Ks:Ni,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let we=p.state.transmissionRenderTarget[ie.id],De=ie.viewport||A;we.setSize(De.z*y.transmissionResolutionScale,De.w*y.transmissionResolutionScale);let He=y.getRenderTarget(),Be=y.getActiveCubeFace(),Ke=y.getActiveMipmapLevel();y.setRenderTarget(we),y.getClearColor(F),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),ke&&qe.render(ne);let tt=y.toneMapping;y.toneMapping=vs;let Ze=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),$===!0&&de.setGlobalState(y.clippingPlanes,ie),Hl(R,ne,ie),xe.updateMultisampleRenderTarget(we),xe.updateRenderTargetMipmap(we),G.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Ct=0,Jt=q.length;Ct<Jt;Ct++){let Ot=q[Ct],Dt=Ot.object,je=Ot.geometry,qt=Ot.material,bt=Ot.group;if(qt.side===Ht&&Dt.layers.test(ie.layers)){let $n=qt.side;qt.side=Mn,qt.needsUpdate=!0,Od(Dt,ne,ie,je,qt,bt),qt.side=$n,qt.needsUpdate=!0,mt=!0}}mt===!0&&(xe.updateMultisampleRenderTarget(we),xe.updateRenderTargetMipmap(we))}y.setRenderTarget(He,Be,Ke),y.setClearColor(F,z),Ze!==void 0&&(ie.viewport=Ze),y.toneMapping=tt}function Hl(R,q,ne){let ie=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,we=R.length;Y<we;Y++){let De=R[Y],He=De.object,Be=De.geometry,Ke=De.group,tt=De.material;tt.allowOverride===!0&&ie!==null&&(tt=ie),He.layers.test(ne.layers)&&Od(He,q,ne,Be,tt,Ke)}}function Od(R,q,ne,ie,Y,we){R.onBeforeRender(y,q,ne,ie,Y,we),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(y,q,ne,ie,R,we),Y.transparent===!0&&Y.side===Ht&&Y.forceSinglePass===!1?(Y.side=Mn,Y.needsUpdate=!0,y.renderBufferDirect(ne,q,ie,Y,R,we),Y.side=ds,Y.needsUpdate=!0,y.renderBufferDirect(ne,q,ie,Y,R,we),Y.side=Ht):y.renderBufferDirect(ne,q,ie,Y,R,we),R.onAfterRender(y,q,ne,ie,Y,we)}function Gl(R,q,ne){q.isScene!==!0&&(q=he);let ie=ue.get(R),Y=p.state.lights,we=p.state.shadowsArray,De=Y.state.version,He=ce.getParameters(R,Y.state,we,q,ne),Be=ce.getProgramCacheKey(He),Ke=ie.programs;ie.environment=R.isMeshStandardMaterial?q.environment:null,ie.fog=q.fog,ie.envMap=(R.isMeshStandardMaterial?ut:lt).get(R.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,Ke===void 0&&(R.addEventListener("dispose",pe),Ke=new Map,ie.programs=Ke);let tt=Ke.get(Be);if(tt!==void 0){if(ie.currentProgram===tt&&ie.lightsStateVersion===De)return Vd(R,He),tt}else He.uniforms=ce.getUniforms(R),R.onBeforeCompile(He,y),tt=ce.acquireProgram(He,Be),Ke.set(Be,tt),ie.uniforms=He.uniforms;let Ze=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ze.clippingPlanes=de.uniform),Vd(R,He),ie.needsLights=q1(R),ie.lightsStateVersion=De,ie.needsLights&&(Ze.ambientLightColor.value=Y.state.ambient,Ze.lightProbe.value=Y.state.probe,Ze.directionalLights.value=Y.state.directional,Ze.directionalLightShadows.value=Y.state.directionalShadow,Ze.spotLights.value=Y.state.spot,Ze.spotLightShadows.value=Y.state.spotShadow,Ze.rectAreaLights.value=Y.state.rectArea,Ze.ltc_1.value=Y.state.rectAreaLTC1,Ze.ltc_2.value=Y.state.rectAreaLTC2,Ze.pointLights.value=Y.state.point,Ze.pointLightShadows.value=Y.state.pointShadow,Ze.hemisphereLights.value=Y.state.hemi,Ze.directionalShadowMap.value=Y.state.directionalShadowMap,Ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ze.spotShadowMap.value=Y.state.spotShadowMap,Ze.spotLightMatrix.value=Y.state.spotLightMatrix,Ze.spotLightMap.value=Y.state.spotLightMap,Ze.pointShadowMap.value=Y.state.pointShadowMap,Ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),ie.currentProgram=tt,ie.uniformsList=null,tt}function zd(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=na.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Vd(R,q){let ne=ue.get(R);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function W1(R,q,ne,ie,Y){q.isScene!==!0&&(q=he),xe.resetTextureUnits();let we=q.fog,De=ie.isMeshStandardMaterial?q.environment:null,He=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ir,Be=(ie.isMeshStandardMaterial?ut:lt).get(ie.envMap||De),Ke=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,tt=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ze=!!ne.morphAttributes.position,mt=!!ne.morphAttributes.normal,Ct=!!ne.morphAttributes.color,Jt=vs;ie.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Jt=y.toneMapping);let Ot=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Dt=Ot!==void 0?Ot.length:0,je=ue.get(ie),qt=p.state.lights;if($===!0&&(k===!0||R!==w)){let Ln=R===w&&ie.id===M;de.setState(ie,R,Ln)}let bt=!1;ie.version===je.__version?(je.needsLights&&je.lightsStateVersion!==qt.state.version||je.outputColorSpace!==He||Y.isBatchedMesh&&je.batching===!1||!Y.isBatchedMesh&&je.batching===!0||Y.isBatchedMesh&&je.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&je.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&je.instancing===!1||!Y.isInstancedMesh&&je.instancing===!0||Y.isSkinnedMesh&&je.skinning===!1||!Y.isSkinnedMesh&&je.skinning===!0||Y.isInstancedMesh&&je.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&je.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&je.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&je.instancingMorph===!1&&Y.morphTexture!==null||je.envMap!==Be||ie.fog===!0&&je.fog!==we||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==de.numPlanes||je.numIntersection!==de.numIntersection)||je.vertexAlphas!==Ke||je.vertexTangents!==tt||je.morphTargets!==Ze||je.morphNormals!==mt||je.morphColors!==Ct||je.toneMapping!==Jt||je.morphTargetsCount!==Dt)&&(bt=!0):(bt=!0,je.__version=ie.version);let $n=je.currentProgram;bt===!0&&($n=Gl(ie,q,Y));let mo=!1,Kn=!1,Sa=!1,Yt=$n.getUniforms(),di=je.uniforms;if(te.useProgram($n.program)&&(mo=!0,Kn=!0,Sa=!0),ie.id!==M&&(M=ie.id,Kn=!0),mo||w!==R){te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Yt.setValue(P,"projectionMatrix",R.projectionMatrix),Yt.setValue(P,"viewMatrix",R.matrixWorldInverse);let Vn=Yt.map.cameraPosition;Vn!==void 0&&Vn.setValue(P,fe.setFromMatrixPosition(R.matrixWorld)),W.logarithmicDepthBuffer&&Yt.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Yt.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Kn=!0,Sa=!0)}if(Y.isSkinnedMesh){Yt.setOptional(P,Y,"bindMatrix"),Yt.setOptional(P,Y,"bindMatrixInverse");let Ln=Y.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Yt.setValue(P,"boneTexture",Ln.boneTexture,xe))}Y.isBatchedMesh&&(Yt.setOptional(P,Y,"batchingTexture"),Yt.setValue(P,"batchingTexture",Y._matricesTexture,xe),Yt.setOptional(P,Y,"batchingIdTexture"),Yt.setValue(P,"batchingIdTexture",Y._indirectTexture,xe),Yt.setOptional(P,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Yt.setValue(P,"batchingColorTexture",Y._colorsTexture,xe));let pi=ne.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&Ae.update(Y,ne,$n),(Kn||je.receiveShadow!==Y.receiveShadow)&&(je.receiveShadow=Y.receiveShadow,Yt.setValue(P,"receiveShadow",Y.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(di.envMap.value=Be,di.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&q.environment!==null&&(di.envMapIntensity.value=q.environmentIntensity),Kn&&(Yt.setValue(P,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&X1(di,Sa),we&&ie.fog===!0&&ge.refreshFogUniforms(di,we),ge.refreshMaterialUniforms(di,ie,B,Q,p.state.transmissionRenderTarget[R.id]),na.upload(P,zd(je),di,xe)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(na.upload(P,zd(je),di,xe),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Yt.setValue(P,"center",Y.center),Yt.setValue(P,"modelViewMatrix",Y.modelViewMatrix),Yt.setValue(P,"normalMatrix",Y.normalMatrix),Yt.setValue(P,"modelMatrix",Y.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let Ln=ie.uniformsGroups;for(let Vn=0,bu=Ln.length;Vn<bu;Vn++){let vr=Ln[Vn];ft.update(vr,$n),ft.bind(vr,$n)}}return $n}function X1(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function q1(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,q,ne){let ie=ue.get(R);ie.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),ue.get(R.texture).__webglTexture=q,ue.get(R.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let ne=ue.get(R);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0};let Y1=P.createFramebuffer();this.setRenderTarget=function(R,q=0,ne=0){C=R,S=q,T=ne;let ie=!0,Y=null,we=!1,De=!1;if(R){let Be=ue.get(R);if(Be.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(P.FRAMEBUFFER,null),ie=!1;else if(Be.__webglFramebuffer===void 0)xe.setupRenderTarget(R);else if(Be.__hasExternalTextures)xe.rebindTextures(R,ue.get(R.texture).__webglTexture,ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ze=R.depthTexture;if(Be.__boundDepthTexture!==Ze){if(Ze!==null&&ue.has(Ze)&&(R.width!==Ze.image.width||R.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(R)}}let Ke=R.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(De=!0);let tt=ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(tt[q])?Y=tt[q][ne]:Y=tt[q],we=!0):R.samples>0&&xe.useMultisampledRTT(R)===!1?Y=ue.get(R).__webglMultisampledFramebuffer:Array.isArray(tt)?Y=tt[ne]:Y=tt,A.copy(R.viewport),I.copy(R.scissor),N=R.scissorTest}else A.copy(be).multiplyScalar(B).floor(),I.copy(Me).multiplyScalar(B).floor(),N=Ne;if(ne!==0&&(Y=Y1),te.bindFramebuffer(P.FRAMEBUFFER,Y)&&ie&&te.drawBuffers(R,Y),te.viewport(A),te.scissor(I),te.setScissorTest(N),we){let Be=ue.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+q,Be.__webglTexture,ne)}else if(De){let Be=q;for(let Ke=0;Ke<R.textures.length;Ke++){let tt=ue.get(R.textures[Ke]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ke,tt.__webglTexture,ne,Be)}}else if(R!==null&&ne!==0){let Be=ue.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Be.__webglTexture,ne)}M=-1},this.readRenderTargetPixels=function(R,q,ne,ie,Y,we,De,He=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be){te.bindFramebuffer(P.FRAMEBUFFER,Be);try{let Ke=R.textures[He],tt=Ke.format,Ze=Ke.type;if(!W.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-ie&&ne>=0&&ne<=R.height-Y&&(R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+He),P.readPixels(q,ne,ie,Y,Ye.convert(tt),Ye.convert(Ze),we))}finally{let Ke=C!==null?ue.get(C).__webglFramebuffer:null;te.bindFramebuffer(P.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(R,q,ne,ie,Y,we,De,He=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be)if(q>=0&&q<=R.width-ie&&ne>=0&&ne<=R.height-Y){te.bindFramebuffer(P.FRAMEBUFFER,Be);let Ke=R.textures[He],tt=Ke.format,Ze=Ke.type;if(!W.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,mt),P.bufferData(P.PIXEL_PACK_BUFFER,we.byteLength,P.STREAM_READ),R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+He),P.readPixels(q,ne,ie,Y,Ye.convert(tt),Ye.convert(Ze),0);let Ct=C!==null?ue.get(C).__webglFramebuffer:null;te.bindFramebuffer(P.FRAMEBUFFER,Ct);let Jt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Sp(P,Jt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,mt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,we),P.deleteBuffer(mt),P.deleteSync(Jt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,ne=0){let ie=Math.pow(2,-ne),Y=Math.floor(R.image.width*ie),we=Math.floor(R.image.height*ie),De=q!==null?q.x:0,He=q!==null?q.y:0;xe.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,ne,0,0,De,He,Y,we),te.unbindTexture()};let Z1=P.createFramebuffer(),j1=P.createFramebuffer();this.copyTextureToTexture=function(R,q,ne=null,ie=null,Y=0,we=null){we===null&&(Y!==0?(Vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=Y,Y=0):we=0);let De,He,Be,Ke,tt,Ze,mt,Ct,Jt,Ot=R.isCompressedTexture?R.mipmaps[we]:R.image;if(ne!==null)De=ne.max.x-ne.min.x,He=ne.max.y-ne.min.y,Be=ne.isBox3?ne.max.z-ne.min.z:1,Ke=ne.min.x,tt=ne.min.y,Ze=ne.isBox3?ne.min.z:0;else{let pi=Math.pow(2,-Y);De=Math.floor(Ot.width*pi),He=Math.floor(Ot.height*pi),R.isDataArrayTexture?Be=Ot.depth:R.isData3DTexture?Be=Math.floor(Ot.depth*pi):Be=1,Ke=0,tt=0,Ze=0}ie!==null?(mt=ie.x,Ct=ie.y,Jt=ie.z):(mt=0,Ct=0,Jt=0);let Dt=Ye.convert(q.format),je=Ye.convert(q.type),qt;q.isData3DTexture?(xe.setTexture3D(q,0),qt=P.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(xe.setTexture2DArray(q,0),qt=P.TEXTURE_2D_ARRAY):(xe.setTexture2D(q,0),qt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,q.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,q.unpackAlignment);let bt=P.getParameter(P.UNPACK_ROW_LENGTH),$n=P.getParameter(P.UNPACK_IMAGE_HEIGHT),mo=P.getParameter(P.UNPACK_SKIP_PIXELS),Kn=P.getParameter(P.UNPACK_SKIP_ROWS),Sa=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ot.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ot.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ke),P.pixelStorei(P.UNPACK_SKIP_ROWS,tt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ze);let Yt=R.isDataArrayTexture||R.isData3DTexture,di=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let pi=ue.get(R),Ln=ue.get(q),Vn=ue.get(pi.__renderTarget),bu=ue.get(Ln.__renderTarget);te.bindFramebuffer(P.READ_FRAMEBUFFER,Vn.__webglFramebuffer),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,bu.__webglFramebuffer);for(let vr=0;vr<Be;vr++)Yt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ue.get(R).__webglTexture,Y,Ze+vr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ue.get(q).__webglTexture,we,Jt+vr)),P.blitFramebuffer(Ke,tt,De,He,mt,Ct,De,He,P.DEPTH_BUFFER_BIT,P.NEAREST);te.bindFramebuffer(P.READ_FRAMEBUFFER,null),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||ue.has(R)){let pi=ue.get(R),Ln=ue.get(q);te.bindFramebuffer(P.READ_FRAMEBUFFER,Z1),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,j1);for(let Vn=0;Vn<Be;Vn++)Yt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pi.__webglTexture,Y,Ze+Vn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pi.__webglTexture,Y),di?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ln.__webglTexture,we,Jt+Vn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ln.__webglTexture,we),Y!==0?P.blitFramebuffer(Ke,tt,De,He,mt,Ct,De,He,P.COLOR_BUFFER_BIT,P.NEAREST):di?P.copyTexSubImage3D(qt,we,mt,Ct,Jt+Vn,Ke,tt,De,He):P.copyTexSubImage2D(qt,we,mt,Ct,Ke,tt,De,He);te.bindFramebuffer(P.READ_FRAMEBUFFER,null),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else di?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(qt,we,mt,Ct,Jt,De,He,Be,Dt,je,Ot.data):q.isCompressedArrayTexture?P.compressedTexSubImage3D(qt,we,mt,Ct,Jt,De,He,Be,Dt,Ot.data):P.texSubImage3D(qt,we,mt,Ct,Jt,De,He,Be,Dt,je,Ot):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,we,mt,Ct,De,He,Dt,je,Ot.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,we,mt,Ct,Ot.width,Ot.height,Dt,Ot.data):P.texSubImage2D(P.TEXTURE_2D,we,mt,Ct,De,He,Dt,je,Ot);P.pixelStorei(P.UNPACK_ROW_LENGTH,bt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,$n),P.pixelStorei(P.UNPACK_SKIP_PIXELS,mo),P.pixelStorei(P.UNPACK_SKIP_ROWS,Kn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Sa),we===0&&q.generateMipmaps&&P.generateMipmap(qt),te.unbindTexture()},this.initRenderTarget=function(R){ue.get(R).__webglFramebuffer===void 0&&xe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?xe.setTextureCube(R,0):R.isData3DTexture?xe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?xe.setTexture2DArray(R,0):xe.setTexture2D(R,0),te.unbindTexture()},this.resetState=function(){S=0,T=0,C=null,te.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Te=Math.PI,Ie=Te*2,U=Math.sin,K=Math.cos,We=(...i)=>new O(...i),ht=(i,e,t)=>Math.max(e,Math.min(i,t));function Et(i=92){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function j(i,e=0,t=0,n=0,s=0){let r=new us;return r.position.set(e,t,n),r.rotation.y=s,i?.add(r),r}var tm=new Xn({vertexColors:!0,roughness:.91,side:Ht}),hv=new qs().toNonIndexed(),uv=new Zs(1,0),fv=new Zs(1,1);function mn(i,e,t,n=0,s=0,r=0){let o=new _t(e,t);return i.add(o),o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,o}function Jf(i,e,t,n,s,r,o=1,a=1,c=1){let l=mn(i,t,tm,n,s,r);return l.scale.set(o,a,c),l.userData.pigment=new Oe(e),l}var H=(i,e,t,n,s,r,o,a)=>Jf(i,e,hv,t,n,s,r,o,a),ee=(i,e,t,n,s,r,o=r,a=r,c=!1)=>Jf(i,e,c?fv:uv,t,n,s,r,o,a);function st(i,e,t){let n=new Mt;return n.setAttribute("position",new Je(t.flat(),3)),n.computeVertexNormals(),Jf(i,e,n,0,0,0)}function ri(i,e,t,n=10,s=Te/n){let r=[],o=t.map(([a,c,l=c,h=0,u=0,d=0])=>Array.from({length:n},(f,g)=>{let x=g*Ie/n+s+d;return[h+c*U(x),a,u+l*K(x)]}));for(let a=1;a<o.length;a++){let c=o[a-1],l=o[a];for(let h=0;h<n;h++){let u=(h+1)%n;r.push(c[h],c[u],l[h],l[h],c[u],l[u]),a===1&&h&&u&&r.push(c[0],c[u],c[h]),a===o.length-1&&h&&u&&r.push(l[0],l[h],l[u])}}return st(i,e,r)}function oe(i,e,t,n,s,r,o,a=r,c=12){let l=ri(i,e,[[-o/2,r],[o/2,a]],c);return l.position.set(t,n,s),l}function me(i,e,t,n,s,r=s,o=7){let a=We(...t),c=We(...n),l=a.clone().lerp(c,.5),h=oe(i,e,l.x,l.y,l.z,s,a.distanceTo(c),r,o);return h.quaternion.setFromUnitVectors(We(0,1,0),c.sub(a).normalize()),h}function Pt(i,e,t,n,s=n,r=7){for(let o=1;o<t.length;o++)me(i,e,t[o-1],t[o],n+(s-n)*(o-1)/(t.length-1),n+(s-n)*o/(t.length-1),r)}function Xe(i){let e=0,t=[];i.traverse(u=>{u.isMesh&&(t.push(u),e+=u.geometry.attributes.position.count)});let n=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e*3),o=We(),a=new xt,c=new at;i.updateWorldMatrix(!0,!0);let l=i.matrixWorld.clone().invert(),h=0;for(let u of t){a.multiplyMatrices(l,u.matrixWorld),c.getNormalMatrix(a);let{position:d,normal:f,color:g}=u.geometry.attributes,x=u.userData.pigment;for(let m=0;m<d.count;m++)o.fromBufferAttribute(d,m).applyMatrix4(a),o.toArray(n,h),o.fromBufferAttribute(f,m).applyNormalMatrix(c).toArray(s,h),g?o.fromBufferAttribute(g,m).toArray(r,h):x.toArray(r,h),h+=3}if(i.clear(),e){let u=new Mt;for(let[d,f]of Object.entries({position:n,normal:s,color:r}))u.setAttribute(d,new nn(f,3));mn(i,u,tm)}return i}var jf;function Qs(i,e,t,n,s,r=s){if(!jf){let a=document.createElement("canvas");a.width=a.height=64;let c=a.getContext("2d"),l=c.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(40,18,24,.56)"),l.addColorStop(.55,"rgba(51,26,21,.22)"),l.addColorStop(1,"rgba(61,42,40,0)"),c.fillStyle=l,c.fillRect(0,0,64,64),jf=new Bt({map:new bn(a),transparent:!0,depthWrite:!1})}let o=mn(i,new sn(s,r),jf,e,t,n);return o.castShadow=o.receiveShadow=!1,o.rotation.x=-Te/2,o}function Gh(i){i.traverse(e=>e.geometry?.dispose()),i.removeFromParent()}var vl={brass:["#fff8b2","#ffd560","#d48723","#874021"],bronze:["#ffe299","#dc9148","#a35426","#5c2920"],ash:["#ffd795","#be7941","#8c4325","#482018"],iron:["#fffbea","#c2dfe1","#7293a2","#354056"],flax:["#ffffd8","#f8db94","#cd9551","#85532b"],pine:["#c8f09a","#80bd69","#43835c","#1f4544"],plum:["#ffe0f6","#db91cd","#99558e","#55345e"],sea:["#88e8ed","#4595bb","#23537b","#152e4c"],jade:["#a5eee1","#4fb7ac","#286770","#193445"],reef:["#ffde87","#ff8d51","#cc4841","#752438"],rose:["#ffc6a4","#ed806d","#c14756","#642745"],wine:["#ffab87","#d6533f","#9f2d2c","#541b28"],roast:["#fff0a0","#ffb444","#c86626","#763429"]};function Wh(i){return i>=50?3:i>=10?2:i>1?1:0}function nm(i){let e=[],t=[],n=[];for(let a=0;a<i;a++){let c=e.length/3;for(let l=0;l<=9;l++)for(let h=0;h<8;h++){let u=h*Ie/8,d=l/9;if(e.push(K(u),d,U(u)),t.push(a*2.4,a?1:0,a?.64+.22*U(a*4.3):1),l<9){let f=c+l*8+h,g=c+l*8+(h+1)%8;n.push(f,f+8,g,g,f+8,g+8)}}}let o=new Mt;return o.setAttribute("position",new Je(e,3)),o.setAttribute("part",new Je(t,3)),o.setIndex(n),o.boundingSphere=new Pi(We(0,.57,0),1.75),o}var dv=nm(8),pv=nm(1);function mv(i,e){return new pn({uniforms:{clock:i,seed:{value:e}},transparent:!0,side:Ht,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
   }`})}function gv(i,e,t){let n=new Mt,s=[];for(let a=0;a<16;a++)s.push(U(a*8.37)*.26,a/16,K(a*3.82)*.27);n.setAttribute("position",new Je(s,3));let r=new pn({uniforms:{clock:e,seed:{value:t}},transparent:!0,depthWrite:!1,vertexShader:`uniform float clock,seed; varying float life;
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
   }`}),o=new Ys(n,r);o.renderOrder=3,i.add(o)}function xv(){let i=document.createElement("canvas");i.width=i.height=96;let e=i.getContext("2d"),t=e.createRadialGradient(48,48,0,48,48,48);for(let[n,s]of[[0,1],[.11,.62],[.32,.21],[.62,.048],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,96,96),new bn(i)}function $f(i){let e=j(i);oe(e,"#76452b",0,.103,0,.032,.71,.05,9);for(let t=0;t<6;t++)oe(e,t%2?"#4e3024":"#a56837",0,-.153+t*.049,0,.043,.044,.043,9);for(let t of[-.227,.176,.379])oe(e,"#e89945",0,t,0,.053,.032,.054,10);oe(e,"#44261c",0,.452,0,.054,.156,.102,10);for(let t=0;t<5;t++)oe(e,t%2?"#66351d":"#bd652a",0,.415+t*.032,0,.077+t*.006,.029,.085+t*.006,9);return Xe(e)}function im(i){let e={value:0},t={value:0},n=[],s=xv(),r=Array.from({length:6},()=>{let b=new jo("#ffab5a",0,7,1.7);return i.add(b),b});function o(b,S,T,C,M,w=!1){let A=new nl(new qo({map:s,color:"#ff982c",transparent:!0,blending:fl,depthWrite:!1}));A.scale.setScalar(M),A.position.y=S,A.raycast=()=>{},A.renderOrder=2,b.add(A);let I={parent:b,power:T,range:C,onlyNight:w,glow:A,position:We(),seed:n.length*3.427};return n.push(I),I}function a(b,S,T,C,M,w=!1){let A=j(b);A.scale.set(T,S,T);let I=o(b,S*.37,C,M,Math.max(T*3,S*2.64)),N=new _t(w?pv:dv,mv(e,I.seed));return N.renderOrder=1,A.add(N),w||gv(A,e,I.seed),I}let c=new Bt({color:"#976034"}),l=new Oe("#b97630"),h=new Oe("#ffde79"),u=new Bt({color:"#ffbd53",transparent:!0,opacity:0,depthWrite:!1}),d=new sn(.99,1.168);function f(b){let S=new _t(d,u);b.localToWorld(S.position.set(0,0,.037)),b.getWorldQuaternion(S.quaternion),i.add(S)}function g(b,S,T,C=0){let M=j(i,b,S,T,C);H(M,"#462f26",0,.1,0,.17,.59,.128),me(M,"#524032",[0,.39,0],[0,.39,.51],.036),me(M,"#4b3931",[0,.13,.02],[0,.39,.39],.029),me(M,"#b98c4a",[0,.39,.43],[0,.237,.43],.022);for(let A of[-1,1]){oe(M,"#83502c",0,A*.18,.43,.177,.062,.167,8);for(let I of[-1,1])H(M,"#543323",A*.087,0,.43+I*.087,.028,.352,.028)}oe(M,"#ac6932",0,.227,.43,.189,.087,.037,8),Xe(M);let w=j(M,0,0,.43);w.add(new _t(new al(.12,.12,.32,8),c)),o(w,0,6.4,6.2,2.13,!0)}let x=$f(i),m=a(j(x,0,.55,0),.52,.271,4.9,6.1),p=new jo("#ffad57",0,6.1,1.29);i.add(p);let _=We(0,1,0),v=We(),y=0;return{night:t,flame:a,lantern:g,windowAt:f,torch:x,setNight(b){y=Number(b)},update(b,S,T,C,M){e.value=b,t.value+=ht(y-t.value,-S*.97,S*.97);let w=t.value;c.color.copy(l).lerp(h,w),u.opacity=w*.91,x.visible=M,M&&(x.position.copy(C.carryTorch(b)),v.set(.35+.034*U(3*b),1,.29).normalize().applyQuaternion(C.root.getWorldQuaternion(x.quaternion)),x.quaternion.setFromUnitVectors(_,v)),p.intensity=0;let A=[];for(let N of n){let{glow:F,seed:z,onlyNight:D,power:Q,range:B}=N;if(N===m&&!M)continue;F.getWorldPosition(N.position);let re=.95+.061*U(b*8+z)+.043*U(b*13.73-z)+.033*U(b*2.17),le=T.distanceTo(N.position);F.material.opacity=re*(D?w*.51:.18+.22*w),N.strength=re*Q*(D?w:.49+.51*w),N===m?(p.position.copy(N.position).addScaledVector(v,.21),p.intensity=N.strength):le<B+16&&N.strength>0&&(N.weight=N.strength/(4+le*le),A.push(N))}A.sort((N,F)=>F.weight-N.weight);let I=A[r.length]?.weight??0;for(let[N,F]of r.entries()){let z=A[N];if(!z){F.intensity=0;continue}F.position.copy(z.position),F.distance=z.range,F.intensity=z.strength*ht(3*(1-I/z.weight),0,1)}}}}var{brass:Ms,bronze:sm,ash:Gr,iron:ra,flax:vi,jade:rm,sea:_v,pine:Kf,reef:Qf,plum:om,rose:bl,wine:td,roast:ed}=vl,qh="#352029";function vv(i,e){let t=[[[0,0,1]],[[-.065,-.027,1],[.058,.048,1]],[[-.093,-.05,3],[.09,.05,2],[-.052,.09,1]],[[-.098,-.06,6],[.094,-.04,3],[-.02,.093,2]]][e];for(let[n,s,r]of t){let o=j(i,n,0,s),a=e?.095:.133;for(let l=0;l<r;l++)oe(o,Ms[2],0,.012+l*.027,0,a,.023,a,14),oe(o,Ms[1],0,.023+l*.027,0,a,.006,a*.97,14);let c=.027*r;oe(o,Ms[2],0,c,0,a*.77,.007,a*.77,14),ee(o,Ms[0],-.012,c+.006,0,a*.41,.009,a*.175);for(let l of[-1,1])me(o,Ms[0],[.012,c+.005,0],[.049,c+.005,l*.026],.006,.011,5)}}function bv(i){let e=(t,n)=>[n*K(t),.245-.77*n,n*U(t)];for(let t=0;t<14;t++){let n=t*Ie/14;for(let s of[.275,.214,.145,.084]){let r=e(n,s);for(let o of[-1,1])me(i,vi[1],r,e(n+o*.266,s-.066),.008,.008,5);me(i,rm[2],r,e(n+Ie/14,s),.013,.013,5)}t%2===0&&ee(i,ra[2],...e(n,.278),.047,.036,.047,!0),st(i,rm[t%3?2:1],[e(n,.278),e(n+Ie/14,.278),[0,.207,0]])}oe(i,td[1],0,.225,0,.059,.063,.046),Pt(i,vi[1],[[0,.24,0],[.081,.3,0],[.134,.269,0],[.101,.206,0],[0,.244,0]],.016)}function Mv(i){let e=j(i,-.079,.077,-.035,-.23);H(e,Gr[1],0,0,0,.156,.063,.39);for(let n of[-1,1]){H(e,Gr[2],0,0,n*.192,.197,.089,.044);for(let s of[-1,1])H(e,Gr[1],s*.074,0,n*.218,.048,.071,.069)}for(let n=-3;n<=3;n++)me(e,n%2?vi[0]:vi[1],[0,0,n*.04-.02],[0,0,n*.04+.018],.097,.099,10).scale.z=.71;Pt(i,vi[1],[[-.04,.14,.01],[.067,.063,-.092],[.131,.022,-.147],[.194,.019,-.112],[.173,.019,.02]],.008);let t=[[.174,.024,-.036],[.179,.024,.126],[.137,.024,.168],[.078,.024,.158],[.066,.024,.101],[.084,.024,.066]];Pt(i,ra[1],t,.016,.011),me(i,ra[0],t.at(-1),[.11,.023,.094],.018,.002)}function Sv(i){let e=j(i,0,.041,-.024);me(e,Ms[1],[-.456,0,0],[.468,0,0],.034,.012),me(e,Gr[2],[-.457,0,0],[-.246,0,0],.044,.039);for(let t=0;t<7;t++){let n=-.434+t*.143,s=t<2?.047:.039-t*.003;me(e,t<2?Ms[1]:Gr[3],[n,0,0],[n+.033,0,0],s,s)}Pt(e,vi[0],[[.468,0,0],[.37,-.016,.097],[.177,-.019,.131],[.043,0,.121]],.006),ee(e,td[1],0,.007,.118,.092,.046,.043,!0),me(e,vi[0],[0,.007,.118],[.038,.007,.118],.048,.044,9)}function am(i){for(let e=-1;e<=1;e++){let t=j(i,-.169,.021,0,e*.56);me(t,Kf[2],[0,.01,0],[.385,.033,0],.015,.008);for(let n=1;n<=5;n++){let s=n%2?1:-1,r=j(t,.08+.045*n,.04+.006*n,s*.035,s*-.87);ee(r,Kf[n%2?1:0],0,0,0,.066,.019,.041)}for(let n=0;n<4;n++)ee(t,om[1+n%2],.35+n*.019,.057+n%2*.023,.012*U(n*2),.033)}me(i,vi[1],[-.16,.036,0],[-.125,.036,0],.038,.041)}function wv(i){oe(i,sm[1],0,.099,0,.129,.194,.18,14),oe(i,Gr[3],0,.112,0,.167,.06,.178,14),oe(i,vi[1],0,.117,0,.176,.021,.18,14),oe(i,sm[2],0,.202,0,.187,.042,.197,14),oe(i,qh,0,.223,0,.163,.007,.163,14);for(let e of[-1,1]){let t=j(i,0,0,0,e*1.47),n=[[.025,.237,.018],[.057,.285,-.026],[.128,.296,-.038],[.185,.251,.004],[.216,.158,.013],[.199,.121,.075],[.161,.134,.107]];Pt(t,bl[1],n,.037,.021,7);for(let s of n)ee(t,Qf[2],...s,.03)}}function Xh(i,e,t){let n=t?ed:e?Qf:_v,s=j(i,0,.079,0);s.scale.z=e?1.19:1;let r=[[-.214,.026,.024],[-.138,.064,.047],[-.013,.098,.074],[.113,.099,.078],[.195,.071,.06],[.269,.015,.022]];function o([a,c,l],h){return[a,l*U(h*Ie/12),c*K(h*Ie/12)]}for(let a=0;a<12;a++)for(let c=1;c<r.length;c++){let l=r[c-1],h=r[c],u=a<2?t?vi[1]:ra[0]:a===2?t?ed[1]:e?Qf[1]:ra[1]:a<5?n[1]:n[2];st(s,u,[o(l,a),o(l,a+1),o(h,a),o(h,a),o(l,a+1),o(h,a+1)])}for(let a of[-1,1])st(s,n[1],[[-.18,.003,0],[-.302,.009,a*.088],[-.277,.016,0]]),me(s,n[2],[-.2,0,0],[-.302,.009,a*.088],.018,.007);if(st(s,n[2],[[-.094,0,-.061],[-.114,.011,-.148],[.045,0,-.08]]),ee(s,vi[0],.168,.054,-.018,.036,.017,.036,!0),ee(s,qh,.174,.069,-.018,.019,.008,.021,!0),t){for(let a=-1;a<=1;a++)Pt(s,Gr[3],[[a*.063-.024,.052,-.066],[a*.063,.078,0],[a*.063+.029,.056,.065]],.012,.008);if(e){let a=j(s,.056,.045,.075,-.58);a.scale.setScalar(.49),am(a)}}else for(let a of e?[-.031,.011]:[0])Pt(s,e?Ms[1]:ra[0],[[-.182,.035,a*.55],[-.081,.068,a],[.03,.078,a],[.117,.077,a]],.008)}function Tv(i){for(let e=0;e<8;e++){let t=j(i,0,.032,0,e*Ie/8),n=[[0,.054,0],[.121,.022,.014],[.169,.013,.053],[.243,.007,.037],[.249,.001,-.032],[.204,.004,-.044]];Pt(t,bl[2],n,.049,.013);for(let s of n.slice(1,4))ee(t,bl[0],s[0],s[1]+.025,s[2],.016)}ee(i,bl[1],0,.129,-.028,.141,.157,.136,!0);for(let e of[-1,1])ee(i,Ms[1],e*.078,.125,.085,.044,.043,.034,!0),ee(i,qh,e*.078,.129,.114,.032,.015,.013)}function Av(i){me(i,vi[1],[-.367,.067,0],[.357,.067,0],.017,.009);for(let e=-1;e<=1;e++){let t=e*.16;ee(i,td[1],t,.077,0,.087,.079,.117,!0),ee(i,ed[1],t,.131,-.012,.067,.029,.093);for(let n of[-.06,.004,.06])ee(i,bl[0],t,.154,n,.024,.01,.023);e<1&&H(i,Kf[1],t+.078,.069,0,.023,.111,.134)}}var Ev={coin:vv,rod:Sv,line:Mv,net:bv,bait:wv,thyme:am,fish:i=>Xh(i,!1,!1),mullet:i=>Xh(i,!0,!1),grilled:i=>Xh(i,!1,!0),roast:i=>Xh(i,!0,!0),octopus:Tv,skewer:Av,pearl(i){ee(i,om[2],0,.097,0,.129,.098,.127,!0),ee(i,"#ffb6bd",0,.139,0,.133,.13,.133,!0),ee(i,"#fff5e3",.028,.241,.038,.052,.027,.047,!0)},torch(i){let e=$f(i);e.position.set(-.155,.069,0),e.rotation.z=-Te/2+.063,ee(i,qh,.39,.108,0,.025,.104,.109)}};function nd(i,e,t){let n=e,s=-1;for(let r of[.66,1.09,1.52,1.93])for(let o=0;o<18;o++){let a=.41+o*2.39996,c=[e[0]+r*K(a),e[1]+r*U(a)];if(!i.clear(e,c))continue;let l=Math.min(...t.map(({point:[h,u]})=>Math.hypot(h-c[0],u-c[1])));if(l>.61)return c;l>s&&(n=c,s=l)}return n}function lm(i,e){let t=new Map,n=new Ur(1,10,7),s=new Bt({visible:!1});function r(a,c){let l=a+":"+c;if(!t.has(l)){let h=j();Ev[a](h,c),Xe(h);let u=h.children[0];u.geometry.computeBoundingBox();let d=u.geometry.boundingBox,f=d.getSize(We()),g=d.getCenter(We());u.position.y=-d.min.y;let x=Math.max(.39,f.x),m=Math.max(.38,f.z);Qs(h,g.x,.001,g.z,x*1.42,m*1.48);let p=new _t(n,s);p.position.set(g.x,.083,g.z),p.scale.set(x*.59,Math.max(.143,f.y*.64),m*.59),h.add(p),t.set(l,h)}return t.get(l)}let o=Array.from({length:28},(a,c)=>{let l=j(i);return l.visible=!1,e("drop"+c,l,{verb:"Take",index:c,reach:.64,kind:"pickup"},["pickup"])});return a=>o.forEach((c,l)=>{let h=a.ground[l],u=c.root;if(u.visible=!!h,!h){u.clear(),c.model=null;return}let d=r(h.id,h.id==="coin"?Wh(h.qty):0);c.model!==d&&(u.clear(),u.add(d.clone()),c.model=d),c.name=Tt[h.id].name+(h.qty>1?" \xD7 "+h.qty:""),c.examine=Tt[h.id].about,c.point=h.point.slice();let[f,g]=c.point,x=We(mi(f-.18,g)-mi(f+.18,g),.36,mi(f,g-.18)-mi(f,g+.18)).normalize();u.position.set(f,mi(f,g)+.016,g),u.quaternion.setFromUnitVectors(We(0,1,0),x),u.rotateY(.48+.43*U(9*f+5*g))})}function cm(i){let e=null,t=0;function n({spot:c,dish:l,once:h=!1},u=t){let d=Mr(i,c,l);return d?{error:d}:(e={spot:c,dish:l,once:h,tool:c&&Ia(i,c),start:u,ticks:jd(i,c,l)},{})}function s(){e=null}function r(){if(e)return e.spot&&Ia(i,e.spot)!==e.tool?"Fishing gear changed. Cast again.":Mr(i,e.spot,e.dish)}function o(c){let l=[];for(;t<c;){if(t++,i.tick++,!e||t<e.start+e.ticks)continue;let{spot:h,dish:u,once:d}=e,f=r(),g=f?{error:f}:_o(i,h?{type:"catch",id:h}:{type:"cook",id:u}),x=g.error||r();d||x?s():e.start=t,l.push({...g,finished:!e,reason:h?x:null})}return l}function a(c){return e?Math.max(0,Math.min(1,(c-e.start)/e.ticks)):0}return{start:n,cancel:s,advance:o,progress:a,invalid:r,get job(){return e}}}var Ml=(i,e)=>i>=-5.27&&i<=_n.east-.42&&e>=_n.north+.42&&e<=_n.south-.42||i>=-9.76&&i<=-5&&Math.abs(e+3.6)<=.91,id=(i,e)=>i>=-30&&i<=-8.17&&e>=-.03&&e<=17;function qn(i,e){return Math.atan2(Math.sin(e-i),Math.cos(e-i))}function hm(i){let{x:e,bank:t,crossings:n,halfWidth:s}=Ft;i=i.slice();let r=_n.north;for(let A of[...n,_n.south+s]){let I=A-s;i.push([e,(r+I)/2,t,(I-r)/2]),r=A+s}let o=new Map,a=A=>Math.floor(A/4),c=(A,I)=>A+256*I;for(let A of i){let[I,N,F,z=F]=A;for(let D=a(N-z-.55);D<=a(N+z+.55);D++)for(let Q=a(I-F-.55);Q<=a(I+F+.55);Q++){let B=c(Q,D);o.has(B)||o.set(B,[]),o.get(B).push(A)}}let l=[],h=(A,I)=>o.get(c(a(A),a(I)))??l,u=.25,d=-11,f=_n.north-1,g=Math.ceil((_n.east-d)/u)+2,x=Math.ceil((_n.south-f)/u)+2,m=(A,I)=>Math.round((A-d)/u)+g*Math.round((I-f)/u),p=A=>[A%g*u+d,Math.floor(A/g)*u+f],_=(A,I)=>Ml(A,I)&&!h(A,I).some(([N,F,z,D])=>D===void 0?(A-N)**2+(I-F)**2<z*z:Math.abs(N-A)<z&&Math.abs(F-I)<D),v=([A,I],[N,F])=>{if(!Ml(A,I)||!Ml(N,F))return!1;let z=N-A,D=F-I,Q=z*z+D*D;if(!Q)return _(A,I);if(A<-5.27!=N<-5.27&&Math.abs(I+D*(-5.27-A)/z+3.6)>.91)return!1;for(let[B,re,le,be]of Q<=.3?h(A,I):i){if(B+le<Math.min(A,N)||B-le>Math.max(A,N)||re+(be??le)<Math.min(I,F)||re-(be??le)>Math.max(I,F))continue;let Me=B-A,Ne=re-I;if(be===void 0){let Z=Math.min(1,Math.max(0,(Me*z+Ne*D)/Q));if((Me-z*Z)**2+(Ne-D*Z)**2<le*le-1e-10)return!1}else{if(!z&&Math.abs(Me)>=le||!D&&Math.abs(Ne)>=be)continue;let Z=z?(Me-Math.sign(z)*le)/z:-1/0,$=D?(Ne-Math.sign(D)*be)/D:-1/0,k=z?(Me+Math.sign(z)*le)/z:1/0,X=D?(Ne+Math.sign(D)*be)/D:1/0;if(Math.max(0,Z,$)<Math.min(1,k,X)-1e-10)return!1}}return!0},y=new Int8Array(x*g),b=A=>A<0||A>=y.length?!1:(y[A]||(y[A]=_(...p(A))?1:-1),y[A]===1);function S(A){if(_(...A))return A;let I=Math.max(-9.76,Math.min(_n.east,A[0])),N=Math.max(_n.north,Math.min(_n.south,A[1])),F=m(I,N),z=1/0,D=null;function Q(B,re){if(F%g+B<0||F%g+B>=g)return;let le=F+B+re*g;if(!b(le))return;let be=p(le),Me=Math.hypot(be[0]-I,be[1]-N);Me<z&&(z=Me,D=be)}for(let B=0;B<Math.max(x,g)&&B*u<=z+u;B++){for(let re=-B;re<=B;re++)Q(re,B),Q(re,-B);for(let re=1-B;re<B;re++)Q(B,re),Q(-B,re)}return D}let T=[1,-1,g,-g,g+1,g-1,-g-1,-g+1],C=new Uint8Array(y.length),M=new Uint8Array(y.length);function w(A,I){if(I=S(I),!I||!_(...A))return[];if(v(A,I))return[I];let N=$=>Math.hypot($[0]-I[0],$[1]-I[1]),F=$=>{if(($[0]-Ft.x)*(I[0]-Ft.x)>=0)return N($);let k=1/0;for(let X of Ft.crossings){let fe=ye=>Math.hypot(ye[0]-Ft.x,Math.max(0,Math.abs(ye[1]-X)-Ft.halfWidth));k=Math.min(k,fe($)+fe(I))}return k},z=m(...A),D=new Map,Q=[];function B($){D.set($.h,$);let k=Q.length;for(;k;){let X=k-1>>1;if(Q[X].score<=$.score)break;Q[k]=Q[X],k=X}Q[k]=$}function re(){let $=Q[0],k=Q.pop();if(Q.length){let X=0;for(;X*2+1<Q.length;){let fe=X*2+1;if(fe+1<Q.length&&Q[fe+1].score<Q[fe].score&&fe++,Q[fe].score>=k.score)break;Q[X]=Q[fe],X=fe}Q[X]=k}return $}B({h:z,cost:0,score:0,p:A});let le=z,be=N(A);for(;Q.length;){let $=re(),{h:k,p:X}=$;if(D.get(k)!==$)continue;let fe=N(X);if(fe<be&&(be=fe,le=k),fe<u*.75&&v(X,I)){le=k;break}for(let ye=0;ye<8;ye++){let he=k+T[ye],ke=1<<ye;if(!b(he))continue;let se=p(he),P=$.cost+(k===z?Math.hypot(se[0]-X[0],se[1]-X[1]):u*(ye<4?1:Math.SQRT2));if(!((D.get(he)?.cost??1/0)<=P+1e-7)){if(k===z){if(!v(X,se))continue}else if(M[k]&ke||(M[k]|=ke,v(X,se)&&(C[k]|=ke)),!(C[k]&ke))continue;B({h:he,from:k,p:se,cost:P,score:P+1.16*F(se)})}}}let Me=[];for(let $=le;$!==z;$=D.get($).from)Me.unshift(D.get($).p);v(D.get(le).p,I)&&Me.push(I);let Ne=[],Z=A;for(;Me.length;){let $=Me.length-1;for(;$>0&&!v(Z,Me[$]);)$--;Ne.push(Z=Me[$]),Me.splice(0,$+1)}return Ne}return{free:_,route:w,clear:v,nearest:S}}var qr=600,Yh=1.64,Zh=3.92,Yr=[-9.32,-3.075],oa=18,sd=21,Wr=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]),Xr=(i,e)=>Math.atan2(e[0]-i[0],e[1]-i[1]),fm=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t];function Cv(i,e,t,n,s){let r=[],o=0,a=i;for(let d of e){let f=Wr(a,d);f<1e-7||(r.push({a,b:d,from:o,d:f}),o+=f,a=d)}if(!r.length)return null;t=Math.min(t,Math.sqrt(2*oa*o));let c=Math.min(n,Math.sqrt((2*o+t*t/sd)/(1/sd+1/oa))),l=Math.abs(c-t)/sd,h=Math.max(0,(o-(t+c)*l/2-c*c/(2*oa))/c),u=l+h+c/oa;return{steps:r,length:o,speed:t,peak:c,start:s,ramp:l,cruise:h,duration:u}}function um(i,e){let t=i.find(n=>e<n.from+n.d);return t?fm(t.a,t.b,(e-t.from)/t.d):i.at(-1).b}function Rv(i,e){let{steps:t,length:n,start:s,duration:r,peak:o,ramp:a,cruise:c}=i,l=(e-s)/1e3,h,u;if(l>=r)return{point:t.at(-1).b,speed:0,d:n,heading:Xr(t.at(-1).a,t.at(-1).b)};l<a?(h=i.speed+(o-i.speed)*l/a,u=(h+i.speed)*l/2):l<a+c?(h=o,u=(o+i.speed)*a/2+o*(l-a)):(h=oa*(r-l),u=n-h*h/(2*oa));let d=um(t,u);return{point:d,speed:h,d:u,heading:Xr(d,um(t,u+.11*h+.02))}}function Iv(i,e,t){let{point:n,reach:s=.94,landing:r}=t;if(r){let h=i.route(e,r);return Wr(h.at(-1)??e,r)<.19?h:null}let o=Xr(n,e),a=[];Wr(e,n)<=s+.18&&Wr(e,n)>s-.24&&a.push(e);for(let h=0;h<20;h++){let u=o+Math.ceil(h/2)*(h%2?-1:1)*Math.PI/10,d=[n[0]+s*Math.sin(u),n[1]+s*Math.cos(u)];i.free(...d)&&a.push(d)}let c=a.filter(h=>t.solid||i.clear(h,fm(n,h,.56))),l=c.find(h=>i.clear(e,h));if(l)return[l];for(let h of c){let u=i.route(e,h);if(Wr(u.at(-1)??e,h)<=.12)return u}return null}function dm(i,e,t=[0,.29]){let n={at:0,point:t,heading:-.05,speed:0,metres:0,running:!1,route:null,action:null,focus:null},s=[],r=0,o=n;function a(d,f){if(!d.route)return{...d,at:f};let{point:g,speed:x,d:m,heading:p}=Rv(d.route,f),_=d.action?.point,v=_?qn(p,Xr(g,_)):0,y=Math.max(0,1-(d.route.length-m)/.23);return{...d,at:f,point:g,speed:x,metres:d.route.base+m,route:x===0&&f>d.route.start?null:d.route,heading:p+v*y}}function c(d,f,g,x=d.running){let m=d.speed;f.length&&(m*=Math.max(0,Math.cos(qn(d.heading,Xr(d.point,f[0])))));let p=Cv(d.point,f,m,x?Zh:Yh,d.at);return p&&(p.base=d.metres),{...d,action:g,running:x,route:p,speed:p?m:0,focus:g?.id??null,heading:p?Xr(d.point,f[0]):g?Xr(d.point,g.point):d.heading}}function l(d,f,g){switch(f.type){case"pace":{if(typeof f.running!="boolean")return null;if(!d.route)return{...d,running:f.running};let x=d.route.steps.filter(m=>m.from+m.d>d.metres-d.route.base+1e-7).map(m=>m.b);return c(d,x,d.action,f.running)}case"walk":return!Array.isArray(f.point)||f.point.length!==2||!f.point.every(Number.isFinite)?null:c(d,i.route(d.point,f.point),null);case"act":{let x=e.get(f.id);if(!x?.verbs.includes(f.verb))return null;let m={id:f.id,verb:f.verb,point:g},p=Iv(i,d.point,{...x,point:g});return p&&c(d,p,m)}case"stop":return c(d,[],null);case"release":return{...d,focus:null};default:return null}}function h(d){let f=d.type==="act"?e.get(d.id)?.point.slice():void 0,g=l(o,d,f);return g?(s.push({at:r,input:{...d,point:d.point?.slice()},observed:f}),o=g,!0):!1}function u(d){r+=d;let f=[];for(;r+1e-7>=n.at+qr;){let g=n.at+qr;for(let x of s)n=a(n,x.at),n=l(n,x.input,x.observed)??n;if(s=[],n=a(n,g),!n.route&&n.action){let x=n.action,m=e.get(x.id);m&&Wr(m.point,x.point)<.15&&Wr(n.point,m.landing??m.point)<=(m.landing?.2:(m.reach??.94)+.2)?f.push({...x,tick:g/qr}):(n.focus=null,f.push({verb:"miss"})),n.action=null}o=n}return o=a(o,r),f}return{send:h,advance:u,get view(){return o},get snapshot(){return n}}}var er={skin:["#f2ba86","#cf8350","#b66a3e","#935138","#653a2a","#42291f"],hair:["#291f20","#4c2a20","#9e4c29","#da9b40","#c8b5a4","#f4e8ca"],scarf:["#ac2f20","#cf8020","#196d70","#304a83","#73335c","#282732","#698040","#f4e3ba"],cloth:["#e9c997","#d49956","#538493","#494767","#914636","#4e6047","#a97789","#403438"]},pm=[{name:"Lean",height:1.091,torso:.843,cranium:1.144,shoulder:.15,waist:.113,depth:.109,hips:.124,arm:.565,leg:.644,head:.534,neck:.077},{name:"Classic",height:1,torso:.855,cranium:1.108,shoulder:.202,waist:.149,depth:.134,hips:.168,arm:.901,leg:.881,head:.686,neck:.084},{name:"Broad",height:.858,torso:.899,cranium:1.063,shoulder:.355,waist:.239,depth:.181,hips:.244,arm:1.516,leg:1.225,head:.986,neck:.068}],mm=[{name:"Attic",jaw:1,nose:1,brow:1,smile:1},{name:"Island",jaw:.83,nose:.71,brow:.67,smile:.56},{name:"Highland",jaw:1.13,nose:.9,brow:1.2,smile:-.22},{name:"Coastal",jaw:.91,nose:1.18,brow:.86,smile:.1}],gm=[{name:"Courier",top:"linen",neck:"shawl",bag:!0},{name:"Local",top:"linen"},{name:"Traveler",top:"linen",neck:"mantle"},{name:"Artisan",top:"apron"},{name:"Steward",top:"bordered",neck:"sash"}],xm=[{name:"Sandals",part:"straps"},{name:"Buskins",part:"boots"},{name:"Low sandals",part:"low"}],oi={form:["Masculine","Feminine"],build:pm.map(i=>i.name),face:mm.map(i=>i.name),style:["Curls","Crop","Knot","Waves","Shaved","Twists"],beard:["None","Goatee","Full","Stubble"],outfit:gm.map(i=>i.name),shoes:xm.map(i=>i.name)},tr={...Object.fromEntries(Object.keys({...oi,...er}).map(i=>[i,0])),build:1,skin:1};function ym(i={}){let e={...tr};for(let[s,r]of Object.entries({...oi,...er}))Number.isInteger(i[s])&&r[i[s]]&&(e[s]=i[s]);let t=Object.fromEntries(Object.entries(er).map(([s,r])=>[s,r[e[s]]])),n={...pm[e.build]};return e.form&&(n.height*=.963,n.shoulder*=.855,n.waist*=.905,n.arm*=.872,n.hips*=1.072),{look:e,colors:t,fit:n,features:mm[e.face],clothing:gm[e.outfit],footwear:xm[e.shoes].part}}function _m(i,{pick:e,choose:t,options:n,hover:s,drag:r,zoom:o,dismiss:a}){let c=new Map,l=!1,h,u=null;function d(){s(null),u=null}i.onwheel=x=>{x.preventDefault(),d(),a();let m=x.deltaY*(x.deltaMode===1?20:x.deltaMode===2?innerHeight:1);o(Math.exp(Math.max(-250,Math.min(250,m))*.0016))},i.oncontextmenu=x=>x.preventDefault(),i.onpointerdown=x=>{d(),a(),clearTimeout(h);let{pointerId:m,clientX:p,clientY:_}=x;i.setPointerCapture(m),c.set(m,{x:p,y:_}),l=c.size>1||x.button===1,!l&&x.pointerType!=="mouse"&&(h=setTimeout(()=>{l=!0,n(e(p,_,!0),p,_)},440))};function f(){let[x,m]=c.values();return Math.hypot(x.x-m.x,x.y-m.y)}i.onpointermove=x=>{let{clientX:m,clientY:p}=x,_=c.get(x.pointerId);if(!_){x.pointerType==="mouse"&&(u={x:m,y:p},s(e(m,p),m,p));return}let v=m-_.x,y=p-_.y;if(!l&&Math.hypot(v,y)<(x.pointerType==="mouse"?5:9))return;l=!0,clearTimeout(h);let b=c.size===2?f():0;_.x=m,_.y=p,c.size===1?(i.style.cursor="grabbing",r(v,y)):b&&f()&&o(b/f())},i.onpointerleave=d,i.onpointercancel=i.onlostpointercapture=x=>{c.delete(x.pointerId)&&(clearTimeout(h),l=!0,i.style.cursor="")},i.onpointerup=x=>{if(clearTimeout(h),!c.delete(x.pointerId)||(i.style.cursor="",l))return;let m=x.clientX,p=x.clientY,_=e(m,p,x.pointerType!=="mouse");x.button===2?n(_,m,p):x.button===0&&t(_[0])};let g=0;return function(m){u&&m-g>.09&&(s(e(u.x,u.y),u.x,u.y),g=m)}}function vm(i,{title:e,hint:t,primary:n,actions:s,menu:r,tip:o,confirmTouch:a}){i.setAttribute("aria-label",t),i.setAttribute("aria-haspopup","true");let c=!1,l,h,u=!1,d=()=>clearTimeout(l),f=g=>{if(d(),c)return;c=!0;let x=i.getBoundingClientRect();r(s(),g.clientX||x.left+x.width/2,g.clientY||x.top+x.height/2,e)};i.onpointerdown=g=>{d(),c=!1,u=g.pointerType!=="mouse",h=g,u&&(l=setTimeout(()=>{i.isConnected&&f(g)},440))},i.onpointerup=i.onpointercancel=d,i.onpointermove=g=>{g.pointerType==="mouse"&&!g.buttons&&o(t,g.clientX,g.clientY),h&&Math.hypot(h.clientX-g.clientX,h.clientY-g.clientY)>9&&d()},i.onpointerleave=()=>{d(),o(null)},i.oncontextmenu=g=>{g.preventDefault(),f(g)},i.onclick=g=>{g.detail||(c=!1),!c&&(o(null),n&&!(a&&u)?n():f(g))}}var Qe="#24161b",hn="#582822",Xt="#fff7ce",Mm=i=>vl[i]||i==="pearl"?"url(#@"+i+")":i,rt=(i,e,t=Qe,n=2.5)=>'<path d="'+i+'" fill="'+Mm(e)+'" stroke="'+t+'" stroke-width="'+n+'"/>',Fn=(i,e)=>rt(i,e,"none"),Re=(i,e,t=1.7)=>rt(i,"none",e,t),Zr=(i,e,t,n,s,r="none",o=2)=>'<ellipse cx="'+i+'" cy="'+e+'" rx="'+t+'" ry="'+n+'" fill="'+Mm(s)+'" stroke="'+r+'" stroke-width="'+o+'"/>',pt=(i,e,t,n,s,r)=>Zr(i,e,t,t,n,s,r),$t=(i,e)=>'<g transform="'+i+'">'+e+"</g>",wl=(i,e)=>Array.from({length:i},(t,n)=>e(n)).join(""),jh=(i,e,t)=>$t("translate("+i+" "+e+") scale("+t+")",Fn("M0 -1 .21 -.24 .86 0 .21 .21 0 1 -.2 .21 -.86 0 -.2 -.24Z",Xt));function Pv(i){let e=wl([0,2,4,6][i],n=>$t("translate(0 "+n*-5+")",rt("M5 43V49C6 58 41 58 41 49V43Z","bronze")+Re("M10 48v3m4-2v3m5-2v3m6-2v2","#ffcd59",2)+Zr(23,43,18,6,"brass",hn,1.6)+Re("M9 43Q17 36 36 41",Xt))),t=pt(0,1,20,"bronze",Qe,2.6)+pt(-1,-1,19,"brass",hn,1.4)+pt(-1,-1,14.8,"bronze","#ffe585",1.6)+pt(-2,-2,13.6,"brass","#9a501b",1.4)+rt("M-13 2Q-10 -6 -4 -7L-5 -11Q1 -11 3 -7Q8 -6 9 0L12 -3 11 4 6 7 7 2Q3 -2 1 0L-3 5 -4 1 -9 1 -13 3Z","#ffec91","#a6561e",1.7)+pt(-7,-3,1.15,"#864318")+Re("M-11 7Q-4 10 3 8","#b46524",1.8)+Re("M-18 -4Q-15 -16 -5 -18",Xt,2.1)+jh(-13,-13,5);return e+$t(i?"translate(41 37) rotate(-18) scale(.91)":"translate(32 32) rotate(-16) scale(1.31)",t)}var Sm=rt("M7 36C2 23 15 20 11 11Q17 12 18 18C24 11 23 9 22 3C36 10 35 21 32 24Q40 20 40 16C48 33 39 44 26 45Q14 47 7 36Z","#e7431d")+Fn("M10 34Q10 28 15 24L17 28C18 21 29 18 26 10Q35 19 27 30Q34 29 39 24Q39 42 24 44Q12 44 10 34Z","#ff9722")+Fn("M16 38Q15 32 24 24Q23 30 27 32L32 29Q33 42 24 44Z","#ffdf44")+Fn("M19 40 24 33 27 41 24 44Z",Xt)+pt(37,9,2,"#ffb33b")+pt(7,19,1.5,"#fff387"),Lv=$t("rotate(40 32 32)",rt("M27 19 38 19 36 62 32 66 27 63Z","ash")+Re("M30 37 30 61","#eda354",2)+wl(4,i=>$t("translate(0 "+4*i+")",rt("M26 40 38 37 38 41 26 44Z",i%2?"bronze":"ash",Qe,1.35)))+rt("M25 56 38 53 38 58 26 61Z","brass",hn,1.6)+rt("M20 15 44 15 40 30 36 35 27 35 23 31Z","ash")+$t("translate(18 -9) scale(.61 .7)",Sm)+rt("M20 17Q30 21 44 17L43 23Q32 26 21 23Z","bronze",Qe,2)+rt("M23 26Q31 29 41 26L40 31 24 31Z","brass",Qe,2)+Re("M25 20 32 21M27 28 32 29",Xt)),Dv=Re("M19 33C33 10 55 12 54 36",Qe,5)+Re("M19 33C33 10 55 12 54 36","#ffdd90",2.4)+$t("translate(26 26) rotate(37)",rt("M-15 -23 -7 -25 -6 -20 7 -20 9 -25 16 -24 15 -14 11 -11 11 11 15 14 16 24 8 24 6 20 -6 20 -7 25 -15 24 -16 14 -11 11 -11 -12 -15 -14Z","ash")+Re("M-12 -20V-16L-9 -14 M-12 20V15L-6 10","#ffcb75",2.4)+wl(6,i=>$t("translate(0 "+(i*4.4-11)+")",rt("M-14 -1Q-16 -6 -8 -5L11 -2Q16 -1 13 4L-11 1Z","flax","#834621",1.3)+Re("M-11 -3 -3 -2",Xt,1.4)))+Re("M-7 12 5 -12","#9c622e",4)+Re("M-7 11 5 -12","#ffe4a4",2.3))+rt("M51 37H57V46C56 65 31 63 32 46L34 39 43 48 37 48Q42 59 50 49Z","iron",Qe,2.2)+Re("M54 41Q56 56 43 57","#eefaf7",1.9)+pt(54,35,4.5,"brass",Qe,2)+pt(54,35,1.8,Qe),Uv=Re("M54 8 49 42",Qe,4)+Re("M54 8 49 42","#ffe3a3",1.9)+rt("M5 54Q19 17 53 5L56 8Q26 24 13 60Z","brass")+Re("M20 32Q34 14 53 7",Xt,1.8)+Re("M23 27 28 31M35 16 38 20M45 10 47 13",hn,3.4)+rt("M4 54 15 36 23 41 13 61 5 59Z","ash")+Re("M7 50 15 54M13 39 21 44M11 44 16 47","#ffcb60",2.6)+$t("rotate(10 49 44)",Re("M49 29V59",Qe,5)+Re("M49 29V59","#edbc59",2)+Zr(49,44,7,11,"wine",Qe,2.5)+Fn("M42 43Q43 33 49 33Q55 33 56 43Z","flax")+Re("M43 45H55",Xt,2)+pt(46,39,2,"white")),Nv=rt("M30 14C26 19 16 35 5 42Q9 56 38 57L58 47C47 41 42 27 37 15Z","jade")+Fn("M12 45 29 40 35 22 45 44 56 46 43 54 28 56Z","#1d515f")+Re("M16 33 37 55M24 24 49 49M35 20 50 40M44 30 20 51M38 23 11 43M51 39 34 56","#ffdb8c",2.2)+Re("M7 42Q30 60 57 45",Qe,7)+Re("M7 42Q30 60 57 45","#de933e",3.6)+[[8,44],[19,51],[33,54],[47,53],[56,47]].map(([i,e])=>pt(i,e,4.8,"iron",Qe,2)+pt(i-1,e-1.5,1.6,Xt)).join("")+Re("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18",Qe,6)+Re("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18","#ffd27a",3)+rt("M26 13 39 12 40 19 26 21Z","wine",Qe,2)+Re("M28 15 36 14","#ff9163"),bm=$t("rotate(36 32 32)",Re("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25",Qe,5)+Re("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25","#baa64d",2.9)+[[30,42,-60],[34,46,54],[36,35,18],[23,35,-42],[27,29,-4],[41,33,56],[18,30,-76],[32,23,-41],[33,19,40],[45,25,-4]].map(([i,e,t])=>$t("translate("+i+" "+e+") rotate("+t+")",rt("M0 1Q-11 -8 0 -19Q11 -10 0 1Z","pine","#1b3527",1.9)+Re("M-1 -5 0 -15","#c9eb8c",1.7))).join("")+[[31,6],[15,18],[44,15]].map(([i,e])=>$t("translate("+i+" "+e+")",pt(0,0,4,"plum",Qe,1.3)+pt(-3,5,4,"plum",Qe,1.3)+pt(3,4,3,"#f7aada",Qe,1.1)+pt(-1,2,1.7,Xt))).join("")+rt("M24 47 39 44 38 51 26 54Z","bronze",hn,1.9)+Re("M26 49 35 47",Xt,1.8));function rd(i){return Re(i,Qe,10)+Re(i,"#b83c3e",7)+$t("translate(-.65 -1)",Re(i,"#ff895e",5))+'<g stroke-dasharray="1 4">'+Re(i,"#a64031",6)+"</g>"+$t("translate(-1 -2)",Re(i,"#ffc787",1.6))}var kv=rt("M11 26H52Q62 45 45 56Q31 62 17 56Q3 46 11 26Z","bronze")+Fn("M13 32Q21 56 44 53L40 56Q9 62 10 33Z","#873025")+Re("M10 40Q28 47 53 40","#663224",6)+Re("M10 40Q28 47 53 40","#ffe598",2.3)+Zr(31,26,24,10,"bronze",Qe,2.5)+Zr(31,24,22,8,Qe,"#ffbf6f",2)+rd("M13 24C18 4 38 8 40 23")+rd("M24 24C39 8 58 21 51 36Q48 41 44 37")+rd("M8 46C-1 18 22 14 28 26");function Sl(i,e){let t=e?"bronze":i?"reef":"sea",n=e?"roast":i?"reef":"iron";return $t("translate(32 32) rotate(-39)",rt(i?"M-8 -7 -5 -20 9 -10 18 -11 12 -4 -7 -1M-13 5 -14 14 0 9M5 9 7 17 15 8":"M-9 -6 -8 -15 6 -8M-8 6 -13 12 0 8",t,Qe,2.2)+rt("M-19 -2 -35 -11 -31 0 -35 11 -19 3Z",t,Qe,2.4)+Re("M-31 -6 -23 0 -31 6",i?"#ffca62":"#b2dbe1",1.5)+rt(i?"M-24 -3C-8 -11 12 -23 28 -8L34 1Q22 18 0 12L-24 3Z":"M-24 -2Q9 -24 34 -1L33 2Q8 19 -24 2Z",n)+Fn(i?"M-23 -2Q15 -24 32 -1Q4 -12 -23 2Z":"M-23 -1Q11 -22 33 0Q9 -7 -22 2Z",e?"#a54524":i?"#c23c30":"sea")+Fn(i?"M-18 3Q13 10 30 2Q14 20 -18 3":"M-14 3Q13 6 29 3Q13 14 -14 3",e?"#ffd676":"#ffefd0")+(e?Re("M-11 -4 -8 5M-3 -7 1 7M6 -8 10 6","#72301f",3.3)+Re("M-9 -4 -7 2M-1 -6 2 4M8 -7 11 4","#ffe692",1.5):i?Re("M-18 -2Q-4 -6 13 -6M-19 1Q2 -2 12 -1","#ffdf63",2.1)+Re("M30 5q-2 10 -12 11M31 5q0 9 -6 12","#f5aa52",1.9):Re("M-16 -2Q0 -9 14 -7","#79ecff",2.8)+Re("M-12 0 10 -3","#fffde8",2.1)+wl(5,s=>pt(-10+s*5,1.9,1.1,"#578189")))+rt("M13 -8Q9 0 16 8L20 7Q13 2 15 -7",e?"#ffc76d":Xt,i||e?hn:"#294556",1.3)+rt("M11 1 -1 9 3 3Z",t,i||e?hn:"#284763",1.5)+pt(23,-2,5.3,e?"#ffc15a":Xt,Qe,1.4)+pt(23.5,-2,3.4,"#17202c")+pt(22,-3.2,1.3,"white")+Re("M29 2 33 1",Qe,1.6)+Re("M-5 "+(i?"-10Q6 -15 16 -13":"-8Q5 -12 14 -9"),Xt,1.6))}var Fv=["M24 30C3 22 1 40 12 37","M40 31C59 23 62 41 52 37","M26 33C-3 42 14 60 19 49","M39 33C65 46 49 55 46 48","M30 33C17 55 30 62 31 53","M34 33C35 53 48 60 51 56"].map((i,e)=>Re(i,Qe,10)+Re(i,e<2?"#b84056":"#e16464",6.4)+$t("translate(-.5 -1.3)",Re(i,"#ffad81",2))).join("")+rt("M19 28C8 9 24 1 34 4Q55 10 45 29Q48 41 33 41Q17 42 19 28Z","rose")+Fn("M18 25Q15 9 32 7Q19 16 22 26Z","#ffa473")+Re("M21 16Q25 9 32 10","#ffdfb6",3)+[23,39].map(i=>pt(i,29,5.3,"brass","#662438",2)+Zr(i,29,3.6,1.9,Qe)+pt(i-1,28,1,Xt)).join("")+[[28,14],[33,13],[19,21],[43,19],[16,42],[12,46],[41,46],[26,50],[53,44]].map(([i,e])=>pt(i,e,1.6,"#ffc399")).join(""),Bv=pt(31,34,22,"pearl",Qe,3)+Re("M12 36Q11 21 25 16","#fff6da",2.6)+Fn("M17 44Q30 58 48 42Q34 62 17 44","#ffc49b")+Zr(24,25,6,5,"white")+pt(18,34,2,Xt)+jh(48,12,10)+jh(56,22,4),Ov=$t("translate(32 32) rotate(42)",rt("M-3 36V-28L0 -38 3 -28 3 36Z","flax")+wl(3,i=>$t("translate(0 "+(i*17-19)+") rotate("+(i%2?-9:6)+")",rt("M-11 5 -16 0 -13 -7 -4 -9 9 -7 15 -3 13 6 6 10 -6 9Z","wine")+Fn("M-14 0 -12 -6 -4 -8 9 -6 13 -2 5 2 -9 3Z","roast")+Re("M-10 -4 -5 -5 2 -4",Xt,1.8)+Re("M-7 5 -5 8M1 4 3 8M8 2 10 5","#72232a",2.3)+pt(-9,0,2,"#ffbea1",hn,1)+pt(-3,0,1.7,"#ffc994",hn,.9)+(i<2?Fn("M-6 9 -13 5 0 7 13 3 9 10Z","pine"):"")))),wm=[0,1,2,3].map(Pv),zv={coin:wm[2],torch:Lv,line:Dv,rod:Uv,net:Nv,bait:kv,thyme:bm,fish:Sl(!1,!1),mullet:Sl(!0,!1),octopus:Fv,pearl:Bv,grilled:Sl(!1,!0),roast:Sl(!0,!0)+$t("translate(25 30) scale(.51)",bm),skewer:Ov},Tm=Object.fromEntries(Object.entries(vl).map(([i,e])=>[i,'<linearGradient id="@'+i+'" x1=".18" y1="0" x2=".61" y2="1">'+e.map((t,n)=>'<stop offset="'+[0,.31,.72,1][n]+'" stop-color="'+t+'"/>').join("")+"</linearGradient>"]));Tm.pearl='<radialGradient id="@pearl" cx=".38" cy=".29" r=".74"><stop stop-color="#fffef3"/><stop offset=".29" stop-color="#ffe5db"/><stop offset=".57" stop-color="#f7a3a2"/><stop offset=".82" stop-color="#a05680"/><stop offset="1" stop-color="#e0a4d8"/></radialGradient>';var Vv=Re("M19 24V13Q19 5 32 5T45 13V24",Qe,10)+Re("M19 24V13Q19 5 32 5T45 13V24","#ce7e3f",5)+Re("M22 8Q27 4 39 7",Xt,2)+rt("M7 23Q13 12 51 17L58 48 52 56 12 58 5 52Z","ash",Qe,3)+rt("M11 25H51L50 53Q36 58 13 54Z","bronze",hn,2)+Re("M16 41V51L44 50","#f9ae5a",2)+rt("M6 18Q25 11 55 17L52 35Q30 46 7 34Z","bronze",Qe,3)+Re("M11 20Q25 16 49 19","#ffe299",2.4)+rt("M26 15H37L36 47 31 52 26 47Z","ash",hn,2)+rt("M21 29H41V42H21Z","brass",Qe,2.6)+Re("M27 35H35",hn,4)+pt(13,29,2.2,Xt)+pt(46,29,2.2,Xt),Hv=rt("M14 8 23 4Q33 16 41 4L51 9 57 24 48 32 50 53 32 60 13 53 16 32 6 23Z","bronze",Qe,3)+rt("M18 6Q32 20 46 6L44 18 32 26 20 18Z",Qe,hn,2)+rt("M14 8 21 5Q21 14 32 20Q44 13 43 5L51 9Q48 18 56 25L48 34 32 31 15 34 7 25Q16 20 14 8Z","brass")+Fn("M32 21 30 29 10 29 15 33 32 30 47 34 53 28 34 29Z","#924423")+Re("M12 25 18 19 25 23M37 22 45 19 48 22",Xt,2.7)+Re("M16 37 32 42 48 37M16 45 32 50 48 45",hn,5)+Re("M16 36 32 41 48 36M16 44 32 49 48 44M16 52 32 57 48 52","#ffcf72",2.8),Gv=rt("M12 9Q19 5 33 9L30 32Q35 37 50 40Q61 44 56 54L48 58 7 56 6 44 12 32Z","ash",Qe,3)+rt("M7 46Q31 51 57 47L56 54 48 58 7 56Z","bronze")+Re("M12 16 32 16M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48",hn,7)+Re("M12 15 32 15M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48","#eca052",4)+pt(21,36,4,"brass",hn,1.8)+Re("M9 50Q31 55 54 51","#ffda89",2),Wv=rt("M13 6H53Q60 7 59 20H9Q5 8 13 6Z","ash",Qe,3)+rt("M12 6H53Q44 7 49 33T40 57H11Q20 54 15 29T12 6Z","flax",Qe,3)+rt("M6 44H37Q35 53 42 57H10Q3 57 6 44Z","bronze",Qe,2.6)+Re("M21 16H40M22 23H41M23 30H33","#9b4d2b",3)+rt("M40 40 35 61 45 57 53 61 52 42Z","wine")+pt(46,41,11,"wine",Qe,2.3)+pt(46,41,7,"#98282b","#ff9b46",2.4)+jh(46,41,5),Xv=rt("M5 13 23 5 40 12 57 6 59 51 42 59 24 52 6 59Z","flax",Qe,3)+Fn("M7 37 16 27 27 29 39 37 48 31 57 17 58 50 42 58 23 50 7 57Z","jade")+Re("M23 7 24 52M40 13 42 57","#66492d",2.6)+Re("M8 35 16 26 27 29 38 36 48 30","#fff9ce",2.2)+Re("M14 21 22 24 33 18 46 33","#833d27",2.5)+Re("M39 28 53 42M39 42 53 28","#8a2422",7)+Re("M39 27 53 41M39 41 53 27","#f56037",3),qv=["wine","jade","brass"].map((i,e)=>$t("translate("+(6+e*18)+" 0)",rt("M0 54V"+(33-e*13)+"h14V54Z",i,Qe,2.8)+Re("M3 50V"+(36-e*13)+"h8",Xt,1.9))).join("")+rt("M4 53H60L56 59H6Z","bronze",Qe,2),Yv=pt(32,32,27,"brass",Qe,3)+pt(32,32,22,"jade",hn,2.5)+Re("M23 24C23 11 42 11 42 23C42 31 31 30 31 37",Qe,10)+Re("M23 23C23 10 42 10 42 22C42 30 31 29 31 36",Xt,6)+pt(31,46,4.6,Xt,Qe,1.9),Zv=$t("translate(-1 9) scale(1 .83)",Sl(!1,!1))+Re("M6 50Q11 45 18 50T30 50T42 50T55 50",Qe,7)+Re("M6 49Q11 44 18 49T30 49T42 49T55 49","#70ded7",4),jv=$t("translate(5 1) scale(1.12 1.11)",Sm)+Re("M10 46 54 56M54 46 10 56",Qe,10)+Re("M10 46 54 56M54 46 10 56","#c17939",5)+pt(10,55,4,"brass",hn,1.6)+pt(54,55,4,"brass",hn,1.6),Jv={...zv,bag:Vv,gear:Hv,sandals:Gv,journalOpen:Wv,places:Xv,skills:qv,info:Yv,Fishing:Zv,Cooking:jv},$v=0;function Jh(i,e){let t=i==="coin"&&e!=null?wm[Wh(e)]:Jv[i];if(typeof t!="string")throw Error("Missing icon "+i);let n=new Set(Array.from(t.matchAll(/#@(\w+)/g),r=>r[1]));return('<svg aria-hidden="true" viewBox="0 0 64 64"><defs>'+Array.from(n,r=>Tm[r]).join("")+'</defs><g stroke="none" stroke-linecap="round" stroke-linejoin="round">'+t+"</g></svg>").replaceAll("@","obol"+ ++$v+"-")}var Yn=i=>document.getElementById(i);function gn(i,e,t,n){let s=document.createElement(e);return s.className=t,n&&(s.textContent=n),i.append(s),s}function Kv(i,e,t,n=""){let s=gn(i,"button",n,e);return s.onclick=t,s}function nr(i,e,t){let n=gn(i,"span","mini");n.innerHTML=Jh(e,t)}function Am({account:i,world:e,player:t,travel:n,choose:s,say:r,away:o,clear:a,journal:c,menu:l,tip:h}){let u=i.life,d=Yn("ledger"),f=Yn("pages"),g=Yn("exchange"),x=Yn("stock"),m=Yn("receipt"),p=cm(u),_=null,v=null,y=null,b=Array.from(Yn("tabs").children),S={info:Yn("help"),journalOpen:Yn("journal"),gear:Yn("equipment")},T=window.matchMedia("(max-width: 720px), (max-height: 500px)"),C=[];for(let G of u.ground){let W=e.nav.nearest(G.point)??[0,.29];G.point=C.some(({point:[te,ve]})=>Math.hypot(te-W[0],ve-W[1])<.14)?nd(e.nav,W,C):W,C.push(G)}e.sites.sync(u);function M(){return v?(a(),g.hidden=!0,v=null,_==="bag"&&se(),h(null),!0):!1}function w(G){a(),T.matches&&G!=="bag"&&M(),_=G,y=null,d.hidden=!_,d.dataset.tab=G||"";for(let W of b)W.setAttribute("aria-expanded",W.id===_);for(let[W,te]of Object.entries(S))te.hidden=W!==_;f.hidden=!!S[_],d.scrollTop=0,se()}function A(){return _?y!==null?(y=null,se(),!0):(w(null),!0):!1}for(let G of b)G.innerHTML=Jh(G.id),G.title=G.getAttribute("aria-label"),G.setAttribute("aria-controls","ledger"),G.onclick=()=>w(_===G.id?null:G.id);function I(G){v=G,w("bag"),g.hidden=!1,m.textContent="",x.scrollTop=0,ke()}Yn("putAway").onclick=M;function N(G){let W=_o(u,G);if(!W.error){let ve=p.invalid();ve&&(F(),r(ve)),i.save(),e.sites.sync(u)}let te=!!G.shop;return W.error&&te?m.textContent=W.error:(m.textContent="",(W.error||W.text)&&r(W.error||W.text,null,te?"Trade":"Game")),_e(),W}function F(){return p.job?(p.cancel(),_==="skills"&&se(),!0):!1}function z(G,W,te=!1){let{error:ve}=p.start({spot:G,dish:W,once:te},n.snapshot.at/qr);if(ve){W?m.textContent=ve:r(ve);return}M(),_==="skills"&&se()}function D({id:G,verb:W}){W==="fish"&&z(G),W==="trade"&&I(G),W==="cook"&&I("hearth"),W==="pickup"&&N({type:"pickup",index:e.targets.get(G).index})}function Q(G){if(G.error)r(G.error);else{i.save();let W=G.caught||G.cooked,te=G.quantity??1,ve=Tt[W],ue=ve.name.toLowerCase(),xe=G.caught?"catch":"cook",lt=ut=>{let L=/^[aeiou]/.test(ue)?"an":"a",E=ut===1?L+" "+ue:ut+" "+(ve.plural||ue+"s");return"You "+xe+" "+E+"."};r(lt(te),null,"Game",{key:W,quantity:te,summary:lt}),G.pearl&&r("You find a rose pearl."),G.up&&r(G.skill+" is now level "+G.level+"."),G.reason&&r(G.reason)}se()}function B(G){for(let W of p.advance(n.snapshot.at/qr))Q(W);e.sites.update(G,u,t(),p.job,p.progress(n.view.at/qr))}function re(G,W){if(o()){r("Return to the dock first.");return}s({id:G,verb:W}),T.matches&&w(null)}function le(G,W,te,ve,ue,xe=!1){vm(G,{title:W,hint:te,actions:ve,primary:ue,confirmTouch:xe,menu:l,tip:h})}function be(G,W){T.matches&&w(null),r(G,W)}function Me(G){let W=Tt[G];return{label:"Examine",run:()=>{let te=W.about+(W.food?" +25% Fishing XP for "+W.food+" catches.":"");v?m.textContent=te:be(te,W.name)}}}function Ne(G){return Object.entries(en).filter(([,W])=>!G||W.gear.includes(G)).map(([W,te])=>({label:"Fish",name:te.name,run:()=>re(W,"fish")}))}function Z(){let G=gn(f,"div","pack");function W(te,ve){y=null,N({type:"move",index:te,to:ve})}u.bag.forEach((te,ve)=>{let ue=gn(G,"button","slot");if(ue.setAttribute("aria-pressed",y===ve),ue.ondragover=de=>de.preventDefault(),ue.ondrop=de=>{de.preventDefault();let Fe=de.dataTransfer.getData("application/x-obol");Fe!==""&&u.bag[+Fe]&&W(+Fe,ve)},te&&(nr(ue,te.id,te.qty),te.qty>1&&gn(ue,"b","",te.qty)),y!==null){ue.onclick=()=>W(y,ve),ue.setAttribute("aria-label","Move to slot "+(ve+1));return}if(!te){ue.setAttribute("aria-label","Empty slot "+(ve+1));return}let{id:xe,qty:lt}=te,ut=Tt[xe];ue.draggable=!0,ue.ondragstart=de=>{h(null),de.dataTransfer.setData("application/x-obol",String(ve))};let L=de=>()=>{u.bag[ve]?.id===xe&&N({type:de,index:ve,point:de==="drop"?nd(e.nav,n.view.point,u.ground):void 0})},E=yo[v],J=E?.buys[xe]!=null,ce=!o()&&ut.food,ge=!o()&&Object.values(en).some(de=>de.catch===xe),ae=()=>{let de=[];return E?[...J?fe(xe,!0):[],Me(xe)]:(ut.slot&&de.push({label:"Equip",run:L("equip")}),o()||(ce&&de.push({label:"Eat",run:L("eat")}),de.push(...Ne(xe)),ge&&de.push({label:"Go to grill",run:()=>re("hearth","cook")})),de.push({label:"Move",run:()=>{y=ve,se()}}),o()||de.push({label:"Drop",run:L("drop")}),de.push(Me(xe)),de)},Ve=ut.name+(lt>1?" \xD7 "+lt:"");if(E){let de=Ve+" \xB7 "+(J?fe(xe,!0)[0].name:"Not traded here");le(ue,Ve,de,ae,()=>{let Fe=ue.getBoundingClientRect();h(de,Fe.left,Fe.top)})}else{let de=ut.slot||ce||ge?ae()[0]:null;le(ue,Ve,de?de.label+" \xB7 "+Ve:Ve,ae,de?.run)}})}function $(){let G=Yn("worn");G.replaceChildren();let W=i.look||tr;for(let[ve,ue]of[["outfit","gear"],["shoes","sandals"]]){let xe=gn(G,"div","trip");nr(xe,ue),gn(xe,"span","label",oi[ve][W[ve]??tr[ve]])}let te=gn(G,"div","tools");for(let ve of Object.values(u.equipment)){if(!ve)continue;let{id:ue}=ve,xe=Tt[ue].name,lt=gn(te,"button","slot");nr(lt,ue);let ut=()=>N({type:"unequip",id:ue});le(lt,xe,"Remove \xB7 "+xe,()=>[{label:"Remove",run:ut},Me(ue)],ut)}for(let ve of["line","rod","net"]){if(!Qn(u,ve))continue;let ue=gn(te,"button","slot");nr(ue,ve);let xe=Tt[ve].name;le(ue,xe,xe,()=>[...o()?[]:Ne(ve),Me(ve)])}}function k(){let G=gn(f,"div","levels");for(let W of wu){let te=u.xp[W],ve=Ca(te),ue=gn(G,"button","level");nr(ue,W),gn(ue,"span","",String(ve));let xe=W+" \xB7 "+ve,lt=xe+" \xB7 "+te+" / "+Yd(ve+1)+" XP";le(ue,xe,lt,()=>{let ut=[];return o()||(p.job&&(p.job.spot?"Fishing":"Cooking")===W&&ut.push({label:P(),run:F}),W==="Fishing"&&ut.push(...Ne()),W==="Cooking"&&ut.push({label:"Go to grill",run:()=>re("hearth","cook")})),ut.push({label:"Check XP",run:()=>be(lt+(W==="Fishing"&&u.fed?" \xB7 +25% for "+u.fed+" catches":""))}),ut})}}function X(){function G(W,te,ve,ue){let xe=Kv(f,"",()=>re(W,te),"trip");xe.disabled=o(),xe.dataset.place=W,nr(xe,ue),gn(xe,"span","label",ve)}u.shrine&&G("arch","inspect","Bell arch","places"),G("hearth","cook","Quayside grill","grilled");for(let[W,te]of Object.entries(en))G(W,"fish",te.name,te.catch);for(let[W,te]of Object.entries(yo))G(W,"trade",te.name,{fish:"rod",fruit:"thyme",counter:"skewer"}[W]);u.ground.forEach((W,te)=>G("drop"+te,"pickup",Tt[W.id].name+" \xD7 "+W.qty,W.id))}function fe(G,W){let te=v,ve=Tu(u,te,G,W),ue=W?Qn(u,G):Tt[G].stack?5:1;return(ue>1?[1,ue]:[1]).map(xe=>{let lt=xe*ve;return{label:(W?"Sell ":"Buy ")+(W&&xe>1?"all":xe),name:lt?lt+" obol"+(lt===1?"":"s"):"Free",run:()=>{te===v&&N({type:W?"sell":"buy",shop:te,id:G,qty:xe})}}})}function ye(){let G=yo[v],W=gn(x,"div","wares");for(let te of Object.keys(G.stock)){let ve=gn(W,"button","slot");nr(ve,te);let ue=Tt[te].name,xe=fe(te,!1)[0],lt="Buy "+ue+" \xB7 "+xe.name;le(ve,ue,lt,()=>[...fe(te,!1),Me(te)],xe.run,!0)}}function he(){let G=gn(x,"div","wares");for(let[W,te]of Object.entries(br)){let ve=Tt[W].name,ue=Mr(u,null,W),xe=gn(G,"button","slot");ue&&xe.classList.add("unavailable"),nr(xe,W);let lt=()=>z(null,W,!0),ut="Cook "+ve+(ue?" \xB7 "+ue:"");le(xe,ve,ut,()=>[{label:"Cook one",run:lt},{label:"Cook all",run:()=>z(null,W)},{label:"Recipe",run:()=>{m.textContent="Level "+te.level+" \xB7 "+Object.keys(te.cost).map(L=>Tt[L].name).join(" + ")}},Me(W)],lt,!0)}}function ke(){if(!v)return;let G=x.scrollTop;x.replaceChildren(),Yn("ledgerTitle").textContent=v==="hearth"?"Quayside grill":yo[v].name,Yn("pocket").hidden=v==="hearth",Yn("pocket").innerHTML=Jh("coin",Qn(u,"coin"))+Qn(u,"coin"),v==="hearth"?he():ye(),x.scrollTop=G}function se(){if(!_)return;h(null);let G=d.scrollTop;y!==null&&!u.bag[y]&&(y=null),f.replaceChildren(),_==="bag"&&Z(),_==="gear"&&$(),_==="skills"&&k(),_==="places"&&X(),_==="journalOpen"&&c(o()),d.scrollTop=G}function P(){return p.job?p.job.spot?"Stop fishing":"Stop cooking":null}function _e(){se(),ke()}return w(T.matches?null:"bag"),{update:B,stop:F,arrive:D,close:M,collapse:A,refresh:_e,get working(){return P()}}}var ji="#68412b",ir="#e4ac51",sr="#ffe3b7",$h="#275f62",Qv="#ad4932";var Kt=Et(422),ai=i=>i[Math.floor(Kt()*i.length)];function Qh(i){let e=new Map;return{leaf(t,n,s,r,o,a,c,l){e.has(l)||e.set(l,[]);let h=[t,n,s],u=[t+o*K(r),n+c,s+o*U(r)],d=[t+.45*o*K(r),n+c*.48+a*.48,s+.45*o*U(r)];for(let f of[-1,1]){let g=[d[0]-f*a*U(r),d[1]-a*.65,d[2]+f*a*K(r)];e.get(l).push(h,d,g,d,u,g)}},finish(){for(let[t,n]of e)st(i,t,n)}}}function Kh(i,e,t,n,s=1){let r=Qh(i);for(let o=0;o<15;o++){let a=o*2.4,c=(.16+Kt()*.46)*s,l=(.17+Kt()*.44)*s,h=e+l*U(a),u=n+l*K(a);me(i,"#585c20",[e,t-.1*s,n],[h,t+c,u],s*.021,s*.009,4);for(let d=0;d<9;d++){let f=.32+Kt()*.7;r.leaf(e+f*(h-e),t+f*c,n+f*(u-n),a+d*2.4,.24*s,.072*s,s*(Kt()-.34)*.29,ai(["#788035","#99a349","#405a29"]))}for(let d=0;d<4;d++){let f=d*1.57+a,g=ai(["#b62c54","#e34667","#ef6984","#c93979"]);for(let x=0;x<3;x++)r.leaf(h+U(f)*s*.1,t+c,u+K(f)*s*.1,x*2.094+f,.117*s,.062*s,.1*s,g)}}r.finish()}function eu(i,e,t,n){let s=j(i,e,0,t);s.scale.setScalar(n);let r=Qh(s),o="#715038";ri(s,o,[[0,.36,.31],[.3,.22,.21,.055],[1.07,.168,.19,.24,.09],[1.7,.19,.15,-.03,.04],[2.48,.1,.09,.12,.1]],8);for(let a=0;a<7;a++){let c=a*2.4,l=U(c),h=K(c),u=1+Kt()*.49;Pt(s,a%2?o:"#886043",[[.65*l,.024,.65*h],[.19*l,.24,.18*h],[.24+.129*l,1.1,.075+.14*h],[.11*l,1.57,.09*h]],.09,.046,5);let d=[u*l,2.3+Kt()*.71,u*h];Pt(s,o,[[0,1.58,.04],[l*.52,1.87,h*.54],[l*1.03,2.02+Kt()*.14,h*.96],d],.145,.055,6);for(let f=0;f<4;f++){let g=c+1.75*f,x=f?.48:0,m=d[0]+x*U(g),p=d[2]+x*K(g),_=d[1]+Kt()*.45;ee(s,ai(["#576636","#66743b","#788443"]),m,_,p,.64,.43,.58).rotation.set(g,.4*f,c*.17),ee(s,ai(["#8b984d","#98a454","#b0af65"]),m-.1,_+.275,p,.59,.347,.56).rotation.y=g;for(let y=0;y<35;y++){let b=y*2.4+g,S=Kt()*1.9-1,T=Math.sqrt(1-S*S),C=m+.42*T*K(b),M=_+.11+S*.4,w=p+.42*T*U(b);r.leaf(C,M,w,b,.21+Kt()*.22,.076,(S-.16)*.32,S>0?ai(["#a2ad64","#b7bb71","#859452"]):ai(["#68773c","#819047","#485d37"]))}}}for(let a=0;a<4;a++){let c=.61*K(a*1.57),l=3.22+Kt()*.33,h=.61*U(a*1.57);ee(s,"#91a053",c,l,h,.8,.56,.71);for(let u=0;u<62;u++){let d=u*2.4,f=Math.sqrt(Kt());r.leaf(c+.63*f*K(d),l+.44*Math.sqrt(1-f*f),h+.55*f*U(d),d,.27,.091,.18-.21*f,ai(["#869447","#aec16b","#abb763"]))}}r.finish()}function tu(i,e){oe(i,ji,0,.5,0,.138,1,.092,7);let t=Qh(i);for(let n=0;n<10;n++){let s=n/10,r=.5*(1-s*s)+.06,o=.84+(e-1)*s;ee(i,s<.4?"#364f35":"#526936",0,o,0,r,e*.131,r).rotation.y=n;for(let a=0;a<18;a++){let c=a*2.4+n;t.leaf(r*.69*K(c),o,r*.69*U(c),c,r*.38,.116,e*.108,ai(["#667d45","#536a37","#405a32"]))}}t.finish()}function Em(i,e,t,n,s,r){let o=ai([$h,"#406866","#82412c","#4b6c75"]);for(let c=0;c<4;c++){let l=c%2?n:e,h=j(i,0,0,0,c*Te/2),u=j(h,0,0,(c%2?e:n)/2),d=Math.max(1,Math.floor(l/2.8));for(let f=0;f<d;f++){let g=c?(f+.5)*l/d-l/2:e*.225;if(!c&&(f||s%4===0||e<4.7))continue;let x=j(u,g,t>4.8?3.55:2.32,.015);(s+f*2+c)%3!==1&&r.windowAt(x),H(x,"#392923",0,0,0,1.03,1.22,.07);for(let m of[-1,1]){H(x,sr,m*.555,0,.024,.098,1.3,.159),H(x,ji,m*.22,0,.049,.051,1.21,.05);let p=j(x,m*.59,0,.123,m*(-.19-Kt()*.49));for(let _=0;_<4;_++)H(p,o,m*(.063+_*.115),0,0,.108,1.15,.07);for(let _ of[-1,1])H(p,ji,m*.244,.388*_,.04,.475,.065,.056)}H(x,"#c9a57c",0,.635,.08,1.32,.11,.27),H(x,sr,0,-.63,.091,1.36,.131,.36),(s+f+c)%3===0&&(H(x,Qv,0,-.444,.195,.93,.278,.25),Kh(x,0,-.315,.202,.52))}if(c%2===0){for(let f=-e/2+.2;f<e/2;f+=.58)H(u,ji,f,t-.195,.145,.128,.175,.41);H(u,ji,0,t-.088,.095,e+.23,.113,.258)}for(let f=0;f<l*1.9;f++){let g=(Kt()-.5)*(l-.5),x=.38+Kt()*.53;H(u,ai(["#a75037","#bb6744","#be7551"]),g,x,.025,.09+Kt()*.27,.043+Kt()*.117,.005+f*42e-5)}}let a=j(i,-Math.min(.195*e,e/2-1.36),0,n/2);for(let c of[-1,1]){for(let l of[.83,2.46]){H(a,"#493932",.602*c,l,.171,.544,.069,.03);for(let h of[.43,.79])ee(a,ir,h*c,l,.193,.034)}oe(a,"#4e3120",c*.196,1.552,.162,.128,.028,.128,12).rotation.x=Te/2;for(let l=0;l<9;l++){let h=u=>[c*.196+.082*U(u*Ie/9),1.47+.101*K(u*Ie/9),.241];me(a,ir,h(l),h(l+1),.016,.016,4)}}if(H(a,o,0,3.08,.36,2.12,.113,.042),H(a,ir,0,3.08,.397,.173,.173,.04).rotation.z=Te/4,s%3===1){let c=j(i,e*.41,0,n*.5+.27);Pt(c,ji,[[0,0,0],[-.17,1.6,0],[0,2.8,0],[-.48,t-.36,0],[-2.35,t-.42,0]],.056,.018,5);for(let l=0;l<7;l++)Kh(c,-.41*l,t-.75-.42*U(l*.8),0,.61)}}function Cm(i,e){for(let t=-5;t<=5;t++){let n=t*.311,s=t%2?e:"#ffe3b8",r=[],o=(c,l)=>[n+c*.1555,2.74-Math.abs(l)*.082-.084*U(Math.abs(l)*Te/5),l*.2],a=(c,l,h,u)=>r.push(c,l,h,c,h,u);for(let c=-5;c<5;c++)a(o(-1,c),o(1,c),o(1,c+1),o(-1,c+1));for(let c=0;c<6;c++){let l=u=>[n+.1555*(u/3-1),2.123-.109*U(u*Te/6),1.016],h=u=>[n+.1555*(u/3-1),2.33,1];a(h(c),h(c+1),l(c+1),l(c)),me(i,"#efb767",l(c),l(c+1),.009,.009,4)}st(i,s,r)}for(let t of[-1,1]){me(i,ji,[-1.76,2.29,t*.982],[1.76,2.29,t*.982],.04);for(let n of[-1,1]){me(i,ji,[1.426*t,2.24,.661*n],[1.68*t,2.29,.977*n],.037);for(let s=0;s<3;s++)oe(i,"#d9aa68",1.43*t,2.15+.034*s,.658*n,.066,.026,.066,8)}}}function rr(i,e,t,n=1){let s=j(i,e,0,t);s.scale.setScalar(n);let r=(o,a,c)=>[a*U(o),c,a*K(o)];for(let o=0;o<14;o++){let a=o*Ie/14,c=a+.438,l=(h,u,d,f)=>[r(a,h,u),r(c,h,u),r(c,d,f),r(c,d,f),r(a,d,f),r(a,h,u)];st(s,ai(["#97572c","#b37239","#c8884e"]),[...l(.365,0,.43,.52),...l(.43,.52,.365,1.04)])}oe(s,ji,0,.52,0,.354,1.024,.354,14),oe(s,"#794629",.16,1.058,0,.055,.026,.053,8);for(let o=0;o<7;o++){let a=j(s,0,0,0,(o+.25)*Ie/7);for(let c of[.31,.77])H(a,"#a07c55",0,c,.414,.037,.034,.018)}for(let o of[.093,.31,.77,.967])oe(s,"#484345",0,o,0,.384+.124*Math.min(o,1.04-o),.065,void 0,14);for(let o=-2;o<=2;o++)H(s,"#b57b44",0,1.04,o*.124,Math.sqrt(.47-(o*.25)**2),.021,.116)}function Ss(i,e,t,n,s){for(let r=0;r<3;r++){let o=Array.from({length:19},(a,c)=>[e+U(c*Ie/18)*s,t+r*.036,n+K(c*Ie/18)*s]);Pt(i,"#d3a161",o,.024,.023,5)}}function or(i,e,t,n=3.31){let s=j(i,e,0,t);for(let[r,o,a,c]of[[.12,.419,.24,"#d6ad7c"],[.29,.363,.104,sr],[.393,.315,.12,$h],[n-.31,.299,.144,$h],[n-.18,.371,.096,sr],[n-.067,.424,.127,"#d2a46c"]])H(s,c,0,r,0,o*2,a,o*2);oe(s,"#d7bc93",0,n/2,0,.273,n-.544,.231,14);for(let r=0;r<12;r++){let o=r*Ie/12;me(s,sr,[.264*U(o),.45,.264*K(o)],[.233*U(o),n-.39,.233*K(o)],.037,.031,5)}for(let r of[.49,n-.456])oe(s,ir,0,r,0,.313,.043)}function Rm(i,e){let t=j(i,0,0,0,-e*.36);oe(t,"#ad8d65",0,.15,0,.265,.3,.205,8),oe(t,ji,0,1.745,0,.052,3.46,.044,8),ee(t,ir,0,3.527,0,.093,.158,.093),me(t,ir,[-.077*e,3.29,0],[1.08*e,3.29,0],.039);for(let s=0;s<8;s++){let r=(h,u)=>[e*(.119+.111*h),3.308-u,.044*K(h*Te/2)],o=r(s,0),a=r(s+1,0),c=r(s,1.61-Math.abs(4-s)*.082),l=r(s+1,1.61-Math.abs(3-s)*.082);st(t,s%2?"#235985":"#21547f",[o,a,c,c,a,l]);for(let[h,u]of[[o,a],[c,l]])me(t,ir,h,u,.019,.019,4)}let n=j(t,e*.56,2.56,0);for(let s of[-1,1]){H(n,"#ffdb80",0,0,s*.055,.166,.166,.021).rotation.z=Te/4;for(let r of[-1,1])for(let o=0;o<3;o++)ee(n,"#ffe19e",r*(.161+.035*o),.02+o*.073,s*.061,.132,.035,.016).rotation.z=r*.36}}function Im(i,e,t){let n=Qh(i);for(let s=0;s<110;s++){let r=Kt()*Ie,o=Math.sqrt(Kt()),a=e*o*U(r),c=t*o*K(r);if(s%3===0)ee(i,ai(["#b29b77","#ccb994","#bda983"]),a,.032,c,.096,.082,.15);else for(let l=0;l<8;l++)n.leaf(a,0,c,l*2.4,.087+Kt()*.18,.046,.128+Kt()*.25,ai(["#9da043","#997f2c","#c6b448","#758031"]))}n.finish()}function Pm(i){for(let e of[-3.33,-1.995,-.663,.663,1.995,3.33])or(i,e,0,4.07);H(i,$h,0,4.19,0,7.97,.239,.88);for(let e=-11;e<=11;e++)H(i,sr,.34*e,4.19,.464,.089,.248,.12);H(i,sr,0,4.426,0,8.24,.23,.99);for(let e of[-1,1]){st(i,"#b6593c",[[-4,4.53,.39*e],[4,4.53,.39*e],[0,5.76,.39*e]]);for(let t of[-1,1])me(i,sr,[0,5.78,e*.425],[4.14*t,4.487,e*.425],.138,.133,8)}for(let e=-2;e<=2;e++)ee(i,ir,e*.85,4.882,.404,.214,e===0?.286:.163,.065,!0)}var aa=class i extends _t{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new an;let n=this,s=t.color!==void 0?new Oe(t.color):new Oe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Hn,u=new O,d=new O,f=new O,g=new xt,x=new O(0,0,-1),m=new yt,p=new O,_=new O,v=new yt,y=new xt,b=this.camera,S=new xi(r,o,{samples:l,type:Ks}),T=new pn({name:c.name!==void 0?c.name:"unspecified",uniforms:Fh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=S.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=y,this.material=T,this.onBeforeRender=function(C,M,w){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),g.extractRotation(w.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),_.subVectors(d,x),_.reflect(u).negate(),_.add(d),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(u),b.lookAt(_),b.far=w.far,b.updateMatrixWorld(),b.projectionMatrix.copy(w.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(b.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=b.projectionMatrix;v.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14],m.multiplyScalar(2/m.dot(v)),I.elements[2]=m.x,I.elements[6]=m.y,I.elements[10]=m.z+1-a,I.elements[14]=m.w,n.visible=!1;let N=C.getRenderTarget(),F=C.xr.enabled,z=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(S),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(M,b),C.xr.enabled=F,C.shadowMap.autoUpdate=z,C.setRenderTarget(N);let D=w.viewport;D!==void 0&&C.state.viewport(D),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};aa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var jr=-.68;function iu(i,e,t){return jr+.056*U(1.45*i+.66*e-t*1.6)+.034*U(2.5*e-.75*i-t*1.95)+.016*K(4.1*i+2.9*e+t*2.3)}var od=13.5,ad=-4.35,Dm={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},clock:{value:0},reflection:{value:1},night:{value:0},stream:{value:0},wake:{value:new yt}},vertexShader:`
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
 }`};function eb(){let i=new sn(2,2,168,168),e=i.attributes.position,t=n=>24*n+52*n**7;for(let n=0;n<e.count;n++)e.setXY(n,Math.min(11.42,t(e.getX(n))),1.7*t(e.getY(n)));return i}function Um(i){let e=i.onBeforeRender;i.onBeforeRender=function(...t){this.material.uniforms.reflection.value>0&&e.apply(this,t)}}function Nm(i,e){let t=j(i);for(let s=-4;s<=4;s++){let r=75+1.34*U(s*4+.3),o=s*od+ad,a=.44+.105*K(s*3.72),c=j(t,r,-.53,o,s*2.17);ee(c,"#665e53",0,-.119,0,a*1.13,a*.91,a*.94,!0),ee(c,"#998770",-.032,.016,.014,a*.89,a*.79,a*.73).rotation.z=.21;for(let l=1;l<=3;l++){let h=l*2.38;ee(c,l%2?"#635a4d":"#807061",K(h)*a*1.31,-.026,U(h)*a*1.31,a*.48,a*.39,a*.33)}}Xe(t);let n=new aa(new sn(10,152,23,336),{textureWidth:576,textureHeight:336,shader:Dm,clipBias:.001,multisample:0});return Um(n),n.material.uniforms.stream.value=1,n.material.uniforms.night=e,n.rotation.x=-Te/2,n.position.set(75,-.53,0),i.add(n),n}function km(i,e){let t=new aa(eb(),{textureWidth:640,textureHeight:384,shader:Dm,clipBias:.001,multisample:0});return Um(t),t.material.uniforms.night=e,t.rotation.x=-Te/2,t.position.set(-16,jr,0),t.raycast=()=>{},t.geometry.computeBoundingSphere(),i.add(t),(n,s,r,o)=>{t.material.uniforms.reflection.value=ht((41-o.x)/11,0,1);let{clock:a,wake:c}=t.material.uniforms;a.value=n;let l=s.rotation.y;c.value.set(s.position.x,s.position.z,U(l)*r,K(l)*r)}}var Ji="#744128",ca="#c88243",Tl="#874420",la="#e8ae5b",Lm="#22435a",Al="#aa3524",nu="#ffedbd";function ha(i,e,t,n,s=1,r=!1){let o=j(i,e,jr,t,n),a=j(o);o.scale.setScalar(s);let c=[[-2.19,.018,.81],[-1.86,.374,.55],[-1.36,.628,.446],[-.65,.739,.407],[.27,.749,.401],[1.09,.69,.424],[1.68,.47,.487],[2.19,.095,.691],[2.35,.025,.93]];for(let l=1;l<c.length;l++){let[h,u,d]=c[l-1],[f,g,x]=c[l];for(let m of[-1,1]){let p=[0,-.393,h*.84],_=[0,-.393,f*.84];for(let[b,S,T]of[[.68,.41,Ji],[.87,.63,Tl],[.94,.73,ca],[.97,.8,Lm],[1,.93,Al],[1,1,la]]){let C=[u*b*m,-.393+(d+.393)*S,h*(.84+.16*S)],M=[g*b*m,-.393+(x+.393)*S,f*(.84+.16*S)];st(a,T,[p,_,C,C,_,M]),p=C,_=M}me(a,ca,p,_,.048);let v=[u*.94*m,.22,h*.954],y=[g*.94*m,.22,f*.954];st(a,Ji,[p,_,y,y,v,p]),st(a,"#be804c",[v,y,[0,.22,f*.954],[0,.22,h*.954],v,[0,.22,f*.954]]),me(a,Ji,[0,.223,h*.954],v,.009)}}for(let l of[-1,1])H(a,ca,0,.344,l*1.19,1.24,.086,.32),ee(a,nu,l*.325,.285,1.855,.056,.089,.133,!0),ee(a,Lm,l*.357,.287,1.864,.047,.068,.071);Pt(a,Tl,[[0,.57,-2.085],[0,1.176,-2.235],[0,1.304,-2.08],[0,1.235,-1.93]],.113,.041),Ss(a,0,.25,-.805,.213);for(let l of[-1,1]){for(let h of[-1.19,1.19])oe(a,la,l*.49,.391,h,.032,.017,.032,7),me(a,Ji,[l*.508,.241,h],[l*.554,.324,h],.036);for(let[h,u,d]of c.slice(2,-2))ee(a,la,l*(u+.01),d-.078,h*.98,.023)}if(r){for(let l=0;l<4;l++)oe(a,ca,0,.48+.041*l,0,.11,.031);for(let l=0;l<=9;l++){let h=u=>[(l/9-.5)*(2.9-u*.062),3.4-u*.269,.408*U(u*Te/8)+.05*u+.011];me(a,Ji,h(0),[h(0)[0],3.486,0],.019);for(let u=0;u<8;u++)me(a,"#d59c61",h(u),h(u+1),.009,.009,4)}oe(a,Tl,0,2,0,.083,3.8,.047),oe(a,la,0,3.85,0,.104,.114),me(a,Tl,[-1.75,3.42,0],[1.75,3.42,0],.045);for(let l=0;l<9;l++)for(let h=0;h<8;h++){let u=(d,f)=>[(d/9-.5)*(2.9-f*.062),3.4-f*.269,.408*U(f*Te/8)+.05*f];st(a,[Al,nu,nu][l%3],[u(l,h),u(l+1,h),u(l,h+1),u(l,h+1),u(l+1,h),u(l+1,h+1)])}for(let l of[-1,1])me(a,Ji,[0,3.74,0],[0,.651,l*2.11],.014),me(a,Ji,[1.45*l,3.42,0],[.64*l,.41,-.98],.014),me(a,Ji,[1.203*l,1.248,.4],[.56*l,.41,1.24],.014);st(a,Al,[[0,3.71,0],[0,3.48,0],[0,3.61,-.89]])}else for(let l of[-1,1])me(a,Ji,[.48*l,.39,-1.55],[.49*l,.394,.87],.024),H(a,la,.49*l,.395,1.09,.122,.045,.58);return Xe(a),o}function Fm(i,e){let{x:t,z:n}=i.position,s=i.rotation.y,r=(o,a)=>iu(t+o*K(s)+a*U(s),n-o*U(s)+a*K(s),e);i.position.y=(r(0,0)*2+r(0,-1)+r(0,1))/4,i.rotation.order="YXZ",i.rotation.z=(r(.5,0)-r(-.5,0))*.59,i.rotation.x=(r(0,-1)-r(0,1))*.43}function Bm(i){let e=j(i,0,.22,1.06),t=j(e);oe(t,Ji,0,1.42,0,.052,2.84,.031),oe(t,la,0,2.84,0,.065,.094);for(let r=0;r<3;r++)oe(t,ca,0,.2+r*.054,0,.066,.035);Xe(t);let n=j(e,0,0,.029);me(n,Tl,[-1.13,1.49,0],[.872,3.266,0],.032);for(let r=0;r<10;r++){let o=(a,c)=>{let l=a/10;return[-1.023+l*1.831,1.591+1.596*l*c,.232*U(c*Te)*U(Te*l*.76)]};for(let a=0;a<6;a++){let c=a/6,l=(a+1)/6;st(n,r%3?nu:Al,[o(r,c),o(r+1,c),o(r+1,l),o(r+1,l),o(r,l),o(r,c)])}}me(n,ca,[-1.03,1.588,0],[.818,1.588,0],.023),st(n,Al,[[.827,3.241,0],[.782,3.04,0],[1.362,3.122,.16]]),Xe(n);let s=0;return(r,o,a)=>{s=ht(s+(a?o:-o)*1.8,0,1),e.visible=s>0,e.scale.y=Math.max(.001,s*s*(3-2*s)),n.rotation.y=.423+.081*U(r*2)}}function Om(i,e,t){let n=new ul,s=new Hn(We(0,1,0),0),r=[...i.targets.values()].filter(h=>h.kind==="pickup"),o=[...i.talk,...r],a=[...i.targets.values()].map(h=>h.root);a.push(e);function c(h,u){n.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},t);let d=n.intersectObjects(a,!0);for(let f of d){let g=f.object;if(!g.visible||g.material.transparent&&!g.userData.targetId)continue;for(;g&&g!==e&&!g.userData.targetId;)g=g.parent;if(!g)continue;if(g===e)return{id:"self"};let x=i.targets.get(g.userData.targetId);if(x.root.visible)return x}}function l(h,u,d){if(n.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},t),!d){let g=n.intersectObjects(i.ground,!1)[0]?.point;if(g)return[g.x,g.z]}s.constant=d?-jr:0;let f=n.ray.intersectPlane(s,We());return f?[f.x,f.z]:null}return(h,u,d,f)=>{let g=l(h,u,f);if(!g)return[];if(f)return[{verb:"sail",label:"Sail here",point:g},{verb:"board",label:"Return to dock"}];let x=c(h,u);if(!x||x.kind==="mosaic"){let y=d?23:10;for(let b of o){if(!b.root.visible)continue;let S=We(b.point[0],b.root.position.y+(b.kind==="pickup"?.08:b.height*.53),b.point[1]).project(t),T=(S.x+1)*innerWidth/2,C=(1-S.y)*innerHeight/2,M=Math.hypot(T-h,C-u);M<y&&S.z<1&&c(T,C)===b&&(y=M,x=b)}}let m={verb:"walk",label:"Walk here",point:g};if(!x)return g[0]<-5.6&&!Ml(...g)?[{verb:"board",label:"Board",name:"Nikos\u2019s skiff"}]:[m];if(x.id==="self")return[{verb:"edit",label:"Edit character"},m];let p=(y,b)=>({verb:y,label:b,id:x.id,name:x.name}),_=x.verbs.map(y=>p(y,{talk:"Talk to",pet:"Pet",trade:"Trade at"}[y]??x.verb));if(x.kind==="pickup")for(let y of r)y!==x&&y.root.visible&&y.root.position.distanceTo(x.root.position)<.36&&_.push({verb:"pickup",label:"Take",id:y.id,name:y.name});x.kind&&x.kind!=="mosaic"&&(m.point=x.point.slice()),x.height&&(m.point=x.point.slice());let v=p("examine","Examine");return!_.length&&x.kind!=="mosaic"?_.push(v,m):_.push(m,v),_}}function tb(i,e,t,n,s){let r=Math.cos(t),o=Math.sin(t);return[n[0]+(i*r+e*o)/s,n[1]+(e*r-i*o)/s]}function ld(i){return{line:(n,s,r)=>{i.beginPath();for(let o of n)i.lineTo(...o);i.strokeStyle=s,i.lineWidth=r,i.stroke()},circle:(n,s,r,o,a,c=1)=>{i.beginPath(),i.arc(n,s,r,0,2*Math.PI),i.fillStyle=o,i.fill(),a&&(i.lineWidth=c,i.strokeStyle=a,i.stroke())}}}function zm(i,e){let t=i.getContext("2d"),n=i.width/2,{circle:s,line:r}=ld(t),o,a,c,l=nb(e),h=document.createElement("canvas");h.width=h.height=i.width;let u=h.getContext("2d");u.translate(n,n),ld(u).circle(0,0,n,"#15292b");for(let g=0;g<72;g++)u.rotate(Math.PI/36),u.fillStyle=g%3?"#aa8653":"#ffe0a0",u.fillRect(-1.5,190,3,g%3?6:11);function d(g,x,m,p,_,v){if(o=[g.x,g.z],a=x,c=_?6:8.4,t.save(),t.translate(n,n),t.rotate(x),t.drawImage(h,-n,-n),t.save(),s(0,0,182,"#569e9a","#eac17d",4),t.clip(),t.scale(c,c),t.translate(-g.x,-g.z),t.drawImage(l,-16,-80,144,160),t.save(),t.translate(e.boat.position.x,e.boat.position.z),t.rotate(-e.boat.rotation.y),t.beginPath(),t.ellipse(0,0,.72,1.94,0,0,Math.PI*2),t.fillStyle="#8a5031",t.fill(),t.strokeStyle="#ffe7a2",t.lineWidth=.16,t.stroke(),t.restore(),!_)for(let[y,b]of Object.entries(en)){t.save(),t.translate(...b.point),t.rotate(-x-.42);let S=y===Ra(v)?"#ffe180":"#f2ffef";t.fillStyle=S,t.strokeStyle="#16474a",t.lineWidth=.14,t.beginPath(),t.moveTo(-.56,-.32),t.lineTo(-.56,.32),t.lineTo(-.25,.1),t.quadraticCurveTo(.15,.48,.61,0),t.quadraticCurveTo(.15,-.48,-.25,-.1),t.closePath(),t.stroke(),t.fill(),t.restore()}for(let y of e.talk)s(...y.point,4.6/c,"#ffdc52","#492d1f",2.8/c);p.length&&(t.setLineDash([5/c,6/c]),r([o,...p],"#a03223",3.6/c),t.setLineDash([]),s(...p.at(-1),7/c,"#ba3924","#fff6cd",3/c)),t.restore(),t.save(),t.translate(0,-169),t.rotate(-x),s(0,0,21,"#8e3927","#efd294",2.5),t.fillStyle="#fff3c0",t.font="26px Cinzel",t.textAlign="center",t.fillText("N",0,9),t.restore(),t.rotate(-m),t.beginPath(),t.moveTo(0,18),t.lineTo(-12,-11),t.lineTo(0,-6),t.lineTo(12,-11),t.closePath(),t.lineWidth=4,t.strokeStyle="#162629",t.stroke(),t.fillStyle="#fffbe0",t.fill(),t.restore()}function f(g){let x=i.getBoundingClientRect(),m=(g.clientX-x.left)/x.width*i.width-n,p=(g.clientY-x.top)/x.height*i.height-n;return Math.hypot(m,p)>182?null:tb(m,p,a,o,c)}return{draw:d,pick:f}}function nb(i){let e=document.createElement("canvas");e.width=1440,e.height=1600;let t=e.getContext("2d"),{circle:n,line:s}=ld(t);t.scale(10,10),t.translate(16,80),t.fillStyle="#98a361",t.fillRect(_n.west,-80,134,160),t.fillStyle="#747849",t.fillRect(_n.east,-80,18,160),t.fillRect(_n.west,-80,116,12),t.fillRect(_n.west,68,116,12),t.lineJoin=t.lineCap="round";for(let[f,g]of Ta.entries())s(g,"#e5c58b",f<4?2.87:1.98);for(let[f,g,x,m]of Aa)t.fillStyle="#d9a33c",t.fillRect(f-x/2,g-m/2,x,m);for(let[f,g,x]of xo)s([[f,g-x/2],[f,g+x/2]],"#5d7638",1.13);let r=Array.from({length:161},(f,g)=>[Ft.x+.45*Math.sin((g-80)*.36)+.32*Math.cos((g-80)*.68),g-80]);s(r,"#799853",7),s(r,"#4a9e9e",5.64);for(let f of Ft.crossings)s([[70.5,f],[79.5,f]],"#864728",4.05),s([[70.5,f],[79.5,f]],"#dfac69",3.54);for(let[f,g,x,m]of i.landmarks??[])n(f,g,x,m,"#65482d",.1);let{west:o,east:a,north:c,south:l}=zt,h=a-o,u=l-c;t.lineJoin="round";for(let f=1;f<5;f++)s([[o-f*.43,-80],[o-f*.43,80]],"#a3d9b788",.093);t.fillStyle="#edd1a1",t.fillRect(o,c,h,u),t.strokeStyle="#734f3a",t.lineWidth=.15,t.strokeRect(o,c,h,u);for(let f=0;f<13;f++)t.fillStyle=f%2?"#bc8755":"#ce9962",t.fillRect(-10+f*.35,-4.72,.35,2.24);t.strokeRect(-10,-4.72,4.55,2.24);let d=[[o,c],[a,c],[a,l],[o,l]];s(d,"#936844",.77),s(d,"#d3ac7b",.47);for(let[f,g]of wa){let x=f===a;t.fillStyle="#e8c790",t.fillRect(f-(x?.59:1.97),g-(x?1.97:.59),x?1.18:3.94,x?3.94:1.18);for(let m of[-1,1])n(f+(x?0:m*2.14),g+(x?m*2.57:0),.49,"#e9c094","#a46949",.19)}for(let f of Xl)s(f,"#fff0c4",2.09);n(41,8.5,4,"#d79956","#926640",.26);for(let f of i.targets.values()){let[g,x]=f.point;if(t.save(),t.translate(g,x),f.kind==="house"||f.kind==="fruit"||f.kind==="fish"){let m=f.w-.17,p=f.d-.17;if(t.fillStyle="#ad5436",t.fillRect(-m,-p,m*2,p*2),t.strokeStyle="#753f2e",t.lineWidth=.13,t.strokeRect(-m,-p,m*2,p*2),t.fillStyle="#da8450",t.fillRect(-m+.08,-p+.08,m*2-.16,p-.08),f.kind==="house")s([[-m,-p],[0,0],[m,-p]],"#e8a062",.09);else for(let _=-m+.19;_<m;_+=.5)t.fillStyle="#ffe7b5",t.fillRect(_,-p,.22,p*2)}if(f.kind==="temple"){t.fillStyle="#cda876",t.fillRect(-4,-.68,8,1.36);for(let m=0;m<6;m++)n(m*1.33-3.33,0,.38,"#fff2c5","#9c7d5a",.1)}if(f.kind==="cypress"&&n(0,0,.62,"#596d3a"),f.kind==="banner"&&n(0,0,.25,"#235985","#f5d295",.083),f.id==="arch"){s([[-1.81,0],[1.81,0]],"#cc9560",.54);for(let m of[-1,1])n(m*1.8,0,.46,"#f8e5bd","#8d6032",.13)}f.id==="counter"&&(t.fillStyle="#397367",t.fillRect(-1.58,-.96,3.16,1.48)),f.kind==="tree"&&n(0,0,.93,"#889451","#626637",.13),f.kind==="fountain"&&(n(0,0,1.49,"#52a5a4","#976941",.16),n(0,0,1.22,"#61b6b5","#f6e0ae",.16),n(0,0,.45,"#ffeab0")),f.kind==="mosaic"&&n(0,0,1.44,"#ecd09d","#b8794e",.15),f.kind==="crate"&&(t.fillStyle="#ab784f",t.fillRect(-.42,-.42,.84,.84)),t.restore()}return e}function ib(i,e){let t=[],n=.08;for(let s of i.toLowerCase().match(/[a-z’]+|[.,!?…—]/g)??[]){if(!/[a-z]/.test(s)){n+=s===","?.14:.24;continue}let r=s.match(/[aeiouy]+/g)??["a"];for(let o of r){let a=e==="shout"?.29:.143+Math.min(2,s.length/5)*.056;t.push({at:n,length:a,round:/[ou]/.test(o),size:/[aou]/.test(o)?1:.67}),n+=a}n+=/^[bmp]/.test(s)?.075:.023}return s=>{let r=t.find(a=>a.at<=s&&s<a.at+a.length);if(!r)return[0,0];let o=U(Math.PI*(s-r.at)/r.length);return[o*r.size*(e==="quiet"?.44:e==="shout"?1.36:1),r.round?o:0]}}var Fi=i=>ht(i,0,1);function sb(i){let e=i.getObjectByName("Portrait"),t=e.children[0],n=t.geometry=t.geometry.clone(),s=n.attributes.position,r=i.userData.unit,o=e.userData.lips,a=[],c=[],l=new Mt,h=new Je(new Float32Array(o.length*6),3);l.setAttribute("position",h);for(let d=0;d<o.length-1;d++){let f=d*2;a.push(f,f+1,f+2,f+2,f+1,f+3)}l.setIndex(a);let u=new _t(l,new Bt({color:"#471e1c",side:Ht}));u.frustumCulled=!1,i.add(u);for(let d=0;d<s.count;d++){let f=s.getX(d),g=s.getY(d),x=s.getZ(d),m=g/r,p=Math.abs(f)/r,_=x/r,v=Fi((-m-86)/25)*Fi((_+12)/98),y=Fi((61-p)/31)*Fi((_-138)/11)*Fi((36-Math.abs(m+98))/15),b=Fi((_-119)/9)*Fi((m-17)/11)*Fi((70-m)/15)*Fi((p-15)/12);(v||y||b)&&c.push({i:d,x:f,y:g,z:x,jaw:v,lip:y,brow:b})}return{dispose(){n.dispose(),l.dispose(),u.material.dispose()},set(d,f,g,x){for(let m of c){let p=d*(m.jaw*14+m.lip*4);s.setXYZ(m.i,m.x*(1-m.lip*f*.24),m.y+r*(m.brow*(x*(m.x<0?1:.52)+6*Fi((78-Math.abs(m.x)/r)/46))+g*m.lip*(Math.abs(m.x)/r)*.22-p),m.z+r*(m.lip*f*5-m.jaw*d*1.5))}s.needsUpdate=!0,o.forEach(([m,p,_],v)=>{let y=U(Math.PI*v/(o.length-1)),b=m*(1-f*.26*y),S=p+r*(2+g*Math.abs(m)/r*.2);h.setXYZ(v*2,b,S,_+r*(4+f*6)),h.setXYZ(v*2+1,b,S-r*(d*22+3)*y,_+r*(5+f*6))}),h.needsUpdate=!0}}}function Vm(i){let e=new gs,t=new ys(-1,1,1,-1,.01,10),n=new Ui("#fff3d6",2.56);n.position.set(-3,4,5);let s=new Ui("#ffcd7f",3);s.position.set(2,1,-3),e.add(n,s,new xs("#fff8f2","#e2a080",1.72));let r=matchMedia("(prefers-reduced-motion: reduce)"),o,a,c,l,h,u,d,f,g,x,m;function p(){c?.dispose(),a?.removeFromParent(),l=c=a=u=null}function _(y,b,S){if(o||(o=new ia({canvas:i,antialias:!0,alpha:!0}),o.setSize(256,256,!1)),u!==y){p(),u=y,a=y.root.clone(),e.add(a),a.position.set(0,0,0),a.rotation.set(0,b.who==="you"?-.245:.245,0),l=a.getObjectByName("Head"),l&&(c=sb(l),h=l.getObjectByName("Lids"),m=l.userData.unit);let T=l?l.getWorldPosition(We()):We(0,.28,0),C=l?303*l.userData.unit*l.getWorldScale(We()).y:.302;Object.assign(t,{left:-C,right:C,top:C,bottom:-C}),t.position.set(T.x,T.y+.068,3),t.lookAt(T.x,T.y-(l?.075*C:0),0),t.updateProjectionMatrix()}x=b.mood,d=ib(b.silent?"":b.text,x),f=S,g=-1/0,v(S)}function v(y){if(!a||y-g<1/40||r.matches&&g>=f)return;g=y;let b=r.matches?0:y-f,[S,T]=d(b);if(l){let C=Math.max(0,1-Math.abs(y%3.77-.92)/.105);h.scale.y=m*(1-(r.matches?0:.968*C));let M=U(Fi(b*1.38)*Math.PI),w=x==="wary"||x==="smile";l.rotation.set(-.04+.025*U(b*3)+S*.047+(x==="down"?.23:x==="quiet"?.107:x==="shout"?-.16:0),.04*U(1.9*b)+(w?-.46*M:0),-.036+(x==="dry"?.13:0)),c.set(S,T,x==="smile"?1:x==="down"?-.45:0,(x==="dry"?-7:2)+M*(w?13:6))}else a.rotation.z=.055*U(b*2);o.render(e,t)}return{begin:_,update:v,release:p}}var rb={new:["Nikos","Speak to Nikos about the cat"],errand:["Thaleia","Take the coin to Thaleia"],story:["Thaleia","Tell Thaleia about Myrto"],refund:["Nikos","Return the coin to Nikos"],bowl:["bowl","Put a sardine in the cat\u2019s bowl"],watch:["bowl","Feed the cat before the first shift"],jar:[null,"The cat\u2019s meals are paid for till summer."],regulars:[null,"Nikos buys his own dinner here now."],hired:[null,"There\u2019s a stool for the new gull keeper."]};function su(i){let[e,t]=rb[i.breakfast];return{id:e,label:t,verb:e==="bowl"?"feed":"talk"}}var Hm=(i,e)=>({who:i,text:e}),Bi=i=>Hm("you",i),El=(i,e)=>({who:i,text:e,silent:!0}),rn=(i,e)=>({label:i,run:e,silent:!0});function Gm({account:i,sequence:e,choose:t,say:n,leave:s,save:r,world:o}){let a=i.life,c=rn("Leave.",s),l=(d,f=!1)=>{let g=_o(a,{type:"breakfast",choice:d,stall:f});o.sites.sync(a),r(),s(),n(g.error??g.text??su(a).label,a.credit?"Breakfast for One \xB7 Complete":"Breakfast for One")};function h(d,f){let g=rn("Ask about something else.",f),x=m=>Hm(d,m);if(d==="Nikos"&&a.breakfast==="new")return e([x("Here. Pay for the cat\u2019s breakfast tomorrow, would you? Don\u2019t say who sent it.")],[rn("Why can\u2019t you do it?",()=>e([Bi("Why can\u2019t you do it?"),x("I tried. Bought a mullet, left an extra coin on the scales. Got halfway down the pier and there it was, tucked up under the gills."),x("She\u2019ll take it from you. Tell Thaleia you\u2019re fond of the cat.")],[rn("Take the coin.",()=>l("take")),c])),rn("Take the coin to Thaleia.",()=>l("take")),g,c]),!0;if(d==="Myrto"&&a.breakfast==="errand")return e([x("You\u2019re going to the fish stall? Take this along. It\u2019s for the cat.")],[rn("Somebody\u2019s paid for tomorrow.",()=>e([Bi("Somebody\u2019s paid for tomorrow."),x("Friday, then."),Bi("Is everybody doing this?"),x("Oh, I hope so."),x("When I came here, I slept under the baths. Thaleia\u2019s father paid me a fish a day to keep the gulls off his stall."),Bi("Did it work?"),x("He gave me a stool. An hour in, I\u2019d be asleep."),El(d,"She wipes the wet coin on her skirt."),x("He\u2019d wake me up to pay me.")],[rn("I\u2019ll tell her about the stool. Keep your coin.",()=>l("hear"))])),g,c]),!0;if(d==="Thaleia"){let m=rn("Trade at the stall.",()=>t({verb:"trade",id:"fish"}));if(["errand","story"].includes(a.breakfast)){let _=[rn("Put it in the jar.",()=>e([x("I\u2019ll need a bigger jar. Here, would you put a sardine in his bowl while I finish this order?")],[rn("I\u2019ll feed him.",()=>l("pool"))])),rn("Would you like me to give it back?",()=>e([x("Please. Tell him the stall\u2019s doing all right."),Bi("Is it?"),x("It will be if I can get them to buy their own bloody dinners.")],[rn("Take the coin back.",()=>l("return"))])),rn("Let me think.",s)];return a.breakfast==="story"&&_.unshift(rn("Myrto told me about her first job.",()=>e([Bi("Your father used to pay Myrto in fish. Could you do that for somebody?"),x("Pay them to do what?"),Bi("Keep the gulls off tomorrow."),El(d,"Thaleia turns the jar over. She counts the coins into little piles of three."),x("There\u2019s a lad who comes round at closing time for the heads. Says he\u2019s got six cats at home."),x("I\u2019ll ask him. Here, give ours his fish. I\u2019m going to see if we\u2019ve still got that stool.")],[rn("I\u2019ll feed him.",()=>l("hire"))]))),e([x("Can I get you something?")],[rn("Somebody\u2019s paid for the cat\u2019s breakfast.",()=>e([Bi("Somebody\u2019s paid for the cat\u2019s breakfast."),x("Was it Nikos?"),Bi("I\u2019d rather keep that to myself."),El(d,"She lifts the lid of a jar. There are eleven coins inside."),x("That\u2019s just this week.")],_)),m,g,c]),!0}let p={jar:"He\u2019s paid up till the middle of summer.",hired:"Don\u2019t sit there. That\u2019s somebody\u2019s job.",regulars:"Nikos bought a whole mullet yesterday. I gave him his change in front of witnesses.",bowl:"His bowl\u2019s beside the stall. Mind your fingers.",watch:"There\u2019s his bowl. You can use one of mine."}[a.breakfast];if(p)return e([x(p)],[m,g,c]),!0}return d==="Nikos"&&a.breakfast==="refund"?(e([Bi("Thaleia says the stall\u2019s doing all right. She\u2019d like you to buy your own dinner."),x("Well. In that case, I\u2019ll have a mullet."),El(d,"He holds out the coin again."),Bi("You can do that bit yourself.")],[rn("Leave him to it.",()=>l("return"))]),!0):!1}function u(){let d=[];Qn(a,"fish")&&d.push(rn("Give him one of your sardines.",()=>l("feed"))),d.push(rn("Use the fish Thaleia set aside.",()=>l("feed",!0)),rn("Catch a fresh one at the inner pier.",()=>t({verb:"fish",id:"shallows"})),c),e([El("cat","You tap the rim of the bowl. A paw comes down on your hand to keep it there.")],d)}return{speak:h,bowl:u}}var nt=i=>document.getElementById(i),Jr=(i,e,t)=>{let n=document.createElement("button");return n.textContent=i,n.onclick=e,t.append(n),n},Cl=["I","II","III","IV"],ar;function Wm(i,e=!1){if(window.AudioContext)try{ar??(ar=new AudioContext),ar.state==="suspended"&&ar.resume();for(let t=0;t<4;t++){if(!(i&1<<t))continue;let n=ar.currentTime+.058*t;for(let[s,r,o]of[[1,.07,1.4],[2.014,.025,.61],[3.8,.012,.24]]){let a=ar.createOscillator(),c=ar.createGain();a.frequency.value=[392,493.88,587.33,783.99][t]*s,a.connect(c).connect(ar.destination);let l=c.gain;l.setValueAtTime(1e-4,n),l.exponentialRampToValueAtTime(e?r*.32:r,n+.007),l.exponentialRampToValueAtTime(1e-4,n+(e?.1:o)),a.start(n),a.stop(n+o+.03)}}}catch{}}var ob={offer:"A porter on the quay is looking for a stranger with a good pair of lungs.",bells:"Bion offered me five obols to shout \u201CSell it!\u201D when Nikos lowers his hands. Nikos is praying at the shrine. Follow the blue banners north from the dolphin fountain and quiet the four bells.",ready:"The bells are quiet. I can signal Bion at the arch. The first words Nikos hears will be Hermes\u2019s answer about selling Petrel.",public:"I told Nikos about Bion\u2019s offer. Do I tell him about his brother\u2019s hand too?",figs:"I kept quiet. Nikos heard Ione offer a boy two figs on credit.",lease:"Ione said \u201CTake them, love. Your mother can pay me when she\u2019s got it.\u201D Meet Nikos at the green awning beyond the fruit stall."};function Xm({account:i,world:e,view:t,anchor:n,camera:s,choose:r,say:o,player:a,clock:c,release:l,closeJournal:h,clear:u}){let d=Vm(nt("portrait")),f=nt("conversation"),g=nt("ritual"),x=e.ritual,m=se=>e.targets.get(se),p=i.oracle,_=i.recent,v=0,y=null,b=0,S=!1,T,C,M;function w(){i.oracle=p,i.recent=_,i.save()}let A=Gm({sequence:le,choose:r,say:o,leave:Q,save:w,world:e,account:i});function I(se){_.push(se),_=_.slice(-34)}function N(se,P){let _e=i0(p,se,P);if(_e===p)return!1;p=_e;let G=un[p.stage];return G&&se!=="finish"&&(v=i.life.paid?0:G.fee,is(i.life,v),I(G.text+(v?" +"+v+" obols.":""))),w(),!0}function F(){let[,se]=Ua(p);nt("beacon").title=se,nt("beacon").setAttribute("aria-label",se),nt("beacon").hidden=!!p.visited,x.arrange(p,i.life.shrine),S=!1}F();function z(){if(p.visited)return D();let[se]=Ua(p);r({verb:se==="arch"?"inspect":"talk",id:se})}nt("beacon").onclick=z;function D(se=!1){let P=un[p.stage];nt("recap").textContent=P?.text??ob[p.stage],nt("purse").textContent="Purse \xB7 "+Qn(i.life,"coin")+" obols"+(i.life.pending?" \xB7 "+i.life.pending+" held for a free slot":"")+(i.saved?"":" \xB7 Saving unavailable on this device");let _e=su(i.life),G=!i.life.shrine&&_e.id==="Nikos"&&["offer","bells"].includes(p.stage);nt("errand").textContent=G?"Find Nikos at the shrine of Hermes":_e.label,nt("errand").disabled=se||G||!_e.id||!f.hidden,nt("errand").onclick=()=>{h(),r(_e)};let W=!f.hidden||!!p.visited;nt("follow").hidden=!W&&p.stage==="bells"&&!i.life.shrine,nt("follow").disabled=se&&!W,nt("follow").textContent=W?"Return":Ua(p)[1],nt("follow").onclick=()=>{h(),W||z()},nt("replay").hidden=!p.visited||!f.hidden,nt("replay").textContent="Replay quest",nt("replay").onclick=()=>{nt("replay").textContent="Replay? Fees are paid once.",nt("replay").onclick=()=>{h(),p=Qd(p),_=[],w(),F()}}}function Q(){if(f.hidden&&!y)return;d.release(),m("Kore").root.visible=!0,m("counter").root.visible=!0,T=null,C=null,nt("tablet").open&&nt("tablet").close(),f.hidden=g.hidden=!0,y=null,document.body.classList.remove("inScene"),w();let se=un[p.stage];S&&se&&!p.visited&&o("The next day \xB7 "+(v?"+"+v+" obols \xB7 ":"")+"Find Bion to see how things turned out.",$d),F(),l()}nt("leave").onclick=nt("breakOff").onclick=Q;function B(se){u(),T=se,t.framePair(n.position,se.root.position),f.hidden=!1,D()}function re(se,P){let _e=se.who==="you"?a():m(se.who),G=se.who==="you"?"You":_e.name;C=se,nt("speaker").textContent=se.silent?"Portus Debitum":G,nt("role").textContent=se.silent?"":_e.role??"",nt("line").textContent=se.text,f.classList.toggle("aside",!!se.silent),f.classList.toggle("player",se.who==="you");let W=nt("replies");W.replaceChildren();for(let te of P){let ve=Jr(te.label,()=>{C===se&&ve.isConnected&&te.run()},W);te.silent&&(ve.className="action"),te.next&&(ve.className="next")}f.scrollTop=0,I((se.silent?"":G+" \xB7 ")+se.text),o(se.text,se.silent?null:G,"Local"),d.begin(_e,se,c())}f.querySelector(".speech").onclick=()=>f.querySelector(".next")?.click();function le(se,P,_e=0){_e+1<se.length?re(se[_e],[{label:"Continue",next:!0,run:()=>le(se,P,_e+1)}]):re(se[_e],P)}function be(se){let P=nt("tablet"),_e=nt("sign"),G={},W="Nikos has paid 20 of the 30 obols. Fill in the two blank lines before you seal the tablet.",te=nt("waxHint");te.textContent=W,_e.disabled=!0;for(let[ve,ue,xe]of[["debt","balance",[[5,"5"],[10,"10"],[20,"20"],[30,"30"]]],["pledge","pledge",[["Petrel","Petrel"],["skiff","The skiff"]]]]){let lt=nt(ve);lt.replaceChildren();for(let[ut,L]of xe){let E=Jr(L,()=>{G[ue]=ut;for(let J of lt.children)J.setAttribute("aria-pressed",E===J);_e.disabled=!(G.balance&&G.pledge),te.textContent=W},lt);E.setAttribute("aria-pressed",!1)}}nt("putBack").onclick=()=>P.close(),_e.onclick=()=>{let ve=Cu(G);if(ve){te.textContent=ve;return}N(se.event,G)&&(P.close(),I("\u203A Sealed for 10 obols against the skiff."),Me(se.to))},P.showModal()}function Me(se,P){let _e=s0(p,se),G=_e.choices.map(W=>({...W,run(){if(W.challenge==="lease")return be(W);if(W.event&&!N(W.event)||(W.silent&&I("\u203A "+W.label),!W.to))return Q();W.to==="loud"&&(m("Bion").greet=c()+1.75,m("Doros").glance=c()+2.1),Me(W.to,W.silent?null:{who:"you",text:W.label,mood:W.mood})}}));le(P?[P,..._e.lines]:_e.lines,G)}function Ne(se){B(se);let P=r0(p,se.id);!["lease","public","figs"].includes(P)&&A.speak(se.id,()=>Z(se,P))||Z(se,P)}function Z(se,P){if(P){S=!un[p.stage],Me(P);return}let _e=new Set;function G(){let W=[],te={Thaleia:"fish",Ione:"fruit"}[se.id];return te&&W.push({label:"Trade at the stall.",silent:!0,run:()=>r({id:te,verb:"trade"})}),se.replies.forEach(([ve,ue],xe)=>{_e.has(xe)||W.push({label:ve,run(){_e.add(xe),le([{who:"you",text:ve},{who:se.id,text:se.id==="cat"&&xe===0&&e.sites.fed?"One paw slides over the rim of the bowl. You take the hint.":ue,silent:se.id==="cat"}],G())}})}),W.push({label:se.id==="cat"?"Leave him to it.":"Goodbye.",silent:!0,run:Q}),W}re({who:se.id,text:se.opening,silent:se.id==="cat"},G())}let $=Cl.map((se,P)=>Jr(se,()=>{if(y!=="cords"||!N(P))return;let _e=p.bells&vo[P];Wm(_e||vo[P],!_e),k()},nt("cords")));g.addEventListener("click",se=>{if(y!=="cords"||p.stage!=="bells"||se.target!==g)return;let P=$.map(G=>G.getBoundingClientRect()),_e=P[1].x-P[0].x;P.forEach(({x:G,y:W,width:te},ve)=>{Math.abs(se.clientX-G-te/2)<_e*.49&&se.clientY>=W-_e&&se.clientY<W+65&&$[ve].click()})});function k(){let se=p.stage==="ready",P=Cl.filter((G,W)=>p.bells&1<<W);nt("chapter").textContent=se?"Bell arch \xB7 All quiet":"Bell arch \xB7 "+(4-P.length)+" of 4 quiet",nt("task").textContent=se?"Nikos is waiting at the shrine. Wave when you\u2019re ready.":"Quiet all four bells. Each cord switches its own bell and its immediate neighbours between ringing and tied.",$.forEach((G,W)=>{let te=!!(p.bells&1<<W);G.textContent=Cl[W],G.classList.toggle("tied",!te),G.dataset.state=te?"Rings":"Tied",G.setAttribute("aria-label","Pull cord "+Cl[W]+", "+G.dataset.state),G.hidden=se});let _e=nt("ritualActions");_e.replaceChildren(),se?Jr("Wave to Bion",()=>{if(y="walk",b=c(),matchMedia("(prefers-reduced-motion: reduce)").matches)return ye();nt("chapter").textContent="The first thing you hear",nt("task").textContent="Nikos whispers to Hermes and covers his ears.",_e.replaceChildren(),Jr("Skip scene",ye,_e)},_e):(Jr("Hear loose bells",()=>Wm(p.bells),_e),Jr("Hint",()=>{let G=n0(p.bells);nt("task").textContent="Try cord "+Cl[G[0]]+" first. "+(G.length===1?"That\u2019s the last one.":"You\u2019ll need "+(G.length-1)+" more pull"+(G.length===2?"":"s")+" after that.")},_e))}function X(){if(p.stage==="lease")Ne(m("Damaris"));else if(["signed","sale"].includes(p.stage))Ne(m("Bion"));else return!1;return!0}function fe(){return["bells","ready"].includes(p.stage)?(u(),y="cords",document.body.classList.add("inScene"),g.hidden=!1,k(),!0):!1}function ye(){y==="walk"&&(x.procession(4.5,.03),y="answer",S=!0,g.hidden=!0,B(m("Nikos")),Me("answer"))}function he(se,P,_e){if(!_e&&!i.life.shrine&&Math.hypot(n.position.x-wi[0],n.position.z-wi[1])<5.7&&(i.life.shrine=!0,w(),x.arrange(p,!0),nt("journal").hidden||D()),M=_e||!f.hidden||!!y||!nt("help").hidden,x.animate(se,P,p.bells),d.update(se),m("Doros").glance>se&&T?.id==="Bion"&&(m("Doros").root.rotation.y=-1.72),!y){if(T&&Math.hypot(T.point[0]-Ti[0],T.point[1]-Ti[1])<2.2&&["Damaris","Nikos","Bion"].includes(T.id)){m("Kore").root.visible=!1;let xe=innerHeight<=500&&innerWidth>innerHeight;return{center:[Ti[0]+(xe?1.06:.05),1.18,Ti[1]-.15],yaw:2.74,pitch:.141,range:Math.max(6.1,4.65/s.aspect),shift:xe?0:Math.min(innerHeight*.19,f.offsetHeight*.46)}}return}m("counter").root.visible=!1;let G=se-b,W=s.aspect;if(y==="cords")return m("Doros").root.visible=!1,{center:[wi[0],2.42,wi[1]],yaw:0,pitch:.048,range:Math.max(5.32,5.47/W),shift:Math.min(innerHeight*.175,nt("prompt").offsetHeight*.6)};y==="walk"?(x.procession(G,P),G<1&&a().animate(se,P,0,!1,!0),G>=2&&!nt("task").textContent.startsWith("A boy")&&(nt("task").textContent="A boy puts two figs back in Ione\u2019s basket. She holds them out to him."),G>=4.56&&ye()):x.procession(Math.max(4.56,G),P);let te=innerHeight<=500&&innerWidth>innerHeight,ve=y==="walk"?Math.min(innerHeight*.16,85):te?0:Math.min(innerHeight*.2,f.offsetHeight*.47),ue=y==="walk"?ht(G/4.5,0,1):1;return{center:[wi[0]+(te&&y==="answer"?-.4:1.16),1.25,wi[1]-.4+1.53*ue],yaw:-.12+.24*ue,pitch:.26,range:Math.max(7.9-1.25*ue,7.61/W),shift:ve}}function ke(){let se=(_e,G)=>(G.project(s),_e.style.left=(G.x+1)*50+"%",_e.style.top=(1-G.y)*50+"%",G),P=nt("beacon");if(y==="cords"&&x.bells.forEach(({pendulum:_e},G)=>{let W=_e.getWorldPosition(We());W.y-=.88,se($[G],W)}),P.hidden=!!(M||p.visited||p.stage==="bells"&&!i.life.shrine),!P.hidden){let _e=m(Ua(p)[0]),G=se(P,We(_e.point[0],_e.height?_e.height+.42:3.56,_e.point[1]));P.hidden=G.z>1||Math.abs(G.x)>.93||Math.abs(G.y)>.9}}return{speak:Ne,showJournal:D,bowl(){su(i.life).id==="bowl"?(B(m("cat")),A.bowl()):(l(),o(i.life.credit?"The cat is asleep. His ears are keeping watch.":"Nikos has been asking who pays for his breakfast.","The cat\u2019s bowl"))},leave:Q,update:he,project:ke,atArch:fe,atCounter:X,get locked(){return!!y}}}function ab(i,e,t){let n=Math.atan2(t.x-e.x,t.z-e.z),s=Math.atan(Math.tan(i-n));return Math.sign(s||1)*Math.max(0,.72-Math.abs(s))}function qm(i,e){let t=We(0,.74,.29),n={yaw:.32,pitch:.759,zoom:1.033},s={...n},r={...n},o=[...e.targets.values()].filter(g=>g.kind==="house"),a=document.getElementById("conversation"),c=document.querySelector("#north svg"),l=0,h=0,u=0,d=0;function f(g,x,m,p){for(let A in r){let I=A==="yaw"?qn(r[A],s[A]):s[A]-r[A];r[A]+=Math.abs(I)<1e-5?I:I*(1-Math.exp(-(A==="zoom"?15:22)*g))}a.hidden&&(l=0),h+=(l-h)*(1-Math.exp(-6*g)),Math.abs(h-l)<1e-5&&(h=l);let _=r.yaw+h,{pitch:v,zoom:y}=r,b=x.clone();b.y+=.83,t.lerp(b,1-Math.exp(-14*g));let S=(m?16.8:15.28)*y*ht(1/Math.sqrt(i.aspect),1,1.34);if(p&&(t.set(...p.center),_=p.yaw,v=p.pitch,S=p.range),i.position.copy(t).addScaledVector(We(U(_)*K(v),U(v),K(_)*K(v)),S),!p){let A=i.position;A.y=Math.max(A.y,Rt(A.x,A.z)+.48);for(let{bounds:I}of o){let N=Math.max(0,I.min.x-A.x,A.x-I.max.x,I.min.z-A.z,A.z-I.max.z),F=ht(1-N/2,0,1);A.y+=Math.max(0,I.max.y+.44-A.y)*F*F*(3-2*F)}}i.lookAt(t);let T=innerHeight<=500&&innerWidth>innerHeight,C=p?0:T&&!a.hidden?-Math.min(innerWidth*.22,a.offsetWidth*.52):0,M=p?p.shift:!T&&!a.hidden&&innerWidth<=940?Math.min(innerHeight*.155,a.offsetHeight*.46):0,w=1-Math.exp(-9*g);u+=(C-u)*w,d+=(M-d)*w,Math.abs(u)+Math.abs(d)>.05?i.setViewOffset(innerWidth,innerHeight,u,d,innerWidth,innerHeight):i.view?.enabled&&i.clearViewOffset(),i.updateMatrixWorld(),c.style.transform="rotate("+_+"rad)"}return{update:f,get yaw(){return r.yaw+h},framePair(g,x){l=ab(s.yaw,g,x)},reset(){l=0,Object.assign(s,n)},zoomBy(g){s.zoom=ht(s.zoom*g,.37,1.62)},drag(g,x){s.yaw+=h,r.yaw+=h,l=h=0,s.yaw-=g*.007,s.pitch=ht(s.pitch+x*.005,.23,1.34)}}}var Lt=(i,e=1)=>new Oe(i).multiplyScalar(e),$r=(i,e,t)=>new Oe(i).lerp(new Oe(e),t),Rn="#773e20",Oi="#472519",xn="#d69236",ws="#ffd577";var cd=new Map;function lb(i,e){if(!cd.has(e)){let s=Et(4831),r=new Uint8Array(16384*4);for(let c=0;c<16384;c++){let h=255-(e?14*((c+(c>>7))%2)+7*((c>>7)%3):0)-s()*(e?56:39);r.set([h,h,h,255],4*c)}let o=new qi(r,128,128);o.wrapS=o.wrapT=Xi,o.generateMipmaps=!0,o.minFilter=yi,o.magFilter=vn,o.needsUpdate=!0;let a=i.material.clone();a.map=o,a.color.multiplyScalar(1.025),cd.set(e,a)}i.material=cd.get(e);let t=i.geometry.attributes.position,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=e?2.77:4.53;n[2*s]=r*(t.getX(s)+t.getZ(s)*.74),n[2*s+1]=r*(t.getY(s)-t.getZ(s)*.33)}i.geometry.setAttribute("uv",new Je(n,2))}function bi(i,e,t){let n=j(i);return n.name=e,t(n),Xe(n),lb(n.children[0],["linen","bordered","apron","Scarf ends","Tunic hem"].includes(e)),n}function Kr(i,e,t,{closed:n=!0,cap:s=n}={}){let r=[],o=[],a=[],c=Lt(e),l=t[0].length,h=(...x)=>{for(let m of x){r.push(m),o.push([m[0],m[1],m[2]]);let p=m[3]??1;a.push(c.r*p,c.g*p,c.b*p)}};for(let x=1;x<t.length;x++){let m=t[x-1],p=t[x];for(let _=0;_<(n?l:l-1);_++){let v=(_+1)%l;(x+_)%2?(h(m[_],m[v],p[_]),h(m[v],p[v],p[_])):(h(m[_],m[v],p[v]),h(m[_],p[v],p[_])),s&&_>0&&v&&(x===1&&h(m[0],m[v],m[_]),x===t.length-1&&h(p[0],p[_],p[v]))}}let u=st(i,e,o),d=u.geometry.attributes.normal,f=new Map,g=We();for(let x=0;x<r.length;x++){let m=r[x];f.has(m)||f.set(m,We()),f.get(m).add(g.fromBufferAttribute(d,x))}for(let x of f.values())x.normalize();for(let x=0;x<r.length;x++){let m=f.get(r[x]);g.fromBufferAttribute(d,x),g.dot(m)>.46&&g.lerp(m,n?.265:.155).normalize(),d.setXYZ(x,g.x,g.y,g.z)}return u.geometry.setAttribute("color",new Je(a,3)),u}function Ut(i,e,t,n=12,s=null,r=!0){return Kr(i,e,t.map(([o,a,c=a,l=0,h=0,u=1],d)=>Array.from({length:n},(f,g)=>{let x=Ie*g/n,m=[l+a*U(x),o,h+c*K(x),u];return s?s(m,x,d,g):m})),{cap:r})}function Qt(i,e,t,n=7,s=[0,0,1]){let r=We(...s),o=t.map(c=>We(c[0],c[1],c[2])),a=t.map(([c,l,h,u,d=u,f=1],g)=>{let x=o[Math.min(g+1,o.length-1)].clone().sub(o[Math.max(g-1,0)]).normalize();Math.abs(x.dot(r))>.998&&(r=Math.abs(x.x)<.8?We(1,0,0):We(0,1,0));let m=x.clone().cross(r).normalize();return r=m.clone().cross(x).normalize(),Array.from({length:n},(p,_)=>{let v=Ie*(_+.5)/n;return[...o[g].clone().addScaledVector(m,u*U(v)).addScaledVector(r,d*K(v)).toArray(),f*(.94+.06*K(v))]})});return Kr(i,e,a)}function Ts(i,e,t){return Kr(i,e,t,{closed:!1})}var Qr=i=>ht(i,0,1);function Ym(i,{look:e,colors:t,features:n,fit:s},r){let o=j(i),{form:a,build:c,beard:l}=e,{skin:h,hair:u}=t,d=s.head*.001;o.scale.set(d*[.934,1,1.098][c],d,d),r.scale.copy(o.scale);let f=n.jaw*(a?.814:1)*[.999,1.075,1.139][c],g=$r(h,"#a63122",a?.56:.225),x=$r(h,"#b13517",.19),m=(a?-155:-183)+(1-n.jaw)*24,p=n.smile,v=[[m,81*f,148,129,99,23,.66],[m+14,96*f,160,145,107,13,.82],[-119,109*f,154,141,98,-21,.94],[-99,113*f,155,139,96,-55,1],[-72,120*f**.5,151,134,111,-91,.94],[-35,141,146,132,115,-121,.91],[-12,145,136,119,105,-140,.82],[7,145,137,112,95,-147,.63],[33,147,151,136,117,-147,.95],[71,148,145,131,102,-137,.99],[115,130,121,102,78,-115,.87],[143,91,88,70,56,-90,.83],[166,38,34,27,17,-35,.9]].map(([M,w,A,I,N,F,z],D)=>{let Q=D<3&&!a?l===3?.62:.89:1,re=[[0,D===4?M+3:M,A,1],[w*.287,M,A-3,.99],[w*.6,D===5?M+5:M,I,.965],[w*.845,D===5?M+8:M,N,.96],[w,D<5?M+(5-D)*4:M,N*.61,.9],[w*.994,M+Math.max(0,5-D)*5,F*.21,.81],[w*.8,M,F*.725,.84],[w*.473,M,F*.953,.9],[0,M,F,.87]];return[...re,...re.slice(1,-1).reverse().map(([le,be,Me,Ne])=>[-le,be,Me,Ne])].map(([le,be,Me,Ne])=>[le,be,Me,z*Ne*Q])});Kr(o,h,v);let y=$r(u,"#170f12",.68),b=Lt(y,.47);for(let M of[-1,1]){let w=j(o,153*M,-18,29,.41*M);ee(w,x,M*6,0,0,38,47,26,!0),ee(w,Lt(x,.51),M*13,3,22,17,27,7,!0),Qt(w,h,[[4*M,-10,24,5],[M*17,6,24,6],[M*6,15,22,4],[M,10,22,1]],5),a&&(ee(w,xn,11*M,-39,13,10),ee(w,ws,11*M,-53,13,7,15,7));let A=j(r,M*64,0,128,M*.393),I=M===1?7*p:-4,N=a?1.105:1,F=(Me,Ne,Z)=>[Me*M,Ne*N,Z],z=F(42,2,1),D=F(-38,-3,1),Q=[D,F(-14,11+I*.34,9),F(9,13+I*.43,11),F(26,10,6),z],B=[D,F(-14,-12,9),F(10,-12,10),F(27,-5,6),z];Ts(A,"#ffebc9",[B,Q]);let re=j(A,9-4*M,1,12);ee(re,"#361c12",0,0,0,13,13,4,!0),ee(re,"#150f12",0,1,2,8.4,11,3,!0),ee(re,"#fff9df",-3,6,5.2,2.5,2.7,1.4),Qt(A,b,Q.map(([Me,Ne,Z],$)=>[Me,Ne,Z+3,[1,3,4,4,a?3:1][$]]),5),Qt(A,Lt(x,.581),B.map(([Me,Ne,Z],$)=>[Me,Ne-1,Z+1,$&&$<4?1.6:.3]),4),Ts(A,Lt(h,.755),[Q,Q.map(([Me,Ne,Z],$)=>[Me,Ne+[4,11,11,10,3][$],Z+1])]);let le=(a?.74:1)*n.brow,be=[[-55,42,13,2],[-37,28,15,12],[-23,28,17,14],[7,37+I,14,15],[27,39+I,10,10],[55,19,-9,1]];Qt(j(o,M*64,0,128,M*.393),y,be.map(([Me,Ne,Z,$])=>[Me*M,Ne+(M===1?1:-2),Z+5,$*le,$*1.17]),6)}cb(o,h,n.nose*(a?.77:1));for(let M of[-1,1]){let w=j(o,M*64,0,128,M*.393);Qt(w,Lt(h,.65),[[-21*M,-18,5,.7],[4*M,-23,10,1.8],[27*M,-18,7,1.3],[40*M,-11,3,.25]],5)}let S=-94+21*p,T=[[-62,-99,146],[-38,-99,154],[0,-96,157],[36,-94+p*4,155],[63,S-3,147],[79,S+7,140]],C=T.map(([M,w,A],I)=>[M,w-[0,5,8,6,2,0][I],A-[0,1,0,0,1,0][I]]);if(i.userData.lips=T.map(([M,w,A])=>[M*o.scale.x,w*d,A*d]),Ts(o,g,[C,T]),Qt(o,Lt(g,.256),T.map(([M,w,A],I)=>[M,w,A+1,[1.5,3.45,3.6,3.5,3.15,.55][I]]),6),Qt(o,Lt(h,.65),[[-21,-113,151,.2],[0,-115,153,2.1],[25,-111,151,.45]],5),Qt(o,Lt(x,.64),[[52,S+11,148,.3],[72,S+12,144,2],[89,S,132,.3]],5),l===1||l===2)hb(o,u,f,l);else if(!a||l===3){let M=Et(371),w=[];for(let A=0;A<(l===3?1060:795);A++){let I=Math.floor(M()*4),N=Math.floor(M()*4),F=M(),z=M(),D=M()<.5?-1:1,Q=(Me,Ne)=>Me[N][Ne]*(1-F)+Me[N+1][Ne]*F,B=Me=>Q(v[I],Me)*(1-z)+Q(v[I+1],Me)*z,re=B(0)*D,le=B(1),be=B(2)+1.41;le>-112+Math.max(0,Math.abs(re)-66)*.63||le<m+2||Math.abs(re)<31&&le>-119||w.push([re-1.95,le-2,be],[re+2,le-1.9,be],[re+M()*2-1,le+3.4,be])}st(o,Lt(h,l===3?.22:.38),w)}}function cb(i,e,t){let n=[[-66.9,13,153,.64],[-65,16,161+22*t,.72],[-62,24,158+38*t,.78],[-57,27,155+45*t,.99],[-51,25,155+48*t,1.025],[-43,22,155+45*t,1.01],[-17,18,151+29*t,.99],[7,15,151+15*t,.93],[28,19,155,.91],[41,17,142,.86]],s=$r(e,"#b73e26",.27);Ut(i,s,n.map(([r,o,a,c])=>[r,o,(a-108)*.5,0,(a+108)*.5,c]),12,([r,o,a,c],l,h)=>[r,o,a-(h===2||h===3?7:0)*Math.sin(2*l)**2,c]);for(let r of[-1,1])ee(i,Lt(s,.88),r*19,-56,155,11,8,12,!0)}function hb(i,e,t,n){let s=n===2,r=j(i);r.scale.x=s?t:.46,r.position.z=s?0:4,Ut(r,e,[[-211,39,34,0,90,.65],[-176,s?98:79,65,0,94,.87],[-146,119,90,0,72],[-115,119,94,0,64,1.2]],13);for(let o of[-1,1])Qt(i,e,[[0,-82,159,6],[o*23,-81,158,10],[o*45,-87,149,9],[o*65,-104,134,3]]),s&&Qt(i,e,[[o*132,36,56,21],[o*136,-52,62,24],[o*109*t,-117,81,40],[o*74*t,-151,123,34],[o*31,-171,147,15]])}function Zm(i,{look:e,colors:t,fit:n}){let{style:s,build:r}=e;if(s===4)return;let o=j(i),a=n.head*.001;o.scale.set(a*[.934,1,1.098][r],a,a),s===0&&(o.scale.x*=1.061,o.scale.z*=1.022);let c=t.hair,l=Et(237),h=(p,_=c,v=[0,0,1])=>Qt(o,_,p,7,v),u=$r(c,"#d8aa87",.036);Ut(o,Lt(c,.78),[[-114,74,39,0,-62],[-51,138,86,0,-65],[21,148,109,0,-45],[93,149,148,0,-9],[148,125,135],[175,65,66]],15);let d=s===1,f=s===2,g=s===3,x=s===5;for(let p of[-1,1])h([[p*115,123,87,29],[p*137,64,73,30],[p*132,20,82,23],[p*128,-28,90,8]],Lt(c,.73));let m=x?25:16;for(let p=0;p<m;p++){let _=(p+.11)*Ie/m,v=K(_),y=U(_),b=v*78+34+13*U(p*3.3),S=(C,M,w,A,I=A)=>[U(_+w)*C,M,K(_+w)*C-8,A,I],T=Lt(p%4?c:u,.97+.46*l());if(f||x){let C=x&&v<.54,M=[S(84,159,.16,29),S(142,106,.04,30),S(146,b,0,20)];if(C){for(let w=1;w<6;w++)M.push(S(167+8*U(w*2),b-w*(39+p%3*5),-.05+.05*U(w*1.6),w===5?8:17));p%3===0&&ee(o,xn,...M[6].slice(0,3),18,10,17)}h(M,T,[y,0,v])}else if(d)h([S(16,156+U(5*_)*7,.18,31),S(111,132+K(_*3)*11,.09,39),S(144,b+17,0,30),S(125,b-34,-.04,6)],T,[y,0,v]);else if(v<.65){let C=g?-169:-63,M=38+l()*21;h([S(99,138,-.14,45),S(142,119,.03,M),S(175,b+60,.088,M*.94),S(g?172:166,b+22,-.036,M*.76),S(g?154:153,b+C+(g?0:19*U(p*4.9)),-.192,24),S(g?181:171,b+C-19,-.33,5)],T,[y,0,v])}}if(f){ee(o,c,0,165,-128,101,92,96,!0);for(let p=0;p<7;p++){let _=p*Ie/7;h([[28*U(_),133,-96+35*K(_),30],[74*U(_),157,-121+72*K(_),37],[57*U(_+.5),224,-147+62*K(_+.5),33],[0,237,-139,15]],Lt(c,1+.28*(p%2)))}Ut(o,xn,[[118,91,79,0,-106],[135,87,77,0,-116]])}if(s===0||g){let p=[[[33,94,56,53],[-19,167,89,58],[-84,162,134,39],[-104,120,138,34],[-134,98,141,26],[-159,120,129,6]],[[-33,122,87,39],[16,134,98,29],[60,149,114,33],[112,182,84,39],[157,164,60,29],[144,126,59,10]],[[43,139,67,39],[81,132,120,32],[117,109,122,33],[135,64,92,21],[130,32,83,3]],[[9,128,13,45],[1,195,64,46],[-51,218,49,37],[-97,175,-16,21]],[[42,142,-4,37],[95,178,-19,46],[132,149,-63,40],[163,114,-61,8]],[[-35,149,-51,30],[-88,174,24,52],[-140,150,40,38],[-164,100,69,29],[-154,71,83,5]],[[-48,138,139,25],[-85,115,161,31],[-87,68,182,19],[-128,39,174,14],[-157,-22,178,11],[-138,-63,172,8],[-106,-51,171,3]],[[-132,93,73,15],[-210,99,130,26],[-232,42,139,16],[-209,22,148,11],[-189,43,142,4]]];for(let[_,v]of p.entries())h(v,Lt(_===1||_===5?u:c,_===6?.78:1.26));if(g||(h([[105,83,33,33],[159,87,65,34],[193,114,69,36],[237,100,57,24],[259,55,59,3]],Lt(c,1.12)),h([[112,30,-62,29],[182,20,-41,35],[206,57,-8,24],[191,81,7,4]],c),h([[-83,159,62,43],[-170,185,111,36],[-196,146,140,31],[-136,97,169,20],[-143,66,185,6]],Lt(c,1.32))),g)for(let _ of[-1,1])h([[_*148,57,47,26],[_*158,-12,91,31],[_*145,-95,109,23],[_*158,-152,73,14],[_*181,-164,67,3]],u)}}var As=.416,lr=.412,Es=.098;function ub(i,e,t){Ut(i,t,[[-.092,.042,.061,-.003*e,.006,.85],[-.071,.046,.064],[-.029,.046,.054],[.016,.038,.041]],9);for(let n=0;n<4;n++){let s=.047-.029*n,r=[.163,.177,.165,.143][n],o=n===3?.014:.016;Qt(i,t,[[.019*e,-.069,s,o*1.36,o,.89],[.021*e,-.11,s,o*1.12,o],[-.003*e,.024-r,s,o,o],[-.034*e,-r,s+.004,o*.88,o*.86,.82],[-.044*e,-r,s+.005,.008,.009,.61]],6)}Qt(i,t,[[-.015*e,-.032,.02,.025,.029],[-.029*e,-.057,.057,.028,.026],[-.061*e,-.093,.07,.022,.02],[-.076*e,-.112,.048,.016,.014]],7)}function fb(i,e,t,n,s){Ut(i,e,[[-.122,.121,.128,0,0,.69],[-.105,.121,.127],[-.035,.115,.13,0,0,1.06],[.041,.097,.109,-t*.038,.003,1],[.053,.062,.072,-t*.069,0,.82]],11,([r,o,a,c],l,h,u)=>[r,o+.016*U(l)*t+(u%3===1?.012:0),a,c*(u%4===1?.89:1)]),Ut(i,s?n:Lt(e,.854),[[-.126,.124,.132,0,0,.71],[-.116,.123,.131],[-.106,.121,.127,0,0,1.17]],11,([r,o,a,c],l,h,u)=>[r,o+.016*U(l)*t+(u%3===1?.012:0),a,c])}function jm(i,e,{fit:t,colors:n,clothing:s}){let{skin:r,cloth:o,scarf:a}=n,c=j(i,e*t.shoulder,.524,-.002);c.scale.y=.973+.066*t.arm,bi(c,"Upper arm",g=>{Ut(g,r,[[-.354,.036,.037,0,-.003,.84],[-.325,.056,.056,.002*e,-.004],[-.277,.058,.065,-.007*e,.007],[-.198,.076,.082,.003*e,.014,1.06],[-.15,.083,.092,.006*e,.003,.72],[-.116,.084,.088,0,0,.39],[-.015,.094,.089]],10,([x,m,p,_],v,y)=>[x,m+(y>1&&y<5?.025*U(v+y*.9):0),p,_*(1+.07*U(v*3+y*.8))]),fb(g,o,e,a,s.top==="bordered")}).scale.set(t.arm,1,t.arm);let h=j(c,0,-.318,0);bi(h,"Forearm",g=>{if(ee(g,r,0,0,0,.058,.047,.058,!0),Ut(g,r,[[-.298,.039,.041],[-.263,.042,.042,.004*e,.002],[-.221,.047,.051,.015*e,.003],[-.119,.065,.074,.022*e,.006],[-.076,.076,.078,.017*e,.005,1.06],[-.041,.069,.071,.01*e,.004],[-.014,.061,.06,.005*e,-.005,.9],[.031,.047,.043,0,-.004,.86]],11),s.top==="apron"||s.neck==="mantle"){Ut(g,Rn,[[-.275,.05,.053],[-.162,.066,.07,.014*e,.008]],12);for(let x of[0,1,2])ee(g,xn,.071*e-x*.008*e,-.18-x*.038,.012,.008)}}).scale.set(t.arm,1,t.arm);let d=j(h,0,-.279,.002);return bi(d,"Hand",g=>ub(g,e,r)).scale.set(t.arm*1.22,1.35*Math.pow(t.arm,.22),t.arm*1.18),{joint:c,fore:h,wrist:d,a:e}}function db(i,e,t){let n=e?[[.057,-.394],[.089,-.19],[.095,-.159]]:[[.056,-.392],[.058,-.318],[.063,-.263]];for(let[s,r]of n){let o=e?0:Math.max(0,Math.min(1,(r+.312)/.106)),a=e?0:t*(.016*o-.005*(1-o)*Math.max(0,1-Math.abs(r+.312)*19)),c=e?(r+.39)*-.065:-.012*o;Ut(i,Rn,[[r-.012,s,s*1.06,a,c,.62],[r-.008,s+.002,s*1.07,a,c,.93],[r+.012,s+.003,s*1.09,a,c,1.06],[r+.015,s+.002,s*1.07,a,c,.71]],12)}if(!e){Qt(i,Oi,[[0,-.416,.051,.011,.006],[0,-.321,.063,.012,.007],[t*.006,-.26,.068,.012,.006]],6,[1,0,0]);return}for(let s of[-1,1]){let r=[];for(let o=0;o<9;o++){let a=o/8,c=(a-.5)*2.7*s,l=.061+a*(e?.033:.03)+.003*s;r.push([U(c)*l,-.375+a*.161,K(c)*l-.009*a,.012,.008])}Qt(i,e?Oi:Rn,r,6)}}function pb(i,e,t,n){let s=j(i);if(Ut(s,Oi,[[-.098,.085,.162,0,.072,.68],[-.09,.089,.165,0,.072],[-.073,.089,.165,0,.072,1.26],[-.067,.085,.163,0,.072]],14),Ut(s,n?Rn:e,[[-.07,.081,.151,0,.068,.74],[-.036,.08,.135,0,.055],[-.006,.067,.108,0,.018],[.031,.049,.056]],12),n)ee(s,Rn,0,-.044,.159,.084,.041,.074,!0);else for(let r=0;r<5;r++){let o=.02-r*.0016;ee(s,e,t*(-.055+r*.03),-.051,.192-.005*r,o,.02,.044-r*.003,!0)}for(let r of[.019,.126]){let o=r>.1?-.021:.018;Qt(s,n?Oi:Rn,[[-.079,-.07,r,.026,.01],[-.077,o-.029,r,.026,.012],[-.046,o-.003,r,.026,.012],[0,o+.008,r,.026,.012],[.046,o-.003,r,.026,.012],[.077,o-.029,r,.026,.012],[.079,-.07,r,.026,.01]],6,[1,0,0])}Qt(s,Rn,[[0,.028,.044,.013,.006],[0,.009,.087,.012,.006],[0,-.008,.139,.013,.006]],6,[0,1,0]),ee(s,xn,0,.002,.113,.008,.008,.009)}function Jm(i,e,{fit:t,colors:n,footwear:s}){let r=n.skin,o=s==="boots",a=j(i,e*t.hips*.53,0,0);bi(a,"Thigh",f=>{Ut(f,r,[[-.467,.047,.052,0,.007,.9],[-.427,.065,.063,0,.015],[-.391,.066,.075,-e*.011,.012],[-.337,.074,.081,-e*.006,.008,1.079],[-.264,.095,.105,.013*e,.005,.82],[-.173,.098,.101,0,.006,.65],[-.095,.071,.074,0,0,.66]],11)}).scale.set(t.leg,1,t.leg);let l=j(a,0,-As,0);bi(l,"Calf",f=>{Ut(f,r,[[-.433,.05,.049],[-.365,.046,.05],[-.312,.043,.054,-.005*e],[-.206,.068,.074,.017*e,-.012],[-.148,.078,.089,.02*e,-.021],[-.096,.072,.077,.015*e,-.014],[-.041,.06,.067,0,-.005],[.019,.059,.058,0,0,.82]],10,([g,x,m,p],_,v)=>[g,x+(v>2&&v<7?.014*U(_*2+v*.59):0),m,p*(1+.067*K(_*3+v*.4))]),Ut(f,r,[[-.055,.025,.019,-e*.005,.042,.78],[-.026,.051,.033,0,.047],[.01,.055,.032,0,.053],[.046,.041,.023,0,.052]],7),o&&Ut(f,Rn,[[-.437,.063,.063],[-.321,.062,.064],[-.179,.097,.098,0,-.013],[-.129,.1,.103,0,-.018]],12),s!=="low"&&db(f,o,e)}).scale.set(t.leg,1,t.leg);let u=j(l,0,-lr,0);return bi(u,"Footwear",f=>pb(f,r,e,o)).scale.set(t.leg*.83+.115,1,Math.sqrt(t.leg)),{hip:a,knee:l,foot:u,a:e}}var hd=new Map;function ud(i,e,t){let n=[i,e,t].join("/");if(hd.has(n))return hd.get(n);let s=64,r=384,o=Et(842),a=[i,e].map(u=>new Oe(u).getRGB({},Wt)),c=new Uint8Array(s*r*4);for(let u=0;u<r;u++)for(let d=0;d<s;d++){let f=d/s,g=(u-309)/48,x=Math.abs(f-.5)+Math.abs(g-.5),m=0;g>=0&&g<1?t==="diamonds"?m=x<.38?1:0:t==="borderedDiamonds"?m=g<.14||g>.86||x<.36?1:0:m=g>.82||f<.13||f<.77&&g<.18||f>.64&&f<.77&&g<.64||f>.28&&f<.7&&g>.45&&g<.64||f>.28&&f<.41&&g>.29&&g<.61?1:0:t==="band"&&(g<-.22&&g>-.43||g>1.17&&g<1.26)&&(m=1);let{r:p,g:_,b:v}=a[m],y=t==="borderedDiamonds"?255:255-o()*34-(u+d)%2*14;c.set([p*y,_*y,v*y,255],4*(u*s+d))}let l=new qi(c,s,r);l.colorSpace=Wt,l.wrapS=Xi,l.generateMipmaps=!0,l.magFilter=vn,l.minFilter=yi,l.needsUpdate=!0;let h=new Xn({map:l,vertexColors:!0,roughness:.98,flatShading:t==="key"||t==="band",side:Ht});return hd.set(n,h),h}function Km(i,e,t,n,s,r,o){let a=[],c=[],l=[],h=[];n.forEach((x,m)=>{for(let p=0;p<=t;p++){let[_,v,y,b]=o(p/t,x);if(a.push(_,v,y),c.push(b,b,b),l.push(p/t*r,x),m&&p){let S=m*(t+1)+p;h.push(S-t-2,S-1,S,S-t-2,S,S-t-1)}}});let u=new Mt;u.setIndex(h);let d=new Je(a,3);d.setUsage(Ef),u.setAttribute("position",d),u.setAttribute("color",new Je(c,3)),u.setAttribute("uv",new Je(l,2));let f=mn(i,u,s);f.name=e;let g=d.array.slice();return u.computeBoundingSphere(),u.boundingSphere.radius+=.39,{pos:d,rest:g,refresh(){d.needsUpdate=!0,(!s.flatShading||!u.attributes.normal)&&u.computeVertexNormals()}}}var ru=i=>i*i*(3-2*i),$m=i=>Math.sign(i)*Math.abs(i)**.79;function Qm(i,{fit:e,colors:t,clothing:n}){let{hips:s,depth:r,waist:o,leg:a}=e,c=n.top==="bordered",l=c?.27:.216,h=[0,.095,.21,.33,.475,.62,.76,.88,1],{cloth:u,scarf:d}=t,f=c?"band":"key",g=[];function x(_){let v=_?ud("#834326","#c08148","diamonds"):ud(u,d,f),y=Km(i,_?"Apron":"Tunic hem",_?13:38,h,v,_?6:22,(b,S)=>{let T=_?(b-.5)*1.71:b*Ie,C=.052*U(9*T+2.31*S)+.028*K(6*T-S)+.024*U(15*T-S*3),M=1+C*(.62+.38*S),w=ru(Qr((S-.09)*1.83)),A=o*1.035+(s*.53+a*.111+.016-o*1.035)*w+.013*S,I=r*(.946+.352*S),N=M*(_?1.086:1);return[$m(U(T))*A*N,.08-(l+.08)*S+.009*U(3*T+1)*S,$m(K(T))*I*N,.53+.48*S+C*3.71]});g.push(y)}x(!1),n.top==="apron"&&x(!0);let m=NaN,p=NaN;return(_,v)=>{if(!(Math.abs(_-m)+Math.abs(v-p)<25e-5)){m=_,p=v;for(let y of g){let{rest:b,pos:S}=y;for(let T=0;T<b.length;T+=3){let C=b[T],M=b[T+1],w=b[T+2],A=w<0?-1:1,I=Math.max(0,A*_),N=Math.max(0,A*v),F=Math.max(I*ru(Qr(.84-C/(s*1.27))),N*ru(Qr(.84+C/(s*1.27)))),z=Qr((.056-M)/(.056+l)),D=U(F),Q=Qr(Math.abs(w)/r),B=D*z;S.array[T]=C*(1+.05*B),S.array[T+1]=M+B*Q*(.63*Math.abs(w)+.343*l*D),S.array[T+2]=w+A*(B*(.079+l*.73)+.089*Math.max(0,a-1)*D*ru(Qr((.069-M)/.057)))*Math.min(1,Math.abs(w)/(.54*r))}y.refresh()}}}}function e1(i,{fit:e,colors:t}){let{shoulder:n,depth:s}=e,r=Array.from({length:16},(c,l)=>l/15),o=ud(t.scarf,t.cloth,"borderedDiamonds"),a=Km(i,"Mantle",36,r,o,16,(c,l)=>{let h=c*2-1,u=K(h*14+.48*U(l*3+h))+.34*U(24*h+l),d=1-Math.exp(-l*19),f=n*(.66+.18*d+.17*l)+.092*l;return[h*f,.639-l*(.834-.072*h*h)+.009*u*l,-s*(1.056+.234*d-.179*h*h)-.052*l-.019*u*d,.8+.16*u+.086*l]});return(c,l,h,u)=>{let{pos:d,rest:f}=a;for(let g=0;g<r.length;g++){let x=r[g],m=x*x,p=.085+.23*l+.21*h+.048*U(2.6*c-4*x)+.061*l*K(u*2-4*x);for(let _=0;_<=36;_++){let v=(g*37+_)*3,y=U(c*3+_*.34-x*4);d.array[v]=f[v]+m*(.031*U(c*1.77-x*4)+l*.056*U(u-3*x)),d.array[v+1]=f[v+1]+m*(p*p*.56+.012*y),d.array[v+2]=f[v+2]-m*(p+.039*y)}}a.refresh()}}function mb(i,{fit:e}){let{waist:t,depth:n}=e;Ut(i,Oi,[[.066,t*1.108,n*1.031,0,0,.7],[.078,t*1.124,n*1.05],[.125,t*1.114,n*1.041],[.134,t*1.095,n*1.041,0,0,1.3]],18);let s=j(i,-.012,.099,n*1.066,-.054);s.scale.setScalar(.834);for(let r of[-1,1])H(s,xn,0,r*.029,0,.092,.011,.012),H(s,xn,r*.042,0,0,.012,.059,.012),H(s,r>0?ws:Rn,r*.071,0,-.009,.01,.062,.019);H(s,ws,.024,0,.009,.044,.007,.008);for(let r=0;r<3;r++){let o=.46+.122*r;ee(i,xn,U(o)*t*1.124,.106,K(o)*n*1.055,.0058)}}function gb(i,{fit:e,look:t}){let{waist:n,shoulder:s,depth:r}=e,o=n+.054,a=r*.741;for(let l of[-1,1]){let h=t.form&&l>0?.035:0,u=[[-s*.679,.59,r*.756],[-s*.51,.452,r*.994+h],[-s*.21,.361,r*1.14+h],[-.003,.298,r*1.15+h*.48],[n*.41,.223,r*1.126],[n*.748,.163,r*1.055],...l>0?[[o-.026,.122,a+.019],[o+.009,.087,a+.014]]:[[n*.952,.128,r*.58],[n*1.104,.108,r*.29],[n*1.122,.097,-r*.17],[o-.012,.074,-a+.032]]];Ts(i,Rn,u.map(([d,f,g],x)=>[-1,-.84,.84,1].map((m,p)=>[d+m*(x>5?.009:.021)*e.arm**.32,f+m*(x>5?.021:.014)*e.arm**.32,(g+(p===1||p===2?.017:.014)-(l<0?.019:0))*l,[.41,.94,.76,.35][p]])))}let c=j(i,o,-.007,a,1.196);c.rotation.z=.19,c.scale.set(.744*e.arm**.37,1.072,.75*e.arm**.44);for(let l=-4;l<=4;l++)H(c,Lt(Rn,1.71),l*.021,.011,.077-.017*Math.abs(l/4)**1.7,.009,.003,.004);for(let l of[-.024,.024])H(c,xn,l,.119,.034,.005,.055,.008);for(let l of[.092,.147])H(c,ws,0,l,.034,.051,.006,.008);H(c,Rn,0,.12,.027,.043,.062,.014),c.rotation.x=-.066,Ut(c,Oi,[[-.104,.086,.038],[-.087,.121,.057],[.058,.117,.057],[.089,.105,.041]],10),Ut(c,Rn,[[-.013,.106,.048,0,.021,.7],[.012,.125,.057,0,.019],[.084,.121,.055,0,.016,1.12],[.101,.104,.044,0,.004]],10),H(c,Oi,0,-.019,.076,.041,.11,.014),H(c,xn,0,-.026,.084,.038,.031,.009),H(c,ws,0,-.023,.088,.025,.014,.006);for(let l of[-1,1])ee(c,xn,l*.089,.017,.058,.006)}function xb(i,{colors:e,fit:t,look:n,clothing:s}){let{cloth:r,skin:o}=e,{arm:a,waist:c,shoulder:l,depth:h,neck:u}=t;if(Ut(i,r,[[.081,c*.98,h*.964,0,0,.64],[.125,c*1.072,h*1.032,0,0,.66],[.158,c*1.18,h*1.11,0,0,1.045],[.198,c*1.092,h*1.074],[.248,c*1.039,h*1.035],[.341,l*.918,h*1.099,0,.01],[.424,l,h*1.126,0,n.form?.028:.008],[.512,l*1.036,h],[.572,l*.886,h*.836,0,-.003,.9],s.neck?[.612,.107,.101,0,-.002,.74]:[.608,.104*t.head,.09*t.head,0,-.006,.8]],18,([d,f,g,x],m,p,_)=>{let v=[0,0,1,.882,.81,.54,.36,.23,.3,0][p],y=U(7*m+p*1.12)*.084+U(5*m-p*.42)*.066;return[d*(1+v*y),f+v*(U(m*3+p)*.026+K(m*5)*.016),g*(1+v*y),x*(1+v*y*2.82)*(p===7?.7:p===6?.86:1)]}),Ut(i,o,[[.537,.102,.098,0,0,.71],[.608,.106*t.head,.092*t.head,0,-.006,.86],[.65+u,.085*t.head,.085*t.head,-.014,.013,.56],[.705+u,.08*t.head,.085*t.head,-.014,.014,.51]],12,([d,f,g,x],m,p)=>[d,f,g,x*(.91+.14*K(4*m+p*.65))]),s.top==="apron"){let d=[[.086,c*.854,h*1.047],[.154,c*.921,h*1.117],[.251,c*.866,h*1.183],[.435,l*.55,h*1.157],[.473,l*.49,h*1.136]];Ts(i,Rn,d.map(([f,g,x])=>[-1,-.54,0,.54,1].map(m=>[m*g,f,x*(1-.285*m*m)+(f<.2?.006:n.form?.042:.014)])));for(let f of[-1,1])Qt(i,Oi,[[f*l*.475,.426,h*1.022+(n.form?.044:.018),.021,.009],[f*l*.52,.515,h*.935,.021,.008],[f*l*.55,.573,h*.71,.021,.008],[f*l*.56,.604,0,.021,.009],[f*l*.55,.573,-h*.75,.021,.009],[f*l*.52,.51,-h*.93,.021,.009],[f*l*.503,.404,-h*1.026,.021,.009],[f*c*.651,.251,-h*.91,.021,.009],[f*c*.722,.108,-h*.847,.021,.009]]),ee(i,xn,f*l*.375,.447,h*.977+(n.form?.048:.029),.009)}}function yb(i,{fit:e,colors:t,clothing:n}){let{shoulder:s,depth:r}=e,{scarf:o}=t;Ut(i,Lt(o,.92),[[.518,s*.79,r*1.07,0,-.015,.52],[.565,s*.941,r*1.194,0,-.012,.87],[.617,s*.901,r*1.183,0,-.015,.93],[.641,s*.74,r*1.052,0,-.006,1.06],[.642,.089*e.head,.094*e.head,0,-.002,.81]],20,([u,d,f,g],x,m)=>[u,d-.021*K(x)+.009*U(3*x+m*.5),f,g]);let a=n.neck==="sash"?.62:1,c=[[.63,.063,.01,.5],[.88,.153,.022,.61],[1,.169,.018,.74],[1.04,.133,.02,1.11],[.989,.109,.003,.86],[.968,.116,-.031,.52],[1.017,.079,-.04,.93],[.936,.049,-.04,1.16],[.834,.045,-.023,.82],[.821,.023,.018,.92],[.776,.005,.018,1.17],[.69,.003,.01,.79],[0,.032,0,.49],[0,.086,0,.47]].map(([u,d,f,g],x)=>Array.from({length:24},(m,p)=>{let _=p*Ie/24,v=U(_),y=K(_),b=Math.max(0,y),S=Math.max(0,-y),T=U(5*_+x*.31)*.029+.032*K(3*_+x*.5),C=u*(1+T),w=.642+.041*v**6+.046*S+.014*U(3*_+.25)+.009*K(6*_)+f*v*b*1.43-d*a*(.376+.82*b**3),A=u?s*C*1.067:e.head*.078,I=u?r*C*(1.364+.063*b):e.head*.079;return[v*A,w,y*I,g*(.938+T*2)]}));if(Kr(i,o,[...c,c[0]],{cap:!1}),n.neck==="shawl")for(let u of[-1,1])Ts(i,Lt(o,u===1?.96:.68),[0,.17,.45,.78,1].map(d=>[-1,-.64,-.21,.25,.74,1].map((f,g)=>[s*(.731+d*.209)+(.009+.056*d)*f+u*.022*d,.563-d*(u===1?.185:.231)+.008*f,r*(1.024-.134*d)+.003+.063*Math.min(1,3*d)+d*(u*.018+.025*K(6*f+.91*d)),[.73,1.09,.9,.64,.96,.77][g]])));let l=j(i,s*.754,.563,r*1.082+.037,.747);ee(i,Lt(o,.844),s*.674,.567,r*.924,.053,.045,.039,!0);let h=ht(s/.29,.78,1.17);l.scale.set(h,h,h*.72),l.rotation.x=-.245,ee(l,Oi,0,0,0,.054,.057,.024,!0),ee(l,xn,0,0,.008,.049,.052,.025,!0),ee(l,ws,-.004,.004,.018,.039,.041,.022,!0),ee(l,xn,-.004,.002,.021,.033,.035,.022,!0);for(let u=0;u<10;u++)ee(l,ws,.024*U(u*Ie/10),.024*K(u*Ie/10),.037,.003)}function t1(i,e){let{clothing:t,colors:n,fit:s}=e;if(bi(i,t.top,o=>{xb(o,e),mb(o,e),t.bag&&gb(o,e),t.neck&&yb(o,e)}),t.neck==="mantle")return e1(i,e);if(!t.neck)return()=>{};let r=j(i,s.shoulder*.55,.617,-s.depth*.99);return bi(r,"Scarf ends",o=>{for(let a of[1,-1]){let c=[0,.22,.63,.87,1].map(l=>[-1,-.64,-.18,.27,.74,1].map((h,u)=>[(.045+.013*l)*h-.057*l+a*.017*l,-l*(a===1?.224:.183)-.022*h*l,-.008-.082*l+.019*K(h*6+l)+a*.012,u%2?.81:1]));Ts(o,Lt(n.scarf,a>0?.71:1.04),c)}}),(o,a,c,l,h)=>{r.rotation.x=.068+.159*a+.241*c+.044*U(o*3.2+l)*(.45+.55*a),r.rotation.z=.044*h*a}}var ou=1.483,au=2.686,n1=10,on=(i,e,t)=>i+(e-i)*t,lu=i=>i*i*(3-2*i),Rl=i=>ht(i,0,1),cu=(i,e,t)=>lu(Rl((i-e)/(t-e)));function _b(i,e,t){let n=on(.586*ou,.305*au,e),s=n/t,r=on(.341,.309,e),o=on(.75,.637,e),a=on(-.199,-.079,e),c=.551/t-.096*e*(1-e),l=8*e,h,u,d;if(i<s){let f=i/s,g=Rl((i-c)/(s-c));h=a*(1-cu(f,0,.182))+o*lu(g)-l*(s-c)*g*g*(1-g);let x=h>0?.218:-.084;d=Es*K(h)+x*U(h),u=r-i*t+x*(1-K(h))+Es*U(h)}else{let f=(i-s)/(1-s),g=r-n+.218*(1-K(o))+Es*U(o),x=r-.084*(1-K(a))+Es*U(a),m=t*(1-s);u=on(g,x,lu(f))-m*f*(f-1)*(2*f-1);let p=(f*(1-f))**2,_=4.15*(2*f-1)+.38,v=23*f**14;u-=e*p*(_+v);let y=Es*K(o)+.218*U(o),b=Es*K(a)-.084*U(a);d=on(y,b,lu(f))+on(.041,.237,e)*U(Te*f)**2*(1.33-.97*f)+e*.078*U(Te*Rl((f-.625)/.375))**2,h=o+on(.044,.59,e)*U(Te*Rl(f*1.81))**2,h=on(h,a,cu(f,.21,.884));let S=l*(1-s)*f*(1-f)**8;h+=S,d+=S*(.218*K(o)-Es*U(o)),u+=S*y}return{z:u,y:d,roll:h}}function vb(i,e){let t=ht(Math.hypot(i,e),.08,As+lr-1e-5),n=Math.acos(ht((t*t+As*As-lr*lr)/(2*t*As),-1,1)),s=Math.acos(ht((t*t-As*As-lr*lr)/(2*As*lr),-1,1)),r=-Math.atan2(e,i)-n;return{hip:r,knee:s,ankle:-r-s}}function i1({pelvis:i,torso:e,head:t,eyes:n,tail:s,arms:r,legs:o,drape:a,fit:c},l){let h=n.scale.y,{phase:u=.18,blend:d=0,run:f=0,raise:g=0}=l;return function(m,p,_=0,v=!1,y=!1){let b=(m+.28*U(m*1.47)+15.6)%3.9;n.scale.y=h*(1-.97*cu(b,1.72,1.8)*(1-cu(b,1.81,1.939)));let{look:S=0,turn:T=0,manner:C=0}=l,M=p>0?_/p:0,w=1-Math.exp(-p*(M>.01?14:11));d+=(Rl(M/.84)-d)*w;let A=on(ou,au,f);f+=(Number(v)-f)*(1-Math.exp(-n1*p)),g+=(Number(y)-g)*(1-Math.exp(-p*8));let I=on(ou,au,f),N=v?au:ou,F=(_+M*Math.log(I/A)/n1)/N,z=Math.abs(T)*(1-d);u=(u+F/c.height+z*p*1.24)%1;let D=d,Q=f*D,B=1-D,re=u*Ie,le=U(m*2.2),be=U(re-.162),Me=K(re-.21),Ne=on(.078,.113,f)*Me*D,Z=on(.029,.014,f)*be*D+B*(.011+.004*U(m*1.17)),$=on(.918+.0028*le,on(.875-.025*K(2*re-.37),.855-.027*K(2*re-1.41),f),D);for(let k of o){let{a:X}=k,fe=(u+(X===1?.5:0))%1,ye=_b(fe,f,I),he=on(.032*X,ye.z,D)+U(Ne)*k.hip.position.x,ke=on(Es,ye.y,D)+.081*z*Math.max(0,X*be),se=-Z+X*(B*(.045+c.arm*.058)-D*.014),P=$-ke,_e=vb(Math.hypot(P,se),he),{hip:G,knee:W,foot:te}=k;G.rotation.order="ZXY",G.rotation.set(_e.hip,0,Math.atan2(se,P)),W.rotation.x=_e.knee,te.rotation.set(_e.ankle+ye.roll*D,X*(.069+.355*B)-Ne,-G.rotation.z)}if(i.position.set(Z,$,0),i.rotation.y=Ne,e.rotation.set(.015+.061*D+.146*Q+.008*le*B,-Ne*2.06-.041*B+.017*U(m*1.04),-.022*be*D-.012*B),t.rotation.set(-.036-.131*B-.061*D-.109*Q+.016*K(m*1.94)*B,Ne*.945+.076*B*U(m*.8)-.094*B,.201*B+.017*be*D),l.manner!==void 0){let k=U(m*1.27+C*3)*B;e.rotation.x+=.026*C*D,e.rotation.y+=.25*S-.032*be*D,e.rotation.z-=.103*T*D+.027*k,t.rotation.y+=.77*S+.117*U(m*1.35+C)*D+.13*k,t.rotation.x+=.029*U(2*re+.7)*D+.047*k,t.rotation.z+=.049*T-.12*B+.025*C}s(m,D,Q,re,be);for(let{a:k,joint:X,fore:fe,wrist:ye}of r){let he=k*K(re-.3),ke=.38*D+.264*Q,se=c.arm>1.3?.39:c.arm<.75?.263:.307;X.rotation.set(.162+.023*D+.316*Q-he*ke,k*(-.092-.13*Q),k*(se+.02*B*le-.026*he*D)),fe.rotation.set(-.324-.206*D-.801*Q-.149*he*D+.026*le*B,0,-k*(.04+.116*B)),ye.rotation.set(.037+.055*D*he,k*.318,-k*(.057+.018*le)),l.manner!==void 0&&(X.rotation.x-=D*(.048*C*he+.046*k*U(re-.43)),X.rotation.z+=k*(.043*be*D+.036*C),fe.rotation.x+=D*(.105*C+.114*k*U(re-.67)),ye.rotation.z+=.12*be*D),k===-1&&g>.001&&(X.rotation.z=on(X.rotation.z,-1.1,g),X.rotation.x=on(X.rotation.x,-.42,g),fe.rotation.z=on(fe.rotation.z,-1.42+.21*U(m*9),g))}Object.assign(l,{phase:u,blend:d,run:f,raise:g}),a(-o[0].hip.rotation.x,-o[1].hip.rotation.x)}}function Cs(i,e={},{ground:t=!0,motion:n={}}={}){let s=ym(e),{fit:r}=s,o=j(i),a=j(o),c=j(a),l=j(c);a.scale.setScalar(r.height),l.scale.y=r.torso;let h=j(l,-.014,.626+r.neck+.148*r.head,.031);h.scale.y=r.cranium;let u=j(h);u.name="Lids",h.name="Head",h.userData.unit=r.head*.001,bi(h,"Portrait",p=>{Ym(p,s,u),Zm(p,s)}),Xe(u);let d=t1(l,s),f=Qm(c,s),g=[-1,1].map(p=>jm(l,p,s)),x=[-1,1].map(p=>Jm(c,p,s));t&&Qs(o,0,.018,0,1.032,.559);let m=i1({pelvis:c,torso:l,head:h,eyes:u,arms:g,legs:x,drape:f,tail:d,fit:r},n);return m(0,0),{root:o,motion:n,animate:m,carryTorch(p){let{joint:_,fore:v,wrist:y}=g[1];return _.rotation.set(-.37+.025*Math.sin(p*3.12),-.23,.44),v.rotation.set(-1.72+.032*Math.cos(p*2.71),.07,.05),y.rotation.set(.29,0,.02),y.localToWorld(We(0,-.105,.024))},reachForward(p){for(let{a:_,joint:v,fore:y,wrist:b}of g)v.rotation.x=-.5*p,v.rotation.z=_*(.12-.36*p),y.rotation.x=-.32-.87*p,b.rotation.z=_*1.3*p},coverEars(p){for(let{a:_,joint:v,fore:y,wrist:b}of g){let S=We(0,-1,0),T=v.quaternion.clone(),C=T.clone().setFromUnitVectors(S,We(.165*_,-.022,.27).normalize()),M=T.clone().setFromUnitVectors(S,We(-.174*_,.174,-.173).normalize()),w=T.clone().setFromUnitVectors(S,We(-.29*_,.87,-.36).normalize());v.quaternion.slerp(C,p),y.quaternion.slerp(C.invert().multiply(M),p),b.quaternion.slerp(M.invert().multiply(w),p)}},height:r.height*(.92+l.scale.y*(h.position.y+r.head*.239)),sockets:{head:h,torso:l,pelvis:c,rightHand:g[0].wrist,leftHand:g[1].wrist,rightFoot:x[0].foot,leftFoot:x[1].foot}}}function s1(){let i=new gs,e=new ys(-1,1,1,-1,.1,25),t=document.createElement("canvas");t.width=t.height=768;let n=t.getContext("2d"),s=n.createRadialGradient(301,270,19,330,328,612);s.addColorStop(0,"#f6e2d1"),s.addColorStop(.67,"#e5cab6"),s.addColorStop(1,"#c59e89"),n.fillStyle=s,n.fillRect(0,0,768,768),i.background=new bn(t),i.background.colorSpace=Wt;let r=new Ui("#fff0da",2.84);r.position.set(2.37,5.3,5.4),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-2.65,right:2.65,top:2.6,bottom:-2,near:1,far:15}),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-26e-5,r.shadow.normalBias=.0045;let o=new Ui("#ffd39e",2.41);o.position.set(-3,4,-4),i.add(r,o,new xs("#f8f5ff","#f1b891",1.61));let a=new _t(new sn(16,16),new cl({opacity:.222,color:"#744b32",depthWrite:!1}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a);let c=1,l=new _t(new Dr(.439,.467,64),new Bt({color:11032366,side:Ht}));l.rotation.x=-Math.PI/2,l.scale.y=1.36,i.add(l);let h=1.29;function u(f){let g=e.left+f/innerWidth*(e.right-e.left),x=1+Math.round(g/h);if(x>=0&&x<=2)return x}function d(f,g,x,m,p){l.visible=p!==void 0,l.visible&&l.position.set((p-1)*h,.009,0);let _=innerWidth,v=innerHeight,y=document.getElementById("editor").getBoundingClientRect(),b=y.width>_*.74?_:y.left,S=document.getElementById("preview").getBoundingClientRect().top;c+=(1-Math.exp(-18*m))*(x-c);let T=Math.min(S/(g+.263),b/(l.visible?4.05:1.84))/c,C=ht(1-c,0,.74)*g*.522,M=g*.5+C;e.left=-.5*b/T,e.right=e.left+_/T,e.top=S*.5/T,e.bottom=e.top-v/T,e.position.set(0,M+.478,6),e.lookAt(We(0,M,0)),e.updateProjectionMatrix(),f.render(i,e)}return{scene:i,render:d,spacing:h,pickBuild:u}}var r1="#32303a",hu="#9e422d",eo="#f0d19b";function o1(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s);let r=new bn(n);return r.colorSpace=Wt,r.anisotropy=4,new Xn({map:r,transparent:!0,roughness:1,depthWrite:!1})}function bb(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,1),i.fillStyle=r1,i.strokeStyle=r1,i.lineWidth=10,i.lineCap="round";let s=new Path2D("M -9 -55 L 13 -55 L 8 -15 L 26 8 L -21 8 L -8 -15 Z M -9 -54 L -6 -69 L 4 -69 L 4 -54 M -11 -68 Q -14 -86 9 -83 L 15 -71 L 11 -71 L 10 -64 Z");i.fill(s),i.stroke(new Path2D("M -8 5 L -18 35 L -39 54 L -32 56 M 11 4 L 29 22 L 27 56 L 36 56 M -6 -48 L -29 -37 L -33 -69 M 6 -48 L 31 -30 L 46 -50")),i.fill(new Path2D("M 35 -70 L 35 -64 Q 8 -63 39 -25 L 33 -22 L 55 -22 L 49 -25 Q 80 -63 53 -64 L 53 -70 Z")),i.strokeStyle=eo,i.lineWidth=2,i.stroke(new Path2D("M -18 3 L 20 3 M 31 -49 L 58 -49 M 5 -75 L 8 -75")),i.restore()}function a1(i,e,t,n,s){let r=o1(1024,256,o=>{o.fillStyle=hu,o.fillRect(0,208,1024,46),o.fillStyle=eo;for(let a=0;a<20;a++)o.save(),o.translate(a*52,212),o.fill(new Path2D("M0 0 H47 V36 H12 V14 H31 V22 H21 V28 H38 V8 H7 V36 H0 Z")),o.restore();for(let a=0;a<7;a++)bb(o,64+a*146,123,a<4?1:-1)});mn(i,new sn(s,s/4),r,e,t,n).castShadow=!1}function l1(i,e,t){let n=o1(768,768,r=>{r.translate(384,384);let o=(c,l)=>{r.fillStyle=l,r.beginPath(),r.arc(0,0,c,0,Ie),r.fill()};o(382,hu),o(373,eo),o(364,hu),o(293,eo),o(281,hu),o(274,eo),r.fillStyle=eo;for(let c=0;c<28;c++)r.rotate(Ie/28),r.fill(new Path2D("M -35 302 H 34 V 355 H -16 V 322 H 9 V 333 H -5 V 344 H 22 V 313 H -24 V 355 H -35 Z"));for(let c=0;c<2;c++)r.rotate(Te),r.fillStyle="#344256",r.fill(new Path2D("M -203 10 Q -137 -54 -70 -68 Q 30 -113 95 -58 L 147 -91 L 128 -51 Q 168 -47 217 40 Q 158 -8 66 -9 Q 49 25 2 34 L 17 -5 Q -70 7 -124 7 L -168 3 L -201 21 Z M 187 16 Q 230 -5 246 14 L 213 35 L 207 78 L 182 42 Z")),r.fillStyle=eo,r.fillRect(-137,-18,9,8),r.translate(0,116);r.resetTransform();let a=Et(53);for(let c=0;c<768;c+=8)for(let l=0;l<768;l+=8)r.fillStyle=a()>.5?"#ffffff14":"#602b0619",r.fillRect(c,l,8,8),r.fillStyle="#9e83665c",r.fillRect(c,l,1,8),r.fillRect(c,l,8,1)}),s=mn(i,new Lr(1.88,72),n,e,.011,t);return s.rotation.x=-Te/2,s.castShadow=!1,s}var fd={value:0};function Il(i){let e=Et(),t=new Uint8Array(256*256);for(let s=0;s<t.length;s++)t[s]=e()*255;let n=new qi(t,256,256,Qo);n.magFilter=vn,n.minFilter=xf,n.generateMipmaps=!0,n.wrapS=n.wrapT=Xi,n.needsUpdate=!0,i.onBeforeCompile=s=>{s.uniforms.sand={value:n},s.uniforms.weather=fd,s.vertexShader=`varying vec3 local; varying vec3 worldAt; varying vec3 facet;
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
 diffuseColor.rgb*=(.862+freckles)*(1.-vec3(.139,.109,.067)*smoothstep(.51,.93,cover));`)}}function Mb(i){let e=j(i);ee(e,"#efefdb",0,0,0,.09,.085,.256),ee(e,"#fff7da",0,.072,.18,.068),me(e,"#f8b643",[0,.053,.215],[0,.045,.339],.036,.005,5),st(e,"#e5eee8",[[0,0,-.12],[-.11,.024,-.374],[.106,.035,-.374]]),Xe(e);let t=[-1,1].map(n=>{let s=j(e);return st(s,"#e9e4ce",[[0,0,.141],[n*.35,.095,.06],[0,0,-.107],[n*.35,.095,.06],[n*.32,.057,-.123],[0,0,-.107]]),st(s,"#37464a",[[n*.35,.095,.06],[n*.65,.036,-.237],[n*.32,.057,-.123]]),Xe(s),s});return(n,s,r,o,a,c)=>{e.position.set(s,r,o),e.rotation.set(0,a,c,"YXZ");let l=.54*U(n*8.83)*Math.max(0,U(n*1.48))**2;t[0].rotation.z=-l,t[1].rotation.z=l}}function Sb(i,e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,1,32,32,31);s.addColorStop(0,"#fff"),s.addColorStop(1,"#fff0"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new Mt,o=[[41,3,-11.92],[44.12,1.38,-5.76],[95,Rt(95,35.81)+.46,35.81],[3,Rt(3,-50)+10.22,-50]],a=new nn(new Float32Array(o.length*12*3),3);r.setAttribute("position",a);let c=new nn(new Float32Array(a.count),1);r.setAttribute("density",c);let l=new Pr({color:"#e5dfd1",map:new bn(t),transparent:!0,size:1.69,depthWrite:!1});l.onBeforeCompile=u=>{u.vertexShader=`attribute float density; varying float fade;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 fade=density;`),u.fragmentShader=`varying float fade;
`+u.fragmentShader.replace("#include <map_particle_fragment>",`#include <map_particle_fragment>
 diffuseColor.a*=fade;`)};let h=new Ys(r,l);return h.frustumCulled=!1,i.add(h),u=>{l.opacity=1-e.value*.73;for(let[d,[f,g,x]]of o.entries())for(let m=0;m<12;m++){let p=(m/12+u*.257)%1;a.setXYZ(d*12+m,f+p*p*2.89+.22*U(m+u*2)*p,g+p*3.19,x+.54*p+.19*K(m+u*1.43)*p),c.setX(d*12+m,.29*U(p*3.14)*(1-p))}a.needsUpdate=c.needsUpdate=!0}}function c1(i,e){let t=Sb(i,e),n=Array.from({length:9},()=>Mb(i)),s=Et(445),r=new Mt,o=[];for(let h=0;h<210;h++)o.push(s()*25,s()*4,s()*25);r.setAttribute("position",new Je(o,3));let a=new Ys(r,new Pr({color:"#ffeb97",onBeforeCompile(h){h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=1.-smoothstep(.065,.49,length(gl_PointCoord-.5));`)},size:.038,transparent:!0,opacity:.68,depthWrite:!1}));i.add(a);let c=new pn({uniforms:{night:e},side:Mn,depthWrite:!1,vertexShader:`varying vec3 direction;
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
     }`}),l=mn(i,new Ur(66,32,16),c);return l.castShadow=l.receiveShadow=!1,l.renderOrder=100,l.frustumCulled=!1,(h,u)=>{fd.value=h,l.position.copy(u),t(h),a.material.opacity=.68+.28*e.value,a.material.size=.052+.036*e.value;let d=r.attributes.position;for(let f=0;f<d.count;f++){let g=f*3,x=(v,y)=>v-25*Math.round((v-y)/25),m=x(o[g]+.64*h+.27*U(h+f),u.x),p=x(o[g+2]+.17*h+.23*K(f*.48+h),u.z),_=Rt(m,p)+o[g+1]+U(f+h)*.24;d.setXYZ(f,m,m>46||Math.abs(p)>22?_:-4,p)}d.needsUpdate=!0,a.frustumCulled=!1;for(let f=0;f<n.length;f++){let g=h*(.22+.014*f)+f*1.8,x=-6+K(g)*(9+f%3),m=(f<4?0:f<7?-39:39)+U(g)*13;n[f](h+4*f,x,4.51+e.value*18+.61*(f%4)+1.26*K(g*2),m,Math.atan2(-U(g)*(9+f%3),K(g)*13),.24+.09*U(g*3))}}}var Pl={Kore:{speed:1.24,stops:[[1.82,8.97,.3,1.55],[-2.62,8.93,3.2,-1.38],[-1.34,5.62,2.2,-2.69],[2.17,4.11,1.2,0],[5.97,9.31,3.7,0]]},Doros:{speed:1.31,stops:[[4.11,-2.38,2.1,-1.94],[.88,-.63,1,-1.37],[-1.43,.16,4.1,-.96],[.68,-1.53,1.54,.78]]},Phaon:{speed:1.47,stops:[[9.21,1.28,.2,1.57],[13.34,2.36,.46,1.31],[19.73,1.74,2.23,2.67],[24.58,5.23,.4,0],[21.7,10.39,5,0],[22.79,1.02,.7,-1.56],[15.42,2.41,.4,-1.6]]},Cleo:{speed:1.21,stops:[[41.26,-8.62,3.4,Math.PI],[41.89,-5.69,2.7,1.5],[37.08,-3.44,1,-1.2],[37.63,-8.31,3.1,2.71]]},Simo:{speed:1.54,stops:[[36.1,5.32,.8,Math.PI],[36.54,-1.07,1,1.54],[44.43,1.5,3.17,1.4],[37.18,2.24,.8,0],[38.74,9.91,5.8,.82]]},Lydos:{speed:1.28,stops:[[11,-32,1.23,.62],[16.2,-30.58,4.7,0],[21,-34.92,.5,1.24],[30,-36.52,3.14,1.57],[19.3,-33.47,1.07,-1.67]]},Thessa:{speed:1.16,stops:[[47.61,13.6,2.51,1.52],[48.62,6.27,.88,1.46],[57.71,6.17,.4,0],[58.66,14.32,4.19,-1.67],[57.31,24.08,2.95,-1.34],[50.07,23.17,1.33,Math.PI]]},Melas:{speed:1.42,stops:[[66.7,-28,1.48,1.48],[82.32,-27.96,3.1,1.91],[87.56,-31.69,2.91,Math.PI],[82.53,-27.63,.35,-1.58]]},Tima:{speed:1.39,stops:[[33.67,32,.41,-1.57],[22.3,33.01,2.7,0],[17.57,36.16,2.3,-1],[24.12,42.26,.62,1.57],[38.14,43.71,4.9,.22]]}},$i=([i,e],[t,n])=>Math.hypot(t-i,n-e),ua=([i,e],[t,n],s)=>[i+s*(t-i),e+s*(n-e)];function h1(i,e){let t=[e[0]];for(let s=1;s<e.length-1;s++){let r=e[s-1],o=e[s],a=e[s+1],c=$i(r,o),l=$i(o,a),h=Math.min(.78,.41*c,.41*l);if(h<.05){t.push(o);continue}let u=ua(o,r,h/c),d=ua(o,a,h/l),f=[u];for(let g=1;g<=6;g++){let x=g/6;f.push(ua(ua(u,o,x),ua(o,d,x),x))}f.every((g,x)=>i.clear(x?f[x-1]:t.at(-1),g))&&i.clear(d,a)?t.push(...f):t.push(o)}t.push(e.at(-1));let n=[0];for(let s=1;s<t.length;s++)n.push(n[s-1]+$i(t[s-1],t[s]));return{length:n.at(-1),at(s){for(let r=1;r<t.length;r++)if(n[r]>s)return ua(t[r-1],t[r],(s-n[r-1])/(n[r]-n[r-1]));return t.at(-1)}}}function wb(i,e,t,n){let s=$i(e,t);if(s<.86||s>2.32||$i(n,t)<1.3)return;let r=(t[0]-e[0])/s,o=(t[1]-e[1])/s,c=(n[0]-e[0])*o-(n[1]-e[1])*r<0?-1:1;for(let l of[c,-c]){let h=x=>[t[0]+r*x+l*o*1.04,t[1]+o*x-l*r*1.04],u=h(-.54),d=h(.62);if(!i.clear(e,u)||!i.clear(u,d)||!i.clear(d,n))continue;let f=h1(i,[e.slice(),u,d,n]),g=!0;for(let x=0;x<=f.length;x+=.071)if($i(f.at(x),t)<.88){g=!1;break}if(g)return f}}function u1(i,{stops:e,speed:t}){let n=e.map(([l,h],u)=>{let[d,f]=e[(u+1)%e.length];return h1(i,[[l,h],...i.route([l,h],[d,f])])}),s=0,r=0,o=e[0][2],a=0,c=null;return(l,h,u,d)=>{let f=l.point,g=l.root.rotation.y;if(d)return a=0,[0,g];let x=c??n[s],m=[u.x,u.z],p=$i(m,f);!c&&o<=0&&p<2.32&&$i(m,x.at(r+p))<.82&&(c=wb(i,f,m,x.at(x.length)),c&&(x=c,r=0));let v=(C=>{let[M,w]=x.at(r+C);return Math.atan2(M-f[0],w-f[1])})(.42);if(o>0)return o-=h,[0,o<.235?v:e[s][3]];let y=x.length-r,b=qn(g,v);a=Math.min(t,a+h*2.83,Math.sqrt(4.2*y));let S=Math.min(y,a*h*Math.max(0,Math.cos(b))),T=x.at(r+S);return $i(m,T)<.805&&$i(m,T)<p?(a=0,[0,Math.atan2(u.x-f[0],u.z-f[1])]):(r+=S,f[0]=T[0],f[1]=T[1],y-S<1e-6&&(c=null,r=a=0,s=(s+1)%e.length,o=e[s][2]),[S,v])}}var f1=Ta.flatMap((i,e)=>i.slice(1).map(([t,n],s)=>{let[r,o]=i[s],a=t-r,c=n-o;return{x:r,z:o,a,b:c,len:a*a+c*c,r:e<4?1.47:1}}));function io(i,e){let t=20;for(let n of f1){let s=i-n.x,r=e-n.z;if(Math.abs(s)>Math.abs(n.a)+t+2||Math.abs(r)>Math.abs(n.b)+t+2)continue;let o=ht((s*n.a+r*n.b)/n.len,0,1);t=Math.min(t,Math.hypot(s-o*n.a,r-o*n.b)-n.r)}return t}var Ll=(i,e,t)=>Object.values(Mu).some(([n,s,r])=>Math.hypot(n-i,s-e)<r+t),to=-10,no=-80,fa=136,da=160;function Tb(i){let e=document.createElement("canvas"),t=16;e.width=fa*t,e.height=da*t;let n=e.getContext("2d",{willReadFrequently:!0}),s=Et(3929);n.scale(t,t),n.translate(-to,-no);function r(c,l,h,u){let d=n.createRadialGradient(c,l,0,c,l,h);d.addColorStop(0,u),d.addColorStop(.44,u+"aa"),d.addColorStop(1,u+"00"),n.fillStyle=d,n.fillRect(c-h,l-h,2*h,2*h)}n.fillStyle="#afaa5d",n.fillRect(to,no,fa,da);for(let c=0;c<5200;c++){let l=to+fa*s(),h=no+da*s(),u=s()+.16*K(l*.31)+.19*U(h*.24+l*.32),d=l<3?"#d6b175":l>87&&h>-17&&h<25?"#b9a07b":h<-36&&l>25&&l<71?"#76844c":Math.abs(l-75)<8?"#899c49":u<.36?"#9da355":u<.73?"#b9af60":"#cbaf67";r(l,h,.7+4*s(),d)}for(let[c,l,h]of Object.values(Mu))r(c,l,h+1.3,"#c5a265");for(let[c,l,h,u]of Aa){n.fillStyle="#bc8f48",n.fillRect(c-h/2,l-u/2,h,u),n.fillStyle="#977039";for(let d=0;d<h;d+=.32)n.fillRect(c-h/2+d,l-u/2,.064,u)}for(let[c,l,h]of xo)n.fillStyle="#a57b44",n.fillRect(c-.48,l-h/2,.96,h),n.fillStyle="#98713d",n.fillRect(c-.22,l-h/2,.44,h);n.lineCap=n.lineJoin="round";for(let[c,l]of[[1.25,"#b6985f55"],[.68,"#caa86abf"],[.16,"#d5b278"],[-.42,"#dec08b"]])for(let[h,[u,...d]]of Ta.entries()){n.strokeStyle=l,n.lineWidth=(h<4?2.94:2)+c,n.beginPath(),n.moveTo(...u);for(let f of d)n.lineTo(...f);n.stroke()}for(let{x:c,z:l,a:h,b:u,r:d,len:f}of f1){n.save(),n.translate(c,l),n.rotate(Math.atan2(u,h));for(let g=0;g<Math.sqrt(f)*29;g++){let x=s()*Math.sqrt(f),m=(s()-.5)*2*d;n.fillStyle=g%3?"#8a5e363b":"#f8dfb78d",n.fillRect(x,m,.046+s()**3*.283,.045+s()*.05)}n.restore()}for(let c=0;c<52500;c++){let l=to+fa*s(),h=no+da*s();n.fillStyle=c%3?"#77522c27":"#ffedb74a",n.beginPath(),n.ellipse(l,h,.042+.137*s(),.03+.07*s(),s()*Ie,0,Ie),n.fill()}for(let[c,l,h,u]of i){n.save(),n.translate(c,l),n.scale(h,u);let d=n.createRadialGradient(0,0,0,0,0,1.56);d.addColorStop(0,"#442814c9"),d.addColorStop(.5,"#52352073"),d.addColorStop(1,"#52352000"),n.fillStyle=d,n.fillRect(-1.56,-1.56,3.12,3.12),n.restore()}let o=new bn(e);o.colorSpace=Wt,o.anisotropy=4;let a=new Xn({map:o,roughness:1});return Il(a),a}function Ab(i,e){let t=Tb(e),n=[];for(let s=to;s<to+fa;s+=16)for(let r=no;r<no+da;r+=16){let o=[],a=[],c=[];for(let u=0;u<=32;u++)for(let d=0;d<=32;d++){let f=s+d*.5,g=r+u*.5,x=Rt(f,g);if(f<zt.west&&(x-=Math.min(2,(zt.west-f)*(g>=zt.north&&g<=zt.south?3.2:1.5))),Su(f,g)&&(x=Math.min(-.061,x)),o.push(f,x,g),a.push((f-to)/fa,1-(g-no)/da),!d||!u||Ea(f-.25,g-.25))continue;let m=u*33+d;c.push(m-34,m-1,m-33,m-1,m,m-33)}if(!c.length)continue;let l=new Mt;l.setAttribute("position",new Je(o,3)),l.setAttribute("uv",new Je(a,2)),l.setIndex(c),l.computeVertexNormals();let h=mn(i,l,t);h.castShadow=!1,n.push(h)}return n}function Eb(i,e){let t=Et(107),n=new Map,s=new Xn({vertexColors:!0,side:Ht,roughness:.98});s.onBeforeCompile=a=>{a.uniforms.breeze=e,a.vertexShader=`uniform float breeze; attribute float tip;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     float gust=sin(position.x*.93+position.z*.57-breeze*1.76)+.47*sin(position.z*2.3-breeze*2.8);
     transformed.xz+=tip*vec2(.19,.07)*gust;
   `)};let r=["#7a8935","#a2aa45","#b9ba54","#d4be60","#cc9d44","#89934a","#fff1c1","#c74624","#cf924a","#869b49","#738038","#e8cc71","#ae8241"].map(a=>new Oe(a));function o(a,c,l,h,u,d=!1){let f=Math.floor(a/12)+32*Math.floor(c/12);n.has(f)||n.set(f,{p:[],c:[],t:[]});let{p:g,c:x,t:m}=n.get(f);function p(_,v,y,b,S,T){g.push(_,v,y),x.push(b.r*S,b.g*S,b.b*S),m.push(T)}for(let _=0;_<u;_++){let v=t()*Ie,y=l*t()*.86,b=l*(.53+t()*.67),S=.033+b*.079,T=a+y*K(v),C=c+y*U(v),M=Rt(T,C)-.021;if(Math.abs(T-Ft.x)<4.93&&Ft.crossings.some(z=>Math.abs(C-z)<2.31))continue;let w=S*K(v),A=S*U(v),I=r[h],N=T+.36*b*U(v),F=C-.36*b*K(v);if(p(T-w,M,C-A,I,.44,0),p(T+w,M,C+A,I,.55,0),p(N,M+b,F,I,1.29,b),d&&_%3===0){let z=r[d];for(let D of[-1,1])p(N,M+b-.02,F,z,.7,b),p(N+D*w*1.13,M+b+.045,F+D*A*1.13,z,1.2,b),p(N-A,M+b+.042,F+w,z,1,b)}}}for(let a=0;a<24700;a++){let c=-4+117*t(),l=-69+138*t();if(c<47&&l>-22.52&&l<20.54||ks(c,l)<3.1||io(c,l)<-.12||Ll(c,l,-.57))continue;let h=Math.abs(c-Ft.x)<6,u=h||l<-36&&c>29,d=U(c*.63+l*.14)+U(l*.77-c*.39),f=(.14+.23*t())*(h?1.68:1),g=u?9+a%2:d<0?a%3:2+a%4;if(o(c,l,f,g,6+Math.floor(t()*5),a%7===0?6+a%3:!1),a%15===0&&io(c,l)>1)for(let x=0;x<6;x++){let m=Ie*t(),p=t()*.86;o(c+p*U(m),l+p*K(m),f*1.19,g,7,a%2?6:7)}}for(let[a,c,l,h]of Aa)for(let u=0;u<l*h*21;u++)o(a+(t()-.5)*l,c+(t()-.5)*h,.73+t()*.29,u%3?11:12,5);for(let{p:a,c,t:l}of n.values()){let h=new Mt;h.setAttribute("position",new Je(a,3)),h.setAttribute("color",new Je(c,3)),h.setAttribute("tip",new Je(l,1)),h.computeVertexNormals();let u=mn(i,h,s);u.castShadow=!1}}function d1(i,e,t){let n={value:0},s=Ab(i,e);Eb(i,n);let r=Nm(i,t);s.push(r);for(let o of Ft.crossings){let a=mn(i,new sn(9.12,3.7),new Bt({visible:!1}),Ft.x,0,o);a.rotation.x=-Math.PI/2,a.castShadow=!1,s.push(a)}return{ground:s,update(o,a){n.value=o,r.material.uniforms.reflection.value=Math.min(1,Math.max(0,(a.x-41)/10)),r.material.uniforms.clock.value=o}}}function p1(i,e){let t=Et(82);function n(a,c){let l=[],h=[],u=[];for(let d=0;d<13;d++){let f=d*2.4,g=.15+t()*.51,x=g*U(f),m=g*K(f),p=.75-.72*g+t()*.14;ee(a,d%2?"#637536":"#7a893c",x,p-.123,m,.39,.247,.364).rotation.y=f;for(let _=0;_<10;_++){let v=_*2.4+f,y=.38*t(),b=x+y*K(v),S=m+y*U(v),T=p+.074-y*.46,C=_%3?l:h,M=.12*U(v),w=.12*K(v);if(C.push([b,T-.08,S],[b+M,T+.129,S+w],[b-w,T+.08,S+M]),c&&_===0)for(let A=0;A<3;A++){let I=A*Ie/3;u.push([b,T+.079,S],[b+.142*U(I),T+.176,S+.142*K(I)],[b+.11*U(I+1.51),T+.163,S+.11*K(I+1.51)])}}}st(a,"#929e46",l),st(a,"#b4bb5f",h),c&&st(a,"#ffd79c",u)}let s=Array.from({length:4},(a,c)=>{let l=j(null);if(c<2)n(l,c===1);else if(c===2)for(let h=0;h<12;h++){let u=h*2.4,d=.12+t()*.51;ee(l,h%3?"#aa8e6d":"#d2b590",U(u)*d,.024,K(u)*d,.068+t()*.14,.05+t()*.11,.117).rotation.y=u}else for(let h=0;h<19;h++){let u=h*2.4,d=.1+t()*.38,f=d*K(u),g=d*U(u),x=.59+t()*.48;st(l,h%2?"#839338":"#b1ae47",[[f-.049,-.08,g],[f+.062,-.08,g],[f*1.52,x,g*1.37]]),h%4===0&&(me(l,"#8d8342",[f,0,g],[f,x,g],.021,.013,4),ee(l,"#8b522b",f,x,g,.048,.123,.048))}return Xe(l).children[0]}),r=new Map,o=(a,c,l,h)=>{let u=a+4*(Math.floor(c/23)+16*Math.floor(l/23));r.has(u)||r.set(u,{i:a,items:[]});let d=new xt().makeRotationY(Ie*t()).scale(new O(h,h,h));r.get(u).items.push(d.setPosition(c,Rt(c,l),l))};for(let a=0;a<2500;a++){let c=-4+112*t(),l=t()*132-66;Ea(c,l)||ks(c,l)<4||io(c,l)<-.32||o(2,c,l,.39+t()*.64)}for(let[a,c,l]of[...e])if(!(l>2.3||t()>.67))for(let h=0;h<3;h++){let u=t()*Ie,d=.67+t()*1.04,f=a+d*U(u),g=c+d*K(u);if(io(f,g)<.68||Ll(f,g,.69)||ks(f,g)<3.4||Ea(f,g))continue;let x=.39+t()*.62;o(h%2,f,g,x),e.push([f,g,x,x])}for(let a=0;a<300;a++){let c=t()*132-66,l=t()<.5?-1:1;if(Ft.crossings.some(u=>Math.abs(c-u)<2.84))continue;let h=75+.45*U(c*.36)+.32*K(c*.68)+l*(3.15+t()*.85);o(3,h,c,.53+t()*.74)}for(let{i:a,items:c}of r.values()){let l=s[a],h=new sl(l.geometry,l.material,c.length);c.forEach((u,d)=>h.setMatrixAt(d,u)),h.receiveShadow=!0,h.castShadow=a!==2,i.add(h)}}function m1(i,e,{pot:t,crate:n}){let s=Et(779);i(94,-40,r=>{let o=Rt(94,-40);for(let a=-5;a<=5;a++)for(let c=-5;c<=5;c++){let l=94+a*.832,h=-40+c*.832;if(Math.hypot(a,c)>5.7||s()<.17)continue;let u=H(r,a%4&&c%4?"#c6ae88":"#b79070",l-94,Rt(l,h)-o-.061,h+40,.79,.156,.789);u.rotation.z=Rt(l+.5,h)-Rt(l-.5,h),u.rotation.x=Rt(l,h-.5)-Rt(l,h+.5),u.rotation.y=s()*.041}});for(let[r,o]of[[89.78,-45.2],[98,-36.27],[95,-46.48],[90,-36.58]])i(r,o,a=>{for(let c=0;c<5;c++)H(a,c%2?"#b69971":"#dac297",.65*s(),s()*.26,s()*.61,.62,.28,.48).rotation.set(.12,.49*c,.16)}),e.push([r+.31,o+.33,.93]);for(let[r,o]of[[51,-.8],[56.37,-25.24],[65.48,23.92],[7.64,30.8],[38.46,-33.03],[-.29,-26.38],[82.35,-25.79],[84.32,23.77]])i(r,o,a=>{oe(a,"#b69575",0,.11,0,.395,.5,.325,8),oe(a,"#ecd1a1",0,.734,0,.253,.96,.209,8),oe(a,"#52746a",0,1.18,0,.23,.13,.241,8),ee(a,"#cb9242",0,1.32,0,.173,.167,.173);for(let c=0;c<4;c++)H(a,"#735232",0,.77-c*.072,.209,.16,.021,.043)},Math.atan2(14.5-r,-o)),e.push([r,o,.562]);for(let[r,o,a]of[[48.57,7.91,4],[43.16,25.48,3],[27.28,32.27,2],[40.63,32.98,4]])i(r,o,l=>{let h=Rt(r,o);for(let u=0;u<=a;u++){let d=u*1.74,f=Rt(r+d,o)-h;if(H(l,"#75432b",d,f+.387,0,.127,1.016,.14).rotation.z=s()*.076,u!==0)for(let g of[.33,.69])me(l,"#ad7440",[d-1.74,Rt(r+d-1.74,o)-h+g,.037],[d,f+g,.031],.059,.05,5)}}),e.push([r+a*1.74/2,o,a*1.74/2+.28,.338]);for(let[r,o]of[[91.33,42],[98,44],[53.88,-44.12],[3.91,-53.54],[37.26,49.5],[18.34,-29.5],[98,18.88]])i(r,o,a=>{n(a,0,0,0),t(a,.63,0,.46,.281),t(a,.15,0,.693,.204)}),e.push([r+.26,o+.24,1,1])}var jt="#75452d",Bn="#ad7040",Mi="#e8b976",cr="#987e63",Nl="#ffe4b7",Zn="#e8c397",ma="#b34c31",Cb="#43633b",Ul="#305a6b",pa="#eba641";function Rb(i,e){let t="#754e39";ri(i,t,[[-.34,.38],[.52,.24],[2.04,.186,.159,.079],[3.59,.167,.13,-.165],[4,.116]],7);for(let n=0;n<9;n++){let s=n*2.399,r=1.55*(1-n/12),o=3.03+n*.189,a=r*K(s),c=r*U(s);me(i,t,[0,o-.94,0],[a,o+.05,c],.106,.052,5),n<6&&me(i,t,[0,.21,0],[.72*K(s),-.06,.72*U(s)],.14,.049,5);for(let l=0;l<4;l++){let h=a+.46*U(s+l*1.57),u=c+.46*K(s+l*1.57);ee(i,l%2?"#335339":"#4b6939",h,o,u,.94,.61,.79).rotation.y=s,ee(i,e()<.42?"#657d3d":"#788949",h,o+.31,u,.79,.48,.77).rotation.y=s}}}function Ib(i,e,t){for(let n of[-e/2,0,e/2])H(i,jt,n,.53,0,.106,1.68,.131),H(i,Bn,n,1.19,0,.118,.106,.774);for(let n of[.81,1.22])H(i,Bn,0,n,0,e,.059,.058);for(let n=0;n<e;n++){let s=j(i,-e/2+n+.5,0,0);Pt(s,jt,[[.08,-.36,.03],[-.12,.45,0],[.08,1,0],[.34,1.18,.03]],.068,.043,5);for(let r=0;r<14;r++){let o=r*2.39,a=.44*U(o),c=.35*K(o),l=1.23+t()*.21-.18*Math.abs(K(o));ee(s,["#628131","#809536","#49682b","#99ab42"][r%4],a,l,c,.278,.097,.29).rotation.set(.44*K(o),o,.27*U(o))}for(let r of[-1,1])for(let o=0;o<8;o++)ee(s,o%2?"#613969":"#50305c",r*.23+.095*U(o*2.4),.971-o*.045,r*.295+.091*K(o*2.4),.081-o*.0035)}}function Pb(i,e){for(let t of[-1,1]){for(let n=0;n<6;n++)H(i,n%3?e:"#f7cc8d",t*.91,.991,(n-2.5)*.568,2.78,.054,.573).rotation.z=-t*.843;for(let n=-3;n<=3;n++)me(i,n%3?e:Mi,[0,2.064,n*.568],[t*1.879,-.021,n*.568],.026,.037,5);for(let n of[-1,1]){let s=j(i,2.079*n,.044,t*2);oe(s,jt,0,0,0,.047,.38,.046,6),oe(s,Mi,0,.097,0,.063,.092,.061,6)}H(i,jt,0,.923,t*1.78,.082,2.44,.105);for(let n of[-1,1])me(i,Mi,[0,2.09,t*1.72],[2.25*n,-.12,t*2.02],.027)}H(i,jt,0,2.09,0,.083,.105,4.07),st(i,e,[[-1.86,-.1,-1.711],[0,2.11,-1.711],[1.86,-.1,-1.711]]),H(i,"#775c45",0,.035,0,3.82,.217,3.58),rr(i,-.68,1.69,.8)}var Dl=6.12;function g1(i,e){let t=e?6.84:8.67,n=e?2.1:2.67;ri(i,"#eed1a2",[[-.83,n],[.25,n],[t,n*.71]],14);for(let r=0;r<6;r++){let o=n*(1-r*.057)+.036;oe(i,r%2?Zn:e?Ul:ma,0,t*r/5,0,o,r===5?.21:.145,o,14)}for(let r=0;r<7;r++){let o=j(i,0,0,0,r*Ie/7+Te/14);H(o,"#644538",0,t-.93,n*.73,.33,.76,.24),H(o,Zn,0,t-1.31,n*.73,.44,.119,.33)}for(let r=0;r<14;r++){let o=j(i,0,0,0,r*Ie/14+Te/14);for(let a=0;a<6;a++){let c=(r*23+a*17)%29/29*(t-1.5)+.29;H(o,a%3?"#d8ad7b":"#d1a374",.67*U(r*12+a*7),c,n*(1-.29*c/t)*.975,.274,.112,.028)}r%2===0&&(H(o,e?Ul:ma,0,t-.86,n*.738,.04,.72,.16),H(o,Nl,0,t-.521,n*.738,.62,.095,.38))}let s=j(i,0,0,0,e?-Te/14:Te/14);for(let r of[-1,1]){for(let o=0;o<4;o++)H(s,o%2?"#995434":"#a66937",r*(o+.5)*.158,1.056,n*1.014,.15,2.09,.031);for(let o of[.53,1.78])H(s,"#503936",r*.313,o,n*1.026,.586,.079,.049);ee(s,pa,r*.132,1.09,n*1.04,.066)}H(s,jt,0,1.04,n*.956,1.31,2.29,.22);for(let r=-1;r<=1;r+=2)H(s,Zn,r*.732,1.09,n*.958,.173,2.35,.255);if(H(s,Bn,0,2.27,n*.952,1.89,.186,.33),e){for(let[r,o,a,c]of[[.27,2.17,.31,cr],[2.49,1.976,.087,Zn],[4.39,1.81,.124,Bn],[6.52,1.62,.29,jt],[6.81,1.79,.21,Bn]])oe(i,c,0,r,0,o,a,o,14);for(let r=0;r<14;r++){let o=j(i,0,0,0,r*Ie/14+Te/14);if(H(o,Bn,0,6.53,1.61,.123,.59,.33),r%3===0){let a=j(o,0,3.66,1.769);a.rotation.x=-.09,H(a,"#44352c",0,0,0,.534,.938,.084);for(let c of[-1,1])H(a,Nl,c*.309,0,0,.101,1.117,.13),H(a,jt,c*.105,0,.065,.051,.958,.071),H(a,Zn,0,c*.49,.078,.79,.112,.26)}for(let a=0;a<3;a++)H(o,r%3?cr:"#99795c",(a-1)*.298,.55,2.027,.288,.189,.097)}for(let r=0;r<6;r++){let o=2.027-r*.311;oe(i,r%2?"#b85134":"#c95e3a",0,7.093+r*.245,0,o,.286,o-.342,28);for(let a=0;a<28;a++){let c=j(i,0,0,0,a*Ie/28);me(c,"#e58959",[0,6.958+r*.245,o],[0,7.192+r*.245,o-.29],.032,.026,5)}}ee(i,pa,0,8.56,0,.137,.23,.137),me(i,jt,[0,Dl,1.26],[0,Dl,2.61],.196,.16,10);for(let r of[1.72,2.17])me(i,pa,[0,Dl,r],[0,Dl,r+.09],.218,.218,12);for(let r=0;r<6;r++)H(s,r%2?Bn:jt,0,1.39+r*.121,2.192,.164,.094,.056);for(let r=0;r<3;r++)H(s,Zn,0,.067+r*.116,2.212,1.94-r*.138,.128,.74-r*.189)}else{oe(i,Zn,0,8.81,0,2.37,.26,2.37,14),oe(i,Ul,0,9.05,0,2.29,.21,2.29,14);for(let r=0;r<8;r++){let o=r*Te/4;or(j(i,0,9.15,0),1.71*K(o),1.71*U(o),2.91)}oe(i,ma,0,12.74,0,2.49,1.42,.23,12),oe(i,pa,0,13.53,0,.23,.47,.055,8),oe(i,"#48382e",0,9.51,0,.47,.72,1.04)}}function Lb(i,e){for(let t=-11;t<=11;t++){let n=j(i,t*.4,0,0);H(n,e?t%3?Zn:"#f6dbb0":t%3?Bn:"#8f542e",0,-.102,0,.391,.194,3.76);for(let s of[-1,1])e?H(n,t%3?cr:Zn,0,.12,s*1.88,.39,.29,.32):oe(n,"#594539",0,.003,s*1.6,.026,.015,.026,5)}if(e)for(let t of[-1,1]){for(let n=0;n<4;n++)H(i,n%2?cr:Zn,t*3.58,-.212-n*.388,0,1.33,.374,3.94);for(let n=-9;n<=9;n++){let s=n*Te/19,r=j(i,3.05*U(s),-.917+.651*K(s),1.693*t);H(r,n%3?Zn:"#d4aa7f",0,0,0,.49*K(s)+.043,.478,.38).rotation.z=-.22*U(s)}}else for(let t=-11;t<=11;t++){let n=j(i,.4*t,.002,0);for(let s=0;s<3;s++){let r=U(t*16+s*2.17)*.142,o=U(t*12+s)*1.23;H(n,s===1?"#865332":"#bf804c",r,0,o,.013,.005,.39+.19*K(t*s)).rotation.y=.025*U(s+t)}}for(let t of[-1,1]){H(i,e?cr:jt,0,-.282,t*1.47,9.11,.237,.284);for(let n=-2;n<=2;n++){let s=j(i,n*2.16,0,t*1.87);if(e)H(s,Zn,0,.41,0,.391,.861,.412),H(s,Nl,0,.891,0,.467,.131,.463);else{oe(s,jt,0,-.438,0,.13,2.66,.131,8);for(let r=0;r<3;r++)oe(s,Mi,0,.661+r*.053,0,.15,.046,.148,8);oe(s,Mi,0,.897,0,.112,.023,.111,8),oe(s,jt,0,.91,0,.058,.008,.055,8),oe(s,"#583724",0,-.361,0,.139,.181,.143,8),n<2&&me(s,jt,[0,-.753,0],[1.074,-.158,0],.075,.071,6),n>-2&&me(s,jt,[0,-.753,0],[-1.074,-.158,0],.075,.071,6),n<2&&Pt(s,Mi,[[0,.72,0],[1.08,.514,0],[2.16,.72,0]],.045)}}if(e)for(let n=-4;n<=4;n++)H(i,n%3?Zn:"#f6d5ae",n*.961,.614,t*1.88,.946,.199,.27),Math.abs(n)%2===1&&H(i,cr,n*.961,.761,t*1.88,.096,.092,.235)}}function x1(i,e,t,{pot:n,crate:s,lights:r}){let o=Et(227),a=[],c=[],l=[];function h(y,b,S,T=0){let C=j(i,y,Rt(y,b),b,T);return S(C),Xe(C),C}function u(y,b,S,T,C,M,w="#c49665",A=0,I){let N=h(y,b,S,A);return e.push([y,b,T,I]),a.push([y,b,T*.84,w]),l.push([y,b,T,I??T]),t("site-"+y+"-"+b,N,{name:C,examine:M,kind:"site"},[]),N}for(let[y,b]of Ft.crossings.entries()){let S=j(i,Ft.x,0,b);Lb(S,!y);let T=-4.32;oe(S,jt,T,1.63,-1.87,.095,1.65,.087,8);for(let C of[1.01,1.93,2.32])oe(S,pa,T,C,-1.87,.108,.06,.108,8);r.lantern(Ft.x+T,1.985,b-1.79),Xe(S);for(let C of[-1,1])e.push([75,b+C*1.894,4.78,.344])}let d=u(3,-50,y=>g1(y,!1),3,"The Pharos","The stone on the seaward side has worn as smooth as soap.","#c75c3e");r.flame(j(d,0,9.846,0),1.712,1.38,24,11),u(13,-27.8,y=>{H(y,jt,0,.41,0,8.4,.29,.15);for(let b=-4;b<=4;b++){let S=j(y,b,0,0),T=1.61-.061*b*b;H(S,Bn,0,.17,0,.263,.405,2.98);for(let C of[-1,1])Pt(S,jt,[[0,.48,0],[0,.71,C*T*.66],[0,1.19,C*T],[0,2,C*T*1.12]],.104,.079),me(S,Bn,[0,0,C*1.67],[0,1.12,C*T],.096)}for(let b of[-1,1])for(let S=0;S<4;S++){let T=Array.from({length:9},(C,M)=>[M-4,.865+S*.196,b*(1.61-.061*(M-4)**2)*(.83+S*.097)]);Pt(y,S%2?Bn:"#cc9055",T,.104,.104,6)}},4.54,"Shipwright\u2019s cradle","A child has scratched a little fleet of warships into the keel.","#925032",0,2.06);for(let[y,b,S]of[[7,-29.1,.2],[20,-28,0],[32,-37.3,.05],[35,-43.6,.55],[42,-37.36,1.21]])u(y,b,T=>{for(let C=0;C<6;C++){let M=C<3?0:C<5?1:2,w=(C-[1,3.5,5][M])*.47,A=M*.398+.21;me(T,jt,[w,A,-1.84],[w,A,1.84],.233,.224,9);for(let I of[-1,1])me(T,Mi,[w,A,1.837*I],[w,A,1.86*I],.19,.19,9),me(T,Bn,[w,A,1.86*I],[w,A,1.87*I],.09,.088,9)}},S>1?2.23:1.28,"Seasoned pine","The red mark on the ends belongs to the shipyard.","#ac7245",S,S>1?1.3:2.26);let f=u(39,47,y=>g1(y,!0),2.49,"Grain mill","A floury handprint on the latch. A much smaller one on the lintel.","#b47b48",Te),g=Te+3*Te/14;r.lantern(39+1.931*U(g),f.position.y+2.07,47+1.931*K(g),g);let x=j(f,0,Dl,2.51);x.name="Mill sails";for(let y=0;y<8;y++){let b=j(x);b.rotation.z=y*Te/4,me(b,jt,[0,.025,0],[0,3.36,0],.071,.039,7);for(let T of[.58,2.97,3.14])me(b,Mi,[0,T,0],[0,T+.046,0],.067,.064,8);let S=(T,C)=>[T*C*1.013,.69+2.46*C-T*C*.105,.022-.135*T+.17*C*U(Te*T)];for(let T=0;T<8;T++)for(let C=0;C<5;C++){let M=C/5,w=T/8,A=S(M,w),I=S(M+.2,w),N=S(M+.2,w+.125),F=S(M,w+.125);st(b,T===7?y%2?ma:Ul:C%2?"#f1cb8c":Nl,[A,I,N,N,F,A])}me(b,Mi,S(0,0),S(1,1),.022),me(b,Mi,S(1,1),[2.31,2.31,0],.019),me(b,Mi,[0,3.32,0],[2.35,2.35,0],.015)}me(x,Bn,[0,0,-.13],[0,0,.146],.35,.279,12),me(x,pa,[0,0,.15],[0,0,.193],.259,.23,12),ee(x,jt,0,0,.197,.129,.129,.081),Xe(x),c.push(y=>x.rotation.z=-.394*y+.103*U(y*.7));for(let[y,b,S]of xo)u(y,b,T=>Ib(T,S,o),.72,"Grapevines","The fruit on the side facing the road has all been picked.","#687637",Te/2,S/2+.36);for(let[y,b]of[[16,40],[21,40],[11,44],[15,48],[22.8,48],[10.6,38.6],[17.1,51.1],[26.34,45.2],[24,36.1]])u(y,b,S=>eu(S,0,0,1.13),.733,"Olive tree","A strip of linen tied round the trunk bears a family name.","#687834",o()*Ie);for(let[y,b]of[[53,48.8],[60,42],[16,45.8]])u(y,b,S=>{for(let T of[-1,1])rr(S,0,T*.47);rr(S,.93,0),Ss(S,0,1.03,.47,.26)},1.44,"Cooper\u2019s barrels","They smell of resin and last year\u2019s wine.");for(let[y,b,S]of[[90,37,1],[95,45,0],[100.72,40,0],[56,-42,1]])u(y,b,T=>Pb(T,S?ma:Ul),2.37,"Pitched tent","Sandals outside. A very loud snore inside.",S?"#b85a38":"#365d69",S?1.27:-1.98,2.41);h(95,35.81,y=>{for(let b=0;b<12;b++)ee(y,cr,.74*U(b*.524),.053,.74*K(b*.524),.236,.217,.23);oe(y,"#493029",0,.055,0,.694,.123,.66,14);for(let b=0;b<7;b++){let S=j(y,0,.157+.026*b,0,b*2.41);me(S,b%2?"#41281f":"#693826",[0,0,-.591],[0,0,.571],.107,.092,8);for(let T of[-1,1])me(S,"#ae643a",[0,0,T*.554],[0,0,T*.599],.082,.081,8),me(S,"#744128",[0,0,T*.598],[0,0,T*.603],.05,.046,8)}}),e.push([95,35.81,1.11]),r.flame(j(i,95,Rt(95,35.81)+.223,35.81),1.21,1.04,11.9,7.82);for(let[y,b,S]of[[88,-39,4.88],[88,-42,4.8],[91,-45,1.33],[94,-46,4.14],[97,-45,3.48],[100,-42,1.24],[99,-37,3.34],[96,-35,1.27],[92,-35,3.86]])u(y,b,T=>{H(T,cr,0,-.117,0,1.27,.4,1.27),or(T,0,0,S);for(let C=0;C<12;C++){let M=2.4*C;ee(T,C%3?Cb:"#859143",.31*K(M),.09+.097*C,.31*U(M),.146,.19,.129)}},.964,"Old sanctuary","The name has been hammered off. A pair of carved feet remains.","#e3c595");h(88,-40.5,y=>{H(y,Zn,0,4.89,0,.98,.554,4.22),H(y,Nl,0,5.24,0,1.16,.164,4.48);for(let b=-9;b<=9;b++)H(y,ma,-.5,4.92,b*.2,.036,.144,.142).rotation.x=Te/4});for(let[y,b]of[[91,14],[94,17.38],[101,17.84],[103,6],[104,12],[91.17,1.83]])u(y,b,S=>{for(let T=0;T<5;T++){let C=T*2.4,M=ee(S,T%2?"#726153":"#998374",.67*K(C),.226,.75*U(C),.896,.655+.155*T,.84);M.rotation.y=C;for(let w=1;w<4;w++)ee(S,w%2?"#c46b3a":"#69917d",1.18*K(C),.41+.14*w,1.22*U(C),.236,.211,.273).rotation.y=C}},1.94,"Copper outcrop","Green stains trace the seams of copper through the rock.","#9d7254");h(101,21,y=>{for(let b of[-1,1])H(y,jt,b*1.41,1.66,0,.28,3.62,.31),me(y,Bn,[b*1.41,1.92,0],[b*.55,3.03,0],.11);H(y,Bn,0,3.21,0,3.82,.31,.316),oe(y,jt,0,2.59,0,.27,.27).rotation.z=Te/2,me(y,Mi,[0,2.81,0],[0,1.16,0],.034),s(y,0,.31,0)}),e.push([101,21,1.86,.784]),m1(h,e,{pot:n,crate:s});let m=["#ac916e","#b49f83","#93816e","#d4b68d"],p=Array.from({length:5},(y,b)=>{let S=j(null);return b<3?Rb(S,o):tu(S,4.48+o()),Xe(S),S}),_=[];for(let[y,b,S,T,C]of[[47,-49,22,14,147],[23,-49,13,10,38],[59,-19,8,13,24],[92,-51,16,12,41],[85,-14,5,14,23],[19,59,19,5,19],[52,55,17,8,28],[87,52,8,11,27],[9,-40,7,6,11],[15,26,12,3,15],[56,7,9,3,8],[99,27,6,3,6]])for(let M=0;M<C;M++){let w=y+S*(2*o()-1),A=b+T*(2*o()-1);if(w<-.3||w>108||Math.abs(A)>63||ks(w,A)<4.9||io(w,A)<1.49||Ll(w,A,1.51)||e.some(([D,Q,B,re=B])=>Math.abs(w-D)<B+1.04&&Math.abs(A-Q)<re+1.04)||_.some(([D,Q])=>Math.hypot(D-w,Q-A)<2.91))continue;_.push([w,A]),l.push([w,A,1.63,1.63]);let I=A<-29||w>80,N=I?M%3:3+M%2,F=.79+o()*.47,z=p[N].clone();i.add(z),z.position.set(w,Rt(w,A),A),z.rotation.y=o()*Ie,z.scale.setScalar(F),e.push([w,A,.61*F]),a.push([w,A,I?1.17:.67,I?"#43633b":"#4d7134"])}function v(y,b,S,T,C){h(y,b,M=>{for(let w=0;w<5;w++){let A=w*2.4,I=w?.64:0,N=ee(M,m[Math.floor(o()*4)],S*I*K(A),-.34,S*I*U(A),S*(w?.73:1.09),w?T*(.4+o()*.36):T,S*.85);N.rotation.y=A,N.rotation.z=.11*o()}}),C&&(l.push([y,b,S*1.78,S*1.78]),e.push([y,b,S*1.26+.19]),a.push([y,b,S*1.12,"#ab967c"]))}for(let y=0;y<2;y++)for(let b=-4;b<=115;b+=2.6+o()*2.32)Math.abs(b-75)>3.6&&v(b,(y?1:-1)*(68+1.33*o()),2.54+o(),2+5*o(),!0);for(let y=-65;y<66;y+=3.36)v(111+o(),y,2.39+o(),3+6*o(),!0);for(let[y,b,S,T]of[[105,-4,3.4,6.2],[107,1,2.29,5.17],[107,8,2.1,4.2],[106,17,2.77,4.41],[105,21,1.85,2.9],[70,41,1.13,2.18],[7,57,2.9,2.77],[24,-41,2.17,3.11],[80,-17,1.34,1.71],[13.63,-46.2,2.13,2.28]])v(y,b,S,T,!0);for(let y=-65;y<66;y+=5)h(75,y,b=>{for(let S=0;S<20;S++){let T=o()*5,C=S%2?1:-1;if(Ft.crossings.some(A=>Math.abs(A-y-T)<2.17))continue;let M=75+C*(2.87+o()*.54)+.45*U((y+T)*.36)+.32*K((y+T)*.68),w=.14+o()*.316;ee(b,m[S%4],M-75,Rt(M,y+T)-Rt(75,y),T,w,w*.9,w*.83)}}),!(y>=-25&&y<21)&&h(-6,y,b=>{for(let S=0;S<13;S++)ee(b,m[S%4],-.36-o()*1.37,-.53-Rt(-6,y),o()*5,.4+o()*.53,.44+o()*.42,.66)});return p1(i,l),{landmarks:a,shade:l,update(y){for(let b of c)b(y)}}}var zi="#f2d8ac",so="#d0a372",ga="#b38761",uu="#b04c33",li="#764126",xa="#e8ad49",dd="#286062",ci="#433b37",kl=Et(301);function pd(i,e){oe(i,"#745334",0,.082,0,e,.164,e,12);for(let t=0;t<12;t++){let n=t*Ie/12,s=j(i,U(n)*e,0,K(n)*e,n);H(s,t%3?zi:"#ddb786",0,.117,0,e*.51,.234,.136),H(s,so,0,.061,.073,e*.51,.035,.017)}Im(j(i,0,.159,0),e*.86,e*.86)}function y1(i,e,{crate:t,pot:n,lights:s}){function r(a,c,l,h=0){let u=j(i,a,0,c,h);return l(u),Xe(u),u}function o(a,c,l,h=!1){let u=Math.ceil((c-a)/1.14),d=(c-a)/u,[f,g]=h?[l,(a+c)/2]:[(a+c)/2,l];e.push([f,g,...h?[.52,(c-a)/2]:[(c-a)/2,.52]]),r(f,g,x=>{let m=h?2.27:1.74;H(x,ga,0,m/2,0,d*u,m,.46);for(let p=0;p<u;p++){let _=j(x,(p-(u-1)/2)*d,0,0);for(let v=0;v<4;v++)H(_,["#daba8d","#e0c195","#cfa97b","#e6c39b"][Math.floor(kl()*4)],0,m*(v+.5)/4,0,d-.017,m/4-.019,.51+.04*kl());H(_,zi,0,m+.088,0,d-.012,.172,.68),p%2&&H(_,so,0,m+.396,0,.67,.46,.54)}},h?Te/2:0)}for(let a of[zt.north,zt.south]){let c=zt.west;for(let[l]of wa.filter(h=>h[1]===a))o(c,l-1.93,a),c=l+1.93;o(c,zt.east,a)}o(zt.north,-.96,zt.east,!0),o(3.92,zt.south,zt.east,!0);for(let[a,c]of wa){let l=a===zt.east,h=l?2.95:2.14,u=l?5.04:3.03,d=l?1.54:.83;if(l)for(let f of[-1,1])s.lantern(a+d/2,2.47,c+f*h,Te/2);else s.lantern(a-h,2.03,c+Math.sign(c)*d/2,c<0?Te:0);r(a,c,f=>{for(let g of[-1,1]){let x=j(f,g*h,0,0);e.push([a+(l?0:g*h),c+(l?g*h:0),d/2+.29,d/2+.29]);for(let m=0;m<9;m++)H(x,m%3?so:zi,0,(m+.5)*u/9,0,d,u/9-.011,d);for(let m of[.24,u-.44,u])H(x,zi,0,m,0,d+.22,.2,d+.22);for(let m of[-1,1])H(x,l?uu:dd,0,u*.64,m*(d*.5+.03),d*.59,u*.48,.055),H(x,xa,0,u*.7,m*(d*.5+.07),d*.26,d*.26,.06).rotation.z=.785;if(l)for(let m of[-1,1])for(let p of[-1,1])H(x,so,m*.59,u+.35,p*.59,.45,.58,.45);else oe(x,xa,0,u+.21,0,.19,.29,.084,7)}if(l){H(f,ga,0,3.84,0,4.47,.56,1.04),H(f,zi,0,4.18,0,4.55,.17,1.29);for(let g=-6;g<7;g++){let x=g*.216;H(f,g%2?"#e9c59a":zi,U(x)*2.22,1.71+K(x)*2.22,0,.471,.42,1.18).rotation.z=-x}for(let g of[-1,1])ee(f,xa,0,3.89,g*.63,.29,.3,.07,!0)}},l?Te/2:0)}for(let[a,c,l,h]of[[25.78,-6.15,4.93,0],[25.78,7.46,4.52,0],[5.22,10.72,6.86,Te/2],[30.11,-11.79,5.73,Te/2]])r(a,c,u=>{let d=f=>3.86-.48*(1-(2*f/l)**2);for(let f=0;f<12;f++){let g=(f/12-.5)*l,x=g+l/12;me(u,li,[g,d(g),0],[x,d(x),0],.019,.019,4)}for(let f=0;f<4;f++){let g=(f-1.5)*.9,x=d(g),m=.57+.19*(f%3),p=[dd,zi,uu,zi][f];for(let _=0;_<7;_++){let v=(y,b)=>[g+(y-3.5)*.104,x-m*b+.043*U(y*.71),b*.17+.064*K(y*2.03)];for(let[y,b,S]of[[0,.79,p],[.79,.85,xa],[.85,1,p]])st(u,S,[v(_,y),v(_,b),v(_+1,b),v(_,y),v(_+1,b),v(_+1,y)])}for(let _ of[-1,1])H(u,li,g+_*.24,x,.024,.042,.19,.057)}},h);r(41.24,4.37,a=>{for(let c of[-1,1])H(a,ga,c*.74,.244,0,.31,.49,.47);H(a,zi,0,.511,0,2.37,.141,.62)}),e.push([41.24,4.37,1.45,.58]),r(34.35,-3.8,a=>{for(let c of[-.47,.47])H(a,li,c,.54,.63,.09,.128,3.17);for(let c=0;c<7;c++)H(a,c%2?"#aa6135":"#995c34",0,.64,(c-3)*.227,1.36,.11,.219);for(let c of[-1,1]){me(a,li,[.76*c,.536,0],[.9*c,.536,0],.092);for(let l=0;l<3;l++)H(a,li,c*.67,.76+l*.144,0,.079,.118,1.67);for(let l=0;l<12;l++){let h=j(a,c*.81,.549,0);h.rotation.x=l*Ie/12,H(h,ci,0,.516,0,.095,.073,.29),H(h,li,0,.46,0,.11,.086,.261),l%2&&H(h,li,0,.216,0,.07,.446,.066)}n(a,0,.71,c*.35,.33)}}),e.push([34.35,-3.18,1.14,1.91]),r(41,8.5,a=>{for(let c=-2;c<=2;c++)or(a,3.89,c*1.45,3.17),e.push([44.89,8.5+c*1.45,.66]);H(a,uu,3.89,3.29,0,.87,.24,7),H(a,zi,3.89,3.5,0,1.12,.19,7.29);for(let c of[-1,1]){let l=j(a,c*1.48,0,3.57);e.push([41+c*1.48,12.07,1.24,.56]);for(let h of[-1,1])H(l,li,h*.81,.68,0,.145,1.39,.15);H(l,li,0,.89,0,1.94,.2,.22);for(let h of[-1,1]){let u=j(l,h*.42,.89,-.14);u.rotation.x=Te/2,oe(u,xa,0,0,0,.424,.124,.415,16),oe(u,c===1?dd:uu,0,-.08,0,.364,.069,.37,16),ee(u,xa,0,-.112,0,.118,.087,.118)}}}),r(41,-11.92,a=>{ri(a,"#b65734",[[-.03,1.57],[.95,1.58],[1.83,1.29],[2.45,.64],[3,.52]],16);for(let[c,l]of[[.22,1.58],[1,1.59],[1.84,1.31],[2.94,.61]])oe(a,so,0,c,0,l,.14,l,16);oe(a,ci,0,3.018,0,.418,.036,.422,16),H(a,ci,0,.58,1.54,.938,1.07,.11);for(let c=-3;c<=3;c++){let l=c*.442;H(a,zi,.61*U(l),.83+.61*K(l),1.53,.258,.244,.28).rotation.z=-l}for(let c=0;c<4;c++)n(a,-2.08-c*.19,0,c*.89,.35+.092*kl());for(let c=0;c<3;c++)rr(a,2.1,1.21*c,.84)}),e.push([41,-11.92,1.94],[38.64,-10.6,.89,2],[43.14,-10.72,.71,1.81]),s.flame(j(i,41,.08,-10.21),.91,.63,5.8,5),r(44.3,-5.67,a=>{H(a,ga,0,.43,0,1.79,.86,2.3),H(a,ci,0,.922,0,1.86,.132,2.39);for(let c=0;c<33;c++)ee(a,c%4?ci:"#ed5523",kl()-.53,1.04,kl()*1.52-.78,.141);for(let c=0;c<7;c++){for(let l=-2;l<=2;l++)H(a,(c+l)%3?"#944731":"#b46442",.77,.981+c*.187,l*.472,.273,.176,.456);for(let l of[-1,1])for(let h=0;h<3-c*.5;h++)H(a,c%2?"#8a4533":"#c1734a",.412-h*.423,.99+c*.184,l*1.071,.408,.169,.221)}for(let c=0;c<6;c++)H(a,"#c29261",.761,2.238,(c-2.5)*.425,.38,.138,.416);me(a,ci,[.93,1.12,0],[.39,1.12,0],.142,.092,10);for(let c of[-1,1])for(let l=0;l<4;l++)H(a,l%2?so:ga,-.901,.132+l*.208,c*.54,.061,.184,1.061);oe(a,li,-1.68,.426,.8,.389,.852,.354,9),H(a,ci,-1.68,.961,.8,.47,.21,.49),H(a,ci,-1.68,1.11,.8,.52,.15,.88),me(a,ci,[-1.68,1.1,.38],[-1.68,1.12,-.14],.105,.027),oe(a,ci,-1.56,.341,-.92,.324,.68,.427,12);for(let c of[.123,.574,.672])oe(a,"#85766a",-1.56,c,-.92,.354+c*.14,.043,.359+c*.14,12);oe(a,"#377374",-1.56,.695,-.92,.391,.016,.399,12);for(let c of[-1,1])me(a,ci,[-1.42,.708,-.89],[-1.68,.988,-.93+c*.09],.021)}),e.push([44.3,-5.67,1.25,1.61],[42.67,-4.87,.64],[42.88,-6.59,.69,.7]),s.flame(j(i,44.09,1.071,-5.67),1.07,.786,8.6,6.4);for(let a of[-1,1])s.flame(j(i,44.06,1.073,-5.67+a*.517),.55,.472,0,0);r(-4,-29,a=>{oe(a,ga,0,.23,0,.985,.46,.9,10),oe(a,li,0,2.29,0,.23,4.24,.18,8),H(a,li,-1.1,4,0,5.6,.24,.23),me(a,li,[0,1.66,0],[-3.27,4,0],.132);for(let c of[.48,1.72,3.82,4.16])oe(a,ci,0,c,0,.256,.1);me(a,ci,[-3.63,4,0],[-3.63,1.96,0],.032);for(let c=-1;c<=1;c++)me(a,so,[-3.63,1.96,0],[-3.63,1.21,c*.66],.026);for(let c=0;c<2;c++)t(a,-3.63,.35,c*.89-.44);for(let c of[-1,1])Ss(a,.28,.06,c*1.26,.32)}),e.push([-4,-29,1.21])}function _1(i){let{west:e,east:t,north:n,south:s}=zt,r=t-e,o=s-n,a=52,c=document.createElement("canvas");c.width=r*a,c.height=o*a;let l=c.getContext("2d",{willReadFrequently:!0}),h=Et(774),u=p=>p[Math.floor(h()*p.length)];l.scale(a,a),l.translate(-e,-n),l.fillStyle="#b79570",l.fillRect(e,n,r,o);for(let p=0;p<56;p++){let _=n+p*.75;for(let v=e-h();v<t;){let y=.65+Math.floor(h()*5)*.18,b=.038+h()*.086,S=v+y-.01,T=_+.74,C=new Path2D;C.moveTo(v+b,_+.009),C.lineTo(S-.052,_+.006),C.lineTo(S,_+b*.42),C.lineTo(S-.007,T-.054),C.lineTo(S-.071,T),C.lineTo(v+.049,T-.002),C.lineTo(v+.008,T-b),C.lineTo(v+.004,_+b),C.closePath(),l.fillStyle=u(["#e1c095","#eccfa3","#ddbe96","#e7c9a3","#dbbb94","#debc98","#ebc69a"]),l.fill(C),l.save(),l.clip(C),l.fillStyle="#fff4d496",l.fillRect(v,_,y,.023),l.fillStyle="#6f43242b",l.fillRect(v,T-.018,y,.04),l.fillStyle="#fff9e723",l.fillRect(v,_,.033,.75);for(let M=0;M<9;M++)l.fillStyle=M%3?"#8d623414":"#f9ebc742",l.fillRect(v+h()*y,_+h()*.75,h()*.087,.016+h()*.026);h()<.09&&(l.beginPath(),l.moveTo(v,_+.39),l.lineTo(v+.21,_+.3),l.lineTo(v+.24,_+.17),l.lineTo(v+.45,_),l.strokeStyle="#86613e89",l.lineWidth=.012,l.stroke()),l.restore(),v+=y}}let d=(p,_,v,y)=>{let b=l.createRadialGradient(p,_,0,p,_,v);b.addColorStop(0,y),b.addColorStop(1,y.slice(0,7)+"00"),l.fillStyle=b,l.fillRect(p-v,_-v,2*v,2*v)};for(let p=0;p<370;p++)d(e+r*h(),n+o*h(),.55+h()*2,p%3?"#a9794928":"#fff0c476");let f=document.createElement("canvas");f.width=c.width,f.height=c.height,f.getContext("2d").drawImage(c,0,0);let g=l.createPattern(f,"no-repeat");g.setTransform(l.getTransform().inverse()),l.lineJoin="round",l.lineCap="butt",l.beginPath();for(let[p,..._]of Xl){l.moveTo(...p);for(let v of _)l.lineTo(...v)}for(let[p,_]of[[2.19,"#a26848"],[2.135,"#efdaa9"],[2.04,"#c59266"],[1.98,g],[1.98,"#fff3cf4d"]])l.lineWidth=p,l.strokeStyle=_,l.stroke();for(let[p,_,v]of[[14.5,0,3.15],[2.189,1.484,2.06],[14.5,-15.3,2.89]]){l.beginPath(),l.arc(p,_,v,0,Ie),l.fillStyle=g,l.fill(),l.fillStyle="#f5ddad77",l.fill();for(let[y,b]of[[.33,"#a77449"],[.29,"#eed4a7"],[.21,"#9c4b36"],[.14,"#ebd2a4"],[.09,"#427074"]])l.lineWidth=y,l.strokeStyle=b,l.stroke();l.setLineDash([.022,.114]),l.lineWidth=.276,l.strokeStyle="#efddbea8",l.stroke(),l.setLineDash([])}for(let[p,_]of[...ql,...Yl]){d(p,_,1.42,"#78422198");for(let v=0;v<38;v++){let y=Ie*h(),b=.7+.52*h();l.fillStyle=u(["#85803994","#b2873ca8","#80593075"]),l.beginPath(),l.ellipse(p+b*K(y),_+b*U(y),.062,.019,y*2,0,Ie),l.fill()}}l.beginPath(),l.arc(41,8.5,4.04,0,Ie),l.fillStyle="#d9aa71",l.fill(),l.lineWidth=.19,l.strokeStyle="#9b6542",l.stroke();for(let p=0;p<1450;p++){let _=Ie*h(),v=3.9*Math.sqrt(h());l.fillStyle=u(["#96562d48","#ffe6aa91","#ac6f4e44"]),l.fillRect(41+K(_)*v,8.5+U(_)*v,.032+h()*.143,.027)}for(let p of[2.97,1.176])l.beginPath(),l.arc(41,8.5,p,0,Ie),l.lineWidth=.063,l.strokeStyle="#fae1a1",l.stroke();let x=new bn(c);x.colorSpace=Wt,x.anisotropy=4;let m=mn(i,new sn(r,o),new Xn({map:x,roughness:.99}),(e+t)/2,0,(n+s)/2);return m.rotation.x=-Math.PI/2,m.castShadow=!1,m}function md(i,e){let t=j(i);ee(t,e,0,0,0,.061,.086,.183,!0),ee(t,"#ffe8ad",0,-.028,.024,.058,.066,.146);for(let n of[-1,1])ee(t,"#253541",n*.048,.02,.09,.012),ee(t,e,0,.037*n,-.184,.029,.04,.074).rotation.x=.68*n;return Xe(t)}function Db(i,e){let t=[];for(let[r,o]of Object.entries(en)){let[a,c]=o.point,l=j(i,a,0,c);e(r,l,{name:o.name,verb:"Fish",landing:o.landing,examine:Tt[o.catch].name+" water. Watch for the gull."},["fish"]);let h=new Bt({color:12515565}),u=[0,1].map(()=>{let g=new _t(new ll(.68,.016,5,48),h);return g.rotation.x=-Te/2,l.add(g),g}),d=new _t(new Lr(.72,26),new Bt({visible:!1}));d.rotation.x=-Te/2,l.add(d);let f=["#3a90a8","#ec9357","#84c7be"].map(g=>md(l,g));t.push((g,x)=>{l.position.y=iu(a,c,g)+.055,h.color.set(x===r?16771236:11725795),u.forEach((m,p)=>{let _=(.46*g+.5*p)%1;m.scale.setScalar(.42+_*.78),m.position.y=.046*(1-_)}),f.forEach((m,p)=>{let _=g*1.9+p*2.08;m.position.set(.42*U(_),.26*Math.max(0,U(_*1.5))-.059,-.39*K(_)),m.rotation.set(-.65*K(_*1.5),Te/2-_,0,"YXZ")})})}let n=j(i);ee(n,"#fff4d8",0,0,0,.084,.089,.21,!0),ee(n,"#fffeef",0,.067,.154,.073,.071,.088,!0),me(n,"#e5952f",[0,.064,.228],[0,.05,.299],.03,.004),Xe(n);let s=[-1,1].map(r=>{let o=j(n);return me(o,"#efe9d5",[0,0,0],[r*.22,.08,0],.076,.045),me(o,"#45424a",[r*.22,.08,0],[r*.46,.02,-.108],.05,.001),Xe(o)});return(r,o)=>{let a=Ra(o),[c,l]=en[a].point;t.forEach(h=>h(r,a)),n.position.set(c+.59*U(r*1.7),.65+.16*U(r*2.5),l+.59*K(r*1.7)),n.rotation.y=Te/2+r*1.7,s.forEach((h,u)=>h.rotation.z=(u?1:-1)*(.3+.56*U(8*r)))}}function Ub(i,e,t,n){let o=j(i,-2.94,0,-1.07);oe(o,"#87634f",0,.19,0,.395,.38,.47,14);for(let a=0;a<12;a++){let c=a*Ie/12;H(o,a%2?"#b48663":"#c29879",U(c)*.421,.201,K(c)*.421,.207,.254,.073).rotation.y=c}oe(o,"#543b32",0,.104,0,.463,.038,.463,12),oe(o,"#502e21",0,.383,0,.415,.035);for(let a=0;a<16;a++){let c=Ie*a/16;H(o,["#c87e54","#aa5534","#dc9263"][a%3],U(c)*.443,.409,K(c)*.443,.167,.125,.109).rotation.y=c,ee(o,a%2?"#b44220":"#f18d22",U(c)*.246,.411,K(c)*.246,.1,.073,.1)}for(let a=-3;a<=3;a++)H(o,"#3e3030",a*.101,.52,0,.022,.024,.99-Math.abs(a)*.067);for(let a of[-1,1])H(o,"#58433b",0,.506,a*.307,.786,.035,.031);Xe(o),Qs(o,0,.017,0,1.7),n.flame(j(o,0,.397,0),.453,.502,2.73,4),e("hearth",o,{name:"Quayside grill",verb:"Cook at",landing:[-2.04,-.94],examine:"Still hot. By long custom, the last cook cleans it."},["cook"]),t.push([-2.94,-1.07,.53])}function Nb(i,e){let t=j(i,-1.83,0,3.44);oe(t,"#b84f31",0,.081,0,.128,.142,.23),oe(t,"#ffd487",0,.16,0,.235,.033),oe(t,"#77351d",0,.18,0,.198,.01),Xe(t);let n=md(t,"#70a7b2");n.position.y=.218,n.rotation.y=.88,e("bowl",t,{name:"The cat\u2019s bowl",verb:"Feed at",landing:[-1.25,3.33],examine:"An old soup bowl. Someone\u2019s scratched a fish into the bottom."},["feed"]);let s=j(i,-3.21,0,3.97);for(let o=0;o<3;o++)me(s,"#7d4a2c",[U(o*2.1)*.213,0,K(o*2.1)*.213],[U(o*2.1)*.149,.427,K(o*2.1)*.149],.037);oe(s,"#b7773d",0,.441,0,.274,.074),Xe(s);let r=j(i,-2.62,0,2.917);ee(r,"#b76132",0,.17,0,.187,.199,.187,!0),oe(r,"#f4bb76",0,.337,0,.111,.049,.136),oe(r,"#986034",0,.365,0,.121,.01);for(let o=0;o<6;o++)oe(r,"#ffce54",U(4*o)*.053,.381+o*.004,K(4*o)*.071,.033,.011);return Xe(r),o=>{n.visible=["jar","hired"].includes(o.breakfast),s.visible=o.breakfast==="hired",r.visible=o.breakfast==="jar"}}function kb(i){let e=We(0,1,0);function t(h,u,d){let f=d.clone().sub(u);h.position.copy(u),h.scale.y=f.length(),h.quaternion.setFromUnitVectors(e,f.normalize())}let n=j(i),s=j(i),r=j(i);oe(n,"#bc823d",0,.47,0,.021,1.16,.008);for(let h=0;h<4;h++)oe(n,"#483429",0,.23*h,0,.023-h*.003,.026);oe(s,"#ffedb8",0,.5,0,.005,1),oe(r,"#794122",0,.5,0,.014,1),Xe(n),Xe(s),Xe(r);let o=j(i);ee(o,"#be3e29",0,.02,0,.057,.098,.057),oe(o,"#fff2c2",0,.04,0,.059,.04),Xe(o);let a=md(i,"#ee9859"),c=j(i);me(c,"#93562c",[0,0,-.225],[0,0,.225],.01);for(let h=-1;h<=1;h++)ee(c,"#d45c3d",0,0,.114*h,.073,.059,.054,!0),oe(c,"#f7a163",0,.036,.114*h,.054,.027,.061,9);Xe(c);let l=j(i);for(let h=0;h<12;h++){let u=Ie*h/12,d=f=>[.43*U(f),0,.43*K(f)];me(l,"#e9c185",d(u),d(u+Ie/12),.013),me(l,"#e1d0a7",[0,.24,0],d(u),.006),me(l,"#e1d0a7",d(u),d(u+Ie/3),.005),ee(l,"#754d34",...d(u),.026)}return Xe(l),(h,u,d,f)=>{let g=!!u?.spot;if(n.visible=g&&u.tool==="rod",l.visible=g&&u.tool==="net",s.visible=g,o.visible=g&&!l.visible,r.visible=!!u&&!g,c.visible=u?.dish==="skewer",a.visible=r.visible&&!c.visible,!u)return;let x=Math.max(0,1-6*Math.min(1-f,f))**2;h.reachForward(.66+.24*x+.032*U(d*4));let m=h.sockets.rightHand.getWorldPosition(We());if(g){let[p,_]=en[u.spot].point,v=We(p+.12*U(d),iu(p,_,d)+.041,_+.109*K(d)),y=m;if(n.visible&&(y=m.clone().lerp(v,.68),y.y=m.y+.34+x*.49,t(n,m,y)),v.lerp(y,x*.84),l.visible){let b=1-.74*x;l.scale.set(b,1,b),l.position.copy(v),l.position.y-=.02+.17*x,v.y=l.position.y+.24}o.position.copy(v),t(s,y,v)}else{let p=We(-2.94,.667+x*.164,-1.07);t(r,m,p);let _=c.visible?c:a;_.position.copy(p),_.rotation.set(d*2,Te/2,.14)}}}function v1(i,e,t,n,s){let r=Db(i,e),o=kb(i);Ub(i,e,n,s);let a=Nb(i,e),c=lm(i,e);for(let u of["fruit","fish"])t.get(u).verbs.unshift("trade");t.get("counter").verbs.push("trade");let l=t.get("cat"),h=l.examine;return{fed:!1,sync(u){a(u),c(u),this.fed=["jar","hired"].includes(u.breakfast),l.examine=this.fed?"He checks the bowl for a second sardine. Then he checks again.":h},update(u,d,f,g,x){r(u,d.tick),o(f,g,u,x)}}}var Vi="#efd6ad",In="#cf9852",fu="#b33421",hi="#ffd071",ur="#713e2c",hr="#256461",[ya,oo]=wi,ro=i=>i*i*(3-2*i);function Fb(i,e,t){let n=j(i,ya,0,oo);for(let r of[-1.8,1.8]){e.push([r+ya,oo,.59]);for(let[o,a,c,l]of[[.12,.82,.24,In],[.31,.69,.15,Vi],[.48,.56,.2,hr],[2.72,.55,.13,hr],[2.84,.68,.13,Vi],[2.94,.79,.09,In]])H(n,l,r,o,0,a,c,a);oe(n,Vi,r,1.6,0,.286,2.17,.238,12);for(let o=0;o<12;o++){let a=o*Te/6;me(n,"#ffeac6",[r+.267*K(a),.57,.267*U(a)],[r+.226*K(a),2.66,.226*U(a)],.03,.024)}for(let o of[.59,.66,2.56,2.65])oe(n,In,r,o,0,o<1?.3:.265,.055)}for(let r=-6;r<=6;r++){let o=r===0,a=(f,g,x)=>{let m=(r+f*.5)*.156,p=1.99+g*(o?.315:.2105);return[p*U(m),1.78+p*K(m),x*(o?.34:.27)]},c=f=>[a(-1,-1,f),a(1,-1,f),a(1,1,f),a(-1,1,f)],l=c(1),h=c(-1),u=[],d=(f,g,x,m)=>u.push(f,g,x,f,x,m);d(...l),d(...h.slice().reverse());for(let f=0;f<4;f++){if(!o&&(f===1&&r<6||f===3&&r>-6))continue;let g=(f+1)%4;d(l[g],l[f],h[f],h[g])}st(n,o?In:r%2?"#e5be91":Vi,u)}H(n,ur,0,3.04,0,4,.116,.27),H(n,hr,0,3.14,0,4.12,.098,.33),H(n,hi,0,3.16,.17,4.1,.025,.022),ee(n,hr,0,3.78,.36,.226,.226,.047,!0);for(let r of[-1,1])for(let o=0;o<3;o++)ee(n,hi,r*(.19+o*.069),3.77+o*.063,.39,.129,.037,.026).rotation.z=r*.38;H(n,hi,0,3.78,.417,.145,.145,.026).rotation.z=Te/4;for(let r=-5;r<=5;r++){if(!r)continue;let o=r*.156;H(n,In,1.996*U(o),1.78+1.996*K(o),.275,.061,.061,.024).rotation.z=Te/4-o}Xe(n);let s=[];for(let r=0;r<4;r++){let o=(r-1.5)*.685,a=j(n,o,3.04,.09);oe(a,ur,0,-.163,0,.019,.33),ee(a,hi,0,-.28,0,.066),ri(a,"#c77626",[[-.66,.207],[-.595,.174],[-.56,.145],[-.37,.114],[-.326,.064]],16);for(let h of[-.64,-.6,-.389])oe(a,hi,0,h,0,h<-.62?.22:h<-.5?.185:.126,.027);oe(a,ur,0,-.665,0,.182,.02),ee(a,In,0,-.703,0,.056),Xe(a);let c=j(a);oe(c,fu,0,-.871,0,.018,.335),oe(c,fu,0,-1.05,0,.057,.142,.028),ee(c,hi,0,-.97,0,.049),Xe(c);let l=j(n,o,2.52,.09);for(let h of[-.03,.033])oe(l,hr,0,h,0,.17,.066);H(l,hi,0,0,.175,.076,.076,.02).rotation.z=Te/4,Xe(l),s.push({pendulum:a,wrap:l,cord:c})}return t("arch",n,{name:"Bell arch",examine:"Four bronze bells. Each cord runs through the eyes of the bells beside it.",verb:"Check",landing:ts(.88,1.39),lines:["A salt-stiff cord hangs from each bell. Someone has tied a red tassel to the end."]},["inspect"],{bounds:new Wn().setFromObject(n)}),s}function Bb(i,e,t,n){let s=j(i,ya-.32,0,oo-2.42);e.push([...ts(-.32,-2.42),.87,.6]);for(let[r,o,a,c]of[[.1,1.5,.2,In],[.58,1.19,.78,hr],[1,1.38,.11,In],[1.1,1.48,.12,Vi]])H(s,c,0,r,0,o,a,.61);H(s,hi,0,.58,.32,.26,.26,.02).rotation.z=Te/4,oe(s,Vi,0,1.35,0,.21,.375,.26),ee(s,Vi,0,1.64,0,.221,.261,.209,!0),ee(s,In,0,1.815,0,.36,.095,.28,!0),ee(s,hi,0,1.91,0,.19,.12,.18),ee(s,In,0,1.609,.209,.041,.07,.043);for(let r of[-1,1]){ee(s,Vi,.203*r,1.622,0,.041,.066,.045);for(let o=0;o<3;o++)ee(s,hi,r*(.29+o*.044),1.92+.064*o,0,.038,.133,.058).rotation.z=-r*.76;ee(s,In,r*.077,1.694,.194,.07,.015,.015);for(let o=0;o<4;o++)ee(s,"#d2a371",r*(.04+o*.05),1.762-o*o*.014,.164-o*.021,.051,.064,.061);for(let o=0;o<4;o++)H(s,In,r*(.265+o*.084),.584,.322,.045,.071,.024).rotation.z=.785}for(let r=0;r<7;r++)oe(s,hi,.33*K(r*1.83),1.165,.14+.086*U(r),.044,.014);for(let r of[-1,1])ee(s,Vi,r*.247,1.94,0,.055,.18,.064).rotation.z=-r*.62,ee(s,ur,r*.077,1.65,.19,.024,.018,.016),ee(s,fu,r*.52,1.22,.09,.163,.086,.147);Xe(s);for(let r of[-1,1])n.flame(j(s,r*.52,1.29,.09),.226,.155,1.14,2.92,!0);t("hermes",s,{name:"Hermes of the market",examine:"Two oil lamps burn at the feet of a small, winged god.",verb:"Read",lines:["Ask in a whisper. Cover your ears. Beyond the arch the first voice you hear is mine."]},["inspect"],{landing:ts(-1.49,-1.92)})}function Ob(i,e,t){let n=j(i,Ti[0],0,Ti[1],Te);e.push([...Ti,1.63,.54]),H(n,ur,0,.51,0,2.62,1,.52);for(let s=-6;s<=6;s++)H(n,s%2?"#9f5935":"#b16a37",s*.2,.51,.26,.185,.97,.046);H(n,In,0,1.04,0,2.82,.099,.644);for(let s of[-1.24,1.24]){oe(n,ur,s,1.46,0,.061,2.92),ee(n,hi,s,2.94,0,.1);for(let r of[.16,.84,2.48])oe(n,In,s,r,0,.081,.08)}for(let s=-6;s<=6;s++){let r=s%2?hr:Vi;H(n,r,s*.234,2.68,-.294,.234,.07,1.87).rotation.x=.254,H(n,r,s*.234,2.34,.61,.234,.239,.045),ee(n,r,s*.234,2.222,.61,.118,.098,.025)}for(let s of[-.99,-.73,.58,.9]){let r=j(n,s,1.1,.04);ri(r,s<0?fu:hr,[[0,.078],[.18,.137],[.24,.06],[.31,.061]]),oe(r,hi,0,.31,0,.076,.032),oe(r,Vi,0,.165,0,.136,.027),oe(r,"#592324",0,.327,0,.057,.01);for(let o of[-1,1])me(r,In,[o*.069,.298,0],[o*.135,.178,0],.016)}for(let s=0;s<14;s++)ee(n,s%2?"#683858":"#953752",-.483+.113*K(s*4),1.141+.057*U(s),.098+.095*U(s*3),.055);Xe(n),t("counter",n,{name:"Wine bar",examine:"A notice on the counter reads \u2018Lease to let. See Damaris.\u2019",verb:"Inspect",landing:Ai(.08,-.92),lines:["Two cups on the counter. One\u2019s still warm."]},["inspect"])}function b1(i,e,t,n,s){let r=Fb(i,e,t);Bb(i,e,t,s),Ob(i,e,t);let o=Cs(i,{build:0,style:0,outfit:1,hair:1,cloth:5,beard:0});o.root.scale.setScalar(.61),o.sockets.head.scale.setScalar(1.29),o.root.position.set(ya+3.01,0,oo+1.78),o.root.rotation.y=-1.54;let a=j(i,ya+2.51,.85,oo+1.77);oe(a,In,0,0,0,.113,.161,.25);for(let x=0;x<12;x++)ee(a,"#90334d",.148*K(x*2),.099+x*.005,.15*U(x*2),.073);Xe(a);let c=j(a);for(let x of[-.107,.107])for(let m of[-1,1])me(c,ur,[x,-.85,m*.17],[x,-.055,-m*.119],.031);oe(c,ur,0,-.036,0,.226,.063),Xe(c);let l=j(a);for(let x of[-.036,.047])ee(l,"#743557",x,0,0,.055,.069,.055,!0);Xe(l);let h=x=>n.get(x);function u(x,m,p,_){let v=h(x);v.x=m,v.z=p,v.yaw=_,v.point=[m,p],v.root.position.set(m,0,p),v.root.rotation.y=_}function d(x,m=!1){let p=["sale","signed"].includes(x.stage),_=x.stage==="lease",v=un[x.stage];h("arch").verb=["ready","bells"].includes(x.stage)?"Tend":"Check",h("Bion").role=v?.role??"Quay porter",h("Bion").landing=p?Ai(-.77,-.94):null,h("Damaris").landing=v?null:Ai(.08,-.92),u("Damaris",...v?[-2.43,-3.99,-1.27]:[...Ai(.04,.81),Te]),h("Doros").root.visible=!0,h("Nikos").glance=0,h("Nikos").directed=!1,u("Bion",...p?[...Ai(-.75,.75),Te]:v?[-3.68,-3.94,1.25]:x.stage!=="offer"&&m?[...ts(2.38,-.34),-.74]:[1.58,-2.74,-.37]),u("Nikos",..._?[...Ai(1.28,-.95),-2]:v?[-5.013,-4.719,.9]:["public","figs"].includes(x.stage)?[...ts(-.21,1.18),1.2]:[...ts(-.15,-1.39),Te]);let y=["public","figs"].includes(x.stage);u("Ione",...y?[...ts(2.17,1.78),1.57]:[15.46,7.11,-2.479]),a.visible=o.root.visible=y,h("counter").examine=p?"The notice about the lease is gone. Someone has put out two clean cups.":"A faded price list is nailed to the counter.",h("Damaris").role=v?"Former landlady":"Landlady",h("counter").verb=_?"Witness lease at":p?"Visit":"Inspect",h("counter").landing=p?Ai(-.77,-.94):Ai(.08,-.92)}function f(x,m){let p=h("Nikos"),_=p.root.position;p.directed=!0,h("Doros").root.visible=!1;let v=ht((x-1.15)/2.44,0,1),y=ht((x-.28)/.83,0,1),b=oo-1.39+2.57*ro(v);p.root.rotation.y=Te*(1-ro(y))+1.2*ro(ht((x-3.49)/.83,0,1)),p.animate(x,m,Math.abs(b-_.z)),_.z=b,p.point[1]=b,p.coverEars(ro(ht(x/.8,0,1))*(1-ro(ht((x-3.5)/.62,0,1))));let S=h("Ione");S.root.visible=a.visible=o.root.visible=!0,S.root.position.set(ya+2.17,0,oo+1.78),S.point=ts(2.17,1.78),S.root.rotation.y=1.57,o.animate(x,m,0);let T=ro(ht((x-1.6)/.85,0,1)),C=ro(ht((x-3.1)/1.15,0,1));o.reachForward(1-T*.74+C*.42),S.reachForward(.15+C*.72),l.position.set(.26*(1-T)+.09*C,.17+.094*C-.154*(1-T),.072),S.sockets.head.rotation.x=.25,o.sockets.head.rotation.x=-.19}function g(x,m,p){r.forEach(({pendulum:_,wrap:v,cord:y},b)=>{let S=!!(p&1<<b);v.visible=!S,_.rotation.z=S?.19*U(x*4.7+b*2):0,y.visible=S})}return{arrange:d,procession:f,animate:g,bells:r}}var gd={Phaon:{role:"Wine porter",examine:"There\u2019s a dark ring on his shoulder where the wine jar sits.",opening:"If Damaris asks, I went straight there.",replies:[["Straight where?","Fountain. She wants a jug of water. The two men finishing off her best red have decided to stay for dinner."],["Which way out of town?","East past the training yard. At the vines go left for the stone bridge or right for the wooden one. Either way, you\u2019ll be soaking your feet in the river by noon."]]},Cleo:{role:"Potter",examine:"A single blue fingernail has escaped the clay.",opening:"Will you look at the mouth on that one?",replies:[["The man at the gate?","The jar. Though now you mention it, he\u2019s got the same little chip."],["What are they for?","Ashes. Following a particularly good harvest you can sell twice as many for wine, if you keep your mouth shut."]]},Simo:{role:"Wrestling tutor",examine:"One ear has been folded over for some years.",opening:"Take those sandals off if you\u2019re going on the sand.",replies:[["Can anyone wrestle here?","Anyone. Even the magistrate\u2019s allowed a go. He likes to be called the Lion of Corinth. He likes it less when you pick him up."],["Where do I find a real fight?","Across the river, if you believe the stories. Or put your sandals back on and step onto my sand."]]},Lydos:{role:"Shipwright",examine:"A thin curl of pine hangs from his beard.",opening:"How tall are you? Stand still a moment.",replies:[["What for?","I need to know if a man can stand up under the deck. That\u2019s good. How long could you keep your head like that?"],["Where\u2019s the timber from?","The grove east of here. They float the best trunks down the river. We get the ones that swim back."]]},Thessa:{role:"Vine dresser",examine:"Her fingers are stained purple right up to the second knuckle.",opening:"You\u2019re a bit early. Another week and they\u2019ll be sweet.",replies:[["The grapes?","My sons. I\u2019ve sent them to their grandmother\u2019s. She\u2019s got a stick."],["Where\u2019s the mill?","Through the wheat, south of the city. Mind the sails. The miller ducks in his own kitchen out of habit."]]},Melas:{role:"Bridge keeper",examine:"His sandals are still wet from the river.",opening:"Did you come down from the old sanctuary?",replies:[["Why do you ask?","There\u2019s a stone up there with my name on it. My wife put it up after the war. We both feel it\u2019d be tempting fate to take it down."],["How do I get there?","Cross the stone bridge and take the left fork. You\u2019ll see the pillars up among the pines."]]},Tima:{role:"Miller\u2019s daughter",examine:"She leaves a white handprint on everything she touches.",opening:"If you see a black hen with a white tail, she\u2019s mine.",replies:[["Does she come when you call?","No. But she comes when you sit down to eat."],["How far\u2019s the sea?","Keep the mill behind you and follow the road through the olives. You\u2019ll smell the sea before you get there."]]},Thaleia:{role:"Fishmonger",examine:"She can gut a mullet without breaking eye contact. You look away first.",opening:"Give him a moment. I need those scales.",replies:[["What does the cat weigh?","If you go by what he tells them at the fruit stall, he\u2019s wasting away. Eight pounds of skin and bone."],["Is he yours?","My father\u2019s. Dad died last winter. I carried on giving the cat the first sardine off the boat. Took me a month to get the whistle right."],["What can I get for one obol?","A sandworm. Five for a sardine. Or sit down at the pier with a bit of line and see which of us gets the better deal."]]},Damaris:{role:"Landlady",examine:"Her traveling bag is tucked under the counter. The good cups are already packed.",opening:"Mind your feet. That bag\u2019s going to Rhodes.",replies:[["Are you going with it?","Depends how long my son takes to write back. I told him I\u2019d be staying a week. Let him get used to that first."]]},Doros:{role:"Clerk of weights",examine:"Twelve little scratches on his tablet. A thirteenth, very faint, that he\u2019s rubbed out.",opening:"I count fish for the city. She keeps selling them before I finish.",replies:[["Does the cat count?","Only up to three, if the business with the baskets is anything to go by."],["Have you tried counting the money?","I suggested that in spring. They sent a man to count me."]]},Nikos:{role:"Boatman",examine:"Salt has worked its way into every seam. So has the smell of oranges.",opening:"Take the skiff out if you like. Bring back at least as much boat as you borrowed.",replies:[["Why the oranges?","My wife peels one here every morning. Says the smell gets rid of the fish. I tell her it works. I like the company."],["What\u2019s it called?","The Other Woman. My wife named her. Put it on the bill of sale and made me sign twice."]]},Lysias:{role:"Revenue officer",examine:"His good sandals are already pointing towards home.",opening:"The tax office is closed for a religious holiday.",replies:[["Which god?","Whichever one lets us go home early."],["I\u2019ve come to pay.","A short holiday. Possibly over. What have you got?"],["I\u2019m due a refund.","A period of mourning has just begun."]]},Ione:{role:"Fruit seller",examine:"Purple thumbs. A single grape tucked behind one ear.",opening:"A satyr ate half the grapes. He left a very nice review.",replies:[["What did he say?","\u2018A fine, dry finish.\u2019 That was the wicker basket."],["The grape behind your ear\u2026","For my little girl. We play a game where she finds it and I have to be surprised. She\u2019s fourteen now. We still play."]]},Myrto:{role:"Keeper of the spring",examine:"There\u2019s a dry patch on the rim of the fountain exactly the shape of her elbow.",opening:"One obol for a wish. Two if you want her to keep it to herself.",replies:[["Which way to Hermes?","Follow the blue banners north. You\u2019ll hear the bells before you see the god."],["Who\u2019s listening?","The spring has a nymph. The dolphin\u2019s just the mouthpiece. Watch his little face when someone asks for a bigger one."],["What do people wish for?","In the morning, money. In the evening, someone to come home. By dark they\u2019re usually willing to swap."]]},Bion:{role:"Quay porter",examine:"He\u2019s worn a path in the stone between two places he\u2019d rather not be.",opening:"Give me a moment, will you?",replies:[["Where\u2019s the wine bar?","At the far end of the market. Green awning, just past the fruit stall."]]},Kore:{role:"Net mender",examine:"A knot in each end of her belt, in case she forgets. She\u2019s forgotten what.",opening:"My brother\u2019s been fishing for three days. So far he\u2019s caught a sandal.",replies:[["Just the one?","He\u2019s gone back for its mate. Says he knows where the shoal is."],["Was it any good?","Beautiful leather. Little wings at the heel. I told him to put it back before somebody comes looking."]]},cat:{name:"Harbor cat",role:"On the scales",examine:"A trace of blue on the left ear. A sardine in remarkably poor health.",opening:"The cat has declined to comment.",replies:[["Fish?","The cat sets down the sardine, very deliberately, on your foot."],["Who painted your ear?","He rubs his cheek against your shin. You now have a little blue mark, too."]]}},xd={banner:{name:"Winged standard",examine:"Gold wings on blue linen. A line of them runs from the fountain to the shrine of Hermes."},column:{name:"Customs colonnade",examine:"A row of little cuts marks the height of the official\u2019s children."},temple:{name:"Court of Hermes",examine:"Coins are wedged between the paving stones. A bent spoon lies beside them."},cypress:{name:"Cypress",examine:"The branches smell of resin and hot dust."},barrel:{name:"Wine cask",examine:"The bung has a dozen little holes. Someone\u2019s been sampling it with a reed."},fountain:{name:"Dolphin fountain",verb:"Listen to",reach:1.96,solid:!0,examine:"The bronze is green except for the nose, polished bright by a thousand hopeful thumbs.",lines:["Beneath the splash of water, a woman whispers, \u201CI said a little bigger.\u201D","You hear a coin hit the bottom. A moment later, someone down there says, \u201COw.\u201D","For a moment the water falls upwards. Myrto carries on picking at her thumbnail."]},fish:{name:"Fish stall",verb:"Inspect",landing:[-2.16,.54],examine:"The price of sardines has been scratched out so often you can see daylight through the board.",lines:["One little tray under the counter is marked \u2018Losses\u2019. It\u2019s lined with a folded blanket."]},fruit:{name:"Fruit stall",verb:"Inspect",landing:[16.71,7.03],examine:"Figs at the front, suspiciously round apples at the back.",lines:["A notice reads \u2018No credit. No exceptions.\u2019 Below it, in a child\u2019s hand, \u2018Mum owes me two figs.\u2019"]},tree:{name:"Olive tree",examine:"Cloth strips tied to a low branch. Someone\u2019s written the name of a ship on each one."},house:{name:"Harbor house",examine:"Through an open shutter you hear a couple arguing in whispers. They stop when you do."},pot:{name:"Amphora",examine:"There\u2019s a hairline crack in the clay. Someone has mended it with the pitch they use on boats."},flowers:{name:"Bougainvillea",examine:"All that trouble to grow a flower the size of a fingernail. The pink bits are leaves."},crate:{name:"Cargo crate",examine:"\u2018This way up\u2019 is stamped on three different sides."},mosaic:{name:"Dolphin mosaic",examine:"Two dolphins chasing each other round the market. Neither has gained an inch since the founding of the city."},boat:{name:"Nikos\u2019s skiff",verb:"Board",examine:"The name on the stern has been painted over twice. You can still make out \u2018The Other Woman\u2019."}};var lo="#ebc899",zb="#b73d29",du="#ca603b",Rs="#fff0c6",Is="#70402b",Ps="#bd7b44",_a="#975731",S1="#45281f",pu="#2e3b40",ao="#e4a039";var Pn=Et(16);function fr(i){return i[Math.floor(Pn()*i.length)]}function yd(i,e,t,n,s){let r=j(i,e,t,n,Pn()*Ie);r.scale.setScalar(s),ri(r,fr([du,"#dd8145","#d89353"]),[[0,.48],[.16,.53],[1.3,1],[1.69,.98],[2.01,.51],[2.31,.5]],13);for(let[o,a,c]of[[.19,.59,.12],[1.4,1.014,.19],[1.65,1,.052],[1.98,.62,.08],[2.32,.61,.137]])oe(r,pu,0,o,0,a,c,a,13);for(let o=0;o<13;o++){let a=j(r,0,1.4,0,o*Ie/13);H(a,"#edb96f",0,0,1.004,.091,.091,.018).rotation.z=Te/4}oe(r,S1,0,2.391,0,.48,.01);for(let o of[-1,1])Pt(r,du,[[.46*o,2.2,0],[.89*o,2.19,0],[1.08*o,1.99,0],[.938*o,1.63,0]],.095)}function _d(i,e,t,n,s=.86){let r=j(i,e,t,n,(Pn()-.5)*.32);H(r,Is,0,s/2,0,s,s,s);for(let o=0;o<5;o++)H(r,Ps,(o-2)*s/5,s,0,s*.19,.026,s);for(let o=0;o<4;o++){let a=j(r,0,s/2,0,o*Te/2);for(let c=0;c<5;c++)H(a,c%2?_a:"#a56a37",(c-2)*s/5,0,.505*s,s*.19,s,.023);for(let c of[-1,1])H(a,Ps,c*.448*s,0,.528*s,.084*s,s,.05),H(a,Ps,0,.448*s*c,.53*s,.84*s,.104*s,.05);for(let c of[-1,1])for(let l of[-1,1])ee(a,"#533a29",c*.448*s,l*.399*s,.528*s+.026,.025);H(a,Ps,0,0,.547*s,.09*s,s*1.08,.048).rotation.z=.78}}function M1(i,e){for(let t of[-1,1])for(let n of[-1,1])oe(i,_a,t*1.43,1.233,n*.658,.052,2.46);H(i,Is,0,.418,0,2.92,.78,1.36);for(let t=0;t<17;t++)H(i,t%2?Ps:"#b16b39",1.36-.17*t,.43,.687,.158,.78,.036);for(let t of[-1,1])H(i,Ps,0,.885,.667*t,3.01,.156,.056);Cm(i,e?"#cc8235":zb);for(let t of[-1,1]){H(i,Is,1.29*t,.436,.733,.108,.83,.083);for(let n of[.156,.725])ee(i,ao,1.29*t,n,.789,.027);me(i,Is,[t*1.43,1.86,.654],[t*.997,2.43,.661],.043)}me(i,_a,[-1.86,2.72,0],[1.86,2.72,0],.063);for(let t=-1;t<=1;t++){let n=j(i,t*.918,.875,0);n.rotation.x=.24,H(n,Is,0,0,0,.895,.092,1.272);for(let s of[-1,1])H(n,Ps,s*.427,.023,0,.061,.19,1.29);if(e)for(let s=0;s<40;s++)ee(n,fr([["#a5ac3d","#708923"],["#ce542a","#e89729"],["#623058","#843962"]][t+1]),Pn()*.66-.33,.1+Pn()*.123,Pn()-.5,.104);else for(let s=0;s<4;s++){let r=j(n,0,.106,.406-.274*s,Pn()*.27);ee(r,s%2?"#85b7be":"#5e8e9a",-.054,0,0,.327,.084,.106,!0),ee(r,pu,-.237,.071,.012,.027),ee(r,"#dcebd0",-.24,.067,.013,.041,.011,.041),me(r,"#d1e6d7",[-.162,.078,.049],[.156,.066,.028],.01);for(let o of[-1,1])st(r,"#435e6e",[[-.12,.064,.041*o],[.014,.044,.161*o],[.038,.019,.063*o]]);st(r,"#68939d",[[.146,0,0],[.403,.012,-.141],[.403,.015,.145]])}}}function Vb(i,e,t,n,s,r){Em(i,e,t,n,s,r);let o=["#a84930","#486c6a","#bd7841","#994c37"][s%4];H(i,fr(["#f5d49f","#f3dcb8","#e9be92","#efca9d"]),0,t/2,0,e,t,n),H(i,o,0,.57,0,e+.048,1.14,n+.047);for(let l of[.17,1.11,1.24,t-.1])H(i,l===.17?lo:l===1.24?o:Rs,0,l,0,e+.145,l===.17?.34:.089,n+.145);for(let l of[-1,1])for(let h=0;h<Math.floor(t/.482);h++)H(i,h%2?Rs:lo,l*(e/2-.154),.24+h*.482,n*.5,.39,.468,.23);let a=-Math.min(e*.195,e/2-1.36),c=j(i,a,0,n/2);H(c,S1,0,1.5,.026,1.95,2.95,.089);for(let l=-4;l<=4;l++)H(c,l%2?_a:"#91502e",l*.202,1.59,.093,.192,2.71,.055);for(let l of[-1,1]){H(c,Rs,l*.999,1.62,.147,.254,2.94,.33),H(c,Is,0,1.64+.822*l,.133,1.78,.123,.055);for(let h of[-1,1]){let u=j(c,l*.759,1.64+h*.822,.167);H(u,"#473a30",0,0,0,.314,.149,.023);for(let d of[-1,1])ee(u,"#c69b5c",d*.091,0,.012,.028)}H(c,"#64402a",l*.197,1.533,.145,.136,.231,.053),ee(c,ao,l*.197,1.552,.162,.082),Pt(c,ao,Array.from({length:11},(h,u)=>[l*.197+.082*U(u*Ie/10),1.451+.091*K(u*Ie/10),.218]),.016,.016,5)}H(c,Rs,0,3.06,.142,2.429,.32,.42);for(let l=0;l<3;l++)H(c,l%2?lo:Rs,0,.085+.17*l,.517-l*.166,3.19-l*.22,.17,1.141-.33*l);if(s===0){me(c,Is,[1.18,2.84,.09],[1.18,2.84,1.15],.049),Pt(c,ao,[[1.18,2.84,1.1],[1.18,2.14,1.1],[1.18,2.14,.34],[1.18,2.84,.34]],.028);for(let l of[-1,1]){let h=.722+.38*l;for(let u of[-1,1])me(c,ao,[1.18,2.13,h],[1.18,1.772,h+u*.138],.014);oe(c,ao,1.18,1.761,h,.105,.05,.176)}}for(let l of[-1,1]){let h=n*.22;st(i,lo,[[e/2*l,t,-n/2],[e/2*l,t,n/2],[e/2*l,t+h,0]]);let u=Math.atan2(h,n/2),d=n*.59,f=j(i,0,t+h-d*.5*U(u),d*.5*K(u)*l);f.rotation.x=u*l,H(f,"#923f29",0,0,.014*l,e+.53,.166,d-.056);let g=Math.floor((e+.53)/.348);for(let x=0;x<=g;x++)oe(f,fr([du,"#db7444","#ce5833"]),-e/2-.26+x*(e+.52)/g,.08,0,.131,d,.134,7).rotation.x=Te/2;for(let x=0;x<g;x++){let m=(x+.5)*(e+.52)/g-e/2-.26;for(let p=-2;p<=2;p++)H(f,fr(["#c45835","#b64c2d","#c5623d"]),m,.094,d*.195*p,.245,.038,.193*d)}for(let x=1;x<6;x++)H(f,"#b44e30",0,.093,n*.102*(x-3),e+.61,.073,.048)}oe(i,du,0,t+n*.22+.132,0,.163,e+.91,.163,10).rotation.z=Te/2}function Hb(i){for(let[e,t,n,s]of[[.13,1.592,.26,lo],[.414,1.417,.473,"#e8c38f"],[.669,1.509,.148,Rs],[.75,1.319,.029,"#409c99"],[.943,.324,.51,lo],[1.34,.266,.38,Rs],[1.55,.714,.111,lo],[1.612,.614,.031,"#53b8b5"],[1.716,.143,.21,Rs]])oe(i,s,0,e,0,t,n,t,22);for(let e=0;e<22;e++){let t=j(i,0,0,0,e*Ie/22);H(t,e%2?"#f7d69c":"#f8dfb7",0,.69,1.412,.411,.138,.241),H(t,"#306461",0,.459,1.403,.209,.209,.037).rotation.z=Te/4,ee(t,"#db9e5c",0,.458,1.432,.072,.072,.027);let n=.48+Pn()*.72;oe(t,"#ffe094",0,.769,n,.039,.009,.039,7)}}function w1(i){let e=j(i),t=j(i),n=[],s=[],r=im(i),o=km(i,r.night),a=ha(i,-9.85,-1.5,-Te/2),c=Bm(a),h=[ha(i,-10.7,-7.56,-.43,1.58,!0),ha(i,-21,-10,1.48,1.31,!0),ha(i,-18,20,1.97,1.8,!0),ha(i,-35,1,.5,1.45,!0)],u=(Z,$,k,X)=>Qs(i,Z,.013,$,k,X),d=new Map;function f(Z,$,k,X,fe={}){let ye=[$.position.x,$.position.z],he={id:Z,root:$,point:ye,verbs:X,...k,...fe};return d.set(Z,he),$.userData.targetId=Z,he}f("boat",a,xd.boat,["board"],{landing:Yr});function g(Z,$,k={}){let X=xd[Z],fe=X.verb?Z:Z+"-"+d.size;return f(fe,$,X,X.verb?["inspect"]:[],{kind:Z,...k})}function x(Z,$,k,X,fe,ye,he){let ke=j(i,$,0,k,X);fe(ke),Xe(ke);let se=Z==="house"?new Wn().setFromObject(ke):void 0;return g(Z,ke,{w:ye,d:he,yaw:X,bounds:se}),ye&&(n.push([$,k,ye,he]),u($,k,ye*3,(he||ye)*3)),ke}let{west:m,east:p,north:_,south:v}=zt,y=_1(i);y1(i,n,{crate:_d,pot:yd,lights:r}),Il(y.material),H(e,"#ac8863",(m+p)/2,-.816,(_+v)/2,p-m,1.582,v-_);for(let Z=_;Z<v;Z++){H(e,Rs,-5.474,-.145,Z+.5,.372,.318,.98);for(let $=0;$<3;$++)H(e,$?"#977757":"#c59969",-5.493,-.526-$*.48,Z+.494,.272,.461,.973)}for(let Z=0;Z<13;Z++)H(e,fr([_a,Ps,"#aa6d3b"]),-5.671-Z*.348,-.091,-3.6,.331,.182,2.26);for(let Z=1;Z<13;Z++)for(let $ of[-1,1]){let k=-5.671-Z*.348;oe(e,"#504138",k,.001,-3.6+$*.817,.025,.011,.025,6),H(e,"#905931",k+.09,.002,-3.6+$*.46,.011,.005,.26+Pn()*.63)}Ss(e,-6.94,.022,-4.32,.217);for(let Z of[-6.25,-8.234,-9.862])for(let $ of[-4.72,-2.48]){oe(e,Is,Z,-.619,$,.153,2.24),oe(e,"#b98550",Z,.506,$,.133,.015,.133,10),oe(e,_a,Z,.523,$,.065,.019,.065,8);for(let k=0;k<4;k++)oe(e,"#d7aa6b",Z,.245+.045*k,$,.163,.037);n.push([Z,$,.335])}g("mosaic",l1(i,2.189,1.484));for(let[Z,[$,k,X,fe,ye,he]]of Gd.entries()){let ke=Math.abs(he)===1,se=x("house",$,k,he*Te/2,_e=>Vb(_e,X,fe,ye,Z,r),(ke?ye:X)/2+.25,(ke?X:ye)/2+.25);if(Z!==0&&Z!==8){let _e=se.localToWorld(We(-Math.min(X*.195,X/2-1.36)+1.038,2.51,ye/2+.31));r.lantern(_e.x,_e.y,_e.z,se.rotation.y)}Z%4===0&&a1(se,X*.201,2.34,ye/2+.019,X*.415);let P=se.localToWorld(We(-Math.min(X*.195,X/2-1.36),0,ye/2+.53));n.push([P.x,P.z,ke?.82:1.84,ke?1.84:.82])}x("fish",-3.978,1.411,1.22,Z=>M1(Z,!1),1.364,1.956),x("fruit",...Hd,-2.98,Z=>M1(Z,!0),1.96,1.26);for(let[Z,$,k]of ql)x("tree",Z,$,0,X=>{pd(X,.69),eu(j(X,0,.143,0),0,0,k)},.99);for(let[Z,$]of Yl)x("cypress",Z,$,0,k=>{pd(k,.445),tu(j(k,0,.14,0),4.2+Pn()*1.9)},.714);for(let Z of[4.65,7.98])x("column",Z,-4.73,0,$=>or($,0,0),.7);for(let Z of[4.65,7.98])r.lantern(Z,2.32,-4.464);oe(e,Is,-6.25,1.49,-4.72,.095,2.04,.089),oe(e,Ps,-6.25,2.52,-4.72,.13,.08),r.lantern(-6.25,2.02,-4.72,Te);for(let Z of[-4.39,-8.73])for(let $ of[-1,1])x("banner",Wl[0]+$*2.53,Z,0,k=>Rm(k,-$),.449);x("temple",Wl[0],-19.36,0,Pm,4,.68);for(let[Z,$,k,X]of[[-4.874,3.54,.4,!0],[-3.51,3.33,.277],[-4.76,-.772,.31],[.364,-5.54,.38,!0],[.945,-5.49,.249],[4.9,-5.31,.322],[7.61,-5.32,.399,!0],[10.88,-17.19,.31,!0],[5.78,3.13,.395,!0],[5.03,3.12,.282],[7.48,3.03,.276],[9.85,6.72,.45,!0],[.111,7.67,.43,!0],[-.58,7.75,.29],[20.182,-1.674,.45,!0],[21.01,-1.76,.28],[23.63,12.18,.464,!0],[17.77,14.02,.314],[26.92,6.2,.4,!0],[26.97,6.91,.234],[26.43,-6.63,.315,!0],[16.41,16.17,.412,!0],[8.127,14.32,.424],[4.1,13.31,.399,!0],[1.395,12.41,.314],[16.71,-18.42,.34]])x(X?"flowers":"pot",Z,$,0,fe=>{yd(fe,0,0,0,k),X&&Kh(fe,0,k*2.31,0,k*2.91)},k+.19);for(let[Z,$,k]of[[-4.232,-6.282,2],[-3.138,-6.383,1],[-4.675,-5.34,1],[-4.581,-1.624,1],[-3.55,4.629,2],[6.17,-5.28,1],[7.21,-10.83,2],[6.19,-10.94,1],[18.98,9.316,1],[18.94,8.29,1],[27.01,-2.8,2],[14.33,14.12,1]])x("crate",Z,$,0,X=>{for(let fe=0;fe<k;fe++)_d(X,0,fe*.876,0);k===1&&Ss(X,0,.893,0,.215)},.714,.714);for(let[Z,$]of[[-2.12,-6.335],[-2.59,-5.44],[-3.9,5.69],[18.93,12.74],[18.89,13.61],[23.14,13.28],[2.57,12.223]])x("barrel",Z,$,0,k=>rr(k,0,0),.66);let[b,S]=Wl,T=j(i,b,0,S);Hb(T),n.push([b,S,1.799]),u(b,S,5.15);for(let[Z,$]of[[.301,1.431],[.585,1.437],[1.152,.35],[1.478,.44],[1.604,.719]])oe(T,"#bb8043",0,Z,0,$,.044,$,24);let C=[],M=j(T,0,1.688,0,-.831),w="#347c74",A="#65aca0";Pt(M,w,[[.146,.02,-.19],[.096,.198,-.22],[0,.391,-.198],[-.06,.516,-.036],[-.07,.522,.164],[-.048,.424,.28]],.088,.161),ee(M,w,-.069,.447,.279,.153,.147,.181,!0),me(M,A,[-.062,.408,.303],[-.059,.314,.547],.081,.037);for(let Z of[-1,1])ee(M,ao,Z*.123-.059,.454,.342,.018),st(M,w,[[Z*.096-.059,.491,.2],[Z*.351,.321,-.048],[Z*.101,.428,.015]]);st(M,w,[[-.067,.562,.164],[0,.801,-.213],[-.045,.572,-.113]]);for(let Z=0;Z<8;Z++){let $=j(T,0,0,0,Ie*Z/8);Pt($,"#9be8e4",Array.from({length:9},(k,X)=>[0,1.632-.873*(X/8)**2,.631+.487*X/8]),.027,.014);for(let k=0;k<3;k++){let X=Z*Ie/8+k*.07,fe=mn(i,new Zs(.045,0),new Bt({color:"#d4ffef"}),b+U(X)*1.118,.768,S+K(X)*1.118);C.push(fe)}}Xe(T),g("fountain",T);for(let Z=0;Z<29;Z++){let $=-76+Z*5.6;ee(t,fr(["#878962","#96866e","#728068"]),-42-Pn()*8,-2,$,7+Pn()*7,4+Pn()*9,8,!0)}for(let[Z,$]of[[-28,-17],[-31,23],[-21,-48],[-25,51]]){ee(t,"#b0976f",Z,-1.6,$,7.39,3.26,6,!0);for(let k=0;k<9;k++)ee(t,fr(["#65723e","#4a5b3b","#576631"]),Z+Pn()*6-3,1.1,$+Pn()*5-2.5,.41,2+Pn()*2,.453,!0)}Xe(t),Xe(e),Il(e.children[0].material);function I(Z,$,k,X,fe){let ye=Cs(i,{outfit:1,...fe});ye.root.position.set(Z,mi(Z,$),$),ye.root.rotation.y=k;let he=f(X,ye.root,gd[X],["talk"],{...ye,name:X,x:Z,z:$,yaw:k});return s.push(he),!Pl[X]&&!["Nikos","Bion","Ione","Damaris"].includes(X)&&n.push([Z,$,.414]),he}I(-2.363,1.7,1.419,"Thaleia",{form:1,build:2,face:1,style:2,cloth:3,scarf:1,outfit:3,shoes:2}),I(4.11,-2.38,-1.94,"Doros",{build:0,face:3,style:4,beard:1,hair:1,cloth:1,outfit:4}),I(-5.013,-4.719,.9,"Nikos",{skin:2,face:2,beard:2,style:1,cloth:4,shoes:1}),I(6.3,-4.28,-.277,"Lysias",{build:2,face:2,skin:3,style:1,beard:3,scarf:2,outfit:2,shoes:1}),I(15.46,7.11,-2.479,"Ione",{form:1,style:5,skin:4,cloth:7,scarf:4,outfit:3}),I(16.427,-1.19,-1.64,"Myrto",{form:1,face:3,style:2,hair:4,cloth:5,outfit:4,shoes:2}),I(-.834,-3.6,1.55,"Bion",{beard:2,hair:2,build:0,cloth:2}),I(1.82,8.97,1.55,"Kore",{style:3,hair:1,skin:3,form:1,cloth:6,face:1,shoes:2}),I(...Ai(.04,.81),Te,"Damaris",{form:1,build:2,style:4,hair:4,skin:2,cloth:3,scarf:1,outfit:4});let N=b1(i,n,f,d,r),F=j(i,-2.4,0,3.326,.383);ee(F,"#c06427",0,.196,0,.114,.115,.262,!0);for(let Z of[-1,1])for(let $ of[-1,1])me(F,"#e99550",[.066*Z,.174,.147*$],[.072*Z,.012,.158*$],.046,.031);Pt(F,"#b75520",[[0,.2,-.199],[0,.247,-.399],[.057,.473,-.458],[.142,.482,-.421]],.038,.027),Xe(F);let z=j(F,0,.305,.177);ee(z,"#e88b34",0,.023,.019,.118,.112,.111,!0);for(let Z of[-1,1]){oe(z,Z>0?"#c66527":"#468098",Z*.071,.126,0,.053,.119,.003,5),ee(z,"#f7c284",Z*.029,-.008,.118,.042,.037,.031,!0),ee(z,"#ffe986",Z*.049,.039,.111,.022,.024,.012,!0),ee(z,pu,Z*.049,.039,.121,.009,.023,.005,!0);for(let $ of[-1,1])me(z,"#ebddae",[Z*.034,-.015,.143],[Z*.152,$*.021,.175],.002)}ee(z,"#723b33",0,.007,.15,.017,.012,.009),Xe(z);let D=j(z);ee(D,"#94b2b0",.019,-.052,.133,.184,.049,.048,!0),ee(D,pu,-.107,-.039,.167,.009);for(let Z of[-1,1])ee(D,"#50808c",.197,-.052+.025*Z,.132,.048,.027,.013).rotation.z=Z*.65;Xe(D),s.push(f("cat",F,gd.cat,["talk","pet"],{height:.51,reach:.79,yaw:.383})),n.push([-2.4,3.326,.36]);let Q=v1(i,f,d,n,r),B=x1(i,n,f,{pot:yd,crate:_d,lights:r}),re=c1(i,r.night),le=d1(i,B.shade,r.night);le.ground.push(y);let be={Phaon:{form:0,build:0,skin:2,hair:1,scarf:2,cloth:1,outfit:1},Cleo:{form:1,build:1,skin:3,style:5,hair:1,cloth:2,outfit:3},Simo:{build:2,skin:2,beard:3,style:1,scarf:0,cloth:0,outfit:2},Lydos:{build:2,skin:1,hair:4,beard:2,style:3,cloth:5,outfit:4},Thessa:{form:1,build:0,skin:1,hair:2,style:4,cloth:4,outfit:3},Melas:{build:1,skin:3,beard:2,style:2,cloth:3,scarf:1,outfit:2},Tima:{form:1,build:1,skin:1,hair:3,style:5,cloth:6,outfit:1}};for(let[Z,$]of Object.entries(be)){let[k,X,,fe]=Pl[Z].stops[0];I(k,X,fe,Z,$)}let Me=hm(n);for(let Z of s)Pl[Z.id]&&(Z.step=u1(Me,Pl[Z.id]));let Ne=d.get("cat");return Ne.z=3.326,Ne.animate=Z=>{let $=Q.fed;D.visible=!$,z.rotation.x=$?.46+.14*U(Z*5):.07*K(Z*2)},{sites:Q,lights:r,ground:le.ground,landmarks:B.landmarks,boat:a,talk:s,targets:d,ritual:N,nav:Me,animate(Z,$,k,X,fe,ye){le.update(Z,ye),B.update(Z),re(Z,ye),c(Z,$,X);for(let he of[a,...h])Fm(he,Z);o(Z,a,k,ye);for(let[he,ke]of C.entries())ke.position.y=.743+.134*Math.abs(U(Z*4.48+he));for(let he of s){if(he.directed)continue;let ke=he.root.position,se=he.id===fe,P=Math.hypot(ye.x-ke.x,ye.z-ke.z),_e=he===Ne&&Q.fed?1.376:he.yaw,G=0;he.step&&([G,_e]=he.step(he,$,ye,se),ke.set(he.point[0],mi(...he.point),he.point[1])),se&&P<2.7&&(_e=Math.atan2(ye.x-ke.x,ye.z-ke.z));let W=qn(he.root.rotation.y,_e);if(he.step){let te=Math.max(-4.12,Math.min(4.12,W*7));he.root.rotation.y+=Math.sign(W)*Math.min(Math.abs(W),Math.abs(te)*$);let ve=qn(_e,Math.atan2(ye.x-ke.x,ye.z-ke.z)),ue=!se&&P<3.2&&Math.abs(ve)<1.32?.56*ve:0,xe=he.motion;xe.look=(xe.look||0)+(Math.max(-.72,Math.min(.72,W*.72+ue))-(xe.look||0))*(1-Math.exp(-9*$)),xe.turn=(xe.turn||0)+(te/4.12-(xe.turn||0))*(1-Math.exp(-7*$)),xe.manner=U(he.x*4.76+he.z*.59)}else he.root.rotation.y+=W*(1-Math.exp(-10*$));P>40&&!se||(he.animate?.(Z+he.z,$,G,!1,he.greet>Z),he.id==="Nikos"&&he.point[1]<-14&&!se&&(he.reachForward(.85),he.sockets.head.rotation.x=.21+.044*U(Z*2)))}}}}var $e=i=>document.getElementById(i),vd=$e("game"),co;try{co=new ia({canvas:vd,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(i){throw $e("loader").textContent="This harbor needs WebGL 2. Please enable hardware acceleration or try another browser.",i}co.shadowMap.enabled=!0;co.shadowMap.type=qc;var On=new gs,ho=new an(36,1,.24,69);On.background=new Oe("#cce5eb");On.fog=new el("#d6e3db",16,64);var mu=new xs("#e0ebff","#e6c0b5",1.425);On.add(mu);var Hi=new Ui("#ffe5ba",2.827),Ed=We(-10,16,6).normalize(),C1=We(0,1,0).cross(Ed).normalize(),Gb=Ed.clone().cross(C1);function Wb(i){let e=34/bd,t=Hi.target.position.copy(i);for(let n of[C1,Gb]){let s=t.dot(n);t.addScaledVector(n,Math.round(s/e)*e-s)}Hi.position.copy(t).addScaledVector(Ed,31)}On.add(Hi.target);Hi.castShadow=!0;Object.assign(Hi.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.1,far:69});var bd=innerWidth<720?1024:2048;Hi.shadow.mapSize.set(bd,bd);Hi.shadow.normalBias=.023;Hi.shadow.bias=-24e-5;On.add(Hi);var Bl=s1(),Jn=w1(On),{boat:Ds,nav:Xb}=Jn,gu=$e("night");function qb(i){Jn.lights.setNight(i),gu.setAttribute("aria-pressed",String(i)),gu.title=i?"Switch to day":"Switch to night"}gu.onclick=()=>qb(gu.getAttribute("aria-pressed")!=="true");var Yb=new Oe("#ffe6c2"),Zb=new Oe("#9bbcff"),jb=new Oe("#e0ebff"),Jb=new Oe("#849ddd"),$b=new Oe("#e6c0b5"),Kb=new Oe("#70648f"),Qb=new Oe("#d6e3db"),e3=new Oe("#202f50");function t3(){let i=Jn.lights.night.value;mu.color.copy(jb).lerp(Jb,i),mu.groundColor.copy($b).lerp(Kb,i),mu.intensity=1.404-.791*i,Hi.color.copy(Yb).lerp(Zb,i),Hi.intensity=2.78-2.094*i,On.fog.color.copy(Qb).lerp(e3,i),On.background.copy(On.fog.color),On.fog.far=64-16*i}var xr=a0({getItem:i=>localStorage.getItem(i),setItem:(i,e)=>localStorage.setItem(i,e)}),ba={...tr};try{let i=xr.look;for(let[e,t]of Object.entries({...oi,...er}))Number.isInteger(i?.[e])&&t[i[e]]&&(ba[e]=i[e])}catch{}var Nt=j(On,0,0,.29),yr=Cs(Nt,ba);Nt.rotation.y=-.05;var Tn=0,Ls=[],Fl=!1,Gt=!1,Ns=!1,Si=!1,dr=0,Md=null,pr=Nt.rotation.y,Cd=.095,Sd=0,Ma=!1,va=!1,wd=0,zl=1,zn=dm(Xb,Jn.targets),mr=qm(ho,Jn),R1=zm($e("map"),Jn),n3=Om(Jn,Nt,ho),Us=j(On),I1=new Bt({color:"#fff2a0",side:Ht}),i3=new Bt({color:"#9b5124",side:Ht});function Td(i,e,t,n,s,r){let o=new _t(new Dr(i,e,32,1,t,n),s);o.rotation.x=-Te/2,o.position.y=r,Us.add(o)}Td(.07,.107,0,Te*2,I1,.003);for(let i=0;i<4;i++){let e=i*Te/2;Td(.255,.34,e+.09,Te/2-.18,i3,0),Td(.276,.321,e+.11,Te/2-.22,I1,.004)}Us.visible=!1;var P1=0;function L1(i){Us.visible=!!i,P1=Tn,i&&Us.position.set(i[0],Gt?jr+.133:mi(...i)+.036,i[1])}function D1(){co.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(32e5/(innerWidth*innerHeight)))),co.setSize(innerWidth,innerHeight,!1),ho.aspect=innerWidth/innerHeight,ho.updateProjectionMatrix()}D1();addEventListener("resize",D1);function _u(){if(Si){zl=1,Cd=-.435;return}mr.reset()}$e("north").onclick=_u;$e("pace").onclick=()=>{Fl=!Fl,zn.send({type:"pace",running:Fl}),$e("pace").setAttribute("aria-pressed",Fl),$e("pace").title=Fl?"Walk":"Run",$e("pace").setAttribute("aria-label",$e("pace").title)};var U1=Wd($e("chat"),xr.recent,()=>ui.leave()),{say:fi}=U1;function N1(i,e=null){Ls=i,Md=e,L1(Ls.at(-1))}var uo=[-9.85,-1.5],jn;function k1(i){let e=Nt.getWorldPosition(We());On.attach(Nt),jn={toSea:i,start:e,elapsed:0},pr=i?-.31:Te-.31,$e("sail").disabled=$e("edit").disabled=!0,yn.refresh()}function s3(i){let{toSea:e,start:t}=jn;jn.elapsed+=i;let n=ht(jn.elapsed/.53,0,1),s=e?Ds.localToWorld(We(0,.235,0)):We(Yr[0],0,Yr[1]);Nt.position.copy(t).lerp(s,n),Nt.position.y+=U(n*Te)*.43,Nt.rotation.y+=qn(Nt.rotation.y,pr)*(1-Math.exp(-16*i)),yr.animate(Tn,i,i*1.16),n>=1&&(jn=null,$e("sail").disabled=$e("edit").disabled=!1,r3(e))}function r3(i){Gt=i,Ns=!1,dr=0,$e("sail").title=Gt?"Return to dock":"Board skiff",$e("pace").hidden=$e("edit").hidden=Gt,yn.refresh(),$e("sail").setAttribute("aria-label",$e("sail").title),Gt?(Ds.add(Nt),Nt.position.set(0,.235,0),Nt.rotation.set(0,0,0),pr=-Te/2,_u()):(On.add(Nt),Nt.position.set(Yr[0],0,Yr[1]),pr=Te/2,Nt.rotation.set(0,pr,0),Ds.rotation.y=-Te/2,Ds.position.x=uo[0],Ds.position.z=uo[1],zn.send({type:"stop"}),fi("Back on the pier."))}function o3(){Ns||jn||(Gt?(Ns=!0,N1([[uo[0],-.03],uo],()=>k1(!1)),fi("Heading back to the pier\u2026")):Vl({type:"act",id:"boat",verb:"board"}))}$e("sail").onclick=()=>gr({verb:"board"});var Ki=$e("menu"),Qi=$e("tag"),F1=$e("conversation");function po(){Ki.hidden=Qi.hidden=!0}document.addEventListener("pointerdown",i=>{Ki.contains(i.target)||po()});var ui=Xm({account:xr,world:Jn,view:mr,anchor:Nt,camera:ho,choose:gr,say:fi,player:()=>yr,clock:()=>Tn,release(){zn.send({type:"release"}),yn.refresh(),U1.bottom()},closeJournal:()=>yn.collapse(),clear(){yn.close(),po()}}),Rd=ui.leave,yn=Am({account:xr,world:Jn,player:()=>yr,travel:zn,choose:gr,say:fi,away:()=>!!(Gt||jn||Ns),journal:ui.showJournal,menu:O1,tip(i,e,t){if(!i||!Ki.hidden){Qi.hidden=!0;return}Ad=null,Qi.textContent=i,Qi.hidden=!1,Id(Qi,e+12,t>64?t-Qi.offsetHeight-10:t+18)},clear:po});function Vl(i){zn.send(i)||(zn.send({type:"stop"}),fi("There\u2019s no clear way to get close enough.")),L1(zn.view.route?.steps.at(-1)?.b)}function a3(i){let e=Jn.targets.get(i.id);switch(i.verb){case"board":k1(!0);break;case"trade":case"fish":case"cook":case"pickup":yn.arrive(i),zn.send({type:"release"});break;case"feed":ui.bowl();break;case"talk":ui.speak(e);break;case"pet":e.pets=(e.pets??0)+1,fi(e.pets%2?"He leans into your hand. The purring starts before he\u2019s decided whether to let you hear it.":"You stop. A paw draws your hand back.","Harbor cat"),zn.send({type:"release"});break;case"inspect":if(e.id==="arch"&&ui.atArch()||e.id==="counter"&&ui.atCounter())break;e.line=((e.line??-1)+1)%e.lines.length,fi(e.lines[e.line],e.name),zn.send({type:"release"});break;case"miss":fi("They\u2019ve moved on. Try again.")}}function l3(i){if(Ns)return;id(...i)||fi("Stay inside the bay. Select Return to dock to go ashore.");let e=[ht(i[0],-30,-8.17),ht(i[1],-.03,17)];N1(Ds.position.z<-.04?[[uo[0],-.03],e]:[e])}function gr(i){if(po(),Si&&i?.verb==="build"){wn.build=i.id,Ol=fo[i.id].motion;for(let s of xu)s();return}if(!i||Si||jn||Ns||ui.locked)return;let{verb:e,id:t,point:n}=i;if(!(Gt&&!["sail","board","examine"].includes(e)))switch(e!=="examine"&&yn.stop(),yn.close(),Rd(),e){case"walk":Vl({type:"walk",point:n});break;case"examine":{let s=Jn.targets.get(t);fi(s.examine,s.name);break}case"board":o3();break;case"sail":l3(n);break;case"stopWork":break;case"edit":Ud();break;default:Vl({type:"act",id:t,verb:e})}}function B1(i,e){if(i.textContent=e.label,e.name){let t=document.createElement("b");t.textContent=e.name,i.append(" ",t)}}function Id(i,e,t){i.style.left=ht(e,5,innerWidth-i.offsetWidth-5)+"px",i.style.top=ht(t,5,innerHeight-i.offsetHeight-5)+"px"}function O1(i,e,t,n){if(!i.length)return;Qi.hidden=!0;let s=document.createElement("small");s.textContent=n||"Choose action",Ki.classList.toggle("itemActions",!!n),Ki.replaceChildren(s);for(let r of[...i,{label:"Cancel"}]){let o=document.createElement("button");B1(o,r),o.onclick=()=>{po(),r.run?r.run():r.verb&&gr(r)},Ki.append(o)}Ki.hidden=!1,Id(Ki,e-24,t-17)}var Ad,c3=_m(vd,{pick:(i,e,t)=>{if(Si&&Ma){let s=Bl.pickBuild(i);return s===void 0?[]:[{id:s,label:"Select",name:oi.build[s],verb:"build"}]}if(Si||jn||Ns||ui.locked)return[];let n=n3(i,e,t,Gt);return yn.working&&n[0]?.verb==="edit"&&n.unshift({verb:"stopWork",label:yn.working}),n},hover(i,e,t){let n=i?.[0],s=n&&Ki.hidden&&n.verb!=="walk"&&n.verb!=="sail";if(Qi.hidden=!s,vd.style.cursor=s?"pointer":"",s){let r=n.label+n.name;Ad!==r&&(B1(Qi,n),Ad=r),Id(Qi,e+16,t-45)}},dismiss:po,choose:gr,options:O1,drag(i,e){Si?Cd+=i*.013:mr.drag(i,e)},zoom(i){Si?(Ma&&i<1&&Dd(!1),zl=ht(zl*i,.321,1.18)):mr.zoomBy(i)}});$e("map").onclick=i=>{let e=R1.pick(i);if(!e){_u();return}if(Gt&&!id(...e)&&!Ns){fi("Choose a spot in the bay, or return to dock.");return}if(!Gt){for(let[t,n]of Object.entries(en))if(Math.hypot(e[0]-n.point[0],e[1]-n.point[1])<.87){gr({verb:"fish",id:t});return}}if(!Gt&&e[0]<-5.6&&Math.abs(e[1]+3.6)>1.15){Math.hypot(e[0]-uo[0],e[1]-uo[1])<1.65?gr({verb:"board"}):fi("The skiff is tied up beside the pier.");return}gr({verb:Gt?"sail":"walk",point:e})};function Pd(i){$e("editor").classList.toggle("colors",i),$e("colors").setAttribute("aria-pressed",i),$e("body").setAttribute("aria-pressed",!i),$e("fields").scrollTop=0}$e("colors").onclick=()=>Pd(!0);$e("body").onclick=()=>Pd(!1);var wn,fo=[],Ol,h3={form:"Frame",build:"Build",face:"Face",style:"Haircut",beard:"Beard",outfit:"Outfit",shoes:"Footwear",skin:"Skin",hair:"Hair",scarf:"Trim",cloth:"Tunic"},u3={skin:["Sand","Honey","Copper","Sienna","Umber","Espresso"],hair:["Black","Chestnut","Auburn","Gold","Silver","White"],scarf:["Madder","Ochre","Teal","Indigo","Plum","Charcoal","Olive","Ivory"],cloth:["Linen","Saffron","Sea","Iris","Rust","Moss","Rose","Bark"]},xu=[];for(let[i,e]of Object.entries(h3)){let o=function(a,c,l){let h=document.createElement("button");return h.textContent=a,h.setAttribute("aria-label",c),h.title=c,h.onclick=()=>{l(),Ld()},s.append(h),h},t=oi[i]||er[i],n=document.createElement("div"),s=document.createElement("div");n.className=oi[i]?"select":"palette",s.className="row";let r=document.createElement("span");if(r.textContent=e,n.append(r,s),$e("fields").append(n),oi[i]){let a=document.createElement("span");o("\u2039","Previous "+e,()=>wn[i]=(wn[i]+t.length-1)%t.length),s.append(a),o("\u203A","Next "+e,()=>wn[i]=(wn[i]+1)%t.length),xu.push(()=>a.textContent=t[wn[i]])}else t.forEach((a,c)=>{let l=o("",e+" \xB7 "+u3[i][c],()=>wn[i]=c);l.style.setProperty("--swatch",a),xu.push(()=>l.setAttribute("aria-pressed",wn[i]===c))})}function Ld(){for(let i of fo)Gh(i.root);fo=Ma?oi.build.map((i,e)=>{let t=e===wn.build?Ol:{...Ol},n=Cs(Bl.scene,{...wn,build:e},{motion:t});return n.root.position.x=(e-1)*Bl.spacing,n}):[Cs(Bl.scene,wn,{motion:Ol})];for(let i of xu)i()}var z1=document.querySelectorAll("#preview [data-motion]");function V1(i){va=i,$e("freeze").textContent=va?"Resume":"Pause",$e("freeze").title=va?"Resume animation":"Pause the pose",$e("freeze").setAttribute("aria-pressed",va)}function H1(i){Sd=i,V1(!1),z1.forEach((e,t)=>e.setAttribute("aria-pressed",t===i))}function Dd(i){Ma=i,zl=1,$e("compare").setAttribute("aria-pressed",i),$e("preview").firstElementChild.textContent=i?"Select a build \xB7 Drag to rotate":"Drag to rotate \xB7 Zoom to inspect",Ld()}z1.forEach((i,e)=>i.onclick=()=>H1(e));$e("compare").onclick=()=>Dd(!Ma);$e("freeze").onclick=()=>V1(!va);function Ud(i=!1){Gt||Si||jn||(yn.stop(),yn.close(),wn=i?{...tr}:{...ba},wd=0,Ol={},Rd(),Vl({type:"stop"}),dr=0,Si=!0,Nt.visible=!1,$e("tag").hidden=!0,$e("preview").hidden=$e("editor").hidden=!1,document.body.classList.add("edit"),_u(),Pd(!1),H1(0),Dd(i||location.hash==="#builds"))}$e("edit").onclick=()=>Ud();function Nd(i){for(let e of fo)Gh(e.root);fo=[],i&&(ba=wn,Gh(yr.root),yr=Cs(Nt,ba),xr.look=ba,xr.save()||fi("Appearance changed for this visit only.")),(location.hash==="#builds"||location.hash==="#study")&&history.replaceState(null,"",location.pathname+location.search),Nt.visible=!0,Si=!1,yn.refresh(),$e("preview").hidden=$e("editor").hidden=!0,document.body.classList.remove("edit")}$e("cancel").onclick=()=>Nd(!1);$e("done").onclick=()=>Nd(!0);$e("dice").onclick=()=>{for(let[i,e]of Object.entries({...oi,...er}))wn[i]=Math.floor(Math.random()*e.length);wn.form&&(wn.beard=0),Ld()};addEventListener("keydown",i=>{if(i.key==="Escape"&&!$e("tablet").open)if(Si)Nd(!1);else if(!Ki.hidden)po();else if(ui.locked||!F1.hidden)Rd();else{if(yn.close()||yn.stop()||yn.collapse())return;!Gt&&!jn&&(yn.stop(),Vl({type:"stop"}))}});function f3(i,e){if(jn){s3(i);return}if(!Gt){let o=zn.view.metres,a=zn.advance(e),c=zn.view;Nt.position.set(c.point[0],mi(...c.point),c.point[1]),Nt.rotation.y+=qn(Nt.rotation.y,c.heading)*(1-Math.exp(-17*i)),yr.animate(Tn,i,c.metres-o,c.running),c.route||(Us.visible=!1);for(let l of a)a3(l);return}let t=Ds,n=Ds.position;dr+=(Ls.length?4.82-dr:-dr)*(1-Math.exp(-4*i));let r=dr*i;for(;Ls.length&&r>0;){let[o,a]=Ls[0],c=o-n.x,l=a-n.z,h=Math.hypot(c,l);h>.001&&(pr=Math.atan2(c,l));let u=Math.min(r,h);if(h>0&&(n.x+=c/h*u,n.z+=l/h*u),r-=u,u>=h)Ls.shift();else break}if(Gt&&n.z<-.026&&(pr=-Te/2),t.rotation.y+=qn(t.rotation.y,pr)*(1-Math.exp(-5*i)),!Ls.length){Us.visible=!1,dr=0;let o=Md;Md=null,o?.()}yr.animate(Tn,i,0)}var T1=-1,A1,E1;function d3(i){let e=zn.view,t=Gt?Ls:e.route?.steps.filter(r=>r.from+r.d>e.metres-e.route.base).map(r=>r.b)??[];if((e.route||Ls.length||Tn-T1>.09||A1!==mr.yaw||E1!==Nt.rotation.y)&&(T1=Tn,A1=mr.yaw,E1=Nt.rotation.y,R1.draw(i,mr.yaw,Gt?Ds.rotation.y:Nt.rotation.y,t,Gt,xr.life.tick)),Us.visible){let r=1+.45*Math.exp(-10*(Tn-P1))+.045*U(Tn*6);Us.scale.setScalar(r),Us.rotation.y=Tn*.56}let n=Jn.targets.get(e.focus),s=$e("marker");if(s.hidden=!0,n?.height&&!Gt&&F1.hidden&&!ui.locked){let r=n.root.position.clone();r.y+=n.height+.18,r.project(ho),r.z<1&&(s.hidden=!1,s.style.left=(r.x+1)*50+"%",s.style.top="calc("+(1-r.y)*50+"% + "+2*U(Tn*4)+"px)")}}var yu=performance.now();document.addEventListener("visibilitychange",()=>{yu=performance.now()});function G1(i){let e=Math.max(0,Math.min(i-yu,500)),t=e*.001;if(yu=i,Tn+=t,Si){let n=va?0:t;wd+=n;for(let s of fo)s.root.rotation.y=Cd,s.animate(wd,n,[0,Yh,Zh][Sd]*n,Sd===2);Bl.render(co,Math.max(...fo.map(s=>s.height)),zl,t,Ma?wn.build:void 0)}else{f3(t,e);let n=Nt.getWorldPosition(We());Wb(n),Jn.animate(Tn,t,Gt?dr/4.82:0,Gt&&!jn,zn.view.focus,n),yn.update(Tn);let s=ui.update(Tn,t,Gt||jn||Ns);Jn.lights.update(Tn,t,n,yr,xr.life.equipment.offhand?.id==="torch"),t3(),mr.update(t,n,Gt,s),ui.project(),d3(n),c3(Tn),co.render(On,ho)}requestAnimationFrame(G1)}(location.hash==="#builds"||location.hash==="#study")&&Ud(location.hash==="#study");G1(yu);$e("loader").hidden=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
