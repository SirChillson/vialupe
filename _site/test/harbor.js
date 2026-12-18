(()=>{var Ve={west:-5.5,east:46.5,north:-22,south:20},vn={west:-5.5,east:110.5,north:-68,south:68},Ai=[14.5,-13.5],Kl=[14.5,0],Ei=[21,12.5],J0=[16.6,8.64],is=(i=0,t=0)=>[Ai[0]+i,Ai[1]+t],Ci=(i=0,t=0)=>[Ei[0]+i,Ei[1]+t],Ql=[[[-5.5,-3.6],[2.19,-3.6],[2.19,1.48],[12,1.48],[14.5,0],[17,1.48],[46.5,1.48]],[[14.5,-15.3],[14.5,5.8],[21,5.8],[21,11.55]],[[2.19,1.48],[2.19,9.4],[12.36,9.4],[12.36,5.8],[14.5,5.8]],[[36,20],[36,-22]],[[36,-11],[25.6,-11],[25.6,1.48]],[[-2.55,-22],[-2.55,-12.95],[11,-12.95],[12,-11.11],[14.5,-11.11]],[[-2.55,-12.95],[-1.12,-9.25],[-1.12,-3.6]],[[2.19,9.4],[-2,9.4],[-2,20]],[[21,10.86],[25.6,10.86],[25.6,1.48]],[[25.6,10.86],[25.6,12.82],[36,12.82]]],$0=[[4.3,-8,7.6,4.6,4.34,0],[7.91,-17.52,5.52,3.96,4.74,0],[1.94,-18.25,4.83,4.83,4.39,0],[21.34,-17.55,5.34,4.63,4.83,0],[29.11,-17.11,7.34,3.87,5.23,0],[21.37,-5.25,6.27,4.48,5.51,-1],[30.38,-5.12,8.4,4.12,4.47,-1],[30.12,7.27,7.49,5.54,4.5,-1],[21.82,16.93,8.94,4.91,4.76,2],[11.92,16.98,7.16,4.28,4.39,2],[4.04,16.31,6.64,3.91,4.87,2],[7.06,5.58,5.94,4.18,3.47,2],[30.52,17.32,6.41,4.18,3.83,2],[41.93,-17.98,5.97,4.17,4.12,0],[42.35,16.3,5.94,5.32,4.14,2]],tc=[[-4.1,8.09,.87],[-4.19,-9.52,.91],[2.28,-11.24,.75],[10.03,-4.8,.97],[11.08,3.51,.74],[18.5,3.62,.8],[15.23,12.29,.96],[6.69,11.62,.76],[26.68,14.19,.67],[26.89,-13.21,.77],[23.48,-9.55,.73],[10.12,-9.47,.81],[18.31,-10.57,.78],[34,-8.09,.68],[33.57,4.65,.85],[44.98,4.25,.65]],ec=[[11.42,-17.9],[17.66,-17.9],[11.15,-14.7],[17.86,-14.7],[16.56,16.34],[-4.41,14],[.08,11.67],[33.83,-16.82],[38.32,-16.82],[33.83,17.48],[38.32,17.48]],Aa=[[-2.55,-22],[36,-22],[-2,20],[36,20],[46.5,1.48]],Oe={x:75,bank:4,crossings:[-28,26],halfWidth:1.58},Ea=[[[-2.55,-22],[-2.55,-26],[.5,-33],[3,-40],[3,-45.5],[7.7,-47],[9,-53],[16,-54],[26,-50],[32,-43],[36,-35],[36,-22]],[[.5,-33],[8,-35],[16,-35],[23,-33],[29,-34],[36,-35],[47,-32],[58,-28],[67,-28],[83,-28],[90,-25],[97,-19],[99,-10],[96,1],[88.5,11],[88.5,20],[86,26],[67,26],[60,25],[51,29],[43,31],[36,30],[36,20]],[[46.5,1.48],[51,1.48],[57,0],[62,-6],[63,-14],[60,-22],[58,-28]],[[57,0],[61,6],[62,17],[60,25],[57,34],[52,40],[44,44],[35,44],[27,41],[21,36],[15,33],[7,33],[1,30],[-2,26],[-2,20]],[[36,30],[29,30],[21,36]],[[7,33],[4,41],[6,48],[13,53],[23,55],[31,51],[35,44],[36,30]],[[36,-35],[40,-43],[48,-49],[56,-49],[63,-43],[61,-36],[58,-28]],[[83,-28],[86,-35],[86,-44],[91,-50],[100,-49],[103,-41],[100,-33],[90,-25]],[[86,26],[85,36],[89,45],[96,51],[105,46],[105,35],[98,27],[88.5,20]],[[96,1],[99,2.7],[98,11]],[[44,44],[50,51],[57,55],[64,52],[67,43],[65,34],[60,25]]],Pu={quay:[0,.29,1],workshops:[40.6,-6,1.51],palaestra:[41,8.5,3],beacon:[4,-44,2],shipyard:[14,-31.8,1.78],timber:[31.83,-40.79,1.12],grove:[50,-40,3.59],ruins:[94,-40,4.28],pit:[98,11,3.75],estate:[19.67,44.42,2.48],mill:[37.98,39,1.52],vineyard:[56,46,2],camp:[95,40,2.48],ford:[66,0,3]},yo=[...[49,51.3,53.6,55.9].map(i=>[i,15,13]),...[43,45.3,47.6].map(i=>[i,21,7])],Ca=[[27,34.5,4,3],[29.5,38,5,3],[40,36.5,3.6,6.2],[45,35.4,5,4]],Ra=(i,t)=>i>=Ve.west&&i<=Ve.east&&t>=Ve.north&&t<=Ve.south,xo=i=>i<=0?0:i>=1?1:i*i*(3-2*i),zs=(i,t)=>Math.abs(i-Oe.x-.45*Math.sin(t*.36)-.32*Math.cos(t*.68)),Lu=(i,t)=>Math.abs(i-Oe.x)<=4.55&&Oe.crossings.some(e=>Math.abs(t-e)<=1.85);function De(i,t){let e=Math.max(0,i-46.5,-22-t,t-20),n=zs(i,t),s=xo((e-4)/21)*xo((n-4)/16),r=.79+.64*Math.sin(.095*i+.04*t)+.58*Math.cos(.146*t-.031*i)+.16*Math.cos(.32*i)*Math.sin(.28*t),o=xo(Math.max((i-106)/11,(Math.abs(t)-62)/12));return r*s+o*(6+1.9*Math.sin(.43*i+.2*t))-1.62*xo((3.38-n)/1.3)-.53*xo((-i-3.7)/2.31)*xo((e-1)/9)}var yi=(i,t)=>Lu(i,t)?0:De(i,t);function K0(i,t,e){let n=i.querySelector("#history"),s=i.querySelector("#fold"),r=Array.from(i.querySelectorAll("#channels button:not(#fold)")),o="All",a,c=!1,l=()=>{c=!n.clientHeight,c||(n.scrollTop=n.scrollHeight)};new ResizeObserver(()=>{c&&l()}).observe(n);function h(f){i.classList.toggle("folded",f),s.setAttribute("aria-expanded",!f),s.title=f?"Show chat":"Minimize chat",s.setAttribute("aria-label",s.title),f||l()}function u(f){o=f;for(let m of r)m.setAttribute("aria-pressed",m.textContent===o);for(let m of n.children)m.hidden=o!=="All"&&m.dataset.channel!==o;h(!1)}for(let f of r)f.onclick=()=>{e(),u(f.textContent)};s.onclick=()=>{e(),h(!i.classList.contains("folded"))};function d(f,m,g="Game",x){let p=n.scrollHeight-n.scrollTop-n.clientHeight<8;if(x&&a?.key===x.key&&a.channel===g)a.total+=x.quantity,a.row.textContent=x.summary(a.total);else{let _=document.createElement("div");if(_.dataset.channel=g,_.hidden=o!=="All"&&o!==g,m){let v=document.createElement("b");v.textContent=m+" \xB7 ",_.append(v)}_.append(f),n.append(_),n.children.length>100&&n.firstElementChild.remove(),a=x?{key:x.key,channel:g,row:_,total:x.quantity}:null}p&&l()}for(let f of t)d(f,null,"Local");return u("All"),d("Welcome to Portus Debitum."),{say:d,bottom:l}}var Ee={coin:{name:"Obols",stack:!0,about:"Good at any counter in Portus Debitum."},torch:{name:"Pitch torch",slot:"offhand",about:"Pine heartwood bound in pitch-soaked linen. Equip it to light the way."},line:{name:"Flax handline",about:"Enough for sardines. The fish stall keeps spare lines for newcomers."},rod:{name:"Reed rod",about:"Catches mullet. Replaces the handline automatically and saves one tick per cast."},net:{name:"Weighted net",about:"Unfurls at the cove for octopus. The fastest way to catch sardines."},bait:{name:"Sandworms",stack:!0,about:"One worm per cast at the outer pilings."},thyme:{name:"Wild thyme",stack:!0,about:"A pinch goes a long way on hot coals."},fish:{name:"Sardine",about:"Silver as a new coin. The wine bar pays four obols for it hot off the grill."},mullet:{name:"Red mullet",plural:"red mullet",about:"Two gold stripes along its flanks. Best with fresh thyme."},octopus:{name:"Octopus",plural:"octopuses",about:"You check the lid twice."},pearl:{name:"Rose pearl",about:"Found in the mouth of a fish under a feeding gull. Thaleia knows a buyer."},grilled:{name:"Grilled sardine",food:4,about:"Salty fingers for the rest of the day."},roast:{name:"Thyme mullet",plural:"thyme mullet",food:8,about:"A good reason to get up before sunrise."},skewer:{name:"Octopus skewer",food:14,about:"Crisp at the edges, tender in the middle."}},Je={shallows:{name:"Inner pier",catch:"fish",level:1,gear:["line","rod","net"],ticks:7,xp:12,point:[-7.1,-1.69],landing:[-7.1,-2.87]},pilings:{name:"Outer pilings",catch:"mullet",level:2,gear:["rod"],cost:{bait:1},ticks:8,xp:24,point:[-7.92,-5.43],landing:[-7.92,-4.31]},cove:{name:"Potter\u2019s cove",catch:"octopus",level:4,gear:["net"],ticks:9,xp:40,point:[-6.69,5.51],landing:[-5.14,5.62]}},Tr={grilled:{level:1,cost:{fish:1},ticks:4,xp:12},roast:{level:2,cost:{mullet:1,thyme:1},ticks:5,xp:24},skewer:{level:4,cost:{octopus:1,thyme:1},ticks:6,xp:42}},_o={fish:{name:"Thaleia\u2019s stall",stock:{line:0,bait:1,rod:14,net:62,fish:5},buys:{fish:2,mullet:6,octopus:11,pearl:34},line:"I\u2019ll buy anything from the sea. Except sandals. I\u2019ve got my own."},fruit:{name:"Ione\u2019s stall",stock:{thyme:2,grilled:7},buys:{fish:1,mullet:4,grilled:3,roast:8},line:"Rub a sprig between your fingers. There. Now imagine that on a mullet."},counter:{name:"The wine bar",stock:{grilled:6,roast:14,skewer:24},buys:{grilled:4,roast:10,skewer:17,pearl:24},line:"The first table\u2019s still waiting on its supper. What have you got?"}},Du=["Fishing","Cooking"],ed=i=>32*(i-1)*(i-1),Ia=i=>1+Math.floor(Math.sqrt(i/32)),ni=(i,t)=>i.bag.reduce((e,n)=>e+(n?.id===t?n.qty:0),0),dg=i=>i.bag.filter(Boolean).length,nc=i=>Number.isSafeInteger(i)&&i>0&&i<=1e8;function pg(){let i=Array(28).fill(null);return i[0]={id:"line",qty:1},i[1]={id:"torch",qty:1},{equipment:{offhand:null},bag:i,xp:{Fishing:0,Cooking:0},fed:0,pending:0,paid:!1,casts:0,tick:0,ground:[],breakfast:"new",credit:!1,shrine:!1}}var mg=["new","errand","story","bowl","watch","refund","jar","hired","regulars"];function nd(i){let t=pg();if(!i||!Array.isArray(i.bag)||i.bag.length!==28)return t;let e=s=>Object.hasOwn(Ee,s?.id)&&nc(s.qty)&&(Ee[s.id].stack||s.qty===1);t.bag=i.bag.map(s=>e(s)?{id:s.id,qty:s.qty}:null);for(let s of["fed","pending","casts","tick"])nc(i[s])&&(t[s]=i[s]);for(let s of["credit","paid","shrine"])t[s]=i[s]===!0;for(let s of Du)nc(i.xp?.[s])&&(t.xp[s]=i.xp[s]);mg.includes(i.breakfast)&&(t.breakfast=i.breakfast),Array.isArray(i.ground)&&(t.ground=i.ground.filter(s=>e(s)&&Array.isArray(s.point)&&s.point.length===2&&s.point.every(Number.isFinite)).slice(0,28));let n=i.equipment?.offhand;if(e(n)&&Ee[n.id].slot==="offhand"&&(t.equipment.offhand={id:n.id,qty:1}),!i.equipment&&!ni(t,"torch")&&!t.ground.some(s=>s.id==="torch")){let s=t.bag.indexOf(null),r={id:"torch",qty:1};s<0?t.equipment.offhand=r:t.bag[s]=r}return t}function ss(i,t={},e={}){let n=i.bag.map(s=>s&&{...s});for(let[s,r]of Object.entries(t)){let o=r;for(let a=0;a<n.length&&o;a++){if(n[a]?.id!==s)continue;let c=Math.min(o,n[a].qty);o-=c,(n[a].qty-=c)||(n[a]=null)}if(o)return"You need "+r+" "+Ee[s].name.toLowerCase()+"."}for(let[s,r]of Object.entries(e)){let o=r;if(!o)continue;let a=Ee[s].stack,c=a&&n.find(l=>l?.id===s);if(c){c.qty+=o;continue}for(;o>0;){let l=n.indexOf(null);if(l<0)return"Bag full. Sell or drop something to make room.";let h=a?o:1;n[l]={id:s,qty:h},o-=h}}i.bag=n}function rs(i,t=0){t&&!i.paid&&(i.pending+=t,i.paid=!0),i.pending&&!ss(i,{},{coin:i.pending})&&(i.pending=0)}function Uu(i,t,e,n){let s=_o[t],r=(n?s?.buys:s?.stock)?.[e];return Number.isFinite(r)?n&&t==="fish"&&e==="fish"&&i.credit?r+1:r:null}var Q0=Object.keys(Je),Pa=i=>Q0[Math.floor(i/50)%Q0.length];function La(i,t){return Je[t].gear.filter(e=>ni(i,e)).at(-1)}function Ar(i,t,e){let n=Object.hasOwn(Je,t)?Je[t]:null,s=n||(Object.hasOwn(Tr,e)?Tr[e]:null),r=n?"Fishing":"Cooking";if(!s)return"Unknown task.";if(Ia(i.xp[r])<s.level)return"Requires "+r+" level "+s.level+".";if(n&&!La(i,t))return"Get a "+Ee[n.gear[0]].name.toLowerCase()+" at the fish stall.";for(let[o,a]of Object.entries(s.cost??{}))if(ni(i,o)<a)return"Missing "+Ee[o].name.toLowerCase()+".";if(n&&dg(i)===28)return"Bag full. Sell your catch at the fish stall."}function id(i,t,e){if(!Je[t])return Tr[e].ticks;let n=La(i,t);return Je[t].ticks-(n==="net"?2:n==="rod"?1:0)}function td(i,t,e){let n=Ia(i.xp[t]);i.xp[t]+=e;let s=Ia(i.xp[t]);return{skill:t,xp:e,level:s,up:n<s}}function vo(i,t){let{type:e,id:n,shop:s,index:r}=t,o=Number.isInteger(r)?i.bag[r]:null;switch(e){case"buy":case"sell":{let a=e==="sell",c=t.qty??1,l=Uu(i,s,n,a);if(l===null||!nc(c)||c>1e4)return{error:"That trade isn\u2019t available."};if(!a&&["rod","net","line"].includes(n)&&(c>1||ni(i,n)))return{error:"You already have that tool."};let h={[n]:c},u={coin:l*c},d=ss(i,a?h:u,a?u:h);return d?{error:d}:(rs(i),{text:(a?"Sold ":"Bought ")+c+" \xD7 "+Ee[n].name+" \xB7 "+(a?"+":"\u2212")+c*l+" obols"})}case"equip":{let a=Ee[o?.id]?.slot;return a?([i.equipment[a],i.bag[r]]=[o,i.equipment[a]],rs(i),{}):{error:"You can\u2019t equip that."}}case"unequip":{let a=Ee[n]?.slot;if(!a||i.equipment[a]?.id!==n)return{error:"That isn\u2019t equipped."};let c=ss(i,{},{[n]:1});return c?{error:c}:(i.equipment[a]=null,{})}case"move":return!o||!Number.isInteger(t.to)||t.to<0||t.to>=28?{error:"Choose another slot."}:([i.bag[r],i.bag[t.to]]=[i.bag[t.to],o],{});case"drop":return!o||!Array.isArray(t.point)||t.point.length!==2||!t.point.every(Number.isFinite)||i.ground.length>=28?{error:"Pick something up first."}:(i.ground.push({...o,point:t.point.slice()}),i.bag[r]=null,rs(i),{text:"Dropped "+Ee[o.id].name+"."});case"pickup":{let a=i.ground[r];if(!a||!Number.isInteger(r))return{error:"That\u2019s no longer there."};let c=ss(i,{},{[a.id]:a.qty});return c?{error:c}:(i.ground.splice(r,1),{text:"Picked up "+Ee[a.id].name+"."})}case"eat":{let a=Ee[o?.id]?.food;return a?(i.bag[r]=null,i.fed+=a,rs(i),{text:"+25% Fishing XP for the next "+i.fed+" catches."}):{error:"That isn\u2019t a meal."}}case"catch":{let a=Je[n];if(!Object.hasOwn(Je,n))return{error:"Choose a fishing spot."};let c=Ar(i,n);if(c)return{error:c};let l=Pa(i.tick)===n,h=l&&(i.casts+1)%7===0,u=ss(i,a.cost,{[a.catch]:1});if(u)return{error:u};i.casts++;let d=l&&!ss(i,{},{[h?"pearl":a.catch]:1}),f=a.xp+(l?a.xp/2:0)+(i.fed?a.xp/4:0);return i.fed&&i.fed--,{caught:a.catch,quantity:d&&!h?2:1,pearl:!!(d&&h),...td(i,"Fishing",f)}}case"cook":{let a=Tr[n];if(!Object.hasOwn(Tr,n))return{error:"Choose a recipe."};let c=Ar(i,null,n)||ss(i,a.cost,{[n]:1});return c?{error:c}:{cooked:n,...td(i,"Cooking",a.xp)}}case"breakfast":{let c={new:{take:"errand"},errand:{hear:"story",pool:"bowl",return:"refund"},story:{pool:"bowl",return:"refund",hire:"watch"},bowl:{feed:"jar"},watch:{feed:"hired"},refund:{return:"regulars"}}[i.breakfast]?.[t.choice];if(typeof c!="string")return{error:"That errand has changed."};if(t.choice==="feed"&&!t.stall){let l=ss(i,{fish:1});if(l)return{error:l}}if(i.breakfast=c,["jar","hired","regulars"].includes(c)){i.credit=!0;let l=!!ss(i,{},{grilled:1});return l&&(i.pending+=4),rs(i),{text:"Thaleia now pays 3 obols per sardine. "+(l?"4 obols held for a free slot.":"She wrapped up a grilled sardine for you.")}}return{}}default:return{error:"Unknown action."}}}var rd="The First Thing You Hear",bo=[3,7,14,12],ku=[5,8,10,1];function od(i=0){return{stage:"offer",layout:i,bells:ku[i],pulls:0}}function ad(i){return od((i.layout+1)%ku.length)}var dn={sale:{bion:"There\u2019s a chair free by the stove. The one by the door\u2019s taken.",nikos:"I made nine crossings yesterday. On the tenth I sat in the boat for an hour and let the man on the other side wave.",fee:5,role:"Wine seller",text:"Petrel sold. Bion has his bar. Nikos works the skiff."},grain:{fee:0,bion:"If you want work, put your name down. If you want to know how my hand is, ask me on the way home.",nikos:"He hired six men this morning. Sent two home for being drunk and another one for calling him sir.",role:"Hiring clerk",text:"Nikos found Bion lighter work. Petrel stayed in the family."},hands:{fee:0,bion:"The lad asked for a share of the catch. Good sign. He\u2019s seen us fish.",nikos:"I still wake up early to help him with the jars. By the time I get there he\u2019s sitting on one, eating his breakfast.",role:"Fisherman",text:"The brothers hired a lad to do the lifting. They kept Petrel."},signed:{bion:"Try the olives. Nikos brings me a jar every week. I\u2019m starting to think he\u2019s buying them back off the customers.",nikos:"If Damaris writes, tell her I\u2019ve put three aside already. Four if my brother ever pays for those olives.",fee:2,role:"Wine seller",text:"You witnessed the lease. Nikos kept Petrel and pledged his skiff."},baths:{fee:0,bion:"I went to look at that counter by the baths. I\u2019d have to sell towels as well. I can sell towels.",nikos:"Doros has offered to be our witness. I\u2019ve told him which day. I\u2019ve told his mother which day, too.",role:"Quay porter",text:"The lease went to someone else. The brothers are looking by the baths."}},ld={offer:["Bion","Speak to Bion"],bells:["arch","Quiet the bells at the shrine"],ready:["arch","Wave to Bion at the arch"],public:["Nikos","Answer Nikos at the arch"],figs:["Nikos","Hear what Nikos heard"],lease:["Damaris","Meet Nikos at the wine bar"]};function ka(i){return dn[i.stage]?["Bion",i.visited?"Quest complete":"Find Bion the next day"]:ld[i.stage]}function cd(i){let t=i?.layout,e=od(Number.isInteger(t)&&ku[t]?t:0);return!i||![...Object.keys(ld),...Object.keys(dn)].includes(i.stage)||(e.stage=i.stage,e.stage==="bells"&&Number.isInteger(i.bells)&&i.bells>0&&i.bells<=15?(e.pulls=Number.isSafeInteger(i.pulls)&&i.pulls>0?i.pulls:0,(i.bells!==15||e.pulls>0)&&(e.bells=i.bells)):e.stage!=="offer"&&e.stage!=="bells"&&(e.bells=0),dn[e.stage]&&i.visited===!0&&(e.visited=!0)),e}function hd(i){let t;for(let e=1;e<=15;e++){let n=i,s=[];bo.forEach((r,o)=>{e&1<<o&&(n^=r,s.push(o))}),!n&&(!t||s.length<t.length)&&(t=s)}return t}var gg={offer:{accept:"bells"},ready:{sell:"sale",expose:"public",listen:"figs"},public:{tell:"grain",private:"hands"},figs:{follow:"lease",decline:"baths"},lease:{witness:"signed",decline:"baths"}};function Fu({balance:i,pledge:t}){return i!==10?"Nikos taps the stack. \u201CThere\u2019s twenty there already. She only wants thirty in all.\u201D":t!=="skiff"?"\u201CPetrel\u2019s how I\u2019ll pay her back. It\u2019s the little skiff she can take if I don\u2019t.\u201D":null}function ud(i,t,e){if(t==="witness"&&(!e||Fu(e)))return i;if(i.stage==="bells"&&Number.isInteger(t)&&bo[t]){let s=i.bells^bo[t];return{...i,stage:s?"bells":"ready",bells:s,pulls:i.pulls+1}}if(dn[i.stage]&&t==="finish"&&!i.visited)return{...i,visited:!0};let n=gg[i.stage]?.[t];return typeof n!="string"?i:{...i,stage:n}}var Mo=(i,t,e)=>({who:i,text:t,mood:e}),ae=(i,t)=>Mo("Bion",i,t),si=(i,t)=>Mo("Nikos",i,t),Da=(i,t)=>Mo("Damaris",i,t),ii=(i,t)=>Mo("you",i,t),$e=(i,t)=>({who:t,text:i,silent:!0}),Nn=(i,t,e)=>({label:i,to:t,mood:e}),kn=(i,t,e)=>({label:i,to:t,event:e,silent:!0}),we=(i,...t)=>({lines:i,choices:t}),os=kn("Walk away.","walk"),Na=kn("Leave."),Nu=Nn("What do you need the money for?","hand"),sd=Nn("Could Nikos buy your half?","short"),Ua=kn("Back to the harbor.",null,"finish"),xg=kn("Leave without signing.","lost","decline"),yg={offer:we([ae("How loud can you shout?","wary")],Nn("HOW MUCH?","loud","shout"),Nn("What do you need shouted?","job"),kn("Pull your sleeve free.","walk")),loud:we([$e("A dockhand drops a crate. Bion gives him a little wave.","Bion"),ae("Lovely. That\u2019s about right.","smile"),ae("Five obols. Keep it down for a bit.","quiet")],Nn("What\u2019s the job?","job"),os),walk:we([$e("Bion steps aside. A moment later you hear him trying his luck with someone else.","Bion"),ae("How loud can you shout?"),Mo("Ione","You know damn well how loud I can shout, Bion.","dry")],Na),job:we([ae("My brother Nikos is up at the shrine of Hermes. He\u2019s asking the god a question.","wary"),ae("When he walks through the bell arch and takes his fingers out of his ears, shout \u201CSell it!\u201D"),ae("Five obols if you do it.")],Nn("Why\u2019s he got his fingers in his ears?","hermes"),Nn("Sell what?","boat"),os),hermes:we([ae("You whisper a question to Hermes, stop up your ears and walk out of the market."),ae("First thing you hear outside, that\u2019s his answer."),ii("And you want it to be me."),ae("Well, he\u2019d know my voice.","dry")],Nn("What\u2019s he thinking of selling?","terms"),os),terms:we([ae("Our fishing boat, Petrel. Half his, half mine. We\u2019ve got a buyer offering sixty obols. I want my thirty."),ii("What will he do for work?"),ae("He\u2019s still got his little skiff. Says there\u2019s no money in ferrying people across the bay.")],Nu,os),boat:we([ae("Our fishing boat, Petrel. We own half each. There\u2019s a man offering sixty obols for her."),ae("I want my thirty. Nikos says he can\u2019t make a living ferrying people in his little skiff."),ae("So he\u2019s gone to ask Hermes."),ii("And if I shout, he\u2019ll take that for an answer?"),ae("That\u2019s how it works here. You ask Hermes, cover your ears and walk out. First thing you hear outside is what the god says.")],Nu,Nn("Why don\u2019t you shout it?","voice"),os),voice:we([ae("We shared a bed till I was fourteen. I can\u2019t so much as fart in the next room without him knowing it\u2019s me.","dry")],Nu,os),hand:we([$e("Bion rests his right hand on the wall. With his left he straightens two of the fingers.","Bion"),ae("Dropped a jar of oil yesterday. That\u2019s the third.","down"),ae("The woman who runs the wine bar\u2019s giving up the lease. Thirty obols and the place is mine. I can do most of it sitting down.")],sd,Nn("Does he know about your hand?","oil"),os),oil:we([ae("He knows about the oil."),ii("What did you tell him?"),ae("That I\u2019d been drinking.","down"),ii("And that\u2019s better?"),ae("I can tell him I\u2019ve stopped drinking.","quiet")],sd,os),short:we([ae("He\u2019s got twenty. My half\u2019s worth thirty. I asked the landlady if she\u2019d wait for the other ten."),ae("She\u2019s off to live with her son in Rhodes. She wants the lot before she goes."),ii("Where\u2019s my five coming from, then?"),$e("Bion counts five obols into his palm.","Bion"),ae("There goes the wine for opening night.","dry"),$e("Four faint notes carry across the water from the town.","Bion"),ae("Oh, hell. Last time those went off he took it to mean he should join the navy."),ae("Head inland to the dolphin fountain. Follow the blue banners north. I\u2019ll meet you at the arch."),ae("Tie up the bells before he comes through. Give me a wave when it\u2019s quiet.")],kn("Take the job. Quiet the bells.",null,"accept"),os),waiting:we([ae("Blue banners, north of the dolphin fountain. Give me a wave when you\u2019ve quieted the bells."),ae("Five obols to shout \u201CSell it!\u201D as soon as his hands come down.","quiet")],Na),question:we([si("Give me a minute. I\u2019m trying to work out how to ask a god a question without telling him what to say.","down")],Na),answer:we([$e("A boy puts two figs back. Ione opens her mouth to call after him. Nikos lowers his hands. You can speak first.","Nikos")],{...Nn("Sell it!","sold","shout"),event:"sell"},{...Nn("Bion offered me five obols to shout \u201CSell it!\u201D","public"),event:"expose"},kn("Keep quiet and listen.","figs","listen")),sold:we([$e("Your voice echoes off the houses. Nikos looks up at the sky.","Nikos"),si("All right, then.","down"),$e("Nikos goes to shake hands with the buyer. Bion slips you five warm coins.","Bion"),ae("Come by the wine bar tomorrow. I\u2019ll put out some olives.","smile")],kn("Let the evening pass.")),public:we([si("Five? I\u2019ve been buying your bloody drinks all week.","dry"),ae("Can we do this somewhere else?","wary"),si("No, I think we\u2019ve got a pretty good crowd.","dry"),$e("Bion walks off. Nikos watches him go.","Nikos")],{...Nn("He\u2019s having trouble with his hand.","told"),event:"tell"},{...Nn("Go after him. He ought to tell you himself.","alone"),event:"private"}),told:we([si("His hand?"),ii("He\u2019s losing his grip. He wants to take over the wine bar."),$e("Nikos looks at the oil stain down the front of Bion\u2019s tunic.","Nikos"),si("Oh, shit. I made him pay for that jar.","down")],kn("Let him catch up with Bion.")),alone:we([$e("Nikos follows Bion down the steps. Whatever they say to each other is lost in the noise of the market.","Nikos")],kn("Let the evening pass.")),figs:we([Mo("Ione","Take them, love. Your mother can pay me when she\u2019s got it.","smile"),$e("The boy takes the figs. Nikos watches him run off.","Nikos"),si("Did you hear that?"),ii("I did."),si("Come with me to the wine bar. I want the landlady to hear that word for word.")],kn("Meet him at the wine bar.",null,"follow"),kn("Repeat the words and go.","lost","decline")),lease:we([$e("Nikos sets twenty obols on the counter.","Nikos"),si("I\u2019m buying Bion\u2019s half of our fishing boat. Here\u2019s twenty towards his lease. I\u2019ll owe you ten."),Da("I\u2019ve already told him. Thirty up front.","dry"),si("I asked Hermes. Go on, tell her what he said.")],Nn("Take them, love. Your mother can pay me when she\u2019s got it.","termsOfLease")),termsOfLease:we([Da("That\u2019s very generous of my mother. She\u2019s been dead nine years.","dry"),si("Look, if I don\u2019t pay by spring, you can have my skiff."),$e("She runs her thumb down the little stack of coins.","Damaris"),Da("The little one tied up at the pier?"),si("That\u2019s the one."),Da("All right. I\u2019ll give your friend here two obols to witness it.")],{...kn("Check the wax tablet.","seal","witness"),challenge:"lease"},xg),seal:we([$e("You press your seal into the wax. Damaris pays you from her own purse.","Damaris"),Da("Here\u2019s your two. You\u2019d be amazed how often a man forgets which boat he meant.","dry")],kn("Let the evening pass.")),lost:we([$e("By the time Nikos returns with Doros as a witness, Damaris has already let the bar.","Nikos")],kn("Let the evening pass.")),sale:we([$e("Bion\u2019s put a stool by the stove. There\u2019s a second one beside it.","Bion"),ii("Is Nikos coming?"),ae("He\u2019s taking people across the bay in the skiff. Said he\u2019d come when he\u2019d earned what he used to make fishing.","down"),$e("Bion stirs the pot.","Bion"),ae("Have you eaten?")],Ua),grain:we([$e("Bion is taking names for a crew to unload the grain boats. He holds the tablet steady with his knee.","Bion"),ae("Nikos got me this. Reckons I can tell a lazy bastard when I see one."),ii("And the boat?"),ae("Still ours."),$e("He hands you the tablet.","Bion"),ae("Next time somebody asks about my hand, send them to me.","quiet")],Ua),hands:we([ae("We\u2019ve taken on a lad to do my lifting. Wages come out of my half of the catch."),ii("Did you tell Nikos?"),ae("Showed him. He tried to straighten the fingers for me."),$e("He looks towards the pier.","Bion"),ae("He was always a bit thick about what he could mend.","smile")],Ua),signed:we([$e("Bion is behind the counter, pouring with his left hand.","Bion"),ii("I thought you couldn\u2019t afford wine."),ae("I had five obols left over, didn\u2019t I?","smile"),$e("He gives you the first cup.","Bion")],Ua),baths:we([ae("Nikos took Doros along to witness the lease. Too late. Somebody else got it."),ii("What will you do?"),ae("There\u2019s another counter to let by the baths. I\u2019m taking a witness with me this time.")],Ua)};function fd(i,t){return t==="afterBion"?we([ae(dn[i.stage].bion)],Na):t==="afterNikos"?we([si(dn[i.stage].nikos)],Na):yg[t]}function dd(i,t){if(dn[i.stage]&&t==="Nikos")return"afterNikos";if(i.visited&&t==="Bion")return"afterBion";if(t==="Bion"){if(i.stage==="offer"||dn[i.stage])return i.stage;if(i.stage==="bells"||i.stage==="ready")return"waiting"}if(t==="Nikos"){if(["public","figs","lease"].includes(i.stage))return i.stage;if(!dn[i.stage])return"question"}if(t==="Damaris"&&i.stage==="lease")return"lease"}var pd="obol.port.player.v2";function md(i){let t=!0;function e(c){try{return JSON.parse(i.getItem(c))}catch{return t=!1,null}}let n=e(pd),s=n?.oracle??e("obol.port.oracle.v1"),r=cd(s),o=nd(n?.life);n||rs(o,dn[r.stage]?.fee);let a={oracle:r,life:o,look:n?.look??e("obol.port.look.v1"),recent:Array.isArray(s?.recent)?s.recent.filter(c=>typeof c=="string").slice(-34):[],get saved(){return t},save(){try{i.setItem(pd,JSON.stringify({look:a.look,life:o,oracle:{...a.oracle,recent:a.recent}})),t=!0}catch{t=!1}return t}};return a}var Wd=0,vf=1,Xd=2;var bf=1,Qc=2,ji=3,ms=0,Sn=1,Te=2,Ms=0,Lr=1,pl=2,Mf=3,Sf=4,qd=5,js=100,Yd=101,Zd=102,jd=103,Jd=104,$d=200,Kd=201,Qd=202,tp=203,Cc=204,Rc=205,ep=206,np=207,ip=208,sp=209,rp=210,op=211,ap=212,lp=213,cp=214,th=0,eh=1,nh=2,Dr=3,ih=4,sh=5,rh=6,oh=7,wf=0,hp=1,up=2,Ss=0,fp=1,dp=2,pp=3,mp=4,gp=5,xp=6,yp=7;var Tf=300,Or=301,zr=302,ah=303,lh=304,ml=306,Yi=1e3,Ys=1001,Ic=1002,Xn=1003,_p=1004;var gl=1005;var bn=1006,ch=1007;var bi=1008,Af=1008,Fi=1009,Ef=1010,Cf=1011,Ko=1012,hh=1013,er=1014,Bi=1015,nr=1016,uh=1017,fh=1018,Qo=1020,Rf=35902,If=35899,Pf=1021,Lf=1022,Mi=1023,Vo=1026,ta=1027,ea=1028,dh=1029,Df=1030,ph=1031;var mh=1033,xl=33776,yl=33777,_l=33778,vl=33779,gh=35840,xh=35841,yh=35842,_h=35843,vh=36196,bh=37492,Mh=37496,Sh=37808,wh=37809,Th=37810,Ah=37811,Eh=37812,Ch=37813,Rh=37814,Ih=37815,Ph=37816,Lh=37817,Dh=37818,Uh=37819,Nh=37820,kh=37821,Fh=36492,Bh=36494,Oh=36495,zh=36283,Vh=36284,Hh=36285,Gh=36286;var Ya=2300,Pc=2301,Ec=2302,uf=2400,ff=2401,df=2402;var vp=3200,Wh=3201;var Uf=0,bp=1,ws="",Xe="srgb",Ur="srgb-linear",Za="linear",Ce="srgb";var Pr=7680;var pf=519,Mp=512,Sp=513,wp=514,Nf=515,Tp=516,Ap=517,Ep=518,Cp=519,Lc=35044,bl=35048;var kf="300 es",Li=2e3,ja=2001;var gs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bu=Math.PI/180,Dc=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function _g(i,t){return(i%t+t)%t}function Ou(i,t,e){return(1-e)*i+e*t}function qi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var re=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=g;return}if(u!==g||c!==d||l!==f||h!==m){let x=1-a,p=c*d+l*f+h*m+u*g,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let b=Math.sqrt(v),S=Math.atan2(b,p*_);x=Math.sin(x*S)/b,a=Math.sin(a*S)/b}let y=a*_;if(c=c*x+d*y,l=l*x+f*y,h=h*x+m*y,u=u*x+g*y,x===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zu.copy(this).projectOnVector(t),this.sub(zu)}reflect(t){return this.sub(zu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zu=new z,gd=new xs,le=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],g=s[0],x=s[3],p=s[6],_=s[1],v=s[4],y=s[7],b=s[2],S=s[5],T=s[8];return r[0]=o*g+a*_+c*b,r[3]=o*x+a*v+c*S,r[6]=o*p+a*y+c*T,r[1]=l*g+h*_+u*b,r[4]=l*x+h*v+u*S,r[7]=l*p+h*y+u*T,r[2]=d*g+f*_+m*b,r[5]=d*x+f*v+m*S,r[8]=d*p+f*y+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vu.makeScale(t,e)),this}rotate(t){return this.premultiply(Vu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vu=new le;function Ff(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rp(){let i=Ja("canvas");return i.style.display="block",i}var xd={};function Ho(i){i in xd||(xd[i]=!0,console.warn(i))}function Ip(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var yd=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vg(){let i={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=zo(s.r),s.g=zo(s.g),s.b=zo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ws?Za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ho("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ho("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ur]:{primaries:t,whitePoint:n,transfer:Za,toXYZ:yd,fromXYZ:_d,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:yd,fromXYZ:_d,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var be=vg();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var So,Uc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{So===void 0&&(So=Ja("canvas")),So.width=t.width,So.height=t.height;let s=So.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=So}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ja("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ps(e[n]/255)*255):e[n]=ps(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bg=0,Go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hu(s[o].image)):r.push(Hu(s[o]))}else r=Hu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mg=0,Gu=new z,Bn=class i extends gs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ys,s=Ys,r=bn,o=bi,a=Mi,c=Fi,l=i.DEFAULT_ANISOTROPY,h=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Zs(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gu).x}get height(){return this.source.getSize(Gu).y}get depth(){return this.source.getSize(Gu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yi:t.x=t.x-Math.floor(t.x);break;case Ys:t.x=t.x<0?0:1;break;case Ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yi:t.y=t.y-Math.floor(t.y);break;case Ys:t.y=t.y<0?0:1;break;case Ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Tf;Bn.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(f+1)/2,b=(p+1)/2,S=(h+d)/4,T=(u+g)/4,E=(m+x)/4;return v>y&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=T/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=T/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends gs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Bn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Go(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$a=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kc=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ic.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ic.copy(n.boundingBox)),ic.applyMatrix4(t.matrixWorld),this.union(ic)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fa),sc.subVectors(this.max,Fa),wo.subVectors(t.a,Fa),To.subVectors(t.b,Fa),Ao.subVectors(t.c,Fa),Vs.subVectors(To,wo),Hs.subVectors(Ao,To),Er.subVectors(wo,Ao);let e=[0,-Vs.z,Vs.y,0,-Hs.z,Hs.y,0,-Er.z,Er.y,Vs.z,0,-Vs.x,Hs.z,0,-Hs.x,Er.z,0,-Er.x,-Vs.y,Vs.x,0,-Hs.y,Hs.x,0,-Er.y,Er.x,0];return!Wu(e,wo,To,Ao,sc)||(e=[1,0,0,0,1,0,0,0,1],!Wu(e,wo,To,Ao,sc))?!1:(rc.crossVectors(Vs,Hs),e=[rc.x,rc.y,rc.z],Wu(e,wo,To,Ao,sc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new z,new z,new z,new z,new z,new z,new z,new z],Ri=new z,ic=new qn,wo=new z,To=new z,Ao=new z,Vs=new z,Hs=new z,Er=new z,Fa=new z,sc=new z,rc=new z,Cr=new z;function Wu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Cr.fromArray(i,r);let a=s.x*Math.abs(Cr.x)+s.y*Math.abs(Cr.y)+s.z*Math.abs(Cr.z),c=t.dot(Cr),l=e.dot(Cr),h=n.dot(Cr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Sg=new qn,Ba=new z,Xu=new z,Di=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ba.subVectors(t,this.center);let e=Ba.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ba,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ba.copy(t.center).add(Xu)),this.expandByPoint(Ba.copy(t.center).sub(Xu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ls=new z,qu=new z,oc=new z,Gs=new z,Yu=new z,ac=new z,Zu=new z,Wo=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ls.copy(this.origin).addScaledVector(this.direction,e),ls.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qu.copy(t).add(e).multiplyScalar(.5),oc.copy(e).sub(t).normalize(),Gs.copy(this.origin).sub(qu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oc),a=Gs.dot(this.direction),c=-Gs.dot(oc),l=Gs.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qu).addScaledVector(oc,d),f}intersectSphere(t,e){ls.subVectors(t.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ls)!==null}intersectTriangle(t,e,n,s,r){Yu.subVectors(e,t),ac.subVectors(n,t),Zu.crossVectors(Yu,ac);let o=this.direction.dot(Zu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gs.subVectors(this.origin,t);let c=a*this.direction.dot(ac.crossVectors(Gs,ac));if(c<0)return null;let l=a*this.direction.dot(Yu.cross(Gs));if(l<0||c+l>o)return null;let h=-a*Gs.dot(Zu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,g,x)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Eo.setFromMatrixColumn(t,0).length(),r=1/Eo.setFromMatrixColumn(t,1).length(),o=1/Eo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-g*l,e[9]=-a*c,e[2]=g-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,g=l*u;e[0]=d+g*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,g=l*u;e[0]=d-g*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,g=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,g=a*l;e[0]=c*h,e[4]=g-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wg,t,Tg)}lookAt(t,e,n){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Ws.crossVectors(n,ri),Ws.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Ws.crossVectors(n,ri)),Ws.normalize(),lc.crossVectors(ri,Ws),s[0]=Ws.x,s[4]=lc.x,s[8]=ri.x,s[1]=Ws.y,s[5]=lc.y,s[9]=ri.y,s[2]=Ws.z,s[6]=lc.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],g=n[6],x=n[10],p=n[14],_=n[3],v=n[7],y=n[11],b=n[15],S=s[0],T=s[4],E=s[8],M=s[12],w=s[1],A=s[5],I=s[9],N=s[13],F=s[2],O=s[6],U=s[10],Q=s[14],B=s[3],rt=s[7],at=s[11],vt=s[15];return r[0]=o*S+a*w+c*F+l*B,r[4]=o*T+a*A+c*O+l*rt,r[8]=o*E+a*I+c*U+l*at,r[12]=o*M+a*N+c*Q+l*vt,r[1]=h*S+u*w+d*F+f*B,r[5]=h*T+u*A+d*O+f*rt,r[9]=h*E+u*I+d*U+f*at,r[13]=h*M+u*N+d*Q+f*vt,r[2]=m*S+g*w+x*F+p*B,r[6]=m*T+g*A+x*O+p*rt,r[10]=m*E+g*I+x*U+p*at,r[14]=m*M+g*N+x*Q+p*vt,r[3]=_*S+v*w+y*F+b*B,r[7]=_*T+v*A+y*O+b*rt,r[11]=_*E+v*I+y*U+b*at,r[15]=_*M+v*N+y*Q+b*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+g*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+x*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],g=t[13],x=t[14],p=t[15],_=u*x*l-g*d*l+g*c*f-a*x*f-u*c*p+a*d*p,v=m*d*l-h*x*l-m*c*f+o*x*f+h*c*p-o*d*p,y=h*g*l-m*u*l+m*a*f-o*g*f-h*a*p+o*u*p,b=m*u*c-h*g*c-m*a*d+o*g*d+h*a*x-o*u*x,S=e*_+n*v+s*y+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=_*T,t[1]=(g*d*r-u*x*r-g*s*f+n*x*f+u*s*p-n*d*p)*T,t[2]=(a*x*r-g*c*r+g*s*l-n*x*l-a*s*p+n*c*p)*T,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*T,t[4]=v*T,t[5]=(h*x*r-m*d*r+m*s*f-e*x*f-h*s*p+e*d*p)*T,t[6]=(m*c*r-o*x*r-m*s*l+e*x*l+o*s*p-e*c*p)*T,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*T,t[8]=y*T,t[9]=(m*u*r-h*g*r-m*n*f+e*g*f+h*n*p-e*u*p)*T,t[10]=(o*g*r-m*a*r+m*n*l-e*g*l-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*T,t[12]=b*T,t[13]=(h*g*s-m*u*s+m*n*d-e*g*d-h*n*x+e*u*x)*T,t[14]=(m*a*s-o*g*s-m*n*c+e*g*c+o*n*x-e*a*x)*T,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,g=o*h,x=o*u,p=a*u,_=c*l,v=c*h,y=c*u,b=n.x,S=n.y,T=n.z;return s[0]=(1-(g+p))*b,s[1]=(f+y)*b,s[2]=(m-v)*b,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+p))*S,s[6]=(x+_)*S,s[7]=0,s[8]=(m+v)*T,s[9]=(x-_)*T,s[10]=(1-(d+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Eo.set(s[0],s[1],s[2]).length(),o=Eo.set(s[4],s[5],s[6]).length(),a=Eo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ii.copy(this);let l=1/r,h=1/o,u=1/a;return Ii.elements[0]*=l,Ii.elements[1]*=l,Ii.elements[2]*=l,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=u,Ii.elements[9]*=u,Ii.elements[10]*=u,e.setFromRotationMatrix(Ii),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Li,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,g;if(c)m=r/(o-r),g=o*r/(o-r);else if(a===Li)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ja)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Li,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,g;if(c)m=1/(o-r),g=o/(o-r);else if(a===Li)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===ja)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Eo=new z,Ii=new pe,wg=new z(0,0,0),Tg=new z(1,1,1),Ws=new z,lc=new z,ri=new z,vd=new pe,bd=new xs,Ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bd.setFromEuler(this),this.setFromQuaternion(bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var Xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ag=0,Md=new z,Co=new xs,cs=new pe,cc=new z,Oa=new z,Eg=new z,Cg=new xs,Sd=new z(1,0,0),wd=new z(0,1,0),Td=new z(0,0,1),Ad={type:"added"},Rg={type:"removed"},Ro={type:"childadded",child:null},ju={type:"childremoved",child:null},mn=class i extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Ui,n=new xs,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new le}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Co.setFromAxisAngle(t,e),this.quaternion.multiply(Co),this}rotateOnWorldAxis(t,e){return Co.setFromAxisAngle(t,e),this.quaternion.premultiply(Co),this}rotateX(t){return this.rotateOnAxis(Sd,t)}rotateY(t){return this.rotateOnAxis(wd,t)}rotateZ(t){return this.rotateOnAxis(Td,t)}translateOnAxis(t,e){return Md.copy(t).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sd,t)}translateY(t){return this.translateOnAxis(wd,t)}translateZ(t){return this.translateOnAxis(Td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cc.copy(t):cc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Oa,cc,this.up):cs.lookAt(cc,Oa,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),Co.setFromRotationMatrix(cs),this.quaternion.premultiply(Co.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ad),Ro.child=t,this.dispatchEvent(Ro),Ro.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rg),ju.child=t,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ad),Ro.child=t,this.dispatchEvent(Ro),Ro.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,t,Eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,Cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};mn.DEFAULT_UP=new z(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=new z,hs=new z,Ju=new z,us=new z,Io=new z,Po=new z,Ed=new z,$u=new z,Ku=new z,Qu=new z,tf=new _e,ef=new _e,nf=new _e,fs=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pi.subVectors(s,e),hs.subVectors(n,e),Ju.subVectors(t,e);let o=Pi.dot(Pi),a=Pi.dot(hs),c=Pi.dot(Ju),l=hs.dot(hs),h=hs.dot(Ju),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,us)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,us.x),c.addScaledVector(o,us.y),c.addScaledVector(a,us.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return tf.setScalar(0),ef.setScalar(0),nf.setScalar(0),tf.fromBufferAttribute(t,e),ef.fromBufferAttribute(t,n),nf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(tf,r.x),o.addScaledVector(ef,r.y),o.addScaledVector(nf,r.z),o}static isFrontFacing(t,e,n,s){return Pi.subVectors(n,e),hs.subVectors(t,e),Pi.cross(hs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Pi.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Io.subVectors(s,n),Po.subVectors(r,n),$u.subVectors(t,n);let c=Io.dot($u),l=Po.dot($u);if(c<=0&&l<=0)return e.copy(n);Ku.subVectors(t,s);let h=Io.dot(Ku),u=Po.dot(Ku);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Io,o);Qu.subVectors(t,r);let f=Io.dot(Qu),m=Po.dot(Qu);if(m>=0&&f<=m)return e.copy(r);let g=f*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Po,a);let x=h*m-f*u;if(x<=0&&u-h>=0&&f-m>=0)return Ed.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Ed,a);let p=1/(x+g+d);return o=g*p,a=d*p,e.copy(n).addScaledVector(Io,o).addScaledVector(Po,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xs={h:0,s:0,l:0},hc={h:0,s:0,l:0};function sf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=_g(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sf(o,r,t+1/3),this.g=sf(o,r,t),this.b=sf(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=Pp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=zo(t.r),this.g=zo(t.g),this.b=zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return be.workingToColorSpace(Rn.copy(this),t),Math.round(ye(Rn.r*255,0,255))*65536+Math.round(ye(Rn.g*255,0,255))*256+Math.round(ye(Rn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=Xe){be.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xs),this.setHSL(Xs.h+t,Xs.s+e,Xs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xs),t.getHSL(hc);let n=Ou(Xs.h,hc.h,e),s=Ou(Xs.s,hc.s,e),r=Ou(Xs.l,hc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new zt;zt.NAMES=Pp;var Ig=0,Ni=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Lr,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Rc,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(n.blending=this.blending),this.side!==ms&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cc&&(n.blendSrc=this.blendSrc),this.blendDst!==Rc&&(n.blendDst=this.blendDst),this.blendEquation!==js&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Re=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nn=new z,uc=new re,Pg=0,qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lc,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uc.fromBufferAttribute(this,e),uc.applyMatrix3(t),this.setXY(e,uc.x,uc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lc&&(t.usage=this.usage),t}};var Ka=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qa=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lg=0,_i=new pe,rf=new mn,Lo=new z,oi=new qn,za=new qn,pn=new z,ve=class i extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ff(t)?Qa:Ka)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,n){return _i.makeTranslation(t,e,n),this.applyMatrix4(_i),this}scale(t,e,n){return _i.makeScale(t,e,n),this.applyMatrix4(_i),this}lookAt(t){return rf.lookAt(t),rf.updateMatrix(),this.applyMatrix4(rf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lo).negate(),this.translate(Lo.x,Lo.y,Lo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];za.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(oi.min,za.min),oi.expandByPoint(pn),pn.addVectors(oi.max,za.max),oi.expandByPoint(pn)):(oi.expandByPoint(za.min),oi.expandByPoint(za.max))}oi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)pn.fromBufferAttribute(a,l),c&&(Lo.fromBufferAttribute(t,l),pn.add(Lo)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new z,c[E]=new z;let l=new z,h=new z,u=new z,d=new re,f=new re,m=new re,g=new z,x=new z;function p(E,M,w){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,w),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let A=1/(f.x*m.y-m.x*f.y);isFinite(A)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(A),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(A),a[E].add(g),a[M].add(g),a[w].add(g),c[E].add(x),c[M].add(x),c[w].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,M=_.length;E<M;++E){let w=_[E],A=w.start,I=w.count;for(let N=A,F=A+I;N<F;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new z,y=new z,b=new z,S=new z;function T(E){b.fromBufferAttribute(s,E),S.copy(b);let M=a[E];v.copy(M),v.sub(b.multiplyScalar(b.dot(M))).normalize(),y.crossVectors(S,M);let A=y.dot(c[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,A)}for(let E=0,M=_.length;E<M;++E){let w=_[E],A=w.start,I=w.count;for(let N=A,F=A+I;N<F;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),g=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cd=new pe,Rr=new Wo,fc=new Di,Rd=new z,dc=new z,pc=new z,mc=new z,of=new z,gc=new z,Id=new z,xc=new z,me=class extends mn{constructor(t=new ve,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){gc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(of.fromBufferAttribute(u,t),o?gc.addScaledVector(of,h):gc.addScaledVector(of.sub(e),h))}e.add(gc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(r),Rr.copy(t.ray).recast(t.near),!(fc.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(fc,Rd)===null||Rr.origin.distanceToSquared(Rd)>(t.far-t.near)**2))&&(Cd.copy(r).invert(),Rr.copy(t.ray).applyMatrix4(Cd),!(n.boundingBox!==null&&Rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=o[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let y=_,b=v;y<b;y+=3){let S=a.getX(y),T=a.getX(y+1),E=a.getX(y+2);s=yc(this,p,t,n,l,h,u,S,T,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let _=a.getX(x),v=a.getX(x+1),y=a.getX(x+2);s=yc(this,o,t,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=o[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let y=_,b=v;y<b;y+=3){let S=y,T=y+1,E=y+2;s=yc(this,p,t,n,l,h,u,S,T,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let _=x,v=x+1,y=x+2;s=yc(this,o,t,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Dg(i,t,e,n,s,r,o,a){let c;if(t.side===Sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ms,a),c===null)return null;xc.copy(a),xc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(xc);return l<e.near||l>e.far?null:{distance:l,point:xc.clone(),object:i}}function yc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,dc),i.getVertexPosition(c,pc),i.getVertexPosition(l,mc);let h=Dg(i,t,e,n,dc,pc,mc,Id);if(h){let u=new z;fs.getBarycoord(Id,dc,pc,mc,u),s&&(h.uv=fs.getInterpolatedAttribute(s,a,c,l,u,new re)),r&&(h.uv1=fs.getInterpolatedAttribute(r,a,c,l,u,new re)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new z,materialIndex:0};fs.getNormal(dc,pc,mc,d.normal),h.face=d,h.barycoord=u}return h}var Js=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function m(g,x,p,_,v,y,b,S,T,E,M){let w=y/T,A=b/E,I=y/2,N=b/2,F=S/2,O=T+1,U=E+1,Q=0,B=0,rt=new z;for(let at=0;at<U;at++){let vt=at*A-N;for(let St=0;St<O;St++){let Ut=St*w-I;rt[g]=Ut*_,rt[x]=vt*v,rt[p]=F,l.push(rt.x,rt.y,rt.z),rt[g]=0,rt[x]=0,rt[p]=S>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(St/T),u.push(1-at/E),Q+=1}}for(let at=0;at<E;at++)for(let vt=0;vt<T;vt++){let St=d+vt+O*at,Ut=d+vt+O*(at+1),Z=d+(vt+1)+O*(at+1),$=d+(vt+1)+O*at;c.push(St,Ut,$),c.push(Ut,Z,$),B+=6}a.addGroup(f,B,M),f+=B,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=Vr(i[e]);for(let s in n)t[s]=n[s]}return t}function Ug(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var Xh={clone:Vr,merge:In},Ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ng,this.fragmentShader=kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=Ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},tl=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qs=new z,Pd=new re,Ld=new re,an=class extends tl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dc*2*Math.atan(Math.tan(Bu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qs.x,qs.y).multiplyScalar(-t/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qs.x,qs.y).multiplyScalar(-t/qs.z)}getViewSize(t,e){return this.getViewBounds(t,Pd,Ld),e.subVectors(Ld,Pd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Do=-90,Uo=1,Fc=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Do,Uo,t,e);s.layers=this.layers,this.add(s);let r=new an(Do,Uo,t,e);r.layers=this.layers,this.add(r);let o=new an(Do,Uo,t,e);o.layers=this.layers,this.add(o);let a=new an(Do,Uo,t,e);a.layers=this.layers,this.add(a);let c=new an(Do,Uo,t,e);c.layers=this.layers,this.add(c);let l=new an(Do,Uo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},el=class extends Bn{constructor(t=[],e=Or,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bc=class extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new el(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Js(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Ms});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===bi&&(e.minFilter=bn),new Fc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ds=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fg={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ds;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var nl=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lc,this.updateRanges=[],this.version=0,this.uuid=Zs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new z,il=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yo=class extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},No,Va=new z,ko=new z,Fo=new z,Bo=new re,Ha=new re,Lp=new pe,_c=new z,Ga=new z,vc=new z,Dd=new re,af=new re,Ud=new re,sl=class extends mn{constructor(t=new Yo){if(super(),this.isSprite=!0,this.type="Sprite",No===void 0){No=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oc(e,5);No.setIndex([0,1,2,0,2,3]),No.setAttribute("position",new il(n,3,0,!1)),No.setAttribute("uv",new il(n,2,3,!1))}this.geometry=No,this.material=t,this.center=new re(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ko.setFromMatrixScale(this.matrixWorld),Lp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ko.multiplyScalar(-Fo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;bc(_c.set(-.5,-.5,0),Fo,o,ko,s,r),bc(Ga.set(.5,-.5,0),Fo,o,ko,s,r),bc(vc.set(.5,.5,0),Fo,o,ko,s,r),Dd.set(0,0),af.set(1,0),Ud.set(1,1);let a=t.ray.intersectTriangle(_c,Ga,vc,!1,Va);if(a===null&&(bc(Ga.set(-.5,.5,0),Fo,o,ko,s,r),af.set(0,1),a=t.ray.intersectTriangle(_c,vc,Ga,!1,Va),a===null))return;let c=t.ray.origin.distanceTo(Va);c<t.near||c>t.far||e.push({distance:c,point:Va.clone(),uv:fs.getInterpolation(Va,_c,Ga,vc,Dd,af,Ud,new re),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function bc(i,t,e,n,s,r){Bo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ha.x=r*Bo.x-s*Bo.y,Ha.y=s*Bo.x+r*Bo.y):Ha.copy(Bo),i.copy(t),i.x+=Ha.x,i.y+=Ha.y,i.applyMatrix4(Lp)}var Zi=class extends Bn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Xn,h=Xn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rl=class extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Oo=new pe,Nd=new pe,Mc=[],kd=new qn,Bg=new pe,Wa=new me,Xa=new Di,ol=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oo),kd.copy(t.boundingBox).applyMatrix4(Oo),this.boundingBox.union(kd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oo),Xa.copy(t.boundingSphere).applyMatrix4(Oo),this.boundingSphere.union(Xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(n),t.ray.intersectsSphere(Xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Oo),Nd.multiplyMatrices(n,Oo),Wa.matrixWorld=Nd,Wa.raycast(t,Mc);for(let o=0,a=Mc.length;o<a;o++){let c=Mc[o];c.instanceId=r,c.object=this,e.push(c)}Mc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zi(new Float32Array(s*this.count),s,this.count,ea,Bi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lf=new z,Og=new z,zg=new le,Wn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=lf.subVectors(n,e).cross(Og.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(lf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zg.getNormalMatrix(t),s=this.coplanarPoint(lf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ir=new Di,Vg=new re(.5,.5),Sc=new z,Zo=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Li,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],g=r[9],x=r[10],p=r[11],_=r[12],v=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,f-h,p-m,b-_).normalize(),s[1].setComponents(l+o,f+h,p+m,b+_).normalize(),s[2].setComponents(l+a,f+u,p+g,b+v).normalize(),s[3].setComponents(l-a,f-u,p-g,b-v).normalize(),n)s[4].setComponents(c,d,x,y).normalize(),s[5].setComponents(l-c,f-d,p-x,b-y).normalize();else if(s[4].setComponents(l-c,f-d,p-x,b-y).normalize(),e===Li)s[5].setComponents(l+c,f+d,p+x,b+y).normalize();else if(e===ja)s[5].setComponents(c,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(t){Ir.center.set(0,0,0);let e=Vg.distanceTo(t.center);return Ir.radius=.7071067811865476+e,Ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sc.x=s.normal.x>0?t.max.x:t.min.x,Sc.y=s.normal.y>0?t.max.y:t.min.y,Sc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Nr=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fd=new pe,mf=new Wo,wc=new Di,Tc=new z,$s=class extends mn{constructor(t=new ve,e=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,t.ray.intersectsSphere(wc)===!1)return;Fd.copy(s).invert(),mf.copy(t.ray).applyMatrix4(Fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,g=f;m<g;m++){let x=l.getX(m);Tc.fromBufferAttribute(u,x),Bd(Tc,x,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,g=f;m<g;m++)Tc.fromBufferAttribute(u,m),Bd(Tc,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bd(i,t,e,n,s,r,o){let a=mf.distanceSqToPoint(i);if(a<e){let c=new z;mf.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Mn=class extends Bn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},al=class extends Bn{constructor(t,e,n=er,s,r,o,a=Xn,c=Xn,l,h=Vo,u=1){if(h!==Vo&&h!==ta)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ll=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var kr=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new z,h=new re;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cl=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,g=[],x=n/2,p=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function _(){let y=new z,b=new z,S=0,T=(e-t)/n;for(let E=0;E<=r;E++){let M=[],w=E/r,A=w*(e-t)+t;for(let I=0;I<=s;I++){let N=I/s,F=N*c+a,O=Math.sin(F),U=Math.cos(F);b.x=A*O,b.y=-w*n+x,b.z=A*U,u.push(b.x,b.y,b.z),y.set(O,T,U).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-w),M.push(m++)}g.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){let w=g[M][E],A=g[M+1][E],I=g[M+1][E+1],N=g[M][E+1];(t>0||M!==0)&&(h.push(w,A,N),S+=3),(e>0||M!==r-1)&&(h.push(A,I,N),S+=3)}l.addGroup(p,S,0),p+=S}function v(y){let b=m,S=new re,T=new z,E=0,M=y===!0?t:e,w=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,x*w,0),d.push(0,w,0),f.push(.5,.5),m++;let A=m;for(let I=0;I<=s;I++){let F=I/s*c+a,O=Math.cos(F),U=Math.sin(F);T.x=M*U,T.y=x*w,T.z=M*O,u.push(T.x,T.y,T.z),d.push(0,w,0),S.x=O*.5+.5,S.y=U*.5*w+.5,f.push(S.x,S.y),m++}for(let I=0;I<s;I++){let N=b+I,F=A+I;y===!0?h.push(F,F+1,N):h.push(F+1,F,N),E+=3}l.addGroup(p,E,y===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zc=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new z,y=new z,b=new z;for(let S=0;S<e.length;S+=3)f(e[S+0],v),f(e[S+1],y),f(e[S+2],b),c(v,y,b,_)}function c(_,v,y,b){let S=b+1,T=[];for(let E=0;E<=S;E++){T[E]=[];let M=_.clone().lerp(y,E/S),w=v.clone().lerp(y,E/S),A=S-E;for(let I=0;I<=A;I++)I===0&&E===S?T[E][I]=M:T[E][I]=M.clone().lerp(w,I/A)}for(let E=0;E<S;E++)for(let M=0;M<2*(S-E)-1;M++){let w=Math.floor(M/2);M%2===0?(d(T[E][w+1]),d(T[E+1][w]),d(T[E][w])):(d(T[E][w+1]),d(T[E+1][w+1]),d(T[E+1][w]))}}function l(_){let v=new z;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new z;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=x(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(y,1-b)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],b=o[_+4],S=Math.max(v,y,b),T=Math.min(v,y,b);S>.9&&T<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let _=new z,v=new z,y=new z,b=new z,S=new re,T=new re,E=new re;for(let M=0,w=0;M<r.length;M+=9,w+=6){_.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),S.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),b.copy(_).add(v).add(y).divideScalar(3);let A=x(b);g(S,w+0,_,A),g(T,w+2,v,A),g(E,w+4,y,A)}}function g(_,v,y,b){b<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=b/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ks=class i extends zc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var sn=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let _=p*d-o;for(let v=0;v<l;v++){let y=v*u-r;m.push(y,-_,0),g.push(0,0,1),x.push(v/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),b=_+1+l*(p+1),S=_+1+l*p;f.push(v,y,S),f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_s=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new z,m=new re;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){let p=r+x/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<s;g++){let x=g*(n+1);for(let p=0;p<n;p++){let _=p+x,v=_,y=_+n+1,b=_+n+2,S=_+1;a.push(v,y,S),a.push(y,b,S)}}this.setIndex(a),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Fr=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,d=new z,f=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let _=[],v=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let S=b/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),x.push(S+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let v=h[p][_+1],y=h[p][_],b=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&f.push(v,y,S),(p!==n-1||c<Math.PI)&&f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hl=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new z,u=new z,d=new z;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let g=m/s*r,x=f/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let g=(s+1)*f+m-1,x=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,_=(s+1)*f+m;o.push(g,x,_),o.push(x,p,_)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ul=class extends Ni{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Yn=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uf,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var jo=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vc=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ac(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Hg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Br=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hc=class extends Br{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uf,endingEnd:uf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ff:r=t,a=2*e-n;break;case df:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ff:o=t,c=2*n-e;break;case df:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),g=m*m,x=g*m,p=-d*x+2*d*g-d*m,_=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*m+1,v=(-1-f)*x+(1.5+f)*g+.5*m,y=f*x-f*g;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+_*o[l+b]+v*o[c+b]+y*o[u+b];return r}},Gc=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Wc=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ac(e,this.TimeBufferType),this.values=Ac(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ac(t.times,Array),values:Ac(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ya:e=this.InterpolantFactoryMethodDiscrete;break;case Pc:e=this.InterpolantFactoryMethodLinear;break;case Ec:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Pc;case this.InterpolantFactoryMethodSmooth:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Hg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ec,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[d+m]||g!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Pc;var Qs=class extends ai{constructor(t,e,n){super(t,e,n)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Ya;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};Xc.prototype.ValueTypeName="color";var qc=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};qc.prototype.ValueTypeName="number";var Yc=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)xs.slerpFlat(r,0,o,l-a,o,l,c);return r}},fl=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}};fl.prototype.ValueTypeName="quaternion";fl.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends ai{constructor(t,e,n){super(t,e,n)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Ya;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};Zc.prototype.ValueTypeName="vector";var jc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Dp=new jc,Jc=class{constructor(t){this.manager=t!==void 0?t:Dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jo=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},vs=class extends Jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cf=new pe,Od=new z,zd=new z,$c=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Fi,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zo,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Od.setFromMatrixPosition(t.matrixWorld),e.position.copy(Od),zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zd),e.updateMatrixWorld(),cf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Vd=new pe,qa=new z,hf=new z,gf=class extends $c{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qa.setFromMatrixPosition(t.matrixWorld),n.position.copy(qa),hf.copy(n.position),hf.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hf),n.updateMatrixWorld(),s.makeTranslation(-qa.x,-qa.y,-qa.z),Vd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vd,n.coordinateSystem,n.reversedDepth)}},$o=class extends Jo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},bs=class extends tl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xf=class extends $c{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ki=class extends Jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new xf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Kc=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Of="\\[\\]\\.:\\/",Gg=new RegExp("["+Of+"]","g"),zf="[^"+Of+"]",Wg="[^"+Of.replace("\\.","")+"]",Xg=/((?:WC+[\/:])*)/.source.replace("WC",zf),qg=/(WCOD+)?/.source.replace("WCOD",Wg),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zf),Zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zf),jg=new RegExp("^"+Xg+qg+Yg+Zg+"$"),Jg=["material","materials","bones","map"],yf=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gg,"")}static parseTrackName(t){let e=jg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=yf;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qb=new Float32Array(1);var Hd=new pe,dl=class{constructor(t,e,n=0,s=1/0){this.ray=new Wo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hd),this}intersectObject(t,e=!0,n=[]){return _f(t,this,n,e),n.sort(Gd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_f(t[s],this,n,e);return n.sort(Gd),n}};function Gd(i,t){return i.distance-t.distance}function _f(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)_f(r[o],t,e,!0)}}function Vf(i,t,e,n){let s=$g(n);switch(e){case Pf:return i*t;case ea:return i*t/s.components*s.byteLength;case dh:return i*t/s.components*s.byteLength;case Df:return i*t*2/s.components*s.byteLength;case ph:return i*t*2/s.components*s.byteLength;case Lf:return i*t*3/s.components*s.byteLength;case Mi:return i*t*4/s.components*s.byteLength;case mh:return i*t*4/s.components*s.byteLength;case xl:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _l:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xh:case _h:return Math.max(i,16)*Math.max(t,8)/4;case gh:case yh:return Math.max(i,8)*Math.max(t,8)/2;case vh:case bh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Th:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ih:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fh:case Bh:case Oh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zh:case Vh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hh:case Gh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $g(i){switch(i){case Fi:case Ef:return{byteLength:1,components:1};case Ko:case Cf:case nr:return{byteLength:2,components:1};case uh:case fh:return{byteLength:2,components:4};case er:case hh:case Bi:return{byteLength:4,components:1};case Rf:case If:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function im(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qg(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let g=u[f];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var t2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e2=`#ifdef USE_ALPHAHASH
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
#endif`,n2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o2=`#ifdef USE_AOMAP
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
#endif`,a2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l2=`#ifdef USE_BATCHING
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
#endif`,c2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d2=`#ifdef USE_IRIDESCENCE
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
#endif`,p2=`#ifdef USE_BUMPMAP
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
#endif`,m2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,M2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,S2=`#define PI 3.141592653589793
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
} // validated`,w2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,T2=`vec3 transformedNormal = objectNormal;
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
#endif`,A2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I2="gl_FragColor = linearToOutputTexel( gl_FragColor );",P2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L2=`#ifdef USE_ENVMAP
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
#endif`,D2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,U2=`#ifdef USE_ENVMAP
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
#endif`,N2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k2=`#ifdef USE_ENVMAP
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
#endif`,F2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V2=`#ifdef USE_GRADIENTMAP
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
}`,H2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X2=`uniform bool receiveShadow;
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
#endif`,q2=`#ifdef USE_ENVMAP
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
#endif`,Y2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$2=`PhysicalMaterial material;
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
#endif`,K2=`struct PhysicalMaterial {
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
}`,Q2=`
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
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
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,Sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bx=`float getShadowMask() {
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ty=`uniform sampler2D t2D;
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`#ifdef ENVMAP_TYPE_CUBE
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`#include <common>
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
}`,oy=`#if DEPTH_PACKING == 3200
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
}`,ay=`#define DISTANCE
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
}`,ly=`#define DISTANCE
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`uniform float scale;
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#define LAMBERT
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
}`,gy=`#define LAMBERT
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
}`,xy=`#define MATCAP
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
}`,yy=`#define MATCAP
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
}`,_y=`#define NORMAL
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
}`,vy=`#define NORMAL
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
}`,by=`#define PHONG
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
}`,My=`#define PHONG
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
}`,Sy=`#define STANDARD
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
}`,wy=`#define STANDARD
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
}`,Ty=`#define TOON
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
}`,Ay=`#define TOON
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
}`,Ey=`uniform float size;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Iy=`uniform vec3 color;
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
}`,Py=`uniform float rotation;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:t2,alphahash_pars_fragment:e2,alphamap_fragment:n2,alphamap_pars_fragment:i2,alphatest_fragment:s2,alphatest_pars_fragment:r2,aomap_fragment:o2,aomap_pars_fragment:a2,batching_pars_vertex:l2,batching_vertex:c2,begin_vertex:h2,beginnormal_vertex:u2,bsdfs:f2,iridescence_fragment:d2,bumpmap_pars_fragment:p2,clipping_planes_fragment:m2,clipping_planes_pars_fragment:g2,clipping_planes_pars_vertex:x2,clipping_planes_vertex:y2,color_fragment:_2,color_pars_fragment:v2,color_pars_vertex:b2,color_vertex:M2,common:S2,cube_uv_reflection_fragment:w2,defaultnormal_vertex:T2,displacementmap_pars_vertex:A2,displacementmap_vertex:E2,emissivemap_fragment:C2,emissivemap_pars_fragment:R2,colorspace_fragment:I2,colorspace_pars_fragment:P2,envmap_fragment:L2,envmap_common_pars_fragment:D2,envmap_pars_fragment:U2,envmap_pars_vertex:N2,envmap_physical_pars_fragment:q2,envmap_vertex:k2,fog_vertex:F2,fog_pars_vertex:B2,fog_fragment:O2,fog_pars_fragment:z2,gradientmap_pars_fragment:V2,lightmap_pars_fragment:H2,lights_lambert_fragment:G2,lights_lambert_pars_fragment:W2,lights_pars_begin:X2,lights_toon_fragment:Y2,lights_toon_pars_fragment:Z2,lights_phong_fragment:j2,lights_phong_pars_fragment:J2,lights_physical_fragment:$2,lights_physical_pars_fragment:K2,lights_fragment_begin:Q2,lights_fragment_maps:tx,lights_fragment_end:ex,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:rx,map_fragment:ox,map_pars_fragment:ax,map_particle_fragment:lx,map_particle_pars_fragment:cx,metalnessmap_fragment:hx,metalnessmap_pars_fragment:ux,morphinstance_vertex:fx,morphcolor_vertex:dx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:xx,normal_fragment_maps:yx,normal_pars_fragment:_x,normal_pars_vertex:vx,normal_vertex:bx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:Sx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Tx,iridescence_pars_fragment:Ax,opaque_fragment:Ex,packing:Cx,premultiplied_alpha_fragment:Rx,project_vertex:Ix,dithering_fragment:Px,dithering_pars_fragment:Lx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Ux,shadowmap_pars_fragment:Nx,shadowmap_pars_vertex:kx,shadowmap_vertex:Fx,shadowmask_pars_fragment:Bx,skinbase_vertex:Ox,skinning_pars_vertex:zx,skinning_vertex:Vx,skinnormal_vertex:Hx,specularmap_fragment:Gx,specularmap_pars_fragment:Wx,tonemapping_fragment:Xx,tonemapping_pars_fragment:qx,transmission_fragment:Yx,transmission_pars_fragment:Zx,uv_pars_fragment:jx,uv_pars_vertex:Jx,uv_vertex:$x,worldpos_vertex:Kx,background_vert:Qx,background_frag:ty,backgroundCube_vert:ey,backgroundCube_frag:ny,cube_vert:iy,cube_frag:sy,depth_vert:ry,depth_frag:oy,distanceRGBA_vert:ay,distanceRGBA_frag:ly,equirect_vert:cy,equirect_frag:hy,linedashed_vert:uy,linedashed_frag:fy,meshbasic_vert:dy,meshbasic_frag:py,meshlambert_vert:my,meshlambert_frag:gy,meshmatcap_vert:xy,meshmatcap_frag:yy,meshnormal_vert:_y,meshnormal_frag:vy,meshphong_vert:by,meshphong_frag:My,meshphysical_vert:Sy,meshphysical_frag:wy,meshtoon_vert:Ty,meshtoon_frag:Ay,points_vert:Ey,points_frag:Cy,shadow_vert:Ry,shadow_frag:Iy,sprite_vert:Py,sprite_frag:Ly},Pt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ji={basic:{uniforms:In([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:In([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:In([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:In([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:In([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:In([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:In([Pt.points,Pt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:In([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:In([Pt.common,Pt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:In([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:In([Pt.sprite,Pt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:In([Pt.common,Pt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:In([Pt.lights,Pt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ji.physical={uniforms:In([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var qh={r:0,b:0,g:0},Hr=new Ui,Dy=new pe;function Uy(i,t,e,n,s,r,o){let a=new zt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,b=m(v);b===null?p(a,c):b&&b.isColor&&(p(b,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let b=m(y);b&&(b.isCubeTexture||b.mapping===ml)?(h===void 0&&(h=new me(new Js(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Vr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hr.copy(y.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(Hr)),h.material.toneMapped=be.getTransfer(b.colorSpace)!==Ce,(u!==b||d!==b.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new me(new sn(2,2),new gn({name:"BackgroundMaterial",uniforms:Vr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=be.getTransfer(b.colorSpace)!==Ce,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(qh,Bf(i)),n.buffers.color.setClear(qh.r,qh.g,qh.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:g,addToRenderList:x,dispose:_}}function Ny(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,A,I,N,F){let O=!1,U=u(N,I,A);r!==U&&(r=U,l(r.object)),O=f(w,N,I,F),O&&m(w,N,I,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(w,A,I,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,A,I){let N=I.wireframe===!0,F=n[w.id];F===void 0&&(F={},n[w.id]=F);let O=F[A.id];O===void 0&&(O={},F[A.id]=O);let U=O[N];return U===void 0&&(U=d(c()),O[N]=U),U}function d(w){let A=[],I=[],N=[];for(let F=0;F<e;F++)A[F]=0,I[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:N,object:w,attributes:{},index:null}}function f(w,A,I,N){let F=r.attributes,O=A.attributes,U=0,Q=I.getAttributes();for(let B in Q)if(Q[B].location>=0){let at=F[B],vt=O[B];if(vt===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(vt=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(vt=w.instanceColor)),at===void 0||at.attribute!==vt||vt&&at.data!==vt.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function m(w,A,I,N){let F={},O=A.attributes,U=0,Q=I.getAttributes();for(let B in Q)if(Q[B].location>=0){let at=O[B];at===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(at=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(at=w.instanceColor));let vt={};vt.attribute=at,at&&at.data&&(vt.data=at.data),F[B]=vt,U++}r.attributes=F,r.attributesNum=U,r.index=N}function g(){let w=r.newAttributes;for(let A=0,I=w.length;A<I;A++)w[A]=0}function x(w){p(w,0)}function p(w,A){let I=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;I[w]=1,N[w]===0&&(i.enableVertexAttribArray(w),N[w]=1),F[w]!==A&&(i.vertexAttribDivisor(w,A),F[w]=A)}function _(){let w=r.newAttributes,A=r.enabledAttributes;for(let I=0,N=A.length;I<N;I++)A[I]!==w[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function v(w,A,I,N,F,O,U){U===!0?i.vertexAttribIPointer(w,A,I,F,O):i.vertexAttribPointer(w,A,I,N,F,O)}function y(w,A,I,N){g();let F=N.attributes,O=I.getAttributes(),U=A.defaultAttributeValues;for(let Q in O){let B=O[Q];if(B.location>=0){let rt=F[Q];if(rt===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor)),rt!==void 0){let at=rt.normalized,vt=rt.itemSize,St=t.get(rt);if(St===void 0)continue;let Ut=St.buffer,Z=St.type,$=St.bytesPerElement,k=Z===i.INT||Z===i.UNSIGNED_INT||rt.gpuType===hh;if(rt.isInterleavedBufferAttribute){let X=rt.data,ft=X.stride,_t=rt.offset;if(X.isInstancedInterleavedBuffer){for(let ht=0;ht<B.locationSize;ht++)p(B.location+ht,X.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ht=0;ht<B.locationSize;ht++)x(B.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let ht=0;ht<B.locationSize;ht++)v(B.location+ht,vt/B.locationSize,Z,at,ft*$,(_t+vt/B.locationSize*ht)*$,k)}else{if(rt.isInstancedBufferAttribute){for(let X=0;X<B.locationSize;X++)p(B.location+X,rt.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let X=0;X<B.locationSize;X++)x(B.location+X);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let X=0;X<B.locationSize;X++)v(B.location+X,vt/B.locationSize,Z,at,vt*$,vt/B.locationSize*X*$,k)}}else if(U!==void 0){let at=U[Q];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(B.location,at);break;case 3:i.vertexAttrib3fv(B.location,at);break;case 4:i.vertexAttrib4fv(B.location,at);break;default:i.vertexAttrib1fv(B.location,at)}}}}_()}function b(){E();for(let w in n){let A=n[w];for(let I in A){let N=A[I];for(let F in N)h(N[F].object),delete N[F];delete A[I]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let A=n[w.id];for(let I in A){let N=A[I];for(let F in N)h(N[F].object),delete N[F];delete A[I]}delete n[w.id]}function T(w){for(let A in n){let I=n[A];if(I[w.id]===void 0)continue;let N=I[w.id];for(let F in N)h(N[F].object),delete N[F];delete I[w.id]}}function E(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function ky(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*d[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Fy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Mi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Fi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Bi&&!E)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:b,maxSamples:S}}function By(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Wn,a=new le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):l();else{let _=r?0:n,v=_*4,y=p.clippingState||null;c.value=y,y=h(m,d,v,f);for(let b=0;b!==v;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let p=f+g*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let v=0,y=f;v!==g;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(x,y),x[y+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function Oy(i){let t=new WeakMap;function e(o,a){return a===ah?o.mapping=Or:a===lh&&(o.mapping=zr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ah||a===lh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Bc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ia=4,Up=[.125,.215,.35,.446,.526,.582],Xr=20,Hf=new bs,Np=new zt,Gf=null,Wf=0,Xf=0,qf=!1,Wr=(1+Math.sqrt(5))/2,na=1/Wr,kp=[new z(-Wr,na,0),new z(Wr,na,0),new z(-na,0,Wr),new z(na,0,Wr),new z(0,Wr,-na),new z(0,Wr,na),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],zy=new z,jh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=zy}=r;Gf=this._renderer.getRenderTarget(),Wf=this._renderer.getActiveCubeFace(),Xf=this._renderer.getActiveMipmapLevel(),qf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gf,Wf,Xf),this._renderer.xr.enabled=qf,t.scissorTest=!1,Yh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Or||t.mapping===zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gf=this._renderer.getRenderTarget(),Wf=this._renderer.getActiveCubeFace(),Xf=this._renderer.getActiveMipmapLevel(),qf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:nr,format:Mi,colorSpace:Ur,depthBuffer:!1},s=Fp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vy(r)),this._blurMaterial=Hy(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,Hf)}_sceneToCubeUV(t,e,n,s,r){let c=new an(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Np),u.toneMapping=Ss,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new Re({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),x=new me(new Js,g),p=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,p=!0):(g.color.copy(Np),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let b=this._cubeSize;Yh(s,y*b,v>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(x,c),u.render(t,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Or||t.mapping===zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Op()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Yh(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Hf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kp[(s-r-1)%kp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new me(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Xr-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):Xr;x>Xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Xr}`);let p=[],_=0;for(let T=0;T<Xr;++T){let E=T/g,M=Math.exp(-E*E/2);p.push(M),T===0?_+=M:T<x&&(_+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let y=this._sizeLods[s],b=3*y*(s>v-ia?s-v+ia:0),S=4*(this._cubeSize-y);Yh(e,b,S,3*y,2*y),c.setRenderTarget(e),c.render(u,Hf)}};function Vy(i){let t=[],e=[],n=[],s=i,r=i-ia+1+Up.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ia?c=Up[o-i+ia-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,g=3,x=2,p=1,_=new Float32Array(g*m*f),v=new Float32Array(x*m*f),y=new Float32Array(p*m*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,E=S>2?0:-1,M=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];_.set(M,g*m*S),v.set(d,x*m*S);let w=[S,S,S,S,S,S];y.set(w,p*m*S)}let b=new ve;b.setAttribute("position",new qe(_,g)),b.setAttribute("uv",new qe(v,x)),b.setAttribute("faceIndex",new qe(y,p)),t.push(b),s>ia&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fp(i,t,e){let n=new vi(i,t,e);return n.texture.mapping=ml,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yh(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hy(i,t,e){let n=new Float32Array(Xr),s=new z(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:n0(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function Bp(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:n0(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function Op(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:n0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function n0(){return`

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
	`}function Gy(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ah||c===lh,h=c===Or||c===zr;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new jh(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new jh(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Wy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ho("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xy(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,g=0;if(f!==null){let _=f.array;g=f.version;for(let v=0,y=_.length;v<y;v+=3){let b=_[v+0],S=_[v+1],T=_[v+2];d.push(b,S,S,T,T,b)}}else if(m!==void 0){let _=m.array;g=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let b=v+0,S=v+1,T=v+2;d.push(b,S,S,T,T,b)}}else return;let x=new(Ff(d)?Qa:Ka)(d,1);x.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function qy(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=f[p];e.update(x,n,1)}function u(d,f,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*g[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Yy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zy(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),g===!0&&(v=3);let y=a.attributes.position.count*v,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*b*4*u),T=new $a(S,y,b,u);T.type=Bi,T.needsUpdate=!0;let E=v*4;for(let w=0;w<u;w++){let A=x[w],I=p[w],N=_[w],F=y*b*4*w;for(let O=0;O<A.count;O++){let U=O*E;f===!0&&(s.fromBufferAttribute(A,O),S[F+U+0]=s.x,S[F+U+1]=s.y,S[F+U+2]=s.z,S[F+U+3]=0),m===!0&&(s.fromBufferAttribute(I,O),S[F+U+4]=s.x,S[F+U+5]=s.y,S[F+U+6]=s.z,S[F+U+7]=0),g===!0&&(s.fromBufferAttribute(N,O),S[F+U+8]=s.x,S[F+U+9]=s.y,S[F+U+10]=s.z,S[F+U+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new re(y,b)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function jy(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var sm=new Bn,zp=new al(1,1),rm=new $a,om=new kc,am=new el,Vp=[],Hp=[],Gp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function oa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jh(i,t){let e=Hp[t];e===void 0&&(e=new Int32Array(t),Hp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function t_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Xp.set(n),i.uniformMatrix2fv(this.addr,!1,Xp),cn(e,n)}}function e_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Wp.set(n),i.uniformMatrix3fv(this.addr,!1,Wp),cn(e,n)}}function n_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Gp.set(n),i.uniformMatrix4fv(this.addr,!1,Gp),cn(e,n)}}function i_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function a_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zp.compareFunction=Nf,r=zp):r=sm,e.setTexture2D(t||r,s)}function f_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||om,s)}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||am,s)}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rm,s)}function m_(i){switch(i){case 5126:return Jy;case 35664:return $y;case 35665:return Ky;case 35666:return Qy;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(i,t){i.uniform1fv(this.addr,t)}function x_(i,t){let e=oa(t,this.size,2);i.uniform2fv(this.addr,e)}function y_(i,t){let e=oa(t,this.size,3);i.uniform3fv(this.addr,e)}function __(i,t){let e=oa(t,this.size,4);i.uniform4fv(this.addr,e)}function v_(i,t){let e=oa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function b_(i,t){let e=oa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function M_(i,t){let e=oa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S_(i,t){i.uniform1iv(this.addr,t)}function w_(i,t){i.uniform2iv(this.addr,t)}function T_(i,t){i.uniform3iv(this.addr,t)}function A_(i,t){i.uniform4iv(this.addr,t)}function E_(i,t){i.uniform1uiv(this.addr,t)}function C_(i,t){i.uniform2uiv(this.addr,t)}function R_(i,t){i.uniform3uiv(this.addr,t)}function I_(i,t){i.uniform4uiv(this.addr,t)}function P_(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sm,r[o])}function L_(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||om,r[o])}function D_(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||am,r[o])}function U_(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rm,r[o])}function N_(i){switch(i){case 5126:return g_;case 35664:return x_;case 35665:return y_;case 35666:return __;case 35674:return v_;case 35675:return b_;case 35676:return M_;case 5124:case 35670:return S_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return E_;case 36294:return C_;case 36295:return R_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return U_}}var Zf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m_(e.type)}},jf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N_(e.type)}},Jf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Yf=/(\w+)(\])?(\[|\.)?/g;function qp(i,t){i.seq.push(t),i.map[t.id]=t}function k_(i,t,e){let n=i.name,s=n.length;for(Yf.lastIndex=0;;){let r=Yf.exec(n),o=Yf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){qp(e,l===void 0?new Zf(a,i,t):new jf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Jf(a),qp(e,u)),e=u}}}var sa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);k_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Yp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var F_=37297,B_=0;function O_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Zp=new le;function z_(i){be._getMatrix(Zp,be.workingColorSpace,i);let t=`mat3( ${Zp.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Za:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+O_(i.getShaderSource(t),a)}else return r}function V_(i,t){let e=z_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function H_(i,t){let e;switch(t){case fp:e="Linear";break;case dp:e="Reinhard";break;case pp:e="Cineon";break;case mp:e="ACESFilmic";break;case xp:e="AgX";break;case yp:e="Neutral";break;case gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zh=new z;function G_(){be.getLuminanceCoefficients(Zh);let i=Zh.x.toFixed(4),t=Zh.y.toFixed(4),e=Zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ml).join(`
`)}function X_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ml(i){return i!==""}function Jp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $p(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function $f(i){return i.replace(Y_,j_)}var Z_=new Map;function j_(i,t){let e=de[t];if(e===void 0){let n=Z_.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $f(e)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(i){return i.replace(J_,$_)}function $_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function K_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ji&&(t="SHADOWMAP_TYPE_VSM"),t}function Q_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Or:case zr:t="ENVMAP_TYPE_CUBE";break;case ml:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===zr&&(t="ENVMAP_MODE_REFRACTION"),t}function ev(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wf:t="ENVMAP_BLENDING_MULTIPLY";break;case hp:t="ENVMAP_BLENDING_MIX";break;case up:t="ENVMAP_BLENDING_ADD";break}return t}function nv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function iv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=K_(e),l=Q_(e),h=tv(e),u=ev(e),d=nv(e),f=W_(e),m=X_(r),g=s.createProgram(),x,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ml).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ml).join(`
`),p.length>0&&(p+=`
`)):(x=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ml).join(`
`),p=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ss?"#define TONE_MAPPING":"",e.toneMapping!==Ss?de.tonemapping_pars_fragment:"",e.toneMapping!==Ss?H_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,V_("linearToOutputTexel",e.outputColorSpace),G_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ml).join(`
`)),o=$f(o),o=Jp(o,e),o=$p(o,e),a=$f(a),a=Jp(a,e),a=$p(a,e),o=Kp(o),a=Kp(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+x+o,y=_+p+a,b=Yp(s,s.VERTEX_SHADER,v),S=Yp(s,s.FRAGMENT_SHADER,y);s.attachShader(g,b),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(S)||"",O=I.trim(),U=N.trim(),Q=F.trim(),B=!0,rt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,S);else{let at=jp(s,b,"vertex"),vt=jp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+at+`
`+vt)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(U===""||Q==="")&&(rt=!1);rt&&(A.diagnostics={runnable:B,programLog:O,vertexShader:{log:U,prefix:x},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(b),s.deleteShader(S),E=new sa(s,g),M=q_(s,g)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,F_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var sv=0,Kf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qf(t),e.set(t,n)),n}},Qf=class{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}};function rv(i,t,e,n,s,r,o){let a=new Xo,c=new Kf,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function x(M,w,A,I,N){let F=I.fog,O=N.geometry,U=M.isMeshStandardMaterial?I.environment:null,Q=(M.isMeshStandardMaterial?e:t).get(M.envMap||U),B=Q&&Q.mapping===ml?Q.image.height:null,rt=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let at=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,vt=at!==void 0?at.length:0,St=0;O.morphAttributes.position!==void 0&&(St=1),O.morphAttributes.normal!==void 0&&(St=2),O.morphAttributes.color!==void 0&&(St=3);let Ut,Z,$,k;if(rt){let Se=Ji[rt];Ut=Se.vertexShader,Z=Se.fragmentShader}else Ut=M.vertexShader,Z=M.fragmentShader,c.update(M),$=c.getVertexShaderID(M),k=c.getFragmentShaderID(M);let X=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),_t=N.isInstancedMesh===!0,ht=N.isBatchedMesh===!0,Ft=!!M.map,ot=!!M.matcap,P=!!Q,bt=!!M.aoMap,G=!!M.lightMap,W=!!M.bumpMap,et=!!M.normalMap,Mt=!!M.displacementMap,ut=!!M.emissiveMap,yt=!!M.metalnessMap,ce=!!M.roughnessMap,ue=M.anisotropy>0,L=M.clearcoat>0,C=M.dispersion>0,K=M.iridescence>0,ct=M.sheen>0,xt=M.transmission>0,lt=ue&&!!M.anisotropyMap,Gt=L&&!!M.clearcoatMap,dt=L&&!!M.clearcoatNormalMap,Bt=L&&!!M.clearcoatRoughnessMap,qt=K&&!!M.iridescenceMap,At=K&&!!M.iridescenceThicknessMap,kt=ct&&!!M.sheenColorMap,ne=ct&&!!M.sheenRoughnessMap,Yt=!!M.specularMap,Dt=!!M.specularColorMap,fe=!!M.specularIntensityMap,V=xt&&!!M.transmissionMap,Et=xt&&!!M.thicknessMap,Ct=!!M.gradientMap,Vt=!!M.alphaMap,wt=M.alphaTest>0,mt=!!M.alphaHash,Xt=!!M.extensions,he=Ss;M.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(he=i.toneMapping);let Be={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:Ut,fragmentShader:Z,defines:M.defines,customVertexShaderID:$,customFragmentShaderID:k,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ht,batchingColor:ht&&N._colorsTexture!==null,instancing:_t,instancingColor:_t&&N.instanceColor!==null,instancingMorph:_t&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ur,alphaToCoverage:!!M.alphaToCoverage,map:Ft,matcap:ot,envMap:P,envMapMode:P&&Q.mapping,envMapCubeUVHeight:B,aoMap:bt,lightMap:G,bumpMap:W,normalMap:et,displacementMap:d&&Mt,emissiveMap:ut,normalMapObjectSpace:et&&M.normalMapType===bp,normalMapTangentSpace:et&&M.normalMapType===Uf,metalnessMap:yt,roughnessMap:ce,anisotropy:ue,anisotropyMap:lt,clearcoat:L,clearcoatMap:Gt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Bt,dispersion:C,iridescence:K,iridescenceMap:qt,iridescenceThicknessMap:At,sheen:ct,sheenColorMap:kt,sheenRoughnessMap:ne,specularMap:Yt,specularColorMap:Dt,specularIntensityMap:fe,transmission:xt,transmissionMap:V,thicknessMap:Et,gradientMap:Ct,opaque:M.transparent===!1&&M.blending===Lr&&M.alphaToCoverage===!1,alphaMap:Vt,alphaTest:wt,alphaHash:mt,combine:M.combine,mapUv:Ft&&g(M.map.channel),aoMapUv:bt&&g(M.aoMap.channel),lightMapUv:G&&g(M.lightMap.channel),bumpMapUv:W&&g(M.bumpMap.channel),normalMapUv:et&&g(M.normalMap.channel),displacementMapUv:Mt&&g(M.displacementMap.channel),emissiveMapUv:ut&&g(M.emissiveMap.channel),metalnessMapUv:yt&&g(M.metalnessMap.channel),roughnessMapUv:ce&&g(M.roughnessMap.channel),anisotropyMapUv:lt&&g(M.anisotropyMap.channel),clearcoatMapUv:Gt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:At&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:ne&&g(M.sheenRoughnessMap.channel),specularMapUv:Yt&&g(M.specularMap.channel),specularColorMapUv:Dt&&g(M.specularColorMap.channel),specularIntensityMapUv:fe&&g(M.specularIntensityMap.channel),transmissionMapUv:V&&g(M.transmissionMap.channel),thicknessMapUv:Et&&g(M.thicknessMap.channel),alphaMapUv:Vt&&g(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(et||ue),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Ft||Vt),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:N.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:St,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Ft&&M.map.isVideoTexture===!0&&be.getTransfer(M.map.colorSpace)===Ce,decodeVideoTextureEmissive:ut&&M.emissiveMap.isVideoTexture===!0&&be.getTransfer(M.emissiveMap.colorSpace)===Ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Te,flipSided:M.side===Sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Xt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&M.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)w.push(A),w.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(_(w,M),v(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function v(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let w=m[M.type],A;if(w){let I=Ji[w];A=Xh.clone(I.uniforms)}else A=M.uniforms;return A}function b(M,w){let A;for(let I=0,N=h.length;I<N;I++){let F=h[I];if(F.cacheKey===w){A=F,++A.usedTimes;break}}return A===void 0&&(A=new iv(i,w,M,r),h.push(A)),A}function S(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function E(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:E}}function ov(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function av(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function em(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,g,x){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),t++,p}function a(u,d,f,m,g,x){let p=o(u,d,f,m,g,x);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,g,x){let p=o(u,d,f,m,g,x);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||av),n.length>1&&n.sort(d||tm),s.length>1&&s.sort(d||tm)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function lv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new em,i.set(n,[o])):s>=r.length?(o=new em,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new zt};break;case"SpotLight":e={position:new z,direction:new z,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var uv=0;function fv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dv(i){let t=new cv,e=hv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new pe,o=new pe;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,g=0,x=0,p=0,_=0,v=0,y=0,b=0,S=0,T=0;l.sort(fv);for(let M=0,w=l.length;M<w;M++){let A=l[M],I=A.color,N=A.intensity,F=A.distance,O=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*N,u+=I.g*N,d+=I.b*N;else if(A.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(A.sh.coefficients[U],N);T++}else if(A.isDirectionalLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Q=A.shadow,B=e.get(A);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=A.shadow.matrix,_++}n.directional[f]=U,f++}else if(A.isSpotLight){let U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(I).multiplyScalar(N),U.distance=F,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[g]=U;let Q=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,Q.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[g]=Q.matrix,A.castShadow){let B=e.get(A);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=O,y++}g++}else if(A.isRectAreaLight){let U=t.get(A);U.color.copy(I).multiplyScalar(N),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[x]=U,x++}else if(A.isPointLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let Q=A.shadow,B=e.get(A);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,B.shadowCameraNear=Q.camera.near,B.shadowCameraFar=Q.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=A.shadow.matrix,v++}n.point[m]=U,m++}else if(A.isHemisphereLight){let U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(N),U.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[p]=U,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==m||E.spotLength!==g||E.rectAreaLength!==x||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==v||E.numSpotShadows!==y||E.numSpotMaps!==b||E.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,E.directionalLength=f,E.pointLength=m,E.spotLength=g,E.rectAreaLength=x,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=v,E.numSpotShadows=y,E.numSpotMaps=b,E.numLightProbes=T,n.version=uv++)}function c(l,h){let u=0,d=0,f=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:n}}function nm(i){let t=new dv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function pv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nm(i),t.set(s,[a])):r>=o.length?(a=new nm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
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
}`;function xv(i,t,e){let n=new Zo,s=new re,r=new re,o=new _e,a=new jo({depthPacking:Wh}),c=new Vc,l={},h=e.maxTextureSize,u={[ms]:Sn,[Sn]:ms,[Te]:Te},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new me(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bf;let p=this.type;this.render=function(S,T,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),w=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ms),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=p!==ji&&this.type===ji,F=p===ji&&this.type!==ji;for(let O=0,U=S.length;O<U;O++){let Q=S[O],B=Q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let rt=B.getFrameExtents();if(s.multiply(rt),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,B.mapSize.y=r.y)),B.map===null||N===!0||F===!0){let vt=this.type!==ji?{minFilter:Xn,magFilter:Xn}:{};B.map!==null&&B.map.dispose(),B.map=new vi(s.x,s.y,vt),B.map.texture.name=Q.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let at=B.getViewportCount();for(let vt=0;vt<at;vt++){let St=B.getViewport(vt);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),I.viewport(o),B.updateMatrices(Q,vt),n=B.getFrustum(),y(T,E,B.camera,Q,this.type)}B.isPointLightShadow!==!0&&this.type===ji&&_(B,E),B.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(M,w,A)};function _(S,T){let E=t.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new vi(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,E,d,g,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,E,f,g,null)}function v(S,T,E,M){let w=null,A=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)w=A;else if(w=E.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let I=w.uuid,N=T.uuid,F=l[I];F===void 0&&(F={},l[I]=F);let O=F[N];O===void 0&&(O=w.clone(),F[N]=O,T.addEventListener("dispose",b)),w=O}if(w.visible=T.visible,w.wireframe=T.wireframe,M===ji?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=i.properties.get(w);I.light=E}return w}function y(S,T,E,M,w){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===ji)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let N=t.update(S),F=S.material;if(Array.isArray(F)){let O=N.groups;for(let U=0,Q=O.length;U<Q;U++){let B=O[U],rt=F[B.materialIndex];if(rt&&rt.visible){let at=v(S,rt,M,w);S.onBeforeShadow(i,S,T,E,N,at,B),i.renderBufferDirect(E,null,N,at,S,B),S.onAfterShadow(i,S,T,E,N,at,B)}}}else if(F.visible){let O=v(S,F,M,w);S.onBeforeShadow(i,S,T,E,N,O,null),i.renderBufferDirect(E,null,N,O,S,null),S.onAfterShadow(i,S,T,E,N,O,null)}}let I=S.children;for(let N=0,F=I.length;N<F;N++)y(I[N],T,E,M,w)}function b(S){S.target.removeEventListener("dispose",b);for(let E in l){let M=l[E],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var yv={[th]:eh,[nh]:rh,[ih]:oh,[Dr]:sh,[eh]:th,[rh]:nh,[oh]:ih,[sh]:Dr};function _v(i,t){function e(){let V=!1,Et=new _e,Ct=null,Vt=new _e(0,0,0,0);return{setMask:function(wt){Ct!==wt&&!V&&(i.colorMask(wt,wt,wt,wt),Ct=wt)},setLocked:function(wt){V=wt},setClear:function(wt,mt,Xt,he,Be){Be===!0&&(wt*=he,mt*=he,Xt*=he),Et.set(wt,mt,Xt,he),Vt.equals(Et)===!1&&(i.clearColor(wt,mt,Xt,he),Vt.copy(Et))},reset:function(){V=!1,Ct=null,Vt.set(-1,0,0,0)}}}function n(){let V=!1,Et=!1,Ct=null,Vt=null,wt=null;return{setReversed:function(mt){if(Et!==mt){let Xt=t.get("EXT_clip_control");mt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Et=mt;let he=wt;wt=null,this.setClear(he)}},getReversed:function(){return Et},setTest:function(mt){mt?X(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(mt){Ct!==mt&&!V&&(i.depthMask(mt),Ct=mt)},setFunc:function(mt){if(Et&&(mt=yv[mt]),Vt!==mt){switch(mt){case th:i.depthFunc(i.NEVER);break;case eh:i.depthFunc(i.ALWAYS);break;case nh:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case ih:i.depthFunc(i.EQUAL);break;case sh:i.depthFunc(i.GEQUAL);break;case rh:i.depthFunc(i.GREATER);break;case oh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=mt}},setLocked:function(mt){V=mt},setClear:function(mt){wt!==mt&&(Et&&(mt=1-mt),i.clearDepth(mt),wt=mt)},reset:function(){V=!1,Ct=null,Vt=null,wt=null,Et=!1}}}function s(){let V=!1,Et=null,Ct=null,Vt=null,wt=null,mt=null,Xt=null,he=null,Be=null;return{setTest:function(Se){V||(Se?X(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(Se){Et!==Se&&!V&&(i.stencilMask(Se),Et=Se)},setFunc:function(Se,ns,Xi){(Ct!==Se||Vt!==ns||wt!==Xi)&&(i.stencilFunc(Se,ns,Xi),Ct=Se,Vt=ns,wt=Xi)},setOp:function(Se,ns,Xi){(mt!==Se||Xt!==ns||he!==Xi)&&(i.stencilOp(Se,ns,Xi),mt=Se,Xt=ns,he=Xi)},setLocked:function(Se){V=Se},setClear:function(Se){Be!==Se&&(i.clearStencil(Se),Be=Se)},reset:function(){V=!1,Et=null,Ct=null,Vt=null,wt=null,mt=null,Xt=null,he=null,Be=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,_=null,v=null,y=null,b=null,S=null,T=new zt(0,0,0),E=0,M=!1,w=null,A=null,I=null,N=null,F=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=Q>=1):B.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=Q>=2);let rt=null,at={},vt=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),Ut=new _e().fromArray(vt),Z=new _e().fromArray(St);function $(V,Et,Ct,Vt){let wt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(V,mt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<Ct;Xt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Et+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return mt}let k={};k[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(i.DEPTH_TEST),o.setFunc(Dr),W(!1),et(vf),X(i.CULL_FACE),bt(Ms);function X(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function ft(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function _t(V,Et){return u[V]!==Et?(i.bindFramebuffer(V,Et),u[V]=Et,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function ht(V,Et){let Ct=f,Vt=!1;if(V){Ct=d.get(Et),Ct===void 0&&(Ct=[],d.set(Et,Ct));let wt=V.textures;if(Ct.length!==wt.length||Ct[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Xt=wt.length;mt<Xt;mt++)Ct[mt]=i.COLOR_ATTACHMENT0+mt;Ct.length=wt.length,Vt=!0}}else Ct[0]!==i.BACK&&(Ct[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(Ct)}function Ft(V){return m!==V?(i.useProgram(V),m=V,!0):!1}let ot={[js]:i.FUNC_ADD,[Yd]:i.FUNC_SUBTRACT,[Zd]:i.FUNC_REVERSE_SUBTRACT};ot[jd]=i.MIN,ot[Jd]=i.MAX;let P={[$d]:i.ZERO,[Kd]:i.ONE,[Qd]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[rp]:i.SRC_ALPHA_SATURATE,[ip]:i.DST_COLOR,[ep]:i.DST_ALPHA,[tp]:i.ONE_MINUS_SRC_COLOR,[Rc]:i.ONE_MINUS_SRC_ALPHA,[sp]:i.ONE_MINUS_DST_COLOR,[np]:i.ONE_MINUS_DST_ALPHA,[op]:i.CONSTANT_COLOR,[ap]:i.ONE_MINUS_CONSTANT_COLOR,[lp]:i.CONSTANT_ALPHA,[cp]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(V,Et,Ct,Vt,wt,mt,Xt,he,Be,Se){if(V===Ms){g===!0&&(ft(i.BLEND),g=!1);return}if(g===!1&&(X(i.BLEND),g=!0),V!==qd){if(V!==x||Se!==M){if((p!==js||y!==js)&&(i.blendEquation(i.FUNC_ADD),p=js,y=js),Se)switch(V){case Lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.ONE,i.ONE);break;case Mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}_=null,v=null,b=null,S=null,T.set(0,0,0),E=0,x=V,M=Se}return}wt=wt||Et,mt=mt||Ct,Xt=Xt||Vt,(Et!==p||wt!==y)&&(i.blendEquationSeparate(ot[Et],ot[wt]),p=Et,y=wt),(Ct!==_||Vt!==v||mt!==b||Xt!==S)&&(i.blendFuncSeparate(P[Ct],P[Vt],P[mt],P[Xt]),_=Ct,v=Vt,b=mt,S=Xt),(he.equals(T)===!1||Be!==E)&&(i.blendColor(he.r,he.g,he.b,Be),T.copy(he),E=Be),x=V,M=!1}function G(V,Et){V.side===Te?ft(i.CULL_FACE):X(i.CULL_FACE);let Ct=V.side===Sn;Et&&(Ct=!Ct),W(Ct),V.blending===Lr&&V.transparent===!1?bt(Ms):bt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Vt=V.stencilWrite;a.setTest(Vt),Vt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ut(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(V){w!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),w=V)}function et(V){V!==Wd?(X(i.CULL_FACE),V!==A&&(V===vf?i.cullFace(i.BACK):V===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),A=V}function Mt(V){V!==I&&(U&&i.lineWidth(V),I=V)}function ut(V,Et,Ct){V?(X(i.POLYGON_OFFSET_FILL),(N!==Et||F!==Ct)&&(i.polygonOffset(Et,Ct),N=Et,F=Ct)):ft(i.POLYGON_OFFSET_FILL)}function yt(V){V?X(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function ce(V){V===void 0&&(V=i.TEXTURE0+O-1),rt!==V&&(i.activeTexture(V),rt=V)}function ue(V,Et,Ct){Ct===void 0&&(rt===null?Ct=i.TEXTURE0+O-1:Ct=rt);let Vt=at[Ct];Vt===void 0&&(Vt={type:void 0,texture:void 0},at[Ct]=Vt),(Vt.type!==V||Vt.texture!==Et)&&(rt!==Ct&&(i.activeTexture(Ct),rt=Ct),i.bindTexture(V,Et||k[V]),Vt.type=V,Vt.texture=Et)}function L(){let V=at[rt];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Bt(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qt(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function At(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function kt(V){Ut.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ut.copy(V))}function ne(V){Z.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Z.copy(V))}function Yt(V,Et){let Ct=l.get(Et);Ct===void 0&&(Ct=new WeakMap,l.set(Et,Ct));let Vt=Ct.get(V);Vt===void 0&&(Vt=i.getUniformBlockIndex(Et,V.name),Ct.set(V,Vt))}function Dt(V,Et){let Vt=l.get(Et).get(V);c.get(Et)!==Vt&&(i.uniformBlockBinding(Et,Vt,V.__bindingPointIndex),c.set(Et,Vt))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,at={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,_=null,v=null,y=null,b=null,S=null,T=new zt(0,0,0),E=0,M=!1,w=null,A=null,I=null,N=null,F=null,Ut.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:ft,bindFramebuffer:_t,drawBuffers:ht,useProgram:Ft,setBlending:bt,setMaterial:G,setFlipSided:W,setCullFace:et,setLineWidth:Mt,setPolygonOffset:ut,setScissorTest:yt,activeTexture:ce,bindTexture:ue,unbindTexture:L,compressedTexImage2D:C,compressedTexImage3D:K,texImage2D:qt,texImage3D:At,updateUBOMapping:Yt,uniformBlockBinding:Dt,texStorage2D:dt,texStorage3D:Bt,texSubImage2D:ct,texSubImage3D:xt,compressedTexSubImage2D:lt,compressedTexSubImage3D:Gt,scissor:kt,viewport:ne,reset:fe}}function vv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,C){return f?new OffscreenCanvas(L,C):Ja("canvas")}function g(L,C,K){let ct=1,xt=ue(L);if((xt.width>K||xt.height>K)&&(ct=K/Math.max(xt.width,xt.height)),ct<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let lt=Math.floor(ct*xt.width),Gt=Math.floor(ct*xt.height);u===void 0&&(u=m(lt,Gt));let dt=C?m(lt,Gt):u;return dt.width=lt,dt.height=Gt,dt.getContext("2d").drawImage(L,0,0,lt,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+lt+"x"+Gt+")."),dt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),L;return L}function x(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,C,K,ct,xt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let lt=C;if(C===i.RED&&(K===i.FLOAT&&(lt=i.R32F),K===i.HALF_FLOAT&&(lt=i.R16F),K===i.UNSIGNED_BYTE&&(lt=i.R8)),C===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(lt=i.R8UI),K===i.UNSIGNED_SHORT&&(lt=i.R16UI),K===i.UNSIGNED_INT&&(lt=i.R32UI),K===i.BYTE&&(lt=i.R8I),K===i.SHORT&&(lt=i.R16I),K===i.INT&&(lt=i.R32I)),C===i.RG&&(K===i.FLOAT&&(lt=i.RG32F),K===i.HALF_FLOAT&&(lt=i.RG16F),K===i.UNSIGNED_BYTE&&(lt=i.RG8)),C===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(lt=i.RG8UI),K===i.UNSIGNED_SHORT&&(lt=i.RG16UI),K===i.UNSIGNED_INT&&(lt=i.RG32UI),K===i.BYTE&&(lt=i.RG8I),K===i.SHORT&&(lt=i.RG16I),K===i.INT&&(lt=i.RG32I)),C===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),K===i.UNSIGNED_INT&&(lt=i.RGB32UI),K===i.BYTE&&(lt=i.RGB8I),K===i.SHORT&&(lt=i.RGB16I),K===i.INT&&(lt=i.RGB32I)),C===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),K===i.UNSIGNED_INT&&(lt=i.RGBA32UI),K===i.BYTE&&(lt=i.RGBA8I),K===i.SHORT&&(lt=i.RGBA16I),K===i.INT&&(lt=i.RGBA32I)),C===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),C===i.RGBA){let Gt=xt?Za:be.getTransfer(ct);K===i.FLOAT&&(lt=i.RGBA32F),K===i.HALF_FLOAT&&(lt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(lt=Gt===Ce?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function y(L,C){let K;return L?C===null||C===er||C===Qo?K=i.DEPTH24_STENCIL8:C===Bi?K=i.DEPTH32F_STENCIL8:C===Ko&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===er||C===Qo?K=i.DEPTH_COMPONENT24:C===Bi?K=i.DEPTH_COMPONENT32F:C===Ko&&(K=i.DEPTH_COMPONENT16),K}function b(L,C){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==Xn&&L.minFilter!==bn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function S(L){let C=L.target;C.removeEventListener("dispose",S),E(C),C.isVideoTexture&&h.delete(C)}function T(L){let C=L.target;C.removeEventListener("dispose",T),w(C)}function E(L){let C=n.get(L);if(C.__webglInit===void 0)return;let K=L.source,ct=d.get(K);if(ct){let xt=ct[C.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&M(L),Object.keys(ct).length===0&&d.delete(K)}n.remove(L)}function M(L){let C=n.get(L);i.deleteTexture(C.__webglTexture);let K=L.source,ct=d.get(K);delete ct[C.__cacheKey],o.memory.textures--}function w(L){let C=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(C.__webglFramebuffer[ct]))for(let xt=0;xt<C.__webglFramebuffer[ct].length;xt++)i.deleteFramebuffer(C.__webglFramebuffer[ct][xt]);else i.deleteFramebuffer(C.__webglFramebuffer[ct]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ct])}else{if(Array.isArray(C.__webglFramebuffer))for(let ct=0;ct<C.__webglFramebuffer.length;ct++)i.deleteFramebuffer(C.__webglFramebuffer[ct]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ct=0;ct<C.__webglColorRenderbuffer.length;ct++)C.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ct]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let K=L.textures;for(let ct=0,xt=K.length;ct<xt;ct++){let lt=n.get(K[ct]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(K[ct])}n.remove(L)}let A=0;function I(){A=0}function N(){let L=A;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),A+=1,L}function F(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function O(L,C){let K=n.get(L);if(L.isVideoTexture&&yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let ct=L.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(K,L,C);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+C)}function U(L,C){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){k(K,L,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+C)}function Q(L,C){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){k(K,L,C);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+C)}function B(L,C){let K=n.get(L);if(L.version>0&&K.__version!==L.version){X(K,L,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+C)}let rt={[Yi]:i.REPEAT,[Ys]:i.CLAMP_TO_EDGE,[Ic]:i.MIRRORED_REPEAT},at={[Xn]:i.NEAREST,[_p]:i.NEAREST_MIPMAP_NEAREST,[gl]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[ch]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},vt={[Mp]:i.NEVER,[Cp]:i.ALWAYS,[Sp]:i.LESS,[Nf]:i.LEQUAL,[wp]:i.EQUAL,[Ep]:i.GEQUAL,[Tp]:i.GREATER,[Ap]:i.NOTEQUAL};function St(L,C){if(C.type===Bi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===bn||C.magFilter===ch||C.magFilter===gl||C.magFilter===bi||C.minFilter===bn||C.minFilter===ch||C.minFilter===gl||C.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,rt[C.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,rt[C.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,rt[C.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,at[C.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,at[C.minFilter]),C.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,vt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Xn||C.minFilter!==gl&&C.minFilter!==bi||C.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ut(L,C){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",S));let ct=C.source,xt=d.get(ct);xt===void 0&&(xt={},d.set(ct,xt));let lt=F(C);if(lt!==L.__cacheKey){xt[lt]===void 0&&(xt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),xt[lt].usedTimes++;let Gt=xt[L.__cacheKey];Gt!==void 0&&(xt[L.__cacheKey].usedTimes--,Gt.usedTimes===0&&M(C)),L.__cacheKey=lt,L.__webglTexture=xt[lt].texture}return K}function Z(L,C,K){return Math.floor(Math.floor(L/K)/C)}function $(L,C,K,ct){let lt=L.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,K,ct,C.data);else{lt.sort((At,kt)=>At.start-kt.start);let Gt=0;for(let At=1;At<lt.length;At++){let kt=lt[Gt],ne=lt[At],Yt=kt.start+kt.count,Dt=Z(ne.start,C.width,4),fe=Z(kt.start,C.width,4);ne.start<=Yt+1&&Dt===fe&&Z(ne.start+ne.count-1,C.width,4)===Dt?kt.count=Math.max(kt.count,ne.start+ne.count-kt.start):(++Gt,lt[Gt]=ne)}lt.length=Gt+1;let dt=i.getParameter(i.UNPACK_ROW_LENGTH),Bt=i.getParameter(i.UNPACK_SKIP_PIXELS),qt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let At=0,kt=lt.length;At<kt;At++){let ne=lt[At],Yt=Math.floor(ne.start/4),Dt=Math.ceil(ne.count/4),fe=Yt%C.width,V=Math.floor(Yt/C.width),Et=Dt,Ct=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,fe,V,Et,Ct,K,ct,C.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,dt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function k(L,C,K){let ct=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ct=i.TEXTURE_3D);let xt=Ut(L,C),lt=C.source;e.bindTexture(ct,L.__webglTexture,i.TEXTURE0+K);let Gt=n.get(lt);if(lt.version!==Gt.__version||xt===!0){e.activeTexture(i.TEXTURE0+K);let dt=be.getPrimaries(be.workingColorSpace),Bt=C.colorSpace===ws?null:be.getPrimaries(C.colorSpace),qt=C.colorSpace===ws||dt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let At=g(C.image,!1,s.maxTextureSize);At=ce(C,At);let kt=r.convert(C.format,C.colorSpace),ne=r.convert(C.type),Yt=v(C.internalFormat,kt,ne,C.colorSpace,C.isVideoTexture);St(ct,C);let Dt,fe=C.mipmaps,V=C.isVideoTexture!==!0,Et=Gt.__version===void 0||xt===!0,Ct=lt.dataReady,Vt=b(C,At);if(C.isDepthTexture)Yt=y(C.format===ta,C.type),Et&&(V?e.texStorage2D(i.TEXTURE_2D,1,Yt,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,Yt,At.width,At.height,0,kt,ne,null));else if(C.isDataTexture)if(fe.length>0){V&&Et&&e.texStorage2D(i.TEXTURE_2D,Vt,Yt,fe[0].width,fe[0].height);for(let wt=0,mt=fe.length;wt<mt;wt++)Dt=fe[wt],V?Ct&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,Dt.width,Dt.height,kt,ne,Dt.data):e.texImage2D(i.TEXTURE_2D,wt,Yt,Dt.width,Dt.height,0,kt,ne,Dt.data);C.generateMipmaps=!1}else V?(Et&&e.texStorage2D(i.TEXTURE_2D,Vt,Yt,At.width,At.height),Ct&&$(C,At,kt,ne)):e.texImage2D(i.TEXTURE_2D,0,Yt,At.width,At.height,0,kt,ne,At.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){V&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,Yt,fe[0].width,fe[0].height,At.depth);for(let wt=0,mt=fe.length;wt<mt;wt++)if(Dt=fe[wt],C.format!==Mi)if(kt!==null)if(V){if(Ct)if(C.layerUpdates.size>0){let Xt=Vf(Dt.width,Dt.height,C.format,C.type);for(let he of C.layerUpdates){let Be=Dt.data.subarray(he*Xt/Dt.data.BYTES_PER_ELEMENT,(he+1)*Xt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,he,Dt.width,Dt.height,1,kt,Be)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,Dt.width,Dt.height,At.depth,kt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,Yt,Dt.width,Dt.height,At.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,Dt.width,Dt.height,At.depth,kt,ne,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,Yt,Dt.width,Dt.height,At.depth,0,kt,ne,Dt.data)}else{V&&Et&&e.texStorage2D(i.TEXTURE_2D,Vt,Yt,fe[0].width,fe[0].height);for(let wt=0,mt=fe.length;wt<mt;wt++)Dt=fe[wt],C.format!==Mi?kt!==null?V?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,Dt.width,Dt.height,kt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,Yt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Ct&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,Dt.width,Dt.height,kt,ne,Dt.data):e.texImage2D(i.TEXTURE_2D,wt,Yt,Dt.width,Dt.height,0,kt,ne,Dt.data)}else if(C.isDataArrayTexture)if(V){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,Yt,At.width,At.height,At.depth),Ct)if(C.layerUpdates.size>0){let wt=Vf(At.width,At.height,C.format,C.type);for(let mt of C.layerUpdates){let Xt=At.data.subarray(mt*wt/At.data.BYTES_PER_ELEMENT,(mt+1)*wt/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,At.width,At.height,1,kt,ne,Xt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,kt,ne,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Yt,At.width,At.height,At.depth,0,kt,ne,At.data);else if(C.isData3DTexture)V?(Et&&e.texStorage3D(i.TEXTURE_3D,Vt,Yt,At.width,At.height,At.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,kt,ne,At.data)):e.texImage3D(i.TEXTURE_3D,0,Yt,At.width,At.height,At.depth,0,kt,ne,At.data);else if(C.isFramebufferTexture){if(Et)if(V)e.texStorage2D(i.TEXTURE_2D,Vt,Yt,At.width,At.height);else{let wt=At.width,mt=At.height;for(let Xt=0;Xt<Vt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,Yt,wt,mt,0,kt,ne,null),wt>>=1,mt>>=1}}else if(fe.length>0){if(V&&Et){let wt=ue(fe[0]);e.texStorage2D(i.TEXTURE_2D,Vt,Yt,wt.width,wt.height)}for(let wt=0,mt=fe.length;wt<mt;wt++)Dt=fe[wt],V?Ct&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,kt,ne,Dt):e.texImage2D(i.TEXTURE_2D,wt,Yt,kt,ne,Dt);C.generateMipmaps=!1}else if(V){if(Et){let wt=ue(At);e.texStorage2D(i.TEXTURE_2D,Vt,Yt,wt.width,wt.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,ne,At)}else e.texImage2D(i.TEXTURE_2D,0,Yt,kt,ne,At);x(C)&&p(ct),Gt.__version=lt.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function X(L,C,K){if(C.image.length!==6)return;let ct=Ut(L,C),xt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+K);let lt=n.get(xt);if(xt.version!==lt.__version||ct===!0){e.activeTexture(i.TEXTURE0+K);let Gt=be.getPrimaries(be.workingColorSpace),dt=C.colorSpace===ws?null:be.getPrimaries(C.colorSpace),Bt=C.colorSpace===ws||Gt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let qt=C.isCompressedTexture||C.image[0].isCompressedTexture,At=C.image[0]&&C.image[0].isDataTexture,kt=[];for(let mt=0;mt<6;mt++)!qt&&!At?kt[mt]=g(C.image[mt],!0,s.maxCubemapSize):kt[mt]=At?C.image[mt].image:C.image[mt],kt[mt]=ce(C,kt[mt]);let ne=kt[0],Yt=r.convert(C.format,C.colorSpace),Dt=r.convert(C.type),fe=v(C.internalFormat,Yt,Dt,C.colorSpace),V=C.isVideoTexture!==!0,Et=lt.__version===void 0||ct===!0,Ct=xt.dataReady,Vt=b(C,ne);St(i.TEXTURE_CUBE_MAP,C);let wt;if(qt){V&&Et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,fe,ne.width,ne.height);for(let mt=0;mt<6;mt++){wt=kt[mt].mipmaps;for(let Xt=0;Xt<wt.length;Xt++){let he=wt[Xt];C.format!==Mi?Yt!==null?V?Ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt,0,0,he.width,he.height,Yt,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt,fe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt,0,0,he.width,he.height,Yt,Dt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt,fe,he.width,he.height,0,Yt,Dt,he.data)}}}else{if(wt=C.mipmaps,V&&Et){wt.length>0&&Vt++;let mt=ue(kt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,fe,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(At){V?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,kt[mt].width,kt[mt].height,Yt,Dt,kt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,fe,kt[mt].width,kt[mt].height,0,Yt,Dt,kt[mt].data);for(let Xt=0;Xt<wt.length;Xt++){let Be=wt[Xt].image[mt].image;V?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt+1,0,0,Be.width,Be.height,Yt,Dt,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt+1,fe,Be.width,Be.height,0,Yt,Dt,Be.data)}}else{V?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Yt,Dt,kt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,fe,Yt,Dt,kt[mt]);for(let Xt=0;Xt<wt.length;Xt++){let he=wt[Xt];V?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt+1,0,0,Yt,Dt,he.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt+1,fe,Yt,Dt,he.image[mt])}}}x(C)&&p(i.TEXTURE_CUBE_MAP),lt.__version=xt.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function ft(L,C,K,ct,xt,lt){let Gt=r.convert(K.format,K.colorSpace),dt=r.convert(K.type),Bt=v(K.internalFormat,Gt,dt,K.colorSpace),qt=n.get(C),At=n.get(K);if(At.__renderTarget=C,!qt.__hasExternalTextures){let kt=Math.max(1,C.width>>lt),ne=Math.max(1,C.height>>lt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,lt,Bt,kt,ne,C.depth,0,Gt,dt,null):e.texImage2D(xt,lt,Bt,kt,ne,0,Gt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ut(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,xt,At.__webglTexture,0,Mt(C)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,xt,At.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(L,C,K){if(i.bindRenderbuffer(i.RENDERBUFFER,L),C.depthBuffer){let ct=C.depthTexture,xt=ct&&ct.isDepthTexture?ct.type:null,lt=y(C.stencilBuffer,xt),Gt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=Mt(C);ut(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,lt,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,lt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,lt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,L)}else{let ct=C.textures;for(let xt=0;xt<ct.length;xt++){let lt=ct[xt],Gt=r.convert(lt.format,lt.colorSpace),dt=r.convert(lt.type),Bt=v(lt.internalFormat,Gt,dt,lt.colorSpace),qt=Mt(C);K&&ut(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Bt,C.width,C.height):ut(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,Bt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=n.get(C.depthTexture);ct.__renderTarget=C,(!ct.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),O(C.depthTexture,0);let xt=ct.__webglTexture,lt=Mt(C);if(C.depthTexture.format===Vo)ut(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0);else if(C.depthTexture.format===ta)ut(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Ft(L){let C=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let ct=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ct){let xt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ct.removeEventListener("dispose",xt)};ct.addEventListener("dispose",xt),C.__depthDisposeCallback=xt}C.__boundDepthTexture=ct}if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let ct=L.texture.mipmaps;ct&&ct.length>0?ht(C.__webglFramebuffer[0],L):ht(C.__webglFramebuffer,L)}else if(K){C.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ct]),C.__webglDepthbuffer[ct]===void 0)C.__webglDepthbuffer[ct]=i.createRenderbuffer(),_t(C.__webglDepthbuffer[ct],L,!1);else{let xt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=C.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,lt)}}else{let ct=L.texture.mipmaps;if(ct&&ct.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),_t(C.__webglDepthbuffer,L,!1);else{let xt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,lt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(L,C,K){let ct=n.get(L);C!==void 0&&ft(ct.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ft(L)}function P(L){let C=L.texture,K=n.get(L),ct=n.get(C);L.addEventListener("dispose",T);let xt=L.textures,lt=L.isWebGLCubeRenderTarget===!0,Gt=xt.length>1;if(Gt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=C.version,o.memory.textures++),lt){K.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer[dt]=[];for(let Bt=0;Bt<C.mipmaps.length;Bt++)K.__webglFramebuffer[dt][Bt]=i.createFramebuffer()}else K.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer=[];for(let dt=0;dt<C.mipmaps.length;dt++)K.__webglFramebuffer[dt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let dt=0,Bt=xt.length;dt<Bt;dt++){let qt=n.get(xt[dt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ut(L)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let dt=0;dt<xt.length;dt++){let Bt=xt[dt];K.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[dt]);let qt=r.convert(Bt.format,Bt.colorSpace),At=r.convert(Bt.type),kt=v(Bt.internalFormat,qt,At,Bt.colorSpace,L.isXRRenderTarget===!0),ne=Mt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,kt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,K.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(K.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),St(i.TEXTURE_CUBE_MAP,C);for(let dt=0;dt<6;dt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Bt=0;Bt<C.mipmaps.length;Bt++)ft(K.__webglFramebuffer[dt][Bt],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt);else ft(K.__webglFramebuffer[dt],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);x(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let dt=0,Bt=xt.length;dt<Bt;dt++){let qt=xt[dt],At=n.get(qt),kt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(kt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(kt,At.__webglTexture),St(kt,qt),ft(K.__webglFramebuffer,L,qt,i.COLOR_ATTACHMENT0+dt,kt,0),x(qt)&&p(kt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(dt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,ct.__webglTexture),St(dt,C),C.mipmaps&&C.mipmaps.length>0)for(let Bt=0;Bt<C.mipmaps.length;Bt++)ft(K.__webglFramebuffer[Bt],L,C,i.COLOR_ATTACHMENT0,dt,Bt);else ft(K.__webglFramebuffer,L,C,i.COLOR_ATTACHMENT0,dt,0);x(C)&&p(dt),e.unbindTexture()}L.depthBuffer&&Ft(L)}function bt(L){let C=L.textures;for(let K=0,ct=C.length;K<ct;K++){let xt=C[K];if(x(xt)){let lt=_(L),Gt=n.get(xt).__webglTexture;e.bindTexture(lt,Gt),p(lt),e.unbindTexture()}}}let G=[],W=[];function et(L){if(L.samples>0){if(ut(L)===!1){let C=L.textures,K=L.width,ct=L.height,xt=i.COLOR_BUFFER_BIT,lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(L),dt=C.length>1;if(dt)for(let qt=0;qt<C.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer);let Bt=L.texture.mipmaps;Bt&&Bt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let qt=0;qt<C.length;qt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[qt]);let At=n.get(C[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,K,ct,0,0,K,ct,xt,i.NEAREST),c===!0&&(G.length=0,W.length=0,G.push(i.COLOR_ATTACHMENT0+qt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(G.push(lt),W.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let qt=0;qt<C.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[qt]);let At=n.get(C[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let C=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Mt(L){return Math.min(s.maxSamples,L.samples)}function ut(L){let C=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function yt(L){let C=o.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}function ce(L,C){let K=L.colorSpace,ct=L.format,xt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==Ur&&K!==ws&&(be.getTransfer(K)===Ce?(ct!==Mi||xt!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),C}function ue(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=U,this.setTexture3D=Q,this.setTextureCube=B,this.rebindTextures=ot,this.setupRenderTarget=P,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ut}function bv(i,t){function e(n,s=ws){let r,o=be.getTransfer(s);if(n===Fi)return i.UNSIGNED_BYTE;if(n===uh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===If)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ef)return i.BYTE;if(n===Cf)return i.SHORT;if(n===Ko)return i.UNSIGNED_SHORT;if(n===hh)return i.INT;if(n===er)return i.UNSIGNED_INT;if(n===Bi)return i.FLOAT;if(n===nr)return i.HALF_FLOAT;if(n===Pf)return i.ALPHA;if(n===Lf)return i.RGB;if(n===Mi)return i.RGBA;if(n===Vo)return i.DEPTH_COMPONENT;if(n===ta)return i.DEPTH_STENCIL;if(n===ea)return i.RED;if(n===dh)return i.RED_INTEGER;if(n===Df)return i.RG;if(n===ph)return i.RG_INTEGER;if(n===mh)return i.RGBA_INTEGER;if(n===xl||n===yl||n===_l||n===vl)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gh||n===xh||n===yh||n===_h)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vh||n===bh||n===Mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vh||n===bh)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sh||n===wh||n===Th||n===Ah||n===Eh||n===Ch||n===Rh||n===Ih||n===Ph||n===Lh||n===Dh||n===Uh||n===Nh||n===kh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Th)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ah)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ch)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ih)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ph)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fh||n===Bh||n===Oh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fh)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zh||n===Vh||n===Hh||n===Gh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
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

}`,t0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ll(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gn({vertexShader:Mv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},e0=class extends gs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,g=typeof XRWebGLBinding<"u",x=new t0,p={},_=e.getContextAttributes(),v=null,y=null,b=[],S=[],T=new re,E=null,M=new an;M.viewport=new _e;let w=new an;w.viewport=new _e;let A=[M,w],I=new Kc,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let X=b[k];return X===void 0&&(X=new qo,b[k]=X),X.getTargetRaySpace()},this.getControllerGrip=function(k){let X=b[k];return X===void 0&&(X=new qo,b[k]=X),X.getGripSpace()},this.getHand=function(k){let X=b[k];return X===void 0&&(X=new qo,b[k]=X),X.getHandSpace()};function O(k){let X=S.indexOf(k.inputSource);if(X===-1)return;let ft=b[X];ft!==void 0&&(ft.update(k.inputSource,k.frame,l||o),ft.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Q);for(let k=0;k<b.length;k++){let X=S[k];X!==null&&(S[k]=null,b[k].disconnect(X))}N=null,F=null,x.reset();for(let k in p)delete p[k];t.setRenderTarget(v),f=null,d=null,u=null,s=null,y=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,_t=null,ht=null;_.depth&&(ht=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=_.stencil?ta:Vo,_t=_.stencil?Qo:er);let Ft={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new vi(d.textureWidth,d.textureHeight,{format:Mi,type:Fi,depthTexture:new al(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ft={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new vi(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(k){for(let X=0;X<k.removed.length;X++){let ft=k.removed[X],_t=S.indexOf(ft);_t>=0&&(S[_t]=null,b[_t].disconnect(ft))}for(let X=0;X<k.added.length;X++){let ft=k.added[X],_t=S.indexOf(ft);if(_t===-1){for(let Ft=0;Ft<b.length;Ft++)if(Ft>=S.length){S.push(ft),_t=Ft;break}else if(S[Ft]===null){S[Ft]=ft,_t=Ft;break}if(_t===-1)break}let ht=b[_t];ht&&ht.connect(ft)}}let B=new z,rt=new z;function at(k,X,ft){B.setFromMatrixPosition(X.matrixWorld),rt.setFromMatrixPosition(ft.matrixWorld);let _t=B.distanceTo(rt),ht=X.projectionMatrix.elements,Ft=ft.projectionMatrix.elements,ot=ht[14]/(ht[10]-1),P=ht[14]/(ht[10]+1),bt=(ht[9]+1)/ht[5],G=(ht[9]-1)/ht[5],W=(ht[8]-1)/ht[0],et=(Ft[8]+1)/Ft[0],Mt=ot*W,ut=ot*et,yt=_t/(-W+et),ce=yt*-W;if(X.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(ce),k.translateZ(yt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),ht[10]===-1)k.projectionMatrix.copy(X.projectionMatrix),k.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let ue=ot+yt,L=P+yt,C=Mt-ce,K=ut+(_t-ce),ct=bt*P/L*ue,xt=G*P/L*ue;k.projectionMatrix.makePerspective(C,K,ct,xt,ue,L),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function vt(k,X){X===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(X.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let X=k.near,ft=k.far;x.texture!==null&&(x.depthNear>0&&(X=x.depthNear),x.depthFar>0&&(ft=x.depthFar)),I.near=w.near=M.near=X,I.far=w.far=M.far=ft,(N!==I.near||F!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,F=I.far),I.layers.mask=k.layers.mask|6,M.layers.mask=I.layers.mask&3,w.layers.mask=I.layers.mask&5;let _t=k.parent,ht=I.cameras;vt(I,_t);for(let Ft=0;Ft<ht.length;Ft++)vt(ht[Ft],_t);ht.length===2?at(I,M,w):I.projectionMatrix.copy(M.projectionMatrix),St(k,I,_t)};function St(k,X,ft){ft===null?k.matrix.copy(X.matrixWorld):(k.matrix.copy(ft.matrixWorld),k.matrix.invert(),k.matrix.multiply(X.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(X.projectionMatrix),k.projectionMatrixInverse.copy(X.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Dc*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(k){return p[k]};let Ut=null;function Z(k,X){if(h=X.getViewerPose(l||o),m=X,h!==null){let ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let _t=!1;ft.length!==I.cameras.length&&(I.cameras.length=0,_t=!0);for(let P=0;P<ft.length;P++){let bt=ft[P],G=null;if(f!==null)G=f.getViewport(bt);else{let et=u.getViewSubImage(d,bt);G=et.viewport,P===0&&(t.setRenderTargetTextures(y,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(y))}let W=A[P];W===void 0&&(W=new an,W.layers.enable(P),W.viewport=new _e,A[P]=W),W.matrix.fromArray(bt.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(bt.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(G.x,G.y,G.width,G.height),P===0&&(I.matrix.copy(W.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),_t===!0&&I.cameras.push(W)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let P=u.getDepthInformation(ft[0]);P&&P.isValid&&P.texture&&x.init(P,s.renderState)}if(ht&&ht.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<ft.length;P++){let bt=ft[P].camera;if(bt){let G=p[bt];G||(G=new ll,p[bt]=G);let W=u.getCameraImage(bt);G.sourceTexture=W}}}}for(let ft=0;ft<b.length;ft++){let _t=S[ft],ht=b[ft];_t!==null&&ht!==void 0&&ht.update(_t,X,l||o)}Ut&&Ut(k,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),m=null}let $=new im;$.setAnimationLoop(Z),this.setAnimationLoop=function(k){Ut=k},this.dispose=function(){}}},Gr=new Ui,wv=new pe;function Tv(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Bf(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,_,v):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Sn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Sn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(x.envMap.value=v,Gr.copy(y),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),x.envMapRotation.value.setFromMatrix4(wv.makeRotationFromEuler(Gr)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,_,v){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=v*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,_){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let _=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Av(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(m(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",x));let b=v.program;n.updateUBOMapping(_,b);let S=t.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){let v=u();_.__bindingPointIndex=v;let y=i.createBuffer(),b=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=s[_.id],y=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,T=y.length;S<T;S++){let E=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,w=E.length;M<w;M++){let A=E[M];if(f(A,S,M,b)===!0){let I=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],F=0;for(let O=0;O<N.length;O++){let U=N[O],Q=g(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,I+F,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,F),F+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,v,y,b){let S=_.value,T=v+"_"+y;if(b[T]===void 0)return typeof S=="number"||typeof S=="boolean"?b[T]=S:b[T]=S.clone(),!0;{let E=b[T];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return b[T]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function m(_){let v=_.uniforms,y=0,b=16;for(let T=0,E=v.length;T<E;T++){let M=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,A=M.length;w<A;w++){let I=M[w],N=Array.isArray(I.value)?I.value:[I.value];for(let F=0,O=N.length;F<O;F++){let U=N[F],Q=g(U),B=y%b,rt=B%Q.boundary,at=B+rt;y+=rt,at!==0&&b-at<Q.storage&&(y+=b-at),I.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=Q.storage}}}let S=y%b;return S>0&&(y+=b-S),_.__size=y,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function x(_){let v=_.target;v.removeEventListener("dispose",x);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ra=class{constructor(t={}){let{canvas:e=Rp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Xe;let S=0,T=0,E=null,M=-1,w=null,A=new _e,I=new _e,N=null,F=new zt(0),O=0,U=e.width,Q=e.height,B=1,rt=null,at=null,vt=new _e(0,0,U,Q),St=new _e(0,0,U,Q),Ut=!1,Z=new Zo,$=!1,k=!1,X=new pe,ft=new z,_t=new _e,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function ot(){return E===null?B:1}let P=n;function bt(R,Y){return e.getContext(R,Y)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),P===null){let Y="webgl2";if(P=bt(Y,R),P===null)throw bt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let G,W,et,Mt,ut,yt,ce,ue,L,C,K,ct,xt,lt,Gt,dt,Bt,qt,At,kt,ne,Yt,Dt,fe;function V(){G=new Wy(P),G.init(),Yt=new bv(P,G),W=new Fy(P,G,t,Yt),et=new _v(P,G),W.reversedDepthBuffer&&d&&et.buffers.depth.setReversed(!0),Mt=new Yy(P),ut=new ov,yt=new vv(P,G,et,ut,W,Yt,Mt),ce=new Oy(y),ue=new Gy(y),L=new Qg(P),Dt=new Ny(P,L),C=new Xy(P,L,Mt,Dt),K=new jy(P,C,L,Mt),At=new Zy(P,W,yt),dt=new By(ut),ct=new rv(y,ce,ue,G,W,Dt,dt),xt=new Tv(y,ut),lt=new lv,Gt=new pv(G),qt=new Uy(y,ce,ue,et,K,f,c),Bt=new xv(y,K,W),fe=new Av(P,Mt,W,et),kt=new ky(P,G,Mt),ne=new qy(P,G,Mt),Mt.programs=ct.programs,y.capabilities=W,y.extensions=G,y.properties=ut,y.renderLists=lt,y.shadowMap=Bt,y.state=et,y.info=Mt}V();let Et=new e0(y,P);this.xr=Et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=G.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=G.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(U,Q,!1))},this.getSize=function(R){return R.set(U,Q)},this.setSize=function(R,Y,it=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,Q=Y,e.width=Math.floor(R*B),e.height=Math.floor(Y*B),it===!0&&(e.style.width=R+"px",e.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(U*B,Q*B).floor()},this.setDrawingBufferSize=function(R,Y,it){U=R,Q=Y,B=it,e.width=Math.floor(R*it),e.height=Math.floor(Y*it),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(vt)},this.setViewport=function(R,Y,it,st){R.isVector4?vt.set(R.x,R.y,R.z,R.w):vt.set(R,Y,it,st),et.viewport(A.copy(vt).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(St)},this.setScissor=function(R,Y,it,st){R.isVector4?St.set(R.x,R.y,R.z,R.w):St.set(R,Y,it,st),et.scissor(I.copy(St).multiplyScalar(B).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(R){et.setScissorTest(Ut=R)},this.setOpaqueSort=function(R){rt=R},this.setTransparentSort=function(R){at=R},this.getClearColor=function(R){return R.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,it=!0){let st=0;if(R){let J=!1;if(E!==null){let Tt=E.texture.format;J=Tt===mh||Tt===ph||Tt===dh}if(J){let Tt=E.texture.type,Nt=Tt===Fi||Tt===er||Tt===Ko||Tt===Qo||Tt===uh||Tt===fh,Wt=qt.getClearColor(),Ot=qt.getClearAlpha(),te=Wt.r,ie=Wt.g,Zt=Wt.b;Nt?(m[0]=te,m[1]=ie,m[2]=Zt,m[3]=Ot,P.clearBufferuiv(P.COLOR,0,m)):(g[0]=te,g[1]=ie,g[2]=Zt,g[3]=Ot,P.clearBufferiv(P.COLOR,0,g))}else st|=P.COLOR_BUFFER_BIT}Y&&(st|=P.DEPTH_BUFFER_BIT),it&&(st|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),qt.dispose(),lt.dispose(),Gt.dispose(),ut.dispose(),ce.dispose(),ue.dispose(),K.dispose(),Dt.dispose(),fe.dispose(),ct.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Xi),Et.removeEventListener("sessionend",W0),Sr.stop()};function Ct(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=Mt.autoReset,Y=Bt.enabled,it=Bt.autoUpdate,st=Bt.needsUpdate,J=Bt.type;V(),Mt.autoReset=R,Bt.enabled=Y,Bt.autoUpdate=it,Bt.needsUpdate=st,Bt.type=J}function wt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function mt(R){let Y=R.target;Y.removeEventListener("dispose",mt),Xt(Y)}function Xt(R){he(R),ut.remove(R)}function he(R){let Y=ut.get(R).programs;Y!==void 0&&(Y.forEach(function(it){ct.releaseProgram(it)}),R.isShaderMaterial&&ct.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,it,st,J,Tt){Y===null&&(Y=ht);let Nt=J.isMesh&&J.matrixWorld.determinant()<0,Wt=ag(R,Y,it,st,J);et.setMaterial(st,Nt);let Ot=it.index,te=1;if(st.wireframe===!0){if(Ot=C.getWireframeAttribute(it),Ot===void 0)return;te=2}let ie=it.drawRange,Zt=it.attributes.position,xe=ie.start*te,Le=(ie.start+ie.count)*te;Tt!==null&&(xe=Math.max(xe,Tt.start*te),Le=Math.min(Le,(Tt.start+Tt.count)*te)),Ot!==null?(xe=Math.max(xe,0),Le=Math.min(Le,Ot.count)):Zt!=null&&(xe=Math.max(xe,0),Le=Math.min(Le,Zt.count));let Qe=Le-xe;if(Qe<0||Qe===1/0)return;Dt.setup(J,st,Wt,it,Ot);let ze,ke=kt;if(Ot!==null&&(ze=L.get(Ot),ke=ne,ke.setIndex(ze)),J.isMesh)st.wireframe===!0?(et.setLineWidth(st.wireframeLinewidth*ot()),ke.setMode(P.LINES)):ke.setMode(P.TRIANGLES);else if(J.isLine){let Jt=st.linewidth;Jt===void 0&&(Jt=1),et.setLineWidth(Jt*ot()),J.isLineSegments?ke.setMode(P.LINES):J.isLineLoop?ke.setMode(P.LINE_LOOP):ke.setMode(P.LINE_STRIP)}else J.isPoints?ke.setMode(P.POINTS):J.isSprite&&ke.setMode(P.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ho("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ke.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))ke.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Jt=J._multiDrawStarts,Ze=J._multiDrawCounts,Me=J._multiDrawCount,ti=Ot?L.get(Ot).bytesPerElement:1,go=ut.get(st).currentProgram.getUniforms();for(let ei=0;ei<Me;ei++)go.setValue(P,"_gl_DrawID",ei),ke.render(Jt[ei]/ti,Ze[ei])}else if(J.isInstancedMesh)ke.renderInstances(xe,Qe,J.count);else if(it.isInstancedBufferGeometry){let Jt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Ze=Math.min(it.instanceCount,Jt);ke.renderInstances(xe,Qe,Ze)}else ke.render(xe,Qe)};function Be(R,Y,it){R.transparent===!0&&R.side===Te&&R.forceSinglePass===!1?(R.side=Sn,R.needsUpdate=!0,$l(R,Y,it),R.side=ms,R.needsUpdate=!0,$l(R,Y,it),R.side=Te):$l(R,Y,it)}this.compile=function(R,Y,it=null){it===null&&(it=R),p=Gt.get(it),p.init(Y),v.push(p),it.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),R!==it&&R.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let st=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Tt=J.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){let Wt=Tt[Nt];Be(Wt,it,J),st.add(Wt)}else Be(Tt,it,J),st.add(Tt)}),p=v.pop(),st},this.compileAsync=function(R,Y,it=null){let st=this.compile(R,Y,it);return new Promise(J=>{function Tt(){if(st.forEach(function(Nt){ut.get(Nt).currentProgram.isReady()&&st.delete(Nt)}),st.size===0){J(R);return}setTimeout(Tt,10)}G.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Se=null;function ns(R){Se&&Se(R)}function Xi(){Sr.stop()}function W0(){Sr.start()}let Sr=new im;Sr.setAnimationLoop(ns),typeof self<"u"&&Sr.setContext(self),this.setAnimationLoop=function(R){Se=R,Et.setAnimationLoop(R),R===null?Sr.stop():Sr.start()},Et.addEventListener("sessionstart",Xi),Et.addEventListener("sessionend",W0),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(Y),Y=Et.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,Y,E),p=Gt.get(R,v.length),p.init(Y),v.push(p),X.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Z.setFromProjectionMatrix(X,Li,Y.reversedDepth),k=this.localClippingEnabled,$=dt.init(this.clippingPlanes,k),x=lt.get(R,_.length),x.init(),_.push(x),Et.enabled===!0&&Et.isPresenting===!0){let Tt=y.xr.getDepthSensingMesh();Tt!==null&&Ru(Tt,Y,-1/0,y.sortObjects)}Ru(R,Y,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(rt,at),Ft=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Ft&&qt.addToRenderList(x,R),this.info.render.frame++,$===!0&&dt.beginShadows();let it=p.state.shadowsArray;Bt.render(it,R,Y),$===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=x.opaque,J=x.transmissive;if(p.setupLights(),Y.isArrayCamera){let Tt=Y.cameras;if(J.length>0)for(let Nt=0,Wt=Tt.length;Nt<Wt;Nt++){let Ot=Tt[Nt];q0(st,J,R,Ot)}Ft&&qt.render(R);for(let Nt=0,Wt=Tt.length;Nt<Wt;Nt++){let Ot=Tt[Nt];X0(x,R,Ot,Ot.viewport)}}else J.length>0&&q0(st,J,R,Y),Ft&&qt.render(R),X0(x,R,Y);E!==null&&T===0&&(yt.updateMultisampleRenderTarget(E),yt.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(y,R,Y),Dt.resetDefaultState(),M=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],$===!0&&dt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function Ru(R,Y,it,st){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){st&&_t.setFromMatrixPosition(R.matrixWorld).applyMatrix4(X);let Nt=K.update(R),Wt=R.material;Wt.visible&&x.push(R,Nt,Wt,it,_t.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){let Nt=K.update(R),Wt=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),_t.copy(R.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),_t.copy(Nt.boundingSphere.center)),_t.applyMatrix4(R.matrixWorld).applyMatrix4(X)),Array.isArray(Wt)){let Ot=Nt.groups;for(let te=0,ie=Ot.length;te<ie;te++){let Zt=Ot[te],xe=Wt[Zt.materialIndex];xe&&xe.visible&&x.push(R,Nt,xe,it,_t.z,Zt)}}else Wt.visible&&x.push(R,Nt,Wt,it,_t.z,null)}}let Tt=R.children;for(let Nt=0,Wt=Tt.length;Nt<Wt;Nt++)Ru(Tt[Nt],Y,it,st)}function X0(R,Y,it,st){let J=R.opaque,Tt=R.transmissive,Nt=R.transparent;p.setupLightsView(it),$===!0&&dt.setGlobalState(y.clippingPlanes,it),st&&et.viewport(A.copy(st)),J.length>0&&Jl(J,Y,it),Tt.length>0&&Jl(Tt,Y,it),Nt.length>0&&Jl(Nt,Y,it),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function q0(R,Y,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new vi(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?nr:Fi,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));let Tt=p.state.transmissionRenderTarget[st.id],Nt=st.viewport||A;Tt.setSize(Nt.z*y.transmissionResolutionScale,Nt.w*y.transmissionResolutionScale);let Wt=y.getRenderTarget(),Ot=y.getActiveCubeFace(),te=y.getActiveMipmapLevel();y.setRenderTarget(Tt),y.getClearColor(F),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Ft&&qt.render(it);let ie=y.toneMapping;y.toneMapping=Ss;let Zt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),$===!0&&dt.setGlobalState(y.clippingPlanes,st),Jl(R,it,st),yt.updateMultisampleRenderTarget(Tt),yt.updateRenderTargetMipmap(Tt),G.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Le=0,Qe=Y.length;Le<Qe;Le++){let ze=Y[Le],ke=ze.object,Jt=ze.geometry,Ze=ze.material,Me=ze.group;if(Ze.side===Te&&ke.layers.test(st.layers)){let ti=Ze.side;Ze.side=Sn,Ze.needsUpdate=!0,Y0(ke,it,st,Jt,Ze,Me),Ze.side=ti,Ze.needsUpdate=!0,xe=!0}}xe===!0&&(yt.updateMultisampleRenderTarget(Tt),yt.updateRenderTargetMipmap(Tt))}y.setRenderTarget(Wt,Ot,te),y.setClearColor(F,O),Zt!==void 0&&(st.viewport=Zt),y.toneMapping=ie}function Jl(R,Y,it){let st=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,Tt=R.length;J<Tt;J++){let Nt=R[J],Wt=Nt.object,Ot=Nt.geometry,te=Nt.group,ie=Nt.material;ie.allowOverride===!0&&st!==null&&(ie=st),Wt.layers.test(it.layers)&&Y0(Wt,Y,it,Ot,ie,te)}}function Y0(R,Y,it,st,J,Tt){R.onBeforeRender(y,Y,it,st,J,Tt),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(y,Y,it,st,R,Tt),J.transparent===!0&&J.side===Te&&J.forceSinglePass===!1?(J.side=Sn,J.needsUpdate=!0,y.renderBufferDirect(it,Y,st,J,R,Tt),J.side=ms,J.needsUpdate=!0,y.renderBufferDirect(it,Y,st,J,R,Tt),J.side=Te):y.renderBufferDirect(it,Y,st,J,R,Tt),R.onAfterRender(y,Y,it,st,J,Tt)}function $l(R,Y,it){Y.isScene!==!0&&(Y=ht);let st=ut.get(R),J=p.state.lights,Tt=p.state.shadowsArray,Nt=J.state.version,Wt=ct.getParameters(R,J.state,Tt,Y,it),Ot=ct.getProgramCacheKey(Wt),te=st.programs;st.environment=R.isMeshStandardMaterial?Y.environment:null,st.fog=Y.fog,st.envMap=(R.isMeshStandardMaterial?ue:ce).get(R.envMap||st.environment),st.envMapRotation=st.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,te===void 0&&(R.addEventListener("dispose",mt),te=new Map,st.programs=te);let ie=te.get(Ot);if(ie!==void 0){if(st.currentProgram===ie&&st.lightsStateVersion===Nt)return j0(R,Wt),ie}else Wt.uniforms=ct.getUniforms(R),R.onBeforeCompile(Wt,y),ie=ct.acquireProgram(Wt,Ot),te.set(Ot,ie),st.uniforms=Wt.uniforms;let Zt=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Zt.clippingPlanes=dt.uniform),j0(R,Wt),st.needsLights=cg(R),st.lightsStateVersion=Nt,st.needsLights&&(Zt.ambientLightColor.value=J.state.ambient,Zt.lightProbe.value=J.state.probe,Zt.directionalLights.value=J.state.directional,Zt.directionalLightShadows.value=J.state.directionalShadow,Zt.spotLights.value=J.state.spot,Zt.spotLightShadows.value=J.state.spotShadow,Zt.rectAreaLights.value=J.state.rectArea,Zt.ltc_1.value=J.state.rectAreaLTC1,Zt.ltc_2.value=J.state.rectAreaLTC2,Zt.pointLights.value=J.state.point,Zt.pointLightShadows.value=J.state.pointShadow,Zt.hemisphereLights.value=J.state.hemi,Zt.directionalShadowMap.value=J.state.directionalShadowMap,Zt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Zt.spotShadowMap.value=J.state.spotShadowMap,Zt.spotLightMatrix.value=J.state.spotLightMatrix,Zt.spotLightMap.value=J.state.spotLightMap,Zt.pointShadowMap.value=J.state.pointShadowMap,Zt.pointShadowMatrix.value=J.state.pointShadowMatrix),st.currentProgram=ie,st.uniformsList=null,ie}function Z0(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=sa.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function j0(R,Y){let it=ut.get(R);it.outputColorSpace=Y.outputColorSpace,it.batching=Y.batching,it.batchingColor=Y.batchingColor,it.instancing=Y.instancing,it.instancingColor=Y.instancingColor,it.instancingMorph=Y.instancingMorph,it.skinning=Y.skinning,it.morphTargets=Y.morphTargets,it.morphNormals=Y.morphNormals,it.morphColors=Y.morphColors,it.morphTargetsCount=Y.morphTargetsCount,it.numClippingPlanes=Y.numClippingPlanes,it.numIntersection=Y.numClipIntersection,it.vertexAlphas=Y.vertexAlphas,it.vertexTangents=Y.vertexTangents,it.toneMapping=Y.toneMapping}function ag(R,Y,it,st,J){Y.isScene!==!0&&(Y=ht),yt.resetTextureUnits();let Tt=Y.fog,Nt=st.isMeshStandardMaterial?Y.environment:null,Wt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ur,Ot=(st.isMeshStandardMaterial?ue:ce).get(st.envMap||Nt),te=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ie=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Zt=!!it.morphAttributes.position,xe=!!it.morphAttributes.normal,Le=!!it.morphAttributes.color,Qe=Ss;st.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Qe=y.toneMapping);let ze=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,ke=ze!==void 0?ze.length:0,Jt=ut.get(st),Ze=p.state.lights;if($===!0&&(k===!0||R!==w)){let Un=R===w&&st.id===M;dt.setState(st,R,Un)}let Me=!1;st.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Ze.state.version||Jt.outputColorSpace!==Wt||J.isBatchedMesh&&Jt.batching===!1||!J.isBatchedMesh&&Jt.batching===!0||J.isBatchedMesh&&Jt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Jt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Jt.instancing===!1||!J.isInstancedMesh&&Jt.instancing===!0||J.isSkinnedMesh&&Jt.skinning===!1||!J.isSkinnedMesh&&Jt.skinning===!0||J.isInstancedMesh&&Jt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Jt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Jt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Jt.instancingMorph===!1&&J.morphTexture!==null||Jt.envMap!==Ot||st.fog===!0&&Jt.fog!==Tt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==dt.numPlanes||Jt.numIntersection!==dt.numIntersection)||Jt.vertexAlphas!==te||Jt.vertexTangents!==ie||Jt.morphTargets!==Zt||Jt.morphNormals!==xe||Jt.morphColors!==Le||Jt.toneMapping!==Qe||Jt.morphTargetsCount!==ke)&&(Me=!0):(Me=!0,Jt.__version=st.version);let ti=Jt.currentProgram;Me===!0&&(ti=$l(st,Y,J));let go=!1,ei=!1,Ta=!1,je=ti.getUniforms(),gi=Jt.uniforms;if(et.useProgram(ti.program)&&(go=!0,ei=!0,Ta=!0),st.id!==M&&(M=st.id,ei=!0),go||w!==R){et.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),je.setValue(P,"projectionMatrix",R.projectionMatrix),je.setValue(P,"viewMatrix",R.matrixWorldInverse);let Gn=je.map.cameraPosition;Gn!==void 0&&Gn.setValue(P,ft.setFromMatrixPosition(R.matrixWorld)),W.logarithmicDepthBuffer&&je.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&je.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,ei=!0,Ta=!0)}if(J.isSkinnedMesh){je.setOptional(P,J,"bindMatrix"),je.setOptional(P,J,"bindMatrixInverse");let Un=J.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),je.setValue(P,"boneTexture",Un.boneTexture,yt))}J.isBatchedMesh&&(je.setOptional(P,J,"batchingTexture"),je.setValue(P,"batchingTexture",J._matricesTexture,yt),je.setOptional(P,J,"batchingIdTexture"),je.setValue(P,"batchingIdTexture",J._indirectTexture,yt),je.setOptional(P,J,"batchingColorTexture"),J._colorsTexture!==null&&je.setValue(P,"batchingColorTexture",J._colorsTexture,yt));let xi=it.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&At.update(J,it,ti),(ei||Jt.receiveShadow!==J.receiveShadow)&&(Jt.receiveShadow=J.receiveShadow,je.setValue(P,"receiveShadow",J.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(gi.envMap.value=Ot,gi.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Y.environment!==null&&(gi.envMapIntensity.value=Y.environmentIntensity),ei&&(je.setValue(P,"toneMappingExposure",y.toneMappingExposure),Jt.needsLights&&lg(gi,Ta),Tt&&st.fog===!0&&xt.refreshFogUniforms(gi,Tt),xt.refreshMaterialUniforms(gi,st,B,Q,p.state.transmissionRenderTarget[R.id]),sa.upload(P,Z0(Jt),gi,yt)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(sa.upload(P,Z0(Jt),gi,yt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&je.setValue(P,"center",J.center),je.setValue(P,"modelViewMatrix",J.modelViewMatrix),je.setValue(P,"normalMatrix",J.normalMatrix),je.setValue(P,"modelMatrix",J.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let Un=st.uniformsGroups;for(let Gn=0,Iu=Un.length;Gn<Iu;Gn++){let wr=Un[Gn];fe.update(wr,ti),fe.bind(wr,ti)}}return ti}function lg(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function cg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,Y,it){let st=ut.get(R);st.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),ut.get(R.texture).__webglTexture=Y,ut.get(R.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:it,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let it=ut.get(R);it.__webglFramebuffer=Y,it.__useDefaultFramebuffer=Y===void 0};let hg=P.createFramebuffer();this.setRenderTarget=function(R,Y=0,it=0){E=R,S=Y,T=it;let st=!0,J=null,Tt=!1,Nt=!1;if(R){let Ot=ut.get(R);if(Ot.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(P.FRAMEBUFFER,null),st=!1;else if(Ot.__webglFramebuffer===void 0)yt.setupRenderTarget(R);else if(Ot.__hasExternalTextures)yt.rebindTextures(R,ut.get(R.texture).__webglTexture,ut.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Zt=R.depthTexture;if(Ot.__boundDepthTexture!==Zt){if(Zt!==null&&ut.has(Zt)&&(R.width!==Zt.image.width||R.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(R)}}let te=R.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Nt=!0);let ie=ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ie[Y])?J=ie[Y][it]:J=ie[Y],Tt=!0):R.samples>0&&yt.useMultisampledRTT(R)===!1?J=ut.get(R).__webglMultisampledFramebuffer:Array.isArray(ie)?J=ie[it]:J=ie,A.copy(R.viewport),I.copy(R.scissor),N=R.scissorTest}else A.copy(vt).multiplyScalar(B).floor(),I.copy(St).multiplyScalar(B).floor(),N=Ut;if(it!==0&&(J=hg),et.bindFramebuffer(P.FRAMEBUFFER,J)&&st&&et.drawBuffers(R,J),et.viewport(A),et.scissor(I),et.setScissorTest(N),Tt){let Ot=ut.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ot.__webglTexture,it)}else if(Nt){let Ot=Y;for(let te=0;te<R.textures.length;te++){let ie=ut.get(R.textures[te]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+te,ie.__webglTexture,it,Ot)}}else if(R!==null&&it!==0){let Ot=ut.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ot.__webglTexture,it)}M=-1},this.readRenderTargetPixels=function(R,Y,it,st,J,Tt,Nt,Wt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ot=Ot[Nt]),Ot){et.bindFramebuffer(P.FRAMEBUFFER,Ot);try{let te=R.textures[Wt],ie=te.format,Zt=te.type;if(!W.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-st&&it>=0&&it<=R.height-J&&(R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Wt),P.readPixels(Y,it,st,J,Yt.convert(ie),Yt.convert(Zt),Tt))}finally{let te=E!==null?ut.get(E).__webglFramebuffer:null;et.bindFramebuffer(P.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(R,Y,it,st,J,Tt,Nt,Wt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ot=Ot[Nt]),Ot)if(Y>=0&&Y<=R.width-st&&it>=0&&it<=R.height-J){et.bindFramebuffer(P.FRAMEBUFFER,Ot);let te=R.textures[Wt],ie=te.format,Zt=te.type;if(!W.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,xe),P.bufferData(P.PIXEL_PACK_BUFFER,Tt.byteLength,P.STREAM_READ),R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Wt),P.readPixels(Y,it,st,J,Yt.convert(ie),Yt.convert(Zt),0);let Le=E!==null?ut.get(E).__webglFramebuffer:null;et.bindFramebuffer(P.FRAMEBUFFER,Le);let Qe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ip(P,Qe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,xe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Tt),P.deleteBuffer(xe),P.deleteSync(Qe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,it=0){let st=Math.pow(2,-it),J=Math.floor(R.image.width*st),Tt=Math.floor(R.image.height*st),Nt=Y!==null?Y.x:0,Wt=Y!==null?Y.y:0;yt.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,it,0,0,Nt,Wt,J,Tt),et.unbindTexture()};let ug=P.createFramebuffer(),fg=P.createFramebuffer();this.copyTextureToTexture=function(R,Y,it=null,st=null,J=0,Tt=null){Tt===null&&(J!==0?(Ho("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=J,J=0):Tt=0);let Nt,Wt,Ot,te,ie,Zt,xe,Le,Qe,ze=R.isCompressedTexture?R.mipmaps[Tt]:R.image;if(it!==null)Nt=it.max.x-it.min.x,Wt=it.max.y-it.min.y,Ot=it.isBox3?it.max.z-it.min.z:1,te=it.min.x,ie=it.min.y,Zt=it.isBox3?it.min.z:0;else{let xi=Math.pow(2,-J);Nt=Math.floor(ze.width*xi),Wt=Math.floor(ze.height*xi),R.isDataArrayTexture?Ot=ze.depth:R.isData3DTexture?Ot=Math.floor(ze.depth*xi):Ot=1,te=0,ie=0,Zt=0}st!==null?(xe=st.x,Le=st.y,Qe=st.z):(xe=0,Le=0,Qe=0);let ke=Yt.convert(Y.format),Jt=Yt.convert(Y.type),Ze;Y.isData3DTexture?(yt.setTexture3D(Y,0),Ze=P.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(yt.setTexture2DArray(Y,0),Ze=P.TEXTURE_2D_ARRAY):(yt.setTexture2D(Y,0),Ze=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Y.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Y.unpackAlignment);let Me=P.getParameter(P.UNPACK_ROW_LENGTH),ti=P.getParameter(P.UNPACK_IMAGE_HEIGHT),go=P.getParameter(P.UNPACK_SKIP_PIXELS),ei=P.getParameter(P.UNPACK_SKIP_ROWS),Ta=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ze.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ze.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,te),P.pixelStorei(P.UNPACK_SKIP_ROWS,ie),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Zt);let je=R.isDataArrayTexture||R.isData3DTexture,gi=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let xi=ut.get(R),Un=ut.get(Y),Gn=ut.get(xi.__renderTarget),Iu=ut.get(Un.__renderTarget);et.bindFramebuffer(P.READ_FRAMEBUFFER,Gn.__webglFramebuffer),et.bindFramebuffer(P.DRAW_FRAMEBUFFER,Iu.__webglFramebuffer);for(let wr=0;wr<Ot;wr++)je&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ut.get(R).__webglTexture,J,Zt+wr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ut.get(Y).__webglTexture,Tt,Qe+wr)),P.blitFramebuffer(te,ie,Nt,Wt,xe,Le,Nt,Wt,P.DEPTH_BUFFER_BIT,P.NEAREST);et.bindFramebuffer(P.READ_FRAMEBUFFER,null),et.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||ut.has(R)){let xi=ut.get(R),Un=ut.get(Y);et.bindFramebuffer(P.READ_FRAMEBUFFER,ug),et.bindFramebuffer(P.DRAW_FRAMEBUFFER,fg);for(let Gn=0;Gn<Ot;Gn++)je?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xi.__webglTexture,J,Zt+Gn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,xi.__webglTexture,J),gi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Un.__webglTexture,Tt,Qe+Gn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Un.__webglTexture,Tt),J!==0?P.blitFramebuffer(te,ie,Nt,Wt,xe,Le,Nt,Wt,P.COLOR_BUFFER_BIT,P.NEAREST):gi?P.copyTexSubImage3D(Ze,Tt,xe,Le,Qe+Gn,te,ie,Nt,Wt):P.copyTexSubImage2D(Ze,Tt,xe,Le,te,ie,Nt,Wt);et.bindFramebuffer(P.READ_FRAMEBUFFER,null),et.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else gi?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(Ze,Tt,xe,Le,Qe,Nt,Wt,Ot,ke,Jt,ze.data):Y.isCompressedArrayTexture?P.compressedTexSubImage3D(Ze,Tt,xe,Le,Qe,Nt,Wt,Ot,ke,ze.data):P.texSubImage3D(Ze,Tt,xe,Le,Qe,Nt,Wt,Ot,ke,Jt,ze):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Tt,xe,Le,Nt,Wt,ke,Jt,ze.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Tt,xe,Le,ze.width,ze.height,ke,ze.data):P.texSubImage2D(P.TEXTURE_2D,Tt,xe,Le,Nt,Wt,ke,Jt,ze);P.pixelStorei(P.UNPACK_ROW_LENGTH,Me),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ti),P.pixelStorei(P.UNPACK_SKIP_PIXELS,go),P.pixelStorei(P.UNPACK_SKIP_ROWS,ei),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ta),Tt===0&&Y.generateMipmaps&&P.generateMipmap(Ze),et.unbindTexture()},this.initRenderTarget=function(R){ut.get(R).__webglFramebuffer===void 0&&yt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?yt.setTextureCube(R,0):R.isData3DTexture?yt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?yt.setTexture2DArray(R,0):yt.setTexture2D(R,0),et.unbindTexture()},this.resetState=function(){S=0,T=0,E=null,et.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var Sl={value:0};function $i(i,t,e=1){let n=typeof t=="function"?t:s=>Math.max(0,t-s.y)*e;return i.traverse(s=>{s.isMesh&&(s.userData.wind=n)}),i}function lm(i){i.uniforms.harborTime=Sl,i.vertexShader=`attribute float freeEdge;
uniform float harborTime;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
}`)}var cm=new jo({depthPacking:Wh,side:Te});cm.onBeforeCompile=lm;var $h;function hm(i,t){if(!$h){let e=i.material;$h=e.clone(),$h.onBeforeCompile=(n,s)=>{e.onBeforeCompile(n,s),lm(n)}}i.geometry.setAttribute("freeEdge",new qe(t,1)),i.material=$h,i.customDepthMaterial=cm}var gt=Math.PI,It=gt*2,D=Math.sin,j=Math.cos,Lt=(...i)=>new z(...i),jt=(i,t,e)=>Math.max(t,Math.min(i,e));function Ie(i=92){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function q(i,t=0,e=0,n=0,s=0){let r=new ds;return r.position.set(t,e,n),r.rotation.y=s,i?.add(r),r}var um=new Yn({vertexColors:!0,roughness:.91,side:Te}),Ev=new Js().toNonIndexed(),Cv=new Ks(1,0),Rv=new Ks(1,1);function xn(i,t,e,n=0,s=0,r=0){let o=new me(t,e);return i.add(o),o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,o}function s0(i,t,e,n,s,r,o=1,a=1,c=1){let l=xn(i,e,um,n,s,r);return l.scale.set(o,a,c),l.userData.pigment=new zt(t),l}var H=(i,t,e,n,s,r,o,a)=>s0(i,t,Ev,e,n,s,r,o,a),tt=(i,t,e,n,s,r,o=r,a=r,c=!1)=>s0(i,t,c?Rv:Cv,e,n,s,r,o,a);function Kt(i,t,e){let n=new ve;return n.setAttribute("position",new $t(e.flat(),3)),n.computeVertexNormals(),s0(i,t,n,0,0,0)}function wn(i,t,e,n=10,s=gt/n){let r=[],o=e.map(([a,c,l=c,h=0,u=0,d=0])=>Array.from({length:n},(f,m)=>{let g=m*It/n+s+d;return[h+c*D(g),a,u+l*j(g)]}));for(let a=1;a<o.length;a++){let c=o[a-1],l=o[a];for(let h=0;h<n;h++){let u=(h+1)%n;r.push(c[h],c[u],l[h],l[h],c[u],l[u]),a===1&&h&&u&&r.push(c[0],c[u],c[h]),a===o.length-1&&h&&u&&r.push(l[0],l[h],l[u])}}return Kt(i,t,r)}function nt(i,t,e,n,s,r,o,a=r,c=12){let l=wn(i,t,[[-o/2,r],[o/2,a]],c);return l.position.set(e,n,s),l}function pt(i,t,e,n,s,r=s,o=7){let a=Lt(...e),c=Lt(...n),l=a.clone().lerp(c,.5),h=nt(i,t,l.x,l.y,l.z,s,a.distanceTo(c),r,o);return h.quaternion.setFromUnitVectors(Lt(0,1,0),c.sub(a).normalize()),h}function Ne(i,t,e,n,s=n,r=7){for(let o=1;o<e.length;o++)pt(i,t,e[o-1],e[o],n+(s-n)*(o-1)/(e.length-1),n+(s-n)*o/(e.length-1),r)}function Ht(i){let t=0,e=[];i.traverse(d=>{d.isMesh&&(e.push(d),t+=d.geometry.attributes.position.count)});let n=e.some(d=>d.userData.wind||d.geometry.attributes.freeEdge)?new Float32Array(t):null,s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Float32Array(t*3),a=Lt(),c=new pe,l=new le;i.updateWorldMatrix(!0,!0);let h=i.matrixWorld.clone().invert(),u=0;for(let d of e){c.multiplyMatrices(h,d.matrixWorld),l.getNormalMatrix(c);let{position:f,normal:m,color:g}=d.geometry.attributes,x=d.userData.pigment;for(let p=0;p<f.count;p++)a.fromBufferAttribute(f,p).applyMatrix4(c),a.toArray(s,u),n&&(n[u/3]=d.userData.wind?.(a)??d.geometry.attributes.freeEdge?.getX(p)??0),a.fromBufferAttribute(m,p).applyNormalMatrix(l).toArray(r,u),g?a.fromBufferAttribute(g,p).toArray(o,u):x.toArray(o,u),u+=3}if(i.clear(),t){let d=new ve;for(let[m,g]of Object.entries({position:s,normal:r,color:o}))d.setAttribute(m,new qe(g,3));let f=xn(i,d,um);n&&hm(f,n)}return i}var i0;function ir(i,t,e,n,s,r=s){if(!i0){let a=document.createElement("canvas");a.width=a.height=64;let c=a.getContext("2d"),l=c.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(40,18,24,.56)"),l.addColorStop(.55,"rgba(51,26,21,.22)"),l.addColorStop(1,"rgba(61,42,40,0)"),c.fillStyle=l,c.fillRect(0,0,64,64),i0=new Re({map:new Mn(a),transparent:!0,depthWrite:!1})}let o=xn(i,new sn(s,r),i0,t,e,n);return o.castShadow=o.receiveShadow=!1,o.rotation.x=-gt/2,o}function Kh(i){i.traverse(t=>t.geometry?.dispose()),i.removeFromParent()}var wl={brass:["#fff8b2","#ffd560","#d48723","#874021"],bronze:["#ffe299","#dc9148","#a35426","#5c2920"],ash:["#ffd795","#be7941","#8c4325","#482018"],iron:["#fffbea","#c2dfe1","#7293a2","#354056"],flax:["#ffffd8","#f8db94","#cd9551","#85532b"],pine:["#c8f09a","#80bd69","#43835c","#1f4544"],plum:["#ffe0f6","#db91cd","#99558e","#55345e"],sea:["#88e8ed","#4595bb","#23537b","#152e4c"],jade:["#a5eee1","#4fb7ac","#286770","#193445"],reef:["#ffde87","#ff8d51","#cc4841","#752438"],rose:["#ffc6a4","#ed806d","#c14756","#642745"],wine:["#ffab87","#d6533f","#9f2d2c","#541b28"],roast:["#fff0a0","#ffb444","#c86626","#763429"]};function Qh(i){return i>=50?3:i>=10?2:i>1?1:0}function fm(i){let t=[],e=[],n=[];for(let a=0;a<i;a++){let c=t.length/3;for(let l=0;l<=9;l++)for(let h=0;h<8;h++){let u=h*It/8,d=l/9;if(t.push(j(u),d,D(u)),e.push(a*2.4,a?1:0,a?.64+.22*D(a*4.3):1),l<9){let f=c+l*8+h,m=c+l*8+(h+1)%8;n.push(f,f+8,m,m,f+8,m+8)}}}let o=new ve;return o.setAttribute("position",new $t(t,3)),o.setAttribute("part",new $t(e,3)),o.setIndex(n),o.boundingSphere=new Di(Lt(0,.57,0),1.75),o}var Iv=fm(8),Pv=fm(1);function Lv(i,t){return new gn({uniforms:{clock:i,seed:{value:t}},transparent:!0,side:Te,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
   }`})}function Dv(i,t,e){let n=new ve,s=[];for(let a=0;a<16;a++)s.push(D(a*8.37)*.26,a/16,j(a*3.82)*.27);n.setAttribute("position",new $t(s,3));let r=new gn({uniforms:{clock:t,seed:{value:e}},transparent:!0,depthWrite:!1,vertexShader:`uniform float clock,seed; varying float life;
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
   }`}),o=new $s(n,r);o.renderOrder=3,i.add(o)}function Uv(){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);for(let[n,s]of[[0,1],[.11,.62],[.32,.21],[.62,.048],[1,0]])e.addColorStop(n,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,96,96),new Mn(i)}function r0(i){let t=q(i);nt(t,"#76452b",0,.103,0,.032,.71,.05,9);for(let e=0;e<6;e++)nt(t,e%2?"#4e3024":"#a56837",0,-.153+e*.049,0,.043,.044,.043,9);for(let e of[-.227,.176,.379])nt(t,"#e89945",0,e,0,.053,.032,.054,10);nt(t,"#44261c",0,.452,0,.054,.156,.102,10);for(let e=0;e<5;e++)nt(t,e%2?"#66351d":"#bd652a",0,.415+e*.032,0,.077+e*.006,.029,.085+e*.006,9);return Ht(t)}function dm(i){let t={value:0},e={value:0},n=[],s=Uv(),r=Array.from({length:6},()=>{let b=new $o("#ffab5a",0,7,1.7);return i.add(b),b});function o(b,S,T,E,M,w=!1){let A=new sl(new Yo({map:s,color:"#ff982c",transparent:!0,blending:pl,depthWrite:!1}));A.scale.setScalar(M),A.position.y=S,A.raycast=()=>{},A.renderOrder=2,b.add(A);let I={parent:b,power:T,range:E,onlyNight:w,glow:A,position:Lt(),seed:n.length*3.427};return n.push(I),I}function a(b,S,T,E,M,w=!1){let A=q(b);A.scale.set(T,S,T);let I=o(b,S*.37,E,M,Math.max(T*3,S*2.64)),N=new me(w?Pv:Iv,Lv(t,I.seed));return N.renderOrder=1,A.add(N),w||Dv(A,t,I.seed),I}let c=new Re({color:"#976034"}),l=new zt("#b97630"),h=new zt("#ffde79"),u=new Re({color:"#ffbd53",transparent:!0,opacity:0,depthWrite:!1}),d=new sn(.99,1.168);function f(b){let S=new me(d,u);b.localToWorld(S.position.set(0,0,.037)),b.getWorldQuaternion(S.quaternion),i.add(S)}function m(b,S,T,E=0){let M=q(i,b,S,T,E);H(M,"#462f26",0,.1,0,.17,.59,.128),pt(M,"#524032",[0,.39,0],[0,.39,.51],.036),pt(M,"#4b3931",[0,.13,.02],[0,.39,.39],.029),pt(M,"#b98c4a",[0,.39,.43],[0,.237,.43],.022);for(let A of[-1,1]){nt(M,"#83502c",0,A*.18,.43,.177,.062,.167,8);for(let I of[-1,1])H(M,"#543323",A*.087,0,.43+I*.087,.028,.352,.028)}nt(M,"#ac6932",0,.227,.43,.189,.087,.037,8),Ht(M);let w=q(M,0,0,.43);w.add(new me(new cl(.12,.12,.32,8),c)),o(w,0,6.4,6.2,2.13,!0)}let g=r0(i),x=a(q(g,0,.55,0),.52,.271,4.9,6.1),p=new $o("#ffad57",0,6.1,1.29);i.add(p);let _=Lt(0,1,0),v=Lt(),y=0;return{night:e,flame:a,lantern:m,windowAt:f,torch:g,setNight(b){y=Number(b)},update(b,S,T,E,M){t.value=b,e.value+=jt(y-e.value,-S*.97,S*.97);let w=e.value;c.color.copy(l).lerp(h,w),u.opacity=w*.91,g.visible=M,M&&(v.set(.35+.034*D(3*b),1,.29).normalize().applyQuaternion(E.root.getWorldQuaternion(g.quaternion)),g.position.copy(E.carryTorch(b,v)),g.quaternion.setFromUnitVectors(_,v)),p.intensity=0;let A=[];for(let N of n){let{glow:F,seed:O,onlyNight:U,power:Q,range:B}=N;if(N===x&&!M)continue;F.getWorldPosition(N.position);let rt=.95+.061*D(b*8+O)+.043*D(b*13.73-O)+.033*D(b*2.17),at=T.distanceTo(N.position);F.material.opacity=rt*(U?w*.51:.18+.22*w),N.strength=rt*Q*(U?w:.49+.51*w),N===x?(p.position.copy(N.position).addScaledVector(v,.21),p.intensity=N.strength):at<B+16&&N.strength>0&&(N.weight=N.strength/(4+at*at),A.push(N))}A.sort((N,F)=>F.weight-N.weight);let I=A[r.length]?.weight??0;for(let[N,F]of r.entries()){let O=A[N];if(!O){F.intensity=0;continue}F.position.copy(O.position),F.distance=O.range,F.intensity=O.strength*jt(3*(1-I/O.weight),0,1)}}}}var{brass:Ts,bronze:pm,ash:qr,iron:aa,flax:Si,jade:mm,sea:kv,pine:o0,reef:a0,plum:gm,rose:Tl,wine:c0,roast:l0}=wl,eu="#352029";function Fv(i,t){let e=[[[0,0,1]],[[-.065,-.027,1],[.058,.048,1]],[[-.093,-.05,3],[.09,.05,2],[-.052,.09,1]],[[-.098,-.06,6],[.094,-.04,3],[-.02,.093,2]]][t];for(let[n,s,r]of e){let o=q(i,n,0,s),a=t?.095:.133;for(let l=0;l<r;l++)nt(o,Ts[2],0,.012+l*.027,0,a,.023,a,14),nt(o,Ts[1],0,.023+l*.027,0,a,.006,a*.97,14);let c=.027*r;nt(o,Ts[2],0,c,0,a*.77,.007,a*.77,14),tt(o,Ts[0],-.012,c+.006,0,a*.41,.009,a*.175);for(let l of[-1,1])pt(o,Ts[0],[.012,c+.005,0],[.049,c+.005,l*.026],.006,.011,5)}}function Bv(i){let t=(e,n)=>[n*j(e),.245-.77*n,n*D(e)];for(let e=0;e<14;e++){let n=e*It/14;for(let s of[.275,.214,.145,.084]){let r=t(n,s);for(let o of[-1,1])pt(i,Si[1],r,t(n+o*.266,s-.066),.008,.008,5);pt(i,mm[2],r,t(n+It/14,s),.013,.013,5)}e%2===0&&tt(i,aa[2],...t(n,.278),.047,.036,.047,!0),Kt(i,mm[e%3?2:1],[t(n,.278),t(n+It/14,.278),[0,.207,0]])}nt(i,c0[1],0,.225,0,.059,.063,.046),Ne(i,Si[1],[[0,.24,0],[.081,.3,0],[.134,.269,0],[.101,.206,0],[0,.244,0]],.016)}function Ov(i){let t=q(i,-.079,.077,-.035,-.23);H(t,qr[1],0,0,0,.156,.063,.39);for(let n of[-1,1]){H(t,qr[2],0,0,n*.192,.197,.089,.044);for(let s of[-1,1])H(t,qr[1],s*.074,0,n*.218,.048,.071,.069)}for(let n=-3;n<=3;n++)pt(t,n%2?Si[0]:Si[1],[0,0,n*.04-.02],[0,0,n*.04+.018],.097,.099,10).scale.z=.71;Ne(i,Si[1],[[-.04,.14,.01],[.067,.063,-.092],[.131,.022,-.147],[.194,.019,-.112],[.173,.019,.02]],.008);let e=[[.174,.024,-.036],[.179,.024,.126],[.137,.024,.168],[.078,.024,.158],[.066,.024,.101],[.084,.024,.066]];Ne(i,aa[1],e,.016,.011),pt(i,aa[0],e.at(-1),[.11,.023,.094],.018,.002)}function zv(i){let t=q(i,0,.041,-.024);pt(t,Ts[1],[-.456,0,0],[.468,0,0],.034,.012),pt(t,qr[2],[-.457,0,0],[-.246,0,0],.044,.039);for(let e=0;e<7;e++){let n=-.434+e*.143,s=e<2?.047:.039-e*.003;pt(t,e<2?Ts[1]:qr[3],[n,0,0],[n+.033,0,0],s,s)}Ne(t,Si[0],[[.468,0,0],[.37,-.016,.097],[.177,-.019,.131],[.043,0,.121]],.006),tt(t,c0[1],0,.007,.118,.092,.046,.043,!0),pt(t,Si[0],[0,.007,.118],[.038,.007,.118],.048,.044,9)}function xm(i){for(let t=-1;t<=1;t++){let e=q(i,-.169,.021,0,t*.56);pt(e,o0[2],[0,.01,0],[.385,.033,0],.015,.008);for(let n=1;n<=5;n++){let s=n%2?1:-1,r=q(e,.08+.045*n,.04+.006*n,s*.035,s*-.87);tt(r,o0[n%2?1:0],0,0,0,.066,.019,.041)}for(let n=0;n<4;n++)tt(e,gm[1+n%2],.35+n*.019,.057+n%2*.023,.012*D(n*2),.033)}pt(i,Si[1],[-.16,.036,0],[-.125,.036,0],.038,.041)}function Vv(i){nt(i,pm[1],0,.099,0,.129,.194,.18,14),nt(i,qr[3],0,.112,0,.167,.06,.178,14),nt(i,Si[1],0,.117,0,.176,.021,.18,14),nt(i,pm[2],0,.202,0,.187,.042,.197,14),nt(i,eu,0,.223,0,.163,.007,.163,14);for(let t of[-1,1]){let e=q(i,0,0,0,t*1.47),n=[[.025,.237,.018],[.057,.285,-.026],[.128,.296,-.038],[.185,.251,.004],[.216,.158,.013],[.199,.121,.075],[.161,.134,.107]];Ne(e,Tl[1],n,.037,.021,7);for(let s of n)tt(e,a0[2],...s,.03)}}function tu(i,t,e){let n=e?l0:t?a0:kv,s=q(i,0,.079,0);s.scale.z=t?1.19:1;let r=[[-.214,.026,.024],[-.138,.064,.047],[-.013,.098,.074],[.113,.099,.078],[.195,.071,.06],[.269,.015,.022]];function o([a,c,l],h){return[a,l*D(h*It/12),c*j(h*It/12)]}for(let a=0;a<12;a++)for(let c=1;c<r.length;c++){let l=r[c-1],h=r[c],u=a<2?e?Si[1]:aa[0]:a===2?e?l0[1]:t?a0[1]:aa[1]:a<5?n[1]:n[2];Kt(s,u,[o(l,a),o(l,a+1),o(h,a),o(h,a),o(l,a+1),o(h,a+1)])}for(let a of[-1,1])Kt(s,n[1],[[-.18,.003,0],[-.302,.009,a*.088],[-.277,.016,0]]),pt(s,n[2],[-.2,0,0],[-.302,.009,a*.088],.018,.007);if(Kt(s,n[2],[[-.094,0,-.061],[-.114,.011,-.148],[.045,0,-.08]]),tt(s,Si[0],.168,.054,-.018,.036,.017,.036,!0),tt(s,eu,.174,.069,-.018,.019,.008,.021,!0),e){for(let a=-1;a<=1;a++)Ne(s,qr[3],[[a*.063-.024,.052,-.066],[a*.063,.078,0],[a*.063+.029,.056,.065]],.012,.008);if(t){let a=q(s,.056,.045,.075,-.58);a.scale.setScalar(.49),xm(a)}}else for(let a of t?[-.031,.011]:[0])Ne(s,t?Ts[1]:aa[0],[[-.182,.035,a*.55],[-.081,.068,a],[.03,.078,a],[.117,.077,a]],.008)}function Hv(i){for(let t=0;t<8;t++){let e=q(i,0,.032,0,t*It/8),n=[[0,.054,0],[.121,.022,.014],[.169,.013,.053],[.243,.007,.037],[.249,.001,-.032],[.204,.004,-.044]];Ne(e,Tl[2],n,.049,.013);for(let s of n.slice(1,4))tt(e,Tl[0],s[0],s[1]+.025,s[2],.016)}tt(i,Tl[1],0,.129,-.028,.141,.157,.136,!0);for(let t of[-1,1])tt(i,Ts[1],t*.078,.125,.085,.044,.043,.034,!0),tt(i,eu,t*.078,.129,.114,.032,.015,.013)}function Gv(i){pt(i,Si[1],[-.367,.067,0],[.357,.067,0],.017,.009);for(let t=-1;t<=1;t++){let e=t*.16;tt(i,c0[1],e,.077,0,.087,.079,.117,!0),tt(i,l0[1],e,.131,-.012,.067,.029,.093);for(let n of[-.06,.004,.06])tt(i,Tl[0],e,.154,n,.024,.01,.023);t<1&&H(i,o0[1],e+.078,.069,0,.023,.111,.134)}}var Wv={coin:Fv,rod:zv,line:Ov,net:Bv,bait:Vv,thyme:xm,fish:i=>tu(i,!1,!1),mullet:i=>tu(i,!0,!1),grilled:i=>tu(i,!1,!0),roast:i=>tu(i,!0,!0),octopus:Hv,skewer:Gv,pearl(i){tt(i,gm[2],0,.097,0,.129,.098,.127,!0),tt(i,"#ffb6bd",0,.139,0,.133,.13,.133,!0),tt(i,"#fff5e3",.028,.241,.038,.052,.027,.047,!0)},torch(i){let t=r0(i);t.position.set(-.155,.069,0),t.rotation.z=-gt/2+.063,tt(i,eu,.39,.108,0,.025,.104,.109)}};function Al(i,t,e=0){let n=q(i);return Wv[t](n,e),Ht(n)}function h0(i,t,e){let n=t,s=-1;for(let r of[.66,1.09,1.52,1.93])for(let o=0;o<18;o++){let a=.41+o*2.39996,c=[t[0]+r*j(a),t[1]+r*D(a)];if(!i.clear(t,c))continue;let l=Math.min(...e.map(({point:[h,u]})=>Math.hypot(h-c[0],u-c[1])));if(l>.61)return c;l>s&&(n=c,s=l)}return n}function ym(i,t){let e=new Map,n=new Fr(1,10,7),s=new Re({visible:!1});function r(a,c){let l=a+":"+c;if(!e.has(l)){let h=Al(null,a,c),u=h.children[0];u.geometry.computeBoundingBox();let d=u.geometry.boundingBox,f=d.getSize(Lt()),m=d.getCenter(Lt());u.position.y=-d.min.y;let g=Math.max(.39,f.x),x=Math.max(.38,f.z);ir(h,m.x,.001,m.z,g*1.42,x*1.48);let p=new me(n,s);p.position.set(m.x,.083,m.z),p.scale.set(g*.59,Math.max(.143,f.y*.64),x*.59),h.add(p),e.set(l,h)}return e.get(l)}let o=Array.from({length:28},(a,c)=>{let l=q(i);return l.visible=!1,t("drop"+c,l,{verb:"Take",index:c,reach:.64,kind:"pickup"},["pickup"])});return a=>o.forEach((c,l)=>{let h=a.ground[l],u=c.root;if(u.visible=!!h,!h){u.clear(),c.model=null;return}let d=r(h.id,h.id==="coin"?Qh(h.qty):0);c.model!==d&&(u.clear(),u.add(d.clone()),c.model=d),c.name=Ee[h.id].name+(h.qty>1?" \xD7 "+h.qty:""),c.examine=Ee[h.id].about,c.point=h.point.slice();let[f,m]=c.point,g=Lt(yi(f-.18,m)-yi(f+.18,m),.36,yi(f,m-.18)-yi(f,m+.18)).normalize();u.position.set(f,yi(f,m)+.016,m),u.quaternion.setFromUnitVectors(Lt(0,1,0),g),u.rotateY(.48+.43*D(9*f+5*m))})}function _m(i){let t=null,e=0;function n({spot:c,dish:l,once:h=!1},u=e){let d=Ar(i,c,l);return d?{error:d}:(t={spot:c,dish:l,once:h,tool:c&&La(i,c),start:u,ticks:id(i,c,l)},{})}function s(){t=null}function r(){if(t)return t.spot&&La(i,t.spot)!==t.tool?"Fishing gear changed. Cast again.":Ar(i,t.spot,t.dish)}function o(c){let l=[];for(;e<c;){if(e++,i.tick++,!t||e<t.start+t.ticks)continue;let{spot:h,dish:u,once:d}=t,f=r(),m=f?{error:f}:vo(i,h?{type:"catch",id:h}:{type:"cook",id:u}),g=m.error||r();d||g?s():t.start=e,l.push({...m,finished:!t,reason:h?g:null})}return l}function a(c){return t?Math.max(0,Math.min(1,(c-t.start)/t.ticks)):0}return{start:n,cancel:s,advance:o,progress:a,invalid:r,get job(){return t}}}var El=(i,t)=>i>=-5.27&&i<=vn.east-.42&&t>=vn.north+.42&&t<=vn.south-.42||i>=-9.76&&i<=-5&&Math.abs(t+3.6)<=.91,u0=(i,t)=>i>=-30&&i<=-8.17&&t>=-.03&&t<=17;function Zn(i,t){return Math.atan2(Math.sin(t-i),Math.cos(t-i))}function vm(i){let{x:t,bank:e,crossings:n,halfWidth:s}=Oe;i=i.slice();let r=vn.north;for(let A of[...n,vn.south+s]){let I=A-s;i.push([t,(r+I)/2,e,(I-r)/2]),r=A+s}let o=new Map,a=A=>Math.floor(A/4),c=(A,I)=>A+256*I;for(let A of i){let[I,N,F,O=F]=A;for(let U=a(N-O-.55);U<=a(N+O+.55);U++)for(let Q=a(I-F-.55);Q<=a(I+F+.55);Q++){let B=c(Q,U);o.has(B)||o.set(B,[]),o.get(B).push(A)}}let l=[],h=(A,I)=>o.get(c(a(A),a(I)))??l,u=.25,d=-11,f=vn.north-1,m=Math.ceil((vn.east-d)/u)+2,g=Math.ceil((vn.south-f)/u)+2,x=(A,I)=>Math.round((A-d)/u)+m*Math.round((I-f)/u),p=A=>[A%m*u+d,Math.floor(A/m)*u+f],_=(A,I)=>El(A,I)&&!h(A,I).some(([N,F,O,U])=>U===void 0?(A-N)**2+(I-F)**2<O*O:Math.abs(N-A)<O&&Math.abs(F-I)<U),v=([A,I],[N,F])=>{if(!El(A,I)||!El(N,F))return!1;let O=N-A,U=F-I,Q=O*O+U*U;if(!Q)return _(A,I);if(A<-5.27!=N<-5.27&&Math.abs(I+U*(-5.27-A)/O+3.6)>.91)return!1;for(let[B,rt,at,vt]of Q<=.3?h(A,I):i){if(B+at<Math.min(A,N)||B-at>Math.max(A,N)||rt+(vt??at)<Math.min(I,F)||rt-(vt??at)>Math.max(I,F))continue;let St=B-A,Ut=rt-I;if(vt===void 0){let Z=Math.min(1,Math.max(0,(St*O+Ut*U)/Q));if((St-O*Z)**2+(Ut-U*Z)**2<at*at-1e-10)return!1}else{if(!O&&Math.abs(St)>=at||!U&&Math.abs(Ut)>=vt)continue;let Z=O?(St-Math.sign(O)*at)/O:-1/0,$=U?(Ut-Math.sign(U)*vt)/U:-1/0,k=O?(St+Math.sign(O)*at)/O:1/0,X=U?(Ut+Math.sign(U)*vt)/U:1/0;if(Math.max(0,Z,$)<Math.min(1,k,X)-1e-10)return!1}}return!0},y=new Int8Array(g*m),b=A=>A<0||A>=y.length?!1:(y[A]||(y[A]=_(...p(A))?1:-1),y[A]===1);function S(A){if(_(...A))return A;let I=Math.max(-9.76,Math.min(vn.east,A[0])),N=Math.max(vn.north,Math.min(vn.south,A[1])),F=x(I,N),O=1/0,U=null;function Q(B,rt){if(F%m+B<0||F%m+B>=m)return;let at=F+B+rt*m;if(!b(at))return;let vt=p(at),St=Math.hypot(vt[0]-I,vt[1]-N);St<O&&(O=St,U=vt)}for(let B=0;B<Math.max(g,m)&&B*u<=O+u;B++){for(let rt=-B;rt<=B;rt++)Q(rt,B),Q(rt,-B);for(let rt=1-B;rt<B;rt++)Q(B,rt),Q(-B,rt)}return U}let T=[1,-1,m,-m,m+1,m-1,-m-1,-m+1],E=new Uint8Array(y.length),M=new Uint8Array(y.length);function w(A,I){if(I=S(I),!I||!_(...A))return[];if(v(A,I))return[I];let N=$=>Math.hypot($[0]-I[0],$[1]-I[1]),F=$=>{if(($[0]-Oe.x)*(I[0]-Oe.x)>=0)return N($);let k=1/0;for(let X of Oe.crossings){let ft=_t=>Math.hypot(_t[0]-Oe.x,Math.max(0,Math.abs(_t[1]-X)-Oe.halfWidth));k=Math.min(k,ft($)+ft(I))}return k},O=x(...A),U=new Map,Q=[];function B($){U.set($.h,$);let k=Q.length;for(;k;){let X=k-1>>1;if(Q[X].score<=$.score)break;Q[k]=Q[X],k=X}Q[k]=$}function rt(){let $=Q[0],k=Q.pop();if(Q.length){let X=0;for(;X*2+1<Q.length;){let ft=X*2+1;if(ft+1<Q.length&&Q[ft+1].score<Q[ft].score&&ft++,Q[ft].score>=k.score)break;Q[X]=Q[ft],X=ft}Q[X]=k}return $}B({h:O,cost:0,score:0,p:A});let at=O,vt=N(A);for(;Q.length;){let $=rt(),{h:k,p:X}=$;if(U.get(k)!==$)continue;let ft=N(X);if(ft<vt&&(vt=ft,at=k),ft<u*.75&&v(X,I)){at=k;break}for(let _t=0;_t<8;_t++){let ht=k+T[_t],Ft=1<<_t;if(!b(ht))continue;let ot=p(ht),P=$.cost+(k===O?Math.hypot(ot[0]-X[0],ot[1]-X[1]):u*(_t<4?1:Math.SQRT2));if(!((U.get(ht)?.cost??1/0)<=P+1e-7)){if(k===O){if(!v(X,ot))continue}else if(M[k]&Ft||(M[k]|=Ft,v(X,ot)&&(E[k]|=Ft)),!(E[k]&Ft))continue;B({h:ht,from:k,p:ot,cost:P,score:P+1.16*F(ot)})}}}let St=[];for(let $=at;$!==O;$=U.get($).from)St.unshift(U.get($).p);v(U.get(at).p,I)&&St.push(I);let Ut=[],Z=A;for(;St.length;){let $=St.length-1;for(;$>0&&!v(Z,St[$]);)$--;Ut.push(Z=St[$]),St.splice(0,$+1)}return Ut}return{free:_,route:w,clear:v,nearest:S}}var jr=600,nu=1.64,iu=3.92,Jr=[-9.32,-3.075],la=18,f0=21,Yr=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),Zr=(i,t)=>Math.atan2(t[0]-i[0],t[1]-i[1]),Mm=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e];function Xv(i,t,e,n,s){let r=[],o=0,a=i;for(let d of t){let f=Yr(a,d);f<1e-7||(r.push({a,b:d,from:o,d:f}),o+=f,a=d)}if(!r.length)return null;e=Math.min(e,Math.sqrt(2*la*o));let c=Math.min(n,Math.sqrt((2*o+e*e/f0)/(1/f0+1/la))),l=Math.abs(c-e)/f0,h=Math.max(0,(o-(e+c)*l/2-c*c/(2*la))/c),u=l+h+c/la;return{steps:r,length:o,speed:e,peak:c,start:s,ramp:l,cruise:h,duration:u}}function bm(i,t){let e=i.find(n=>t<n.from+n.d);return e?Mm(e.a,e.b,(t-e.from)/e.d):i.at(-1).b}function qv(i,t){let{steps:e,length:n,start:s,duration:r,peak:o,ramp:a,cruise:c}=i,l=(t-s)/1e3,h,u;if(l>=r)return{point:e.at(-1).b,speed:0,d:n,heading:Zr(e.at(-1).a,e.at(-1).b)};l<a?(h=i.speed+(o-i.speed)*l/a,u=(h+i.speed)*l/2):l<a+c?(h=o,u=(o+i.speed)*a/2+o*(l-a)):(h=la*(r-l),u=n-h*h/(2*la));let d=bm(e,u);return{point:d,speed:h,d:u,heading:Zr(d,bm(e,u+.11*h+.02))}}function Yv(i,t,e){let{point:n,reach:s=.94,landing:r}=e;if(r){let h=i.route(t,r);return Yr(h.at(-1)??t,r)<.19?h:null}let o=Zr(n,t),a=[];Yr(t,n)<=s+.18&&Yr(t,n)>s-.24&&a.push(t);for(let h=0;h<20;h++){let u=o+Math.ceil(h/2)*(h%2?-1:1)*Math.PI/10,d=[n[0]+s*Math.sin(u),n[1]+s*Math.cos(u)];i.free(...d)&&a.push(d)}let c=a.filter(h=>e.solid||i.clear(h,Mm(n,h,.56))),l=c.find(h=>i.clear(t,h));if(l)return[l];for(let h of c){let u=i.route(t,h);if(Yr(u.at(-1)??t,h)<=.12)return u}return null}function Sm(i,t,e=[0,.29]){let n={at:0,point:e,heading:-.05,speed:0,metres:0,running:!1,route:null,action:null,focus:null},s=[],r=0,o=n;function a(d,f){if(!d.route)return{...d,at:f};let{point:m,speed:g,d:x,heading:p}=qv(d.route,f),_=d.action?.point,v=_?Zn(p,Zr(m,_)):0,y=Math.max(0,1-(d.route.length-x)/.23);return{...d,at:f,point:m,speed:g,metres:d.route.base+x,route:g===0&&f>d.route.start?null:d.route,heading:p+v*y}}function c(d,f,m,g=d.running){let x=d.speed;f.length&&(x*=Math.max(0,Math.cos(Zn(d.heading,Zr(d.point,f[0])))));let p=Xv(d.point,f,x,g?iu:nu,d.at);return p&&(p.base=d.metres),{...d,action:m,running:g,route:p,speed:p?x:0,focus:m?.id??null,heading:p?Zr(d.point,f[0]):m?Zr(d.point,m.point):d.heading}}function l(d,f,m){switch(f.type){case"pace":{if(typeof f.running!="boolean")return null;if(!d.route)return{...d,running:f.running};let g=d.route.steps.filter(x=>x.from+x.d>d.metres-d.route.base+1e-7).map(x=>x.b);return c(d,g,d.action,f.running)}case"walk":return!Array.isArray(f.point)||f.point.length!==2||!f.point.every(Number.isFinite)?null:c(d,i.route(d.point,f.point),null);case"act":{let g=t.get(f.id);if(!g?.verbs.includes(f.verb))return null;let x={id:f.id,verb:f.verb,point:m},p=Yv(i,d.point,{...g,point:m});return p&&c(d,p,x)}case"stop":return c(d,[],null);case"release":return{...d,focus:null};default:return null}}function h(d){let f=d.type==="act"?t.get(d.id)?.point.slice():void 0,m=l(o,d,f);return m?(s.push({at:r,input:{...d,point:d.point?.slice()},observed:f}),o=m,!0):!1}function u(d){r+=d;let f=[];for(;r+1e-7>=n.at+jr;){let m=n.at+jr;for(let g of s)n=a(n,g.at),n=l(n,g.input,g.observed)??n;if(s=[],n=a(n,m),!n.route&&n.action){let g=n.action,x=t.get(g.id);x&&Yr(x.point,g.point)<.15&&Yr(n.point,x.landing??x.point)<=(x.landing?.2:(x.reach??.94)+.2)?f.push({...g,tick:m/jr}):(n.focus=null,f.push({verb:"miss"})),n.action=null}o=n}return o=a(o,r),f}return{send:h,advance:u,get view(){return o},get snapshot(){return n}}}var sr={skin:["#f2ba86","#cf8350","#b66a3e","#935138","#653a2a","#42291f"],hair:["#291f20","#4c2a20","#9e4c29","#da9b40","#c8b5a4","#f4e8ca"],scarf:["#ac2f20","#cf8020","#196d70","#304a83","#73335c","#282732","#698040","#f4e3ba"],cloth:["#e9c997","#d49956","#538493","#494767","#914636","#4e6047","#a97789","#403438"]},wm=[{name:"Lean",height:1.091,torso:.843,cranium:1.144,shoulder:.15,waist:.113,depth:.109,hips:.124,arm:.565,leg:.644,head:.534,neck:.077},{name:"Classic",height:1,torso:.855,cranium:1.108,shoulder:.202,waist:.149,depth:.134,hips:.168,arm:.901,leg:.881,head:.686,neck:.084},{name:"Broad",height:.858,torso:.899,cranium:1.063,shoulder:.355,waist:.239,depth:.181,hips:.244,arm:1.516,leg:1.225,head:.986,neck:.068}],Tm=[{name:"Attic",jaw:1,nose:1,brow:1,smile:1},{name:"Island",jaw:.83,nose:.71,brow:.67,smile:.56},{name:"Highland",jaw:1.13,nose:.9,brow:1.2,smile:-.22},{name:"Coastal",jaw:.91,nose:1.18,brow:.86,smile:.1}],Am=[{name:"Courier",top:"linen",neck:"shawl",bag:!0},{name:"Local",top:"linen"},{name:"Traveler",top:"linen",neck:"mantle"},{name:"Artisan",top:"apron"},{name:"Steward",top:"bordered",neck:"sash"}],Em=[{name:"Sandals",part:"straps"},{name:"Buskins",part:"boots"},{name:"Low sandals",part:"low"}],li={form:["Masculine","Feminine"],build:wm.map(i=>i.name),face:Tm.map(i=>i.name),style:["Curls","Crop","Knot","Waves","Shaved","Twists"],beard:["None","Goatee","Full","Stubble"],outfit:Am.map(i=>i.name),shoes:Em.map(i=>i.name)},rr={...Object.fromEntries(Object.keys({...li,...sr}).map(i=>[i,0])),build:1,skin:1};function Cm(i={}){let t={...rr};for(let[s,r]of Object.entries({...li,...sr}))Number.isInteger(i[s])&&r[i[s]]&&(t[s]=i[s]);let e=Object.fromEntries(Object.entries(sr).map(([s,r])=>[s,r[t[s]]])),n={...wm[t.build]};return t.form&&(n.height*=.963,n.shoulder*=.855,n.waist*=.905,n.arm*=.872,n.hips*=1.072),{look:t,colors:e,fit:n,features:Tm[t.face],clothing:Am[t.outfit],footwear:Em[t.shoes].part}}function Rm(i,{pick:t,choose:e,options:n,hover:s,drag:r,zoom:o,dismiss:a}){let c=new Map,l=!1,h,u=null;function d(){s(null),u=null}i.onwheel=g=>{g.preventDefault(),d(),a();let x=g.deltaY*(g.deltaMode===1?20:g.deltaMode===2?innerHeight:1);o(Math.exp(Math.max(-250,Math.min(250,x))*.0016))},i.oncontextmenu=g=>g.preventDefault(),i.onpointerdown=g=>{d(),a(),clearTimeout(h);let{pointerId:x,clientX:p,clientY:_}=g;i.setPointerCapture(x),c.set(x,{x:p,y:_}),l=c.size>1||g.button===1,!l&&g.pointerType!=="mouse"&&(h=setTimeout(()=>{l=!0,n(t(p,_,!0),p,_)},440))};function f(){let[g,x]=c.values();return Math.hypot(g.x-x.x,g.y-x.y)}i.onpointermove=g=>{let{clientX:x,clientY:p}=g,_=c.get(g.pointerId);if(!_){g.pointerType==="mouse"&&(u={x,y:p},s(t(x,p),x,p));return}let v=x-_.x,y=p-_.y;if(!l&&Math.hypot(v,y)<(g.pointerType==="mouse"?5:9))return;l=!0,clearTimeout(h);let b=c.size===2?f():0;_.x=x,_.y=p,c.size===1?(i.style.cursor="grabbing",r(v,y)):b&&f()&&o(b/f())},i.onpointerleave=d,i.onpointercancel=i.onlostpointercapture=g=>{c.delete(g.pointerId)&&(clearTimeout(h),l=!0,i.style.cursor="")},i.onpointerup=g=>{if(clearTimeout(h),!c.delete(g.pointerId)||(i.style.cursor="",l))return;let x=g.clientX,p=g.clientY,_=t(x,p,g.pointerType!=="mouse");g.button===2?n(_,x,p):g.button===0&&e(_[0])};let m=0;return function(x){u&&x-m>.09&&(s(t(u.x,u.y),u.x,u.y),m=x)}}function Im(i,{title:t,hint:e,primary:n,actions:s,menu:r,tip:o,confirmTouch:a}){i.setAttribute("aria-label",e),i.setAttribute("aria-haspopup","true");let c=!1,l,h,u=!1,d=()=>clearTimeout(l),f=m=>{if(d(),c)return;c=!0;let g=i.getBoundingClientRect();r(s(),m.clientX||g.left+g.width/2,m.clientY||g.top+g.height/2,t)};i.onpointerdown=m=>{d(),c=!1,u=m.pointerType!=="mouse",h=m,u&&(l=setTimeout(()=>{i.isConnected&&f(m)},440))},i.onpointerup=i.onpointercancel=d,i.onpointermove=m=>{m.pointerType==="mouse"&&!m.buttons&&o(e,m.clientX,m.clientY),h&&Math.hypot(h.clientX-m.clientX,h.clientY-m.clientY)>9&&d()},i.onpointerleave=()=>{d(),o(null)},i.oncontextmenu=m=>{m.preventDefault(),f(m)},i.onclick=m=>{m.detail||(c=!1),!c&&(o(null),n&&!(a&&u)?n():f(m))}}var ee="#24161b",un="#582822",Ye="#fff7ce",Lm=i=>wl[i]||i==="pearl"?"url(#@"+i+")":i,oe=(i,t,e=ee,n=2.5)=>'<path d="'+i+'" fill="'+Lm(t)+'" stroke="'+e+'" stroke-width="'+n+'"/>',On=(i,t)=>oe(i,t,"none"),Rt=(i,t,e=1.7)=>oe(i,"none",t,e),$r=(i,t,e,n,s,r="none",o=2)=>'<ellipse cx="'+i+'" cy="'+t+'" rx="'+e+'" ry="'+n+'" fill="'+Lm(s)+'" stroke="'+r+'" stroke-width="'+o+'"/>',ge=(i,t,e,n,s,r)=>$r(i,t,e,e,n,s,r),tn=(i,t)=>'<g transform="'+i+'">'+t+"</g>",Rl=(i,t)=>Array.from({length:i},(e,n)=>t(n)).join(""),su=(i,t,e)=>tn("translate("+i+" "+t+") scale("+e+")",On("M0 -1 .21 -.24 .86 0 .21 .21 0 1 -.2 .21 -.86 0 -.2 -.24Z",Ye));function Zv(i){let t=Rl([0,2,4,6][i],n=>tn("translate(0 "+n*-5+")",oe("M5 43V49C6 58 41 58 41 49V43Z","bronze")+Rt("M10 48v3m4-2v3m5-2v3m6-2v2","#ffcd59",2)+$r(23,43,18,6,"brass",un,1.6)+Rt("M9 43Q17 36 36 41",Ye))),e=ge(0,1,20,"bronze",ee,2.6)+ge(-1,-1,19,"brass",un,1.4)+ge(-1,-1,14.8,"bronze","#ffe585",1.6)+ge(-2,-2,13.6,"brass","#9a501b",1.4)+oe("M-13 2Q-10 -6 -4 -7L-5 -11Q1 -11 3 -7Q8 -6 9 0L12 -3 11 4 6 7 7 2Q3 -2 1 0L-3 5 -4 1 -9 1 -13 3Z","#ffec91","#a6561e",1.7)+ge(-7,-3,1.15,"#864318")+Rt("M-11 7Q-4 10 3 8","#b46524",1.8)+Rt("M-18 -4Q-15 -16 -5 -18",Ye,2.1)+su(-13,-13,5);return t+tn(i?"translate(41 37) rotate(-18) scale(.91)":"translate(32 32) rotate(-16) scale(1.31)",e)}var Dm=oe("M7 36C2 23 15 20 11 11Q17 12 18 18C24 11 23 9 22 3C36 10 35 21 32 24Q40 20 40 16C48 33 39 44 26 45Q14 47 7 36Z","#e7431d")+On("M10 34Q10 28 15 24L17 28C18 21 29 18 26 10Q35 19 27 30Q34 29 39 24Q39 42 24 44Q12 44 10 34Z","#ff9722")+On("M16 38Q15 32 24 24Q23 30 27 32L32 29Q33 42 24 44Z","#ffdf44")+On("M19 40 24 33 27 41 24 44Z",Ye)+ge(37,9,2,"#ffb33b")+ge(7,19,1.5,"#fff387"),jv=tn("rotate(40 32 32)",oe("M27 19 38 19 36 62 32 66 27 63Z","ash")+Rt("M30 37 30 61","#eda354",2)+Rl(4,i=>tn("translate(0 "+4*i+")",oe("M26 40 38 37 38 41 26 44Z",i%2?"bronze":"ash",ee,1.35)))+oe("M25 56 38 53 38 58 26 61Z","brass",un,1.6)+oe("M20 15 44 15 40 30 36 35 27 35 23 31Z","ash")+tn("translate(18 -9) scale(.61 .7)",Dm)+oe("M20 17Q30 21 44 17L43 23Q32 26 21 23Z","bronze",ee,2)+oe("M23 26Q31 29 41 26L40 31 24 31Z","brass",ee,2)+Rt("M25 20 32 21M27 28 32 29",Ye)),Jv=Rt("M19 33C33 10 55 12 54 36",ee,5)+Rt("M19 33C33 10 55 12 54 36","#ffdd90",2.4)+tn("translate(26 26) rotate(37)",oe("M-15 -23 -7 -25 -6 -20 7 -20 9 -25 16 -24 15 -14 11 -11 11 11 15 14 16 24 8 24 6 20 -6 20 -7 25 -15 24 -16 14 -11 11 -11 -12 -15 -14Z","ash")+Rt("M-12 -20V-16L-9 -14 M-12 20V15L-6 10","#ffcb75",2.4)+Rl(6,i=>tn("translate(0 "+(i*4.4-11)+")",oe("M-14 -1Q-16 -6 -8 -5L11 -2Q16 -1 13 4L-11 1Z","flax","#834621",1.3)+Rt("M-11 -3 -3 -2",Ye,1.4)))+Rt("M-7 12 5 -12","#9c622e",4)+Rt("M-7 11 5 -12","#ffe4a4",2.3))+oe("M51 37H57V46C56 65 31 63 32 46L34 39 43 48 37 48Q42 59 50 49Z","iron",ee,2.2)+Rt("M54 41Q56 56 43 57","#eefaf7",1.9)+ge(54,35,4.5,"brass",ee,2)+ge(54,35,1.8,ee),$v=Rt("M54 8 49 42",ee,4)+Rt("M54 8 49 42","#ffe3a3",1.9)+oe("M5 54Q19 17 53 5L56 8Q26 24 13 60Z","brass")+Rt("M20 32Q34 14 53 7",Ye,1.8)+Rt("M23 27 28 31M35 16 38 20M45 10 47 13",un,3.4)+oe("M4 54 15 36 23 41 13 61 5 59Z","ash")+Rt("M7 50 15 54M13 39 21 44M11 44 16 47","#ffcb60",2.6)+tn("rotate(10 49 44)",Rt("M49 29V59",ee,5)+Rt("M49 29V59","#edbc59",2)+$r(49,44,7,11,"wine",ee,2.5)+On("M42 43Q43 33 49 33Q55 33 56 43Z","flax")+Rt("M43 45H55",Ye,2)+ge(46,39,2,"white")),Kv=oe("M30 14C26 19 16 35 5 42Q9 56 38 57L58 47C47 41 42 27 37 15Z","jade")+On("M12 45 29 40 35 22 45 44 56 46 43 54 28 56Z","#1d515f")+Rt("M16 33 37 55M24 24 49 49M35 20 50 40M44 30 20 51M38 23 11 43M51 39 34 56","#ffdb8c",2.2)+Rt("M7 42Q30 60 57 45",ee,7)+Rt("M7 42Q30 60 57 45","#de933e",3.6)+[[8,44],[19,51],[33,54],[47,53],[56,47]].map(([i,t])=>ge(i,t,4.8,"iron",ee,2)+ge(i-1,t-1.5,1.6,Ye)).join("")+Rt("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18",ee,6)+Rt("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18","#ffd27a",3)+oe("M26 13 39 12 40 19 26 21Z","wine",ee,2)+Rt("M28 15 36 14","#ff9163"),Pm=tn("rotate(36 32 32)",Rt("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25",ee,5)+Rt("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25","#baa64d",2.9)+[[30,42,-60],[34,46,54],[36,35,18],[23,35,-42],[27,29,-4],[41,33,56],[18,30,-76],[32,23,-41],[33,19,40],[45,25,-4]].map(([i,t,e])=>tn("translate("+i+" "+t+") rotate("+e+")",oe("M0 1Q-11 -8 0 -19Q11 -10 0 1Z","pine","#1b3527",1.9)+Rt("M-1 -5 0 -15","#c9eb8c",1.7))).join("")+[[31,6],[15,18],[44,15]].map(([i,t])=>tn("translate("+i+" "+t+")",ge(0,0,4,"plum",ee,1.3)+ge(-3,5,4,"plum",ee,1.3)+ge(3,4,3,"#f7aada",ee,1.1)+ge(-1,2,1.7,Ye))).join("")+oe("M24 47 39 44 38 51 26 54Z","bronze",un,1.9)+Rt("M26 49 35 47",Ye,1.8));function d0(i){return Rt(i,ee,10)+Rt(i,"#b83c3e",7)+tn("translate(-.65 -1)",Rt(i,"#ff895e",5))+'<g stroke-dasharray="1 4">'+Rt(i,"#a64031",6)+"</g>"+tn("translate(-1 -2)",Rt(i,"#ffc787",1.6))}var Qv=oe("M11 26H52Q62 45 45 56Q31 62 17 56Q3 46 11 26Z","bronze")+On("M13 32Q21 56 44 53L40 56Q9 62 10 33Z","#873025")+Rt("M10 40Q28 47 53 40","#663224",6)+Rt("M10 40Q28 47 53 40","#ffe598",2.3)+$r(31,26,24,10,"bronze",ee,2.5)+$r(31,24,22,8,ee,"#ffbf6f",2)+d0("M13 24C18 4 38 8 40 23")+d0("M24 24C39 8 58 21 51 36Q48 41 44 37")+d0("M8 46C-1 18 22 14 28 26");function Cl(i,t){let e=t?"bronze":i?"reef":"sea",n=t?"roast":i?"reef":"iron";return tn("translate(32 32) rotate(-39)",oe(i?"M-8 -7 -5 -20 9 -10 18 -11 12 -4 -7 -1M-13 5 -14 14 0 9M5 9 7 17 15 8":"M-9 -6 -8 -15 6 -8M-8 6 -13 12 0 8",e,ee,2.2)+oe("M-19 -2 -35 -11 -31 0 -35 11 -19 3Z",e,ee,2.4)+Rt("M-31 -6 -23 0 -31 6",i?"#ffca62":"#b2dbe1",1.5)+oe(i?"M-24 -3C-8 -11 12 -23 28 -8L34 1Q22 18 0 12L-24 3Z":"M-24 -2Q9 -24 34 -1L33 2Q8 19 -24 2Z",n)+On(i?"M-23 -2Q15 -24 32 -1Q4 -12 -23 2Z":"M-23 -1Q11 -22 33 0Q9 -7 -22 2Z",t?"#a54524":i?"#c23c30":"sea")+On(i?"M-18 3Q13 10 30 2Q14 20 -18 3":"M-14 3Q13 6 29 3Q13 14 -14 3",t?"#ffd676":"#ffefd0")+(t?Rt("M-11 -4 -8 5M-3 -7 1 7M6 -8 10 6","#72301f",3.3)+Rt("M-9 -4 -7 2M-1 -6 2 4M8 -7 11 4","#ffe692",1.5):i?Rt("M-18 -2Q-4 -6 13 -6M-19 1Q2 -2 12 -1","#ffdf63",2.1)+Rt("M30 5q-2 10 -12 11M31 5q0 9 -6 12","#f5aa52",1.9):Rt("M-16 -2Q0 -9 14 -7","#79ecff",2.8)+Rt("M-12 0 10 -3","#fffde8",2.1)+Rl(5,s=>ge(-10+s*5,1.9,1.1,"#578189")))+oe("M13 -8Q9 0 16 8L20 7Q13 2 15 -7",t?"#ffc76d":Ye,i||t?un:"#294556",1.3)+oe("M11 1 -1 9 3 3Z",e,i||t?un:"#284763",1.5)+ge(23,-2,5.3,t?"#ffc15a":Ye,ee,1.4)+ge(23.5,-2,3.4,"#17202c")+ge(22,-3.2,1.3,"white")+Rt("M29 2 33 1",ee,1.6)+Rt("M-5 "+(i?"-10Q6 -15 16 -13":"-8Q5 -12 14 -9"),Ye,1.6))}var t3=["M24 30C3 22 1 40 12 37","M40 31C59 23 62 41 52 37","M26 33C-3 42 14 60 19 49","M39 33C65 46 49 55 46 48","M30 33C17 55 30 62 31 53","M34 33C35 53 48 60 51 56"].map((i,t)=>Rt(i,ee,10)+Rt(i,t<2?"#b84056":"#e16464",6.4)+tn("translate(-.5 -1.3)",Rt(i,"#ffad81",2))).join("")+oe("M19 28C8 9 24 1 34 4Q55 10 45 29Q48 41 33 41Q17 42 19 28Z","rose")+On("M18 25Q15 9 32 7Q19 16 22 26Z","#ffa473")+Rt("M21 16Q25 9 32 10","#ffdfb6",3)+[23,39].map(i=>ge(i,29,5.3,"brass","#662438",2)+$r(i,29,3.6,1.9,ee)+ge(i-1,28,1,Ye)).join("")+[[28,14],[33,13],[19,21],[43,19],[16,42],[12,46],[41,46],[26,50],[53,44]].map(([i,t])=>ge(i,t,1.6,"#ffc399")).join(""),e3=ge(31,34,22,"pearl",ee,3)+Rt("M12 36Q11 21 25 16","#fff6da",2.6)+On("M17 44Q30 58 48 42Q34 62 17 44","#ffc49b")+$r(24,25,6,5,"white")+ge(18,34,2,Ye)+su(48,12,10)+su(56,22,4),n3=tn("translate(32 32) rotate(42)",oe("M-3 36V-28L0 -38 3 -28 3 36Z","flax")+Rl(3,i=>tn("translate(0 "+(i*17-19)+") rotate("+(i%2?-9:6)+")",oe("M-11 5 -16 0 -13 -7 -4 -9 9 -7 15 -3 13 6 6 10 -6 9Z","wine")+On("M-14 0 -12 -6 -4 -8 9 -6 13 -2 5 2 -9 3Z","roast")+Rt("M-10 -4 -5 -5 2 -4",Ye,1.8)+Rt("M-7 5 -5 8M1 4 3 8M8 2 10 5","#72232a",2.3)+ge(-9,0,2,"#ffbea1",un,1)+ge(-3,0,1.7,"#ffc994",un,.9)+(i<2?On("M-6 9 -13 5 0 7 13 3 9 10Z","pine"):"")))),Um=[0,1,2,3].map(Zv),i3={coin:Um[2],torch:jv,line:Jv,rod:$v,net:Kv,bait:Qv,thyme:Pm,fish:Cl(!1,!1),mullet:Cl(!0,!1),octopus:t3,pearl:e3,grilled:Cl(!1,!0),roast:Cl(!0,!0)+tn("translate(25 30) scale(.51)",Pm),skewer:n3},Nm=Object.fromEntries(Object.entries(wl).map(([i,t])=>[i,'<linearGradient id="@'+i+'" x1=".18" y1="0" x2=".61" y2="1">'+t.map((e,n)=>'<stop offset="'+[0,.31,.72,1][n]+'" stop-color="'+e+'"/>').join("")+"</linearGradient>"]));Nm.pearl='<radialGradient id="@pearl" cx=".38" cy=".29" r=".74"><stop stop-color="#fffef3"/><stop offset=".29" stop-color="#ffe5db"/><stop offset=".57" stop-color="#f7a3a2"/><stop offset=".82" stop-color="#a05680"/><stop offset="1" stop-color="#e0a4d8"/></radialGradient>';var s3=Rt("M19 24V13Q19 5 32 5T45 13V24",ee,10)+Rt("M19 24V13Q19 5 32 5T45 13V24","#ce7e3f",5)+Rt("M22 8Q27 4 39 7",Ye,2)+oe("M7 23Q13 12 51 17L58 48 52 56 12 58 5 52Z","ash",ee,3)+oe("M11 25H51L50 53Q36 58 13 54Z","bronze",un,2)+Rt("M16 41V51L44 50","#f9ae5a",2)+oe("M6 18Q25 11 55 17L52 35Q30 46 7 34Z","bronze",ee,3)+Rt("M11 20Q25 16 49 19","#ffe299",2.4)+oe("M26 15H37L36 47 31 52 26 47Z","ash",un,2)+oe("M21 29H41V42H21Z","brass",ee,2.6)+Rt("M27 35H35",un,4)+ge(13,29,2.2,Ye)+ge(46,29,2.2,Ye),r3=oe("M14 8 23 4Q33 16 41 4L51 9 57 24 48 32 50 53 32 60 13 53 16 32 6 23Z","bronze",ee,3)+oe("M18 6Q32 20 46 6L44 18 32 26 20 18Z",ee,un,2)+oe("M14 8 21 5Q21 14 32 20Q44 13 43 5L51 9Q48 18 56 25L48 34 32 31 15 34 7 25Q16 20 14 8Z","brass")+On("M32 21 30 29 10 29 15 33 32 30 47 34 53 28 34 29Z","#924423")+Rt("M12 25 18 19 25 23M37 22 45 19 48 22",Ye,2.7)+Rt("M16 37 32 42 48 37M16 45 32 50 48 45",un,5)+Rt("M16 36 32 41 48 36M16 44 32 49 48 44M16 52 32 57 48 52","#ffcf72",2.8),o3=oe("M12 9Q19 5 33 9L30 32Q35 37 50 40Q61 44 56 54L48 58 7 56 6 44 12 32Z","ash",ee,3)+oe("M7 46Q31 51 57 47L56 54 48 58 7 56Z","bronze")+Rt("M12 16 32 16M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48",un,7)+Rt("M12 15 32 15M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48","#eca052",4)+ge(21,36,4,"brass",un,1.8)+Rt("M9 50Q31 55 54 51","#ffda89",2),a3=oe("M13 6H53Q60 7 59 20H9Q5 8 13 6Z","ash",ee,3)+oe("M12 6H53Q44 7 49 33T40 57H11Q20 54 15 29T12 6Z","flax",ee,3)+oe("M6 44H37Q35 53 42 57H10Q3 57 6 44Z","bronze",ee,2.6)+Rt("M21 16H40M22 23H41M23 30H33","#9b4d2b",3)+oe("M40 40 35 61 45 57 53 61 52 42Z","wine")+ge(46,41,11,"wine",ee,2.3)+ge(46,41,7,"#98282b","#ff9b46",2.4)+su(46,41,5),l3=oe("M5 13 23 5 40 12 57 6 59 51 42 59 24 52 6 59Z","flax",ee,3)+On("M7 37 16 27 27 29 39 37 48 31 57 17 58 50 42 58 23 50 7 57Z","jade")+Rt("M23 7 24 52M40 13 42 57","#66492d",2.6)+Rt("M8 35 16 26 27 29 38 36 48 30","#fff9ce",2.2)+Rt("M14 21 22 24 33 18 46 33","#833d27",2.5)+Rt("M39 28 53 42M39 42 53 28","#8a2422",7)+Rt("M39 27 53 41M39 41 53 27","#f56037",3),c3=["wine","jade","brass"].map((i,t)=>tn("translate("+(6+t*18)+" 0)",oe("M0 54V"+(33-t*13)+"h14V54Z",i,ee,2.8)+Rt("M3 50V"+(36-t*13)+"h8",Ye,1.9))).join("")+oe("M4 53H60L56 59H6Z","bronze",ee,2),h3=ge(32,32,27,"brass",ee,3)+ge(32,32,22,"jade",un,2.5)+Rt("M23 24C23 11 42 11 42 23C42 31 31 30 31 37",ee,10)+Rt("M23 23C23 10 42 10 42 22C42 30 31 29 31 36",Ye,6)+ge(31,46,4.6,Ye,ee,1.9),u3=tn("translate(-1 9) scale(1 .83)",Cl(!1,!1))+Rt("M6 50Q11 45 18 50T30 50T42 50T55 50",ee,7)+Rt("M6 49Q11 44 18 49T30 49T42 49T55 49","#70ded7",4),f3=tn("translate(5 1) scale(1.12 1.11)",Dm)+Rt("M10 46 54 56M54 46 10 56",ee,10)+Rt("M10 46 54 56M54 46 10 56","#c17939",5)+ge(10,55,4,"brass",un,1.6)+ge(54,55,4,"brass",un,1.6),d3={...i3,bag:s3,gear:r3,sandals:o3,journalOpen:a3,places:l3,skills:c3,info:h3,Fishing:u3,Cooking:f3},p3=0;function ru(i,t){let e=i==="coin"&&t!=null?Um[Qh(t)]:d3[i];if(typeof e!="string")throw Error("Missing icon "+i);let n=new Set(Array.from(e.matchAll(/#@(\w+)/g),r=>r[1]));return('<svg aria-hidden="true" viewBox="0 0 64 64"><defs>'+Array.from(n,r=>Nm[r]).join("")+'</defs><g stroke="none" stroke-linecap="round" stroke-linejoin="round">'+e+"</g></svg>").replaceAll("@","obol"+ ++p3+"-")}var jn=i=>document.getElementById(i);function yn(i,t,e,n){let s=document.createElement(t);return s.className=e,n&&(s.textContent=n),i.append(s),s}function m3(i,t,e,n=""){let s=yn(i,"button",n,t);return s.onclick=e,s}function or(i,t,e){let n=yn(i,"span","mini");n.innerHTML=ru(t,e)}function km({account:i,world:t,player:e,travel:n,choose:s,say:r,away:o,clear:a,journal:c,menu:l,tip:h}){let u=i.life,d=jn("ledger"),f=jn("pages"),m=jn("exchange"),g=jn("stock"),x=jn("receipt"),p=_m(u),_=null,v=null,y=null,b=Array.from(jn("tabs").children),S={info:jn("help"),journalOpen:jn("journal"),gear:jn("equipment")},T=window.matchMedia("(max-width: 720px), (max-height: 500px)"),E=[];for(let G of u.ground){let W=t.nav.nearest(G.point)??[0,.29];G.point=E.some(({point:[et,Mt]})=>Math.hypot(et-W[0],Mt-W[1])<.14)?h0(t.nav,W,E):W,E.push(G)}t.sites.sync(u);function M(){return v?(a(),m.hidden=!0,v=null,_==="bag"&&ot(),h(null),!0):!1}function w(G){a(),T.matches&&G!=="bag"&&M(),_=G,y=null,d.hidden=!_,d.dataset.tab=G||"";for(let W of b)W.setAttribute("aria-expanded",W.id===_);for(let[W,et]of Object.entries(S))et.hidden=W!==_;f.hidden=!!S[_],d.scrollTop=0,ot()}function A(){return _?y!==null?(y=null,ot(),!0):(w(null),!0):!1}for(let G of b)G.innerHTML=ru(G.id),G.title=G.getAttribute("aria-label"),G.setAttribute("aria-controls","ledger"),G.onclick=()=>w(_===G.id?null:G.id);function I(G){v=G,w("bag"),m.hidden=!1,x.textContent="",g.scrollTop=0,Ft()}jn("putAway").onclick=M;function N(G){let W=vo(u,G);if(!W.error){let Mt=p.invalid();Mt&&(F(),r(Mt)),i.save(),t.sites.sync(u)}let et=!!G.shop;return W.error&&et?x.textContent=W.error:(x.textContent="",(W.error||W.text)&&r(W.error||W.text,null,et?"Trade":"Game")),bt(),W}function F(){return p.job?(p.cancel(),_==="skills"&&ot(),!0):!1}function O(G,W,et=!1){let{error:Mt}=p.start({spot:G,dish:W,once:et},n.snapshot.at/jr);if(Mt){W?x.textContent=Mt:r(Mt);return}M(),_==="skills"&&ot()}function U({id:G,verb:W}){W==="fish"&&O(G),W==="trade"&&I(G),W==="cook"&&I("hearth"),W==="pickup"&&N({type:"pickup",index:t.targets.get(G).index})}function Q(G){if(G.error)r(G.error);else{i.save();let W=G.caught||G.cooked,et=G.quantity??1,Mt=Ee[W],ut=Mt.name.toLowerCase(),yt=G.caught?"catch":"cook",ce=ue=>{let L=/^[aeiou]/.test(ut)?"an":"a",C=ue===1?L+" "+ut:ue+" "+(Mt.plural||ut+"s");return"You "+yt+" "+C+"."};r(ce(et),null,"Game",{key:W,quantity:et,summary:ce}),G.pearl&&r("You find a rose pearl."),G.up&&r(G.skill+" is now level "+G.level+"."),G.reason&&r(G.reason)}ot()}function B(G){for(let W of p.advance(n.snapshot.at/jr))Q(W);t.sites.update(G,u,e(),p.job,p.progress(n.view.at/jr))}function rt(G,W){if(o()){r("Return to the dock first.");return}s({id:G,verb:W}),T.matches&&w(null)}function at(G,W,et,Mt,ut,yt=!1){Im(G,{title:W,hint:et,actions:Mt,primary:ut,confirmTouch:yt,menu:l,tip:h})}function vt(G,W){T.matches&&w(null),r(G,W)}function St(G){let W=Ee[G];return{label:"Examine",run:()=>{let et=W.about+(W.food?" +25% Fishing XP for "+W.food+" catches.":"");v?x.textContent=et:vt(et,W.name)}}}function Ut(G){return Object.entries(Je).filter(([,W])=>!G||W.gear.includes(G)).map(([W,et])=>({label:"Fish",name:et.name,run:()=>rt(W,"fish")}))}function Z(){let G=yn(f,"div","pack");function W(et,Mt){y=null,N({type:"move",index:et,to:Mt})}u.bag.forEach((et,Mt)=>{let ut=yn(G,"button","slot");if(ut.setAttribute("aria-pressed",y===Mt),ut.ondragover=dt=>dt.preventDefault(),ut.ondrop=dt=>{dt.preventDefault();let Bt=dt.dataTransfer.getData("application/x-obol");Bt!==""&&u.bag[+Bt]&&W(+Bt,Mt)},et&&(or(ut,et.id,et.qty),et.qty>1&&yn(ut,"b","",et.qty)),y!==null){ut.onclick=()=>W(y,Mt),ut.setAttribute("aria-label","Move to slot "+(Mt+1));return}if(!et){ut.setAttribute("aria-label","Empty slot "+(Mt+1));return}let{id:yt,qty:ce}=et,ue=Ee[yt];ut.draggable=!0,ut.ondragstart=dt=>{h(null),dt.dataTransfer.setData("application/x-obol",String(Mt))};let L=dt=>()=>{u.bag[Mt]?.id===yt&&N({type:dt,index:Mt,point:dt==="drop"?h0(t.nav,n.view.point,u.ground):void 0})},C=_o[v],K=C?.buys[yt]!=null,ct=!o()&&ue.food,xt=!o()&&Object.values(Je).some(dt=>dt.catch===yt),lt=()=>{let dt=[];return C?[...K?ft(yt,!0):[],St(yt)]:(ue.slot&&dt.push({label:"Equip",run:L("equip")}),o()||(ct&&dt.push({label:"Eat",run:L("eat")}),dt.push(...Ut(yt)),xt&&dt.push({label:"Go to grill",run:()=>rt("hearth","cook")})),dt.push({label:"Move",run:()=>{y=Mt,ot()}}),o()||dt.push({label:"Drop",run:L("drop")}),dt.push(St(yt)),dt)},Gt=ue.name+(ce>1?" \xD7 "+ce:"");if(C){let dt=Gt+" \xB7 "+(K?ft(yt,!0)[0].name:"Not traded here");at(ut,Gt,dt,lt,()=>{let Bt=ut.getBoundingClientRect();h(dt,Bt.left,Bt.top)})}else{let dt=ue.slot||ct||xt?lt()[0]:null;at(ut,Gt,dt?dt.label+" \xB7 "+Gt:Gt,lt,dt?.run)}})}function $(){let G=jn("worn");G.replaceChildren();let W=i.look||rr;for(let[Mt,ut]of[["outfit","gear"],["shoes","sandals"]]){let yt=yn(G,"div","trip");or(yt,ut),yn(yt,"span","label",li[Mt][W[Mt]??rr[Mt]])}let et=yn(G,"div","tools");for(let Mt of Object.values(u.equipment)){if(!Mt)continue;let{id:ut}=Mt,yt=Ee[ut].name,ce=yn(et,"button","slot");or(ce,ut);let ue=()=>N({type:"unequip",id:ut});at(ce,yt,"Remove \xB7 "+yt,()=>[{label:"Remove",run:ue},St(ut)],ue)}for(let Mt of["line","rod","net"]){if(!ni(u,Mt))continue;let ut=yn(et,"button","slot");or(ut,Mt);let yt=Ee[Mt].name;at(ut,yt,yt,()=>[...o()?[]:Ut(Mt),St(Mt)])}}function k(){let G=yn(f,"div","levels");for(let W of Du){let et=u.xp[W],Mt=Ia(et),ut=yn(G,"button","level");or(ut,W),yn(ut,"span","",String(Mt));let yt=W+" \xB7 "+Mt,ce=yt+" \xB7 "+et+" / "+ed(Mt+1)+" XP";at(ut,yt,ce,()=>{let ue=[];return o()||(p.job&&(p.job.spot?"Fishing":"Cooking")===W&&ue.push({label:P(),run:F}),W==="Fishing"&&ue.push(...Ut()),W==="Cooking"&&ue.push({label:"Go to grill",run:()=>rt("hearth","cook")})),ue.push({label:"Check XP",run:()=>vt(ce+(W==="Fishing"&&u.fed?" \xB7 +25% for "+u.fed+" catches":""))}),ue})}}function X(){function G(W,et,Mt,ut){let yt=m3(f,"",()=>rt(W,et),"trip");yt.disabled=o(),yt.dataset.place=W,or(yt,ut),yn(yt,"span","label",Mt)}u.shrine&&G("arch","inspect","Bell arch","places"),G("hearth","cook","Quayside grill","grilled");for(let[W,et]of Object.entries(Je))G(W,"fish",et.name,et.catch);for(let[W,et]of Object.entries(_o))G(W,"trade",et.name,{fish:"rod",fruit:"thyme",counter:"skewer"}[W]);u.ground.forEach((W,et)=>G("drop"+et,"pickup",Ee[W.id].name+" \xD7 "+W.qty,W.id))}function ft(G,W){let et=v,Mt=Uu(u,et,G,W),ut=W?ni(u,G):Ee[G].stack?5:1;return(ut>1?[1,ut]:[1]).map(yt=>{let ce=yt*Mt;return{label:(W?"Sell ":"Buy ")+(W&&yt>1?"all":yt),name:ce?ce+" obol"+(ce===1?"":"s"):"Free",run:()=>{et===v&&N({type:W?"sell":"buy",shop:et,id:G,qty:yt})}}})}function _t(){let G=_o[v],W=yn(g,"div","wares");for(let et of Object.keys(G.stock)){let Mt=yn(W,"button","slot");or(Mt,et);let ut=Ee[et].name,yt=ft(et,!1)[0],ce="Buy "+ut+" \xB7 "+yt.name;at(Mt,ut,ce,()=>[...ft(et,!1),St(et)],yt.run,!0)}}function ht(){let G=yn(g,"div","wares");for(let[W,et]of Object.entries(Tr)){let Mt=Ee[W].name,ut=Ar(u,null,W),yt=yn(G,"button","slot");ut&&yt.classList.add("unavailable"),or(yt,W);let ce=()=>O(null,W,!0),ue="Cook "+Mt+(ut?" \xB7 "+ut:"");at(yt,Mt,ue,()=>[{label:"Cook one",run:ce},{label:"Cook all",run:()=>O(null,W)},{label:"Recipe",run:()=>{x.textContent="Level "+et.level+" \xB7 "+Object.keys(et.cost).map(L=>Ee[L].name).join(" + ")}},St(W)],ce,!0)}}function Ft(){if(!v)return;let G=g.scrollTop;g.replaceChildren(),jn("ledgerTitle").textContent=v==="hearth"?"Quayside grill":_o[v].name,jn("pocket").hidden=v==="hearth",jn("pocket").innerHTML=ru("coin",ni(u,"coin"))+ni(u,"coin"),v==="hearth"?ht():_t(),g.scrollTop=G}function ot(){if(!_)return;h(null);let G=d.scrollTop;y!==null&&!u.bag[y]&&(y=null),f.replaceChildren(),_==="bag"&&Z(),_==="gear"&&$(),_==="skills"&&k(),_==="places"&&X(),_==="journalOpen"&&c(o()),d.scrollTop=G}function P(){return p.job?p.job.spot?"Stop fishing":"Stop cooking":null}function bt(){ot(),Ft()}return w(T.matches?null:"bag"),{update:B,stop:F,arrive:U,close:M,collapse:A,refresh:bt,get fishing(){return!!p.job?.spot},get working(){return P()}}}var Pn="#68412b",As="#e4ac51",ar="#ffe3b7",ou="#275f62",g3="#ad4932";var en=Ie(422),ci=i=>i[Math.floor(en()*i.length)];function lu(i){let t=new Map;return{leaf(e,n,s,r,o,a,c,l){t.has(l)||t.set(l,[]);let h=[e,n,s],u=[e+o*j(r),n+c,s+o*D(r)],d=[e+.45*o*j(r),n+c*.48+a*.48,s+.45*o*D(r)];for(let f of[-1,1]){let m=[d[0]-f*a*D(r),d[1]-a*.65,d[2]+f*a*j(r)];t.get(l).push(h,d,m,d,u,m)}},finish(){for(let[e,n]of t)Kt(i,e,n)}}}function au(i,t,e,n,s=1){let r=lu(i);for(let o=0;o<15;o++){let a=o*2.4,c=(.16+en()*.46)*s,l=(.17+en()*.44)*s,h=t+l*D(a),u=n+l*j(a);pt(i,"#585c20",[t,e-.1*s,n],[h,e+c,u],s*.021,s*.009,4);for(let d=0;d<9;d++){let f=.32+en()*.7;r.leaf(t+f*(h-t),e+f*c,n+f*(u-n),a+d*2.4,.24*s,.072*s,s*(en()-.34)*.29,ci(["#788035","#99a349","#405a29"]))}for(let d=0;d<4;d++){let f=d*1.57+a,m=ci(["#b62c54","#e34667","#ef6984","#c93979"]);for(let g=0;g<3;g++)r.leaf(h+D(f)*s*.1,e+c,u+j(f)*s*.1,g*2.094+f,.117*s,.062*s,.1*s,m)}}r.finish()}function cu(i,t,e,n,s=.65){let r=q(i,t,0,e);r.scale.setScalar(n);let o=lu(r),a="#715038";wn(r,a,[[0,.36,.31],[.3,.22,.21,.055],[1.07,.168,.19,.24,.09],[1.7,.19,.15,-.03,.04],[2.48,.1,.09,.12,.1]],8);for(let c=0;c<7;c++){let l=c*2.4,h=D(l),u=j(l),d=1+en()*.49;Ne(r,c%2?a:"#886043",[[s*h,.01,s*u],[.19*h,.24,.18*u],[.24+.129*h,1.1,.075+.14*u],[.11*h,1.57,.09*u]],.09,.046,5);let f=[d*h,2.3+en()*.71,d*u];Ne(r,a,[[0,1.58,.04],[h*.52,1.87,u*.54],[h*1.03,2.02+en()*.14,u*.96],f],.145,.055,6);for(let m=0;m<4;m++){let g=l+1.75*m,x=m?.48:0,p=f[0]+x*D(g),_=f[2]+x*j(g),v=f[1]+en()*.45;tt(r,ci(["#576636","#66743b","#788443"]),p,v,_,.64,.43,.58).rotation.set(g,.4*m,l*.17),tt(r,ci(["#8b984d","#98a454","#b0af65"]),p-.1,v+.275,_,.59,.347,.56).rotation.y=g;for(let b=0;b<35;b++){let S=b*2.4+g,T=en()*1.9-1,E=Math.sqrt(1-T*T),M=p+.42*E*j(S),w=v+.11+T*.4,A=_+.42*E*D(S);o.leaf(M,w,A,S,.21+en()*.22,.076,(T-.16)*.32,T>0?ci(["#a2ad64","#b7bb71","#859452"]):ci(["#68773c","#819047","#485d37"]))}}}for(let c=0;c<4;c++){let l=.61*j(c*1.57),h=3.22+en()*.33,u=.61*D(c*1.57);tt(r,"#91a053",l,h,u,.8,.56,.71);for(let d=0;d<62;d++){let f=d*2.4,m=Math.sqrt(en());o.leaf(l+.63*m*j(f),h+.44*Math.sqrt(1-m*m),u+.55*m*D(f),f,.27,.091,.18-.21*m,ci(["#869447","#aec16b","#abb763"]))}}o.finish()}function hu(i,t){wn(i,"#5a3928",[[-.18,.17],[.04,.15],[.32,.106],[1.33,.068]],9);let e=lu(i);for(let r=0;r<6;r++){let o=r*It/6;pt(i,r%2?"#644129":Pn,[.21*j(o),.01,.21*D(o)],[.064*j(o),.47,.064*D(o)],.048,.027)}let n=r=>.48*Math.sqrt(Math.min(1,r*6+.04))*(1-.971*r*r),s=r=>.52+(t-.52)*r;wn(i,"#324d32",Array.from({length:13},(r,o)=>[s(o/12),.85*n(o/12)]),9);for(let r=0;r<23;r++){let o=r*2.4,a=.48+.083*j(5*o),c=j(o),l=D(o),h=["#4e6635","#566e38","#395632"][r%3],u=q(i,0,a,0,gt/2-o);wn(u,h,[[0,.036,.046,0,.078],[.205,.093,.106,0,.229],[.432,.105,.1,0,.342],[.66+.09*c,.009,.012,0,.47]],5),e.leaf(.19*c,a+.142,.19*l,o,.32,.116,.51+.08*l,h)}for(let r=0;r<10;r++)for(let o=0;o<18;o++){let a=o*2.4+r,c=(r+.38+.32*j(a*4))/10,l=n(c),h=j(a),u=D(a),d=s(c),f=ci(r<3?["#425d32","#4d683a","#354e31"]:["#698348","#536e3a","#405b32"]),m=(t-.52)*Math.min(.154+.03*D(a*3),(1-c)*(.64+.23*D(a*5)));if(o%3===0){let g=l*.78,x=.39*l,p=q(i,g*h,d,g*u,gt/2-a);wn(p,f,[[0,.042],[m*.38,x,x,0,0,l*.11],[m,.02,.025,0,0,l*.11]],5)}e.leaf(l*.78*h,d,l*.78*u,a,l*(.32+.16*D(a*8)),.29*l,m*.79,f)}e.finish()}function Fm(i,t,e,n,s,r){let o=ci([ou,"#406866","#82412c","#4b6c75"]);for(let c=0;c<4;c++){let l=c%2?n:t,h=q(i,0,0,0,c*gt/2),u=q(h,0,0,(c%2?t:n)/2),d=Math.max(1,Math.floor(l/2.8));for(let f=0;f<d;f++){let m=c?(f+.5)*l/d-l/2:t*.225;if(!c&&(f||s%4===0||t<4.7))continue;let g=q(u,m,e>4.8?3.55:2.32,.015);(s+f*2+c)%3!==1&&r.windowAt(g),H(g,"#392923",0,0,0,1.03,1.22,.07);for(let x of[-1,1]){H(g,ar,x*.555,0,.024,.098,1.3,.159),H(g,Pn,x*.22,0,.049,.051,1.21,.05);let p=q(g,x*.59,0,.123,x*(-.19-en()*.49));for(let _=0;_<4;_++)H(p,o,x*(.063+_*.115),0,0,.108,1.15,.07);for(let _ of[-1,1])H(p,Pn,x*.244,.388*_,.04,.475,.065,.056)}H(g,"#c9a57c",0,.635,.08,1.32,.11,.27),H(g,ar,0,-.63,.091,1.36,.131,.36),(s+f+c)%3===0&&(H(g,g3,0,-.444,.195,.93,.278,.25),au(g,0,-.315,.202,.52))}if(c%2===0){for(let f=-t/2+.2;f<t/2;f+=.58)H(u,Pn,f,e-.195,.145,.128,.175,.41);H(u,Pn,0,e-.088,.095,t+.23,.113,.258)}for(let f=0;f<l*1.9;f++){let m=(en()-.5)*(l-.5),g=.38+en()*.53;H(u,ci(["#a75037","#bb6744","#be7551"]),m,g,.025,.09+en()*.27,.043+en()*.117,.005+f*42e-5)}}let a=q(i,-Math.min(.195*t,t/2-1.36),0,n/2);for(let c of[-1,1]){for(let l of[.83,2.46]){H(a,"#493932",.602*c,l,.171,.544,.069,.03);for(let h of[.43,.79])tt(a,As,h*c,l,.193,.034)}nt(a,"#4e3120",c*.196,1.552,.162,.128,.028,.128,12).rotation.x=gt/2;for(let l=0;l<9;l++){let h=u=>[c*.196+.082*D(u*It/9),1.47+.101*j(u*It/9),.241];pt(a,As,h(l),h(l+1),.016,.016,4)}}if(H(a,o,0,3.08,.36,2.12,.113,.042),H(a,As,0,3.08,.397,.173,.173,.04).rotation.z=gt/4,s%3===1){let c=q(i,t*.41,0,n*.5+.27);Ne(c,Pn,[[0,0,0],[-.17,1.6,0],[0,2.8,0],[-.48,e-.36,0],[-2.35,e-.42,0]],.056,.018,5);for(let l=0;l<7;l++)au(c,-.41*l,e-.75-.42*D(l*.8),0,.61)}}function Bm(i,t){let e=q(i);for(let n=-5;n<=5;n++){let s=n*.311,r=n%2?t:"#ffe3b8",o=[],a=(l,h)=>[s+l*.1555,2.74-Math.abs(h)*.082-.084*D(Math.abs(h)*gt/5),h*.2],c=(l,h,u,d)=>o.push(l,h,u,l,u,d);for(let l=-5;l<5;l++)c(a(-1,l),a(1,l),a(1,l+1),a(-1,l+1));for(let l=0;l<6;l++){let h=d=>[s+.1555*(d/3-1),2.123-.109*D(d*gt/6),1.016],u=d=>[s+.1555*(d/3-1),2.33,1];c(u(l),u(l+1),h(l+1),h(l)),pt(e,"#efb767",h(l),h(l+1),.009,.009,4)}Kt(e,r,o)}$i(e,2.33,1.25),pt(i,Pn,[-1.68,2.672,0],[1.68,2.672,0],.046);for(let n of[-1,1]){let s=n*1.43;H(i,Pn,s,2.218,0,.089,.088,1.92),nt(i,Pn,s,2.45,0,.044,.444),H(i,Pn,0,2.216,.658*n,3.14,.094,.09),pt(i,Pn,[-1.688,2.279,n*.94],[1.688,2.279,n*.94],.04);for(let r of[-1,1]){let o=r*.658;nt(i,Pn,s,1.1,o,.053,2.2),pt(i,Pn,[s,1.845,o],[n*1.058,2.198,o],.038),Ne(i,Pn,[[s,2.652,0],[s,2.356,r*.6],[s,2.278,r*.936]],.035);for(let a=0;a<3;a++)nt(i,"#d6a367",s,2.085+a*.032,o,.062,.028,.062,9);tt(i,As,s,2.218,o+r*.046,.027)}}}function lr(i,t,e,n=1){let s=q(i,t,0,e);s.scale.setScalar(n);let r=(a,c,l)=>[c*D(a),l,c*j(a)];for(let a=0;a<14;a++){let c=a*It/14,l=c+.438,h=(u,d,f,m)=>[r(c,u,d),r(l,u,d),r(l,f,m),r(l,f,m),r(c,f,m),r(c,u,d)];Kt(s,ci(["#97572c","#b37239","#c8884e"]),[...h(.365,0,.43,.52),...h(.43,.52,.365,1.04)])}nt(s,Pn,0,.52,0,.354,1.024,.354,14),nt(s,"#562f1e",0,1.026,0,.348,.02,.348,14);let o=a=>Math.sqrt(Math.max(0,.335**2-a*a));for(let a=-3;a<=3;a++){let c=[];for(let l=0;l<5;l++){let h=a*.095-.045+l*.018,u=h+.018,d=[-o(h),1.043,h],f=[o(h),1.043,h],m=[-o(u),1.043,u],g=[o(u),1.043,u];c.push(d,m,f,m,g,f)}Kt(s,["#be8046","#b57b44","#ac6b37"][(a+3)%3],c)}nt(s,"#764329",.06,1.05,0,.046,.018,.044,10),nt(s,"#c28b51",.06,1.061,0,.034,.008,.034,9);for(let a=0;a<7;a++){let c=q(s,0,0,0,(a+.25)*It/7);for(let l of[.31,.77])H(c,"#a07c55",0,l,.414,.037,.034,.018)}for(let a of[.093,.31,.77,.967])nt(s,"#484345",0,a,0,.384+.124*Math.min(a,1.04-a),.065,void 0,14);for(let a=0;a<14;a++){let c=a*It/14,l=c+.438,h=r(c,.365,1.04),u=r(l,.365,1.04),d=r(c,.337,1.047),f=r(l,.337,1.047);Kt(s,"#d89855",[h,u,d,d,u,f])}}function Es(i,t,e,n,s){let r=q(i,t,e,n,(t+e+n)*3.7);zm(r,c=>{let l=c*It,h=s*(.458+.206*c+.038*D(2*l)+.026*j(3*l)+2.43*Math.max(0,c-2.88)**2);return[D(l)*h*1.036,.002*D(l*3),j(l)*h*.94]},3.19,148,.092*s)}function Om(i){zm(i,e=>[D(e*It)*.17,.043*e,j(e*It)*.17],3.68,111,.021),Ne(i,"#b8834b",[[0,0,.17],[.039,.02,.185],[.083,.13,.16],[.089,.17,.135]],.018)}function zm(i,t,e,n,s){let r=[[],[],[]],o;for(let a=0;a<=n;a++){let c=e*a/n,[l,h,u]=t(c),d=t(c-.001),f=t(c+.001),m=Math.atan2(d[2]-f[2],f[0]-d[0]),g=Array.from({length:9},(x,p)=>{let _=p*It/9+a*.34,v=s*(p%3===0?.78:1.05);return[l+v*j(_)*D(m),h+v*D(_),u+v*j(_)*j(m)]});for(let x=0;x<9;x++){let p=(x+1)%9;o&&r[x%3].push(o[x],g[x],g[p],o[x],g[p],o[p]),(a===0||a===n)&&r[0].push([l,h,u],g[x],g[p])}o=g}r.forEach((a,c)=>Kt(i,["#b57f45","#e4b879","#cf9859"][c],a))}function cr(i,t,e,n=3.31){let s=q(i,t,0,e);for(let[r,o,a,c]of[[.12,.419,.24,"#d6ad7c"],[.29,.363,.104,ar],[.393,.315,.12,ou],[n-.31,.299,.144,ou],[n-.18,.371,.096,ar],[n-.067,.424,.127,"#d2a46c"]])H(s,c,0,r,0,o*2,a,o*2);nt(s,"#d7bc93",0,n/2,0,.273,n-.544,.231,14);for(let r=0;r<12;r++){let o=r*It/12;pt(s,ar,[.264*D(o),.45,.264*j(o)],[.233*D(o),n-.39,.233*j(o)],.037,.031,5)}for(let r of[.49,n-.456])nt(s,As,0,r,0,.313,.043)}function Vm(i,t){let e=q(i,0,0,0,-t*.36);nt(e,"#ad8d65",0,.15,0,.265,.3,.205,8),nt(e,Pn,0,1.745,0,.052,3.46,.044,8),tt(e,As,0,3.527,0,.093,.158,.093),pt(e,As,[-.077*t,3.29,0],[1.08*t,3.29,0],.039);let n=q(e),s=(r,o)=>[t*(.119+.111*r),3.29-o,(.014+.029*Math.min(o*3,1))*j(r*gt/2)+.045*o];for(let r=0;r<8;r++){let o=h=>1.61-Math.abs(4-h)*.082,a=h=>[0,.065,.096,.245,.395,.52,.64,.76,.88,1,1.17,o(h)-.092,o(h)-.058,o(h)],c=a(r),l=a(r+1);for(let h=1;h<c.length;h++){let u=s(r,c[h-1]),d=s(r+1,l[h-1]),f=s(r,c[h]),m=s(r+1,l[h]),g=r%2?"#235985":"#21547f",x=(v,y)=>Math.abs(v-4)+Math.abs(y-7)<=2||Math.abs(v-4)>2.7&&Math.abs(y-7)<.7,p=(v,y)=>h===2||h===12||x(v,y)?"#efbe61":g,_=r<4==h<=7;Kt(n,p(r+.33,h-(_?.67:.33)),_?[u,d,f]:[u,m,f]),Kt(n,p(r+.67,h-(_?.33:.67)),_?[f,d,m]:[u,d,m])}pt(n,As,s(r,o(r)),s(r+1,o(r+1)),.013,.013,5),r%2===0&&pt(e,"#154269",s(r,0),s(r+1,0),.048,.048,8)}$i(n,3.29,.82)}function Hm(i,t,e){let n=lu(i);for(let s=0;s<110;s++){let r=en()*It,o=Math.sqrt(en()),a=t*o*D(r),c=e*o*j(r);if(s%3===0)tt(i,ci(["#b29b77","#ccb994","#bda983"]),a,.032,c,.096,.082,.15);else for(let l=0;l<8;l++)n.leaf(a,0,c,l*2.4,.087+en()*.18,.046,.128+en()*.25,ci(["#9da043","#997f2c","#c6b448","#758031"]))}n.finish()}function Gm(i){for(let t of[-3.33,-1.995,-.663,.663,1.995,3.33])cr(i,t,0,4.07);H(i,ou,0,4.19,0,7.97,.239,.88);for(let t=-11;t<=11;t++)H(i,ar,.34*t,4.19,.464,.089,.248,.12);H(i,ar,0,4.426,0,8.24,.23,.99);for(let t of[-1,1]){Kt(i,"#b6593c",[[-4,4.53,.39*t],[4,4.53,.39*t],[0,5.76,.39*t]]);for(let e of[-1,1])pt(i,ar,[0,5.78,t*.425],[4.14*e,4.487,t*.425],.138,.133,8)}for(let t=-2;t<=2;t++)tt(i,As,t*.85,4.882,.404,.214,t===0?.286:.163,.065,!0)}var ca=class i extends me{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new an;let n=this,s=e.color!==void 0?new zt(e.color):new zt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||i.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new Wn,u=new z,d=new z,f=new z,m=new pe,g=new z(0,0,-1),x=new _e,p=new z,_=new z,v=new _e,y=new pe,b=this.camera,S=new vi(r,o,{samples:l,type:nr}),T=new gn({name:c.name!==void 0?c.name:"unspecified",uniforms:Xh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=S.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=y,this.material=T,this.onBeforeRender=function(E,M,w){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(w.matrixWorld),g.set(0,0,-1),g.applyMatrix4(m),g.add(f),_.subVectors(d,g),_.reflect(u).negate(),_.add(d),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(m),b.up.reflect(u),b.lookAt(_),b.far=w.far,b.updateMatrixWorld(),b.projectionMatrix.copy(w.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(b.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=b.projectionMatrix;v.x=(Math.sign(x.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(x.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14],x.multiplyScalar(2/x.dot(v)),I.elements[2]=x.x,I.elements[6]=x.y,I.elements[10]=x.z+1-a,I.elements[14]=x.w,n.visible=!1;let N=E.getRenderTarget(),F=E.xr.enabled,O=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(S),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(M,b),E.xr.enabled=F,E.shadowMap.autoUpdate=O,E.setRenderTarget(N);let U=w.viewport;U!==void 0&&E.state.viewport(U),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};ca.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Kr=-.68;function Dl(i,t,e){return Kr+.056*D(1.45*i+.66*t-e*1.6)+.034*D(2.5*t-.75*i-e*1.95)+.016*j(4.1*i+2.9*t+e*2.3)}var p0=13.5,m0=-4.35,Xm={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},clock:{value:0},reflection:{value:1},night:{value:0},stream:{value:0},wake:{value:new _e}},vertexShader:`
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
    float i=floor((p.y+${-m0})/${p0}+.5);
    vec2 rock=vec2(75.+1.34*sin(i*4.+.3),i*${p0}-${-m0});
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
 }`};function x3(){let i=new sn(2,2,168,168),t=i.attributes.position,e=n=>24*n+52*n**7;for(let n=0;n<t.count;n++)t.setXY(n,Math.min(11.42,e(t.getX(n))),1.7*e(t.getY(n)));return i}function qm(i){let t=i.onBeforeRender;i.onBeforeRender=function(...e){this.material.uniforms.reflection.value>0&&t.apply(this,e)}}function Ym(i,t){let e=q(i);for(let s=-4;s<=4;s++){let r=75+1.34*D(s*4+.3),o=s*p0+m0,a=.44+.105*j(s*3.72),c=q(e,r,-.53,o,s*2.17);tt(c,"#665e53",0,-.119,0,a*1.13,a*.91,a*.94,!0),tt(c,"#998770",-.032,.016,.014,a*.89,a*.79,a*.73).rotation.z=.21;for(let l=1;l<=3;l++){let h=l*2.38;tt(c,l%2?"#635a4d":"#807061",j(h)*a*1.31,-.026,D(h)*a*1.31,a*.48,a*.39,a*.33)}}Ht(e);let n=new ca(new sn(10,152,23,336),{textureWidth:576,textureHeight:336,shader:Xm,clipBias:.001,multisample:0});return qm(n),n.material.uniforms.stream.value=1,n.material.uniforms.night=t,n.rotation.x=-gt/2,n.position.set(75,-.53,0),i.add(n),n}function Zm(i,t){let e=new ca(x3(),{textureWidth:640,textureHeight:384,shader:Xm,clipBias:.001,multisample:0});return qm(e),e.material.uniforms.night=t,e.rotation.x=-gt/2,e.position.set(-16,Kr,0),e.raycast=()=>{},e.geometry.computeBoundingSphere(),i.add(e),(n,s,r,o)=>{e.material.uniforms.reflection.value=jt((41-o.x)/11,0,1);let{clock:a,wake:c}=e.material.uniforms;a.value=n;let l=s.rotation.y;c.value.set(s.position.x,s.position.z,D(l)*r,j(l)*r)}}var Ki="#744128",ua="#c88243",Il="#874420",ha="#e8ae5b",Wm="#22435a",Ll="#aa3524",Pl="#ffedbd";function fa(i,t,e,n,s=1,r=!1){let o=q(i,t,Kr,e,n),a=q(o);o.scale.setScalar(s);let c=[[-2.19,.018,.81],[-1.86,.374,.55],[-1.36,.628,.446],[-.65,.739,.407],[.27,.749,.401],[1.09,.69,.424],[1.68,.47,.487],[2.19,.095,.691],[2.35,.025,.93]];for(let l=1;l<c.length;l++){let[h,u,d]=c[l-1],[f,m,g]=c[l];for(let x of[-1,1]){let p=[0,-.393,h*.84],_=[0,-.393,f*.84];for(let[b,S,T]of[[.68,.41,Ki],[.87,.63,Il],[.94,.73,ua],[.97,.8,Wm],[1,.93,Ll],[1,1,ha]]){let E=[u*b*x,-.393+(d+.393)*S,h*(.84+.16*S)],M=[m*b*x,-.393+(g+.393)*S,f*(.84+.16*S)];Kt(a,T,[p,_,E,E,_,M]),p=E,_=M}pt(a,ua,p,_,.048);let v=[u*.94*x,.22,h*.954],y=[m*.94*x,.22,f*.954];Kt(a,Ki,[p,_,y,y,v,p]),Kt(a,"#be804c",[v,y,[0,.22,f*.954],[0,.22,h*.954],v,[0,.22,f*.954]]),pt(a,Ki,[0,.223,h*.954],v,.009)}}for(let l of[-1,1])H(a,ua,0,.344,l*1.19,1.24,.086,.32),tt(a,Pl,l*.325,.285,1.855,.056,.089,.133,!0),tt(a,Wm,l*.357,.287,1.864,.047,.068,.071);Ne(a,Il,[[0,.57,-2.085],[0,1.176,-2.235],[0,1.304,-2.08],[0,1.235,-1.93]],.113,.041),Es(a,0,.242,-.735,.213);for(let l of[-1,1]){for(let h of[-1.19,1.19])nt(a,ha,l*.49,.391,h,.032,.017,.032,7),pt(a,Ki,[l*.508,.241,h],[l*.554,.324,h],.036);for(let[h,u,d]of c.slice(2,-2))tt(a,ha,l*(u+.01),d-.078,h*.98,.023)}if(r){for(let u=0;u<4;u++)nt(a,ua,0,.48+.041*u,0,.11,.031);for(let u=0;u<=9;u++){let d=f=>[(u/9-.5)*(2.9-f*.062),3.4-f*.269,.408*D(f*gt/8)+.05*f+.011];pt(a,Ki,d(0),[d(0)[0],3.486,0],.019);for(let f=0;f<8;f++)pt(a,"#d59c61",d(f),d(f+1),.009,.009,4)}nt(a,Il,0,2,0,.083,3.8,.047),nt(a,ha,0,3.85,0,.104,.114),pt(a,Il,[-1.75,3.42,0],[1.75,3.42,0],.045);for(let u=0;u<9;u++)for(let d=0;d<8;d++){let f=(m,g)=>[(m/9-.5)*(2.9-g*.062),3.4-g*.269,.408*D(g*gt/8)+.05*g];Kt(a,[Ll,Pl,Pl][u%3],[f(u,d),f(u+1,d),f(u,d+1),f(u,d+1),f(u+1,d),f(u+1,d+1)])}for(let u of[-1,1])u<0&&pt(a,Ki,[0,3.74,0],[0,.651,u*2.11],.014),pt(a,Ki,[1.45*u,3.42,0],[.64*u,.41,-.98],.014),pt(a,Ki,[1.203*u,1.248,.4],[.56*u,.41,1.24],.014);let l=q(a),h=(u,d)=>[0,3.61+d*(1-u),-.89*u];for(let u=0;u<10;u++){let d=u/10,f=(u+1)/10;Kt(l,u===1?Pl:Ll,[h(d,.1),h(f,.1),h(d,-.13),h(d,-.13),h(f,.1),h(f,-.13)])}$i(l,u=>u.z*1.6)}else for(let l of[-1,1])pt(a,Ki,[.48*l,.39,-1.55],[.49*l,.394,.87],.024),H(a,ha,.49*l,.395,1.09,.122,.045,.58);return Ht(a),o}function jm(i,t){let{x:e,z:n}=i.position,s=i.rotation.y,r=(o,a)=>Dl(e+o*j(s)+a*D(s),n-o*D(s)+a*j(s),t);i.position.y=(r(0,0)*2+r(0,-1)+r(0,1))/4,i.rotation.order="YXZ",i.rotation.z=(r(.5,0)-r(-.5,0))*.59,i.rotation.x=(r(0,-1)-r(0,1))*.43}function Jm(i){let t=q(i,0,.22,1.06),e=q(t);nt(e,Ki,0,1.42,0,.052,2.84,.031),nt(e,ha,0,2.84,0,.065,.094);for(let a=0;a<3;a++)nt(e,ua,0,.2+a*.054,0,.066,.035);Ht(e);let n=q(t,0,0,.029);pt(n,Il,[-1.13,1.49,0],[.872,3.266,0],.032);for(let a=0;a<10;a++){let c=(l,h)=>{let u=l/10;return[-1.023+u*1.831,1.591+1.596*u*h,.232*D(h*gt)*D(gt*u*.76)]};for(let l=0;l<6;l++){let h=l/6,u=(l+1)/6;Kt(n,a%3?Pl:Ll,[c(a,h),c(a+1,h),c(a+1,u),c(a+1,u),c(a,u),c(a,h)])}}pt(n,ua,[-1.03,1.588,0],[.818,1.588,0],.023);let s=q(n),r=(a,c)=>[.803+.559*a,3.122+(1-a)*c,.036*a];for(let a=0;a<8;a++){let c=a/8,l=(a+1)/8;Kt(s,Ll,[r(c,.091),r(l,.091),r(c,-.082),r(c,-.082),r(l,.091),r(l,-.082)])}$i(s,a=>Math.max(0,a.x-.803)*1.9),Ht(n);let o=0;return(a,c,l)=>{o=jt(o+(l?c:-c)*1.8,0,1),t.visible=o>0,t.scale.y=Math.max(.001,o*o*(3-2*o)),n.rotation.y=.423+.081*D(a*2)}}function $m(i,t,e){let n=new dl,s=new Wn(Lt(0,1,0),0),r=[...i.targets.values()].filter(h=>h.kind==="pickup"),o=[...i.talk,...r],a=[...i.targets.values()].map(h=>h.root);a.push(t);function c(h,u){n.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},e);let d=n.intersectObjects(a,!0);for(let f of d){let m=f.object;if(!m.visible||m.material.transparent&&!m.userData.targetId)continue;for(;m&&m!==t&&!m.userData.targetId;)m=m.parent;if(!m)continue;if(m===t)return{id:"self"};let g=i.targets.get(m.userData.targetId);if(g.root.visible)return g}}function l(h,u,d){if(n.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},e),!d){let m=n.intersectObjects(i.ground,!1)[0]?.point;if(m)return[m.x,m.z]}s.constant=d?-Kr:0;let f=n.ray.intersectPlane(s,Lt());return f?[f.x,f.z]:null}return(h,u,d,f)=>{let m=l(h,u,f);if(!m)return[];if(f)return[{verb:"sail",label:"Sail here",point:m},{verb:"board",label:"Return to dock"}];let g=c(h,u);if(!g||g.kind==="mosaic"){let y=d?23:10;for(let b of o){if(!b.root.visible)continue;let S=Lt(b.point[0],b.root.position.y+(b.kind==="pickup"?.08:b.height*.53),b.point[1]).project(e),T=(S.x+1)*innerWidth/2,E=(1-S.y)*innerHeight/2,M=Math.hypot(T-h,E-u);M<y&&S.z<1&&c(T,E)===b&&(y=M,g=b)}}let x={verb:"walk",label:"Walk here",point:m};if(!g)return m[0]<-5.6&&!El(...m)?[{verb:"board",label:"Board",name:"Nikos\u2019s skiff"}]:[x];if(g.id==="self")return[{verb:"edit",label:"Edit character"},x];let p=(y,b)=>({verb:y,label:b,id:g.id,name:g.name}),_=g.verbs.map(y=>p(y,{talk:"Talk to",pet:"Pet",trade:"Trade at"}[y]??g.verb));if(g.kind==="pickup")for(let y of r)y!==g&&y.root.visible&&y.root.position.distanceTo(g.root.position)<.36&&_.push({verb:"pickup",label:"Take",id:y.id,name:y.name});g.kind&&g.kind!=="mosaic"&&(x.point=g.point.slice()),g.height&&(x.point=g.point.slice());let v=p("examine","Examine");return!_.length&&g.kind!=="mosaic"?_.push(v,x):_.push(x,v),_}}function y3(i,t,e,n,s){let r=Math.cos(e),o=Math.sin(e);return[n[0]+(i*r+t*o)/s,n[1]+(t*r-i*o)/s]}function g0(i){return{line:(n,s,r)=>{i.beginPath();for(let o of n)i.lineTo(...o);i.strokeStyle=s,i.lineWidth=r,i.stroke()},circle:(n,s,r,o,a,c=1)=>{i.beginPath(),i.arc(n,s,r,0,2*Math.PI),i.fillStyle=o,i.fill(),a&&(i.lineWidth=c,i.strokeStyle=a,i.stroke())}}}function Km(i,t){let e=i.getContext("2d"),n=i.width/2,{circle:s,line:r}=g0(e),o,a,c,l=_3(t),h=document.createElement("canvas");h.width=h.height=i.width;let u=h.getContext("2d");u.translate(n,n),g0(u).circle(0,0,n,"#15292b");for(let m=0;m<72;m++)u.rotate(Math.PI/36),u.fillStyle=m%3?"#aa8653":"#ffe0a0",u.fillRect(-1.5,190,3,m%3?6:11);function d(m,g,x,p,_,v){if(o=[m.x,m.z],a=g,c=_?6:8.4,e.save(),e.translate(n,n),e.rotate(g),e.drawImage(h,-n,-n),e.save(),s(0,0,182,"#569e9a","#eac17d",4),e.clip(),e.scale(c,c),e.translate(-m.x,-m.z),e.drawImage(l,-16,-80,144,160),e.save(),e.translate(t.boat.position.x,t.boat.position.z),e.rotate(-t.boat.rotation.y),e.beginPath(),e.ellipse(0,0,.72,1.94,0,0,Math.PI*2),e.fillStyle="#8a5031",e.fill(),e.strokeStyle="#ffe7a2",e.lineWidth=.16,e.stroke(),e.restore(),!_)for(let[y,b]of Object.entries(Je)){e.save(),e.translate(...b.point),e.rotate(-g-.42);let S=y===Pa(v)?"#ffe180":"#f2ffef";e.fillStyle=S,e.strokeStyle="#16474a",e.lineWidth=.14,e.beginPath(),e.moveTo(-.56,-.32),e.lineTo(-.56,.32),e.lineTo(-.25,.1),e.quadraticCurveTo(.15,.48,.61,0),e.quadraticCurveTo(.15,-.48,-.25,-.1),e.closePath(),e.stroke(),e.fill(),e.restore()}for(let y of t.talk)s(...y.point,4.6/c,"#ffdc52","#492d1f",2.8/c);p.length&&(e.setLineDash([5/c,6/c]),r([o,...p],"#a03223",3.6/c),e.setLineDash([]),s(...p.at(-1),7/c,"#ba3924","#fff6cd",3/c)),e.restore(),e.save(),e.translate(0,-169),e.rotate(-g),s(0,0,21,"#8e3927","#efd294",2.5),e.fillStyle="#fff3c0",e.font="26px Cinzel",e.textAlign="center",e.fillText("N",0,9),e.restore(),e.rotate(-x),e.beginPath(),e.moveTo(0,18),e.lineTo(-12,-11),e.lineTo(0,-6),e.lineTo(12,-11),e.closePath(),e.lineWidth=4,e.strokeStyle="#162629",e.stroke(),e.fillStyle="#fffbe0",e.fill(),e.restore()}function f(m){let g=i.getBoundingClientRect(),x=(m.clientX-g.left)/g.width*i.width-n,p=(m.clientY-g.top)/g.height*i.height-n;return Math.hypot(x,p)>182?null:y3(x,p,a,o,c)}return{draw:d,pick:f}}function _3(i){let t=document.createElement("canvas");t.width=1440,t.height=1600;let e=t.getContext("2d"),{circle:n,line:s}=g0(e);e.scale(10,10),e.translate(16,80),e.fillStyle="#98a361",e.fillRect(vn.west,-80,134,160),e.fillStyle="#747849",e.fillRect(vn.east,-80,18,160),e.fillRect(vn.west,-80,116,12),e.fillRect(vn.west,68,116,12),e.lineJoin=e.lineCap="round";for(let[f,m]of Ea.entries())s(m,"#e5c58b",f<4?2.87:1.98);for(let[f,m,g,x]of Ca)e.fillStyle="#d9a33c",e.fillRect(f-g/2,m-x/2,g,x);for(let[f,m,g]of yo)s([[f,m-g/2],[f,m+g/2]],"#5d7638",1.13);let r=Array.from({length:161},(f,m)=>[Oe.x+.45*Math.sin((m-80)*.36)+.32*Math.cos((m-80)*.68),m-80]);s(r,"#799853",7),s(r,"#4a9e9e",5.64);for(let f of Oe.crossings)s([[70.5,f],[79.5,f]],"#864728",4.05),s([[70.5,f],[79.5,f]],"#dfac69",3.54);for(let[f,m,g,x]of i.landmarks??[])n(f,m,g,x,"#65482d",.1);let{west:o,east:a,north:c,south:l}=Ve,h=a-o,u=l-c;e.lineJoin="round";for(let f=1;f<5;f++)s([[o-f*.43,-80],[o-f*.43,80]],"#a3d9b788",.093);e.fillStyle="#edd1a1",e.fillRect(o,c,h,u),e.strokeStyle="#734f3a",e.lineWidth=.15,e.strokeRect(o,c,h,u);for(let f=0;f<13;f++)e.fillStyle=f%2?"#bc8755":"#ce9962",e.fillRect(-10+f*.35,-4.72,.35,2.24);e.strokeRect(-10,-4.72,4.55,2.24);let d=[[o,c],[a,c],[a,l],[o,l]];s(d,"#936844",.77),s(d,"#d3ac7b",.47);for(let[f,m]of Aa){let g=f===a;e.fillStyle="#e8c790",e.fillRect(f-(g?.59:1.97),m-(g?1.97:.59),g?1.18:3.94,g?3.94:1.18);for(let x of[-1,1])n(f+(g?0:x*2.14),m+(g?x*2.57:0),.49,"#e9c094","#a46949",.19)}for(let f of Ql)s(f,"#fff0c4",2.09);n(41,8.5,4,"#d79956","#926640",.26);for(let f of i.targets.values()){let[m,g]=f.point;if(e.save(),e.translate(m,g),f.kind==="house"||f.kind==="fruit"||f.kind==="fish"){let x=f.w-.17,p=f.d-.17;if(e.fillStyle="#ad5436",e.fillRect(-x,-p,x*2,p*2),e.strokeStyle="#753f2e",e.lineWidth=.13,e.strokeRect(-x,-p,x*2,p*2),e.fillStyle="#da8450",e.fillRect(-x+.08,-p+.08,x*2-.16,p-.08),f.kind==="house")s([[-x,-p],[0,0],[x,-p]],"#e8a062",.09);else for(let _=-x+.19;_<x;_+=.5)e.fillStyle="#ffe7b5",e.fillRect(_,-p,.22,p*2)}if(f.kind==="temple"){e.fillStyle="#cda876",e.fillRect(-4,-.68,8,1.36);for(let x=0;x<6;x++)n(x*1.33-3.33,0,.38,"#fff2c5","#9c7d5a",.1)}if(f.kind==="cypress"&&n(0,0,.62,"#596d3a"),f.kind==="banner"&&n(0,0,.25,"#235985","#f5d295",.083),f.id==="arch"){s([[-1.81,0],[1.81,0]],"#cc9560",.54);for(let x of[-1,1])n(x*1.8,0,.46,"#f8e5bd","#8d6032",.13)}f.id==="counter"&&(e.fillStyle="#397367",e.fillRect(-1.58,-.96,3.16,1.48)),f.kind==="tree"&&n(0,0,.93,"#889451","#626637",.13),f.kind==="fountain"&&(n(0,0,1.49,"#52a5a4","#976941",.16),n(0,0,1.22,"#61b6b5","#f6e0ae",.16),n(0,0,.45,"#ffeab0")),f.kind==="mosaic"&&n(0,0,1.44,"#ecd09d","#b8794e",.15),f.kind==="crate"&&(e.fillStyle="#ab784f",e.fillRect(-.42,-.42,.84,.84)),e.restore()}return t}function v3(i,t){let e=[],n=.08;for(let s of i.toLowerCase().match(/[a-z’]+|[.,!?…—]/g)??[]){if(!/[a-z]/.test(s)){n+=s===","?.14:.24;continue}let r=s.match(/[aeiouy]+/g)??["a"];for(let o of r){let a=t==="shout"?.29:.143+Math.min(2,s.length/5)*.056;e.push({at:n,length:a,round:/[ou]/.test(o),size:/[aou]/.test(o)?1:.67}),n+=a}n+=/^[bmp]/.test(s)?.075:.023}return s=>{let r=e.find(a=>a.at<=s&&s<a.at+a.length);if(!r)return[0,0];let o=D(Math.PI*(s-r.at)/r.length);return[o*r.size*(t==="quiet"?.44:t==="shout"?1.36:1),r.round?o:0]}}var Oi=i=>jt(i,0,1);function b3(i){let t=i.getObjectByName("Portrait"),e=t.children[0],n=e.geometry=e.geometry.clone(),s=n.attributes.position,r=i.userData.unit,o=t.userData.lips,a=[],c=[],l=new ve,h=new $t(new Float32Array(o.length*6),3);l.setAttribute("position",h);for(let d=0;d<o.length-1;d++){let f=d*2;a.push(f,f+1,f+2,f+2,f+1,f+3)}l.setIndex(a);let u=new me(l,new Re({color:"#471e1c",side:Te}));u.frustumCulled=!1,i.add(u);for(let d=0;d<s.count;d++){let f=s.getX(d),m=s.getY(d),g=s.getZ(d),x=m/r,p=Math.abs(f)/r,_=g/r,v=Oi((-x-86)/25)*Oi((_+12)/98),y=Oi((61-p)/31)*Oi((_-138)/11)*Oi((36-Math.abs(x+98))/15),b=Oi((_-119)/9)*Oi((x-17)/11)*Oi((70-x)/15)*Oi((p-15)/12);(v||y||b)&&c.push({i:d,x:f,y:m,z:g,jaw:v,lip:y,brow:b})}return{dispose(){n.dispose(),l.dispose(),u.material.dispose()},set(d,f,m,g){for(let x of c){let p=d*(x.jaw*14+x.lip*4);s.setXYZ(x.i,x.x*(1-x.lip*f*.24),x.y+r*(x.brow*(g*(x.x<0?1:.52)+6*Oi((78-Math.abs(x.x)/r)/46))+m*x.lip*(Math.abs(x.x)/r)*.22-p),x.z+r*(x.lip*f*5-x.jaw*d*1.5))}s.needsUpdate=!0,o.forEach(([x,p,_],v)=>{let y=D(Math.PI*v/(o.length-1)),b=x*(1-f*.26*y),S=p+r*(2+m*Math.abs(x)/r*.2);h.setXYZ(v*2,b,S,_+r*(4+f*6)),h.setXYZ(v*2+1,b,S-r*(d*22+3)*y,_+r*(5+f*6))}),h.needsUpdate=!0}}}function Qm(i){let t=new ys,e=new bs(-1,1,1,-1,.01,10),n=new ki("#fff3d6",2.56);n.position.set(-3,4,5);let s=new ki("#ffcd7f",3);s.position.set(2,1,-3),t.add(n,s,new vs("#fff8f2","#e2a080",1.72));let r=matchMedia("(prefers-reduced-motion: reduce)"),o,a,c,l,h,u,d,f,m,g,x;function p(){c?.dispose(),a?.removeFromParent(),l=c=a=u=null}function _(y,b,S){if(o||(o=new ra({canvas:i,antialias:!0,alpha:!0}),o.setSize(256,256,!1)),u!==y){p(),u=y,a=y.root.clone(),t.add(a),a.position.set(0,0,0),a.rotation.set(0,b.who==="you"?-.245:.245,0),l=a.getObjectByName("Head"),l&&(c=b3(l),h=l.getObjectByName("Lids"),x=l.userData.unit);let T=l?l.getWorldPosition(Lt()):Lt(0,.28,0),E=l?303*l.userData.unit*l.getWorldScale(Lt()).y:.302;Object.assign(e,{left:-E,right:E,top:E,bottom:-E}),e.position.set(T.x,T.y+.068,3),e.lookAt(T.x,T.y-(l?.075*E:0),0),e.updateProjectionMatrix()}g=b.mood,d=v3(b.silent?"":b.text,g),f=S,m=-1/0,v(S)}function v(y){if(!a||y-m<1/40||r.matches&&m>=f)return;m=y;let b=r.matches?0:y-f,[S,T]=d(b);if(l){let E=Math.max(0,1-Math.abs(y%3.77-.92)/.105);h.scale.y=x*(1-(r.matches?0:.968*E));let M=D(Oi(b*1.38)*Math.PI),w=g==="wary"||g==="smile";l.rotation.set(-.04+.025*D(b*3)+S*.047+(g==="down"?.23:g==="quiet"?.107:g==="shout"?-.16:0),.04*D(1.9*b)+(w?-.46*M:0),-.036+(g==="dry"?.13:0)),c.set(S,T,g==="smile"?1:g==="down"?-.45:0,(g==="dry"?-7:2)+M*(w?13:6))}else a.rotation.z=.055*D(b*2);o.render(t,e)}return{begin:_,update:v,release:p}}var M3={new:["Nikos","Speak to Nikos about the cat"],errand:["Thaleia","Take the coin to Thaleia"],story:["Thaleia","Tell Thaleia about Myrto"],refund:["Nikos","Return the coin to Nikos"],bowl:["bowl","Put a sardine in the cat\u2019s bowl"],watch:["bowl","Feed the cat before the first shift"],jar:[null,"The cat\u2019s meals are paid for till summer."],regulars:[null,"Nikos buys his own dinner here now."],hired:[null,"There\u2019s a stool for the new gull keeper."]};function uu(i){let[t,e]=M3[i.breakfast];return{id:t,label:e,verb:t==="bowl"?"feed":"talk"}}var t1=(i,t)=>({who:i,text:t}),zi=i=>t1("you",i),Ul=(i,t)=>({who:i,text:t,silent:!0}),rn=(i,t)=>({label:i,run:t,silent:!0});function e1({account:i,sequence:t,choose:e,say:n,leave:s,save:r,world:o}){let a=i.life,c=rn("Leave.",s),l=(d,f=!1)=>{let m=vo(a,{type:"breakfast",choice:d,stall:f});o.sites.sync(a),r(),s(),n(m.error??m.text??uu(a).label,a.credit?"Breakfast for One \xB7 Complete":"Breakfast for One")};function h(d,f){let m=rn("Ask about something else.",f),g=x=>t1(d,x);if(d==="Nikos"&&a.breakfast==="new")return t([g("Here. Pay for the cat\u2019s breakfast tomorrow, would you? Don\u2019t say who sent it.")],[rn("Why can\u2019t you do it?",()=>t([zi("Why can\u2019t you do it?"),g("I tried. Bought a mullet, left an extra coin on the scales. Got halfway down the pier and there it was, tucked up under the gills."),g("She\u2019ll take it from you. Tell Thaleia you\u2019re fond of the cat.")],[rn("Take the coin.",()=>l("take")),c])),rn("Take the coin to Thaleia.",()=>l("take")),m,c]),!0;if(d==="Myrto"&&a.breakfast==="errand")return t([g("You\u2019re going to the fish stall? Take this along. It\u2019s for the cat.")],[rn("Somebody\u2019s paid for tomorrow.",()=>t([zi("Somebody\u2019s paid for tomorrow."),g("Friday, then."),zi("Is everybody doing this?"),g("Oh, I hope so."),g("When I came here, I slept under the baths. Thaleia\u2019s father paid me a fish a day to keep the gulls off his stall."),zi("Did it work?"),g("He gave me a stool. An hour in, I\u2019d be asleep."),Ul(d,"She wipes the wet coin on her skirt."),g("He\u2019d wake me up to pay me.")],[rn("I\u2019ll tell her about the stool. Keep your coin.",()=>l("hear"))])),m,c]),!0;if(d==="Thaleia"){let x=rn("Trade at the stall.",()=>e({verb:"trade",id:"fish"}));if(["errand","story"].includes(a.breakfast)){let _=[rn("Put it in the jar.",()=>t([g("I\u2019ll need a bigger jar. Here, would you put a sardine in his bowl while I finish this order?")],[rn("I\u2019ll feed him.",()=>l("pool"))])),rn("Would you like me to give it back?",()=>t([g("Please. Tell him the stall\u2019s doing all right."),zi("Is it?"),g("It will be if I can get them to buy their own bloody dinners.")],[rn("Take the coin back.",()=>l("return"))])),rn("Let me think.",s)];return a.breakfast==="story"&&_.unshift(rn("Myrto told me about her first job.",()=>t([zi("Your father used to pay Myrto in fish. Could you do that for somebody?"),g("Pay them to do what?"),zi("Keep the gulls off tomorrow."),Ul(d,"Thaleia turns the jar over. She counts the coins into little piles of three."),g("There\u2019s a lad who comes round at closing time for the heads. Says he\u2019s got six cats at home."),g("I\u2019ll ask him. Here, give ours his fish. I\u2019m going to see if we\u2019ve still got that stool.")],[rn("I\u2019ll feed him.",()=>l("hire"))]))),t([g("Can I get you something?")],[rn("Somebody\u2019s paid for the cat\u2019s breakfast.",()=>t([zi("Somebody\u2019s paid for the cat\u2019s breakfast."),g("Was it Nikos?"),zi("I\u2019d rather keep that to myself."),Ul(d,"She lifts the lid of a jar. There are eleven coins inside."),g("That\u2019s just this week.")],_)),x,m,c]),!0}let p={jar:"He\u2019s paid up till the middle of summer.",hired:"Don\u2019t sit there. That\u2019s somebody\u2019s job.",regulars:"Nikos bought a whole mullet yesterday. I gave him his change in front of witnesses.",bowl:"His bowl\u2019s beside the stall. Mind your fingers.",watch:"There\u2019s his bowl. You can use one of mine."}[a.breakfast];if(p)return t([g(p)],[x,m,c]),!0}return d==="Nikos"&&a.breakfast==="refund"?(t([zi("Thaleia says the stall\u2019s doing all right. She\u2019d like you to buy your own dinner."),g("Well. In that case, I\u2019ll have a mullet."),Ul(d,"He holds out the coin again."),zi("You can do that bit yourself.")],[rn("Leave him to it.",()=>l("return"))]),!0):!1}function u(){let d=[];ni(a,"fish")&&d.push(rn("Give him one of your sardines.",()=>l("feed"))),d.push(rn("Use the fish Thaleia set aside.",()=>l("feed",!0)),rn("Catch a fresh one at the inner pier.",()=>e({verb:"fish",id:"shallows"})),c),t([Ul("cat","You tap the rim of the bowl. A paw comes down on your hand to keep it there.")],d)}return{speak:h,bowl:u}}var se=i=>document.getElementById(i),Qr=(i,t,e)=>{let n=document.createElement("button");return n.textContent=i,n.onclick=t,e.append(n),n},Nl=["I","II","III","IV"],hr;function n1(i,t=!1){if(window.AudioContext)try{hr??(hr=new AudioContext),hr.state==="suspended"&&hr.resume();for(let e=0;e<4;e++){if(!(i&1<<e))continue;let n=hr.currentTime+.058*e;for(let[s,r,o]of[[1,.07,1.4],[2.014,.025,.61],[3.8,.012,.24]]){let a=hr.createOscillator(),c=hr.createGain();a.frequency.value=[392,493.88,587.33,783.99][e]*s,a.connect(c).connect(hr.destination);let l=c.gain;l.setValueAtTime(1e-4,n),l.exponentialRampToValueAtTime(t?r*.32:r,n+.007),l.exponentialRampToValueAtTime(1e-4,n+(t?.1:o)),a.start(n),a.stop(n+o+.03)}}}catch{}}var S3={offer:"A porter on the quay is looking for a stranger with a good pair of lungs.",bells:"Bion offered me five obols to shout \u201CSell it!\u201D when Nikos lowers his hands. Nikos is praying at the shrine. Follow the blue banners north from the dolphin fountain and quiet the four bells.",ready:"The bells are quiet. I can signal Bion at the arch. The first words Nikos hears will be Hermes\u2019s answer about selling Petrel.",public:"I told Nikos about Bion\u2019s offer. Do I tell him about his brother\u2019s hand too?",figs:"I kept quiet. Nikos heard Ione offer a boy two figs on credit.",lease:"Ione said \u201CTake them, love. Your mother can pay me when she\u2019s got it.\u201D Meet Nikos at the green awning beyond the fruit stall."};function i1({account:i,world:t,view:e,anchor:n,camera:s,choose:r,say:o,player:a,clock:c,release:l,closeJournal:h,clear:u}){let d=Qm(se("portrait")),f=se("conversation"),m=se("ritual"),g=t.ritual,x=ot=>t.targets.get(ot),p=i.oracle,_=i.recent,v=0,y=null,b=0,S=!1,T,E,M;function w(){i.oracle=p,i.recent=_,i.save()}let A=e1({sequence:at,choose:r,say:o,leave:Q,save:w,world:t,account:i});function I(ot){_.push(ot),_=_.slice(-34)}function N(ot,P){let bt=ud(p,ot,P);if(bt===p)return!1;p=bt;let G=dn[p.stage];return G&&ot!=="finish"&&(v=i.life.paid?0:G.fee,rs(i.life,v),I(G.text+(v?" +"+v+" obols.":""))),w(),!0}function F(){let[,ot]=ka(p);se("beacon").title=ot,se("beacon").setAttribute("aria-label",ot),se("beacon").hidden=!!p.visited,g.arrange(p,i.life.shrine),S=!1}F();function O(){if(p.visited)return U();let[ot]=ka(p);r({verb:ot==="arch"?"inspect":"talk",id:ot})}se("beacon").onclick=O;function U(ot=!1){let P=dn[p.stage];se("recap").textContent=P?.text??S3[p.stage],se("purse").textContent="Purse \xB7 "+ni(i.life,"coin")+" obols"+(i.life.pending?" \xB7 "+i.life.pending+" held for a free slot":"")+(i.saved?"":" \xB7 Saving unavailable on this device");let bt=uu(i.life),G=!i.life.shrine&&bt.id==="Nikos"&&["offer","bells"].includes(p.stage);se("errand").textContent=G?"Find Nikos at the shrine of Hermes":bt.label,se("errand").disabled=ot||G||!bt.id||!f.hidden,se("errand").onclick=()=>{h(),r(bt)};let W=!f.hidden||!!p.visited;se("follow").hidden=!W&&p.stage==="bells"&&!i.life.shrine,se("follow").disabled=ot&&!W,se("follow").textContent=W?"Return":ka(p)[1],se("follow").onclick=()=>{h(),W||O()},se("replay").hidden=!p.visited||!f.hidden,se("replay").textContent="Replay quest",se("replay").onclick=()=>{se("replay").textContent="Replay? Fees are paid once.",se("replay").onclick=()=>{h(),p=ad(p),_=[],w(),F()}}}function Q(){if(f.hidden&&!y)return;d.release(),x("Kore").root.visible=!0,x("counter").root.visible=!0,T=null,E=null,se("tablet").open&&se("tablet").close(),f.hidden=m.hidden=!0,y=null,document.body.classList.remove("inScene"),w();let ot=dn[p.stage];S&&ot&&!p.visited&&o("The next day \xB7 "+(v?"+"+v+" obols \xB7 ":"")+"Find Bion to see how things turned out.",rd),F(),l()}se("leave").onclick=se("breakOff").onclick=Q;function B(ot){u(),T=ot,e.framePair(n.position,ot.root.position),f.hidden=!1,U()}function rt(ot,P){let bt=ot.who==="you"?a():x(ot.who),G=ot.who==="you"?"You":bt.name;E=ot,se("speaker").textContent=ot.silent?"Portus Debitum":G,se("role").textContent=ot.silent?"":bt.role??"",se("line").textContent=ot.text,f.classList.toggle("aside",!!ot.silent),f.classList.toggle("player",ot.who==="you");let W=se("replies");W.replaceChildren();for(let et of P){let Mt=Qr(et.label,()=>{E===ot&&Mt.isConnected&&et.run()},W);et.silent&&(Mt.className="action"),et.next&&(Mt.className="next")}f.scrollTop=0,I((ot.silent?"":G+" \xB7 ")+ot.text),o(ot.text,ot.silent?null:G,"Local"),d.begin(bt,ot,c())}f.querySelector(".speech").onclick=()=>f.querySelector(".next")?.click();function at(ot,P,bt=0){bt+1<ot.length?rt(ot[bt],[{label:"Continue",next:!0,run:()=>at(ot,P,bt+1)}]):rt(ot[bt],P)}function vt(ot){let P=se("tablet"),bt=se("sign"),G={},W="Nikos has paid 20 of the 30 obols. Fill in the two blank lines before you seal the tablet.",et=se("waxHint");et.textContent=W,bt.disabled=!0;for(let[Mt,ut,yt]of[["debt","balance",[[5,"5"],[10,"10"],[20,"20"],[30,"30"]]],["pledge","pledge",[["Petrel","Petrel"],["skiff","The skiff"]]]]){let ce=se(Mt);ce.replaceChildren();for(let[ue,L]of yt){let C=Qr(L,()=>{G[ut]=ue;for(let K of ce.children)K.setAttribute("aria-pressed",C===K);bt.disabled=!(G.balance&&G.pledge),et.textContent=W},ce);C.setAttribute("aria-pressed",!1)}}se("putBack").onclick=()=>P.close(),bt.onclick=()=>{let Mt=Fu(G);if(Mt){et.textContent=Mt;return}N(ot.event,G)&&(P.close(),I("\u203A Sealed for 10 obols against the skiff."),St(ot.to))},P.showModal()}function St(ot,P){let bt=fd(p,ot),G=bt.choices.map(W=>({...W,run(){if(W.challenge==="lease")return vt(W);if(W.event&&!N(W.event)||(W.silent&&I("\u203A "+W.label),!W.to))return Q();W.to==="loud"&&(x("Bion").greet=c()+1.75,x("Doros").glance=c()+2.1),St(W.to,W.silent?null:{who:"you",text:W.label,mood:W.mood})}}));at(P?[P,...bt.lines]:bt.lines,G)}function Ut(ot){B(ot);let P=dd(p,ot.id);!["lease","public","figs"].includes(P)&&A.speak(ot.id,()=>Z(ot,P))||Z(ot,P)}function Z(ot,P){if(P){S=!dn[p.stage],St(P);return}let bt=new Set;function G(){let W=[],et={Thaleia:"fish",Ione:"fruit"}[ot.id];return et&&W.push({label:"Trade at the stall.",silent:!0,run:()=>r({id:et,verb:"trade"})}),ot.replies.forEach(([Mt,ut],yt)=>{bt.has(yt)||W.push({label:Mt,run(){bt.add(yt),at([{who:"you",text:Mt},{who:ot.id,text:ot.id==="cat"&&yt===0&&t.sites.fed?"One paw slides over the rim of the bowl. You take the hint.":ut,silent:ot.id==="cat"}],G())}})}),W.push({label:ot.id==="cat"?"Leave him to it.":"Goodbye.",silent:!0,run:Q}),W}rt({who:ot.id,text:ot.opening,silent:ot.id==="cat"},G())}let $=Nl.map((ot,P)=>Qr(ot,()=>{if(y!=="cords"||!N(P))return;let bt=p.bells&bo[P];n1(bt||bo[P],!bt),k()},se("cords")));m.addEventListener("click",ot=>{if(y!=="cords"||p.stage!=="bells"||ot.target!==m)return;let P=$.map(G=>G.getBoundingClientRect()),bt=P[1].x-P[0].x;P.forEach(({x:G,y:W,width:et},Mt)=>{Math.abs(ot.clientX-G-et/2)<bt*.49&&ot.clientY>=W-bt&&ot.clientY<W+65&&$[Mt].click()})});function k(){let ot=p.stage==="ready",P=Nl.filter((G,W)=>p.bells&1<<W);se("chapter").textContent=ot?"Bell arch \xB7 All quiet":"Bell arch \xB7 "+(4-P.length)+" of 4 quiet",se("task").textContent=ot?"Nikos is waiting at the shrine. Wave when you\u2019re ready.":"Quiet all four bells. Each cord switches its own bell and its immediate neighbours between ringing and tied.",$.forEach((G,W)=>{let et=!!(p.bells&1<<W);G.textContent=Nl[W],G.classList.toggle("tied",!et),G.dataset.state=et?"Rings":"Tied",G.setAttribute("aria-label","Pull cord "+Nl[W]+", "+G.dataset.state),G.hidden=ot});let bt=se("ritualActions");bt.replaceChildren(),ot?Qr("Wave to Bion",()=>{if(y="walk",b=c(),matchMedia("(prefers-reduced-motion: reduce)").matches)return _t();se("chapter").textContent="The first thing you hear",se("task").textContent="Nikos whispers to Hermes and covers his ears.",bt.replaceChildren(),Qr("Skip scene",_t,bt)},bt):(Qr("Hear loose bells",()=>n1(p.bells),bt),Qr("Hint",()=>{let G=hd(p.bells);se("task").textContent="Try cord "+Nl[G[0]]+" first. "+(G.length===1?"That\u2019s the last one.":"You\u2019ll need "+(G.length-1)+" more pull"+(G.length===2?"":"s")+" after that.")},bt))}function X(){if(p.stage==="lease")Ut(x("Damaris"));else if(["signed","sale"].includes(p.stage))Ut(x("Bion"));else return!1;return!0}function ft(){return["bells","ready"].includes(p.stage)?(u(),y="cords",document.body.classList.add("inScene"),m.hidden=!1,k(),!0):!1}function _t(){y==="walk"&&(g.procession(4.5,.03),y="answer",S=!0,m.hidden=!0,B(x("Nikos")),St("answer"))}function ht(ot,P,bt){if(!bt&&!i.life.shrine&&Math.hypot(n.position.x-Ai[0],n.position.z-Ai[1])<5.7&&(i.life.shrine=!0,w(),g.arrange(p,!0),se("journal").hidden||U()),M=bt||!f.hidden||!!y||!se("help").hidden,g.animate(ot,P,p.bells),d.update(ot),x("Doros").glance>ot&&T?.id==="Bion"&&(x("Doros").root.rotation.y=-1.72),!y){if(T&&Math.hypot(T.point[0]-Ei[0],T.point[1]-Ei[1])<2.2&&["Damaris","Nikos","Bion"].includes(T.id)){x("Kore").root.visible=!1;let yt=innerHeight<=500&&innerWidth>innerHeight;return{center:[Ei[0]+(yt?1.06:.05),1.18,Ei[1]-.15],yaw:2.74,pitch:.141,range:Math.max(6.1,4.65/s.aspect),shift:yt?0:Math.min(innerHeight*.19,f.offsetHeight*.46)}}return}x("counter").root.visible=!1;let G=ot-b,W=s.aspect;if(y==="cords")return x("Doros").root.visible=!1,{center:[Ai[0],2.42,Ai[1]],yaw:0,pitch:.048,range:Math.max(5.32,5.47/W),shift:Math.min(innerHeight*.175,se("prompt").offsetHeight*.6)};y==="walk"?(g.procession(G,P),G<1&&a().animate(ot,P,0,!1,!0),G>=2&&!se("task").textContent.startsWith("A boy")&&(se("task").textContent="A boy puts two figs back in Ione\u2019s basket. She holds them out to him."),G>=4.56&&_t()):g.procession(Math.max(4.56,G),P);let et=innerHeight<=500&&innerWidth>innerHeight,Mt=y==="walk"?Math.min(innerHeight*.16,85):et?0:Math.min(innerHeight*.2,f.offsetHeight*.47),ut=y==="walk"?jt(G/4.5,0,1):1;return{center:[Ai[0]+(et&&y==="answer"?-.4:1.16),1.25,Ai[1]-.4+1.53*ut],yaw:-.12+.24*ut,pitch:.26,range:Math.max(7.9-1.25*ut,7.61/W),shift:Mt}}function Ft(){let ot=(bt,G)=>(G.project(s),bt.style.left=(G.x+1)*50+"%",bt.style.top=(1-G.y)*50+"%",G),P=se("beacon");if(y==="cords"&&g.bells.forEach(({pendulum:bt},G)=>{let W=bt.getWorldPosition(Lt());W.y-=.88,ot($[G],W)}),P.hidden=!!(M||p.visited||p.stage==="bells"&&!i.life.shrine),!P.hidden){let bt=x(ka(p)[0]),G=ot(P,Lt(bt.point[0],bt.height?bt.height+.42:3.56,bt.point[1]));P.hidden=G.z>1||Math.abs(G.x)>.93||Math.abs(G.y)>.9}}return{speak:Ut,showJournal:U,bowl(){uu(i.life).id==="bowl"?(B(x("cat")),A.bowl()):(l(),o(i.life.credit?"The cat is asleep. His ears are keeping watch.":"Nikos has been asking who pays for his breakfast.","The cat\u2019s bowl"))},leave:Q,update:ht,project:Ft,atArch:ft,atCounter:X,get locked(){return!!y}}}function w3(i,t,e){let n=Math.atan2(e.x-t.x,e.z-t.z),s=Math.atan(Math.tan(i-n));return Math.sign(s||1)*Math.max(0,.72-Math.abs(s))}function s1(i,t){let e=Lt(0,.74,.29),n={yaw:.32,pitch:.759,zoom:1.033},s={...n},r={...n},o=[...t.targets.values()].filter(m=>m.kind==="house"),a=document.getElementById("conversation"),c=document.querySelector("#north svg"),l=0,h=0,u=0,d=0;function f(m,g,x,p){for(let A in r){let I=A==="yaw"?Zn(r[A],s[A]):s[A]-r[A];r[A]+=Math.abs(I)<1e-5?I:I*(1-Math.exp(-(A==="zoom"?15:22)*m))}a.hidden&&(l=0),h+=(l-h)*(1-Math.exp(-6*m)),Math.abs(h-l)<1e-5&&(h=l);let _=r.yaw+h,{pitch:v,zoom:y}=r,b=g.clone();b.y+=.83,e.lerp(b,1-Math.exp(-14*m));let S=(x?16.8:15.28)*y*jt(1/Math.sqrt(i.aspect),1,1.34);if(p&&(e.set(...p.center),_=p.yaw,v=p.pitch,S=p.range),i.position.copy(e).addScaledVector(Lt(D(_)*j(v),D(v),j(_)*j(v)),S),!p){let A=i.position;A.y=Math.max(A.y,De(A.x,A.z)+.48);for(let{bounds:I}of o){let N=Math.max(0,I.min.x-A.x,A.x-I.max.x,I.min.z-A.z,A.z-I.max.z),F=jt(1-N/2,0,1);A.y+=Math.max(0,I.max.y+.44-A.y)*F*F*(3-2*F)}}i.lookAt(e);let T=innerHeight<=500&&innerWidth>innerHeight,E=p?0:T&&!a.hidden?-Math.min(innerWidth*.22,a.offsetWidth*.52):0,M=p?p.shift:!T&&!a.hidden&&innerWidth<=940?Math.min(innerHeight*.155,a.offsetHeight*.46):0,w=1-Math.exp(-9*m);u+=(E-u)*w,d+=(M-d)*w,Math.abs(u)+Math.abs(d)>.05?i.setViewOffset(innerWidth,innerHeight,u,d,innerWidth,innerHeight):i.view?.enabled&&i.clearViewOffset(),i.updateMatrixWorld(),c.style.transform="rotate("+_+"rad)"}return{update:f,get yaw(){return r.yaw+h},framePair(m,g){l=w3(s.yaw,m,g)},reset(){l=0,Object.assign(s,n)},zoomBy(m){s.zoom=jt(s.zoom*m,.37,1.62)},drag(m,g){s.yaw+=h,r.yaw+=h,l=h=0,s.yaw-=m*.007,s.pitch=jt(s.pitch+g*.005,.23,1.34)}}}function T3(i,t,e){let n=jt((i-t)/(e-t),0,1);return n*n*(3-2*n)}function r1(i,t,e){let n=(S,T)=>T3(t,S,T),s=(S,T,E,M)=>n(S,T)*(1-n(E,M)),r=s(0,.102,.105,.196),o=s(.096,.214,.235,.385),a=jt((t-.17)/.192,0,1),c=s(.596,.631,.636,.67)+.45*s(.51,.532,.54,.56),l=s(.627,.702,.718,.829),h=n(.713,.966),u=s(.782,.909,.921,1),d=n(.175,.356)*(1-h),f=1-n(0,.14)+n(.903,1),m=.029*D(e*3.44),g=i==="net",x=i==="rod",p=D(gt*h),_=.105+.164*o+.076*d-.084*r-.155*l-.09*u+m*.42,v=(g?.52:.245)*(r-o*.84)+.23*l-.21*p,y=x?[.54+.37*r+.47*o+.23*d+.2*l,.77+.84*r-.33*o+.57*l+.28*u,.22,.13]:[.29-.54*r+.91*o+.48*d-.32*l+.52*p,1.04+.15*r-.72*o-.47*d+.96*l+.62*u,.32+.35*o-.49*r,.16+(g?.57:.27)*r],b=x?[.36+.34*d+.21*o-.32*l,.96-.45*d+.82*l+.41*p,-.56,.085]:[.32+.33*r+.48*o+.44*l-.19*p,.95-.4*o+.52*p+.16*u,-.34-.21*l,.15];return{right:y,left:b,lean:_,turn:v,breath:m,out:d,ready:f,windup:r,cast:o,bite:c,strike:l,lift:u,flight:a,haul:h,pull:p,pitch:.71+.96*r-.52*o-.35*d-.14*c+.48*l+.17*u+m}}function o1({arms:i,torso:t,head:e},n){t.rotation.set(n.lean,n.turn,-.046-.094*n.windup+.057*n.strike),e.rotation.set(.32-n.lean*.63+.1*n.lift-.16*n.windup,-n.turn*.81,.034);for(let s of i){let[r,o,a,c]=s.a<0?n.right:n.left;s.joint.rotation.set(-r+n.breath,a,c*s.a),s.fore.rotation.set(-o,a*.38,-s.a*.046)}}var Ae=(i,t=1)=>new zt(i).multiplyScalar(t),to=(i,t,e)=>new zt(i).lerp(new zt(t),e),Ln="#773e20",Vi="#472519",_n="#d69236",Cs="#ffd577";var x0=new Map;function A3(i,t){if(!x0.has(t)){let s=Ie(4831),r=new Uint8Array(16384*4);for(let c=0;c<16384;c++){let h=255-(t?14*((c+(c>>7))%2)+7*((c>>7)%3):0)-s()*(t?56:39);r.set([h,h,h,255],4*c)}let o=new Zi(r,128,128);o.wrapS=o.wrapT=Yi,o.generateMipmaps=!0,o.minFilter=bi,o.magFilter=bn,o.needsUpdate=!0;let a=i.material.clone();a.map=o,a.color.multiplyScalar(1.025),x0.set(t,a)}i.material=x0.get(t);let e=i.geometry.attributes.position,n=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let r=t?2.77:4.53;n[2*s]=r*(e.getX(s)+e.getZ(s)*.74),n[2*s+1]=r*(e.getY(s)-e.getZ(s)*.33)}i.geometry.setAttribute("uv",new $t(n,2))}function Jn(i,t,e){let n=q(i);return n.name=t,e(n),Ht(n),A3(n.children[0],["linen","bordered","apron","Scarf ends","Tunic hem"].includes(t)),n}function eo(i,t,e,{closed:n=!0,cap:s=n}={}){let r=[],o=[],a=[],c=Ae(t),l=e[0].length,h=(...g)=>{for(let x of g){r.push(x),o.push([x[0],x[1],x[2]]);let p=x[3]??1;a.push(c.r*p,c.g*p,c.b*p)}};for(let g=1;g<e.length;g++){let x=e[g-1],p=e[g];for(let _=0;_<(n?l:l-1);_++){let v=(_+1)%l;(g+_)%2?(h(x[_],x[v],p[_]),h(x[v],p[v],p[_])):(h(x[_],x[v],p[v]),h(x[_],p[v],p[_])),s&&_>0&&v&&(g===1&&h(x[0],x[v],x[_]),g===e.length-1&&h(p[0],p[_],p[v]))}}let u=Kt(i,t,o),d=u.geometry.attributes.normal,f=new Map,m=Lt();for(let g=0;g<r.length;g++){let x=r[g];f.has(x)||f.set(x,Lt()),f.get(x).add(m.fromBufferAttribute(d,g))}for(let g of f.values())g.normalize();for(let g=0;g<r.length;g++){let x=f.get(r[g]);m.fromBufferAttribute(d,g),m.dot(x)>.46&&m.lerp(x,n?.265:.155).normalize(),d.setXYZ(g,m.x,m.y,m.z)}return u.geometry.setAttribute("color",new $t(a,3)),u}function Pe(i,t,e,n=12,s=null,r=!0){return eo(i,t,e.map(([o,a,c=a,l=0,h=0,u=1],d)=>Array.from({length:n},(f,m)=>{let g=It*m/n,x=[l+a*D(g),o,h+c*j(g),u];return s?s(x,g,d,m):x})),{cap:r})}function Ge(i,t,e,n=7,s=[0,0,1]){let r=Lt(...s),o=e.map(c=>Lt(c[0],c[1],c[2])),a=e.map(([c,l,h,u,d=u,f=1],m)=>{let g=o[Math.min(m+1,o.length-1)].clone().sub(o[Math.max(m-1,0)]).normalize();Math.abs(g.dot(r))>.998&&(r=Math.abs(g.x)<.8?Lt(1,0,0):Lt(0,1,0));let x=g.clone().cross(r).normalize();return r=x.clone().cross(g).normalize(),Array.from({length:n},(p,_)=>{let v=It*(_+.5)/n;return[...o[m].clone().addScaledVector(x,u*D(v)).addScaledVector(r,d*j(v)).toArray(),f*(.94+.06*j(v))]})});return eo(i,t,a)}function Rs(i,t,e){return eo(i,t,e,{closed:!1})}var no=i=>jt(i,0,1);function a1(i,{look:t,colors:e,features:n,fit:s},r){let o=q(i),{form:a,build:c,beard:l}=t,{skin:h,hair:u}=e,d=s.head*.001;o.scale.set(d*[.934,1,1.098][c],d,d),r.scale.copy(o.scale);let f=n.jaw*(a?.814:1)*[.999,1.075,1.139][c],m=to(h,"#a63122",a?.56:.225),g=to(h,"#b13517",.19),x=(a?-155:-183)+(1-n.jaw)*24,p=n.smile,v=[[x,81*f,148,129,99,23,.66],[x+14,96*f,160,145,107,13,.82],[-119,109*f,154,141,98,-21,.94],[-99,113*f,155,139,96,-55,1],[-72,120*f**.5,151,134,111,-91,.94],[-35,141,146,132,115,-121,.91],[-12,145,136,119,105,-140,.82],[7,145,137,112,95,-147,.63],[33,147,151,136,117,-147,.95],[71,148,145,131,102,-137,.99],[115,130,121,102,78,-115,.87],[143,91,88,70,56,-90,.83],[166,38,34,27,17,-35,.9]].map(([M,w,A,I,N,F,O],U)=>{let Q=U<3&&!a?l===3?.62:.89:1,rt=[[0,U===4?M+3:M,A,1],[w*.287,M,A-3,.99],[w*.6,U===5?M+5:M,I,.965],[w*.845,U===5?M+8:M,N,.96],[w,U<5?M+(5-U)*4:M,N*.61,.9],[w*.994,M+Math.max(0,5-U)*5,F*.21,.81],[w*.8,M,F*.725,.84],[w*.473,M,F*.953,.9],[0,M,F,.87]];return[...rt,...rt.slice(1,-1).reverse().map(([at,vt,St,Ut])=>[-at,vt,St,Ut])].map(([at,vt,St,Ut])=>[at,vt,St,O*Ut*Q])});eo(o,h,v);let y=to(u,"#170f12",.68),b=Ae(y,.47);for(let M of[-1,1]){let w=q(o,153*M,-18,29,.41*M);tt(w,g,M*6,0,0,38,47,26,!0),tt(w,Ae(g,.51),M*13,3,22,17,27,7,!0),Ge(w,h,[[4*M,-10,24,5],[M*17,6,24,6],[M*6,15,22,4],[M,10,22,1]],5),a&&(tt(w,_n,11*M,-39,13,10),tt(w,Cs,11*M,-53,13,7,15,7));let A=q(r,M*64,0,128,M*.393),I=M===1?7*p:-4,N=a?1.105:1,F=(St,Ut,Z)=>[St*M,Ut*N,Z],O=F(42,2,1),U=F(-38,-3,1),Q=[U,F(-14,11+I*.34,9),F(9,13+I*.43,11),F(26,10,6),O],B=[U,F(-14,-12,9),F(10,-12,10),F(27,-5,6),O];Rs(A,"#ffebc9",[B,Q]);let rt=q(A,9-4*M,1,12);tt(rt,"#361c12",0,0,0,13,13,4,!0),tt(rt,"#150f12",0,1,2,8.4,11,3,!0),tt(rt,"#fff9df",-3,6,5.2,2.5,2.7,1.4),Ge(A,b,Q.map(([St,Ut,Z],$)=>[St,Ut,Z+3,[1,3,4,4,a?3:1][$]]),5),Ge(A,Ae(g,.581),B.map(([St,Ut,Z],$)=>[St,Ut-1,Z+1,$&&$<4?1.6:.3]),4),Rs(A,Ae(h,.755),[Q,Q.map(([St,Ut,Z],$)=>[St,Ut+[4,11,11,10,3][$],Z+1])]);let at=(a?.74:1)*n.brow,vt=[[-55,42,13,2],[-37,28,15,12],[-23,28,17,14],[7,37+I,14,15],[27,39+I,10,10],[55,19,-9,1]];Ge(q(o,M*64,0,128,M*.393),y,vt.map(([St,Ut,Z,$])=>[St*M,Ut+(M===1?1:-2),Z+5,$*at,$*1.17]),6)}E3(o,h,n.nose*(a?.77:1));for(let M of[-1,1]){let w=q(o,M*64,0,128,M*.393);Ge(w,Ae(h,.65),[[-21*M,-18,5,.7],[4*M,-23,10,1.8],[27*M,-18,7,1.3],[40*M,-11,3,.25]],5)}let S=-94+21*p,T=[[-62,-99,146],[-38,-99,154],[0,-96,157],[36,-94+p*4,155],[63,S-3,147],[79,S+7,140]],E=T.map(([M,w,A],I)=>[M,w-[0,5,8,6,2,0][I],A-[0,1,0,0,1,0][I]]);if(i.userData.lips=T.map(([M,w,A])=>[M*o.scale.x,w*d,A*d]),Rs(o,m,[E,T]),Ge(o,Ae(m,.256),T.map(([M,w,A],I)=>[M,w,A+1,[1.5,3.45,3.6,3.5,3.15,.55][I]]),6),Ge(o,Ae(h,.65),[[-21,-113,151,.2],[0,-115,153,2.1],[25,-111,151,.45]],5),Ge(o,Ae(g,.64),[[52,S+11,148,.3],[72,S+12,144,2],[89,S,132,.3]],5),l===1||l===2)C3(o,u,f,l);else if(!a||l===3){let M=Ie(371),w=[];for(let A=0;A<(l===3?1060:795);A++){let I=Math.floor(M()*4),N=Math.floor(M()*4),F=M(),O=M(),U=M()<.5?-1:1,Q=(St,Ut)=>St[N][Ut]*(1-F)+St[N+1][Ut]*F,B=St=>Q(v[I],St)*(1-O)+Q(v[I+1],St)*O,rt=B(0)*U,at=B(1),vt=B(2)+1.41;at>-112+Math.max(0,Math.abs(rt)-66)*.63||at<x+2||Math.abs(rt)<31&&at>-119||w.push([rt-1.95,at-2,vt],[rt+2,at-1.9,vt],[rt+M()*2-1,at+3.4,vt])}Kt(o,Ae(h,l===3?.22:.38),w)}}function E3(i,t,e){let n=[[-66.9,13,153,.64],[-65,16,161+22*e,.72],[-62,24,158+38*e,.78],[-57,27,155+45*e,.99],[-51,25,155+48*e,1.025],[-43,22,155+45*e,1.01],[-17,18,151+29*e,.99],[7,15,151+15*e,.93],[28,19,155,.91],[41,17,142,.86]],s=to(t,"#b73e26",.27);Pe(i,s,n.map(([r,o,a,c])=>[r,o,(a-108)*.5,0,(a+108)*.5,c]),12,([r,o,a,c],l,h)=>[r,o,a-(h===2||h===3?7:0)*Math.sin(2*l)**2,c]);for(let r of[-1,1])tt(i,Ae(s,.88),r*19,-56,155,11,8,12,!0)}function C3(i,t,e,n){let s=n===2,r=q(i);r.scale.x=s?e:.46,r.position.z=s?0:4,Pe(r,t,[[-211,39,34,0,90,.65],[-176,s?98:79,65,0,94,.87],[-146,119,90,0,72],[-115,119,94,0,64,1.2]],13);for(let o of[-1,1])Ge(i,t,[[0,-82,159,6],[o*23,-81,158,10],[o*45,-87,149,9],[o*65,-104,134,3]]),s&&Ge(i,t,[[o*132,36,56,21],[o*136,-52,62,24],[o*109*e,-117,81,40],[o*74*e,-151,123,34],[o*31,-171,147,15]])}function l1(i,{look:t,colors:e,fit:n}){let{style:s,build:r}=t;if(s===4)return;let o=q(i),a=n.head*.001;o.scale.set(a*[.934,1,1.098][r],a,a),s===0&&(o.scale.x*=1.061,o.scale.z*=1.022);let c=e.hair,l=Ie(237),h=(p,_=c,v=[0,0,1])=>Ge(o,_,p,7,v),u=to(c,"#d8aa87",.036);Pe(o,Ae(c,.78),[[-114,74,39,0,-62],[-51,138,86,0,-65],[21,148,109,0,-45],[93,149,148,0,-9],[148,125,135],[175,65,66]],15);let d=s===1,f=s===2,m=s===3,g=s===5;for(let p of[-1,1])h([[p*115,123,87,29],[p*137,64,73,30],[p*132,20,82,23],[p*128,-28,90,8]],Ae(c,.73));let x=g?25:16;for(let p=0;p<x;p++){let _=(p+.11)*It/x,v=j(_),y=D(_),b=v*78+34+13*D(p*3.3),S=(E,M,w,A,I=A)=>[D(_+w)*E,M,j(_+w)*E-8,A,I],T=Ae(p%4?c:u,.97+.46*l());if(f||g){let E=g&&v<.54,M=[S(84,159,.16,29),S(142,106,.04,30),S(146,b,0,20)];if(E){for(let w=1;w<6;w++)M.push(S(167+8*D(w*2),b-w*(39+p%3*5),-.05+.05*D(w*1.6),w===5?8:17));p%3===0&&tt(o,_n,...M[6].slice(0,3),18,10,17)}h(M,T,[y,0,v])}else if(d)h([S(16,156+D(5*_)*7,.18,31),S(111,132+j(_*3)*11,.09,39),S(144,b+17,0,30),S(125,b-34,-.04,6)],T,[y,0,v]);else if(v<.65){let E=m?-169:-63,M=38+l()*21;h([S(99,138,-.14,45),S(142,119,.03,M),S(175,b+60,.088,M*.94),S(m?172:166,b+22,-.036,M*.76),S(m?154:153,b+E+(m?0:19*D(p*4.9)),-.192,24),S(m?181:171,b+E-19,-.33,5)],T,[y,0,v])}}if(f){tt(o,c,0,165,-128,101,92,96,!0);for(let p=0;p<7;p++){let _=p*It/7;h([[28*D(_),133,-96+35*j(_),30],[74*D(_),157,-121+72*j(_),37],[57*D(_+.5),224,-147+62*j(_+.5),33],[0,237,-139,15]],Ae(c,1+.28*(p%2)))}Pe(o,_n,[[118,91,79,0,-106],[135,87,77,0,-116]])}if(s===0||m){let p=[[[33,94,56,53],[-19,167,89,58],[-84,162,134,39],[-104,120,138,34],[-134,98,141,26],[-159,120,129,6]],[[-33,122,87,39],[16,134,98,29],[60,149,114,33],[112,182,84,39],[157,164,60,29],[144,126,59,10]],[[43,139,67,39],[81,132,120,32],[117,109,122,33],[135,64,92,21],[130,32,83,3]],[[9,128,13,45],[1,195,64,46],[-51,218,49,37],[-97,175,-16,21]],[[42,142,-4,37],[95,178,-19,46],[132,149,-63,40],[163,114,-61,8]],[[-35,149,-51,30],[-88,174,24,52],[-140,150,40,38],[-164,100,69,29],[-154,71,83,5]],[[-48,138,139,25],[-85,115,161,31],[-87,68,182,19],[-128,39,174,14],[-157,-22,178,11],[-138,-63,172,8],[-106,-51,171,3]],[[-132,93,73,15],[-210,99,130,26],[-232,42,139,16],[-209,22,148,11],[-189,43,142,4]]];for(let[_,v]of p.entries())h(v,Ae(_===1||_===5?u:c,_===6?.78:1.26));if(m||(h([[105,83,33,33],[159,87,65,34],[193,114,69,36],[237,100,57,24],[259,55,59,3]],Ae(c,1.12)),h([[112,30,-62,29],[182,20,-41,35],[206,57,-8,24],[191,81,7,4]],c),h([[-83,159,62,43],[-170,185,111,36],[-196,146,140,31],[-136,97,169,20],[-143,66,185,6]],Ae(c,1.32))),m)for(let _ of[-1,1])h([[_*148,57,47,26],[_*158,-12,91,31],[_*145,-95,109,23],[_*158,-152,73,14],[_*181,-164,67,3]],u)}}function R3(i,t,e,n,s,r){let o=s+.019*r,a=n.x+t*o,c=n.y;Pe(i,e,[[c-.025,.016*r,.058*r,a],[c+.014,.022*r,.078*r,a],[c+.056,.034*r,.069*r,a*.78],[-.012,.045*r,.052*r,0],[.018,.039*r,.039*r,0]],10);for(let l=0;l<4;l++){let h=(.056-.037*l)*r,u=(l===3?.016:.019)*r,d=[.47,0,-.57,-1.24,-1.88,-2.54,-3.05,-3.28+l*.09];Ge(i,e,d.map((f,m)=>{let g=m===7?.67:m===0?1.23:1;return[n.x+t*o*j(f),c+o*D(f),h-.004*m/7,u*g,u*g,m>5?.83:1]}),8)}Ge(i,Ae(e,1.025),[[.006*t,-.024,.026*r,.03*r,.034*r],[n.x*.72,c+o+.012,.046*r,.03*r,.031*r],[n.x-t*.56*o,c+o,.062*r,.026*r,.026*r],[n.x-t*(o+.016),c+.61*o,.058*r,.023*r,.023*r],[n.x-t*(o+.029),c+.005,.032*r,.021*r,.021*r],[n.x-t*(o+.027),c-.006,.021*r,.014*r,.015*r]],8)}function c1(i,t,e,n,s){let r=.83+.19*s.arm,o=new Map,a;function c(){a&&(a.visible=!1),a=null,t.visible=!0}function l(h,u){c();let d=Lt(-e*(u+.006),-.105*r-u*.33,0);if(!o.has(u)){let _=Jn(i,"Grip",v=>R3(v,e,n,d,u,r));_.matrixAutoUpdate=!1,o.set(u,_)}a=o.get(u),a.visible=!0,t.visible=!1,i.rotation.set(0,0,0),i.updateWorldMatrix(!0,!1);let f=Lt().setFromMatrixPosition(i.matrixWorld),m=h.clone().normalize(),g=Lt(1,0,0).transformDirection(i.matrixWorld);Math.abs(g.dot(m))>.98&&g.copy(Lt(0,1,0).transformDirection(i.matrixWorld));let x=Lt().crossVectors(m,g).normalize();g.crossVectors(x,m);let p=new pe().makeBasis(g,x,m).setPosition(f);return a.matrix.copy(i.matrixWorld).invert().multiply(p),a.matrixWorldNeedsUpdate=!0,d.applyMatrix4(p)}return{grip:l,relax:c}}var Is=.416,ur=.412,Ps=.098;function I3(i,t,e){Pe(i,e,[[-.092,.042,.061,-.003*t,.006,.85],[-.071,.046,.064],[-.029,.046,.054],[.016,.038,.041]],9);for(let n=0;n<4;n++){let s=.047-.029*n,r=[.163,.177,.165,.143][n],o=n===3?.014:.016;Ge(i,e,[[.019*t,-.069,s,o*1.36,o,.89],[.021*t,-.11,s,o*1.12,o],[-.003*t,.024-r,s,o,o],[-.034*t,-r,s+.004,o*.88,o*.86,.82],[-.044*t,-r,s+.005,.008,.009,.61]],6)}Ge(i,e,[[-.015*t,-.032,.02,.025,.029],[-.029*t,-.057,.057,.028,.026],[-.061*t,-.093,.07,.022,.02],[-.076*t,-.112,.048,.016,.014]],7)}function P3(i,t,e,n,s){Pe(i,t,[[-.122,.121,.128,0,0,.69],[-.105,.121,.127],[-.035,.115,.13,0,0,1.06],[.041,.097,.109,-e*.038,.003,1],[.053,.062,.072,-e*.069,0,.82]],11,([r,o,a,c],l,h,u)=>[r,o+.016*D(l)*e+(u%3===1?.012:0),a,c*(u%4===1?.89:1)]),Pe(i,s?n:Ae(t,.854),[[-.126,.124,.132,0,0,.71],[-.116,.123,.131],[-.106,.121,.127,0,0,1.17]],11,([r,o,a,c],l,h,u)=>[r,o+.016*D(l)*e+(u%3===1?.012:0),a,c])}function h1(i,t,{fit:e,colors:n,clothing:s}){let{skin:r,cloth:o,scarf:a}=n,c=q(i,t*e.shoulder,.524,-.002);c.scale.y=.973+.066*e.arm,Jn(c,"Upper arm",m=>{Pe(m,r,[[-.354,.036,.037,0,-.003,.84],[-.325,.056,.056,.002*t,-.004],[-.277,.058,.065,-.007*t,.007],[-.198,.076,.082,.003*t,.014,1.06],[-.15,.083,.092,.006*t,.003,.72],[-.116,.084,.088,0,0,.39],[-.015,.094,.089]],10,([g,x,p,_],v,y)=>[g,x+(y>1&&y<5?.025*D(v+y*.9):0),p,_*(1+.07*D(v*3+y*.8))]),P3(m,o,t,a,s.top==="bordered")}).scale.set(e.arm,1,e.arm);let h=q(c,0,-.318,0);Jn(h,"Forearm",m=>{if(tt(m,r,0,0,0,.058,.047,.058,!0),Pe(m,r,[[-.298,.039,.041],[-.263,.042,.042,.004*t,.002],[-.221,.047,.051,.015*t,.003],[-.119,.065,.074,.022*t,.006],[-.076,.076,.078,.017*t,.005,1.06],[-.041,.069,.071,.01*t,.004],[-.014,.061,.06,.005*t,-.005,.9],[.031,.047,.043,0,-.004,.86]],11),s.top==="apron"||s.neck==="mantle"){Pe(m,Ln,[[-.275,.05,.053],[-.162,.066,.07,.014*t,.008]],12);for(let g of[0,1,2])tt(m,_n,.071*t-g*.008*t,-.18-g*.038,.012,.008)}}).scale.set(e.arm,1,e.arm);let d=q(h,0,-.279,.002),f=Jn(d,"Hand",m=>I3(m,t,r));return f.scale.set(e.arm*1.22,1.35*Math.pow(e.arm,.22),e.arm*1.18),{joint:c,fore:h,wrist:d,a:t,...c1(d,f,t,r,e)}}function L3(i,t,e){let n=t?[[.057,-.394],[.089,-.19],[.095,-.159]]:[[.056,-.392],[.058,-.318],[.063,-.263]];for(let[s,r]of n){let o=t?0:Math.max(0,Math.min(1,(r+.312)/.106)),a=t?0:e*(.016*o-.005*(1-o)*Math.max(0,1-Math.abs(r+.312)*19)),c=t?(r+.39)*-.065:-.012*o;Pe(i,Ln,[[r-.012,s,s*1.06,a,c,.62],[r-.008,s+.002,s*1.07,a,c,.93],[r+.012,s+.003,s*1.09,a,c,1.06],[r+.015,s+.002,s*1.07,a,c,.71]],12)}if(!t){Ge(i,Vi,[[0,-.416,.051,.011,.006],[0,-.321,.063,.012,.007],[e*.006,-.26,.068,.012,.006]],6,[1,0,0]);return}for(let s of[-1,1]){let r=[];for(let o=0;o<9;o++){let a=o/8,c=(a-.5)*2.7*s,l=.061+a*(t?.033:.03)+.003*s;r.push([D(c)*l,-.375+a*.161,j(c)*l-.009*a,.012,.008])}Ge(i,t?Vi:Ln,r,6)}}function D3(i,t,e,n){let s=q(i);if(Pe(s,Vi,[[-.098,.085,.162,0,.072,.68],[-.09,.089,.165,0,.072],[-.073,.089,.165,0,.072,1.26],[-.067,.085,.163,0,.072]],14),Pe(s,n?Ln:t,[[-.07,.081,.151,0,.068,.74],[-.036,.08,.135,0,.055],[-.006,.067,.108,0,.018],[.031,.049,.056]],12),n)tt(s,Ln,0,-.044,.159,.084,.041,.074,!0);else for(let r=0;r<5;r++){let o=.02-r*.0016;tt(s,t,e*(-.055+r*.03),-.051,.192-.005*r,o,.02,.044-r*.003,!0)}for(let r of[.019,.126]){let o=r>.1?-.021:.018;Ge(s,n?Vi:Ln,[[-.079,-.07,r,.026,.01],[-.077,o-.029,r,.026,.012],[-.046,o-.003,r,.026,.012],[0,o+.008,r,.026,.012],[.046,o-.003,r,.026,.012],[.077,o-.029,r,.026,.012],[.079,-.07,r,.026,.01]],6,[1,0,0])}Ge(s,Ln,[[0,.028,.044,.013,.006],[0,.009,.087,.012,.006],[0,-.008,.139,.013,.006]],6,[0,1,0]),tt(s,_n,0,.002,.113,.008,.008,.009)}function u1(i,t,{fit:e,colors:n,footwear:s}){let r=n.skin,o=s==="boots",a=q(i,t*e.hips*.53,0,0);Jn(a,"Thigh",f=>{Pe(f,r,[[-.467,.047,.052,0,.007,.9],[-.427,.065,.063,0,.015],[-.391,.066,.075,-t*.011,.012],[-.337,.074,.081,-t*.006,.008,1.079],[-.264,.095,.105,.013*t,.005,.82],[-.173,.098,.101,0,.006,.65],[-.095,.071,.074,0,0,.66]],11)}).scale.set(e.leg,1,e.leg);let l=q(a,0,-Is,0);Jn(l,"Calf",f=>{Pe(f,r,[[-.433,.05,.049],[-.365,.046,.05],[-.312,.043,.054,-.005*t],[-.206,.068,.074,.017*t,-.012],[-.148,.078,.089,.02*t,-.021],[-.096,.072,.077,.015*t,-.014],[-.041,.06,.067,0,-.005],[.019,.059,.058,0,0,.82]],10,([m,g,x,p],_,v)=>[m,g+(v>2&&v<7?.014*D(_*2+v*.59):0),x,p*(1+.067*j(_*3+v*.4))]),Pe(f,r,[[-.055,.025,.019,-t*.005,.042,.78],[-.026,.051,.033,0,.047],[.01,.055,.032,0,.053],[.046,.041,.023,0,.052]],7),o&&Pe(f,Ln,[[-.437,.063,.063],[-.321,.062,.064],[-.179,.097,.098,0,-.013],[-.129,.1,.103,0,-.018]],12),s!=="low"&&L3(f,o,t)}).scale.set(e.leg,1,e.leg);let u=q(l,0,-ur,0);return Jn(u,"Footwear",f=>D3(f,r,t,o)).scale.set(e.leg*.83+.115,1,Math.sqrt(e.leg)),{hip:a,knee:l,foot:u,a:t}}var y0=new Map;function _0(i,t,e){let n=[i,t,e].join("/");if(y0.has(n))return y0.get(n);let s=64,r=384,o=Ie(842),a=[i,t].map(u=>new zt(u).getRGB({},Xe)),c=new Uint8Array(s*r*4);for(let u=0;u<r;u++)for(let d=0;d<s;d++){let f=d/s,m=(u-309)/48,g=Math.abs(f-.5)+Math.abs(m-.5),x=0;m>=0&&m<1?e==="diamonds"?x=g<.38?1:0:e==="borderedDiamonds"?x=m<.14||m>.86||g<.36?1:0:x=m>.82||f<.13||f<.77&&m<.18||f>.64&&f<.77&&m<.64||f>.28&&f<.7&&m>.45&&m<.64||f>.28&&f<.41&&m>.29&&m<.61?1:0:e==="band"&&(m<-.22&&m>-.43||m>1.17&&m<1.26)&&(x=1);let{r:p,g:_,b:v}=a[x],y=e==="borderedDiamonds"?255:255-o()*34-(u+d)%2*14;c.set([p*y,_*y,v*y,255],4*(u*s+d))}let l=new Zi(c,s,r);l.colorSpace=Xe,l.wrapS=Yi,l.generateMipmaps=!0,l.magFilter=bn,l.minFilter=bi,l.needsUpdate=!0;let h=new Yn({map:l,vertexColors:!0,roughness:.98,flatShading:e==="key"||e==="band",side:Te});return y0.set(n,h),h}function d1(i,t,e,n,s,r,o){let a=[],c=[],l=[],h=[];n.forEach((g,x)=>{for(let p=0;p<=e;p++){let[_,v,y,b]=o(p/e,g);if(a.push(_,v,y),c.push(b,b,b),l.push(p/e*r,g),x&&p){let S=x*(e+1)+p;h.push(S-e-2,S-1,S,S-e-2,S,S-e-1)}}});let u=new ve;u.setIndex(h);let d=new $t(a,3);d.setUsage(bl),u.setAttribute("position",d),u.setAttribute("color",new $t(c,3)),u.setAttribute("uv",new $t(l,2));let f=xn(i,u,s);f.name=t;let m=d.array.slice();return u.computeBoundingSphere(),u.boundingSphere.radius+=.39,{pos:d,rest:m,refresh(){d.needsUpdate=!0,(!s.flatShading||!u.attributes.normal)&&u.computeVertexNormals()}}}var fu=i=>i*i*(3-2*i),f1=i=>Math.sign(i)*Math.abs(i)**.79;function p1(i,{fit:t,colors:e,clothing:n}){let{hips:s,depth:r,waist:o,leg:a}=t,c=n.top==="bordered",l=c?.27:.216,h=[0,.095,.21,.33,.475,.62,.76,.88,1],{cloth:u,scarf:d}=e,f=c?"band":"key",m=[];function g(_){let v=_?_0("#834326","#c08148","diamonds"):_0(u,d,f),y=d1(i,_?"Apron":"Tunic hem",_?13:38,h,v,_?6:22,(b,S)=>{let T=_?(b-.5)*1.71:b*It,E=.052*D(9*T+2.31*S)+.028*j(6*T-S)+.024*D(15*T-S*3),M=1+E*(.62+.38*S),w=fu(no((S-.09)*1.83)),A=o*1.035+(s*.53+a*.111+.016-o*1.035)*w+.013*S,I=r*(.946+.352*S),N=M*(_?1.086:1);return[f1(D(T))*A*N,.08-(l+.08)*S+.009*D(3*T+1)*S,f1(j(T))*I*N,.53+.48*S+E*3.71]});m.push(y)}g(!1),n.top==="apron"&&g(!0);let x=NaN,p=NaN;return(_,v)=>{if(!(Math.abs(_-x)+Math.abs(v-p)<25e-5)){x=_,p=v;for(let y of m){let{rest:b,pos:S}=y;for(let T=0;T<b.length;T+=3){let E=b[T],M=b[T+1],w=b[T+2],A=w<0?-1:1,I=Math.max(0,A*_),N=Math.max(0,A*v),F=Math.max(I*fu(no(.84-E/(s*1.27))),N*fu(no(.84+E/(s*1.27)))),O=no((.056-M)/(.056+l)),U=D(F),Q=no(Math.abs(w)/r),B=U*O;S.array[T]=E*(1+.05*B),S.array[T+1]=M+B*Q*(.63*Math.abs(w)+.343*l*U),S.array[T+2]=w+A*(B*(.079+l*.73)+.089*Math.max(0,a-1)*U*fu(no((.069-M)/.057)))*Math.min(1,Math.abs(w)/(.54*r))}y.refresh()}}}}function m1(i,{fit:t,colors:e}){let{shoulder:n,depth:s}=t,r=Array.from({length:16},(c,l)=>l/15),o=_0(e.scarf,e.cloth,"borderedDiamonds"),a=d1(i,"Mantle",36,r,o,16,(c,l)=>{let h=c*2-1,u=j(h*14+.48*D(l*3+h))+.34*D(24*h+l),d=1-Math.exp(-l*19),f=n*(.66+.18*d+.17*l)+.092*l;return[h*f,.639-l*(.834-.072*h*h)+.009*u*l,-s*(1.056+.234*d-.179*h*h)-.052*l-.019*u*d,.8+.16*u+.086*l]});return(c,l,h,u)=>{let{pos:d,rest:f}=a;for(let m=0;m<r.length;m++){let g=r[m],x=g*g,p=.085+.23*l+.21*h+.048*D(2.6*c-4*g)+.061*l*j(u*2-4*g);for(let _=0;_<=36;_++){let v=(m*37+_)*3,y=D(c*3+_*.34-g*4);d.array[v]=f[v]+x*(.031*D(c*1.77-g*4)+l*.056*D(u-3*g)),d.array[v+1]=f[v+1]+x*(p*p*.56+.012*y),d.array[v+2]=f[v+2]-x*(p+.039*y)}}a.refresh()}}function U3(i,{fit:t}){let{waist:e,depth:n}=t;Pe(i,Vi,[[.066,e*1.108,n*1.031,0,0,.7],[.078,e*1.124,n*1.05],[.125,e*1.114,n*1.041],[.134,e*1.095,n*1.041,0,0,1.3]],18);let s=q(i,-.012,.099,n*1.066,-.054);s.scale.setScalar(.834);for(let r of[-1,1])H(s,_n,0,r*.029,0,.092,.011,.012),H(s,_n,r*.042,0,0,.012,.059,.012),H(s,r>0?Cs:Ln,r*.071,0,-.009,.01,.062,.019);H(s,Cs,.024,0,.009,.044,.007,.008);for(let r=0;r<3;r++){let o=.46+.122*r;tt(i,_n,D(o)*e*1.124,.106,j(o)*n*1.055,.0058)}}function N3(i,{fit:t,look:e}){let{waist:n,shoulder:s,depth:r}=t,o=n+.054,a=r*.741;for(let l of[-1,1]){let h=e.form&&l>0?.035:0,u=[[-s*.679,.59,r*.756],[-s*.51,.452,r*.994+h],[-s*.21,.361,r*1.14+h],[-.003,.298,r*1.15+h*.48],[n*.41,.223,r*1.126],[n*.748,.163,r*1.055],...l>0?[[o-.026,.122,a+.019],[o+.009,.087,a+.014]]:[[n*.952,.128,r*.58],[n*1.104,.108,r*.29],[n*1.122,.097,-r*.17],[o-.012,.074,-a+.032]]];Rs(i,Ln,u.map(([d,f,m],g)=>[-1,-.84,.84,1].map((x,p)=>[d+x*(g>5?.009:.021)*t.arm**.32,f+x*(g>5?.021:.014)*t.arm**.32,(m+(p===1||p===2?.017:.014)-(l<0?.019:0))*l,[.41,.94,.76,.35][p]])))}let c=q(i,o,-.007,a,1.196);c.rotation.z=.19,c.scale.set(.744*t.arm**.37,1.072,.75*t.arm**.44);for(let l=-4;l<=4;l++)H(c,Ae(Ln,1.71),l*.021,.011,.077-.017*Math.abs(l/4)**1.7,.009,.003,.004);for(let l of[-.024,.024])H(c,_n,l,.119,.034,.005,.055,.008);for(let l of[.092,.147])H(c,Cs,0,l,.034,.051,.006,.008);H(c,Ln,0,.12,.027,.043,.062,.014),c.rotation.x=-.066,Pe(c,Vi,[[-.104,.086,.038],[-.087,.121,.057],[.058,.117,.057],[.089,.105,.041]],10),Pe(c,Ln,[[-.013,.106,.048,0,.021,.7],[.012,.125,.057,0,.019],[.084,.121,.055,0,.016,1.12],[.101,.104,.044,0,.004]],10),H(c,Vi,0,-.019,.076,.041,.11,.014),H(c,_n,0,-.026,.084,.038,.031,.009),H(c,Cs,0,-.023,.088,.025,.014,.006);for(let l of[-1,1])tt(c,_n,l*.089,.017,.058,.006)}function k3(i,{colors:t,fit:e,look:n,clothing:s}){let{cloth:r,skin:o}=t,{arm:a,waist:c,shoulder:l,depth:h,neck:u}=e;if(Pe(i,r,[[.081,c*.98,h*.964,0,0,.64],[.125,c*1.072,h*1.032,0,0,.66],[.158,c*1.18,h*1.11,0,0,1.045],[.198,c*1.092,h*1.074],[.248,c*1.039,h*1.035],[.341,l*.918,h*1.099,0,.01],[.424,l,h*1.126,0,n.form?.028:.008],[.512,l*1.036,h],[.572,l*.886,h*.836,0,-.003,.9],s.neck?[.612,.107,.101,0,-.002,.74]:[.608,.104*e.head,.09*e.head,0,-.006,.8]],18,([d,f,m,g],x,p,_)=>{let v=[0,0,1,.882,.81,.54,.36,.23,.3,0][p],y=D(7*x+p*1.12)*.084+D(5*x-p*.42)*.066;return[d*(1+v*y),f+v*(D(x*3+p)*.026+j(x*5)*.016),m*(1+v*y),g*(1+v*y*2.82)*(p===7?.7:p===6?.86:1)]}),Pe(i,o,[[.537,.102,.098,0,0,.71],[.608,.106*e.head,.092*e.head,0,-.006,.86],[.65+u,.085*e.head,.085*e.head,-.014,.013,.56],[.705+u,.08*e.head,.085*e.head,-.014,.014,.51]],12,([d,f,m,g],x,p)=>[d,f,m,g*(.91+.14*j(4*x+p*.65))]),s.top==="apron"){let d=[[.086,c*.854,h*1.047],[.154,c*.921,h*1.117],[.251,c*.866,h*1.183],[.435,l*.55,h*1.157],[.473,l*.49,h*1.136]];Rs(i,Ln,d.map(([f,m,g])=>[-1,-.54,0,.54,1].map(x=>[x*m,f,g*(1-.285*x*x)+(f<.2?.006:n.form?.042:.014)])));for(let f of[-1,1])Ge(i,Vi,[[f*l*.475,.426,h*1.022+(n.form?.044:.018),.021,.009],[f*l*.52,.515,h*.935,.021,.008],[f*l*.55,.573,h*.71,.021,.008],[f*l*.56,.604,0,.021,.009],[f*l*.55,.573,-h*.75,.021,.009],[f*l*.52,.51,-h*.93,.021,.009],[f*l*.503,.404,-h*1.026,.021,.009],[f*c*.651,.251,-h*.91,.021,.009],[f*c*.722,.108,-h*.847,.021,.009]]),tt(i,_n,f*l*.375,.447,h*.977+(n.form?.048:.029),.009)}}function F3(i,{fit:t,colors:e,clothing:n}){let{shoulder:s,depth:r}=t,{scarf:o}=e;Pe(i,Ae(o,.92),[[.518,s*.79,r*1.07,0,-.015,.52],[.565,s*.941,r*1.194,0,-.012,.87],[.617,s*.901,r*1.183,0,-.015,.93],[.641,s*.74,r*1.052,0,-.006,1.06],[.642,.089*t.head,.094*t.head,0,-.002,.81]],20,([u,d,f,m],g,x)=>[u,d-.021*j(g)+.009*D(3*g+x*.5),f,m]);let a=n.neck==="sash"?.62:1,c=[[.63,.063,.01,.5],[.88,.153,.022,.61],[1,.169,.018,.74],[1.04,.133,.02,1.11],[.989,.109,.003,.86],[.968,.116,-.031,.52],[1.017,.079,-.04,.93],[.936,.049,-.04,1.16],[.834,.045,-.023,.82],[.821,.023,.018,.92],[.776,.005,.018,1.17],[.69,.003,.01,.79],[0,.032,0,.49],[0,.086,0,.47]].map(([u,d,f,m],g)=>Array.from({length:24},(x,p)=>{let _=p*It/24,v=D(_),y=j(_),b=Math.max(0,y),S=Math.max(0,-y),T=D(5*_+g*.31)*.029+.032*j(3*_+g*.5),E=u*(1+T),w=.642+.041*v**6+.046*S+.014*D(3*_+.25)+.009*j(6*_)+f*v*b*1.43-d*a*(.376+.82*b**3),A=u?s*E*1.067:t.head*.078,I=u?r*E*(1.364+.063*b):t.head*.079;return[v*A,w,y*I,m*(.938+T*2)]}));if(eo(i,o,[...c,c[0]],{cap:!1}),n.neck==="shawl")for(let u of[-1,1])Rs(i,Ae(o,u===1?.96:.68),[0,.17,.45,.78,1].map(d=>[-1,-.64,-.21,.25,.74,1].map((f,m)=>[s*(.731+d*.209)+(.009+.056*d)*f+u*.022*d,.563-d*(u===1?.185:.231)+.008*f,r*(1.024-.134*d)+.003+.063*Math.min(1,3*d)+d*(u*.018+.025*j(6*f+.91*d)),[.73,1.09,.9,.64,.96,.77][m]])));let l=q(i,s*.754,.563,r*1.082+.037,.747);tt(i,Ae(o,.844),s*.674,.567,r*.924,.053,.045,.039,!0);let h=jt(s/.29,.78,1.17);l.scale.set(h,h,h*.72),l.rotation.x=-.245,tt(l,Vi,0,0,0,.054,.057,.024,!0),tt(l,_n,0,0,.008,.049,.052,.025,!0),tt(l,Cs,-.004,.004,.018,.039,.041,.022,!0),tt(l,_n,-.004,.002,.021,.033,.035,.022,!0);for(let u=0;u<10;u++)tt(l,Cs,.024*D(u*It/10),.024*j(u*It/10),.037,.003)}function g1(i,t){let{clothing:e,colors:n,fit:s}=t;if(Jn(i,e.top,o=>{k3(o,t),U3(o,t),e.bag&&N3(o,t),e.neck&&F3(o,t)}),e.neck==="mantle")return m1(i,t);if(!e.neck)return()=>{};let r=q(i,s.shoulder*.55,.617,-s.depth*.99);return Jn(r,"Scarf ends",o=>{for(let a of[1,-1]){let c=[0,.22,.63,.87,1].map(l=>[-1,-.64,-.18,.27,.74,1].map((h,u)=>[(.045+.013*l)*h-.057*l+a*.017*l,-l*(a===1?.224:.183)-.022*h*l,-.008-.082*l+.019*j(h*6+l)+a*.012,u%2?.81:1]));Rs(o,Ae(n.scarf,a>0?.71:1.04),c)}}),(o,a,c,l,h)=>{r.rotation.x=.068+.159*a+.241*c+.044*D(o*3.2+l)*(.45+.55*a),r.rotation.z=.044*h*a}}var du=1.483,pu=2.686,x1=10,on=(i,t,e)=>i+(t-i)*e,mu=i=>i*i*(3-2*i),kl=i=>jt(i,0,1),gu=(i,t,e)=>mu(kl((i-t)/(e-t)));function B3(i,t,e){let n=on(.586*du,.305*pu,t),s=n/e,r=on(.341,.309,t),o=on(.75,.637,t),a=on(-.199,-.079,t),c=.551/e-.096*t*(1-t),l=8*t,h,u,d;if(i<s){let f=i/s,m=kl((i-c)/(s-c));h=a*(1-gu(f,0,.182))+o*mu(m)-l*(s-c)*m*m*(1-m);let g=h>0?.218:-.084;d=Ps*j(h)+g*D(h),u=r-i*e+g*(1-j(h))+Ps*D(h)}else{let f=(i-s)/(1-s),m=r-n+.218*(1-j(o))+Ps*D(o),g=r-.084*(1-j(a))+Ps*D(a),x=e*(1-s);u=on(m,g,mu(f))-x*f*(f-1)*(2*f-1);let p=(f*(1-f))**2,_=4.15*(2*f-1)+.38,v=23*f**14;u-=t*p*(_+v);let y=Ps*j(o)+.218*D(o),b=Ps*j(a)-.084*D(a);d=on(y,b,mu(f))+on(.041,.237,t)*D(gt*f)**2*(1.33-.97*f)+t*.078*D(gt*kl((f-.625)/.375))**2,h=o+on(.044,.59,t)*D(gt*kl(f*1.81))**2,h=on(h,a,gu(f,.21,.884));let S=l*(1-s)*f*(1-f)**8;h+=S,d+=S*(.218*j(o)-Ps*D(o)),u+=S*y}return{z:u,y:d,roll:h}}function O3(i,t){let e=jt(Math.hypot(i,t),.08,Is+ur-1e-5),n=Math.acos(jt((e*e+Is*Is-ur*ur)/(2*e*Is),-1,1)),s=Math.acos(jt((e*e-Is*Is-ur*ur)/(2*Is*ur),-1,1)),r=-Math.atan2(t,i)-n;return{hip:r,knee:s,ankle:-r-s}}function y1({pelvis:i,torso:t,head:e,eyes:n,tail:s,arms:r,legs:o,drape:a,fit:c},l){let h=n.scale.y,{phase:u=.18,blend:d=0,run:f=0,raise:m=0}=l;return function(x,p,_=0,v=!1,y=!1){let b=(x+.28*D(x*1.47)+15.6)%3.9;n.scale.y=h*(1-.97*gu(b,1.72,1.8)*(1-gu(b,1.81,1.939)));let{look:S=0,turn:T=0,manner:E=0}=l,M=p>0?_/p:0,w=1-Math.exp(-p*(M>.01?14:11));d+=(kl(M/.84)-d)*w;let A=on(du,pu,f);f+=(Number(v)-f)*(1-Math.exp(-x1*p)),m+=(Number(y)-m)*(1-Math.exp(-p*8));let I=on(du,pu,f),N=v?pu:du,F=(_+M*Math.log(I/A)/x1)/N,O=Math.abs(T)*(1-d);u=(u+F/c.height+O*p*1.24)%1;let U=d,Q=f*U,B=1-U,rt=u*It,at=D(x*2.2),vt=D(rt-.162),St=j(rt-.21),Ut=on(.078,.113,f)*St*U,Z=on(.029,.014,f)*vt*U+B*(.011+.004*D(x*1.17)),$=on(.918+.0028*at,on(.875-.025*j(2*rt-.37),.855-.027*j(2*rt-1.41),f),U);for(let k of o){let{a:X}=k,ft=(u+(X===1?.5:0))%1,_t=B3(ft,f,I),ht=on(.032*X,_t.z,U)+D(Ut)*k.hip.position.x,Ft=on(Ps,_t.y,U)+.081*O*Math.max(0,X*vt),ot=-Z+X*(B*(.045+c.arm*.058)-U*.014),P=$-Ft,bt=O3(Math.hypot(P,ot),ht),{hip:G,knee:W,foot:et}=k;G.rotation.order="ZXY",G.rotation.set(bt.hip,0,Math.atan2(ot,P)),W.rotation.x=bt.knee,et.rotation.set(bt.ankle+_t.roll*U,X*(.069+.355*B)-Ut,-G.rotation.z)}if(i.position.set(Z,$,0),i.rotation.y=Ut,t.rotation.set(.015+.061*U+.146*Q+.008*at*B,-Ut*2.06-.041*B+.017*D(x*1.04),-.022*vt*U-.012*B),e.rotation.set(-.036-.131*B-.061*U-.109*Q+.016*j(x*1.94)*B,Ut*.945+.076*B*D(x*.8)-.094*B,.201*B+.017*vt*U),l.manner!==void 0){let k=D(x*1.27+E*3)*B;t.rotation.x+=.026*E*U,t.rotation.y+=.25*S-.032*vt*U,t.rotation.z-=.103*T*U+.027*k,e.rotation.y+=.77*S+.117*D(x*1.35+E)*U+.13*k,e.rotation.x+=.029*D(2*rt+.7)*U+.047*k,e.rotation.z+=.049*T-.12*B+.025*E}s(x,U,Q,rt,vt);for(let{a:k,joint:X,fore:ft,wrist:_t}of r){let ht=k*j(rt-.3),Ft=.38*U+.264*Q,ot=c.arm>1.3?.39:c.arm<.75?.263:.307;X.rotation.set(.162+.023*U+.316*Q-ht*Ft,k*(-.092-.13*Q),k*(ot+.02*B*at-.026*ht*U)),ft.rotation.set(-.324-.206*U-.801*Q-.149*ht*U+.026*at*B,0,-k*(.04+.116*B)),_t.rotation.set(.037+.055*U*ht,k*.318,-k*(.057+.018*at)),l.manner!==void 0&&(X.rotation.x-=U*(.048*E*ht+.046*k*D(rt-.43)),X.rotation.z+=k*(.043*vt*U+.036*E),ft.rotation.x+=U*(.105*E+.114*k*D(rt-.67)),_t.rotation.z+=.12*vt*U),k===-1&&m>.001&&(X.rotation.z=on(X.rotation.z,-1.1,m),X.rotation.x=on(X.rotation.x,-.42,m),ft.rotation.z=on(ft.rotation.z,-1.42+.21*D(x*9),m))}Object.assign(l,{phase:u,blend:d,run:f,raise:m}),a(-o[0].hip.rotation.x,-o[1].hip.rotation.x)}}function Ls(i,t={},{ground:e=!0,motion:n={}}={}){let s=Cm(t),{fit:r}=s,o=q(i),a=q(o),c=q(a),l=q(c);a.scale.setScalar(r.height),l.scale.y=r.torso;let h=q(l,-.014,.626+r.neck+.148*r.head,.031);h.scale.y=r.cranium;let u=q(h);u.name="Lids",h.name="Head",h.userData.unit=r.head*.001,Jn(h,"Portrait",p=>{a1(p,s,u),l1(p,s)}),Ht(u);let d=g1(l,s),f=p1(c,s),m=[-1,1].map(p=>h1(l,p,s)),g=[-1,1].map(p=>u1(c,p,s));e&&ir(o,0,.018,0,1.032,.559);let x=y1({pelvis:c,torso:l,head:h,eyes:u,arms:m,legs:g,drape:f,tail:d,fit:r},n);return x(0,0),{root:o,motion:n,animate(...p){for(let _ of m)_.relax();x(...p)},angle(p){o1({arms:m,torso:l,head:h},p)},grip(p,_,v){return m[p==="left"?1:0].grip(_,v)},carryTorch(p,_=Lt(0,1,0)){let{joint:v,fore:y}=m[1];return v.rotation.set(-.37+.025*Math.sin(p*3.12),-.23,.44),y.rotation.set(-1.72+.032*Math.cos(p*2.71),.07,.05),m[1].grip(_,.043)},reachForward(p){for(let{a:_,joint:v,fore:y,wrist:b}of m)v.rotation.x=-.5*p,v.rotation.z=_*(.12-.36*p),y.rotation.x=-.32-.87*p,b.rotation.z=_*1.3*p},coverEars(p){for(let{a:_,joint:v,fore:y,wrist:b}of m){let S=Lt(0,-1,0),T=v.quaternion.clone(),E=T.clone().setFromUnitVectors(S,Lt(.165*_,-.022,.27).normalize()),M=T.clone().setFromUnitVectors(S,Lt(-.174*_,.174,-.173).normalize()),w=T.clone().setFromUnitVectors(S,Lt(-.29*_,.87,-.36).normalize());v.quaternion.slerp(E,p),y.quaternion.slerp(E.invert().multiply(M),p),b.quaternion.slerp(M.invert().multiply(w),p)}},height:r.height*(.92+l.scale.y*(h.position.y+r.head*.239)),sockets:{head:h,torso:l,pelvis:c,rightHand:m[0].wrist,leftHand:m[1].wrist,rightFoot:g[0].foot,leftFoot:g[1].foot}}}function _1(){let i=new ys,t=new bs(-1,1,1,-1,.1,25),e=document.createElement("canvas");e.width=e.height=768;let n=e.getContext("2d"),s=n.createRadialGradient(301,270,19,330,328,612);s.addColorStop(0,"#f6e2d1"),s.addColorStop(.67,"#e5cab6"),s.addColorStop(1,"#c59e89"),n.fillStyle=s,n.fillRect(0,0,768,768),i.background=new Mn(e),i.background.colorSpace=Xe;let r=new ki("#fff0da",2.84);r.position.set(2.37,5.3,5.4),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-2.65,right:2.65,top:2.6,bottom:-2,near:1,far:15}),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-26e-5,r.shadow.normalBias=.0045;let o=new ki("#ffd39e",2.41);o.position.set(-3,4,-4),i.add(r,o,new vs("#f8f5ff","#f1b891",1.61));let a=new me(new sn(16,16),new ul({opacity:.222,color:"#744b32",depthWrite:!1}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a);let c=1,l=new me(new _s(.439,.467,64),new Re({color:11032366,side:Te}));l.rotation.x=-Math.PI/2,l.scale.y=1.36,i.add(l);let h=1.29;function u(f){let m=t.left+f/innerWidth*(t.right-t.left),g=1+Math.round(m/h);if(g>=0&&g<=2)return g}function d(f,m,g,x,p){l.visible=p!==void 0,l.visible&&l.position.set((p-1)*h,.009,0);let _=innerWidth,v=innerHeight,y=document.getElementById("editor").getBoundingClientRect(),b=y.width>_*.74?_:y.left,S=document.getElementById("preview").getBoundingClientRect().top;c+=(1-Math.exp(-18*x))*(g-c);let T=Math.min(S/(m+.263),b/(l.visible?4.05:1.84))/c,E=jt(1-c,0,.74)*m*.522,M=m*.5+E;t.left=-.5*b/T,t.right=t.left+_/T,t.top=S*.5/T,t.bottom=t.top-v/T,t.position.set(0,M+.478,6),t.lookAt(Lt(0,M,0)),t.updateProjectionMatrix(),f.render(i,t)}return{scene:i,render:d,spacing:h,pickBuild:u}}function z3(i){let t=q(i);tt(t,"#efefdb",0,0,0,.09,.085,.256),tt(t,"#fff7da",0,.072,.18,.068),pt(t,"#f8b643",[0,.053,.215],[0,.045,.339],.036,.005,5),Kt(t,"#e5eee8",[[0,0,-.12],[-.11,.024,-.374],[.106,.035,-.374]]),Ht(t);let e=[-1,1].map(n=>{let s=q(t);return Kt(s,"#e9e4ce",[[0,0,.141],[n*.35,.095,.06],[0,0,-.107],[n*.35,.095,.06],[n*.32,.057,-.123],[0,0,-.107]]),Kt(s,"#37464a",[[n*.35,.095,.06],[n*.65,.036,-.237],[n*.32,.057,-.123]]),Ht(s),s});return(n,s,r,o,a,c)=>{t.position.set(s,r,o),t.rotation.set(0,a,c,"YXZ");let l=.54*D(n*8.83)*Math.max(0,D(n*1.48))**2;e[0].rotation.z=-l,e[1].rotation.z=l}}function V3(i,t){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,1,32,32,31);s.addColorStop(0,"#fff"),s.addColorStop(1,"#fff0"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new ve,o=[[41,3,-11.92],[44.12,1.38,-5.76],[95,De(95,35.81)+.46,35.81],[3,De(3,-50)+10.22,-50]],a=new qe(new Float32Array(o.length*12*3),3);r.setAttribute("position",a);let c=new qe(new Float32Array(a.count),1);r.setAttribute("density",c);let l=new Nr({color:"#e5dfd1",map:new Mn(e),transparent:!0,size:1.69,depthWrite:!1});l.onBeforeCompile=u=>{u.vertexShader=`attribute float density; varying float fade;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 fade=density;`),u.fragmentShader=`varying float fade;
`+u.fragmentShader.replace("#include <map_particle_fragment>",`#include <map_particle_fragment>
 diffuseColor.a*=fade;`)};let h=new $s(r,l);return h.frustumCulled=!1,i.add(h),u=>{l.opacity=1-t.value*.73;for(let[d,[f,m,g]]of o.entries())for(let x=0;x<12;x++){let p=(x/12+u*.257)%1;a.setXYZ(d*12+x,f+p*p*2.89+.22*D(x+u*2)*p,m+p*3.19,g+.54*p+.19*j(x+u*1.43)*p),c.setX(d*12+x,.29*D(p*3.14)*(1-p))}a.needsUpdate=c.needsUpdate=!0}}function v1(i,t){let e=V3(i,t),n=Array.from({length:9},()=>z3(i)),s=Ie(445),r=new ve,o=[];for(let h=0;h<210;h++)o.push(s()*25,s()*4,s()*25);r.setAttribute("position",new $t(o,3));let a=new $s(r,new Nr({color:"#ffeb97",onBeforeCompile(h){h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=1.-smoothstep(.065,.49,length(gl_PointCoord-.5));`)},size:.038,transparent:!0,opacity:.68,depthWrite:!1}));i.add(a);let c=new gn({uniforms:{night:t},side:Sn,depthWrite:!1,vertexShader:`varying vec3 direction;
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
     }`}),l=xn(i,new Fr(66,32,16),c);return l.castShadow=l.receiveShadow=!1,l.renderOrder=100,l.frustumCulled=!1,(h,u)=>{Sl.value=h,l.position.copy(u),e(h),a.material.opacity=.68+.28*t.value,a.material.size=.052+.036*t.value;let d=r.attributes.position;for(let f=0;f<d.count;f++){let m=f*3,g=(v,y)=>v-25*Math.round((v-y)/25),x=g(o[m]+.64*h+.27*D(h+f),u.x),p=g(o[m+2]+.17*h+.23*j(f*.48+h),u.z),_=De(x,p)+o[m+1]+D(f+h)*.24;d.setXYZ(f,x,x>46||Math.abs(p)>22?_:-4,p)}d.needsUpdate=!0,a.frustumCulled=!1;for(let f=0;f<n.length;f++){let m=h*(.22+.014*f)+f*1.8,g=-6+j(m)*(9+f%3),x=(f<4?0:f<7?-39:39)+D(m)*13;n[f](h+4*f,g,4.51+t.value*18+.61*(f%4)+1.26*j(m*2),x,Math.atan2(-D(m)*(9+f%3),j(m)*13),.24+.09*D(m*3))}}}var Fl={Kore:{speed:1.24,stops:[[1.82,8.97,.3,1.55],[-2.62,8.93,3.2,-1.38],[-1.34,5.62,2.2,-2.69],[2.17,4.11,1.2,0],[5.97,9.31,3.7,0]]},Doros:{speed:1.31,stops:[[4.11,-2.38,2.1,-1.94],[.88,-.63,1,-1.37],[-1.43,.16,4.1,-.96],[.68,-1.53,1.54,.78]]},Phaon:{speed:1.47,stops:[[9.21,1.28,.2,1.57],[13.34,2.36,.46,1.31],[19.73,1.74,2.23,2.67],[24.58,5.23,.4,0],[21.7,10.39,5,0],[22.79,1.02,.7,-1.56],[15.42,2.41,.4,-1.6]]},Cleo:{speed:1.21,stops:[[41.26,-8.62,3.4,Math.PI],[41.89,-5.69,2.7,1.5],[37.08,-3.44,1,-1.2],[37.63,-8.31,3.1,2.71]]},Simo:{speed:1.54,stops:[[36.1,5.32,.8,Math.PI],[36.54,-1.07,1,1.54],[44.43,1.5,3.17,1.4],[37.18,2.24,.8,0],[38.74,9.91,5.8,.82]]},Lydos:{speed:1.28,stops:[[11,-32,1.23,.62],[16.2,-30.58,4.7,0],[21,-34.92,.5,1.24],[30,-36.52,3.14,1.57],[19.3,-33.47,1.07,-1.67]]},Thessa:{speed:1.16,stops:[[47.61,13.6,2.51,1.52],[48.62,6.27,.88,1.46],[57.71,6.17,.4,0],[58.66,14.32,4.19,-1.67],[57.31,24.08,2.95,-1.34],[50.07,23.17,1.33,Math.PI]]},Melas:{speed:1.42,stops:[[66.7,-28,1.48,1.48],[82.32,-27.96,3.1,1.91],[87.56,-31.69,2.91,Math.PI],[82.53,-27.63,.35,-1.58]]},Tima:{speed:1.39,stops:[[33.67,32,.41,-1.57],[22.3,33.01,2.7,0],[17.57,36.16,2.3,-1],[24.12,42.26,.62,1.57],[38.14,43.71,4.9,.22]]}},Qi=([i,t],[e,n])=>Math.hypot(e-i,n-t),da=([i,t],[e,n],s)=>[i+s*(e-i),t+s*(n-t)];function b1(i,t){let e=[t[0]];for(let s=1;s<t.length-1;s++){let r=t[s-1],o=t[s],a=t[s+1],c=Qi(r,o),l=Qi(o,a),h=Math.min(.78,.41*c,.41*l);if(h<.05){e.push(o);continue}let u=da(o,r,h/c),d=da(o,a,h/l),f=[u];for(let m=1;m<=6;m++){let g=m/6;f.push(da(da(u,o,g),da(o,d,g),g))}f.every((m,g)=>i.clear(g?f[g-1]:e.at(-1),m))&&i.clear(d,a)?e.push(...f):e.push(o)}e.push(t.at(-1));let n=[0];for(let s=1;s<e.length;s++)n.push(n[s-1]+Qi(e[s-1],e[s]));return{length:n.at(-1),at(s){for(let r=1;r<e.length;r++)if(n[r]>s)return da(e[r-1],e[r],(s-n[r-1])/(n[r]-n[r-1]));return e.at(-1)}}}function H3(i,t,e,n){let s=Qi(t,e);if(s<.86||s>2.32||Qi(n,e)<1.3)return;let r=(e[0]-t[0])/s,o=(e[1]-t[1])/s,c=(n[0]-t[0])*o-(n[1]-t[1])*r<0?-1:1;for(let l of[c,-c]){let h=g=>[e[0]+r*g+l*o*1.04,e[1]+o*g-l*r*1.04],u=h(-.54),d=h(.62);if(!i.clear(t,u)||!i.clear(u,d)||!i.clear(d,n))continue;let f=b1(i,[t.slice(),u,d,n]),m=!0;for(let g=0;g<=f.length;g+=.071)if(Qi(f.at(g),e)<.88){m=!1;break}if(m)return f}}function M1(i,{stops:t,speed:e}){let n=t.map(([l,h],u)=>{let[d,f]=t[(u+1)%t.length];return b1(i,[[l,h],...i.route([l,h],[d,f])])}),s=0,r=0,o=t[0][2],a=0,c=null;return(l,h,u,d)=>{let f=l.point,m=l.root.rotation.y;if(d)return a=0,[0,m];let g=c??n[s],x=[u.x,u.z],p=Qi(x,f);!c&&o<=0&&p<2.32&&Qi(x,g.at(r+p))<.82&&(c=H3(i,f,x,g.at(g.length)),c&&(g=c,r=0));let v=(E=>{let[M,w]=g.at(r+E);return Math.atan2(M-f[0],w-f[1])})(.42);if(o>0)return o-=h,[0,o<.235?v:t[s][3]];let y=g.length-r,b=Zn(m,v);a=Math.min(e,a+h*2.83,Math.sqrt(4.2*y));let S=Math.min(y,a*h*Math.max(0,Math.cos(b))),T=g.at(r+S);return Qi(x,T)<.805&&Qi(x,T)<p?(a=0,[0,Math.atan2(u.x-f[0],u.z-f[1])]):(r+=S,f[0]=T[0],f[1]=T[1],y-S<1e-6&&(c=null,r=a=0,s=(s+1)%t.length,o=t[s][2]),[S,v])}}var S1="#32303a",xu="#9e422d",io="#f0d19b";function w1(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s);let r=new Mn(n);return r.colorSpace=Xe,r.anisotropy=4,new Yn({map:r,transparent:!0,roughness:1,depthWrite:!1})}function G3(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,1),i.fillStyle=S1,i.strokeStyle=S1,i.lineWidth=10,i.lineCap="round";let s=new Path2D("M -9 -55 L 13 -55 L 8 -15 L 26 8 L -21 8 L -8 -15 Z M -9 -54 L -6 -69 L 4 -69 L 4 -54 M -11 -68 Q -14 -86 9 -83 L 15 -71 L 11 -71 L 10 -64 Z");i.fill(s),i.stroke(new Path2D("M -8 5 L -18 35 L -39 54 L -32 56 M 11 4 L 29 22 L 27 56 L 36 56 M -6 -48 L -29 -37 L -33 -69 M 6 -48 L 31 -30 L 46 -50")),i.fill(new Path2D("M 35 -70 L 35 -64 Q 8 -63 39 -25 L 33 -22 L 55 -22 L 49 -25 Q 80 -63 53 -64 L 53 -70 Z")),i.strokeStyle=io,i.lineWidth=2,i.stroke(new Path2D("M -18 3 L 20 3 M 31 -49 L 58 -49 M 5 -75 L 8 -75")),i.restore()}function T1(i,t,e,n,s){let r=w1(1024,256,o=>{o.fillStyle=xu,o.fillRect(0,208,1024,46),o.fillStyle=io;for(let a=0;a<20;a++)o.save(),o.translate(a*52,212),o.fill(new Path2D("M0 0 H47 V36 H12 V14 H31 V22 H21 V28 H38 V8 H7 V36 H0 Z")),o.restore();for(let a=0;a<7;a++)G3(o,64+a*146,123,a<4?1:-1)});xn(i,new sn(s,s/4),r,t,e,n).castShadow=!1}function A1(i,t,e){let n=w1(768,768,r=>{r.translate(384,384);let o=(c,l)=>{r.fillStyle=l,r.beginPath(),r.arc(0,0,c,0,It),r.fill()};o(382,xu),o(373,io),o(364,xu),o(293,io),o(281,xu),o(274,io),r.fillStyle=io;for(let c=0;c<28;c++)r.rotate(It/28),r.fill(new Path2D("M -35 302 H 34 V 355 H -16 V 322 H 9 V 333 H -5 V 344 H 22 V 313 H -24 V 355 H -35 Z"));for(let c=0;c<2;c++)r.rotate(gt),r.fillStyle="#344256",r.fill(new Path2D("M -203 10 Q -137 -54 -70 -68 Q 30 -113 95 -58 L 147 -91 L 128 -51 Q 168 -47 217 40 Q 158 -8 66 -9 Q 49 25 2 34 L 17 -5 Q -70 7 -124 7 L -168 3 L -201 21 Z M 187 16 Q 230 -5 246 14 L 213 35 L 207 78 L 182 42 Z")),r.fillStyle=io,r.fillRect(-137,-18,9,8),r.translate(0,116);r.resetTransform();let a=Ie(53);for(let c=0;c<768;c+=8)for(let l=0;l<768;l+=8)r.fillStyle=a()>.5?"#ffffff14":"#602b0619",r.fillRect(c,l,8,8),r.fillStyle="#9e83665c",r.fillRect(c,l,1,8),r.fillRect(c,l,8,1)}),s=xn(i,new kr(1.88,72),n,t,.011,e);return s.rotation.x=-gt/2,s.castShadow=!1,s}function Bl(i){let t=Ie(),e=new Uint8Array(256*256);for(let s=0;s<e.length;s++)e[s]=t()*255;let n=new Zi(e,256,256,ea);n.magFilter=bn,n.minFilter=Af,n.generateMipmaps=!0,n.wrapS=n.wrapT=Yi,n.needsUpdate=!0,i.onBeforeCompile=s=>{s.uniforms.sand={value:n},s.uniforms.weather=Sl,s.vertexShader=`varying vec3 local; varying vec3 worldAt; varying vec3 facet;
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
 diffuseColor.rgb*=(.862+freckles)*(1.-vec3(.139,.109,.067)*smoothstep(.51,.93,cover));`)}}var E1=Ea.flatMap((i,t)=>i.slice(1).map(([e,n],s)=>{let[r,o]=i[s],a=e-r,c=n-o;return{x:r,z:o,a,b:c,len:a*a+c*c,r:t<4?1.47:1}}));function oo(i,t){let e=20;for(let n of E1){let s=i-n.x,r=t-n.z;if(Math.abs(s)>Math.abs(n.a)+e+2||Math.abs(r)>Math.abs(n.b)+e+2)continue;let o=jt((s*n.a+r*n.b)/n.len,0,1);e=Math.min(e,Math.hypot(s-o*n.a,r-o*n.b)-n.r)}return e}var Ol=(i,t,e)=>Object.values(Pu).some(([n,s,r])=>Math.hypot(n-i,s-t)<r+e),so=-10,ro=-80,pa=136,ma=160;function W3(i){let t=document.createElement("canvas"),e=16;t.width=pa*e,t.height=ma*e;let n=t.getContext("2d",{willReadFrequently:!0}),s=Ie(3929);n.scale(e,e),n.translate(-so,-ro);function r(c,l,h,u){let d=n.createRadialGradient(c,l,0,c,l,h);d.addColorStop(0,u),d.addColorStop(.44,u+"aa"),d.addColorStop(1,u+"00"),n.fillStyle=d,n.fillRect(c-h,l-h,2*h,2*h)}n.fillStyle="#afaa5d",n.fillRect(so,ro,pa,ma);for(let c=0;c<5200;c++){let l=so+pa*s(),h=ro+ma*s(),u=s()+.16*j(l*.31)+.19*D(h*.24+l*.32),d=l<3?"#d6b175":l>87&&h>-17&&h<25?"#b9a07b":h<-36&&l>25&&l<71?"#76844c":Math.abs(l-75)<8?"#899c49":u<.36?"#9da355":u<.73?"#b9af60":"#cbaf67";r(l,h,.7+4*s(),d)}for(let[c,l,h]of Object.values(Pu))r(c,l,h+1.3,"#c5a265");for(let[c,l,h,u]of Ca){n.fillStyle="#bc8f48",n.fillRect(c-h/2,l-u/2,h,u),n.fillStyle="#977039";for(let d=0;d<h;d+=.32)n.fillRect(c-h/2+d,l-u/2,.064,u)}for(let[c,l,h]of yo)n.fillStyle="#a57b44",n.fillRect(c-.48,l-h/2,.96,h),n.fillStyle="#98713d",n.fillRect(c-.22,l-h/2,.44,h);n.lineCap=n.lineJoin="round";for(let[c,l]of[[1.25,"#b6985f55"],[.68,"#caa86abf"],[.16,"#d5b278"],[-.42,"#dec08b"]])for(let[h,[u,...d]]of Ea.entries()){n.strokeStyle=l,n.lineWidth=(h<4?2.94:2)+c,n.beginPath(),n.moveTo(...u);for(let f of d)n.lineTo(...f);n.stroke()}for(let{x:c,z:l,a:h,b:u,r:d,len:f}of E1){n.save(),n.translate(c,l),n.rotate(Math.atan2(u,h));for(let m=0;m<Math.sqrt(f)*29;m++){let g=s()*Math.sqrt(f),x=(s()-.5)*2*d;n.fillStyle=m%3?"#8a5e363b":"#f8dfb78d",n.fillRect(g,x,.046+s()**3*.283,.045+s()*.05)}n.restore()}for(let c=0;c<52500;c++){let l=so+pa*s(),h=ro+ma*s();n.fillStyle=c%3?"#77522c27":"#ffedb74a",n.beginPath(),n.ellipse(l,h,.042+.137*s(),.03+.07*s(),s()*It,0,It),n.fill()}for(let[c,l,h,u]of i){n.save(),n.translate(c,l),n.scale(h,u);let d=n.createRadialGradient(0,0,0,0,0,1.56);d.addColorStop(0,"#442814c9"),d.addColorStop(.5,"#52352073"),d.addColorStop(1,"#52352000"),n.fillStyle=d,n.fillRect(-1.56,-1.56,3.12,3.12),n.restore()}let o=new Mn(t);o.colorSpace=Xe,o.anisotropy=4;let a=new Yn({map:o,roughness:1});return Bl(a),a}function X3(i,t){let e=W3(t),n=[];for(let s=so;s<so+pa;s+=16)for(let r=ro;r<ro+ma;r+=16){let o=[],a=[],c=[];for(let u=0;u<=32;u++)for(let d=0;d<=32;d++){let f=s+d*.5,m=r+u*.5,g=De(f,m);if(f<Ve.west&&(g-=Math.min(2,(Ve.west-f)*(m>=Ve.north&&m<=Ve.south?3.2:1.5))),Lu(f,m)&&(g=Math.min(-.061,g)),o.push(f,g,m),a.push((f-so)/pa,1-(m-ro)/ma),!d||!u||Ra(f-.25,m-.25))continue;let x=u*33+d;c.push(x-34,x-1,x-33,x-1,x,x-33)}if(!c.length)continue;let l=new ve;l.setAttribute("position",new $t(o,3)),l.setAttribute("uv",new $t(a,2)),l.setIndex(c),l.computeVertexNormals();let h=xn(i,l,e);h.castShadow=!1,n.push(h)}return n}function q3(i,t){let e=Ie(107),n=new Map,s=new Yn({vertexColors:!0,side:Te,roughness:.98});s.onBeforeCompile=a=>{a.uniforms.breeze=t,a.vertexShader=`uniform float breeze; attribute float tip;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     float gust=sin(position.x*.93+position.z*.57-breeze*1.76)+.47*sin(position.z*2.3-breeze*2.8);
     transformed.xz+=tip*vec2(.19,.07)*gust;
   `)};let r=["#7a8935","#a2aa45","#b9ba54","#d4be60","#cc9d44","#89934a","#fff1c1","#c74624","#cf924a","#869b49","#738038","#e8cc71","#ae8241"].map(a=>new zt(a));function o(a,c,l,h,u,d=!1){let f=Math.floor(a/12)+32*Math.floor(c/12);n.has(f)||n.set(f,{p:[],c:[],t:[]});let{p:m,c:g,t:x}=n.get(f);function p(_,v,y,b,S,T){m.push(_,v,y),g.push(b.r*S,b.g*S,b.b*S),x.push(T)}for(let _=0;_<u;_++){let v=e()*It,y=l*e()*.86,b=l*(.53+e()*.67),S=.033+b*.079,T=a+y*j(v),E=c+y*D(v),M=De(T,E)-.021;if(Math.abs(T-Oe.x)<4.93&&Oe.crossings.some(O=>Math.abs(E-O)<2.31))continue;let w=S*j(v),A=S*D(v),I=r[h],N=T+.36*b*D(v),F=E-.36*b*j(v);if(p(T-w,M,E-A,I,.44,0),p(T+w,M,E+A,I,.55,0),p(N,M+b,F,I,1.29,b),d&&_%3===0){let O=r[d];for(let U of[-1,1])p(N,M+b-.02,F,O,.7,b),p(N+U*w*1.13,M+b+.045,F+U*A*1.13,O,1.2,b),p(N-A,M+b+.042,F+w,O,1,b)}}}for(let a=0;a<24700;a++){let c=-4+117*e(),l=-69+138*e();if(c<47&&l>-22.52&&l<20.54||zs(c,l)<3.1||oo(c,l)<-.12||Ol(c,l,-.57))continue;let h=Math.abs(c-Oe.x)<6,u=h||l<-36&&c>29,d=D(c*.63+l*.14)+D(l*.77-c*.39),f=(.14+.23*e())*(h?1.68:1),m=u?9+a%2:d<0?a%3:2+a%4;if(o(c,l,f,m,6+Math.floor(e()*5),a%7===0?6+a%3:!1),a%15===0&&oo(c,l)>1)for(let g=0;g<6;g++){let x=It*e(),p=e()*.86;o(c+p*D(x),l+p*j(x),f*1.19,m,7,a%2?6:7)}}for(let[a,c,l,h]of Ca)for(let u=0;u<l*h*21;u++)o(a+(e()-.5)*l,c+(e()-.5)*h,.73+e()*.29,u%3?11:12,5);for(let{p:a,c,t:l}of n.values()){let h=new ve;h.setAttribute("position",new $t(a,3)),h.setAttribute("color",new $t(c,3)),h.setAttribute("tip",new $t(l,1)),h.computeVertexNormals();let u=xn(i,h,s);u.castShadow=!1}}function C1(i,t,e){let n={value:0},s=X3(i,t);q3(i,n);let r=Ym(i,e);s.push(r);for(let o of Oe.crossings){let a=xn(i,new sn(9.12,3.7),new Re({visible:!1}),Oe.x,0,o);a.rotation.x=-Math.PI/2,a.castShadow=!1,s.push(a)}return{ground:s,update(o,a){n.value=o,r.material.uniforms.reflection.value=Math.min(1,Math.max(0,(a.x-41)/10)),r.material.uniforms.clock.value=o}}}function R1(i,t){let e=Ie(82);function n(a,c){let l=[],h=[],u=[];for(let d=0;d<13;d++){let f=d*2.4,m=.15+e()*.51,g=m*D(f),x=m*j(f),p=.75-.72*m+e()*.14;tt(a,d%2?"#637536":"#7a893c",g,p-.123,x,.39,.247,.364).rotation.y=f;for(let _=0;_<10;_++){let v=_*2.4+f,y=.38*e(),b=g+y*j(v),S=x+y*D(v),T=p+.074-y*.46,E=_%3?l:h,M=.12*D(v),w=.12*j(v);if(E.push([b,T-.08,S],[b+M,T+.129,S+w],[b-w,T+.08,S+M]),c&&_===0)for(let A=0;A<3;A++){let I=A*It/3;u.push([b,T+.079,S],[b+.142*D(I),T+.176,S+.142*j(I)],[b+.11*D(I+1.51),T+.163,S+.11*j(I+1.51)])}}}Kt(a,"#929e46",l),Kt(a,"#b4bb5f",h),c&&Kt(a,"#ffd79c",u)}let s=Array.from({length:4},(a,c)=>{let l=q(null);if(c<2)n(l,c===1);else if(c===2)for(let h=0;h<12;h++){let u=h*2.4,d=.12+e()*.51;tt(l,h%3?"#aa8e6d":"#d2b590",D(u)*d,.024,j(u)*d,.068+e()*.14,.05+e()*.11,.117).rotation.y=u}else for(let h=0;h<19;h++){let u=h*2.4,d=.1+e()*.38,f=d*j(u),m=d*D(u),g=.59+e()*.48;Kt(l,h%2?"#839338":"#b1ae47",[[f-.049,-.08,m],[f+.062,-.08,m],[f*1.52,g,m*1.37]]),h%4===0&&(pt(l,"#8d8342",[f,0,m],[f,g,m],.021,.013,4),tt(l,"#8b522b",f,g,m,.048,.123,.048))}return Ht(l).children[0]}),r=new Map,o=(a,c,l,h)=>{let u=a+4*(Math.floor(c/23)+16*Math.floor(l/23));r.has(u)||r.set(u,{i:a,items:[]});let d=new pe().makeRotationY(It*e()).scale(new z(h,h,h));r.get(u).items.push(d.setPosition(c,De(c,l),l))};for(let a=0;a<2500;a++){let c=-4+112*e(),l=e()*132-66;Ra(c,l)||zs(c,l)<4||oo(c,l)<-.32||o(2,c,l,.39+e()*.64)}for(let[a,c,l]of[...t])if(!(l>2.3||e()>.67))for(let h=0;h<3;h++){let u=e()*It,d=.67+e()*1.04,f=a+d*D(u),m=c+d*j(u);if(oo(f,m)<.68||Ol(f,m,.69)||zs(f,m)<3.4||Ra(f,m))continue;let g=.39+e()*.62;o(h%2,f,m,g),t.push([f,m,g,g])}for(let a=0;a<300;a++){let c=e()*132-66,l=e()<.5?-1:1;if(Oe.crossings.some(u=>Math.abs(c-u)<2.84))continue;let h=75+.45*D(c*.36)+.32*j(c*.68)+l*(3.15+e()*.85);o(3,h,c,.53+e()*.74)}for(let{i:a,items:c}of r.values()){let l=s[a],h=new ol(l.geometry,l.material,c.length);c.forEach((u,d)=>h.setMatrixAt(d,u)),h.receiveShadow=!0,h.castShadow=a!==2,i.add(h)}}function I1(i,t,{pot:e,crate:n}){let s=Ie(779);i(94,-40,r=>{let o=De(94,-40);for(let a=-5;a<=5;a++)for(let c=-5;c<=5;c++){let l=94+a*.832,h=-40+c*.832;if(Math.hypot(a,c)>5.7||s()<.17)continue;let u=H(r,a%4&&c%4?"#c6ae88":"#b79070",l-94,De(l,h)-o-.061,h+40,.79,.156,.789);u.rotation.z=De(l+.5,h)-De(l-.5,h),u.rotation.x=De(l,h-.5)-De(l,h+.5),u.rotation.y=s()*.041}});for(let[r,o]of[[89.78,-45.2],[98,-36.27],[95,-46.48],[90,-36.58]])i(r,o,a=>{for(let c=0;c<5;c++)H(a,c%2?"#b69971":"#dac297",.65*s(),s()*.26,s()*.61,.62,.28,.48).rotation.set(.12,.49*c,.16)}),t.push([r+.31,o+.33,.93]);for(let[r,o]of[[51,-.8],[56.37,-25.24],[65.48,23.92],[7.64,30.8],[38.46,-33.03],[-.29,-26.38],[82.35,-25.79],[84.32,23.77]])i(r,o,a=>{nt(a,"#b69575",0,.11,0,.395,.5,.325,8),nt(a,"#ecd1a1",0,.734,0,.253,.96,.209,8),nt(a,"#52746a",0,1.18,0,.23,.13,.241,8),tt(a,"#cb9242",0,1.32,0,.173,.167,.173);for(let c=0;c<4;c++)H(a,"#735232",0,.77-c*.072,.209,.16,.021,.043)},Math.atan2(14.5-r,-o)),t.push([r,o,.562]);for(let[r,o,a]of[[48.57,7.91,4],[43.16,25.48,3],[27.28,32.27,2],[40.63,32.98,4]])i(r,o,l=>{let h=De(r,o);for(let u=0;u<=a;u++){let d=u*1.74,f=De(r+d,o)-h;if(H(l,"#75432b",d,f+.387,0,.127,1.016,.14).rotation.z=s()*.076,u!==0)for(let m of[.33,.69])pt(l,"#ad7440",[d-1.74,De(r+d-1.74,o)-h+m,.037],[d,f+m,.031],.059,.05,5)}}),t.push([r+a*1.74/2,o,a*1.74/2+.28,.338]);for(let[r,o]of[[91.33,42],[98,44],[53.88,-44.12],[3.91,-53.54],[37.26,49.5],[18.34,-29.5],[98,18.88]])i(r,o,a=>{n(a,0,0,0),e(a,.63,0,.46,.281),e(a,.15,0,.693,.204)}),t.push([r+.26,o+.24,1,1])}var Ke="#75452d",zn="#ad7040",wi="#e8b976",fr="#987e63",Hl="#ffe4b7",$n="#e8c397",xa="#b34c31",Y3="#43633b",Vl="#305a6b",ga="#eba641";function Z3(i,t){let e="#754e39";wn(i,e,[[-.34,.38],[.52,.24],[2.04,.186,.159,.079],[3.59,.167,.13,-.165],[4,.116]],7);for(let n=0;n<9;n++){let s=n*2.399,r=1.55*(1-n/12),o=3.03+n*.189,a=r*j(s),c=r*D(s);pt(i,e,[0,o-.94,0],[a,o+.05,c],.106,.052,5),n<6&&pt(i,e,[0,.21,0],[.72*j(s),-.06,.72*D(s)],.14,.049,5);for(let l=0;l<4;l++){let h=a+.46*D(s+l*1.57),u=c+.46*j(s+l*1.57);tt(i,l%2?"#335339":"#4b6939",h,o,u,.94,.61,.79).rotation.y=s,tt(i,t()<.42?"#657d3d":"#788949",h,o+.31,u,.79,.48,.77).rotation.y=s}}}function j3(i,t,e){for(let n of[-t/2,0,t/2])H(i,Ke,n,.53,0,.106,1.68,.131),H(i,zn,n,1.19,0,.118,.106,.774);for(let n of[.81,1.22])H(i,zn,0,n,0,t,.059,.058);for(let n=0;n<t;n++){let s=q(i,-t/2+n+.5,0,0);Ne(s,Ke,[[.08,-.36,.03],[-.12,.45,0],[.08,1,0],[.34,1.18,.03]],.068,.043,5);for(let r=0;r<14;r++){let o=r*2.39,a=.44*D(o),c=.35*j(o),l=1.23+e()*.21-.18*Math.abs(j(o));tt(s,["#628131","#809536","#49682b","#99ab42"][r%4],a,l,c,.278,.097,.29).rotation.set(.44*j(o),o,.27*D(o))}for(let r of[-1,1])for(let o=0;o<8;o++)tt(s,o%2?"#613969":"#50305c",r*.23+.095*D(o*2.4),.971-o*.045,r*.295+.091*j(o*2.4),.081-o*.0035)}}function J3(i,t){for(let e of[-1,1]){for(let n=0;n<6;n++)H(i,n%3?t:"#f7cc8d",e*.91,.991,(n-2.5)*.568,2.78,.054,.573).rotation.z=-e*.843;for(let n=-3;n<=3;n++)pt(i,n%3?t:wi,[0,2.064,n*.568],[e*1.879,-.021,n*.568],.026,.037,5);for(let n of[-1,1]){let s=q(i,2.079*n,.044,e*2);nt(s,Ke,0,0,0,.047,.38,.046,6),nt(s,wi,0,.097,0,.063,.092,.061,6)}H(i,Ke,0,.923,e*1.78,.082,2.44,.105);for(let n of[-1,1])pt(i,wi,[0,2.09,e*1.72],[2.25*n,-.12,e*2.02],.027)}H(i,Ke,0,2.09,0,.083,.105,4.07),Kt(i,t,[[-1.86,-.1,-1.711],[0,2.11,-1.711],[1.86,-.1,-1.711]]),H(i,"#775c45",0,.035,0,3.82,.217,3.58),lr(i,-.68,1.69,.8)}var zl=6.12;function P1(i,t){let e=t?6.84:8.67,n=t?2.1:2.67;wn(i,"#eed1a2",[[-.83,n],[.25,n],[e,n*.71]],14);for(let r=0;r<6;r++){let o=n*(1-r*.057)+.036;nt(i,r%2?$n:t?Vl:xa,0,e*r/5,0,o,r===5?.21:.145,o,14)}for(let r=0;r<7;r++){let o=q(i,0,0,0,r*It/7+gt/14);H(o,"#644538",0,e-.93,n*.73,.33,.76,.24),H(o,$n,0,e-1.31,n*.73,.44,.119,.33)}for(let r=0;r<14;r++){let o=q(i,0,0,0,r*It/14+gt/14);for(let a=0;a<6;a++){let c=(r*23+a*17)%29/29*(e-1.5)+.29;H(o,a%3?"#d8ad7b":"#d1a374",.67*D(r*12+a*7),c,n*(1-.29*c/e)*.975,.274,.112,.028)}r%2===0&&(H(o,t?Vl:xa,0,e-.86,n*.738,.04,.72,.16),H(o,Hl,0,e-.521,n*.738,.62,.095,.38))}let s=q(i,0,0,0,t?-gt/14:gt/14);for(let r of[-1,1]){for(let o=0;o<4;o++)H(s,o%2?"#995434":"#a66937",r*(o+.5)*.158,1.056,n*1.014,.15,2.09,.031);for(let o of[.53,1.78])H(s,"#503936",r*.313,o,n*1.026,.586,.079,.049);tt(s,ga,r*.132,1.09,n*1.04,.066)}H(s,Ke,0,1.04,n*.956,1.31,2.29,.22);for(let r=-1;r<=1;r+=2)H(s,$n,r*.732,1.09,n*.958,.173,2.35,.255);if(H(s,zn,0,2.27,n*.952,1.89,.186,.33),t){for(let[r,o,a,c]of[[.27,2.17,.31,fr],[2.49,1.976,.087,$n],[4.39,1.81,.124,zn],[6.52,1.62,.29,Ke],[6.81,1.79,.21,zn]])nt(i,c,0,r,0,o,a,o,14);for(let r=0;r<14;r++){let o=q(i,0,0,0,r*It/14+gt/14);if(H(o,zn,0,6.53,1.61,.123,.59,.33),r%3===0){let a=q(o,0,3.66,1.769);a.rotation.x=-.09,H(a,"#44352c",0,0,0,.534,.938,.084);for(let c of[-1,1])H(a,Hl,c*.309,0,0,.101,1.117,.13),H(a,Ke,c*.105,0,.065,.051,.958,.071),H(a,$n,0,c*.49,.078,.79,.112,.26)}for(let a=0;a<3;a++)H(o,r%3?fr:"#99795c",(a-1)*.298,.55,2.027,.288,.189,.097)}for(let r=0;r<6;r++){let o=2.027-r*.311;nt(i,r%2?"#b85134":"#c95e3a",0,7.093+r*.245,0,o,.286,o-.342,28);for(let a=0;a<28;a++){let c=q(i,0,0,0,a*It/28);pt(c,"#e58959",[0,6.958+r*.245,o],[0,7.192+r*.245,o-.29],.032,.026,5)}}tt(i,ga,0,8.56,0,.137,.23,.137),pt(i,Ke,[0,zl,1.26],[0,zl,2.61],.196,.16,10);for(let r of[1.72,2.17])pt(i,ga,[0,zl,r],[0,zl,r+.09],.218,.218,12);for(let r=0;r<6;r++)H(s,r%2?zn:Ke,0,1.39+r*.121,2.192,.164,.094,.056);for(let r=0;r<3;r++)H(s,$n,0,.067+r*.116,2.212,1.94-r*.138,.128,.74-r*.189)}else{nt(i,$n,0,8.81,0,2.37,.26,2.37,14),nt(i,Vl,0,9.05,0,2.29,.21,2.29,14);for(let r=0;r<8;r++){let o=r*gt/4;cr(q(i,0,9.15,0),1.71*j(o),1.71*D(o),2.91)}nt(i,xa,0,12.74,0,2.49,1.42,.23,12),nt(i,ga,0,13.53,0,.23,.47,.055,8),nt(i,"#48382e",0,9.51,0,.47,.72,1.04)}}function $3(i,t){for(let e=-11;e<=11;e++){let n=q(i,e*.4,0,0);H(n,t?e%3?$n:"#f6dbb0":e%3?zn:"#8f542e",0,-.102,0,.391,.194,3.76);for(let s of[-1,1])t?H(n,e%3?fr:$n,0,.12,s*1.88,.39,.29,.32):nt(n,"#594539",0,.003,s*1.6,.026,.015,.026,5)}if(t)for(let e of[-1,1]){for(let n=0;n<4;n++)H(i,n%2?fr:$n,e*3.58,-.212-n*.388,0,1.33,.374,3.94);for(let n=-9;n<=9;n++){let s=n*gt/19,r=q(i,3.05*D(s),-.917+.651*j(s),1.693*e);H(r,n%3?$n:"#d4aa7f",0,0,0,.49*j(s)+.043,.478,.38).rotation.z=-.22*D(s)}}else for(let e=-11;e<=11;e++){let n=q(i,.4*e,.002,0);for(let s=0;s<3;s++){let r=D(e*16+s*2.17)*.142,o=D(e*12+s)*1.23;H(n,s===1?"#865332":"#bf804c",r,0,o,.013,.005,.39+.19*j(e*s)).rotation.y=.025*D(s+e)}}for(let e of[-1,1]){H(i,t?fr:Ke,0,-.282,e*1.47,9.11,.237,.284);for(let n=-2;n<=2;n++){let s=q(i,n*2.16,0,e*1.87);if(t)H(s,$n,0,.41,0,.391,.861,.412),H(s,Hl,0,.891,0,.467,.131,.463);else{nt(s,Ke,0,-.438,0,.13,2.66,.131,8);for(let r=0;r<3;r++)nt(s,wi,0,.661+r*.053,0,.15,.046,.148,8);nt(s,wi,0,.897,0,.112,.023,.111,8),nt(s,Ke,0,.91,0,.058,.008,.055,8),nt(s,"#583724",0,-.361,0,.139,.181,.143,8),n<2&&pt(s,Ke,[0,-.753,0],[1.074,-.158,0],.075,.071,6),n>-2&&pt(s,Ke,[0,-.753,0],[-1.074,-.158,0],.075,.071,6),n<2&&Ne(s,wi,[[0,.72,0],[1.08,.514,0],[2.16,.72,0]],.045)}}if(t)for(let n=-4;n<=4;n++)H(i,n%3?$n:"#f6d5ae",n*.961,.614,e*1.88,.946,.199,.27),Math.abs(n)%2===1&&H(i,fr,n*.961,.761,e*1.88,.096,.092,.235)}}function L1(i,t,e,{pot:n,crate:s,lights:r}){let o=Ie(227),a=[],c=[],l=[];function h(y,b,S,T=0){let E=q(i,y,De(y,b),b,T);return S(E),Ht(E),E}function u(y,b,S,T,E,M,w="#c49665",A=0,I){let N=h(y,b,S,A);return t.push([y,b,T,I]),a.push([y,b,T*.84,w]),l.push([y,b,T,I??T]),e("site-"+y+"-"+b,N,{name:E,examine:M,kind:"site"},[]),N}for(let[y,b]of Oe.crossings.entries()){let S=q(i,Oe.x,0,b);$3(S,!y);let T=-4.32;nt(S,Ke,T,1.63,-1.87,.095,1.65,.087,8);for(let E of[1.01,1.93,2.32])nt(S,ga,T,E,-1.87,.108,.06,.108,8);r.lantern(Oe.x+T,1.985,b-1.79),Ht(S);for(let E of[-1,1])t.push([75,b+E*1.894,4.78,.344])}let d=u(3,-50,y=>P1(y,!1),3,"The Pharos","The stone on the seaward side has worn as smooth as soap.","#c75c3e");r.flame(q(d,0,9.846,0),1.712,1.38,24,11),u(13,-27.8,y=>{H(y,Ke,0,.41,0,8.4,.29,.15);for(let b=-4;b<=4;b++){let S=q(y,b,0,0),T=1.61-.061*b*b;H(S,zn,0,.17,0,.263,.405,2.98);for(let E of[-1,1])Ne(S,Ke,[[0,.48,0],[0,.71,E*T*.66],[0,1.19,E*T],[0,2,E*T*1.12]],.104,.079),pt(S,zn,[0,0,E*1.67],[0,1.12,E*T],.096)}for(let b of[-1,1])for(let S=0;S<4;S++){let T=Array.from({length:9},(E,M)=>[M-4,.865+S*.196,b*(1.61-.061*(M-4)**2)*(.83+S*.097)]);Ne(y,S%2?zn:"#cc9055",T,.104,.104,6)}},4.54,"Shipwright\u2019s cradle","A child has scratched a little fleet of warships into the keel.","#925032",0,2.06);for(let[y,b,S]of[[7,-29.1,.2],[20,-28,0],[32,-37.3,.05],[35,-43.6,.55],[42,-37.36,1.21]])u(y,b,T=>{for(let E=0;E<6;E++){let M=E<3?0:E<5?1:2,w=(E-[1,3.5,5][M])*.47,A=M*.398+.21;pt(T,Ke,[w,A,-1.84],[w,A,1.84],.233,.224,9);for(let I of[-1,1])pt(T,wi,[w,A,1.837*I],[w,A,1.86*I],.19,.19,9),pt(T,zn,[w,A,1.86*I],[w,A,1.87*I],.09,.088,9)}},S>1?2.23:1.28,"Seasoned pine","The red mark on the ends belongs to the shipyard.","#ac7245",S,S>1?1.3:2.26);let f=u(39,47,y=>P1(y,!0),2.49,"Grain mill","A floury handprint on the latch. A much smaller one on the lintel.","#b47b48",gt),m=gt+3*gt/14;r.lantern(39+1.931*D(m),f.position.y+2.07,47+1.931*j(m),m);let g=q(f,0,zl,2.51);g.name="Mill sails";for(let y=0;y<8;y++){let b=q(g);b.rotation.z=y*gt/4,pt(b,Ke,[0,.025,0],[0,3.36,0],.071,.039,7);for(let T of[.58,2.97,3.14])pt(b,wi,[0,T,0],[0,T+.046,0],.067,.064,8);let S=(T,E)=>[T*E*1.013,.69+2.46*E-T*E*.105,.022-.135*T+.17*E*D(gt*T)];for(let T=0;T<8;T++)for(let E=0;E<5;E++){let M=E/5,w=T/8,A=S(M,w),I=S(M+.2,w),N=S(M+.2,w+.125),F=S(M,w+.125);Kt(b,T===7?y%2?xa:Vl:E%2?"#f1cb8c":Hl,[A,I,N,N,F,A])}pt(b,wi,S(0,0),S(1,1),.022),pt(b,wi,S(1,1),[2.31,2.31,0],.019),pt(b,wi,[0,3.32,0],[2.35,2.35,0],.015)}pt(g,zn,[0,0,-.13],[0,0,.146],.35,.279,12),pt(g,ga,[0,0,.15],[0,0,.193],.259,.23,12),tt(g,Ke,0,0,.197,.129,.129,.081),Ht(g),c.push(y=>g.rotation.z=-.394*y+.103*D(y*.7));for(let[y,b,S]of yo)u(y,b,T=>j3(T,S,o),.72,"Grapevines","The fruit on the side facing the road has all been picked.","#687637",gt/2,S/2+.36);for(let[y,b]of[[16,40],[21,40],[11,44],[15,48],[22.8,48],[10.6,38.6],[17.1,51.1],[26.34,45.2],[24,36.1]])u(y,b,S=>cu(S,0,0,1.13),.733,"Olive tree","A strip of linen tied round the trunk bears a family name.","#687834",o()*It);for(let[y,b]of[[53,48.8],[60,42],[16,45.8]])u(y,b,S=>{for(let T of[-1,1])lr(S,0,T*.47);lr(S,.93,0),Es(S,0,1.069,.47,.26)},1.44,"Cooper\u2019s barrels","They smell of resin and last year\u2019s wine.");for(let[y,b,S]of[[90,37,1],[95,45,0],[100.72,40,0],[56,-42,1]])u(y,b,T=>J3(T,S?xa:Vl),2.37,"Pitched tent","Sandals outside. A very loud snore inside.",S?"#b85a38":"#365d69",S?1.27:-1.98,2.41);h(95,35.81,y=>{for(let b=0;b<12;b++)tt(y,fr,.74*D(b*.524),.053,.74*j(b*.524),.236,.217,.23);nt(y,"#493029",0,.055,0,.694,.123,.66,14);for(let b=0;b<7;b++){let S=q(y,0,.157+.026*b,0,b*2.41);pt(S,b%2?"#41281f":"#693826",[0,0,-.591],[0,0,.571],.107,.092,8);for(let T of[-1,1])pt(S,"#ae643a",[0,0,T*.554],[0,0,T*.599],.082,.081,8),pt(S,"#744128",[0,0,T*.598],[0,0,T*.603],.05,.046,8)}}),t.push([95,35.81,1.11]),r.flame(q(i,95,De(95,35.81)+.223,35.81),1.21,1.04,11.9,7.82);for(let[y,b,S]of[[88,-39,4.88],[88,-42,4.8],[91,-45,1.33],[94,-46,4.14],[97,-45,3.48],[100,-42,1.24],[99,-37,3.34],[96,-35,1.27],[92,-35,3.86]])u(y,b,T=>{H(T,fr,0,-.117,0,1.27,.4,1.27),cr(T,0,0,S);for(let E=0;E<12;E++){let M=2.4*E;tt(T,E%3?Y3:"#859143",.31*j(M),.09+.097*E,.31*D(M),.146,.19,.129)}},.964,"Old sanctuary","The name has been hammered off. A pair of carved feet remains.","#e3c595");h(88,-40.5,y=>{H(y,$n,0,4.89,0,.98,.554,4.22),H(y,Hl,0,5.24,0,1.16,.164,4.48);for(let b=-9;b<=9;b++)H(y,xa,-.5,4.92,b*.2,.036,.144,.142).rotation.x=gt/4});for(let[y,b]of[[91,14],[94,17.38],[101,17.84],[103,6],[104,12],[91.17,1.83]])u(y,b,S=>{for(let T=0;T<5;T++){let E=T*2.4,M=tt(S,T%2?"#726153":"#998374",.67*j(E),.226,.75*D(E),.896,.655+.155*T,.84);M.rotation.y=E;for(let w=1;w<4;w++)tt(S,w%2?"#c46b3a":"#69917d",1.18*j(E),.41+.14*w,1.22*D(E),.236,.211,.273).rotation.y=E}},1.94,"Copper outcrop","Green stains trace the seams of copper through the rock.","#9d7254");h(101,21,y=>{for(let b of[-1,1])H(y,Ke,b*1.41,1.66,0,.28,3.62,.31),pt(y,zn,[b*1.41,1.92,0],[b*.55,3.03,0],.11);H(y,zn,0,3.21,0,3.82,.31,.316),nt(y,Ke,0,2.59,0,.27,.27).rotation.z=gt/2,pt(y,wi,[0,2.81,0],[0,1.16,0],.034),s(y,0,.31,0)}),t.push([101,21,1.86,.784]),I1(h,t,{pot:n,crate:s});let x=["#ac916e","#b49f83","#93816e","#d4b68d"],p=Array.from({length:5},(y,b)=>{let S=q(null);return b<3?Z3(S,o):hu(S,4.48+o()),Ht(S),S}),_=[];for(let[y,b,S,T,E]of[[47,-49,22,14,147],[23,-49,13,10,38],[59,-19,8,13,24],[92,-51,16,12,41],[85,-14,5,14,23],[19,59,19,5,19],[52,55,17,8,28],[87,52,8,11,27],[9,-40,7,6,11],[15,26,12,3,15],[56,7,9,3,8],[99,27,6,3,6]])for(let M=0;M<E;M++){let w=y+S*(2*o()-1),A=b+T*(2*o()-1);if(w<-.3||w>108||Math.abs(A)>63||zs(w,A)<4.9||oo(w,A)<1.49||Ol(w,A,1.51)||t.some(([U,Q,B,rt=B])=>Math.abs(w-U)<B+1.04&&Math.abs(A-Q)<rt+1.04)||_.some(([U,Q])=>Math.hypot(U-w,Q-A)<2.91))continue;_.push([w,A]),l.push([w,A,1.63,1.63]);let I=A<-29||w>80,N=I?M%3:3+M%2,F=.79+o()*.47,O=p[N].clone();i.add(O),O.position.set(w,De(w,A),A),O.rotation.y=o()*It,O.scale.setScalar(F),t.push([w,A,.61*F]),a.push([w,A,I?1.17:.67,I?"#43633b":"#4d7134"])}function v(y,b,S,T,E){h(y,b,M=>{for(let w=0;w<5;w++){let A=w*2.4,I=w?.64:0,N=tt(M,x[Math.floor(o()*4)],S*I*j(A),-.34,S*I*D(A),S*(w?.73:1.09),w?T*(.4+o()*.36):T,S*.85);N.rotation.y=A,N.rotation.z=.11*o()}}),E&&(l.push([y,b,S*1.78,S*1.78]),t.push([y,b,S*1.26+.19]),a.push([y,b,S*1.12,"#ab967c"]))}for(let y=0;y<2;y++)for(let b=-4;b<=115;b+=2.6+o()*2.32)Math.abs(b-75)>3.6&&v(b,(y?1:-1)*(68+1.33*o()),2.54+o(),2+5*o(),!0);for(let y=-65;y<66;y+=3.36)v(111+o(),y,2.39+o(),3+6*o(),!0);for(let[y,b,S,T]of[[105,-4,3.4,6.2],[107,1,2.29,5.17],[107,8,2.1,4.2],[106,17,2.77,4.41],[105,21,1.85,2.9],[70,41,1.13,2.18],[7,57,2.9,2.77],[24,-41,2.17,3.11],[80,-17,1.34,1.71],[13.63,-46.2,2.13,2.28]])v(y,b,S,T,!0);for(let y=-65;y<66;y+=5)h(75,y,b=>{for(let S=0;S<20;S++){let T=o()*5,E=S%2?1:-1;if(Oe.crossings.some(A=>Math.abs(A-y-T)<2.17))continue;let M=75+E*(2.87+o()*.54)+.45*D((y+T)*.36)+.32*j((y+T)*.68),w=.14+o()*.316;tt(b,x[S%4],M-75,De(M,y+T)-De(75,y),T,w,w*.9,w*.83)}}),!(y>=-25&&y<21)&&h(-6,y,b=>{for(let S=0;S<13;S++)tt(b,x[S%4],-.36-o()*1.37,-.53-De(-6,y),o()*5,.4+o()*.53,.44+o()*.42,.66)});return R1(i,l),{landmarks:a,shade:l,update(y){for(let b of c)b(y)}}}var Hi="#f2d8ac",dr="#d0a372",ya="#b38761",yu="#b04c33",hi="#764126",_a="#e8ad49",v0="#286062",ui="#433b37",Gl=Ie(301);function b0(i,t){nt(i,"#745334",0,.082,0,t-.034,.164,t-.034,12);for(let n=0;n<12;n++){let s=n*It/12-gt/12+.008,r=s+gt/6-.016,o=(l,h,u)=>[h*D(l),u,h*j(l)],a=(l,h,u,d,f)=>Kt(i,l,[h,u,d,h,d,f]),c=[[t-.078,0],[t+.069,0],[t+.069,.052],[t+.081,.066],[t+.081,.09],[t+.069,.099],[t+.069,.217],[t+.052,.235],[t-.078,.235]];for(let l=1;l<c.length;l++){let h=l===4?dr:n%3?Hi:"#ddb786",u=c[l-1],d=c[l];a(h,o(s,...u),o(r,...u),o(r,...d),o(s,...d));for(let f of[s,r])a(h,o(f,...u),o(f,...d),o(f,t-.078,d[1]),o(f,t-.078,u[1]))}a(dr,o(s,t-.078,0),o(s,t-.078,.235),o(r,t-.078,.235),o(r,t-.078,0))}let e=q(i,0,.157,0);e.scale.setScalar(t*.94),Hm(e,.61,.61)}function D1(i,t,{crate:e,pot:n,lights:s}){function r(a,c,l,h=0){let u=q(i,a,0,c,h);return l(u),Ht(u),u}function o(a,c,l,h=!1){let u=Math.ceil((c-a)/1.14),d=(c-a)/u,[f,m]=h?[l,(a+c)/2]:[(a+c)/2,l];t.push([f,m,...h?[.52,(c-a)/2]:[(c-a)/2,.52]]),r(f,m,g=>{let x=h?2.27:1.74;H(g,ya,0,x/2,0,d*u,x,.46);for(let p=0;p<u;p++){let _=q(g,(p-(u-1)/2)*d,0,0);for(let v=0;v<4;v++)H(_,["#daba8d","#e0c195","#cfa97b","#e6c39b"][Math.floor(Gl()*4)],0,x*(v+.5)/4,0,d-.017,x/4-.019,.51+.04*Gl());H(_,Hi,0,x+.088,0,d-.012,.172,.68),p%2&&H(_,dr,0,x+.396,0,.67,.46,.54)}},h?gt/2:0)}for(let a of[Ve.north,Ve.south]){let c=Ve.west;for(let[l]of Aa.filter(h=>h[1]===a))o(c,l-1.93,a),c=l+1.93;o(c,Ve.east,a)}o(Ve.north,-.96,Ve.east,!0),o(3.92,Ve.south,Ve.east,!0);for(let[a,c]of Aa){let l=a===Ve.east,h=l?2.95:2.14,u=l?5.04:3.03,d=l?1.54:.83;if(l)for(let f of[-1,1])s.lantern(a+d/2,2.47,c+f*h,gt/2);else s.lantern(a-h,2.03,c+Math.sign(c)*d/2,c<0?gt:0);r(a,c,f=>{for(let m of[-1,1]){let g=q(f,m*h,0,0);t.push([a+(l?0:m*h),c+(l?m*h:0),d/2+.29,d/2+.29]);for(let x=0;x<9;x++)H(g,x%3?dr:Hi,0,(x+.5)*u/9,0,d,u/9-.011,d);for(let x of[.24,u-.44,u])H(g,Hi,0,x,0,d+.22,.2,d+.22);for(let x of[-1,1])H(g,l?yu:v0,0,u*.64,x*(d*.5+.03),d*.59,u*.48,.055),H(g,_a,0,u*.7,x*(d*.5+.07),d*.26,d*.26,.06).rotation.z=.785;if(l)for(let x of[-1,1])for(let p of[-1,1])H(g,dr,x*.59,u+.35,p*.59,.45,.58,.45);else nt(g,_a,0,u+.21,0,.19,.29,.084,7)}if(l){H(f,ya,0,3.84,0,4.47,.56,1.04),H(f,Hi,0,4.18,0,4.55,.17,1.29);for(let m=-6;m<7;m++){let g=m*.216;H(f,m%2?"#e9c59a":Hi,D(g)*2.22,1.71+j(g)*2.22,0,.471,.42,1.18).rotation.z=-g}for(let m of[-1,1])tt(f,_a,0,3.89,m*.63,.29,.3,.07,!0)}},l?gt/2:0)}for(let[a,c,l,h]of[[25.78,-6.15,4.93,0],[25.78,7.46,4.52,0],[5.22,10.72,6.86,gt/2],[30.11,-11.79,5.73,gt/2]])r(a,c,u=>{let d=f=>3.86-.48*(1-(2*f/l)**2);for(let f=0;f<12;f++){let m=(f/12-.5)*l,g=m+l/12;pt(u,hi,[m,d(m),0],[g,d(g),0],.019,.019,4)}for(let f=0;f<4;f++){let m=(f-1.5)*.9,g=q(u),x=.57+.19*(f%3),p=[v0,Hi,yu,Hi][f];for(let _=0;_<7;_++){let v=(y,b)=>[m+(y-3.5)*.104,d(m+(y-3.5)*.104)-x*b+.03*b*D(y*.71),b*(.071+.045*j(y*2.03))];for(let[y,b,S]of[[0,.22,p],[.22,.43,p],[.43,.61,p],[.61,.79,p],[.79,.85,_a],[.85,1,p]])Kt(g,S,[v(_,y),v(_,b),v(_+1,b),v(_,y),v(_+1,b),v(_+1,y)])}$i(g,_=>Math.max(0,d(_.x)-_.y));for(let _ of[-1,1])H(u,hi,m+_*.24,d(m+_*.24),.024,.042,.19,.057)}},h);r(41.24,4.37,a=>{for(let c of[-1,1])H(a,ya,c*.74,.244,0,.31,.49,.47);H(a,Hi,0,.511,0,2.37,.141,.62)}),t.push([41.24,4.37,1.45,.58]),r(34.35,-3.8,a=>{for(let c of[-.47,.47])H(a,hi,c,.54,.63,.09,.128,3.17);for(let c=0;c<7;c++)H(a,c%2?"#aa6135":"#995c34",0,.64,(c-3)*.227,1.36,.11,.219);for(let c of[-1,1]){pt(a,hi,[.76*c,.536,0],[.9*c,.536,0],.092);for(let l=0;l<3;l++)H(a,hi,c*.67,.76+l*.144,0,.079,.118,1.67);for(let l=0;l<12;l++){let h=q(a,c*.81,.549,0);h.rotation.x=l*It/12,H(h,ui,0,.516,0,.095,.073,.29),H(h,hi,0,.46,0,.11,.086,.261),l%2&&H(h,hi,0,.216,0,.07,.446,.066)}n(a,0,.71,c*.35,.33)}}),t.push([34.35,-3.18,1.14,1.91]),r(41,8.5,a=>{for(let c=-2;c<=2;c++)cr(a,3.89,c*1.45,3.17),t.push([44.89,8.5+c*1.45,.66]);H(a,yu,3.89,3.29,0,.87,.24,7),H(a,Hi,3.89,3.5,0,1.12,.19,7.29);for(let c of[-1,1]){let l=q(a,c*1.48,0,3.57);t.push([41+c*1.48,12.07,1.24,.56]);for(let h of[-1,1])H(l,hi,h*.81,.68,0,.145,1.39,.15);H(l,hi,0,.89,0,1.94,.2,.22);for(let h of[-1,1]){let u=q(l,h*.42,.89,-.14);u.rotation.x=gt/2,nt(u,_a,0,0,0,.424,.124,.415,16),nt(u,c===1?v0:yu,0,-.08,0,.364,.069,.37,16),tt(u,_a,0,-.112,0,.118,.087,.118)}}}),r(41,-11.92,a=>{wn(a,"#b65734",[[-.03,1.57],[.95,1.58],[1.83,1.29],[2.45,.64],[3,.52]],16);for(let[c,l]of[[.22,1.58],[1,1.59],[1.84,1.31],[2.94,.61]])nt(a,dr,0,c,0,l,.14,l,16);nt(a,ui,0,3.018,0,.418,.036,.422,16),H(a,ui,0,.58,1.54,.938,1.07,.11);for(let c=-3;c<=3;c++){let l=c*.442;H(a,Hi,.61*D(l),.83+.61*j(l),1.53,.258,.244,.28).rotation.z=-l}for(let c=0;c<4;c++)n(a,-2.08-c*.19,0,c*.89,.35+.092*Gl());for(let c=0;c<3;c++)lr(a,2.1,1.21*c,.84)}),t.push([41,-11.92,1.94],[38.64,-10.6,.89,2],[43.14,-10.72,.71,1.81]),s.flame(q(i,41,.08,-10.21),.91,.63,5.8,5),r(44.3,-5.67,a=>{H(a,ya,0,.43,0,1.79,.86,2.3),H(a,ui,0,.922,0,1.86,.132,2.39);for(let c=0;c<33;c++)tt(a,c%4?ui:"#ed5523",Gl()-.53,1.04,Gl()*1.52-.78,.141);for(let c=0;c<7;c++){for(let l=-2;l<=2;l++)H(a,(c+l)%3?"#944731":"#b46442",.77,.981+c*.187,l*.472,.273,.176,.456);for(let l of[-1,1])for(let h=0;h<3-c*.5;h++)H(a,c%2?"#8a4533":"#c1734a",.412-h*.423,.99+c*.184,l*1.071,.408,.169,.221)}for(let c=0;c<6;c++)H(a,"#c29261",.761,2.238,(c-2.5)*.425,.38,.138,.416);pt(a,ui,[.93,1.12,0],[.39,1.12,0],.142,.092,10);for(let c of[-1,1])for(let l=0;l<4;l++)H(a,l%2?dr:ya,-.901,.132+l*.208,c*.54,.061,.184,1.061);nt(a,hi,-1.68,.426,.8,.389,.852,.354,9),H(a,ui,-1.68,.961,.8,.47,.21,.49),H(a,ui,-1.68,1.11,.8,.52,.15,.88),pt(a,ui,[-1.68,1.1,.38],[-1.68,1.12,-.14],.105,.027),nt(a,ui,-1.56,.341,-.92,.324,.68,.427,12);for(let c of[.123,.574,.672])nt(a,"#85766a",-1.56,c,-.92,.354+c*.14,.043,.359+c*.14,12);nt(a,"#377374",-1.56,.695,-.92,.391,.016,.399,12);for(let c of[-1,1])pt(a,ui,[-1.42,.708,-.89],[-1.68,.988,-.93+c*.09],.021)}),t.push([44.3,-5.67,1.25,1.61],[42.67,-4.87,.64],[42.88,-6.59,.69,.7]),s.flame(q(i,44.09,1.071,-5.67),1.07,.786,8.6,6.4);for(let a of[-1,1])s.flame(q(i,44.06,1.073,-5.67+a*.517),.55,.472,0,0);r(-4,-29,a=>{nt(a,ya,0,.23,0,.985,.46,.9,10),nt(a,hi,0,2.29,0,.23,4.24,.18,8),H(a,hi,-1.1,4,0,5.6,.24,.23),pt(a,hi,[0,1.66,0],[-3.27,4,0],.132);for(let c of[.48,1.72,3.82,4.16])nt(a,ui,0,c,0,.256,.1);pt(a,ui,[-3.63,4,0],[-3.63,1.96,0],.032);for(let c=-1;c<=1;c++)pt(a,dr,[-3.63,1.96,0],[-3.63,1.21,c*.66],.026);for(let c=0;c<2;c++)e(a,-3.63,.35,c*.89-.44);for(let c of[-1,1])Es(a,.28,.032,c*1.26,.32)}),t.push([-4,-29,1.21])}function U1(i){let{west:t,east:e,north:n,south:s}=Ve,r=e-t,o=s-n,a=52,c=document.createElement("canvas");c.width=r*a,c.height=o*a;let l=c.getContext("2d",{willReadFrequently:!0}),h=Ie(774),u=p=>p[Math.floor(h()*p.length)];l.scale(a,a),l.translate(-t,-n),l.fillStyle="#b79570",l.fillRect(t,n,r,o);for(let p=0;p<56;p++){let _=n+p*.75;for(let v=t-h();v<e;){let y=.65+Math.floor(h()*5)*.18,b=.038+h()*.086,S=v+y-.01,T=_+.74,E=new Path2D;E.moveTo(v+b,_+.009),E.lineTo(S-.052,_+.006),E.lineTo(S,_+b*.42),E.lineTo(S-.007,T-.054),E.lineTo(S-.071,T),E.lineTo(v+.049,T-.002),E.lineTo(v+.008,T-b),E.lineTo(v+.004,_+b),E.closePath(),l.fillStyle=u(["#e1c095","#eccfa3","#ddbe96","#e7c9a3","#dbbb94","#debc98","#ebc69a"]),l.fill(E),l.save(),l.clip(E),l.fillStyle="#fff4d496",l.fillRect(v,_,y,.023),l.fillStyle="#6f43242b",l.fillRect(v,T-.018,y,.04),l.fillStyle="#fff9e723",l.fillRect(v,_,.033,.75);for(let M=0;M<9;M++)l.fillStyle=M%3?"#8d623414":"#f9ebc742",l.fillRect(v+h()*y,_+h()*.75,h()*.087,.016+h()*.026);h()<.09&&(l.beginPath(),l.moveTo(v,_+.39),l.lineTo(v+.21,_+.3),l.lineTo(v+.24,_+.17),l.lineTo(v+.45,_),l.strokeStyle="#86613e89",l.lineWidth=.012,l.stroke()),l.restore(),v+=y}}let d=(p,_,v,y)=>{let b=l.createRadialGradient(p,_,0,p,_,v);b.addColorStop(0,y),b.addColorStop(1,y.slice(0,7)+"00"),l.fillStyle=b,l.fillRect(p-v,_-v,2*v,2*v)};for(let p=0;p<370;p++)d(t+r*h(),n+o*h(),.55+h()*2,p%3?"#a9794928":"#fff0c476");let f=document.createElement("canvas");f.width=c.width,f.height=c.height,f.getContext("2d").drawImage(c,0,0);let m=l.createPattern(f,"no-repeat");m.setTransform(l.getTransform().inverse()),l.lineJoin="round",l.lineCap="butt",l.beginPath();for(let[p,..._]of Ql){l.moveTo(...p);for(let v of _)l.lineTo(...v)}for(let[p,_]of[[2.19,"#a26848"],[2.135,"#efdaa9"],[2.04,"#c59266"],[1.98,m],[1.98,"#fff3cf4d"]])l.lineWidth=p,l.strokeStyle=_,l.stroke();for(let[p,_,v]of[[14.5,0,3.15],[2.189,1.484,2.06],[14.5,-15.3,2.89]]){l.beginPath(),l.arc(p,_,v,0,It),l.fillStyle=m,l.fill(),l.fillStyle="#f5ddad77",l.fill();for(let[y,b]of[[.33,"#a77449"],[.29,"#eed4a7"],[.21,"#9c4b36"],[.14,"#ebd2a4"],[.09,"#427074"]])l.lineWidth=y,l.strokeStyle=b,l.stroke();l.setLineDash([.022,.114]),l.lineWidth=.276,l.strokeStyle="#efddbea8",l.stroke(),l.setLineDash([])}for(let[p,_]of[...tc,...ec]){d(p,_,1.42,"#78422198");for(let v=0;v<38;v++){let y=It*h(),b=.7+.52*h();l.fillStyle=u(["#85803994","#b2873ca8","#80593075"]),l.beginPath(),l.ellipse(p+b*j(y),_+b*D(y),.062,.019,y*2,0,It),l.fill()}}l.beginPath(),l.arc(41,8.5,4.04,0,It),l.fillStyle="#d9aa71",l.fill(),l.lineWidth=.19,l.strokeStyle="#9b6542",l.stroke();for(let p=0;p<1450;p++){let _=It*h(),v=3.9*Math.sqrt(h());l.fillStyle=u(["#96562d48","#ffe6aa91","#ac6f4e44"]),l.fillRect(41+j(_)*v,8.5+D(_)*v,.032+h()*.143,.027)}for(let p of[2.97,1.176])l.beginPath(),l.arc(41,8.5,p,0,It),l.lineWidth=.063,l.strokeStyle="#fae1a1",l.stroke();let g=new Mn(c);g.colorSpace=Xe,g.anisotropy=4;let x=xn(i,new sn(r,o),new Yn({map:g,roughness:.99}),(t+e)/2,0,(n+s)/2);return x.rotation.x=-Math.PI/2,x.castShadow=!1,x}var pr=Lt(0,1,0),vu="#f2d49b",Wl="#794126",_u="#edaf53";function N1(i){let e=new qe(new Float32Array(180),3),n=new ve,s=[];for(let u=0;u<56;u++){let d=u%4===3?u-3:u+1;s.push(u,d,d+4,u,d+4,u+4)}n.setIndex(s),n.setAttribute("position",e.setUsage(bl));let r=new me(n,new Re({color:vu,side:Te}));i.add(r),r.frustumCulled=!1;let o=Lt(),a=Lt(),c=Lt(),l=Lt(),h=Lt();return(u,d,f,m)=>{let g=a.subVectors(d,u);Math.hypot(g.x,g.z)<1e-4?a.set(1,0,0):a.set(g.z,0,-g.x).normalize();for(let x=0;x<=14;x++){let p=x/14;l.lerpVectors(u,d,p).y-=f*4*p*(1-p),o.subVectors(d,u).y-=f*4*(1-2*p),c.crossVectors(a,o).normalize();for(let _=0;_<4;_++)h.copy(l).addScaledVector(_%2?a:c,_<2?m:-m),e.setXYZ(x*4+_,h.x,h.y,h.z)}e.needsUpdate=!0}}function K3(i){let t=q(i);nt(t,Wl,0,0,0,.026,.31,.026);for(let s of[-.144,-.108,.109,.142])nt(t,_u,0,s,0,.028,.014);Ht(t);let e=t,n=[];for(let s=0;s<6;s++){e=q(e,0,s?.229:.145,0);let r=.021-.0025*s;nt(e,s%2?"#ce8744":"#d1974a",0,.114,0,r,.234,r-.0025,8),nt(e,"#70381e",0,.216,0,r+.002,.031,r+.002,8),nt(e,_u,0,.213,0,r+.0025,.009,r+.0025,8),Ht(e),n.push(e)}return(s,r,o)=>(t.position.copy(s),t.rotation.set(gt/2-o.pitch,r,0,"YXZ"),n.forEach((a,c)=>{a.rotation.x=(c+1)*(.005+.024*o.bite+.023*o.strike-.016*o.cast)}),e.localToWorld(Lt(0,.23,0)))}function Q3(i){let t=q(i);nt(t,Wl,0,.043,0,.023,.314,.023);for(let e of[.097,.189])nt(t,Wl,0,e,0,.079,.017,.078,11);for(let e=0;e<6;e++)nt(t,e%2?vu:"#d1995c",0,.11+.013*e,0,.061,.014,.061,14);return nt(t,_u,0,.202,0,.021,.014),Ht(t)}function tb(i){let t=q(i);return nt(t,Wl,0,.018,0,.011,.247),tt(t,"#bf402b",0,0,0,.054,.091,.054,!0),nt(t,"#fff4d2",0,.016,0,.055,.039),nt(t,_u,0,.122,0,.015,.032),Ht(t)}function eb(i){let t=q(i),e=q(i),n=16,s=7,r=(l,h)=>{let u=h/s,d=(l+.5*(h%2))*It/n,f=.06+.94*u;return[f*D(d),-u,f*j(d)]};for(let l=0;l<n;l++){for(let d=0;d<s;d++){let f=r(l,d);for(let m of[l,l+(d%2?1:-1)])pt(t,vu,f,r(m,d+1),.006,.006,4)}let h=r(l,s),u=r(l+1,s);pt(t,"#c18a49",h,u,.018,.018,5),pt(t,Wl,r(l,0),r(l+1,0),.017,.017,5),l%4===0&&pt(t,"#f4c273",[0,.13,0],h,.012,.012,5),tt(e,"#564835",h[0],0,h[2],.052,.036,.052,!0)}Ht(t),Ht(e);let o=t.children[0],a=o.geometry,c=a.attributes.position.clone();for(let l=0;l<c.count;l++){let h=jt(-c.getY(l),0,1),u=.06+.94*h,f=(.06+.27*h+.79*D(h*gt*.88)**1.4)/u;c.setXYZ(l,c.getX(l)*f,c.getY(l),c.getZ(l)*f)}return a.morphAttributes.position=[c],o.updateMorphTargets(),(l,h)=>{let u=h.flight*h.flight*(3-2*h.flight)*(1-h.haul),d=.133+.539*u*(1-.53*h.strike-.44*h.pull),f=.454-.257*u+.159*h.strike;t.position.copy(l),t.scale.set(d,f,d),e.position.copy(l),e.position.y-=f;let m=1-jt(h.flight*2,0,1)*(1-jt(h.haul*2.7,0,1));o.morphTargetInfluences[0]=m;let g=d*(1-.475*m);return e.scale.set(g,.2+g,g),{bridle:l.clone().addScaledVector(pr,.13*f),depth:f}}}function nb(i){let t=new Re({color:15007733,transparent:!0,depthWrite:!1,side:Te}),e=new me(new _s(.93,1,38),t);e.rotation.x=-gt/2,i.add(e);let n=q(i);for(let s=0;s<12;s++)tt(n,"#c2f4ed",D(s*2.4),.42+.41*D(s*4),j(s*2.4),.052,.119,.052);return Ht(n),(s,r,o)=>{let a=jt((r-.355)*7,0,1);if(e.visible=n.visible=a>0&&a<1,!e.visible)return;let c=(o?.49:.04)+.51*a;e.position.copy(s).y+=.034,e.scale.setScalar(c),t.opacity=.78*(1-a),n.position.copy(s),n.scale.set(c,4*a*(1-a)*(o?.39:.22),c)}}function ib(i){let t=q(i),e=new Map,n;return(s,r,o,a,c,l)=>{if(t.visible=r>.7&&r<1,!t.visible)return;let h=l>0;if(!e.has(s)){let d=Al(t,s);d.position.y=-.079,e.set(s,d)}n&&(n.visible=!1),n=e.get(s),n.visible=!0,n.position.x=h?0:-.269,t.position.copy(a);let u=D(21*o);h?(t.position.y-=l*(s==="octopus"?.69:.56),t.rotation.set(.07*u,c+.27*D(o*8),s==="octopus"?0:gt/2,"YXZ")):(t.position.y-=.106,t.rotation.set(.28*u,c+.43*D(o*10),gt/2+.18*u,"YXZ")),t.scale.setScalar((h?.47:.69)*jt((r-.7)*45,0,1)*jt((1-r)*34,0,1))}}function k1(i){let t=q(i),e=q(t),n=q(t),s=Q3(t),r=tb(t),o=K3(e),a=eb(n),c=N1(t),l=N1(t),h=nb(t),u=q(t);nt(u,vu,0,0,0,1,1,1,6),Ht(u);let d=ib(t);return t.name="Fishing tackle",(f,m,g,x)=>{if(t.visible=!!m?.spot,!t.visible)return;let p=n.visible=m.tool==="net",_=e.visible=m.tool==="rod";s.visible=!_,r.visible=!p;let v=r1(m.tool,x,g);f.angle(v);let[y,b]=Je[m.spot].point,S=f.root.getWorldPosition(Lt()),T=Math.atan2(y-S.x,b-S.z),E=Lt(D(T),0,j(T)),M=_?E.clone().multiplyScalar(j(v.pitch)).addScaledVector(pr,D(v.pitch)):pr,w=f.grip("right",M,_?.026:p?.013:.008),A=f.grip("left",pr,_?.009:.023);s.position.copy(A),u.position.copy(_?A:w);let I=p?.012:.007;u.scale.set(I,.185,I);let N=A.clone().addScaledVector(pr,_?-.091:.146),F=_?w.clone().addScaledVector(M,.166):w.clone().addScaledVector(pr,.09);c(N,F,.056+.105*v.ready,_?.006:.009);let O=_?o(w,T,v):w.clone().addScaledVector(pr,-.083),U=Lt(y,0,b).addScaledVector(E,_?.62:p?.113:.03);U.x+=.055*D(g*1.23),U.z+=.059*j(g),U.y=Dl(U.x,U.z,g),h(U,x,p);let Q=_?N.clone():O.clone();Q.addScaledVector(E,.103).y-=p?.084:.154;let B=U.clone();B.y+=p?.178-.145*v.strike:.036-.165*v.bite;let rt=v.flight,at=Q.clone().lerp(B,rt);at.y+=4*rt*(1-rt)*(_?.97:p?.615:.57),at.lerp(Q,v.haul),at.y+=v.pull*(p?.462:.36);let vt=p?a(at,v):null,St=vt?.bridle??at.clone().addScaledVector(pr,.14);d(Je[m.spot].catch,x,g,at,T,vt?.depth??0),r.position.copy(at);let Ut=.018+.14*D(rt*gt)+(_?.093:.014)*v.ready;l(O,St,Ut,p?.013:.006)}}function M0(i,t){let e=q(i);tt(e,t,0,0,0,.061,.086,.183,!0),tt(e,"#ffe8ad",0,-.028,.024,.058,.066,.146);for(let n of[-1,1])tt(e,"#253541",n*.048,.02,.09,.012),tt(e,t,0,.037*n,-.184,.029,.04,.074).rotation.x=.68*n;return Ht(e)}function sb(i,t){let e=[];for(let[r,o]of Object.entries(Je)){let[a,c]=o.point,l=q(i,a,0,c);t(r,l,{name:o.name,verb:"Fish",landing:o.landing,examine:Ee[o.catch].name+" water. Watch for the gull."},["fish"]);let h=new Re({color:12515565}),u=[0,1].map(()=>{let m=new me(new hl(.68,.016,5,48),h);return m.rotation.x=-gt/2,l.add(m),m}),d=new me(new kr(.72,26),new Re({visible:!1}));d.rotation.x=-gt/2,l.add(d);let f=["#3a90a8","#ec9357","#84c7be"].map(m=>M0(l,m));e.push((m,g)=>{l.position.y=Dl(a,c,m)+.055,h.color.set(g===r?16771236:11725795),u.forEach((x,p)=>{let _=(.46*m+.5*p)%1;x.scale.setScalar(.42+_*.78),x.position.y=.046*(1-_)}),f.forEach((x,p)=>{let _=m*1.9+p*2.08;x.position.set(.42*D(_),.26*Math.max(0,D(_*1.5))-.059,-.39*j(_)),x.rotation.set(-.65*j(_*1.5),gt/2-_,0,"YXZ")})})}let n=q(i);tt(n,"#fff4d8",0,0,0,.084,.089,.21,!0),tt(n,"#fffeef",0,.067,.154,.073,.071,.088,!0),pt(n,"#e5952f",[0,.064,.228],[0,.05,.299],.03,.004),Ht(n);let s=[-1,1].map(r=>{let o=q(n);return pt(o,"#efe9d5",[0,0,0],[r*.22,.08,0],.076,.045),pt(o,"#45424a",[r*.22,.08,0],[r*.46,.02,-.108],.05,.001),Ht(o)});return(r,o)=>{let a=Pa(o),[c,l]=Je[a].point;e.forEach(f=>f(r,a));let[h,u]=Je[a].landing,d=Math.hypot(c-h,l-u);n.position.set(c+.88*(c-h)/d+.64*D(r*1.7),1.79+.16*D(r*2.5),l+.88*(l-u)/d+.64*j(r*1.7)),n.rotation.y=gt/2+r*1.7,s.forEach((f,m)=>f.rotation.z=(m?1:-1)*(.3+.56*D(8*r)))}}function rb(i,t,e,n){let o=q(i,-2.94,0,-1.07);nt(o,"#87634f",0,.19,0,.395,.38,.47,14);for(let a=0;a<12;a++){let c=a*It/12;H(o,a%2?"#b48663":"#c29879",D(c)*.421,.201,j(c)*.421,.207,.254,.073).rotation.y=c}nt(o,"#543b32",0,.104,0,.463,.038,.463,12),nt(o,"#502e21",0,.383,0,.415,.035);for(let a=0;a<16;a++){let c=It*a/16;H(o,["#c87e54","#aa5534","#dc9263"][a%3],D(c)*.443,.409,j(c)*.443,.167,.125,.109).rotation.y=c,tt(o,a%2?"#b44220":"#f18d22",D(c)*.246,.411,j(c)*.246,.1,.073,.1)}for(let a=-3;a<=3;a++)H(o,"#3e3030",a*.101,.52,0,.022,.024,.99-Math.abs(a)*.067);for(let a of[-1,1])H(o,"#58433b",0,.506,a*.307,.786,.035,.031);Ht(o),ir(o,0,.017,0,1.7),n.flame(q(o,0,.397,0),.453,.502,2.73,4),t("hearth",o,{name:"Quayside grill",verb:"Cook at",landing:[-2.04,-.94],examine:"Still hot. By long custom, the last cook cleans it."},["cook"]),e.push([-2.94,-1.07,.53])}function ob(i,t){let e=q(i,-1.83,0,3.44);nt(e,"#b84f31",0,.081,0,.128,.142,.23),nt(e,"#ffd487",0,.16,0,.235,.033),nt(e,"#77351d",0,.18,0,.198,.01),Ht(e);let n=M0(e,"#70a7b2");n.position.y=.218,n.rotation.y=.88,t("bowl",e,{name:"The cat\u2019s bowl",verb:"Feed at",landing:[-1.25,3.33],examine:"An old soup bowl. Someone\u2019s scratched a fish into the bottom."},["feed"]);let s=q(i,-3.21,0,3.97);for(let o=0;o<3;o++)pt(s,"#7d4a2c",[D(o*2.1)*.213,0,j(o*2.1)*.213],[D(o*2.1)*.149,.427,j(o*2.1)*.149],.037);nt(s,"#b7773d",0,.441,0,.274,.074),Ht(s);let r=q(i,-2.62,0,2.917);tt(r,"#b76132",0,.17,0,.187,.199,.187,!0),nt(r,"#f4bb76",0,.337,0,.111,.049,.136),nt(r,"#986034",0,.365,0,.121,.01);for(let o=0;o<6;o++)nt(r,"#ffce54",D(4*o)*.053,.381+o*.004,j(4*o)*.071,.033,.011);return Ht(r),o=>{n.visible=["jar","hired"].includes(o.breakfast),s.visible=o.breakfast==="hired",r.visible=o.breakfast==="jar"}}function ab(i){let t=Lt(0,1,0);function e(a,c,l){let h=l.clone().sub(c);a.position.copy(c),a.scale.y=h.length(),a.quaternion.setFromUnitVectors(t,h.normalize())}let n=k1(i),s=q(i);nt(s,"#794122",0,.5,0,.014,1),Ht(s);let r=M0(i,"#ee9859"),o=q(i);pt(o,"#93562c",[0,0,-.225],[0,0,.225],.01);for(let a=-1;a<=1;a++)tt(o,"#d45c3d",0,0,.114*a,.073,.059,.054,!0),nt(o,"#f7a163",0,.036,.114*a,.054,.027,.061,9);return Ht(o),(a,c,l,h)=>{if(n(a,c,l,h),s.visible=!!c?.dish,o.visible=c?.dish==="skewer",r.visible=s.visible&&!o.visible,!s.visible)return;let u=Math.max(0,1-6*Math.min(1-h,h))**2;a.reachForward(.66+.24*u+.032*D(l*4));let d=Lt(-2.94,.667+u*.164,-1.07),f=a.sockets.rightHand.getWorldPosition(Lt());e(s,f,d);let m=o.visible?o:r;m.position.copy(d),m.rotation.set(l*2,gt/2,.14)}}function F1(i,t,e,n,s){let r=sb(i,t),o=ab(i);rb(i,t,n,s);let a=ob(i,t),c=ym(i,t);for(let u of["fruit","fish"])e.get(u).verbs.unshift("trade");e.get("counter").verbs.push("trade");let l=e.get("cat"),h=l.examine;return{fed:!1,sync(u){a(u),c(u),this.fed=["jar","hired"].includes(u.breakfast),l.examine=this.fed?"He checks the bowl for a second sardine. Then he checks again.":h},update(u,d,f,m,g){r(u,d.tick),o(f,m,u,g)}}}var Gi="#efd6ad",Tn="#cf9852",bu="#b33421",fi="#ffd071",di="#713e2c",mr="#256461",[va,lo]=Ai,ao=i=>i*i*(3-2*i);function lb(i,t,e){let n=q(i,va,0,lo);for(let r of[-1.8,1.8]){t.push([r+va,lo,.59]);for(let[o,a,c,l]of[[.12,.82,.24,Tn],[.31,.69,.15,Gi],[.48,.56,.2,mr],[2.72,.55,.13,mr],[2.84,.68,.13,Gi],[2.94,.79,.09,Tn]])H(n,l,r,o,0,a,c,a);nt(n,Gi,r,1.6,0,.286,2.17,.238,12);for(let o=0;o<12;o++){let a=o*gt/6;pt(n,"#ffeac6",[r+.267*j(a),.57,.267*D(a)],[r+.226*j(a),2.66,.226*D(a)],.03,.024)}for(let o of[.59,.66,2.56,2.65])nt(n,Tn,r,o,0,o<1?.3:.265,.055)}for(let r=-6;r<=6;r++){let o=r===0,a=(f,m,g)=>{let x=(r+f*.5)*.156,p=1.99+m*(o?.315:.2105);return[p*D(x),1.78+p*j(x),g*(o?.34:.27)]},c=f=>[a(-1,-1,f),a(1,-1,f),a(1,1,f),a(-1,1,f)],l=c(1),h=c(-1),u=[],d=(f,m,g,x)=>u.push(f,m,g,f,g,x);d(...l),d(...h.slice().reverse());for(let f=0;f<4;f++){if(!o&&(f===1&&r<6||f===3&&r>-6))continue;let m=(f+1)%4;d(l[m],l[f],h[f],h[m])}Kt(n,o?Tn:r%2?"#e5be91":Gi,u)}H(n,di,0,3.04,0,4,.116,.27),H(n,mr,0,3.14,0,4.12,.098,.33),H(n,fi,0,3.16,.17,4.1,.025,.022),tt(n,mr,0,3.78,.36,.226,.226,.047,!0);for(let r of[-1,1])for(let o=0;o<3;o++)tt(n,fi,r*(.19+o*.069),3.77+o*.063,.39,.129,.037,.026).rotation.z=r*.38;H(n,fi,0,3.78,.417,.145,.145,.026).rotation.z=gt/4;for(let r=-5;r<=5;r++){if(!r)continue;let o=r*.156;H(n,Tn,1.996*D(o),1.78+1.996*j(o),.275,.061,.061,.024).rotation.z=gt/4-o}Ht(n);let s=[];for(let r=0;r<4;r++){let o=(r-1.5)*.685,a=q(n,o,3.04,.09);nt(a,di,0,-.163,0,.019,.33),tt(a,fi,0,-.28,0,.066),wn(a,"#c77626",[[-.66,.207],[-.595,.174],[-.56,.145],[-.37,.114],[-.326,.064]],16);for(let h of[-.64,-.6,-.389])nt(a,fi,0,h,0,h<-.62?.22:h<-.5?.185:.126,.027);nt(a,di,0,-.665,0,.182,.02),tt(a,Tn,0,-.703,0,.056),Ht(a);let c=q(a);nt(c,bu,0,-.871,0,.018,.335),nt(c,bu,0,-1.05,0,.057,.142,.028),tt(c,fi,0,-.97,0,.049),Ht(c);let l=q(n,o,2.52,.09);for(let h of[-.03,.033])nt(l,mr,0,h,0,.17,.066);H(l,fi,0,0,.175,.076,.076,.02).rotation.z=gt/4,Ht(l),s.push({pendulum:a,wrap:l,cord:c})}return e("arch",n,{name:"Bell arch",examine:"Four bronze bells. Each cord runs through the eyes of the bells beside it.",verb:"Check",landing:is(.88,1.39),lines:["A salt-stiff cord hangs from each bell. Someone has tied a red tassel to the end."]},["inspect"],{bounds:new qn().setFromObject(n)}),s}function cb(i,t,e,n){let s=q(i,va-.32,0,lo-2.42);t.push([...is(-.32,-2.42),.87,.6]);for(let[r,o,a,c]of[[.1,1.5,.2,Tn],[.58,1.19,.78,mr],[1,1.38,.11,Tn],[1.1,1.48,.12,Gi]])H(s,c,0,r,0,o,a,.61);H(s,fi,0,.58,.32,.26,.26,.02).rotation.z=gt/4,nt(s,Gi,0,1.35,0,.21,.375,.26),tt(s,Gi,0,1.64,0,.221,.261,.209,!0),tt(s,Tn,0,1.815,0,.36,.095,.28,!0),tt(s,fi,0,1.91,0,.19,.12,.18),tt(s,Tn,0,1.609,.209,.041,.07,.043);for(let r of[-1,1]){tt(s,Gi,.203*r,1.622,0,.041,.066,.045);for(let o=0;o<3;o++)tt(s,fi,r*(.29+o*.044),1.92+.064*o,0,.038,.133,.058).rotation.z=-r*.76;tt(s,Tn,r*.077,1.694,.194,.07,.015,.015);for(let o=0;o<4;o++)tt(s,"#d2a371",r*(.04+o*.05),1.762-o*o*.014,.164-o*.021,.051,.064,.061);for(let o=0;o<4;o++)H(s,Tn,r*(.265+o*.084),.584,.322,.045,.071,.024).rotation.z=.785}for(let r=0;r<7;r++)nt(s,fi,.33*j(r*1.83),1.165,.14+.086*D(r),.044,.014);for(let r of[-1,1])tt(s,Gi,r*.247,1.94,0,.055,.18,.064).rotation.z=-r*.62,tt(s,di,r*.077,1.65,.19,.024,.018,.016),tt(s,bu,r*.52,1.22,.09,.163,.086,.147);Ht(s);for(let r of[-1,1])n.flame(q(s,r*.52,1.29,.09),.226,.155,1.14,2.92,!0);e("hermes",s,{name:"Hermes of the market",examine:"Two oil lamps burn at the feet of a small, winged god.",verb:"Read",lines:["Ask in a whisper. Cover your ears. Beyond the arch the first voice you hear is mine."]},["inspect"],{landing:is(-1.49,-1.92)})}function hb(i,t,e){let n=q(i,Ei[0],0,Ei[1],gt);t.push([...Ei,1.63,.54]),H(n,di,0,.51,0,2.62,1,.52);for(let r=-6;r<=6;r++)H(n,r%2?"#9f5935":"#b16a37",r*.2,.51,.26,.185,.97,.046);H(n,Tn,0,1.04,0,2.82,.099,.644);for(let r of[-1.24,1.24]){nt(n,di,r,1.22,0,.061,2.44),H(n,di,r,2.578,-.294,.085,.092,1.81).rotation.x=.254,pt(n,di,[r,1.94,0],[r,2.72,-.96],.042),pt(n,di,[r,1.99,0],[r*.69,2.39,0],.038),tt(n,fi,r,2.365,.056,.039);for(let o of[.16,.84,2.27])nt(n,Tn,r,o,0,.081,.08)}H(n,di,0,2.402,0,2.89,.102,.1);for(let r of[-1.14,.53])H(n,di,0,2.57-(r+.294)*.26,r,2.96,.066,.074);let s=q(n);for(let r=-6;r<=6;r++){let o=r%2?mr:Gi;H(n,o,r*.234,2.68,-.294,.234,.07,1.87).rotation.x=.254;let a=(c,l)=>[(r+c/6-.5)*.234,2.479-l*(.257+.087*D(c*gt/6)),.62+.022*l];for(let c=0;c<6;c++)for(let[l,h,u]of[[0,.91,o],[.91,.958,Tn],[.958,1,o]]){let d=a(c,l),f=a(c+1,l),m=a(c,h),g=a(c+1,h);Kt(s,u,[d,f,m,m,f,g])}}$i(s,2.479,1.2);for(let r of[-.978,-.636,.574,.958]){let o=q(n,r,1.1,.04);wn(o,r<0?bu:mr,[[0,.078],[.18,.137],[.24,.06],[.31,.061]]),nt(o,fi,0,.31,0,.076,.032),nt(o,Gi,0,.165,0,.136,.027),nt(o,"#592324",0,.327,0,.057,.01);for(let a of[-1,1])pt(o,Tn,[a*.069,.298,0],[a*.135,.178,0],.016)}for(let r=0;r<14;r++)tt(n,r%2?"#683858":"#953752",-.284+.113*j(r*4),1.141+.057*D(r),.098+.095*D(r*3),.055);Ht(n),e("counter",n,{name:"Wine bar",examine:"A notice on the counter reads \u2018Lease to let. See Damaris.\u2019",verb:"Inspect",landing:Ci(.08,-.92),lines:["Two cups on the counter. One\u2019s still warm."]},["inspect"])}function B1(i,t,e,n,s){let r=lb(i,t,e);cb(i,t,e,s),hb(i,t,e);let o=Ls(i,{build:0,style:0,outfit:1,hair:1,cloth:5,beard:0});o.root.scale.setScalar(.61),o.sockets.head.scale.setScalar(1.29),o.root.position.set(va+3.01,0,lo+1.78),o.root.rotation.y=-1.54;let a=q(i,va+2.51,.85,lo+1.77);nt(a,Tn,0,0,0,.113,.161,.25);for(let g=0;g<12;g++)tt(a,"#90334d",.148*j(g*2),.099+g*.005,.15*D(g*2),.073);Ht(a);let c=q(a);for(let g of[-.107,.107])for(let x of[-1,1])pt(c,di,[g,-.85,x*.17],[g,-.055,-x*.119],.031);nt(c,di,0,-.036,0,.226,.063),Ht(c);let l=q(a);for(let g of[-.036,.047])tt(l,"#743557",g,0,0,.055,.069,.055,!0);Ht(l);let h=g=>n.get(g);function u(g,x,p,_){let v=h(g);v.x=x,v.z=p,v.yaw=_,v.point=[x,p],v.root.position.set(x,0,p),v.root.rotation.y=_}function d(g,x=!1){let p=["sale","signed"].includes(g.stage),_=g.stage==="lease",v=dn[g.stage];h("arch").verb=["ready","bells"].includes(g.stage)?"Tend":"Check",h("Bion").role=v?.role??"Quay porter",h("Bion").landing=p?Ci(-.77,-.94):null,h("Damaris").landing=v?null:Ci(.08,-.92),u("Damaris",...v?[-2.43,-3.99,-1.27]:[...Ci(.04,.81),gt]),h("Doros").root.visible=!0,h("Nikos").glance=0,h("Nikos").directed=!1,u("Bion",...p?[...Ci(-.75,.75),gt]:v?[-3.68,-3.94,1.25]:g.stage!=="offer"&&x?[...is(2.38,-.34),-.74]:[1.58,-2.74,-.37]),u("Nikos",..._?[...Ci(1.28,-.95),-2]:v?[-5.013,-4.719,.9]:["public","figs"].includes(g.stage)?[...is(-.21,1.18),1.2]:[...is(-.15,-1.39),gt]);let y=["public","figs"].includes(g.stage);u("Ione",...y?[...is(2.17,1.78),1.57]:[15.46,7.11,-2.479]),a.visible=o.root.visible=y,h("counter").examine=p?"The notice about the lease is gone. Someone has put out two clean cups.":"A faded price list is nailed to the counter.",h("Damaris").role=v?"Former landlady":"Landlady",h("counter").verb=_?"Witness lease at":p?"Visit":"Inspect",h("counter").landing=p?Ci(-.77,-.94):Ci(.08,-.92)}function f(g,x){let p=h("Nikos"),_=p.root.position;p.directed=!0,h("Doros").root.visible=!1;let v=jt((g-1.15)/2.44,0,1),y=jt((g-.28)/.83,0,1),b=lo-1.39+2.57*ao(v);p.root.rotation.y=gt*(1-ao(y))+1.2*ao(jt((g-3.49)/.83,0,1)),p.animate(g,x,Math.abs(b-_.z)),_.z=b,p.point[1]=b,p.coverEars(ao(jt(g/.8,0,1))*(1-ao(jt((g-3.5)/.62,0,1))));let S=h("Ione");S.root.visible=a.visible=o.root.visible=!0,S.root.position.set(va+2.17,0,lo+1.78),S.point=is(2.17,1.78),S.root.rotation.y=1.57,o.animate(g,x,0);let T=ao(jt((g-1.6)/.85,0,1)),E=ao(jt((g-3.1)/1.15,0,1));o.reachForward(1-T*.74+E*.42),S.reachForward(.15+E*.72),l.position.set(.26*(1-T)+.09*E,.17+.094*E-.154*(1-T),.072),S.sockets.head.rotation.x=.25,o.sockets.head.rotation.x=-.19}function m(g,x,p){r.forEach(({pendulum:_,wrap:v,cord:y},b)=>{let S=!!(p&1<<b);v.visible=!S,_.rotation.z=S?.19*D(g*4.7+b*2):0,y.visible=S})}return{arrange:d,procession:f,animate:m,bells:r}}var S0={Phaon:{role:"Wine porter",examine:"There\u2019s a dark ring on his shoulder where the wine jar sits.",opening:"If Damaris asks, I went straight there.",replies:[["Straight where?","Fountain. She wants a jug of water. The two men finishing off her best red have decided to stay for dinner."],["Which way out of town?","East past the training yard. At the vines go left for the stone bridge or right for the wooden one. Either way, you\u2019ll be soaking your feet in the river by noon."]]},Cleo:{role:"Potter",examine:"A single blue fingernail has escaped the clay.",opening:"Will you look at the mouth on that one?",replies:[["The man at the gate?","The jar. Though now you mention it, he\u2019s got the same little chip."],["What are they for?","Ashes. Following a particularly good harvest you can sell twice as many for wine, if you keep your mouth shut."]]},Simo:{role:"Wrestling tutor",examine:"One ear has been folded over for some years.",opening:"Take those sandals off if you\u2019re going on the sand.",replies:[["Can anyone wrestle here?","Anyone. Even the magistrate\u2019s allowed a go. He likes to be called the Lion of Corinth. He likes it less when you pick him up."],["Where do I find a real fight?","Across the river, if you believe the stories. Or put your sandals back on and step onto my sand."]]},Lydos:{role:"Shipwright",examine:"A thin curl of pine hangs from his beard.",opening:"How tall are you? Stand still a moment.",replies:[["What for?","I need to know if a man can stand up under the deck. That\u2019s good. How long could you keep your head like that?"],["Where\u2019s the timber from?","The grove east of here. They float the best trunks down the river. We get the ones that swim back."]]},Thessa:{role:"Vine dresser",examine:"Her fingers are stained purple right up to the second knuckle.",opening:"You\u2019re a bit early. Another week and they\u2019ll be sweet.",replies:[["The grapes?","My sons. I\u2019ve sent them to their grandmother\u2019s. She\u2019s got a stick."],["Where\u2019s the mill?","Through the wheat, south of the city. Mind the sails. The miller ducks in his own kitchen out of habit."]]},Melas:{role:"Bridge keeper",examine:"His sandals are still wet from the river.",opening:"Did you come down from the old sanctuary?",replies:[["Why do you ask?","There\u2019s a stone up there with my name on it. My wife put it up after the war. We both feel it\u2019d be tempting fate to take it down."],["How do I get there?","Cross the stone bridge and take the left fork. You\u2019ll see the pillars up among the pines."]]},Tima:{role:"Miller\u2019s daughter",examine:"She leaves a white handprint on everything she touches.",opening:"If you see a black hen with a white tail, she\u2019s mine.",replies:[["Does she come when you call?","No. But she comes when you sit down to eat."],["How far\u2019s the sea?","Keep the mill behind you and follow the road through the olives. You\u2019ll smell the sea before you get there."]]},Thaleia:{role:"Fishmonger",examine:"She can gut a mullet without breaking eye contact. You look away first.",opening:"Give him a moment. I need those scales.",replies:[["What does the cat weigh?","If you go by what he tells them at the fruit stall, he\u2019s wasting away. Eight pounds of skin and bone."],["Is he yours?","My father\u2019s. Dad died last winter. I carried on giving the cat the first sardine off the boat. Took me a month to get the whistle right."],["What can I get for one obol?","A sandworm. Five for a sardine. Or sit down at the pier with a bit of line and see which of us gets the better deal."]]},Damaris:{role:"Landlady",examine:"Her traveling bag is tucked under the counter. The good cups are already packed.",opening:"Mind your feet. That bag\u2019s going to Rhodes.",replies:[["Are you going with it?","Depends how long my son takes to write back. I told him I\u2019d be staying a week. Let him get used to that first."]]},Doros:{role:"Clerk of weights",examine:"Twelve little scratches on his tablet. A thirteenth, very faint, that he\u2019s rubbed out.",opening:"I count fish for the city. She keeps selling them before I finish.",replies:[["Does the cat count?","Only up to three, if the business with the baskets is anything to go by."],["Have you tried counting the money?","I suggested that in spring. They sent a man to count me."]]},Nikos:{role:"Boatman",examine:"Salt has worked its way into every seam. So has the smell of oranges.",opening:"Take the skiff out if you like. Bring back at least as much boat as you borrowed.",replies:[["Why the oranges?","My wife peels one here every morning. Says the smell gets rid of the fish. I tell her it works. I like the company."],["What\u2019s it called?","The Other Woman. My wife named her. Put it on the bill of sale and made me sign twice."]]},Lysias:{role:"Revenue officer",examine:"His good sandals are already pointing towards home.",opening:"The tax office is closed for a religious holiday.",replies:[["Which god?","Whichever one lets us go home early."],["I\u2019ve come to pay.","A short holiday. Possibly over. What have you got?"],["I\u2019m due a refund.","A period of mourning has just begun."]]},Ione:{role:"Fruit seller",examine:"Purple thumbs. A single grape tucked behind one ear.",opening:"A satyr ate half the grapes. He left a very nice review.",replies:[["What did he say?","\u2018A fine, dry finish.\u2019 That was the wicker basket."],["The grape behind your ear\u2026","For my little girl. We play a game where she finds it and I have to be surprised. She\u2019s fourteen now. We still play."]]},Myrto:{role:"Keeper of the spring",examine:"There\u2019s a dry patch on the rim of the fountain exactly the shape of her elbow.",opening:"One obol for a wish. Two if you want her to keep it to herself.",replies:[["Which way to Hermes?","Follow the blue banners north. You\u2019ll hear the bells before you see the god."],["Who\u2019s listening?","The spring has a nymph. The dolphin\u2019s just the mouthpiece. Watch his little face when someone asks for a bigger one."],["What do people wish for?","In the morning, money. In the evening, someone to come home. By dark they\u2019re usually willing to swap."]]},Bion:{role:"Quay porter",examine:"He\u2019s worn a path in the stone between two places he\u2019d rather not be.",opening:"Give me a moment, will you?",replies:[["Where\u2019s the wine bar?","At the far end of the market. Green awning, just past the fruit stall."]]},Kore:{role:"Net mender",examine:"A knot in each end of her belt, in case she forgets. She\u2019s forgotten what.",opening:"My brother\u2019s been fishing for three days. So far he\u2019s caught a sandal.",replies:[["Just the one?","He\u2019s gone back for its mate. Says he knows where the shoal is."],["Was it any good?","Beautiful leather. Little wings at the heel. I told him to put it back before somebody comes looking."]]},cat:{name:"Harbor cat",role:"On the scales",examine:"A trace of blue on the left ear. A sardine in remarkably poor health.",opening:"The cat has declined to comment.",replies:[["Fish?","The cat sets down the sardine, very deliberately, on your foot."],["Who painted your ear?","He rubs his cheek against your shin. You now have a little blue mark, too."]]}},w0={banner:{name:"Winged standard",examine:"Gold wings on blue linen. A line of them runs from the fountain to the shrine of Hermes."},column:{name:"Customs colonnade",examine:"A row of little cuts marks the height of the official\u2019s children."},temple:{name:"Court of Hermes",examine:"Coins are wedged between the paving stones. A bent spoon lies beside them."},cypress:{name:"Cypress",examine:"The branches smell of resin and hot dust."},barrel:{name:"Wine cask",examine:"The bung has a dozen little holes. Someone\u2019s been sampling it with a reed."},fountain:{name:"Dolphin fountain",verb:"Listen to",reach:1.96,solid:!0,examine:"The bronze is green except for the nose, polished bright by a thousand hopeful thumbs.",lines:["Beneath the splash of water, a woman whispers, \u201CI said a little bigger.\u201D","You hear a coin hit the bottom. A moment later, someone down there says, \u201COw.\u201D","For a moment the water falls upwards. Myrto carries on picking at her thumbnail."]},fish:{name:"Fish stall",verb:"Inspect",landing:[-2.16,.54],examine:"The price of sardines has been scratched out so often you can see daylight through the board.",lines:["One little tray under the counter is marked \u2018Losses\u2019. It\u2019s lined with a folded blanket."]},fruit:{name:"Fruit stall",verb:"Inspect",landing:[16.71,7.03],examine:"Figs at the front, suspiciously round apples at the back.",lines:["A notice reads \u2018No credit. No exceptions.\u2019 Below it, in a child\u2019s hand, \u2018Mum owes me two figs.\u2019"]},tree:{name:"Olive tree",examine:"Cloth strips tied to a low branch. Someone\u2019s written the name of a ship on each one."},house:{name:"Harbor house",examine:"Through an open shutter you hear a couple arguing in whispers. They stop when you do."},pot:{name:"Amphora",examine:"There\u2019s a hairline crack in the clay. Someone has mended it with the pitch they use on boats."},flowers:{name:"Bougainvillea",examine:"All that trouble to grow a flower the size of a fingernail. The pink bits are leaves."},crate:{name:"Cargo crate",examine:"\u2018This way up\u2019 is stamped on three different sides."},mosaic:{name:"Dolphin mosaic",examine:"Two dolphins chasing each other round the market. Neither has gained an inch since the founding of the city."},boat:{name:"Nikos\u2019s skiff",verb:"Board",examine:"The name on the stern has been painted over twice. You can still make out \u2018The Other Woman\u2019."}};var co="#ebc899",ub="#b73d29",Mu="#ca603b",Ds="#fff0c6",Us="#70402b",Ns="#bd7b44",Su="#975731",z1="#45281f",E0="#2e3b40",ba="#e4a039";var Dn=Ie(16);function gr(i){return i[Math.floor(Dn()*i.length)]}function T0(i,t,e,n,s){let r=q(i,t,e,n,Dn()*It);r.scale.setScalar(s),wn(r,gr([Mu,"#dd8145","#d89353"]),[[0,.48],[.16,.53],[1.3,1],[1.69,.98],[2.01,.51],[2.31,.5]],13);for(let[o,a,c]of[[.19,.59,.12],[1.4,1.014,.19],[1.65,1,.052],[1.98,.62,.08],[2.32,.61,.137]])nt(r,E0,0,o,0,a,c,a,13);for(let o=0;o<13;o++){let a=q(r,0,1.4,0,o*It/13);H(a,"#edb96f",0,0,1.004,.091,.091,.018).rotation.z=gt/4}nt(r,z1,0,2.391,0,.48,.01);for(let o of[-1,1])Ne(r,Mu,[[.46*o,2.2,0],[.89*o,2.19,0],[1.08*o,1.99,0],[.938*o,1.63,0]],.095)}function A0(i,t,e,n,s=.86){let r=q(i,t,e,n,(Dn()-.5)*.32);H(r,Us,0,s/2,0,s,s,s);for(let o=0;o<5;o++)H(r,Ns,(o-2)*s/5,s,0,s*.19,.026,s);for(let o=0;o<4;o++){let a=q(r,0,s/2,0,o*gt/2);for(let c=0;c<5;c++)H(a,c%2?Su:"#a56a37",(c-2)*s/5,0,.505*s,s*.19,s,.023);for(let c of[-1,1])H(a,Ns,c*.448*s,0,.528*s,.084*s,s,.05),H(a,Ns,0,.448*s*c,.53*s,.84*s,.104*s,.05);for(let c of[-1,1])for(let l of[-1,1])tt(a,"#533a29",c*.448*s,l*.399*s,.528*s+.026,.025);H(a,Ns,0,0,.547*s,.09*s,s*1.08,.048).rotation.z=.78}}function O1(i,t){H(i,Us,0,.418,0,2.92,.78,1.36);for(let e=0;e<17;e++)H(i,e%2?Ns:"#b16b39",1.36-.17*e,.43,.687,.158,.78,.036);for(let e of[-1,1])H(i,Ns,0,.885,.667*e,3.01,.156,.056);Bm(i,t?"#cc8235":ub);for(let e of[-1,1]){H(i,Us,1.29*e,.436,.733,.108,.83,.083);for(let n of[.156,.725])tt(i,ba,1.29*e,n,.789,.027)}for(let e=-1;e<=1;e++){let n=q(i,e*.918,.875,0);n.rotation.x=.24,H(n,Us,0,0,0,.895,.092,1.272);for(let s of[-1,1])H(n,Ns,s*.427,.023,0,.061,.19,1.29);if(t){let s=[["#b2bc50","#869b30","#a4b232"],["#d95527","#ee9633","#de7626"],["#733864","#943d67","#562e55"]][e+1];for(let r=0;r<39;r++){let o=r>=24,a=o?(r-24)%3:r%4,c=Math.floor(o?(r-24)/3:r/4),l=gr(s),h=(a-(o?1:1.5))*.193+(Dn()-.5)*.012,u=Dn()*It,d=(c-(o?2:2.5))*.19+(Dn()-.5)*.012,f=q(n,h,o?.272:.136,d,u);if(f.rotation.z=.18*D(u*4),tt(f,l,0,0,0,.097,.094,.096,!0),!!o&&(pt(f,Us,[0,.078,0],[.009,.119,.003],.008,.006,5),r%3!==1)){let m=[.004,.103,0],g=[.098,.138,.012];Kt(f,"#536729",[m,[.047,.13,-.022],g,g,[.053,.106,.028],m])}}}else for(let s=0;s<4;s++){let r=Al(n,e===0?"mullet":"fish");r.position.set(0,.046,.392-.271*s),r.rotation.y=gt+.14*(Dn()-.5),r.scale.set(1.14,1,.91)}}}function fb(i,t,e,n,s,r){Fm(i,t,e,n,s,r);let o=["#a84930","#486c6a","#bd7841","#994c37"][s%4];H(i,gr(["#f5d49f","#f3dcb8","#e9be92","#efca9d"]),0,e/2,0,t,e,n),H(i,o,0,.57,0,t+.048,1.14,n+.047);for(let l of[.17,1.11,1.24,e-.1])H(i,l===.17?co:l===1.24?o:Ds,0,l,0,t+.145,l===.17?.34:.089,n+.145);for(let l of[-1,1])for(let h=0;h<Math.floor(e/.482);h++)H(i,h%2?Ds:co,l*(t/2-.154),.24+h*.482,n*.5,.39,.468,.23);let a=-Math.min(t*.195,t/2-1.36),c=q(i,a,0,n/2);H(c,z1,0,1.5,.026,1.95,2.95,.089);for(let l=-4;l<=4;l++)H(c,l%2?Su:"#91502e",l*.202,1.59,.093,.192,2.71,.055);for(let l of[-1,1]){H(c,Ds,l*.999,1.62,.147,.254,2.94,.33),H(c,Us,0,1.64+.822*l,.133,1.78,.123,.055);for(let h of[-1,1]){let u=q(c,l*.759,1.64+h*.822,.167);H(u,"#473a30",0,0,0,.314,.149,.023);for(let d of[-1,1])tt(u,"#c69b5c",d*.091,0,.012,.028)}H(c,"#64402a",l*.197,1.533,.145,.136,.231,.053),tt(c,ba,l*.197,1.552,.162,.082)}H(c,Ds,0,3.06,.142,2.429,.32,.42);for(let l=0;l<3;l++)H(c,l%2?co:Ds,0,.085+.17*l,.517-l*.166,3.19-l*.22,.17,1.141-.33*l);if(s===0){pt(c,Us,[1.18,2.84,.09],[1.18,2.84,1.15],.049),Ne(c,ba,[[1.18,2.84,1.1],[1.18,2.14,1.1],[1.18,2.14,.34],[1.18,2.84,.34]],.028);for(let l of[-1,1]){let h=.722+.38*l;for(let u of[-1,1])pt(c,ba,[1.18,2.13,h],[1.18,1.772,h+u*.138],.014);nt(c,ba,1.18,1.761,h,.105,.05,.176)}}for(let l of[-1,1]){let h=n*.22;Kt(i,co,[[t/2*l,e,-n/2],[t/2*l,e,n/2],[t/2*l,e+h,0]]);let u=Math.atan2(h,n/2),d=n*.59,f=q(i,0,e+h-d*.5*D(u),d*.5*j(u)*l);f.rotation.x=u*l,H(f,"#923f29",0,0,.014*l,t+.53,.166,d-.056);let m=Math.floor((t+.53)/.348);for(let g=0;g<=m;g++)nt(f,gr([Mu,"#db7444","#ce5833"]),-t/2-.26+g*(t+.52)/m,.08,0,.131,d,.134,7).rotation.x=gt/2;for(let g=0;g<m;g++){let x=(g+.5)*(t+.52)/m-t/2-.26;for(let p=-2;p<=2;p++)H(f,gr(["#c45835","#b64c2d","#c5623d"]),x,.094,d*.195*p,.245,.038,.193*d)}for(let g=1;g<6;g++)H(f,"#b44e30",0,.093,n*.102*(g-3),t+.61,.073,.048)}nt(i,Mu,0,e+n*.22+.132,0,.163,t+.91,.163,10).rotation.z=gt/2}function db(i){for(let[t,e,n,s]of[[.13,1.592,.26,co],[.414,1.417,.473,"#e8c38f"],[.669,1.509,.148,Ds],[.75,1.319,.029,"#409c99"],[.943,.324,.51,co],[1.34,.266,.38,Ds],[1.55,.714,.111,co],[1.612,.614,.031,"#53b8b5"],[1.716,.143,.21,Ds]])nt(i,s,0,t,0,e,n,e,22);for(let t=0;t<22;t++){let e=q(i,0,0,0,t*It/22);H(e,t%2?"#f7d69c":"#f8dfb7",0,.69,1.412,.411,.138,.241),H(e,"#306461",0,.459,1.403,.209,.209,.037).rotation.z=gt/4,tt(e,"#db9e5c",0,.458,1.432,.072,.072,.027);let n=.48+Dn()*.72;nt(e,"#ffe094",0,.769,n,.039,.009,.039,7)}}function V1(i){let t=q(i),e=q(i),n=[],s=[],r=dm(i),o=Zm(i,r.night),a=fa(i,-9.85,-1.5,-gt/2),c=Jm(a),h=[fa(i,-10.7,-7.56,-.43,1.58,!0),fa(i,-21,-10,1.48,1.31,!0),fa(i,-18,20,1.97,1.8,!0),fa(i,-35,1,.5,1.45,!0)],u=(Z,$,k,X)=>ir(i,Z,.013,$,k,X),d=new Map;function f(Z,$,k,X,ft={}){let _t=[$.position.x,$.position.z],ht={id:Z,root:$,point:_t,verbs:X,...k,...ft};return d.set(Z,ht),$.userData.targetId=Z,ht}f("boat",a,w0.boat,["board"],{landing:Jr});function m(Z,$,k={}){let X=w0[Z],ft=X.verb?Z:Z+"-"+d.size;return f(ft,$,X,X.verb?["inspect"]:[],{kind:Z,...k})}function g(Z,$,k,X,ft,_t,ht){let Ft=q(i,$,0,k,X);ft(Ft),Ht(Ft);let ot=Z==="house"?new qn().setFromObject(Ft):void 0;return m(Z,Ft,{w:_t,d:ht,yaw:X,bounds:ot}),_t&&(n.push([$,k,_t,ht]),u($,k,_t*3,(ht||_t)*3)),Ft}let{west:x,east:p,north:_,south:v}=Ve,y=U1(i);D1(i,n,{crate:A0,pot:T0,lights:r}),Bl(y.material),H(t,"#ac8863",(x+p)/2,-.816,(_+v)/2,p-x,1.582,v-_);for(let Z=_;Z<v;Z++){H(t,Ds,-5.474,-.145,Z+.5,.372,.318,.98);for(let $=0;$<3;$++)H(t,$?"#977757":"#c59969",-5.493,-.526-$*.48,Z+.494,.272,.461,.973)}for(let Z=0;Z<13;Z++)H(t,gr([Su,Ns,"#aa6d3b"]),-5.671-Z*.348,-.091,-3.6,.331,.182,2.26);for(let Z=1;Z<13;Z++)for(let $ of[-1,1]){let k=-5.671-Z*.348;nt(t,"#504138",k,.001,-3.6+$*.817,.025,.011,.025,6),H(t,"#905931",k+.09,.002,-3.6+$*.46,.011,.005,.26+Dn()*.63)}Es(t,-6.94,.022,-4.32,.217);for(let Z of[-6.25,-8.234,-9.862])for(let $ of[-4.72,-2.48])nt(t,Us,Z,-.619,$,.153,2.24),nt(t,"#b98550",Z,.506,$,.133,.015,.133,10),nt(t,Su,Z,.523,$,.065,.019,.065,8),Om(q(t,Z,.208,$,Z+$)),n.push([Z,$,.335]);m("mosaic",A1(i,2.189,1.484));for(let[Z,[$,k,X,ft,_t,ht]]of $0.entries()){let Ft=Math.abs(ht)===1,ot=g("house",$,k,ht*gt/2,bt=>fb(bt,X,ft,_t,Z,r),(Ft?_t:X)/2+.25,(Ft?X:_t)/2+.25);if(Z!==0&&Z!==8){let bt=ot.localToWorld(Lt(-Math.min(X*.195,X/2-1.36)+1.038,2.51,_t/2+.31));r.lantern(bt.x,bt.y,bt.z,ot.rotation.y)}Z%4===0&&T1(ot,X*.201,2.34,_t/2+.019,X*.415);let P=ot.localToWorld(Lt(-Math.min(X*.195,X/2-1.36),0,_t/2+.53));n.push([P.x,P.z,Ft?.82:1.84,Ft?1.84:.82])}g("fish",-3.978,1.411,1.22,Z=>O1(Z,!1),1.364,1.956),g("fruit",...J0,-2.98,Z=>O1(Z,!0),1.96,1.26);for(let[Z,$,k]of tc)g("tree",Z,$,0,X=>{b0(X,.69),cu(q(X,0,.143,0),0,0,k,Math.min(.65,.54/k))},.99);for(let[Z,$]of ec)g("cypress",Z,$,0,k=>{b0(k,.445),hu(q(k,0,.14,0),4.2+Dn()*1.9)},.714);for(let Z of[4.65,7.98])g("column",Z,-4.73,0,$=>cr($,0,0),.7);for(let Z of[4.65,7.98])r.lantern(Z,2.32,-4.464);nt(t,Us,-6.25,1.49,-4.72,.095,2.04,.089),nt(t,Ns,-6.25,2.52,-4.72,.13,.08),r.lantern(-6.25,2.02,-4.72,gt);for(let Z of[-4.39,-8.73])for(let $ of[-1,1])g("banner",Kl[0]+$*2.53,Z,0,k=>Vm(k,-$),.449);g("temple",Kl[0],-19.36,0,Gm,4,.68);for(let[Z,$,k,X]of[[-4.874,3.54,.4,!0],[-3.51,3.33,.277],[-4.76,-.772,.31],[.364,-5.54,.38,!0],[.945,-5.49,.249],[4.9,-5.31,.322],[7.61,-5.32,.399,!0],[10.88,-17.19,.31,!0],[5.78,3.13,.395,!0],[5.03,3.12,.282],[7.48,3.03,.276],[9.85,6.72,.45,!0],[.111,7.67,.43,!0],[-.58,7.75,.29],[20.182,-1.674,.45,!0],[21.01,-1.76,.28],[23.63,12.18,.464,!0],[17.77,14.02,.314],[26.92,6.2,.4,!0],[26.97,6.91,.234],[26.43,-6.63,.315,!0],[16.41,16.17,.412,!0],[8.127,14.32,.424],[4.1,13.31,.399,!0],[1.395,12.41,.314],[16.71,-18.42,.34]])g(X?"flowers":"pot",Z,$,0,ft=>{T0(ft,0,0,0,k),X&&au(ft,0,k*2.31,0,k*2.91)},k+.19);for(let[Z,$,k]of[[-4.232,-6.282,2],[-3.138,-6.383,1],[-4.675,-5.34,1],[-4.581,-1.624,1],[-3.55,4.629,2],[6.17,-5.28,1],[7.21,-10.83,2],[6.19,-10.94,1],[18.98,9.316,1],[18.94,8.29,1],[27.01,-2.8,2],[14.33,14.12,1]])g("crate",Z,$,0,X=>{for(let ft=0;ft<k;ft++)A0(X,0,ft*.876,0);k===1&&Z<0&&$<-2&&Es(q(X,0,0,0,Z+$),0,.893,0,.215)},.714,.714);for(let[Z,$]of[[-2.12,-6.335],[-2.59,-5.44],[-3.9,5.69],[18.93,12.74],[18.89,13.61],[23.14,13.28],[2.57,12.223]])g("barrel",Z,$,0,k=>lr(k,0,0),.66);let[b,S]=Kl,T=q(i,b,0,S);db(T),n.push([b,S,1.799]),u(b,S,5.15);for(let[Z,$]of[[.301,1.431],[.585,1.437],[1.152,.35],[1.478,.44],[1.604,.719]])nt(T,"#bb8043",0,Z,0,$,.044,$,24);let E=[],M=q(T,0,1.688,0,-.831),w="#347c74",A="#65aca0";Ne(M,w,[[.146,.02,-.19],[.096,.198,-.22],[0,.391,-.198],[-.06,.516,-.036],[-.07,.522,.164],[-.048,.424,.28]],.088,.161),tt(M,w,-.069,.447,.279,.153,.147,.181,!0),pt(M,A,[-.062,.408,.303],[-.059,.314,.547],.081,.037);for(let Z of[-1,1])tt(M,ba,Z*.123-.059,.454,.342,.018),Kt(M,w,[[Z*.096-.059,.491,.2],[Z*.351,.321,-.048],[Z*.101,.428,.015]]);Kt(M,w,[[-.067,.562,.164],[0,.801,-.213],[-.045,.572,-.113]]);for(let Z=0;Z<8;Z++){let $=q(T,0,0,0,It*Z/8);Ne($,"#9be8e4",Array.from({length:9},(k,X)=>[0,1.632-.873*(X/8)**2,.631+.487*X/8]),.027,.014);for(let k=0;k<3;k++){let X=Z*It/8+k*.07,ft=xn(i,new Ks(.045,0),new Re({color:"#d4ffef"}),b+D(X)*1.118,.768,S+j(X)*1.118);E.push(ft)}}Ht(T),m("fountain",T);for(let Z=0;Z<29;Z++){let $=-76+Z*5.6;tt(e,gr(["#878962","#96866e","#728068"]),-42-Dn()*8,-2,$,7+Dn()*7,4+Dn()*9,8,!0)}for(let[Z,$]of[[-28,-17],[-31,23],[-21,-48],[-25,51]]){tt(e,"#b0976f",Z,-1.6,$,7.39,3.26,6,!0);for(let k=0;k<9;k++)tt(e,gr(["#65723e","#4a5b3b","#576631"]),Z+Dn()*6-3,1.1,$+Dn()*5-2.5,.41,2+Dn()*2,.453,!0)}Ht(e),Ht(t),Bl(t.children[0].material);function I(Z,$,k,X,ft){let _t=Ls(i,{outfit:1,...ft});_t.root.position.set(Z,yi(Z,$),$),_t.root.rotation.y=k;let ht=f(X,_t.root,S0[X],["talk"],{..._t,name:X,x:Z,z:$,yaw:k});return s.push(ht),!Fl[X]&&!["Nikos","Bion","Ione","Damaris"].includes(X)&&n.push([Z,$,.414]),ht}I(-2.363,1.7,1.419,"Thaleia",{form:1,build:2,face:1,style:2,cloth:3,scarf:1,outfit:3,shoes:2}),I(4.11,-2.38,-1.94,"Doros",{build:0,face:3,style:4,beard:1,hair:1,cloth:1,outfit:4}),I(-5.013,-4.719,.9,"Nikos",{skin:2,face:2,beard:2,style:1,cloth:4,shoes:1}),I(6.3,-4.28,-.277,"Lysias",{build:2,face:2,skin:3,style:1,beard:3,scarf:2,outfit:2,shoes:1}),I(15.46,7.11,-2.479,"Ione",{form:1,style:5,skin:4,cloth:7,scarf:4,outfit:3}),I(16.427,-1.19,-1.64,"Myrto",{form:1,face:3,style:2,hair:4,cloth:5,outfit:4,shoes:2}),I(-.834,-3.6,1.55,"Bion",{beard:2,hair:2,build:0,cloth:2}),I(1.82,8.97,1.55,"Kore",{style:3,hair:1,skin:3,form:1,cloth:6,face:1,shoes:2}),I(...Ci(.04,.81),gt,"Damaris",{form:1,build:2,style:4,hair:4,skin:2,cloth:3,scarf:1,outfit:4});let N=B1(i,n,f,d,r),F=q(i,-2.4,0,3.326,.383);tt(F,"#c06427",0,.196,0,.114,.115,.262,!0);for(let Z of[-1,1])for(let $ of[-1,1])pt(F,"#e99550",[.066*Z,.174,.147*$],[.072*Z,.012,.158*$],.046,.031);Ne(F,"#b75520",[[0,.2,-.199],[0,.247,-.399],[.057,.473,-.458],[.142,.482,-.421]],.038,.027),Ht(F);let O=q(F,0,.305,.177);tt(O,"#e88b34",0,.023,.019,.118,.112,.111,!0);for(let Z of[-1,1]){nt(O,Z>0?"#c66527":"#468098",Z*.071,.126,0,.053,.119,.003,5),tt(O,"#f7c284",Z*.029,-.008,.118,.042,.037,.031,!0),tt(O,"#ffe986",Z*.049,.039,.111,.022,.024,.012,!0),tt(O,E0,Z*.049,.039,.121,.009,.023,.005,!0);for(let $ of[-1,1])pt(O,"#ebddae",[Z*.034,-.015,.143],[Z*.152,$*.021,.175],.002)}tt(O,"#723b33",0,.007,.15,.017,.012,.009),Ht(O);let U=q(O);tt(U,"#94b2b0",.019,-.052,.133,.184,.049,.048,!0),tt(U,E0,-.107,-.039,.167,.009);for(let Z of[-1,1])tt(U,"#50808c",.197,-.052+.025*Z,.132,.048,.027,.013).rotation.z=Z*.65;Ht(U),s.push(f("cat",F,S0.cat,["talk","pet"],{height:.51,reach:.79,yaw:.383})),n.push([-2.4,3.326,.36]);let Q=F1(i,f,d,n,r),B=L1(i,n,f,{pot:T0,crate:A0,lights:r}),rt=v1(i,r.night),at=C1(i,B.shade,r.night);at.ground.push(y);let vt={Phaon:{form:0,build:0,skin:2,hair:1,scarf:2,cloth:1,outfit:1},Cleo:{form:1,build:1,skin:3,style:5,hair:1,cloth:2,outfit:3},Simo:{build:2,skin:2,beard:3,style:1,scarf:0,cloth:0,outfit:2},Lydos:{build:2,skin:1,hair:4,beard:2,style:3,cloth:5,outfit:4},Thessa:{form:1,build:0,skin:1,hair:2,style:4,cloth:4,outfit:3},Melas:{build:1,skin:3,beard:2,style:2,cloth:3,scarf:1,outfit:2},Tima:{form:1,build:1,skin:1,hair:3,style:5,cloth:6,outfit:1}};for(let[Z,$]of Object.entries(vt)){let[k,X,,ft]=Fl[Z].stops[0];I(k,X,ft,Z,$)}let St=vm(n);for(let Z of s)Fl[Z.id]&&(Z.step=M1(St,Fl[Z.id]));let Ut=d.get("cat");return Ut.z=3.326,Ut.animate=Z=>{let $=Q.fed;U.visible=!$,O.rotation.x=$?.46+.14*D(Z*5):.07*j(Z*2)},{sites:Q,lights:r,ground:at.ground,landmarks:B.landmarks,boat:a,talk:s,targets:d,ritual:N,nav:St,animate(Z,$,k,X,ft,_t){at.update(Z,_t),B.update(Z),rt(Z,_t),c(Z,$,X);for(let ht of[a,...h])jm(ht,Z);o(Z,a,k,_t);for(let[ht,Ft]of E.entries())Ft.position.y=.743+.134*Math.abs(D(Z*4.48+ht));for(let ht of s){if(ht.directed)continue;let Ft=ht.root.position,ot=ht.id===ft,P=Math.hypot(_t.x-Ft.x,_t.z-Ft.z),bt=ht===Ut&&Q.fed?1.376:ht.yaw,G=0;ht.step&&([G,bt]=ht.step(ht,$,_t,ot),Ft.set(ht.point[0],yi(...ht.point),ht.point[1])),ot&&P<2.7&&(bt=Math.atan2(_t.x-Ft.x,_t.z-Ft.z));let W=Zn(ht.root.rotation.y,bt);if(ht.step){let et=Math.max(-4.12,Math.min(4.12,W*7));ht.root.rotation.y+=Math.sign(W)*Math.min(Math.abs(W),Math.abs(et)*$);let Mt=Zn(bt,Math.atan2(_t.x-Ft.x,_t.z-Ft.z)),ut=!ot&&P<3.2&&Math.abs(Mt)<1.32?.56*Mt:0,yt=ht.motion;yt.look=(yt.look||0)+(Math.max(-.72,Math.min(.72,W*.72+ut))-(yt.look||0))*(1-Math.exp(-9*$)),yt.turn=(yt.turn||0)+(et/4.12-(yt.turn||0))*(1-Math.exp(-7*$)),yt.manner=D(ht.x*4.76+ht.z*.59)}else ht.root.rotation.y+=W*(1-Math.exp(-10*$));P>40&&!ot||(ht.animate?.(Z+ht.z,$,G,!1,ht.greet>Z),ht.id==="Nikos"&&ht.point[1]<-14&&!ot&&(ht.reachForward(.85),ht.sockets.head.rotation.x=.21+.044*D(Z*2)))}}}}var Qt=i=>document.getElementById(i),C0=Qt("game"),ho;try{ho=new ra({canvas:C0,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(i){throw Qt("loader").textContent="This harbor needs WebGL 2. Please enable hardware acceleration or try another browser.",i}ho.shadowMap.enabled=!0;ho.shadowMap.type=Qc;var Vn=new ys,uo=new an(36,1,.24,69);Vn.background=new zt("#cce5eb");Vn.fog=new nl("#d6e3db",16,64);var wu=new vs("#e0ebff","#e6c0b5",1.425);Vn.add(wu);var Wi=new ki("#ffe5ba",2.827),N0=Lt(-10,16,6).normalize(),X1=Lt(0,1,0).cross(N0).normalize(),pb=N0.clone().cross(X1);function mb(i){let t=34/R0,e=Wi.target.position.copy(i);for(let n of[X1,pb]){let s=e.dot(n);e.addScaledVector(n,Math.round(s/t)*t-s)}Wi.position.copy(e).addScaledVector(N0,31)}Vn.add(Wi.target);Wi.castShadow=!0;Object.assign(Wi.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.1,far:69});var R0=innerWidth<720?1024:2048;Wi.shadow.mapSize.set(R0,R0);Wi.shadow.normalBias=.023;Wi.shadow.bias=-24e-5;Vn.add(Wi);var ql=_1(),Qn=V1(Vn),{boat:Fs,nav:gb}=Qn,Tu=Qt("night");function xb(i){Qn.lights.setNight(i),Tu.setAttribute("aria-pressed",String(i)),Tu.title=i?"Switch to day":"Switch to night"}Tu.onclick=()=>xb(Tu.getAttribute("aria-pressed")!=="true");var yb=new zt("#ffe6c2"),_b=new zt("#9bbcff"),vb=new zt("#e0ebff"),bb=new zt("#849ddd"),Mb=new zt("#e6c0b5"),Sb=new zt("#70648f"),wb=new zt("#d6e3db"),Tb=new zt("#202f50");function Ab(){let i=Qn.lights.night.value;wu.color.copy(vb).lerp(bb,i),wu.groundColor.copy(Mb).lerp(Sb,i),wu.intensity=1.404-.791*i,Wi.color.copy(yb).lerp(_b,i),Wi.intensity=2.78-2.094*i,Vn.fog.color.copy(wb).lerp(Tb,i),Vn.background.copy(Vn.fog.color),Vn.fog.far=64-16*i}var br=md({getItem:i=>localStorage.getItem(i),setItem:(i,t)=>localStorage.setItem(i,t)}),Sa={...rr};try{let i=br.look;for(let[t,e]of Object.entries({...li,...sr}))Number.isInteger(i?.[t])&&e[i[t]]&&(Sa[t]=i[t])}catch{}var Fe=q(Vn,0,0,.29),Mr=Ls(Fe,Sa);Fe.rotation.y=-.05;var En=0,ks=[],Xl=!1,We=!1,Os=!1,Ti=!1,xr=0,I0=null,yr=Fe.rotation.y,k0=.095,P0=0,wa=!1,Ma=!1,L0=0,Zl=1,Hn=Sm(gb,Qn.targets),_r=s1(uo,Qn),q1=Km(Qt("map"),Qn),Eb=$m(Qn,Fe,uo),Bs=q(Vn),Y1=new Re({color:"#fff2a0",side:Te}),Cb=new Re({color:"#9b5124",side:Te});function D0(i,t,e,n,s,r){let o=new me(new _s(i,t,32,1,e,n),s);o.rotation.x=-gt/2,o.position.y=r,Bs.add(o)}D0(.07,.107,0,gt*2,Y1,.003);for(let i=0;i<4;i++){let t=i*gt/2;D0(.255,.34,t+.09,gt/2-.18,Cb,0),D0(.276,.321,t+.11,gt/2-.22,Y1,.004)}Bs.visible=!1;var Z1=0;function j1(i){Bs.visible=!!i,Z1=En,i&&Bs.position.set(i[0],We?Kr+.133:yi(...i)+.036,i[1])}function J1(){ho.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(32e5/(innerWidth*innerHeight)))),ho.setSize(innerWidth,innerHeight,!1),uo.aspect=innerWidth/innerHeight,uo.updateProjectionMatrix()}J1();addEventListener("resize",J1);function Cu(){if(Ti){Zl=1,k0=-.435;return}_r.reset()}Qt("north").onclick=Cu;Qt("pace").onclick=()=>{Xl=!Xl,Hn.send({type:"pace",running:Xl}),Qt("pace").setAttribute("aria-pressed",Xl),Qt("pace").title=Xl?"Walk":"Run",Qt("pace").setAttribute("aria-label",Qt("pace").title)};var $1=K0(Qt("chat"),br.recent,()=>pi.leave()),{say:mi}=$1;function K1(i,t=null){ks=i,I0=t,j1(ks.at(-1))}var fo=[-9.85,-1.5],Kn;function Q1(i){let t=Fe.getWorldPosition(Lt());Vn.attach(Fe),Kn={toSea:i,start:t,elapsed:0},yr=i?-.31:gt-.31,Qt("sail").disabled=Qt("edit").disabled=!0,fn.refresh()}function Rb(i){let{toSea:t,start:e}=Kn;Kn.elapsed+=i;let n=jt(Kn.elapsed/.53,0,1),s=t?Fs.localToWorld(Lt(0,.235,0)):Lt(Jr[0],0,Jr[1]);Fe.position.copy(e).lerp(s,n),Fe.position.y+=D(n*gt)*.43,Fe.rotation.y+=Zn(Fe.rotation.y,yr)*(1-Math.exp(-16*i)),Mr.animate(En,i,i*1.16),n>=1&&(Kn=null,Qt("sail").disabled=Qt("edit").disabled=!1,Ib(t))}function Ib(i){We=i,Os=!1,xr=0,Qt("sail").title=We?"Return to dock":"Board skiff",Qt("pace").hidden=Qt("edit").hidden=We,fn.refresh(),Qt("sail").setAttribute("aria-label",Qt("sail").title),We?(Fs.add(Fe),Fe.position.set(0,.235,0),Fe.rotation.set(0,0,0),yr=-gt/2,Cu()):(Vn.add(Fe),Fe.position.set(Jr[0],0,Jr[1]),yr=gt/2,Fe.rotation.set(0,yr,0),Fs.rotation.y=-gt/2,Fs.position.x=fo[0],Fs.position.z=fo[1],Hn.send({type:"stop"}),mi("Back on the pier."))}function Pb(){Os||Kn||(We?(Os=!0,K1([[fo[0],-.03],fo],()=>Q1(!1)),mi("Heading back to the pier\u2026")):jl({type:"act",id:"boat",verb:"board"}))}Qt("sail").onclick=()=>vr({verb:"board"});var ts=Qt("menu"),es=Qt("tag"),tg=Qt("conversation");function mo(){ts.hidden=es.hidden=!0}document.addEventListener("pointerdown",i=>{ts.contains(i.target)||mo()});var pi=i1({account:br,world:Qn,view:_r,anchor:Fe,camera:uo,choose:vr,say:mi,player:()=>Mr,clock:()=>En,release(){Hn.send({type:"release"}),fn.refresh(),$1.bottom()},closeJournal:()=>fn.collapse(),clear(){fn.close(),mo()}}),F0=pi.leave,fn=km({account:br,world:Qn,player:()=>Mr,travel:Hn,choose:vr,say:mi,away:()=>!!(We||Kn||Os),journal:pi.showJournal,menu:ng,tip(i,t,e){if(!i||!ts.hidden){es.hidden=!0;return}U0=null,es.textContent=i,es.hidden=!1,B0(es,t+12,e>64?e-es.offsetHeight-10:e+18)},clear:mo});function jl(i){Hn.send(i)||(Hn.send({type:"stop"}),mi("There\u2019s no clear way to get close enough.")),j1(Hn.view.route?.steps.at(-1)?.b)}function Lb(i){let t=Qn.targets.get(i.id);switch(i.verb){case"board":Q1(!0);break;case"trade":case"fish":case"cook":case"pickup":fn.arrive(i),Hn.send({type:"release"});break;case"feed":pi.bowl();break;case"talk":pi.speak(t);break;case"pet":t.pets=(t.pets??0)+1,mi(t.pets%2?"He leans into your hand. The purring starts before he\u2019s decided whether to let you hear it.":"You stop. A paw draws your hand back.","Harbor cat"),Hn.send({type:"release"});break;case"inspect":if(t.id==="arch"&&pi.atArch()||t.id==="counter"&&pi.atCounter())break;t.line=((t.line??-1)+1)%t.lines.length,mi(t.lines[t.line],t.name),Hn.send({type:"release"});break;case"miss":mi("They\u2019ve moved on. Try again.")}}function Db(i){if(Os)return;u0(...i)||mi("Stay inside the bay. Select Return to dock to go ashore.");let t=[jt(i[0],-30,-8.17),jt(i[1],-.03,17)];K1(Fs.position.z<-.04?[[fo[0],-.03],t]:[t])}function vr(i){if(mo(),Ti&&i?.verb==="build"){An.build=i.id,Yl=po[i.id].motion;for(let s of Au)s();return}if(!i||Ti||Kn||Os||pi.locked)return;let{verb:t,id:e,point:n}=i;if(!(We&&!["sail","board","examine"].includes(t)))switch(t!=="examine"&&fn.stop(),fn.close(),F0(),t){case"walk":jl({type:"walk",point:n});break;case"examine":{let s=Qn.targets.get(e);mi(s.examine,s.name);break}case"board":Pb();break;case"sail":Db(n);break;case"stopWork":break;case"edit":H0();break;default:jl({type:"act",id:e,verb:t})}}function eg(i,t){if(i.textContent=t.label,t.name){let e=document.createElement("b");e.textContent=t.name,i.append(" ",e)}}function B0(i,t,e){i.style.left=jt(t,5,innerWidth-i.offsetWidth-5)+"px",i.style.top=jt(e,5,innerHeight-i.offsetHeight-5)+"px"}function ng(i,t,e,n){if(!i.length)return;es.hidden=!0;let s=document.createElement("small");s.textContent=n||"Choose action",ts.classList.toggle("itemActions",!!n),ts.replaceChildren(s);for(let r of[...i,{label:"Cancel"}]){let o=document.createElement("button");eg(o,r),o.onclick=()=>{mo(),r.run?r.run():r.verb&&vr(r)},ts.append(o)}ts.hidden=!1,B0(ts,t-24,e-17)}var U0,Ub=Rm(C0,{pick:(i,t,e)=>{if(Ti&&wa){let s=ql.pickBuild(i);return s===void 0?[]:[{id:s,label:"Select",name:li.build[s],verb:"build"}]}if(Ti||Kn||Os||pi.locked)return[];let n=Eb(i,t,e,We);return fn.working&&n[0]?.verb==="edit"&&n.unshift({verb:"stopWork",label:fn.working}),n},hover(i,t,e){let n=i?.[0],s=n&&ts.hidden&&n.verb!=="walk"&&n.verb!=="sail";if(es.hidden=!s,C0.style.cursor=s?"pointer":"",s){let r=n.label+n.name;U0!==r&&(eg(es,n),U0=r),B0(es,t+16,e-45)}},dismiss:mo,choose:vr,options:ng,drag(i,t){Ti?k0+=i*.013:_r.drag(i,t)},zoom(i){Ti?(wa&&i<1&&V0(!1),Zl=jt(Zl*i,.321,1.18)):_r.zoomBy(i)}});Qt("map").onclick=i=>{let t=q1.pick(i);if(!t){Cu();return}if(We&&!u0(...t)&&!Os){mi("Choose a spot in the bay, or return to dock.");return}if(!We){for(let[e,n]of Object.entries(Je))if(Math.hypot(t[0]-n.point[0],t[1]-n.point[1])<.87){vr({verb:"fish",id:e});return}}if(!We&&t[0]<-5.6&&Math.abs(t[1]+3.6)>1.15){Math.hypot(t[0]-fo[0],t[1]-fo[1])<1.65?vr({verb:"board"}):mi("The skiff is tied up beside the pier.");return}vr({verb:We?"sail":"walk",point:t})};function O0(i){Qt("editor").classList.toggle("colors",i),Qt("colors").setAttribute("aria-pressed",i),Qt("body").setAttribute("aria-pressed",!i),Qt("fields").scrollTop=0}Qt("colors").onclick=()=>O0(!0);Qt("body").onclick=()=>O0(!1);var An,po=[],Yl,Nb={form:"Frame",build:"Build",face:"Face",style:"Haircut",beard:"Beard",outfit:"Outfit",shoes:"Footwear",skin:"Skin",hair:"Hair",scarf:"Trim",cloth:"Tunic"},kb={skin:["Sand","Honey","Copper","Sienna","Umber","Espresso"],hair:["Black","Chestnut","Auburn","Gold","Silver","White"],scarf:["Madder","Ochre","Teal","Indigo","Plum","Charcoal","Olive","Ivory"],cloth:["Linen","Saffron","Sea","Iris","Rust","Moss","Rose","Bark"]},Au=[];for(let[i,t]of Object.entries(Nb)){let o=function(a,c,l){let h=document.createElement("button");return h.textContent=a,h.setAttribute("aria-label",c),h.title=c,h.onclick=()=>{l(),z0()},s.append(h),h},e=li[i]||sr[i],n=document.createElement("div"),s=document.createElement("div");n.className=li[i]?"select":"palette",s.className="row";let r=document.createElement("span");if(r.textContent=t,n.append(r,s),Qt("fields").append(n),li[i]){let a=document.createElement("span");o("\u2039","Previous "+t,()=>An[i]=(An[i]+e.length-1)%e.length),s.append(a),o("\u203A","Next "+t,()=>An[i]=(An[i]+1)%e.length),Au.push(()=>a.textContent=e[An[i]])}else e.forEach((a,c)=>{let l=o("",t+" \xB7 "+kb[i][c],()=>An[i]=c);l.style.setProperty("--swatch",a),Au.push(()=>l.setAttribute("aria-pressed",An[i]===c))})}function z0(){for(let i of po)Kh(i.root);po=wa?li.build.map((i,t)=>{let e=t===An.build?Yl:{...Yl},n=Ls(ql.scene,{...An,build:t},{motion:e});return n.root.position.x=(t-1)*ql.spacing,n}):[Ls(ql.scene,An,{motion:Yl})];for(let i of Au)i()}var ig=document.querySelectorAll("#preview [data-motion]");function sg(i){Ma=i,Qt("freeze").textContent=Ma?"Resume":"Pause",Qt("freeze").title=Ma?"Resume animation":"Pause the pose",Qt("freeze").setAttribute("aria-pressed",Ma)}function rg(i){P0=i,sg(!1),ig.forEach((t,e)=>t.setAttribute("aria-pressed",e===i))}function V0(i){wa=i,Zl=1,Qt("compare").setAttribute("aria-pressed",i),Qt("preview").firstElementChild.textContent=i?"Select a build \xB7 Drag to rotate":"Drag to rotate \xB7 Zoom to inspect",z0()}ig.forEach((i,t)=>i.onclick=()=>rg(t));Qt("compare").onclick=()=>V0(!wa);Qt("freeze").onclick=()=>sg(!Ma);function H0(i=!1){We||Ti||Kn||(fn.stop(),fn.close(),An=i?{...rr}:{...Sa},L0=0,Yl={},F0(),jl({type:"stop"}),xr=0,Ti=!0,Fe.visible=!1,Qt("tag").hidden=!0,Qt("preview").hidden=Qt("editor").hidden=!1,document.body.classList.add("edit"),Cu(),O0(!1),rg(0),V0(i||location.hash==="#builds"))}Qt("edit").onclick=()=>H0();function G0(i){for(let t of po)Kh(t.root);po=[],i&&(Sa=An,Kh(Mr.root),Mr=Ls(Fe,Sa),br.look=Sa,br.save()||mi("Appearance changed for this visit only.")),(location.hash==="#builds"||location.hash==="#study")&&history.replaceState(null,"",location.pathname+location.search),Fe.visible=!0,Ti=!1,fn.refresh(),Qt("preview").hidden=Qt("editor").hidden=!0,document.body.classList.remove("edit")}Qt("cancel").onclick=()=>G0(!1);Qt("done").onclick=()=>G0(!0);Qt("dice").onclick=()=>{for(let[i,t]of Object.entries({...li,...sr}))An[i]=Math.floor(Math.random()*t.length);An.form&&(An.beard=0),z0()};addEventListener("keydown",i=>{if(i.key==="Escape"&&!Qt("tablet").open)if(Ti)G0(!1);else if(!ts.hidden)mo();else if(pi.locked||!tg.hidden)F0();else{if(fn.close()||fn.stop()||fn.collapse())return;!We&&!Kn&&(fn.stop(),jl({type:"stop"}))}});function Fb(i,t){if(Kn){Rb(i);return}if(!We){let o=Hn.view.metres,a=Hn.advance(t),c=Hn.view;Fe.position.set(c.point[0],yi(...c.point),c.point[1]),Fe.rotation.y+=Zn(Fe.rotation.y,c.heading)*(1-Math.exp(-17*i)),Mr.animate(En,i,c.metres-o,c.running),c.route||(Bs.visible=!1);for(let l of a)Lb(l);return}let e=Fs,n=Fs.position;xr+=(ks.length?4.82-xr:-xr)*(1-Math.exp(-4*i));let r=xr*i;for(;ks.length&&r>0;){let[o,a]=ks[0],c=o-n.x,l=a-n.z,h=Math.hypot(c,l);h>.001&&(yr=Math.atan2(c,l));let u=Math.min(r,h);if(h>0&&(n.x+=c/h*u,n.z+=l/h*u),r-=u,u>=h)ks.shift();else break}if(We&&n.z<-.026&&(yr=-gt/2),e.rotation.y+=Zn(e.rotation.y,yr)*(1-Math.exp(-5*i)),!ks.length){Bs.visible=!1,xr=0;let o=I0;I0=null,o?.()}Mr.animate(En,i,0)}var H1=-1,G1,W1;function Bb(i){let t=Hn.view,e=We?ks:t.route?.steps.filter(r=>r.from+r.d>t.metres-t.route.base).map(r=>r.b)??[];if((t.route||ks.length||En-H1>.09||G1!==_r.yaw||W1!==Fe.rotation.y)&&(H1=En,G1=_r.yaw,W1=Fe.rotation.y,q1.draw(i,_r.yaw,We?Fs.rotation.y:Fe.rotation.y,e,We,br.life.tick)),Bs.visible){let r=1+.45*Math.exp(-10*(En-Z1))+.045*D(En*6);Bs.scale.setScalar(r),Bs.rotation.y=En*.56}let n=Qn.targets.get(t.focus),s=Qt("marker");if(s.hidden=!0,n?.height&&!We&&tg.hidden&&!pi.locked){let r=n.root.position.clone();r.y+=n.height+.18,r.project(uo),r.z<1&&(s.hidden=!1,s.style.left=(r.x+1)*50+"%",s.style.top="calc("+(1-r.y)*50+"% + "+2*D(En*4)+"px)")}}var Eu=performance.now();document.addEventListener("visibilitychange",()=>{Eu=performance.now()});function og(i){let t=Math.max(0,Math.min(i-Eu,500)),e=t*.001;if(Eu=i,En+=e,Ti){let n=Ma?0:e;L0+=n;for(let s of po)s.root.rotation.y=k0,s.animate(L0,n,[0,nu,iu][P0]*n,P0===2);ql.render(ho,Math.max(...po.map(s=>s.height)),Zl,e,wa?An.build:void 0)}else{Fb(e,t);let n=Fe.getWorldPosition(Lt());mb(n),Qn.animate(En,e,We?xr/4.82:0,We&&!Kn,Hn.view.focus,n),fn.update(En);let s=pi.update(En,e,We||Kn||Os);Qn.lights.update(En,e,n,Mr,!fn.fishing&&br.life.equipment.offhand?.id==="torch"),Ab(),_r.update(e,n,We,s),pi.project(),Bb(n),Ub(En),ho.render(Vn,uo)}requestAnimationFrame(og)}(location.hash==="#builds"||location.hash==="#study")&&H0(location.hash==="#study");og(Eu);Qt("loader").hidden=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
