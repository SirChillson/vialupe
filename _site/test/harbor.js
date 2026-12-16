(()=>{function mu(i,e,t){let n=i.querySelector("#history"),s=i.querySelector("#fold"),r=Array.from(i.querySelectorAll("#channels button:not(#fold)")),o="All",a,c=!1,l=()=>{c=!n.clientHeight,c||(n.scrollTop=n.scrollHeight)};new ResizeObserver(()=>{c&&l()}).observe(n);function h(p){i.classList.toggle("folded",p),s.setAttribute("aria-expanded",!p),s.title=p?"Show chat":"Minimize chat",s.setAttribute("aria-label",s.title),p||l()}function d(p){o=p;for(let g of r)g.setAttribute("aria-pressed",g.textContent===o);for(let g of n.children)g.hidden=o!=="All"&&g.dataset.channel!==o;h(!1)}for(let p of r)p.onclick=()=>{t(),d(p.textContent)};s.onclick=()=>{t(),h(!i.classList.contains("folded"))};function f(p,g,x="Game",m){let u=n.scrollHeight-n.scrollTop-n.clientHeight<8;if(m&&a?.key===m.key&&a.channel===x)a.total+=m.quantity,a.row.textContent=m.summary(a.total);else{let _=document.createElement("div");if(_.dataset.channel=x,_.hidden=o!=="All"&&o!==x,g){let v=document.createElement("b");v.textContent=g+" \xB7 ",_.append(v)}_.append(p),n.append(_),n.children.length>100&&n.firstElementChild.remove(),a=m?{key:m.key,channel:x,row:_,total:m.quantity}:null}u&&l()}for(let p of e)f(p,null,"Local");return d("All"),f("Welcome to Portus Debitum."),{say:f,bottom:l}}var Pt={coin:{name:"Obols",stack:!0,about:"Good at any counter in Portus Debitum."},line:{name:"Flax handline",about:"Enough for sardines. The fish stall keeps spare lines for newcomers."},rod:{name:"Reed rod",about:"Catches mullet. Replaces the handline automatically and saves one tick per cast."},net:{name:"Weighted net",about:"Unfurls at the cove for octopus. The fastest way to catch sardines."},bait:{name:"Sandworms",stack:!0,about:"One worm per cast at the outer pilings."},thyme:{name:"Wild thyme",stack:!0,about:"A pinch goes a long way on hot coals."},fish:{name:"Sardine",about:"Silver as a new coin. The wine bar pays four obols for it hot off the grill."},mullet:{name:"Red mullet",plural:"red mullet",about:"Two gold stripes along its flanks. Best with fresh thyme."},octopus:{name:"Octopus",plural:"octopuses",about:"You check the lid twice."},pearl:{name:"Rose pearl",about:"Found in the mouth of a fish under a feeding gull. Thaleia knows a buyer."},grilled:{name:"Grilled sardine",food:4,about:"Salty fingers for the rest of the day."},roast:{name:"Thyme mullet",plural:"thyme mullet",food:8,about:"A good reason to get up before sunrise."},skewer:{name:"Octopus skewer",food:14,about:"Crisp at the edges, tender in the middle."}},Ot={shallows:{name:"Inner pier",catch:"fish",level:1,gear:["line","rod","net"],ticks:7,xp:12,point:[-7.1,-1.69],landing:[-7.1,-2.87]},pilings:{name:"Outer pilings",catch:"mullet",level:2,gear:["rod"],cost:{bait:1},ticks:8,xp:24,point:[-7.92,-5.43],landing:[-7.92,-4.31]},cove:{name:"Potter\u2019s cove",catch:"octopus",level:4,gear:["net"],ticks:9,xp:40,point:[-6.69,5.51],landing:[-5.14,5.62]}},Cs={grilled:{level:1,cost:{fish:1},ticks:4,xp:12},roast:{level:2,cost:{mullet:1,thyme:1},ticks:5,xp:24},skewer:{level:4,cost:{octopus:1,thyme:1},ticks:6,xp:42}},gr={fish:{name:"Thaleia\u2019s stall",stock:{line:0,bait:1,rod:14,net:62,fish:5},buys:{fish:2,mullet:6,octopus:11,pearl:34},line:"I\u2019ll buy anything from the sea. Except sandals. I\u2019ve got my own."},fruit:{name:"Ione\u2019s stall",stock:{thyme:2,grilled:7},buys:{fish:1,mullet:4,grilled:3,roast:8},line:"Rub a sprig between your fingers. There. Now imagine that on a mullet."},counter:{name:"The wine bar",stock:{grilled:6,roast:14,skewer:24},buys:{grilled:4,roast:10,skewer:17,pearl:24},line:"The first table\u2019s still waiting on its supper. What have you got?"}},mc=["Fishing","Cooking"],_u=i=>32*(i-1)*(i-1),io=i=>1+Math.floor(Math.sqrt(i/32)),Wn=(i,e)=>i.bag.reduce((t,n)=>t+(n?.id===e?n.qty:0),0),Hp=i=>i.bag.filter(Boolean).length,oa=i=>Number.isSafeInteger(i)&&i>0&&i<=1e8;function Gp(){let i=Array(28).fill(null);return i[0]={id:"line",qty:1},{bag:i,xp:{Fishing:0,Cooking:0},fed:0,pending:0,paid:!1,casts:0,tick:0,ground:[],breakfast:"new",credit:!1}}var Wp=["new","errand","story","bowl","watch","refund","jar","hired","regulars"];function yu(i){let e=Gp();if(!i||!Array.isArray(i.bag)||i.bag.length!==28)return e;let t=n=>Object.hasOwn(Pt,n?.id)&&oa(n.qty)&&(Pt[n.id].stack||n.qty===1);e.bag=i.bag.map(n=>t(n)?{id:n.id,qty:n.qty}:null);for(let n of["fed","pending","casts","tick"])oa(i[n])&&(e[n]=i[n]);for(let n of["credit","paid"])e[n]=i[n]===!0;for(let n of mc)oa(i.xp?.[n])&&(e.xp[n]=i.xp[n]);return Wp.includes(i.breakfast)&&(e.breakfast=i.breakfast),Array.isArray(i.ground)&&(e.ground=i.ground.filter(n=>t(n)&&Array.isArray(n.point)&&n.point.length===2&&n.point.every(Number.isFinite)).slice(0,28)),e}function $i(i,e={},t={}){let n=i.bag.map(s=>s&&{...s});for(let[s,r]of Object.entries(e)){let o=r;for(let a=0;a<n.length&&o;a++){if(n[a]?.id!==s)continue;let c=Math.min(o,n[a].qty);o-=c,(n[a].qty-=c)||(n[a]=null)}if(o)return"You need "+r+" "+Pt[s].name.toLowerCase()+"."}for(let[s,r]of Object.entries(t)){let o=r;if(!o)continue;let a=Pt[s].stack,c=a&&n.find(l=>l?.id===s);if(c){c.qty+=o;continue}for(;o>0;){let l=n.indexOf(null);if(l<0)return"Bag full. Sell or drop something to make room.";let h=a?o:1;n[l]={id:s,qty:h},o-=h}}i.bag=n}function Ki(i,e=0){e&&!i.paid&&(i.pending+=e,i.paid=!0),i.pending&&!$i(i,{},{coin:i.pending})&&(i.pending=0)}function gc(i,e,t,n){let s=gr[e],r=(n?s?.buys:s?.stock)?.[t];return Number.isFinite(r)?n&&e==="fish"&&t==="fish"&&i.credit?r+1:r:null}var gu=Object.keys(Ot),so=i=>gu[Math.floor(i/50)%gu.length];function ro(i,e){return Ot[e].gear.filter(t=>Wn(i,t)).at(-1)}function Rs(i,e,t){let n=Object.hasOwn(Ot,e)?Ot[e]:null,s=n||(Object.hasOwn(Cs,t)?Cs[t]:null),r=n?"Fishing":"Cooking";if(!s)return"Unknown task.";if(io(i.xp[r])<s.level)return"Requires "+r+" level "+s.level+".";if(n&&!ro(i,e))return"Get a "+Pt[n.gear[0]].name.toLowerCase()+" at the fish stall.";for(let[o,a]of Object.entries(s.cost??{}))if(Wn(i,o)<a)return"Missing "+Pt[o].name.toLowerCase()+".";if(n&&Hp(i)===28)return"Bag full. Sell your catch at the fish stall."}function vu(i,e,t){if(!Ot[e])return Cs[t].ticks;let n=ro(i,e);return Ot[e].ticks-(n==="net"?2:n==="rod"?1:0)}function xu(i,e,t){let n=io(i.xp[e]);i.xp[e]+=t;let s=io(i.xp[e]);return{skill:e,xp:t,level:s,up:n<s}}function xr(i,e){let{type:t,id:n,shop:s,index:r}=e,o=Number.isInteger(r)?i.bag[r]:null;switch(t){case"buy":case"sell":{let a=t==="sell",c=e.qty??1,l=gc(i,s,n,a);if(l===null||!oa(c)||c>1e4)return{error:"That trade isn\u2019t available."};if(!a&&["rod","net","line"].includes(n)&&(c>1||Wn(i,n)))return{error:"You already have that tool."};let h={[n]:c},d={coin:l*c},f=$i(i,a?h:d,a?d:h);return f?{error:f}:(Ki(i),{text:(a?"Sold ":"Bought ")+c+" \xD7 "+Pt[n].name+" \xB7 "+(a?"+":"\u2212")+c*l+" obols"})}case"move":return!o||!Number.isInteger(e.to)||e.to<0||e.to>=28?{error:"Choose another slot."}:([i.bag[r],i.bag[e.to]]=[i.bag[e.to],o],{});case"drop":return!o||!Array.isArray(e.point)||e.point.length!==2||!e.point.every(Number.isFinite)||i.ground.length>=28?{error:"Pick something up first."}:(i.ground.push({...o,point:e.point.slice()}),i.bag[r]=null,Ki(i),{text:"Dropped "+Pt[o.id].name+"."});case"pickup":{let a=i.ground[r];if(!a||!Number.isInteger(r))return{error:"That\u2019s no longer there."};let c=$i(i,{},{[a.id]:a.qty});return c?{error:c}:(i.ground.splice(r,1),{text:"Picked up "+Pt[a.id].name+"."})}case"eat":{let a=Pt[o?.id]?.food;return a?(i.bag[r]=null,i.fed+=a,Ki(i),{text:"+25% Fishing XP for the next "+i.fed+" catches."}):{error:"That isn\u2019t a meal."}}case"catch":{let a=Ot[n];if(!Object.hasOwn(Ot,n))return{error:"Choose a fishing spot."};let c=Rs(i,n);if(c)return{error:c};let l=so(i.tick)===n,h=l&&(i.casts+1)%7===0,d=$i(i,a.cost,{[a.catch]:1});if(d)return{error:d};i.casts++;let f=l&&!$i(i,{},{[h?"pearl":a.catch]:1}),p=a.xp+(l?a.xp/2:0)+(i.fed?a.xp/4:0);return i.fed&&i.fed--,{caught:a.catch,quantity:f&&!h?2:1,pearl:!!(f&&h),...xu(i,"Fishing",p)}}case"cook":{let a=Cs[n];if(!Object.hasOwn(Cs,n))return{error:"Choose a recipe."};let c=Rs(i,null,n)||$i(i,a.cost,{[n]:1});return c?{error:c}:{cooked:n,...xu(i,"Cooking",a.xp)}}case"breakfast":{let c={new:{take:"errand"},errand:{hear:"story",pool:"bowl",return:"refund"},story:{pool:"bowl",return:"refund",hire:"watch"},bowl:{feed:"jar"},watch:{feed:"hired"},refund:{return:"regulars"}}[i.breakfast]?.[e.choice];if(typeof c!="string")return{error:"That errand has changed."};if(e.choice==="feed"&&!e.stall){let l=$i(i,{fish:1});if(l)return{error:l}}if(i.breakfast=c,["jar","hired","regulars"].includes(c)){i.credit=!0;let l=!!$i(i,{},{grilled:1});return l&&(i.pending+=4),Ki(i),{text:"Thaleia now pays 3 obols per sardine. "+(l?"4 obols held for a free slot.":"She wrapped up a grilled sardine for you.")}}return{}}default:return{error:"Unknown action."}}}var Mu="The First Thing You Hear",_r=[3,7,14,12],_c=[5,8,10,1];function Su(i=0){return{stage:"offer",layout:i,bells:_c[i],pulls:0}}function wu(i){return Su((i.layout+1)%_c.length)}var Yt={sale:{bion:"There\u2019s a chair free by the stove. The one by the door\u2019s taken.",nikos:"I made nine crossings yesterday. On the tenth I sat in the boat for an hour and let the man on the other side wave.",fee:5,role:"Wine seller",text:"Petrel sold. Bion has his bar. Nikos works the skiff."},grain:{fee:0,bion:"If you want work, put your name down. If you want to know how my hand is, ask me on the way home.",nikos:"He hired six men this morning. Sent two home for being drunk and another one for calling him sir.",role:"Hiring clerk",text:"Nikos found Bion lighter work. Petrel stayed in the family."},hands:{fee:0,bion:"The lad asked for a share of the catch. Good sign. He\u2019s seen us fish.",nikos:"I still wake up early to help him with the jars. By the time I get there he\u2019s sitting on one, eating his breakfast.",role:"Fisherman",text:"The brothers hired a lad to do the lifting. They kept Petrel."},signed:{bion:"Try the olives. Nikos brings me a jar every week. I\u2019m starting to think he\u2019s buying them back off the customers.",nikos:"If Damaris writes, tell her I\u2019ve put three aside already. Four if my brother ever pays for those olives.",fee:2,role:"Wine seller",text:"You witnessed the lease. Nikos kept Petrel and pledged his skiff."},baths:{fee:0,bion:"I went to look at that counter by the baths. I\u2019d have to sell towels as well. I can sell towels.",nikos:"Doros has offered to be our witness. I\u2019ve told him which day. I\u2019ve told his mother which day, too.",role:"Quay porter",text:"The lease went to someone else. The brothers are looking by the baths."}},Tu={offer:["Bion","Speak to Bion"],bells:["arch","Quiet the bells at the west arch"],ready:["arch","Wave to Bion at the arch"],public:["Nikos","Answer Nikos at the arch"],figs:["Nikos","Hear what Nikos heard"],lease:["Damaris","Meet Nikos at the wine bar"]};function co(i){return Yt[i.stage]?["Bion",i.visited?"Quest complete":"Find Bion the next day"]:Tu[i.stage]}function Eu(i){let e=i?.layout,t=Su(Number.isInteger(e)&&_c[e]?e:0);return!i||![...Object.keys(Tu),...Object.keys(Yt)].includes(i.stage)||(t.stage=i.stage,t.stage==="bells"&&Number.isInteger(i.bells)&&i.bells>0&&i.bells<=15?(t.pulls=Number.isSafeInteger(i.pulls)&&i.pulls>0?i.pulls:0,(i.bells!==15||t.pulls>0)&&(t.bells=i.bells)):t.stage!=="offer"&&t.stage!=="bells"&&(t.bells=0),Yt[t.stage]&&i.visited===!0&&(t.visited=!0)),t}function Au(i){let e;for(let t=1;t<=15;t++){let n=i,s=[];_r.forEach((r,o)=>{t&1<<o&&(n^=r,s.push(o))}),!n&&(!e||s.length<e.length)&&(e=s)}return e}var Xp={offer:{accept:"bells"},ready:{sell:"sale",expose:"public",listen:"figs"},public:{tell:"grain",private:"hands"},figs:{follow:"lease",decline:"baths"},lease:{witness:"signed",decline:"baths"}};function yc({balance:i,pledge:e}){return i!==10?"Nikos taps the stack. \u201CThere\u2019s twenty there already. She only wants thirty in all.\u201D":e!=="skiff"?"\u201CPetrel\u2019s how I\u2019ll pay her back. It\u2019s the little skiff she can take if I don\u2019t.\u201D":null}function Cu(i,e,t){if(e==="witness"&&(!t||yc(t)))return i;if(i.stage==="bells"&&Number.isInteger(e)&&_r[e]){let s=i.bells^_r[e];return{...i,stage:s?"bells":"ready",bells:s,pulls:i.pulls+1}}if(Yt[i.stage]&&e==="finish"&&!i.visited)return{...i,visited:!0};let n=Xp[i.stage]?.[e];return typeof n!="string"?i:{...i,stage:n}}var yr=(i,e,t)=>({who:i,text:e,mood:t}),je=(i,e)=>yr("Bion",i,e),Sn=(i,e)=>yr("Nikos",i,e),oo=(i,e)=>yr("Damaris",i,e),Mn=(i,e)=>yr("you",i,e),Lt=(i,e)=>({who:e,text:i,silent:!0}),cn=(i,e,t)=>({label:i,to:e,mood:t}),hn=(i,e,t)=>({label:i,to:e,event:t,silent:!0}),mt=(i,...e)=>({lines:i,choices:e}),xi=hn("Walk away.","walk"),lo=hn("Leave."),xc=cn("What do you need the money for?","hand"),bu=cn("Could Nikos buy your half?","short"),ao=hn("Back to the harbor.",null,"finish"),qp=hn("Leave without signing.","lost","decline"),Yp={offer:mt([je("How loud can you shout?","wary")],cn("HOW MUCH?","loud","shout"),cn("What do you need shouted?","job"),hn("Pull your sleeve free.","walk")),loud:mt([Lt("The man at the shrine turns round. Bion smiles and waves.","Bion"),je("Lovely. That\u2019s about right.","smile"),je("Five obols. Keep it down for a bit.","quiet")],cn("What\u2019s the job?","job"),xi),walk:mt([Lt("Bion steps aside. A moment later you hear him trying his luck with someone else.","Bion"),je("How loud can you shout?"),yr("Ione","You know damn well how loud I can shout, Bion.","dry")],lo),job:mt([je("See the fellow at the shrine? My brother Nikos.","wary"),je("When he walks through this arch and takes his fingers out of his ears, shout \u201CSell it!\u201D"),je("Five obols if you do it.")],cn("Why\u2019s he got his fingers in his ears?","hermes"),cn("Sell what?","boat"),xi),hermes:mt([je("You whisper a question to Hermes, stop up your ears and walk out of the market."),je("First thing you hear outside, that\u2019s his answer."),Mn("And you want it to be me."),je("Well, he\u2019d know my voice.","dry")],cn("What\u2019s he thinking of selling?","terms"),xi),terms:mt([je("Our fishing boat, Petrel. Half his, half mine. We\u2019ve got a buyer offering sixty obols. I want my thirty."),Mn("What will he do for work?"),je("He\u2019s still got his little skiff. Says there\u2019s no money in ferrying people across the bay.")],xc,xi),boat:mt([je("Our fishing boat, Petrel. We own half each. There\u2019s a man offering sixty obols for her."),je("I want my thirty. Nikos says he can\u2019t make a living ferrying people in his little skiff."),je("So he\u2019s gone to ask Hermes."),Mn("And if I shout, he\u2019ll take that for an answer?"),je("That\u2019s how it works here. You ask Hermes, cover your ears and walk out. First thing you hear outside is what the god says.")],xc,cn("Why don\u2019t you shout it?","voice"),xi),voice:mt([je("We shared a bed till I was fourteen. I can\u2019t so much as fart in the next room without him knowing it\u2019s me.","dry")],xc,xi),hand:mt([Lt("Bion rests his right hand on the wall. With his left he straightens two of the fingers.","Bion"),je("Dropped a jar of oil yesterday. That\u2019s the third.","down"),je("The woman who runs the wine bar\u2019s giving up the lease. Thirty obols and the place is mine. I can do most of it sitting down.")],bu,cn("Does he know about your hand?","oil"),xi),oil:mt([je("He knows about the oil."),Mn("What did you tell him?"),je("That I\u2019d been drinking.","down"),Mn("And that\u2019s better?"),je("I can tell him I\u2019ve stopped drinking.","quiet")],bu,xi),short:mt([je("He\u2019s got twenty. My half\u2019s worth thirty. I asked the landlady if she\u2019d wait for the other ten."),je("She\u2019s off to live with her son in Rhodes. She wants the lot before she goes."),Mn("Where\u2019s my five coming from, then?"),Lt("Bion counts five obols into his palm.","Bion"),je("There goes the wine for opening night.","dry"),Lt("A gust off the bay sets the bells clattering overhead.","Bion"),je("Oh, hell. Last time those went off he took it to mean he should join the navy."),je("Tie them up first, will you? The cords are linked. Then give me a wave and I\u2019ll let him through.")],hn("Take the job. Quiet the bells.",null,"accept"),xi),waiting:mt([je("Keep the bells quiet. Wave when you\u2019re ready."),je("Five obols to shout \u201CSell it!\u201D as soon as his hands come down.","quiet")],lo),question:mt([Sn("Give me a minute. I\u2019m trying to work out how to ask a god a question without telling him what to say.","down")],lo),answer:mt([Lt("A boy puts two figs back. Ione opens her mouth to call after him. Nikos lowers his hands. You can speak first.","Nikos")],{...cn("Sell it!","sold","shout"),event:"sell"},{...cn("Bion offered me five obols to shout \u201CSell it!\u201D","public"),event:"expose"},hn("Keep quiet and listen.","figs","listen")),sold:mt([Lt("Your voice echoes off the houses. Nikos looks up at the sky.","Nikos"),Sn("All right, then.","down"),Lt("Nikos goes to shake hands with the buyer. Bion slips you five warm coins.","Bion"),je("Come by the wine bar tomorrow. I\u2019ll put out some olives.","smile")],hn("Let the evening pass.")),public:mt([Sn("Five? I\u2019ve been buying your bloody drinks all week.","dry"),je("Can we do this somewhere else?","wary"),Sn("No, I think we\u2019ve got a pretty good crowd.","dry"),Lt("Bion walks off. Nikos watches him go.","Nikos")],{...cn("He\u2019s having trouble with his hand.","told"),event:"tell"},{...cn("Go after him. He ought to tell you himself.","alone"),event:"private"}),told:mt([Sn("His hand?"),Mn("He\u2019s losing his grip. He wants to take over the wine bar."),Lt("Nikos looks at the oil stain down the front of Bion\u2019s tunic.","Nikos"),Sn("Oh, shit. I made him pay for that jar.","down")],hn("Let him catch up with Bion.")),alone:mt([Lt("Nikos follows Bion down the steps. Whatever they say to each other is lost in the noise of the market.","Nikos")],hn("Let the evening pass.")),figs:mt([yr("Ione","Take them, love. Your mother can pay me when she\u2019s got it.","smile"),Lt("The boy takes the figs. Nikos watches him run off.","Nikos"),Sn("Did you hear that?"),Mn("I did."),Sn("Come with me to the wine bar. I want the landlady to hear that word for word.")],hn("Meet him at the wine bar.",null,"follow"),hn("Repeat the words and go.","lost","decline")),lease:mt([Lt("Nikos sets twenty obols on the counter.","Nikos"),Sn("I\u2019m buying Bion\u2019s half of our fishing boat. Here\u2019s twenty towards his lease. I\u2019ll owe you ten."),oo("I\u2019ve already told him. Thirty up front.","dry"),Sn("I asked Hermes. Go on, tell her what he said.")],cn("Take them, love. Your mother can pay me when she\u2019s got it.","termsOfLease")),termsOfLease:mt([oo("That\u2019s very generous of my mother. She\u2019s been dead nine years.","dry"),Sn("Look, if I don\u2019t pay by spring, you can have my skiff."),Lt("She runs her thumb down the little stack of coins.","Damaris"),oo("The little one tied up at the pier?"),Sn("That\u2019s the one."),oo("All right. I\u2019ll give your friend here two obols to witness it.")],{...hn("Check the wax tablet.","seal","witness"),challenge:"lease"},qp),seal:mt([Lt("You press your seal into the wax. Damaris pays you from her own purse.","Damaris"),oo("Here\u2019s your two. You\u2019d be amazed how often a man forgets which boat he meant.","dry")],hn("Let the evening pass.")),lost:mt([Lt("By the time Nikos returns with Doros as a witness, Damaris has already let the bar.","Nikos")],hn("Let the evening pass.")),sale:mt([Lt("Bion\u2019s put a stool by the stove. There\u2019s a second one beside it.","Bion"),Mn("Is Nikos coming?"),je("He\u2019s taking people across the bay in the skiff. Said he\u2019d come when he\u2019d earned what he used to make fishing.","down"),Lt("Bion stirs the pot.","Bion"),je("Have you eaten?")],ao),grain:mt([Lt("Bion is taking names for a crew to unload the grain boats. He holds the tablet steady with his knee.","Bion"),je("Nikos got me this. Reckons I can tell a lazy bastard when I see one."),Mn("And the boat?"),je("Still ours."),Lt("He hands you the tablet.","Bion"),je("Next time somebody asks about my hand, send them to me.","quiet")],ao),hands:mt([je("We\u2019ve taken on a lad to do my lifting. Wages come out of my half of the catch."),Mn("Did you tell Nikos?"),je("Showed him. He tried to straighten the fingers for me."),Lt("He looks towards the pier.","Bion"),je("He was always a bit thick about what he could mend.","smile")],ao),signed:mt([Lt("Bion is behind the counter, pouring with his left hand.","Bion"),Mn("I thought you couldn\u2019t afford wine."),je("I had five obols left over, didn\u2019t I?","smile"),Lt("He gives you the first cup.","Bion")],ao),baths:mt([je("Nikos took Doros along to witness the lease. Too late. Somebody else got it."),Mn("What will you do?"),je("There\u2019s another counter to let by the baths. I\u2019m taking a witness with me this time.")],ao)};function Ru(i,e){return e==="afterBion"?mt([je(Yt[i.stage].bion)],lo):e==="afterNikos"?mt([Sn(Yt[i.stage].nikos)],lo):Yp[e]}function Iu(i,e){if(Yt[i.stage]&&e==="Nikos")return"afterNikos";if(i.visited&&e==="Bion")return"afterBion";if(e==="Bion"){if(i.stage==="offer"||Yt[i.stage])return i.stage;if(i.stage==="bells"||i.stage==="ready")return"waiting"}if(e==="Nikos"){if(["public","figs","lease"].includes(i.stage))return i.stage;if(!Yt[i.stage])return"question"}if(e==="Damaris"&&i.stage==="lease")return"lease"}var Pu="obol.port.player.v2";function Lu(i){let e=!0;function t(c){try{return JSON.parse(i.getItem(c))}catch{return e=!1,null}}let n=t(Pu),s=n?.oracle??t("obol.port.oracle.v1"),r=Eu(s),o=yu(n?.life);n||Ki(o,Yt[r.stage]?.fee);let a={oracle:r,life:o,look:n?.look??t("obol.port.look.v1"),recent:Array.isArray(s?.recent)?s.recent.filter(c=>typeof c=="string").slice(-34):[],get saved(){return e},save(){try{i.setItem(Pu,JSON.stringify({look:a.look,life:o,oracle:{...a.oracle,recent:a.recent}})),e=!0}catch{e=!1}return e}};return a}function Du(i){let e=null,t=0;function n({spot:c,dish:l,once:h=!1},d=t){let f=Rs(i,c,l);return f?{error:f}:(e={spot:c,dish:l,once:h,tool:c&&ro(i,c),start:d,ticks:vu(i,c,l)},{})}function s(){e=null}function r(){if(e)return e.spot&&ro(i,e.spot)!==e.tool?"Fishing gear changed. Cast again.":Rs(i,e.spot,e.dish)}function o(c){let l=[];for(;t<c;){if(t++,i.tick++,!e||t<e.start+e.ticks)continue;let{spot:h,dish:d,once:f}=e,p=r(),g=p?{error:p}:xr(i,h?{type:"catch",id:h}:{type:"cook",id:d}),x=g.error||r();f||x?s():e.start=t,l.push({...g,finished:!e,reason:h?x:null})}return l}function a(c){return e?Math.max(0,Math.min(1,(c-e.start)/e.ticks)):0}return{start:n,cancel:s,advance:o,progress:a,invalid:r,get job(){return e}}}var ho=(i,e)=>i>=-5.27&&i<=11.6&&e>=-10.75&&e<=12.6||i>=-9.76&&i<=-5&&Math.abs(e+3.6)<=.91,vc=(i,e)=>i>=-30&&i<=-8.17&&e>=-.03&&e<=17;function Xn(i,e){return Math.atan2(Math.sin(e-i),Math.cos(e-i))}function Uu(i){let n=(f,p)=>Math.round((f+12)/.25)+100*Math.round((p+12)/.25),s=f=>[f%100*.25-12,Math.floor(f/100)*.25-12],r=(f,p)=>ho(f,p)&&!i.some(([g,x,m,u])=>u===void 0?(f-g)**2+(p-x)**2<m*m:Math.abs(g-f)<m&&Math.abs(x-p)<u),o=([f,p],[g,x])=>{if(!ho(f,p)||!ho(g,x))return!1;let m=g-f,u=x-p,_=m*m+u*u;if(!_)return r(f,p);if(f<-5.27!=g<-5.27&&Math.abs(p+u*(-5.27-f)/m+3.6)>.91)return!1;for(let[v,y,T,S]of i){let A=v-f,C=y-p;if(S===void 0){let b=Math.min(1,Math.max(0,(A*m+C*u)/_));if((A-m*b)**2+(C-u*b)**2<T*T-1e-10)return!1}else{if(!m&&Math.abs(A)>=T||!u&&Math.abs(C)>=S)continue;let b=m?(A-Math.sign(m)*T)/m:-1/0,M=u?(C-Math.sign(u)*S)/u:-1/0,P=m?(A+Math.sign(m)*T)/m:1/0,L=u?(C+Math.sign(u)*S)/u:1/0;if(Math.max(0,b,M)<Math.min(1,P,L)-1e-10)return!1}}return!0},a=new Set;for(let f=0;f<1e4;f++)r(...s(f))&&a.add(f);let c=new Map,l=[1,-1,100,-100,101,99,-101,-99];function h(f,p,g){if(!g&&c.has(f))return c.get(f);let x=[];for(let m of l){let u=f+m;if(!a.has(u))continue;let _=s(u);o(p,_)&&x.push({j:u,p:_,length:Math.hypot(_[0]-p[0],_[1]-p[1])})}return g||c.set(f,x),x}function d(f,p){if(r(...p)&&o(f,p))return[p];if(!r(...p)){let S=1/0,A=p;for(let C of a){let[b,M]=s(C),P=(b-p[0])**2+(M-p[1])**2;P<S&&(S=P,A=[b,M])}p=A}let g=S=>Math.hypot(S[0]-p[0],S[1]-p[1]),x=n(...f),m=[x],u=new Map([[x,{cost:0,score:0,p:f}]]),_=x;for(;m.length;){let S=0;for(let b=1;b<m.length;b++)u.get(m[b]).score<u.get(m[S]).score&&(S=b);let A=m[S];m[S]=m[m.length-1],m.pop();let C=u.get(A);if(g(C.p)<g(u.get(_).p)&&(_=A),g(C.p)<.25*.75)break;for(let{j:b,p:M,length:P}of h(A,C.p,A===x)){let L=C.cost+P;(u.get(b)?.cost??1/0)<=L+1e-7||(u.has(b)||m.push(b),u.set(b,{from:A,p:M,cost:L,score:L+g(M)}))}}let v=[];for(let S=_;S!==x;S=u.get(S).from)v.unshift(u.get(S).p);o(u.get(_).p,p)&&v.push(p);let y=[],T=f;for(;v.length;){let S=v.length-1;for(;S>0&&!o(T,v[S]);)S--;y.push(T=v[S]),v.splice(0,S+1)}return y}return{free:r,route:d,clear:o}}var Ls=600,aa=1.64,la=3.92,Ds=[-9.32,-3.075],vr=18,bc=21,Is=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]),Ps=(i,e)=>Math.atan2(e[0]-i[0],e[1]-i[1]),Fu=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t];function Zp(i,e,t,n,s){let r=[],o=0,a=i;for(let f of e){let p=Is(a,f);p<1e-7||(r.push({a,b:f,from:o,d:p}),o+=p,a=f)}if(!r.length)return null;t=Math.min(t,Math.sqrt(2*vr*o));let c=Math.min(n,Math.sqrt((2*o+t*t/bc)/(1/bc+1/vr))),l=Math.abs(c-t)/bc,h=Math.max(0,(o-(t+c)*l/2-c*c/(2*vr))/c),d=l+h+c/vr;return{steps:r,length:o,speed:t,peak:c,start:s,ramp:l,cruise:h,duration:d}}function Nu(i,e){let t=i.find(n=>e<n.from+n.d);return t?Fu(t.a,t.b,(e-t.from)/t.d):i.at(-1).b}function Jp(i,e){let{steps:t,length:n,start:s,duration:r,peak:o,ramp:a,cruise:c}=i,l=(e-s)/1e3,h,d;if(l>=r)return{point:t.at(-1).b,speed:0,d:n,heading:Ps(t.at(-1).a,t.at(-1).b)};l<a?(h=i.speed+(o-i.speed)*l/a,d=(h+i.speed)*l/2):l<a+c?(h=o,d=(o+i.speed)*a/2+o*(l-a)):(h=vr*(r-l),d=n-h*h/(2*vr));let f=Nu(t,d);return{point:f,speed:h,d,heading:Ps(f,Nu(t,d+.11*h+.02))}}function $p(i,e,t){let{point:n,reach:s=.94,landing:r}=t;if(r){let h=i.route(e,r);return Is(h.at(-1)??e,r)<.19?h:null}let o=Ps(n,e),a=[];Is(e,n)<=s+.18&&Is(e,n)>s-.24&&a.push(e);for(let h=0;h<20;h++){let d=o+Math.ceil(h/2)*(h%2?-1:1)*Math.PI/10,f=[n[0]+s*Math.sin(d),n[1]+s*Math.cos(d)];i.free(...f)&&a.push(f)}let c=a.filter(h=>t.solid||i.clear(h,Fu(n,h,.56))),l=c.find(h=>i.clear(e,h));if(l)return[l];for(let h of c){let d=i.route(e,h);if(Is(d.at(-1)??e,h)<=.12)return d}return null}function ku(i,e,t=[0,.29]){let n={at:0,point:t,heading:-.05,speed:0,metres:0,running:!1,route:null,action:null,focus:null},s=[],r=0,o=n;function a(f,p){if(!f.route)return{...f,at:p};let{point:g,speed:x,d:m,heading:u}=Jp(f.route,p),_=f.action?.point,v=_?Xn(u,Ps(g,_)):0,y=Math.max(0,1-(f.route.length-m)/.23);return{...f,at:p,point:g,speed:x,metres:f.route.base+m,route:x===0&&p>f.route.start?null:f.route,heading:u+v*y}}function c(f,p,g,x=f.running){let m=f.speed;p.length&&(m*=Math.max(0,Math.cos(Xn(f.heading,Ps(f.point,p[0])))));let u=Zp(f.point,p,m,x?la:aa,f.at);return u&&(u.base=f.metres),{...f,action:g,running:x,route:u,speed:u?m:0,focus:g?.id??null,heading:u?Ps(f.point,p[0]):g?Ps(f.point,g.point):f.heading}}function l(f,p,g){switch(p.type){case"pace":{if(typeof p.running!="boolean")return null;if(!f.route)return{...f,running:p.running};let x=f.route.steps.filter(m=>m.from+m.d>f.metres-f.route.base+1e-7).map(m=>m.b);return c(f,x,f.action,p.running)}case"walk":return!Array.isArray(p.point)||p.point.length!==2||!p.point.every(Number.isFinite)?null:c(f,i.route(f.point,p.point),null);case"act":{let x=e.get(p.id);if(!x?.verbs.includes(p.verb))return null;let m={id:p.id,verb:p.verb,point:g},u=$p(i,f.point,{...x,point:g});return u&&c(f,u,m)}case"stop":return c(f,[],null);case"release":return{...f,focus:null};default:return null}}function h(f){let p=f.type==="act"?e.get(f.id)?.point.slice():void 0,g=l(o,f,p);return g?(s.push({at:r,input:{...f,point:f.point?.slice()},observed:p}),o=g,!0):!1}function d(f){r+=f;let p=[];for(;r+1e-7>=n.at+Ls;){let g=n.at+Ls;for(let x of s)n=a(n,x.at),n=l(n,x.input,x.observed)??n;if(s=[],n=a(n,g),!n.route&&n.action){let x=n.action,m=e.get(x.id);m&&Is(m.point,x.point)<.15&&Is(n.point,m.landing??m.point)<=(m.landing?.2:(m.reach??.94)+.2)?p.push({...x,tick:g/Ls}):(n.focus=null,p.push({verb:"miss"})),n.action=null}o=n}return o=a(o,r),p}return{send:h,advance:d,get view(){return o},get snapshot(){return n}}}var Qi={skin:["#f2ba86","#cf8350","#b66a3e","#935138","#653a2a","#42291f"],hair:["#291f20","#4c2a20","#9e4c29","#da9b40","#c8b5a4","#f4e8ca"],scarf:["#ac2f20","#cf8020","#196d70","#304a83","#73335c","#282732","#698040","#f4e3ba"],cloth:["#e9c997","#d49956","#538493","#494767","#914636","#4e6047","#a97789","#403438"]},Ou=[{name:"Lean",height:1.091,torso:.843,cranium:1.144,shoulder:.15,waist:.113,depth:.109,hips:.124,arm:.565,leg:.644,head:.534,neck:.077},{name:"Classic",height:1,torso:.855,cranium:1.108,shoulder:.202,waist:.149,depth:.134,hips:.168,arm:.901,leg:.881,head:.686,neck:.084},{name:"Broad",height:.858,torso:.899,cranium:1.063,shoulder:.355,waist:.239,depth:.181,hips:.244,arm:1.516,leg:1.225,head:.986,neck:.068}],Bu=[{name:"Attic",jaw:1,nose:1,brow:1,smile:1},{name:"Island",jaw:.83,nose:.71,brow:.67,smile:.56},{name:"Highland",jaw:1.13,nose:.9,brow:1.2,smile:-.22},{name:"Coastal",jaw:.91,nose:1.18,brow:.86,smile:.1}],zu=[{name:"Courier",top:"linen",neck:"shawl",bag:!0},{name:"Local",top:"linen"},{name:"Traveler",top:"linen",neck:"mantle"},{name:"Artisan",top:"apron"},{name:"Steward",top:"bordered",neck:"sash"}],Vu=[{name:"Sandals",part:"straps"},{name:"Buskins",part:"boots"},{name:"Low sandals",part:"low"}],wn={form:["Masculine","Feminine"],build:Ou.map(i=>i.name),face:Bu.map(i=>i.name),style:["Curls","Crop","Knot","Waves","Shaved","Twists"],beard:["None","Goatee","Full","Stubble"],outfit:zu.map(i=>i.name),shoes:Vu.map(i=>i.name)},ji={...Object.fromEntries(Object.keys({...wn,...Qi}).map(i=>[i,0])),build:1,skin:1};function Hu(i={}){let e={...ji};for(let[s,r]of Object.entries({...wn,...Qi}))Number.isInteger(i[s])&&r[i[s]]&&(e[s]=i[s]);let t=Object.fromEntries(Object.entries(Qi).map(([s,r])=>[s,r[e[s]]])),n={...Ou[e.build]};return e.form&&(n.height*=.963,n.shoulder*=.855,n.waist*=.905,n.arm*=.872,n.hips*=1.072),{look:e,colors:t,fit:n,features:Bu[e.face],clothing:zu[e.outfit],footwear:Vu[e.shoes].part}}function Gu(i,{pick:e,choose:t,options:n,hover:s,drag:r,zoom:o,dismiss:a}){let c=new Map,l=!1,h,d=null;function f(){s(null),d=null}i.onwheel=x=>{x.preventDefault(),f(),a();let m=x.deltaY*(x.deltaMode===1?20:x.deltaMode===2?innerHeight:1);o(Math.exp(Math.max(-250,Math.min(250,m))*.0016))},i.oncontextmenu=x=>x.preventDefault(),i.onpointerdown=x=>{f(),a(),clearTimeout(h);let{pointerId:m,clientX:u,clientY:_}=x;i.setPointerCapture(m),c.set(m,{x:u,y:_}),l=c.size>1||x.button===1,!l&&x.pointerType!=="mouse"&&(h=setTimeout(()=>{l=!0,n(e(u,_,!0),u,_)},440))};function p(){let[x,m]=c.values();return Math.hypot(x.x-m.x,x.y-m.y)}i.onpointermove=x=>{let{clientX:m,clientY:u}=x,_=c.get(x.pointerId);if(!_){x.pointerType==="mouse"&&(d={x:m,y:u},s(e(m,u),m,u));return}let v=m-_.x,y=u-_.y;if(!l&&Math.hypot(v,y)<(x.pointerType==="mouse"?5:9))return;l=!0,clearTimeout(h);let T=c.size===2?p():0;_.x=m,_.y=u,c.size===1?(i.style.cursor="grabbing",r(v,y)):T&&p()&&o(T/p())},i.onpointerleave=f,i.onpointercancel=i.onlostpointercapture=x=>{c.delete(x.pointerId)&&(clearTimeout(h),l=!0,i.style.cursor="")},i.onpointerup=x=>{if(clearTimeout(h),!c.delete(x.pointerId)||(i.style.cursor="",l))return;let m=x.clientX,u=x.clientY,_=e(m,u,x.pointerType!=="mouse");x.button===2?n(_,m,u):x.button===0&&t(_[0])};let g=0;return function(m){d&&m-g>.09&&(s(e(d.x,d.y),d.x,d.y),g=m)}}function Wu(i,{title:e,hint:t,primary:n,actions:s,menu:r,tip:o,confirmTouch:a}){i.setAttribute("aria-label",t),i.setAttribute("aria-haspopup","true");let c=!1,l,h,d=!1,f=()=>clearTimeout(l),p=g=>{if(f(),c)return;c=!0;let x=i.getBoundingClientRect();r(s(),g.clientX||x.left+x.width/2,g.clientY||x.top+x.height/2,e)};i.onpointerdown=g=>{f(),c=!1,d=g.pointerType!=="mouse",h=g,d&&(l=setTimeout(()=>{i.isConnected&&p(g)},440))},i.onpointerup=i.onpointercancel=f,i.onpointermove=g=>{g.pointerType==="mouse"&&!g.buttons&&o(t,g.clientX,g.clientY),h&&Math.hypot(h.clientX-g.clientX,h.clientY-g.clientY)>9&&f()},i.onpointerleave=()=>{f(),o(null)},i.oncontextmenu=g=>{g.preventDefault(),p(g)},i.onclick=g=>{g.detail||(c=!1),!c&&(o(null),n&&!(a&&d)?n():p(g))}}var Xu='<path stroke="#e2bb71" d="M12 39 33 6"/><path fill="#91b579" d="M17 31Q5 30 7 20Q17 20 17 31M17 31Q23 21 34 26Q26 35 17 31M22 22Q12 18 16 9Q24 13 22 22M24 19Q31 10 39 15Q35 23 24 19M29 13Q26 6 35 3Q39 10 29 13"/>';function uo(i,e,t=!1){return'<g transform="rotate(-38 22 22)"><path fill="'+e+'" d="M21 18 17 9Q26 9 29 16M23 29 18 34 16 28"/><path fill="'+i+'" d="M39 22Q30 6 11 20L3 14 5 22 3 30 11 24Q30 38 39 22Z"/><path fill="'+e+'" stroke="none" d="M12 23Q28 29 37 22Q29 35 12 23"/><path fill="none" d="M30 16Q25 22 30 28"/><circle fill="#202425" stroke="#f6df9a" cx="33" cy="21" r="2"/>'+(t?'<path stroke="#73381e" d="M14 20 17 25M19 18 22 26M24 18 26 25"/>':'<path stroke="#fff8dc" d="m16 20 8-2"/>')+"</g>"}var Kp={bag:`<path d="M14 13V9Q15 3 22 3Q30 3 30 13" stroke="#28180e" stroke-width="6" fill="none"/>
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
  <path fill="#e4b575" d="M5 34 39 33 37 38 5 39Z"/><path stroke="#deb27c" stroke-width="3" d="M9 12H23M9 18H22M9 23 19 32M22 23 10 32M32 29 30 33"/>`,coin:'<g fill="#cc7e18"><ellipse cx="16" cy="31" rx="12" ry="6"/><ellipse cx="16" cy="26" rx="12" ry="6"/><ellipse cx="16" cy="21" rx="12" ry="6"/><ellipse fill="#fbd36c" cx="16" cy="16" rx="12" ry="6"/><circle cx="29" cy="25" r="12" fill="#f7b839"/><circle cx="29" cy="25" r="8" fill="#d08927"/><path fill="#fff1a0" d="m29 19 4 6-4 6-4-6Z"/></g>',Cooking:'<path d="M20 40Q2 40 6 22L11 28Q9 17 23 3Q21 14 29 17L31 10Q44 33 28 39Z" fill="#d45027"/><path d="M20 39Q9 31 19 20L20 26Q27 25 25 18Q38 35 24 39" fill="#ffcb59" stroke="#9a4118"/><path fill="#ffedab" stroke="none" d="M21 39Q17 34 24 29Q23 33 26 34L24 39Z"/>',Fishing:uo("#94d9dc","#4888ae"),fish:uo("#94d9dc","#558baf"),mullet:uo("#ed8b59","#f6ca6e"),grilled:uo("#e6ac58","#a2532d",!0),roast:uo("#e18e45","#ffce7e",!0)+'<g transform="translate(23 19) scale(.53)">'+Xu+"</g>",thyme:Xu,octopus:'<path fill="none" stroke="#f18d82" stroke-width="4" d="M14 21Q10 32 4 28M18 22Q19 42 9 35M22 24Q21 42 29 37M26 23Q37 39 39 27M29 21Q41 26 39 17"/><path fill="#ca6365" d="M12 24Q3 5 22 4Q37 6 30 23Q24 30 12 24"/><path fill="none" stroke="#ffbba1" d="M13 14Q14 8 20 8"/><circle cx="17" cy="19" r="2" fill="#ffe8aa"/><circle cx="25" cy="19" r="2" fill="#ffe8aa"/>',skewer:'<path stroke-width="3" stroke="#edce7f" d="M5 39 39 5"/><g transform="rotate(45 22 22)" fill="#cf623a"><rect x="13" y="4" width="18" height="9" rx="4"/><rect x="12" y="15" width="20" height="9" rx="4"/><rect x="14" y="26" width="16" height="9" rx="4"/><path stroke="#ffc480" stroke-width="3" d="M18 8h7m-8 11h7m-6 11h5"/></g>',pearl:'<circle fill="#c88391" cx="21" cy="24" r="15"/><circle fill="#f9c8c1" cx="23" cy="21" r="12" stroke="none"/><circle cx="26" cy="17" r="5" fill="ivory" stroke="none"/><path fill="#fff7d8" d="M34 1 36 7 42 9 36 11 34 17 32 11 26 9 32 7Z"/>',line:'<g fill="#c7813e"><path d="M4 29 27 5 33 11 10 35Z"/><path stroke="#ffdc95" stroke-width="3" d="m10 20 9 9m-6-12 9 9m-6-12 9 9m-6-12 9 9"/></g><path fill="none" stroke="#fbe7b5" d="M21 17Q36 2 36 25"/><path fill="none" stroke="#b3d5d9" stroke-width="3" d="M36 24Q39 46 25 37Q22 36 23 30L27 33"/>',rod:'<path fill="#e5a757" d="M4 37Q19 10 36 4Q18 20 9 41Z"/><path stroke-width="3" d="m11 28 5 4m2-13 4 3"/><path stroke="#fff5c4" d="m36 5-3 21"/><ellipse fill="#dc562e" cx="33" cy="30" rx="4" ry="7"/>',net:'<path fill="#508087" stroke="#fac97b" d="M23 6Q25 18 39 31Q30 42 4 35Q16 23 23 6Z"/><path stroke="#ffda97" fill="none" d="m17 19 13 17m-18-9 7 10m10-18L13 36m20-11L23 37M23 6Q13 10 17 4Q22 0 23 6Q34 16 38 9"/>',bait:'<path fill="none" stroke="#6a3122" stroke-width="8" d="M8 13C2 35 37 1 33 18S6 28 14 35Q21 41 35 29"/><path fill="none" stroke="#ff9779" stroke-width="5" d="M8 13C2 35 37 1 33 18S6 28 14 35Q21 41 35 29"/>'};function ca(i){return'<svg aria-hidden="true" viewBox="0 0 44 44" stroke="#482b23" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">'+Kp[i]+"</svg>"}var mn=i=>document.getElementById(i);function Qt(i,e,t,n){let s=document.createElement(e);return s.className=t,n&&(s.textContent=n),i.append(s),s}function Qp(i,e,t,n=""){let s=Qt(i,"button",n,e);return s.onclick=t,s}function Us(i,e){let t=Qt(i,"span","mini");t.innerHTML=ca(e)}function qu({account:i,world:e,player:t,travel:n,choose:s,say:r,away:o,clear:a,journal:c,menu:l,tip:h}){let d=i.life,f=mn("ledger"),p=mn("pages"),g=mn("exchange"),x=mn("stock"),m=mn("receipt"),u=Du(d),_=null,v=null,y=null,T=Array.from(mn("tabs").children),S={info:mn("help"),journalOpen:mn("journal"),gear:mn("equipment")},A=window.matchMedia("(max-width: 720px), (max-height: 500px)");e.sites.sync(d);function C(){return v?(a(),g.hidden=!0,v=null,_==="bag"&&Xe(),h(null),!0):!1}function b(W){a(),A.matches&&W!=="bag"&&C(),_=W,y=null,f.hidden=!_,f.dataset.tab=W||"";for(let F of T)F.setAttribute("aria-expanded",F.id===_);for(let[F,Y]of Object.entries(S))Y.hidden=F!==_;p.hidden=!!S[_],f.scrollTop=0,Xe()}function M(){return _?y!==null?(y=null,Xe(),!0):(b(null),!0):!1}for(let W of T)W.innerHTML=ca(W.id),W.title=W.getAttribute("aria-label"),W.setAttribute("aria-controls","ledger"),W.onclick=()=>b(_===W.id?null:W.id);function P(W){v=W,b("bag"),g.hidden=!1,m.textContent="",x.scrollTop=0,Re()}mn("putAway").onclick=C;function L(W){let F=xr(d,W);if(!F.error){let j=u.invalid();j&&(V(),r(j)),i.save(),e.sites.sync(d)}let Y=!!W.shop;return F.error&&Y?m.textContent=F.error:(m.textContent="",(F.error||F.text)&&r(F.error||F.text,null,Y?"Trade":"Game")),R(),F}function V(){return u.job?(u.cancel(),_==="skills"&&Xe(),!0):!1}function B(W,F,Y=!1){let{error:j}=u.start({spot:W,dish:F,once:Y},n.snapshot.at/Ls);if(j){F?m.textContent=j:r(j);return}C(),_==="skills"&&Xe()}function q({id:W,verb:F}){F==="fish"&&B(W),F==="trade"&&P(W),F==="cook"&&P("hearth"),F==="pickup"&&L({type:"pickup",index:e.targets.get(W).index})}function D(W){if(W.error)r(W.error);else{i.save();let F=W.caught||W.cooked,Y=W.quantity??1,j=Pt[F],ye=j.name.toLowerCase(),oe=W.caught?"catch":"cook",Ee=ot=>{let dt=/^[aeiou]/.test(ye)?"an":"a",I=ot===1?dt+" "+ye:ot+" "+(j.plural||ye+"s");return"You "+oe+" "+I+"."};r(Ee(Y),null,"Game",{key:F,quantity:Y,summary:Ee}),W.pearl&&r("You find a rose pearl."),W.up&&r(W.skill+" is now level "+W.level+"."),W.reason&&r(W.reason)}Xe()}function k(W){for(let F of u.advance(n.snapshot.at/Ls))D(F);e.sites.update(W,d,t(),u.job,u.progress(n.view.at/Ls))}function U(W,F){if(o()){r("Return to the dock first.");return}s({id:W,verb:F}),A.matches&&b(null)}function X(W,F,Y,j,ye,oe=!1){Wu(W,{title:F,hint:Y,actions:j,primary:ye,confirmTouch:oe,menu:l,tip:h})}function Q(W,F){A.matches&&b(null),r(W,F)}function ie(W){let F=Pt[W];return{label:"Examine",run:()=>{let Y=F.about+(F.food?" +25% Fishing XP for "+F.food+" catches.":"");v?m.textContent=Y:Q(Y,F.name)}}}function ee(W){return Object.entries(Ot).filter(([,F])=>!W||F.gear.includes(W)).map(([F,Y])=>({label:"Fish",name:Y.name,run:()=>U(F,"fish")}))}function ge(){let W=Qt(p,"div","pack");function F(Y,j){y=null,L({type:"move",index:Y,to:j})}d.bag.forEach((Y,j)=>{let ye=Qt(W,"button","slot");if(ye.setAttribute("aria-pressed",y===j),ye.ondragover=_e=>_e.preventDefault(),ye.ondrop=_e=>{_e.preventDefault();let ue=_e.dataTransfer.getData("application/x-obol");ue!==""&&d.bag[+ue]&&F(+ue,j)},Y&&(Us(ye,Y.id),Y.qty>1&&Qt(ye,"b","",Y.qty)),y!==null){ye.onclick=()=>F(y,j),ye.setAttribute("aria-label","Move to slot "+(j+1));return}if(!Y){ye.setAttribute("aria-label","Empty slot "+(j+1));return}let{id:oe,qty:Ee}=Y,ot=Pt[oe];ye.draggable=!0,ye.ondragstart=_e=>{h(null),_e.dataTransfer.setData("application/x-obol",String(j))};let dt=_e=>()=>{d.bag[j]?.id===oe&&L({type:_e,index:j,point:n.view.point})},I=gr[v],w=I?.buys[oe]!=null,G=!o()&&ot.food,ne=!o()&&Object.values(Ot).some(_e=>_e.catch===oe),le=()=>{let _e=[];return I?[...w?se(oe,!0):[],ie(oe)]:(o()||(G&&_e.push({label:"Eat",run:dt("eat")}),_e.push(...ee(oe)),ne&&_e.push({label:"Go to grill",run:()=>U("hearth","cook")})),_e.push({label:"Move",run:()=>{y=j,Xe()}}),o()||_e.push({label:"Drop",run:dt("drop")}),_e.push(ie(oe)),_e)},K=ot.name+(Ee>1?" \xD7 "+Ee:"");if(I){let _e=K+" \xB7 "+(w?se(oe,!0)[0].name:"Not traded here");X(ye,K,_e,le,()=>{let ue=ye.getBoundingClientRect();h(_e,ue.left,ue.top)})}else{let _e=G||ne?le()[0]:null;X(ye,K,_e?_e.label+" \xB7 "+K:K,le,_e?.run)}})}function Be(){let W=mn("worn");W.replaceChildren();let F=i.look||ji;for(let[j,ye]of[["outfit","gear"],["shoes","sandals"]]){let oe=Qt(W,"div","trip");Us(oe,ye),Qt(oe,"span","label",wn[j][F[j]??ji[j]])}let Y=Qt(W,"div","tools");for(let j of["line","rod","net"]){if(!Wn(d,j))continue;let ye=Qt(Y,"button","slot");Us(ye,j);let oe=Pt[j].name;X(ye,oe,oe,()=>[...o()?[]:ee(j),ie(j)])}}function Pe(){let W=Qt(p,"div","levels");for(let F of mc){let Y=d.xp[F],j=io(Y),ye=Qt(W,"button","level");Us(ye,F),Qt(ye,"span","",String(j));let oe=F+" \xB7 "+j,Ee=oe+" \xB7 "+Y+" / "+_u(j+1)+" XP";X(ye,oe,Ee,()=>{let ot=[];return o()||(u.job&&(u.job.spot?"Fishing":"Cooking")===F&&ot.push({label:ae(),run:V}),F==="Fishing"&&ot.push(...ee()),F==="Cooking"&&ot.push({label:"Go to grill",run:()=>U("hearth","cook")})),ot.push({label:"Check XP",run:()=>Q(Ee+(F==="Fishing"&&d.fed?" \xB7 +25% for "+d.fed+" catches":""))}),ot})}}function $(){function W(F,Y,j,ye){let oe=Qp(p,"",()=>U(F,Y),"trip");oe.disabled=o(),oe.dataset.place=F,Us(oe,ye),Qt(oe,"span","label",j)}W("arch","inspect","West arch","places"),W("hearth","cook","Quayside grill","grilled");for(let[F,Y]of Object.entries(Ot))W(F,"fish",Y.name,Y.catch);for(let[F,Y]of Object.entries(gr))W(F,"trade",Y.name,{fish:"rod",fruit:"thyme",counter:"skewer"}[F]);d.ground.forEach((F,Y)=>W("drop"+Y,"pickup",Pt[F.id].name+" \xD7 "+F.qty,F.id))}function se(W,F){let Y=v,j=gc(d,Y,W,F),ye=F?Wn(d,W):Pt[W].stack?5:1;return(ye>1?[1,ye]:[1]).map(oe=>{let Ee=oe*j;return{label:(F?"Sell ":"Buy ")+(F&&oe>1?"all":oe),name:Ee?Ee+" obol"+(Ee===1?"":"s"):"Free",run:()=>{Y===v&&L({type:F?"sell":"buy",shop:Y,id:W,qty:oe})}}})}function be(){let W=gr[v],F=Qt(x,"div","wares");for(let Y of Object.keys(W.stock)){let j=Qt(F,"button","slot");Us(j,Y);let ye=Pt[Y].name,oe=se(Y,!1)[0],Ee="Buy "+ye+" \xB7 "+oe.name;X(j,ye,Ee,()=>[...se(Y,!1),ie(Y)],oe.run,!0)}}function Ne(){let W=Qt(x,"div","wares");for(let[F,Y]of Object.entries(Cs)){let j=Pt[F].name,ye=Rs(d,null,F),oe=Qt(W,"button","slot");ye&&oe.classList.add("unavailable"),Us(oe,F);let Ee=()=>B(null,F,!0),ot="Cook "+j+(ye?" \xB7 "+ye:"");X(oe,j,ot,()=>[{label:"Cook one",run:Ee},{label:"Cook all",run:()=>B(null,F)},{label:"Recipe",run:()=>{m.textContent="Level "+Y.level+" \xB7 "+Object.keys(Y.cost).map(dt=>Pt[dt].name).join(" + ")}},ie(F)],Ee,!0)}}function Re(){if(!v)return;let W=x.scrollTop;x.replaceChildren(),mn("ledgerTitle").textContent=v==="hearth"?"Quayside grill":gr[v].name,mn("pocket").hidden=v==="hearth",mn("pocket").innerHTML=ca("coin")+Wn(d,"coin"),v==="hearth"?Ne():be(),x.scrollTop=W}function Xe(){if(!_)return;h(null);let W=f.scrollTop;y!==null&&!d.bag[y]&&(y=null),p.replaceChildren(),_==="bag"&&ge(),_==="gear"&&Be(),_==="skills"&&Pe(),_==="places"&&$(),_==="journalOpen"&&c(o()),f.scrollTop=W}function ae(){return u.job?u.job.spot?"Stop fishing":"Stop cooking":null}function R(){Xe(),Re()}return b(A.matches?null:"bag"),{update:k,stop:V,arrive:q,close:C,collapse:M,refresh:R,get working(){return ae()}}}var mf=0,th=1,gf=2;var nh=1,ja=2,ai=3,Ti=0,fn=1,kt=2,Ni=0,zs=1,ih=2,sh=3,rh=4,xf=5,ls=100,_f=101,yf=102,vf=103,bf=104,Mf=200,Sf=201,wf=202,Tf=203,Ra=204,Ia=205,Ef=206,Af=207,Cf=208,Rf=209,If=210,Pf=211,Lf=212,Df=213,Uf=214,el=0,tl=1,nl=2,Vs=3,il=4,sl=5,rl=6,ol=7,oh=0,Nf=1,Ff=2,Fi=0,kf=1,Of=2,Bf=3,zf=4,Vf=5,Hf=6,Gf=7;var ah=300,Ys=301,Zs=302,al=303,ll=304,Fo=306,oi=1e3,as=1001,Pa=1002,_n=1003,Wf=1004;var ko=1005;var jt=1006,cl=1007;var Bn=1008,lh=1008,Qn=1009,ch=1010,hh=1011,Vr=1012,hl=1013,ds=1014,li=1015,ps=1016,ul=1017,fl=1018,Hr=1020,uh=35902,fh=35899,dh=1021,ph=1022,zn=1023,Ur=1026,Gr=1027,Oo=1028,dl=1029,mh=1030,pl=1031;var ml=1033,Bo=33776,zo=33777,Vo=33778,Ho=33779,gl=35840,xl=35841,_l=35842,yl=35843,vl=36196,bl=37492,Ml=37496,Sl=37808,wl=37809,Tl=37810,El=37811,Al=37812,Cl=37813,Rl=37814,Il=37815,Pl=37816,Ll=37817,Dl=37818,Ul=37819,Nl=37820,Fl=37821,kl=36492,Ol=36494,Bl=36495,zl=36283,Vl=36284,Hl=36285,Gl=36286;var _o=2300,La=2301,Ca=2302,qc=2400,Yc=2401,Zc=2402;var Xf=3200,qf=3201;var gh=0,Yf=1,ki="",zt="srgb",Hs="srgb-linear",yo="linear",gt="srgb";var Bs=7680;var Jc=519,Zf=512,Jf=513,$f=514,xh=515,Kf=516,Qf=517,jf=518,ed=519,$c=35044,_h=35048;var yh="300 es",Jn=2e3,vo=2001;var Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,Da=180/Math.PI;function Go(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function jp(i,e){return(i%e+e)%e}function Sc(i,e,t){return(1-t)*i+t*e}function fo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var it=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(d!==x||c!==f||l!==p||h!==g){let m=1-a,u=c*f+l*p+h*g+d*x,_=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){let T=Math.sqrt(v),S=Math.atan2(T,u*_);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let y=a*_;if(c=c*m+f*y,l=l*m+p*y,h=h*m+g*y,d=d*m+x*y,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*d+c*p-l*f,e[t+1]=c*g+h*f+l*d-a*p,e[t+2]=l*g+h*p+a*f-c*d,e[t+3]=h*g-a*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"YZX":this._x=f*h*d+l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d-f*p*g;break;case"XZY":this._x=f*h*d-l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wc.copy(this).projectOnVector(e),this.sub(wc)}reflect(e){return this.sub(wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wc=new z,Yu=new Ai,Ke=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],u=s[6],_=s[1],v=s[4],y=s[7],T=s[2],S=s[5],A=s[8];return r[0]=o*x+a*_+c*T,r[3]=o*m+a*v+c*S,r[6]=o*u+a*y+c*A,r[1]=l*x+h*_+d*T,r[4]=l*m+h*v+d*S,r[7]=l*u+h*y+d*A,r[2]=f*x+p*_+g*T,r[5]=f*m+p*v+g*S,r[8]=f*u+p*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=t*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Tc.makeScale(e,t)),this}rotate(e){return this.premultiply(Tc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tc=new Ke;function vh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function td(){let i=bo("canvas");return i.style.display="block",i}var Zu={};function Nr(i){i in Zu||(Zu[i]=!0,console.warn(i))}function nd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ju=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e0(){let i={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Nr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Nr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hs]:{primaries:e,whitePoint:n,transfer:yo,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}var ct=e0();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{br===void 0&&(br=bo("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},t0=0,Fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Go(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ec(s[o].image)):r.push(Ec(s[o]))}else r=Ec(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var n0=0,Ac=new z,un=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=as,s=as,r=jt,o=Bn,a=zn,c=Qn,l=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Go(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oi:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oi:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=ah;un.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(p+1)/2,T=(u+1)/2,S=(h+f)/4,A=(d+x)/4,C=(g+m)/4;return v>y&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=A/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=C/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=C/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new un(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mo=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(po),ua.subVectors(this.max,po),Mr.subVectors(e.a,po),Sr.subVectors(e.b,po),wr.subVectors(e.c,po),es.subVectors(Sr,Mr),ts.subVectors(wr,Sr),Ns.subVectors(Mr,wr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Ns.z,Ns.y,es.z,0,-es.x,ts.z,0,-ts.x,Ns.z,0,-Ns.x,-es.y,es.x,0,-ts.y,ts.x,0,-Ns.y,Ns.x,0];return!Cc(t,Mr,Sr,wr,ua)||(t=[1,0,0,0,1,0,0,0,1],!Cc(t,Mr,Sr,wr,ua))?!1:(fa.crossVectors(es,ts),t=[fa.x,fa.y,fa.z],Cc(t,Mr,Sr,wr,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new z,new z,new z,new z,new z,new z,new z,new z],qn=new z,ha=new Cn,Mr=new z,Sr=new z,wr=new z,es=new z,ts=new z,Ns=new z,po=new z,ua=new z,fa=new z,Fs=new z;function Cc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fs.fromArray(i,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),c=e.dot(Fs),l=t.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var i0=new Cn,mo=new z,Rc=new z,kr=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):i0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(Rc)),this.expandByPoint(mo.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yi=new z,Ic=new z,da=new z,ns=new z,Pc=new z,pa=new z,Lc=new z,Gs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ic.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Ic);let r=e.distanceTo(t)*.5,o=-this.direction.dot(da),a=ns.dot(this.direction),c=-ns.dot(da),l=ns.lengthSq(),h=Math.abs(1-o*o),d,f,p,g;if(h>0)if(d=o*c-a,f=o*a-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ic).addScaledVector(da,f),p}intersectSphere(e,t){yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){Pc.subVectors(t,e),pa.subVectors(n,e),Lc.crossVectors(Pc,pa);let o=this.direction.dot(Lc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);let c=a*this.direction.dot(pa.crossVectors(ns,pa));if(c<0)return null;let l=a*this.direction.dot(Pc.cross(ns));if(l<0||c+l>o)return null;let h=-a*ns.dot(Lc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,s,r,o,a,c,l,h,d,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,d,f,p,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,d,f,p,g,x,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),o=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*d,g=a*h,x=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,p=c*d,g=l*h,x=l*d;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,p=c*d,g=l*h,x=l*d;t[0]=f-x*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,p=o*d,g=a*h,x=a*d;t[0]=c*h,t[4]=g*l-p,t[8]=f*l+x,t[1]=c*d,t[5]=x*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*d,t[8]=g*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+x,t[5]=o*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,r0)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),is.crossVectors(n,Tn),is.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),is.crossVectors(n,Tn)),is.normalize(),ma.crossVectors(Tn,is),s[0]=is.x,s[4]=ma.x,s[8]=Tn.x,s[1]=is.y,s[5]=ma.y,s[9]=Tn.y,s[2]=is.z,s[6]=ma.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],u=n[14],_=n[3],v=n[7],y=n[11],T=n[15],S=s[0],A=s[4],C=s[8],b=s[12],M=s[1],P=s[5],L=s[9],V=s[13],B=s[2],q=s[6],D=s[10],k=s[14],U=s[3],X=s[7],Q=s[11],ie=s[15];return r[0]=o*S+a*M+c*B+l*U,r[4]=o*A+a*P+c*q+l*X,r[8]=o*C+a*L+c*D+l*Q,r[12]=o*b+a*V+c*k+l*ie,r[1]=h*S+d*M+f*B+p*U,r[5]=h*A+d*P+f*q+p*X,r[9]=h*C+d*L+f*D+p*Q,r[13]=h*b+d*V+f*k+p*ie,r[2]=g*S+x*M+m*B+u*U,r[6]=g*A+x*P+m*q+u*X,r[10]=g*C+x*L+m*D+u*Q,r[14]=g*b+x*V+m*k+u*ie,r[3]=_*S+v*M+y*B+T*U,r[7]=_*A+v*P+y*q+T*X,r[11]=_*C+v*L+y*D+T*Q,r[15]=_*b+v*V+y*k+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],u=e[15];return g*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*p-n*c*p)+x*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+t*l*d-t*a*p-r*o*d+n*o*p+r*a*h-n*l*h)+u*(-s*a*h-t*c*d+t*a*f+s*o*d-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],u=e[15],_=d*m*l-x*f*l+x*c*p-a*m*p-d*c*u+a*f*u,v=g*f*l-h*m*l-g*c*p+o*m*p+h*c*u-o*f*u,y=h*x*l-g*d*l+g*a*p-o*x*p-h*a*u+o*d*u,T=g*d*c-h*x*c-g*a*f+o*x*f+h*a*m-o*d*m,S=t*_+n*v+s*y+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=_*A,e[1]=(x*f*r-d*m*r-x*s*p+n*m*p+d*s*u-n*f*u)*A,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*u+n*c*u)*A,e[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*p-n*c*p)*A,e[4]=v*A,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*u+t*f*u)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*u-t*c*u)*A,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*p+t*c*p)*A,e[8]=y*A,e[9]=(g*d*r-h*x*r-g*n*p+t*x*p+h*n*u-t*d*u)*A,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*u+t*a*u)*A,e[11]=(h*a*r-o*d*r-h*n*l+t*d*l+o*n*p-t*a*p)*A,e[12]=T*A,e[13]=(h*x*s-g*d*s+g*n*f-t*x*f-h*n*m+t*d*m)*A,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*A,e[15]=(o*d*s-h*a*s+h*n*c-t*d*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,f=r*l,p=r*h,g=r*d,x=o*h,m=o*d,u=a*d,_=c*l,v=c*h,y=c*d,T=n.x,S=n.y,A=n.z;return s[0]=(1-(x+u))*T,s[1]=(p+y)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(p-y)*S,s[5]=(1-(f+u))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+v)*A,s[9]=(m-_)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),a=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Yn.copy(this);let l=1/r,h=1/o,d=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,t.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Jn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Jn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===vo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Jn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Jn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===vo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Tr=new z,Yn=new bt,s0=new z(0,0,0),r0=new z(1,1,1),is=new z,ma=new z,Tn=new z,Ku=new bt,Qu=new Ai,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},o0=0,ju=new z,Er=new Ai,vi=new bt,ga=new z,go=new z,a0=new z,l0=new Ai,ef=new z(1,0,0),tf=new z(0,1,0),nf=new z(0,0,1),sf={type:"added"},c0={type:"removed"},Ar={type:"childadded",child:null},Dc={type:"childremoved",child:null},sn=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new $n,n=new Ai,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Ke}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ef,e)}rotateY(e){return this.rotateOnAxis(tf,e)}rotateZ(e){return this.rotateOnAxis(nf,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ef,e)}translateY(e){return this.translateOnAxis(tf,e)}translateZ(e){return this.translateOnAxis(nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ga.copy(e):ga.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(go,ga,this.up):vi.lookAt(ga,go,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(vi),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sf),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c0),Dc.child=e,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sf),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,a0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,l0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};sn.DEFAULT_UP=new z(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new z,bi=new z,Uc=new z,Mi=new z,Cr=new z,Rr=new z,rf=new z,Nc=new z,Fc=new z,kc=new z,Oc=new _t,Bc=new _t,zc=new _t,os=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),bi.subVectors(n,t),Uc.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(bi),c=Zn.dot(Uc),l=bi.dot(bi),h=bi.dot(Uc),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Oc.setScalar(0),Bc.setScalar(0),zc.setScalar(0),Oc.fromBufferAttribute(e,t),Bc.fromBufferAttribute(e,n),zc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Oc,r.x),o.addScaledVector(Bc,r.y),o.addScaledVector(zc,r.z),o}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),bi.subVectors(e,t),Zn.cross(bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Zn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Cr.subVectors(s,n),Rr.subVectors(r,n),Nc.subVectors(e,n);let c=Cr.dot(Nc),l=Rr.dot(Nc);if(c<=0&&l<=0)return t.copy(n);Fc.subVectors(e,s);let h=Cr.dot(Fc),d=Rr.dot(Fc);if(h>=0&&d<=h)return t.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Cr,o);kc.subVectors(e,r);let p=Cr.dot(kc),g=Rr.dot(kc);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Rr,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return rf.subVectors(r,s),a=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(rf,a);let u=1/(m+x+f);return o=x*u,a=f*u,t.copy(n).addScaledVector(Cr,o).addScaledVector(Rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=jp(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vc(o,r,e+1/3),this.g=Vc(o,r,e),this.b=Vc(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=id[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return ct.workingToColorSpace(nn.copy(this),e),Math.round(lt(nn.r*255,0,255))*65536+Math.round(lt(nn.g*255,0,255))*256+Math.round(lt(nn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=zt){ct.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(xa);let n=Sc(ss.h,xa.h,t),s=Sc(ss.s,xa.s,t),r=Sc(ss.l,xa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Ge;Ge.NAMES=id;var h0=0,Ci=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Go(),this.name="",this.type="Material",this.blending=zs,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Ia,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Ia&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nt=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new z,_a=new it,u0=0,An=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fo(t,this.array)),t}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fo(t,this.array)),t}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fo(t,this.array)),t}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),s=gn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$c&&(e.usage=this.usage),e}};var So=class extends An{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wo=class extends An{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends An{constructor(e,t,n){super(new Float32Array(e),t,n)}},f0=0,kn=new bt,Hc=new sn,Ir=new z,En=new Cn,xo=new Cn,Zt=new z,Vt=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vh(e)?wo:So)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(En.min,xo.min),En.expandByPoint(Zt),Zt.addVectors(En.max,xo.max),En.expandByPoint(Zt)):(En.expandByPoint(xo.min),En.expandByPoint(xo.max))}En.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Zt.fromBufferAttribute(a,l),c&&(Ir.fromBufferAttribute(e,l),Zt.add(Ir)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new z,c[C]=new z;let l=new z,h=new z,d=new z,f=new it,p=new it,g=new it,x=new z,m=new z;function u(C,b,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),d.sub(l),p.sub(f),g.sub(f);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(x),a[b].add(x),a[M].add(x),c[C].add(m),c[b].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,b=_.length;C<b;++C){let M=_[C],P=M.start,L=M.count;for(let V=P,B=P+L;V<B;V+=3)u(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let v=new z,y=new z,T=new z,S=new z;function A(C){T.fromBufferAttribute(s,C),S.copy(T);let b=a[C];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(S,b);let P=y.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,b=_.length;C<b;++C){let M=_[C],P=M.start,L=M.count;for(let V=P,B=P+L;V<B;V+=3)A(e.getX(V+0)),A(e.getX(V+1)),A(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,d=new z;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let u=0;u<h;u++)f[g++]=l[p++]}return new An(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},of=new bt,ks=new Gs,ya=new kr,af=new z,va=new z,ba=new z,Ma=new z,Gc=new z,Sa=new z,lf=new z,wa=new z,Mt=class extends sn{constructor(e=new Vt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Sa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Gc.fromBufferAttribute(d,e),o?Sa.addScaledVector(Gc,h):Sa.addScaledVector(Gc.sub(t),h))}t.add(Sa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(ya.containsPoint(ks.origin)===!1&&(ks.intersectSphere(ya,af)===null||ks.origin.distanceToSquared(af)>(e.far-e.near)**2))&&(of.copy(r).invert(),ks.copy(e.ray).applyMatrix4(of),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=o[m.materialIndex],_=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,T=v;y<T;y+=3){let S=a.getX(y),A=a.getX(y+1),C=a.getX(y+2);s=Ta(this,u,e,n,l,h,d,S,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=Ta(this,o,e,n,l,h,d,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=o[m.materialIndex],_=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,T=v;y<T;y+=3){let S=y,A=y+1,C=y+2;s=Ta(this,u,e,n,l,h,d,S,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let _=m,v=m+1,y=m+2;s=Ta(this,o,e,n,l,h,d,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function d0(i,e,t,n,s,r,o,a){let c;if(e.side===fn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ti,a),c===null)return null;wa.copy(a),wa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(wa);return l<t.near||l>t.far?null:{distance:l,point:wa.clone(),object:i}}function Ta(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,va),i.getVertexPosition(c,ba),i.getVertexPosition(l,Ma);let h=d0(i,e,t,n,va,ba,Ma,lf);if(h){let d=new z;os.getBarycoord(lf,va,ba,Ma,d),s&&(h.uv=os.getInterpolatedAttribute(s,a,c,l,d,new it)),r&&(h.uv1=os.getInterpolatedAttribute(r,a,c,l,d,new it)),o&&(h.normal=os.getInterpolatedAttribute(o,a,c,l,d,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};os.getNormal(va,ba,Ma,f.normal),h.face=f,h.barycoord=d}return h}var cs=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2));function g(x,m,u,_,v,y,T,S,A,C,b){let M=y/A,P=T/C,L=y/2,V=T/2,B=S/2,q=A+1,D=C+1,k=0,U=0,X=new z;for(let Q=0;Q<D;Q++){let ie=Q*P-V;for(let ee=0;ee<q;ee++){let ge=ee*M-L;X[x]=ge*_,X[m]=ie*v,X[u]=B,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[u]=S>0?1:-1,h.push(X.x,X.y,X.z),d.push(ee/A),d.push(1-Q/C),k+=1}}for(let Q=0;Q<C;Q++)for(let ie=0;ie<A;ie++){let ee=f+ie+q*Q,ge=f+ie+q*(Q+1),Be=f+(ie+1)+q*(Q+1),Pe=f+(ie+1)+q*Q;c.push(ee,ge,Pe),c.push(ge,Be,Pe),U+=6}a.addGroup(p,U,b),p+=U,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=Js(i[t]);for(let s in n)e[s]=n[s]}return e}function p0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Wl={clone:Js,merge:rn},m0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m0,this.fragmentShader=g0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=p0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},To=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new z,cf=new it,hf=new it,Jt=class extends To{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,cf,hf),t.subVectors(hf,cf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pr=-90,Lr=1,ka=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Pr,Lr,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Pr,Lr,e,t);r.layers=this.layers,this.add(r);let o=new Jt(Pr,Lr,e,t);o.layers=this.layers,this.add(o);let a=new Jt(Pr,Lr,e,t);a.layers=this.layers,this.add(a);let c=new Jt(Pr,Lr,e,t);c.layers=this.layers,this.add(c);let l=new Jt(Pr,Lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Eo=class extends un{constructor(e=[],t=Ys,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oa=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cs(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Ni});r.uniforms.tEquirect.value=t;let o=new Mt(s,r),a=t.minFilter;return t.minFilter===Bn&&(t.minFilter=jt),new ka(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Si=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),u=this._getHandJoint(l,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ao=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ri=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ii=class extends un{constructor(e=null,t=1,n=1,s,r,o,a,c,l=_n,h=_n,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wc=new z,_0=new z,y0=new Ke,xn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wc.subVectors(n,t).cross(_0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||y0.getNormalMatrix(e),s=this.coplanarPoint(Wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new kr,v0=new it(.5,.5),Ea=new z,zr=class{constructor(e=new xn,t=new xn,n=new xn,s=new xn,r=new xn,o=new xn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],p=r[7],g=r[8],x=r[9],m=r[10],u=r[11],_=r[12],v=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-o,p-h,u-g,T-_).normalize(),s[1].setComponents(l+o,p+h,u+g,T+_).normalize(),s[2].setComponents(l+a,p+d,u+x,T+v).normalize(),s[3].setComponents(l-a,p-d,u-x,T-v).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,p-f,u-m,T-y).normalize();else if(s[4].setComponents(l-c,p-f,u-m,T-y).normalize(),t===Jn)s[5].setComponents(l+c,p+f,u+m,T+y).normalize();else if(t===vo)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=v0.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ea.x=s.normal.x>0?e.max.x:e.min.x,Ea.y=s.normal.y>0?e.max.y:e.min.y,Ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pi=class extends un{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Co=class extends un{constructor(e,t,n=ds,s,r,o,a=_n,c=_n,l,h=Ur,d=1){if(h!==Ur&&h!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ro=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ws=class i extends Vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,h=new it;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let p=n+d/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ba=class i extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,x=[],m=n/2,u=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(p,2));function _(){let y=new z,T=new z,S=0,A=(t-e)/n;for(let C=0;C<=r;C++){let b=[],M=C/r,P=M*(t-e)+e;for(let L=0;L<=s;L++){let V=L/s,B=V*c+a,q=Math.sin(B),D=Math.cos(B);T.x=P*q,T.y=-M*n+m,T.z=P*D,d.push(T.x,T.y,T.z),y.set(q,A,D).normalize(),f.push(y.x,y.y,y.z),p.push(V,1-M),b.push(g++)}x.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let M=x[b][C],P=x[b+1][C],L=x[b+1][C+1],V=x[b][C+1];(e>0||b!==0)&&(h.push(M,P,V),S+=3),(t>0||b!==r-1)&&(h.push(P,L,V),S+=3)}l.addGroup(u,S,0),u+=S}function v(y){let T=g,S=new it,A=new z,C=0,b=y===!0?e:t,M=y===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let P=g;for(let L=0;L<=s;L++){let B=L/s*c+a,q=Math.cos(B),D=Math.sin(B);A.x=b*D,A.y=m*M,A.z=b*q,d.push(A.x,A.y,A.z),f.push(0,M,0),S.x=q*.5+.5,S.y=D*.5*M+.5,p.push(S.x,S.y),g++}for(let L=0;L<s;L++){let V=T+L,B=P+L;y===!0?h.push(B,B+1,V):h.push(B+1,B,V),C+=3}l.addGroup(u,C,y===!0?1:2),u+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Io=class i extends Ba{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},za=class i extends Vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new z,y=new z,T=new z;for(let S=0;S<t.length;S+=3)p(t[S+0],v),p(t[S+1],y),p(t[S+2],T),c(v,y,T,_)}function c(_,v,y,T){let S=T+1,A=[];for(let C=0;C<=S;C++){A[C]=[];let b=_.clone().lerp(y,C/S),M=v.clone().lerp(y,C/S),P=S-C;for(let L=0;L<=P;L++)L===0&&C===S?A[C][L]=b:A[C][L]=b.clone().lerp(M,L/P)}for(let C=0;C<S;C++)for(let b=0;b<2*(S-C)-1;b++){let M=Math.floor(b/2);b%2===0?(f(A[C][M+1]),f(A[C+1][M]),f(A[C][M])):(f(A[C][M+1]),f(A[C+1][M+1]),f(A[C+1][M]))}}function l(_){let v=new z;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new z;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=m(_)/2/Math.PI+.5,T=u(_)/Math.PI+.5;o.push(y,1-T)}g(),d()}function d(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],T=o[_+4],S=Math.max(v,y,T),A=Math.min(v,y,T);S>.9&&A<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,v){let y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let _=new z,v=new z,y=new z,T=new z,S=new it,A=new it,C=new it;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),S.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),T.copy(_).add(v).add(y).divideScalar(3);let P=m(T);x(S,M+0,_,P),x(A,M+2,v,P),x(C,M+4,y,P)}}function x(_,v,y,T){T<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function u(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var hs=class i extends za{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var In=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=e/a,f=t/c,p=[],g=[],x=[],m=[];for(let u=0;u<h;u++){let _=u*f-o;for(let v=0;v<l;v++){let y=v*d-r;g.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let _=0;_<a;_++){let v=_+l*u,y=_+l*(u+1),T=_+1+l*(u+1),S=_+1+l*u;p.push(v,y,S),p.push(y,T,S)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Xs=class i extends Vt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],d=e,f=(t-e)/s,p=new z,g=new it;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let u=r+m/n*o;p.x=d*Math.cos(u),p.y=d*Math.sin(u),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let u=0;u<n;u++){let _=u+m,v=_,y=_+n+1,T=_+n+2,S=_+1;a.push(v,y,S),a.push(y,T,S)}}this.setIndex(a),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Po=class i extends Vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new z,d=new z,f=new z;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,_=(s+1)*p+g;o.push(x,m,_),o.push(m,u,_)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Lo=class extends Ci{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Li=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Va=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ha=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Aa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function b0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ga=class extends qs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yc:r=e,a=2*t-n;break;case Zc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yc:o=e,c=2*n-t;break;case Zc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,u=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let T=0;T!==a;++T)r[T]=u*o[h+T]+_*o[l+T]+v*o[c+T]+y*o[d+T];return r}},Wa=class extends qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},Xa=class extends qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case La:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&b0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=La;var us=class extends Pn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=_o;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};qa.prototype.ValueTypeName="color";var Ya=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="number";var Za=class extends qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ai.slerpFlat(r,0,o,l-a,o,l,c);return r}},Do=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Pn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=_o;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="vector";var $a=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sd=new $a,Ka=class{constructor(e){this.manager=e!==void 0?e:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends sn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Di=class extends Uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xc=new bt,uf=new z,ff=new z,Kc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(uf),ff.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ff),t.updateMatrixWorld(),Xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ui=class extends To{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qc=class extends Kc{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kn=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Qc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Qa=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Mh="\\[\\]\\.:\\/",M0=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",S0="[^"+Mh.replace("\\.","")+"]",w0=/((?:WC+[\/:])*)/.source.replace("WC",Sh),T0=/(WCOD+)?/.source.replace("WCOD",S0),E0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),A0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),C0=new RegExp("^"+w0+T0+E0+A0+"$"),R0=["material","materials","bones","map"],jc=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M0,"")}static parseTrackName(e){let t=C0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);R0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=jc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ry=new Float32Array(1);var df=new bt,No=class{constructor(e,t,n=0,s=1/0){this.ray=new Gs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return df.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(df),this}intersectObject(e,t=!0,n=[]){return eh(e,this,n,t),n.sort(pf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)eh(e[s],this,n,t);return n.sort(pf),n}};function pf(i,e){return i.distance-e.distance}function eh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)eh(r[o],e,t,!0)}}function wh(i,e,t,n){let s=I0(n);switch(t){case dh:return i*e;case Oo:return i*e/s.components*s.byteLength;case dl:return i*e/s.components*s.byteLength;case mh:return i*e*2/s.components*s.byteLength;case pl:return i*e*2/s.components*s.byteLength;case ph:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case ml:return i*e*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:case yl:return Math.max(i,16)*Math.max(e,8)/4;case gl:case _l:return Math.max(i,8)*Math.max(e,8)/2;case vl:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kl:case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I0(i){switch(i){case Qn:case ch:return{byteLength:1,components:1};case Vr:case hh:case ps:return{byteLength:2,components:1};case ul:case fl:return{byteLength:2,components:4};case ds:case hl:case li:return{byteLength:4,components:1};case uh:case fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function L0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U0=`#ifdef USE_ALPHAHASH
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
#endif`,N0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Pm=`struct PhysicalMaterial {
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
}`,Lm=`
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xg=`float getShadowMask() {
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
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dg=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
}`,Bg=`#if DEPTH_PACKING == 3200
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
}`,zg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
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
}`,$g=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,e1=`#define PHONG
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
}`,t1=`#define PHONG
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
}`,n1=`#define STANDARD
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
}`,i1=`#define STANDARD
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
}`,s1=`#define TOON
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
}`,r1=`#define TOON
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
}`,o1=`uniform float size;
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
}`,a1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 color;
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
}`,h1=`uniform float rotation;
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
}`,u1=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:D0,alphahash_pars_fragment:U0,alphamap_fragment:N0,alphamap_pars_fragment:F0,alphatest_fragment:k0,alphatest_pars_fragment:O0,aomap_fragment:B0,aomap_pars_fragment:z0,batching_pars_vertex:V0,batching_vertex:H0,begin_vertex:G0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:$0,clipping_planes_vertex:K0,color_fragment:Q0,color_pars_fragment:j0,color_pars_vertex:em,color_vertex:tm,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:ym,gradientmap_pars_fragment:vm,lightmap_pars_fragment:bm,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:wm,lights_toon_fragment:Em,lights_toon_pars_fragment:Am,lights_phong_fragment:Cm,lights_phong_pars_fragment:Rm,lights_physical_fragment:Im,lights_physical_pars_fragment:Pm,lights_fragment_begin:Lm,lights_fragment_maps:Dm,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:zm,map_particle_fragment:Vm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:Qm,normal_pars_vertex:jm,normal_vertex:eg,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:og,packing:ag,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:hg,dithering_pars_fragment:ug,roughnessmap_fragment:fg,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:xg,skinbase_vertex:_g,skinning_pars_vertex:yg,skinning_vertex:vg,skinnormal_vertex:bg,specularmap_fragment:Mg,specularmap_pars_fragment:Sg,tonemapping_fragment:wg,tonemapping_pars_fragment:Tg,transmission_fragment:Eg,transmission_pars_fragment:Ag,uv_pars_fragment:Cg,uv_pars_vertex:Rg,uv_vertex:Ig,worldpos_vertex:Pg,background_vert:Lg,background_frag:Dg,backgroundCube_vert:Ug,backgroundCube_frag:Ng,cube_vert:Fg,cube_frag:kg,depth_vert:Og,depth_frag:Bg,distanceRGBA_vert:zg,distanceRGBA_frag:Vg,equirect_vert:Hg,equirect_frag:Gg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:Zg,meshlambert_frag:Jg,meshmatcap_vert:$g,meshmatcap_frag:Kg,meshnormal_vert:Qg,meshnormal_frag:jg,meshphong_vert:e1,meshphong_frag:t1,meshphysical_vert:n1,meshphysical_frag:i1,meshtoon_vert:s1,meshtoon_frag:r1,points_vert:o1,points_frag:a1,shadow_vert:l1,shadow_frag:c1,sprite_vert:h1,sprite_frag:u1},Me={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ci={basic:{uniforms:rn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:rn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:rn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:rn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:rn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:rn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:rn([Me.points,Me.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:rn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:rn([Me.common,Me.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:rn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:rn([Me.sprite,Me.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:rn([Me.common,Me.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:rn([Me.lights,Me.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ci.physical={uniforms:rn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Xl={r:0,b:0,g:0},$s=new $n,f1=new bt;function d1(i,e,t,n,s,r,o){let a=new Ge(0),c=r===!0?0:1,l,h,d=null,f=0,p=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,T=g(v);T===null?u(a,c):T&&T.isColor&&(u(T,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===Fo)?(h===void 0&&(h=new Mt(new cs(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Js(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$s.copy(y.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(f1.makeRotationFromEuler($s)),h.material.toneMapped=ct.getTransfer(T.colorSpace)!==gt,(d!==T||f!==T.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=T,f=T.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Mt(new In(2,2),new Rn({name:"BackgroundMaterial",uniforms:Js(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ct.getTransfer(T.colorSpace)!==gt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=T,f=T.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function u(v,y){v.getRGB(Xl,bh(i)),n.buffers.color.setClear(Xl.r,Xl.g,Xl.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,u(a,c)},render:x,addToRenderList:m,dispose:_}}function p1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,P,L,V,B){let q=!1,D=d(V,L,P);r!==D&&(r=D,l(r.object)),q=p(M,V,L,B),q&&g(M,V,L,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(M,P,L,V),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,P,L){let V=L.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let q=B[P.id];q===void 0&&(q={},B[P.id]=q);let D=q[V];return D===void 0&&(D=f(c()),q[V]=D),D}function f(M){let P=[],L=[],V=[];for(let B=0;B<t;B++)P[B]=0,L[B]=0,V[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:V,object:M,attributes:{},index:null}}function p(M,P,L,V){let B=r.attributes,q=P.attributes,D=0,k=L.getAttributes();for(let U in k)if(k[U].location>=0){let Q=B[U],ie=q[U];if(ie===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),Q===void 0||Q.attribute!==ie||ie&&Q.data!==ie.data)return!0;D++}return r.attributesNum!==D||r.index!==V}function g(M,P,L,V){let B={},q=P.attributes,D=0,k=L.getAttributes();for(let U in k)if(k[U].location>=0){let Q=q[U];Q===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor));let ie={};ie.attribute=Q,Q&&Q.data&&(ie.data=Q.data),B[U]=ie,D++}r.attributes=B,r.attributesNum=D,r.index=V}function x(){let M=r.newAttributes;for(let P=0,L=M.length;P<L;P++)M[P]=0}function m(M){u(M,0)}function u(M,P){let L=r.newAttributes,V=r.enabledAttributes,B=r.attributeDivisors;L[M]=1,V[M]===0&&(i.enableVertexAttribArray(M),V[M]=1),B[M]!==P&&(i.vertexAttribDivisor(M,P),B[M]=P)}function _(){let M=r.newAttributes,P=r.enabledAttributes;for(let L=0,V=P.length;L<V;L++)P[L]!==M[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function v(M,P,L,V,B,q,D){D===!0?i.vertexAttribIPointer(M,P,L,B,q):i.vertexAttribPointer(M,P,L,V,B,q)}function y(M,P,L,V){x();let B=V.attributes,q=L.getAttributes(),D=P.defaultAttributeValues;for(let k in q){let U=q[k];if(U.location>=0){let X=B[k];if(X===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),X!==void 0){let Q=X.normalized,ie=X.itemSize,ee=e.get(X);if(ee===void 0)continue;let ge=ee.buffer,Be=ee.type,Pe=ee.bytesPerElement,$=Be===i.INT||Be===i.UNSIGNED_INT||X.gpuType===hl;if(X.isInterleavedBufferAttribute){let se=X.data,be=se.stride,Ne=X.offset;if(se.isInstancedInterleavedBuffer){for(let Re=0;Re<U.locationSize;Re++)u(U.location+Re,se.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Re=0;Re<U.locationSize;Re++)m(U.location+Re);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let Re=0;Re<U.locationSize;Re++)v(U.location+Re,ie/U.locationSize,Be,Q,be*Pe,(Ne+ie/U.locationSize*Re)*Pe,$)}else{if(X.isInstancedBufferAttribute){for(let se=0;se<U.locationSize;se++)u(U.location+se,X.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let se=0;se<U.locationSize;se++)m(U.location+se);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let se=0;se<U.locationSize;se++)v(U.location+se,ie/U.locationSize,Be,Q,ie*Pe,ie/U.locationSize*se*Pe,$)}}else if(D!==void 0){let Q=D[k];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(U.location,Q);break;case 3:i.vertexAttrib3fv(U.location,Q);break;case 4:i.vertexAttrib4fv(U.location,Q);break;default:i.vertexAttrib1fv(U.location,Q)}}}}_()}function T(){C();for(let M in n){let P=n[M];for(let L in P){let V=P[L];for(let B in V)h(V[B].object),delete V[B];delete P[L]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let L in P){let V=P[L];for(let B in V)h(V[B].object),delete V[B];delete P[L]}delete n[M.id]}function A(M){for(let P in n){let L=n[P];if(L[M.id]===void 0)continue;let V=L[M.id];for(let B in V)h(V[B].object),delete V[B];delete L[M.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function m1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function c(l,h,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function g1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Qn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==li&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:S}}function x1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new xn,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,v=_*4,y=u.clippingState||null;c.value=y,y=h(g,f,v,p);for(let T=0;T!==v;++T)y[T]=t[T];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let u=p+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<u)&&(m=new Float32Array(u));for(let v=0,y=p;v!==x;++v,y+=4)o.copy(d[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function _1(i){let e=new WeakMap;function t(o,a){return a===al?o.mapping=Ys:a===ll&&(o.mapping=Zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===al||a===ll)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Oa(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Xr=4,rd=[.125,.215,.35,.446,.526,.582],js=20,Th=new Ui,od=new Ge,Eh=null,Ah=0,Ch=0,Rh=!1,Qs=(1+Math.sqrt(5))/2,Wr=1/Qs,ad=[new z(-Qs,Wr,0),new z(Qs,Wr,0),new z(-Wr,0,Qs),new z(Wr,0,Qs),new z(0,Qs,-Wr),new z(0,Qs,Wr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],y1=new z,Zl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=y1}=r;Eh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eh,Ah,Ch),this._renderer.xr.enabled=Rh,e.scissorTest=!1,ql(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ys||e.mapping===Zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:ps,format:zn,colorSpace:Hs,depthBuffer:!1},s=ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v1(r)),this._blurMaterial=b1(r,e,t)}return s}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,Th)}_sceneToCubeUV(e,t,n,s,r){let c=new Jt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(od),d.toneMapping=Fi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new Nt({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new Mt(new cs,x),u=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,u=!0):(x.color.copy(od),u=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let T=this._cubeSize;ql(s,y*T,v>2?T:0,T,T),d.setRenderTarget(s),u&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ys||e.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ql(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Th)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ad[(s-r-1)%ad.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Mt(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*js-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):js;m>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${js}`);let u=[],_=0;for(let A=0;A<js;++A){let C=A/x,b=Math.exp(-C*C/2);u.push(b),A===0?_+=b:A<m&&(_+=2*b)}for(let A=0;A<u.length;A++)u[A]=u[A]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let y=this._sizeLods[s],T=3*y*(s>v-Xr?s-v+Xr:0),S=4*(this._cubeSize-y);ql(t,T,S,3*y,2*y),c.setRenderTarget(t),c.render(d,Th)}};function v1(i){let e=[],t=[],n=[],s=i,r=i-Xr+1+rd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Xr?c=rd[o-i+Xr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,u=1,_=new Float32Array(x*g*p),v=new Float32Array(m*g*p),y=new Float32Array(u*g*p);for(let S=0;S<p;S++){let A=S%3*2/3-1,C=S>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(b,x*g*S),v.set(f,m*g*S);let M=[S,S,S,S,S,S];y.set(M,u*g*S)}let T=new Vt;T.setAttribute("position",new An(_,x)),T.setAttribute("uv",new An(v,m)),T.setAttribute("faceIndex",new An(y,u)),e.push(T),s>Xr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ld(i,e,t){let n=new On(i,e,t);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ql(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function b1(i,e,t){let n=new Float32Array(js),s=new z(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function cd(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function hd(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Bh(){return`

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
	`}function M1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===al||c===ll,h=c===Ys||c===Zs;if(l||h){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Zl(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Zl(i)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function S1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Nr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function w1(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(d){let f=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let v=0,y=_.length;v<y;v+=3){let T=_[v+0],S=_[v+1],A=_[v+2];f.push(T,S,S,A,A,T)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let T=v+0,S=v+1,A=v+2;f.push(T,S,S,A,A,T)}}else return;let m=new(vh(f)?wo:So)(f,1);m.version=x;let u=r.get(d);u&&e.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function T1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function d(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)l(f[u]/o,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let u=0;for(let _=0;_<g;_++)u+=p[_]*x[_];t.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function E1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A1(i,e,t){let n=new WeakMap,s=new _t;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*T*4*d),A=new Mo(S,y,T,d);A.type=li,A.needsUpdate=!0;let C=v*4;for(let M=0;M<d;M++){let P=m[M],L=u[M],V=_[M],B=y*T*4*M;for(let q=0;q<P.count;q++){let D=q*C;p===!0&&(s.fromBufferAttribute(P,q),S[B+D+0]=s.x,S[B+D+1]=s.y,S[B+D+2]=s.z,S[B+D+3]=0),g===!0&&(s.fromBufferAttribute(L,q),S[B+D+4]=s.x,S[B+D+5]=s.y,S[B+D+6]=s.z,S[B+D+7]=0),x===!0&&(s.fromBufferAttribute(V,q),S[B+D+8]=s.x,S[B+D+9]=s.y,S[B+D+10]=s.z,S[B+D+11]=V.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new it(y,T)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function C1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Rd=new un,ud=new Co(1,1),Id=new Mo,Pd=new Fa,Ld=new Eo,fd=[],dd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function Zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fd[s];if(r===void 0&&(r=new Float32Array(s),fd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jl(i,e){let t=dd[e];t===void 0&&(t=new Int32Array(e),dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function R1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function D1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;gd.set(n),i.uniformMatrix2fv(this.addr,!1,gd),qt(t,n)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;md.set(n),i.uniformMatrix3fv(this.addr,!1,md),qt(t,n)}}function N1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;pd.set(n),i.uniformMatrix4fv(this.addr,!1,pd),qt(t,n)}}function F1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function W1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ud.compareFunction=xh,r=ud):r=Rd,t.setTexture2D(e||r,s)}function X1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Pd,s)}function q1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ld,s)}function Y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Id,s)}function Z1(i){switch(i){case 5126:return R1;case 35664:return I1;case 35665:return P1;case 35666:return L1;case 35674:return D1;case 35675:return U1;case 35676:return N1;case 5124:case 35670:return F1;case 35667:case 35671:return k1;case 35668:case 35672:return O1;case 35669:case 35673:return B1;case 5125:return z1;case 36294:return V1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}function J1(i,e){i.uniform1fv(this.addr,e)}function $1(i,e){let t=Zr(e,this.size,2);i.uniform2fv(this.addr,t)}function K1(i,e){let t=Zr(e,this.size,3);i.uniform3fv(this.addr,t)}function Q1(i,e){let t=Zr(e,this.size,4);i.uniform4fv(this.addr,t)}function j1(i,e){let t=Zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ex(i,e){let t=Zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tx(i,e){let t=Zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nx(i,e){i.uniform1iv(this.addr,e)}function ix(i,e){i.uniform2iv(this.addr,e)}function sx(i,e){i.uniform3iv(this.addr,e)}function rx(i,e){i.uniform4iv(this.addr,e)}function ox(i,e){i.uniform1uiv(this.addr,e)}function ax(i,e){i.uniform2uiv(this.addr,e)}function lx(i,e){i.uniform3uiv(this.addr,e)}function cx(i,e){i.uniform4uiv(this.addr,e)}function hx(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Rd,r[o])}function ux(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Pd,r[o])}function fx(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ld,r[o])}function dx(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Id,r[o])}function px(i){switch(i){case 5126:return J1;case 35664:return $1;case 35665:return K1;case 35666:return Q1;case 35674:return j1;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}var Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z1(t.type)}},Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=px(t.type)}},Dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function xd(i,e){i.seq.push(e),i.map[e.id]=e}function mx(i,e,t){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),o=Ih.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){xd(t,l===void 0?new Ph(a,i,e):new Lh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Dh(a),xd(t,d)),t=d}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);mx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function _d(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gx=37297,xx=0;function _x(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var yd=new Ke;function yx(i){ct._getMatrix(yd,ct.workingColorSpace,i);let e=`mat3( ${yd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case yo:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_x(i.getShaderSource(e),a)}else return r}function vx(i,e){let t=yx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bx(i,e){let t;switch(e){case kf:t="Linear";break;case Of:t="Reinhard";break;case Bf:t="Cineon";break;case zf:t="ACESFilmic";break;case Hf:t="AgX";break;case Gf:t="Neutral";break;case Vf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yl=new z;function Mx(){ct.getLuminanceCoefficients(Yl);let i=Yl.x.toFixed(4),e=Yl.y.toFixed(4),t=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function wx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wo(i){return i!==""}function bd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Md(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(Ex,Cx)}var Ax=new Map;function Cx(i,e){let t=nt[e];if(t===void 0){let n=Ax.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uh(t)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(i){return i.replace(Rx,Ix)}function Ix(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Px(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ja?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Lx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case Zs:e="ENVMAP_TYPE_CUBE";break;case Fo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zs&&(e="ENVMAP_MODE_REFRACTION"),e}function Ux(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oh:e="ENVMAP_BLENDING_MULTIPLY";break;case Nf:e="ENVMAP_BLENDING_MIX";break;case Ff:e="ENVMAP_BLENDING_ADD";break}return e}function Nx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Fx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Px(t),l=Lx(t),h=Dx(t),d=Ux(t),f=Nx(t),p=Sx(t),g=wx(r),x=s.createProgram(),m,u,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),u.length>0&&(u+=`
`)):(m=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),u=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,vx("linearToOutputTexel",t.outputColorSpace),Mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=Uh(o),o=bd(o,t),o=Md(o,t),a=Uh(a),a=bd(a,t),a=Md(a,t),o=Sd(o),a=Sd(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let v=_+m+o,y=_+u+a,T=_d(s,s.VERTEX_SHADER,v),S=_d(s,s.FRAGMENT_SHADER,y);s.attachShader(x,T),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",V=s.getShaderInfoLog(T)||"",B=s.getShaderInfoLog(S)||"",q=L.trim(),D=V.trim(),k=B.trim(),U=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,S);else{let Q=vd(s,T,"vertex"),ie=vd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+Q+`
`+ie)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(D===""||k==="")&&(X=!1);X&&(P.diagnostics={runnable:U,programLog:q,vertexShader:{log:D,prefix:m},fragmentShader:{log:k,prefix:u}})}s.deleteShader(T),s.deleteShader(S),C=new qr(s,x),b=Tx(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,gx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var kx=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fh(e),t.set(e,n)),n}},Fh=class{constructor(e){this.id=kx++,this.code=e,this.usedTimes=0}};function Ox(i,e,t,n,s,r,o){let a=new Or,c=new Nh,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,P,L,V){let B=L.fog,q=V.geometry,D=b.isMeshStandardMaterial?L.environment:null,k=(b.isMeshStandardMaterial?t:e).get(b.envMap||D),U=k&&k.mapping===Fo?k.image.height:null,X=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let Q=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ie=Q!==void 0?Q.length:0,ee=0;q.morphAttributes.position!==void 0&&(ee=1),q.morphAttributes.normal!==void 0&&(ee=2),q.morphAttributes.color!==void 0&&(ee=3);let ge,Be,Pe,$;if(X){let pt=ci[X];ge=pt.vertexShader,Be=pt.fragmentShader}else ge=b.vertexShader,Be=b.fragmentShader,c.update(b),Pe=c.getVertexShaderID(b),$=c.getFragmentShaderID(b);let se=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ne=V.isInstancedMesh===!0,Re=V.isBatchedMesh===!0,Xe=!!b.map,ae=!!b.matcap,R=!!k,W=!!b.aoMap,F=!!b.lightMap,Y=!!b.bumpMap,j=!!b.normalMap,ye=!!b.displacementMap,oe=!!b.emissiveMap,Ee=!!b.metalnessMap,ot=!!b.roughnessMap,dt=b.anisotropy>0,I=b.clearcoat>0,w=b.dispersion>0,G=b.iridescence>0,ne=b.sheen>0,le=b.transmission>0,K=dt&&!!b.anisotropyMap,_e=I&&!!b.clearcoatMap,ue=I&&!!b.clearcoatNormalMap,Ue=I&&!!b.clearcoatRoughnessMap,Fe=G&&!!b.iridescenceMap,de=G&&!!b.iridescenceThicknessMap,Te=ne&&!!b.sheenColorMap,Ye=ne&&!!b.sheenRoughnessMap,ke=!!b.specularMap,Se=!!b.specularColorMap,tt=!!b.specularIntensityMap,N=le&&!!b.transmissionMap,pe=le&&!!b.thicknessMap,ve=!!b.gradientMap,Ie=!!b.alphaMap,ce=b.alphaTest>0,re=!!b.alphaHash,De=!!b.extensions,Qe=Fi;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let Tt={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:ge,fragmentShader:Be,defines:b.defines,customVertexShaderID:Pe,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Re,batchingColor:Re&&V._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&V.instanceColor!==null,instancingMorph:Ne&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Hs,alphaToCoverage:!!b.alphaToCoverage,map:Xe,matcap:ae,envMap:R,envMapMode:R&&k.mapping,envMapCubeUVHeight:U,aoMap:W,lightMap:F,bumpMap:Y,normalMap:j,displacementMap:f&&ye,emissiveMap:oe,normalMapObjectSpace:j&&b.normalMapType===Yf,normalMapTangentSpace:j&&b.normalMapType===gh,metalnessMap:Ee,roughnessMap:ot,anisotropy:dt,anisotropyMap:K,clearcoat:I,clearcoatMap:_e,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ue,dispersion:w,iridescence:G,iridescenceMap:Fe,iridescenceThicknessMap:de,sheen:ne,sheenColorMap:Te,sheenRoughnessMap:Ye,specularMap:ke,specularColorMap:Se,specularIntensityMap:tt,transmission:le,transmissionMap:N,thicknessMap:pe,gradientMap:ve,opaque:b.transparent===!1&&b.blending===zs&&b.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ce,alphaHash:re,combine:b.combine,mapUv:Xe&&x(b.map.channel),aoMapUv:W&&x(b.aoMap.channel),lightMapUv:F&&x(b.lightMap.channel),bumpMapUv:Y&&x(b.bumpMap.channel),normalMapUv:j&&x(b.normalMap.channel),displacementMapUv:ye&&x(b.displacementMap.channel),emissiveMapUv:oe&&x(b.emissiveMap.channel),metalnessMapUv:Ee&&x(b.metalnessMap.channel),roughnessMapUv:ot&&x(b.roughnessMap.channel),anisotropyMapUv:K&&x(b.anisotropyMap.channel),clearcoatMapUv:_e&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&x(b.sheenRoughnessMap.channel),specularMapUv:ke&&x(b.specularMap.channel),specularColorMapUv:Se&&x(b.specularColorMap.channel),specularIntensityMapUv:tt&&x(b.specularIntensityMap.channel),transmissionMapUv:N&&x(b.transmissionMap.channel),thicknessMapUv:pe&&x(b.thicknessMap.channel),alphaMapUv:Ie&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(j||dt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!q.attributes.uv&&(Xe||Ie),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:V.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ee,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Xe&&b.map.isVideoTexture===!0&&ct.getTransfer(b.map.colorSpace)===gt,decodeVideoTextureEmissive:oe&&b.emissiveMap.isVideoTexture===!0&&ct.getTransfer(b.emissiveMap.colorSpace)===gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===kt,flipSided:b.side===fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:De&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&b.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function u(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=g[b.type],P;if(M){let L=ci[M];P=Wl.clone(L.uniforms)}else P=b.uniforms;return P}function T(b,M){let P;for(let L=0,V=h.length;L<V;L++){let B=h[L];if(B.cacheKey===M){P=B,++P.usedTimes;break}}return P===void 0&&(P=new Fx(i,M,b,r),h.push(P)),P}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:C}}function Bx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ed(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,p,g,x,m){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=x,u.group=m),e++,u}function a(d,f,p,g,x,m){let u=o(d,f,p,g,x,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):t.push(u)}function c(d,f,p,g,x,m){let u=o(d,f,p,g,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function l(d,f){t.length>1&&t.sort(d||zx),n.length>1&&n.sort(f||Td),s.length>1&&s.sort(f||Td)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Vx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ed,i.set(n,[o])):s>=r.length?(o=new Ed,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ge};break;case"SpotLight":t={position:new z,direction:new z,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wx=0;function Xx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qx(i){let e=new Hx,t=Gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new bt,o=new bt;function a(l){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,u=0,_=0,v=0,y=0,T=0,S=0,A=0;l.sort(Xx);for(let b=0,M=l.length;b<M;b++){let P=l[b],L=P.color,V=P.intensity,B=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=L.r*V,d+=L.g*V,f+=L.b*V;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],V);A++}else if(P.isDirectionalLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,U=t.get(P);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=P.shadow.matrix,_++}n.directional[p]=D,p++}else if(P.isSpotLight){let D=e.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(L).multiplyScalar(V),D.distance=B,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[x]=D;let k=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,k.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[x]=k.matrix,P.castShadow){let U=t.get(P);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=q,y++}x++}else if(P.isRectAreaLight){let D=e.get(P);D.color.copy(L).multiplyScalar(V),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=D,m++}else if(P.isPointLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let k=P.shadow,U=t.get(P);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,U.shadowCameraNear=k.camera.near,U.shadowCameraFar=k.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=D,g++}else if(P.isHemisphereLight){let D=e.get(P);D.skyColor.copy(P.color).multiplyScalar(V),D.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[u]=D,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==u||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=u,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=A,n.version=Wx++)}function c(l,h){let d=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let u=0,_=l.length;u<_;u++){let v=l[u];if(v.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Ad(i){let e=new qx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Yx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ad(i),e.set(s,[a])):r>=o.length?(a=new Ad(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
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
}`;function $x(i,e,t){let n=new zr,s=new it,r=new it,o=new _t,a=new Va({depthPacking:qf}),c=new Ha,l={},h=t.maxTextureSize,d={[Ti]:fn,[fn]:Ti,[kt]:kt},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Zx,fragmentShader:Jx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Mt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nh;let u=this.type;this.render=function(S,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ni),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let V=u!==ai&&this.type===ai,B=u===ai&&this.type!==ai;for(let q=0,D=S.length;q<D;q++){let k=S[q],U=k.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let X=U.getFrameExtents();if(s.multiply(X),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,U.mapSize.y=r.y)),U.map===null||V===!0||B===!0){let ie=this.type!==ai?{minFilter:_n,magFilter:_n}:{};U.map!==null&&U.map.dispose(),U.map=new On(s.x,s.y,ie),U.map.texture.name=k.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let Q=U.getViewportCount();for(let ie=0;ie<Q;ie++){let ee=U.getViewport(ie);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),L.viewport(o),U.updateMatrices(k,ie),n=U.getFrustum(),y(A,C,U.camera,k,this.type)}U.isPointLightShadow!==!0&&this.type===ai&&_(U,C),U.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,P)};function _(S,A){let C=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new On(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,C,p,x,null)}function v(S,A,C,b){let M=null,P=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=M.uuid,V=A.uuid,B=l[L];B===void 0&&(B={},l[L]=B);let q=B[V];q===void 0&&(q=M.clone(),B[V]=q,A.addEventListener("dispose",T)),M=q}if(M.visible=A.visible,M.wireframe=A.wireframe,b===ai?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=i.properties.get(M);L.light=C}return M}function y(S,A,C,b,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===ai)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let V=e.update(S),B=S.material;if(Array.isArray(B)){let q=V.groups;for(let D=0,k=q.length;D<k;D++){let U=q[D],X=B[U.materialIndex];if(X&&X.visible){let Q=v(S,X,b,M);S.onBeforeShadow(i,S,A,C,V,Q,U),i.renderBufferDirect(C,null,V,Q,S,U),S.onAfterShadow(i,S,A,C,V,Q,U)}}}else if(B.visible){let q=v(S,B,b,M);S.onBeforeShadow(i,S,A,C,V,q,null),i.renderBufferDirect(C,null,V,q,S,null),S.onAfterShadow(i,S,A,C,V,q,null)}}let L=S.children;for(let V=0,B=L.length;V<B;V++)y(L[V],A,C,b,M)}function T(S){S.target.removeEventListener("dispose",T);for(let C in l){let b=l[C],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Kx={[el]:tl,[nl]:rl,[il]:ol,[Vs]:sl,[tl]:el,[rl]:nl,[ol]:il,[sl]:Vs};function Qx(i,e){function t(){let N=!1,pe=new _t,ve=null,Ie=new _t(0,0,0,0);return{setMask:function(ce){ve!==ce&&!N&&(i.colorMask(ce,ce,ce,ce),ve=ce)},setLocked:function(ce){N=ce},setClear:function(ce,re,De,Qe,Tt){Tt===!0&&(ce*=Qe,re*=Qe,De*=Qe),pe.set(ce,re,De,Qe),Ie.equals(pe)===!1&&(i.clearColor(ce,re,De,Qe),Ie.copy(pe))},reset:function(){N=!1,ve=null,Ie.set(-1,0,0,0)}}}function n(){let N=!1,pe=!1,ve=null,Ie=null,ce=null;return{setReversed:function(re){if(pe!==re){let De=e.get("EXT_clip_control");re?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),pe=re;let Qe=ce;ce=null,this.setClear(Qe)}},getReversed:function(){return pe},setTest:function(re){re?se(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(re){ve!==re&&!N&&(i.depthMask(re),ve=re)},setFunc:function(re){if(pe&&(re=Kx[re]),Ie!==re){switch(re){case el:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=re}},setLocked:function(re){N=re},setClear:function(re){ce!==re&&(pe&&(re=1-re),i.clearDepth(re),ce=re)},reset:function(){N=!1,ve=null,Ie=null,ce=null,pe=!1}}}function s(){let N=!1,pe=null,ve=null,Ie=null,ce=null,re=null,De=null,Qe=null,Tt=null;return{setTest:function(pt){N||(pt?se(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(pt){pe!==pt&&!N&&(i.stencilMask(pt),pe=pt)},setFunc:function(pt,gi,ri){(ve!==pt||Ie!==gi||ce!==ri)&&(i.stencilFunc(pt,gi,ri),ve=pt,Ie=gi,ce=ri)},setOp:function(pt,gi,ri){(re!==pt||De!==gi||Qe!==ri)&&(i.stencilOp(pt,gi,ri),re=pt,De=gi,Qe=ri)},setLocked:function(pt){N=pt},setClear:function(pt){Tt!==pt&&(i.clearStencil(pt),Tt=pt)},reset:function(){N=!1,pe=null,ve=null,Ie=null,ce=null,re=null,De=null,Qe=null,Tt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,u=null,_=null,v=null,y=null,T=null,S=null,A=new Ge(0,0,0),C=0,b=!1,M=null,P=null,L=null,V=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,k=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=k>=2);let X=null,Q={},ie=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),ge=new _t().fromArray(ie),Be=new _t().fromArray(ee);function Pe(N,pe,ve,Ie){let ce=new Uint8Array(4),re=i.createTexture();i.bindTexture(N,re),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<ve;De++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(pe+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return re}let $={};$[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(Vs),Y(!1),j(th),se(i.CULL_FACE),W(Ni);function se(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function be(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ne(N,pe){return d[N]!==pe?(i.bindFramebuffer(N,pe),d[N]=pe,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=pe),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Re(N,pe){let ve=p,Ie=!1;if(N){ve=f.get(pe),ve===void 0&&(ve=[],f.set(pe,ve));let ce=N.textures;if(ve.length!==ce.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let re=0,De=ce.length;re<De;re++)ve[re]=i.COLOR_ATTACHMENT0+re;ve.length=ce.length,Ie=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(ve)}function Xe(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let ae={[ls]:i.FUNC_ADD,[_f]:i.FUNC_SUBTRACT,[yf]:i.FUNC_REVERSE_SUBTRACT};ae[vf]=i.MIN,ae[bf]=i.MAX;let R={[Mf]:i.ZERO,[Sf]:i.ONE,[wf]:i.SRC_COLOR,[Ra]:i.SRC_ALPHA,[If]:i.SRC_ALPHA_SATURATE,[Cf]:i.DST_COLOR,[Ef]:i.DST_ALPHA,[Tf]:i.ONE_MINUS_SRC_COLOR,[Ia]:i.ONE_MINUS_SRC_ALPHA,[Rf]:i.ONE_MINUS_DST_COLOR,[Af]:i.ONE_MINUS_DST_ALPHA,[Pf]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[Df]:i.CONSTANT_ALPHA,[Uf]:i.ONE_MINUS_CONSTANT_ALPHA};function W(N,pe,ve,Ie,ce,re,De,Qe,Tt,pt){if(N===Ni){x===!0&&(be(i.BLEND),x=!1);return}if(x===!1&&(se(i.BLEND),x=!0),N!==xf){if(N!==m||pt!==b){if((u!==ls||y!==ls)&&(i.blendEquation(i.FUNC_ADD),u=ls,y=ls),pt)switch(N){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ih:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ih:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,v=null,T=null,S=null,A.set(0,0,0),C=0,m=N,b=pt}return}ce=ce||pe,re=re||ve,De=De||Ie,(pe!==u||ce!==y)&&(i.blendEquationSeparate(ae[pe],ae[ce]),u=pe,y=ce),(ve!==_||Ie!==v||re!==T||De!==S)&&(i.blendFuncSeparate(R[ve],R[Ie],R[re],R[De]),_=ve,v=Ie,T=re,S=De),(Qe.equals(A)===!1||Tt!==C)&&(i.blendColor(Qe.r,Qe.g,Qe.b,Tt),A.copy(Qe),C=Tt),m=N,b=!1}function F(N,pe){N.side===kt?be(i.CULL_FACE):se(i.CULL_FACE);let ve=N.side===fn;pe&&(ve=!ve),Y(ve),N.blending===zs&&N.transparent===!1?W(Ni):W(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ie=N.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),oe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function j(N){N!==mf?(se(i.CULL_FACE),N!==P&&(N===th?i.cullFace(i.BACK):N===gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),P=N}function ye(N){N!==L&&(D&&i.lineWidth(N),L=N)}function oe(N,pe,ve){N?(se(i.POLYGON_OFFSET_FILL),(V!==pe||B!==ve)&&(i.polygonOffset(pe,ve),V=pe,B=ve)):be(i.POLYGON_OFFSET_FILL)}function Ee(N){N?se(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function ot(N){N===void 0&&(N=i.TEXTURE0+q-1),X!==N&&(i.activeTexture(N),X=N)}function dt(N,pe,ve){ve===void 0&&(X===null?ve=i.TEXTURE0+q-1:ve=X);let Ie=Q[ve];Ie===void 0&&(Ie={type:void 0,texture:void 0},Q[ve]=Ie),(Ie.type!==N||Ie.texture!==pe)&&(X!==ve&&(i.activeTexture(ve),X=ve),i.bindTexture(N,pe||$[N]),Ie.type=N,Ie.texture=pe)}function I(){let N=Q[X];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Fe(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(N){ge.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ge.copy(N))}function Ye(N){Be.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Be.copy(N))}function ke(N,pe){let ve=l.get(pe);ve===void 0&&(ve=new WeakMap,l.set(pe,ve));let Ie=ve.get(N);Ie===void 0&&(Ie=i.getUniformBlockIndex(pe,N.name),ve.set(N,Ie))}function Se(N,pe){let Ie=l.get(pe).get(N);c.get(pe)!==Ie&&(i.uniformBlockBinding(pe,Ie,N.__bindingPointIndex),c.set(pe,Ie))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,Q={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,u=null,_=null,v=null,y=null,T=null,S=null,A=new Ge(0,0,0),C=0,b=!1,M=null,P=null,L=null,V=null,B=null,ge.set(0,0,i.canvas.width,i.canvas.height),Be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:be,bindFramebuffer:Ne,drawBuffers:Re,useProgram:Xe,setBlending:W,setMaterial:F,setFlipSided:Y,setCullFace:j,setLineWidth:ye,setPolygonOffset:oe,setScissorTest:Ee,activeTexture:ot,bindTexture:dt,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:G,texImage2D:Fe,texImage3D:de,updateUBOMapping:ke,uniformBlockBinding:Se,texStorage2D:ue,texStorage3D:Ue,texSubImage2D:ne,texSubImage3D:le,compressedTexSubImage2D:K,compressedTexSubImage3D:_e,scissor:Te,viewport:Ye,reset:tt}}function jx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return p?new OffscreenCanvas(I,w):bo("canvas")}function x(I,w,G){let ne=1,le=dt(I);if((le.width>G||le.height>G)&&(ne=G/Math.max(le.width,le.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(ne*le.width),_e=Math.floor(ne*le.height);d===void 0&&(d=g(K,_e));let ue=w?g(K,_e):d;return ue.width=K,ue.height=_e,ue.getContext("2d").drawImage(I,0,0,K,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+K+"x"+_e+")."),ue}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function m(I){return I.generateMipmaps}function u(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,w,G,ne,le=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=w;if(w===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),w===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),w===i.RGBA){let _e=le?yo:ct.getTransfer(ne);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=_e===gt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(I,w){let G;return I?w===null||w===ds||w===Hr?G=i.DEPTH24_STENCIL8:w===li?G=i.DEPTH32F_STENCIL8:w===Vr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ds||w===Hr?G=i.DEPTH_COMPONENT24:w===li?G=i.DEPTH_COMPONENT32F:w===Vr&&(G=i.DEPTH_COMPONENT16),G}function T(I,w){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==_n&&I.minFilter!==jt?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function S(I){let w=I.target;w.removeEventListener("dispose",S),C(w),w.isVideoTexture&&h.delete(w)}function A(I){let w=I.target;w.removeEventListener("dispose",A),M(w)}function C(I){let w=n.get(I);if(w.__webglInit===void 0)return;let G=I.source,ne=f.get(G);if(ne){let le=ne[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&b(I),Object.keys(ne).length===0&&f.delete(G)}n.remove(I)}function b(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let G=I.source,ne=f.get(G);delete ne[w.__cacheKey],o.memory.textures--}function M(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let le=0;le<w.__webglFramebuffer[ne].length;le++)i.deleteFramebuffer(w.__webglFramebuffer[ne][le]);else i.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)i.deleteFramebuffer(w.__webglFramebuffer[ne]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=I.textures;for(let ne=0,le=G.length;ne<le;ne++){let K=n.get(G[ne]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(G[ne])}n.remove(I)}let P=0;function L(){P=0}function V(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function B(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function q(I,w){let G=n.get(I);if(I.isVideoTexture&&Ee(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let ne=I.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,I,w);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function D(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){$(G,I,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function k(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){$(G,I,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function U(I,w){let G=n.get(I);if(I.version>0&&G.__version!==I.version){se(G,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let X={[oi]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},Q={[_n]:i.NEAREST,[Wf]:i.NEAREST_MIPMAP_NEAREST,[ko]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[cl]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},ie={[Zf]:i.NEVER,[ed]:i.ALWAYS,[Jf]:i.LESS,[xh]:i.LEQUAL,[$f]:i.EQUAL,[jf]:i.GEQUAL,[Kf]:i.GREATER,[Qf]:i.NOTEQUAL};function ee(I,w){if(w.type===li&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===jt||w.magFilter===cl||w.magFilter===ko||w.magFilter===Bn||w.minFilter===jt||w.minFilter===cl||w.minFilter===ko||w.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,X[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,X[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,X[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Q[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Q[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ie[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==ko&&w.minFilter!==Bn||w.type===li&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ge(I,w){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",S));let ne=w.source,le=f.get(ne);le===void 0&&(le={},f.set(ne,le));let K=B(w);if(K!==I.__cacheKey){le[K]===void 0&&(le[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),le[K].usedTimes++;let _e=le[I.__cacheKey];_e!==void 0&&(le[I.__cacheKey].usedTimes--,_e.usedTimes===0&&b(w)),I.__cacheKey=K,I.__webglTexture=le[K].texture}return G}function Be(I,w,G){return Math.floor(Math.floor(I/G)/w)}function Pe(I,w,G,ne){let K=I.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,ne,w.data);else{K.sort((de,Te)=>de.start-Te.start);let _e=0;for(let de=1;de<K.length;de++){let Te=K[_e],Ye=K[de],ke=Te.start+Te.count,Se=Be(Ye.start,w.width,4),tt=Be(Te.start,w.width,4);Ye.start<=ke+1&&Se===tt&&Be(Ye.start+Ye.count-1,w.width,4)===Se?Te.count=Math.max(Te.count,Ye.start+Ye.count-Te.start):(++_e,K[_e]=Ye)}K.length=_e+1;let ue=i.getParameter(i.UNPACK_ROW_LENGTH),Ue=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let de=0,Te=K.length;de<Te;de++){let Ye=K[de],ke=Math.floor(Ye.start/4),Se=Math.ceil(Ye.count/4),tt=ke%w.width,N=Math.floor(ke/w.width),pe=Se,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,tt,N,pe,ve,G,ne,w.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function $(I,w,G){let ne=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=i.TEXTURE_3D);let le=ge(I,w),K=w.source;t.bindTexture(ne,I.__webglTexture,i.TEXTURE0+G);let _e=n.get(K);if(K.version!==_e.__version||le===!0){t.activeTexture(i.TEXTURE0+G);let ue=ct.getPrimaries(ct.workingColorSpace),Ue=w.colorSpace===ki?null:ct.getPrimaries(w.colorSpace),Fe=w.colorSpace===ki||ue===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let de=x(w.image,!1,s.maxTextureSize);de=ot(w,de);let Te=r.convert(w.format,w.colorSpace),Ye=r.convert(w.type),ke=v(w.internalFormat,Te,Ye,w.colorSpace,w.isVideoTexture);ee(ne,w);let Se,tt=w.mipmaps,N=w.isVideoTexture!==!0,pe=_e.__version===void 0||le===!0,ve=K.dataReady,Ie=T(w,de);if(w.isDepthTexture)ke=y(w.format===Gr,w.type),pe&&(N?t.texStorage2D(i.TEXTURE_2D,1,ke,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,ke,de.width,de.height,0,Te,Ye,null));else if(w.isDataTexture)if(tt.length>0){N&&pe&&t.texStorage2D(i.TEXTURE_2D,Ie,ke,tt[0].width,tt[0].height);for(let ce=0,re=tt.length;ce<re;ce++)Se=tt[ce],N?ve&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Se.width,Se.height,Te,Ye,Se.data):t.texImage2D(i.TEXTURE_2D,ce,ke,Se.width,Se.height,0,Te,Ye,Se.data);w.generateMipmaps=!1}else N?(pe&&t.texStorage2D(i.TEXTURE_2D,Ie,ke,de.width,de.height),ve&&Pe(w,de,Te,Ye)):t.texImage2D(i.TEXTURE_2D,0,ke,de.width,de.height,0,Te,Ye,de.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ke,tt[0].width,tt[0].height,de.depth);for(let ce=0,re=tt.length;ce<re;ce++)if(Se=tt[ce],w.format!==zn)if(Te!==null)if(N){if(ve)if(w.layerUpdates.size>0){let De=wh(Se.width,Se.height,w.format,w.type);for(let Qe of w.layerUpdates){let Tt=Se.data.subarray(Qe*De/Se.data.BYTES_PER_ELEMENT,(Qe+1)*De/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Qe,Se.width,Se.height,1,Te,Tt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Se.width,Se.height,de.depth,Te,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,ke,Se.width,Se.height,de.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Se.width,Se.height,de.depth,Te,Ye,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,ke,Se.width,Se.height,de.depth,0,Te,Ye,Se.data)}else{N&&pe&&t.texStorage2D(i.TEXTURE_2D,Ie,ke,tt[0].width,tt[0].height);for(let ce=0,re=tt.length;ce<re;ce++)Se=tt[ce],w.format!==zn?Te!==null?N?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Se.width,Se.height,Te,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,ke,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ve&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Se.width,Se.height,Te,Ye,Se.data):t.texImage2D(i.TEXTURE_2D,ce,ke,Se.width,Se.height,0,Te,Ye,Se.data)}else if(w.isDataArrayTexture)if(N){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ke,de.width,de.height,de.depth),ve)if(w.layerUpdates.size>0){let ce=wh(de.width,de.height,w.format,w.type);for(let re of w.layerUpdates){let De=de.data.subarray(re*ce/de.data.BYTES_PER_ELEMENT,(re+1)*ce/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,de.width,de.height,1,Te,Ye,De)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Te,Ye,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,de.width,de.height,de.depth,0,Te,Ye,de.data);else if(w.isData3DTexture)N?(pe&&t.texStorage3D(i.TEXTURE_3D,Ie,ke,de.width,de.height,de.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Te,Ye,de.data)):t.texImage3D(i.TEXTURE_3D,0,ke,de.width,de.height,de.depth,0,Te,Ye,de.data);else if(w.isFramebufferTexture){if(pe)if(N)t.texStorage2D(i.TEXTURE_2D,Ie,ke,de.width,de.height);else{let ce=de.width,re=de.height;for(let De=0;De<Ie;De++)t.texImage2D(i.TEXTURE_2D,De,ke,ce,re,0,Te,Ye,null),ce>>=1,re>>=1}}else if(tt.length>0){if(N&&pe){let ce=dt(tt[0]);t.texStorage2D(i.TEXTURE_2D,Ie,ke,ce.width,ce.height)}for(let ce=0,re=tt.length;ce<re;ce++)Se=tt[ce],N?ve&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Te,Ye,Se):t.texImage2D(i.TEXTURE_2D,ce,ke,Te,Ye,Se);w.generateMipmaps=!1}else if(N){if(pe){let ce=dt(de);t.texStorage2D(i.TEXTURE_2D,Ie,ke,ce.width,ce.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Ye,de)}else t.texImage2D(i.TEXTURE_2D,0,ke,Te,Ye,de);m(w)&&u(ne),_e.__version=K.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function se(I,w,G){if(w.image.length!==6)return;let ne=ge(I,w),le=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let K=n.get(le);if(le.version!==K.__version||ne===!0){t.activeTexture(i.TEXTURE0+G);let _e=ct.getPrimaries(ct.workingColorSpace),ue=w.colorSpace===ki?null:ct.getPrimaries(w.colorSpace),Ue=w.colorSpace===ki||_e===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Fe=w.isCompressedTexture||w.image[0].isCompressedTexture,de=w.image[0]&&w.image[0].isDataTexture,Te=[];for(let re=0;re<6;re++)!Fe&&!de?Te[re]=x(w.image[re],!0,s.maxCubemapSize):Te[re]=de?w.image[re].image:w.image[re],Te[re]=ot(w,Te[re]);let Ye=Te[0],ke=r.convert(w.format,w.colorSpace),Se=r.convert(w.type),tt=v(w.internalFormat,ke,Se,w.colorSpace),N=w.isVideoTexture!==!0,pe=K.__version===void 0||ne===!0,ve=le.dataReady,Ie=T(w,Ye);ee(i.TEXTURE_CUBE_MAP,w);let ce;if(Fe){N&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,tt,Ye.width,Ye.height);for(let re=0;re<6;re++){ce=Te[re].mipmaps;for(let De=0;De<ce.length;De++){let Qe=ce[De];w.format!==zn?ke!==null?N?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,Qe.width,Qe.height,ke,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,tt,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,Qe.width,Qe.height,ke,Se,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,tt,Qe.width,Qe.height,0,ke,Se,Qe.data)}}}else{if(ce=w.mipmaps,N&&pe){ce.length>0&&Ie++;let re=dt(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,tt,re.width,re.height)}for(let re=0;re<6;re++)if(de){N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Te[re].width,Te[re].height,ke,Se,Te[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,tt,Te[re].width,Te[re].height,0,ke,Se,Te[re].data);for(let De=0;De<ce.length;De++){let Tt=ce[De].image[re].image;N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,Tt.width,Tt.height,ke,Se,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,tt,Tt.width,Tt.height,0,ke,Se,Tt.data)}}else{N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ke,Se,Te[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,tt,ke,Se,Te[re]);for(let De=0;De<ce.length;De++){let Qe=ce[De];N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,ke,Se,Qe.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,tt,ke,Se,Qe.image[re])}}}m(w)&&u(i.TEXTURE_CUBE_MAP),K.__version=le.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function be(I,w,G,ne,le,K){let _e=r.convert(G.format,G.colorSpace),ue=r.convert(G.type),Ue=v(G.internalFormat,_e,ue,G.colorSpace),Fe=n.get(w),de=n.get(G);if(de.__renderTarget=w,!Fe.__hasExternalTextures){let Te=Math.max(1,w.width>>K),Ye=Math.max(1,w.height>>K);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,K,Ue,Te,Ye,w.depth,0,_e,ue,null):t.texImage2D(le,K,Ue,Te,Ye,0,_e,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),oe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,le,de.__webglTexture,0,ye(w)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,le,de.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(I,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let ne=w.depthTexture,le=ne&&ne.isDepthTexture?ne.type:null,K=y(w.stencilBuffer,le),_e=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=ye(w);oe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,K,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,I)}else{let ne=w.textures;for(let le=0;le<ne.length;le++){let K=ne[le],_e=r.convert(K.format,K.colorSpace),ue=r.convert(K.type),Ue=v(K.internalFormat,_e,ue,K.colorSpace),Fe=ye(w);G&&oe(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ue,w.width,w.height):oe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Ue,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(w.depthTexture);ne.__renderTarget=w,(!ne.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);let le=ne.__webglTexture,K=ye(w);if(w.depthTexture.format===Ur)oe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(w.depthTexture.format===Gr)oe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Xe(I){let w=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ne=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ne){let le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ne.removeEventListener("dispose",le)};ne.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=ne}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let ne=I.texture.mipmaps;ne&&ne.length>0?Re(w.__webglFramebuffer[0],I):Re(w.__webglFramebuffer,I)}else if(G){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]===void 0)w.__webglDepthbuffer[ne]=i.createRenderbuffer(),Ne(w.__webglDepthbuffer[ne],I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,K)}}else{let ne=I.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ne(w.__webglDepthbuffer,I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(I,w,G){let ne=n.get(I);w!==void 0&&be(ne.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Xe(I)}function R(I){let w=I.texture,G=n.get(I),ne=n.get(w);I.addEventListener("dispose",A);let le=I.textures,K=I.isWebGLCubeRenderTarget===!0,_e=le.length>1;if(_e||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=w.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[ue]=[];for(let Ue=0;Ue<w.mipmaps.length;Ue++)G.__webglFramebuffer[ue][Ue]=i.createFramebuffer()}else G.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let ue=0;ue<w.mipmaps.length;ue++)G.__webglFramebuffer[ue]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_e)for(let ue=0,Ue=le.length;ue<Ue;ue++){let Fe=n.get(le[ue]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&oe(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ue=0;ue<le.length;ue++){let Ue=le[ue];G.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ue]);let Fe=r.convert(Ue.format,Ue.colorSpace),de=r.convert(Ue.type),Te=v(Ue.internalFormat,Fe,de,Ue.colorSpace,I.isXRRenderTarget===!0),Ye=ye(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Te,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,G.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),ee(i.TEXTURE_CUBE_MAP,w);for(let ue=0;ue<6;ue++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)be(G.__webglFramebuffer[ue][Ue],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue);else be(G.__webglFramebuffer[ue],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(w)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let ue=0,Ue=le.length;ue<Ue;ue++){let Fe=le[ue],de=n.get(Fe),Te=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Te=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,de.__webglTexture),ee(Te,Fe),be(G.__webglFramebuffer,I,Fe,i.COLOR_ATTACHMENT0+ue,Te,0),m(Fe)&&u(Te)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ne.__webglTexture),ee(ue,w),w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)be(G.__webglFramebuffer[Ue],I,w,i.COLOR_ATTACHMENT0,ue,Ue);else be(G.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,ue,0);m(w)&&u(ue),t.unbindTexture()}I.depthBuffer&&Xe(I)}function W(I){let w=I.textures;for(let G=0,ne=w.length;G<ne;G++){let le=w[G];if(m(le)){let K=_(I),_e=n.get(le).__webglTexture;t.bindTexture(K,_e),u(K),t.unbindTexture()}}}let F=[],Y=[];function j(I){if(I.samples>0){if(oe(I)===!1){let w=I.textures,G=I.width,ne=I.height,le=i.COLOR_BUFFER_BIT,K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(I),ue=w.length>1;if(ue)for(let Fe=0;Fe<w.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let Ue=I.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Fe]);let de=n.get(w[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,G,ne,0,0,G,ne,le,i.NEAREST),c===!0&&(F.length=0,Y.length=0,F.push(i.COLOR_ATTACHMENT0+Fe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(F.push(K),Y.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Y)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,F))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Fe=0;Fe<w.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Fe]);let de=n.get(w[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ye(I){return Math.min(s.maxSamples,I.samples)}function oe(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ee(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function ot(I,w){let G=I.colorSpace,ne=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Hs&&G!==ki&&(ct.getTransfer(G)===gt?(ne!==zn||le!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function dt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=D,this.setTexture3D=k,this.setTextureCube=U,this.rebindTextures=ae,this.setupRenderTarget=R,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=oe}function e_(i,e){function t(n,s=ki){let r,o=ct.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ch)return i.BYTE;if(n===hh)return i.SHORT;if(n===Vr)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===ds)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===ps)return i.HALF_FLOAT;if(n===dh)return i.ALPHA;if(n===ph)return i.RGB;if(n===zn)return i.RGBA;if(n===Ur)return i.DEPTH_COMPONENT;if(n===Gr)return i.DEPTH_STENCIL;if(n===Oo)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===mh)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===Bo||n===zo||n===Vo||n===Ho)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===bl||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===bl)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sl||n===wl||n===Tl||n===El||n===Al||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Ol||n===Bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Vl||n===Hl||n===Gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rn({vertexShader:t_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends Ei{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new kh,u={},_=t.getContextAttributes(),v=null,y=null,T=[],S=[],A=new it,C=null,b=new Jt;b.viewport=new _t;let M=new Jt;M.viewport=new _t;let P=[b,M],L=new Qa,V=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=T[$];return se===void 0&&(se=new Br,T[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=T[$];return se===void 0&&(se=new Br,T[$]=se),se.getGripSpace()},this.getHand=function($){let se=T[$];return se===void 0&&(se=new Br,T[$]=se),se.getHandSpace()};function q($){let se=S.indexOf($.inputSource);if(se===-1)return;let be=T[se];be!==void 0&&(be.update($.inputSource,$.frame,l||o),be.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",k);for(let $=0;$<T.length;$++){let se=S[$];se!==null&&(S[$]=null,T[$].disconnect(se))}V=null,B=null,m.reset();for(let $ in u)delete u[$];e.setRenderTarget(v),p=null,f=null,d=null,s=null,y=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",D),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ne=null,Re=null;_.depth&&(Re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=_.stencil?Gr:Ur,Ne=_.stencil?Hr:ds);let Xe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new On(f.textureWidth,f.textureHeight,{format:zn,type:Qn,depthTexture:new Co(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new On(p.framebufferWidth,p.framebufferHeight,{format:zn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k($){for(let se=0;se<$.removed.length;se++){let be=$.removed[se],Ne=S.indexOf(be);Ne>=0&&(S[Ne]=null,T[Ne].disconnect(be))}for(let se=0;se<$.added.length;se++){let be=$.added[se],Ne=S.indexOf(be);if(Ne===-1){for(let Xe=0;Xe<T.length;Xe++)if(Xe>=S.length){S.push(be),Ne=Xe;break}else if(S[Xe]===null){S[Xe]=be,Ne=Xe;break}if(Ne===-1)break}let Re=T[Ne];Re&&Re.connect(be)}}let U=new z,X=new z;function Q($,se,be){U.setFromMatrixPosition(se.matrixWorld),X.setFromMatrixPosition(be.matrixWorld);let Ne=U.distanceTo(X),Re=se.projectionMatrix.elements,Xe=be.projectionMatrix.elements,ae=Re[14]/(Re[10]-1),R=Re[14]/(Re[10]+1),W=(Re[9]+1)/Re[5],F=(Re[9]-1)/Re[5],Y=(Re[8]-1)/Re[0],j=(Xe[8]+1)/Xe[0],ye=ae*Y,oe=ae*j,Ee=Ne/(-Y+j),ot=Ee*-Y;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ot),$.translateZ(Ee),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Re[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let dt=ae+Ee,I=R+Ee,w=ye-ot,G=oe+(Ne-ot),ne=W*R/I*dt,le=F*R/I*dt;$.projectionMatrix.makePerspective(w,G,ne,le,dt,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ie($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,be=$.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(be=m.depthFar)),L.near=M.near=b.near=se,L.far=M.far=b.far=be,(V!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,B=L.far),L.layers.mask=$.layers.mask|6,b.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let Ne=$.parent,Re=L.cameras;ie(L,Ne);for(let Xe=0;Xe<Re.length;Xe++)ie(Re[Xe],Ne);Re.length===2?Q(L,b,M):L.projectionMatrix.copy(b.projectionMatrix),ee($,L,Ne)};function ee($,se,be){be===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(be.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Da*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function($){return u[$]};let ge=null;function Be($,se){if(h=se.getViewerPose(l||o),g=se,h!==null){let be=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ne=!1;be.length!==L.cameras.length&&(L.cameras.length=0,Ne=!0);for(let R=0;R<be.length;R++){let W=be[R],F=null;if(p!==null)F=p.getViewport(W);else{let j=d.getViewSubImage(f,W);F=j.viewport,R===0&&(e.setRenderTargetTextures(y,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(y))}let Y=P[R];Y===void 0&&(Y=new Jt,Y.layers.enable(R),Y.viewport=new _t,P[R]=Y),Y.matrix.fromArray(W.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(W.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(F.x,F.y,F.width,F.height),R===0&&(L.matrix.copy(Y.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ne===!0&&L.cameras.push(Y)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let R=d.getDepthInformation(be[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let R=0;R<be.length;R++){let W=be[R].camera;if(W){let F=u[W];F||(F=new Ro,u[W]=F);let Y=d.getCameraImage(W);F.sourceTexture=Y}}}}for(let be=0;be<T.length;be++){let Ne=S[be],Re=T[be];Ne!==null&&Re!==void 0&&Re.update(Ne,se,l||o)}ge&&ge($,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let Pe=new Cd;Pe.setAnimationLoop(Be),this.setAnimationLoop=function($){ge=$},this.dispose=function(){}}},Ks=new $n,i_=new bt;function s_(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,bh(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,_,v,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,y)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,_,v):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===fn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===fn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let _=e.get(u),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,Ks.copy(y),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),m.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(Ks)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,_,v){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*_,m.scale.value=v*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,_){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===fn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let _=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(_,T);let S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function h(_){let v=d();_.__bindingPointIndex=v;let y=i.createBuffer(),T=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,A=y.length;S<A;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=C.length;b<M;b++){let P=C[b];if(p(P,S,b,T)===!0){let L=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],B=0;for(let q=0;q<V.length;q++){let D=V[q],k=x(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,L+B,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,B),B+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,v,y,T){let S=_.value,A=v+"_"+y;if(T[A]===void 0)return typeof S=="number"||typeof S=="boolean"?T[A]=S:T[A]=S.clone(),!0;{let C=T[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return T[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(_){let v=_.uniforms,y=0,T=16;for(let A=0,C=v.length;A<C;A++){let b=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,P=b.length;M<P;M++){let L=b[M],V=Array.isArray(L.value)?L.value:[L.value];for(let B=0,q=V.length;B<q;B++){let D=V[B],k=x(D),U=y%T,X=U%k.boundary,Q=U+X;y+=X,Q!==0&&T-Q<k.storage&&(y+=T-Q),L.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=k.storage}}}let S=y%T;return S>0&&(y+=T-S),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Yr=class{constructor(e={}){let{canvas:t=td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=zt;let S=0,A=0,C=null,b=-1,M=null,P=new _t,L=new _t,V=null,B=new Ge(0),q=0,D=t.width,k=t.height,U=1,X=null,Q=null,ie=new _t(0,0,D,k),ee=new _t(0,0,D,k),ge=!1,Be=new zr,Pe=!1,$=!1,se=new bt,be=new z,Ne=new _t,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function ae(){return C===null?U:1}let R=n;function W(E,O){return t.getContext(E,O)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ce,!1),R===null){let O="webgl2";if(R=W(O,E),R===null)throw W(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let F,Y,j,ye,oe,Ee,ot,dt,I,w,G,ne,le,K,_e,ue,Ue,Fe,de,Te,Ye,ke,Se,tt;function N(){F=new S1(R),F.init(),ke=new e_(R,F),Y=new g1(R,F,e,ke),j=new Qx(R,F),Y.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),ye=new E1(R),oe=new Bx,Ee=new jx(R,F,j,oe,Y,ke,ye),ot=new _1(y),dt=new M1(y),I=new L0(R),Se=new p1(R,I),w=new w1(R,I,ye,Se),G=new C1(R,w,I,ye),de=new A1(R,Y,Ee),ue=new x1(oe),ne=new Ox(y,ot,dt,F,Y,Se,ue),le=new s_(y,oe),K=new Vx,_e=new Yx(F),Fe=new d1(y,ot,dt,j,G,p,c),Ue=new $x(y,G,Y),tt=new r_(R,ye,Y,j),Te=new m1(R,F,ye),Ye=new T1(R,F,ye),ye.programs=ne.programs,y.capabilities=Y,y.extensions=F,y.properties=oe,y.renderLists=K,y.shadowMap=Ue,y.state=j,y.info=ye}N();let pe=new Oh(y,R);this.xr=pe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=F.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=F.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(D,k,!1))},this.getSize=function(E){return E.set(D,k)},this.setSize=function(E,O,Z=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,k=O,t.width=Math.floor(E*U),t.height=Math.floor(O*U),Z===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(D*U,k*U).floor()},this.setDrawingBufferSize=function(E,O,Z){D=E,k=O,U=Z,t.width=Math.floor(E*Z),t.height=Math.floor(O*Z),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ie)},this.setViewport=function(E,O,Z,J){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,O,Z,J),j.viewport(P.copy(ie).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(ee)},this.setScissor=function(E,O,Z,J){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,O,Z,J),j.scissor(L.copy(ee).multiplyScalar(U).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(E){j.setScissorTest(ge=E)},this.setOpaqueSort=function(E){X=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Z=!0){let J=0;if(E){let H=!1;if(C!==null){let he=C.texture.format;H=he===ml||he===pl||he===dl}if(H){let he=C.texture.type,we=he===Qn||he===ds||he===Vr||he===Hr||he===ul||he===fl,Le=Fe.getClearColor(),Ce=Fe.getClearAlpha(),qe=Le.r,Ze=Le.g,ze=Le.b;we?(g[0]=qe,g[1]=Ze,g[2]=ze,g[3]=Ce,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=qe,x[1]=Ze,x[2]=ze,x[3]=Ce,R.clearBufferiv(R.COLOR,0,x))}else J|=R.COLOR_BUFFER_BIT}O&&(J|=R.DEPTH_BUFFER_BIT),Z&&(J|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Fe.dispose(),K.dispose(),_e.dispose(),oe.dispose(),ot.dispose(),dt.dispose(),G.dispose(),Se.dispose(),tt.dispose(),ne.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",ri),pe.removeEventListener("sessionend",cu),Es.stop()};function ve(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=ye.autoReset,O=Ue.enabled,Z=Ue.autoUpdate,J=Ue.needsUpdate,H=Ue.type;N(),ye.autoReset=E,Ue.enabled=O,Ue.autoUpdate=Z,Ue.needsUpdate=J,Ue.type=H}function ce(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function re(E){let O=E.target;O.removeEventListener("dispose",re),De(O)}function De(E){Qe(E),oe.remove(E)}function Qe(E){let O=oe.get(E).programs;O!==void 0&&(O.forEach(function(Z){ne.releaseProgram(Z)}),E.isShaderMaterial&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Z,J,H,he){O===null&&(O=Re);let we=H.isMesh&&H.matrixWorld.determinant()<0,Le=Fp(E,O,Z,J,H);j.setMaterial(J,we);let Ce=Z.index,qe=1;if(J.wireframe===!0){if(Ce=w.getWireframeAttribute(Z),Ce===void 0)return;qe=2}let Ze=Z.drawRange,ze=Z.attributes.position,at=Ze.start*qe,xt=(Ze.start+Ze.count)*qe;he!==null&&(at=Math.max(at,he.start*qe),xt=Math.min(xt,(he.start+he.count)*qe)),Ce!==null?(at=Math.max(at,0),xt=Math.min(xt,Ce.count)):ze!=null&&(at=Math.max(at,0),xt=Math.min(xt,ze.count));let Ut=xt-at;if(Ut<0||Ut===1/0)return;Se.setup(H,J,Le,Z,Ce);let Et,vt=Te;if(Ce!==null&&(Et=I.get(Ce),vt=Ye,vt.setIndex(Et)),H.isMesh)J.wireframe===!0?(j.setLineWidth(J.wireframeLinewidth*ae()),vt.setMode(R.LINES)):vt.setMode(R.TRIANGLES);else if(H.isLine){let He=J.linewidth;He===void 0&&(He=1),j.setLineWidth(He*ae()),H.isLineSegments?vt.setMode(R.LINES):H.isLineLoop?vt.setMode(R.LINE_LOOP):vt.setMode(R.LINE_STRIP)}else H.isPoints?vt.setMode(R.POINTS):H.isSprite&&vt.setMode(R.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))vt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let He=H._multiDrawStarts,Rt=H._multiDrawCounts,ht=H._multiDrawCount,vn=Ce?I.get(Ce).bytesPerElement:1,mr=oe.get(J).currentProgram.getUniforms();for(let bn=0;bn<ht;bn++)mr.setValue(R,"_gl_DrawID",bn),vt.render(He[bn]/vn,Rt[bn])}else if(H.isInstancedMesh)vt.renderInstances(at,Ut,H.count);else if(Z.isInstancedBufferGeometry){let He=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Rt=Math.min(Z.instanceCount,He);vt.renderInstances(at,Ut,Rt)}else vt.render(at,Ut)};function Tt(E,O,Z){E.transparent===!0&&E.side===kt&&E.forceSinglePass===!1?(E.side=fn,E.needsUpdate=!0,ra(E,O,Z),E.side=Ti,E.needsUpdate=!0,ra(E,O,Z),E.side=kt):ra(E,O,Z)}this.compile=function(E,O,Z=null){Z===null&&(Z=E),u=_e.get(Z),u.init(O),v.push(u),Z.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),E!==Z&&E.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),u.setupLights();let J=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let he=H.material;if(he)if(Array.isArray(he))for(let we=0;we<he.length;we++){let Le=he[we];Tt(Le,Z,H),J.add(Le)}else Tt(he,Z,H),J.add(he)}),u=v.pop(),J},this.compileAsync=function(E,O,Z=null){let J=this.compile(E,O,Z);return new Promise(H=>{function he(){if(J.forEach(function(we){oe.get(we).currentProgram.isReady()&&J.delete(we)}),J.size===0){H(E);return}setTimeout(he,10)}F.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let pt=null;function gi(E){pt&&pt(E)}function ri(){Es.stop()}function cu(){Es.start()}let Es=new Cd;Es.setAnimationLoop(gi),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(E){pt=E,pe.setAnimationLoop(E),E===null?Es.stop():Es.start()},pe.addEventListener("sessionstart",ri),pe.addEventListener("sessionend",cu),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(O),O=pe.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,O,C),u=_e.get(E,v.length),u.init(O),v.push(u),se.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Be.setFromProjectionMatrix(se,Jn,O.reversedDepth),$=this.localClippingEnabled,Pe=ue.init(this.clippingPlanes,$),m=K.get(E,_.length),m.init(),_.push(m),pe.enabled===!0&&pe.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&dc(he,O,-1/0,y.sortObjects)}dc(E,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(X,Q),Xe=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Xe&&Fe.addToRenderList(m,E),this.info.render.frame++,Pe===!0&&ue.beginShadows();let Z=u.state.shadowsArray;Ue.render(Z,E,O),Pe===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,H=m.transmissive;if(u.setupLights(),O.isArrayCamera){let he=O.cameras;if(H.length>0)for(let we=0,Le=he.length;we<Le;we++){let Ce=he[we];uu(J,H,E,Ce)}Xe&&Fe.render(E);for(let we=0,Le=he.length;we<Le;we++){let Ce=he[we];hu(m,E,Ce,Ce.viewport)}}else H.length>0&&uu(J,H,E,O),Xe&&Fe.render(E),hu(m,E,O);C!==null&&A===0&&(Ee.updateMultisampleRenderTarget(C),Ee.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,O),Se.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(u=v[v.length-1],Pe===!0&&ue.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function dc(E,O,Z,J){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Be.intersectsSprite(E)){J&&Ne.setFromMatrixPosition(E.matrixWorld).applyMatrix4(se);let we=G.update(E),Le=E.material;Le.visible&&m.push(E,we,Le,Z,Ne.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Be.intersectsObject(E))){let we=G.update(E),Le=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ne.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ne.copy(we.boundingSphere.center)),Ne.applyMatrix4(E.matrixWorld).applyMatrix4(se)),Array.isArray(Le)){let Ce=we.groups;for(let qe=0,Ze=Ce.length;qe<Ze;qe++){let ze=Ce[qe],at=Le[ze.materialIndex];at&&at.visible&&m.push(E,we,at,Z,Ne.z,ze)}}else Le.visible&&m.push(E,we,Le,Z,Ne.z,null)}}let he=E.children;for(let we=0,Le=he.length;we<Le;we++)dc(he[we],O,Z,J)}function hu(E,O,Z,J){let H=E.opaque,he=E.transmissive,we=E.transparent;u.setupLightsView(Z),Pe===!0&&ue.setGlobalState(y.clippingPlanes,Z),J&&j.viewport(P.copy(J)),H.length>0&&sa(H,O,Z),he.length>0&&sa(he,O,Z),we.length>0&&sa(we,O,Z),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function uu(E,O,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[J.id]===void 0&&(u.state.transmissionRenderTarget[J.id]=new On(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?ps:Qn,minFilter:Bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let he=u.state.transmissionRenderTarget[J.id],we=J.viewport||P;he.setSize(we.z*y.transmissionResolutionScale,we.w*y.transmissionResolutionScale);let Le=y.getRenderTarget(),Ce=y.getActiveCubeFace(),qe=y.getActiveMipmapLevel();y.setRenderTarget(he),y.getClearColor(B),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),Xe&&Fe.render(Z);let Ze=y.toneMapping;y.toneMapping=Fi;let ze=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),u.setupLightsView(J),Pe===!0&&ue.setGlobalState(y.clippingPlanes,J),sa(E,Z,J),Ee.updateMultisampleRenderTarget(he),Ee.updateRenderTargetMipmap(he),F.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let xt=0,Ut=O.length;xt<Ut;xt++){let Et=O[xt],vt=Et.object,He=Et.geometry,Rt=Et.material,ht=Et.group;if(Rt.side===kt&&vt.layers.test(J.layers)){let vn=Rt.side;Rt.side=fn,Rt.needsUpdate=!0,fu(vt,Z,J,He,Rt,ht),Rt.side=vn,Rt.needsUpdate=!0,at=!0}}at===!0&&(Ee.updateMultisampleRenderTarget(he),Ee.updateRenderTargetMipmap(he))}y.setRenderTarget(Le,Ce,qe),y.setClearColor(B,q),ze!==void 0&&(J.viewport=ze),y.toneMapping=Ze}function sa(E,O,Z){let J=O.isScene===!0?O.overrideMaterial:null;for(let H=0,he=E.length;H<he;H++){let we=E[H],Le=we.object,Ce=we.geometry,qe=we.group,Ze=we.material;Ze.allowOverride===!0&&J!==null&&(Ze=J),Le.layers.test(Z.layers)&&fu(Le,O,Z,Ce,Ze,qe)}}function fu(E,O,Z,J,H,he){E.onBeforeRender(y,O,Z,J,H,he),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(y,O,Z,J,E,he),H.transparent===!0&&H.side===kt&&H.forceSinglePass===!1?(H.side=fn,H.needsUpdate=!0,y.renderBufferDirect(Z,O,J,H,E,he),H.side=Ti,H.needsUpdate=!0,y.renderBufferDirect(Z,O,J,H,E,he),H.side=kt):y.renderBufferDirect(Z,O,J,H,E,he),E.onAfterRender(y,O,Z,J,H,he)}function ra(E,O,Z){O.isScene!==!0&&(O=Re);let J=oe.get(E),H=u.state.lights,he=u.state.shadowsArray,we=H.state.version,Le=ne.getParameters(E,H.state,he,O,Z),Ce=ne.getProgramCacheKey(Le),qe=J.programs;J.environment=E.isMeshStandardMaterial?O.environment:null,J.fog=O.fog,J.envMap=(E.isMeshStandardMaterial?dt:ot).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",re),qe=new Map,J.programs=qe);let Ze=qe.get(Ce);if(Ze!==void 0){if(J.currentProgram===Ze&&J.lightsStateVersion===we)return pu(E,Le),Ze}else Le.uniforms=ne.getUniforms(E),E.onBeforeCompile(Le,y),Ze=ne.acquireProgram(Le,Ce),qe.set(Ce,Ze),J.uniforms=Le.uniforms;let ze=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ze.clippingPlanes=ue.uniform),pu(E,Le),J.needsLights=Op(E),J.lightsStateVersion=we,J.needsLights&&(ze.ambientLightColor.value=H.state.ambient,ze.lightProbe.value=H.state.probe,ze.directionalLights.value=H.state.directional,ze.directionalLightShadows.value=H.state.directionalShadow,ze.spotLights.value=H.state.spot,ze.spotLightShadows.value=H.state.spotShadow,ze.rectAreaLights.value=H.state.rectArea,ze.ltc_1.value=H.state.rectAreaLTC1,ze.ltc_2.value=H.state.rectAreaLTC2,ze.pointLights.value=H.state.point,ze.pointLightShadows.value=H.state.pointShadow,ze.hemisphereLights.value=H.state.hemi,ze.directionalShadowMap.value=H.state.directionalShadowMap,ze.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ze.spotShadowMap.value=H.state.spotShadowMap,ze.spotLightMatrix.value=H.state.spotLightMatrix,ze.spotLightMap.value=H.state.spotLightMap,ze.pointShadowMap.value=H.state.pointShadowMap,ze.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=Ze,J.uniformsList=null,Ze}function du(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=qr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function pu(E,O){let Z=oe.get(E);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Fp(E,O,Z,J,H){O.isScene!==!0&&(O=Re),Ee.resetTextureUnits();let he=O.fog,we=J.isMeshStandardMaterial?O.environment:null,Le=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Hs,Ce=(J.isMeshStandardMaterial?dt:ot).get(J.envMap||we),qe=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ze=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ze=!!Z.morphAttributes.position,at=!!Z.morphAttributes.normal,xt=!!Z.morphAttributes.color,Ut=Fi;J.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ut=y.toneMapping);let Et=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vt=Et!==void 0?Et.length:0,He=oe.get(J),Rt=u.state.lights;if(Pe===!0&&($===!0||E!==M)){let ln=E===M&&J.id===b;ue.setState(J,E,ln)}let ht=!1;J.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Rt.state.version||He.outputColorSpace!==Le||H.isBatchedMesh&&He.batching===!1||!H.isBatchedMesh&&He.batching===!0||H.isBatchedMesh&&He.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&He.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&He.instancing===!1||!H.isInstancedMesh&&He.instancing===!0||H.isSkinnedMesh&&He.skinning===!1||!H.isSkinnedMesh&&He.skinning===!0||H.isInstancedMesh&&He.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&He.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&He.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&He.instancingMorph===!1&&H.morphTexture!==null||He.envMap!==Ce||J.fog===!0&&He.fog!==he||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ue.numPlanes||He.numIntersection!==ue.numIntersection)||He.vertexAlphas!==qe||He.vertexTangents!==Ze||He.morphTargets!==ze||He.morphNormals!==at||He.morphColors!==xt||He.toneMapping!==Ut||He.morphTargetsCount!==vt)&&(ht=!0):(ht=!0,He.__version=J.version);let vn=He.currentProgram;ht===!0&&(vn=ra(J,O,H));let mr=!1,bn=!1,no=!1,It=vn.getUniforms(),Nn=He.uniforms;if(j.useProgram(vn.program)&&(mr=!0,bn=!0,no=!0),J.id!==b&&(b=J.id,bn=!0),mr||M!==E){j.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),It.setValue(R,"projectionMatrix",E.projectionMatrix),It.setValue(R,"viewMatrix",E.matrixWorldInverse);let pn=It.map.cameraPosition;pn!==void 0&&pn.setValue(R,be.setFromMatrixPosition(E.matrixWorld)),Y.logarithmicDepthBuffer&&It.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&It.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,bn=!0,no=!0)}if(H.isSkinnedMesh){It.setOptional(R,H,"bindMatrix"),It.setOptional(R,H,"bindMatrixInverse");let ln=H.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),It.setValue(R,"boneTexture",ln.boneTexture,Ee))}H.isBatchedMesh&&(It.setOptional(R,H,"batchingTexture"),It.setValue(R,"batchingTexture",H._matricesTexture,Ee),It.setOptional(R,H,"batchingIdTexture"),It.setValue(R,"batchingIdTexture",H._indirectTexture,Ee),It.setOptional(R,H,"batchingColorTexture"),H._colorsTexture!==null&&It.setValue(R,"batchingColorTexture",H._colorsTexture,Ee));let Fn=Z.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&de.update(H,Z,vn),(bn||He.receiveShadow!==H.receiveShadow)&&(He.receiveShadow=H.receiveShadow,It.setValue(R,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Nn.envMap.value=Ce,Nn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&O.environment!==null&&(Nn.envMapIntensity.value=O.environmentIntensity),bn&&(It.setValue(R,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&kp(Nn,no),he&&J.fog===!0&&le.refreshFogUniforms(Nn,he),le.refreshMaterialUniforms(Nn,J,U,k,u.state.transmissionRenderTarget[E.id]),qr.upload(R,du(He),Nn,Ee)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(qr.upload(R,du(He),Nn,Ee),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&It.setValue(R,"center",H.center),It.setValue(R,"modelViewMatrix",H.modelViewMatrix),It.setValue(R,"normalMatrix",H.normalMatrix),It.setValue(R,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let ln=J.uniformsGroups;for(let pn=0,pc=ln.length;pn<pc;pn++){let As=ln[pn];tt.update(As,vn),tt.bind(As,vn)}}return vn}function kp(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Op(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,O,Z){let J=oe.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),oe.get(E.texture).__webglTexture=O,oe.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let Z=oe.get(E);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0};let Bp=R.createFramebuffer();this.setRenderTarget=function(E,O=0,Z=0){C=E,S=O,A=Z;let J=!0,H=null,he=!1,we=!1;if(E){let Ce=oe.get(E);if(Ce.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(R.FRAMEBUFFER,null),J=!1;else if(Ce.__webglFramebuffer===void 0)Ee.setupRenderTarget(E);else if(Ce.__hasExternalTextures)Ee.rebindTextures(E,oe.get(E.texture).__webglTexture,oe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ze=E.depthTexture;if(Ce.__boundDepthTexture!==ze){if(ze!==null&&oe.has(ze)&&(E.width!==ze.image.width||E.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(E)}}let qe=E.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(we=!0);let Ze=oe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ze[O])?H=Ze[O][Z]:H=Ze[O],he=!0):E.samples>0&&Ee.useMultisampledRTT(E)===!1?H=oe.get(E).__webglMultisampledFramebuffer:Array.isArray(Ze)?H=Ze[Z]:H=Ze,P.copy(E.viewport),L.copy(E.scissor),V=E.scissorTest}else P.copy(ie).multiplyScalar(U).floor(),L.copy(ee).multiplyScalar(U).floor(),V=ge;if(Z!==0&&(H=Bp),j.bindFramebuffer(R.FRAMEBUFFER,H)&&J&&j.drawBuffers(E,H),j.viewport(P),j.scissor(L),j.setScissorTest(V),he){let Ce=oe.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ce.__webglTexture,Z)}else if(we){let Ce=O;for(let qe=0;qe<E.textures.length;qe++){let Ze=oe.get(E.textures[qe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+qe,Ze.__webglTexture,Z,Ce)}}else if(E!==null&&Z!==0){let Ce=oe.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ce.__webglTexture,Z)}b=-1},this.readRenderTargetPixels=function(E,O,Z,J,H,he,we,Le=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce){j.bindFramebuffer(R.FRAMEBUFFER,Ce);try{let qe=E.textures[Le],Ze=qe.format,ze=qe.type;if(!Y.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-J&&Z>=0&&Z<=E.height-H&&(E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Le),R.readPixels(O,Z,J,H,ke.convert(Ze),ke.convert(ze),he))}finally{let qe=C!==null?oe.get(C).__webglFramebuffer:null;j.bindFramebuffer(R.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(E,O,Z,J,H,he,we,Le=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce)if(O>=0&&O<=E.width-J&&Z>=0&&Z<=E.height-H){j.bindFramebuffer(R.FRAMEBUFFER,Ce);let qe=E.textures[Le],Ze=qe.format,ze=qe.type;if(!Y.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,at),R.bufferData(R.PIXEL_PACK_BUFFER,he.byteLength,R.STREAM_READ),E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Le),R.readPixels(O,Z,J,H,ke.convert(Ze),ke.convert(ze),0);let xt=C!==null?oe.get(C).__webglFramebuffer:null;j.bindFramebuffer(R.FRAMEBUFFER,xt);let Ut=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await nd(R,Ut,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,at),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,he),R.deleteBuffer(at),R.deleteSync(Ut),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Z=0){let J=Math.pow(2,-Z),H=Math.floor(E.image.width*J),he=Math.floor(E.image.height*J),we=O!==null?O.x:0,Le=O!==null?O.y:0;Ee.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,Z,0,0,we,Le,H,he),j.unbindTexture()};let zp=R.createFramebuffer(),Vp=R.createFramebuffer();this.copyTextureToTexture=function(E,O,Z=null,J=null,H=0,he=null){he===null&&(H!==0?(Nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=H,H=0):he=0);let we,Le,Ce,qe,Ze,ze,at,xt,Ut,Et=E.isCompressedTexture?E.mipmaps[he]:E.image;if(Z!==null)we=Z.max.x-Z.min.x,Le=Z.max.y-Z.min.y,Ce=Z.isBox3?Z.max.z-Z.min.z:1,qe=Z.min.x,Ze=Z.min.y,ze=Z.isBox3?Z.min.z:0;else{let Fn=Math.pow(2,-H);we=Math.floor(Et.width*Fn),Le=Math.floor(Et.height*Fn),E.isDataArrayTexture?Ce=Et.depth:E.isData3DTexture?Ce=Math.floor(Et.depth*Fn):Ce=1,qe=0,Ze=0,ze=0}J!==null?(at=J.x,xt=J.y,Ut=J.z):(at=0,xt=0,Ut=0);let vt=ke.convert(O.format),He=ke.convert(O.type),Rt;O.isData3DTexture?(Ee.setTexture3D(O,0),Rt=R.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ee.setTexture2DArray(O,0),Rt=R.TEXTURE_2D_ARRAY):(Ee.setTexture2D(O,0),Rt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);let ht=R.getParameter(R.UNPACK_ROW_LENGTH),vn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),mr=R.getParameter(R.UNPACK_SKIP_PIXELS),bn=R.getParameter(R.UNPACK_SKIP_ROWS),no=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Et.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Et.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,qe),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ze),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ze);let It=E.isDataArrayTexture||E.isData3DTexture,Nn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Fn=oe.get(E),ln=oe.get(O),pn=oe.get(Fn.__renderTarget),pc=oe.get(ln.__renderTarget);j.bindFramebuffer(R.READ_FRAMEBUFFER,pn.__webglFramebuffer),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,pc.__webglFramebuffer);for(let As=0;As<Ce;As++)It&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,oe.get(E).__webglTexture,H,ze+As),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,oe.get(O).__webglTexture,he,Ut+As)),R.blitFramebuffer(qe,Ze,we,Le,at,xt,we,Le,R.DEPTH_BUFFER_BIT,R.NEAREST);j.bindFramebuffer(R.READ_FRAMEBUFFER,null),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||oe.has(E)){let Fn=oe.get(E),ln=oe.get(O);j.bindFramebuffer(R.READ_FRAMEBUFFER,zp),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,Vp);for(let pn=0;pn<Ce;pn++)It?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Fn.__webglTexture,H,ze+pn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Fn.__webglTexture,H),Nn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ln.__webglTexture,he,Ut+pn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ln.__webglTexture,he),H!==0?R.blitFramebuffer(qe,Ze,we,Le,at,xt,we,Le,R.COLOR_BUFFER_BIT,R.NEAREST):Nn?R.copyTexSubImage3D(Rt,he,at,xt,Ut+pn,qe,Ze,we,Le):R.copyTexSubImage2D(Rt,he,at,xt,qe,Ze,we,Le);j.bindFramebuffer(R.READ_FRAMEBUFFER,null),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Nn?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(Rt,he,at,xt,Ut,we,Le,Ce,vt,He,Et.data):O.isCompressedArrayTexture?R.compressedTexSubImage3D(Rt,he,at,xt,Ut,we,Le,Ce,vt,Et.data):R.texSubImage3D(Rt,he,at,xt,Ut,we,Le,Ce,vt,He,Et):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,he,at,xt,we,Le,vt,He,Et.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,he,at,xt,Et.width,Et.height,vt,Et.data):R.texSubImage2D(R.TEXTURE_2D,he,at,xt,we,Le,vt,He,Et);R.pixelStorei(R.UNPACK_ROW_LENGTH,ht),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,vn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,mr),R.pixelStorei(R.UNPACK_SKIP_ROWS,bn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,no),he===0&&O.generateMipmaps&&R.generateMipmap(Rt),j.unbindTexture()},this.initRenderTarget=function(E){oe.get(E).__webglFramebuffer===void 0&&Ee.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ee.setTextureCube(E,0):E.isData3DTexture?Ee.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ee.setTexture2DArray(E,0):Ee.setTexture2D(E,0),j.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,j.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Oe=Math.PI,ut=Oe*2,te=Math.sin,xe=Math.cos,Je=(...i)=>new z(...i),st=(i,e,t)=>Math.max(e,Math.min(i,t));function Ln(i=92){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function fe(i,e=0,t=0,n=0,s=0){let r=new Si;return r.position.set(e,t,n),r.rotation.y=s,i?.add(r),r}var Dd=new Li({vertexColors:!0,roughness:.91,side:kt}),o_=new cs().toNonIndexed(),a_=new hs(1,0),l_=new hs(1,1);function hi(i,e,t,n=0,s=0,r=0){let o=new Mt(e,t);return i.add(o),o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,o}function Vh(i,e,t,n,s,r,o=1,a=1,c=1){let l=hi(i,t,Dd,n,s,r);return l.scale.set(o,a,c),l.userData.pigment=new Ge(e),l}var Ae=(i,e,t,n,s,r,o,a)=>Vh(i,e,o_,t,n,s,r,o,a),me=(i,e,t,n,s,r,o=r,a=r,c=!1)=>Vh(i,e,c?l_:a_,t,n,s,r,o,a);function Ht(i,e,t){let n=new Vt;return n.setAttribute("position",new rt(t.flat(),3)),n.computeVertexNormals(),Vh(i,e,n,0,0,0)}function Jr(i,e,t,n=10,s=Oe/n){let r=[],o=t.map(([a,c,l=c,h=0,d=0,f=0])=>Array.from({length:n},(p,g)=>{let x=g*ut/n+s+f;return[h+c*te(x),a,d+l*xe(x)]}));for(let a=1;a<o.length;a++){let c=o[a-1],l=o[a];for(let h=0;h<n;h++){let d=(h+1)%n;r.push(c[h],c[d],l[h],l[h],c[d],l[d]),a===1&&h&&d&&r.push(c[0],c[d],c[h]),a===o.length-1&&h&&d&&r.push(l[0],l[h],l[d])}}return Ht(i,e,r)}function Ve(i,e,t,n,s,r,o,a=r,c=12){let l=Jr(i,e,[[-o/2,r],[o/2,a]],c);return l.position.set(t,n,s),l}function ft(i,e,t,n,s,r=s,o=7){let a=Je(...t),c=Je(...n),l=a.clone().lerp(c,.5),h=Ve(i,e,l.x,l.y,l.z,s,a.distanceTo(c),r,o);return h.quaternion.setFromUnitVectors(Je(0,1,0),c.sub(a).normalize()),h}function ui(i,e,t,n,s=n,r=7){for(let o=1;o<t.length;o++)ft(i,e,t[o-1],t[o],n+(s-n)*(o-1)/(t.length-1),n+(s-n)*o/(t.length-1),r)}function et(i){let e=[],t=[],n=[],s=Je(),r=new bt,o=new Ke;i.updateWorldMatrix(!0,!0);let a=i.matrixWorld.clone().invert();i.traverse(l=>{if(!l.isMesh)return;r.multiplyMatrices(a,l.matrixWorld),o.getNormalMatrix(r);let{position:h,normal:d,color:f}=l.geometry.attributes,p=l.userData.pigment;for(let g=0;g<h.count;g++)s.fromBufferAttribute(h,g).applyMatrix4(r),e.push(s.x,s.y,s.z),s.fromBufferAttribute(d,g).applyNormalMatrix(o),n.push(s.x,s.y,s.z),f?t.push(f.getX(g),f.getY(g),f.getZ(g)):t.push(p.r,p.g,p.b)});let c=new Vt;for(let[l,h]of Object.entries({position:e,normal:n,color:t}))c.setAttribute(l,new rt(h,3));return i.clear(),e.length&&hi(i,c,Dd),i}var zh;function $r(i,e,t,n,s,r=s){if(!zh){let a=document.createElement("canvas");a.width=a.height=64;let c=a.getContext("2d"),l=c.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(40,18,24,.56)"),l.addColorStop(.55,"rgba(51,26,21,.22)"),l.addColorStop(1,"rgba(61,42,40,0)"),c.fillStyle=l,c.fillRect(0,0,64,64),zh=new Nt({map:new Pi(a),transparent:!0,depthWrite:!1})}let o=hi(i,new In(s,r),zh,e,t,n);return o.castShadow=o.receiveShadow=!1,o.rotation.x=-Oe/2,o}function $l(i){i.traverse(e=>e.geometry?.dispose()),i.removeFromParent()}var Xo=class i extends Mt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Jt;let n=this,s=t.color!==void 0?new Ge(t.color):new Ge(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new xn,d=new z,f=new z,p=new z,g=new bt,x=new z(0,0,-1),m=new _t,u=new z,_=new z,v=new _t,y=new bt,T=this.camera,S=new On(r,o,{samples:l,type:ps}),A=new Rn({name:c.name!==void 0?c.name:"unspecified",uniforms:Wl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=S.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=y,this.material=A,this.onBeforeRender=function(C,b,M){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),u.subVectors(f,p),u.dot(d)>0===!0&&this.forceUpdate===!1)return;u.reflect(d).negate(),u.add(f),g.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(p),_.subVectors(f,x),_.reflect(d).negate(),_.add(f),T.position.copy(u),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(d),T.lookAt(_),T.far=M.far,T.updateMatrixWorld(),T.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(T.projectionMatrix),y.multiply(T.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(d,f),h.applyMatrix4(T.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let L=T.projectionMatrix;v.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],v.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],v.z=-1,v.w=(1+L.elements[10])/L.elements[14],m.multiplyScalar(2/m.dot(v)),L.elements[2]=m.x,L.elements[6]=m.y,L.elements[10]=m.z+1-a,L.elements[14]=m.w,n.visible=!1;let V=C.getRenderTarget(),B=C.xr.enabled,q=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(S),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(b,T),C.xr.enabled=B,C.shadowMap.autoUpdate=q,C.setRenderTarget(V);let D=M.viewport;D!==void 0&&C.state.viewport(D),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};Xo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var er=-.68;function jl(i,e,t){return er+.056*te(1.45*i+.66*e-t*1.6)+.034*te(2.5*e-.75*i-t*1.95)+.016*xe(4.1*i+2.9*e+t*2.3)}var c_={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},clock:{value:0},wake:{value:new _t}},vertexShader:`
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
  float coast=max(-p.x-5.5,abs(p.y-1.)-12.);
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
 }`};function h_(){let i=new In(2,2,168,168),e=i.attributes.position,t=n=>24*n+52*n**7;for(let n=0;n<e.count;n++)e.setXY(n,t(e.getX(n)),t(e.getY(n)));return i}function Nd(i){let e=new Xo(h_(),{textureWidth:640,textureHeight:384,shader:c_,clipBias:.001,multisample:0});return e.rotation.x=-Oe/2,e.position.set(-16,er,0),e.raycast=()=>{},i.add(e),(t,n,s)=>{let{clock:r,wake:o}=e.material.uniforms;r.value=t;let a=n.rotation.y;o.value.set(n.position.x,n.position.z,te(a)*s,xe(a)*s)}}var ms="#744128",Yo="#c88243",qo="#874420",Kl="#e8ae5b",Ud="#22435a",Zo="#aa3524",Ql="#ffedbd";function Kr(i,e,t,n,s=1,r=!1){let o=fe(i,e,er,t,n),a=fe(o);o.scale.setScalar(s);let c=[[-2.19,.018,.81],[-1.86,.374,.55],[-1.36,.628,.446],[-.65,.739,.407],[.27,.749,.401],[1.09,.69,.424],[1.68,.47,.487],[2.19,.095,.691],[2.35,.025,.93]];for(let l=1;l<c.length;l++){let[h,d,f]=c[l-1],[p,g,x]=c[l];for(let m of[-1,1]){let u=[0,-.393,h*.84],_=[0,-.393,p*.84];for(let[T,S,A]of[[.68,.41,ms],[.87,.63,qo],[.94,.73,Yo],[.97,.8,Ud],[1,.93,Zo],[1,1,Kl]]){let C=[d*T*m,-.393+(f+.393)*S,h*(.84+.16*S)],b=[g*T*m,-.393+(x+.393)*S,p*(.84+.16*S)];Ht(a,A,[u,_,C,C,_,b]),u=C,_=b}ft(a,Yo,u,_,.048);let v=[d*.94*m,.22,h*.954],y=[g*.94*m,.22,p*.954];Ht(a,ms,[u,_,y,y,v,u]),Ht(a,"#be804c",[v,y,[0,.22,p*.954],[0,.22,h*.954],v,[0,.22,p*.954]]),ft(a,ms,[0,.223,h*.954],v,.009)}}for(let l of[-1,1])Ae(a,Yo,0,.344,l*1.19,1.24,.086,.32),me(a,Ql,l*.325,.285,1.855,.056,.089,.133,!0),me(a,Ud,l*.357,.287,1.864,.047,.068,.071);if(ui(a,qo,[[0,.57,-2.085],[0,1.176,-2.235],[0,1.304,-2.08],[0,1.235,-1.93]],.113,.041),r){Ve(a,qo,0,2,0,.083,3.8,.047),Ve(a,Kl,0,3.85,0,.104,.114),ft(a,qo,[-1.75,3.42,0],[1.75,3.42,0],.045);for(let l=0;l<9;l++)for(let h=0;h<8;h++){let d=(f,p)=>[(f/9-.5)*(2.9-p*.062),3.4-p*.269,.408*te(p*Oe/8)+.05*p];Ht(a,[Zo,Ql,Ql][l%3],[d(l,h),d(l+1,h),d(l,h+1),d(l,h+1),d(l+1,h),d(l+1,h+1)])}for(let l of[-1,1])ft(a,ms,[0,3.74,0],[0,.651,l*2.11],.014),ft(a,ms,[1.45*l,3.42,0],[.64*l,.41,-.98],.014),ft(a,ms,[1.203*l,1.248,.4],[.56*l,.41,1.24],.014);Ht(a,Zo,[[0,3.71,0],[0,3.48,0],[0,3.61,-.89]])}else for(let l of[-1,1])ft(a,ms,[.48*l,.39,-1.55],[.49*l,.394,.87],.024),Ae(a,Kl,.49*l,.395,1.09,.122,.045,.58);return et(a),o}function Fd(i,e){let{x:t,z:n}=i.position,s=i.rotation.y,r=(o,a)=>jl(t+o*xe(s)+a*te(s),n-o*te(s)+a*xe(s),e);i.position.y=(r(0,0)*2+r(0,-1)+r(0,1))/4,i.rotation.order="YXZ",i.rotation.z=(r(.5,0)-r(-.5,0))*.59,i.rotation.x=(r(0,-1)-r(0,1))*.43}function kd(i){let e=fe(i,0,.22,1.06),t=fe(e);Ve(t,ms,0,1.42,0,.052,2.84,.031),Ve(t,Kl,0,2.84,0,.065,.094);for(let r=0;r<3;r++)Ve(t,Yo,0,.2+r*.054,0,.066,.035);et(t);let n=fe(e,0,0,.029);ft(n,qo,[-1.13,1.49,0],[.872,3.266,0],.032);for(let r=0;r<10;r++){let o=(a,c)=>{let l=a/10;return[-1.023+l*1.831,1.591+1.596*l*c,.232*te(c*Oe)*te(Oe*l*.76)]};for(let a=0;a<6;a++){let c=a/6,l=(a+1)/6;Ht(n,r%3?Ql:Zo,[o(r,c),o(r+1,c),o(r+1,l),o(r+1,l),o(r,l),o(r,c)])}}ft(n,Yo,[-1.03,1.588,0],[.818,1.588,0],.023),Ht(n,Zo,[[.827,3.241,0],[.782,3.04,0],[1.362,3.122,.16]]),et(n);let s=0;return(r,o,a)=>{s=st(s+(a?o:-o)*1.8,0,1),e.visible=s>0,e.scale.y=Math.max(.001,s*s*(3-2*s)),n.rotation.y=.423+.081*te(r*2)}}function Od(i,e,t,n){let s=new No,r=new xn(Je(0,1,0),0),o=[...i.targets.values()].map(l=>l.root);o.push(e);function a(l,h){s.setFromCamera({x:l/innerWidth*2-1,y:1-h/innerHeight*2},t);let d=s.intersectObjects(o,!0);for(let f of d){let p=f.object;if(!p.visible||p.material.transparent&&!p.userData.targetId)continue;for(;p&&p!==e&&!p.userData.targetId;)p=p.parent;if(!p)continue;if(p===e)return{id:"self"};let g=i.targets.get(p.userData.targetId);if(g.root.visible&&!n.hidden(g,l,h))return g}}function c(l,h,d){s.setFromCamera({x:l/innerWidth*2-1,y:1-h/innerHeight*2},t),r.constant=d?-er:0;let f=s.ray.intersectPlane(r,Je());return f?[f.x,f.z]:null}return(l,h,d,f)=>{let p=c(l,h,f);if(!p)return[];if(f)return[{verb:"sail",label:"Sail here",point:p},{verb:"board",label:"Return to dock"}];let g=a(l,h);if(!g||g.kind==="mosaic"){let v=d?23:10;for(let y of i.talk){let T=Je(y.point[0],y.height*.53,y.point[1]).project(t),S=(T.x+1)*innerWidth/2,A=(1-T.y)*innerHeight/2,C=Math.hypot(S-l,A-h);C<v&&T.z<1&&a(S,A)===y&&(v=C,g=y)}}let x={verb:"walk",label:"Walk here",point:p};if(!g)return p[0]<-5.6&&!ho(...p)?[{verb:"board",label:"Board",name:"Nikos\u2019s skiff"}]:[x];if(g.id==="self")return[{verb:"edit",label:"Edit character"},x];let m=(v,y)=>({verb:v,label:y,id:g.id,name:g.name}),u=g.verbs.map(v=>m(v,{talk:"Talk to",pet:"Pet",trade:"Trade at"}[v]??g.verb));g.kind&&g.kind!=="mosaic"&&(x.point=g.point.slice()),g.height&&(x.point=g.point.slice());let _=m("examine","Examine");return!u.length&&g.kind!=="mosaic"?u.push(_,x):u.push(x,_),u}}function u_(i,e,t,n,s){let r=Math.cos(t),o=Math.sin(t);return[n[0]+(i*r+e*o)/s,n[1]+(e*r-i*o)/s]}function Hh(i){return{line:(n,s,r)=>{i.beginPath();for(let o of n)i.lineTo(...o);i.strokeStyle=s,i.lineWidth=r,i.stroke()},circle:(n,s,r,o,a,c=1)=>{i.beginPath(),i.arc(n,s,r,0,2*Math.PI),i.fillStyle=o,i.fill(),a&&(i.lineWidth=c,i.strokeStyle=a,i.stroke())}}}function Bd(i,e){let t=i.getContext("2d"),n=i.width/2,{circle:s,line:r}=Hh(t),o,a,c,l=f_(e),h=document.createElement("canvas");h.width=h.height=i.width;let d=h.getContext("2d");d.translate(n,n),Hh(d).circle(0,0,n,"#15292b");for(let g=0;g<72;g++)d.rotate(Math.PI/36),d.fillStyle=g%3?"#aa8653":"#ffe0a0",d.fillRect(-1.5,190,3,g%3?6:11);function f(g,x,m,u,_,v){if(o=[g.x,g.z],a=x,c=_?7:16,t.save(),t.translate(n,n),t.rotate(x),t.drawImage(h,-n,-n),t.save(),s(0,0,182,"#569e9a","#eac17d",4),t.clip(),t.scale(c,c),t.translate(-g.x,-g.z),t.drawImage(l,-16,-16,32,32),t.save(),t.translate(e.boat.position.x,e.boat.position.z),t.rotate(-e.boat.rotation.y),t.beginPath(),t.ellipse(0,0,.72,1.94,0,0,Math.PI*2),t.fillStyle="#8a5031",t.fill(),t.strokeStyle="#ffe7a2",t.lineWidth=.16,t.stroke(),t.restore(),!_)for(let[y,T]of Object.entries(Ot)){t.save(),t.translate(...T.point),t.rotate(-x-.42);let S=y===so(v)?"#ffe180":"#f2ffef";t.fillStyle=S,t.strokeStyle="#16474a",t.lineWidth=.14,t.beginPath(),t.moveTo(-.56,-.32),t.lineTo(-.56,.32),t.lineTo(-.25,.1),t.quadraticCurveTo(.15,.48,.61,0),t.quadraticCurveTo(.15,-.48,-.25,-.1),t.closePath(),t.stroke(),t.fill(),t.restore()}for(let y of e.talk)s(...y.point,4.6/c,"#ffdc52","#492d1f",2.8/c);u.length&&(t.setLineDash([5/c,6/c]),r([o,...u],"#a03223",3.6/c),t.setLineDash([]),s(...u.at(-1),7/c,"#ba3924","#fff6cd",3/c)),t.restore(),t.save(),t.translate(0,-169),t.rotate(-x),s(0,0,21,"#8e3927","#efd294",2.5),t.fillStyle="#fff3c0",t.font="26px Cinzel",t.textAlign="center",t.fillText("N",0,9),t.restore(),t.rotate(-m),t.beginPath(),t.moveTo(0,18),t.lineTo(-12,-11),t.lineTo(0,-6),t.lineTo(12,-11),t.closePath(),t.lineWidth=4,t.strokeStyle="#162629",t.stroke(),t.fillStyle="#fffbe0",t.fill(),t.restore()}function p(g){let x=i.getBoundingClientRect(),m=(g.clientX-x.left)/x.width*i.width-n,u=(g.clientY-x.top)/x.height*i.height-n;return Math.hypot(m,u)>182?null:u_(m,u,a,o,c)}return{draw:f,pick:p}}function f_(i){let e=document.createElement("canvas");e.width=e.height=768;let t=e.getContext("2d"),{circle:n,line:s}=Hh(t);t.scale(24,24),t.translate(16,16),t.lineJoin="round";for(let r=-2;r<3;r++){t.strokeStyle=r%2?"#ffe6bc66":"#1f697866",t.lineWidth=.088;let o=r*.31-.98;t.strokeRect(-5.54+o,-11+o,17-2*o,24-2*o)}t.fillStyle="#edd1a1",t.fillRect(-5.54,-11,17,24),t.strokeStyle="#734f3a",t.lineWidth=.15,t.strokeRect(-5.54,-11,17,24);for(let r=0;r<13;r++)t.fillStyle=r%2?"#bc8755":"#ce9962",t.fillRect(-10+r*.35,-4.72,.35,2.24);t.strokeRect(-10,-4.72,4.55,2.24),t.strokeStyle="#faeac1",t.lineWidth=.9,s([[-5.5,-3.6],[1,-3.6],[2,1.5],[1,12]],"#fff1cb",1.05),s([[-4,4],[2,1.5],[8,1.5]],"#fff1cb",1);for(let r of i.targets.values()){let[o,a]=r.point;if(t.save(),t.translate(o,a),r.kind==="house"||r.kind==="fruit"||r.kind==="fish"){let c=r.w-.17,l=r.d-.17;if(t.fillStyle="#ad5436",t.fillRect(-c,-l,c*2,l*2),t.strokeStyle="#753f2e",t.lineWidth=.13,t.strokeRect(-c,-l,c*2,l*2),t.fillStyle="#da8450",t.fillRect(-c+.08,-l+.08,c*2-.16,l-.08),r.kind==="house")s([[-c,-l],[0,0],[c,-l]],"#e8a062",.09);else for(let h=-c+.19;h<c;h+=.5)t.fillStyle="#ffe7b5",t.fillRect(h,-l,.22,l*2)}r.kind==="tree"&&n(0,0,.93,"#889451","#626637",.13),r.kind==="fountain"&&(n(0,0,1.49,"#52a5a4","#976941",.16),n(0,0,1.22,"#61b6b5","#f6e0ae",.16),n(0,0,.45,"#ffeab0")),r.kind==="mosaic"&&n(0,0,1.44,"#ecd09d","#b8794e",.15),r.kind==="crate"&&(t.fillStyle="#ab784f",t.fillRect(-.42,-.42,.84,.84)),t.restore()}return e}function d_(i,e){let t=[],n=.08;for(let s of i.toLowerCase().match(/[a-z’]+|[.,!?…—]/g)??[]){if(!/[a-z]/.test(s)){n+=s===","?.14:.24;continue}let r=s.match(/[aeiouy]+/g)??["a"];for(let o of r){let a=e==="shout"?.29:.143+Math.min(2,s.length/5)*.056;t.push({at:n,length:a,round:/[ou]/.test(o),size:/[aou]/.test(o)?1:.67}),n+=a}n+=/^[bmp]/.test(s)?.075:.023}return s=>{let r=t.find(a=>a.at<=s&&s<a.at+a.length);if(!r)return[0,0];let o=te(Math.PI*(s-r.at)/r.length);return[o*r.size*(e==="quiet"?.44:e==="shout"?1.36:1),r.round?o:0]}}var jn=i=>st(i,0,1);function p_(i){let e=i.getObjectByName("Portrait"),t=e.children[0],n=t.geometry=t.geometry.clone(),s=n.attributes.position,r=i.userData.unit,o=e.userData.lips,a=[],c=[],l=new Vt,h=new rt(new Float32Array(o.length*6),3);l.setAttribute("position",h);for(let f=0;f<o.length-1;f++){let p=f*2;a.push(p,p+1,p+2,p+2,p+1,p+3)}l.setIndex(a);let d=new Mt(l,new Nt({color:"#471e1c",side:kt}));d.frustumCulled=!1,i.add(d);for(let f=0;f<s.count;f++){let p=s.getX(f),g=s.getY(f),x=s.getZ(f),m=g/r,u=Math.abs(p)/r,_=x/r,v=jn((-m-86)/25)*jn((_+12)/98),y=jn((61-u)/31)*jn((_-138)/11)*jn((36-Math.abs(m+98))/15),T=jn((_-119)/9)*jn((m-17)/11)*jn((70-m)/15)*jn((u-15)/12);(v||y||T)&&c.push({i:f,x:p,y:g,z:x,jaw:v,lip:y,brow:T})}return{dispose(){n.dispose(),l.dispose(),d.material.dispose()},set(f,p,g,x){for(let m of c){let u=f*(m.jaw*14+m.lip*4);s.setXYZ(m.i,m.x*(1-m.lip*p*.24),m.y+r*(m.brow*(x*(m.x<0?1:.52)+6*jn((78-Math.abs(m.x)/r)/46))+g*m.lip*(Math.abs(m.x)/r)*.22-u),m.z+r*(m.lip*p*5-m.jaw*f*1.5))}s.needsUpdate=!0,o.forEach(([m,u,_],v)=>{let y=te(Math.PI*v/(o.length-1)),T=m*(1-p*.26*y),S=u+r*(2+g*Math.abs(m)/r*.2);h.setXYZ(v*2,T,S,_+r*(4+p*6)),h.setXYZ(v*2+1,T,S-r*(f*22+3)*y,_+r*(5+p*6))}),h.needsUpdate=!0}}}function zd(i){let e=new Ri,t=new Ui(-1,1,1,-1,.01,10),n=new Kn("#fff3d6",2.56);n.position.set(-3,4,5);let s=new Kn("#ffcd7f",3);s.position.set(2,1,-3),e.add(n,s,new Di("#fff8f2","#e2a080",1.72));let r=matchMedia("(prefers-reduced-motion: reduce)"),o,a,c,l,h,d,f,p,g,x,m;function u(){c?.dispose(),a?.removeFromParent(),l=c=a=d=null}function _(y,T,S){if(o||(o=new Yr({canvas:i,antialias:!0,alpha:!0}),o.setSize(256,256,!1)),d!==y){u(),d=y,a=y.root.clone(),e.add(a),a.position.set(0,0,0),a.rotation.set(0,T.who==="you"?-.245:.245,0),l=a.getObjectByName("Head"),l&&(c=p_(l),h=l.getObjectByName("Lids"),m=l.userData.unit);let A=l?l.getWorldPosition(Je()):Je(0,.28,0),C=l?303*l.userData.unit*l.getWorldScale(Je()).y:.302;Object.assign(t,{left:-C,right:C,top:C,bottom:-C}),t.position.set(A.x,A.y+.068,3),t.lookAt(A.x,A.y-(l?.075*C:0),0),t.updateProjectionMatrix()}x=T.mood,f=d_(T.silent?"":T.text,x),p=S,g=-1/0,v(S)}function v(y){if(!a||y-g<1/40||r.matches&&g>=p)return;g=y;let T=r.matches?0:y-p,[S,A]=f(T);if(l){let C=Math.max(0,1-Math.abs(y%3.77-.92)/.105);h.scale.y=m*(1-(r.matches?0:.968*C));let b=te(jn(T*1.38)*Math.PI),M=x==="wary"||x==="smile";l.rotation.set(-.04+.025*te(T*3)+S*.047+(x==="down"?.23:x==="quiet"?.107:x==="shout"?-.16:0),.04*te(1.9*T)+(M?-.46*b:0),-.036+(x==="dry"?.13:0)),c.set(S,A,x==="smile"?1:x==="down"?-.45:0,(x==="dry"?-7:2)+b*(M?13:6))}else a.rotation.z=.055*te(T*2);o.render(e,t)}return{begin:_,update:v,release:u}}var m_={new:["Nikos","Speak to Nikos about the cat"],errand:["Thaleia","Take the coin to Thaleia"],story:["Thaleia","Tell Thaleia about Myrto"],refund:["Nikos","Return the coin to Nikos"],bowl:["bowl","Put a sardine in the cat\u2019s bowl"],watch:["bowl","Feed the cat before the first shift"],jar:[null,"The cat\u2019s meals are paid for till summer."],regulars:[null,"Nikos buys his own dinner here now."],hired:[null,"There\u2019s a stool for the new gull keeper."]};function ec(i){let[e,t]=m_[i.breakfast];return{id:e,label:t,verb:e==="bowl"?"feed":"talk"}}var Vd=(i,e)=>({who:i,text:e}),ei=i=>Vd("you",i),Jo=(i,e)=>({who:i,text:e,silent:!0}),Gt=(i,e)=>({label:i,run:e,silent:!0});function Hd({account:i,sequence:e,choose:t,say:n,leave:s,save:r,world:o}){let a=i.life,c=Gt("Leave.",s),l=(f,p=!1)=>{let g=xr(a,{type:"breakfast",choice:f,stall:p});o.sites.sync(a),r(),s(),n(g.error??g.text??ec(a).label,a.credit?"Breakfast for One \xB7 Complete":"Breakfast for One")};function h(f,p){let g=Gt("Ask about something else.",p),x=m=>Vd(f,m);if(f==="Nikos"&&a.breakfast==="new")return e([x("Here. Pay for the cat\u2019s breakfast tomorrow, would you? Don\u2019t say who sent it.")],[Gt("Why can\u2019t you do it?",()=>e([ei("Why can\u2019t you do it?"),x("I tried. Bought a mullet, left an extra coin on the scales. Got halfway down the pier and there it was, tucked up under the gills."),x("She\u2019ll take it from you. Tell Thaleia you\u2019re fond of the cat.")],[Gt("Take the coin.",()=>l("take")),c])),Gt("Take the coin to Thaleia.",()=>l("take")),g,c]),!0;if(f==="Myrto"&&a.breakfast==="errand")return e([x("You\u2019re going to the fish stall? Take this along. It\u2019s for the cat.")],[Gt("Somebody\u2019s paid for tomorrow.",()=>e([ei("Somebody\u2019s paid for tomorrow."),x("Friday, then."),ei("Is everybody doing this?"),x("Oh, I hope so."),x("When I came here, I slept under the baths. Thaleia\u2019s father paid me a fish a day to keep the gulls off his stall."),ei("Did it work?"),x("He gave me a stool. An hour in, I\u2019d be asleep."),Jo(f,"She wipes the wet coin on her skirt."),x("He\u2019d wake me up to pay me.")],[Gt("I\u2019ll tell her about the stool. Keep your coin.",()=>l("hear"))])),g,c]),!0;if(f==="Thaleia"){let m=Gt("Trade at the stall.",()=>t({verb:"trade",id:"fish"}));if(["errand","story"].includes(a.breakfast)){let _=[Gt("Put it in the jar.",()=>e([x("I\u2019ll need a bigger jar. Here, would you put a sardine in his bowl while I finish this order?")],[Gt("I\u2019ll feed him.",()=>l("pool"))])),Gt("Would you like me to give it back?",()=>e([x("Please. Tell him the stall\u2019s doing all right."),ei("Is it?"),x("It will be if I can get them to buy their own bloody dinners.")],[Gt("Take the coin back.",()=>l("return"))])),Gt("Let me think.",s)];return a.breakfast==="story"&&_.unshift(Gt("Myrto told me about her first job.",()=>e([ei("Your father used to pay Myrto in fish. Could you do that for somebody?"),x("Pay them to do what?"),ei("Keep the gulls off tomorrow."),Jo(f,"Thaleia turns the jar over. She counts the coins into little piles of three."),x("There\u2019s a lad who comes round at closing time for the heads. Says he\u2019s got six cats at home."),x("I\u2019ll ask him. Here, give ours his fish. I\u2019m going to see if we\u2019ve still got that stool.")],[Gt("I\u2019ll feed him.",()=>l("hire"))]))),e([x("Can I get you something?")],[Gt("Somebody\u2019s paid for the cat\u2019s breakfast.",()=>e([ei("Somebody\u2019s paid for the cat\u2019s breakfast."),x("Was it Nikos?"),ei("I\u2019d rather keep that to myself."),Jo(f,"She lifts the lid of a jar. There are eleven coins inside."),x("That\u2019s just this week.")],_)),m,g,c]),!0}let u={jar:"He\u2019s paid up till the middle of summer.",hired:"Don\u2019t sit there. That\u2019s somebody\u2019s job.",regulars:"Nikos bought a whole mullet yesterday. I gave him his change in front of witnesses.",bowl:"His bowl\u2019s beside the stall. Mind your fingers.",watch:"There\u2019s his bowl. You can use one of mine."}[a.breakfast];if(u)return e([x(u)],[m,g,c]),!0}return f==="Nikos"&&a.breakfast==="refund"?(e([ei("Thaleia says the stall\u2019s doing all right. She\u2019d like you to buy your own dinner."),x("Well. In that case, I\u2019ll have a mullet."),Jo(f,"He holds out the coin again."),ei("You can do that bit yourself.")],[Gt("Leave him to it.",()=>l("return"))]),!0):!1}function d(){let f=[];Wn(a,"fish")&&f.push(Gt("Give him one of your sardines.",()=>l("feed"))),f.push(Gt("Use the fish Thaleia set aside.",()=>l("feed",!0)),Gt("Catch a fresh one at the inner pier.",()=>t({verb:"fish",id:"shallows"})),c),e([Jo("cat","You tap the rim of the bowl. A paw comes down on your hand to keep it there.")],f)}return{speak:h,bowl:d}}var $e=i=>document.getElementById(i),tr=(i,e,t)=>{let n=document.createElement("button");return n.textContent=i,n.onclick=e,t.append(n),n},$o=["I","II","III","IV"],gs;function Gd(i,e=!1){if(window.AudioContext)try{gs??(gs=new AudioContext),gs.state==="suspended"&&gs.resume();for(let t=0;t<4;t++){if(!(i&1<<t))continue;let n=gs.currentTime+.058*t;for(let[s,r,o]of[[1,.07,1.4],[2.014,.025,.61],[3.8,.012,.24]]){let a=gs.createOscillator(),c=gs.createGain();a.frequency.value=[392,493.88,587.33,783.99][t]*s,a.connect(c).connect(gs.destination);let l=c.gain;l.setValueAtTime(1e-4,n),l.exponentialRampToValueAtTime(e?r*.32:r,n+.007),l.exponentialRampToValueAtTime(1e-4,n+(e?.1:o)),a.start(n),a.stop(n+o+.03)}}}catch{}}var g_={offer:"A porter near the west arch is looking for a stranger with a good pair of lungs.",bells:"Bion offered me five obols to shout \u201CSell it!\u201D when Nikos lowers his hands. I need to quiet all four bells first. Pulling a cord reverses its bell and its neighbours.",ready:"The bells are quiet. I can signal Bion at the arch. The first words Nikos hears will be Hermes\u2019s answer about selling Petrel.",public:"I told Nikos about Bion\u2019s offer. Do I tell him about his brother\u2019s hand too?",figs:"I kept quiet. Nikos heard Ione offer a boy two figs on credit.",lease:"Ione said \u201CTake them, love. Your mother can pay me when she\u2019s got it.\u201D Meet Nikos at the green awning beyond the fruit stall."};function Wd({account:i,world:e,view:t,anchor:n,camera:s,choose:r,say:o,player:a,clock:c,release:l,closeJournal:h,clear:d}){let f=zd($e("portrait")),p=$e("conversation"),g=$e("ritual"),x=e.ritual,m=ae=>e.targets.get(ae),u=i.oracle,_=i.recent,v=0,y=null,T=0,S=!1,A,C,b;function M(){i.oracle=u,i.recent=_,i.save()}let P=Hd({sequence:Q,choose:r,say:o,leave:k,save:M,world:e,account:i});function L(ae){_.push(ae),_=_.slice(-34)}function V(ae,R){let W=Cu(u,ae,R);if(W===u)return!1;u=W;let F=Yt[u.stage];return F&&ae!=="finish"&&(v=i.life.paid?0:F.fee,Ki(i.life,v),L(F.text+(v?" +"+v+" obols.":""))),M(),!0}function B(){let[,ae]=co(u);$e("beacon").title=ae,$e("beacon").setAttribute("aria-label",ae),$e("beacon").hidden=!!u.visited,x.arrange(u),S=!1}B();function q(){if(u.visited)return D();let[ae]=co(u);r({verb:ae==="arch"?"inspect":"talk",id:ae})}$e("beacon").onclick=q;function D(ae=!1){let R=Yt[u.stage];$e("recap").textContent=R?.text??g_[u.stage],$e("purse").textContent="Purse \xB7 "+Wn(i.life,"coin")+" obols"+(i.life.pending?" \xB7 "+i.life.pending+" held for a free slot":"")+(i.saved?"":" \xB7 Saving unavailable on this device");let W=ec(i.life);$e("errand").textContent=W.label,$e("errand").disabled=ae||!W.id||!p.hidden,$e("errand").onclick=()=>{h(),r(W)};let F=!p.hidden||!!u.visited;$e("follow").disabled=ae&&!F,$e("follow").textContent=F?"Return":co(u)[1],$e("follow").onclick=()=>{h(),F||q()},$e("replay").hidden=!u.visited||!p.hidden,$e("replay").textContent="Replay quest",$e("replay").onclick=()=>{$e("replay").textContent="Replay? Fees are paid once.",$e("replay").onclick=()=>{h(),u=wu(u),_=[],M(),B()}}}function k(){if(p.hidden&&!y)return;f.release(),m("Kore").root.visible=!0,m("counter").root.visible=!0,A=null,C=null,$e("tablet").open&&$e("tablet").close(),p.hidden=g.hidden=!0,y=null,document.body.classList.remove("inScene"),M();let ae=Yt[u.stage];S&&ae&&!u.visited&&o("The next day \xB7 "+(v?"+"+v+" obols \xB7 ":"")+"Find Bion to see how things turned out.",Mu),B(),l()}$e("leave").onclick=$e("breakOff").onclick=k;function U(ae){d(),A=ae,t.framePair(n.position,ae.root.position),p.hidden=!1,D()}function X(ae,R){let W=ae.who==="you"?a():m(ae.who),F=ae.who==="you"?"You":W.name;C=ae,$e("speaker").textContent=ae.silent?"Portus Debitum":F,$e("role").textContent=ae.silent?"":W.role??"",$e("line").textContent=ae.text,p.classList.toggle("aside",!!ae.silent),p.classList.toggle("player",ae.who==="you");let Y=$e("replies");Y.replaceChildren();for(let j of R){let ye=tr(j.label,()=>{C===ae&&ye.isConnected&&j.run()},Y);j.silent&&(ye.className="action"),j.next&&(ye.className="next")}p.scrollTop=0,L((ae.silent?"":F+" \xB7 ")+ae.text),o(ae.text,ae.silent?null:F,"Local"),f.begin(W,ae,c())}p.querySelector(".speech").onclick=()=>p.querySelector(".next")?.click();function Q(ae,R,W=0){W+1<ae.length?X(ae[W],[{label:"Continue",next:!0,run:()=>Q(ae,R,W+1)}]):X(ae[W],R)}function ie(ae){let R=$e("tablet"),W=$e("sign"),F={},Y="Nikos has paid 20 of the 30 obols. Fill in the two blank lines before you seal the tablet.",j=$e("waxHint");j.textContent=Y,W.disabled=!0;for(let[ye,oe,Ee]of[["debt","balance",[[5,"5"],[10,"10"],[20,"20"],[30,"30"]]],["pledge","pledge",[["Petrel","Petrel"],["skiff","The skiff"]]]]){let ot=$e(ye);ot.replaceChildren();for(let[dt,I]of Ee){let w=tr(I,()=>{F[oe]=dt;for(let G of ot.children)G.setAttribute("aria-pressed",w===G);W.disabled=!(F.balance&&F.pledge),j.textContent=Y},ot);w.setAttribute("aria-pressed",!1)}}$e("putBack").onclick=()=>R.close(),W.onclick=()=>{let ye=yc(F);if(ye){j.textContent=ye;return}V(ae.event,F)&&(R.close(),L("\u203A Sealed for 10 obols against the skiff."),ee(ae.to))},R.showModal()}function ee(ae,R){let W=Ru(u,ae),F=W.choices.map(Y=>({...Y,run(){if(Y.challenge==="lease")return ie(Y);if(Y.event&&!V(Y.event)||(Y.silent&&L("\u203A "+Y.label),!Y.to))return k();Y.to==="loud"&&(m("Bion").greet=c()+1.75,m("Nikos").glance=c()+2.1),ee(Y.to,Y.silent?null:{who:"you",text:Y.label,mood:Y.mood})}}));Q(R?[R,...W.lines]:W.lines,F)}function ge(ae){U(ae);let R=Iu(u,ae.id);!["lease","public","figs"].includes(R)&&P.speak(ae.id,()=>Be(ae,R))||Be(ae,R)}function Be(ae,R){if(R){S=!Yt[u.stage],ee(R);return}let W=new Set;function F(){let Y=[],j={Thaleia:"fish",Ione:"fruit"}[ae.id];return j&&Y.push({label:"Trade at the stall.",silent:!0,run:()=>r({id:j,verb:"trade"})}),ae.replies.forEach(([ye,oe],Ee)=>{W.has(Ee)||Y.push({label:ye,run(){W.add(Ee),Q([{who:"you",text:ye},{who:ae.id,text:ae.id==="cat"&&Ee===0&&e.sites.fed?"One paw slides over the rim of the bowl. You take the hint.":oe,silent:ae.id==="cat"}],F())}})}),Y.push({label:ae.id==="cat"?"Leave him to it.":"Goodbye.",silent:!0,run:k}),Y}X({who:ae.id,text:ae.opening,silent:ae.id==="cat"},F())}let Pe=$o.map((ae,R)=>tr(ae,()=>{if(y!=="cords"||!V(R))return;let W=u.bells&_r[R];Gd(W||_r[R],!W),$()},$e("cords")));g.addEventListener("click",ae=>{if(y!=="cords"||u.stage!=="bells"||ae.target!==g)return;let R=Pe.map(F=>F.getBoundingClientRect()),W=R[1].x-R[0].x;R.forEach(({x:F,y:Y,width:j},ye)=>{Math.abs(ae.clientX-F-j/2)<W*.49&&ae.clientY>=Y-W&&ae.clientY<Y+65&&Pe[ye].click()})});function $(){let ae=u.stage==="ready",R=$o.filter((F,Y)=>u.bells&1<<Y);$e("chapter").textContent=ae?"West arch \xB7 All quiet":"West arch \xB7 "+(4-R.length)+" of 4 quiet",$e("task").textContent=ae?"Nikos is waiting at the shrine. Wave when you\u2019re ready.":"Quiet all four bells. Each cord switches its own bell and its immediate neighbours between ringing and tied.",Pe.forEach((F,Y)=>{let j=!!(u.bells&1<<Y);F.textContent=$o[Y],F.classList.toggle("tied",!j),F.dataset.state=j?"Rings":"Tied",F.setAttribute("aria-label","Pull cord "+$o[Y]+", "+F.dataset.state),F.hidden=ae});let W=$e("ritualActions");W.replaceChildren(),ae?tr("Wave to Bion",()=>{if(y="walk",T=c(),matchMedia("(prefers-reduced-motion: reduce)").matches)return Ne();$e("chapter").textContent="The first thing you hear",$e("task").textContent="Nikos whispers to Hermes and covers his ears.",W.replaceChildren(),tr("Skip scene",Ne,W)},W):(tr("Hear loose bells",()=>Gd(u.bells),W),tr("Hint",()=>{let F=Au(u.bells);$e("task").textContent="Try cord "+$o[F[0]]+" first. "+(F.length===1?"That\u2019s the last one.":"You\u2019ll need "+(F.length-1)+" more pull"+(F.length===2?"":"s")+" after that.")},W))}function se(){if(u.stage==="lease")ge(m("Damaris"));else if(["signed","sale"].includes(u.stage))ge(m("Bion"));else return!1;return!0}function be(){return["bells","ready"].includes(u.stage)?(d(),y="cords",document.body.classList.add("inScene"),g.hidden=!1,$(),!0):!1}function Ne(){y==="walk"&&(x.procession(4.5,.03),y="answer",S=!0,g.hidden=!0,U(m("Nikos")),ee("answer"))}function Re(ae,R,W){if(b=W||!p.hidden||!!y||!$e("help").hidden,x.animate(ae,R,u.bells),f.update(ae),m("Nikos").glance>ae&&A?.id==="Bion"&&(m("Nikos").root.rotation.y=1),!y){if(A&&A.point[1]>6&&["Damaris","Nikos","Bion"].includes(A.id)){m("Kore").root.visible=!1;let Ee=innerHeight<=500&&innerWidth>innerHeight;return{center:[Ee?2.14:1.13,1.18,7.12],yaw:2.74,pitch:.141,range:Math.max(6.1,4.65/s.aspect),shift:Ee?0:Math.min(innerHeight*.19,p.offsetHeight*.46)}}return}m("counter").root.visible=!1;let F=ae-T,Y=s.aspect;if(y==="cords")return m("Doros").root.visible=!1,{center:[-1.12,2.42,-2.52],yaw:0,pitch:.048,range:Math.max(5.32,5.47/Y),shift:Math.min(innerHeight*.175,$e("prompt").offsetHeight*.6)};y==="walk"?(x.procession(F,R),F<1&&a().animate(ae,R,0,!1,!0),F>=2&&!$e("task").textContent.startsWith("A boy")&&($e("task").textContent="A boy puts two figs back in Ione\u2019s basket. She holds them out to him."),F>=4.56&&Ne()):x.procession(Math.max(4.56,F),R);let j=innerHeight<=500&&innerWidth>innerHeight,ye=y==="walk"?Math.min(innerHeight*.16,85):j?0:Math.min(innerHeight*.2,p.offsetHeight*.47),oe=y==="walk"?st(F/4.5,0,1):1;return{center:[j&&y==="answer"?-1.52:.04,1.25,-2.92+1.53*oe],yaw:-.12+.24*oe,pitch:.26,range:Math.max(7.9-1.25*oe,7.61/Y),shift:ye}}function Xe(){let ae=(W,F)=>(F.project(s),W.style.left=(F.x+1)*50+"%",W.style.top=(1-F.y)*50+"%",F),R=$e("beacon");if(y==="cords"&&x.bells.forEach(({pendulum:W},F)=>{let Y=W.getWorldPosition(Je());Y.y-=.88,ae(Pe[F],Y)}),R.hidden=!!(b||u.visited),!R.hidden){let W=m(co(u)[0]),F=ae(R,Je(W.point[0],W.height?W.height+.42:3.56,W.point[1]));R.hidden=F.z>1||Math.abs(F.x)>.93||Math.abs(F.y)>.9}}return{speak:ge,showJournal:D,bowl(){ec(i.life).id==="bowl"?(U(m("cat")),P.bowl()):(l(),o(i.life.credit?"The cat is asleep. His ears are keeping watch.":"Nikos has been asking who pays for his breakfast.","The cat\u2019s bowl"))},leave:k,update:Re,project:Xe,atArch:be,atCounter:se,get locked(){return!!y}}}var Xd=.89;function x_(i){let e={value:new z};return i.root.traverse(t=>{if(!t.isMesh)return;let n=t.material=t.material.clone();n.onBeforeCompile=s=>{s.uniforms.aperture=e,s.fragmentShader=`uniform vec3 aperture;
`+s.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
         if(aperture.z > 0.0) {
           float r = distance(gl_FragCoord.xy, aperture.xy) / aperture.z;
           if(r < ${Xd}) discard;
         }`)}}),e.value}function __(i,e,t){let n=Math.atan2(t.x-e.x,t.z-e.z),s=Math.atan(Math.tan(i-n));return Math.sign(s||1)*Math.max(0,.72-Math.abs(s))}function qd(i,e,t){let n=Je(0,.74,.29),s=new Gs,r=Je(),o=Je(),a={yaw:.55,pitch:.61,zoom:.92},c={...a},l={...a},h=t.occluders.map(v=>({target:v,hole:x_(v),amount:0})),d=document.getElementById("conversation"),f=document.querySelector("#north svg"),p=0,g=0,x=0,m=0;function u(v,y,T,S){for(let ie in l){let ee=ie==="yaw"?Xn(l[ie],c[ie]):c[ie]-l[ie];l[ie]+=Math.abs(ee)<1e-5?ee:ee*(1-Math.exp(-(ie==="zoom"?15:22)*v))}d.hidden&&(p=0),g+=(p-g)*(1-Math.exp(-6*v)),Math.abs(g-p)<1e-5&&(g=p);let A=l.yaw+g,{pitch:C,zoom:b}=l,M=y.clone();M.y+=.83,n.lerp(M,1-Math.exp(-14*v));let P=(T?16.8:15.28)*b*st(1/Math.sqrt(i.aspect),1,1.34);S&&(n.set(...S.center),A=S.yaw,C=S.pitch,P=S.range),i.position.copy(n).addScaledVector(Je(te(A)*xe(C),te(C),xe(A)*xe(C)),P),i.lookAt(n);let L=innerHeight<=500&&innerWidth>innerHeight,V=S?0:L&&!d.hidden?-Math.min(innerWidth*.22,d.offsetWidth*.52):0,B=S?S.shift:!L&&!d.hidden&&innerWidth<=940?Math.min(innerHeight*.155,d.offsetHeight*.46):0,q=1-Math.exp(-9*v);x+=(V-x)*q,m+=(B-m)*q,Math.abs(x)+Math.abs(m)>.05?i.setViewOffset(innerWidth,innerHeight,x,m,innerWidth,innerHeight):i.view?.enabled&&i.clearViewOffset(),i.updateMatrixWorld(),o.copy(M).project(i);let{width:D,height:k}=e.domElement,U=Math.max(k*.23,k*2.95/P),X=Math.hypot(D,k),Q=Je();for(let ie of h){let{target:ee,hole:ge}=ie,Be=!1;for(let be of[0,.69,-.52])if(Q.copy(M),Q.y+=be,s.origin.copy(Q),s.direction.subVectors(i.position,Q).normalize(),s.intersectBox(ee.bounds,r)&&r.distanceTo(Q)<P&&(!ee.bounds.containsPoint(Q)||ee.kind==="tree")){Be=!0;break}let Pe=ee.bounds.distanceToPoint(i.position),$=st(1-Pe/(P*.53),0,1);Pe<.35&&(Be=!0);let se=v*(Be?10:-5);ie.amount=st(ie.amount+se,0,1),ge.set((1+o.x)*D/2,(1+o.y)*k/2,ie.amount*(U+$*$*X))}f.style.transform="rotate("+A+"rad)"}function _(v,y,T){let S=h.find(C=>C.target===v)?.hole,A=e.getPixelRatio();return S&&Math.hypot(y*A-S.x,e.domElement.height-T*A-S.y)<S.z*Xd}return{update:u,hidden:_,get yaw(){return l.yaw+g},framePair(v,y){p=__(c.yaw,v,y)},reset(){p=0,Object.assign(c,a)},zoomBy(v){c.zoom=st(c.zoom*v,.37,1.62)},drag(v,y){c.yaw+=g,l.yaw+=g,p=g=0,c.yaw-=v*.007,c.pitch=st(c.pitch+y*.005,.23,1.34)}}}var yt=(i,e=1)=>new Ge(i).multiplyScalar(e),nr=(i,e,t)=>new Ge(i).lerp(new Ge(e),t),on="#773e20",ti="#472519",$t="#d69236",Oi="#ffd577";var Gh=new Map;function y_(i,e){if(!Gh.has(e)){let s=Ln(4831),r=new Uint8Array(16384*4);for(let c=0;c<16384;c++){let h=255-(e?14*((c+(c>>7))%2)+7*((c>>7)%3):0)-s()*(e?56:39);r.set([h,h,h,255],4*c)}let o=new Ii(r,128,128);o.wrapS=o.wrapT=oi,o.generateMipmaps=!0,o.minFilter=Bn,o.magFilter=jt,o.needsUpdate=!0;let a=i.material.clone();a.map=o,a.color.multiplyScalar(1.025),Gh.set(e,a)}i.material=Gh.get(e);let t=i.geometry.attributes.position,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=e?2.77:4.53;n[2*s]=r*(t.getX(s)+t.getZ(s)*.74),n[2*s+1]=r*(t.getY(s)-t.getZ(s)*.33)}i.geometry.setAttribute("uv",new rt(n,2))}function Hn(i,e,t){let n=fe(i);return n.name=e,t(n),et(n),y_(n.children[0],["linen","bordered","apron","Scarf ends","Tunic hem"].includes(e)),n}function ir(i,e,t,{closed:n=!0,cap:s=n}={}){let r=[],o=[],a=[],c=yt(e),l=t[0].length,h=(...x)=>{for(let m of x){r.push(m),o.push([m[0],m[1],m[2]]);let u=m[3]??1;a.push(c.r*u,c.g*u,c.b*u)}};for(let x=1;x<t.length;x++){let m=t[x-1],u=t[x];for(let _=0;_<(n?l:l-1);_++){let v=(_+1)%l;(x+_)%2?(h(m[_],m[v],u[_]),h(m[v],u[v],u[_])):(h(m[_],m[v],u[v]),h(m[_],u[v],u[_])),s&&_>0&&v&&(x===1&&h(m[0],m[v],m[_]),x===t.length-1&&h(u[0],u[_],u[v]))}}let d=Ht(i,e,o),f=d.geometry.attributes.normal,p=new Map,g=Je();for(let x=0;x<r.length;x++){let m=r[x];p.has(m)||p.set(m,Je()),p.get(m).add(g.fromBufferAttribute(f,x))}for(let x of p.values())x.normalize();for(let x=0;x<r.length;x++){let m=p.get(r[x]);g.fromBufferAttribute(f,x),g.dot(m)>.46&&g.lerp(m,n?.265:.155).normalize(),f.setXYZ(x,g.x,g.y,g.z)}return d.geometry.setAttribute("color",new rt(a,3)),d}function St(i,e,t,n=12,s=null,r=!0){return ir(i,e,t.map(([o,a,c=a,l=0,h=0,d=1],f)=>Array.from({length:n},(p,g)=>{let x=ut*g/n,m=[l+a*te(x),o,h+c*xe(x),d];return s?s(m,x,f,g):m})),{cap:r})}function Ft(i,e,t,n=7,s=[0,0,1]){let r=Je(...s),o=t.map(c=>Je(c[0],c[1],c[2])),a=t.map(([c,l,h,d,f=d,p=1],g)=>{let x=o[Math.min(g+1,o.length-1)].clone().sub(o[Math.max(g-1,0)]).normalize();Math.abs(x.dot(r))>.998&&(r=Math.abs(x.x)<.8?Je(1,0,0):Je(0,1,0));let m=x.clone().cross(r).normalize();return r=m.clone().cross(x).normalize(),Array.from({length:n},(u,_)=>{let v=ut*(_+.5)/n;return[...o[g].clone().addScaledVector(m,d*te(v)).addScaledVector(r,f*xe(v)).toArray(),p*(.94+.06*xe(v))]})});return ir(i,e,a)}function Bi(i,e,t){return ir(i,e,t,{closed:!1})}var sr=i=>st(i,0,1);function Yd(i,{look:e,colors:t,features:n,fit:s},r){let o=fe(i),{form:a,build:c,beard:l}=e,{skin:h,hair:d}=t,f=s.head*.001;o.scale.set(f*[.934,1,1.098][c],f,f),r.scale.copy(o.scale);let p=n.jaw*(a?.814:1)*[.999,1.075,1.139][c],g=nr(h,"#a63122",a?.56:.225),x=nr(h,"#b13517",.19),m=(a?-155:-183)+(1-n.jaw)*24,u=n.smile,v=[[m,81*p,148,129,99,23,.66],[m+14,96*p,160,145,107,13,.82],[-119,109*p,154,141,98,-21,.94],[-99,113*p,155,139,96,-55,1],[-72,120*p**.5,151,134,111,-91,.94],[-35,141,146,132,115,-121,.91],[-12,145,136,119,105,-140,.82],[7,145,137,112,95,-147,.63],[33,147,151,136,117,-147,.95],[71,148,145,131,102,-137,.99],[115,130,121,102,78,-115,.87],[143,91,88,70,56,-90,.83],[166,38,34,27,17,-35,.9]].map(([b,M,P,L,V,B,q],D)=>{let k=D<3&&!a?l===3?.62:.89:1,X=[[0,D===4?b+3:b,P,1],[M*.287,b,P-3,.99],[M*.6,D===5?b+5:b,L,.965],[M*.845,D===5?b+8:b,V,.96],[M,D<5?b+(5-D)*4:b,V*.61,.9],[M*.994,b+Math.max(0,5-D)*5,B*.21,.81],[M*.8,b,B*.725,.84],[M*.473,b,B*.953,.9],[0,b,B,.87]];return[...X,...X.slice(1,-1).reverse().map(([Q,ie,ee,ge])=>[-Q,ie,ee,ge])].map(([Q,ie,ee,ge])=>[Q,ie,ee,q*ge*k])});ir(o,h,v);let y=nr(d,"#170f12",.68),T=yt(y,.47);for(let b of[-1,1]){let M=fe(o,153*b,-18,29,.41*b);me(M,x,b*6,0,0,38,47,26,!0),me(M,yt(x,.51),b*13,3,22,17,27,7,!0),Ft(M,h,[[4*b,-10,24,5],[b*17,6,24,6],[b*6,15,22,4],[b,10,22,1]],5),a&&(me(M,$t,11*b,-39,13,10),me(M,Oi,11*b,-53,13,7,15,7));let P=fe(r,b*64,0,128,b*.393),L=b===1?7*u:-4,V=a?1.105:1,B=(ee,ge,Be)=>[ee*b,ge*V,Be],q=B(42,2,1),D=B(-38,-3,1),k=[D,B(-14,11+L*.34,9),B(9,13+L*.43,11),B(26,10,6),q],U=[D,B(-14,-12,9),B(10,-12,10),B(27,-5,6),q];Bi(P,"#ffebc9",[U,k]);let X=fe(P,9-4*b,1,12);me(X,"#361c12",0,0,0,13,13,4,!0),me(X,"#150f12",0,1,2,8.4,11,3,!0),me(X,"#fff9df",-3,6,5.2,2.5,2.7,1.4),Ft(P,T,k.map(([ee,ge,Be],Pe)=>[ee,ge,Be+3,[1,3,4,4,a?3:1][Pe]]),5),Ft(P,yt(x,.581),U.map(([ee,ge,Be],Pe)=>[ee,ge-1,Be+1,Pe&&Pe<4?1.6:.3]),4),Bi(P,yt(h,.755),[k,k.map(([ee,ge,Be],Pe)=>[ee,ge+[4,11,11,10,3][Pe],Be+1])]);let Q=(a?.74:1)*n.brow,ie=[[-55,42,13,2],[-37,28,15,12],[-23,28,17,14],[7,37+L,14,15],[27,39+L,10,10],[55,19,-9,1]];Ft(fe(o,b*64,0,128,b*.393),y,ie.map(([ee,ge,Be,Pe])=>[ee*b,ge+(b===1?1:-2),Be+5,Pe*Q,Pe*1.17]),6)}v_(o,h,n.nose*(a?.77:1));for(let b of[-1,1]){let M=fe(o,b*64,0,128,b*.393);Ft(M,yt(h,.65),[[-21*b,-18,5,.7],[4*b,-23,10,1.8],[27*b,-18,7,1.3],[40*b,-11,3,.25]],5)}let S=-94+21*u,A=[[-62,-99,146],[-38,-99,154],[0,-96,157],[36,-94+u*4,155],[63,S-3,147],[79,S+7,140]],C=A.map(([b,M,P],L)=>[b,M-[0,5,8,6,2,0][L],P-[0,1,0,0,1,0][L]]);if(i.userData.lips=A.map(([b,M,P])=>[b*o.scale.x,M*f,P*f]),Bi(o,g,[C,A]),Ft(o,yt(g,.256),A.map(([b,M,P],L)=>[b,M,P+1,[1.5,3.45,3.6,3.5,3.15,.55][L]]),6),Ft(o,yt(h,.65),[[-21,-113,151,.2],[0,-115,153,2.1],[25,-111,151,.45]],5),Ft(o,yt(x,.64),[[52,S+11,148,.3],[72,S+12,144,2],[89,S,132,.3]],5),l===1||l===2)b_(o,d,p,l);else if(!a||l===3){let b=Ln(371),M=[];for(let P=0;P<(l===3?1060:795);P++){let L=Math.floor(b()*4),V=Math.floor(b()*4),B=b(),q=b(),D=b()<.5?-1:1,k=(ee,ge)=>ee[V][ge]*(1-B)+ee[V+1][ge]*B,U=ee=>k(v[L],ee)*(1-q)+k(v[L+1],ee)*q,X=U(0)*D,Q=U(1),ie=U(2)+1.41;Q>-112+Math.max(0,Math.abs(X)-66)*.63||Q<m+2||Math.abs(X)<31&&Q>-119||M.push([X-1.95,Q-2,ie],[X+2,Q-1.9,ie],[X+b()*2-1,Q+3.4,ie])}Ht(o,yt(h,l===3?.22:.38),M)}}function v_(i,e,t){let n=[[-66.9,13,153,.64],[-65,16,161+22*t,.72],[-62,24,158+38*t,.78],[-57,27,155+45*t,.99],[-51,25,155+48*t,1.025],[-43,22,155+45*t,1.01],[-17,18,151+29*t,.99],[7,15,151+15*t,.93],[28,19,155,.91],[41,17,142,.86]],s=nr(e,"#b73e26",.27);St(i,s,n.map(([r,o,a,c])=>[r,o,(a-108)*.5,0,(a+108)*.5,c]),12,([r,o,a,c],l,h)=>[r,o,a-(h===2||h===3?7:0)*Math.sin(2*l)**2,c]);for(let r of[-1,1])me(i,yt(s,.88),r*19,-56,155,11,8,12,!0)}function b_(i,e,t,n){let s=n===2,r=fe(i);r.scale.x=s?t:.46,r.position.z=s?0:4,St(r,e,[[-211,39,34,0,90,.65],[-176,s?98:79,65,0,94,.87],[-146,119,90,0,72],[-115,119,94,0,64,1.2]],13);for(let o of[-1,1])Ft(i,e,[[0,-82,159,6],[o*23,-81,158,10],[o*45,-87,149,9],[o*65,-104,134,3]]),s&&Ft(i,e,[[o*132,36,56,21],[o*136,-52,62,24],[o*109*t,-117,81,40],[o*74*t,-151,123,34],[o*31,-171,147,15]])}function Zd(i,{look:e,colors:t,fit:n}){let{style:s,build:r}=e;if(s===4)return;let o=fe(i),a=n.head*.001;o.scale.set(a*[.934,1,1.098][r],a,a),s===0&&(o.scale.x*=1.061,o.scale.z*=1.022);let c=t.hair,l=Ln(237),h=(u,_=c,v=[0,0,1])=>Ft(o,_,u,7,v),d=nr(c,"#d8aa87",.036);St(o,yt(c,.78),[[-114,74,39,0,-62],[-51,138,86,0,-65],[21,148,109,0,-45],[93,149,148,0,-9],[148,125,135],[175,65,66]],15);let f=s===1,p=s===2,g=s===3,x=s===5;for(let u of[-1,1])h([[u*115,123,87,29],[u*137,64,73,30],[u*132,20,82,23],[u*128,-28,90,8]],yt(c,.73));let m=x?25:16;for(let u=0;u<m;u++){let _=(u+.11)*ut/m,v=xe(_),y=te(_),T=v*78+34+13*te(u*3.3),S=(C,b,M,P,L=P)=>[te(_+M)*C,b,xe(_+M)*C-8,P,L],A=yt(u%4?c:d,.97+.46*l());if(p||x){let C=x&&v<.54,b=[S(84,159,.16,29),S(142,106,.04,30),S(146,T,0,20)];if(C){for(let M=1;M<6;M++)b.push(S(167+8*te(M*2),T-M*(39+u%3*5),-.05+.05*te(M*1.6),M===5?8:17));u%3===0&&me(o,$t,...b[6].slice(0,3),18,10,17)}h(b,A,[y,0,v])}else if(f)h([S(16,156+te(5*_)*7,.18,31),S(111,132+xe(_*3)*11,.09,39),S(144,T+17,0,30),S(125,T-34,-.04,6)],A,[y,0,v]);else if(v<.65){let C=g?-169:-63,b=38+l()*21;h([S(99,138,-.14,45),S(142,119,.03,b),S(175,T+60,.088,b*.94),S(g?172:166,T+22,-.036,b*.76),S(g?154:153,T+C+(g?0:19*te(u*4.9)),-.192,24),S(g?181:171,T+C-19,-.33,5)],A,[y,0,v])}}if(p){me(o,c,0,165,-128,101,92,96,!0);for(let u=0;u<7;u++){let _=u*ut/7;h([[28*te(_),133,-96+35*xe(_),30],[74*te(_),157,-121+72*xe(_),37],[57*te(_+.5),224,-147+62*xe(_+.5),33],[0,237,-139,15]],yt(c,1+.28*(u%2)))}St(o,$t,[[118,91,79,0,-106],[135,87,77,0,-116]])}if(s===0||g){let u=[[[33,94,56,53],[-19,167,89,58],[-84,162,134,39],[-104,120,138,34],[-134,98,141,26],[-159,120,129,6]],[[-33,122,87,39],[16,134,98,29],[60,149,114,33],[112,182,84,39],[157,164,60,29],[144,126,59,10]],[[43,139,67,39],[81,132,120,32],[117,109,122,33],[135,64,92,21],[130,32,83,3]],[[9,128,13,45],[1,195,64,46],[-51,218,49,37],[-97,175,-16,21]],[[42,142,-4,37],[95,178,-19,46],[132,149,-63,40],[163,114,-61,8]],[[-35,149,-51,30],[-88,174,24,52],[-140,150,40,38],[-164,100,69,29],[-154,71,83,5]],[[-48,138,139,25],[-85,115,161,31],[-87,68,182,19],[-128,39,174,14],[-157,-22,178,11],[-138,-63,172,8],[-106,-51,171,3]],[[-132,93,73,15],[-210,99,130,26],[-232,42,139,16],[-209,22,148,11],[-189,43,142,4]]];for(let[_,v]of u.entries())h(v,yt(_===1||_===5?d:c,_===6?.78:1.26));if(g||(h([[105,83,33,33],[159,87,65,34],[193,114,69,36],[237,100,57,24],[259,55,59,3]],yt(c,1.12)),h([[112,30,-62,29],[182,20,-41,35],[206,57,-8,24],[191,81,7,4]],c),h([[-83,159,62,43],[-170,185,111,36],[-196,146,140,31],[-136,97,169,20],[-143,66,185,6]],yt(c,1.32))),g)for(let _ of[-1,1])h([[_*148,57,47,26],[_*158,-12,91,31],[_*145,-95,109,23],[_*158,-152,73,14],[_*181,-164,67,3]],d)}}var zi=.416,xs=.412,Vi=.098;function M_(i,e,t){St(i,t,[[-.092,.042,.061,-.003*e,.006,.85],[-.071,.046,.064],[-.029,.046,.054],[.016,.038,.041]],9);for(let n=0;n<4;n++){let s=.047-.029*n,r=[.163,.177,.165,.143][n],o=n===3?.014:.016;Ft(i,t,[[.019*e,-.069,s,o*1.36,o,.89],[.021*e,-.11,s,o*1.12,o],[-.003*e,.024-r,s,o,o],[-.034*e,-r,s+.004,o*.88,o*.86,.82],[-.044*e,-r,s+.005,.008,.009,.61]],6)}Ft(i,t,[[-.015*e,-.032,.02,.025,.029],[-.029*e,-.057,.057,.028,.026],[-.061*e,-.093,.07,.022,.02],[-.076*e,-.112,.048,.016,.014]],7)}function S_(i,e,t,n,s){St(i,e,[[-.122,.121,.128,0,0,.69],[-.105,.121,.127],[-.035,.115,.13,0,0,1.06],[.041,.097,.109,-t*.038,.003,1],[.053,.062,.072,-t*.069,0,.82]],11,([r,o,a,c],l,h,d)=>[r,o+.016*te(l)*t+(d%3===1?.012:0),a,c*(d%4===1?.89:1)]),St(i,s?n:yt(e,.854),[[-.126,.124,.132,0,0,.71],[-.116,.123,.131],[-.106,.121,.127,0,0,1.17]],11,([r,o,a,c],l,h,d)=>[r,o+.016*te(l)*t+(d%3===1?.012:0),a,c])}function Jd(i,e,{fit:t,colors:n,clothing:s}){let{skin:r,cloth:o,scarf:a}=n,c=fe(i,e*t.shoulder,.524,-.002);c.scale.y=.973+.066*t.arm,Hn(c,"Upper arm",g=>{St(g,r,[[-.354,.036,.037,0,-.003,.84],[-.325,.056,.056,.002*e,-.004],[-.277,.058,.065,-.007*e,.007],[-.198,.076,.082,.003*e,.014,1.06],[-.15,.083,.092,.006*e,.003,.72],[-.116,.084,.088,0,0,.39],[-.015,.094,.089]],10,([x,m,u,_],v,y)=>[x,m+(y>1&&y<5?.025*te(v+y*.9):0),u,_*(1+.07*te(v*3+y*.8))]),S_(g,o,e,a,s.top==="bordered")}).scale.set(t.arm,1,t.arm);let h=fe(c,0,-.318,0);Hn(h,"Forearm",g=>{if(me(g,r,0,0,0,.058,.047,.058,!0),St(g,r,[[-.298,.039,.041],[-.263,.042,.042,.004*e,.002],[-.221,.047,.051,.015*e,.003],[-.119,.065,.074,.022*e,.006],[-.076,.076,.078,.017*e,.005,1.06],[-.041,.069,.071,.01*e,.004],[-.014,.061,.06,.005*e,-.005,.9],[.031,.047,.043,0,-.004,.86]],11),s.top==="apron"||s.neck==="mantle"){St(g,on,[[-.275,.05,.053],[-.162,.066,.07,.014*e,.008]],12);for(let x of[0,1,2])me(g,$t,.071*e-x*.008*e,-.18-x*.038,.012,.008)}}).scale.set(t.arm,1,t.arm);let f=fe(h,0,-.279,.002);return Hn(f,"Hand",g=>M_(g,e,r)).scale.set(t.arm*1.22,1.35*Math.pow(t.arm,.22),t.arm*1.18),{joint:c,fore:h,wrist:f,a:e}}function w_(i,e,t){let n=e?[[.057,-.394],[.089,-.19],[.095,-.159]]:[[.056,-.392],[.058,-.318],[.063,-.263]];for(let[s,r]of n){let o=e?0:Math.max(0,Math.min(1,(r+.312)/.106)),a=e?0:t*(.016*o-.005*(1-o)*Math.max(0,1-Math.abs(r+.312)*19)),c=e?(r+.39)*-.065:-.012*o;St(i,on,[[r-.012,s,s*1.06,a,c,.62],[r-.008,s+.002,s*1.07,a,c,.93],[r+.012,s+.003,s*1.09,a,c,1.06],[r+.015,s+.002,s*1.07,a,c,.71]],12)}if(!e){Ft(i,ti,[[0,-.416,.051,.011,.006],[0,-.321,.063,.012,.007],[t*.006,-.26,.068,.012,.006]],6,[1,0,0]);return}for(let s of[-1,1]){let r=[];for(let o=0;o<9;o++){let a=o/8,c=(a-.5)*2.7*s,l=.061+a*(e?.033:.03)+.003*s;r.push([te(c)*l,-.375+a*.161,xe(c)*l-.009*a,.012,.008])}Ft(i,e?ti:on,r,6)}}function T_(i,e,t,n){let s=fe(i);if(St(s,ti,[[-.098,.085,.162,0,.072,.68],[-.09,.089,.165,0,.072],[-.073,.089,.165,0,.072,1.26],[-.067,.085,.163,0,.072]],14),St(s,n?on:e,[[-.07,.081,.151,0,.068,.74],[-.036,.08,.135,0,.055],[-.006,.067,.108,0,.018],[.031,.049,.056]],12),n)me(s,on,0,-.044,.159,.084,.041,.074,!0);else for(let r=0;r<5;r++){let o=.02-r*.0016;me(s,e,t*(-.055+r*.03),-.051,.192-.005*r,o,.02,.044-r*.003,!0)}for(let r of[.019,.126]){let o=r>.1?-.021:.018;Ft(s,n?ti:on,[[-.079,-.07,r,.026,.01],[-.077,o-.029,r,.026,.012],[-.046,o-.003,r,.026,.012],[0,o+.008,r,.026,.012],[.046,o-.003,r,.026,.012],[.077,o-.029,r,.026,.012],[.079,-.07,r,.026,.01]],6,[1,0,0])}Ft(s,on,[[0,.028,.044,.013,.006],[0,.009,.087,.012,.006],[0,-.008,.139,.013,.006]],6,[0,1,0]),me(s,$t,0,.002,.113,.008,.008,.009)}function $d(i,e,{fit:t,colors:n,footwear:s}){let r=n.skin,o=s==="boots",a=fe(i,e*t.hips*.53,0,0);Hn(a,"Thigh",p=>{St(p,r,[[-.467,.047,.052,0,.007,.9],[-.427,.065,.063,0,.015],[-.391,.066,.075,-e*.011,.012],[-.337,.074,.081,-e*.006,.008,1.079],[-.264,.095,.105,.013*e,.005,.82],[-.173,.098,.101,0,.006,.65],[-.095,.071,.074,0,0,.66]],11)}).scale.set(t.leg,1,t.leg);let l=fe(a,0,-zi,0);Hn(l,"Calf",p=>{St(p,r,[[-.433,.05,.049],[-.365,.046,.05],[-.312,.043,.054,-.005*e],[-.206,.068,.074,.017*e,-.012],[-.148,.078,.089,.02*e,-.021],[-.096,.072,.077,.015*e,-.014],[-.041,.06,.067,0,-.005],[.019,.059,.058,0,0,.82]],10,([g,x,m,u],_,v)=>[g,x+(v>2&&v<7?.014*te(_*2+v*.59):0),m,u*(1+.067*xe(_*3+v*.4))]),St(p,r,[[-.055,.025,.019,-e*.005,.042,.78],[-.026,.051,.033,0,.047],[.01,.055,.032,0,.053],[.046,.041,.023,0,.052]],7),o&&St(p,on,[[-.437,.063,.063],[-.321,.062,.064],[-.179,.097,.098,0,-.013],[-.129,.1,.103,0,-.018]],12),s!=="low"&&w_(p,o,e)}).scale.set(t.leg,1,t.leg);let d=fe(l,0,-xs,0);return Hn(d,"Footwear",p=>T_(p,r,e,o)).scale.set(t.leg*.83+.115,1,Math.sqrt(t.leg)),{hip:a,knee:l,foot:d,a:e}}var Wh=new Map;function Xh(i,e,t){let n=[i,e,t].join("/");if(Wh.has(n))return Wh.get(n);let s=64,r=384,o=Ln(842),a=[i,e].map(d=>new Ge(d).getRGB({},zt)),c=new Uint8Array(s*r*4);for(let d=0;d<r;d++)for(let f=0;f<s;f++){let p=f/s,g=(d-309)/48,x=Math.abs(p-.5)+Math.abs(g-.5),m=0;g>=0&&g<1?t==="diamonds"?m=x<.38?1:0:t==="borderedDiamonds"?m=g<.14||g>.86||x<.36?1:0:m=g>.82||p<.13||p<.77&&g<.18||p>.64&&p<.77&&g<.64||p>.28&&p<.7&&g>.45&&g<.64||p>.28&&p<.41&&g>.29&&g<.61?1:0:t==="band"&&(g<-.22&&g>-.43||g>1.17&&g<1.26)&&(m=1);let{r:u,g:_,b:v}=a[m],y=t==="borderedDiamonds"?255:255-o()*34-(d+f)%2*14;c.set([u*y,_*y,v*y,255],4*(d*s+f))}let l=new Ii(c,s,r);l.colorSpace=zt,l.wrapS=oi,l.generateMipmaps=!0,l.magFilter=jt,l.minFilter=Bn,l.needsUpdate=!0;let h=new Li({map:l,vertexColors:!0,roughness:.98,flatShading:t==="key"||t==="band",side:kt});return Wh.set(n,h),h}function Qd(i,e,t,n,s,r,o){let a=[],c=[],l=[],h=[];n.forEach((x,m)=>{for(let u=0;u<=t;u++){let[_,v,y,T]=o(u/t,x);if(a.push(_,v,y),c.push(T,T,T),l.push(u/t*r,x),m&&u){let S=m*(t+1)+u;h.push(S-t-2,S-1,S,S-t-2,S,S-t-1)}}});let d=new Vt;d.setIndex(h);let f=new rt(a,3);f.setUsage(_h),d.setAttribute("position",f),d.setAttribute("color",new rt(c,3)),d.setAttribute("uv",new rt(l,2));let p=hi(i,d,s);p.name=e;let g=f.array.slice();return d.computeBoundingSphere(),d.boundingSphere.radius+=.39,{pos:f,rest:g,refresh(){f.needsUpdate=!0,(!s.flatShading||!d.attributes.normal)&&d.computeVertexNormals()}}}var tc=i=>i*i*(3-2*i),Kd=i=>Math.sign(i)*Math.abs(i)**.79;function jd(i,{fit:e,colors:t,clothing:n}){let{hips:s,depth:r,waist:o,leg:a}=e,c=n.top==="bordered",l=c?.27:.216,h=[0,.095,.21,.33,.475,.62,.76,.88,1],{cloth:d,scarf:f}=t,p=c?"band":"key",g=[];function x(_){let v=_?Xh("#834326","#c08148","diamonds"):Xh(d,f,p),y=Qd(i,_?"Apron":"Tunic hem",_?13:38,h,v,_?6:22,(T,S)=>{let A=_?(T-.5)*1.71:T*ut,C=.052*te(9*A+2.31*S)+.028*xe(6*A-S)+.024*te(15*A-S*3),b=1+C*(.62+.38*S),M=tc(sr((S-.09)*1.83)),P=o*1.035+(s*.53+a*.111+.016-o*1.035)*M+.013*S,L=r*(.946+.352*S),V=b*(_?1.086:1);return[Kd(te(A))*P*V,.08-(l+.08)*S+.009*te(3*A+1)*S,Kd(xe(A))*L*V,.53+.48*S+C*3.71]});g.push(y)}x(!1),n.top==="apron"&&x(!0);let m=NaN,u=NaN;return(_,v)=>{if(!(Math.abs(_-m)+Math.abs(v-u)<25e-5)){m=_,u=v;for(let y of g){let{rest:T,pos:S}=y;for(let A=0;A<T.length;A+=3){let C=T[A],b=T[A+1],M=T[A+2],P=M<0?-1:1,L=Math.max(0,P*_),V=Math.max(0,P*v),B=Math.max(L*tc(sr(.84-C/(s*1.27))),V*tc(sr(.84+C/(s*1.27)))),q=sr((.056-b)/(.056+l)),D=te(B),k=sr(Math.abs(M)/r),U=D*q;S.array[A]=C*(1+.05*U),S.array[A+1]=b+U*k*(.63*Math.abs(M)+.343*l*D),S.array[A+2]=M+P*(U*(.079+l*.73)+.089*Math.max(0,a-1)*D*tc(sr((.069-b)/.057)))*Math.min(1,Math.abs(M)/(.54*r))}y.refresh()}}}}function ep(i,{fit:e,colors:t}){let{shoulder:n,depth:s}=e,r=Array.from({length:16},(c,l)=>l/15),o=Xh(t.scarf,t.cloth,"borderedDiamonds"),a=Qd(i,"Mantle",36,r,o,16,(c,l)=>{let h=c*2-1,d=xe(h*14+.48*te(l*3+h))+.34*te(24*h+l),f=1-Math.exp(-l*19),p=n*(.66+.18*f+.17*l)+.092*l;return[h*p,.639-l*(.834-.072*h*h)+.009*d*l,-s*(1.056+.234*f-.179*h*h)-.052*l-.019*d*f,.8+.16*d+.086*l]});return(c,l,h,d)=>{let{pos:f,rest:p}=a;for(let g=0;g<r.length;g++){let x=r[g],m=x*x,u=.085+.23*l+.21*h+.048*te(2.6*c-4*x)+.061*l*xe(d*2-4*x);for(let _=0;_<=36;_++){let v=(g*37+_)*3,y=te(c*3+_*.34-x*4);f.array[v]=p[v]+m*(.031*te(c*1.77-x*4)+l*.056*te(d-3*x)),f.array[v+1]=p[v+1]+m*(u*u*.56+.012*y),f.array[v+2]=p[v+2]-m*(u+.039*y)}}a.refresh()}}function E_(i,{fit:e}){let{waist:t,depth:n}=e;St(i,ti,[[.066,t*1.108,n*1.031,0,0,.7],[.078,t*1.124,n*1.05],[.125,t*1.114,n*1.041],[.134,t*1.095,n*1.041,0,0,1.3]],18);let s=fe(i,-.012,.099,n*1.066,-.054);s.scale.setScalar(.834);for(let r of[-1,1])Ae(s,$t,0,r*.029,0,.092,.011,.012),Ae(s,$t,r*.042,0,0,.012,.059,.012),Ae(s,r>0?Oi:on,r*.071,0,-.009,.01,.062,.019);Ae(s,Oi,.024,0,.009,.044,.007,.008);for(let r=0;r<3;r++){let o=.46+.122*r;me(i,$t,te(o)*t*1.124,.106,xe(o)*n*1.055,.0058)}}function A_(i,{fit:e,look:t}){let{waist:n,shoulder:s,depth:r}=e,o=n+.054,a=r*.741;for(let l of[-1,1]){let h=t.form&&l>0?.035:0,d=[[-s*.679,.59,r*.756],[-s*.51,.452,r*.994+h],[-s*.21,.361,r*1.14+h],[-.003,.298,r*1.15+h*.48],[n*.41,.223,r*1.126],[n*.748,.163,r*1.055],...l>0?[[o-.026,.122,a+.019],[o+.009,.087,a+.014]]:[[n*.952,.128,r*.58],[n*1.104,.108,r*.29],[n*1.122,.097,-r*.17],[o-.012,.074,-a+.032]]];Bi(i,on,d.map(([f,p,g],x)=>[-1,-.84,.84,1].map((m,u)=>[f+m*(x>5?.009:.021)*e.arm**.32,p+m*(x>5?.021:.014)*e.arm**.32,(g+(u===1||u===2?.017:.014)-(l<0?.019:0))*l,[.41,.94,.76,.35][u]])))}let c=fe(i,o,-.007,a,1.196);c.rotation.z=.19,c.scale.set(.744*e.arm**.37,1.072,.75*e.arm**.44);for(let l=-4;l<=4;l++)Ae(c,yt(on,1.71),l*.021,.011,.077-.017*Math.abs(l/4)**1.7,.009,.003,.004);for(let l of[-.024,.024])Ae(c,$t,l,.119,.034,.005,.055,.008);for(let l of[.092,.147])Ae(c,Oi,0,l,.034,.051,.006,.008);Ae(c,on,0,.12,.027,.043,.062,.014),c.rotation.x=-.066,St(c,ti,[[-.104,.086,.038],[-.087,.121,.057],[.058,.117,.057],[.089,.105,.041]],10),St(c,on,[[-.013,.106,.048,0,.021,.7],[.012,.125,.057,0,.019],[.084,.121,.055,0,.016,1.12],[.101,.104,.044,0,.004]],10),Ae(c,ti,0,-.019,.076,.041,.11,.014),Ae(c,$t,0,-.026,.084,.038,.031,.009),Ae(c,Oi,0,-.023,.088,.025,.014,.006);for(let l of[-1,1])me(c,$t,l*.089,.017,.058,.006)}function C_(i,{colors:e,fit:t,look:n,clothing:s}){let{cloth:r,skin:o}=e,{arm:a,waist:c,shoulder:l,depth:h,neck:d}=t;if(St(i,r,[[.081,c*.98,h*.964,0,0,.64],[.125,c*1.072,h*1.032,0,0,.66],[.158,c*1.18,h*1.11,0,0,1.045],[.198,c*1.092,h*1.074],[.248,c*1.039,h*1.035],[.341,l*.918,h*1.099,0,.01],[.424,l,h*1.126,0,n.form?.028:.008],[.512,l*1.036,h],[.572,l*.886,h*.836,0,-.003,.9],s.neck?[.612,.107,.101,0,-.002,.74]:[.608,.104*t.head,.09*t.head,0,-.006,.8]],18,([f,p,g,x],m,u,_)=>{let v=[0,0,1,.882,.81,.54,.36,.23,.3,0][u],y=te(7*m+u*1.12)*.084+te(5*m-u*.42)*.066;return[f*(1+v*y),p+v*(te(m*3+u)*.026+xe(m*5)*.016),g*(1+v*y),x*(1+v*y*2.82)*(u===7?.7:u===6?.86:1)]}),St(i,o,[[.537,.102,.098,0,0,.71],[.608,.106*t.head,.092*t.head,0,-.006,.86],[.65+d,.085*t.head,.085*t.head,-.014,.013,.56],[.705+d,.08*t.head,.085*t.head,-.014,.014,.51]],12,([f,p,g,x],m,u)=>[f,p,g,x*(.91+.14*xe(4*m+u*.65))]),s.top==="apron"){let f=[[.086,c*.854,h*1.047],[.154,c*.921,h*1.117],[.251,c*.866,h*1.183],[.435,l*.55,h*1.157],[.473,l*.49,h*1.136]];Bi(i,on,f.map(([p,g,x])=>[-1,-.54,0,.54,1].map(m=>[m*g,p,x*(1-.285*m*m)+(p<.2?.006:n.form?.042:.014)])));for(let p of[-1,1])Ft(i,ti,[[p*l*.475,.426,h*1.022+(n.form?.044:.018),.021,.009],[p*l*.52,.515,h*.935,.021,.008],[p*l*.55,.573,h*.71,.021,.008],[p*l*.56,.604,0,.021,.009],[p*l*.55,.573,-h*.75,.021,.009],[p*l*.52,.51,-h*.93,.021,.009],[p*l*.503,.404,-h*1.026,.021,.009],[p*c*.651,.251,-h*.91,.021,.009],[p*c*.722,.108,-h*.847,.021,.009]]),me(i,$t,p*l*.375,.447,h*.977+(n.form?.048:.029),.009)}}function R_(i,{fit:e,colors:t,clothing:n}){let{shoulder:s,depth:r}=e,{scarf:o}=t;St(i,yt(o,.92),[[.518,s*.79,r*1.07,0,-.015,.52],[.565,s*.941,r*1.194,0,-.012,.87],[.617,s*.901,r*1.183,0,-.015,.93],[.641,s*.74,r*1.052,0,-.006,1.06],[.642,.089*e.head,.094*e.head,0,-.002,.81]],20,([d,f,p,g],x,m)=>[d,f-.021*xe(x)+.009*te(3*x+m*.5),p,g]);let a=n.neck==="sash"?.62:1,c=[[.63,.063,.01,.5],[.88,.153,.022,.61],[1,.169,.018,.74],[1.04,.133,.02,1.11],[.989,.109,.003,.86],[.968,.116,-.031,.52],[1.017,.079,-.04,.93],[.936,.049,-.04,1.16],[.834,.045,-.023,.82],[.821,.023,.018,.92],[.776,.005,.018,1.17],[.69,.003,.01,.79],[0,.032,0,.49],[0,.086,0,.47]].map(([d,f,p,g],x)=>Array.from({length:24},(m,u)=>{let _=u*ut/24,v=te(_),y=xe(_),T=Math.max(0,y),S=Math.max(0,-y),A=te(5*_+x*.31)*.029+.032*xe(3*_+x*.5),C=d*(1+A),M=.642+.041*v**6+.046*S+.014*te(3*_+.25)+.009*xe(6*_)+p*v*T*1.43-f*a*(.376+.82*T**3),P=d?s*C*1.067:e.head*.078,L=d?r*C*(1.364+.063*T):e.head*.079;return[v*P,M,y*L,g*(.938+A*2)]}));if(ir(i,o,[...c,c[0]],{cap:!1}),n.neck==="shawl")for(let d of[-1,1])Bi(i,yt(o,d===1?.96:.68),[0,.17,.45,.78,1].map(f=>[-1,-.64,-.21,.25,.74,1].map((p,g)=>[s*(.731+f*.209)+(.009+.056*f)*p+d*.022*f,.563-f*(d===1?.185:.231)+.008*p,r*(1.024-.134*f)+.003+.063*Math.min(1,3*f)+f*(d*.018+.025*xe(6*p+.91*f)),[.73,1.09,.9,.64,.96,.77][g]])));let l=fe(i,s*.754,.563,r*1.082+.037,.747);me(i,yt(o,.844),s*.674,.567,r*.924,.053,.045,.039,!0);let h=st(s/.29,.78,1.17);l.scale.set(h,h,h*.72),l.rotation.x=-.245,me(l,ti,0,0,0,.054,.057,.024,!0),me(l,$t,0,0,.008,.049,.052,.025,!0),me(l,Oi,-.004,.004,.018,.039,.041,.022,!0),me(l,$t,-.004,.002,.021,.033,.035,.022,!0);for(let d=0;d<10;d++)me(l,Oi,.024*te(d*ut/10),.024*xe(d*ut/10),.037,.003)}function tp(i,e){let{clothing:t,colors:n,fit:s}=e;if(Hn(i,t.top,o=>{C_(o,e),E_(o,e),t.bag&&A_(o,e),t.neck&&R_(o,e)}),t.neck==="mantle")return ep(i,e);if(!t.neck)return()=>{};let r=fe(i,s.shoulder*.55,.617,-s.depth*.99);return Hn(r,"Scarf ends",o=>{for(let a of[1,-1]){let c=[0,.22,.63,.87,1].map(l=>[-1,-.64,-.18,.27,.74,1].map((h,d)=>[(.045+.013*l)*h-.057*l+a*.017*l,-l*(a===1?.224:.183)-.022*h*l,-.008-.082*l+.019*xe(h*6+l)+a*.012,d%2?.81:1]));Bi(o,yt(n.scarf,a>0?.71:1.04),c)}}),(o,a,c,l,h)=>{r.rotation.x=.068+.159*a+.241*c+.044*te(o*3.2+l)*(.45+.55*a),r.rotation.z=.044*h*a}}var nc=1.483,ic=2.686,np=10,Wt=(i,e,t)=>i+(e-i)*t,sc=i=>i*i*(3-2*i),Ko=i=>st(i,0,1),rc=(i,e,t)=>sc(Ko((i-e)/(t-e)));function I_(i,e,t){let n=Wt(.586*nc,.305*ic,e),s=n/t,r=Wt(.341,.309,e),o=Wt(.75,.637,e),a=Wt(-.199,-.079,e),c=.551/t-.096*e*(1-e),l=8*e,h,d,f;if(i<s){let p=i/s,g=Ko((i-c)/(s-c));h=a*(1-rc(p,0,.182))+o*sc(g)-l*(s-c)*g*g*(1-g);let x=h>0?.218:-.084;f=Vi*xe(h)+x*te(h),d=r-i*t+x*(1-xe(h))+Vi*te(h)}else{let p=(i-s)/(1-s),g=r-n+.218*(1-xe(o))+Vi*te(o),x=r-.084*(1-xe(a))+Vi*te(a),m=t*(1-s);d=Wt(g,x,sc(p))-m*p*(p-1)*(2*p-1);let u=(p*(1-p))**2,_=4.15*(2*p-1)+.38,v=23*p**14;d-=e*u*(_+v);let y=Vi*xe(o)+.218*te(o),T=Vi*xe(a)-.084*te(a);f=Wt(y,T,sc(p))+Wt(.041,.237,e)*te(Oe*p)**2*(1.33-.97*p)+e*.078*te(Oe*Ko((p-.625)/.375))**2,h=o+Wt(.044,.59,e)*te(Oe*Ko(p*1.81))**2,h=Wt(h,a,rc(p,.21,.884));let S=l*(1-s)*p*(1-p)**8;h+=S,f+=S*(.218*xe(o)-Vi*te(o)),d+=S*y}return{z:d,y:f,roll:h}}function P_(i,e){let t=st(Math.hypot(i,e),.08,zi+xs-1e-5),n=Math.acos(st((t*t+zi*zi-xs*xs)/(2*t*zi),-1,1)),s=Math.acos(st((t*t-zi*zi-xs*xs)/(2*zi*xs),-1,1)),r=-Math.atan2(e,i)-n;return{hip:r,knee:s,ankle:-r-s}}function ip({pelvis:i,torso:e,head:t,eyes:n,tail:s,arms:r,legs:o,drape:a,fit:c},l){let h=n.scale.y,{phase:d=.18,blend:f=0,run:p=0,raise:g=0}=l;return function(m,u,_=0,v=!1,y=!1){let T=(m+.28*te(m*1.47)+15.6)%3.9;n.scale.y=h*(1-.97*rc(T,1.72,1.8)*(1-rc(T,1.81,1.939)));let S=u>0?_/u:0,A=1-Math.exp(-u*(S>.01?14:11));f+=(Ko(S/.84)-f)*A;let C=Wt(nc,ic,p);p+=(Number(v)-p)*(1-Math.exp(-np*u)),g+=(Number(y)-g)*(1-Math.exp(-u*8));let b=Wt(nc,ic,p),M=v?ic:nc,P=(_+S*Math.log(b/C)/np)/M;d=(d+P/c.height)%1;let L=f,V=p*L,B=1-L,q=d*ut,D=te(m*2.2),k=te(q-.162),U=xe(q-.21),X=Wt(.078,.113,p)*U*L,Q=Wt(.029,.014,p)*k*L+B*(.011+.004*te(m*1.17)),ie=Wt(.918+.0028*D,Wt(.875-.025*xe(2*q-.37),.855-.027*xe(2*q-1.41),p),L);for(let ee of o){let{a:ge}=ee,Be=(d+(ge===1?.5:0))%1,Pe=I_(Be,p,b),$=Wt(.032*ge,Pe.z,L)+te(X)*ee.hip.position.x,se=Wt(Vi,Pe.y,L),be=-Q+ge*(B*(.045+c.arm*.058)-L*.014),Ne=ie-se,Re=P_(Math.hypot(Ne,be),$),{hip:Xe,knee:ae,foot:R}=ee;Xe.rotation.order="ZXY",Xe.rotation.set(Re.hip,0,Math.atan2(be,Ne)),ae.rotation.x=Re.knee,R.rotation.set(Re.ankle+Pe.roll*L,ge*(.069+.355*B)-X,-Xe.rotation.z)}i.position.set(Q,ie,0),i.rotation.y=X,e.rotation.set(.015+.061*L+.146*V+.008*D*B,-X*2.06-.041*B+.017*te(m*1.04),-.022*k*L-.012*B),t.rotation.set(-.036-.131*B-.061*L-.109*V+.016*xe(m*1.94)*B,X*.945+.076*B*te(m*.8)-.094*B,.201*B+.017*k*L),s(m,L,V,q,k);for(let{a:ee,joint:ge,fore:Be,wrist:Pe}of r){let $=ee*xe(q-.3),se=.38*L+.264*V,be=c.arm>1.3?.39:c.arm<.75?.263:.307;ge.rotation.set(.162+.023*L+.316*V-$*se,ee*(-.092-.13*V),ee*(be+.02*B*D-.026*$*L)),Be.rotation.set(-.324-.206*L-.801*V-.149*$*L+.026*D*B,0,-ee*(.04+.116*B)),Pe.rotation.set(.037+.055*L*$,ee*.318,-ee*(.057+.018*D)),ee===-1&&g>.001&&(ge.rotation.z=Wt(ge.rotation.z,-1.1,g),ge.rotation.x=Wt(ge.rotation.x,-.42,g),Be.rotation.z=Wt(Be.rotation.z,-1.42+.21*te(m*9),g))}Object.assign(l,{phase:d,blend:f,run:p,raise:g}),a(-o[0].hip.rotation.x,-o[1].hip.rotation.x)}}function Hi(i,e={},{ground:t=!0,motion:n={}}={}){let s=Hu(e),{fit:r}=s,o=fe(i),a=fe(o),c=fe(a),l=fe(c);a.scale.setScalar(r.height),l.scale.y=r.torso;let h=fe(l,-.014,.626+r.neck+.148*r.head,.031);h.scale.y=r.cranium;let d=fe(h);d.name="Lids",h.name="Head",h.userData.unit=r.head*.001,Hn(h,"Portrait",u=>{Yd(u,s,d),Zd(u,s)}),et(d);let f=tp(l,s),p=jd(c,s),g=[-1,1].map(u=>Jd(l,u,s)),x=[-1,1].map(u=>$d(c,u,s));t&&$r(o,0,.018,0,1.032,.559);let m=ip({pelvis:c,torso:l,head:h,eyes:d,arms:g,legs:x,drape:p,tail:f,fit:r},n);return m(0,0),{root:o,motion:n,animate:m,reachForward(u){for(let{a:_,joint:v,fore:y,wrist:T}of g)v.rotation.x=-.5*u,v.rotation.z=_*(.12-.36*u),y.rotation.x=-.32-.87*u,T.rotation.z=_*1.3*u},coverEars(u){for(let{a:_,joint:v,fore:y,wrist:T}of g){let S=Je(0,-1,0),A=v.quaternion.clone(),C=A.clone().setFromUnitVectors(S,Je(.165*_,-.022,.27).normalize()),b=A.clone().setFromUnitVectors(S,Je(-.174*_,.174,-.173).normalize()),M=A.clone().setFromUnitVectors(S,Je(-.29*_,.87,-.36).normalize());v.quaternion.slerp(C,u),y.quaternion.slerp(C.invert().multiply(b),u),T.quaternion.slerp(b.invert().multiply(M),u)}},height:r.height*(.92+l.scale.y*(h.position.y+r.head*.239)),sockets:{head:h,torso:l,pelvis:c,rightHand:g[0].wrist,leftHand:g[1].wrist,rightFoot:x[0].foot,leftFoot:x[1].foot}}}function sp(){let i=new Ri,e=new Ui(-1,1,1,-1,.1,25),t=document.createElement("canvas");t.width=t.height=768;let n=t.getContext("2d"),s=n.createRadialGradient(301,270,19,330,328,612);s.addColorStop(0,"#f6e2d1"),s.addColorStop(.67,"#e5cab6"),s.addColorStop(1,"#c59e89"),n.fillStyle=s,n.fillRect(0,0,768,768),i.background=new Pi(t),i.background.colorSpace=zt;let r=new Kn("#fff0da",2.84);r.position.set(2.37,5.3,5.4),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-2.65,right:2.65,top:2.6,bottom:-2,near:1,far:15}),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-26e-5,r.shadow.normalBias=.0045;let o=new Kn("#ffd39e",2.41);o.position.set(-3,4,-4),i.add(r,o,new Di("#f8f5ff","#f1b891",1.61));let a=new Mt(new In(16,16),new Lo({opacity:.222,color:"#744b32",depthWrite:!1}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a);let c=1,l=new Mt(new Xs(.439,.467,64),new Nt({color:11032366,side:kt}));l.rotation.x=-Math.PI/2,l.scale.y=1.36,i.add(l);let h=1.29;function d(p){let g=e.left+p/innerWidth*(e.right-e.left),x=1+Math.round(g/h);if(x>=0&&x<=2)return x}function f(p,g,x,m,u){l.visible=u!==void 0,l.visible&&l.position.set((u-1)*h,.009,0);let _=innerWidth,v=innerHeight,y=document.getElementById("editor").getBoundingClientRect(),T=y.width>_*.74?_:y.left,S=document.getElementById("preview").getBoundingClientRect().top;c+=(1-Math.exp(-18*m))*(x-c);let A=Math.min(S/(g+.263),T/(l.visible?4.05:1.84))/c,C=st(1-c,0,.74)*g*.522,b=g*.5+C;e.left=-.5*T/A,e.right=e.left+_/A,e.top=S*.5/A,e.bottom=e.top-v/A,e.position.set(0,b+.478,6),e.lookAt(Je(0,b,0)),e.updateProjectionMatrix(),p.render(i,e)}return{scene:i,render:f,spacing:h,pickBuild:d}}function qh(i,e){let t=fe(i);me(t,e,0,0,0,.061,.086,.183,!0),me(t,"#ffe8ad",0,-.028,.024,.058,.066,.146);for(let n of[-1,1])me(t,"#253541",n*.048,.02,.09,.012),me(t,e,0,.037*n,-.184,.029,.04,.074).rotation.x=.68*n;return et(t)}function D_(i,e){let t=[];for(let[r,o]of Object.entries(Ot)){let[a,c]=o.point,l=fe(i,a,0,c);e(r,l,{name:o.name,verb:"Fish",landing:o.landing,examine:Pt[o.catch].name+" water. Watch for the gull."},["fish"]);let h=new Nt({color:12515565}),d=[0,1].map(()=>{let g=new Mt(new Po(.68,.016,5,48),h);return g.rotation.x=-Oe/2,l.add(g),g}),f=new Mt(new Ws(.72,26),new Nt({visible:!1}));f.rotation.x=-Oe/2,l.add(f);let p=["#3a90a8","#ec9357","#84c7be"].map(g=>qh(l,g));t.push((g,x)=>{l.position.y=jl(a,c,g)+.055,h.color.set(x===r?16771236:11725795),d.forEach((m,u)=>{let _=(.46*g+.5*u)%1;m.scale.setScalar(.42+_*.78),m.position.y=.046*(1-_)}),p.forEach((m,u)=>{let _=g*1.9+u*2.08;m.position.set(.42*te(_),.26*Math.max(0,te(_*1.5))-.059,-.39*xe(_)),m.rotation.set(-.65*xe(_*1.5),Oe/2-_,0,"YXZ")})})}let n=fe(i);me(n,"#fff4d8",0,0,0,.084,.089,.21,!0),me(n,"#fffeef",0,.067,.154,.073,.071,.088,!0),ft(n,"#e5952f",[0,.064,.228],[0,.05,.299],.03,.004),et(n);let s=[-1,1].map(r=>{let o=fe(n);return ft(o,"#efe9d5",[0,0,0],[r*.22,.08,0],.076,.045),ft(o,"#45424a",[r*.22,.08,0],[r*.46,.02,-.108],.05,.001),et(o)});return(r,o)=>{let a=so(o),[c,l]=Ot[a].point;t.forEach(h=>h(r,a)),n.position.set(c+.59*te(r*1.7),.65+.16*te(r*2.5),l+.59*xe(r*1.7)),n.rotation.y=Oe/2+r*1.7,s.forEach((h,d)=>h.rotation.z=(d?1:-1)*(.3+.56*te(8*r)))}}function U_(i,e,t){let r=fe(i,-2.94,0,-1.07);Ve(r,"#87634f",0,.19,0,.395,.38,.47,14),Ve(r,"#502e21",0,.383,0,.415,.035);for(let a=0;a<16;a++){let c=ut*a/16;Ae(r,["#c87e54","#aa5534","#dc9263"][a%3],te(c)*.443,.409,xe(c)*.443,.167,.125,.109).rotation.y=c,me(r,a%2?"#b44220":"#f18d22",te(c)*.246,.411,xe(c)*.246,.1,.073,.1)}for(let a=-3;a<=3;a++)Ae(r,"#3e3030",a*.101,.52,0,.022,.024,.99-Math.abs(a)*.067);for(let a of[-1,1])Ae(r,"#58433b",0,.506,a*.307,.786,.035,.031);et(r),$r(r,0,.017,0,1.7);let o=Array.from({length:7},(a,c)=>{let l=new Mt(new Io(.077,.32,5),new Nt({color:c%2?16764488:16742179}));return l.position.set(.234*te(4*c),.546,.194*xe(4*c)),r.add(l),l});return e("hearth",r,{name:"Quayside grill",verb:"Cook at",landing:[-2.04,-.94],examine:"Still hot. By long custom, the last cook cleans it."},["cook"]),t.push([-2.94,-1.07,.53]),a=>o.forEach((c,l)=>{c.scale.y=.73+.34*te(a*7+l*12)+.22*xe(a*13+l),c.position.y=.39+.152*c.scale.y,c.rotation.z=.19*xe(a*7+l)})}function N_(i,e){let t=fe(i,-1.83,0,3.44);Ve(t,"#b84f31",0,.081,0,.128,.142,.23),Ve(t,"#ffd487",0,.16,0,.235,.033),Ve(t,"#77351d",0,.18,0,.198,.01),et(t);let n=qh(t,"#70a7b2");n.position.y=.218,n.rotation.y=.88,e("bowl",t,{name:"The cat\u2019s bowl",verb:"Feed at",landing:[-1.25,3.33],examine:"An old soup bowl. Someone\u2019s scratched a fish into the bottom."},["feed"]);let s=fe(i,-3.21,0,3.97);for(let o=0;o<3;o++)ft(s,"#7d4a2c",[te(o*2.1)*.213,0,xe(o*2.1)*.213],[te(o*2.1)*.149,.427,xe(o*2.1)*.149],.037);Ve(s,"#b7773d",0,.441,0,.274,.074),et(s);let r=fe(i,-2.62,0,2.917);me(r,"#b76132",0,.17,0,.187,.199,.187,!0),Ve(r,"#f4bb76",0,.337,0,.111,.049,.136),Ve(r,"#986034",0,.365,0,.121,.01);for(let o=0;o<6;o++)Ve(r,"#ffce54",te(4*o)*.053,.381+o*.004,xe(4*o)*.071,.033,.011);return et(r),o=>{n.visible=["jar","hired"].includes(o.breakfast),s.visible=o.breakfast==="hired",r.visible=o.breakfast==="jar"}}function F_(i,e){let t=fe();me(t,"#ae6330",0,.131,0,.173,.152,.173,!0),Ve(t,"#e9b15e",0,.28,0,.057,.082,.12),Ve(t,"#664129",0,.244,0,.081,.031),Ve(t,"#f4c25f",0,.326,0,.096,.016),et(t);let n=Array.from({length:28},(s,r)=>{let o=t.clone();return i.add(o),o.visible=!1,e("drop"+r,o,{verb:"Take",index:r,reach:.64},["pickup"])});return s=>n.forEach((r,o)=>{let a=s.ground[o];if(r.root.visible=!!a,!a)return;let c=Pt[a.id];r.name=c.name+(a.qty>1?" \xD7 "+a.qty:""),r.examine=c.about,r.point=a.point.slice(),r.root.position.set(r.point[0],.05*(o%4),r.point[1])})}function k_(i){let e=Je(0,1,0);function t(h,d,f){let p=f.clone().sub(d);h.position.copy(d),h.scale.y=p.length(),h.quaternion.setFromUnitVectors(e,p.normalize())}let n=fe(i),s=fe(i),r=fe(i);Ve(n,"#bc823d",0,.47,0,.021,1.16,.008);for(let h=0;h<4;h++)Ve(n,"#483429",0,.23*h,0,.023-h*.003,.026);Ve(s,"#ffedb8",0,.5,0,.005,1),Ve(r,"#794122",0,.5,0,.014,1),et(n),et(s),et(r);let o=fe(i);me(o,"#be3e29",0,.02,0,.057,.098,.057),Ve(o,"#fff2c2",0,.04,0,.059,.04),et(o);let a=qh(i,"#ee9859"),c=fe(i);ft(c,"#93562c",[0,0,-.225],[0,0,.225],.01);for(let h=-1;h<=1;h++)me(c,"#d45c3d",0,0,.114*h,.073,.059,.054,!0),Ve(c,"#f7a163",0,.036,.114*h,.054,.027,.061,9);et(c);let l=fe(i);for(let h=0;h<12;h++){let d=ut*h/12,f=p=>[.43*te(p),0,.43*xe(p)];ft(l,"#e9c185",f(d),f(d+ut/12),.013),ft(l,"#e1d0a7",[0,.24,0],f(d),.006),ft(l,"#e1d0a7",f(d),f(d+ut/3),.005),me(l,"#754d34",...f(d),.026)}return et(l),(h,d,f,p)=>{let g=!!d?.spot;if(n.visible=g&&d.tool==="rod",l.visible=g&&d.tool==="net",s.visible=g,o.visible=g&&!l.visible,r.visible=!!d&&!g,c.visible=d?.dish==="skewer",a.visible=r.visible&&!c.visible,!d)return;let x=Math.max(0,1-6*Math.min(1-p,p))**2;h.reachForward(.66+.24*x+.032*te(f*4));let m=h.sockets.rightHand.getWorldPosition(Je());if(g){let[u,_]=Ot[d.spot].point,v=Je(u+.12*te(f),jl(u,_,f)+.041,_+.109*xe(f)),y=m;if(n.visible&&(y=m.clone().lerp(v,.68),y.y=m.y+.34+x*.49,t(n,m,y)),v.lerp(y,x*.84),l.visible){let T=1-.74*x;l.scale.set(T,1,T),l.position.copy(v),l.position.y-=.02+.17*x,v.y=l.position.y+.24}o.position.copy(v),t(s,y,v)}else{let u=Je(-2.94,.667+x*.164,-1.07);t(r,m,u);let _=c.visible?c:a;_.position.copy(u),_.rotation.set(f*2,Oe/2,.14)}}}function rp(i,e,t,n){let s=D_(i,e),r=U_(i,e,n),o=k_(i),a=N_(i,e),c=F_(i,e);for(let d of["fruit","fish"])t.get(d).verbs.unshift("trade");t.get("counter").verbs.push("trade");let l=t.get("cat"),h=l.examine;return{fed:!1,sync(d){a(d),c(d),this.fed=["jar","hired"].includes(d.breakfast),l.examine=this.fed?"He checks the bowl for a second sardine. Then he checks again.":h},update(d,f,p,g,x){s(d,f.tick),r(d),o(p,g,d,x)}}}var Gi="#efd6ad",ii="#cf9852",oc="#b33421",ni="#ffd071",ys="#713e2c",_s="#256461",op=-1.12,ap=-2.52,rr=i=>i*i*(3-2*i);function O_(i,e,t,n){let s=fe(i,op,0,ap);for(let a of[-1.8,1.8]){e.push([a+op,ap,.59]);for(let[c,l,h,d]of[[.12,.82,.24,ii],[.31,.69,.15,Gi],[.48,.56,.2,_s],[2.72,.55,.13,_s],[2.84,.68,.13,Gi],[2.94,.79,.09,ii]])Ae(s,d,a,c,0,l,h,l);Ve(s,Gi,a,1.6,0,.286,2.17,.238,12);for(let c=0;c<12;c++){let l=c*Oe/6;ft(s,"#ffeac6",[a+.267*xe(l),.57,.267*te(l)],[a+.226*xe(l),2.66,.226*te(l)],.03,.024)}for(let c of[.59,.66,2.56,2.65])Ve(s,ii,a,c,0,c<1?.3:.265,.055)}for(let a=-6;a<=6;a++){let c=a===0,l=(x,m,u)=>{let _=(a+x*.5)*.156,v=1.99+m*(c?.315:.2105);return[v*te(_),1.78+v*xe(_),u*(c?.34:.27)]},h=x=>[l(-1,-1,x),l(1,-1,x),l(1,1,x),l(-1,1,x)],d=h(1),f=h(-1),p=[],g=(x,m,u,_)=>p.push(x,m,u,x,u,_);g(...d),g(...f.slice().reverse());for(let x=0;x<4;x++){if(!c&&(x===1&&a<6||x===3&&a>-6))continue;let m=(x+1)%4;g(d[m],d[x],f[x],f[m])}Ht(s,c?ii:a%2?"#e5be91":Gi,p)}Ae(s,ys,0,3.04,0,4,.116,.27),Ae(s,_s,0,3.14,0,4.12,.098,.33),Ae(s,ni,0,3.16,.17,4.1,.025,.022),me(s,_s,0,3.78,.36,.226,.226,.047,!0);for(let a of[-1,1])for(let c=0;c<3;c++)me(s,ni,a*(.19+c*.069),3.77+c*.063,.39,.129,.037,.026).rotation.z=a*.38;Ae(s,ni,0,3.78,.417,.145,.145,.026).rotation.z=Oe/4,et(s);let r=[];for(let a=0;a<4;a++){let c=(a-1.5)*.685,l=fe(s,c,3.04,.09);Ve(l,ys,0,-.163,0,.019,.33),me(l,ni,0,-.28,0,.066),Jr(l,"#c77626",[[-.66,.207],[-.595,.174],[-.56,.145],[-.37,.114],[-.326,.064]],16);for(let f of[-.64,-.6,-.389])Ve(l,ni,0,f,0,f<-.62?.22:f<-.5?.185:.126,.027);Ve(l,ys,0,-.665,0,.182,.02),me(l,ii,0,-.703,0,.056),et(l);let h=fe(l);Ve(h,oc,0,-.871,0,.018,.335),Ve(h,oc,0,-1.05,0,.057,.142,.028),me(h,ni,0,-.97,0,.049),et(h);let d=fe(s,c,2.52,.09);for(let f of[-.03,.033])Ve(d,_s,0,f,0,.17,.066);Ae(d,ni,0,0,.175,.076,.076,.02).rotation.z=Oe/4,et(d),r.push({pendulum:l,wrap:d,cord:h})}let o=n("arch",s,{name:"West arch",examine:"Four bronze bells. Each cord runs through the eyes of the bells beside it.",verb:"Check",landing:[-.24,-1.13],lines:["A salt-stiff cord hangs from each bell. Someone has tied a red tassel to the end."]},["inspect"],{bounds:new Cn().setFromObject(s)});return t.push(o),r}function B_(i,e,t){let n=fe(i,-1.44,0,-4.94);e.push([-1.44,-4.94,.83,.47]);for(let[r,o,a,c]of[[.1,1.5,.2,ii],[.58,1.19,.78,_s],[1,1.38,.11,ii],[1.1,1.48,.12,Gi]])Ae(n,c,0,r,0,o,a,.61);Ae(n,ni,0,.58,.32,.26,.26,.02).rotation.z=Oe/4,Ve(n,Gi,0,1.35,0,.21,.375,.26),me(n,Gi,0,1.64,0,.221,.261,.209,!0),me(n,ii,0,1.815,0,.36,.095,.28,!0),me(n,ni,0,1.91,0,.19,.12,.18);let s=[];for(let r of[-1,1])me(n,Gi,r*.247,1.94,0,.055,.18,.064).rotation.z=-r*.62,me(n,ys,r*.077,1.65,.19,.024,.018,.016),me(n,oc,r*.52,1.22,.09,.163,.086,.147);et(n);for(let r of[-1,1]){let o=fe(n,r*.52,1.31,.09);me(o,"#ff9d25",0,.081,0,.066,.168,.065),me(o,"#fff39b",0,.047,.043,.047,.11,.046),et(o),o.children[0].material=new Nt({vertexColors:!0}),s.push(o)}return t("hermes",n,{name:"Hermes of the market",examine:"Two oil lamps burn at the feet of a small, winged god.",verb:"Read",lines:["Ask in a whisper. Cover your ears. Beyond the arch the first voice you hear is mine."]},["inspect"],{landing:[-2.43,-4.57]}),s}function z_(i,e,t){let n=fe(i,1.08,0,7.27,Oe);e.push([1.08,7.27,1.63,.54]),Ae(n,ys,0,.51,0,2.62,1,.52);for(let s=-6;s<=6;s++)Ae(n,s%2?"#9f5935":"#b16a37",s*.2,.51,.26,.185,.97,.046);Ae(n,ii,0,1.04,0,2.82,.099,.644);for(let s of[-1.24,1.24]){Ve(n,ys,s,1.46,0,.061,2.92),me(n,ni,s,2.94,0,.1);for(let r of[.16,.84,2.48])Ve(n,ii,s,r,0,.081,.08)}for(let s=-6;s<=6;s++){let r=s%2?_s:Gi;Ae(n,r,s*.234,2.68,-.294,.234,.07,1.87).rotation.x=.254,Ae(n,r,s*.234,2.34,.61,.234,.239,.045),me(n,r,s*.234,2.222,.61,.118,.098,.025)}for(let s of[-.99,-.73,.58,.9]){let r=fe(n,s,1.1,.04);Jr(r,s<0?oc:_s,[[0,.078],[.18,.137],[.24,.06],[.31,.061]]),Ve(r,ni,0,.31,0,.076,.032)}for(let s=0;s<14;s++)me(n,s%2?"#683858":"#953752",-.483+.113*xe(s*4),1.141+.057*te(s),.098+.095*te(s*3),.055);et(n),t("counter",n,{name:"Wine bar",examine:"A notice on the counter reads \u2018Lease to let. See Damaris.\u2019",verb:"Inspect",landing:[1.16,6.35],lines:["Two cups on the counter. One\u2019s still warm."]},["inspect"])}function lp(i,e,t,n,s){let r=O_(i,e,t,n),o=B_(i,e,n);z_(i,e,n);let a=Hi(i,{build:0,style:0,outfit:1,hair:1,cloth:5,beard:0});a.root.scale.setScalar(.61),a.sockets.head.scale.setScalar(1.29),a.root.position.set(1.89,0,-.74),a.root.rotation.y=-1.54;let c=fe(i,1.39,.85,-.75);Ve(c,ii,0,0,0,.113,.161,.25);for(let m=0;m<12;m++)me(c,"#90334d",.148*xe(m*2),.099+m*.005,.15*te(m*2),.073);et(c);let l=fe(c);for(let m of[-.107,.107])for(let u of[-1,1])ft(l,ys,[m,-.85,u*.17],[m,-.055,-u*.119],.031);Ve(l,ys,0,-.036,0,.226,.063),et(l);let h=fe(c);for(let m of[-.036,.047])me(h,"#743557",m,0,0,.055,.069,.055,!0);et(h);let d=m=>s.get(m);function f(m,u,_,v){let y=d(m);y.x=u,y.z=_,y.yaw=v,y.point=[u,_],y.root.position.set(u,0,_),y.root.rotation.y=v}function p(m){let u=["sale","signed"].includes(m.stage),_=m.stage==="lease",v=Yt[m.stage];d("arch").verb=["ready","bells"].includes(m.stage)?"Tend":"Check",d("Bion").role=v?.role??"Quay porter",d("Bion").landing=u?[.31,6.33]:null,d("Damaris").landing=v?null:[1.16,6.35],f("Damaris",...v?[-2.43,-3.99,-1.27]:[1.12,8.08,Oe]),d("Doros").root.visible=!0,d("Nikos").glance=0,d("Nikos").directed=!1,f("Bion",...u?[.33,8.02,Oe]:v?[-3.68,-3.94,1.25]:[1.48,-2.64,-.53]),f("Nikos",..._?[2.36,6.32,-2]:v?[-5.013,-4.719,.9]:["public","figs"].includes(m.stage)?[-1.33,-1.34,1.2]:[-1.27,-3.91,Oe]);let y=["public","figs"].includes(m.stage);f("Ione",...y?[1.05,-.74,1.57]:[6.01,4.326,-2.479]),c.visible=a.root.visible=y,d("counter").examine=u?"The notice about the lease is gone. Someone has put out two clean cups.":"A faded price list is nailed to the counter.",d("Damaris").role=v?"Former landlady":"Landlady",d("counter").verb=_?"Witness lease at":u?"Visit":"Inspect",d("counter").landing=u?[.31,6.33]:[1.16,6.35]}function g(m,u){let _=d("Nikos"),v=_.root.position;_.directed=!0,d("Doros").root.visible=!1;let y=st((m-1.15)/2.44,0,1),T=st((m-.28)/.83,0,1),S=-3.91+2.57*rr(y);_.root.rotation.y=Oe*(1-rr(T))+1.2*rr(st((m-3.49)/.83,0,1)),_.animate(m,u,Math.abs(S-v.z)),v.z=S,_.point[1]=S,_.coverEars(rr(st(m/.8,0,1))*(1-rr(st((m-3.5)/.62,0,1))));let A=d("Ione");A.root.visible=c.visible=a.root.visible=!0,A.root.position.set(1.05,0,-.74),A.point[0]=1.05,A.point[1]=-.74,A.root.rotation.y=1.57,a.animate(m,u,0);let C=rr(st((m-1.6)/.85,0,1)),b=rr(st((m-3.1)/1.15,0,1));a.reachForward(1-C*.74+b*.42),A.reachForward(.15+b*.72),h.position.set(.26*(1-C)+.09*b,.17+.094*b-.154*(1-C),.072),A.sockets.head.rotation.x=.25,a.sockets.head.rotation.x=-.19}function x(m,u,_){for(let v of o)v.scale.y=1+.11*te(m*13+v.position.x);r.forEach(({pendulum:v,wrap:y,cord:T},S)=>{let A=!!(_&1<<S);y.visible=!A,v.rotation.z=A?.19*te(m*4.7+S*2):0,T.visible=A})}return{arrange:p,procession:g,animate:x,bells:r}}var cp="#32303a",ac="#9e422d",or="#f0d19b";function hp(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s);let r=new Pi(n);return r.colorSpace=zt,r.anisotropy=4,new Li({map:r,transparent:!0,roughness:1,depthWrite:!1})}function V_(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,1),i.fillStyle=cp,i.strokeStyle=cp,i.lineWidth=10,i.lineCap="round";let s=new Path2D("M -9 -55 L 13 -55 L 8 -15 L 26 8 L -21 8 L -8 -15 Z M -9 -54 L -6 -69 L 4 -69 L 4 -54 M -11 -68 Q -14 -86 9 -83 L 15 -71 L 11 -71 L 10 -64 Z");i.fill(s),i.stroke(new Path2D("M -8 5 L -18 35 L -39 54 L -32 56 M 11 4 L 29 22 L 27 56 L 36 56 M -6 -48 L -29 -37 L -33 -69 M 6 -48 L 31 -30 L 46 -50")),i.fill(new Path2D("M 35 -70 L 35 -64 Q 8 -63 39 -25 L 33 -22 L 55 -22 L 49 -25 Q 80 -63 53 -64 L 53 -70 Z")),i.strokeStyle=or,i.lineWidth=2,i.stroke(new Path2D("M -18 3 L 20 3 M 31 -49 L 58 -49 M 5 -75 L 8 -75")),i.restore()}function up(i,e,t,n,s){let r=hp(1024,256,o=>{o.fillStyle=ac,o.fillRect(0,208,1024,46),o.fillStyle=or;for(let a=0;a<20;a++)o.save(),o.translate(a*52,212),o.fill(new Path2D("M0 0 H47 V36 H12 V14 H31 V22 H21 V28 H38 V8 H7 V36 H0 Z")),o.restore();for(let a=0;a<7;a++)V_(o,64+a*146,123,a<4?1:-1)});hi(i,new In(s,s/4),r,e,t,n).castShadow=!1}function fp(i,e,t){let n=hp(768,768,r=>{r.translate(384,384);let o=(c,l)=>{r.fillStyle=l,r.beginPath(),r.arc(0,0,c,0,ut),r.fill()};o(382,ac),o(373,or),o(364,ac),o(293,or),o(281,ac),o(274,or),r.fillStyle=or;for(let c=0;c<28;c++)r.rotate(ut/28),r.fill(new Path2D("M -35 302 H 34 V 355 H -16 V 322 H 9 V 333 H -5 V 344 H 22 V 313 H -24 V 355 H -35 Z"));for(let c=0;c<2;c++)r.rotate(Oe),r.fillStyle="#344256",r.fill(new Path2D("M -203 10 Q -137 -54 -70 -68 Q 30 -113 95 -58 L 147 -91 L 128 -51 Q 168 -47 217 40 Q 158 -8 66 -9 Q 49 25 2 34 L 17 -5 Q -70 7 -124 7 L -168 3 L -201 21 Z M 187 16 Q 230 -5 246 14 L 213 35 L 207 78 L 182 42 Z")),r.fillStyle=or,r.fillRect(-137,-18,9,8),r.translate(0,116);r.resetTransform();let a=Ln(53);for(let c=0;c<768;c+=8)for(let l=0;l<768;l+=8)r.fillStyle=a()>.5?"#ffffff14":"#602b0619",r.fillRect(c,l,8,8),r.fillStyle="#9e83665c",r.fillRect(c,l,1,8),r.fillRect(c,l,8,1)}),s=hi(i,new Ws(1.88,72),n,e,.011,t);return s.rotation.x=-Oe/2,s.castShadow=!1,s}function dp(i){let e=Ln(),t=new Uint8Array(256*256);for(let s=0;s<t.length;s++)t[s]=e()*255;let n=new Ii(t,256,256,Oo);n.magFilter=jt,n.minFilter=lh,n.generateMipmaps=!0,n.wrapS=n.wrapT=oi,n.needsUpdate=!0,i.onBeforeCompile=s=>{s.uniforms.sand={value:n},s.vertexShader=`varying vec3 local;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 local=position;`),s.fragmentShader=`varying vec3 local; uniform sampler2D sand;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 q=local.xz+local.y*vec2(.64,1.);
 float freckles=texture2D(sand,q*.431).r*.13+texture2D(sand,q*.086).r*.095+texture2D(sand,q*.014).r*.082;
 diffuseColor.rgb*=.85+freckles;`)}}var Yh={Thaleia:{role:"Fishmonger",examine:"She can gut a mullet without breaking eye contact. You look away first.",opening:"Give him a moment. I need those scales.",replies:[["What does the cat weigh?","If you go by what he tells them at the fruit stall, he\u2019s wasting away. Eight pounds of skin and bone."],["Is he yours?","My father\u2019s. Dad died last winter. I carried on giving the cat the first sardine off the boat. Took me a month to get the whistle right."],["What can I get for one obol?","A sandworm. Five for a sardine. Or sit down at the pier with a bit of line and see which of us gets the better deal."]]},Damaris:{role:"Landlady",examine:"Her traveling bag is tucked under the counter. The good cups are already packed.",opening:"Mind your feet. That bag\u2019s going to Rhodes.",replies:[["Are you going with it?","Depends how long my son takes to write back. I told him I\u2019d be staying a week. Let him get used to that first."]]},Doros:{role:"Clerk of weights",examine:"Twelve little scratches on his tablet. A thirteenth, very faint, that he\u2019s rubbed out.",opening:"I count fish for the city. She keeps selling them before I finish.",replies:[["Does the cat count?","Only up to three, if the business with the baskets is anything to go by."],["Have you tried counting the money?","I suggested that in spring. They sent a man to count me."]]},Nikos:{role:"Boatman",examine:"Salt has worked its way into every seam. So has the smell of oranges.",opening:"Take the skiff out if you like. Bring back at least as much boat as you borrowed.",replies:[["Why the oranges?","My wife peels one here every morning. Says the smell gets rid of the fish. I tell her it works. I like the company."],["What\u2019s it called?","The Other Woman. My wife named her. Put it on the bill of sale and made me sign twice."]]},Lysias:{role:"Revenue officer",examine:"His good sandals are already pointing towards home.",opening:"The tax office is closed for a religious holiday.",replies:[["Which god?","Whichever one lets us go home early."],["I\u2019ve come to pay.","A short holiday. Possibly over. What have you got?"],["I\u2019m due a refund.","A period of mourning has just begun."]]},Ione:{role:"Fruit seller",examine:"Purple thumbs. A single grape tucked behind one ear.",opening:"A satyr ate half the grapes. He left a very nice review.",replies:[["What did he say?","\u2018A fine, dry finish.\u2019 That was the wicker basket."],["The grape behind your ear\u2026","For my little girl. We play a game where she finds it and I have to be surprised. She\u2019s fourteen now. We still play."]]},Myrto:{role:"Keeper of the spring",examine:"There\u2019s a dry patch on the rim of the fountain exactly the shape of her elbow.",opening:"One obol for a wish. Two if you want her to keep it to herself.",replies:[["Who\u2019s listening?","The spring has a nymph. The dolphin\u2019s just the mouthpiece. Watch his little face when someone asks for a bigger one."],["What do people wish for?","In the morning, money. In the evening, someone to come home. By dark they\u2019re usually willing to swap."]]},Bion:{role:"Quay porter",examine:"He\u2019s worn a path in the stone between two places he\u2019d rather not be.",opening:"Give me a moment, will you?",replies:[["Where\u2019s the wine bar?","At the far end of the market. Green awning, just past the fruit stall."]]},Kore:{role:"Net mender",examine:"A knot in each end of her belt, in case she forgets. She\u2019s forgotten what.",opening:"My brother\u2019s been fishing for three days. So far he\u2019s caught a sandal.",replies:[["Just the one?","He\u2019s gone back for its mate. Says he knows where the shoal is."],["Was it any good?","Beautiful leather. Little wings at the heel. I told him to put it back before somebody comes looking."]]},cat:{name:"Harbor cat",role:"On the scales",examine:"A trace of blue on the left ear. A sardine in remarkably poor health.",opening:"The cat has declined to comment.",replies:[["Fish?","The cat sets down the sardine, very deliberately, on your foot."],["Who painted your ear?","He rubs his cheek against your shin. You now have a little blue mark, too."]]}},Zh={fountain:{name:"Dolphin fountain",verb:"Listen to",reach:1.96,solid:!0,examine:"The bronze is green except for the nose, polished bright by a thousand hopeful thumbs.",lines:["Beneath the splash of water, a woman whispers, \u201CI said a little bigger.\u201D","You hear a coin hit the bottom. A moment later, someone down there says, \u201COw.\u201D","For a moment the water falls upwards. Myrto carries on picking at her thumbnail."]},fish:{name:"Fish stall",verb:"Inspect",landing:[-2.16,.54],examine:"The price of sardines has been scratched out so often you can see daylight through the board.",lines:["One little tray under the counter is marked \u2018Losses\u2019. It\u2019s lined with a folded blanket."]},fruit:{name:"Fruit stall",verb:"Inspect",landing:[5.05,4.31],examine:"Figs at the front, suspiciously round apples at the back.",lines:["A notice reads \u2018No credit. No exceptions.\u2019 Below it, in a child\u2019s hand, \u2018Mum owes me two figs.\u2019"]},tree:{name:"Olive tree",examine:"Cloth strips tied to a low branch. Someone\u2019s written the name of a ship on each one."},house:{name:"Harbor house",examine:"Through an open shutter you hear a couple arguing in whispers. They stop when you do."},pot:{name:"Amphora",examine:"There\u2019s a hairline crack in the clay. Someone has mended it with the pitch they use on boats."},flowers:{name:"Bougainvillea",examine:"All that trouble to grow a flower the size of a fingernail. The pink bits are leaves."},crate:{name:"Cargo crate",examine:"\u2018This way up\u2019 is stamped on three different sides."},mosaic:{name:"Dolphin mosaic",examine:"Two dolphins chasing each other round the market. Neither has gained an inch since the founding of the city."},boat:{name:"Nikos\u2019s skiff",verb:"Board",examine:"The name on the stern has been painted over twice. You can still make out \u2018The Other Woman\u2019."}};var ar="#ebc899",pp="#b73d29",lc="#ca603b",fi="#fff0c6",bs="#70402b",vs="#bd7b44",Qr="#975731",mp="#45281f",cc="#2e3b40",Qo="#e4a039";var Dt=Ln(16);function Wi(i){return i[Math.floor(Dt()*i.length)]}function H_(i,e,t,n,s){let r=fe(i,e,t,n,Dt()*ut);r.scale.setScalar(s),Jr(r,Wi([lc,"#dd8145","#d89353"]),[[0,.48],[.16,.53],[1.3,1],[1.69,.98],[2.01,.51],[2.31,.5]],13);for(let[o,a,c]of[[.19,.59,.12],[1.4,1.014,.19],[1.65,1,.052],[1.98,.62,.08],[2.32,.61,.137]])Ve(r,cc,0,o,0,a,c,a,13);Ve(r,mp,0,2.391,0,.48,.01);for(let o of[-1,1])ui(r,lc,[[.46*o,2.2,0],[.89*o,2.19,0],[1.08*o,1.99,0],[.938*o,1.63,0]],.095)}function G_(i,e,t,n,s=.86){let r=fe(i,e,t,n,(Dt()-.5)*.32);Ae(r,bs,0,s/2,0,s,s,s);for(let o=0;o<5;o++)Ae(r,vs,(o-2)*s/5,s,0,s*.19,.026,s);for(let o=0;o<4;o++){let a=fe(r,0,s/2,0,o*Oe/2);for(let c=0;c<5;c++)Ae(a,c%2?Qr:"#a56a37",(c-2)*s/5,0,.505*s,s*.19,s,.023);for(let c of[-1,1])Ae(a,vs,c*.448*s,0,.528*s,.084*s,s,.05),Ae(a,vs,0,.448*s*c,.53*s,.84*s,.104*s,.05);Ae(a,vs,0,0,.547*s,.09*s,s*1.08,.048).rotation.z=.78}}function W_(i,e,t,n,s=1){for(let r=0;r<72;r++){let o=Dt()*ut,a=Dt()*.56*s,c=Dt()*.46*s;me(i,Wi(["#963651","#da2465","#eb4183","#f87d99","#82903e","#606b2d"]),e+a*te(o),t+c,n+a*xe(o),s*(.062+Dt()*.085))}}function X_(i,e,t,n){let s=fe(i,e,0,t);s.scale.setScalar(n),ui(s,bs,[[0,0,0],[.26,1.1,.05],[-.17,1.94,.1],[0,2.86,0]],.295,.085);for(let r=0;r<6;r++){let o=r*2.4,a=1+Dt()*.33,c=2.25+Dt()*.91,l=a*te(o),h=a*xe(o);ui(s,bs,[[.02,1.39,.04],[l*.69,c-.8,h*.59],[l,c,h]],.156,.062),ft(s,Qr,[0,.296,0],[.61*te(o),.06,.61*xe(o)],.16,.05);for(let d=0;d<5;d++){let f=Dt()*.89,p=me(s,Wi(f>.38?["#889446","#959c44","#acac50"]:["#515f29","#647730"]),l+Dt()-.51,c+f,h+Dt()-.51,.76,.51,.72,!0);p.rotation.y=Dt()*ut;for(let g=0;g<6;g++){let x=g*ut/6+.14*d,m=p.position.x+te(x)*.648,u=p.position.z+xe(x)*.648;me(s,g%2?"#849042":"#9ea155",m,p.position.y+.093,u,.154,.074,.089).rotation.y=-x+.64}}}}function q_(i,e){for(let t of[-1,1])for(let n of[-1,1])Ve(i,Qr,t*1.43,1.233,n*.658,.052,2.46);Ae(i,bs,0,.418,0,2.92,.78,1.36);for(let t=0;t<17;t++)Ae(i,t%2?vs:"#b16b39",1.36-.17*t,.43,.687,.158,.78,.036);for(let t of[-1,1])Ae(i,vs,0,.885,.667*t,3.01,.156,.056);for(let t=0;t<11;t++){let n=.311*(t-5),s=t%2?fi:e?"#c58732":pp;Ae(i,s,n,2.523,-.49,.311,.042,1.11).rotation.x=-.366,Ae(i,s,n,2.51,.502,.311,.046,1.096).rotation.x=.386,Ae(i,s,n,2.202,1.001,.311,.232,.047),Ve(i,s,n,2.091,1.001,.155,.058,.155,10).rotation.x=Oe/2}ft(i,Qr,[-1.86,2.72,0],[1.86,2.72,0],.063);for(let t=-1;t<=1;t++){let n=fe(i,t*.918,.875,0);n.rotation.x=.24,Ae(n,bs,0,0,0,.895,.092,1.272);for(let s of[-1,1])Ae(n,vs,s*.427,.023,0,.061,.19,1.29);if(e)for(let s=0;s<40;s++)me(n,Wi([["#a5ac3d","#708923"],["#ce542a","#e89729"],["#623058","#843962"]][t+1]),Dt()*.66-.33,.1+Dt()*.123,Dt()-.5,.104);else for(let s=0;s<4;s++){let r=fe(n,0,.106,.406-.274*s,Dt()*.27);me(r,s%2?"#85b7be":"#5e8e9a",-.054,0,0,.327,.084,.106,!0),me(r,cc,-.237,.071,.012,.027),Ht(r,"#68939d",[[.146,0,0],[.403,.012,-.141],[.403,.015,.145]])}}}function Y_(i,e,t,n){Ae(i,"#f5d49f",0,t/2,0,e,t,n),Ae(i,"#ae5030",0,.57,0,e+.048,1.14,n+.047);for(let o of[.17,1.11,1.24,t-.1])Ae(i,o===.17?ar:o===1.24?pp:fi,0,o,0,e+.145,o===.17?.34:.089,n+.145);for(let o of[-1,1])for(let a=0;a<8;a++)Ae(i,a%2?fi:ar,o*(e/2-.154),.24+a*.482,n*.5,.39,.468,.23);let s=-e*.195,r=fe(i,s,0,n/2);Ae(r,mp,0,1.5,.026,1.95,2.95,.089);for(let o=-4;o<=4;o++)Ae(r,o%2?Qr:"#91502e",o*.202,1.59,.093,.192,2.71,.055);for(let o of[-1,1])Ae(r,fi,o*.999,1.62,.147,.254,2.94,.33),Ae(r,bs,0,1.64+.822*o,.133,1.78,.123,.055),me(r,Qo,o*.197,1.552,.162,.082);Ae(r,fi,0,3.06,.142,2.429,.32,.42);for(let o=0;o<3;o++)Ae(r,o%2?ar:fi,0,.085+.17*o,.517-o*.166,3.19-o*.22,.17,1.141-.33*o);ft(r,bs,[1.18,2.84,.09],[1.18,2.84,1.15],.049),ui(r,Qo,[[1.18,2.84,1.1],[1.18,2.14,1.1],[1.18,2.14,.34],[1.18,2.84,.34]],.028);for(let o of[-1,1]){let a=.722+.38*o;for(let c of[-1,1])ft(r,Qo,[1.18,2.13,a],[1.18,1.772,a+c*.138],.014);Ve(r,Qo,1.18,1.761,a,.105,.05,.176)}for(let o of[-1,1]){let a=n*.22;Ht(i,ar,[[e/2*o,t,-n/2],[e/2*o,t,n/2],[e/2*o,t+a,0]]);let c=Math.atan2(a,n/2),l=n*.59,h=fe(i,0,t+a-l*.5*te(c),l*.5*xe(c)*o);h.rotation.x=c*o,Ae(h,"#923f29",0,0,.014*o,e+.53,.166,l-.056);let d=Math.floor((e+.53)/.348);for(let f=0;f<=d;f++)Ve(h,Wi([lc,"#db7444","#ce5833"]),-e/2-.26+f*(e+.52)/d,.08,0,.131,l,.134,7).rotation.x=Oe/2;for(let f=1;f<6;f++)Ae(h,"#b44e30",0,.093,n*.102*(f-3),e+.61,.073,.048)}Ve(i,lc,0,t+n*.22+.132,0,.163,e+.91,.163,10).rotation.z=Oe/2}function Z_(i){for(let[e,t,n,s]of[[.13,1.592,.26,ar],[.414,1.417,.473,"#e8c38f"],[.669,1.509,.148,fi],[.75,1.319,.029,"#409c99"],[.943,.324,.51,ar],[1.34,.266,.38,fi],[1.55,.714,.111,ar],[1.612,.614,.031,"#53b8b5"],[1.716,.143,.21,fi]])Ve(i,s,0,e,0,t,n,t,22);for(let e=0;e<22;e++){let t=fe(i,0,0,0,e*ut/22);Ae(t,e%2?"#f7d69c":"#f8dfb7",0,.69,1.412,.411,.138,.241),me(t,"#ce9157",0,.458,1.404,.101,.102,.037)}}function gp(i){let e=fe(i),t=fe(i),n=[],s=[],r=[],o=Nd(i),a=Kr(i,-9.85,-1.5,-Oe/2),c=kd(a),h=[Kr(i,-10.7,-7.56,-.43,1.58,!0),Kr(i,-21,-10,1.48,1.31,!0),Kr(i,-18,20,1.97,1.8,!0),Kr(i,-35,1,.5,1.45,!0)],d=(D,k,U,X)=>$r(i,D,.013,k,U,X),f=new Map;function p(D,k,U,X,Q={}){let ie=[k.position.x,k.position.z],ee={id:D,root:k,point:ie,verbs:X,...U,...Q};return f.set(D,ee),k.userData.targetId=D,ee}p("boat",a,Zh.boat,["board"],{landing:Ds});function g(D,k,U={}){let X=Zh[D],Q=X.verb?D:D+"-"+f.size;return p(Q,k,X,X.verb?["inspect"]:[],{kind:D,...U})}function x(D,k,U,X,Q,ie,ee){let ge=fe(i,k,0,U,X);Q(ge),et(ge);let Be=new Cn().setFromObject(ge),Pe=g(D,ge,{w:ie,d:ee,yaw:X,bounds:Be});return r.push(Pe),ie&&(n.push([k,U,ie,ee]),d(k,U,ie*3,(ee||ie)*3)),ge}for(let D=-5;D<11;D++)for(let U=0;U<28;U++){let X=-5.5+(D+5.5)*1.15,Q=-11+(U+.5)*.86,ie=Wi(["#e0bc90","#e7c79c","#ebcca4","#ddbd95","#f1cea3","#e4c39b"]);Ae(e,ie,X,-.097,Q,1.15-.012,.192,.847)}Ae(e,"#ae8562",3.7,-.861,1.04,18.4,1.503,24.08);for(let D=0;D<24;D++){Ae(e,fi,-5.474,-.145,D-10.5,.372,.318,.98);for(let k=0;k<3;k++)Ae(e,k===0?"#c59969":"#977757",-5.493,-.526-k*.48,D-10.506,.272,.461,.973)}for(let D=0;D<13;D++)Ae(e,Wi([Qr,vs,"#aa6d3b"]),-5.671-D*.348,-.091,-3.6,.331,.182,2.26);for(let D of[-6.25,-8.234,-9.862])for(let k of[-4.72,-2.48]){Ve(e,bs,D,-.619,k,.153,2.24);for(let U=0;U<4;U++)Ve(e,"#d7aa6b",D,.245+.045*U,k,.163,.037);n.push([D,k,.335])}g("mosaic",fp(i,2.189,1.484));for(let[D,k,U,X,Q,ie]of[[2.5,-8.59,9,4.337,4.36,0],[10.44,-7.85,6.782,3.889,5.63,0],[10.7,.5,8,4.148,4.15,-Oe/2],[7.5,10.49,9.58,3.9,4.31,Oe],[-3.7,10.65,4.02,3.5,4.5,Oe]]){let ee=x("house",D,k,ie,Be=>Y_(Be,U,X,Q),ie===-Oe/2?Q/2+.24:U/2+.24,ie===-Oe/2?U/2+.24:Q/2+.24),ge=fe(ee,U*.196,2.66,Q/2+.009);up(ge,0,0,0,U*.457)}n.push([.725,-5.91,1.89,.829],[5.6,7.96,1.96,.87],[9.049,-4.91,1.86,1.26],[8.43,2.074,1.36,1.68]);for(let[D,k,U,X]of[[-3.978,1.411,1.22,!1],[6.72,5.848,-2.85,!0]])x(X?"fruit":"fish",D,k,U,Q=>q_(Q,X),X?1.91:1.364,X?1.23:1.956);for(let[D,k,U]of[[-4.17,7.15,.86],[6.735,-4.18,1.16],[1.01,10.3,1.35],[-3.449,-9.26,1.08],[7.727,3.888,.91]])x("tree",D,k,0,X=>X_(X,0,0,U),.686);for(let[D,k,U,X]of[[-4.874,3.54,.4,!0],[-3.51,3.33,.277],[-4.76,-.772,.31],[-1.813,-5.83,.394,!0],[-1.179,-5.634,.292],[2.849,-5.669,.355],[3.63,-5.708,.507,!0],[4.541,-5.677,.318],[7.53,-2.482,.476,!0],[7.37,-1.776,.28],[4.03,6.43,.385,!0],[2.848,7.834,.351],[-1.477,7.588,.462,!0]])x(X?"flowers":"pot",D,k,0,Q=>{H_(Q,0,0,0,U),X&&W_(Q,0,U*2.31,0,U*2.91)},U+.2);for(let[D,k,U]of[[-4.232,-6.282,2],[-3.138,-6.383,1],[-4.675,-5.34,1],[-4.581,-1.624,1],[4.453,5.537,1],[-3.55,4.629,2],[7.849,.11,2]])x("crate",D,k,0,X=>{for(let Q=0;Q<U;Q++)G_(X,0,Q*.876,0)},.714,.714);let m=4.559,u=-1.83,_=fe(i,m,0,u);Z_(_),n.push([m,u,1.799]),d(m,u,5.15);let v=[],y=fe(_,0,1.688,0,-.831),T="#347c74",S="#65aca0";ui(y,T,[[.146,.02,-.19],[.096,.198,-.22],[0,.391,-.198],[-.06,.516,-.036],[-.07,.522,.164],[-.048,.424,.28]],.088,.161),me(y,T,-.069,.447,.279,.153,.147,.181,!0),ft(y,S,[-.062,.408,.303],[-.059,.314,.547],.081,.037);for(let D of[-1,1])me(y,Qo,D*.123-.059,.454,.342,.018),Ht(y,T,[[D*.096-.059,.491,.2],[D*.351,.321,-.048],[D*.101,.428,.015]]);Ht(y,T,[[-.067,.562,.164],[0,.801,-.213],[-.045,.572,-.113]]);for(let D=0;D<8;D++){let k=fe(_,0,0,0,ut*D/8);ui(k,"#9be8e4",Array.from({length:9},(U,X)=>[0,1.632-.873*(X/8)**2,.631+.487*X/8]),.027,.014);for(let U=0;U<3;U++){let X=D*ut/8+U*.07,Q=hi(i,new hs(.045,0),new Nt({color:"#d4ffef"}),m+te(X)*1.118,.768,u+xe(X)*1.118);v.push(Q)}}et(_);let A=g("fountain",_,{bounds:new Cn().setFromObject(_)});r.push(A);for(let D=0;D<72;D++){let k=D*ut/72,U=49+Dt()*7,X=U*xe(k),Q=U*te(k),ie=3+Dt()*9;me(t,Wi(["#778166","#b4a173","#868454"]),X,-1,Q,8,ie,9)}for(let[D,k]of[[-28,-17],[-31,23],[19,-18],[17,17],[-7,26],[4,-24]]){me(t,"#b0976f",D,-1.6,k,7.39,3.26,6,!0);for(let U=0;U<9;U++)me(t,Wi(["#65723e","#4a5b3b","#576631"]),D+Dt()*6-3,1.83,k+Dt()*5-2.5,.41,2+Dt()*2,.453,!0)}et(t),et(e),dp(e.children[0].material);function C(D,k,U,X,Q,ie=0){let ee=Hi(i,{outfit:1,...Q});ee.root.position.set(D,0,k),ee.root.rotation.y=U;let ge=p(X,ee.root,Yh[X],["talk"],{...ee,name:X,x:D,z:k,yaw:U,walk:ie,phase:Dt()*6});return s.push(ge),!ie&&!["Nikos","Bion","Ione","Damaris"].includes(X)&&n.push([D,k,.414]),ge}C(-2.363,1.7,1.419,"Thaleia",{form:1,build:2,face:1,style:2,cloth:3,scarf:1,outfit:3,shoes:2}),C(-.32,2.485,-1.94,"Doros",{build:0,face:3,style:4,beard:1,hair:1,cloth:1,outfit:4}),C(-5.013,-4.719,.9,"Nikos",{skin:2,face:2,beard:2,style:1,cloth:4,shoes:1}),C(2.617,-4.89,-.277,"Lysias",{build:2,face:2,skin:3,style:1,beard:3,scarf:2,outfit:2,shoes:1}),C(6.01,4.326,-2.479,"Ione",{form:1,style:5,skin:4,cloth:7,scarf:4,outfit:3}),C(6.491,-1.19,-1.64,"Myrto",{form:1,face:3,style:2,hair:4,cloth:5,outfit:4,shoes:2}),C(-.834,-3.6,1.55,"Bion",{beard:2,hair:2,build:0,cloth:2},0),C(1.82,4.825,1.55,"Kore",{style:3,hair:1,skin:3,form:1,cloth:6,face:1,shoes:2},1.85);let b=C(1.12,8.08,Oe,"Damaris",{form:1,build:2,style:4,hair:4,skin:2,cloth:3,scarf:1,outfit:4});b.landing=[1.16,6.35];let M=lp(i,n,r,p,f),P=fe(i,-2.4,0,3.326,.383);me(P,"#c06427",0,.196,0,.114,.115,.262,!0);for(let D of[-1,1])for(let k of[-1,1])ft(P,"#e99550",[.066*D,.174,.147*k],[.072*D,.012,.158*k],.046,.031);ui(P,"#b75520",[[0,.2,-.199],[0,.247,-.399],[.057,.473,-.458],[.142,.482,-.421]],.038,.027),et(P);let L=fe(P,0,.305,.177);me(L,"#e88b34",0,.023,.019,.118,.112,.111,!0);for(let D of[-1,1]){Ve(L,D>0?"#c66527":"#468098",D*.071,.126,0,.053,.119,.003,5),me(L,"#f7c284",D*.029,-.008,.118,.042,.037,.031,!0),me(L,"#ffe986",D*.049,.039,.111,.022,.024,.012,!0),me(L,cc,D*.049,.039,.121,.009,.023,.005,!0);for(let k of[-1,1])ft(L,"#ebddae",[D*.034,-.015,.143],[D*.152,k*.021,.175],.002)}me(L,"#723b33",0,.007,.15,.017,.012,.009),et(L);let V=fe(L);me(V,"#94b2b0",.019,-.052,.133,.184,.049,.048,!0),me(V,cc,-.107,-.039,.167,.009);for(let D of[-1,1])me(V,"#50808c",.197,-.052+.025*D,.132,.048,.027,.013).rotation.z=D*.65;et(V),s.push(p("cat",P,Yh.cat,["talk","pet"],{height:.51,reach:.79,yaw:.383})),n.push([-2.4,3.326,.36]);let B=rp(i,p,f,n),q=f.get("cat");return q.z=3.326,q.animate=D=>{let k=B.fed;V.visible=!k,L.rotation.x=k?.46+.14*te(D*5):.07*xe(D*2)},{sites:B,boat:a,talk:s,targets:f,occluders:r,ritual:M,nav:Uu(n),animate(D,k,U,X,Q,ie){c(D,k,X);for(let ee of[a,...h])Fd(ee,D);o(D,a,U);for(let[ee,ge]of v.entries())ge.position.y=.743+.134*Math.abs(te(D*4.48+ee));for(let ee of s){if(ee.directed)continue;let ge=ee.root.position,Be=ge.x,Pe=ee.id===Q,$=Math.hypot(ie.x-ge.x,ie.z-ge.z),se=ee===q&&B.fed?1.376:ee.yaw;if(ee.walk){if(!Pe){let be=ee.x+ee.walk*te((ee.phase+k)*.543),Ne=Math.hypot(ie.x-be,ie.z-ge.z);(Ne>.63||Ne>$||!ee.started)&&(ee.phase+=k,ge.x=be,ee.started=!0)}ee.point[0]=ge.x,se=Oe/2*Math.tanh(12*xe(ee.phase*.543))}Pe&&$<2.7&&(se=Math.atan2(ie.x-ge.x,ie.z-ge.z)),ee.root.rotation.y+=Xn(ee.root.rotation.y,se)*(1-Math.exp(-10*k)),ee.animate?.(D+ee.z,k,Math.abs(Be-ge.x),!1,ee.greet>D)}}}}var We=i=>document.getElementById(i),Jh=We("game"),Ts;try{Ts=new Yr({canvas:Jh,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(i){throw We("loader").textContent="This harbor needs WebGL 2. Please enable hardware acceleration or try another browser.",i}Ts.shadowMap.enabled=!0;Ts.shadowMap.type=ja;var mi=new Ri,lr=new Jt(36,1,.24,105);mi.background=new Ge("#cce5eb");mi.fog=new Ao("#d2e2dd",13,50);mi.add(new Di("#e0ebff","#e6c0b5",1.425));var dr=new Kn("#ffe5ba",2.827);dr.position.set(-10,16,6);dr.castShadow=!0;Object.assign(dr.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.1,far:51});var xp=innerWidth<720?1024:2048;dr.shadow.mapSize.set(xp,xp);dr.shadow.normalBias=.023;dr.shadow.bias=-24e-5;mi.add(dr);var ea=sp(),si=gp(mi),{boat:qi,nav:J_}=si,cr=Lu({getItem:i=>localStorage.getItem(i),setItem:(i,e)=>localStorage.setItem(i,e)}),eo={...ji};try{let i=cr.look;for(let[e,t]of Object.entries({...wn,...Qi}))Number.isInteger(i?.[e])&&t[i[e]]&&(eo[e]=i[e])}catch{}var wt=fe(mi,0,0,.29),hr=Hi(wt,eo);wt.rotation.y=-.05;var an=0,Xi=[],jo=!1,Ct=!1,Ji=!1,Gn=!1,Ms=0,$h=null,Ss=wt.rotation.y,tu=.095,Kh=0,to=!1,jr=!1,Qh=0,na=1,dn=ku(J_,si.targets),Yi=qd(lr,Ts,si),bp=Bd(We("map"),si),$_=Od(si,wt,lr,Yi),Zi=fe(mi),Mp=new Nt({color:"#fff2a0",side:kt}),K_=new Nt({color:"#9b5124",side:kt});function jh(i,e,t,n,s,r){let o=new Mt(new Xs(i,e,32,1,t,n),s);o.rotation.x=-Oe/2,o.position.y=r,Zi.add(o)}jh(.07,.107,0,Oe*2,Mp,.003);for(let i=0;i<4;i++){let e=i*Oe/2;jh(.255,.34,e+.09,Oe/2-.18,K_,0),jh(.276,.321,e+.11,Oe/2-.22,Mp,.004)}Zi.visible=!1;var Sp=0;function wp(i){Zi.visible=!!i,Sp=an,i&&Zi.position.set(i[0],Ct?er+.133:.036,i[1])}function Tp(){Ts.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(32e5/(innerWidth*innerHeight)))),Ts.setSize(innerWidth,innerHeight,!1),lr.aspect=innerWidth/innerHeight,lr.updateProjectionMatrix()}Tp();addEventListener("resize",Tp);function fc(){if(Gn){na=1,tu=-.435;return}Yi.reset()}We("north").onclick=fc;We("pace").onclick=()=>{jo=!jo,dn.send({type:"pace",running:jo}),We("pace").setAttribute("aria-pressed",jo),We("pace").title=jo?"Walk":"Run",We("pace").setAttribute("aria-label",We("pace").title)};var Ep=mu(We("chat"),cr.recent,()=>Dn.leave()),{say:Un}=Ep;function Ap(i,e=null){Xi=i,$h=e,wp(Xi.at(-1))}var ur=[-9.85,-1.5],yn;function Cp(i){let e=wt.getWorldPosition(Je());mi.attach(wt),yn={toSea:i,start:e,elapsed:0},Ss=i?-.31:Oe-.31,We("sail").disabled=We("edit").disabled=!0,Kt.refresh()}function Q_(i){let{toSea:e,start:t}=yn;yn.elapsed+=i;let n=st(yn.elapsed/.53,0,1),s=e?qi.localToWorld(Je(0,.235,0)):Je(Ds[0],0,Ds[1]);wt.position.copy(t).lerp(s,n),wt.position.y+=te(n*Oe)*.43,wt.rotation.y+=Xn(wt.rotation.y,Ss)*(1-Math.exp(-16*i)),hr.animate(an,i,i*1.16),n>=1&&(yn=null,We("sail").disabled=We("edit").disabled=!1,j_(e))}function j_(i){Ct=i,Ji=!1,Ms=0,We("sail").title=Ct?"Return to dock":"Board skiff",We("pace").hidden=We("edit").hidden=Ct,Kt.refresh(),We("sail").setAttribute("aria-label",We("sail").title),Ct?(qi.add(wt),wt.position.set(0,.235,0),wt.rotation.set(0,0,0),Ss=-Oe/2,fc()):(mi.add(wt),wt.position.set(Ds[0],0,Ds[1]),Ss=Oe/2,wt.rotation.set(0,Ss,0),qi.rotation.y=-Oe/2,qi.position.x=ur[0],qi.position.z=ur[1],dn.send({type:"stop"}),Un("Back on the pier."))}function ey(){Ji||yn||(Ct?(Ji=!0,Ap([[ur[0],-.03],ur],()=>Cp(!1)),Un("Heading back to the pier\u2026")):ia({type:"act",id:"boat",verb:"board"}))}We("sail").onclick=()=>ws({verb:"board"});var di=We("menu"),pi=We("tag"),Rp=We("conversation");function pr(){di.hidden=pi.hidden=!0}document.addEventListener("pointerdown",i=>{di.contains(i.target)||pr()});var Dn=Wd({account:cr,world:si,view:Yi,anchor:wt,camera:lr,choose:ws,say:Un,player:()=>hr,clock:()=>an,release(){dn.send({type:"release"}),Kt.refresh(),Ep.bottom()},closeJournal:()=>Kt.collapse(),clear(){Kt.close(),pr()}}),nu=Dn.leave,Kt=qu({account:cr,world:si,player:()=>hr,travel:dn,choose:ws,say:Un,away:()=>!!(Ct||yn||Ji),journal:Dn.showJournal,menu:Pp,tip(i,e,t){if(!i||!di.hidden){pi.hidden=!0;return}eu=null,pi.textContent=i,pi.hidden=!1,iu(pi,e+12,t>64?t-pi.offsetHeight-10:t+18)},clear:pr});function ia(i){dn.send(i)||(dn.send({type:"stop"}),Un("There\u2019s no clear way to get close enough.")),wp(dn.view.route?.steps.at(-1)?.b)}function ty(i){let e=si.targets.get(i.id);switch(i.verb){case"board":Cp(!0);break;case"trade":case"fish":case"cook":case"pickup":Kt.arrive(i),dn.send({type:"release"});break;case"feed":Dn.bowl();break;case"talk":Dn.speak(e);break;case"pet":e.pets=(e.pets??0)+1,Un(e.pets%2?"He leans into your hand. The purring starts before he\u2019s decided whether to let you hear it.":"You stop. A paw draws your hand back.","Harbor cat"),dn.send({type:"release"});break;case"inspect":if(e.id==="arch"&&Dn.atArch()||e.id==="counter"&&Dn.atCounter())break;e.line=((e.line??-1)+1)%e.lines.length,Un(e.lines[e.line],e.name),dn.send({type:"release"});break;case"miss":Un("They\u2019ve moved on. Try again.")}}function ny(i){if(Ji)return;vc(...i)||Un("Stay inside the bay. Select Return to dock to go ashore.");let e=[st(i[0],-30,-8.17),st(i[1],-.03,17)];Ap(qi.position.z<-.04?[[ur[0],-.03],e]:[e])}function ws(i){if(pr(),Gn&&i?.verb==="build"){en.build=i.id,ta=fr[i.id].motion;for(let s of hc)s();return}if(!i||Gn||yn||Ji||Dn.locked)return;let{verb:e,id:t,point:n}=i;if(!(Ct&&!["sail","board","examine"].includes(e)))switch(e!=="examine"&&Kt.stop(),Kt.close(),nu(),e){case"walk":ia({type:"walk",point:n});break;case"examine":{let s=si.targets.get(t);Un(s.examine,s.name);break}case"board":ey();break;case"sail":ny(n);break;case"stopWork":break;case"edit":au();break;default:ia({type:"act",id:t,verb:e})}}function Ip(i,e){if(i.textContent=e.label,e.name){let t=document.createElement("b");t.textContent=e.name,i.append(" ",t)}}function iu(i,e,t){i.style.left=st(e,5,innerWidth-i.offsetWidth-5)+"px",i.style.top=st(t,5,innerHeight-i.offsetHeight-5)+"px"}function Pp(i,e,t,n){if(!i.length)return;pi.hidden=!0;let s=document.createElement("small");s.textContent=n||"Choose action",di.classList.toggle("itemActions",!!n),di.replaceChildren(s);for(let r of[...i,{label:"Cancel"}]){let o=document.createElement("button");Ip(o,r),o.onclick=()=>{pr(),r.run?r.run():r.verb&&ws(r)},di.append(o)}di.hidden=!1,iu(di,e-24,t-17)}var eu,iy=Gu(Jh,{pick:(i,e,t)=>{if(Gn&&to){let s=ea.pickBuild(i);return s===void 0?[]:[{id:s,label:"Select",name:wn.build[s],verb:"build"}]}if(Gn||yn||Ji||Dn.locked)return[];let n=$_(i,e,t,Ct);return Kt.working&&n[0]?.verb==="edit"&&n.unshift({verb:"stopWork",label:Kt.working}),n},hover(i,e,t){let n=i?.[0],s=n&&di.hidden&&n.verb!=="walk"&&n.verb!=="sail";if(pi.hidden=!s,Jh.style.cursor=s?"pointer":"",s){let r=n.label+n.name;eu!==r&&(Ip(pi,n),eu=r),iu(pi,e+16,t-45)}},dismiss:pr,choose:ws,options:Pp,drag(i,e){Gn?tu+=i*.013:Yi.drag(i,e)},zoom(i){Gn?(to&&i<1&&ou(!1),na=st(na*i,.321,1.18)):Yi.zoomBy(i)}});We("map").onclick=i=>{let e=bp.pick(i);if(!e){fc();return}if(Ct&&!vc(...e)&&!Ji){Un("Choose a spot in the bay, or return to dock.");return}if(!Ct){for(let[t,n]of Object.entries(Ot))if(Math.hypot(e[0]-n.point[0],e[1]-n.point[1])<.87){ws({verb:"fish",id:t});return}}if(!Ct&&e[0]<-5.6&&Math.abs(e[1]+3.6)>1.15){Math.hypot(e[0]-ur[0],e[1]-ur[1])<1.65?ws({verb:"board"}):Un("The skiff is tied up beside the pier.");return}ws({verb:Ct?"sail":"walk",point:e})};function su(i){We("editor").classList.toggle("colors",i),We("colors").setAttribute("aria-pressed",i),We("body").setAttribute("aria-pressed",!i),We("fields").scrollTop=0}We("colors").onclick=()=>su(!0);We("body").onclick=()=>su(!1);var en,fr=[],ta,sy={form:"Frame",build:"Build",face:"Face",style:"Haircut",beard:"Beard",outfit:"Outfit",shoes:"Footwear",skin:"Skin",hair:"Hair",scarf:"Trim",cloth:"Tunic"},ry={skin:["Sand","Honey","Copper","Sienna","Umber","Espresso"],hair:["Black","Chestnut","Auburn","Gold","Silver","White"],scarf:["Madder","Ochre","Teal","Indigo","Plum","Charcoal","Olive","Ivory"],cloth:["Linen","Saffron","Sea","Iris","Rust","Moss","Rose","Bark"]},hc=[];for(let[i,e]of Object.entries(sy)){let o=function(a,c,l){let h=document.createElement("button");return h.textContent=a,h.setAttribute("aria-label",c),h.title=c,h.onclick=()=>{l(),ru()},s.append(h),h},t=wn[i]||Qi[i],n=document.createElement("div"),s=document.createElement("div");n.className=wn[i]?"select":"palette",s.className="row";let r=document.createElement("span");if(r.textContent=e,n.append(r,s),We("fields").append(n),wn[i]){let a=document.createElement("span");o("\u2039","Previous "+e,()=>en[i]=(en[i]+t.length-1)%t.length),s.append(a),o("\u203A","Next "+e,()=>en[i]=(en[i]+1)%t.length),hc.push(()=>a.textContent=t[en[i]])}else t.forEach((a,c)=>{let l=o("",e+" \xB7 "+ry[i][c],()=>en[i]=c);l.style.setProperty("--swatch",a),hc.push(()=>l.setAttribute("aria-pressed",en[i]===c))})}function ru(){for(let i of fr)$l(i.root);fr=to?wn.build.map((i,e)=>{let t=e===en.build?ta:{...ta},n=Hi(ea.scene,{...en,build:e},{motion:t});return n.root.position.x=(e-1)*ea.spacing,n}):[Hi(ea.scene,en,{motion:ta})];for(let i of hc)i()}var Lp=document.querySelectorAll("#preview [data-motion]");function Dp(i){jr=i,We("freeze").textContent=jr?"Resume":"Pause",We("freeze").title=jr?"Resume animation":"Pause the pose",We("freeze").setAttribute("aria-pressed",jr)}function Up(i){Kh=i,Dp(!1),Lp.forEach((e,t)=>e.setAttribute("aria-pressed",t===i))}function ou(i){to=i,na=1,We("compare").setAttribute("aria-pressed",i),We("preview").firstElementChild.textContent=i?"Select a build \xB7 Drag to rotate":"Drag to rotate \xB7 Zoom to inspect",ru()}Lp.forEach((i,e)=>i.onclick=()=>Up(e));We("compare").onclick=()=>ou(!to);We("freeze").onclick=()=>Dp(!jr);function au(i=!1){Ct||Gn||yn||(Kt.stop(),Kt.close(),en=i?{...ji}:{...eo},Qh=0,ta={},nu(),ia({type:"stop"}),Ms=0,Gn=!0,wt.visible=!1,We("tag").hidden=!0,We("preview").hidden=We("editor").hidden=!1,document.body.classList.add("edit"),fc(),su(!1),Up(0),ou(i||location.hash==="#builds"))}We("edit").onclick=()=>au();function lu(i){for(let e of fr)$l(e.root);fr=[],i&&(eo=en,$l(hr.root),hr=Hi(wt,eo),cr.look=eo,cr.save()||Un("Appearance changed for this visit only.")),(location.hash==="#builds"||location.hash==="#study")&&history.replaceState(null,"",location.pathname+location.search),wt.visible=!0,Gn=!1,Kt.refresh(),We("preview").hidden=We("editor").hidden=!0,document.body.classList.remove("edit")}We("cancel").onclick=()=>lu(!1);We("done").onclick=()=>lu(!0);We("dice").onclick=()=>{for(let[i,e]of Object.entries({...wn,...Qi}))en[i]=Math.floor(Math.random()*e.length);en.form&&(en.beard=0),ru()};addEventListener("keydown",i=>{if(i.key==="Escape"&&!We("tablet").open)if(Gn)lu(!1);else if(!di.hidden)pr();else if(Dn.locked||!Rp.hidden)nu();else{if(Kt.close()||Kt.stop()||Kt.collapse())return;!Ct&&!yn&&(Kt.stop(),ia({type:"stop"}))}});function oy(i,e){if(yn){Q_(i);return}if(!Ct){let o=dn.view.metres,a=dn.advance(e),c=dn.view;wt.position.set(c.point[0],0,c.point[1]),wt.rotation.y+=Xn(wt.rotation.y,c.heading)*(1-Math.exp(-17*i)),hr.animate(an,i,c.metres-o,c.running),c.route||(Zi.visible=!1);for(let l of a)ty(l);return}let t=qi,n=qi.position;Ms+=(Xi.length?4.82-Ms:-Ms)*(1-Math.exp(-4*i));let r=Ms*i;for(;Xi.length&&r>0;){let[o,a]=Xi[0],c=o-n.x,l=a-n.z,h=Math.hypot(c,l);h>.001&&(Ss=Math.atan2(c,l));let d=Math.min(r,h);if(h>0&&(n.x+=c/h*d,n.z+=l/h*d),r-=d,d>=h)Xi.shift();else break}if(Ct&&n.z<-.026&&(Ss=-Oe/2),t.rotation.y+=Xn(t.rotation.y,Ss)*(1-Math.exp(-5*i)),!Xi.length){Zi.visible=!1,Ms=0;let o=$h;$h=null,o?.()}hr.animate(an,i,0)}var _p=-1,yp,vp;function ay(i){let e=dn.view,t=Ct?Xi:e.route?.steps.filter(r=>r.from+r.d>e.metres-e.route.base).map(r=>r.b)??[];if((e.route||Xi.length||an-_p>.09||yp!==Yi.yaw||vp!==wt.rotation.y)&&(_p=an,yp=Yi.yaw,vp=wt.rotation.y,bp.draw(i,Yi.yaw,Ct?qi.rotation.y:wt.rotation.y,t,Ct,cr.life.tick)),Zi.visible){let r=1+.45*Math.exp(-10*(an-Sp))+.045*te(an*6);Zi.scale.setScalar(r),Zi.rotation.y=an*.56}let n=si.targets.get(e.focus),s=We("marker");if(s.hidden=!0,n?.height&&!Ct&&Rp.hidden&&!Dn.locked){let r=n.root.position.clone();r.y=n.height+.18,r.project(lr),r.z<1&&(s.hidden=!1,s.style.left=(r.x+1)*50+"%",s.style.top="calc("+(1-r.y)*50+"% + "+2*te(an*4)+"px)")}}var uc=performance.now();document.addEventListener("visibilitychange",()=>{uc=performance.now()});function Np(i){let e=Math.max(0,Math.min(i-uc,500)),t=e*.001;if(uc=i,an+=t,Gn){let n=jr?0:t;Qh+=n;for(let s of fr)s.root.rotation.y=tu,s.animate(Qh,n,[0,aa,la][Kh]*n,Kh===2);ea.render(Ts,Math.max(...fr.map(s=>s.height)),na,t,to?en.build:void 0)}else{oy(t,e);let n=wt.getWorldPosition(Je());si.animate(an,t,Ct?Ms/4.82:0,Ct&&!yn,dn.view.focus,n),Kt.update(an);let s=Dn.update(an,t,Ct||yn||Ji);Yi.update(t,n,Ct,s),Dn.project(),ay(n),iy(an),Ts.render(mi,lr)}requestAnimationFrame(Np)}(location.hash==="#builds"||location.hash==="#study")&&au(location.hash==="#study");Np(uc);We("loader").hidden=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
