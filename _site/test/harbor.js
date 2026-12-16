(()=>{function ku(i,e,t){let n=i.querySelector("#history"),s=i.querySelector("#fold"),r=Array.from(i.querySelectorAll("#channels button:not(#fold)")),o="All",a,c=!1,l=()=>{c=!n.clientHeight,c||(n.scrollTop=n.scrollHeight)};new ResizeObserver(()=>{c&&l()}).observe(n);function h(m){i.classList.toggle("folded",m),s.setAttribute("aria-expanded",!m),s.title=m?"Show chat":"Minimize chat",s.setAttribute("aria-label",s.title),m||l()}function u(m){o=m;for(let g of r)g.setAttribute("aria-pressed",g.textContent===o);for(let g of n.children)g.hidden=o!=="All"&&g.dataset.channel!==o;h(!1)}for(let m of r)m.onclick=()=>{t(),u(m.textContent)};s.onclick=()=>{t(),h(!i.classList.contains("folded"))};function d(m,g,x="Game",p){let f=n.scrollHeight-n.scrollTop-n.clientHeight<8;if(p&&a?.key===p.key&&a.channel===x)a.total+=p.quantity,a.row.textContent=p.summary(a.total);else{let _=document.createElement("div");if(_.dataset.channel=x,_.hidden=o!=="All"&&o!==x,g){let v=document.createElement("b");v.textContent=g+" \xB7 ",_.append(v)}_.append(m),n.append(_),n.children.length>100&&n.firstElementChild.remove(),a=p?{key:p.key,channel:x,row:_,total:p.quantity}:null}f&&l()}for(let m of e)d(m,null,"Local");return u("All"),d("Welcome to Portus Debitum."),{say:d,bottom:l}}var Lt={coin:{name:"Obols",stack:!0,about:"Good at any counter in Portus Debitum."},line:{name:"Flax handline",about:"Enough for sardines. The fish stall keeps spare lines for newcomers."},rod:{name:"Reed rod",about:"Catches mullet. Replaces the handline automatically and saves one tick per cast."},net:{name:"Weighted net",about:"Unfurls at the cove for octopus. The fastest way to catch sardines."},bait:{name:"Sandworms",stack:!0,about:"One worm per cast at the outer pilings."},thyme:{name:"Wild thyme",stack:!0,about:"A pinch goes a long way on hot coals."},fish:{name:"Sardine",about:"Silver as a new coin. The wine bar pays four obols for it hot off the grill."},mullet:{name:"Red mullet",plural:"red mullet",about:"Two gold stripes along its flanks. Best with fresh thyme."},octopus:{name:"Octopus",plural:"octopuses",about:"You check the lid twice."},pearl:{name:"Rose pearl",about:"Found in the mouth of a fish under a feeding gull. Thaleia knows a buyer."},grilled:{name:"Grilled sardine",food:4,about:"Salty fingers for the rest of the day."},roast:{name:"Thyme mullet",plural:"thyme mullet",food:8,about:"A good reason to get up before sunrise."},skewer:{name:"Octopus skewer",food:14,about:"Crisp at the edges, tender in the middle."}},zt={shallows:{name:"Inner pier",catch:"fish",level:1,gear:["line","rod","net"],ticks:7,xp:12,point:[-7.1,-1.69],landing:[-7.1,-2.87]},pilings:{name:"Outer pilings",catch:"mullet",level:2,gear:["rod"],cost:{bait:1},ticks:8,xp:24,point:[-7.92,-5.43],landing:[-7.92,-4.31]},cove:{name:"Potter\u2019s cove",catch:"octopus",level:4,gear:["net"],ticks:9,xp:40,point:[-6.69,5.51],landing:[-5.14,5.62]}},Vs={grilled:{level:1,cost:{fish:1},ticks:4,xp:12},roast:{level:2,cost:{mullet:1,thyme:1},ticks:5,xp:24},skewer:{level:4,cost:{octopus:1,thyme:1},ticks:6,xp:42}},Cr={fish:{name:"Thaleia\u2019s stall",stock:{line:0,bait:1,rod:14,net:62,fish:5},buys:{fish:2,mullet:6,octopus:11,pearl:34},line:"I\u2019ll buy anything from the sea. Except sandals. I\u2019ve got my own."},fruit:{name:"Ione\u2019s stall",stock:{thyme:2,grilled:7},buys:{fish:1,mullet:4,grilled:3,roast:8},line:"Rub a sprig between your fingers. There. Now imagine that on a mullet."},counter:{name:"The wine bar",stock:{grilled:6,roast:14,skewer:24},buys:{grilled:4,roast:10,skewer:17,pearl:24},line:"The first table\u2019s still waiting on its supper. What have you got?"}},Dc=["Fishing","Cooking"],zu=i=>32*(i-1)*(i-1),yo=i=>1+Math.floor(Math.sqrt(i/32)),Kn=(i,e)=>i.bag.reduce((t,n)=>t+(n?.id===e?n.qty:0),0),b0=i=>i.bag.filter(Boolean).length,Ma=i=>Number.isSafeInteger(i)&&i>0&&i<=1e8;function M0(){let i=Array(28).fill(null);return i[0]={id:"line",qty:1},{bag:i,xp:{Fishing:0,Cooking:0},fed:0,pending:0,paid:!1,casts:0,tick:0,ground:[],breakfast:"new",credit:!1,shrine:!1}}var S0=["new","errand","story","bowl","watch","refund","jar","hired","regulars"];function Vu(i){let e=M0();if(!i||!Array.isArray(i.bag)||i.bag.length!==28)return e;let t=n=>Object.hasOwn(Lt,n?.id)&&Ma(n.qty)&&(Lt[n.id].stack||n.qty===1);e.bag=i.bag.map(n=>t(n)?{id:n.id,qty:n.qty}:null);for(let n of["fed","pending","casts","tick"])Ma(i[n])&&(e[n]=i[n]);for(let n of["credit","paid","shrine"])e[n]=i[n]===!0;for(let n of Dc)Ma(i.xp?.[n])&&(e.xp[n]=i.xp[n]);return S0.includes(i.breakfast)&&(e.breakfast=i.breakfast),Array.isArray(i.ground)&&(e.ground=i.ground.filter(n=>t(n)&&Array.isArray(n.point)&&n.point.length===2&&n.point.every(Number.isFinite)).slice(0,28)),e}function as(i,e={},t={}){let n=i.bag.map(s=>s&&{...s});for(let[s,r]of Object.entries(e)){let o=r;for(let a=0;a<n.length&&o;a++){if(n[a]?.id!==s)continue;let c=Math.min(o,n[a].qty);o-=c,(n[a].qty-=c)||(n[a]=null)}if(o)return"You need "+r+" "+Lt[s].name.toLowerCase()+"."}for(let[s,r]of Object.entries(t)){let o=r;if(!o)continue;let a=Lt[s].stack,c=a&&n.find(l=>l?.id===s);if(c){c.qty+=o;continue}for(;o>0;){let l=n.indexOf(null);if(l<0)return"Bag full. Sell or drop something to make room.";let h=a?o:1;n[l]={id:s,qty:h},o-=h}}i.bag=n}function ls(i,e=0){e&&!i.paid&&(i.pending+=e,i.paid=!0),i.pending&&!as(i,{},{coin:i.pending})&&(i.pending=0)}function Uc(i,e,t,n){let s=Cr[e],r=(n?s?.buys:s?.stock)?.[t];return Number.isFinite(r)?n&&e==="fish"&&t==="fish"&&i.credit?r+1:r:null}var Ou=Object.keys(zt),vo=i=>Ou[Math.floor(i/50)%Ou.length];function bo(i,e){return zt[e].gear.filter(t=>Kn(i,t)).at(-1)}function Hs(i,e,t){let n=Object.hasOwn(zt,e)?zt[e]:null,s=n||(Object.hasOwn(Vs,t)?Vs[t]:null),r=n?"Fishing":"Cooking";if(!s)return"Unknown task.";if(yo(i.xp[r])<s.level)return"Requires "+r+" level "+s.level+".";if(n&&!bo(i,e))return"Get a "+Lt[n.gear[0]].name.toLowerCase()+" at the fish stall.";for(let[o,a]of Object.entries(s.cost??{}))if(Kn(i,o)<a)return"Missing "+Lt[o].name.toLowerCase()+".";if(n&&b0(i)===28)return"Bag full. Sell your catch at the fish stall."}function Hu(i,e,t){if(!zt[e])return Vs[t].ticks;let n=bo(i,e);return zt[e].ticks-(n==="net"?2:n==="rod"?1:0)}function Bu(i,e,t){let n=yo(i.xp[e]);i.xp[e]+=t;let s=yo(i.xp[e]);return{skill:e,xp:t,level:s,up:n<s}}function Rr(i,e){let{type:t,id:n,shop:s,index:r}=e,o=Number.isInteger(r)?i.bag[r]:null;switch(t){case"buy":case"sell":{let a=t==="sell",c=e.qty??1,l=Uc(i,s,n,a);if(l===null||!Ma(c)||c>1e4)return{error:"That trade isn\u2019t available."};if(!a&&["rod","net","line"].includes(n)&&(c>1||Kn(i,n)))return{error:"You already have that tool."};let h={[n]:c},u={coin:l*c},d=as(i,a?h:u,a?u:h);return d?{error:d}:(ls(i),{text:(a?"Sold ":"Bought ")+c+" \xD7 "+Lt[n].name+" \xB7 "+(a?"+":"\u2212")+c*l+" obols"})}case"move":return!o||!Number.isInteger(e.to)||e.to<0||e.to>=28?{error:"Choose another slot."}:([i.bag[r],i.bag[e.to]]=[i.bag[e.to],o],{});case"drop":return!o||!Array.isArray(e.point)||e.point.length!==2||!e.point.every(Number.isFinite)||i.ground.length>=28?{error:"Pick something up first."}:(i.ground.push({...o,point:e.point.slice()}),i.bag[r]=null,ls(i),{text:"Dropped "+Lt[o.id].name+"."});case"pickup":{let a=i.ground[r];if(!a||!Number.isInteger(r))return{error:"That\u2019s no longer there."};let c=as(i,{},{[a.id]:a.qty});return c?{error:c}:(i.ground.splice(r,1),{text:"Picked up "+Lt[a.id].name+"."})}case"eat":{let a=Lt[o?.id]?.food;return a?(i.bag[r]=null,i.fed+=a,ls(i),{text:"+25% Fishing XP for the next "+i.fed+" catches."}):{error:"That isn\u2019t a meal."}}case"catch":{let a=zt[n];if(!Object.hasOwn(zt,n))return{error:"Choose a fishing spot."};let c=Hs(i,n);if(c)return{error:c};let l=vo(i.tick)===n,h=l&&(i.casts+1)%7===0,u=as(i,a.cost,{[a.catch]:1});if(u)return{error:u};i.casts++;let d=l&&!as(i,{},{[h?"pearl":a.catch]:1}),m=a.xp+(l?a.xp/2:0)+(i.fed?a.xp/4:0);return i.fed&&i.fed--,{caught:a.catch,quantity:d&&!h?2:1,pearl:!!(d&&h),...Bu(i,"Fishing",m)}}case"cook":{let a=Vs[n];if(!Object.hasOwn(Vs,n))return{error:"Choose a recipe."};let c=Hs(i,null,n)||as(i,a.cost,{[n]:1});return c?{error:c}:{cooked:n,...Bu(i,"Cooking",a.xp)}}case"breakfast":{let c={new:{take:"errand"},errand:{hear:"story",pool:"bowl",return:"refund"},story:{pool:"bowl",return:"refund",hire:"watch"},bowl:{feed:"jar"},watch:{feed:"hired"},refund:{return:"regulars"}}[i.breakfast]?.[e.choice];if(typeof c!="string")return{error:"That errand has changed."};if(e.choice==="feed"&&!e.stall){let l=as(i,{fish:1});if(l)return{error:l}}if(i.breakfast=c,["jar","hired","regulars"].includes(c)){i.credit=!0;let l=!!as(i,{},{grilled:1});return l&&(i.pending+=4),ls(i),{text:"Thaleia now pays 3 obols per sardine. "+(l?"4 obols held for a free slot.":"She wrapped up a grilled sardine for you.")}}return{}}default:return{error:"Unknown action."}}}var Wu="The First Thing You Hear",Ir=[3,7,14,12],Fc=[5,8,10,1];function Xu(i=0){return{stage:"offer",layout:i,bells:Fc[i],pulls:0}}function qu(i){return Xu((i.layout+1)%Fc.length)}var Yt={sale:{bion:"There\u2019s a chair free by the stove. The one by the door\u2019s taken.",nikos:"I made nine crossings yesterday. On the tenth I sat in the boat for an hour and let the man on the other side wave.",fee:5,role:"Wine seller",text:"Petrel sold. Bion has his bar. Nikos works the skiff."},grain:{fee:0,bion:"If you want work, put your name down. If you want to know how my hand is, ask me on the way home.",nikos:"He hired six men this morning. Sent two home for being drunk and another one for calling him sir.",role:"Hiring clerk",text:"Nikos found Bion lighter work. Petrel stayed in the family."},hands:{fee:0,bion:"The lad asked for a share of the catch. Good sign. He\u2019s seen us fish.",nikos:"I still wake up early to help him with the jars. By the time I get there he\u2019s sitting on one, eating his breakfast.",role:"Fisherman",text:"The brothers hired a lad to do the lifting. They kept Petrel."},signed:{bion:"Try the olives. Nikos brings me a jar every week. I\u2019m starting to think he\u2019s buying them back off the customers.",nikos:"If Damaris writes, tell her I\u2019ve put three aside already. Four if my brother ever pays for those olives.",fee:2,role:"Wine seller",text:"You witnessed the lease. Nikos kept Petrel and pledged his skiff."},baths:{fee:0,bion:"I went to look at that counter by the baths. I\u2019d have to sell towels as well. I can sell towels.",nikos:"Doros has offered to be our witness. I\u2019ve told him which day. I\u2019ve told his mother which day, too.",role:"Quay porter",text:"The lease went to someone else. The brothers are looking by the baths."}},Yu={offer:["Bion","Speak to Bion"],bells:["arch","Quiet the bells at the shrine"],ready:["arch","Wave to Bion at the arch"],public:["Nikos","Answer Nikos at the arch"],figs:["Nikos","Hear what Nikos heard"],lease:["Damaris","Meet Nikos at the wine bar"]};function To(i){return Yt[i.stage]?["Bion",i.visited?"Quest complete":"Find Bion the next day"]:Yu[i.stage]}function Zu(i){let e=i?.layout,t=Xu(Number.isInteger(e)&&Fc[e]?e:0);return!i||![...Object.keys(Yu),...Object.keys(Yt)].includes(i.stage)||(t.stage=i.stage,t.stage==="bells"&&Number.isInteger(i.bells)&&i.bells>0&&i.bells<=15?(t.pulls=Number.isSafeInteger(i.pulls)&&i.pulls>0?i.pulls:0,(i.bells!==15||t.pulls>0)&&(t.bells=i.bells)):t.stage!=="offer"&&t.stage!=="bells"&&(t.bells=0),Yt[t.stage]&&i.visited===!0&&(t.visited=!0)),t}function Ju(i){let e;for(let t=1;t<=15;t++){let n=i,s=[];Ir.forEach((r,o)=>{t&1<<o&&(n^=r,s.push(o))}),!n&&(!e||s.length<e.length)&&(e=s)}return e}var w0={offer:{accept:"bells"},ready:{sell:"sale",expose:"public",listen:"figs"},public:{tell:"grain",private:"hands"},figs:{follow:"lease",decline:"baths"},lease:{witness:"signed",decline:"baths"}};function kc({balance:i,pledge:e}){return i!==10?"Nikos taps the stack. \u201CThere\u2019s twenty there already. She only wants thirty in all.\u201D":e!=="skiff"?"\u201CPetrel\u2019s how I\u2019ll pay her back. It\u2019s the little skiff she can take if I don\u2019t.\u201D":null}function $u(i,e,t){if(e==="witness"&&(!t||kc(t)))return i;if(i.stage==="bells"&&Number.isInteger(e)&&Ir[e]){let s=i.bells^Ir[e];return{...i,stage:s?"bells":"ready",bells:s,pulls:i.pulls+1}}if(Yt[i.stage]&&e==="finish"&&!i.visited)return{...i,visited:!0};let n=w0[i.stage]?.[e];return typeof n!="string"?i:{...i,stage:n}}var Pr=(i,e,t)=>({who:i,text:e,mood:t}),je=(i,e)=>Pr("Bion",i,e),Cn=(i,e)=>Pr("Nikos",i,e),Mo=(i,e)=>Pr("Damaris",i,e),An=(i,e)=>Pr("you",i,e),Dt=(i,e)=>({who:e,text:i,silent:!0}),fn=(i,e,t)=>({label:i,to:e,mood:t}),dn=(i,e,t)=>({label:i,to:e,event:t,silent:!0}),mt=(i,...e)=>({lines:i,choices:e}),Ci=dn("Walk away.","walk"),wo=dn("Leave."),Nc=fn("What do you need the money for?","hand"),Gu=fn("Could Nikos buy your half?","short"),So=dn("Back to the harbor.",null,"finish"),T0=dn("Leave without signing.","lost","decline"),E0={offer:mt([je("How loud can you shout?","wary")],fn("HOW MUCH?","loud","shout"),fn("What do you need shouted?","job"),dn("Pull your sleeve free.","walk")),loud:mt([Dt("A dockhand drops a crate. Bion gives him a little wave.","Bion"),je("Lovely. That\u2019s about right.","smile"),je("Five obols. Keep it down for a bit.","quiet")],fn("What\u2019s the job?","job"),Ci),walk:mt([Dt("Bion steps aside. A moment later you hear him trying his luck with someone else.","Bion"),je("How loud can you shout?"),Pr("Ione","You know damn well how loud I can shout, Bion.","dry")],wo),job:mt([je("My brother Nikos is up at the shrine of Hermes. He\u2019s asking the god a question.","wary"),je("When he walks through the bell arch and takes his fingers out of his ears, shout \u201CSell it!\u201D"),je("Five obols if you do it.")],fn("Why\u2019s he got his fingers in his ears?","hermes"),fn("Sell what?","boat"),Ci),hermes:mt([je("You whisper a question to Hermes, stop up your ears and walk out of the market."),je("First thing you hear outside, that\u2019s his answer."),An("And you want it to be me."),je("Well, he\u2019d know my voice.","dry")],fn("What\u2019s he thinking of selling?","terms"),Ci),terms:mt([je("Our fishing boat, Petrel. Half his, half mine. We\u2019ve got a buyer offering sixty obols. I want my thirty."),An("What will he do for work?"),je("He\u2019s still got his little skiff. Says there\u2019s no money in ferrying people across the bay.")],Nc,Ci),boat:mt([je("Our fishing boat, Petrel. We own half each. There\u2019s a man offering sixty obols for her."),je("I want my thirty. Nikos says he can\u2019t make a living ferrying people in his little skiff."),je("So he\u2019s gone to ask Hermes."),An("And if I shout, he\u2019ll take that for an answer?"),je("That\u2019s how it works here. You ask Hermes, cover your ears and walk out. First thing you hear outside is what the god says.")],Nc,fn("Why don\u2019t you shout it?","voice"),Ci),voice:mt([je("We shared a bed till I was fourteen. I can\u2019t so much as fart in the next room without him knowing it\u2019s me.","dry")],Nc,Ci),hand:mt([Dt("Bion rests his right hand on the wall. With his left he straightens two of the fingers.","Bion"),je("Dropped a jar of oil yesterday. That\u2019s the third.","down"),je("The woman who runs the wine bar\u2019s giving up the lease. Thirty obols and the place is mine. I can do most of it sitting down.")],Gu,fn("Does he know about your hand?","oil"),Ci),oil:mt([je("He knows about the oil."),An("What did you tell him?"),je("That I\u2019d been drinking.","down"),An("And that\u2019s better?"),je("I can tell him I\u2019ve stopped drinking.","quiet")],Gu,Ci),short:mt([je("He\u2019s got twenty. My half\u2019s worth thirty. I asked the landlady if she\u2019d wait for the other ten."),je("She\u2019s off to live with her son in Rhodes. She wants the lot before she goes."),An("Where\u2019s my five coming from, then?"),Dt("Bion counts five obols into his palm.","Bion"),je("There goes the wine for opening night.","dry"),Dt("Four faint notes carry across the water from the town.","Bion"),je("Oh, hell. Last time those went off he took it to mean he should join the navy."),je("Head inland to the dolphin fountain. Follow the blue banners north. I\u2019ll meet you at the arch."),je("Tie up the bells before he comes through. Give me a wave when it\u2019s quiet.")],dn("Take the job. Quiet the bells.",null,"accept"),Ci),waiting:mt([je("Blue banners, north of the dolphin fountain. Give me a wave when you\u2019ve quieted the bells."),je("Five obols to shout \u201CSell it!\u201D as soon as his hands come down.","quiet")],wo),question:mt([Cn("Give me a minute. I\u2019m trying to work out how to ask a god a question without telling him what to say.","down")],wo),answer:mt([Dt("A boy puts two figs back. Ione opens her mouth to call after him. Nikos lowers his hands. You can speak first.","Nikos")],{...fn("Sell it!","sold","shout"),event:"sell"},{...fn("Bion offered me five obols to shout \u201CSell it!\u201D","public"),event:"expose"},dn("Keep quiet and listen.","figs","listen")),sold:mt([Dt("Your voice echoes off the houses. Nikos looks up at the sky.","Nikos"),Cn("All right, then.","down"),Dt("Nikos goes to shake hands with the buyer. Bion slips you five warm coins.","Bion"),je("Come by the wine bar tomorrow. I\u2019ll put out some olives.","smile")],dn("Let the evening pass.")),public:mt([Cn("Five? I\u2019ve been buying your bloody drinks all week.","dry"),je("Can we do this somewhere else?","wary"),Cn("No, I think we\u2019ve got a pretty good crowd.","dry"),Dt("Bion walks off. Nikos watches him go.","Nikos")],{...fn("He\u2019s having trouble with his hand.","told"),event:"tell"},{...fn("Go after him. He ought to tell you himself.","alone"),event:"private"}),told:mt([Cn("His hand?"),An("He\u2019s losing his grip. He wants to take over the wine bar."),Dt("Nikos looks at the oil stain down the front of Bion\u2019s tunic.","Nikos"),Cn("Oh, shit. I made him pay for that jar.","down")],dn("Let him catch up with Bion.")),alone:mt([Dt("Nikos follows Bion down the steps. Whatever they say to each other is lost in the noise of the market.","Nikos")],dn("Let the evening pass.")),figs:mt([Pr("Ione","Take them, love. Your mother can pay me when she\u2019s got it.","smile"),Dt("The boy takes the figs. Nikos watches him run off.","Nikos"),Cn("Did you hear that?"),An("I did."),Cn("Come with me to the wine bar. I want the landlady to hear that word for word.")],dn("Meet him at the wine bar.",null,"follow"),dn("Repeat the words and go.","lost","decline")),lease:mt([Dt("Nikos sets twenty obols on the counter.","Nikos"),Cn("I\u2019m buying Bion\u2019s half of our fishing boat. Here\u2019s twenty towards his lease. I\u2019ll owe you ten."),Mo("I\u2019ve already told him. Thirty up front.","dry"),Cn("I asked Hermes. Go on, tell her what he said.")],fn("Take them, love. Your mother can pay me when she\u2019s got it.","termsOfLease")),termsOfLease:mt([Mo("That\u2019s very generous of my mother. She\u2019s been dead nine years.","dry"),Cn("Look, if I don\u2019t pay by spring, you can have my skiff."),Dt("She runs her thumb down the little stack of coins.","Damaris"),Mo("The little one tied up at the pier?"),Cn("That\u2019s the one."),Mo("All right. I\u2019ll give your friend here two obols to witness it.")],{...dn("Check the wax tablet.","seal","witness"),challenge:"lease"},T0),seal:mt([Dt("You press your seal into the wax. Damaris pays you from her own purse.","Damaris"),Mo("Here\u2019s your two. You\u2019d be amazed how often a man forgets which boat he meant.","dry")],dn("Let the evening pass.")),lost:mt([Dt("By the time Nikos returns with Doros as a witness, Damaris has already let the bar.","Nikos")],dn("Let the evening pass.")),sale:mt([Dt("Bion\u2019s put a stool by the stove. There\u2019s a second one beside it.","Bion"),An("Is Nikos coming?"),je("He\u2019s taking people across the bay in the skiff. Said he\u2019d come when he\u2019d earned what he used to make fishing.","down"),Dt("Bion stirs the pot.","Bion"),je("Have you eaten?")],So),grain:mt([Dt("Bion is taking names for a crew to unload the grain boats. He holds the tablet steady with his knee.","Bion"),je("Nikos got me this. Reckons I can tell a lazy bastard when I see one."),An("And the boat?"),je("Still ours."),Dt("He hands you the tablet.","Bion"),je("Next time somebody asks about my hand, send them to me.","quiet")],So),hands:mt([je("We\u2019ve taken on a lad to do my lifting. Wages come out of my half of the catch."),An("Did you tell Nikos?"),je("Showed him. He tried to straighten the fingers for me."),Dt("He looks towards the pier.","Bion"),je("He was always a bit thick about what he could mend.","smile")],So),signed:mt([Dt("Bion is behind the counter, pouring with his left hand.","Bion"),An("I thought you couldn\u2019t afford wine."),je("I had five obols left over, didn\u2019t I?","smile"),Dt("He gives you the first cup.","Bion")],So),baths:mt([je("Nikos took Doros along to witness the lease. Too late. Somebody else got it."),An("What will you do?"),je("There\u2019s another counter to let by the baths. I\u2019m taking a witness with me this time.")],So)};function Ku(i,e){return e==="afterBion"?mt([je(Yt[i.stage].bion)],wo):e==="afterNikos"?mt([Cn(Yt[i.stage].nikos)],wo):E0[e]}function ju(i,e){if(Yt[i.stage]&&e==="Nikos")return"afterNikos";if(i.visited&&e==="Bion")return"afterBion";if(e==="Bion"){if(i.stage==="offer"||Yt[i.stage])return i.stage;if(i.stage==="bells"||i.stage==="ready")return"waiting"}if(e==="Nikos"){if(["public","figs","lease"].includes(i.stage))return i.stage;if(!Yt[i.stage])return"question"}if(e==="Damaris"&&i.stage==="lease")return"lease"}var Qu="obol.port.player.v2";function ef(i){let e=!0;function t(c){try{return JSON.parse(i.getItem(c))}catch{return e=!1,null}}let n=t(Qu),s=n?.oracle??t("obol.port.oracle.v1"),r=Zu(s),o=Vu(n?.life);n||ls(o,Yt[r.stage]?.fee);let a={oracle:r,life:o,look:n?.look??t("obol.port.look.v1"),recent:Array.isArray(s?.recent)?s.recent.filter(c=>typeof c=="string").slice(-34):[],get saved(){return e},save(){try{i.setItem(Qu,JSON.stringify({look:a.look,life:o,oracle:{...a.oracle,recent:a.recent}})),e=!0}catch{e=!1}return e}};return a}function tf(i){let e=null,t=0;function n({spot:c,dish:l,once:h=!1},u=t){let d=Hs(i,c,l);return d?{error:d}:(e={spot:c,dish:l,once:h,tool:c&&bo(i,c),start:u,ticks:Hu(i,c,l)},{})}function s(){e=null}function r(){if(e)return e.spot&&bo(i,e.spot)!==e.tool?"Fishing gear changed. Cast again.":Hs(i,e.spot,e.dish)}function o(c){let l=[];for(;t<c;){if(t++,i.tick++,!e||t<e.start+e.ticks)continue;let{spot:h,dish:u,once:d}=e,m=r(),g=m?{error:m}:Rr(i,h?{type:"catch",id:h}:{type:"cook",id:u}),x=g.error||r();d||x?s():e.start=t,l.push({...g,finished:!e,reason:h?x:null})}return l}function a(c){return e?Math.max(0,Math.min(1,(c-e.start)/e.ticks)):0}return{start:n,cancel:s,advance:o,progress:a,invalid:r,get job(){return e}}}var Rn={west:-5.5,east:32.5,north:-22,south:20},jn=[14.5,-13.5],Sa=[14.5,0],Qn=[21,12.5],nf=[16.6,8.64],Ri=(i=0,e=0)=>[jn[0]+i,jn[1]+e],ei=(i=0,e=0)=>[Qn[0]+i,Qn[1]+e],wa=[[[-5.5,-3.6],[1,-3.6],[2.2,1.5],[14.5,1.5],[26,1.5]],[[14.5,-19],[14.5,0],[14.5,5.5],[21,5.5],[21,11.6]],[[2.2,1.5],[2.2,9.4],[11,9.4],[11,5.5],[14.5,5.5]],[[26,10],[26,-10.5],[14.5,-10.5]],[[2.2,-3.6],[2.2,-12.1],[14.5,-12.1]]],sf=[[4.3,-8,7.6,4.6,4.34,0],[7.45,-16.9,6.3,3.96,5.18,0],[2.12,-19,4.96,4.83,4.14,1],[20.87,-17.11,6.1,4.63,5,0],[27.91,-16.25,6.64,3.87,4.54,0],[20.79,-5.25,6.27,4.48,5.86,-1],[29.4,-4.04,8.4,4.12,4.59,-1],[29,7.25,7.49,5.54,4.5,-1],[21.8,16.73,8.94,4.91,4.76,2],[11.92,16.98,7.16,4.28,4.39,2],[4.04,15.56,6.64,3.91,4.87,2],[7.06,5.58,5.94,4.44,3.47,2]],rf=[[-4.16,7.9,.88],[-3.43,-9.41,.94],[-1.93,-14.63,1.25],[5.31,-12.86,.81],[10.15,-4.74,1.02],[11.17,3.4,.87],[17.87,3.49,.98],[15.5,12.49,1.04],[6.8,11.61,.77],[24.8,8.83,1.05],[27.13,14.52,.94],[29,-10.61,.87],[23.27,-8.87,.85],[24.18,-.47,.97],[21.38,3.58,.82],[8.55,-8.53,.86],[11.09,-9.72,.73],[17.95,-9.59,.87]],of=[[11.45,-17.9],[17.47,-17.9],[11.3,-14.36],[17.71,-14.36],[24.64,13.91],[16.92,14.62],[29.85,13.93],[-4.18,13.64],[-3.48,-18.51]];var Eo=(i,e)=>i>=-5.27&&i<=Rn.east-.42&&e>=Rn.north+.42&&e<=Rn.south-.42||i>=-9.76&&i<=-5&&Math.abs(e+3.6)<=.91,Oc=(i,e)=>i>=-30&&i<=-8.17&&e>=-.03&&e<=17;function ti(i,e){return Math.atan2(Math.sin(e-i),Math.cos(e-i))}function af(i){let n=Rn.north-1,s=Math.ceil((Rn.east- -11)/.25)+2,r=Math.ceil((Rn.south-n)/.25)+2,o=(x,p)=>Math.round((x- -11)/.25)+s*Math.round((p-n)/.25),a=x=>[x%s*.25+-11,Math.floor(x/s)*.25+n],c=(x,p)=>Eo(x,p)&&!i.some(([f,_,v,y])=>y===void 0?(x-f)**2+(p-_)**2<v*v:Math.abs(f-x)<v&&Math.abs(_-p)<y),l=([x,p],[f,_])=>{if(!Eo(x,p)||!Eo(f,_))return!1;let v=f-x,y=_-p,T=v*v+y*y;if(!T)return c(x,p);if(x<-5.27!=f<-5.27&&Math.abs(p+y*(-5.27-x)/v+3.6)>.91)return!1;for(let[S,A,C,b]of i){let M=S-x,P=A-p;if(b===void 0){let L=Math.min(1,Math.max(0,(M*v+P*y)/T));if((M-v*L)**2+(P-y*L)**2<C*C-1e-10)return!1}else{if(!v&&Math.abs(M)>=C||!y&&Math.abs(P)>=b)continue;let L=v?(M-Math.sign(v)*C)/v:-1/0,O=y?(P-Math.sign(y)*b)/y:-1/0,N=v?(M+Math.sign(v)*C)/v:1/0,Z=y?(P+Math.sign(y)*b)/y:1/0;if(Math.max(0,L,O)<Math.min(1,N,Z)-1e-10)return!1}}return!0},h=new Set;for(let x=0;x<r*s;x++)c(...a(x))&&h.add(x);let u=new Map,d=[1,-1,s,-s,s+1,s-1,-s-1,-s+1];function m(x,p,f){if(!f&&u.has(x))return u.get(x);let _=[];for(let v of d){let y=x+v;if(!h.has(y))continue;let T=a(y);l(p,T)&&_.push({j:y,p:T,length:Math.hypot(T[0]-p[0],T[1]-p[1])})}return f||u.set(x,_),_}function g(x,p){if(c(...p)&&l(x,p))return[p];if(!c(...p)){let b=1/0,M=p;for(let P of h){let[L,O]=a(P),N=(L-p[0])**2+(O-p[1])**2;N<b&&(b=N,M=[L,O])}p=M}let f=b=>Math.hypot(b[0]-p[0],b[1]-p[1]),_=o(...x),v=[_],y=new Map([[_,{cost:0,score:0,p:x}]]),T=_;for(;v.length;){let b=0;for(let L=1;L<v.length;L++)y.get(v[L]).score<y.get(v[b]).score&&(b=L);let M=v[b];v[b]=v[v.length-1],v.pop();let P=y.get(M);if(f(P.p)<f(y.get(T).p)&&(T=M),f(P.p)<.25*.75)break;for(let{j:L,p:O,length:N}of m(M,P.p,M===_)){let Z=P.cost+N;(y.get(L)?.cost??1/0)<=Z+1e-7||(y.has(L)||v.push(L),y.set(L,{from:M,p:O,cost:Z,score:Z+f(O)}))}}let S=[];for(let b=T;b!==_;b=y.get(b).from)S.unshift(y.get(b).p);l(y.get(T).p,p)&&S.push(p);let A=[],C=x;for(;S.length;){let b=S.length-1;for(;b>0&&!l(C,S[b]);)b--;A.push(C=S[b]),S.splice(0,b+1)}return A}return{free:c,route:g,clear:l}}var Xs=600,Ta=1.64,Ea=3.92,qs=[-9.32,-3.075],Lr=18,Bc=21,Gs=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]),Ws=(i,e)=>Math.atan2(e[0]-i[0],e[1]-i[1]),cf=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t];function A0(i,e,t,n,s){let r=[],o=0,a=i;for(let d of e){let m=Gs(a,d);m<1e-7||(r.push({a,b:d,from:o,d:m}),o+=m,a=d)}if(!r.length)return null;t=Math.min(t,Math.sqrt(2*Lr*o));let c=Math.min(n,Math.sqrt((2*o+t*t/Bc)/(1/Bc+1/Lr))),l=Math.abs(c-t)/Bc,h=Math.max(0,(o-(t+c)*l/2-c*c/(2*Lr))/c),u=l+h+c/Lr;return{steps:r,length:o,speed:t,peak:c,start:s,ramp:l,cruise:h,duration:u}}function lf(i,e){let t=i.find(n=>e<n.from+n.d);return t?cf(t.a,t.b,(e-t.from)/t.d):i.at(-1).b}function C0(i,e){let{steps:t,length:n,start:s,duration:r,peak:o,ramp:a,cruise:c}=i,l=(e-s)/1e3,h,u;if(l>=r)return{point:t.at(-1).b,speed:0,d:n,heading:Ws(t.at(-1).a,t.at(-1).b)};l<a?(h=i.speed+(o-i.speed)*l/a,u=(h+i.speed)*l/2):l<a+c?(h=o,u=(o+i.speed)*a/2+o*(l-a)):(h=Lr*(r-l),u=n-h*h/(2*Lr));let d=lf(t,u);return{point:d,speed:h,d:u,heading:Ws(d,lf(t,u+.11*h+.02))}}function R0(i,e,t){let{point:n,reach:s=.94,landing:r}=t;if(r){let h=i.route(e,r);return Gs(h.at(-1)??e,r)<.19?h:null}let o=Ws(n,e),a=[];Gs(e,n)<=s+.18&&Gs(e,n)>s-.24&&a.push(e);for(let h=0;h<20;h++){let u=o+Math.ceil(h/2)*(h%2?-1:1)*Math.PI/10,d=[n[0]+s*Math.sin(u),n[1]+s*Math.cos(u)];i.free(...d)&&a.push(d)}let c=a.filter(h=>t.solid||i.clear(h,cf(n,h,.56))),l=c.find(h=>i.clear(e,h));if(l)return[l];for(let h of c){let u=i.route(e,h);if(Gs(u.at(-1)??e,h)<=.12)return u}return null}function hf(i,e,t=[0,.29]){let n={at:0,point:t,heading:-.05,speed:0,metres:0,running:!1,route:null,action:null,focus:null},s=[],r=0,o=n;function a(d,m){if(!d.route)return{...d,at:m};let{point:g,speed:x,d:p,heading:f}=C0(d.route,m),_=d.action?.point,v=_?ti(f,Ws(g,_)):0,y=Math.max(0,1-(d.route.length-p)/.23);return{...d,at:m,point:g,speed:x,metres:d.route.base+p,route:x===0&&m>d.route.start?null:d.route,heading:f+v*y}}function c(d,m,g,x=d.running){let p=d.speed;m.length&&(p*=Math.max(0,Math.cos(ti(d.heading,Ws(d.point,m[0])))));let f=A0(d.point,m,p,x?Ea:Ta,d.at);return f&&(f.base=d.metres),{...d,action:g,running:x,route:f,speed:f?p:0,focus:g?.id??null,heading:f?Ws(d.point,m[0]):g?Ws(d.point,g.point):d.heading}}function l(d,m,g){switch(m.type){case"pace":{if(typeof m.running!="boolean")return null;if(!d.route)return{...d,running:m.running};let x=d.route.steps.filter(p=>p.from+p.d>d.metres-d.route.base+1e-7).map(p=>p.b);return c(d,x,d.action,m.running)}case"walk":return!Array.isArray(m.point)||m.point.length!==2||!m.point.every(Number.isFinite)?null:c(d,i.route(d.point,m.point),null);case"act":{let x=e.get(m.id);if(!x?.verbs.includes(m.verb))return null;let p={id:m.id,verb:m.verb,point:g},f=R0(i,d.point,{...x,point:g});return f&&c(d,f,p)}case"stop":return c(d,[],null);case"release":return{...d,focus:null};default:return null}}function h(d){let m=d.type==="act"?e.get(d.id)?.point.slice():void 0,g=l(o,d,m);return g?(s.push({at:r,input:{...d,point:d.point?.slice()},observed:m}),o=g,!0):!1}function u(d){r+=d;let m=[];for(;r+1e-7>=n.at+Xs;){let g=n.at+Xs;for(let x of s)n=a(n,x.at),n=l(n,x.input,x.observed)??n;if(s=[],n=a(n,g),!n.route&&n.action){let x=n.action,p=e.get(x.id);p&&Gs(p.point,x.point)<.15&&Gs(n.point,p.landing??p.point)<=(p.landing?.2:(p.reach??.94)+.2)?m.push({...x,tick:g/Xs}):(n.focus=null,m.push({verb:"miss"})),n.action=null}o=n}return o=a(o,r),m}return{send:h,advance:u,get view(){return o},get snapshot(){return n}}}var cs={skin:["#f2ba86","#cf8350","#b66a3e","#935138","#653a2a","#42291f"],hair:["#291f20","#4c2a20","#9e4c29","#da9b40","#c8b5a4","#f4e8ca"],scarf:["#ac2f20","#cf8020","#196d70","#304a83","#73335c","#282732","#698040","#f4e3ba"],cloth:["#e9c997","#d49956","#538493","#494767","#914636","#4e6047","#a97789","#403438"]},uf=[{name:"Lean",height:1.091,torso:.843,cranium:1.144,shoulder:.15,waist:.113,depth:.109,hips:.124,arm:.565,leg:.644,head:.534,neck:.077},{name:"Classic",height:1,torso:.855,cranium:1.108,shoulder:.202,waist:.149,depth:.134,hips:.168,arm:.901,leg:.881,head:.686,neck:.084},{name:"Broad",height:.858,torso:.899,cranium:1.063,shoulder:.355,waist:.239,depth:.181,hips:.244,arm:1.516,leg:1.225,head:.986,neck:.068}],ff=[{name:"Attic",jaw:1,nose:1,brow:1,smile:1},{name:"Island",jaw:.83,nose:.71,brow:.67,smile:.56},{name:"Highland",jaw:1.13,nose:.9,brow:1.2,smile:-.22},{name:"Coastal",jaw:.91,nose:1.18,brow:.86,smile:.1}],df=[{name:"Courier",top:"linen",neck:"shawl",bag:!0},{name:"Local",top:"linen"},{name:"Traveler",top:"linen",neck:"mantle"},{name:"Artisan",top:"apron"},{name:"Steward",top:"bordered",neck:"sash"}],pf=[{name:"Sandals",part:"straps"},{name:"Buskins",part:"boots"},{name:"Low sandals",part:"low"}],In={form:["Masculine","Feminine"],build:uf.map(i=>i.name),face:ff.map(i=>i.name),style:["Curls","Crop","Knot","Waves","Shaved","Twists"],beard:["None","Goatee","Full","Stubble"],outfit:df.map(i=>i.name),shoes:pf.map(i=>i.name)},hs={...Object.fromEntries(Object.keys({...In,...cs}).map(i=>[i,0])),build:1,skin:1};function mf(i={}){let e={...hs};for(let[s,r]of Object.entries({...In,...cs}))Number.isInteger(i[s])&&r[i[s]]&&(e[s]=i[s]);let t=Object.fromEntries(Object.entries(cs).map(([s,r])=>[s,r[e[s]]])),n={...uf[e.build]};return e.form&&(n.height*=.963,n.shoulder*=.855,n.waist*=.905,n.arm*=.872,n.hips*=1.072),{look:e,colors:t,fit:n,features:ff[e.face],clothing:df[e.outfit],footwear:pf[e.shoes].part}}function gf(i,{pick:e,choose:t,options:n,hover:s,drag:r,zoom:o,dismiss:a}){let c=new Map,l=!1,h,u=null;function d(){s(null),u=null}i.onwheel=x=>{x.preventDefault(),d(),a();let p=x.deltaY*(x.deltaMode===1?20:x.deltaMode===2?innerHeight:1);o(Math.exp(Math.max(-250,Math.min(250,p))*.0016))},i.oncontextmenu=x=>x.preventDefault(),i.onpointerdown=x=>{d(),a(),clearTimeout(h);let{pointerId:p,clientX:f,clientY:_}=x;i.setPointerCapture(p),c.set(p,{x:f,y:_}),l=c.size>1||x.button===1,!l&&x.pointerType!=="mouse"&&(h=setTimeout(()=>{l=!0,n(e(f,_,!0),f,_)},440))};function m(){let[x,p]=c.values();return Math.hypot(x.x-p.x,x.y-p.y)}i.onpointermove=x=>{let{clientX:p,clientY:f}=x,_=c.get(x.pointerId);if(!_){x.pointerType==="mouse"&&(u={x:p,y:f},s(e(p,f),p,f));return}let v=p-_.x,y=f-_.y;if(!l&&Math.hypot(v,y)<(x.pointerType==="mouse"?5:9))return;l=!0,clearTimeout(h);let T=c.size===2?m():0;_.x=p,_.y=f,c.size===1?(i.style.cursor="grabbing",r(v,y)):T&&m()&&o(T/m())},i.onpointerleave=d,i.onpointercancel=i.onlostpointercapture=x=>{c.delete(x.pointerId)&&(clearTimeout(h),l=!0,i.style.cursor="")},i.onpointerup=x=>{if(clearTimeout(h),!c.delete(x.pointerId)||(i.style.cursor="",l))return;let p=x.clientX,f=x.clientY,_=e(p,f,x.pointerType!=="mouse");x.button===2?n(_,p,f):x.button===0&&t(_[0])};let g=0;return function(p){u&&p-g>.09&&(s(e(u.x,u.y),u.x,u.y),g=p)}}function xf(i,{title:e,hint:t,primary:n,actions:s,menu:r,tip:o,confirmTouch:a}){i.setAttribute("aria-label",t),i.setAttribute("aria-haspopup","true");let c=!1,l,h,u=!1,d=()=>clearTimeout(l),m=g=>{if(d(),c)return;c=!0;let x=i.getBoundingClientRect();r(s(),g.clientX||x.left+x.width/2,g.clientY||x.top+x.height/2,e)};i.onpointerdown=g=>{d(),c=!1,u=g.pointerType!=="mouse",h=g,u&&(l=setTimeout(()=>{i.isConnected&&m(g)},440))},i.onpointerup=i.onpointercancel=d,i.onpointermove=g=>{g.pointerType==="mouse"&&!g.buttons&&o(t,g.clientX,g.clientY),h&&Math.hypot(h.clientX-g.clientX,h.clientY-g.clientY)>9&&d()},i.onpointerleave=()=>{d(),o(null)},i.oncontextmenu=g=>{g.preventDefault(),m(g)},i.onclick=g=>{g.detail||(c=!1),!c&&(o(null),n&&!(a&&u)?n():m(g))}}var _f='<path stroke="#e2bb71" d="M12 39 33 6"/><path fill="#91b579" d="M17 31Q5 30 7 20Q17 20 17 31M17 31Q23 21 34 26Q26 35 17 31M22 22Q12 18 16 9Q24 13 22 22M24 19Q31 10 39 15Q35 23 24 19M29 13Q26 6 35 3Q39 10 29 13"/>';function Ao(i,e,t=!1){return'<g transform="rotate(-38 22 22)"><path fill="'+e+'" d="M21 18 17 9Q26 9 29 16M23 29 18 34 16 28"/><path fill="'+i+'" d="M39 22Q30 6 11 20L3 14 5 22 3 30 11 24Q30 38 39 22Z"/><path fill="'+e+'" stroke="none" d="M12 23Q28 29 37 22Q29 35 12 23"/><path fill="none" d="M30 16Q25 22 30 28"/><circle fill="#202425" stroke="#f6df9a" cx="33" cy="21" r="2"/>'+(t?'<path stroke="#73381e" d="M14 20 17 25M19 18 22 26M24 18 26 25"/>':'<path stroke="#fff8dc" d="m16 20 8-2"/>')+"</g>"}var I0={bag:`<path d="M14 13V9Q15 3 22 3Q30 3 30 13" stroke="#28180e" stroke-width="6" fill="none"/>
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
  <path fill="#e4b575" d="M5 34 39 33 37 38 5 39Z"/><path stroke="#deb27c" stroke-width="3" d="M9 12H23M9 18H22M9 23 19 32M22 23 10 32M32 29 30 33"/>`,coin:'<g fill="#cc7e18"><ellipse cx="16" cy="31" rx="12" ry="6"/><ellipse cx="16" cy="26" rx="12" ry="6"/><ellipse cx="16" cy="21" rx="12" ry="6"/><ellipse fill="#fbd36c" cx="16" cy="16" rx="12" ry="6"/><circle cx="29" cy="25" r="12" fill="#f7b839"/><circle cx="29" cy="25" r="8" fill="#d08927"/><path fill="#fff1a0" d="m29 19 4 6-4 6-4-6Z"/></g>',Cooking:'<path d="M20 40Q2 40 6 22L11 28Q9 17 23 3Q21 14 29 17L31 10Q44 33 28 39Z" fill="#d45027"/><path d="M20 39Q9 31 19 20L20 26Q27 25 25 18Q38 35 24 39" fill="#ffcb59" stroke="#9a4118"/><path fill="#ffedab" stroke="none" d="M21 39Q17 34 24 29Q23 33 26 34L24 39Z"/>',Fishing:Ao("#94d9dc","#4888ae"),fish:Ao("#94d9dc","#558baf"),mullet:Ao("#ed8b59","#f6ca6e"),grilled:Ao("#e6ac58","#a2532d",!0),roast:Ao("#e18e45","#ffce7e",!0)+'<g transform="translate(23 19) scale(.53)">'+_f+"</g>",thyme:_f,octopus:'<path fill="none" stroke="#f18d82" stroke-width="4" d="M14 21Q10 32 4 28M18 22Q19 42 9 35M22 24Q21 42 29 37M26 23Q37 39 39 27M29 21Q41 26 39 17"/><path fill="#ca6365" d="M12 24Q3 5 22 4Q37 6 30 23Q24 30 12 24"/><path fill="none" stroke="#ffbba1" d="M13 14Q14 8 20 8"/><circle cx="17" cy="19" r="2" fill="#ffe8aa"/><circle cx="25" cy="19" r="2" fill="#ffe8aa"/>',skewer:'<path stroke-width="3" stroke="#edce7f" d="M5 39 39 5"/><g transform="rotate(45 22 22)" fill="#cf623a"><rect x="13" y="4" width="18" height="9" rx="4"/><rect x="12" y="15" width="20" height="9" rx="4"/><rect x="14" y="26" width="16" height="9" rx="4"/><path stroke="#ffc480" stroke-width="3" d="M18 8h7m-8 11h7m-6 11h5"/></g>',pearl:'<circle fill="#c88391" cx="21" cy="24" r="15"/><circle fill="#f9c8c1" cx="23" cy="21" r="12" stroke="none"/><circle cx="26" cy="17" r="5" fill="ivory" stroke="none"/><path fill="#fff7d8" d="M34 1 36 7 42 9 36 11 34 17 32 11 26 9 32 7Z"/>',line:'<g fill="#c7813e"><path d="M4 29 27 5 33 11 10 35Z"/><path stroke="#ffdc95" stroke-width="3" d="m10 20 9 9m-6-12 9 9m-6-12 9 9m-6-12 9 9"/></g><path fill="none" stroke="#fbe7b5" d="M21 17Q36 2 36 25"/><path fill="none" stroke="#b3d5d9" stroke-width="3" d="M36 24Q39 46 25 37Q22 36 23 30L27 33"/>',rod:'<path fill="#e5a757" d="M4 37Q19 10 36 4Q18 20 9 41Z"/><path stroke-width="3" d="m11 28 5 4m2-13 4 3"/><path stroke="#fff5c4" d="m36 5-3 21"/><ellipse fill="#dc562e" cx="33" cy="30" rx="4" ry="7"/>',net:'<path fill="#508087" stroke="#fac97b" d="M23 6Q25 18 39 31Q30 42 4 35Q16 23 23 6Z"/><path stroke="#ffda97" fill="none" d="m17 19 13 17m-18-9 7 10m10-18L13 36m20-11L23 37M23 6Q13 10 17 4Q22 0 23 6Q34 16 38 9"/>',bait:'<path fill="none" stroke="#6a3122" stroke-width="8" d="M8 13C2 35 37 1 33 18S6 28 14 35Q21 41 35 29"/><path fill="none" stroke="#ff9779" stroke-width="5" d="M8 13C2 35 37 1 33 18S6 28 14 35Q21 41 35 29"/>'};function Aa(i){return'<svg aria-hidden="true" viewBox="0 0 44 44" stroke="#482b23" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">'+I0[i]+"</svg>"}var yn=i=>document.getElementById(i);function jt(i,e,t,n){let s=document.createElement(e);return s.className=t,n&&(s.textContent=n),i.append(s),s}function P0(i,e,t,n=""){let s=jt(i,"button",n,e);return s.onclick=t,s}function Ys(i,e){let t=jt(i,"span","mini");t.innerHTML=Aa(e)}function yf({account:i,world:e,player:t,travel:n,choose:s,say:r,away:o,clear:a,journal:c,menu:l,tip:h}){let u=i.life,d=yn("ledger"),m=yn("pages"),g=yn("exchange"),x=yn("stock"),p=yn("receipt"),f=tf(u),_=null,v=null,y=null,T=Array.from(yn("tabs").children),S={info:yn("help"),journalOpen:yn("journal"),gear:yn("equipment")},A=window.matchMedia("(max-width: 720px), (max-height: 500px)");e.sites.sync(u);function C(){return v?(a(),g.hidden=!0,v=null,_==="bag"&&Ve(),h(null),!0):!1}function b(W){a(),A.matches&&W!=="bag"&&C(),_=W,y=null,d.hidden=!_,d.dataset.tab=W||"";for(let F of T)F.setAttribute("aria-expanded",F.id===_);for(let[F,J]of Object.entries(S))J.hidden=F!==_;m.hidden=!!S[_],d.scrollTop=0,Ve()}function M(){return _?y!==null?(y=null,Ve(),!0):(b(null),!0):!1}for(let W of T)W.innerHTML=Aa(W.id),W.title=W.getAttribute("aria-label"),W.setAttribute("aria-controls","ledger"),W.onclick=()=>b(_===W.id?null:W.id);function P(W){v=W,b("bag"),g.hidden=!1,p.textContent="",x.scrollTop=0,Ce()}yn("putAway").onclick=C;function L(W){let F=Rr(u,W);if(!F.error){let ee=f.invalid();ee&&(O(),r(ee)),i.save(),e.sites.sync(u)}let J=!!W.shop;return F.error&&J?p.textContent=F.error:(p.textContent="",(F.error||F.text)&&r(F.error||F.text,null,J?"Trade":"Game")),R(),F}function O(){return f.job?(f.cancel(),_==="skills"&&Ve(),!0):!1}function N(W,F,J=!1){let{error:ee}=f.start({spot:W,dish:F,once:J},n.snapshot.at/Xs);if(ee){F?p.textContent=ee:r(ee);return}C(),_==="skills"&&Ve()}function Z({id:W,verb:F}){F==="fish"&&N(W),F==="trade"&&P(W),F==="cook"&&P("hearth"),F==="pickup"&&L({type:"pickup",index:e.targets.get(W).index})}function H(W){if(W.error)r(W.error);else{i.save();let F=W.caught||W.cooked,J=W.quantity??1,ee=Lt[F],Se=ee.name.toLowerCase(),ae=W.caught?"catch":"cook",Pe=lt=>{let dt=/^[aeiou]/.test(Se)?"an":"a",I=lt===1?dt+" "+Se:lt+" "+(ee.plural||Se+"s");return"You "+ae+" "+I+"."};r(Pe(J),null,"Game",{key:F,quantity:J,summary:Pe}),W.pearl&&r("You find a rose pearl."),W.up&&r(W.skill+" is now level "+W.level+"."),W.reason&&r(W.reason)}Ve()}function te(W){for(let F of f.advance(n.snapshot.at/Xs))H(F);e.sites.update(W,u,t(),f.job,f.progress(n.view.at/Xs))}function X(W,F){if(o()){r("Return to the dock first.");return}s({id:W,verb:F}),A.matches&&b(null)}function se(W,F,J,ee,Se,ae=!1){xf(W,{title:F,hint:J,actions:ee,primary:Se,confirmTouch:ae,menu:l,tip:h})}function ue(W,F){A.matches&&b(null),r(W,F)}function D(W){let F=Lt[W];return{label:"Examine",run:()=>{let J=F.about+(F.food?" +25% Fishing XP for "+F.food+" catches.":"");v?p.textContent=J:ue(J,F.name)}}}function k(W){return Object.entries(zt).filter(([,F])=>!W||F.gear.includes(W)).map(([F,J])=>({label:"Fish",name:J.name,run:()=>X(F,"fish")}))}function ne(){let W=jt(m,"div","pack");function F(J,ee){y=null,L({type:"move",index:J,to:ee})}u.bag.forEach((J,ee)=>{let Se=jt(W,"button","slot");if(Se.setAttribute("aria-pressed",y===ee),Se.ondragover=Me=>Me.preventDefault(),Se.ondrop=Me=>{Me.preventDefault();let _e=Me.dataTransfer.getData("application/x-obol");_e!==""&&u.bag[+_e]&&F(+_e,ee)},J&&(Ys(Se,J.id),J.qty>1&&jt(Se,"b","",J.qty)),y!==null){Se.onclick=()=>F(y,ee),Se.setAttribute("aria-label","Move to slot "+(ee+1));return}if(!J){Se.setAttribute("aria-label","Empty slot "+(ee+1));return}let{id:ae,qty:Pe}=J,lt=Lt[ae];Se.draggable=!0,Se.ondragstart=Me=>{h(null),Me.dataTransfer.setData("application/x-obol",String(ee))};let dt=Me=>()=>{u.bag[ee]?.id===ae&&L({type:Me,index:ee,point:n.view.point})},I=Cr[v],w=I?.buys[ae]!=null,G=!o()&&lt.food,ie=!o()&&Object.values(zt).some(Me=>Me.catch===ae),ce=()=>{let Me=[];return I?[...w?Y(ae,!0):[],D(ae)]:(o()||(G&&Me.push({label:"Eat",run:dt("eat")}),Me.push(...k(ae)),ie&&Me.push({label:"Go to grill",run:()=>X("hearth","cook")})),Me.push({label:"Move",run:()=>{y=ee,Ve()}}),o()||Me.push({label:"Drop",run:dt("drop")}),Me.push(D(ae)),Me)},Q=lt.name+(Pe>1?" \xD7 "+Pe:"");if(I){let Me=Q+" \xB7 "+(w?Y(ae,!0)[0].name:"Not traded here");se(Se,Q,Me,ce,()=>{let _e=Se.getBoundingClientRect();h(Me,_e.left,_e.top)})}else{let Me=G||ie?ce()[0]:null;se(Se,Q,Me?Me.label+" \xB7 "+Q:Q,ce,Me?.run)}})}function le(){let W=yn("worn");W.replaceChildren();let F=i.look||hs;for(let[ee,Se]of[["outfit","gear"],["shoes","sandals"]]){let ae=jt(W,"div","trip");Ys(ae,Se),jt(ae,"span","label",In[ee][F[ee]??hs[ee]])}let J=jt(W,"div","tools");for(let ee of["line","rod","net"]){if(!Kn(u,ee))continue;let Se=jt(J,"button","slot");Ys(Se,ee);let ae=Lt[ee].name;se(Se,ae,ae,()=>[...o()?[]:k(ee),D(ee)])}}function be(){let W=jt(m,"div","levels");for(let F of Dc){let J=u.xp[F],ee=yo(J),Se=jt(W,"button","level");Ys(Se,F),jt(Se,"span","",String(ee));let ae=F+" \xB7 "+ee,Pe=ae+" \xB7 "+J+" / "+zu(ee+1)+" XP";se(Se,ae,Pe,()=>{let lt=[];return o()||(f.job&&(f.job.spot?"Fishing":"Cooking")===F&&lt.push({label:re(),run:O}),F==="Fishing"&&lt.push(...k()),F==="Cooking"&&lt.push({label:"Go to grill",run:()=>X("hearth","cook")})),lt.push({label:"Check XP",run:()=>ue(Pe+(F==="Fishing"&&u.fed?" \xB7 +25% for "+u.fed+" catches":""))}),lt})}}function q(){function W(F,J,ee,Se){let ae=P0(m,"",()=>X(F,J),"trip");ae.disabled=o(),ae.dataset.place=F,Ys(ae,Se),jt(ae,"span","label",ee)}u.shrine&&W("arch","inspect","Bell arch","places"),W("hearth","cook","Quayside grill","grilled");for(let[F,J]of Object.entries(zt))W(F,"fish",J.name,J.catch);for(let[F,J]of Object.entries(Cr))W(F,"trade",J.name,{fish:"rod",fruit:"thyme",counter:"skewer"}[F]);u.ground.forEach((F,J)=>W("drop"+J,"pickup",Lt[F.id].name+" \xD7 "+F.qty,F.id))}function Y(W,F){let J=v,ee=Uc(u,J,W,F),Se=F?Kn(u,W):Lt[W].stack?5:1;return(Se>1?[1,Se]:[1]).map(ae=>{let Pe=ae*ee;return{label:(F?"Sell ":"Buy ")+(F&&ae>1?"all":ae),name:Pe?Pe+" obol"+(Pe===1?"":"s"):"Free",run:()=>{J===v&&L({type:F?"sell":"buy",shop:J,id:W,qty:ae})}}})}function pe(){let W=Cr[v],F=jt(x,"div","wares");for(let J of Object.keys(W.stock)){let ee=jt(F,"button","slot");Ys(ee,J);let Se=Lt[J].name,ae=Y(J,!1)[0],Pe="Buy "+Se+" \xB7 "+ae.name;se(ee,Se,Pe,()=>[...Y(J,!1),D(J)],ae.run,!0)}}function Ne(){let W=jt(x,"div","wares");for(let[F,J]of Object.entries(Vs)){let ee=Lt[F].name,Se=Hs(u,null,F),ae=jt(W,"button","slot");Se&&ae.classList.add("unavailable"),Ys(ae,F);let Pe=()=>N(null,F,!0),lt="Cook "+ee+(Se?" \xB7 "+Se:"");se(ae,ee,lt,()=>[{label:"Cook one",run:Pe},{label:"Cook all",run:()=>N(null,F)},{label:"Recipe",run:()=>{p.textContent="Level "+J.level+" \xB7 "+Object.keys(J.cost).map(dt=>Lt[dt].name).join(" + ")}},D(F)],Pe,!0)}}function Ce(){if(!v)return;let W=x.scrollTop;x.replaceChildren(),yn("ledgerTitle").textContent=v==="hearth"?"Quayside grill":Cr[v].name,yn("pocket").hidden=v==="hearth",yn("pocket").innerHTML=Aa("coin")+Kn(u,"coin"),v==="hearth"?Ne():pe(),x.scrollTop=W}function Ve(){if(!_)return;h(null);let W=d.scrollTop;y!==null&&!u.bag[y]&&(y=null),m.replaceChildren(),_==="bag"&&ne(),_==="gear"&&le(),_==="skills"&&be(),_==="places"&&q(),_==="journalOpen"&&c(o()),d.scrollTop=W}function re(){return f.job?f.job.spot?"Stop fishing":"Stop cooking":null}function R(){Ve(),Ce()}return b(A.matches?null:"bag"),{update:te,stop:O,arrive:Z,close:C,collapse:M,refresh:R,get working(){return re()}}}var Vf=0,yh=1,Hf=2;var vh=1,xl=2,vi=3,ki=0,gn=1,Ot=2,Xi=0,Qs=1,bh=2,Mh=3,Sh=4,Gf=5,ys=100,Wf=101,Xf=102,qf=103,Yf=104,Zf=200,Jf=201,$f=202,Kf=203,Ya=204,Za=205,jf=206,Qf=207,ed=208,td=209,nd=210,id=211,sd=212,rd=213,od=214,_l=0,yl=1,vl=2,er=3,bl=4,Ml=5,Sl=6,wl=7,wh=0,ad=1,ld=2,qi=0,cd=1,hd=2,ud=3,fd=4,dd=5,pd=6,md=7;var Th=300,or=301,ar=302,Tl=303,El=304,Ko=306,yi=1e3,_s=1001,Ja=1002,Mn=1003,gd=1004;var jo=1005;var Qt=1006,Al=1007;var Xn=1008,Eh=1008,hi=1009,Ah=1010,Ch=1011,Qr=1012,Cl=1013,ws=1014,bi=1015,Ts=1016,Rl=1017,Il=1018,eo=1020,Rh=35902,Ih=35899,Ph=1021,Lh=1022,qn=1023,qr=1026,to=1027,Qo=1028,Pl=1029,Dh=1030,Ll=1031;var Dl=1033,ea=33776,ta=33777,na=33778,ia=33779,Ul=35840,Nl=35841,Fl=35842,kl=35843,Ol=36196,Bl=37492,zl=37496,Vl=37808,Hl=37809,Gl=37810,Wl=37811,Xl=37812,ql=37813,Yl=37814,Zl=37815,Jl=37816,$l=37817,Kl=37818,jl=37819,Ql=37820,ec=37821,tc=36492,nc=36494,ic=36495,sc=36283,rc=36284,oc=36285,ac=36286;var Do=2300,$a=2301,qa=2302,hh=2400,uh=2401,fh=2402;var xd=3200,_d=3201;var Uh=0,yd=1,Yi="",Nt="srgb",tr="srgb-linear",Uo="linear",gt="srgb";var js=7680;var dh=519,vd=512,bd=513,Md=514,Nh=515,Sd=516,wd=517,Td=518,Ed=519,ph=35044,Fh=35048;var kh="300 es",ri=2e3,No=2001;var Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zc=Math.PI/180,Ka=180/Math.PI;function sa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function L0(i,e){return(i%e+e)%e}function Vc(i,e,t){return(1-t)*i+t*e}function Co(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==m||h!==g){let p=1-a,f=c*d+l*m+h*g+u*x,_=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let T=Math.sqrt(v),S=Math.atan2(T,f*_);p=Math.sin(p*S)/T,a=Math.sin(a*S)/T}let y=a*_;if(c=c*p+d*y,l=l*p+m*y,h=h*p+g*y,u=u*p+x*y,p===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*m-l*d,e[t+1]=c*g+h*d+l*u-a*m,e[t+2]=l*g+h*m+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u+d*m*g;break;case"YZX":this._x=d*h*u+l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u-d*m*g;break;case"XZY":this._x=d*h*u-l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new z,vf=new Bi,Qe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],x=s[0],p=s[3],f=s[6],_=s[1],v=s[4],y=s[7],T=s[2],S=s[5],A=s[8];return r[0]=o*x+a*_+c*T,r[3]=o*p+a*v+c*S,r[6]=o*f+a*y+c*A,r[1]=l*x+h*_+u*T,r[4]=l*p+h*v+u*S,r[7]=l*f+h*y+u*A,r[2]=d*x+m*_+g*T,r[5]=d*p+m*v+g*S,r[8]=d*f+m*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,m=l*r-o*c,g=t*u+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new Qe;function Oh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){let i=Fo("canvas");return i.style.display="block",i}var bf={};function Yr(i){i in bf||(bf[i]=!0,console.warn(i))}function Cd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Mf=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sf=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){let i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:e,whitePoint:n,transfer:Uo,toXYZ:Mf,fromXYZ:Sf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Mf,fromXYZ:Sf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var ut=D0();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dr,ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Dr===void 0&&(Dr=Fo("canvas")),Dr.width=e.width,Dr.height=e.height;let s=Dr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U0=0,Zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=sa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wc(s[o].image)):r.push(Wc(s[o]))}else r=Wc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var N0=0,Xc=new z,pn=class i extends Oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_s,s=_s,r=Qt,o=Xn,a=qn,c=hi,l=i.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=sa(),this.name="",this.source=new Zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case _s:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case _s:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Th;pn.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],g=c[9],x=c[2],p=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(m+1)/2,T=(f+1)/2,S=(h+d)/4,A=(u+x)/4,C=(g+p)/4;return v>y&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=A/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=C/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=C/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new pn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ko=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),Ra.subVectors(this.max,Ro),Ur.subVectors(e.a,Ro),Nr.subVectors(e.b,Ro),Fr.subVectors(e.c,Ro),us.subVectors(Nr,Ur),fs.subVectors(Fr,Nr),Zs.subVectors(Ur,Fr);let t=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Zs.z,Zs.y,us.z,0,-us.x,fs.z,0,-fs.x,Zs.z,0,-Zs.x,-us.y,us.x,0,-fs.y,fs.x,0,-Zs.y,Zs.x,0];return!qc(t,Ur,Nr,Fr,Ra)||(t=[1,0,0,0,1,0,0,0,1],!qc(t,Ur,Nr,Fr,Ra))?!1:(Ia.crossVectors(us,fs),t=[Ia.x,Ia.y,Ia.z],qc(t,Ur,Nr,Fr,Ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new z,new z,new z,new z,new z,new z,new z,new z],ni=new z,Ca=new Un,Ur=new z,Nr=new z,Fr=new z,us=new z,fs=new z,Zs=new z,Ro=new z,Ra=new z,Ia=new z,Js=new z;function qc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Js.fromArray(i,r);let a=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),c=e.dot(Js),l=t.dot(Js),h=n.dot(Js);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var F0=new Un,Io=new z,Yc=new z,Jr=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):F0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);let t=Io.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Io,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(Yc)),this.expandByPoint(Io.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pi=new z,Zc=new z,Pa=new z,ds=new z,Jc=new z,La=new z,$c=new z,nr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zc.copy(e).add(t).multiplyScalar(.5),Pa.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(Zc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Pa),a=ds.dot(this.direction),c=-ds.dot(Pa),l=ds.lengthSq(),h=Math.abs(1-o*o),u,d,m,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,m=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zc).addScaledVector(Pa,d),m}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){Jc.subVectors(t,e),La.subVectors(n,e),$c.crossVectors(Jc,La);let o=this.direction.dot($c),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,e);let c=a*this.direction.dot(La.crossVectors(ds,La));if(c<0)return null;let l=a*this.direction.dot(Jc.cross(ds));if(l<0||c+l>o)return null;let h=-a*ds.dot($c);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,m,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,m,g,x,p)}set(e,t,n,s,r,o,a,c,l,h,u,d,m,g,x,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/kr.setFromMatrixColumn(e,0).length(),r=1/kr.setFromMatrixColumn(e,1).length(),o=1/kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,m=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,m=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,m=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,m=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-m,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=m*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(k0,e,O0)}lookAt(e,t,n){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ps.crossVectors(n,Pn),ps.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ps.crossVectors(n,Pn)),ps.normalize(),Da.crossVectors(Pn,ps),s[0]=ps.x,s[4]=Da.x,s[8]=Pn.x,s[1]=ps.y,s[5]=Da.y,s[9]=Pn.y,s[2]=ps.z,s[6]=Da.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],x=n[6],p=n[10],f=n[14],_=n[3],v=n[7],y=n[11],T=n[15],S=s[0],A=s[4],C=s[8],b=s[12],M=s[1],P=s[5],L=s[9],O=s[13],N=s[2],Z=s[6],H=s[10],te=s[14],X=s[3],se=s[7],ue=s[11],D=s[15];return r[0]=o*S+a*M+c*N+l*X,r[4]=o*A+a*P+c*Z+l*se,r[8]=o*C+a*L+c*H+l*ue,r[12]=o*b+a*O+c*te+l*D,r[1]=h*S+u*M+d*N+m*X,r[5]=h*A+u*P+d*Z+m*se,r[9]=h*C+u*L+d*H+m*ue,r[13]=h*b+u*O+d*te+m*D,r[2]=g*S+x*M+p*N+f*X,r[6]=g*A+x*P+p*Z+f*se,r[10]=g*C+x*L+p*H+f*ue,r[14]=g*b+x*O+p*te+f*D,r[3]=_*S+v*M+y*N+T*X,r[7]=_*A+v*P+y*Z+T*se,r[11]=_*C+v*L+y*H+T*ue,r[15]=_*b+v*O+y*te+T*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],m=e[14],g=e[3],x=e[7],p=e[11],f=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*m-n*c*m)+x*(+t*c*m-t*l*d+r*o*d-s*o*m+s*l*h-r*c*h)+p*(+t*l*u-t*a*m-r*o*u+n*o*m+r*a*h-n*l*h)+f*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],m=e[11],g=e[12],x=e[13],p=e[14],f=e[15],_=u*p*l-x*d*l+x*c*m-a*p*m-u*c*f+a*d*f,v=g*d*l-h*p*l-g*c*m+o*p*m+h*c*f-o*d*f,y=h*x*l-g*u*l+g*a*m-o*x*m-h*a*f+o*u*f,T=g*u*c-h*x*c-g*a*d+o*x*d+h*a*p-o*u*p,S=t*_+n*v+s*y+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=_*A,e[1]=(x*d*r-u*p*r-x*s*m+n*p*m+u*s*f-n*d*f)*A,e[2]=(a*p*r-x*c*r+x*s*l-n*p*l-a*s*f+n*c*f)*A,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*m-n*c*m)*A,e[4]=v*A,e[5]=(h*p*r-g*d*r+g*s*m-t*p*m-h*s*f+t*d*f)*A,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*f-t*c*f)*A,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*m+t*c*m)*A,e[8]=y*A,e[9]=(g*u*r-h*x*r-g*n*m+t*x*m+h*n*f-t*u*f)*A,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*f+t*a*f)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*m-t*a*m)*A,e[12]=T*A,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*p+t*u*p)*A,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*p-t*a*p)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,m=r*h,g=r*u,x=o*h,p=o*u,f=a*u,_=c*l,v=c*h,y=c*u,T=n.x,S=n.y,A=n.z;return s[0]=(1-(x+f))*T,s[1]=(m+y)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(m-y)*S,s[5]=(1-(d+f))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+v)*A,s[9]=(p-_)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=kr.set(s[0],s[1],s[2]).length(),o=kr.set(s[4],s[5],s[6]).length(),a=kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let l=1/r,h=1/o,u=1/a;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ri,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),m=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===ri)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===No)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ri,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),m=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===ri)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===No)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},kr=new z,ii=new bt,k0=new z(0,0,0),O0=new z(1,1,1),ps=new z,Da=new z,Pn=new z,wf=new bt,Tf=new Bi,oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},B0=0,Ef=new z,Or=new Bi,Li=new bt,Ua=new z,Po=new z,z0=new z,V0=new Bi,Af=new z(1,0,0),Cf=new z(0,1,0),Rf=new z(0,0,1),If={type:"added"},H0={type:"removed"},Br={type:"childadded",child:null},Kc={type:"childremoved",child:null},on=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new oi,n=new Bi,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Qe}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Af,e)}rotateY(e){return this.rotateOnAxis(Cf,e)}rotateZ(e){return this.rotateOnAxis(Rf,e)}translateOnAxis(e,t){return Ef.copy(e).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Af,e)}translateY(e){return this.translateOnAxis(Cf,e)}translateZ(e){return this.translateOnAxis(Rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ua.copy(e):Ua.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Po,Ua,this.up):Li.lookAt(Ua,Po,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(Li),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(If),Br.child=e,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H0),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(If),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,V0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};on.DEFAULT_UP=new z(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new z,Di=new z,jc=new z,Ui=new z,zr=new z,Vr=new z,Pf=new z,Qc=new z,eh=new z,th=new z,nh=new _t,ih=new _t,sh=new _t,xs=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Di.subVectors(n,t),jc.subVectors(e,t);let o=si.dot(si),a=si.dot(Di),c=si.dot(jc),l=Di.dot(Di),h=Di.dot(jc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ui.x),c.addScaledVector(o,Ui.y),c.addScaledVector(a,Ui.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(e,t),ih.fromBufferAttribute(e,n),sh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nh,r.x),o.addScaledVector(ih,r.y),o.addScaledVector(sh,r.z),o}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Di.subVectors(e,t),si.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),si.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;zr.subVectors(s,n),Vr.subVectors(r,n),Qc.subVectors(e,n);let c=zr.dot(Qc),l=Vr.dot(Qc);if(c<=0&&l<=0)return t.copy(n);eh.subVectors(e,s);let h=zr.dot(eh),u=Vr.dot(eh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(zr,o);th.subVectors(e,r);let m=zr.dot(th),g=Vr.dot(th);if(g>=0&&m<=g)return t.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Vr,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Pf.subVectors(r,s),a=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(Pf,a);let f=1/(p+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(zr,o).addScaledVector(Vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},Na={h:0,s:0,l:0};function rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=L0(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=rh(o,r,e+1/3),this.g=rh(o,r,e),this.b=rh(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return ut.workingToColorSpace(rn.copy(this),e),Math.round(ht(rn.r*255,0,255))*65536+Math.round(ht(rn.g*255,0,255))*256+Math.round(ht(rn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Nt){ut.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(Na);let n=Vc(ms.h,Na.h,t),s=Vc(ms.s,Na.s,t),r=Vc(ms.l,Na.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new We;We.NAMES=Rd;var G0=0,zi=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=sa(),this.name="",this.type="Material",this.blending=Qs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=Za,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Za&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ft=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new z,Fa=new rt,W0=0,Dn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Co(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Co(t,this.array)),t}setX(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Co(t,this.array)),t}setY(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Co(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Co(t,this.array)),t}setW(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ph&&(e.usage=this.usage),e}};var Oo=class extends Dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bo=class extends Dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Dn{constructor(e,t,n){super(new Float32Array(e),t,n)}},X0=0,Gn=new bt,oh=new on,Hr=new z,Ln=new Un,Lo=new Un,Zt=new z,Ht=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oh(e)?Bo:Oo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Ln.min,Lo.min),Ln.expandByPoint(Zt),Zt.addVectors(Ln.max,Lo.max),Ln.expandByPoint(Zt)):(Ln.expandByPoint(Lo.min),Ln.expandByPoint(Lo.max))}Ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Zt.fromBufferAttribute(a,l),c&&(Hr.fromBufferAttribute(e,l),Zt.add(Hr)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new z,c[C]=new z;let l=new z,h=new z,u=new z,d=new rt,m=new rt,g=new rt,x=new z,p=new z;function f(C,b,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),m.sub(d),g.sub(d);let P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(P),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(x),a[b].add(x),a[M].add(x),c[C].add(p),c[b].add(p),c[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,b=_.length;C<b;++C){let M=_[C],P=M.start,L=M.count;for(let O=P,N=P+L;O<N;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new z,y=new z,T=new z,S=new z;function A(C){T.fromBufferAttribute(s,C),S.copy(T);let b=a[C];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(S,b);let P=y.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,b=_.length;C<b;++C){let M=_[C],P=M.start,L=M.count;for(let O=P,N=P+L;O<N;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),m=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[m++]}return new Dn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=e(d,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lf=new bt,$s=new nr,ka=new Jr,Df=new z,Oa=new z,Ba=new z,za=new z,ah=new z,Va=new z,Uf=new z,Ha=new z,Mt=class extends on{constructor(e=new Ht,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ah.fromBufferAttribute(u,e),o?Va.addScaledVector(ah,h):Va.addScaledVector(ah.sub(t),h))}t.add(Va)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(ka.containsPoint($s.origin)===!1&&($s.intersectSphere(ka,Df)===null||$s.origin.distanceToSquared(Df)>(e.far-e.near)**2))&&(Lf.copy(r).invert(),$s.copy(e.ray).applyMatrix4(Lf),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],_=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=_,T=v;y<T;y+=3){let S=a.getX(y),A=a.getX(y+1),C=a.getX(y+2);s=Ga(this,f,e,n,l,h,u,S,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let _=a.getX(p),v=a.getX(p+1),y=a.getX(p+2);s=Ga(this,o,e,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],_=Math.max(p.start,m.start),v=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let y=_,T=v;y<T;y+=3){let S=y,A=y+1,C=y+2;s=Ga(this,f,e,n,l,h,u,S,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let _=p,v=p+1,y=p+2;s=Ga(this,o,e,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function q0(i,e,t,n,s,r,o,a){let c;if(e.side===gn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ki,a),c===null)return null;Ha.copy(a),Ha.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ha);return l<t.near||l>t.far?null:{distance:l,point:Ha.clone(),object:i}}function Ga(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Oa),i.getVertexPosition(c,Ba),i.getVertexPosition(l,za);let h=q0(i,e,t,n,Oa,Ba,za,Uf);if(h){let u=new z;xs.getBarycoord(Uf,Oa,Ba,za,u),s&&(h.uv=xs.getInterpolatedAttribute(s,a,c,l,u,new rt)),r&&(h.uv1=xs.getInterpolatedAttribute(r,a,c,l,u,new rt)),o&&(h.normal=xs.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new z,materialIndex:0};xs.getNormal(Oa,Ba,za,d.normal),h.face=d,h.barycoord=u}return h}var vs=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function g(x,p,f,_,v,y,T,S,A,C,b){let M=y/A,P=T/C,L=y/2,O=T/2,N=S/2,Z=A+1,H=C+1,te=0,X=0,se=new z;for(let ue=0;ue<H;ue++){let D=ue*P-O;for(let k=0;k<Z;k++){let ne=k*M-L;se[x]=ne*_,se[p]=D*v,se[f]=N,l.push(se.x,se.y,se.z),se[x]=0,se[p]=0,se[f]=S>0?1:-1,h.push(se.x,se.y,se.z),u.push(k/A),u.push(1-ue/C),te+=1}}for(let ue=0;ue<C;ue++)for(let D=0;D<A;D++){let k=d+D+Z*ue,ne=d+D+Z*(ue+1),le=d+(D+1)+Z*(ue+1),be=d+(D+1)+Z*ue;c.push(k,ne,be),c.push(ne,le,be),X+=6}a.addGroup(m,X,b),m+=X,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=lr(i[t]);for(let s in n)e[s]=n[s]}return e}function Y0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var lc={clone:lr,merge:an},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=Y0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},zo=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new z,Nf=new rt,Ff=new rt,Jt=class extends zo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,Nf,Ff),t.subVectors(Ff,Nf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gr=-90,Wr=1,tl=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Gr,Wr,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Gr,Wr,e,t);r.layers=this.layers,this.add(r);let o=new Jt(Gr,Wr,e,t);o.layers=this.layers,this.add(o);let a=new Jt(Gr,Wr,e,t);a.layers=this.layers,this.add(a);let c=new Jt(Gr,Wr,e,t);c.layers=this.layers,this.add(c);let l=new Jt(Gr,Wr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vo=class extends pn{constructor(e=[],t=or,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nl=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vs(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Xi});r.uniforms.tEquirect.value=t;let o=new Mt(s,r),a=t.minFilter;return t.minFilter===Xn&&(t.minFilter=Qt),new tl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ni=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),f=this._getHandJoint(l,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ni;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ho=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vi=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Hi=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Mn,h=Mn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lh=new z,K0=new z,j0=new Qe,bn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=lh.subVectors(n,t).cross(K0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(lh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||j0.getNormalMatrix(e),s=this.coplanarPoint(lh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ks=new Jr,Q0=new rt(.5,.5),Wa=new z,jr=class{constructor(e=new bn,t=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],m=r[7],g=r[8],x=r[9],p=r[10],f=r[11],_=r[12],v=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-o,m-h,f-g,T-_).normalize(),s[1].setComponents(l+o,m+h,f+g,T+_).normalize(),s[2].setComponents(l+a,m+u,f+x,T+v).normalize(),s[3].setComponents(l-a,m-u,f-x,T-v).normalize(),n)s[4].setComponents(c,d,p,y).normalize(),s[5].setComponents(l-c,m-d,f-p,T-y).normalize();else if(s[4].setComponents(l-c,m-d,f-p,T-y).normalize(),t===ri)s[5].setComponents(l+c,m+d,f+p,T+y).normalize();else if(t===No)s[5].setComponents(c,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);let t=Q0.distanceTo(e.center);return Ks.radius=.7071067811865476+t,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wa.x=s.normal.x>0?e.max.x:e.min.x,Wa.y=s.normal.y>0?e.max.y:e.min.y,Wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ai=class extends pn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Go=class extends pn{constructor(e,t,n=ws,s,r,o,a=Mn,c=Mn,l,h=qr,u=1){if(h!==qr&&h!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wo=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ir=class i extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,h=new rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let m=n+u/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},il=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],g=0,x=[],p=n/2,f=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(m,2));function _(){let y=new z,T=new z,S=0,A=(t-e)/n;for(let C=0;C<=r;C++){let b=[],M=C/r,P=M*(t-e)+e;for(let L=0;L<=s;L++){let O=L/s,N=O*c+a,Z=Math.sin(N),H=Math.cos(N);T.x=P*Z,T.y=-M*n+p,T.z=P*H,u.push(T.x,T.y,T.z),y.set(Z,A,H).normalize(),d.push(y.x,y.y,y.z),m.push(O,1-M),b.push(g++)}x.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let M=x[b][C],P=x[b+1][C],L=x[b+1][C+1],O=x[b][C+1];(e>0||b!==0)&&(h.push(M,P,O),S+=3),(t>0||b!==r-1)&&(h.push(P,L,O),S+=3)}l.addGroup(f,S,0),f+=S}function v(y){let T=g,S=new rt,A=new z,C=0,b=y===!0?e:t,M=y===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*M,0),d.push(0,M,0),m.push(.5,.5),g++;let P=g;for(let L=0;L<=s;L++){let N=L/s*c+a,Z=Math.cos(N),H=Math.sin(N);A.x=b*H,A.y=p*M,A.z=b*Z,u.push(A.x,A.y,A.z),d.push(0,M,0),S.x=Z*.5+.5,S.y=H*.5*M+.5,m.push(S.x,S.y),g++}for(let L=0;L<s;L++){let O=T+L,N=P+L;y===!0?h.push(N,N+1,O):h.push(N+1,N,O),C+=3}l.addGroup(f,C,y===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xo=class i extends il{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sl=class i extends Ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new z,y=new z,T=new z;for(let S=0;S<t.length;S+=3)m(t[S+0],v),m(t[S+1],y),m(t[S+2],T),c(v,y,T,_)}function c(_,v,y,T){let S=T+1,A=[];for(let C=0;C<=S;C++){A[C]=[];let b=_.clone().lerp(y,C/S),M=v.clone().lerp(y,C/S),P=S-C;for(let L=0;L<=P;L++)L===0&&C===S?A[C][L]=b:A[C][L]=b.clone().lerp(M,L/P)}for(let C=0;C<S;C++)for(let b=0;b<2*(S-C)-1;b++){let M=Math.floor(b/2);b%2===0?(d(A[C][M+1]),d(A[C+1][M]),d(A[C][M])):(d(A[C][M+1]),d(A[C+1][M+1]),d(A[C+1][M]))}}function l(_){let v=new z;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new z;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=p(_)/2/Math.PI+.5,T=f(_)/Math.PI+.5;o.push(y,1-T)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],T=o[_+4],S=Math.max(v,y,T),A=Math.min(v,y,T);S>.9&&A<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function m(_,v){let y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let _=new z,v=new z,y=new z,T=new z,S=new rt,A=new rt,C=new rt;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),S.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),T.copy(_).add(v).add(y).divideScalar(3);let P=p(T);x(S,M+0,_,P),x(A,M+2,v,P),x(C,M+4,y,P)}}function x(_,v,y,T){T<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=T/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var bs=class i extends sl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var mn=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,m=[],g=[],x=[],p=[];for(let f=0;f<h;f++){let _=f*d-o;for(let v=0;v<l;v++){let y=v*u-r;g.push(y,-_,0),x.push(0,0,1),p.push(v/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<a;_++){let v=_+l*f,y=_+l*(f+1),T=_+1+l*(f+1),S=_+1+l*f;m.push(v,y,S),m.push(y,T,S)}this.setIndex(m),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},sr=class i extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,m=new z,g=new rt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let f=r+p/n*o;m.x=u*Math.cos(f),m.y=u*Math.sin(f),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let p=x*(n+1);for(let f=0;f<n;f++){let _=f+p,v=_,y=_+n+1,T=_+n+2,S=_+1;a.push(v,y,S),a.push(y,T,S)}}this.setIndex(a),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var qo=class i extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new z,u=new z,d=new z;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){let x=g/s*r,p=m/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let x=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,f=(s+1)*(m-1)+g,_=(s+1)*m+g;o.push(x,p,_),o.push(p,f,_)}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Yo=class extends zi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new We(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var li=class extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var rl=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},al=class extends rr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uh:r=e,a=2*t-n;break;case fh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uh:o=e,c=2*n-t;break;case fh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,f=-d*p+2*d*x-d*g,_=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-m)*p+(1.5+m)*x+.5*g,y=m*p-m*x;for(let T=0;T!==a;++T)r[T]=f*o[h+T]+_*o[l+T]+v*o[c+T]+y*o[u+T];return r}},ll=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},cl=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xa(t,this.TimeBufferType),this.values=Xa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xa(e.times,Array),values:Xa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Do:t=this.InterpolantFactoryMethodDiscrete;break;case $a:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&em(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,m=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=$a;var Ms=class extends Fn{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Do;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};hl.prototype.ValueTypeName="color";var ul=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="number";var fl=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Bi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Zo=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Fn{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Do;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};dl.prototype.ValueTypeName="vector";var pl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Id=new pl,ml=class{constructor(e){this.manager=e!==void 0?e:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jo=class extends on{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Gi=class extends Jo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ch=new bt,kf=new z,Of=new z,mh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kf.setFromMatrixPosition(e.matrixWorld),t.position.copy(kf),Of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Of),t.updateMatrixWorld(),ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ch,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Wi=class extends zo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gh=class extends mh{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ci=class extends Jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new gh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gl=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zh="\\[\\]\\.:\\/",tm=new RegExp("["+zh+"]","g"),Vh="[^"+zh+"]",nm="[^"+zh.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",Vh),sm=/(WCOD+)?/.source.replace("WCOD",nm),rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),am=new RegExp("^"+im+sm+rm+om+"$"),lm=["material","materials","bones","map"],xh=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tm,"")}static parseTrackName(e){let t=am.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=xh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hv=new Float32Array(1);var Bf=new bt,$o=class{constructor(e,t,n=0,s=1/0){this.ray=new nr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bf),this}intersectObject(e,t=!0,n=[]){return _h(e,this,n,t),n.sort(zf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)_h(e[s],this,n,t);return n.sort(zf),n}};function zf(i,e){return i.distance-e.distance}function _h(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)_h(r[o],e,t,!0)}}function Hh(i,e,t,n){let s=cm(n);switch(t){case Ph:return i*e;case Qo:return i*e/s.components*s.byteLength;case Pl:return i*e/s.components*s.byteLength;case Dh:return i*e*2/s.components*s.byteLength;case Ll:return i*e*2/s.components*s.byteLength;case Lh:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case Dl:return i*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nl:case kl:return Math.max(i,16)*Math.max(e,8)/4;case Ul:case Fl:return Math.max(i,8)*Math.max(e,8)/2;case Ol:case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tc:case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sc:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cm(i){switch(i){case hi:case Ah:return{byteLength:1,components:1};case Qr:case Ch:case Ts:return{byteLength:2,components:1};case Rl:case Il:return{byteLength:2,components:4};case ws:case Cl:case bi:return{byteLength:4,components:1};case Rh:case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ep(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function um(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,hg=`struct PhysicalMaterial {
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
}`,ug=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$g=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e1=`#ifdef USE_SKINNING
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
#endif`,t1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r1=`#ifdef USE_TRANSMISSION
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
#endif`,o1=`#ifdef USE_TRANSMISSION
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f1=`uniform sampler2D t2D;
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`#include <common>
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
}`,_1=`#if DEPTH_PACKING == 3200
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
}`,y1=`#define DISTANCE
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
}`,v1=`#define DISTANCE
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`uniform float scale;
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
}`,w1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,E1=`uniform vec3 diffuse;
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
}`,A1=`#define LAMBERT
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
}`,C1=`#define LAMBERT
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
}`,R1=`#define MATCAP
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
}`,I1=`#define MATCAP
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
}`,P1=`#define NORMAL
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
}`,L1=`#define NORMAL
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
}`,D1=`#define PHONG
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
}`,U1=`#define PHONG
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
}`,N1=`#define STANDARD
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
}`,F1=`#define STANDARD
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
}`,k1=`#define TOON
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
}`,O1=`#define TOON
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
}`,B1=`uniform float size;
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
}`,z1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,H1=`uniform vec3 color;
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
}`,G1=`uniform float rotation;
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
}`,W1=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:fm,alphahash_pars_fragment:dm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:_m,aomap_pars_fragment:ym,batching_pars_vertex:vm,batching_vertex:bm,begin_vertex:Mm,beginnormal_vertex:Sm,bsdfs:wm,iridescence_fragment:Tm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Im,color_fragment:Pm,color_pars_fragment:Lm,color_pars_vertex:Dm,color_vertex:Um,common:Nm,cube_uv_reflection_fragment:Fm,defaultnormal_vertex:km,displacementmap_pars_vertex:Om,displacementmap_vertex:Bm,emissivemap_fragment:zm,emissivemap_pars_fragment:Vm,colorspace_fragment:Hm,colorspace_pars_fragment:Gm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:sg,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:$m,fog_fragment:Km,fog_pars_fragment:jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:eg,lights_lambert_fragment:tg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:og,lights_phong_fragment:ag,lights_phong_pars_fragment:lg,lights_physical_fragment:cg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:fg,lights_fragment_end:dg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:xg,map_fragment:_g,map_pars_fragment:yg,map_particle_fragment:vg,map_particle_pars_fragment:bg,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:Sg,morphinstance_vertex:wg,morphcolor_vertex:Tg,morphnormal_vertex:Eg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Cg,normal_fragment_begin:Rg,normal_fragment_maps:Ig,normal_pars_fragment:Pg,normal_pars_vertex:Lg,normal_vertex:Dg,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Ng,clearcoat_normal_fragment_maps:Fg,clearcoat_pars_fragment:kg,iridescence_pars_fragment:Og,opaque_fragment:Bg,packing:zg,premultiplied_alpha_fragment:Vg,project_vertex:Hg,dithering_fragment:Gg,dithering_pars_fragment:Wg,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:qg,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:Zg,shadowmap_vertex:Jg,shadowmask_pars_fragment:$g,skinbase_vertex:Kg,skinning_pars_vertex:jg,skinning_vertex:Qg,skinnormal_vertex:e1,specularmap_fragment:t1,specularmap_pars_fragment:n1,tonemapping_fragment:i1,tonemapping_pars_fragment:s1,transmission_fragment:r1,transmission_pars_fragment:o1,uv_pars_fragment:a1,uv_pars_vertex:l1,uv_vertex:c1,worldpos_vertex:h1,background_vert:u1,background_frag:f1,backgroundCube_vert:d1,backgroundCube_frag:p1,cube_vert:m1,cube_frag:g1,depth_vert:x1,depth_frag:_1,distanceRGBA_vert:y1,distanceRGBA_frag:v1,equirect_vert:b1,equirect_frag:M1,linedashed_vert:S1,linedashed_frag:w1,meshbasic_vert:T1,meshbasic_frag:E1,meshlambert_vert:A1,meshlambert_frag:C1,meshmatcap_vert:R1,meshmatcap_frag:I1,meshnormal_vert:P1,meshnormal_frag:L1,meshphong_vert:D1,meshphong_frag:U1,meshphysical_vert:N1,meshphysical_frag:F1,meshtoon_vert:k1,meshtoon_frag:O1,points_vert:B1,points_frag:z1,shadow_vert:V1,shadow_frag:H1,sprite_vert:G1,sprite_frag:W1},Te={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Mi={basic:{uniforms:an([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:an([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new We(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:an([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:an([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:an([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new We(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:an([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:an([Te.points,Te.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:an([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:an([Te.common,Te.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:an([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:an([Te.sprite,Te.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:an([Te.common,Te.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:an([Te.lights,Te.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Mi.physical={uniforms:an([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var cc={r:0,b:0,g:0},cr=new oi,X1=new bt;function q1(i,e,t,n,s,r,o){let a=new We(0),c=r===!0?0:1,l,h,u=null,d=0,m=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,T=g(v);T===null?f(a,c):T&&T.isColor&&(f(T,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===Ko)?(h===void 0&&(h=new Mt(new vs(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:lr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),cr.copy(y.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(X1.makeRotationFromEuler(cr)),h.material.toneMapped=ut.getTransfer(T.colorSpace)!==gt,(u!==T||d!==T.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,m=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Mt(new mn(2,2),new Nn({name:"BackgroundMaterial",uniforms:lr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(T.colorSpace)!==gt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,m=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,y){v.getRGB(cc,Bh(i)),n.buffers.color.setClear(cc.r,cc.g,cc.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:x,addToRenderList:p,dispose:_}}function Y1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,P,L,O,N){let Z=!1,H=u(O,L,P);r!==H&&(r=H,l(r.object)),Z=m(M,O,L,N),Z&&g(M,O,L,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(M,P,L,O),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,L){let O=L.wireframe===!0,N=n[M.id];N===void 0&&(N={},n[M.id]=N);let Z=N[P.id];Z===void 0&&(Z={},N[P.id]=Z);let H=Z[O];return H===void 0&&(H=d(c()),Z[O]=H),H}function d(M){let P=[],L=[],O=[];for(let N=0;N<t;N++)P[N]=0,L[N]=0,O[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:O,object:M,attributes:{},index:null}}function m(M,P,L,O){let N=r.attributes,Z=P.attributes,H=0,te=L.getAttributes();for(let X in te)if(te[X].location>=0){let ue=N[X],D=Z[X];if(D===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(D=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(D=M.instanceColor)),ue===void 0||ue.attribute!==D||D&&ue.data!==D.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function g(M,P,L,O){let N={},Z=P.attributes,H=0,te=L.getAttributes();for(let X in te)if(te[X].location>=0){let ue=Z[X];ue===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));let D={};D.attribute=ue,ue&&ue.data&&(D.data=ue.data),N[X]=D,H++}r.attributes=N,r.attributesNum=H,r.index=O}function x(){let M=r.newAttributes;for(let P=0,L=M.length;P<L;P++)M[P]=0}function p(M){f(M,0)}function f(M,P){let L=r.newAttributes,O=r.enabledAttributes,N=r.attributeDivisors;L[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),N[M]!==P&&(i.vertexAttribDivisor(M,P),N[M]=P)}function _(){let M=r.newAttributes,P=r.enabledAttributes;for(let L=0,O=P.length;L<O;L++)P[L]!==M[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function v(M,P,L,O,N,Z,H){H===!0?i.vertexAttribIPointer(M,P,L,N,Z):i.vertexAttribPointer(M,P,L,O,N,Z)}function y(M,P,L,O){x();let N=O.attributes,Z=L.getAttributes(),H=P.defaultAttributeValues;for(let te in Z){let X=Z[te];if(X.location>=0){let se=N[te];if(se===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),se!==void 0){let ue=se.normalized,D=se.itemSize,k=e.get(se);if(k===void 0)continue;let ne=k.buffer,le=k.type,be=k.bytesPerElement,q=le===i.INT||le===i.UNSIGNED_INT||se.gpuType===Cl;if(se.isInterleavedBufferAttribute){let Y=se.data,pe=Y.stride,Ne=se.offset;if(Y.isInstancedInterleavedBuffer){for(let Ce=0;Ce<X.locationSize;Ce++)f(X.location+Ce,Y.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Ce=0;Ce<X.locationSize;Ce++)p(X.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ce=0;Ce<X.locationSize;Ce++)v(X.location+Ce,D/X.locationSize,le,ue,pe*be,(Ne+D/X.locationSize*Ce)*be,q)}else{if(se.isInstancedBufferAttribute){for(let Y=0;Y<X.locationSize;Y++)f(X.location+Y,se.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Y=0;Y<X.locationSize;Y++)p(X.location+Y);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Y=0;Y<X.locationSize;Y++)v(X.location+Y,D/X.locationSize,le,ue,D*be,D/X.locationSize*Y*be,q)}}else if(H!==void 0){let ue=H[te];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(X.location,ue);break;case 3:i.vertexAttrib3fv(X.location,ue);break;case 4:i.vertexAttrib4fv(X.location,ue);break;default:i.vertexAttrib1fv(X.location,ue)}}}}_()}function T(){C();for(let M in n){let P=n[M];for(let L in P){let O=P[L];for(let N in O)h(O[N].object),delete O[N];delete P[L]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let L in P){let O=P[L];for(let N in O)h(O[N].object),delete O[N];delete P[L]}delete n[M.id]}function A(M){for(let P in n){let L=n[P];if(L[M.id]===void 0)continue;let O=L[M.id];for(let N in O)h(O[N].object),delete O[N];delete L[M.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Z1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];t.update(m,n,1)}function c(l,h,u,d){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function J1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==qn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===Ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==hi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==bi&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:S}}function $1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new bn,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,v=_*4,y=f.clippingState||null;c.value=y,y=h(g,d,v,m);for(let T=0;T!==v;++T)y[T]=t[T];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let f=m+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<f)&&(p=new Float32Array(f));for(let v=0,y=m;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function K1(i){let e=new WeakMap;function t(o,a){return a===Tl?o.mapping=or:a===El&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Tl||a===El)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new nl(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var io=4,Pd=[.125,.215,.35,.446,.526,.582],fr=20,Gh=new Wi,Ld=new We,Wh=null,Xh=0,qh=0,Yh=!1,ur=(1+Math.sqrt(5))/2,no=1/ur,Dd=[new z(-ur,no,0),new z(ur,no,0),new z(-no,0,ur),new z(no,0,ur),new z(0,ur,-no),new z(0,ur,no),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],j1=new z,fc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=j1}=r;Wh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wh,Xh,qh),this._renderer.xr.enabled=Yh,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:Ts,format:qn,colorSpace:tr,depthBuffer:!1},s=Ud(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ud(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q1(r)),this._blurMaterial=ex(r,e,t)}return s}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,Gh)}_sceneToCubeUV(e,t,n,s,r){let c=new Jt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(Ld),u.toneMapping=qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ft({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),p=new Mt(new vs,x),f=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,f=!0):(x.color.copy(Ld),f=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let T=this._cubeSize;hc(s,y*T,v>2?T:0,T,T),u.setRenderTarget(s),f&&u.render(p,c),u.render(e,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===or||e.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;hc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Gh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Dd[(s-r-1)%Dd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Mt(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*fr-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):fr;p>fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${fr}`);let f=[],_=0;for(let A=0;A<fr;++A){let C=A/x,b=Math.exp(-C*C/2);f.push(b),A===0?_+=b:A<p&&(_+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/_;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let y=this._sizeLods[s],T=3*y*(s>v-io?s-v+io:0),S=4*(this._cubeSize-y);hc(t,T,S,3*y,2*y),c.setRenderTarget(t),c.render(u,Gh)}};function Q1(i){let e=[],t=[],n=[],s=i,r=i-io+1+Pd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-io?c=Pd[o-i+io-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,p=2,f=1,_=new Float32Array(x*g*m),v=new Float32Array(p*g*m),y=new Float32Array(f*g*m);for(let S=0;S<m;S++){let A=S%3*2/3-1,C=S>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(b,x*g*S),v.set(d,p*g*S);let M=[S,S,S,S,S,S];y.set(M,f*g*S)}let T=new Ht;T.setAttribute("position",new Dn(_,x)),T.setAttribute("uv",new Dn(v,p)),T.setAttribute("faceIndex",new Dn(y,f)),e.push(T),s>io&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ud(i,e,t){let n=new Wn(i,e,t);return n.texture.mapping=Ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ex(i,e,t){let n=new Float32Array(fr),s=new z(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:iu(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Nd(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:iu(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Fd(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function iu(){return`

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
	`}function tx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Tl||c===El,h=c===or||c===ar;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new fc(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new fc(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function nx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ix(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER)}function l(u){let d=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let _=m.array;x=m.version;for(let v=0,y=_.length;v<y;v+=3){let T=_[v+0],S=_[v+1],A=_[v+2];d.push(T,S,S,A,A,T)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let T=v+0,S=v+1,A=v+2;d.push(T,S,S,A,A,T)}}else return;let p=new(Oh(d)?Bo:Oo)(d,1);p.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function sx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){i.drawElements(n,m,r,d*o),t.update(m,n,1)}function l(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,d*o,g),t.update(m,n,g))}function h(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];t.update(p,n,1)}function u(d,m,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)l(d[f]/o,m[f],x[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,x,0,g);let f=0;for(let _=0;_<g;_++)f+=m[_]*x[_];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ox(i,e,t){let n=new WeakMap,s=new _t;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*T*4*u),A=new ko(S,y,T,u);A.type=bi,A.needsUpdate=!0;let C=v*4;for(let M=0;M<u;M++){let P=p[M],L=f[M],O=_[M],N=y*T*4*M;for(let Z=0;Z<P.count;Z++){let H=Z*C;m===!0&&(s.fromBufferAttribute(P,Z),S[N+H+0]=s.x,S[N+H+1]=s.y,S[N+H+2]=s.z,S[N+H+3]=0),g===!0&&(s.fromBufferAttribute(L,Z),S[N+H+4]=s.x,S[N+H+5]=s.y,S[N+H+6]=s.z,S[N+H+7]=0),x===!0&&(s.fromBufferAttribute(O,Z),S[N+H+8]=s.x,S[N+H+9]=s.y,S[N+H+10]=s.z,S[N+H+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new rt(y,T)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ax(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var tp=new pn,kd=new Go(1,1),np=new ko,ip=new el,sp=new Vo,Od=[],Bd=[],zd=new Float32Array(16),Vd=new Float32Array(9),Hd=new Float32Array(4);function oo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Od[s];if(r===void 0&&(r=new Float32Array(s),Od[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dc(i,e){let t=Bd[e];t===void 0&&(t=new Int32Array(e),Bd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Hd.set(n),i.uniformMatrix2fv(this.addr,!1,Hd),qt(t,n)}}function dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Vd.set(n),i.uniformMatrix3fv(this.addr,!1,Vd),qt(t,n)}}function px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;zd.set(n),i.uniformMatrix4fv(this.addr,!1,zd),qt(t,n)}}function mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(kd.compareFunction=Nh,r=kd):r=tp,t.setTexture2D(e||r,s)}function wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ip,s)}function Tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||sp,s)}function Ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||np,s)}function Ax(i){switch(i){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return ux;case 35674:return fx;case 35675:return dx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return _x;case 5125:return yx;case 36294:return vx;case 36295:return bx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ex}}function Cx(i,e){i.uniform1fv(this.addr,e)}function Rx(i,e){let t=oo(e,this.size,2);i.uniform2fv(this.addr,t)}function Ix(i,e){let t=oo(e,this.size,3);i.uniform3fv(this.addr,t)}function Px(i,e){let t=oo(e,this.size,4);i.uniform4fv(this.addr,t)}function Lx(i,e){let t=oo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dx(i,e){let t=oo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ux(i,e){let t=oo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Nx(i,e){i.uniform1iv(this.addr,e)}function Fx(i,e){i.uniform2iv(this.addr,e)}function kx(i,e){i.uniform3iv(this.addr,e)}function Ox(i,e){i.uniform4iv(this.addr,e)}function Bx(i,e){i.uniform1uiv(this.addr,e)}function zx(i,e){i.uniform2uiv(this.addr,e)}function Vx(i,e){i.uniform3uiv(this.addr,e)}function Hx(i,e){i.uniform4uiv(this.addr,e)}function Gx(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||tp,r[o])}function Wx(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ip,r[o])}function Xx(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||sp,r[o])}function qx(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||np,r[o])}function Yx(i){switch(i){case 5126:return Cx;case 35664:return Rx;case 35665:return Ix;case 35666:return Px;case 35674:return Lx;case 35675:return Dx;case 35676:return Ux;case 5124:case 35670:return Nx;case 35667:case 35671:return Fx;case 35668:case 35672:return kx;case 35669:case 35673:return Ox;case 5125:return Bx;case 36294:return zx;case 36295:return Vx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}var Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ax(t.type)}},$h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yx(t.type)}},Kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Zh=/(\w+)(\])?(\[|\.)?/g;function Gd(i,e){i.seq.push(e),i.map[e.id]=e}function Zx(i,e,t){let n=i.name,s=n.length;for(Zh.lastIndex=0;;){let r=Zh.exec(n),o=Zh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Gd(t,l===void 0?new Jh(a,i,e):new $h(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Kh(a),Gd(t,u)),t=u}}}var so=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Zx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Wd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Jx=37297,$x=0;function Kx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Xd=new Qe;function jx(i){ut._getMatrix(Xd,ut.workingColorSpace,i);let e=`mat3( ${Xd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Uo:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Kx(i.getShaderSource(e),a)}else return r}function Qx(i,e){let t=jx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function e_(i,e){let t;switch(e){case cd:t="Linear";break;case hd:t="Reinhard";break;case ud:t="Cineon";break;case fd:t="ACESFilmic";break;case pd:t="AgX";break;case md:t="Neutral";break;case dd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new z;function t_(){ut.getLuminanceCoefficients(uc);let i=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function i_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ra(i){return i!==""}function Yd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(i){return i.replace(r_,a_)}var o_=new Map;function a_(i,e){let t=st[e];if(t===void 0){let n=o_.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jh(t)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(i){return i.replace(l_,c_)}function c_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $d(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function h_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function u_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case ar:e="ENVMAP_TYPE_CUBE";break;case Ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function f_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ar&&(e="ENVMAP_MODE_REFRACTION"),e}function d_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wh:e="ENVMAP_BLENDING_MULTIPLY";break;case ad:e="ENVMAP_BLENDING_MIX";break;case ld:e="ENVMAP_BLENDING_ADD";break}return e}function p_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function m_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=h_(t),l=u_(t),h=f_(t),u=d_(t),d=p_(t),m=n_(t),g=i_(r),x=s.createProgram(),p,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ra).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ra).join(`
`),f.length>0&&(f+=`
`)):(p=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),f=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?st.tonemapping_pars_fragment:"",t.toneMapping!==qi?e_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Qx("linearToOutputTexel",t.outputColorSpace),t_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),o=jh(o),o=Yd(o,t),o=Zd(o,t),a=jh(a),a=Yd(a,t),a=Zd(a,t),o=Jd(o),a=Jd(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=_+p+o,y=_+f+a,T=Wd(s,s.VERTEX_SHADER,v),S=Wd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,T),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(S)||"",Z=L.trim(),H=O.trim(),te=N.trim(),X=!0,se=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,S);else{let ue=qd(s,T,"vertex"),D=qd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Z+`
`+ue+`
`+D)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(H===""||te==="")&&(se=!1);se&&(P.diagnostics={runnable:X,programLog:Z,vertexShader:{log:H,prefix:p},fragmentShader:{log:te,prefix:f}})}s.deleteShader(T),s.deleteShader(S),C=new so(s,x),b=s_(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Jx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$x++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var g_=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eu(e),t.set(e,n)),n}},eu=class{constructor(e){this.id=g_++,this.code=e,this.usedTimes=0}};function x_(i,e,t,n,s,r,o){let a=new $r,c=new Qh,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,P,L,O){let N=L.fog,Z=O.geometry,H=b.isMeshStandardMaterial?L.environment:null,te=(b.isMeshStandardMaterial?t:e).get(b.envMap||H),X=te&&te.mapping===Ko?te.image.height:null,se=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let ue=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,D=ue!==void 0?ue.length:0,k=0;Z.morphAttributes.position!==void 0&&(k=1),Z.morphAttributes.normal!==void 0&&(k=2),Z.morphAttributes.color!==void 0&&(k=3);let ne,le,be,q;if(se){let pt=Mi[se];ne=pt.vertexShader,le=pt.fragmentShader}else ne=b.vertexShader,le=b.fragmentShader,c.update(b),be=c.getVertexShaderID(b),q=c.getFragmentShaderID(b);let Y=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ne=O.isInstancedMesh===!0,Ce=O.isBatchedMesh===!0,Ve=!!b.map,re=!!b.matcap,R=!!te,W=!!b.aoMap,F=!!b.lightMap,J=!!b.bumpMap,ee=!!b.normalMap,Se=!!b.displacementMap,ae=!!b.emissiveMap,Pe=!!b.metalnessMap,lt=!!b.roughnessMap,dt=b.anisotropy>0,I=b.clearcoat>0,w=b.dispersion>0,G=b.iridescence>0,ie=b.sheen>0,ce=b.transmission>0,Q=dt&&!!b.anisotropyMap,Me=I&&!!b.clearcoatMap,_e=I&&!!b.clearcoatNormalMap,Oe=I&&!!b.clearcoatRoughnessMap,Be=G&&!!b.iridescenceMap,ye=G&&!!b.iridescenceThicknessMap,Ie=ie&&!!b.sheenColorMap,Ze=ie&&!!b.sheenRoughnessMap,ze=!!b.specularMap,Ee=!!b.specularColorMap,it=!!b.specularIntensityMap,U=ce&&!!b.transmissionMap,ve=ce&&!!b.thicknessMap,we=!!b.gradientMap,De=!!b.alphaMap,ge=b.alphaTest>0,oe=!!b.alphaHash,ke=!!b.extensions,et=qi;b.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(et=i.toneMapping);let Et={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:ne,fragmentShader:le,defines:b.defines,customVertexShaderID:be,customFragmentShaderID:q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Ce,batchingColor:Ce&&O._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&O.instanceColor!==null,instancingMorph:Ne&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:tr,alphaToCoverage:!!b.alphaToCoverage,map:Ve,matcap:re,envMap:R,envMapMode:R&&te.mapping,envMapCubeUVHeight:X,aoMap:W,lightMap:F,bumpMap:J,normalMap:ee,displacementMap:d&&Se,emissiveMap:ae,normalMapObjectSpace:ee&&b.normalMapType===yd,normalMapTangentSpace:ee&&b.normalMapType===Uh,metalnessMap:Pe,roughnessMap:lt,anisotropy:dt,anisotropyMap:Q,clearcoat:I,clearcoatMap:Me,clearcoatNormalMap:_e,clearcoatRoughnessMap:Oe,dispersion:w,iridescence:G,iridescenceMap:Be,iridescenceThicknessMap:ye,sheen:ie,sheenColorMap:Ie,sheenRoughnessMap:Ze,specularMap:ze,specularColorMap:Ee,specularIntensityMap:it,transmission:ce,transmissionMap:U,thicknessMap:ve,gradientMap:we,opaque:b.transparent===!1&&b.blending===Qs&&b.alphaToCoverage===!1,alphaMap:De,alphaTest:ge,alphaHash:oe,combine:b.combine,mapUv:Ve&&x(b.map.channel),aoMapUv:W&&x(b.aoMap.channel),lightMapUv:F&&x(b.lightMap.channel),bumpMapUv:J&&x(b.bumpMap.channel),normalMapUv:ee&&x(b.normalMap.channel),displacementMapUv:Se&&x(b.displacementMap.channel),emissiveMapUv:ae&&x(b.emissiveMap.channel),metalnessMapUv:Pe&&x(b.metalnessMap.channel),roughnessMapUv:lt&&x(b.roughnessMap.channel),anisotropyMapUv:Q&&x(b.anisotropyMap.channel),clearcoatMapUv:Me&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:_e&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&x(b.sheenRoughnessMap.channel),specularMapUv:ze&&x(b.specularMap.channel),specularColorMapUv:Ee&&x(b.specularColorMap.channel),specularIntensityMapUv:it&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:ve&&x(b.thicknessMap.channel),alphaMapUv:De&&x(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ee||dt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(Ve||De),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:k,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Ve&&b.map.isVideoTexture===!0&&ut.getTransfer(b.map.colorSpace)===gt,decodeVideoTextureEmissive:ae&&b.emissiveMap.isVideoTexture===!0&&ut.getTransfer(b.emissiveMap.colorSpace)===gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ot,flipSided:b.side===gn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ke&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&b.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=g[b.type],P;if(M){let L=Mi[M];P=lc.clone(L.uniforms)}else P=b.uniforms;return P}function T(b,M){let P;for(let L=0,O=h.length;L<O;L++){let N=h[L];if(N.cacheKey===M){P=N,++P.usedTimes;break}}return P===void 0&&(P=new m_(i,M,b,r),h.push(P)),P}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:C}}function __(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function y_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Kd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,m,g,x,p){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=p),e++,f}function a(u,d,m,g,x,p){let f=o(u,d,m,g,x,p);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):t.push(f)}function c(u,d,m,g,x,p){let f=o(u,d,m,g,x,p);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||y_),n.length>1&&n.sort(d||Kd),s.length>1&&s.sort(d||Kd)}function h(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function v_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new jd,i.set(n,[o])):s>=r.length?(o=new jd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function b_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new We};break;case"SpotLight":t={position:new z,direction:new z,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function M_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var S_=0;function w_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function T_(i){let e=new b_,t=M_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new bt,o=new bt;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,g=0,x=0,p=0,f=0,_=0,v=0,y=0,T=0,S=0,A=0;l.sort(w_);for(let b=0,M=l.length;b<M;b++){let P=l[b],L=P.color,O=P.intensity,N=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=L.r*O,u+=L.g*O,d+=L.b*O;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],O);A++}else if(P.isDirectionalLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let te=P.shadow,X=t.get(P);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=P.shadow.matrix,_++}n.directional[m]=H,m++}else if(P.isSpotLight){let H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(L).multiplyScalar(O),H.distance=N,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[x]=H;let te=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,te.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[x]=te.matrix,P.castShadow){let X=t.get(P);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=Z,y++}x++}else if(P.isRectAreaLight){let H=e.get(P);H.color.copy(L).multiplyScalar(O),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=H,p++}else if(P.isPointLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let te=P.shadow,X=t.get(P);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,X.shadowCameraNear=te.camera.near,X.shadowCameraFar=te.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=H,g++}else if(P.isHemisphereLight){let H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(O),H.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[f]=H,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==m||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==f||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=m,C.pointLength=g,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=f,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=A,n.version=S_++)}function c(l,h){let u=0,d=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){let v=l[f];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(v.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Qd(i){let e=new T_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function E_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qd(i),e.set(s,[a])):r>=o.length?(a=new Qd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`;function R_(i,e,t){let n=new jr,s=new rt,r=new rt,o=new _t,a=new rl({depthPacking:_d}),c=new ol,l={},h=t.maxTextureSize,u={[ki]:gn,[gn]:ki,[Ot]:Ot},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:A_,fragmentShader:C_}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Mt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vh;let f=this.type;this.render=function(S,A,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Xi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=f!==vi&&this.type===vi,N=f===vi&&this.type!==vi;for(let Z=0,H=S.length;Z<H;Z++){let te=S[Z],X=te.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let se=X.getFrameExtents();if(s.multiply(se),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,X.mapSize.y=r.y)),X.map===null||O===!0||N===!0){let D=this.type!==vi?{minFilter:Mn,magFilter:Mn}:{};X.map!==null&&X.map.dispose(),X.map=new Wn(s.x,s.y,D),X.map.texture.name=te.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let ue=X.getViewportCount();for(let D=0;D<ue;D++){let k=X.getViewport(D);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),L.viewport(o),X.updateMatrices(te,D),n=X.getFrustum(),y(A,C,X.camera,te,this.type)}X.isPointLightShadow!==!0&&this.type===vi&&_(X,C),X.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,P)};function _(S,A){let C=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Wn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,C,d,x,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,C,m,x,null)}function v(S,A,C,b){let M=null,P=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=M.uuid,O=A.uuid,N=l[L];N===void 0&&(N={},l[L]=N);let Z=N[O];Z===void 0&&(Z=M.clone(),N[O]=Z,A.addEventListener("dispose",T)),M=Z}if(M.visible=A.visible,M.wireframe=A.wireframe,b===vi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=i.properties.get(M);L.light=C}return M}function y(S,A,C,b,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===vi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let O=e.update(S),N=S.material;if(Array.isArray(N)){let Z=O.groups;for(let H=0,te=Z.length;H<te;H++){let X=Z[H],se=N[X.materialIndex];if(se&&se.visible){let ue=v(S,se,b,M);S.onBeforeShadow(i,S,A,C,O,ue,X),i.renderBufferDirect(C,null,O,ue,S,X),S.onAfterShadow(i,S,A,C,O,ue,X)}}}else if(N.visible){let Z=v(S,N,b,M);S.onBeforeShadow(i,S,A,C,O,Z,null),i.renderBufferDirect(C,null,O,Z,S,null),S.onAfterShadow(i,S,A,C,O,Z,null)}}let L=S.children;for(let O=0,N=L.length;O<N;O++)y(L[O],A,C,b,M)}function T(S){S.target.removeEventListener("dispose",T);for(let C in l){let b=l[C],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var I_={[_l]:yl,[vl]:Sl,[bl]:wl,[er]:Ml,[yl]:_l,[Sl]:vl,[wl]:bl,[Ml]:er};function P_(i,e){function t(){let U=!1,ve=new _t,we=null,De=new _t(0,0,0,0);return{setMask:function(ge){we!==ge&&!U&&(i.colorMask(ge,ge,ge,ge),we=ge)},setLocked:function(ge){U=ge},setClear:function(ge,oe,ke,et,Et){Et===!0&&(ge*=et,oe*=et,ke*=et),ve.set(ge,oe,ke,et),De.equals(ve)===!1&&(i.clearColor(ge,oe,ke,et),De.copy(ve))},reset:function(){U=!1,we=null,De.set(-1,0,0,0)}}}function n(){let U=!1,ve=!1,we=null,De=null,ge=null;return{setReversed:function(oe){if(ve!==oe){let ke=e.get("EXT_clip_control");oe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),ve=oe;let et=ge;ge=null,this.setClear(et)}},getReversed:function(){return ve},setTest:function(oe){oe?Y(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(oe){we!==oe&&!U&&(i.depthMask(oe),we=oe)},setFunc:function(oe){if(ve&&(oe=I_[oe]),De!==oe){switch(oe){case _l:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=oe}},setLocked:function(oe){U=oe},setClear:function(oe){ge!==oe&&(ve&&(oe=1-oe),i.clearDepth(oe),ge=oe)},reset:function(){U=!1,we=null,De=null,ge=null,ve=!1}}}function s(){let U=!1,ve=null,we=null,De=null,ge=null,oe=null,ke=null,et=null,Et=null;return{setTest:function(pt){U||(pt?Y(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(pt){ve!==pt&&!U&&(i.stencilMask(pt),ve=pt)},setFunc:function(pt,Ai,_i){(we!==pt||De!==Ai||ge!==_i)&&(i.stencilFunc(pt,Ai,_i),we=pt,De=Ai,ge=_i)},setOp:function(pt,Ai,_i){(oe!==pt||ke!==Ai||et!==_i)&&(i.stencilOp(pt,Ai,_i),oe=pt,ke=Ai,et=_i)},setLocked:function(pt){U=pt},setClear:function(pt){Et!==pt&&(i.clearStencil(pt),Et=pt)},reset:function(){U=!1,ve=null,we=null,De=null,ge=null,oe=null,ke=null,et=null,Et=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,m=[],g=null,x=!1,p=null,f=null,_=null,v=null,y=null,T=null,S=null,A=new We(0,0,0),C=0,b=!1,M=null,P=null,L=null,O=null,N=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,te=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=te>=2);let se=null,ue={},D=i.getParameter(i.SCISSOR_BOX),k=i.getParameter(i.VIEWPORT),ne=new _t().fromArray(D),le=new _t().fromArray(k);function be(U,ve,we,De){let ge=new Uint8Array(4),oe=i.createTexture();i.bindTexture(U,oe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<we;ke++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ve+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return oe}let q={};q[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(er),J(!1),ee(yh),Y(i.CULL_FACE),W(Xi);function Y(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function pe(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ne(U,ve){return u[U]!==ve?(i.bindFramebuffer(U,ve),u[U]=ve,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function Ce(U,ve){let we=m,De=!1;if(U){we=d.get(ve),we===void 0&&(we=[],d.set(ve,we));let ge=U.textures;if(we.length!==ge.length||we[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,ke=ge.length;oe<ke;oe++)we[oe]=i.COLOR_ATTACHMENT0+oe;we.length=ge.length,De=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,De=!0);De&&i.drawBuffers(we)}function Ve(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let re={[ys]:i.FUNC_ADD,[Wf]:i.FUNC_SUBTRACT,[Xf]:i.FUNC_REVERSE_SUBTRACT};re[qf]=i.MIN,re[Yf]=i.MAX;let R={[Zf]:i.ZERO,[Jf]:i.ONE,[$f]:i.SRC_COLOR,[Ya]:i.SRC_ALPHA,[nd]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[jf]:i.DST_ALPHA,[Kf]:i.ONE_MINUS_SRC_COLOR,[Za]:i.ONE_MINUS_SRC_ALPHA,[td]:i.ONE_MINUS_DST_COLOR,[Qf]:i.ONE_MINUS_DST_ALPHA,[id]:i.CONSTANT_COLOR,[sd]:i.ONE_MINUS_CONSTANT_COLOR,[rd]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function W(U,ve,we,De,ge,oe,ke,et,Et,pt){if(U===Xi){x===!0&&(pe(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),U!==Gf){if(U!==p||pt!==b){if((f!==ys||y!==ys)&&(i.blendEquation(i.FUNC_ADD),f=ys,y=ys),pt)switch(U){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bh:i.blendFunc(i.ONE,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,v=null,T=null,S=null,A.set(0,0,0),C=0,p=U,b=pt}return}ge=ge||ve,oe=oe||we,ke=ke||De,(ve!==f||ge!==y)&&(i.blendEquationSeparate(re[ve],re[ge]),f=ve,y=ge),(we!==_||De!==v||oe!==T||ke!==S)&&(i.blendFuncSeparate(R[we],R[De],R[oe],R[ke]),_=we,v=De,T=oe,S=ke),(et.equals(A)===!1||Et!==C)&&(i.blendColor(et.r,et.g,et.b,Et),A.copy(et),C=Et),p=U,b=!1}function F(U,ve){U.side===Ot?pe(i.CULL_FACE):Y(i.CULL_FACE);let we=U.side===gn;ve&&(we=!we),J(we),U.blending===Qs&&U.transparent===!1?W(Xi):W(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let De=U.stencilWrite;a.setTest(De),De&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ae(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function ee(U){U!==Vf?(Y(i.CULL_FACE),U!==P&&(U===yh?i.cullFace(i.BACK):U===Hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),P=U}function Se(U){U!==L&&(H&&i.lineWidth(U),L=U)}function ae(U,ve,we){U?(Y(i.POLYGON_OFFSET_FILL),(O!==ve||N!==we)&&(i.polygonOffset(ve,we),O=ve,N=we)):pe(i.POLYGON_OFFSET_FILL)}function Pe(U){U?Y(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function lt(U){U===void 0&&(U=i.TEXTURE0+Z-1),se!==U&&(i.activeTexture(U),se=U)}function dt(U,ve,we){we===void 0&&(se===null?we=i.TEXTURE0+Z-1:we=se);let De=ue[we];De===void 0&&(De={type:void 0,texture:void 0},ue[we]=De),(De.type!==U||De.texture!==ve)&&(se!==we&&(i.activeTexture(we),se=we),i.bindTexture(U,ve||q[U]),De.type=U,De.texture=ve)}function I(){let U=ue[se];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(U){ne.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ne.copy(U))}function Ze(U){le.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),le.copy(U))}function ze(U,ve){let we=l.get(ve);we===void 0&&(we=new WeakMap,l.set(ve,we));let De=we.get(U);De===void 0&&(De=i.getUniformBlockIndex(ve,U.name),we.set(U,De))}function Ee(U,ve){let De=l.get(ve).get(U);c.get(ve)!==De&&(i.uniformBlockBinding(ve,De,U.__bindingPointIndex),c.set(ve,De))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,ue={},u={},d=new WeakMap,m=[],g=null,x=!1,p=null,f=null,_=null,v=null,y=null,T=null,S=null,A=new We(0,0,0),C=0,b=!1,M=null,P=null,L=null,O=null,N=null,ne.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:pe,bindFramebuffer:Ne,drawBuffers:Ce,useProgram:Ve,setBlending:W,setMaterial:F,setFlipSided:J,setCullFace:ee,setLineWidth:Se,setPolygonOffset:ae,setScissorTest:Pe,activeTexture:lt,bindTexture:dt,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:G,texImage2D:Be,texImage3D:ye,updateUBOMapping:ze,uniformBlockBinding:Ee,texStorage2D:_e,texStorage3D:Oe,texSubImage2D:ie,texSubImage3D:ce,compressedTexSubImage2D:Q,compressedTexSubImage3D:Me,scissor:Ie,viewport:Ze,reset:it}}function L_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return m?new OffscreenCanvas(I,w):Fo("canvas")}function x(I,w,G){let ie=1,ce=dt(I);if((ce.width>G||ce.height>G)&&(ie=G/Math.max(ce.width,ce.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(ie*ce.width),Me=Math.floor(ie*ce.height);u===void 0&&(u=g(Q,Me));let _e=w?g(Q,Me):u;return _e.width=Q,_e.height=Me,_e.getContext("2d").drawImage(I,0,0,Q,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Q+"x"+Me+")."),_e}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),I;return I}function p(I){return I.generateMipmaps}function f(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,w,G,ie,ce=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=w;if(w===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),w===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),w===i.RGBA){let Me=ce?Uo:ut.getTransfer(ie);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=Me===gt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(I,w){let G;return I?w===null||w===ws||w===eo?G=i.DEPTH24_STENCIL8:w===bi?G=i.DEPTH32F_STENCIL8:w===Qr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ws||w===eo?G=i.DEPTH_COMPONENT24:w===bi?G=i.DEPTH_COMPONENT32F:w===Qr&&(G=i.DEPTH_COMPONENT16),G}function T(I,w){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mn&&I.minFilter!==Qt?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function S(I){let w=I.target;w.removeEventListener("dispose",S),C(w),w.isVideoTexture&&h.delete(w)}function A(I){let w=I.target;w.removeEventListener("dispose",A),M(w)}function C(I){let w=n.get(I);if(w.__webglInit===void 0)return;let G=I.source,ie=d.get(G);if(ie){let ce=ie[w.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&b(I),Object.keys(ie).length===0&&d.delete(G)}n.remove(I)}function b(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let G=I.source,ie=d.get(G);delete ie[w.__cacheKey],o.memory.textures--}function M(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let ce=0;ce<w.__webglFramebuffer[ie].length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[ie][ce]);else i.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)i.deleteFramebuffer(w.__webglFramebuffer[ie]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=I.textures;for(let ie=0,ce=G.length;ie<ce;ie++){let Q=n.get(G[ie]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(G[ie])}n.remove(I)}let P=0;function L(){P=0}function O(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function N(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function Z(I,w){let G=n.get(I);if(I.isVideoTexture&&Pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let ie=I.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,I,w);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function H(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){q(G,I,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function te(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){q(G,I,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function X(I,w){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Y(G,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let se={[yi]:i.REPEAT,[_s]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},ue={[Mn]:i.NEAREST,[gd]:i.NEAREST_MIPMAP_NEAREST,[jo]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Al]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},D={[vd]:i.NEVER,[Ed]:i.ALWAYS,[bd]:i.LESS,[Nh]:i.LEQUAL,[Md]:i.EQUAL,[Td]:i.GEQUAL,[Sd]:i.GREATER,[wd]:i.NOTEQUAL};function k(I,w){if(w.type===bi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Qt||w.magFilter===Al||w.magFilter===jo||w.magFilter===Xn||w.minFilter===Qt||w.minFilter===Al||w.minFilter===jo||w.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,se[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,se[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,se[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ue[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ue[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,D[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Mn||w.minFilter!==jo&&w.minFilter!==Xn||w.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ne(I,w){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",S));let ie=w.source,ce=d.get(ie);ce===void 0&&(ce={},d.set(ie,ce));let Q=N(w);if(Q!==I.__cacheKey){ce[Q]===void 0&&(ce[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ce[Q].usedTimes++;let Me=ce[I.__cacheKey];Me!==void 0&&(ce[I.__cacheKey].usedTimes--,Me.usedTimes===0&&b(w)),I.__cacheKey=Q,I.__webglTexture=ce[Q].texture}return G}function le(I,w,G){return Math.floor(Math.floor(I/G)/w)}function be(I,w,G,ie){let Q=I.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,ie,w.data);else{Q.sort((ye,Ie)=>ye.start-Ie.start);let Me=0;for(let ye=1;ye<Q.length;ye++){let Ie=Q[Me],Ze=Q[ye],ze=Ie.start+Ie.count,Ee=le(Ze.start,w.width,4),it=le(Ie.start,w.width,4);Ze.start<=ze+1&&Ee===it&&le(Ze.start+Ze.count-1,w.width,4)===Ee?Ie.count=Math.max(Ie.count,Ze.start+Ze.count-Ie.start):(++Me,Q[Me]=Ze)}Q.length=Me+1;let _e=i.getParameter(i.UNPACK_ROW_LENGTH),Oe=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ye=0,Ie=Q.length;ye<Ie;ye++){let Ze=Q[ye],ze=Math.floor(Ze.start/4),Ee=Math.ceil(Ze.count/4),it=ze%w.width,U=Math.floor(ze/w.width),ve=Ee,we=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,it),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,it,U,ve,we,G,ie,w.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_e),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function q(I,w,G){let ie=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ie=i.TEXTURE_3D);let ce=ne(I,w),Q=w.source;t.bindTexture(ie,I.__webglTexture,i.TEXTURE0+G);let Me=n.get(Q);if(Q.version!==Me.__version||ce===!0){t.activeTexture(i.TEXTURE0+G);let _e=ut.getPrimaries(ut.workingColorSpace),Oe=w.colorSpace===Yi?null:ut.getPrimaries(w.colorSpace),Be=w.colorSpace===Yi||_e===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let ye=x(w.image,!1,s.maxTextureSize);ye=lt(w,ye);let Ie=r.convert(w.format,w.colorSpace),Ze=r.convert(w.type),ze=v(w.internalFormat,Ie,Ze,w.colorSpace,w.isVideoTexture);k(ie,w);let Ee,it=w.mipmaps,U=w.isVideoTexture!==!0,ve=Me.__version===void 0||ce===!0,we=Q.dataReady,De=T(w,ye);if(w.isDepthTexture)ze=y(w.format===to,w.type),ve&&(U?t.texStorage2D(i.TEXTURE_2D,1,ze,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,ze,ye.width,ye.height,0,Ie,Ze,null));else if(w.isDataTexture)if(it.length>0){U&&ve&&t.texStorage2D(i.TEXTURE_2D,De,ze,it[0].width,it[0].height);for(let ge=0,oe=it.length;ge<oe;ge++)Ee=it[ge],U?we&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,Ie,Ze,Ee.data):t.texImage2D(i.TEXTURE_2D,ge,ze,Ee.width,Ee.height,0,Ie,Ze,Ee.data);w.generateMipmaps=!1}else U?(ve&&t.texStorage2D(i.TEXTURE_2D,De,ze,ye.width,ye.height),we&&be(w,ye,Ie,Ze)):t.texImage2D(i.TEXTURE_2D,0,ze,ye.width,ye.height,0,Ie,Ze,ye.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,ze,it[0].width,it[0].height,ye.depth);for(let ge=0,oe=it.length;ge<oe;ge++)if(Ee=it[ge],w.format!==qn)if(Ie!==null)if(U){if(we)if(w.layerUpdates.size>0){let ke=Hh(Ee.width,Ee.height,w.format,w.type);for(let et of w.layerUpdates){let Et=Ee.data.subarray(et*ke/Ee.data.BYTES_PER_ELEMENT,(et+1)*ke/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,et,Ee.width,Ee.height,1,Ie,Et)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ee.width,Ee.height,ye.depth,Ie,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,ze,Ee.width,Ee.height,ye.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ee.width,Ee.height,ye.depth,Ie,Ze,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,ze,Ee.width,Ee.height,ye.depth,0,Ie,Ze,Ee.data)}else{U&&ve&&t.texStorage2D(i.TEXTURE_2D,De,ze,it[0].width,it[0].height);for(let ge=0,oe=it.length;ge<oe;ge++)Ee=it[ge],w.format!==qn?Ie!==null?U?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,Ie,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,ze,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?we&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,Ie,Ze,Ee.data):t.texImage2D(i.TEXTURE_2D,ge,ze,Ee.width,Ee.height,0,Ie,Ze,Ee.data)}else if(w.isDataArrayTexture)if(U){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,ze,ye.width,ye.height,ye.depth),we)if(w.layerUpdates.size>0){let ge=Hh(ye.width,ye.height,w.format,w.type);for(let oe of w.layerUpdates){let ke=ye.data.subarray(oe*ge/ye.data.BYTES_PER_ELEMENT,(oe+1)*ge/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,ye.width,ye.height,1,Ie,Ze,ke)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ie,Ze,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,ye.width,ye.height,ye.depth,0,Ie,Ze,ye.data);else if(w.isData3DTexture)U?(ve&&t.texStorage3D(i.TEXTURE_3D,De,ze,ye.width,ye.height,ye.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ie,Ze,ye.data)):t.texImage3D(i.TEXTURE_3D,0,ze,ye.width,ye.height,ye.depth,0,Ie,Ze,ye.data);else if(w.isFramebufferTexture){if(ve)if(U)t.texStorage2D(i.TEXTURE_2D,De,ze,ye.width,ye.height);else{let ge=ye.width,oe=ye.height;for(let ke=0;ke<De;ke++)t.texImage2D(i.TEXTURE_2D,ke,ze,ge,oe,0,Ie,Ze,null),ge>>=1,oe>>=1}}else if(it.length>0){if(U&&ve){let ge=dt(it[0]);t.texStorage2D(i.TEXTURE_2D,De,ze,ge.width,ge.height)}for(let ge=0,oe=it.length;ge<oe;ge++)Ee=it[ge],U?we&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ie,Ze,Ee):t.texImage2D(i.TEXTURE_2D,ge,ze,Ie,Ze,Ee);w.generateMipmaps=!1}else if(U){if(ve){let ge=dt(ye);t.texStorage2D(i.TEXTURE_2D,De,ze,ge.width,ge.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Ze,ye)}else t.texImage2D(i.TEXTURE_2D,0,ze,Ie,Ze,ye);p(w)&&f(ie),Me.__version=Q.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Y(I,w,G){if(w.image.length!==6)return;let ie=ne(I,w),ce=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let Q=n.get(ce);if(ce.version!==Q.__version||ie===!0){t.activeTexture(i.TEXTURE0+G);let Me=ut.getPrimaries(ut.workingColorSpace),_e=w.colorSpace===Yi?null:ut.getPrimaries(w.colorSpace),Oe=w.colorSpace===Yi||Me===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Be=w.isCompressedTexture||w.image[0].isCompressedTexture,ye=w.image[0]&&w.image[0].isDataTexture,Ie=[];for(let oe=0;oe<6;oe++)!Be&&!ye?Ie[oe]=x(w.image[oe],!0,s.maxCubemapSize):Ie[oe]=ye?w.image[oe].image:w.image[oe],Ie[oe]=lt(w,Ie[oe]);let Ze=Ie[0],ze=r.convert(w.format,w.colorSpace),Ee=r.convert(w.type),it=v(w.internalFormat,ze,Ee,w.colorSpace),U=w.isVideoTexture!==!0,ve=Q.__version===void 0||ie===!0,we=ce.dataReady,De=T(w,Ze);k(i.TEXTURE_CUBE_MAP,w);let ge;if(Be){U&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,it,Ze.width,Ze.height);for(let oe=0;oe<6;oe++){ge=Ie[oe].mipmaps;for(let ke=0;ke<ge.length;ke++){let et=ge[ke];w.format!==qn?ze!==null?U?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,0,0,et.width,et.height,ze,et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,it,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,0,0,et.width,et.height,ze,Ee,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,it,et.width,et.height,0,ze,Ee,et.data)}}}else{if(ge=w.mipmaps,U&&ve){ge.length>0&&De++;let oe=dt(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,it,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ye){U?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ie[oe].width,Ie[oe].height,ze,Ee,Ie[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,it,Ie[oe].width,Ie[oe].height,0,ze,Ee,Ie[oe].data);for(let ke=0;ke<ge.length;ke++){let Et=ge[ke].image[oe].image;U?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,0,0,Et.width,Et.height,ze,Ee,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,it,Et.width,Et.height,0,ze,Ee,Et.data)}}else{U?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ze,Ee,Ie[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,it,ze,Ee,Ie[oe]);for(let ke=0;ke<ge.length;ke++){let et=ge[ke];U?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,0,0,ze,Ee,et.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,it,ze,Ee,et.image[oe])}}}p(w)&&f(i.TEXTURE_CUBE_MAP),Q.__version=ce.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function pe(I,w,G,ie,ce,Q){let Me=r.convert(G.format,G.colorSpace),_e=r.convert(G.type),Oe=v(G.internalFormat,Me,_e,G.colorSpace),Be=n.get(w),ye=n.get(G);if(ye.__renderTarget=w,!Be.__hasExternalTextures){let Ie=Math.max(1,w.width>>Q),Ze=Math.max(1,w.height>>Q);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Q,Oe,Ie,Ze,w.depth,0,Me,_e,null):t.texImage2D(ce,Q,Oe,Ie,Ze,0,Me,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ce,ye.__webglTexture,0,Se(w)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ce,ye.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(I,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let ie=w.depthTexture,ce=ie&&ie.isDepthTexture?ie.type:null,Q=y(w.stencilBuffer,ce),Me=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=Se(w);ae(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,Q,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,I)}else{let ie=w.textures;for(let ce=0;ce<ie.length;ce++){let Q=ie[ce],Me=r.convert(Q.format,Q.colorSpace),_e=r.convert(Q.type),Oe=v(Q.internalFormat,Me,_e,Q.colorSpace),Be=Se(w);G&&ae(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Oe,w.width,w.height):ae(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,Oe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(w.depthTexture);ie.__renderTarget=w,(!ie.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Z(w.depthTexture,0);let ce=ie.__webglTexture,Q=Se(w);if(w.depthTexture.format===qr)ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(w.depthTexture.format===to)ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ve(I){let w=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ie=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ie){let ce=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ie.removeEventListener("dispose",ce)};ie.addEventListener("dispose",ce),w.__depthDisposeCallback=ce}w.__boundDepthTexture=ie}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let ie=I.texture.mipmaps;ie&&ie.length>0?Ce(w.__webglFramebuffer[0],I):Ce(w.__webglFramebuffer,I)}else if(G){w.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ie]),w.__webglDepthbuffer[ie]===void 0)w.__webglDepthbuffer[ie]=i.createRenderbuffer(),Ne(w.__webglDepthbuffer[ie],I,!1);else{let ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Q)}}else{let ie=I.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ne(w.__webglDepthbuffer,I,!1);else{let ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(I,w,G){let ie=n.get(I);w!==void 0&&pe(ie.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ve(I)}function R(I){let w=I.texture,G=n.get(I),ie=n.get(w);I.addEventListener("dispose",A);let ce=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Me=ce.length>1;if(Me||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=w.version,o.memory.textures++),Q){G.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[_e]=[];for(let Oe=0;Oe<w.mipmaps.length;Oe++)G.__webglFramebuffer[_e][Oe]=i.createFramebuffer()}else G.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let _e=0;_e<w.mipmaps.length;_e++)G.__webglFramebuffer[_e]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Me)for(let _e=0,Oe=ce.length;_e<Oe;_e++){let Be=n.get(ce[_e]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ae(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let _e=0;_e<ce.length;_e++){let Oe=ce[_e];G.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[_e]);let Be=r.convert(Oe.format,Oe.colorSpace),ye=r.convert(Oe.type),Ie=v(Oe.internalFormat,Be,ye,Oe.colorSpace,I.isXRRenderTarget===!0),Ze=Se(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Ie,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,G.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),k(i.TEXTURE_CUBE_MAP,w);for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0)for(let Oe=0;Oe<w.mipmaps.length;Oe++)pe(G.__webglFramebuffer[_e][Oe],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe);else pe(G.__webglFramebuffer[_e],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);p(w)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let _e=0,Oe=ce.length;_e<Oe;_e++){let Be=ce[_e],ye=n.get(Be),Ie=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ie=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,ye.__webglTexture),k(Ie,Be),pe(G.__webglFramebuffer,I,Be,i.COLOR_ATTACHMENT0+_e,Ie,0),p(Be)&&f(Ie)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_e=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,ie.__webglTexture),k(_e,w),w.mipmaps&&w.mipmaps.length>0)for(let Oe=0;Oe<w.mipmaps.length;Oe++)pe(G.__webglFramebuffer[Oe],I,w,i.COLOR_ATTACHMENT0,_e,Oe);else pe(G.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,_e,0);p(w)&&f(_e),t.unbindTexture()}I.depthBuffer&&Ve(I)}function W(I){let w=I.textures;for(let G=0,ie=w.length;G<ie;G++){let ce=w[G];if(p(ce)){let Q=_(I),Me=n.get(ce).__webglTexture;t.bindTexture(Q,Me),f(Q),t.unbindTexture()}}}let F=[],J=[];function ee(I){if(I.samples>0){if(ae(I)===!1){let w=I.textures,G=I.width,ie=I.height,ce=i.COLOR_BUFFER_BIT,Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(I),_e=w.length>1;if(_e)for(let Be=0;Be<w.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let Oe=I.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Be=0;Be<w.length;Be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Be]);let ye=n.get(w[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,G,ie,0,0,G,ie,ce,i.NEAREST),c===!0&&(F.length=0,J.length=0,F.push(i.COLOR_ATTACHMENT0+Be),I.depthBuffer&&I.resolveDepthBuffer===!1&&(F.push(Q),J.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,F))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Be=0;Be<w.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Be]);let ye=n.get(w[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Se(I){return Math.min(s.maxSamples,I.samples)}function ae(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pe(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function lt(I,w){let G=I.colorSpace,ie=I.format,ce=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==tr&&G!==Yi&&(ut.getTransfer(G)===gt?(ie!==qn||ce!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function dt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=L,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=te,this.setTextureCube=X,this.rebindTextures=re,this.setupRenderTarget=R,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ae}function D_(i,e){function t(n,s=Yi){let r,o=ut.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===Ch)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===Ts)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Lh)return i.RGB;if(n===qn)return i.RGBA;if(n===qr)return i.DEPTH_COMPONENT;if(n===to)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===Dh)return i.RG;if(n===Ll)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===ea||n===ta||n===na||n===ia)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Nl||n===Fl||n===kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Bl)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$l)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===nc||n===ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===rc||n===oc||n===ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nn({vertexShader:U_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends Oi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new tu,f={},_=t.getContextAttributes(),v=null,y=null,T=[],S=[],A=new rt,C=null,b=new Jt;b.viewport=new _t;let M=new Jt;M.viewport=new _t;let P=[b,M],L=new gl,O=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Y=T[q];return Y===void 0&&(Y=new Kr,T[q]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(q){let Y=T[q];return Y===void 0&&(Y=new Kr,T[q]=Y),Y.getGripSpace()},this.getHand=function(q){let Y=T[q];return Y===void 0&&(Y=new Kr,T[q]=Y),Y.getHandSpace()};function Z(q){let Y=S.indexOf(q.inputSource);if(Y===-1)return;let pe=T[Y];pe!==void 0&&(pe.update(q.inputSource,q.frame,l||o),pe.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",te);for(let q=0;q<T.length;q++){let Y=S[q];Y!==null&&(S[q]=null,T[q].disconnect(Y))}O=null,N=null,p.reset();for(let q in f)delete f[q];e.setRenderTarget(v),m=null,d=null,u=null,s=null,y=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ne=null,Ce=null;_.depth&&(Ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=_.stencil?to:qr,Ne=_.stencil?eo:ws);let Ve={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Wn(d.textureWidth,d.textureHeight,{format:qn,type:hi,depthTexture:new Go(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Wn(m.framebufferWidth,m.framebufferHeight,{format:qn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function te(q){for(let Y=0;Y<q.removed.length;Y++){let pe=q.removed[Y],Ne=S.indexOf(pe);Ne>=0&&(S[Ne]=null,T[Ne].disconnect(pe))}for(let Y=0;Y<q.added.length;Y++){let pe=q.added[Y],Ne=S.indexOf(pe);if(Ne===-1){for(let Ve=0;Ve<T.length;Ve++)if(Ve>=S.length){S.push(pe),Ne=Ve;break}else if(S[Ve]===null){S[Ve]=pe,Ne=Ve;break}if(Ne===-1)break}let Ce=T[Ne];Ce&&Ce.connect(pe)}}let X=new z,se=new z;function ue(q,Y,pe){X.setFromMatrixPosition(Y.matrixWorld),se.setFromMatrixPosition(pe.matrixWorld);let Ne=X.distanceTo(se),Ce=Y.projectionMatrix.elements,Ve=pe.projectionMatrix.elements,re=Ce[14]/(Ce[10]-1),R=Ce[14]/(Ce[10]+1),W=(Ce[9]+1)/Ce[5],F=(Ce[9]-1)/Ce[5],J=(Ce[8]-1)/Ce[0],ee=(Ve[8]+1)/Ve[0],Se=re*J,ae=re*ee,Pe=Ne/(-J+ee),lt=Pe*-J;if(Y.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(lt),q.translateZ(Pe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ce[10]===-1)q.projectionMatrix.copy(Y.projectionMatrix),q.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let dt=re+Pe,I=R+Pe,w=Se-lt,G=ae+(Ne-lt),ie=W*R/I*dt,ce=F*R/I*dt;q.projectionMatrix.makePerspective(w,G,ie,ce,dt,I),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function D(q,Y){Y===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Y.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Y=q.near,pe=q.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(pe=p.depthFar)),L.near=M.near=b.near=Y,L.far=M.far=b.far=pe,(O!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,N=L.far),L.layers.mask=q.layers.mask|6,b.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let Ne=q.parent,Ce=L.cameras;D(L,Ne);for(let Ve=0;Ve<Ce.length;Ve++)D(Ce[Ve],Ne);Ce.length===2?ue(L,b,M):L.projectionMatrix.copy(b.projectionMatrix),k(q,L,Ne)};function k(q,Y,pe){pe===null?q.matrix.copy(Y.matrixWorld):(q.matrix.copy(pe.matrixWorld),q.matrix.invert(),q.matrix.multiply(Y.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Y.projectionMatrix),q.projectionMatrixInverse.copy(Y.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ka*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(q){return f[q]};let ne=null;function le(q,Y){if(h=Y.getViewerPose(l||o),g=Y,h!==null){let pe=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let Ne=!1;pe.length!==L.cameras.length&&(L.cameras.length=0,Ne=!0);for(let R=0;R<pe.length;R++){let W=pe[R],F=null;if(m!==null)F=m.getViewport(W);else{let ee=u.getViewSubImage(d,W);F=ee.viewport,R===0&&(e.setRenderTargetTextures(y,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(y))}let J=P[R];J===void 0&&(J=new Jt,J.layers.enable(R),J.viewport=new _t,P[R]=J),J.matrix.fromArray(W.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(W.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(F.x,F.y,F.width,F.height),R===0&&(L.matrix.copy(J.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ne===!0&&L.cameras.push(J)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let R=u.getDepthInformation(pe[0]);R&&R.isValid&&R.texture&&p.init(R,s.renderState)}if(Ce&&Ce.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let R=0;R<pe.length;R++){let W=pe[R].camera;if(W){let F=f[W];F||(F=new Wo,f[W]=F);let J=u.getCameraImage(W);F.sourceTexture=J}}}}for(let pe=0;pe<T.length;pe++){let Ne=S[pe],Ce=T[pe];Ne!==null&&Ce!==void 0&&Ce.update(Ne,Y,l||o)}ne&&ne(q,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let be=new ep;be.setAnimationLoop(le),this.setAnimationLoop=function(q){ne=q},this.dispose=function(){}}},hr=new oi,F_=new bt;function k_(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Bh(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,_,v,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,y)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),x(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,_,v):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===gn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===gn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let _=e.get(f),v=_.envMap,y=_.envMapRotation;v&&(p.envMap.value=v,hr.copy(y),hr.x*=-1,hr.y*=-1,hr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),p.envMapRotation.value.setFromMatrix4(F_.makeRotationFromEuler(hr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,_,v){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*_,p.scale.value=v*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,_){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===gn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let _=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function O_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",p));let T=v.program;n.updateUBOMapping(_,T);let S=e.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){let v=u();_.__bindingPointIndex=v;let y=i.createBuffer(),T=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=s[_.id],y=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,A=y.length;S<A;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=C.length;b<M;b++){let P=C[b];if(m(P,S,b,T)===!0){let L=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],N=0;for(let Z=0;Z<O.length;Z++){let H=O[Z],te=x(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,L+N,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,N),N+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,v,y,T){let S=_.value,A=v+"_"+y;if(T[A]===void 0)return typeof S=="number"||typeof S=="boolean"?T[A]=S:T[A]=S.clone(),!0;{let C=T[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return T[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(_){let v=_.uniforms,y=0,T=16;for(let A=0,C=v.length;A<C;A++){let b=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,P=b.length;M<P;M++){let L=b[M],O=Array.isArray(L.value)?L.value:[L.value];for(let N=0,Z=O.length;N<Z;N++){let H=O[N],te=x(H),X=y%T,se=X%te.boundary,ue=X+se;y+=se,ue!==0&&T-ue<te.storage&&(y+=T-ue),L.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=te.storage}}}let S=y%T;return S>0&&(y+=T-S),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){let v=_.target;v.removeEventListener("dispose",p);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var ro=class{constructor(e={}){let{canvas:t=Ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,f=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Nt;let S=0,A=0,C=null,b=-1,M=null,P=new _t,L=new _t,O=null,N=new We(0),Z=0,H=t.width,te=t.height,X=1,se=null,ue=null,D=new _t(0,0,H,te),k=new _t(0,0,H,te),ne=!1,le=new jr,be=!1,q=!1,Y=new bt,pe=new z,Ne=new _t,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function re(){return C===null?X:1}let R=n;function W(E,B){return t.getContext(E,B)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ge,!1),R===null){let B="webgl2";if(R=W(B,E),R===null)throw W(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let F,J,ee,Se,ae,Pe,lt,dt,I,w,G,ie,ce,Q,Me,_e,Oe,Be,ye,Ie,Ze,ze,Ee,it;function U(){F=new nx(R),F.init(),ze=new D_(R,F),J=new J1(R,F,e,ze),ee=new P_(R,F),J.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),Se=new rx(R),ae=new __,Pe=new L_(R,F,ee,ae,J,ze,Se),lt=new K1(y),dt=new tx(y),I=new um(R),Ee=new Y1(R,I),w=new ix(R,I,Se,Ee),G=new ax(R,w,I,Se),ye=new ox(R,J,Pe),_e=new $1(ae),ie=new x_(y,lt,dt,F,J,Ee,_e),ce=new k_(y,ae),Q=new v_,Me=new E_(F),Be=new q1(y,lt,dt,ee,G,m,c),Oe=new R_(y,G,J),it=new O_(R,Se,J,ee),Ie=new Z1(R,F,Se),Ze=new sx(R,F,Se),Se.programs=ie.programs,y.capabilities=J,y.extensions=F,y.properties=ae,y.renderLists=Q,y.shadowMap=Oe,y.state=ee,y.info=Se}U();let ve=new nu(y,R);this.xr=ve,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=F.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=F.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(H,te,!1))},this.getSize=function(E){return E.set(H,te)},this.setSize=function(E,B,K=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,te=B,t.width=Math.floor(E*X),t.height=Math.floor(B*X),K===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(H*X,te*X).floor()},this.setDrawingBufferSize=function(E,B,K){H=E,te=B,X=K,t.width=Math.floor(E*K),t.height=Math.floor(B*K),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(D)},this.setViewport=function(E,B,K,j){E.isVector4?D.set(E.x,E.y,E.z,E.w):D.set(E,B,K,j),ee.viewport(P.copy(D).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(k)},this.setScissor=function(E,B,K,j){E.isVector4?k.set(E.x,E.y,E.z,E.w):k.set(E,B,K,j),ee.scissor(L.copy(k).multiplyScalar(X).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(E){ee.setScissorTest(ne=E)},this.setOpaqueSort=function(E){se=E},this.setTransparentSort=function(E){ue=E},this.getClearColor=function(E){return E.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,K=!0){let j=0;if(E){let V=!1;if(C!==null){let xe=C.texture.format;V=xe===Dl||xe===Ll||xe===Pl}if(V){let xe=C.texture.type,Re=xe===hi||xe===ws||xe===Qr||xe===eo||xe===Rl||xe===Il,Fe=Be.getClearColor(),Le=Be.getClearAlpha(),qe=Fe.r,Je=Fe.g,He=Fe.b;Re?(g[0]=qe,g[1]=Je,g[2]=He,g[3]=Le,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=qe,x[1]=Je,x[2]=He,x[3]=Le,R.clearBufferiv(R.COLOR,0,x))}else j|=R.COLOR_BUFFER_BIT}B&&(j|=R.DEPTH_BUFFER_BIT),K&&(j|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Be.dispose(),Q.dispose(),Me.dispose(),ae.dispose(),lt.dispose(),dt.dispose(),G.dispose(),Ee.dispose(),it.dispose(),ie.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",_i),ve.removeEventListener("sessionend",Pu),Bs.stop()};function we(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=Se.autoReset,B=Oe.enabled,K=Oe.autoUpdate,j=Oe.needsUpdate,V=Oe.type;U(),Se.autoReset=E,Oe.enabled=B,Oe.autoUpdate=K,Oe.needsUpdate=j,Oe.type=V}function ge(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function oe(E){let B=E.target;B.removeEventListener("dispose",oe),ke(B)}function ke(E){et(E),ae.remove(E)}function et(E){let B=ae.get(E).programs;B!==void 0&&(B.forEach(function(K){ie.releaseProgram(K)}),E.isShaderMaterial&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,K,j,V,xe){B===null&&(B=Ce);let Re=V.isMesh&&V.matrixWorld.determinant()<0,Fe=m0(E,B,K,j,V);ee.setMaterial(j,Re);let Le=K.index,qe=1;if(j.wireframe===!0){if(Le=w.getWireframeAttribute(K),Le===void 0)return;qe=2}let Je=K.drawRange,He=K.attributes.position,ct=Je.start*qe,xt=(Je.start+Je.count)*qe;xe!==null&&(ct=Math.max(ct,xe.start*qe),xt=Math.min(xt,(xe.start+xe.count)*qe)),Le!==null?(ct=Math.max(ct,0),xt=Math.min(xt,Le.count)):He!=null&&(ct=Math.max(ct,0),xt=Math.min(xt,He.count));let Ut=xt-ct;if(Ut<0||Ut===1/0)return;Ee.setup(V,j,Fe,K,Le);let At,vt=Ie;if(Le!==null&&(At=I.get(Le),vt=Ze,vt.setIndex(At)),V.isMesh)j.wireframe===!0?(ee.setLineWidth(j.wireframeLinewidth*re()),vt.setMode(R.LINES)):vt.setMode(R.TRIANGLES);else if(V.isLine){let Ge=j.linewidth;Ge===void 0&&(Ge=1),ee.setLineWidth(Ge*re()),V.isLineSegments?vt.setMode(R.LINES):V.isLineLoop?vt.setMode(R.LINE_LOOP):vt.setMode(R.LINE_STRIP)}else V.isPoints?vt.setMode(R.POINTS):V.isSprite&&vt.setMode(R.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))vt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ge=V._multiDrawStarts,It=V._multiDrawCounts,ft=V._multiDrawCount,Tn=Le?I.get(Le).bytesPerElement:1,Ar=ae.get(j).currentProgram.getUniforms();for(let En=0;En<ft;En++)Ar.setValue(R,"_gl_DrawID",En),vt.render(Ge[En]/Tn,It[En])}else if(V.isInstancedMesh)vt.renderInstances(ct,Ut,V.count);else if(K.isInstancedBufferGeometry){let Ge=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,It=Math.min(K.instanceCount,Ge);vt.renderInstances(ct,Ut,It)}else vt.render(ct,Ut)};function Et(E,B,K){E.transparent===!0&&E.side===Ot&&E.forceSinglePass===!1?(E.side=gn,E.needsUpdate=!0,ba(E,B,K),E.side=ki,E.needsUpdate=!0,ba(E,B,K),E.side=Ot):ba(E,B,K)}this.compile=function(E,B,K=null){K===null&&(K=E),f=Me.get(K),f.init(B),v.push(f),K.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),E!==K&&E.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),f.setupLights();let j=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let xe=V.material;if(xe)if(Array.isArray(xe))for(let Re=0;Re<xe.length;Re++){let Fe=xe[Re];Et(Fe,K,V),j.add(Fe)}else Et(xe,K,V),j.add(xe)}),f=v.pop(),j},this.compileAsync=function(E,B,K=null){let j=this.compile(E,B,K);return new Promise(V=>{function xe(){if(j.forEach(function(Re){ae.get(Re).currentProgram.isReady()&&j.delete(Re)}),j.size===0){V(E);return}setTimeout(xe,10)}F.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let pt=null;function Ai(E){pt&&pt(E)}function _i(){Bs.stop()}function Pu(){Bs.start()}let Bs=new ep;Bs.setAnimationLoop(Ai),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(E){pt=E,ve.setAnimationLoop(E),E===null?Bs.stop():Bs.start()},ve.addEventListener("sessionstart",_i),ve.addEventListener("sessionend",Pu),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(B),B=ve.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,B,C),f=Me.get(E,v.length),f.init(B),v.push(f),Y.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),le.setFromProjectionMatrix(Y,ri,B.reversedDepth),q=this.localClippingEnabled,be=_e.init(this.clippingPlanes,q),p=Q.get(E,_.length),p.init(),_.push(p),ve.enabled===!0&&ve.isPresenting===!0){let xe=y.xr.getDepthSensingMesh();xe!==null&&Pc(xe,B,-1/0,y.sortObjects)}Pc(E,B,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(se,ue),Ve=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Ve&&Be.addToRenderList(p,E),this.info.render.frame++,be===!0&&_e.beginShadows();let K=f.state.shadowsArray;Oe.render(K,E,B),be===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=p.opaque,V=p.transmissive;if(f.setupLights(),B.isArrayCamera){let xe=B.cameras;if(V.length>0)for(let Re=0,Fe=xe.length;Re<Fe;Re++){let Le=xe[Re];Du(j,V,E,Le)}Ve&&Be.render(E);for(let Re=0,Fe=xe.length;Re<Fe;Re++){let Le=xe[Re];Lu(p,E,Le,Le.viewport)}}else V.length>0&&Du(j,V,E,B),Ve&&Be.render(E),Lu(p,E,B);C!==null&&A===0&&(Pe.updateMultisampleRenderTarget(C),Pe.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,B),Ee.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(f=v[v.length-1],be===!0&&_e.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function Pc(E,B,K,j){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||le.intersectsSprite(E)){j&&Ne.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Y);let Re=G.update(E),Fe=E.material;Fe.visible&&p.push(E,Re,Fe,K,Ne.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||le.intersectsObject(E))){let Re=G.update(E),Fe=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ne.copy(E.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ne.copy(Re.boundingSphere.center)),Ne.applyMatrix4(E.matrixWorld).applyMatrix4(Y)),Array.isArray(Fe)){let Le=Re.groups;for(let qe=0,Je=Le.length;qe<Je;qe++){let He=Le[qe],ct=Fe[He.materialIndex];ct&&ct.visible&&p.push(E,Re,ct,K,Ne.z,He)}}else Fe.visible&&p.push(E,Re,Fe,K,Ne.z,null)}}let xe=E.children;for(let Re=0,Fe=xe.length;Re<Fe;Re++)Pc(xe[Re],B,K,j)}function Lu(E,B,K,j){let V=E.opaque,xe=E.transmissive,Re=E.transparent;f.setupLightsView(K),be===!0&&_e.setGlobalState(y.clippingPlanes,K),j&&ee.viewport(P.copy(j)),V.length>0&&va(V,B,K),xe.length>0&&va(xe,B,K),Re.length>0&&va(Re,B,K),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Du(E,B,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new Wn(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?Ts:hi,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let xe=f.state.transmissionRenderTarget[j.id],Re=j.viewport||P;xe.setSize(Re.z*y.transmissionResolutionScale,Re.w*y.transmissionResolutionScale);let Fe=y.getRenderTarget(),Le=y.getActiveCubeFace(),qe=y.getActiveMipmapLevel();y.setRenderTarget(xe),y.getClearColor(N),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),Ve&&Be.render(K);let Je=y.toneMapping;y.toneMapping=qi;let He=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),be===!0&&_e.setGlobalState(y.clippingPlanes,j),va(E,K,j),Pe.updateMultisampleRenderTarget(xe),Pe.updateRenderTargetMipmap(xe),F.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let xt=0,Ut=B.length;xt<Ut;xt++){let At=B[xt],vt=At.object,Ge=At.geometry,It=At.material,ft=At.group;if(It.side===Ot&&vt.layers.test(j.layers)){let Tn=It.side;It.side=gn,It.needsUpdate=!0,Uu(vt,K,j,Ge,It,ft),It.side=Tn,It.needsUpdate=!0,ct=!0}}ct===!0&&(Pe.updateMultisampleRenderTarget(xe),Pe.updateRenderTargetMipmap(xe))}y.setRenderTarget(Fe,Le,qe),y.setClearColor(N,Z),He!==void 0&&(j.viewport=He),y.toneMapping=Je}function va(E,B,K){let j=B.isScene===!0?B.overrideMaterial:null;for(let V=0,xe=E.length;V<xe;V++){let Re=E[V],Fe=Re.object,Le=Re.geometry,qe=Re.group,Je=Re.material;Je.allowOverride===!0&&j!==null&&(Je=j),Fe.layers.test(K.layers)&&Uu(Fe,B,K,Le,Je,qe)}}function Uu(E,B,K,j,V,xe){E.onBeforeRender(y,B,K,j,V,xe),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(y,B,K,j,E,xe),V.transparent===!0&&V.side===Ot&&V.forceSinglePass===!1?(V.side=gn,V.needsUpdate=!0,y.renderBufferDirect(K,B,j,V,E,xe),V.side=ki,V.needsUpdate=!0,y.renderBufferDirect(K,B,j,V,E,xe),V.side=Ot):y.renderBufferDirect(K,B,j,V,E,xe),E.onAfterRender(y,B,K,j,V,xe)}function ba(E,B,K){B.isScene!==!0&&(B=Ce);let j=ae.get(E),V=f.state.lights,xe=f.state.shadowsArray,Re=V.state.version,Fe=ie.getParameters(E,V.state,xe,B,K),Le=ie.getProgramCacheKey(Fe),qe=j.programs;j.environment=E.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(E.isMeshStandardMaterial?dt:lt).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",oe),qe=new Map,j.programs=qe);let Je=qe.get(Le);if(Je!==void 0){if(j.currentProgram===Je&&j.lightsStateVersion===Re)return Fu(E,Fe),Je}else Fe.uniforms=ie.getUniforms(E),E.onBeforeCompile(Fe,y),Je=ie.acquireProgram(Fe,Le),qe.set(Le,Je),j.uniforms=Fe.uniforms;let He=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=_e.uniform),Fu(E,Fe),j.needsLights=x0(E),j.lightsStateVersion=Re,j.needsLights&&(He.ambientLightColor.value=V.state.ambient,He.lightProbe.value=V.state.probe,He.directionalLights.value=V.state.directional,He.directionalLightShadows.value=V.state.directionalShadow,He.spotLights.value=V.state.spot,He.spotLightShadows.value=V.state.spotShadow,He.rectAreaLights.value=V.state.rectArea,He.ltc_1.value=V.state.rectAreaLTC1,He.ltc_2.value=V.state.rectAreaLTC2,He.pointLights.value=V.state.point,He.pointLightShadows.value=V.state.pointShadow,He.hemisphereLights.value=V.state.hemi,He.directionalShadowMap.value=V.state.directionalShadowMap,He.directionalShadowMatrix.value=V.state.directionalShadowMatrix,He.spotShadowMap.value=V.state.spotShadowMap,He.spotLightMatrix.value=V.state.spotLightMatrix,He.spotLightMap.value=V.state.spotLightMap,He.pointShadowMap.value=V.state.pointShadowMap,He.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=Je,j.uniformsList=null,Je}function Nu(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=so.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Fu(E,B){let K=ae.get(E);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function m0(E,B,K,j,V){B.isScene!==!0&&(B=Ce),Pe.resetTextureUnits();let xe=B.fog,Re=j.isMeshStandardMaterial?B.environment:null,Fe=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:tr,Le=(j.isMeshStandardMaterial?dt:lt).get(j.envMap||Re),qe=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Je=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),He=!!K.morphAttributes.position,ct=!!K.morphAttributes.normal,xt=!!K.morphAttributes.color,Ut=qi;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ut=y.toneMapping);let At=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,vt=At!==void 0?At.length:0,Ge=ae.get(j),It=f.state.lights;if(be===!0&&(q===!0||E!==M)){let un=E===M&&j.id===b;_e.setState(j,E,un)}let ft=!1;j.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==It.state.version||Ge.outputColorSpace!==Fe||V.isBatchedMesh&&Ge.batching===!1||!V.isBatchedMesh&&Ge.batching===!0||V.isBatchedMesh&&Ge.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ge.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ge.instancing===!1||!V.isInstancedMesh&&Ge.instancing===!0||V.isSkinnedMesh&&Ge.skinning===!1||!V.isSkinnedMesh&&Ge.skinning===!0||V.isInstancedMesh&&Ge.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ge.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ge.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ge.instancingMorph===!1&&V.morphTexture!==null||Ge.envMap!==Le||j.fog===!0&&Ge.fog!==xe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==_e.numPlanes||Ge.numIntersection!==_e.numIntersection)||Ge.vertexAlphas!==qe||Ge.vertexTangents!==Je||Ge.morphTargets!==He||Ge.morphNormals!==ct||Ge.morphColors!==xt||Ge.toneMapping!==Ut||Ge.morphTargetsCount!==vt)&&(ft=!0):(ft=!0,Ge.__version=j.version);let Tn=Ge.currentProgram;ft===!0&&(Tn=ba(j,B,V));let Ar=!1,En=!1,_o=!1,Pt=Tn.getUniforms(),Vn=Ge.uniforms;if(ee.useProgram(Tn.program)&&(Ar=!0,En=!0,_o=!0),j.id!==b&&(b=j.id,En=!0),Ar||M!==E){ee.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pt.setValue(R,"projectionMatrix",E.projectionMatrix),Pt.setValue(R,"viewMatrix",E.matrixWorldInverse);let _n=Pt.map.cameraPosition;_n!==void 0&&_n.setValue(R,pe.setFromMatrixPosition(E.matrixWorld)),J.logarithmicDepthBuffer&&Pt.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Pt.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,En=!0,_o=!0)}if(V.isSkinnedMesh){Pt.setOptional(R,V,"bindMatrix"),Pt.setOptional(R,V,"bindMatrixInverse");let un=V.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Pt.setValue(R,"boneTexture",un.boneTexture,Pe))}V.isBatchedMesh&&(Pt.setOptional(R,V,"batchingTexture"),Pt.setValue(R,"batchingTexture",V._matricesTexture,Pe),Pt.setOptional(R,V,"batchingIdTexture"),Pt.setValue(R,"batchingIdTexture",V._indirectTexture,Pe),Pt.setOptional(R,V,"batchingColorTexture"),V._colorsTexture!==null&&Pt.setValue(R,"batchingColorTexture",V._colorsTexture,Pe));let Hn=K.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&ye.update(V,K,Tn),(En||Ge.receiveShadow!==V.receiveShadow)&&(Ge.receiveShadow=V.receiveShadow,Pt.setValue(R,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Vn.envMap.value=Le,Vn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&B.environment!==null&&(Vn.envMapIntensity.value=B.environmentIntensity),En&&(Pt.setValue(R,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&g0(Vn,_o),xe&&j.fog===!0&&ce.refreshFogUniforms(Vn,xe),ce.refreshMaterialUniforms(Vn,j,X,te,f.state.transmissionRenderTarget[E.id]),so.upload(R,Nu(Ge),Vn,Pe)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(so.upload(R,Nu(Ge),Vn,Pe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Pt.setValue(R,"center",V.center),Pt.setValue(R,"modelViewMatrix",V.modelViewMatrix),Pt.setValue(R,"normalMatrix",V.normalMatrix),Pt.setValue(R,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let un=j.uniformsGroups;for(let _n=0,Lc=un.length;_n<Lc;_n++){let zs=un[_n];it.update(zs,Tn),it.bind(zs,Tn)}}return Tn}function g0(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function x0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,B,K){let j=ae.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ae.get(E.texture).__webglTexture=B,ae.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let K=ae.get(E);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0};let _0=R.createFramebuffer();this.setRenderTarget=function(E,B=0,K=0){C=E,S=B,A=K;let j=!0,V=null,xe=!1,Re=!1;if(E){let Le=ae.get(E);if(Le.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(R.FRAMEBUFFER,null),j=!1;else if(Le.__webglFramebuffer===void 0)Pe.setupRenderTarget(E);else if(Le.__hasExternalTextures)Pe.rebindTextures(E,ae.get(E.texture).__webglTexture,ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let He=E.depthTexture;if(Le.__boundDepthTexture!==He){if(He!==null&&ae.has(He)&&(E.width!==He.image.width||E.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(E)}}let qe=E.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Re=!0);let Je=ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Je[B])?V=Je[B][K]:V=Je[B],xe=!0):E.samples>0&&Pe.useMultisampledRTT(E)===!1?V=ae.get(E).__webglMultisampledFramebuffer:Array.isArray(Je)?V=Je[K]:V=Je,P.copy(E.viewport),L.copy(E.scissor),O=E.scissorTest}else P.copy(D).multiplyScalar(X).floor(),L.copy(k).multiplyScalar(X).floor(),O=ne;if(K!==0&&(V=_0),ee.bindFramebuffer(R.FRAMEBUFFER,V)&&j&&ee.drawBuffers(E,V),ee.viewport(P),ee.scissor(L),ee.setScissorTest(O),xe){let Le=ae.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,Le.__webglTexture,K)}else if(Re){let Le=B;for(let qe=0;qe<E.textures.length;qe++){let Je=ae.get(E.textures[qe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+qe,Je.__webglTexture,K,Le)}}else if(E!==null&&K!==0){let Le=ae.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Le.__webglTexture,K)}b=-1},this.readRenderTargetPixels=function(E,B,K,j,V,xe,Re,Fe=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(Le=Le[Re]),Le){ee.bindFramebuffer(R.FRAMEBUFFER,Le);try{let qe=E.textures[Fe],Je=qe.format,He=qe.type;if(!J.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-j&&K>=0&&K<=E.height-V&&(E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Fe),R.readPixels(B,K,j,V,ze.convert(Je),ze.convert(He),xe))}finally{let qe=C!==null?ae.get(C).__webglFramebuffer:null;ee.bindFramebuffer(R.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(E,B,K,j,V,xe,Re,Fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(Le=Le[Re]),Le)if(B>=0&&B<=E.width-j&&K>=0&&K<=E.height-V){ee.bindFramebuffer(R.FRAMEBUFFER,Le);let qe=E.textures[Fe],Je=qe.format,He=qe.type;if(!J.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ct),R.bufferData(R.PIXEL_PACK_BUFFER,xe.byteLength,R.STREAM_READ),E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Fe),R.readPixels(B,K,j,V,ze.convert(Je),ze.convert(He),0);let xt=C!==null?ae.get(C).__webglFramebuffer:null;ee.bindFramebuffer(R.FRAMEBUFFER,xt);let Ut=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Cd(R,Ut,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ct),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,xe),R.deleteBuffer(ct),R.deleteSync(Ut),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,K=0){let j=Math.pow(2,-K),V=Math.floor(E.image.width*j),xe=Math.floor(E.image.height*j),Re=B!==null?B.x:0,Fe=B!==null?B.y:0;Pe.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,K,0,0,Re,Fe,V,xe),ee.unbindTexture()};let y0=R.createFramebuffer(),v0=R.createFramebuffer();this.copyTextureToTexture=function(E,B,K=null,j=null,V=0,xe=null){xe===null&&(V!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=V,V=0):xe=0);let Re,Fe,Le,qe,Je,He,ct,xt,Ut,At=E.isCompressedTexture?E.mipmaps[xe]:E.image;if(K!==null)Re=K.max.x-K.min.x,Fe=K.max.y-K.min.y,Le=K.isBox3?K.max.z-K.min.z:1,qe=K.min.x,Je=K.min.y,He=K.isBox3?K.min.z:0;else{let Hn=Math.pow(2,-V);Re=Math.floor(At.width*Hn),Fe=Math.floor(At.height*Hn),E.isDataArrayTexture?Le=At.depth:E.isData3DTexture?Le=Math.floor(At.depth*Hn):Le=1,qe=0,Je=0,He=0}j!==null?(ct=j.x,xt=j.y,Ut=j.z):(ct=0,xt=0,Ut=0);let vt=ze.convert(B.format),Ge=ze.convert(B.type),It;B.isData3DTexture?(Pe.setTexture3D(B,0),It=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Pe.setTexture2DArray(B,0),It=R.TEXTURE_2D_ARRAY):(Pe.setTexture2D(B,0),It=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);let ft=R.getParameter(R.UNPACK_ROW_LENGTH),Tn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ar=R.getParameter(R.UNPACK_SKIP_PIXELS),En=R.getParameter(R.UNPACK_SKIP_ROWS),_o=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,At.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,At.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,qe),R.pixelStorei(R.UNPACK_SKIP_ROWS,Je),R.pixelStorei(R.UNPACK_SKIP_IMAGES,He);let Pt=E.isDataArrayTexture||E.isData3DTexture,Vn=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Hn=ae.get(E),un=ae.get(B),_n=ae.get(Hn.__renderTarget),Lc=ae.get(un.__renderTarget);ee.bindFramebuffer(R.READ_FRAMEBUFFER,_n.__webglFramebuffer),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,Lc.__webglFramebuffer);for(let zs=0;zs<Le;zs++)Pt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ae.get(E).__webglTexture,V,He+zs),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ae.get(B).__webglTexture,xe,Ut+zs)),R.blitFramebuffer(qe,Je,Re,Fe,ct,xt,Re,Fe,R.DEPTH_BUFFER_BIT,R.NEAREST);ee.bindFramebuffer(R.READ_FRAMEBUFFER,null),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||ae.has(E)){let Hn=ae.get(E),un=ae.get(B);ee.bindFramebuffer(R.READ_FRAMEBUFFER,y0),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,v0);for(let _n=0;_n<Le;_n++)Pt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Hn.__webglTexture,V,He+_n):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Hn.__webglTexture,V),Vn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,un.__webglTexture,xe,Ut+_n):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,un.__webglTexture,xe),V!==0?R.blitFramebuffer(qe,Je,Re,Fe,ct,xt,Re,Fe,R.COLOR_BUFFER_BIT,R.NEAREST):Vn?R.copyTexSubImage3D(It,xe,ct,xt,Ut+_n,qe,Je,Re,Fe):R.copyTexSubImage2D(It,xe,ct,xt,qe,Je,Re,Fe);ee.bindFramebuffer(R.READ_FRAMEBUFFER,null),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Vn?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(It,xe,ct,xt,Ut,Re,Fe,Le,vt,Ge,At.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(It,xe,ct,xt,Ut,Re,Fe,Le,vt,At.data):R.texSubImage3D(It,xe,ct,xt,Ut,Re,Fe,Le,vt,Ge,At):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,xe,ct,xt,Re,Fe,vt,Ge,At.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,xe,ct,xt,At.width,At.height,vt,At.data):R.texSubImage2D(R.TEXTURE_2D,xe,ct,xt,Re,Fe,vt,Ge,At);R.pixelStorei(R.UNPACK_ROW_LENGTH,ft),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Tn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ar),R.pixelStorei(R.UNPACK_SKIP_ROWS,En),R.pixelStorei(R.UNPACK_SKIP_IMAGES,_o),xe===0&&B.generateMipmaps&&R.generateMipmap(It),ee.unbindTexture()},this.initRenderTarget=function(E){ae.get(E).__webglFramebuffer===void 0&&Pe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Pe.setTextureCube(E,0):E.isData3DTexture?Pe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Pe.setTexture2DArray(E,0):Pe.setTexture2D(E,0),ee.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,ee.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Ue=Math.PI,tt=Ue*2,$=Math.sin,de=Math.cos,Ye=(...i)=>new z(...i),ot=(i,e,t)=>Math.max(e,Math.min(i,t));function en(i=92){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function fe(i,e=0,t=0,n=0,s=0){let r=new Ni;return r.position.set(e,t,n),r.rotation.y=s,i?.add(r),r}var rp=new li({vertexColors:!0,roughness:.91,side:Ot}),B_=new vs().toNonIndexed(),z_=new bs(1,0),V_=new bs(1,1);function Yn(i,e,t,n=0,s=0,r=0){let o=new Mt(e,t);return i.add(o),o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,o}function ru(i,e,t,n,s,r,o=1,a=1,c=1){let l=Yn(i,t,rp,n,s,r);return l.scale.set(o,a,c),l.userData.pigment=new We(e),l}var me=(i,e,t,n,s,r,o,a)=>ru(i,e,B_,t,n,s,r,o,a),he=(i,e,t,n,s,r,o=r,a=r,c=!1)=>ru(i,e,c?V_:z_,t,n,s,r,o,a);function St(i,e,t){let n=new Ht;return n.setAttribute("position",new at(t.flat(),3)),n.computeVertexNormals(),ru(i,e,n,0,0,0)}function Es(i,e,t,n=10,s=Ue/n){let r=[],o=t.map(([a,c,l=c,h=0,u=0,d=0])=>Array.from({length:n},(m,g)=>{let x=g*tt/n+s+d;return[h+c*$(x),a,u+l*de(x)]}));for(let a=1;a<o.length;a++){let c=o[a-1],l=o[a];for(let h=0;h<n;h++){let u=(h+1)%n;r.push(c[h],c[u],l[h],l[h],c[u],l[u]),a===1&&h&&u&&r.push(c[0],c[u],c[h]),a===o.length-1&&h&&u&&r.push(l[0],l[h],l[u])}}return St(i,e,r)}function Ae(i,e,t,n,s,r,o,a=r,c=12){let l=Es(i,e,[[-o/2,r],[o/2,a]],c);return l.position.set(t,n,s),l}function Ke(i,e,t,n,s,r=s,o=7){let a=Ye(...t),c=Ye(...n),l=a.clone().lerp(c,.5),h=Ae(i,e,l.x,l.y,l.z,s,a.distanceTo(c),r,o);return h.quaternion.setFromUnitVectors(Ye(0,1,0),c.sub(a).normalize()),h}function Sn(i,e,t,n,s=n,r=7){for(let o=1;o<t.length;o++)Ke(i,e,t[o-1],t[o],n+(s-n)*(o-1)/(t.length-1),n+(s-n)*o/(t.length-1),r)}function nt(i){let e=[],t=[],n=[],s=Ye(),r=new bt,o=new Qe;i.updateWorldMatrix(!0,!0);let a=i.matrixWorld.clone().invert();i.traverse(l=>{if(!l.isMesh)return;r.multiplyMatrices(a,l.matrixWorld),o.getNormalMatrix(r);let{position:h,normal:u,color:d}=l.geometry.attributes,m=l.userData.pigment;for(let g=0;g<h.count;g++)s.fromBufferAttribute(h,g).applyMatrix4(r),e.push(s.x,s.y,s.z),s.fromBufferAttribute(u,g).applyNormalMatrix(o),n.push(s.x,s.y,s.z),d?t.push(d.getX(g),d.getY(g),d.getZ(g)):t.push(m.r,m.g,m.b)});let c=new Ht;for(let[l,h]of Object.entries({position:e,normal:n,color:t}))c.setAttribute(l,new at(h,3));return i.clear(),e.length&&Yn(i,c,rp),i}var su;function ao(i,e,t,n,s,r=s){if(!su){let a=document.createElement("canvas");a.width=a.height=64;let c=a.getContext("2d"),l=c.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(40,18,24,.56)"),l.addColorStop(.55,"rgba(51,26,21,.22)"),l.addColorStop(1,"rgba(61,42,40,0)"),c.fillStyle=l,c.fillRect(0,0,64,64),su=new Ft({map:new ai(a),transparent:!0,depthWrite:!1})}let o=Yn(i,new mn(s,r),su,e,t,n);return o.castShadow=o.receiveShadow=!1,o.rotation.x=-Ue/2,o}function pc(i){i.traverse(e=>e.geometry?.dispose()),i.removeFromParent()}var Si="#68412b",As="#e4ac51",Zi="#ffe3b7",oa="#275f62",op="#ad4932";var Bt=en(422),Zn=i=>i[Math.floor(Bt()*i.length)];function gc(i){let e=new Map;return{leaf(t,n,s,r,o,a,c,l){e.has(l)||e.set(l,[]);let h=[t,n,s],u=[t+o*de(r),n+c,s+o*$(r)],d=[t+.45*o*de(r),n+c*.48+a*.48,s+.45*o*$(r)];for(let m of[-1,1]){let g=[d[0]-m*a*$(r),d[1]-a*.65,d[2]+m*a*de(r)];e.get(l).push(h,d,g,d,u,g)}},finish(){for(let[t,n]of e)St(i,t,n)}}}function mc(i,e,t,n,s=1){let r=gc(i);for(let o=0;o<15;o++){let a=o*2.4,c=(.16+Bt()*.46)*s,l=(.17+Bt()*.44)*s,h=e+l*$(a),u=n+l*de(a);Ke(i,"#585c20",[e,t-.1*s,n],[h,t+c,u],s*.021,s*.009,4);for(let d=0;d<9;d++){let m=.32+Bt()*.7;r.leaf(e+m*(h-e),t+m*c,n+m*(u-n),a+d*2.4,.24*s,.072*s,s*(Bt()-.34)*.29,Zn(["#788035","#99a349","#405a29"]))}for(let d=0;d<4;d++){let m=d*1.57+a,g=Zn(["#b62c54","#e34667","#ef6984","#c93979"]);for(let x=0;x<3;x++)r.leaf(h+$(m)*s*.1,t+c,u+de(m)*s*.1,x*2.094+m,.117*s,.062*s,.1*s,g)}}r.finish()}function ap(i,e,t,n){let s=fe(i,e,0,t);s.scale.setScalar(n);let r=gc(s),o="#715038";Es(s,o,[[0,.36,.31],[.3,.22,.21,.055],[1.07,.168,.19,.24,.09],[1.7,.19,.15,-.03,.04],[2.48,.1,.09,.12,.1]],8);for(let a=0;a<7;a++){let c=a*2.4,l=$(c),h=de(c),u=1+Bt()*.49;Sn(s,a%2?o:"#886043",[[.65*l,.024,.65*h],[.19*l,.24,.18*h],[.24+.129*l,1.1,.075+.14*h],[.11*l,1.57,.09*h]],.09,.046,5);let d=[u*l,2.3+Bt()*.71,u*h];Sn(s,o,[[0,1.58,.04],[l*.52,1.87,h*.54],[l*1.03,2.02+Bt()*.14,h*.96],d],.145,.055,6);for(let m=0;m<4;m++){let g=c+1.75*m,x=m?.48:0,p=d[0]+x*$(g),f=d[2]+x*de(g),_=d[1]+Bt()*.45;he(s,Zn(["#576636","#66743b","#788443"]),p,_,f,.64,.43,.58).rotation.set(g,.4*m,c*.17),he(s,Zn(["#8b984d","#98a454","#b0af65"]),p-.1,_+.275,f,.59,.347,.56).rotation.y=g;for(let y=0;y<35;y++){let T=y*2.4+g,S=Bt()*1.9-1,A=Math.sqrt(1-S*S),C=p+.46*A*de(T),b=_+.09+S*.46,M=f+.46*A*$(T);r.leaf(C,b,M,T,.21+Bt()*.22,.076,(S-.16)*.32,S>0?Zn(["#a2ad64","#b7bb71","#859452"]):Zn(["#68773c","#819047","#485d37"]))}}}for(let a=0;a<4;a++)he(s,"#91a053",.61*de(a*1.57),3.22+Bt()*.33,.61*$(a*1.57),.8,.56,.71);for(let a=0;a<3;a++){let c=.74+a*.095;Sn(s,[op,Zi,oa][a],[[c,2.04,0],[c,1.87,.12],[c+.065,1.64-.09*a,.126],[c+.01,1.55-.095*a,.13]],.031,.022,4)}r.finish()}function lp(i,e){Ae(i,Si,0,.5,0,.138,1,.092,7);let t=gc(i);for(let n=0;n<10;n++){let s=n/10,r=.5*(1-s*s)+.06,o=.84+(e-1)*s;he(i,s<.4?"#364f35":"#526936",0,o,0,r,e*.131,r).rotation.y=n;for(let a=0;a<18;a++){let c=a*2.4+n;t.leaf(r*.69*de(c),o,r*.69*$(c),c,r*.38,.116,e*.108,Zn(["#667d45","#536a37","#405a32"]))}}t.finish()}function cp(i,e,t,n,s){let r=Zn([oa,"#406866","#82412c","#4b6c75"]);for(let a=0;a<4;a++){let c=a%2?n:e,l=fe(i,0,0,0,a*Ue/2),h=fe(l,0,0,(a%2?e:n)/2),u=Math.max(1,Math.floor(c/2.8));for(let d=0;d<u;d++){let m=a?(d+.5)*c/u-c/2:e*.225;if(!a&&(d||s%4===0||e<4.7))continue;let g=fe(h,m,t>4.8?3.55:2.32,.015);me(g,"#392923",0,0,0,1.03,1.22,.07);for(let x of[-1,1]){me(g,Zi,x*.555,0,.024,.098,1.3,.159),me(g,Si,x*.22,0,.049,.051,1.21,.05);let p=fe(g,x*.59,0,.123,x*(-.19-Bt()*.49));for(let f=0;f<4;f++)me(p,r,x*(.063+f*.115),0,0,.108,1.15,.07);for(let f of[-1,1])me(p,Si,x*.244,.388*f,.04,.475,.065,.056)}me(g,"#c9a57c",0,.635,.08,1.32,.11,.27),me(g,Zi,0,-.63,.091,1.36,.131,.36),(s+d+a)%3===0&&(me(g,op,0,-.444,.195,.93,.278,.25),mc(g,0,-.315,.202,.52))}if(a%2===0){for(let d=-e/2+.2;d<e/2;d+=.58)me(h,Si,d,t-.195,.145,.128,.175,.41);me(h,Si,0,t-.088,.095,e+.23,.113,.258)}for(let d=0;d<c*1.9;d++){let m=(Bt()-.5)*(c-.5),g=.38+Bt()*.53;me(h,Zn(["#a75037","#bb6744","#be7551"]),m,g,.025,.09+Bt()*.27,.043+Bt()*.117,.005+d*42e-5)}}let o=fe(i,-Math.min(.195*e,e/2-1.36),0,n/2);for(let a of[-1,1]){for(let c of[.83,2.46]){me(o,"#493932",.602*a,c,.171,.544,.069,.03);for(let l of[.43,.79])he(o,As,l*a,c,.193,.034)}Ae(o,"#4e3120",a*.196,1.552,.162,.128,.028,.128,12).rotation.x=Ue/2;for(let c=0;c<9;c++){let l=h=>[a*.196+.082*$(h*tt/9),1.47+.101*de(h*tt/9),.241];Ke(o,As,l(c),l(c+1),.016,.016,4)}}if(me(o,r,0,3.08,.36,2.12,.113,.042),me(o,As,0,3.08,.397,.173,.173,.04).rotation.z=Ue/4,s%3===1){let a=fe(i,e*.41,0,n*.5+.27);Sn(a,Si,[[0,0,0],[-.17,1.6,0],[0,2.8,0],[-.48,t-.36,0],[-2.35,t-.42,0]],.056,.018,5);for(let c=0;c<7;c++)mc(a,-.41*c,t-.75-.42*$(c*.8),0,.61)}}function hp(i,e){for(let t=-5;t<=5;t++){let n=t*.311,s=t%2?e:"#ffe3b8",r=[],o=(c,l)=>[n+c*.1555,2.74-Math.abs(l)*.082-.084*$(Math.abs(l)*Ue/5),l*.2],a=(c,l,h,u)=>r.push(c,l,h,c,h,u);for(let c=-5;c<5;c++)a(o(-1,c),o(1,c),o(1,c+1),o(-1,c+1));for(let c=0;c<6;c++){let l=u=>[n+.1555*(u/3-1),2.123-.109*$(u*Ue/6),1.016],h=u=>[n+.1555*(u/3-1),2.33,1];a(h(c),h(c+1),l(c+1),l(c)),Ke(i,"#efb767",l(c),l(c+1),.009,.009,4)}St(i,s,r)}for(let t of[-1,1]){Ke(i,Si,[-1.76,2.29,t*.982],[1.76,2.29,t*.982],.04);for(let n of[-1,1]){Ke(i,Si,[1.426*t,2.24,.661*n],[1.68*t,2.29,.977*n],.037);for(let s=0;s<3;s++)Ae(i,"#d9aa68",1.43*t,2.15+.034*s,.658*n,.066,.026,.066,8)}}}function up(i,e,t,n=1){let s=fe(i,e,0,t);s.scale.setScalar(n);let r=(o,a,c)=>[a*$(o),c,a*de(o)];for(let o=0;o<14;o++){let a=o*tt/14,c=a+.438,l=(h,u,d,m)=>[r(a,h,u),r(c,h,u),r(c,d,m),r(c,d,m),r(a,d,m),r(a,h,u)];St(s,Zn(["#97572c","#b37239","#c8884e"]),[...l(.365,0,.43,.52),...l(.43,.52,.365,1.04)])}Ae(s,Si,0,.52,0,.354,1.024,.354,14);for(let o of[.093,.31,.77,.967])Ae(s,"#484345",0,o,0,.384+.124*Math.min(o,1.04-o),.065,void 0,14);for(let o=-2;o<=2;o++)me(s,"#b57b44",0,1.04,o*.124,Math.sqrt(.47-(o*.25)**2),.021,.116)}function aa(i,e,t,n,s){for(let r=0;r<3;r++){let o=Array.from({length:19},(a,c)=>[e+$(c*tt/18)*s,t+r*.036,n+de(c*tt/18)*s]);Sn(i,"#d3a161",o,.024,.023,5)}}function ou(i,e,t,n=3.31){let s=fe(i,e,0,t);for(let[r,o,a,c]of[[.12,.419,.24,"#d6ad7c"],[.29,.363,.104,Zi],[.393,.315,.12,oa],[n-.31,.299,.144,oa],[n-.18,.371,.096,Zi],[n-.067,.424,.127,"#d2a46c"]])me(s,c,0,r,0,o*2,a,o*2);Ae(s,"#d7bc93",0,n/2,0,.273,n-.544,.231,14);for(let r=0;r<12;r++){let o=r*tt/12;Ke(s,Zi,[.264*$(o),.45,.264*de(o)],[.233*$(o),n-.39,.233*de(o)],.037,.031,5)}for(let r of[.49,n-.456])Ae(s,As,0,r,0,.313,.043)}function fp(i,e){let t=fe(i,0,0,0,-e*.36);Ae(t,"#ad8d65",0,.15,0,.265,.3,.205,8),Ae(t,Si,0,1.745,0,.052,3.46,.044,8),he(t,As,0,3.527,0,.093,.158,.093),Ke(t,As,[-.077*e,3.29,0],[1.08*e,3.29,0],.039);for(let s=0;s<8;s++){let r=(h,u)=>[e*(.119+.111*h),3.308-u,.044*de(h*Ue/2)],o=r(s,0),a=r(s+1,0),c=r(s,1.61-Math.abs(4-s)*.082),l=r(s+1,1.61-Math.abs(3-s)*.082);St(t,s%2?"#235985":"#21547f",[o,a,c,c,a,l]);for(let[h,u]of[[o,a],[c,l]])Ke(t,As,h,u,.019,.019,4)}let n=fe(t,e*.56,2.56,0);for(let s of[-1,1]){me(n,"#ffdb80",0,0,s*.055,.166,.166,.021).rotation.z=Ue/4;for(let r of[-1,1])for(let o=0;o<3;o++)he(n,"#ffe19e",r*(.161+.035*o),.02+o*.073,s*.061,.132,.035,.016).rotation.z=r*.36}}function dp(i,e,t){let n=gc(i);for(let s=0;s<110;s++){let r=Bt()*tt,o=Math.sqrt(Bt()),a=e*o*$(r),c=t*o*de(r);if(s%3===0)he(i,Zn(["#b29b77","#ccb994","#bda983"]),a,.032,c,.096,.082,.15);else for(let l=0;l<8;l++)n.leaf(a,0,c,l*2.4,.087+Bt()*.18,.046,.128+Bt()*.25,Zn(["#9da043","#997f2c","#c6b448","#758031"]))}n.finish()}function pp(i){for(let e of[-3.33,-1.995,-.663,.663,1.995,3.33])ou(i,e,0,4.07);me(i,oa,0,4.19,0,7.97,.239,.88);for(let e=-11;e<=11;e++)me(i,Zi,.34*e,4.19,.464,.089,.248,.12);me(i,Zi,0,4.426,0,8.24,.23,.99);for(let e of[-1,1]){St(i,"#b6593c",[[-4,4.53,.39*e],[4,4.53,.39*e],[0,5.76,.39*e]]);for(let t of[-1,1])Ke(i,Zi,[0,5.78,e*.425],[4.14*t,4.487,e*.425],.138,.133,8)}for(let e=-2;e<=2;e++)he(i,As,e*.85,4.882,.404,.214,e===0?.286:.163,.065,!0)}var la=class i extends Mt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Jt;let n=this,s=t.color!==void 0?new We(t.color):new We(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new bn,u=new z,d=new z,m=new z,g=new bt,x=new z(0,0,-1),p=new _t,f=new z,_=new z,v=new _t,y=new bt,T=this.camera,S=new Wn(r,o,{samples:l,type:Ts}),A=new Nn({name:c.name!==void 0?c.name:"unspecified",uniforms:lc.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=S.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=y,this.material=A,this.onBeforeRender=function(C,b,M){if(d.setFromMatrixPosition(n.matrixWorld),m.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),f.subVectors(d,m),f.dot(u)>0===!0&&this.forceUpdate===!1)return;f.reflect(u).negate(),f.add(d),g.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(m),_.subVectors(d,x),_.reflect(u).negate(),_.add(d),T.position.copy(f),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(u),T.lookAt(_),T.far=M.far,T.updateMatrixWorld(),T.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(T.projectionMatrix),y.multiply(T.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(T.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let L=T.projectionMatrix;v.x=(Math.sign(p.x)+L.elements[8])/L.elements[0],v.y=(Math.sign(p.y)+L.elements[9])/L.elements[5],v.z=-1,v.w=(1+L.elements[10])/L.elements[14],p.multiplyScalar(2/p.dot(v)),L.elements[2]=p.x,L.elements[6]=p.y,L.elements[10]=p.z+1-a,L.elements[14]=p.w,n.visible=!1;let O=C.getRenderTarget(),N=C.xr.enabled,Z=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(S),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(b,T),C.xr.enabled=N,C.shadowMap.autoUpdate=Z,C.setRenderTarget(O);let H=M.viewport;H!==void 0&&C.state.viewport(H),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};la.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var dr=-.68;function _c(i,e,t){return dr+.056*$(1.45*i+.66*e-t*1.6)+.034*$(2.5*e-.75*i-t*1.95)+.016*de(4.1*i+2.9*e+t*2.3)}var H_={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},clock:{value:0},wake:{value:new _t}},vertexShader:`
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
  float coast=max(-p.x-5.5,abs(p.y+1.)-21.);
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
 }`};function G_(){let i=new mn(2,2,168,168),e=i.attributes.position,t=n=>24*n+52*n**7;for(let n=0;n<e.count;n++)e.setXY(n,t(e.getX(n)),t(e.getY(n)));return i}function gp(i){let e=new la(G_(),{textureWidth:640,textureHeight:384,shader:H_,clipBias:.001,multisample:0});return e.rotation.x=-Ue/2,e.position.set(-16,dr,0),e.raycast=()=>{},i.add(e),(t,n,s)=>{let{clock:r,wake:o}=e.material.uniforms;r.value=t;let a=n.rotation.y;o.value.set(n.position.x,n.position.z,$(a)*s,de(a)*s)}}var wi="#744128",co="#c88243",ca="#874420",lo="#e8ae5b",mp="#22435a",ha="#aa3524",xc="#ffedbd";function ho(i,e,t,n,s=1,r=!1){let o=fe(i,e,dr,t,n),a=fe(o);o.scale.setScalar(s);let c=[[-2.19,.018,.81],[-1.86,.374,.55],[-1.36,.628,.446],[-.65,.739,.407],[.27,.749,.401],[1.09,.69,.424],[1.68,.47,.487],[2.19,.095,.691],[2.35,.025,.93]];for(let l=1;l<c.length;l++){let[h,u,d]=c[l-1],[m,g,x]=c[l];for(let p of[-1,1]){let f=[0,-.393,h*.84],_=[0,-.393,m*.84];for(let[T,S,A]of[[.68,.41,wi],[.87,.63,ca],[.94,.73,co],[.97,.8,mp],[1,.93,ha],[1,1,lo]]){let C=[u*T*p,-.393+(d+.393)*S,h*(.84+.16*S)],b=[g*T*p,-.393+(x+.393)*S,m*(.84+.16*S)];St(a,A,[f,_,C,C,_,b]),f=C,_=b}Ke(a,co,f,_,.048);let v=[u*.94*p,.22,h*.954],y=[g*.94*p,.22,m*.954];St(a,wi,[f,_,y,y,v,f]),St(a,"#be804c",[v,y,[0,.22,m*.954],[0,.22,h*.954],v,[0,.22,m*.954]]),Ke(a,wi,[0,.223,h*.954],v,.009)}}for(let l of[-1,1])me(a,co,0,.344,l*1.19,1.24,.086,.32),he(a,xc,l*.325,.285,1.855,.056,.089,.133,!0),he(a,mp,l*.357,.287,1.864,.047,.068,.071);Sn(a,ca,[[0,.57,-2.085],[0,1.176,-2.235],[0,1.304,-2.08],[0,1.235,-1.93]],.113,.041),aa(a,0,.25,-.805,.213);for(let l of[-1,1]){for(let h of[-1.19,1.19])Ae(a,lo,l*.49,.391,h,.032,.017,.032,7),Ke(a,wi,[l*.508,.241,h],[l*.554,.324,h],.036);for(let[h,u,d]of c.slice(2,-2))he(a,lo,l*(u+.01),d-.078,h*.98,.023)}if(r){for(let l=0;l<4;l++)Ae(a,co,0,.48+.041*l,0,.11,.031);for(let l=0;l<=9;l++){let h=u=>[(l/9-.5)*(2.9-u*.062),3.4-u*.269,.408*$(u*Ue/8)+.05*u+.011];Ke(a,wi,h(0),[h(0)[0],3.486,0],.019);for(let u=0;u<8;u++)Ke(a,"#d59c61",h(u),h(u+1),.009,.009,4)}Ae(a,ca,0,2,0,.083,3.8,.047),Ae(a,lo,0,3.85,0,.104,.114),Ke(a,ca,[-1.75,3.42,0],[1.75,3.42,0],.045);for(let l=0;l<9;l++)for(let h=0;h<8;h++){let u=(d,m)=>[(d/9-.5)*(2.9-m*.062),3.4-m*.269,.408*$(m*Ue/8)+.05*m];St(a,[ha,xc,xc][l%3],[u(l,h),u(l+1,h),u(l,h+1),u(l,h+1),u(l+1,h),u(l+1,h+1)])}for(let l of[-1,1])Ke(a,wi,[0,3.74,0],[0,.651,l*2.11],.014),Ke(a,wi,[1.45*l,3.42,0],[.64*l,.41,-.98],.014),Ke(a,wi,[1.203*l,1.248,.4],[.56*l,.41,1.24],.014);St(a,ha,[[0,3.71,0],[0,3.48,0],[0,3.61,-.89]])}else for(let l of[-1,1])Ke(a,wi,[.48*l,.39,-1.55],[.49*l,.394,.87],.024),me(a,lo,.49*l,.395,1.09,.122,.045,.58);return nt(a),o}function xp(i,e){let{x:t,z:n}=i.position,s=i.rotation.y,r=(o,a)=>_c(t+o*de(s)+a*$(s),n-o*$(s)+a*de(s),e);i.position.y=(r(0,0)*2+r(0,-1)+r(0,1))/4,i.rotation.order="YXZ",i.rotation.z=(r(.5,0)-r(-.5,0))*.59,i.rotation.x=(r(0,-1)-r(0,1))*.43}function _p(i){let e=fe(i,0,.22,1.06),t=fe(e);Ae(t,wi,0,1.42,0,.052,2.84,.031),Ae(t,lo,0,2.84,0,.065,.094);for(let r=0;r<3;r++)Ae(t,co,0,.2+r*.054,0,.066,.035);nt(t);let n=fe(e,0,0,.029);Ke(n,ca,[-1.13,1.49,0],[.872,3.266,0],.032);for(let r=0;r<10;r++){let o=(a,c)=>{let l=a/10;return[-1.023+l*1.831,1.591+1.596*l*c,.232*$(c*Ue)*$(Ue*l*.76)]};for(let a=0;a<6;a++){let c=a/6,l=(a+1)/6;St(n,r%3?xc:ha,[o(r,c),o(r+1,c),o(r+1,l),o(r+1,l),o(r,l),o(r,c)])}}Ke(n,co,[-1.03,1.588,0],[.818,1.588,0],.023),St(n,ha,[[.827,3.241,0],[.782,3.04,0],[1.362,3.122,.16]]),nt(n);let s=0;return(r,o,a)=>{s=ot(s+(a?o:-o)*1.8,0,1),e.visible=s>0,e.scale.y=Math.max(.001,s*s*(3-2*s)),n.rotation.y=.423+.081*$(r*2)}}function yp(i,e,t,n){let s=new $o,r=new bn(Ye(0,1,0),0),o=[...i.targets.values()].map(l=>l.root);o.push(e);function a(l,h){s.setFromCamera({x:l/innerWidth*2-1,y:1-h/innerHeight*2},t);let u=s.intersectObjects(o,!0);for(let d of u){let m=d.object;if(!m.visible||m.material.transparent&&!m.userData.targetId)continue;for(;m&&m!==e&&!m.userData.targetId;)m=m.parent;if(!m)continue;if(m===e)return{id:"self"};let g=i.targets.get(m.userData.targetId);if(g.root.visible&&!n.hidden(g,l,h))return g}}function c(l,h,u){s.setFromCamera({x:l/innerWidth*2-1,y:1-h/innerHeight*2},t),r.constant=u?-dr:0;let d=s.ray.intersectPlane(r,Ye());return d?[d.x,d.z]:null}return(l,h,u,d)=>{let m=c(l,h,d);if(!m)return[];if(d)return[{verb:"sail",label:"Sail here",point:m},{verb:"board",label:"Return to dock"}];let g=a(l,h);if(!g||g.kind==="mosaic"){let v=u?23:10;for(let y of i.talk){let T=Ye(y.point[0],y.height*.53,y.point[1]).project(t),S=(T.x+1)*innerWidth/2,A=(1-T.y)*innerHeight/2,C=Math.hypot(S-l,A-h);C<v&&T.z<1&&a(S,A)===y&&(v=C,g=y)}}let x={verb:"walk",label:"Walk here",point:m};if(!g)return m[0]<-5.6&&!Eo(...m)?[{verb:"board",label:"Board",name:"Nikos\u2019s skiff"}]:[x];if(g.id==="self")return[{verb:"edit",label:"Edit character"},x];let p=(v,y)=>({verb:v,label:y,id:g.id,name:g.name}),f=g.verbs.map(v=>p(v,{talk:"Talk to",pet:"Pet",trade:"Trade at"}[v]??g.verb));g.kind&&g.kind!=="mosaic"&&(x.point=g.point.slice()),g.height&&(x.point=g.point.slice());let _=p("examine","Examine");return!f.length&&g.kind!=="mosaic"?f.push(_,x):f.push(x,_),f}}function W_(i,e,t,n,s){let r=Math.cos(t),o=Math.sin(t);return[n[0]+(i*r+e*o)/s,n[1]+(e*r-i*o)/s]}function au(i){return{line:(n,s,r)=>{i.beginPath();for(let o of n)i.lineTo(...o);i.strokeStyle=s,i.lineWidth=r,i.stroke()},circle:(n,s,r,o,a,c=1)=>{i.beginPath(),i.arc(n,s,r,0,2*Math.PI),i.fillStyle=o,i.fill(),a&&(i.lineWidth=c,i.strokeStyle=a,i.stroke())}}}function vp(i,e){let t=i.getContext("2d"),n=i.width/2,{circle:s,line:r}=au(t),o,a,c,l=X_(e),h=document.createElement("canvas");h.width=h.height=i.width;let u=h.getContext("2d");u.translate(n,n),au(u).circle(0,0,n,"#15292b");for(let g=0;g<72;g++)u.rotate(Math.PI/36),u.fillStyle=g%3?"#aa8653":"#ffe0a0",u.fillRect(-1.5,190,3,g%3?6:11);function d(g,x,p,f,_,v){if(o=[g.x,g.z],a=x,c=_?6:11,t.save(),t.translate(n,n),t.rotate(x),t.drawImage(h,-n,-n),t.save(),s(0,0,182,"#569e9a","#eac17d",4),t.clip(),t.scale(c,c),t.translate(-g.x,-g.z),t.drawImage(l,-16,-32,64,64),t.save(),t.translate(e.boat.position.x,e.boat.position.z),t.rotate(-e.boat.rotation.y),t.beginPath(),t.ellipse(0,0,.72,1.94,0,0,Math.PI*2),t.fillStyle="#8a5031",t.fill(),t.strokeStyle="#ffe7a2",t.lineWidth=.16,t.stroke(),t.restore(),!_)for(let[y,T]of Object.entries(zt)){t.save(),t.translate(...T.point),t.rotate(-x-.42);let S=y===vo(v)?"#ffe180":"#f2ffef";t.fillStyle=S,t.strokeStyle="#16474a",t.lineWidth=.14,t.beginPath(),t.moveTo(-.56,-.32),t.lineTo(-.56,.32),t.lineTo(-.25,.1),t.quadraticCurveTo(.15,.48,.61,0),t.quadraticCurveTo(.15,-.48,-.25,-.1),t.closePath(),t.stroke(),t.fill(),t.restore()}for(let y of e.talk)s(...y.point,4.6/c,"#ffdc52","#492d1f",2.8/c);f.length&&(t.setLineDash([5/c,6/c]),r([o,...f],"#a03223",3.6/c),t.setLineDash([]),s(...f.at(-1),7/c,"#ba3924","#fff6cd",3/c)),t.restore(),t.save(),t.translate(0,-169),t.rotate(-x),s(0,0,21,"#8e3927","#efd294",2.5),t.fillStyle="#fff3c0",t.font="26px Cinzel",t.textAlign="center",t.fillText("N",0,9),t.restore(),t.rotate(-p),t.beginPath(),t.moveTo(0,18),t.lineTo(-12,-11),t.lineTo(0,-6),t.lineTo(12,-11),t.closePath(),t.lineWidth=4,t.strokeStyle="#162629",t.stroke(),t.fillStyle="#fffbe0",t.fill(),t.restore()}function m(g){let x=i.getBoundingClientRect(),p=(g.clientX-x.left)/x.width*i.width-n,f=(g.clientY-x.top)/x.height*i.height-n;return Math.hypot(p,f)>182?null:W_(p,f,a,o,c)}return{draw:d,pick:m}}function X_(i){let e=document.createElement("canvas");e.width=e.height=1280;let t=e.getContext("2d"),{circle:n,line:s}=au(t);t.scale(20,20),t.translate(16,32);let{west:r,east:o,north:a,south:c}=Rn,l=o-r,h=c-a;t.lineJoin="round";for(let u=-2;u<3;u++){t.strokeStyle=u%2?"#ffe6bc66":"#1f697866",t.lineWidth=.088;let d=u*.31-.98;t.strokeRect(r+d,a+d,l-2*d,h-2*d)}t.fillStyle="#edd1a1",t.fillRect(r,a,l,h),t.strokeStyle="#734f3a",t.lineWidth=.15,t.strokeRect(r,a,l,h);for(let u=0;u<13;u++)t.fillStyle=u%2?"#bc8755":"#ce9962",t.fillRect(-10+u*.35,-4.72,.35,2.24);t.strokeRect(-10,-4.72,4.55,2.24);for(let u of wa)s(u,"#fff0c4",2.09);for(let u of i.targets.values()){let[d,m]=u.point;if(t.save(),t.translate(d,m),u.kind==="house"||u.kind==="fruit"||u.kind==="fish"){let g=u.w-.17,x=u.d-.17;if(t.fillStyle="#ad5436",t.fillRect(-g,-x,g*2,x*2),t.strokeStyle="#753f2e",t.lineWidth=.13,t.strokeRect(-g,-x,g*2,x*2),t.fillStyle="#da8450",t.fillRect(-g+.08,-x+.08,g*2-.16,x-.08),u.kind==="house")s([[-g,-x],[0,0],[g,-x]],"#e8a062",.09);else for(let p=-g+.19;p<g;p+=.5)t.fillStyle="#ffe7b5",t.fillRect(p,-x,.22,x*2)}if(u.kind==="temple"){t.fillStyle="#cda876",t.fillRect(-4,-.68,8,1.36);for(let g=0;g<6;g++)n(g*1.33-3.33,0,.38,"#fff2c5","#9c7d5a",.1)}if(u.kind==="cypress"&&n(0,0,.62,"#596d3a"),u.kind==="banner"&&n(0,0,.25,"#235985","#f5d295",.083),u.id==="arch"){s([[-1.81,0],[1.81,0]],"#cc9560",.54);for(let g of[-1,1])n(g*1.8,0,.46,"#f8e5bd","#8d6032",.13)}u.id==="counter"&&(t.fillStyle="#397367",t.fillRect(-1.58,-.96,3.16,1.48)),u.kind==="tree"&&n(0,0,.93,"#889451","#626637",.13),u.kind==="fountain"&&(n(0,0,1.49,"#52a5a4","#976941",.16),n(0,0,1.22,"#61b6b5","#f6e0ae",.16),n(0,0,.45,"#ffeab0")),u.kind==="mosaic"&&n(0,0,1.44,"#ecd09d","#b8794e",.15),u.kind==="crate"&&(t.fillStyle="#ab784f",t.fillRect(-.42,-.42,.84,.84)),t.restore()}return e}function q_(i,e){let t=[],n=.08;for(let s of i.toLowerCase().match(/[a-z’]+|[.,!?…—]/g)??[]){if(!/[a-z]/.test(s)){n+=s===","?.14:.24;continue}let r=s.match(/[aeiouy]+/g)??["a"];for(let o of r){let a=e==="shout"?.29:.143+Math.min(2,s.length/5)*.056;t.push({at:n,length:a,round:/[ou]/.test(o),size:/[aou]/.test(o)?1:.67}),n+=a}n+=/^[bmp]/.test(s)?.075:.023}return s=>{let r=t.find(a=>a.at<=s&&s<a.at+a.length);if(!r)return[0,0];let o=$(Math.PI*(s-r.at)/r.length);return[o*r.size*(e==="quiet"?.44:e==="shout"?1.36:1),r.round?o:0]}}var ui=i=>ot(i,0,1);function Y_(i){let e=i.getObjectByName("Portrait"),t=e.children[0],n=t.geometry=t.geometry.clone(),s=n.attributes.position,r=i.userData.unit,o=e.userData.lips,a=[],c=[],l=new Ht,h=new at(new Float32Array(o.length*6),3);l.setAttribute("position",h);for(let d=0;d<o.length-1;d++){let m=d*2;a.push(m,m+1,m+2,m+2,m+1,m+3)}l.setIndex(a);let u=new Mt(l,new Ft({color:"#471e1c",side:Ot}));u.frustumCulled=!1,i.add(u);for(let d=0;d<s.count;d++){let m=s.getX(d),g=s.getY(d),x=s.getZ(d),p=g/r,f=Math.abs(m)/r,_=x/r,v=ui((-p-86)/25)*ui((_+12)/98),y=ui((61-f)/31)*ui((_-138)/11)*ui((36-Math.abs(p+98))/15),T=ui((_-119)/9)*ui((p-17)/11)*ui((70-p)/15)*ui((f-15)/12);(v||y||T)&&c.push({i:d,x:m,y:g,z:x,jaw:v,lip:y,brow:T})}return{dispose(){n.dispose(),l.dispose(),u.material.dispose()},set(d,m,g,x){for(let p of c){let f=d*(p.jaw*14+p.lip*4);s.setXYZ(p.i,p.x*(1-p.lip*m*.24),p.y+r*(p.brow*(x*(p.x<0?1:.52)+6*ui((78-Math.abs(p.x)/r)/46))+g*p.lip*(Math.abs(p.x)/r)*.22-f),p.z+r*(p.lip*m*5-p.jaw*d*1.5))}s.needsUpdate=!0,o.forEach(([p,f,_],v)=>{let y=$(Math.PI*v/(o.length-1)),T=p*(1-m*.26*y),S=f+r*(2+g*Math.abs(p)/r*.2);h.setXYZ(v*2,T,S,_+r*(4+m*6)),h.setXYZ(v*2+1,T,S-r*(d*22+3)*y,_+r*(5+m*6))}),h.needsUpdate=!0}}}function bp(i){let e=new Vi,t=new Wi(-1,1,1,-1,.01,10),n=new ci("#fff3d6",2.56);n.position.set(-3,4,5);let s=new ci("#ffcd7f",3);s.position.set(2,1,-3),e.add(n,s,new Gi("#fff8f2","#e2a080",1.72));let r=matchMedia("(prefers-reduced-motion: reduce)"),o,a,c,l,h,u,d,m,g,x,p;function f(){c?.dispose(),a?.removeFromParent(),l=c=a=u=null}function _(y,T,S){if(o||(o=new ro({canvas:i,antialias:!0,alpha:!0}),o.setSize(256,256,!1)),u!==y){f(),u=y,a=y.root.clone(),e.add(a),a.position.set(0,0,0),a.rotation.set(0,T.who==="you"?-.245:.245,0),l=a.getObjectByName("Head"),l&&(c=Y_(l),h=l.getObjectByName("Lids"),p=l.userData.unit);let A=l?l.getWorldPosition(Ye()):Ye(0,.28,0),C=l?303*l.userData.unit*l.getWorldScale(Ye()).y:.302;Object.assign(t,{left:-C,right:C,top:C,bottom:-C}),t.position.set(A.x,A.y+.068,3),t.lookAt(A.x,A.y-(l?.075*C:0),0),t.updateProjectionMatrix()}x=T.mood,d=q_(T.silent?"":T.text,x),m=S,g=-1/0,v(S)}function v(y){if(!a||y-g<1/40||r.matches&&g>=m)return;g=y;let T=r.matches?0:y-m,[S,A]=d(T);if(l){let C=Math.max(0,1-Math.abs(y%3.77-.92)/.105);h.scale.y=p*(1-(r.matches?0:.968*C));let b=$(ui(T*1.38)*Math.PI),M=x==="wary"||x==="smile";l.rotation.set(-.04+.025*$(T*3)+S*.047+(x==="down"?.23:x==="quiet"?.107:x==="shout"?-.16:0),.04*$(1.9*T)+(M?-.46*b:0),-.036+(x==="dry"?.13:0)),c.set(S,A,x==="smile"?1:x==="down"?-.45:0,(x==="dry"?-7:2)+b*(M?13:6))}else a.rotation.z=.055*$(T*2);o.render(e,t)}return{begin:_,update:v,release:f}}var Z_={new:["Nikos","Speak to Nikos about the cat"],errand:["Thaleia","Take the coin to Thaleia"],story:["Thaleia","Tell Thaleia about Myrto"],refund:["Nikos","Return the coin to Nikos"],bowl:["bowl","Put a sardine in the cat\u2019s bowl"],watch:["bowl","Feed the cat before the first shift"],jar:[null,"The cat\u2019s meals are paid for till summer."],regulars:[null,"Nikos buys his own dinner here now."],hired:[null,"There\u2019s a stool for the new gull keeper."]};function yc(i){let[e,t]=Z_[i.breakfast];return{id:e,label:t,verb:e==="bowl"?"feed":"talk"}}var Mp=(i,e)=>({who:i,text:e}),fi=i=>Mp("you",i),ua=(i,e)=>({who:i,text:e,silent:!0}),Gt=(i,e)=>({label:i,run:e,silent:!0});function Sp({account:i,sequence:e,choose:t,say:n,leave:s,save:r,world:o}){let a=i.life,c=Gt("Leave.",s),l=(d,m=!1)=>{let g=Rr(a,{type:"breakfast",choice:d,stall:m});o.sites.sync(a),r(),s(),n(g.error??g.text??yc(a).label,a.credit?"Breakfast for One \xB7 Complete":"Breakfast for One")};function h(d,m){let g=Gt("Ask about something else.",m),x=p=>Mp(d,p);if(d==="Nikos"&&a.breakfast==="new")return e([x("Here. Pay for the cat\u2019s breakfast tomorrow, would you? Don\u2019t say who sent it.")],[Gt("Why can\u2019t you do it?",()=>e([fi("Why can\u2019t you do it?"),x("I tried. Bought a mullet, left an extra coin on the scales. Got halfway down the pier and there it was, tucked up under the gills."),x("She\u2019ll take it from you. Tell Thaleia you\u2019re fond of the cat.")],[Gt("Take the coin.",()=>l("take")),c])),Gt("Take the coin to Thaleia.",()=>l("take")),g,c]),!0;if(d==="Myrto"&&a.breakfast==="errand")return e([x("You\u2019re going to the fish stall? Take this along. It\u2019s for the cat.")],[Gt("Somebody\u2019s paid for tomorrow.",()=>e([fi("Somebody\u2019s paid for tomorrow."),x("Friday, then."),fi("Is everybody doing this?"),x("Oh, I hope so."),x("When I came here, I slept under the baths. Thaleia\u2019s father paid me a fish a day to keep the gulls off his stall."),fi("Did it work?"),x("He gave me a stool. An hour in, I\u2019d be asleep."),ua(d,"She wipes the wet coin on her skirt."),x("He\u2019d wake me up to pay me.")],[Gt("I\u2019ll tell her about the stool. Keep your coin.",()=>l("hear"))])),g,c]),!0;if(d==="Thaleia"){let p=Gt("Trade at the stall.",()=>t({verb:"trade",id:"fish"}));if(["errand","story"].includes(a.breakfast)){let _=[Gt("Put it in the jar.",()=>e([x("I\u2019ll need a bigger jar. Here, would you put a sardine in his bowl while I finish this order?")],[Gt("I\u2019ll feed him.",()=>l("pool"))])),Gt("Would you like me to give it back?",()=>e([x("Please. Tell him the stall\u2019s doing all right."),fi("Is it?"),x("It will be if I can get them to buy their own bloody dinners.")],[Gt("Take the coin back.",()=>l("return"))])),Gt("Let me think.",s)];return a.breakfast==="story"&&_.unshift(Gt("Myrto told me about her first job.",()=>e([fi("Your father used to pay Myrto in fish. Could you do that for somebody?"),x("Pay them to do what?"),fi("Keep the gulls off tomorrow."),ua(d,"Thaleia turns the jar over. She counts the coins into little piles of three."),x("There\u2019s a lad who comes round at closing time for the heads. Says he\u2019s got six cats at home."),x("I\u2019ll ask him. Here, give ours his fish. I\u2019m going to see if we\u2019ve still got that stool.")],[Gt("I\u2019ll feed him.",()=>l("hire"))]))),e([x("Can I get you something?")],[Gt("Somebody\u2019s paid for the cat\u2019s breakfast.",()=>e([fi("Somebody\u2019s paid for the cat\u2019s breakfast."),x("Was it Nikos?"),fi("I\u2019d rather keep that to myself."),ua(d,"She lifts the lid of a jar. There are eleven coins inside."),x("That\u2019s just this week.")],_)),p,g,c]),!0}let f={jar:"He\u2019s paid up till the middle of summer.",hired:"Don\u2019t sit there. That\u2019s somebody\u2019s job.",regulars:"Nikos bought a whole mullet yesterday. I gave him his change in front of witnesses.",bowl:"His bowl\u2019s beside the stall. Mind your fingers.",watch:"There\u2019s his bowl. You can use one of mine."}[a.breakfast];if(f)return e([x(f)],[p,g,c]),!0}return d==="Nikos"&&a.breakfast==="refund"?(e([fi("Thaleia says the stall\u2019s doing all right. She\u2019d like you to buy your own dinner."),x("Well. In that case, I\u2019ll have a mullet."),ua(d,"He holds out the coin again."),fi("You can do that bit yourself.")],[Gt("Leave him to it.",()=>l("return"))]),!0):!1}function u(){let d=[];Kn(a,"fish")&&d.push(Gt("Give him one of your sardines.",()=>l("feed"))),d.push(Gt("Use the fish Thaleia set aside.",()=>l("feed",!0)),Gt("Catch a fresh one at the inner pier.",()=>t({verb:"fish",id:"shallows"})),c),e([ua("cat","You tap the rim of the bowl. A paw comes down on your hand to keep it there.")],d)}return{speak:h,bowl:u}}var $e=i=>document.getElementById(i),pr=(i,e,t)=>{let n=document.createElement("button");return n.textContent=i,n.onclick=e,t.append(n),n},fa=["I","II","III","IV"],Cs;function wp(i,e=!1){if(window.AudioContext)try{Cs??(Cs=new AudioContext),Cs.state==="suspended"&&Cs.resume();for(let t=0;t<4;t++){if(!(i&1<<t))continue;let n=Cs.currentTime+.058*t;for(let[s,r,o]of[[1,.07,1.4],[2.014,.025,.61],[3.8,.012,.24]]){let a=Cs.createOscillator(),c=Cs.createGain();a.frequency.value=[392,493.88,587.33,783.99][t]*s,a.connect(c).connect(Cs.destination);let l=c.gain;l.setValueAtTime(1e-4,n),l.exponentialRampToValueAtTime(e?r*.32:r,n+.007),l.exponentialRampToValueAtTime(1e-4,n+(e?.1:o)),a.start(n),a.stop(n+o+.03)}}}catch{}}var J_={offer:"A porter on the quay is looking for a stranger with a good pair of lungs.",bells:"Bion offered me five obols to shout \u201CSell it!\u201D when Nikos lowers his hands. Nikos is praying at the shrine. Follow the blue banners north from the dolphin fountain and quiet the four bells.",ready:"The bells are quiet. I can signal Bion at the arch. The first words Nikos hears will be Hermes\u2019s answer about selling Petrel.",public:"I told Nikos about Bion\u2019s offer. Do I tell him about his brother\u2019s hand too?",figs:"I kept quiet. Nikos heard Ione offer a boy two figs on credit.",lease:"Ione said \u201CTake them, love. Your mother can pay me when she\u2019s got it.\u201D Meet Nikos at the green awning beyond the fruit stall."};function Tp({account:i,world:e,view:t,anchor:n,camera:s,choose:r,say:o,player:a,clock:c,release:l,closeJournal:h,clear:u}){let d=bp($e("portrait")),m=$e("conversation"),g=$e("ritual"),x=e.ritual,p=re=>e.targets.get(re),f=i.oracle,_=i.recent,v=0,y=null,T=0,S=!1,A,C,b;function M(){i.oracle=f,i.recent=_,i.save()}let P=Sp({sequence:ue,choose:r,say:o,leave:te,save:M,world:e,account:i});function L(re){_.push(re),_=_.slice(-34)}function O(re,R){let W=$u(f,re,R);if(W===f)return!1;f=W;let F=Yt[f.stage];return F&&re!=="finish"&&(v=i.life.paid?0:F.fee,ls(i.life,v),L(F.text+(v?" +"+v+" obols.":""))),M(),!0}function N(){let[,re]=To(f);$e("beacon").title=re,$e("beacon").setAttribute("aria-label",re),$e("beacon").hidden=!!f.visited,x.arrange(f,i.life.shrine),S=!1}N();function Z(){if(f.visited)return H();let[re]=To(f);r({verb:re==="arch"?"inspect":"talk",id:re})}$e("beacon").onclick=Z;function H(re=!1){let R=Yt[f.stage];$e("recap").textContent=R?.text??J_[f.stage],$e("purse").textContent="Purse \xB7 "+Kn(i.life,"coin")+" obols"+(i.life.pending?" \xB7 "+i.life.pending+" held for a free slot":"")+(i.saved?"":" \xB7 Saving unavailable on this device");let W=yc(i.life),F=!i.life.shrine&&W.id==="Nikos"&&["offer","bells"].includes(f.stage);$e("errand").textContent=F?"Find Nikos at the shrine of Hermes":W.label,$e("errand").disabled=re||F||!W.id||!m.hidden,$e("errand").onclick=()=>{h(),r(W)};let J=!m.hidden||!!f.visited;$e("follow").hidden=!J&&f.stage==="bells"&&!i.life.shrine,$e("follow").disabled=re&&!J,$e("follow").textContent=J?"Return":To(f)[1],$e("follow").onclick=()=>{h(),J||Z()},$e("replay").hidden=!f.visited||!m.hidden,$e("replay").textContent="Replay quest",$e("replay").onclick=()=>{$e("replay").textContent="Replay? Fees are paid once.",$e("replay").onclick=()=>{h(),f=qu(f),_=[],M(),N()}}}function te(){if(m.hidden&&!y)return;d.release(),p("Kore").root.visible=!0,p("counter").root.visible=!0,A=null,C=null,$e("tablet").open&&$e("tablet").close(),m.hidden=g.hidden=!0,y=null,document.body.classList.remove("inScene"),M();let re=Yt[f.stage];S&&re&&!f.visited&&o("The next day \xB7 "+(v?"+"+v+" obols \xB7 ":"")+"Find Bion to see how things turned out.",Wu),N(),l()}$e("leave").onclick=$e("breakOff").onclick=te;function X(re){u(),A=re,t.framePair(n.position,re.root.position),m.hidden=!1,H()}function se(re,R){let W=re.who==="you"?a():p(re.who),F=re.who==="you"?"You":W.name;C=re,$e("speaker").textContent=re.silent?"Portus Debitum":F,$e("role").textContent=re.silent?"":W.role??"",$e("line").textContent=re.text,m.classList.toggle("aside",!!re.silent),m.classList.toggle("player",re.who==="you");let J=$e("replies");J.replaceChildren();for(let ee of R){let Se=pr(ee.label,()=>{C===re&&Se.isConnected&&ee.run()},J);ee.silent&&(Se.className="action"),ee.next&&(Se.className="next")}m.scrollTop=0,L((re.silent?"":F+" \xB7 ")+re.text),o(re.text,re.silent?null:F,"Local"),d.begin(W,re,c())}m.querySelector(".speech").onclick=()=>m.querySelector(".next")?.click();function ue(re,R,W=0){W+1<re.length?se(re[W],[{label:"Continue",next:!0,run:()=>ue(re,R,W+1)}]):se(re[W],R)}function D(re){let R=$e("tablet"),W=$e("sign"),F={},J="Nikos has paid 20 of the 30 obols. Fill in the two blank lines before you seal the tablet.",ee=$e("waxHint");ee.textContent=J,W.disabled=!0;for(let[Se,ae,Pe]of[["debt","balance",[[5,"5"],[10,"10"],[20,"20"],[30,"30"]]],["pledge","pledge",[["Petrel","Petrel"],["skiff","The skiff"]]]]){let lt=$e(Se);lt.replaceChildren();for(let[dt,I]of Pe){let w=pr(I,()=>{F[ae]=dt;for(let G of lt.children)G.setAttribute("aria-pressed",w===G);W.disabled=!(F.balance&&F.pledge),ee.textContent=J},lt);w.setAttribute("aria-pressed",!1)}}$e("putBack").onclick=()=>R.close(),W.onclick=()=>{let Se=kc(F);if(Se){ee.textContent=Se;return}O(re.event,F)&&(R.close(),L("\u203A Sealed for 10 obols against the skiff."),k(re.to))},R.showModal()}function k(re,R){let W=Ku(f,re),F=W.choices.map(J=>({...J,run(){if(J.challenge==="lease")return D(J);if(J.event&&!O(J.event)||(J.silent&&L("\u203A "+J.label),!J.to))return te();J.to==="loud"&&(p("Bion").greet=c()+1.75,p("Doros").glance=c()+2.1),k(J.to,J.silent?null:{who:"you",text:J.label,mood:J.mood})}}));ue(R?[R,...W.lines]:W.lines,F)}function ne(re){X(re);let R=ju(f,re.id);!["lease","public","figs"].includes(R)&&P.speak(re.id,()=>le(re,R))||le(re,R)}function le(re,R){if(R){S=!Yt[f.stage],k(R);return}let W=new Set;function F(){let J=[],ee={Thaleia:"fish",Ione:"fruit"}[re.id];return ee&&J.push({label:"Trade at the stall.",silent:!0,run:()=>r({id:ee,verb:"trade"})}),re.replies.forEach(([Se,ae],Pe)=>{W.has(Pe)||J.push({label:Se,run(){W.add(Pe),ue([{who:"you",text:Se},{who:re.id,text:re.id==="cat"&&Pe===0&&e.sites.fed?"One paw slides over the rim of the bowl. You take the hint.":ae,silent:re.id==="cat"}],F())}})}),J.push({label:re.id==="cat"?"Leave him to it.":"Goodbye.",silent:!0,run:te}),J}se({who:re.id,text:re.opening,silent:re.id==="cat"},F())}let be=fa.map((re,R)=>pr(re,()=>{if(y!=="cords"||!O(R))return;let W=f.bells&Ir[R];wp(W||Ir[R],!W),q()},$e("cords")));g.addEventListener("click",re=>{if(y!=="cords"||f.stage!=="bells"||re.target!==g)return;let R=be.map(F=>F.getBoundingClientRect()),W=R[1].x-R[0].x;R.forEach(({x:F,y:J,width:ee},Se)=>{Math.abs(re.clientX-F-ee/2)<W*.49&&re.clientY>=J-W&&re.clientY<J+65&&be[Se].click()})});function q(){let re=f.stage==="ready",R=fa.filter((F,J)=>f.bells&1<<J);$e("chapter").textContent=re?"Bell arch \xB7 All quiet":"Bell arch \xB7 "+(4-R.length)+" of 4 quiet",$e("task").textContent=re?"Nikos is waiting at the shrine. Wave when you\u2019re ready.":"Quiet all four bells. Each cord switches its own bell and its immediate neighbours between ringing and tied.",be.forEach((F,J)=>{let ee=!!(f.bells&1<<J);F.textContent=fa[J],F.classList.toggle("tied",!ee),F.dataset.state=ee?"Rings":"Tied",F.setAttribute("aria-label","Pull cord "+fa[J]+", "+F.dataset.state),F.hidden=re});let W=$e("ritualActions");W.replaceChildren(),re?pr("Wave to Bion",()=>{if(y="walk",T=c(),matchMedia("(prefers-reduced-motion: reduce)").matches)return Ne();$e("chapter").textContent="The first thing you hear",$e("task").textContent="Nikos whispers to Hermes and covers his ears.",W.replaceChildren(),pr("Skip scene",Ne,W)},W):(pr("Hear loose bells",()=>wp(f.bells),W),pr("Hint",()=>{let F=Ju(f.bells);$e("task").textContent="Try cord "+fa[F[0]]+" first. "+(F.length===1?"That\u2019s the last one.":"You\u2019ll need "+(F.length-1)+" more pull"+(F.length===2?"":"s")+" after that.")},W))}function Y(){if(f.stage==="lease")ne(p("Damaris"));else if(["signed","sale"].includes(f.stage))ne(p("Bion"));else return!1;return!0}function pe(){return["bells","ready"].includes(f.stage)?(u(),y="cords",document.body.classList.add("inScene"),g.hidden=!1,q(),!0):!1}function Ne(){y==="walk"&&(x.procession(4.5,.03),y="answer",S=!0,g.hidden=!0,X(p("Nikos")),k("answer"))}function Ce(re,R,W){if(!W&&!i.life.shrine&&Math.hypot(n.position.x-jn[0],n.position.z-jn[1])<5.7&&(i.life.shrine=!0,M(),x.arrange(f,!0),$e("journal").hidden||H()),b=W||!m.hidden||!!y||!$e("help").hidden,x.animate(re,R,f.bells),d.update(re),p("Doros").glance>re&&A?.id==="Bion"&&(p("Doros").root.rotation.y=-1.72),!y){if(A&&Math.hypot(A.point[0]-Qn[0],A.point[1]-Qn[1])<2.2&&["Damaris","Nikos","Bion"].includes(A.id)){p("Kore").root.visible=!1;let Pe=innerHeight<=500&&innerWidth>innerHeight;return{center:[Qn[0]+(Pe?1.06:.05),1.18,Qn[1]-.15],yaw:2.74,pitch:.141,range:Math.max(6.1,4.65/s.aspect),shift:Pe?0:Math.min(innerHeight*.19,m.offsetHeight*.46)}}return}p("counter").root.visible=!1;let F=re-T,J=s.aspect;if(y==="cords")return p("Doros").root.visible=!1,{center:[jn[0],2.42,jn[1]],yaw:0,pitch:.048,range:Math.max(5.32,5.47/J),shift:Math.min(innerHeight*.175,$e("prompt").offsetHeight*.6)};y==="walk"?(x.procession(F,R),F<1&&a().animate(re,R,0,!1,!0),F>=2&&!$e("task").textContent.startsWith("A boy")&&($e("task").textContent="A boy puts two figs back in Ione\u2019s basket. She holds them out to him."),F>=4.56&&Ne()):x.procession(Math.max(4.56,F),R);let ee=innerHeight<=500&&innerWidth>innerHeight,Se=y==="walk"?Math.min(innerHeight*.16,85):ee?0:Math.min(innerHeight*.2,m.offsetHeight*.47),ae=y==="walk"?ot(F/4.5,0,1):1;return{center:[jn[0]+(ee&&y==="answer"?-.4:1.16),1.25,jn[1]-.4+1.53*ae],yaw:-.12+.24*ae,pitch:.26,range:Math.max(7.9-1.25*ae,7.61/J),shift:Se}}function Ve(){let re=(W,F)=>(F.project(s),W.style.left=(F.x+1)*50+"%",W.style.top=(1-F.y)*50+"%",F),R=$e("beacon");if(y==="cords"&&x.bells.forEach(({pendulum:W},F)=>{let J=W.getWorldPosition(Ye());J.y-=.88,re(be[F],J)}),R.hidden=!!(b||f.visited||f.stage==="bells"&&!i.life.shrine),!R.hidden){let W=p(To(f)[0]),F=re(R,Ye(W.point[0],W.height?W.height+.42:3.56,W.point[1]));R.hidden=F.z>1||Math.abs(F.x)>.93||Math.abs(F.y)>.9}}return{speak:ne,showJournal:H,bowl(){yc(i.life).id==="bowl"?(X(p("cat")),P.bowl()):(l(),o(i.life.credit?"The cat is asleep. His ears are keeping watch.":"Nikos has been asking who pays for his breakfast.","The cat\u2019s bowl"))},leave:te,update:Ce,project:Ve,atArch:pe,atCounter:Y,get locked(){return!!y}}}var Ep=.89;function $_(i){let e={value:new z};return i.root.traverse(t=>{if(!t.isMesh)return;let n=t.material.onBeforeCompile,s=t.material=t.material.clone();s.onBeforeCompile=(r,o)=>{n.call(s,r,o),r.uniforms.aperture=e,r.fragmentShader=`uniform vec3 aperture;
`+r.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
         if(aperture.z > 0.0) {
           float r = distance(gl_FragCoord.xy, aperture.xy) / aperture.z;
           if(r < ${Ep}) discard;
         }`)}}),e.value}function K_(i,e,t){let n=Math.atan2(t.x-e.x,t.z-e.z),s=Math.atan(Math.tan(i-n));return Math.sign(s||1)*Math.max(0,.72-Math.abs(s))}function Ap(i,e,t){let n=Ye(0,.74,.29),s=new nr,r=Ye(),o=Ye(),a={yaw:.55,pitch:.61,zoom:.92},c={...a},l={...a},h=t.occluders.map(v=>({target:v,hole:$_(v),amount:0})),u=document.getElementById("conversation"),d=document.querySelector("#north svg"),m=0,g=0,x=0,p=0;function f(v,y,T,S){for(let D in l){let k=D==="yaw"?ti(l[D],c[D]):c[D]-l[D];l[D]+=Math.abs(k)<1e-5?k:k*(1-Math.exp(-(D==="zoom"?15:22)*v))}u.hidden&&(m=0),g+=(m-g)*(1-Math.exp(-6*v)),Math.abs(g-m)<1e-5&&(g=m);let A=l.yaw+g,{pitch:C,zoom:b}=l,M=y.clone();M.y+=.83,n.lerp(M,1-Math.exp(-14*v));let P=(T?16.8:15.28)*b*ot(1/Math.sqrt(i.aspect),1,1.34);S&&(n.set(...S.center),A=S.yaw,C=S.pitch,P=S.range),i.position.copy(n).addScaledVector(Ye($(A)*de(C),$(C),de(A)*de(C)),P),i.lookAt(n);let L=innerHeight<=500&&innerWidth>innerHeight,O=S?0:L&&!u.hidden?-Math.min(innerWidth*.22,u.offsetWidth*.52):0,N=S?S.shift:!L&&!u.hidden&&innerWidth<=940?Math.min(innerHeight*.155,u.offsetHeight*.46):0,Z=1-Math.exp(-9*v);x+=(O-x)*Z,p+=(N-p)*Z,Math.abs(x)+Math.abs(p)>.05?i.setViewOffset(innerWidth,innerHeight,x,p,innerWidth,innerHeight):i.view?.enabled&&i.clearViewOffset(),i.updateMatrixWorld(),o.copy(M).project(i);let{width:H,height:te}=e.domElement,X=Math.max(te*.23,te*2.95/P),se=Math.hypot(H,te),ue=Ye();for(let D of h){let{target:k,hole:ne}=D,le=!1;for(let pe of[0,.69,-.52])if(ue.copy(M),ue.y+=pe,s.origin.copy(ue),s.direction.subVectors(i.position,ue).normalize(),s.intersectBox(k.bounds,r)&&r.distanceTo(ue)<P&&(!k.bounds.containsPoint(ue)||k.kind==="tree")){le=!0;break}let be=k.bounds.distanceToPoint(i.position),q=ot(1-be/(P*.53),0,1);be<.35&&(le=!0);let Y=v*(le?10:-5);D.amount=ot(D.amount+Y,0,1),ne.set((1+o.x)*H/2,(1+o.y)*te/2,D.amount*(X+q*q*se))}d.style.transform="rotate("+A+"rad)"}function _(v,y,T){let S=h.find(C=>C.target===v)?.hole,A=e.getPixelRatio();return S&&Math.hypot(y*A-S.x,e.domElement.height-T*A-S.y)<S.z*Ep}return{update:f,hidden:_,get yaw(){return l.yaw+g},framePair(v,y){m=K_(c.yaw,v,y)},reset(){m=0,Object.assign(c,a)},zoomBy(v){c.zoom=ot(c.zoom*v,.37,1.62)},drag(v,y){c.yaw+=g,l.yaw+=g,m=g=0,c.yaw-=v*.007,c.pitch=ot(c.pitch+y*.005,.23,1.34)}}}var yt=(i,e=1)=>new We(i).multiplyScalar(e),mr=(i,e,t)=>new We(i).lerp(new We(e),t),ln="#773e20",di="#472519",$t="#d69236",Ji="#ffd577";var lu=new Map;function j_(i,e){if(!lu.has(e)){let s=en(4831),r=new Uint8Array(16384*4);for(let c=0;c<16384;c++){let h=255-(e?14*((c+(c>>7))%2)+7*((c>>7)%3):0)-s()*(e?56:39);r.set([h,h,h,255],4*c)}let o=new Hi(r,128,128);o.wrapS=o.wrapT=yi,o.generateMipmaps=!0,o.minFilter=Xn,o.magFilter=Qt,o.needsUpdate=!0;let a=i.material.clone();a.map=o,a.color.multiplyScalar(1.025),lu.set(e,a)}i.material=lu.get(e);let t=i.geometry.attributes.position,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=e?2.77:4.53;n[2*s]=r*(t.getX(s)+t.getZ(s)*.74),n[2*s+1]=r*(t.getY(s)-t.getZ(s)*.33)}i.geometry.setAttribute("uv",new at(n,2))}function Jn(i,e,t){let n=fe(i);return n.name=e,t(n),nt(n),j_(n.children[0],["linen","bordered","apron","Scarf ends","Tunic hem"].includes(e)),n}function gr(i,e,t,{closed:n=!0,cap:s=n}={}){let r=[],o=[],a=[],c=yt(e),l=t[0].length,h=(...x)=>{for(let p of x){r.push(p),o.push([p[0],p[1],p[2]]);let f=p[3]??1;a.push(c.r*f,c.g*f,c.b*f)}};for(let x=1;x<t.length;x++){let p=t[x-1],f=t[x];for(let _=0;_<(n?l:l-1);_++){let v=(_+1)%l;(x+_)%2?(h(p[_],p[v],f[_]),h(p[v],f[v],f[_])):(h(p[_],p[v],f[v]),h(p[_],f[v],f[_])),s&&_>0&&v&&(x===1&&h(p[0],p[v],p[_]),x===t.length-1&&h(f[0],f[_],f[v]))}}let u=St(i,e,o),d=u.geometry.attributes.normal,m=new Map,g=Ye();for(let x=0;x<r.length;x++){let p=r[x];m.has(p)||m.set(p,Ye()),m.get(p).add(g.fromBufferAttribute(d,x))}for(let x of m.values())x.normalize();for(let x=0;x<r.length;x++){let p=m.get(r[x]);g.fromBufferAttribute(d,x),g.dot(p)>.46&&g.lerp(p,n?.265:.155).normalize(),d.setXYZ(x,g.x,g.y,g.z)}return u.geometry.setAttribute("color",new at(a,3)),u}function wt(i,e,t,n=12,s=null,r=!0){return gr(i,e,t.map(([o,a,c=a,l=0,h=0,u=1],d)=>Array.from({length:n},(m,g)=>{let x=tt*g/n,p=[l+a*$(x),o,h+c*de(x),u];return s?s(p,x,d,g):p})),{cap:r})}function kt(i,e,t,n=7,s=[0,0,1]){let r=Ye(...s),o=t.map(c=>Ye(c[0],c[1],c[2])),a=t.map(([c,l,h,u,d=u,m=1],g)=>{let x=o[Math.min(g+1,o.length-1)].clone().sub(o[Math.max(g-1,0)]).normalize();Math.abs(x.dot(r))>.998&&(r=Math.abs(x.x)<.8?Ye(1,0,0):Ye(0,1,0));let p=x.clone().cross(r).normalize();return r=p.clone().cross(x).normalize(),Array.from({length:n},(f,_)=>{let v=tt*(_+.5)/n;return[...o[g].clone().addScaledVector(p,u*$(v)).addScaledVector(r,d*de(v)).toArray(),m*(.94+.06*de(v))]})});return gr(i,e,a)}function $i(i,e,t){return gr(i,e,t,{closed:!1})}var xr=i=>ot(i,0,1);function Cp(i,{look:e,colors:t,features:n,fit:s},r){let o=fe(i),{form:a,build:c,beard:l}=e,{skin:h,hair:u}=t,d=s.head*.001;o.scale.set(d*[.934,1,1.098][c],d,d),r.scale.copy(o.scale);let m=n.jaw*(a?.814:1)*[.999,1.075,1.139][c],g=mr(h,"#a63122",a?.56:.225),x=mr(h,"#b13517",.19),p=(a?-155:-183)+(1-n.jaw)*24,f=n.smile,v=[[p,81*m,148,129,99,23,.66],[p+14,96*m,160,145,107,13,.82],[-119,109*m,154,141,98,-21,.94],[-99,113*m,155,139,96,-55,1],[-72,120*m**.5,151,134,111,-91,.94],[-35,141,146,132,115,-121,.91],[-12,145,136,119,105,-140,.82],[7,145,137,112,95,-147,.63],[33,147,151,136,117,-147,.95],[71,148,145,131,102,-137,.99],[115,130,121,102,78,-115,.87],[143,91,88,70,56,-90,.83],[166,38,34,27,17,-35,.9]].map(([b,M,P,L,O,N,Z],H)=>{let te=H<3&&!a?l===3?.62:.89:1,se=[[0,H===4?b+3:b,P,1],[M*.287,b,P-3,.99],[M*.6,H===5?b+5:b,L,.965],[M*.845,H===5?b+8:b,O,.96],[M,H<5?b+(5-H)*4:b,O*.61,.9],[M*.994,b+Math.max(0,5-H)*5,N*.21,.81],[M*.8,b,N*.725,.84],[M*.473,b,N*.953,.9],[0,b,N,.87]];return[...se,...se.slice(1,-1).reverse().map(([ue,D,k,ne])=>[-ue,D,k,ne])].map(([ue,D,k,ne])=>[ue,D,k,Z*ne*te])});gr(o,h,v);let y=mr(u,"#170f12",.68),T=yt(y,.47);for(let b of[-1,1]){let M=fe(o,153*b,-18,29,.41*b);he(M,x,b*6,0,0,38,47,26,!0),he(M,yt(x,.51),b*13,3,22,17,27,7,!0),kt(M,h,[[4*b,-10,24,5],[b*17,6,24,6],[b*6,15,22,4],[b,10,22,1]],5),a&&(he(M,$t,11*b,-39,13,10),he(M,Ji,11*b,-53,13,7,15,7));let P=fe(r,b*64,0,128,b*.393),L=b===1?7*f:-4,O=a?1.105:1,N=(k,ne,le)=>[k*b,ne*O,le],Z=N(42,2,1),H=N(-38,-3,1),te=[H,N(-14,11+L*.34,9),N(9,13+L*.43,11),N(26,10,6),Z],X=[H,N(-14,-12,9),N(10,-12,10),N(27,-5,6),Z];$i(P,"#ffebc9",[X,te]);let se=fe(P,9-4*b,1,12);he(se,"#361c12",0,0,0,13,13,4,!0),he(se,"#150f12",0,1,2,8.4,11,3,!0),he(se,"#fff9df",-3,6,5.2,2.5,2.7,1.4),kt(P,T,te.map(([k,ne,le],be)=>[k,ne,le+3,[1,3,4,4,a?3:1][be]]),5),kt(P,yt(x,.581),X.map(([k,ne,le],be)=>[k,ne-1,le+1,be&&be<4?1.6:.3]),4),$i(P,yt(h,.755),[te,te.map(([k,ne,le],be)=>[k,ne+[4,11,11,10,3][be],le+1])]);let ue=(a?.74:1)*n.brow,D=[[-55,42,13,2],[-37,28,15,12],[-23,28,17,14],[7,37+L,14,15],[27,39+L,10,10],[55,19,-9,1]];kt(fe(o,b*64,0,128,b*.393),y,D.map(([k,ne,le,be])=>[k*b,ne+(b===1?1:-2),le+5,be*ue,be*1.17]),6)}Q_(o,h,n.nose*(a?.77:1));for(let b of[-1,1]){let M=fe(o,b*64,0,128,b*.393);kt(M,yt(h,.65),[[-21*b,-18,5,.7],[4*b,-23,10,1.8],[27*b,-18,7,1.3],[40*b,-11,3,.25]],5)}let S=-94+21*f,A=[[-62,-99,146],[-38,-99,154],[0,-96,157],[36,-94+f*4,155],[63,S-3,147],[79,S+7,140]],C=A.map(([b,M,P],L)=>[b,M-[0,5,8,6,2,0][L],P-[0,1,0,0,1,0][L]]);if(i.userData.lips=A.map(([b,M,P])=>[b*o.scale.x,M*d,P*d]),$i(o,g,[C,A]),kt(o,yt(g,.256),A.map(([b,M,P],L)=>[b,M,P+1,[1.5,3.45,3.6,3.5,3.15,.55][L]]),6),kt(o,yt(h,.65),[[-21,-113,151,.2],[0,-115,153,2.1],[25,-111,151,.45]],5),kt(o,yt(x,.64),[[52,S+11,148,.3],[72,S+12,144,2],[89,S,132,.3]],5),l===1||l===2)ey(o,u,m,l);else if(!a||l===3){let b=en(371),M=[];for(let P=0;P<(l===3?1060:795);P++){let L=Math.floor(b()*4),O=Math.floor(b()*4),N=b(),Z=b(),H=b()<.5?-1:1,te=(k,ne)=>k[O][ne]*(1-N)+k[O+1][ne]*N,X=k=>te(v[L],k)*(1-Z)+te(v[L+1],k)*Z,se=X(0)*H,ue=X(1),D=X(2)+1.41;ue>-112+Math.max(0,Math.abs(se)-66)*.63||ue<p+2||Math.abs(se)<31&&ue>-119||M.push([se-1.95,ue-2,D],[se+2,ue-1.9,D],[se+b()*2-1,ue+3.4,D])}St(o,yt(h,l===3?.22:.38),M)}}function Q_(i,e,t){let n=[[-66.9,13,153,.64],[-65,16,161+22*t,.72],[-62,24,158+38*t,.78],[-57,27,155+45*t,.99],[-51,25,155+48*t,1.025],[-43,22,155+45*t,1.01],[-17,18,151+29*t,.99],[7,15,151+15*t,.93],[28,19,155,.91],[41,17,142,.86]],s=mr(e,"#b73e26",.27);wt(i,s,n.map(([r,o,a,c])=>[r,o,(a-108)*.5,0,(a+108)*.5,c]),12,([r,o,a,c],l,h)=>[r,o,a-(h===2||h===3?7:0)*Math.sin(2*l)**2,c]);for(let r of[-1,1])he(i,yt(s,.88),r*19,-56,155,11,8,12,!0)}function ey(i,e,t,n){let s=n===2,r=fe(i);r.scale.x=s?t:.46,r.position.z=s?0:4,wt(r,e,[[-211,39,34,0,90,.65],[-176,s?98:79,65,0,94,.87],[-146,119,90,0,72],[-115,119,94,0,64,1.2]],13);for(let o of[-1,1])kt(i,e,[[0,-82,159,6],[o*23,-81,158,10],[o*45,-87,149,9],[o*65,-104,134,3]]),s&&kt(i,e,[[o*132,36,56,21],[o*136,-52,62,24],[o*109*t,-117,81,40],[o*74*t,-151,123,34],[o*31,-171,147,15]])}function Rp(i,{look:e,colors:t,fit:n}){let{style:s,build:r}=e;if(s===4)return;let o=fe(i),a=n.head*.001;o.scale.set(a*[.934,1,1.098][r],a,a),s===0&&(o.scale.x*=1.061,o.scale.z*=1.022);let c=t.hair,l=en(237),h=(f,_=c,v=[0,0,1])=>kt(o,_,f,7,v),u=mr(c,"#d8aa87",.036);wt(o,yt(c,.78),[[-114,74,39,0,-62],[-51,138,86,0,-65],[21,148,109,0,-45],[93,149,148,0,-9],[148,125,135],[175,65,66]],15);let d=s===1,m=s===2,g=s===3,x=s===5;for(let f of[-1,1])h([[f*115,123,87,29],[f*137,64,73,30],[f*132,20,82,23],[f*128,-28,90,8]],yt(c,.73));let p=x?25:16;for(let f=0;f<p;f++){let _=(f+.11)*tt/p,v=de(_),y=$(_),T=v*78+34+13*$(f*3.3),S=(C,b,M,P,L=P)=>[$(_+M)*C,b,de(_+M)*C-8,P,L],A=yt(f%4?c:u,.97+.46*l());if(m||x){let C=x&&v<.54,b=[S(84,159,.16,29),S(142,106,.04,30),S(146,T,0,20)];if(C){for(let M=1;M<6;M++)b.push(S(167+8*$(M*2),T-M*(39+f%3*5),-.05+.05*$(M*1.6),M===5?8:17));f%3===0&&he(o,$t,...b[6].slice(0,3),18,10,17)}h(b,A,[y,0,v])}else if(d)h([S(16,156+$(5*_)*7,.18,31),S(111,132+de(_*3)*11,.09,39),S(144,T+17,0,30),S(125,T-34,-.04,6)],A,[y,0,v]);else if(v<.65){let C=g?-169:-63,b=38+l()*21;h([S(99,138,-.14,45),S(142,119,.03,b),S(175,T+60,.088,b*.94),S(g?172:166,T+22,-.036,b*.76),S(g?154:153,T+C+(g?0:19*$(f*4.9)),-.192,24),S(g?181:171,T+C-19,-.33,5)],A,[y,0,v])}}if(m){he(o,c,0,165,-128,101,92,96,!0);for(let f=0;f<7;f++){let _=f*tt/7;h([[28*$(_),133,-96+35*de(_),30],[74*$(_),157,-121+72*de(_),37],[57*$(_+.5),224,-147+62*de(_+.5),33],[0,237,-139,15]],yt(c,1+.28*(f%2)))}wt(o,$t,[[118,91,79,0,-106],[135,87,77,0,-116]])}if(s===0||g){let f=[[[33,94,56,53],[-19,167,89,58],[-84,162,134,39],[-104,120,138,34],[-134,98,141,26],[-159,120,129,6]],[[-33,122,87,39],[16,134,98,29],[60,149,114,33],[112,182,84,39],[157,164,60,29],[144,126,59,10]],[[43,139,67,39],[81,132,120,32],[117,109,122,33],[135,64,92,21],[130,32,83,3]],[[9,128,13,45],[1,195,64,46],[-51,218,49,37],[-97,175,-16,21]],[[42,142,-4,37],[95,178,-19,46],[132,149,-63,40],[163,114,-61,8]],[[-35,149,-51,30],[-88,174,24,52],[-140,150,40,38],[-164,100,69,29],[-154,71,83,5]],[[-48,138,139,25],[-85,115,161,31],[-87,68,182,19],[-128,39,174,14],[-157,-22,178,11],[-138,-63,172,8],[-106,-51,171,3]],[[-132,93,73,15],[-210,99,130,26],[-232,42,139,16],[-209,22,148,11],[-189,43,142,4]]];for(let[_,v]of f.entries())h(v,yt(_===1||_===5?u:c,_===6?.78:1.26));if(g||(h([[105,83,33,33],[159,87,65,34],[193,114,69,36],[237,100,57,24],[259,55,59,3]],yt(c,1.12)),h([[112,30,-62,29],[182,20,-41,35],[206,57,-8,24],[191,81,7,4]],c),h([[-83,159,62,43],[-170,185,111,36],[-196,146,140,31],[-136,97,169,20],[-143,66,185,6]],yt(c,1.32))),g)for(let _ of[-1,1])h([[_*148,57,47,26],[_*158,-12,91,31],[_*145,-95,109,23],[_*158,-152,73,14],[_*181,-164,67,3]],u)}}var Ki=.416,Rs=.412,ji=.098;function ty(i,e,t){wt(i,t,[[-.092,.042,.061,-.003*e,.006,.85],[-.071,.046,.064],[-.029,.046,.054],[.016,.038,.041]],9);for(let n=0;n<4;n++){let s=.047-.029*n,r=[.163,.177,.165,.143][n],o=n===3?.014:.016;kt(i,t,[[.019*e,-.069,s,o*1.36,o,.89],[.021*e,-.11,s,o*1.12,o],[-.003*e,.024-r,s,o,o],[-.034*e,-r,s+.004,o*.88,o*.86,.82],[-.044*e,-r,s+.005,.008,.009,.61]],6)}kt(i,t,[[-.015*e,-.032,.02,.025,.029],[-.029*e,-.057,.057,.028,.026],[-.061*e,-.093,.07,.022,.02],[-.076*e,-.112,.048,.016,.014]],7)}function ny(i,e,t,n,s){wt(i,e,[[-.122,.121,.128,0,0,.69],[-.105,.121,.127],[-.035,.115,.13,0,0,1.06],[.041,.097,.109,-t*.038,.003,1],[.053,.062,.072,-t*.069,0,.82]],11,([r,o,a,c],l,h,u)=>[r,o+.016*$(l)*t+(u%3===1?.012:0),a,c*(u%4===1?.89:1)]),wt(i,s?n:yt(e,.854),[[-.126,.124,.132,0,0,.71],[-.116,.123,.131],[-.106,.121,.127,0,0,1.17]],11,([r,o,a,c],l,h,u)=>[r,o+.016*$(l)*t+(u%3===1?.012:0),a,c])}function Ip(i,e,{fit:t,colors:n,clothing:s}){let{skin:r,cloth:o,scarf:a}=n,c=fe(i,e*t.shoulder,.524,-.002);c.scale.y=.973+.066*t.arm,Jn(c,"Upper arm",g=>{wt(g,r,[[-.354,.036,.037,0,-.003,.84],[-.325,.056,.056,.002*e,-.004],[-.277,.058,.065,-.007*e,.007],[-.198,.076,.082,.003*e,.014,1.06],[-.15,.083,.092,.006*e,.003,.72],[-.116,.084,.088,0,0,.39],[-.015,.094,.089]],10,([x,p,f,_],v,y)=>[x,p+(y>1&&y<5?.025*$(v+y*.9):0),f,_*(1+.07*$(v*3+y*.8))]),ny(g,o,e,a,s.top==="bordered")}).scale.set(t.arm,1,t.arm);let h=fe(c,0,-.318,0);Jn(h,"Forearm",g=>{if(he(g,r,0,0,0,.058,.047,.058,!0),wt(g,r,[[-.298,.039,.041],[-.263,.042,.042,.004*e,.002],[-.221,.047,.051,.015*e,.003],[-.119,.065,.074,.022*e,.006],[-.076,.076,.078,.017*e,.005,1.06],[-.041,.069,.071,.01*e,.004],[-.014,.061,.06,.005*e,-.005,.9],[.031,.047,.043,0,-.004,.86]],11),s.top==="apron"||s.neck==="mantle"){wt(g,ln,[[-.275,.05,.053],[-.162,.066,.07,.014*e,.008]],12);for(let x of[0,1,2])he(g,$t,.071*e-x*.008*e,-.18-x*.038,.012,.008)}}).scale.set(t.arm,1,t.arm);let d=fe(h,0,-.279,.002);return Jn(d,"Hand",g=>ty(g,e,r)).scale.set(t.arm*1.22,1.35*Math.pow(t.arm,.22),t.arm*1.18),{joint:c,fore:h,wrist:d,a:e}}function iy(i,e,t){let n=e?[[.057,-.394],[.089,-.19],[.095,-.159]]:[[.056,-.392],[.058,-.318],[.063,-.263]];for(let[s,r]of n){let o=e?0:Math.max(0,Math.min(1,(r+.312)/.106)),a=e?0:t*(.016*o-.005*(1-o)*Math.max(0,1-Math.abs(r+.312)*19)),c=e?(r+.39)*-.065:-.012*o;wt(i,ln,[[r-.012,s,s*1.06,a,c,.62],[r-.008,s+.002,s*1.07,a,c,.93],[r+.012,s+.003,s*1.09,a,c,1.06],[r+.015,s+.002,s*1.07,a,c,.71]],12)}if(!e){kt(i,di,[[0,-.416,.051,.011,.006],[0,-.321,.063,.012,.007],[t*.006,-.26,.068,.012,.006]],6,[1,0,0]);return}for(let s of[-1,1]){let r=[];for(let o=0;o<9;o++){let a=o/8,c=(a-.5)*2.7*s,l=.061+a*(e?.033:.03)+.003*s;r.push([$(c)*l,-.375+a*.161,de(c)*l-.009*a,.012,.008])}kt(i,e?di:ln,r,6)}}function sy(i,e,t,n){let s=fe(i);if(wt(s,di,[[-.098,.085,.162,0,.072,.68],[-.09,.089,.165,0,.072],[-.073,.089,.165,0,.072,1.26],[-.067,.085,.163,0,.072]],14),wt(s,n?ln:e,[[-.07,.081,.151,0,.068,.74],[-.036,.08,.135,0,.055],[-.006,.067,.108,0,.018],[.031,.049,.056]],12),n)he(s,ln,0,-.044,.159,.084,.041,.074,!0);else for(let r=0;r<5;r++){let o=.02-r*.0016;he(s,e,t*(-.055+r*.03),-.051,.192-.005*r,o,.02,.044-r*.003,!0)}for(let r of[.019,.126]){let o=r>.1?-.021:.018;kt(s,n?di:ln,[[-.079,-.07,r,.026,.01],[-.077,o-.029,r,.026,.012],[-.046,o-.003,r,.026,.012],[0,o+.008,r,.026,.012],[.046,o-.003,r,.026,.012],[.077,o-.029,r,.026,.012],[.079,-.07,r,.026,.01]],6,[1,0,0])}kt(s,ln,[[0,.028,.044,.013,.006],[0,.009,.087,.012,.006],[0,-.008,.139,.013,.006]],6,[0,1,0]),he(s,$t,0,.002,.113,.008,.008,.009)}function Pp(i,e,{fit:t,colors:n,footwear:s}){let r=n.skin,o=s==="boots",a=fe(i,e*t.hips*.53,0,0);Jn(a,"Thigh",m=>{wt(m,r,[[-.467,.047,.052,0,.007,.9],[-.427,.065,.063,0,.015],[-.391,.066,.075,-e*.011,.012],[-.337,.074,.081,-e*.006,.008,1.079],[-.264,.095,.105,.013*e,.005,.82],[-.173,.098,.101,0,.006,.65],[-.095,.071,.074,0,0,.66]],11)}).scale.set(t.leg,1,t.leg);let l=fe(a,0,-Ki,0);Jn(l,"Calf",m=>{wt(m,r,[[-.433,.05,.049],[-.365,.046,.05],[-.312,.043,.054,-.005*e],[-.206,.068,.074,.017*e,-.012],[-.148,.078,.089,.02*e,-.021],[-.096,.072,.077,.015*e,-.014],[-.041,.06,.067,0,-.005],[.019,.059,.058,0,0,.82]],10,([g,x,p,f],_,v)=>[g,x+(v>2&&v<7?.014*$(_*2+v*.59):0),p,f*(1+.067*de(_*3+v*.4))]),wt(m,r,[[-.055,.025,.019,-e*.005,.042,.78],[-.026,.051,.033,0,.047],[.01,.055,.032,0,.053],[.046,.041,.023,0,.052]],7),o&&wt(m,ln,[[-.437,.063,.063],[-.321,.062,.064],[-.179,.097,.098,0,-.013],[-.129,.1,.103,0,-.018]],12),s!=="low"&&iy(m,o,e)}).scale.set(t.leg,1,t.leg);let u=fe(l,0,-Rs,0);return Jn(u,"Footwear",m=>sy(m,r,e,o)).scale.set(t.leg*.83+.115,1,Math.sqrt(t.leg)),{hip:a,knee:l,foot:u,a:e}}var cu=new Map;function hu(i,e,t){let n=[i,e,t].join("/");if(cu.has(n))return cu.get(n);let s=64,r=384,o=en(842),a=[i,e].map(u=>new We(u).getRGB({},Nt)),c=new Uint8Array(s*r*4);for(let u=0;u<r;u++)for(let d=0;d<s;d++){let m=d/s,g=(u-309)/48,x=Math.abs(m-.5)+Math.abs(g-.5),p=0;g>=0&&g<1?t==="diamonds"?p=x<.38?1:0:t==="borderedDiamonds"?p=g<.14||g>.86||x<.36?1:0:p=g>.82||m<.13||m<.77&&g<.18||m>.64&&m<.77&&g<.64||m>.28&&m<.7&&g>.45&&g<.64||m>.28&&m<.41&&g>.29&&g<.61?1:0:t==="band"&&(g<-.22&&g>-.43||g>1.17&&g<1.26)&&(p=1);let{r:f,g:_,b:v}=a[p],y=t==="borderedDiamonds"?255:255-o()*34-(u+d)%2*14;c.set([f*y,_*y,v*y,255],4*(u*s+d))}let l=new Hi(c,s,r);l.colorSpace=Nt,l.wrapS=yi,l.generateMipmaps=!0,l.magFilter=Qt,l.minFilter=Xn,l.needsUpdate=!0;let h=new li({map:l,vertexColors:!0,roughness:.98,flatShading:t==="key"||t==="band",side:Ot});return cu.set(n,h),h}function Dp(i,e,t,n,s,r,o){let a=[],c=[],l=[],h=[];n.forEach((x,p)=>{for(let f=0;f<=t;f++){let[_,v,y,T]=o(f/t,x);if(a.push(_,v,y),c.push(T,T,T),l.push(f/t*r,x),p&&f){let S=p*(t+1)+f;h.push(S-t-2,S-1,S,S-t-2,S,S-t-1)}}});let u=new Ht;u.setIndex(h);let d=new at(a,3);d.setUsage(Fh),u.setAttribute("position",d),u.setAttribute("color",new at(c,3)),u.setAttribute("uv",new at(l,2));let m=Yn(i,u,s);m.name=e;let g=d.array.slice();return u.computeBoundingSphere(),u.boundingSphere.radius+=.39,{pos:d,rest:g,refresh(){d.needsUpdate=!0,(!s.flatShading||!u.attributes.normal)&&u.computeVertexNormals()}}}var vc=i=>i*i*(3-2*i),Lp=i=>Math.sign(i)*Math.abs(i)**.79;function Up(i,{fit:e,colors:t,clothing:n}){let{hips:s,depth:r,waist:o,leg:a}=e,c=n.top==="bordered",l=c?.27:.216,h=[0,.095,.21,.33,.475,.62,.76,.88,1],{cloth:u,scarf:d}=t,m=c?"band":"key",g=[];function x(_){let v=_?hu("#834326","#c08148","diamonds"):hu(u,d,m),y=Dp(i,_?"Apron":"Tunic hem",_?13:38,h,v,_?6:22,(T,S)=>{let A=_?(T-.5)*1.71:T*tt,C=.052*$(9*A+2.31*S)+.028*de(6*A-S)+.024*$(15*A-S*3),b=1+C*(.62+.38*S),M=vc(xr((S-.09)*1.83)),P=o*1.035+(s*.53+a*.111+.016-o*1.035)*M+.013*S,L=r*(.946+.352*S),O=b*(_?1.086:1);return[Lp($(A))*P*O,.08-(l+.08)*S+.009*$(3*A+1)*S,Lp(de(A))*L*O,.53+.48*S+C*3.71]});g.push(y)}x(!1),n.top==="apron"&&x(!0);let p=NaN,f=NaN;return(_,v)=>{if(!(Math.abs(_-p)+Math.abs(v-f)<25e-5)){p=_,f=v;for(let y of g){let{rest:T,pos:S}=y;for(let A=0;A<T.length;A+=3){let C=T[A],b=T[A+1],M=T[A+2],P=M<0?-1:1,L=Math.max(0,P*_),O=Math.max(0,P*v),N=Math.max(L*vc(xr(.84-C/(s*1.27))),O*vc(xr(.84+C/(s*1.27)))),Z=xr((.056-b)/(.056+l)),H=$(N),te=xr(Math.abs(M)/r),X=H*Z;S.array[A]=C*(1+.05*X),S.array[A+1]=b+X*te*(.63*Math.abs(M)+.343*l*H),S.array[A+2]=M+P*(X*(.079+l*.73)+.089*Math.max(0,a-1)*H*vc(xr((.069-b)/.057)))*Math.min(1,Math.abs(M)/(.54*r))}y.refresh()}}}}function Np(i,{fit:e,colors:t}){let{shoulder:n,depth:s}=e,r=Array.from({length:16},(c,l)=>l/15),o=hu(t.scarf,t.cloth,"borderedDiamonds"),a=Dp(i,"Mantle",36,r,o,16,(c,l)=>{let h=c*2-1,u=de(h*14+.48*$(l*3+h))+.34*$(24*h+l),d=1-Math.exp(-l*19),m=n*(.66+.18*d+.17*l)+.092*l;return[h*m,.639-l*(.834-.072*h*h)+.009*u*l,-s*(1.056+.234*d-.179*h*h)-.052*l-.019*u*d,.8+.16*u+.086*l]});return(c,l,h,u)=>{let{pos:d,rest:m}=a;for(let g=0;g<r.length;g++){let x=r[g],p=x*x,f=.085+.23*l+.21*h+.048*$(2.6*c-4*x)+.061*l*de(u*2-4*x);for(let _=0;_<=36;_++){let v=(g*37+_)*3,y=$(c*3+_*.34-x*4);d.array[v]=m[v]+p*(.031*$(c*1.77-x*4)+l*.056*$(u-3*x)),d.array[v+1]=m[v+1]+p*(f*f*.56+.012*y),d.array[v+2]=m[v+2]-p*(f+.039*y)}}a.refresh()}}function ry(i,{fit:e}){let{waist:t,depth:n}=e;wt(i,di,[[.066,t*1.108,n*1.031,0,0,.7],[.078,t*1.124,n*1.05],[.125,t*1.114,n*1.041],[.134,t*1.095,n*1.041,0,0,1.3]],18);let s=fe(i,-.012,.099,n*1.066,-.054);s.scale.setScalar(.834);for(let r of[-1,1])me(s,$t,0,r*.029,0,.092,.011,.012),me(s,$t,r*.042,0,0,.012,.059,.012),me(s,r>0?Ji:ln,r*.071,0,-.009,.01,.062,.019);me(s,Ji,.024,0,.009,.044,.007,.008);for(let r=0;r<3;r++){let o=.46+.122*r;he(i,$t,$(o)*t*1.124,.106,de(o)*n*1.055,.0058)}}function oy(i,{fit:e,look:t}){let{waist:n,shoulder:s,depth:r}=e,o=n+.054,a=r*.741;for(let l of[-1,1]){let h=t.form&&l>0?.035:0,u=[[-s*.679,.59,r*.756],[-s*.51,.452,r*.994+h],[-s*.21,.361,r*1.14+h],[-.003,.298,r*1.15+h*.48],[n*.41,.223,r*1.126],[n*.748,.163,r*1.055],...l>0?[[o-.026,.122,a+.019],[o+.009,.087,a+.014]]:[[n*.952,.128,r*.58],[n*1.104,.108,r*.29],[n*1.122,.097,-r*.17],[o-.012,.074,-a+.032]]];$i(i,ln,u.map(([d,m,g],x)=>[-1,-.84,.84,1].map((p,f)=>[d+p*(x>5?.009:.021)*e.arm**.32,m+p*(x>5?.021:.014)*e.arm**.32,(g+(f===1||f===2?.017:.014)-(l<0?.019:0))*l,[.41,.94,.76,.35][f]])))}let c=fe(i,o,-.007,a,1.196);c.rotation.z=.19,c.scale.set(.744*e.arm**.37,1.072,.75*e.arm**.44);for(let l=-4;l<=4;l++)me(c,yt(ln,1.71),l*.021,.011,.077-.017*Math.abs(l/4)**1.7,.009,.003,.004);for(let l of[-.024,.024])me(c,$t,l,.119,.034,.005,.055,.008);for(let l of[.092,.147])me(c,Ji,0,l,.034,.051,.006,.008);me(c,ln,0,.12,.027,.043,.062,.014),c.rotation.x=-.066,wt(c,di,[[-.104,.086,.038],[-.087,.121,.057],[.058,.117,.057],[.089,.105,.041]],10),wt(c,ln,[[-.013,.106,.048,0,.021,.7],[.012,.125,.057,0,.019],[.084,.121,.055,0,.016,1.12],[.101,.104,.044,0,.004]],10),me(c,di,0,-.019,.076,.041,.11,.014),me(c,$t,0,-.026,.084,.038,.031,.009),me(c,Ji,0,-.023,.088,.025,.014,.006);for(let l of[-1,1])he(c,$t,l*.089,.017,.058,.006)}function ay(i,{colors:e,fit:t,look:n,clothing:s}){let{cloth:r,skin:o}=e,{arm:a,waist:c,shoulder:l,depth:h,neck:u}=t;if(wt(i,r,[[.081,c*.98,h*.964,0,0,.64],[.125,c*1.072,h*1.032,0,0,.66],[.158,c*1.18,h*1.11,0,0,1.045],[.198,c*1.092,h*1.074],[.248,c*1.039,h*1.035],[.341,l*.918,h*1.099,0,.01],[.424,l,h*1.126,0,n.form?.028:.008],[.512,l*1.036,h],[.572,l*.886,h*.836,0,-.003,.9],s.neck?[.612,.107,.101,0,-.002,.74]:[.608,.104*t.head,.09*t.head,0,-.006,.8]],18,([d,m,g,x],p,f,_)=>{let v=[0,0,1,.882,.81,.54,.36,.23,.3,0][f],y=$(7*p+f*1.12)*.084+$(5*p-f*.42)*.066;return[d*(1+v*y),m+v*($(p*3+f)*.026+de(p*5)*.016),g*(1+v*y),x*(1+v*y*2.82)*(f===7?.7:f===6?.86:1)]}),wt(i,o,[[.537,.102,.098,0,0,.71],[.608,.106*t.head,.092*t.head,0,-.006,.86],[.65+u,.085*t.head,.085*t.head,-.014,.013,.56],[.705+u,.08*t.head,.085*t.head,-.014,.014,.51]],12,([d,m,g,x],p,f)=>[d,m,g,x*(.91+.14*de(4*p+f*.65))]),s.top==="apron"){let d=[[.086,c*.854,h*1.047],[.154,c*.921,h*1.117],[.251,c*.866,h*1.183],[.435,l*.55,h*1.157],[.473,l*.49,h*1.136]];$i(i,ln,d.map(([m,g,x])=>[-1,-.54,0,.54,1].map(p=>[p*g,m,x*(1-.285*p*p)+(m<.2?.006:n.form?.042:.014)])));for(let m of[-1,1])kt(i,di,[[m*l*.475,.426,h*1.022+(n.form?.044:.018),.021,.009],[m*l*.52,.515,h*.935,.021,.008],[m*l*.55,.573,h*.71,.021,.008],[m*l*.56,.604,0,.021,.009],[m*l*.55,.573,-h*.75,.021,.009],[m*l*.52,.51,-h*.93,.021,.009],[m*l*.503,.404,-h*1.026,.021,.009],[m*c*.651,.251,-h*.91,.021,.009],[m*c*.722,.108,-h*.847,.021,.009]]),he(i,$t,m*l*.375,.447,h*.977+(n.form?.048:.029),.009)}}function ly(i,{fit:e,colors:t,clothing:n}){let{shoulder:s,depth:r}=e,{scarf:o}=t;wt(i,yt(o,.92),[[.518,s*.79,r*1.07,0,-.015,.52],[.565,s*.941,r*1.194,0,-.012,.87],[.617,s*.901,r*1.183,0,-.015,.93],[.641,s*.74,r*1.052,0,-.006,1.06],[.642,.089*e.head,.094*e.head,0,-.002,.81]],20,([u,d,m,g],x,p)=>[u,d-.021*de(x)+.009*$(3*x+p*.5),m,g]);let a=n.neck==="sash"?.62:1,c=[[.63,.063,.01,.5],[.88,.153,.022,.61],[1,.169,.018,.74],[1.04,.133,.02,1.11],[.989,.109,.003,.86],[.968,.116,-.031,.52],[1.017,.079,-.04,.93],[.936,.049,-.04,1.16],[.834,.045,-.023,.82],[.821,.023,.018,.92],[.776,.005,.018,1.17],[.69,.003,.01,.79],[0,.032,0,.49],[0,.086,0,.47]].map(([u,d,m,g],x)=>Array.from({length:24},(p,f)=>{let _=f*tt/24,v=$(_),y=de(_),T=Math.max(0,y),S=Math.max(0,-y),A=$(5*_+x*.31)*.029+.032*de(3*_+x*.5),C=u*(1+A),M=.642+.041*v**6+.046*S+.014*$(3*_+.25)+.009*de(6*_)+m*v*T*1.43-d*a*(.376+.82*T**3),P=u?s*C*1.067:e.head*.078,L=u?r*C*(1.364+.063*T):e.head*.079;return[v*P,M,y*L,g*(.938+A*2)]}));if(gr(i,o,[...c,c[0]],{cap:!1}),n.neck==="shawl")for(let u of[-1,1])$i(i,yt(o,u===1?.96:.68),[0,.17,.45,.78,1].map(d=>[-1,-.64,-.21,.25,.74,1].map((m,g)=>[s*(.731+d*.209)+(.009+.056*d)*m+u*.022*d,.563-d*(u===1?.185:.231)+.008*m,r*(1.024-.134*d)+.003+.063*Math.min(1,3*d)+d*(u*.018+.025*de(6*m+.91*d)),[.73,1.09,.9,.64,.96,.77][g]])));let l=fe(i,s*.754,.563,r*1.082+.037,.747);he(i,yt(o,.844),s*.674,.567,r*.924,.053,.045,.039,!0);let h=ot(s/.29,.78,1.17);l.scale.set(h,h,h*.72),l.rotation.x=-.245,he(l,di,0,0,0,.054,.057,.024,!0),he(l,$t,0,0,.008,.049,.052,.025,!0),he(l,Ji,-.004,.004,.018,.039,.041,.022,!0),he(l,$t,-.004,.002,.021,.033,.035,.022,!0);for(let u=0;u<10;u++)he(l,Ji,.024*$(u*tt/10),.024*de(u*tt/10),.037,.003)}function Fp(i,e){let{clothing:t,colors:n,fit:s}=e;if(Jn(i,t.top,o=>{ay(o,e),ry(o,e),t.bag&&oy(o,e),t.neck&&ly(o,e)}),t.neck==="mantle")return Np(i,e);if(!t.neck)return()=>{};let r=fe(i,s.shoulder*.55,.617,-s.depth*.99);return Jn(r,"Scarf ends",o=>{for(let a of[1,-1]){let c=[0,.22,.63,.87,1].map(l=>[-1,-.64,-.18,.27,.74,1].map((h,u)=>[(.045+.013*l)*h-.057*l+a*.017*l,-l*(a===1?.224:.183)-.022*h*l,-.008-.082*l+.019*de(h*6+l)+a*.012,u%2?.81:1]));$i(o,yt(n.scarf,a>0?.71:1.04),c)}}),(o,a,c,l,h)=>{r.rotation.x=.068+.159*a+.241*c+.044*$(o*3.2+l)*(.45+.55*a),r.rotation.z=.044*h*a}}var bc=1.483,Mc=2.686,kp=10,Wt=(i,e,t)=>i+(e-i)*t,Sc=i=>i*i*(3-2*i),da=i=>ot(i,0,1),wc=(i,e,t)=>Sc(da((i-e)/(t-e)));function cy(i,e,t){let n=Wt(.586*bc,.305*Mc,e),s=n/t,r=Wt(.341,.309,e),o=Wt(.75,.637,e),a=Wt(-.199,-.079,e),c=.551/t-.096*e*(1-e),l=8*e,h,u,d;if(i<s){let m=i/s,g=da((i-c)/(s-c));h=a*(1-wc(m,0,.182))+o*Sc(g)-l*(s-c)*g*g*(1-g);let x=h>0?.218:-.084;d=ji*de(h)+x*$(h),u=r-i*t+x*(1-de(h))+ji*$(h)}else{let m=(i-s)/(1-s),g=r-n+.218*(1-de(o))+ji*$(o),x=r-.084*(1-de(a))+ji*$(a),p=t*(1-s);u=Wt(g,x,Sc(m))-p*m*(m-1)*(2*m-1);let f=(m*(1-m))**2,_=4.15*(2*m-1)+.38,v=23*m**14;u-=e*f*(_+v);let y=ji*de(o)+.218*$(o),T=ji*de(a)-.084*$(a);d=Wt(y,T,Sc(m))+Wt(.041,.237,e)*$(Ue*m)**2*(1.33-.97*m)+e*.078*$(Ue*da((m-.625)/.375))**2,h=o+Wt(.044,.59,e)*$(Ue*da(m*1.81))**2,h=Wt(h,a,wc(m,.21,.884));let S=l*(1-s)*m*(1-m)**8;h+=S,d+=S*(.218*de(o)-ji*$(o)),u+=S*y}return{z:u,y:d,roll:h}}function hy(i,e){let t=ot(Math.hypot(i,e),.08,Ki+Rs-1e-5),n=Math.acos(ot((t*t+Ki*Ki-Rs*Rs)/(2*t*Ki),-1,1)),s=Math.acos(ot((t*t-Ki*Ki-Rs*Rs)/(2*Ki*Rs),-1,1)),r=-Math.atan2(e,i)-n;return{hip:r,knee:s,ankle:-r-s}}function Op({pelvis:i,torso:e,head:t,eyes:n,tail:s,arms:r,legs:o,drape:a,fit:c},l){let h=n.scale.y,{phase:u=.18,blend:d=0,run:m=0,raise:g=0}=l;return function(p,f,_=0,v=!1,y=!1){let T=(p+.28*$(p*1.47)+15.6)%3.9;n.scale.y=h*(1-.97*wc(T,1.72,1.8)*(1-wc(T,1.81,1.939)));let S=f>0?_/f:0,A=1-Math.exp(-f*(S>.01?14:11));d+=(da(S/.84)-d)*A;let C=Wt(bc,Mc,m);m+=(Number(v)-m)*(1-Math.exp(-kp*f)),g+=(Number(y)-g)*(1-Math.exp(-f*8));let b=Wt(bc,Mc,m),M=v?Mc:bc,P=(_+S*Math.log(b/C)/kp)/M;u=(u+P/c.height)%1;let L=d,O=m*L,N=1-L,Z=u*tt,H=$(p*2.2),te=$(Z-.162),X=de(Z-.21),se=Wt(.078,.113,m)*X*L,ue=Wt(.029,.014,m)*te*L+N*(.011+.004*$(p*1.17)),D=Wt(.918+.0028*H,Wt(.875-.025*de(2*Z-.37),.855-.027*de(2*Z-1.41),m),L);for(let k of o){let{a:ne}=k,le=(u+(ne===1?.5:0))%1,be=cy(le,m,b),q=Wt(.032*ne,be.z,L)+$(se)*k.hip.position.x,Y=Wt(ji,be.y,L),pe=-ue+ne*(N*(.045+c.arm*.058)-L*.014),Ne=D-Y,Ce=hy(Math.hypot(Ne,pe),q),{hip:Ve,knee:re,foot:R}=k;Ve.rotation.order="ZXY",Ve.rotation.set(Ce.hip,0,Math.atan2(pe,Ne)),re.rotation.x=Ce.knee,R.rotation.set(Ce.ankle+be.roll*L,ne*(.069+.355*N)-se,-Ve.rotation.z)}i.position.set(ue,D,0),i.rotation.y=se,e.rotation.set(.015+.061*L+.146*O+.008*H*N,-se*2.06-.041*N+.017*$(p*1.04),-.022*te*L-.012*N),t.rotation.set(-.036-.131*N-.061*L-.109*O+.016*de(p*1.94)*N,se*.945+.076*N*$(p*.8)-.094*N,.201*N+.017*te*L),s(p,L,O,Z,te);for(let{a:k,joint:ne,fore:le,wrist:be}of r){let q=k*de(Z-.3),Y=.38*L+.264*O,pe=c.arm>1.3?.39:c.arm<.75?.263:.307;ne.rotation.set(.162+.023*L+.316*O-q*Y,k*(-.092-.13*O),k*(pe+.02*N*H-.026*q*L)),le.rotation.set(-.324-.206*L-.801*O-.149*q*L+.026*H*N,0,-k*(.04+.116*N)),be.rotation.set(.037+.055*L*q,k*.318,-k*(.057+.018*H)),k===-1&&g>.001&&(ne.rotation.z=Wt(ne.rotation.z,-1.1,g),ne.rotation.x=Wt(ne.rotation.x,-.42,g),le.rotation.z=Wt(le.rotation.z,-1.42+.21*$(p*9),g))}Object.assign(l,{phase:u,blend:d,run:m,raise:g}),a(-o[0].hip.rotation.x,-o[1].hip.rotation.x)}}function Qi(i,e={},{ground:t=!0,motion:n={}}={}){let s=mf(e),{fit:r}=s,o=fe(i),a=fe(o),c=fe(a),l=fe(c);a.scale.setScalar(r.height),l.scale.y=r.torso;let h=fe(l,-.014,.626+r.neck+.148*r.head,.031);h.scale.y=r.cranium;let u=fe(h);u.name="Lids",h.name="Head",h.userData.unit=r.head*.001,Jn(h,"Portrait",f=>{Cp(f,s,u),Rp(f,s)}),nt(u);let d=Fp(l,s),m=Up(c,s),g=[-1,1].map(f=>Ip(l,f,s)),x=[-1,1].map(f=>Pp(c,f,s));t&&ao(o,0,.018,0,1.032,.559);let p=Op({pelvis:c,torso:l,head:h,eyes:u,arms:g,legs:x,drape:m,tail:d,fit:r},n);return p(0,0),{root:o,motion:n,animate:p,reachForward(f){for(let{a:_,joint:v,fore:y,wrist:T}of g)v.rotation.x=-.5*f,v.rotation.z=_*(.12-.36*f),y.rotation.x=-.32-.87*f,T.rotation.z=_*1.3*f},coverEars(f){for(let{a:_,joint:v,fore:y,wrist:T}of g){let S=Ye(0,-1,0),A=v.quaternion.clone(),C=A.clone().setFromUnitVectors(S,Ye(.165*_,-.022,.27).normalize()),b=A.clone().setFromUnitVectors(S,Ye(-.174*_,.174,-.173).normalize()),M=A.clone().setFromUnitVectors(S,Ye(-.29*_,.87,-.36).normalize());v.quaternion.slerp(C,f),y.quaternion.slerp(C.invert().multiply(b),f),T.quaternion.slerp(b.invert().multiply(M),f)}},height:r.height*(.92+l.scale.y*(h.position.y+r.head*.239)),sockets:{head:h,torso:l,pelvis:c,rightHand:g[0].wrist,leftHand:g[1].wrist,rightFoot:x[0].foot,leftFoot:x[1].foot}}}function Bp(){let i=new Vi,e=new Wi(-1,1,1,-1,.1,25),t=document.createElement("canvas");t.width=t.height=768;let n=t.getContext("2d"),s=n.createRadialGradient(301,270,19,330,328,612);s.addColorStop(0,"#f6e2d1"),s.addColorStop(.67,"#e5cab6"),s.addColorStop(1,"#c59e89"),n.fillStyle=s,n.fillRect(0,0,768,768),i.background=new ai(t),i.background.colorSpace=Nt;let r=new ci("#fff0da",2.84);r.position.set(2.37,5.3,5.4),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-2.65,right:2.65,top:2.6,bottom:-2,near:1,far:15}),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-26e-5,r.shadow.normalBias=.0045;let o=new ci("#ffd39e",2.41);o.position.set(-3,4,-4),i.add(r,o,new Gi("#f8f5ff","#f1b891",1.61));let a=new Mt(new mn(16,16),new Yo({opacity:.222,color:"#744b32",depthWrite:!1}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a);let c=1,l=new Mt(new sr(.439,.467,64),new Ft({color:11032366,side:Ot}));l.rotation.x=-Math.PI/2,l.scale.y=1.36,i.add(l);let h=1.29;function u(m){let g=e.left+m/innerWidth*(e.right-e.left),x=1+Math.round(g/h);if(x>=0&&x<=2)return x}function d(m,g,x,p,f){l.visible=f!==void 0,l.visible&&l.position.set((f-1)*h,.009,0);let _=innerWidth,v=innerHeight,y=document.getElementById("editor").getBoundingClientRect(),T=y.width>_*.74?_:y.left,S=document.getElementById("preview").getBoundingClientRect().top;c+=(1-Math.exp(-18*p))*(x-c);let A=Math.min(S/(g+.263),T/(l.visible?4.05:1.84))/c,C=ot(1-c,0,.74)*g*.522,b=g*.5+C;e.left=-.5*T/A,e.right=e.left+_/A,e.top=S*.5/A,e.bottom=e.top-v/A,e.position.set(0,b+.478,6),e.lookAt(Ye(0,b,0)),e.updateProjectionMatrix(),m.render(i,e)}return{scene:i,render:d,spacing:h,pickBuild:u}}function zp(i){let{west:e,east:t,north:n,south:s}=Rn,r=t-e,o=s-n,a=52,c=document.createElement("canvas");c.width=r*a,c.height=o*a;let l=c.getContext("2d"),h=en(774),u=x=>x[Math.floor(h()*x.length)];l.scale(a,a),l.translate(-e,-n),l.fillStyle="#b79570",l.fillRect(e,n,r,o);for(let x=0;x<56;x++){let p=n+x*.75;for(let f=e-h();f<t;){let _=.65+Math.floor(h()*5)*.18,v=.038+h()*.086,y=f+_-.01,T=p+.74,S=new Path2D;S.moveTo(f+v,p+.009),S.lineTo(y-.052,p+.006),S.lineTo(y,p+v*.42),S.lineTo(y-.007,T-.054),S.lineTo(y-.071,T),S.lineTo(f+.049,T-.002),S.lineTo(f+.008,T-v),S.lineTo(f+.004,p+v),S.closePath(),l.fillStyle=u(["#e1c095","#eccfa3","#ddbe96","#e7c9a3","#dbbb94","#debc98","#ebc69a"]),l.fill(S),l.save(),l.clip(S),l.fillStyle="#fff4d496",l.fillRect(f,p,_,.023),l.fillStyle="#6f43242b",l.fillRect(f,T-.018,_,.04),l.fillStyle="#fff9e723",l.fillRect(f,p,.033,.75);for(let A=0;A<9;A++)l.fillStyle=A%3?"#8d623414":"#f9ebc742",l.fillRect(f+h()*_,p+h()*.75,h()*.087,.016+h()*.026);h()<.09&&(l.beginPath(),l.moveTo(f,p+.39),l.lineTo(f+.21,p+.3),l.lineTo(f+.24,p+.17),l.lineTo(f+.45,p),l.strokeStyle="#86613e89",l.lineWidth=.012,l.stroke()),l.restore(),f+=_}}l.lineJoin=l.lineCap="round";for(let x of wa){l.beginPath();for(let p of x)l.lineTo(...p);for(let[p,f]of[[2.68,"#ae653839"],[2.47,"#fff4c26b"],[2.29,"#9a5a3345"],[2.13,"#fff3ce80"]])l.lineWidth=p,l.strokeStyle=f,l.stroke()}for(let[x,p,f]of[[14.5,0,3.41],[2.189,1.484,2.06],[14.5,-15.3,3.01]]){l.beginPath(),l.arc(x,p,f,0,tt),l.fillStyle="#e9d5b27d",l.fill();for(let[_,v]of[[.31,"#eee0bbb0"],[.217,"#9c4b36a8"],[.144,"#ebd2a4"],[.1,"#427074bd"]])l.lineWidth=_,l.strokeStyle=v,l.stroke();l.setLineDash([.019,.114]),l.lineWidth=.276,l.strokeStyle="#efddbea8",l.stroke(),l.setLineDash([])}let d=(x,p,f,_)=>{let v=l.createRadialGradient(x,p,0,x,p,f);v.addColorStop(0,_),v.addColorStop(1,"transparent"),l.fillStyle=v,l.fillRect(x-f,p-f,2*f,2*f)};for(let x=0;x<160;x++)d(e+r*h(),n+o*h(),.55+h()*2,x%3?"#a9794928":"#fff0c476");for(let[x,p,f,_]of[[-2,-15,3.65,7.8],[-1.72,13.95,3.84,7],[29.5,17,4,5],[30,-20,5,3],[14.5,-21,4,3.5]]){l.save(),l.translate(x,p),l.scale(f,_),d(0,0,1.26,"#9d9148");for(let v=0;v<420;v++){let y=h()*tt,T=h()**.6;d(Math.cos(y)*T,Math.sin(y)*T,.064+h()*.154,u(["#87904ece","#b8985ac6","#c9ad68dd","#9e994cca"]))}l.restore()}let m=new ai(c);m.colorSpace=Nt,m.anisotropy=4;let g=Yn(i,new mn(r,o),new li({map:m,roughness:.99}),(e+t)/2,0,(n+s)/2);return g.rotation.x=-Math.PI/2,g.castShadow=!1,g}function uu(i,e){let t=fe(i);he(t,e,0,0,0,.061,.086,.183,!0),he(t,"#ffe8ad",0,-.028,.024,.058,.066,.146);for(let n of[-1,1])he(t,"#253541",n*.048,.02,.09,.012),he(t,e,0,.037*n,-.184,.029,.04,.074).rotation.x=.68*n;return nt(t)}function fy(i,e){let t=[];for(let[r,o]of Object.entries(zt)){let[a,c]=o.point,l=fe(i,a,0,c);e(r,l,{name:o.name,verb:"Fish",landing:o.landing,examine:Lt[o.catch].name+" water. Watch for the gull."},["fish"]);let h=new Ft({color:12515565}),u=[0,1].map(()=>{let g=new Mt(new qo(.68,.016,5,48),h);return g.rotation.x=-Ue/2,l.add(g),g}),d=new Mt(new ir(.72,26),new Ft({visible:!1}));d.rotation.x=-Ue/2,l.add(d);let m=["#3a90a8","#ec9357","#84c7be"].map(g=>uu(l,g));t.push((g,x)=>{l.position.y=_c(a,c,g)+.055,h.color.set(x===r?16771236:11725795),u.forEach((p,f)=>{let _=(.46*g+.5*f)%1;p.scale.setScalar(.42+_*.78),p.position.y=.046*(1-_)}),m.forEach((p,f)=>{let _=g*1.9+f*2.08;p.position.set(.42*$(_),.26*Math.max(0,$(_*1.5))-.059,-.39*de(_)),p.rotation.set(-.65*de(_*1.5),Ue/2-_,0,"YXZ")})})}let n=fe(i);he(n,"#fff4d8",0,0,0,.084,.089,.21,!0),he(n,"#fffeef",0,.067,.154,.073,.071,.088,!0),Ke(n,"#e5952f",[0,.064,.228],[0,.05,.299],.03,.004),nt(n);let s=[-1,1].map(r=>{let o=fe(n);return Ke(o,"#efe9d5",[0,0,0],[r*.22,.08,0],.076,.045),Ke(o,"#45424a",[r*.22,.08,0],[r*.46,.02,-.108],.05,.001),nt(o)});return(r,o)=>{let a=vo(o),[c,l]=zt[a].point;t.forEach(h=>h(r,a)),n.position.set(c+.59*$(r*1.7),.65+.16*$(r*2.5),l+.59*de(r*1.7)),n.rotation.y=Ue/2+r*1.7,s.forEach((h,u)=>h.rotation.z=(u?1:-1)*(.3+.56*$(8*r)))}}function dy(i,e,t){let r=fe(i,-2.94,0,-1.07);Ae(r,"#87634f",0,.19,0,.395,.38,.47,14);for(let a=0;a<12;a++){let c=a*tt/12;me(r,a%2?"#b48663":"#c29879",$(c)*.421,.201,de(c)*.421,.207,.254,.073).rotation.y=c}Ae(r,"#543b32",0,.104,0,.463,.038,.463,12),Ae(r,"#502e21",0,.383,0,.415,.035);for(let a=0;a<16;a++){let c=tt*a/16;me(r,["#c87e54","#aa5534","#dc9263"][a%3],$(c)*.443,.409,de(c)*.443,.167,.125,.109).rotation.y=c,he(r,a%2?"#b44220":"#f18d22",$(c)*.246,.411,de(c)*.246,.1,.073,.1)}for(let a=-3;a<=3;a++)me(r,"#3e3030",a*.101,.52,0,.022,.024,.99-Math.abs(a)*.067);for(let a of[-1,1])me(r,"#58433b",0,.506,a*.307,.786,.035,.031);nt(r),ao(r,0,.017,0,1.7);let o=Array.from({length:7},(a,c)=>{let l=new Mt(new Xo(.077,.32,5),new Ft({color:c%2?16764488:16742179}));return l.position.set(.234*$(4*c),.546,.194*de(4*c)),r.add(l),l});return e("hearth",r,{name:"Quayside grill",verb:"Cook at",landing:[-2.04,-.94],examine:"Still hot. By long custom, the last cook cleans it."},["cook"]),t.push([-2.94,-1.07,.53]),a=>o.forEach((c,l)=>{c.scale.y=.73+.34*$(a*7+l*12)+.22*de(a*13+l),c.position.y=.39+.152*c.scale.y,c.rotation.z=.19*de(a*7+l)})}function py(i,e){let t=fe(i,-1.83,0,3.44);Ae(t,"#b84f31",0,.081,0,.128,.142,.23),Ae(t,"#ffd487",0,.16,0,.235,.033),Ae(t,"#77351d",0,.18,0,.198,.01),nt(t);let n=uu(t,"#70a7b2");n.position.y=.218,n.rotation.y=.88,e("bowl",t,{name:"The cat\u2019s bowl",verb:"Feed at",landing:[-1.25,3.33],examine:"An old soup bowl. Someone\u2019s scratched a fish into the bottom."},["feed"]);let s=fe(i,-3.21,0,3.97);for(let o=0;o<3;o++)Ke(s,"#7d4a2c",[$(o*2.1)*.213,0,de(o*2.1)*.213],[$(o*2.1)*.149,.427,de(o*2.1)*.149],.037);Ae(s,"#b7773d",0,.441,0,.274,.074),nt(s);let r=fe(i,-2.62,0,2.917);he(r,"#b76132",0,.17,0,.187,.199,.187,!0),Ae(r,"#f4bb76",0,.337,0,.111,.049,.136),Ae(r,"#986034",0,.365,0,.121,.01);for(let o=0;o<6;o++)Ae(r,"#ffce54",$(4*o)*.053,.381+o*.004,de(4*o)*.071,.033,.011);return nt(r),o=>{n.visible=["jar","hired"].includes(o.breakfast),s.visible=o.breakfast==="hired",r.visible=o.breakfast==="jar"}}function my(i,e){let t=fe();he(t,"#ae6330",0,.131,0,.173,.152,.173,!0),Ae(t,"#e9b15e",0,.28,0,.057,.082,.12),Ae(t,"#664129",0,.244,0,.081,.031),Ae(t,"#f4c25f",0,.326,0,.096,.016),nt(t);let n=Array.from({length:28},(s,r)=>{let o=t.clone();return i.add(o),o.visible=!1,e("drop"+r,o,{verb:"Take",index:r,reach:.64},["pickup"])});return s=>n.forEach((r,o)=>{let a=s.ground[o];if(r.root.visible=!!a,!a)return;let c=Lt[a.id];r.name=c.name+(a.qty>1?" \xD7 "+a.qty:""),r.examine=c.about,r.point=a.point.slice(),r.root.position.set(r.point[0],.05*(o%4),r.point[1])})}function gy(i){let e=Ye(0,1,0);function t(h,u,d){let m=d.clone().sub(u);h.position.copy(u),h.scale.y=m.length(),h.quaternion.setFromUnitVectors(e,m.normalize())}let n=fe(i),s=fe(i),r=fe(i);Ae(n,"#bc823d",0,.47,0,.021,1.16,.008);for(let h=0;h<4;h++)Ae(n,"#483429",0,.23*h,0,.023-h*.003,.026);Ae(s,"#ffedb8",0,.5,0,.005,1),Ae(r,"#794122",0,.5,0,.014,1),nt(n),nt(s),nt(r);let o=fe(i);he(o,"#be3e29",0,.02,0,.057,.098,.057),Ae(o,"#fff2c2",0,.04,0,.059,.04),nt(o);let a=uu(i,"#ee9859"),c=fe(i);Ke(c,"#93562c",[0,0,-.225],[0,0,.225],.01);for(let h=-1;h<=1;h++)he(c,"#d45c3d",0,0,.114*h,.073,.059,.054,!0),Ae(c,"#f7a163",0,.036,.114*h,.054,.027,.061,9);nt(c);let l=fe(i);for(let h=0;h<12;h++){let u=tt*h/12,d=m=>[.43*$(m),0,.43*de(m)];Ke(l,"#e9c185",d(u),d(u+tt/12),.013),Ke(l,"#e1d0a7",[0,.24,0],d(u),.006),Ke(l,"#e1d0a7",d(u),d(u+tt/3),.005),he(l,"#754d34",...d(u),.026)}return nt(l),(h,u,d,m)=>{let g=!!u?.spot;if(n.visible=g&&u.tool==="rod",l.visible=g&&u.tool==="net",s.visible=g,o.visible=g&&!l.visible,r.visible=!!u&&!g,c.visible=u?.dish==="skewer",a.visible=r.visible&&!c.visible,!u)return;let x=Math.max(0,1-6*Math.min(1-m,m))**2;h.reachForward(.66+.24*x+.032*$(d*4));let p=h.sockets.rightHand.getWorldPosition(Ye());if(g){let[f,_]=zt[u.spot].point,v=Ye(f+.12*$(d),_c(f,_,d)+.041,_+.109*de(d)),y=p;if(n.visible&&(y=p.clone().lerp(v,.68),y.y=p.y+.34+x*.49,t(n,p,y)),v.lerp(y,x*.84),l.visible){let T=1-.74*x;l.scale.set(T,1,T),l.position.copy(v),l.position.y-=.02+.17*x,v.y=l.position.y+.24}o.position.copy(v),t(s,y,v)}else{let f=Ye(-2.94,.667+x*.164,-1.07);t(r,p,f);let _=c.visible?c:a;_.position.copy(f),_.rotation.set(d*2,Ue/2,.14)}}}function Vp(i,e,t,n){let s=fy(i,e),r=dy(i,e,n),o=gy(i),a=py(i,e),c=my(i,e);for(let u of["fruit","fish"])t.get(u).verbs.unshift("trade");t.get("counter").verbs.push("trade");let l=t.get("cat"),h=l.examine;return{fed:!1,sync(u){a(u),c(u),this.fed=["jar","hired"].includes(u.breakfast),l.examine=this.fed?"He checks the bowl for a second sardine. Then he checks again.":h},update(u,d,m,g,x){s(u,d.tick),r(u),o(m,g,u,x)}}}var pi="#efd6ad",cn="#cf9852",Tc="#b33421",On="#ffd071",Ps="#713e2c",Is="#256461",[uo,yr]=jn,_r=i=>i*i*(3-2*i);function xy(i,e,t,n){let s=fe(i,uo,0,yr);for(let a of[-1.8,1.8]){e.push([a+uo,yr,.59]);for(let[c,l,h,u]of[[.12,.82,.24,cn],[.31,.69,.15,pi],[.48,.56,.2,Is],[2.72,.55,.13,Is],[2.84,.68,.13,pi],[2.94,.79,.09,cn]])me(s,u,a,c,0,l,h,l);Ae(s,pi,a,1.6,0,.286,2.17,.238,12);for(let c=0;c<12;c++){let l=c*Ue/6;Ke(s,"#ffeac6",[a+.267*de(l),.57,.267*$(l)],[a+.226*de(l),2.66,.226*$(l)],.03,.024)}for(let c of[.59,.66,2.56,2.65])Ae(s,cn,a,c,0,c<1?.3:.265,.055)}for(let a=-6;a<=6;a++){let c=a===0,l=(x,p,f)=>{let _=(a+x*.5)*.156,v=1.99+p*(c?.315:.2105);return[v*$(_),1.78+v*de(_),f*(c?.34:.27)]},h=x=>[l(-1,-1,x),l(1,-1,x),l(1,1,x),l(-1,1,x)],u=h(1),d=h(-1),m=[],g=(x,p,f,_)=>m.push(x,p,f,x,f,_);g(...u),g(...d.slice().reverse());for(let x=0;x<4;x++){if(!c&&(x===1&&a<6||x===3&&a>-6))continue;let p=(x+1)%4;g(u[p],u[x],d[x],d[p])}St(s,c?cn:a%2?"#e5be91":pi,m)}me(s,Ps,0,3.04,0,4,.116,.27),me(s,Is,0,3.14,0,4.12,.098,.33),me(s,On,0,3.16,.17,4.1,.025,.022),he(s,Is,0,3.78,.36,.226,.226,.047,!0);for(let a of[-1,1])for(let c=0;c<3;c++)he(s,On,a*(.19+c*.069),3.77+c*.063,.39,.129,.037,.026).rotation.z=a*.38;me(s,On,0,3.78,.417,.145,.145,.026).rotation.z=Ue/4;for(let a=-5;a<=5;a++){if(!a)continue;let c=a*.156;me(s,cn,1.996*$(c),1.78+1.996*de(c),.275,.061,.061,.024).rotation.z=Ue/4-c}nt(s);let r=[];for(let a=0;a<4;a++){let c=(a-1.5)*.685,l=fe(s,c,3.04,.09);Ae(l,Ps,0,-.163,0,.019,.33),he(l,On,0,-.28,0,.066),Es(l,"#c77626",[[-.66,.207],[-.595,.174],[-.56,.145],[-.37,.114],[-.326,.064]],16);for(let d of[-.64,-.6,-.389])Ae(l,On,0,d,0,d<-.62?.22:d<-.5?.185:.126,.027);Ae(l,Ps,0,-.665,0,.182,.02),he(l,cn,0,-.703,0,.056),nt(l);let h=fe(l);Ae(h,Tc,0,-.871,0,.018,.335),Ae(h,Tc,0,-1.05,0,.057,.142,.028),he(h,On,0,-.97,0,.049),nt(h);let u=fe(s,c,2.52,.09);for(let d of[-.03,.033])Ae(u,Is,0,d,0,.17,.066);me(u,On,0,0,.175,.076,.076,.02).rotation.z=Ue/4,nt(u),r.push({pendulum:l,wrap:u,cord:h})}let o=n("arch",s,{name:"Bell arch",examine:"Four bronze bells. Each cord runs through the eyes of the bells beside it.",verb:"Check",landing:Ri(.88,1.39),lines:["A salt-stiff cord hangs from each bell. Someone has tied a red tassel to the end."]},["inspect"],{bounds:new Un().setFromObject(s)});return t.push(o),r}function _y(i,e,t){let n=fe(i,uo-.32,0,yr-2.42);e.push([...Ri(-.32,-2.42),.87,.6]);for(let[r,o,a,c]of[[.1,1.5,.2,cn],[.58,1.19,.78,Is],[1,1.38,.11,cn],[1.1,1.48,.12,pi]])me(n,c,0,r,0,o,a,.61);me(n,On,0,.58,.32,.26,.26,.02).rotation.z=Ue/4,Ae(n,pi,0,1.35,0,.21,.375,.26),he(n,pi,0,1.64,0,.221,.261,.209,!0),he(n,cn,0,1.815,0,.36,.095,.28,!0),he(n,On,0,1.91,0,.19,.12,.18),he(n,cn,0,1.609,.209,.041,.07,.043);for(let r of[-1,1]){he(n,pi,.203*r,1.622,0,.041,.066,.045);for(let o=0;o<3;o++)he(n,On,r*(.29+o*.044),1.92+.064*o,0,.038,.133,.058).rotation.z=-r*.76;he(n,cn,r*.077,1.694,.194,.07,.015,.015);for(let o=0;o<4;o++)he(n,"#d2a371",r*(.04+o*.05),1.762-o*o*.014,.164-o*.021,.051,.064,.061);for(let o=0;o<4;o++)me(n,cn,r*(.265+o*.084),.584,.322,.045,.071,.024).rotation.z=.785}for(let r=0;r<7;r++)Ae(n,On,.33*de(r*1.83),1.165,.14+.086*$(r),.044,.014);let s=[];for(let r of[-1,1])he(n,pi,r*.247,1.94,0,.055,.18,.064).rotation.z=-r*.62,he(n,Ps,r*.077,1.65,.19,.024,.018,.016),he(n,Tc,r*.52,1.22,.09,.163,.086,.147);nt(n);for(let r of[-1,1]){let o=fe(n,r*.52,1.31,.09);he(o,"#ff9d25",0,.081,0,.066,.168,.065),he(o,"#fff39b",0,.047,.043,.047,.11,.046),nt(o),o.children[0].material=new Ft({vertexColors:!0}),s.push(o)}return t("hermes",n,{name:"Hermes of the market",examine:"Two oil lamps burn at the feet of a small, winged god.",verb:"Read",lines:["Ask in a whisper. Cover your ears. Beyond the arch the first voice you hear is mine."]},["inspect"],{landing:Ri(-1.49,-1.92)}),s}function yy(i,e,t){let n=fe(i,Qn[0],0,Qn[1],Ue);e.push([...Qn,1.63,.54]),me(n,Ps,0,.51,0,2.62,1,.52);for(let s=-6;s<=6;s++)me(n,s%2?"#9f5935":"#b16a37",s*.2,.51,.26,.185,.97,.046);me(n,cn,0,1.04,0,2.82,.099,.644);for(let s of[-1.24,1.24]){Ae(n,Ps,s,1.46,0,.061,2.92),he(n,On,s,2.94,0,.1);for(let r of[.16,.84,2.48])Ae(n,cn,s,r,0,.081,.08)}for(let s=-6;s<=6;s++){let r=s%2?Is:pi;me(n,r,s*.234,2.68,-.294,.234,.07,1.87).rotation.x=.254,me(n,r,s*.234,2.34,.61,.234,.239,.045),he(n,r,s*.234,2.222,.61,.118,.098,.025)}for(let s of[-.99,-.73,.58,.9]){let r=fe(n,s,1.1,.04);Es(r,s<0?Tc:Is,[[0,.078],[.18,.137],[.24,.06],[.31,.061]]),Ae(r,On,0,.31,0,.076,.032),Ae(r,pi,0,.165,0,.136,.027),Ae(r,"#592324",0,.327,0,.057,.01);for(let o of[-1,1])Ke(r,cn,[o*.069,.298,0],[o*.135,.178,0],.016)}for(let s=0;s<14;s++)he(n,s%2?"#683858":"#953752",-.483+.113*de(s*4),1.141+.057*$(s),.098+.095*$(s*3),.055);nt(n),t("counter",n,{name:"Wine bar",examine:"A notice on the counter reads \u2018Lease to let. See Damaris.\u2019",verb:"Inspect",landing:ei(.08,-.92),lines:["Two cups on the counter. One\u2019s still warm."]},["inspect"])}function Hp(i,e,t,n,s){let r=xy(i,e,t,n),o=_y(i,e,n);yy(i,e,n);let a=Qi(i,{build:0,style:0,outfit:1,hair:1,cloth:5,beard:0});a.root.scale.setScalar(.61),a.sockets.head.scale.setScalar(1.29),a.root.position.set(uo+3.01,0,yr+1.78),a.root.rotation.y=-1.54;let c=fe(i,uo+2.51,.85,yr+1.77);Ae(c,cn,0,0,0,.113,.161,.25);for(let p=0;p<12;p++)he(c,"#90334d",.148*de(p*2),.099+p*.005,.15*$(p*2),.073);nt(c);let l=fe(c);for(let p of[-.107,.107])for(let f of[-1,1])Ke(l,Ps,[p,-.85,f*.17],[p,-.055,-f*.119],.031);Ae(l,Ps,0,-.036,0,.226,.063),nt(l);let h=fe(c);for(let p of[-.036,.047])he(h,"#743557",p,0,0,.055,.069,.055,!0);nt(h);let u=p=>s.get(p);function d(p,f,_,v){let y=u(p);y.x=f,y.z=_,y.yaw=v,y.point=[f,_],y.root.position.set(f,0,_),y.root.rotation.y=v}function m(p,f=!1){let _=["sale","signed"].includes(p.stage),v=p.stage==="lease",y=Yt[p.stage];u("arch").verb=["ready","bells"].includes(p.stage)?"Tend":"Check",u("Bion").role=y?.role??"Quay porter",u("Bion").landing=_?ei(-.77,-.94):null,u("Damaris").landing=y?null:ei(.08,-.92),d("Damaris",...y?[-2.43,-3.99,-1.27]:[...ei(.04,.81),Ue]),u("Doros").root.visible=!0,u("Nikos").glance=0,u("Nikos").directed=!1,d("Bion",..._?[...ei(-.75,.75),Ue]:y?[-3.68,-3.94,1.25]:p.stage!=="offer"&&f?[...Ri(2.38,-.34),-.74]:[1.58,-2.74,-.37]),d("Nikos",...v?[...ei(1.28,-.95),-2]:y?[-5.013,-4.719,.9]:["public","figs"].includes(p.stage)?[...Ri(-.21,1.18),1.2]:[...Ri(-.15,-1.39),Ue]);let T=["public","figs"].includes(p.stage);d("Ione",...T?[...Ri(2.17,1.78),1.57]:[15.46,7.11,-2.479]),c.visible=a.root.visible=T,u("counter").examine=_?"The notice about the lease is gone. Someone has put out two clean cups.":"A faded price list is nailed to the counter.",u("Damaris").role=y?"Former landlady":"Landlady",u("counter").verb=v?"Witness lease at":_?"Visit":"Inspect",u("counter").landing=_?ei(-.77,-.94):ei(.08,-.92)}function g(p,f){let _=u("Nikos"),v=_.root.position;_.directed=!0,u("Doros").root.visible=!1;let y=ot((p-1.15)/2.44,0,1),T=ot((p-.28)/.83,0,1),S=yr-1.39+2.57*_r(y);_.root.rotation.y=Ue*(1-_r(T))+1.2*_r(ot((p-3.49)/.83,0,1)),_.animate(p,f,Math.abs(S-v.z)),v.z=S,_.point[1]=S,_.coverEars(_r(ot(p/.8,0,1))*(1-_r(ot((p-3.5)/.62,0,1))));let A=u("Ione");A.root.visible=c.visible=a.root.visible=!0,A.root.position.set(uo+2.17,0,yr+1.78),A.point=Ri(2.17,1.78),A.root.rotation.y=1.57,a.animate(p,f,0);let C=_r(ot((p-1.6)/.85,0,1)),b=_r(ot((p-3.1)/1.15,0,1));a.reachForward(1-C*.74+b*.42),A.reachForward(.15+b*.72),h.position.set(.26*(1-C)+.09*b,.17+.094*b-.154*(1-C),.072),A.sockets.head.rotation.x=.25,a.sockets.head.rotation.x=-.19}function x(p,f,_){for(let v of o)v.scale.y=1+.11*$(p*13+v.position.x);r.forEach(({pendulum:v,wrap:y,cord:T},S)=>{let A=!!(_&1<<S);y.visible=!A,v.rotation.z=A?.19*$(p*4.7+S*2):0,T.visible=A})}return{arrange:m,procession:g,animate:x,bells:r}}var Gp="#32303a",Ec="#9e422d",vr="#f0d19b";function Wp(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s);let r=new ai(n);return r.colorSpace=Nt,r.anisotropy=4,new li({map:r,transparent:!0,roughness:1,depthWrite:!1})}function vy(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,1),i.fillStyle=Gp,i.strokeStyle=Gp,i.lineWidth=10,i.lineCap="round";let s=new Path2D("M -9 -55 L 13 -55 L 8 -15 L 26 8 L -21 8 L -8 -15 Z M -9 -54 L -6 -69 L 4 -69 L 4 -54 M -11 -68 Q -14 -86 9 -83 L 15 -71 L 11 -71 L 10 -64 Z");i.fill(s),i.stroke(new Path2D("M -8 5 L -18 35 L -39 54 L -32 56 M 11 4 L 29 22 L 27 56 L 36 56 M -6 -48 L -29 -37 L -33 -69 M 6 -48 L 31 -30 L 46 -50")),i.fill(new Path2D("M 35 -70 L 35 -64 Q 8 -63 39 -25 L 33 -22 L 55 -22 L 49 -25 Q 80 -63 53 -64 L 53 -70 Z")),i.strokeStyle=vr,i.lineWidth=2,i.stroke(new Path2D("M -18 3 L 20 3 M 31 -49 L 58 -49 M 5 -75 L 8 -75")),i.restore()}function Xp(i,e,t,n,s){let r=Wp(1024,256,o=>{o.fillStyle=Ec,o.fillRect(0,208,1024,46),o.fillStyle=vr;for(let a=0;a<20;a++)o.save(),o.translate(a*52,212),o.fill(new Path2D("M0 0 H47 V36 H12 V14 H31 V22 H21 V28 H38 V8 H7 V36 H0 Z")),o.restore();for(let a=0;a<7;a++)vy(o,64+a*146,123,a<4?1:-1)});Yn(i,new mn(s,s/4),r,e,t,n).castShadow=!1}function qp(i,e,t){let n=Wp(768,768,r=>{r.translate(384,384);let o=(c,l)=>{r.fillStyle=l,r.beginPath(),r.arc(0,0,c,0,tt),r.fill()};o(382,Ec),o(373,vr),o(364,Ec),o(293,vr),o(281,Ec),o(274,vr),r.fillStyle=vr;for(let c=0;c<28;c++)r.rotate(tt/28),r.fill(new Path2D("M -35 302 H 34 V 355 H -16 V 322 H 9 V 333 H -5 V 344 H 22 V 313 H -24 V 355 H -35 Z"));for(let c=0;c<2;c++)r.rotate(Ue),r.fillStyle="#344256",r.fill(new Path2D("M -203 10 Q -137 -54 -70 -68 Q 30 -113 95 -58 L 147 -91 L 128 -51 Q 168 -47 217 40 Q 158 -8 66 -9 Q 49 25 2 34 L 17 -5 Q -70 7 -124 7 L -168 3 L -201 21 Z M 187 16 Q 230 -5 246 14 L 213 35 L 207 78 L 182 42 Z")),r.fillStyle=vr,r.fillRect(-137,-18,9,8),r.translate(0,116);r.resetTransform();let a=en(53);for(let c=0;c<768;c+=8)for(let l=0;l<768;l+=8)r.fillStyle=a()>.5?"#ffffff14":"#602b0619",r.fillRect(c,l,8,8),r.fillStyle="#9e83665c",r.fillRect(c,l,1,8),r.fillRect(c,l,8,1)}),s=Yn(i,new ir(1.88,72),n,e,.011,t);return s.rotation.x=-Ue/2,s.castShadow=!1,s}function fu(i){let e=en(),t=new Uint8Array(256*256);for(let s=0;s<t.length;s++)t[s]=e()*255;let n=new Hi(t,256,256,Qo);n.magFilter=Qt,n.minFilter=Eh,n.generateMipmaps=!0,n.wrapS=n.wrapT=yi,n.needsUpdate=!0,i.onBeforeCompile=s=>{s.uniforms.sand={value:n},s.vertexShader=`varying vec3 local;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 local=position;`),s.fragmentShader=`varying vec3 local; uniform sampler2D sand;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 q=local.xz+local.y*vec2(.64,1.);
 float freckles=texture2D(sand,q*.431).r*.13+texture2D(sand,q*.086).r*.095+texture2D(sand,q*.014).r*.082;
 diffuseColor.rgb*=.85+freckles;`)}}var du={Thaleia:{role:"Fishmonger",examine:"She can gut a mullet without breaking eye contact. You look away first.",opening:"Give him a moment. I need those scales.",replies:[["What does the cat weigh?","If you go by what he tells them at the fruit stall, he\u2019s wasting away. Eight pounds of skin and bone."],["Is he yours?","My father\u2019s. Dad died last winter. I carried on giving the cat the first sardine off the boat. Took me a month to get the whistle right."],["What can I get for one obol?","A sandworm. Five for a sardine. Or sit down at the pier with a bit of line and see which of us gets the better deal."]]},Damaris:{role:"Landlady",examine:"Her traveling bag is tucked under the counter. The good cups are already packed.",opening:"Mind your feet. That bag\u2019s going to Rhodes.",replies:[["Are you going with it?","Depends how long my son takes to write back. I told him I\u2019d be staying a week. Let him get used to that first."]]},Doros:{role:"Clerk of weights",examine:"Twelve little scratches on his tablet. A thirteenth, very faint, that he\u2019s rubbed out.",opening:"I count fish for the city. She keeps selling them before I finish.",replies:[["Does the cat count?","Only up to three, if the business with the baskets is anything to go by."],["Have you tried counting the money?","I suggested that in spring. They sent a man to count me."]]},Nikos:{role:"Boatman",examine:"Salt has worked its way into every seam. So has the smell of oranges.",opening:"Take the skiff out if you like. Bring back at least as much boat as you borrowed.",replies:[["Why the oranges?","My wife peels one here every morning. Says the smell gets rid of the fish. I tell her it works. I like the company."],["What\u2019s it called?","The Other Woman. My wife named her. Put it on the bill of sale and made me sign twice."]]},Lysias:{role:"Revenue officer",examine:"His good sandals are already pointing towards home.",opening:"The tax office is closed for a religious holiday.",replies:[["Which god?","Whichever one lets us go home early."],["I\u2019ve come to pay.","A short holiday. Possibly over. What have you got?"],["I\u2019m due a refund.","A period of mourning has just begun."]]},Ione:{role:"Fruit seller",examine:"Purple thumbs. A single grape tucked behind one ear.",opening:"A satyr ate half the grapes. He left a very nice review.",replies:[["What did he say?","\u2018A fine, dry finish.\u2019 That was the wicker basket."],["The grape behind your ear\u2026","For my little girl. We play a game where she finds it and I have to be surprised. She\u2019s fourteen now. We still play."]]},Myrto:{role:"Keeper of the spring",examine:"There\u2019s a dry patch on the rim of the fountain exactly the shape of her elbow.",opening:"One obol for a wish. Two if you want her to keep it to herself.",replies:[["Which way to Hermes?","Follow the blue banners north. You\u2019ll hear the bells before you see the god."],["Who\u2019s listening?","The spring has a nymph. The dolphin\u2019s just the mouthpiece. Watch his little face when someone asks for a bigger one."],["What do people wish for?","In the morning, money. In the evening, someone to come home. By dark they\u2019re usually willing to swap."]]},Bion:{role:"Quay porter",examine:"He\u2019s worn a path in the stone between two places he\u2019d rather not be.",opening:"Give me a moment, will you?",replies:[["Where\u2019s the wine bar?","At the far end of the market. Green awning, just past the fruit stall."]]},Kore:{role:"Net mender",examine:"A knot in each end of her belt, in case she forgets. She\u2019s forgotten what.",opening:"My brother\u2019s been fishing for three days. So far he\u2019s caught a sandal.",replies:[["Just the one?","He\u2019s gone back for its mate. Says he knows where the shoal is."],["Was it any good?","Beautiful leather. Little wings at the heel. I told him to put it back before somebody comes looking."]]},cat:{name:"Harbor cat",role:"On the scales",examine:"A trace of blue on the left ear. A sardine in remarkably poor health.",opening:"The cat has declined to comment.",replies:[["Fish?","The cat sets down the sardine, very deliberately, on your foot."],["Who painted your ear?","He rubs his cheek against your shin. You now have a little blue mark, too."]]}},pu={banner:{name:"Winged standard",examine:"Gold wings on blue linen. A line of them runs from the fountain to the shrine of Hermes."},column:{name:"Customs colonnade",examine:"A row of little cuts marks the height of the official\u2019s children."},temple:{name:"Court of Hermes",examine:"Coins are wedged between the paving stones. A bent spoon lies beside them."},cypress:{name:"Cypress",examine:"The branches smell of resin and hot dust."},barrel:{name:"Wine cask",examine:"The bung has a dozen little holes. Someone\u2019s been sampling it with a reed."},fountain:{name:"Dolphin fountain",verb:"Listen to",reach:1.96,solid:!0,examine:"The bronze is green except for the nose, polished bright by a thousand hopeful thumbs.",lines:["Beneath the splash of water, a woman whispers, \u201CI said a little bigger.\u201D","You hear a coin hit the bottom. A moment later, someone down there says, \u201COw.\u201D","For a moment the water falls upwards. Myrto carries on picking at her thumbnail."]},fish:{name:"Fish stall",verb:"Inspect",landing:[-2.16,.54],examine:"The price of sardines has been scratched out so often you can see daylight through the board.",lines:["One little tray under the counter is marked \u2018Losses\u2019. It\u2019s lined with a folded blanket."]},fruit:{name:"Fruit stall",verb:"Inspect",landing:[16.71,7.03],examine:"Figs at the front, suspiciously round apples at the back.",lines:["A notice reads \u2018No credit. No exceptions.\u2019 Below it, in a child\u2019s hand, \u2018Mum owes me two figs.\u2019"]},tree:{name:"Olive tree",examine:"Cloth strips tied to a low branch. Someone\u2019s written the name of a ship on each one."},house:{name:"Harbor house",examine:"Through an open shutter you hear a couple arguing in whispers. They stop when you do."},pot:{name:"Amphora",examine:"There\u2019s a hairline crack in the clay. Someone has mended it with the pitch they use on boats."},flowers:{name:"Bougainvillea",examine:"All that trouble to grow a flower the size of a fingernail. The pink bits are leaves."},crate:{name:"Cargo crate",examine:"\u2018This way up\u2019 is stamped on three different sides."},mosaic:{name:"Dolphin mosaic",examine:"Two dolphins chasing each other round the market. Neither has gained an inch since the founding of the city."},boat:{name:"Nikos\u2019s skiff",verb:"Board",examine:"The name on the stern has been painted over twice. You can still make out \u2018The Other Woman\u2019."}};var Ls="#ebc899",by="#b73d29",pa="#ca603b",mi="#fff0c6",Ds="#70402b",Us="#bd7b44",po="#975731",Zp="#45281f",Ac="#2e3b40",fo="#e4a039";var tn=en(16);function es(i){return i[Math.floor(tn()*i.length)]}function My(i,e,t,n,s){let r=fe(i,e,t,n,tn()*tt);r.scale.setScalar(s),Es(r,es([pa,"#dd8145","#d89353"]),[[0,.48],[.16,.53],[1.3,1],[1.69,.98],[2.01,.51],[2.31,.5]],13);for(let[o,a,c]of[[.19,.59,.12],[1.4,1.014,.19],[1.65,1,.052],[1.98,.62,.08],[2.32,.61,.137]])Ae(r,Ac,0,o,0,a,c,a,13);for(let o=0;o<13;o++){let a=fe(r,0,1.4,0,o*tt/13);me(a,"#edb96f",0,0,1.004,.091,.091,.018).rotation.z=Ue/4}Ae(r,Zp,0,2.391,0,.48,.01);for(let o of[-1,1])Sn(r,pa,[[.46*o,2.2,0],[.89*o,2.19,0],[1.08*o,1.99,0],[.938*o,1.63,0]],.095)}function Sy(i,e,t,n,s=.86){let r=fe(i,e,t,n,(tn()-.5)*.32);me(r,Ds,0,s/2,0,s,s,s);for(let o=0;o<5;o++)me(r,Us,(o-2)*s/5,s,0,s*.19,.026,s);for(let o=0;o<4;o++){let a=fe(r,0,s/2,0,o*Ue/2);for(let c=0;c<5;c++)me(a,c%2?po:"#a56a37",(c-2)*s/5,0,.505*s,s*.19,s,.023);for(let c of[-1,1])me(a,Us,c*.448*s,0,.528*s,.084*s,s,.05),me(a,Us,0,.448*s*c,.53*s,.84*s,.104*s,.05);for(let c of[-1,1])for(let l of[-1,1])he(a,"#533a29",c*.448*s,l*.399*s,.528*s+.026,.025);me(a,Us,0,0,.547*s,.09*s,s*1.08,.048).rotation.z=.78}}function Yp(i,e){for(let t of[-1,1])for(let n of[-1,1])Ae(i,po,t*1.43,1.233,n*.658,.052,2.46);me(i,Ds,0,.418,0,2.92,.78,1.36);for(let t=0;t<17;t++)me(i,t%2?Us:"#b16b39",1.36-.17*t,.43,.687,.158,.78,.036);for(let t of[-1,1])me(i,Us,0,.885,.667*t,3.01,.156,.056);hp(i,e?"#cc8235":by);for(let t of[-1,1]){me(i,Ds,1.29*t,.436,.733,.108,.83,.083);for(let n of[.156,.725])he(i,fo,1.29*t,n,.789,.027);Ke(i,Ds,[t*1.43,1.86,.654],[t*.997,2.43,.661],.043)}Ke(i,po,[-1.86,2.72,0],[1.86,2.72,0],.063);for(let t=-1;t<=1;t++){let n=fe(i,t*.918,.875,0);n.rotation.x=.24,me(n,Ds,0,0,0,.895,.092,1.272);for(let s of[-1,1])me(n,Us,s*.427,.023,0,.061,.19,1.29);if(e)for(let s=0;s<40;s++)he(n,es([["#a5ac3d","#708923"],["#ce542a","#e89729"],["#623058","#843962"]][t+1]),tn()*.66-.33,.1+tn()*.123,tn()-.5,.104);else for(let s=0;s<4;s++){let r=fe(n,0,.106,.406-.274*s,tn()*.27);he(r,s%2?"#85b7be":"#5e8e9a",-.054,0,0,.327,.084,.106,!0),he(r,Ac,-.237,.071,.012,.027),he(r,"#dcebd0",-.24,.067,.013,.041,.011,.041),Ke(r,"#d1e6d7",[-.162,.078,.049],[.156,.066,.028],.01);for(let o of[-1,1])St(r,"#435e6e",[[-.12,.064,.041*o],[.014,.044,.161*o],[.038,.019,.063*o]]);St(r,"#68939d",[[.146,0,0],[.403,.012,-.141],[.403,.015,.145]])}}}function wy(i,e,t,n,s=0){cp(i,e,t,n,s);let r=["#a84930","#486c6a","#bd7841","#994c37"][s%4];me(i,es(["#f5d49f","#f3dcb8","#e9be92","#efca9d"]),0,t/2,0,e,t,n),me(i,r,0,.57,0,e+.048,1.14,n+.047);for(let c of[.17,1.11,1.24,t-.1])me(i,c===.17?Ls:c===1.24?r:mi,0,c,0,e+.145,c===.17?.34:.089,n+.145);for(let c of[-1,1])for(let l=0;l<Math.floor(t/.482);l++)me(i,l%2?mi:Ls,c*(e/2-.154),.24+l*.482,n*.5,.39,.468,.23);let o=-Math.min(e*.195,e/2-1.36),a=fe(i,o,0,n/2);me(a,Zp,0,1.5,.026,1.95,2.95,.089);for(let c=-4;c<=4;c++)me(a,c%2?po:"#91502e",c*.202,1.59,.093,.192,2.71,.055);for(let c of[-1,1])me(a,mi,c*.999,1.62,.147,.254,2.94,.33),me(a,Ds,0,1.64+.822*c,.133,1.78,.123,.055),he(a,fo,c*.197,1.552,.162,.082);me(a,mi,0,3.06,.142,2.429,.32,.42);for(let c=0;c<3;c++)me(a,c%2?Ls:mi,0,.085+.17*c,.517-c*.166,3.19-c*.22,.17,1.141-.33*c);if(s===0){Ke(a,Ds,[1.18,2.84,.09],[1.18,2.84,1.15],.049),Sn(a,fo,[[1.18,2.84,1.1],[1.18,2.14,1.1],[1.18,2.14,.34],[1.18,2.84,.34]],.028);for(let c of[-1,1]){let l=.722+.38*c;for(let h of[-1,1])Ke(a,fo,[1.18,2.13,l],[1.18,1.772,l+h*.138],.014);Ae(a,fo,1.18,1.761,l,.105,.05,.176)}}for(let c of[-1,1]){let l=n*.22;St(i,Ls,[[e/2*c,t,-n/2],[e/2*c,t,n/2],[e/2*c,t+l,0]]);let h=Math.atan2(l,n/2),u=n*.59,d=fe(i,0,t+l-u*.5*$(h),u*.5*de(h)*c);d.rotation.x=h*c,me(d,"#923f29",0,0,.014*c,e+.53,.166,u-.056);let m=Math.floor((e+.53)/.348);for(let g=0;g<=m;g++)Ae(d,es([pa,"#db7444","#ce5833"]),-e/2-.26+g*(e+.52)/m,.08,0,.131,u,.134,7).rotation.x=Ue/2;for(let g=0;g<m;g++){let x=(g+.5)*(e+.52)/m-e/2-.26;for(let p=-2;p<=2;p++)me(d,es(["#c45835","#b64c2d","#c5623d"]),x,.094,u*.195*p,.245,.038,.193*u)}for(let g=1;g<6;g++)me(d,"#b44e30",0,.093,n*.102*(g-3),e+.61,.073,.048)}Ae(i,pa,0,t+n*.22+.132,0,.163,e+.91,.163,10).rotation.z=Ue/2}function Ty(i){for(let[e,t,n,s]of[[.13,1.592,.26,Ls],[.414,1.417,.473,"#e8c38f"],[.669,1.509,.148,mi],[.75,1.319,.029,"#409c99"],[.943,.324,.51,Ls],[1.34,.266,.38,mi],[1.55,.714,.111,Ls],[1.612,.614,.031,"#53b8b5"],[1.716,.143,.21,mi]])Ae(i,s,0,e,0,t,n,t,22);for(let e=0;e<22;e++){let t=fe(i,0,0,0,e*tt/22);me(t,e%2?"#f7d69c":"#f8dfb7",0,.69,1.412,.411,.138,.241),me(t,"#306461",0,.459,1.403,.209,.209,.037).rotation.z=Ue/4,he(t,"#db9e5c",0,.458,1.432,.072,.072,.027);let n=.48+tn()*.72;Ae(t,"#ffe094",0,.769,n,.039,.009,.039,7)}}function Jp(i){let e=fe(i),t=fe(i),n=[],s=[],r=[],o=gp(i),a=ho(i,-9.85,-1.5,-Ue/2),c=_p(a),h=[ho(i,-10.7,-7.56,-.43,1.58,!0),ho(i,-21,-10,1.48,1.31,!0),ho(i,-18,20,1.97,1.8,!0),ho(i,-35,1,.5,1.45,!0)],u=(D,k,ne,le)=>ao(i,D,.013,k,ne,le),d=new Map;function m(D,k,ne,le,be={}){let q=[k.position.x,k.position.z],Y={id:D,root:k,point:q,verbs:le,...ne,...be};return d.set(D,Y),k.userData.targetId=D,Y}m("boat",a,pu.boat,["board"],{landing:qs});function g(D,k,ne={}){let le=pu[D],be=le.verb?D:D+"-"+d.size;return m(be,k,le,le.verb?["inspect"]:[],{kind:D,...ne})}function x(D,k,ne,le,be,q,Y){let pe=fe(i,k,0,ne,le);be(pe),nt(pe);let Ne=new Un().setFromObject(pe),Ce=g(D,pe,{w:q,d:Y,yaw:le,bounds:Ne});return r.push(Ce),q&&(n.push([k,ne,q,Y]),u(k,ne,q*3,(Y||q)*3)),pe}let{west:p,east:f,north:_,south:v}=Rn,y=zp(i);fu(y.material),me(e,"#ac8863",(p+f)/2,-.816,(_+v)/2,f-p,1.582,v-_);for(let D=_;D<v;D++){me(e,mi,-5.474,-.145,D+.5,.372,.318,.98);for(let k=0;k<3;k++)me(e,k?"#977757":"#c59969",-5.493,-.526-k*.48,D+.494,.272,.461,.973)}for(let D=0;D<13;D++)me(e,es([po,Us,"#aa6d3b"]),-5.671-D*.348,-.091,-3.6,.331,.182,2.26);for(let D=1;D<13;D++)for(let k of[-1,1]){let ne=-5.671-D*.348;Ae(e,"#504138",ne,.001,-3.6+k*.817,.025,.011,.025,6),me(e,"#905931",ne+.09,.002,-3.6+k*.46,.011,.005,.26+tn()*.63)}aa(e,-6.94,.022,-4.32,.217);for(let D of[-6.25,-8.234,-9.862])for(let k of[-4.72,-2.48]){Ae(e,Ds,D,-.619,k,.153,2.24),Ae(e,"#b98550",D,.506,k,.133,.015,.133,10),Ae(e,po,D,.523,k,.065,.019,.065,8);for(let ne=0;ne<4;ne++)Ae(e,"#d7aa6b",D,.245+.045*ne,k,.163,.037);n.push([D,k,.335])}g("mosaic",qp(i,2.189,1.484));for(let[D,[k,ne,le,be,q,Y]]of sf.entries()){let pe=Math.abs(Y)===1,Ne=x("house",k,ne,Y*Ue/2,Ve=>wy(Ve,le,be,q,D),(pe?q:le)/2+.25,(pe?le:q)/2+.25);D%4===0&&Xp(Ne,le*.201,2.34,q/2+.019,le*.415);let Ce=Ne.localToWorld(Ye(-Math.min(le*.195,le/2-1.36),0,q/2+.53));n.push([Ce.x,Ce.z,pe?.82:1.84,pe?1.84:.82])}x("fish",-3.978,1.411,1.22,D=>Yp(D,!1),1.364,1.956),x("fruit",...nf,-2.98,D=>Yp(D,!0),1.96,1.26);for(let[D,k,ne]of rf)x("tree",D,k,0,le=>ap(le,0,0,ne),.651);for(let[D,k]of of)x("cypress",D,k,0,ne=>lp(ne,4.2+tn()*1.9),.46);for(let D of[4.65,7.98])x("column",D,-4.73,0,k=>ou(k,0,0),.7);for(let D of[-4.39,-8.73,-12.1])for(let k of[-1,1])x("banner",Sa[0]+k*2.53,D,0,ne=>fp(ne,-k),.449);x("temple",Sa[0],-19.36,0,pp,4,.68);for(let[D,k]of[[-1.04,-15.1],[-2.9,-12],[-1.1,12.4],[-2.39,17.4],[29.1,16.7],[14.5,-21.1],[28.24,-20.54]])dp(fe(e,D,0,k),2.22,1.72);for(let[D,k,ne,le]of[[-4.874,3.54,.4,!0],[-3.51,3.33,.277],[-4.76,-.772,.31],[.364,-5.54,.38,!0],[.945,-5.49,.249],[4.9,-5.31,.322],[7.61,-5.32,.399,!0],[8.72,-6.29,.367],[10.88,-17.19,.31,!0],[5.78,3.13,.395,!0],[5.03,3.12,.282],[7.48,3.03,.276],[9.85,6.72,.45,!0],[.111,7.67,.43,!0],[-.58,7.75,.29],[11.01,-15.38,.363,!0],[17.97,-15.43,.41,!0],[20.182,-1.674,.45,!0],[21.01,-1.76,.28],[16.94,5.16,.366,!0],[23.63,12.18,.464,!0],[24.44,12.28,.359],[17.77,14.02,.314],[26.18,6.2,.4,!0],[26.175,6.91,.234],[24.48,1.06,.48],[26.43,-6.63,.315,!0],[16.41,16.17,.412,!0],[8.127,14.32,.424],[4.1,12.32,.399,!0],[1.395,12.41,.314],[16.71,-18.42,.34]])x(le?"flowers":"pot",D,k,0,be=>{My(be,0,0,0,ne),le&&mc(be,0,ne*2.31,0,ne*2.91)},ne+.19);for(let[D,k,ne]of[[-4.232,-6.282,2],[-3.138,-6.383,1],[-4.675,-5.34,1],[-4.581,-1.624,1],[-3.55,4.629,2],[6.17,-5.28,1],[7.21,-10.83,2],[6.19,-10.94,1],[18.98,9.316,1],[18.94,8.29,1],[26.34,-2.8,2],[14.33,14.12,1]])x("crate",D,k,0,le=>{for(let be=0;be<ne;be++)Sy(le,0,be*.876,0);ne===1&&aa(le,0,.893,0,.215)},.714,.714);for(let[D,k]of[[-2.12,-6.335],[-2.59,-5.44],[-3.9,5.69],[6.011,-11.92],[7.385,-11.95],[18.93,12.74],[18.89,13.61],[23.14,13.28],[2.57,12.223],[25.92,-1.45]])x("barrel",D,k,0,ne=>up(ne,0,0),.66);let[T,S]=Sa,A=fe(i,T,0,S);Ty(A),n.push([T,S,1.799]),u(T,S,5.15);for(let[D,k]of[[.301,1.431],[.585,1.437],[1.152,.35],[1.478,.44],[1.604,.719]])Ae(A,"#bb8043",0,D,0,k,.044,k,24);let C=[],b=fe(A,0,1.688,0,-.831),M="#347c74",P="#65aca0";Sn(b,M,[[.146,.02,-.19],[.096,.198,-.22],[0,.391,-.198],[-.06,.516,-.036],[-.07,.522,.164],[-.048,.424,.28]],.088,.161),he(b,M,-.069,.447,.279,.153,.147,.181,!0),Ke(b,P,[-.062,.408,.303],[-.059,.314,.547],.081,.037);for(let D of[-1,1])he(b,fo,D*.123-.059,.454,.342,.018),St(b,M,[[D*.096-.059,.491,.2],[D*.351,.321,-.048],[D*.101,.428,.015]]);St(b,M,[[-.067,.562,.164],[0,.801,-.213],[-.045,.572,-.113]]);for(let D=0;D<8;D++){let k=fe(A,0,0,0,tt*D/8);Sn(k,"#9be8e4",Array.from({length:9},(ne,le)=>[0,1.632-.873*(le/8)**2,.631+.487*le/8]),.027,.014);for(let ne=0;ne<3;ne++){let le=D*tt/8+ne*.07,be=Yn(i,new bs(.045,0),new Ft({color:"#d4ffef"}),T+$(le)*1.118,.768,S+de(le)*1.118);C.push(be)}}nt(A);let L=g("fountain",A,{bounds:new Un().setFromObject(A)});r.push(L);for(let D=0;D<72;D++){let k=D*tt/72,ne=49+tn()*7,le=ne*de(k),be=ne*$(k),q=3+tn()*9;he(t,es(["#778166","#b4a173","#868454"]),le,-1,be,8,q,9)}for(let[D,k]of[[-28,-17],[-31,23],[37,-20],[38,17],[-7,29],[4,-30]]){he(t,"#b0976f",D,-1.6,k,7.39,3.26,6,!0);for(let ne=0;ne<9;ne++)he(t,es(["#65723e","#4a5b3b","#576631"]),D+tn()*6-3,1.83,k+tn()*5-2.5,.41,2+tn()*2,.453,!0)}for(let D of[-1,1])for(let k=0;k<7;k++){let ne=-1.61+5.88*k;O(ne,D===1?23.34:-25.3),D===1&&O(36.36,k*6-19.55)}function O(D,k){let ne=3.4+3.42*tn();me(t,es([mi,Ls,"#d39b79"]),D,ne*.5,k,5.68,ne,5.77);for(let le of[-1,1]){me(t,pa,D,ne+.39,k+le*1.5,5.85,.225,3.23).rotation.x=le*.31;for(let be=-1;be<2;be++)me(t,"#694a32",D+1.35*be,ne-1.3,k+2.89*le,.62,1,.12),me(t,"#694a32",D+2.86*le,ne-1.3,k+1.35*be,.12,1,.62)}}for(let D=0;D<3;D++){let k=D===2,ne=k?v-_:f-p;for(let le=0;le<ne;le++){let be=k?f-.036:p+le+.5,q=k?_+le+.5:D?v-.04:_+.04;me(e,"#c1976c",be,.31,q,k?.24:.99,.65,k?.99:.24),me(e,mi,be,.665,q,k?.31:.989,.113,k?.989:.31)}}nt(t),nt(e),fu(e.children[0].material);function N(D,k,ne,le,be,q=0){let Y=Qi(i,{outfit:1,...be});Y.root.position.set(D,0,k),Y.root.rotation.y=ne;let pe=m(le,Y.root,du[le],["talk"],{...Y,name:le,x:D,z:k,yaw:ne,walk:q,phase:tn()*6});return s.push(pe),!q&&!["Nikos","Bion","Ione","Damaris"].includes(le)&&n.push([D,k,.414]),pe}N(-2.363,1.7,1.419,"Thaleia",{form:1,build:2,face:1,style:2,cloth:3,scarf:1,outfit:3,shoes:2}),N(4.11,-2.38,-1.94,"Doros",{build:0,face:3,style:4,beard:1,hair:1,cloth:1,outfit:4}),N(-5.013,-4.719,.9,"Nikos",{skin:2,face:2,beard:2,style:1,cloth:4,shoes:1}),N(6.3,-4.28,-.277,"Lysias",{build:2,face:2,skin:3,style:1,beard:3,scarf:2,outfit:2,shoes:1}),N(15.46,7.11,-2.479,"Ione",{form:1,style:5,skin:4,cloth:7,scarf:4,outfit:3}),N(16.427,-1.19,-1.64,"Myrto",{form:1,face:3,style:2,hair:4,cloth:5,outfit:4,shoes:2}),N(-.834,-3.6,1.55,"Bion",{beard:2,hair:2,build:0,cloth:2},0),N(1.82,8.97,1.55,"Kore",{style:3,hair:1,skin:3,form:1,cloth:6,face:1,shoes:2},1.85),N(...ei(.04,.81),Ue,"Damaris",{form:1,build:2,style:4,hair:4,skin:2,cloth:3,scarf:1,outfit:4});let Z=Hp(i,n,r,m,d),H=fe(i,-2.4,0,3.326,.383);he(H,"#c06427",0,.196,0,.114,.115,.262,!0);for(let D of[-1,1])for(let k of[-1,1])Ke(H,"#e99550",[.066*D,.174,.147*k],[.072*D,.012,.158*k],.046,.031);Sn(H,"#b75520",[[0,.2,-.199],[0,.247,-.399],[.057,.473,-.458],[.142,.482,-.421]],.038,.027),nt(H);let te=fe(H,0,.305,.177);he(te,"#e88b34",0,.023,.019,.118,.112,.111,!0);for(let D of[-1,1]){Ae(te,D>0?"#c66527":"#468098",D*.071,.126,0,.053,.119,.003,5),he(te,"#f7c284",D*.029,-.008,.118,.042,.037,.031,!0),he(te,"#ffe986",D*.049,.039,.111,.022,.024,.012,!0),he(te,Ac,D*.049,.039,.121,.009,.023,.005,!0);for(let k of[-1,1])Ke(te,"#ebddae",[D*.034,-.015,.143],[D*.152,k*.021,.175],.002)}he(te,"#723b33",0,.007,.15,.017,.012,.009),nt(te);let X=fe(te);he(X,"#94b2b0",.019,-.052,.133,.184,.049,.048,!0),he(X,Ac,-.107,-.039,.167,.009);for(let D of[-1,1])he(X,"#50808c",.197,-.052+.025*D,.132,.048,.027,.013).rotation.z=D*.65;nt(X),s.push(m("cat",H,du.cat,["talk","pet"],{height:.51,reach:.79,yaw:.383})),n.push([-2.4,3.326,.36]);let se=Vp(i,m,d,n),ue=d.get("cat");return ue.z=3.326,ue.animate=D=>{let k=se.fed;X.visible=!k,te.rotation.x=k?.46+.14*$(D*5):.07*de(D*2)},{sites:se,boat:a,talk:s,targets:d,occluders:r,ritual:Z,nav:af(n),animate(D,k,ne,le,be,q){c(D,k,le);for(let Y of[a,...h])xp(Y,D);o(D,a,ne);for(let[Y,pe]of C.entries())pe.position.y=.743+.134*Math.abs($(D*4.48+Y));for(let Y of s){if(Y.directed)continue;let pe=Y.root.position,Ne=pe.x,Ce=Y.id===be,Ve=Math.hypot(q.x-pe.x,q.z-pe.z),re=Y===ue&&se.fed?1.376:Y.yaw;if(Y.walk){if(!Ce){let R=Y.x+Y.walk*$((Y.phase+k)*.543),W=Math.hypot(q.x-R,q.z-pe.z);(W>.63||W>Ve||!Y.started)&&(Y.phase+=k,pe.x=R,Y.started=!0)}Y.point[0]=pe.x,re=Ue/2*Math.tanh(12*de(Y.phase*.543))}Ce&&Ve<2.7&&(re=Math.atan2(q.x-pe.x,q.z-pe.z)),Y.root.rotation.y+=ti(Y.root.rotation.y,re)*(1-Math.exp(-10*k)),Y.animate?.(D+Y.z,k,Math.abs(Ne-pe.x),!1,Y.greet>D)}}}}var Xe=i=>document.getElementById(i),mu=Xe("game"),Os;try{Os=new ro({canvas:mu,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(i){throw Xe("loader").textContent="This harbor needs WebGL 2. Please enable hardware acceleration or try another browser.",i}Os.shadowMap.enabled=!0;Os.shadowMap.type=xl;var gi=new Vi,br=new Jt(36,1,.24,105);gi.background=new We("#cce5eb");gi.fog=new Ho("#d2e2dd",13,50);gi.add(new Gi("#e0ebff","#e6c0b5",1.425));var rs=new ci("#ffe5ba",2.827),Mu=Ye(-10,16,6).normalize(),Qp=Ye(0,1,0).cross(Mu).normalize(),Ey=Mu.clone().cross(Qp);function Ay(i){let e=34/gu,t=rs.target.position.copy(i);for(let n of[Qp,Ey]){let s=t.dot(n);t.addScaledVector(n,Math.round(s/e)*e-s)}rs.position.copy(t).addScaledVector(Mu,31)}gi.add(rs.target);rs.castShadow=!0;Object.assign(rs.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.1,far:69});var gu=innerWidth<720?1024:2048;rs.shadow.mapSize.set(gu,gu);rs.shadow.normalBias=.023;rs.shadow.bias=-24e-5;gi.add(rs);var ga=Bp(),xi=Jp(gi),{boat:ns,nav:Cy}=xi,Mr=ef({getItem:i=>localStorage.getItem(i),setItem:(i,e)=>localStorage.setItem(i,e)}),go={...hs};try{let i=Mr.look;for(let[e,t]of Object.entries({...In,...cs}))Number.isInteger(i?.[e])&&t[i[e]]&&(go[e]=i[e])}catch{}var Tt=fe(gi,0,0,.29),Sr=Qi(Tt,go);Tt.rotation.y=-.05;var hn=0,ts=[],ma=!1,Rt=!1,os=!1,$n=!1,Ns=0,xu=null,Fs=Tt.rotation.y,Su=.095,_u=0,xo=!1,mo=!1,yu=0,_a=1,xn=hf(Cy,xi.targets),is=Ap(br,Os,xi),e0=vp(Xe("map"),xi),Ry=yp(xi,Tt,br,is),ss=fe(gi),t0=new Ft({color:"#fff2a0",side:Ot}),Iy=new Ft({color:"#9b5124",side:Ot});function vu(i,e,t,n,s,r){let o=new Mt(new sr(i,e,32,1,t,n),s);o.rotation.x=-Ue/2,o.position.y=r,ss.add(o)}vu(.07,.107,0,Ue*2,t0,.003);for(let i=0;i<4;i++){let e=i*Ue/2;vu(.255,.34,e+.09,Ue/2-.18,Iy,0),vu(.276,.321,e+.11,Ue/2-.22,t0,.004)}ss.visible=!1;var n0=0;function i0(i){ss.visible=!!i,n0=hn,i&&ss.position.set(i[0],Rt?dr+.133:.036,i[1])}function s0(){Os.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(32e5/(innerWidth*innerHeight)))),Os.setSize(innerWidth,innerHeight,!1),br.aspect=innerWidth/innerHeight,br.updateProjectionMatrix()}s0();addEventListener("resize",s0);function Ic(){if($n){_a=1,Su=-.435;return}is.reset()}Xe("north").onclick=Ic;Xe("pace").onclick=()=>{ma=!ma,xn.send({type:"pace",running:ma}),Xe("pace").setAttribute("aria-pressed",ma),Xe("pace").title=ma?"Walk":"Run",Xe("pace").setAttribute("aria-label",Xe("pace").title)};var r0=ku(Xe("chat"),Mr.recent,()=>Bn.leave()),{say:zn}=r0;function o0(i,e=null){ts=i,xu=e,i0(ts.at(-1))}var wr=[-9.85,-1.5],wn;function a0(i){let e=Tt.getWorldPosition(Ye());gi.attach(Tt),wn={toSea:i,start:e,elapsed:0},Fs=i?-.31:Ue-.31,Xe("sail").disabled=Xe("edit").disabled=!0,Kt.refresh()}function Py(i){let{toSea:e,start:t}=wn;wn.elapsed+=i;let n=ot(wn.elapsed/.53,0,1),s=e?ns.localToWorld(Ye(0,.235,0)):Ye(qs[0],0,qs[1]);Tt.position.copy(t).lerp(s,n),Tt.position.y+=$(n*Ue)*.43,Tt.rotation.y+=ti(Tt.rotation.y,Fs)*(1-Math.exp(-16*i)),Sr.animate(hn,i,i*1.16),n>=1&&(wn=null,Xe("sail").disabled=Xe("edit").disabled=!1,Ly(e))}function Ly(i){Rt=i,os=!1,Ns=0,Xe("sail").title=Rt?"Return to dock":"Board skiff",Xe("pace").hidden=Xe("edit").hidden=Rt,Kt.refresh(),Xe("sail").setAttribute("aria-label",Xe("sail").title),Rt?(ns.add(Tt),Tt.position.set(0,.235,0),Tt.rotation.set(0,0,0),Fs=-Ue/2,Ic()):(gi.add(Tt),Tt.position.set(qs[0],0,qs[1]),Fs=Ue/2,Tt.rotation.set(0,Fs,0),ns.rotation.y=-Ue/2,ns.position.x=wr[0],ns.position.z=wr[1],xn.send({type:"stop"}),zn("Back on the pier."))}function Dy(){os||wn||(Rt?(os=!0,o0([[wr[0],-.03],wr],()=>a0(!1)),zn("Heading back to the pier\u2026")):ya({type:"act",id:"boat",verb:"board"}))}Xe("sail").onclick=()=>ks({verb:"board"});var Ti=Xe("menu"),Ei=Xe("tag"),l0=Xe("conversation");function Er(){Ti.hidden=Ei.hidden=!0}document.addEventListener("pointerdown",i=>{Ti.contains(i.target)||Er()});var Bn=Tp({account:Mr,world:xi,view:is,anchor:Tt,camera:br,choose:ks,say:zn,player:()=>Sr,clock:()=>hn,release(){xn.send({type:"release"}),Kt.refresh(),r0.bottom()},closeJournal:()=>Kt.collapse(),clear(){Kt.close(),Er()}}),wu=Bn.leave,Kt=yf({account:Mr,world:xi,player:()=>Sr,travel:xn,choose:ks,say:zn,away:()=>!!(Rt||wn||os),journal:Bn.showJournal,menu:h0,tip(i,e,t){if(!i||!Ti.hidden){Ei.hidden=!0;return}bu=null,Ei.textContent=i,Ei.hidden=!1,Tu(Ei,e+12,t>64?t-Ei.offsetHeight-10:t+18)},clear:Er});function ya(i){xn.send(i)||(xn.send({type:"stop"}),zn("There\u2019s no clear way to get close enough.")),i0(xn.view.route?.steps.at(-1)?.b)}function Uy(i){let e=xi.targets.get(i.id);switch(i.verb){case"board":a0(!0);break;case"trade":case"fish":case"cook":case"pickup":Kt.arrive(i),xn.send({type:"release"});break;case"feed":Bn.bowl();break;case"talk":Bn.speak(e);break;case"pet":e.pets=(e.pets??0)+1,zn(e.pets%2?"He leans into your hand. The purring starts before he\u2019s decided whether to let you hear it.":"You stop. A paw draws your hand back.","Harbor cat"),xn.send({type:"release"});break;case"inspect":if(e.id==="arch"&&Bn.atArch()||e.id==="counter"&&Bn.atCounter())break;e.line=((e.line??-1)+1)%e.lines.length,zn(e.lines[e.line],e.name),xn.send({type:"release"});break;case"miss":zn("They\u2019ve moved on. Try again.")}}function Ny(i){if(os)return;Oc(...i)||zn("Stay inside the bay. Select Return to dock to go ashore.");let e=[ot(i[0],-30,-8.17),ot(i[1],-.03,17)];o0(ns.position.z<-.04?[[wr[0],-.03],e]:[e])}function ks(i){if(Er(),$n&&i?.verb==="build"){nn.build=i.id,xa=Tr[i.id].motion;for(let s of Cc)s();return}if(!i||$n||wn||os||Bn.locked)return;let{verb:e,id:t,point:n}=i;if(!(Rt&&!["sail","board","examine"].includes(e)))switch(e!=="examine"&&Kt.stop(),Kt.close(),wu(),e){case"walk":ya({type:"walk",point:n});break;case"examine":{let s=xi.targets.get(t);zn(s.examine,s.name);break}case"board":Dy();break;case"sail":Ny(n);break;case"stopWork":break;case"edit":Ru();break;default:ya({type:"act",id:t,verb:e})}}function c0(i,e){if(i.textContent=e.label,e.name){let t=document.createElement("b");t.textContent=e.name,i.append(" ",t)}}function Tu(i,e,t){i.style.left=ot(e,5,innerWidth-i.offsetWidth-5)+"px",i.style.top=ot(t,5,innerHeight-i.offsetHeight-5)+"px"}function h0(i,e,t,n){if(!i.length)return;Ei.hidden=!0;let s=document.createElement("small");s.textContent=n||"Choose action",Ti.classList.toggle("itemActions",!!n),Ti.replaceChildren(s);for(let r of[...i,{label:"Cancel"}]){let o=document.createElement("button");c0(o,r),o.onclick=()=>{Er(),r.run?r.run():r.verb&&ks(r)},Ti.append(o)}Ti.hidden=!1,Tu(Ti,e-24,t-17)}var bu,Fy=gf(mu,{pick:(i,e,t)=>{if($n&&xo){let s=ga.pickBuild(i);return s===void 0?[]:[{id:s,label:"Select",name:In.build[s],verb:"build"}]}if($n||wn||os||Bn.locked)return[];let n=Ry(i,e,t,Rt);return Kt.working&&n[0]?.verb==="edit"&&n.unshift({verb:"stopWork",label:Kt.working}),n},hover(i,e,t){let n=i?.[0],s=n&&Ti.hidden&&n.verb!=="walk"&&n.verb!=="sail";if(Ei.hidden=!s,mu.style.cursor=s?"pointer":"",s){let r=n.label+n.name;bu!==r&&(c0(Ei,n),bu=r),Tu(Ei,e+16,t-45)}},dismiss:Er,choose:ks,options:h0,drag(i,e){$n?Su+=i*.013:is.drag(i,e)},zoom(i){$n?(xo&&i<1&&Cu(!1),_a=ot(_a*i,.321,1.18)):is.zoomBy(i)}});Xe("map").onclick=i=>{let e=e0.pick(i);if(!e){Ic();return}if(Rt&&!Oc(...e)&&!os){zn("Choose a spot in the bay, or return to dock.");return}if(!Rt){for(let[t,n]of Object.entries(zt))if(Math.hypot(e[0]-n.point[0],e[1]-n.point[1])<.87){ks({verb:"fish",id:t});return}}if(!Rt&&e[0]<-5.6&&Math.abs(e[1]+3.6)>1.15){Math.hypot(e[0]-wr[0],e[1]-wr[1])<1.65?ks({verb:"board"}):zn("The skiff is tied up beside the pier.");return}ks({verb:Rt?"sail":"walk",point:e})};function Eu(i){Xe("editor").classList.toggle("colors",i),Xe("colors").setAttribute("aria-pressed",i),Xe("body").setAttribute("aria-pressed",!i),Xe("fields").scrollTop=0}Xe("colors").onclick=()=>Eu(!0);Xe("body").onclick=()=>Eu(!1);var nn,Tr=[],xa,ky={form:"Frame",build:"Build",face:"Face",style:"Haircut",beard:"Beard",outfit:"Outfit",shoes:"Footwear",skin:"Skin",hair:"Hair",scarf:"Trim",cloth:"Tunic"},Oy={skin:["Sand","Honey","Copper","Sienna","Umber","Espresso"],hair:["Black","Chestnut","Auburn","Gold","Silver","White"],scarf:["Madder","Ochre","Teal","Indigo","Plum","Charcoal","Olive","Ivory"],cloth:["Linen","Saffron","Sea","Iris","Rust","Moss","Rose","Bark"]},Cc=[];for(let[i,e]of Object.entries(ky)){let o=function(a,c,l){let h=document.createElement("button");return h.textContent=a,h.setAttribute("aria-label",c),h.title=c,h.onclick=()=>{l(),Au()},s.append(h),h},t=In[i]||cs[i],n=document.createElement("div"),s=document.createElement("div");n.className=In[i]?"select":"palette",s.className="row";let r=document.createElement("span");if(r.textContent=e,n.append(r,s),Xe("fields").append(n),In[i]){let a=document.createElement("span");o("\u2039","Previous "+e,()=>nn[i]=(nn[i]+t.length-1)%t.length),s.append(a),o("\u203A","Next "+e,()=>nn[i]=(nn[i]+1)%t.length),Cc.push(()=>a.textContent=t[nn[i]])}else t.forEach((a,c)=>{let l=o("",e+" \xB7 "+Oy[i][c],()=>nn[i]=c);l.style.setProperty("--swatch",a),Cc.push(()=>l.setAttribute("aria-pressed",nn[i]===c))})}function Au(){for(let i of Tr)pc(i.root);Tr=xo?In.build.map((i,e)=>{let t=e===nn.build?xa:{...xa},n=Qi(ga.scene,{...nn,build:e},{motion:t});return n.root.position.x=(e-1)*ga.spacing,n}):[Qi(ga.scene,nn,{motion:xa})];for(let i of Cc)i()}var u0=document.querySelectorAll("#preview [data-motion]");function f0(i){mo=i,Xe("freeze").textContent=mo?"Resume":"Pause",Xe("freeze").title=mo?"Resume animation":"Pause the pose",Xe("freeze").setAttribute("aria-pressed",mo)}function d0(i){_u=i,f0(!1),u0.forEach((e,t)=>e.setAttribute("aria-pressed",t===i))}function Cu(i){xo=i,_a=1,Xe("compare").setAttribute("aria-pressed",i),Xe("preview").firstElementChild.textContent=i?"Select a build \xB7 Drag to rotate":"Drag to rotate \xB7 Zoom to inspect",Au()}u0.forEach((i,e)=>i.onclick=()=>d0(e));Xe("compare").onclick=()=>Cu(!xo);Xe("freeze").onclick=()=>f0(!mo);function Ru(i=!1){Rt||$n||wn||(Kt.stop(),Kt.close(),nn=i?{...hs}:{...go},yu=0,xa={},wu(),ya({type:"stop"}),Ns=0,$n=!0,Tt.visible=!1,Xe("tag").hidden=!0,Xe("preview").hidden=Xe("editor").hidden=!1,document.body.classList.add("edit"),Ic(),Eu(!1),d0(0),Cu(i||location.hash==="#builds"))}Xe("edit").onclick=()=>Ru();function Iu(i){for(let e of Tr)pc(e.root);Tr=[],i&&(go=nn,pc(Sr.root),Sr=Qi(Tt,go),Mr.look=go,Mr.save()||zn("Appearance changed for this visit only.")),(location.hash==="#builds"||location.hash==="#study")&&history.replaceState(null,"",location.pathname+location.search),Tt.visible=!0,$n=!1,Kt.refresh(),Xe("preview").hidden=Xe("editor").hidden=!0,document.body.classList.remove("edit")}Xe("cancel").onclick=()=>Iu(!1);Xe("done").onclick=()=>Iu(!0);Xe("dice").onclick=()=>{for(let[i,e]of Object.entries({...In,...cs}))nn[i]=Math.floor(Math.random()*e.length);nn.form&&(nn.beard=0),Au()};addEventListener("keydown",i=>{if(i.key==="Escape"&&!Xe("tablet").open)if($n)Iu(!1);else if(!Ti.hidden)Er();else if(Bn.locked||!l0.hidden)wu();else{if(Kt.close()||Kt.stop()||Kt.collapse())return;!Rt&&!wn&&(Kt.stop(),ya({type:"stop"}))}});function By(i,e){if(wn){Py(i);return}if(!Rt){let o=xn.view.metres,a=xn.advance(e),c=xn.view;Tt.position.set(c.point[0],0,c.point[1]),Tt.rotation.y+=ti(Tt.rotation.y,c.heading)*(1-Math.exp(-17*i)),Sr.animate(hn,i,c.metres-o,c.running),c.route||(ss.visible=!1);for(let l of a)Uy(l);return}let t=ns,n=ns.position;Ns+=(ts.length?4.82-Ns:-Ns)*(1-Math.exp(-4*i));let r=Ns*i;for(;ts.length&&r>0;){let[o,a]=ts[0],c=o-n.x,l=a-n.z,h=Math.hypot(c,l);h>.001&&(Fs=Math.atan2(c,l));let u=Math.min(r,h);if(h>0&&(n.x+=c/h*u,n.z+=l/h*u),r-=u,u>=h)ts.shift();else break}if(Rt&&n.z<-.026&&(Fs=-Ue/2),t.rotation.y+=ti(t.rotation.y,Fs)*(1-Math.exp(-5*i)),!ts.length){ss.visible=!1,Ns=0;let o=xu;xu=null,o?.()}Sr.animate(hn,i,0)}var $p=-1,Kp,jp;function zy(i){let e=xn.view,t=Rt?ts:e.route?.steps.filter(r=>r.from+r.d>e.metres-e.route.base).map(r=>r.b)??[];if((e.route||ts.length||hn-$p>.09||Kp!==is.yaw||jp!==Tt.rotation.y)&&($p=hn,Kp=is.yaw,jp=Tt.rotation.y,e0.draw(i,is.yaw,Rt?ns.rotation.y:Tt.rotation.y,t,Rt,Mr.life.tick)),ss.visible){let r=1+.45*Math.exp(-10*(hn-n0))+.045*$(hn*6);ss.scale.setScalar(r),ss.rotation.y=hn*.56}let n=xi.targets.get(e.focus),s=Xe("marker");if(s.hidden=!0,n?.height&&!Rt&&l0.hidden&&!Bn.locked){let r=n.root.position.clone();r.y=n.height+.18,r.project(br),r.z<1&&(s.hidden=!1,s.style.left=(r.x+1)*50+"%",s.style.top="calc("+(1-r.y)*50+"% + "+2*$(hn*4)+"px)")}}var Rc=performance.now();document.addEventListener("visibilitychange",()=>{Rc=performance.now()});function p0(i){let e=Math.max(0,Math.min(i-Rc,500)),t=e*.001;if(Rc=i,hn+=t,$n){let n=mo?0:t;yu+=n;for(let s of Tr)s.root.rotation.y=Su,s.animate(yu,n,[0,Ta,Ea][_u]*n,_u===2);ga.render(Os,Math.max(...Tr.map(s=>s.height)),_a,t,xo?nn.build:void 0)}else{By(t,e);let n=Tt.getWorldPosition(Ye());Ay(n),xi.animate(hn,t,Rt?Ns/4.82:0,Rt&&!wn,xn.view.focus,n),Kt.update(hn);let s=Bn.update(hn,t,Rt||wn||os);is.update(t,n,Rt,s),Bn.project(),zy(n),Fy(hn),Os.render(gi,br)}requestAnimationFrame(p0)}(location.hash==="#builds"||location.hash==="#study")&&Ru(location.hash==="#study");p0(Rc);Xe("loader").hidden=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
