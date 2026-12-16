(()=>{var pt={coin:{name:"Obols",stack:!0,about:"Good at any counter in Portus Debitum."},line:{name:"Flax handline",about:"Enough for sardines. The fish stall keeps spare lines for newcomers."},rod:{name:"Reed rod",about:"Catches mullet. Replaces the handline automatically and saves one tick per cast."},net:{name:"Weighted net",about:"Unfurls at the cove for octopus. The fastest way to catch sardines."},bait:{name:"Sandworms",stack:!0,about:"One worm per cast at the outer pilings."},thyme:{name:"Wild thyme",stack:!0,about:"A pinch goes a long way on hot coals."},fish:{name:"Sardine",about:"Silver as a new coin. The wine bar pays four obols for it hot off the grill."},mullet:{name:"Red mullet",about:"Two gold stripes along its flanks. Best with fresh thyme."},octopus:{name:"Octopus",about:"You check the lid twice."},pearl:{name:"Rose pearl",about:"Found in the mouth of a fish under a feeding gull. Thaleia knows a buyer."},grilled:{name:"Grilled sardine",food:4,about:"Salty fingers for the rest of the day."},roast:{name:"Thyme mullet",food:8,about:"A good reason to get up before sunrise."},skewer:{name:"Octopus skewer",food:14,about:"Crisp at the edges, tender in the middle."}},Ot={shallows:{name:"Inner pier",catch:"fish",level:1,gear:["line","rod","net"],ticks:7,xp:12,point:[-7.1,-1.69],landing:[-7.1,-2.87]},pilings:{name:"Outer pilings",catch:"mullet",level:2,gear:["rod"],cost:{bait:1},ticks:8,xp:24,point:[-7.92,-5.43],landing:[-7.92,-4.31]},cove:{name:"Potter\u2019s cove",catch:"octopus",level:4,gear:["net"],ticks:9,xp:40,point:[-6.69,5.51],landing:[-5.14,5.62]}},ri={grilled:{level:1,cost:{fish:1},ticks:4,xp:12},roast:{level:2,cost:{mullet:1,thyme:1},ticks:5,xp:24},skewer:{level:4,cost:{octopus:1,thyme:1},ticks:6,xp:42}},so={fish:{name:"Thaleia\u2019s stall",stock:{line:0,bait:1,rod:14,net:62,fish:5},buys:{fish:2,mullet:6,octopus:11,pearl:34},line:"I\u2019ll buy anything from the sea. Except sandals. I\u2019ve got my own."},fruit:{name:"Ione\u2019s stall",stock:{thyme:2,grilled:7},buys:{fish:1,mullet:4,grilled:3,roast:8},line:"Rub a sprig between your fingers. There. Now imagine that on a mullet."},counter:{name:"The wine bar",stock:{grilled:6,roast:14,skewer:24},buys:{grilled:4,roast:10,skewer:17,pearl:24},line:"The first table\u2019s still waiting on its supper. What have you got?"}},Vp=["Fishing","Cooking"],ca=i=>32*(i-1)*(i-1),pr=i=>1+Math.floor(Math.sqrt(i/32)),Un=(i,e)=>i.bag.reduce((t,n)=>t+(n?.id===e?n.qty:0),0),xc=i=>i.bag.filter(Boolean).length,la=i=>Number.isSafeInteger(i)&&i>0&&i<=1e8;function Hp(){let i=Array(28).fill(null);return i[0]={id:"line",qty:1},{bag:i,xp:{Fishing:0,Cooking:0},fed:0,pending:0,paid:!1,casts:0,tick:0,ground:[],breakfast:"new",credit:!1}}var Gp=["new","errand","story","bowl","watch","refund","jar","hired","regulars"];function yu(i){let e=Hp();if(!i||!Array.isArray(i.bag)||i.bag.length!==28)return e;let t=n=>Object.hasOwn(pt,n?.id)&&la(n.qty)&&(pt[n.id].stack||n.qty===1);e.bag=i.bag.map(n=>t(n)?{id:n.id,qty:n.qty}:null);for(let n of["fed","pending","casts","tick"])la(i[n])&&(e[n]=i[n]);for(let n of["credit","paid"])e[n]=i[n]===!0;for(let n of Vp)la(i.xp?.[n])&&(e.xp[n]=i.xp[n]);return Gp.includes(i.breakfast)&&(e.breakfast=i.breakfast),Array.isArray(i.ground)&&(e.ground=i.ground.filter(n=>t(n)&&Array.isArray(n.point)&&n.point.length===2&&n.point.every(Number.isFinite)).slice(0,28)),e}function $i(i,e={},t={}){let n=i.bag.map(s=>s&&{...s});for(let[s,r]of Object.entries(e)){let o=r;for(let a=0;a<n.length&&o;a++){if(n[a]?.id!==s)continue;let l=Math.min(o,n[a].qty);o-=l,(n[a].qty-=l)||(n[a]=null)}if(o)return"You need "+r+" "+pt[s].name.toLowerCase()+"."}for(let[s,r]of Object.entries(t)){let o=r;if(!o)continue;let a=pt[s].stack,l=a&&n.find(c=>c?.id===s);if(l){l.qty+=o;continue}for(;o>0;){let c=n.indexOf(null);if(c<0)return"Bag full. Sell or drop something to make room.";let h=a?o:1;n[c]={id:s,qty:h},o-=h}}i.bag=n}function Ki(i,e=0){e&&!i.paid&&(i.pending+=e,i.paid=!0),i.pending&&!$i(i,{},{coin:i.pending})&&(i.pending=0)}function _c(i,e,t,n){let s=so[e],r=(n?s?.buys:s?.stock)?.[t];return Number.isFinite(r)?n&&e==="fish"&&t==="fish"&&i.credit?r+1:r:null}var xu=Object.keys(Ot),ji=i=>xu[Math.floor(i/50)%xu.length];function ro(i,e){return Ot[e].gear.filter(t=>Un(i,t)).at(-1)}function Rs(i,e,t){let n=Object.hasOwn(Ot,e)?Ot[e]:null,s=n||(Object.hasOwn(ri,t)?ri[t]:null),r=n?"Fishing":"Cooking";if(!s)return"Unknown task.";if(pr(i.xp[r])<s.level)return"Requires "+r+" level "+s.level+".";if(n&&!ro(i,e))return"Get a "+pt[n.gear[0]].name.toLowerCase()+" at the fish stall.";for(let[o,a]of Object.entries(s.cost??{}))if(Un(i,o)<a)return"Missing "+pt[o].name.toLowerCase()+".";if(n&&xc(i)===28)return"Bag full. Sell your catch at the fish stall."}function vu(i,e,t){if(!Ot[e])return ri[t].ticks;let n=ro(i,e);return Ot[e].ticks-(n==="net"?2:n==="rod"?1:0)}function _u(i,e,t){let n=pr(i.xp[e]);i.xp[e]+=t;let s=pr(i.xp[e]);return{skill:e,xp:t,level:s,up:n<s}}function mr(i,e){let{type:t,id:n,shop:s,index:r}=e,o=Number.isInteger(r)?i.bag[r]:null;switch(t){case"buy":case"sell":{let a=t==="sell",l=e.qty??1,c=_c(i,s,n,a);if(c===null||!la(l)||l>1e4)return{error:"That trade isn\u2019t available."};if(!a&&["rod","net","line"].includes(n)&&(l>1||Un(i,n)))return{error:"You already have that tool."};let h={[n]:l},d={coin:c*l},f=$i(i,a?h:d,a?d:h);return f?{error:f}:(Ki(i),{text:(a?"Sold ":"Bought ")+l+" \xD7 "+pt[n].name+" \xB7 "+(a?"+":"\u2212")+l*c+" obols"})}case"move":return!o||!Number.isInteger(e.to)||e.to<0||e.to>=28?{error:"Choose another slot."}:([i.bag[r],i.bag[e.to]]=[i.bag[e.to],o],{});case"drop":return!o||!Array.isArray(e.point)||e.point.length!==2||!e.point.every(Number.isFinite)||i.ground.length>=28?{error:"Pick something up first."}:(i.ground.push({...o,point:e.point.slice()}),i.bag[r]=null,Ki(i),{text:"Dropped "+pt[o.id].name+"."});case"pickup":{let a=i.ground[r];if(!a||!Number.isInteger(r))return{error:"That\u2019s no longer there."};let l=$i(i,{},{[a.id]:a.qty});return l?{error:l}:(i.ground.splice(r,1),{text:"Picked up "+pt[a.id].name+"."})}case"eat":{let a=pt[o?.id]?.food;return a?(i.bag[r]=null,i.fed+=a,Ki(i),{text:"+25% Fishing XP for the next "+i.fed+" catches."}):{error:"That isn\u2019t a meal."}}case"catch":{let a=Ot[n];if(!Object.hasOwn(Ot,n))return{error:"Choose a fishing spot."};let l=Rs(i,n);if(l)return{error:l};let c=ji(i.tick)===n,h=c&&(i.casts+1)%7===0,d=$i(i,a.cost,{[a.catch]:1});if(d)return{error:d};i.casts++;let f=c&&!$i(i,{},{[h?"pearl":a.catch]:1}),p=a.xp+(c?a.xp/2:0)+(i.fed?a.xp/4:0);return i.fed&&i.fed--,{text:pt[a.catch].name+(f?h?" + rose pearl!":" \xD7 2":"")+(c?" \xB7 Shoal":""),..._u(i,"Fishing",p)}}case"cook":{let a=ri[n];if(!Object.hasOwn(ri,n))return{error:"Choose a recipe."};let l=Rs(i,null,n)||$i(i,a.cost,{[n]:1});return l?{error:l}:{text:pt[n].name,..._u(i,"Cooking",a.xp)}}case"breakfast":{let l={new:{take:"errand"},errand:{hear:"story",pool:"bowl",return:"refund"},story:{pool:"bowl",return:"refund",hire:"watch"},bowl:{feed:"jar"},watch:{feed:"hired"},refund:{return:"regulars"}}[i.breakfast]?.[e.choice];if(typeof l!="string")return{error:"That errand has changed."};if(e.choice==="feed"&&!e.stall){let c=$i(i,{fish:1});if(c)return{error:c}}if(i.breakfast=l,["jar","hired","regulars"].includes(l)){i.credit=!0;let c=!!$i(i,{},{grilled:1});return c&&(i.pending+=4),Ki(i),{text:"Thaleia now pays 3 obols per sardine. "+(c?"4 obols held for a free slot.":"She wrapped up a grilled sardine for you.")}}return{}}default:return{error:"Unknown action."}}}var Mu="The First Thing You Hear",gr=[3,7,14,12],vc=[5,8,10,1];function Su(i=0){return{stage:"offer",layout:i,bells:vc[i],pulls:0}}function wu(i){return Su((i.layout+1)%vc.length)}var Zt={sale:{bion:"There\u2019s a chair free by the stove. The one by the door\u2019s taken.",nikos:"I made nine crossings yesterday. On the tenth I sat in the boat for an hour and let the man on the other side wave.",fee:5,role:"Wine seller",text:"Petrel sold. Bion has his bar. Nikos works the skiff."},grain:{fee:0,bion:"If you want work, put your name down. If you want to know how my hand is, ask me on the way home.",nikos:"He hired six men this morning. Sent two home for being drunk and another one for calling him sir.",role:"Hiring clerk",text:"Nikos found Bion lighter work. Petrel stayed in the family."},hands:{fee:0,bion:"The lad asked for a share of the catch. Good sign. He\u2019s seen us fish.",nikos:"I still wake up early to help him with the jars. By the time I get there he\u2019s sitting on one, eating his breakfast.",role:"Fisherman",text:"The brothers hired a lad to do the lifting. They kept Petrel."},signed:{bion:"Try the olives. Nikos brings me a jar every week. I\u2019m starting to think he\u2019s buying them back off the customers.",nikos:"If Damaris writes, tell her I\u2019ve put three aside already. Four if my brother ever pays for those olives.",fee:2,role:"Wine seller",text:"You witnessed the lease. Nikos kept Petrel and pledged his skiff."},baths:{fee:0,bion:"I went to look at that counter by the baths. I\u2019d have to sell towels as well. I can sell towels.",nikos:"Doros has offered to be our witness. I\u2019ve told him which day. I\u2019ve told his mother which day, too.",role:"Quay porter",text:"The lease went to someone else. The brothers are looking by the baths."}},Tu={offer:["Bion","Speak to Bion"],bells:["arch","Quiet the bells at the west arch"],ready:["arch","Wave to Bion at the arch"],public:["Nikos","Answer Nikos at the arch"],figs:["Nikos","Hear what Nikos heard"],lease:["Damaris","Meet Nikos at the wine bar"]};function co(i){return Zt[i.stage]?["Bion",i.visited?"Quest complete":"Find Bion the next day"]:Tu[i.stage]}function Eu(i){let e=i?.layout,t=Su(Number.isInteger(e)&&vc[e]?e:0);return!i||![...Object.keys(Tu),...Object.keys(Zt)].includes(i.stage)||(t.stage=i.stage,t.stage==="bells"&&Number.isInteger(i.bells)&&i.bells>0&&i.bells<=15?(t.pulls=Number.isSafeInteger(i.pulls)&&i.pulls>0?i.pulls:0,(i.bells!==15||t.pulls>0)&&(t.bells=i.bells)):t.stage!=="offer"&&t.stage!=="bells"&&(t.bells=0),Zt[t.stage]&&i.visited===!0&&(t.visited=!0)),t}function Au(i){let e;for(let t=1;t<=15;t++){let n=i,s=[];gr.forEach((r,o)=>{t&1<<o&&(n^=r,s.push(o))}),!n&&(!e||s.length<e.length)&&(e=s)}return e}var Wp={offer:{accept:"bells"},ready:{sell:"sale",expose:"public",listen:"figs"},public:{tell:"grain",private:"hands"},figs:{follow:"lease",decline:"baths"},lease:{witness:"signed",decline:"baths"}};function bc({balance:i,pledge:e}){return i!==10?"Nikos taps the stack. \u201CThere\u2019s twenty there already. She only wants thirty in all.\u201D":e!=="skiff"?"\u201CPetrel\u2019s how I\u2019ll pay her back. It\u2019s the little skiff she can take if I don\u2019t.\u201D":null}function Cu(i,e,t){if(e==="witness"&&(!t||bc(t)))return i;if(i.stage==="bells"&&Number.isInteger(e)&&gr[e]){let s=i.bells^gr[e];return{...i,stage:s?"bells":"ready",bells:s,pulls:i.pulls+1}}if(Zt[i.stage]&&e==="finish"&&!i.visited)return{...i,visited:!0};let n=Wp[i.stage]?.[e];return typeof n!="string"?i:{...i,stage:n}}var xr=(i,e,t)=>({who:i,text:e,mood:t}),Ke=(i,e)=>xr("Bion",i,e),Sn=(i,e)=>xr("Nikos",i,e),oo=(i,e)=>xr("Damaris",i,e),Mn=(i,e)=>xr("you",i,e),Lt=(i,e)=>({who:e,text:i,silent:!0}),cn=(i,e,t)=>({label:i,to:e,mood:t}),hn=(i,e,t)=>({label:i,to:e,event:t,silent:!0}),mt=(i,...e)=>({lines:i,choices:e}),xi=hn("Walk away.","walk"),lo=hn("Leave."),yc=cn("What do you need the money for?","hand"),bu=cn("Could Nikos buy your half?","short"),ao=hn("Back to the harbor.",null,"finish"),Xp=hn("Leave without signing.","lost","decline"),qp={offer:mt([Ke("How loud can you shout?","wary")],cn("HOW MUCH?","loud","shout"),cn("What do you need shouted?","job"),hn("Pull your sleeve free.","walk")),loud:mt([Lt("The man at the shrine turns round. Bion smiles and waves.","Bion"),Ke("Lovely. That\u2019s about right.","smile"),Ke("Five obols. Keep it down for a bit.","quiet")],cn("What\u2019s the job?","job"),xi),walk:mt([Lt("Bion steps aside. A moment later you hear him trying his luck with someone else.","Bion"),Ke("How loud can you shout?"),xr("Ione","You know damn well how loud I can shout, Bion.","dry")],lo),job:mt([Ke("See the fellow at the shrine? My brother Nikos.","wary"),Ke("When he walks through this arch and takes his fingers out of his ears, shout \u201CSell it!\u201D"),Ke("Five obols if you do it.")],cn("Why\u2019s he got his fingers in his ears?","hermes"),cn("Sell what?","boat"),xi),hermes:mt([Ke("You whisper a question to Hermes, stop up your ears and walk out of the market."),Ke("First thing you hear outside, that\u2019s his answer."),Mn("And you want it to be me."),Ke("Well, he\u2019d know my voice.","dry")],cn("What\u2019s he thinking of selling?","terms"),xi),terms:mt([Ke("Our fishing boat, Petrel. Half his, half mine. We\u2019ve got a buyer offering sixty obols. I want my thirty."),Mn("What will he do for work?"),Ke("He\u2019s still got his little skiff. Says there\u2019s no money in ferrying people across the bay.")],yc,xi),boat:mt([Ke("Our fishing boat, Petrel. We own half each. There\u2019s a man offering sixty obols for her."),Ke("I want my thirty. Nikos says he can\u2019t make a living ferrying people in his little skiff."),Ke("So he\u2019s gone to ask Hermes."),Mn("And if I shout, he\u2019ll take that for an answer?"),Ke("That\u2019s how it works here. You ask Hermes, cover your ears and walk out. First thing you hear outside is what the god says.")],yc,cn("Why don\u2019t you shout it?","voice"),xi),voice:mt([Ke("We shared a bed till I was fourteen. I can\u2019t so much as fart in the next room without him knowing it\u2019s me.","dry")],yc,xi),hand:mt([Lt("Bion rests his right hand on the wall. With his left he straightens two of the fingers.","Bion"),Ke("Dropped a jar of oil yesterday. That\u2019s the third.","down"),Ke("The woman who runs the wine bar\u2019s giving up the lease. Thirty obols and the place is mine. I can do most of it sitting down.")],bu,cn("Does he know about your hand?","oil"),xi),oil:mt([Ke("He knows about the oil."),Mn("What did you tell him?"),Ke("That I\u2019d been drinking.","down"),Mn("And that\u2019s better?"),Ke("I can tell him I\u2019ve stopped drinking.","quiet")],bu,xi),short:mt([Ke("He\u2019s got twenty. My half\u2019s worth thirty. I asked the landlady if she\u2019d wait for the other ten."),Ke("She\u2019s off to live with her son in Rhodes. She wants the lot before she goes."),Mn("Where\u2019s my five coming from, then?"),Lt("Bion counts five obols into his palm.","Bion"),Ke("There goes the wine for opening night.","dry"),Lt("A gust off the bay sets the bells clattering overhead.","Bion"),Ke("Oh, hell. Last time those went off he took it to mean he should join the navy."),Ke("Tie them up first, will you? The cords are linked. Then give me a wave and I\u2019ll let him through.")],hn("Take the job. Quiet the bells.",null,"accept"),xi),waiting:mt([Ke("Keep the bells quiet. Wave when you\u2019re ready."),Ke("Five obols to shout \u201CSell it!\u201D as soon as his hands come down.","quiet")],lo),question:mt([Sn("Give me a minute. I\u2019m trying to work out how to ask a god a question without telling him what to say.","down")],lo),answer:mt([Lt("A boy puts two figs back. Ione opens her mouth to call after him. Nikos lowers his hands. You can speak first.","Nikos")],{...cn("Sell it!","sold","shout"),event:"sell"},{...cn("Bion offered me five obols to shout \u201CSell it!\u201D","public"),event:"expose"},hn("Keep quiet and listen.","figs","listen")),sold:mt([Lt("Your voice echoes off the houses. Nikos looks up at the sky.","Nikos"),Sn("All right, then.","down"),Lt("Nikos goes to shake hands with the buyer. Bion slips you five warm coins.","Bion"),Ke("Come by the wine bar tomorrow. I\u2019ll put out some olives.","smile")],hn("Let the evening pass.")),public:mt([Sn("Five? I\u2019ve been buying your bloody drinks all week.","dry"),Ke("Can we do this somewhere else?","wary"),Sn("No, I think we\u2019ve got a pretty good crowd.","dry"),Lt("Bion walks off. Nikos watches him go.","Nikos")],{...cn("He\u2019s having trouble with his hand.","told"),event:"tell"},{...cn("Go after him. He ought to tell you himself.","alone"),event:"private"}),told:mt([Sn("His hand?"),Mn("He\u2019s losing his grip. He wants to take over the wine bar."),Lt("Nikos looks at the oil stain down the front of Bion\u2019s tunic.","Nikos"),Sn("Oh, shit. I made him pay for that jar.","down")],hn("Let him catch up with Bion.")),alone:mt([Lt("Nikos follows Bion down the steps. Whatever they say to each other is lost in the noise of the market.","Nikos")],hn("Let the evening pass.")),figs:mt([xr("Ione","Take them, love. Your mother can pay me when she\u2019s got it.","smile"),Lt("The boy takes the figs. Nikos watches him run off.","Nikos"),Sn("Did you hear that?"),Mn("I did."),Sn("Come with me to the wine bar. I want the landlady to hear that word for word.")],hn("Meet him at the wine bar.",null,"follow"),hn("Repeat the words and go.","lost","decline")),lease:mt([Lt("Nikos sets twenty obols on the counter.","Nikos"),Sn("I\u2019m buying Bion\u2019s half of our fishing boat. Here\u2019s twenty towards his lease. I\u2019ll owe you ten."),oo("I\u2019ve already told him. Thirty up front.","dry"),Sn("I asked Hermes. Go on, tell her what he said.")],cn("Take them, love. Your mother can pay me when she\u2019s got it.","termsOfLease")),termsOfLease:mt([oo("That\u2019s very generous of my mother. She\u2019s been dead nine years.","dry"),Sn("Look, if I don\u2019t pay by spring, you can have my skiff."),Lt("She runs her thumb down the little stack of coins.","Damaris"),oo("The little one tied up at the pier?"),Sn("That\u2019s the one."),oo("All right. I\u2019ll give your friend here two obols to witness it.")],{...hn("Check the wax tablet.","seal","witness"),challenge:"lease"},Xp),seal:mt([Lt("You press your seal into the wax. Damaris pays you from her own purse.","Damaris"),oo("Here\u2019s your two. You\u2019d be amazed how often a man forgets which boat he meant.","dry")],hn("Let the evening pass.")),lost:mt([Lt("By the time Nikos returns with Doros as a witness, Damaris has already let the bar.","Nikos")],hn("Let the evening pass.")),sale:mt([Lt("Bion\u2019s put a stool by the stove. There\u2019s a second one beside it.","Bion"),Mn("Is Nikos coming?"),Ke("He\u2019s taking people across the bay in the skiff. Said he\u2019d come when he\u2019d earned what he used to make fishing.","down"),Lt("Bion stirs the pot.","Bion"),Ke("Have you eaten?")],ao),grain:mt([Lt("Bion is taking names for a crew to unload the grain boats. He holds the tablet steady with his knee.","Bion"),Ke("Nikos got me this. Reckons I can tell a lazy bastard when I see one."),Mn("And the boat?"),Ke("Still ours."),Lt("He hands you the tablet.","Bion"),Ke("Next time somebody asks about my hand, send them to me.","quiet")],ao),hands:mt([Ke("We\u2019ve taken on a lad to do my lifting. Wages come out of my half of the catch."),Mn("Did you tell Nikos?"),Ke("Showed him. He tried to straighten the fingers for me."),Lt("He looks towards the pier.","Bion"),Ke("He was always a bit thick about what he could mend.","smile")],ao),signed:mt([Lt("Bion is behind the counter, pouring with his left hand.","Bion"),Mn("I thought you couldn\u2019t afford wine."),Ke("I had five obols left over, didn\u2019t I?","smile"),Lt("He gives you the first cup.","Bion")],ao),baths:mt([Ke("Nikos took Doros along to witness the lease. Too late. Somebody else got it."),Mn("What will you do?"),Ke("There\u2019s another counter to let by the baths. I\u2019m taking a witness with me this time.")],ao)};function Ru(i,e){return e==="afterBion"?mt([Ke(Zt[i.stage].bion)],lo):e==="afterNikos"?mt([Sn(Zt[i.stage].nikos)],lo):qp[e]}function Iu(i,e){if(Zt[i.stage]&&e==="Nikos")return"afterNikos";if(i.visited&&e==="Bion")return"afterBion";if(e==="Bion"){if(i.stage==="offer"||Zt[i.stage])return i.stage;if(i.stage==="bells"||i.stage==="ready")return"waiting"}if(e==="Nikos"){if(["public","figs","lease"].includes(i.stage))return i.stage;if(!Zt[i.stage])return"question"}if(e==="Damaris"&&i.stage==="lease")return"lease"}var Pu="obol.port.player.v2";function Lu(i){let e=!0;function t(l){try{return JSON.parse(i.getItem(l))}catch{return e=!1,null}}let n=t(Pu),s=n?.oracle??t("obol.port.oracle.v1"),r=Eu(s),o=yu(n?.life);n||Ki(o,Zt[r.stage]?.fee);let a={oracle:r,life:o,look:n?.look??t("obol.port.look.v1"),recent:Array.isArray(s?.recent)?s.recent.filter(l=>typeof l=="string").slice(-34):[],get saved(){return e},save(){try{i.setItem(Pu,JSON.stringify({look:a.look,life:o,oracle:{...a.oracle,recent:a.recent}})),e=!0}catch{e=!1}return e}};return a}function Du(i){let e=null,t=0;function n({spot:l,dish:c,once:h=!1},d=t){let f=Rs(i,l,c);return f?{error:f}:(e={spot:l,dish:c,once:h,tool:l&&ro(i,l),start:d,ticks:vu(i,l,c)},{})}function s(){e=null}function r(){if(e)return e.spot&&ro(i,e.spot)!==e.tool?"Fishing gear changed. Cast again.":Rs(i,e.spot,e.dish)}function o(l){let c=[];for(;t<l;){if(t++,i.tick++,!e||t<e.start+e.ticks)continue;let{spot:h,dish:d,once:f}=e,p=r(),g=p?{error:p}:mr(i,h?{type:"catch",id:h}:{type:"cook",id:d}),x=g.error||r();f||x?s():e.start=t,c.push({...g,finished:!e,reason:h?x:null})}return c}function a(l){return e?Math.max(0,Math.min(1,(l-e.start)/e.ticks)):0}return{start:n,cancel:s,advance:o,progress:a,invalid:r,get job(){return e}}}var ho=(i,e)=>i>=-5.27&&i<=11.6&&e>=-10.75&&e<=12.6||i>=-9.76&&i<=-5&&Math.abs(e+3.6)<=.91,Mc=(i,e)=>i>=-30&&i<=-8.17&&e>=-.03&&e<=17;function Hn(i,e){return Math.atan2(Math.sin(e-i),Math.cos(e-i))}function Uu(i){let n=(f,p)=>Math.round((f+12)/.25)+100*Math.round((p+12)/.25),s=f=>[f%100*.25-12,Math.floor(f/100)*.25-12],r=(f,p)=>ho(f,p)&&!i.some(([g,x,m,u])=>u===void 0?(f-g)**2+(p-x)**2<m*m:Math.abs(g-f)<m&&Math.abs(x-p)<u),o=([f,p],[g,x])=>{if(!ho(f,p)||!ho(g,x))return!1;let m=g-f,u=x-p,_=m*m+u*u;if(!_)return r(f,p);if(f<-5.27!=g<-5.27&&Math.abs(p+u*(-5.27-f)/m+3.6)>.91)return!1;for(let[v,y,T,S]of i){let A=v-f,C=y-p;if(S===void 0){let b=Math.min(1,Math.max(0,(A*m+C*u)/_));if((A-m*b)**2+(C-u*b)**2<T*T-1e-10)return!1}else{if(!m&&Math.abs(A)>=T||!u&&Math.abs(C)>=S)continue;let b=m?(A-Math.sign(m)*T)/m:-1/0,M=u?(C-Math.sign(u)*S)/u:-1/0,P=m?(A+Math.sign(m)*T)/m:1/0,L=u?(C+Math.sign(u)*S)/u:1/0;if(Math.max(0,b,M)<Math.min(1,P,L)-1e-10)return!1}}return!0},a=new Set;for(let f=0;f<1e4;f++)r(...s(f))&&a.add(f);let l=new Map,c=[1,-1,100,-100,101,99,-101,-99];function h(f,p,g){if(!g&&l.has(f))return l.get(f);let x=[];for(let m of c){let u=f+m;if(!a.has(u))continue;let _=s(u);o(p,_)&&x.push({j:u,p:_,length:Math.hypot(_[0]-p[0],_[1]-p[1])})}return g||l.set(f,x),x}function d(f,p){if(r(...p)&&o(f,p))return[p];if(!r(...p)){let S=1/0,A=p;for(let C of a){let[b,M]=s(C),P=(b-p[0])**2+(M-p[1])**2;P<S&&(S=P,A=[b,M])}p=A}let g=S=>Math.hypot(S[0]-p[0],S[1]-p[1]),x=n(...f),m=[x],u=new Map([[x,{cost:0,score:0,p:f}]]),_=x;for(;m.length;){let S=0;for(let b=1;b<m.length;b++)u.get(m[b]).score<u.get(m[S]).score&&(S=b);let A=m[S];m[S]=m[m.length-1],m.pop();let C=u.get(A);if(g(C.p)<g(u.get(_).p)&&(_=A),g(C.p)<.25*.75)break;for(let{j:b,p:M,length:P}of h(A,C.p,A===x)){let L=C.cost+P;(u.get(b)?.cost??1/0)<=L+1e-7||(u.has(b)||m.push(b),u.set(b,{from:A,p:M,cost:L,score:L+g(M)}))}}let v=[];for(let S=_;S!==x;S=u.get(S).from)v.unshift(u.get(S).p);o(u.get(_).p,p)&&v.push(p);let y=[],T=f;for(;v.length;){let S=v.length-1;for(;S>0&&!o(T,v[S]);)S--;y.push(T=v[S]),v.splice(0,S+1)}return y}return{free:r,route:d,clear:o}}var Ls=600,ha=1.64,ua=3.92,Ds=[-9.32,-3.075],_r=18,Sc=21,Is=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]),Ps=(i,e)=>Math.atan2(e[0]-i[0],e[1]-i[1]),Fu=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t];function Yp(i,e,t,n,s){let r=[],o=0,a=i;for(let f of e){let p=Is(a,f);p<1e-7||(r.push({a,b:f,from:o,d:p}),o+=p,a=f)}if(!r.length)return null;t=Math.min(t,Math.sqrt(2*_r*o));let l=Math.min(n,Math.sqrt((2*o+t*t/Sc)/(1/Sc+1/_r))),c=Math.abs(l-t)/Sc,h=Math.max(0,(o-(t+l)*c/2-l*l/(2*_r))/l),d=c+h+l/_r;return{steps:r,length:o,speed:t,peak:l,start:s,ramp:c,cruise:h,duration:d}}function Nu(i,e){let t=i.find(n=>e<n.from+n.d);return t?Fu(t.a,t.b,(e-t.from)/t.d):i.at(-1).b}function Zp(i,e){let{steps:t,length:n,start:s,duration:r,peak:o,ramp:a,cruise:l}=i,c=(e-s)/1e3,h,d;if(c>=r)return{point:t.at(-1).b,speed:0,d:n,heading:Ps(t.at(-1).a,t.at(-1).b)};c<a?(h=i.speed+(o-i.speed)*c/a,d=(h+i.speed)*c/2):c<a+l?(h=o,d=(o+i.speed)*a/2+o*(c-a)):(h=_r*(r-c),d=n-h*h/(2*_r));let f=Nu(t,d);return{point:f,speed:h,d,heading:Ps(f,Nu(t,d+.11*h+.02))}}function Jp(i,e,t){let{point:n,reach:s=.94,landing:r}=t;if(r){let h=i.route(e,r);return Is(h.at(-1)??e,r)<.19?h:null}let o=Ps(n,e),a=[];Is(e,n)<=s+.18&&Is(e,n)>s-.24&&a.push(e);for(let h=0;h<20;h++){let d=o+Math.ceil(h/2)*(h%2?-1:1)*Math.PI/10,f=[n[0]+s*Math.sin(d),n[1]+s*Math.cos(d)];i.free(...f)&&a.push(f)}let l=a.filter(h=>t.solid||i.clear(h,Fu(n,h,.56))),c=l.find(h=>i.clear(e,h));if(c)return[c];for(let h of l){let d=i.route(e,h);if(Is(d.at(-1)??e,h)<=.12)return d}return null}function ku(i,e,t=[0,.29]){let n={at:0,point:t,heading:-.05,speed:0,metres:0,running:!1,route:null,action:null,focus:null},s=[],r=0,o=n;function a(f,p){if(!f.route)return{...f,at:p};let{point:g,speed:x,d:m,heading:u}=Zp(f.route,p),_=f.action?.point,v=_?Hn(u,Ps(g,_)):0,y=Math.max(0,1-(f.route.length-m)/.23);return{...f,at:p,point:g,speed:x,metres:f.route.base+m,route:x===0&&p>f.route.start?null:f.route,heading:u+v*y}}function l(f,p,g,x=f.running){let m=f.speed;p.length&&(m*=Math.max(0,Math.cos(Hn(f.heading,Ps(f.point,p[0])))));let u=Yp(f.point,p,m,x?ua:ha,f.at);return u&&(u.base=f.metres),{...f,action:g,running:x,route:u,speed:u?m:0,focus:g?.id??null,heading:u?Ps(f.point,p[0]):g?Ps(f.point,g.point):f.heading}}function c(f,p,g){switch(p.type){case"pace":{if(typeof p.running!="boolean")return null;if(!f.route)return{...f,running:p.running};let x=f.route.steps.filter(m=>m.from+m.d>f.metres-f.route.base+1e-7).map(m=>m.b);return l(f,x,f.action,p.running)}case"walk":return!Array.isArray(p.point)||p.point.length!==2||!p.point.every(Number.isFinite)?null:l(f,i.route(f.point,p.point),null);case"act":{let x=e.get(p.id);if(!x?.verbs.includes(p.verb))return null;let m={id:p.id,verb:p.verb,point:g},u=Jp(i,f.point,{...x,point:g});return u&&l(f,u,m)}case"stop":return l(f,[],null);case"release":return{...f,focus:null};default:return null}}function h(f){let p=f.type==="act"?e.get(f.id)?.point.slice():void 0,g=c(o,f,p);return g?(s.push({at:r,input:{...f,point:f.point?.slice()},observed:p}),o=g,!0):!1}function d(f){r+=f;let p=[];for(;r+1e-7>=n.at+Ls;){let g=n.at+Ls;for(let x of s)n=a(n,x.at),n=c(n,x.input,x.observed)??n;if(s=[],n=a(n,g),!n.route&&n.action){let x=n.action,m=e.get(x.id);m&&Is(m.point,x.point)<.15&&Is(n.point,m.landing??m.point)<=(m.landing?.2:(m.reach??.94)+.2)?p.push({...x,tick:g/Ls}):(n.focus=null,p.push({verb:"miss"})),n.action=null}o=n}return o=a(o,r),p}return{send:h,advance:d,get view(){return o},get snapshot(){return n}}}var $p={new:["Nikos","Speak to Nikos about the cat"],errand:["Thaleia","Take the coin to Thaleia"],story:["Thaleia","Tell Thaleia about Myrto"],refund:["Nikos","Return the coin to Nikos"],bowl:["bowl","Put a sardine in the cat\u2019s bowl"],watch:["bowl","Feed the cat before the first shift"],jar:[null,"The cat\u2019s meals are paid for till summer."],regulars:[null,"Nikos buys his own dinner here now."],hired:[null,"There\u2019s a stool for the new gull keeper."]};function yr(i){let[e,t]=$p[i.breakfast];return{id:e,label:t,verb:e==="bowl"?"feed":"talk"}}var Ou=(i,e)=>({who:i,text:e}),Gn=i=>Ou("you",i),uo=(i,e)=>({who:i,text:e,silent:!0}),zt=(i,e)=>({label:i,run:e,silent:!0});function Bu({account:i,sequence:e,choose:t,say:n,leave:s,save:r,world:o}){let a=i.life,l=zt("Leave.",s),c=(f,p=!1)=>{let g=mr(a,{type:"breakfast",choice:f,stall:p});o.sites.sync(a),r(),s(),n(g.error??g.text??yr(a).label,a.credit?"Breakfast for One \xB7 Complete":"Breakfast for One")};function h(f,p){let g=zt("Ask about something else.",p),x=m=>Ou(f,m);if(f==="Nikos"&&a.breakfast==="new")return e([x("Here. Pay for the cat\u2019s breakfast tomorrow, would you? Don\u2019t say who sent it.")],[zt("Why can\u2019t you do it?",()=>e([Gn("Why can\u2019t you do it?"),x("I tried. Bought a mullet, left an extra coin on the scales. Got halfway down the pier and there it was, tucked up under the gills."),x("She\u2019ll take it from you. Tell Thaleia you\u2019re fond of the cat.")],[zt("Take the coin.",()=>c("take")),l])),zt("Take the coin to Thaleia.",()=>c("take")),g,l]),!0;if(f==="Myrto"&&a.breakfast==="errand")return e([x("You\u2019re going to the fish stall? Take this along. It\u2019s for the cat.")],[zt("Somebody\u2019s paid for tomorrow.",()=>e([Gn("Somebody\u2019s paid for tomorrow."),x("Friday, then."),Gn("Is everybody doing this?"),x("Oh, I hope so."),x("When I came here, I slept under the baths. Thaleia\u2019s father paid me a fish a day to keep the gulls off his stall."),Gn("Did it work?"),x("He gave me a stool. An hour in, I\u2019d be asleep."),uo(f,"She wipes the wet coin on her skirt."),x("He\u2019d wake me up to pay me.")],[zt("I\u2019ll tell her about the stool. Keep your coin.",()=>c("hear"))])),g,l]),!0;if(f==="Thaleia"){let m=zt("Trade at the stall.",()=>t({verb:"trade",id:"fish"}));if(["errand","story"].includes(a.breakfast)){let _=[zt("Put it in the jar.",()=>e([x("I\u2019ll need a bigger jar. Here, would you put a sardine in his bowl while I finish this order?")],[zt("I\u2019ll feed him.",()=>c("pool"))])),zt("Would you like me to give it back?",()=>e([x("Please. Tell him the stall\u2019s doing all right."),Gn("Is it?"),x("It will be if I can get them to buy their own bloody dinners.")],[zt("Take the coin back.",()=>c("return"))])),zt("Let me think.",s)];return a.breakfast==="story"&&_.unshift(zt("Myrto told me about her first job.",()=>e([Gn("Your father used to pay Myrto in fish. Could you do that for somebody?"),x("Pay them to do what?"),Gn("Keep the gulls off tomorrow."),uo(f,"Thaleia turns the jar over. She counts the coins into little piles of three."),x("There\u2019s a lad who comes round at closing time for the heads. Says he\u2019s got six cats at home."),x("I\u2019ll ask him. Here, give ours his fish. I\u2019m going to see if we\u2019ve still got that stool.")],[zt("I\u2019ll feed him.",()=>c("hire"))]))),e([x("Can I get you something?")],[zt("Somebody\u2019s paid for the cat\u2019s breakfast.",()=>e([Gn("Somebody\u2019s paid for the cat\u2019s breakfast."),x("Was it Nikos?"),Gn("I\u2019d rather keep that to myself."),uo(f,"She lifts the lid of a jar. There are eleven coins inside."),x("That\u2019s just this week.")],_)),m,g,l]),!0}let u={jar:"He\u2019s paid up till the middle of summer.",hired:"Don\u2019t sit there. That\u2019s somebody\u2019s job.",regulars:"Nikos bought a whole mullet yesterday. I gave him his change in front of witnesses.",bowl:"His bowl\u2019s beside the stall. Mind your fingers.",watch:"There\u2019s his bowl. You can use one of mine."}[a.breakfast];if(u)return e([x(u)],[m,g,l]),!0}return f==="Nikos"&&a.breakfast==="refund"?(e([Gn("Thaleia says the stall\u2019s doing all right. She\u2019d like you to buy your own dinner."),x("Well. In that case, I\u2019ll have a mullet."),uo(f,"He holds out the coin again."),Gn("You can do that bit yourself.")],[zt("Leave him to it.",()=>c("return"))]),!0):!1}function d(){let f=[];Un(a,"fish")&&f.push(zt("Give him one of your sardines.",()=>c("feed"))),f.push(zt("Use the fish Thaleia set aside.",()=>c("feed",!0)),zt("Catch a fresh one at the inner pier.",()=>t({verb:"fish",id:"shallows"})),l),e([uo("cat","You tap the rim of the bowl. A paw comes down on your hand to keep it there.")],f)}return{speak:h,bowl:d}}var zu='<path stroke="#e2bb71" d="M12 39 33 6"/><path fill="#91b579" d="M17 31Q5 30 7 20Q17 20 17 31M17 31Q23 21 34 26Q26 35 17 31M22 22Q12 18 16 9Q24 13 22 22M24 19Q31 10 39 15Q35 23 24 19M29 13Q26 6 35 3Q39 10 29 13"/>';function fo(i,e,t=!1){return'<g transform="rotate(-38 22 22)"><path fill="'+e+'" d="M21 18 17 9Q26 9 29 16M23 29 18 34 16 28"/><path fill="'+i+'" d="M39 22Q30 6 11 20L3 14 5 22 3 30 11 24Q30 38 39 22Z"/><path fill="'+e+'" stroke="none" d="M12 23Q28 29 37 22Q29 35 12 23"/><path fill="none" d="M30 16Q25 22 30 28"/><circle fill="#202425" stroke="#f6df9a" cx="33" cy="21" r="2"/>'+(t?'<path stroke="#73381e" d="M14 20 17 25M19 18 22 26M24 18 26 25"/>':'<path stroke="#fff8dc" d="m16 20 8-2"/>')+"</g>"}var Kp={bag:'<path fill="none" stroke="#e9c07d" stroke-width="3" d="M13 18Q12 2 22 4Q32 2 31 18"/><path fill="#a14d2a" d="M8 16Q22 12 36 16L39 36Q22 43 5 36Z"/><path fill="#d88040" d="M7 12Q22 9 37 12L36 24 22 29 8 24Z"/><path fill="#82391f" d="M19 12H25V35H19Z"/><circle cx="22" cy="26" r="4" fill="#f5ca66"/>',skills:'<path fill="#d48b45" d="M4 36 33 7 36 10 8 40Z"/>'+fo("#96d9d8","#4a929b")+'<path fill="#e48b32" d="M32 40Q19 37 26 26L30 32Q35 28 32 21Q46 33 32 40"/><path fill="#ffdf72" stroke="none" d="M32 39Q28 36 34 30Q38 36 32 39"/>',coin:'<g fill="#cc7e18"><ellipse cx="16" cy="31" rx="12" ry="6"/><ellipse cx="16" cy="26" rx="12" ry="6"/><ellipse cx="16" cy="21" rx="12" ry="6"/><ellipse fill="#fbd36c" cx="16" cy="16" rx="12" ry="6"/><circle cx="29" cy="25" r="12" fill="#f7b839"/><circle cx="29" cy="25" r="8" fill="#d08927"/><path fill="#fff1a0" d="m29 19 4 6-4 6-4-6Z"/></g>',fish:fo("#94d9dc","#558baf"),mullet:fo("#ed8b59","#f6ca6e"),grilled:fo("#e6ac58","#a2532d",!0),roast:fo("#e18e45","#ffce7e",!0)+'<g transform="translate(23 19) scale(.53)">'+zu+"</g>",thyme:zu,octopus:'<path fill="none" stroke="#f18d82" stroke-width="4" d="M14 21Q10 32 4 28M18 22Q19 42 9 35M22 24Q21 42 29 37M26 23Q37 39 39 27M29 21Q41 26 39 17"/><path fill="#ca6365" d="M12 24Q3 5 22 4Q37 6 30 23Q24 30 12 24"/><path fill="none" stroke="#ffbba1" d="M13 14Q14 8 20 8"/><circle cx="17" cy="19" r="2" fill="#ffe8aa"/><circle cx="25" cy="19" r="2" fill="#ffe8aa"/>',skewer:'<path stroke-width="3" stroke="#edce7f" d="M5 39 39 5"/><g transform="rotate(45 22 22)" fill="#cf623a"><rect x="13" y="4" width="18" height="9" rx="4"/><rect x="12" y="15" width="20" height="9" rx="4"/><rect x="14" y="26" width="16" height="9" rx="4"/><path stroke="#ffc480" stroke-width="3" d="M18 8h7m-8 11h7m-6 11h5"/></g>',pearl:'<circle fill="#c88391" cx="21" cy="24" r="15"/><circle fill="#f9c8c1" cx="23" cy="21" r="12" stroke="none"/><circle cx="26" cy="17" r="5" fill="ivory" stroke="none"/><path fill="#fff7d8" d="M34 1 36 7 42 9 36 11 34 17 32 11 26 9 32 7Z"/>',line:'<g fill="#c7813e"><path d="M4 29 27 5 33 11 10 35Z"/><path stroke="#ffdc95" stroke-width="3" d="m10 20 9 9m-6-12 9 9m-6-12 9 9m-6-12 9 9"/></g><path fill="none" stroke="#fbe7b5" d="M21 17Q36 2 36 25"/><path fill="none" stroke="#b3d5d9" stroke-width="3" d="M36 24Q39 46 25 37Q22 36 23 30L27 33"/>',rod:'<path fill="#e5a757" d="M4 37Q19 10 36 4Q18 20 9 41Z"/><path stroke-width="3" d="m11 28 5 4m2-13 4 3"/><path stroke="#fff5c4" d="m36 5-3 21"/><ellipse fill="#dc562e" cx="33" cy="30" rx="4" ry="7"/>',net:'<path fill="#508087" stroke="#fac97b" d="M23 6Q25 18 39 31Q30 42 4 35Q16 23 23 6Z"/><path stroke="#ffda97" fill="none" d="m17 19 13 17m-18-9 7 10m10-18L13 36m20-11L23 37M23 6Q13 10 17 4Q22 0 23 6Q34 16 38 9"/>',bait:'<path fill="none" stroke="#6a3122" stroke-width="8" d="M8 13C2 35 37 1 33 18S6 28 14 35Q21 41 35 29"/><path fill="none" stroke="#ff9779" stroke-width="5" d="M8 13C2 35 37 1 33 18S6 28 14 35Q21 41 35 29"/>'};function po(i){return'<svg aria-hidden="true" viewBox="0 0 44 44" stroke="#482b23" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">'+Kp[i]+"</svg>"}var Jt=i=>document.getElementById(i);function ht(i,e,t,n){let s=document.createElement(e);return s.className=t,n&&(s.textContent=n),i.append(s),s}function Wn(i,e,t,n=""){let s=ht(i,"button",n,e);return s.onclick=t,s}function wc(i,e){let t=ht(i,"span","mini");t.innerHTML=po(e)}function jp(i,e){let t=pr(e),n=ca(t),s=ht(i,"div","meter");ht(s,"i","").style.width=100*(e-n)/(ca(t+1)-n)+"%"}function Vu({account:i,world:e,player:t,travel:n,choose:s,say:r,away:o,clear:a}){let l=i.life,c=Jt("ledger"),h=Jt("pages"),d=Jt("receipt"),f=Jt("working"),p=Du(l),g=null,x=null,m=!1,u=0,_=["bag","skills"];e.sites.sync(l);function v(){return g?(c.hidden=!0,g=null,_.forEach(N=>Jt(N).setAttribute("aria-expanded","false")),!0):!1}function y(N,W=""){a(),v(),g=N,x=null,m=!1,_.includes(N)&&Jt(N).setAttribute("aria-expanded","true"),c.hidden=!1,d.textContent=W,h.scrollTop=0,q()}for(let N of _)Jt(N).insertAdjacentHTML("afterbegin",po(N)),Jt(N).onclick=()=>g===N?v():y(N);Jt("putAway").onclick=v;function T(N){let W=mr(l,N);if(!W.error){let H=p.invalid();H&&(S(),W.text=(W.text||"")+" "+H),i.save(),e.sites.sync(l)}return g?(d.textContent=W.error||W.text||"",q()):(W.error||W.text)&&r(W.error||W.text),W}function S(){p.cancel(),f.hidden=!0}Jt("stopWork").onclick=S;function A(N,W,H=!1){let{error:K}=p.start({spot:N,dish:W,once:H},n.snapshot.at/Ls);if(K){N?y("skills",K):d.textContent=K;return}v();let{job:ce}=p,oe=W||Ot[N].catch;f.hidden=!1,Jt("workIcon").innerHTML=po(oe),Jt("workName").textContent=W?"Cooking \xB7 "+pt[oe].name:Ot[N].name+" \xB7 "+pt[ce.tool].name,Jt("reward").textContent=W?"Turning over the coals\u2026":"Waiting for a bite\u2026",Jt("progress").style.transform="scaleX(0)"}function C({id:N,verb:W}){switch(W){case"fish":A(N);break;case"trade":y(N);break;case"cook":y("hearth");break;case"pickup":T({type:"pickup",index:e.targets.get(N).index});break}}function b(N){if(N.error){f.hidden=!0,r(N.error);return}i.save();let W=N.text+" \xB7 +"+N.xp+" XP",H=N.up?N.skill+" level "+N.level+"!":"";if(Jt("reward").textContent=W,g&&q(),N.finished)f.hidden=!0,r(W+(N.reason?" \xB7 "+N.reason:""),H||"Finished");else if(H){let K=N.skill==="Fishing"?Object.values(Ot).find(ce=>ce.level===N.level)?.catch:Object.keys(ri).find(ce=>ri[ce].level===N.level);r(K?"Unlocked \xB7 "+pt[K].name:W,H)}}function M(N){for(let H of p.advance(n.snapshot.at/Ls))b(H);g==="skills"&&u!==ji(l.tick)&&q();let W=p.progress(n.view.at/Ls);p.job&&(Jt("progress").style.transform="scaleX("+W+")"),e.sites.update(N,l,t(),p.job,W)}function P(N,W){if(o()){d.textContent="Return to the dock first.";return}s({id:N,verb:W})}function L(N,W,H,K,ce){let oe=Wn(h,"",()=>P(N,W),"trip");oe.dataset.place=N,ce&&wc(oe,ce);let Z=ht(oe,"span","label",H);return K&&ht(Z,"small","",K),ht(oe,"span","arrow","\u203A"),oe}function G(){let N=ht(h,"div","pack");function W(K){let ce=x;m=!1,x=null,T({type:"move",index:ce,to:K})}l.bag.forEach((K,ce)=>{let oe=Wn(N,"",()=>{if(x!==null&&(m||!K))return W(ce);x=K&&ce!==x?ce:null,m=!1,d.textContent="",q()},"slot");oe.setAttribute("aria-pressed",x===ce),oe.title=K?pt[K.id].name:"Empty slot "+(ce+1),oe.setAttribute("aria-label",oe.title+(K&&K.qty>1?" \xD7 "+K.qty:"")),K&&(wc(oe,K.id),K.qty>1&&ht(oe,"b","",K.qty),oe.draggable=!0,oe.ondragstart=Z=>Z.dataTransfer.setData("application/x-obol",String(ce))),oe.ondragover=Z=>Z.preventDefault(),oe.ondrop=Z=>{Z.preventDefault();let ee=Z.dataTransfer.getData("application/x-obol");ee!==""&&l.bag[+ee]&&(x=+ee,W(ce))}});let H=l.bag[x];if(H){let K=pt[H.id];ht(h,"h3","",K.name),ht(h,"p","",m?"Select a slot to move or swap.":K.about+(K.food?" Eat for +25% Fishing XP on "+K.food+" catches.":""));let ce=ht(h,"div","actions"),oe=Z=>{let ee=x;x=null,m=!1,T({type:Z,index:ee,point:n.view.point})};K.food&&Wn(ce,"Eat",()=>oe("eat"),"primary"),["line","rod","net"].includes(H.id)&&Wn(ce,"Fish",()=>y("skills"),"primary"),["fish","mullet","octopus"].includes(H.id)&&Wn(ce,"Go to grill",()=>P("hearth","cook"),"primary"),Wn(ce,m?"Cancel":"Move",()=>{m=!m,q()}),o()||Wn(ce,"Drop",()=>oe("drop"))}else ht(h,"p","","Select an item to examine it. Drag or use Move to rearrange."),L("shallows","fish","Fish at the inner pier","Sardines \xB7 Level 1","fish");l.fed&&ht(h,"p","perk","+25% Fishing XP \xB7 "+l.fed+" catches left"),l.pending&&ht(h,"p","perk",l.pending+" obols waiting for space."),l.ground.length&&(ht(h,"h3","","On the ground"),l.ground.forEach((K,ce)=>L("drop"+ce,"pickup",pt[K.id].name+" \xD7 "+K.qty,"Walk to pick up",K.id)))}function B(N){let W=l.xp[N],H=pr(W),K=ht(h,"h3","",N+" \xB7 "+H);ht(K,"span","",W+" / "+ca(H+1)+" XP"),jp(h,W)}function Y(){B("Fishing"),u=ji(l.tick);for(let[W,H]of Object.entries(Ot)){let K=[pt[H.catch].name,pt[H.gear[0]].name,...Object.keys(H.cost??{}).map(oe=>pt[oe].name)].join(" \xB7 "),ce=L(W,"fish",H.name+" \xB7 Lv "+H.level,K,H.catch);u===W&&(ce.classList.add("feeding"),ht(ce,"b","","Shoal"))}ht(h,"p","","Fish until your bag fills or you move. Follow the gull for a bonus catch and 50% more XP."),B("Cooking"),L("hearth","cook","Quayside grill",Object.entries(ri).map(([W,H])=>"Lv "+H.level+" "+pt[Object.keys(H.cost)[0]].name).join(" \xB7 "),"grilled"),ht(h,"h3","","Trade");for(let[W,H]of Object.entries(so))L(W,"trade",H.name,{fish:"Gear, bait & fresh fish",fruit:"Thyme & provisions",counter:"Best prices for hot meals"}[W],{fish:"rod",fruit:"thyme",counter:"skewer"}[W]);let N=yr(l);ht(h,"h3","","Breakfast for One"),N.id?L(N.id,N.verb,N.label):ht(h,"p","perk",N.label+" Thaleia pays 3 obols per sardine."),l.breakfast==="errand"&&L("Myrto","talk","Ask Myrto at the spring","Optional")}function D(N,W){let H=ht(h,"div","wares");wc(H,N);let K=ht(H,"div","label",pt[N].name);return ht(K,"small","",W),H}function k(){let N=so[g];ht(h,"p","merchant",N.line);for(let W of["sell","buy"]){let H=W==="sell",K=Object.keys(H?N.buys:N.stock);ht(h,"h3","",H?"Sell from bag":"Buy");let ce=K.filter(oe=>!H||Un(l,oe));ce.length||ht(h,"p","","Buys "+K.map(oe=>pt[oe].name.toLowerCase()).join(", ")+".");for(let oe of ce){let Z=_c(l,g,oe,H),ee=Un(l,oe),ve=H?ee:pt[oe].stack?5:1,De=D(oe,(Z?Z+" obol"+(Z===1?"":"s"):"Free")+(ee?" \xB7 Have "+ee:"")),Ce=je=>T({type:W,id:oe,shop:g,qty:je});Wn(De,H?"Sell":"Buy",()=>Ce(1),"primary"),ve>1&&Wn(De,H?"All":"\xD75",()=>Ce(ve))}}}function U(){B("Cooking"),ht(h,"p","","Meals give +25% Fishing XP. The wine bar buys cooked fish.");for(let[N,W]of Object.entries(ri)){let H=Object.keys(W.cost),K=Rs(l,null,N),ce=D(N,"Lv "+W.level+" \xB7 "+W.xp+" XP");Wn(ce,"Cook",()=>A(null,N,!0),"primary").disabled=!!K,Wn(ce,"All",()=>A(null,N)).disabled=!!K,ht(h,"p",K?"":"perk",H.map(oe=>pt[oe].name+" \xD7 "+Un(l,oe)).join("  +  ")+(K?" \xB7 "+K:""))}L("shallows","fish","Catch sardines",null,"fish"),L("fruit","trade","Buy thyme",null,"thyme")}function q(){let N=h.scrollTop;h.replaceChildren(),Jt("ledgerTitle").textContent={bag:"Bag \xB7 "+xc(l)+"/"+28,skills:"Skills",hearth:"Quayside grill"}[g]||so[g].name,Jt("pocket").innerHTML=po("coin")+Un(l,"coin"),g==="bag"?G():g==="skills"?Y():g==="hearth"?U():k(),i.saved||ht(h,"p","","Saving is unavailable on this device."),h.scrollTop=N}return{update:M,stop:S,arrive:C,close:v}}function Hu(i,{pick:e,choose:t,options:n,hover:s,drag:r,zoom:o,dismiss:a}){let l=new Map,c=!1,h,d=null;function f(){s(null),d=null}i.onwheel=x=>{x.preventDefault(),f(),a();let m=x.deltaY*(x.deltaMode===1?20:x.deltaMode===2?innerHeight:1);o(Math.exp(Math.max(-250,Math.min(250,m))*.0016))},i.oncontextmenu=x=>x.preventDefault(),i.onpointerdown=x=>{f(),a(),clearTimeout(h);let{pointerId:m,clientX:u,clientY:_}=x;i.setPointerCapture(m),l.set(m,{x:u,y:_}),c=l.size>1||x.button===1,!c&&x.pointerType!=="mouse"&&(h=setTimeout(()=>{c=!0,n(e(u,_,!0),u,_)},440))};function p(){let[x,m]=l.values();return Math.hypot(x.x-m.x,x.y-m.y)}i.onpointermove=x=>{let{clientX:m,clientY:u}=x,_=l.get(x.pointerId);if(!_){x.pointerType==="mouse"&&(d={x:m,y:u},s(e(m,u),m,u));return}let v=m-_.x,y=u-_.y;if(!c&&Math.hypot(v,y)<(x.pointerType==="mouse"?5:9))return;c=!0,clearTimeout(h);let T=l.size===2?p():0;_.x=m,_.y=u,l.size===1?(i.style.cursor="grabbing",r(v,y)):T&&p()&&o(T/p())},i.onpointerleave=f,i.onpointercancel=i.onlostpointercapture=x=>{l.delete(x.pointerId)&&(clearTimeout(h),c=!0,i.style.cursor="")},i.onpointerup=x=>{if(clearTimeout(h),!l.delete(x.pointerId)||(i.style.cursor="",c))return;let m=x.clientX,u=x.clientY,_=e(m,u,x.pointerType!=="mouse");x.button===2?n(_,m,u):x.button===0&&t(_[0])};let g=0;return function(m){d&&m-g>.09&&(s(e(d.x,d.y),d.x,d.y),g=m)}}var uf=0,rh=1,ff=2;var oh=1,tl=2,ai=3,Ti=0,fn=1,Bt=2,Ni=0,Bs=1,ah=2,lh=3,ch=4,df=5,as=100,pf=101,mf=102,gf=103,xf=104,_f=200,yf=201,vf=202,bf=203,Pa=204,La=205,Mf=206,Sf=207,wf=208,Tf=209,Ef=210,Af=211,Cf=212,Rf=213,If=214,nl=0,il=1,sl=2,zs=3,rl=4,ol=5,al=6,ll=7,hh=0,Pf=1,Lf=2,Fi=0,Df=1,Uf=2,Nf=3,Ff=4,kf=5,Of=6,Bf=7;var uh=300,qs=301,Ys=302,cl=303,hl=304,Oo=306,oi=1e3,os=1001,Da=1002,xn=1003,zf=1004;var Bo=1005;var en=1006,ul=1007;var kn=1008,fh=1008,Kn=1009,dh=1010,ph=1011,zr=1012,fl=1013,fs=1014,li=1015,ds=1016,dl=1017,pl=1018,Vr=1020,mh=35902,gh=35899,xh=1021,_h=1022,On=1023,Dr=1026,Hr=1027,zo=1028,ml=1029,yh=1030,gl=1031;var xl=1033,Vo=33776,Ho=33777,Go=33778,Wo=33779,_l=35840,yl=35841,vl=35842,bl=35843,Ml=36196,Sl=37492,wl=37496,Tl=37808,El=37809,Al=37810,Cl=37811,Rl=37812,Il=37813,Pl=37814,Ll=37815,Dl=37816,Ul=37817,Nl=37818,Fl=37819,kl=37820,Ol=37821,Bl=36492,zl=36494,Vl=36495,Hl=36283,Gl=36284,Wl=36285,Xl=36286;var vo=2300,Ua=2301,Ia=2302,$c=2400,Kc=2401,jc=2402;var Vf=3200,Hf=3201;var vh=0,Gf=1,ki="",Ht="srgb",Vs="srgb-linear",bo="linear",gt="srgb";var Os=7680;var Qc=519,Wf=512,Xf=513,qf=514,bh=515,Yf=516,Zf=517,Jf=518,$f=519,eh=35044,Mh=35048;var Sh="300 es",Zn=2e3,Mo=2001;var Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,Na=180/Math.PI;function Xo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Qp(i,e){return(i%e+e)%e}function Ac(i,e,t){return(1-t)*i+t*e}function mo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var it=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==f||c!==p||h!==g){let m=1-a,u=l*f+c*p+h*g+d*x,_=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){let T=Math.sqrt(v),S=Math.atan2(T,u*_);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let y=a*_;if(l=l*m+f*y,c=c*m+p*y,h=h*m+g*y,d=d*m+x*y,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*p-c*f,e[t+1]=l*g+h*f+c*d-a*p,e[t+2]=c*g+h*p+a*f-l*d,e[t+3]=h*g-a*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cc.copy(this).projectOnVector(e),this.sub(Cc)}reflect(e){return this.sub(Cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new z,Gu=new Ai,Je=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],u=s[6],_=s[1],v=s[4],y=s[7],T=s[2],S=s[5],A=s[8];return r[0]=o*x+a*_+l*T,r[3]=o*m+a*v+l*S,r[6]=o*u+a*y+l*A,r[1]=c*x+h*_+d*T,r[4]=c*m+h*v+d*S,r[7]=c*u+h*y+d*A,r[2]=f*x+p*_+g*T,r[5]=f*m+p*v+g*S,r[8]=f*u+p*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=t*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new Je;function wh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kf(){let i=So("canvas");return i.style.display="block",i}var Wu={};function Ur(i){i in Wu||(Wu[i]=!0,console.warn(i))}function jf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e0(){let i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:e,whitePoint:n,transfer:bo,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var lt=e0();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vr===void 0&&(vr=So("canvas")),vr.width=e.width,vr.height=e.height;let s=vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=So("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},t0=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ic(s[o].image)):r.push(Ic(s[o]))}else r=Ic(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var n0=0,Pc=new z,un=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=os,s=os,r=en,o=kn,a=On,l=Kn,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Xo(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oi:e.x=e.x-Math.floor(e.x);break;case os:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oi:e.y=e.y-Math.floor(e.y);break;case os:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=uh;un.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(p+1)/2,T=(u+1)/2,S=(h+f)/4,A=(d+x)/4,C=(g+m)/4;return v>y&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=A/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=C/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=C/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new un(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wo=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(go),da.subVectors(this.max,go),br.subVectors(e.a,go),Mr.subVectors(e.b,go),Sr.subVectors(e.c,go),Qi.subVectors(Mr,br),es.subVectors(Sr,Mr),Us.subVectors(br,Sr);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-Us.z,Us.y,Qi.z,0,-Qi.x,es.z,0,-es.x,Us.z,0,-Us.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-Us.y,Us.x,0];return!Lc(t,br,Mr,Sr,da)||(t=[1,0,0,0,1,0,0,0,1],!Lc(t,br,Mr,Sr,da))?!1:(pa.crossVectors(Qi,es),t=[pa.x,pa.y,pa.z],Lc(t,br,Mr,Sr,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new z,new z,new z,new z,new z,new z,new z,new z],Xn=new z,fa=new An,br=new z,Mr=new z,Sr=new z,Qi=new z,es=new z,Us=new z,go=new z,da=new z,pa=new z,Ns=new z;function Lc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ns.fromArray(i,r);let a=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var i0=new An,xo=new z,Dc=new z,Fr=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):i0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(Dc)),this.expandByPoint(xo.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yi=new z,Uc=new z,ma=new z,ts=new z,Nc=new z,ga=new z,Fc=new z,Hs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Uc.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(Uc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ma),a=ts.dot(this.direction),l=-ts.dot(ma),c=ts.lengthSq(),h=Math.abs(1-o*o),d,f,p,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Uc).addScaledVector(ma,f),p}intersectSphere(e,t){yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){Nc.subVectors(t,e),ga.subVectors(n,e),Fc.crossVectors(Nc,ga);let o=this.direction.dot(Fc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,e);let l=a*this.direction.dot(ga.crossVectors(ts,ga));if(l<0)return null;let c=a*this.direction.dot(Nc.cross(ts));if(c<0||l+c>o)return null;let h=-a*ts.dot(Fc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,s,r,o,a,l,c,h,d,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,f,p,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,d,f,p,g,x,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),o=1/wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*d,g=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*d,g=c*h,x=c*d;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*d,g=c*h,x=c*d;t[0]=f-x*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*d,g=a*h,x=a*d;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*d,t[8]=g*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+x,t[5]=o*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,r0)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),ns.crossVectors(n,wn),ns.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),ns.crossVectors(n,wn)),ns.normalize(),xa.crossVectors(wn,ns),s[0]=ns.x,s[4]=xa.x,s[8]=wn.x,s[1]=ns.y,s[5]=xa.y,s[9]=wn.y,s[2]=ns.z,s[6]=xa.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],u=n[14],_=n[3],v=n[7],y=n[11],T=n[15],S=s[0],A=s[4],C=s[8],b=s[12],M=s[1],P=s[5],L=s[9],G=s[13],B=s[2],Y=s[6],D=s[10],k=s[14],U=s[3],q=s[7],N=s[11],W=s[15];return r[0]=o*S+a*M+l*B+c*U,r[4]=o*A+a*P+l*Y+c*q,r[8]=o*C+a*L+l*D+c*N,r[12]=o*b+a*G+l*k+c*W,r[1]=h*S+d*M+f*B+p*U,r[5]=h*A+d*P+f*Y+p*q,r[9]=h*C+d*L+f*D+p*N,r[13]=h*b+d*G+f*k+p*W,r[2]=g*S+x*M+m*B+u*U,r[6]=g*A+x*P+m*Y+u*q,r[10]=g*C+x*L+m*D+u*N,r[14]=g*b+x*G+m*k+u*W,r[3]=_*S+v*M+y*B+T*U,r[7]=_*A+v*P+y*Y+T*q,r[11]=_*C+v*L+y*D+T*N,r[15]=_*b+v*G+y*k+T*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],u=e[15];return g*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*p-n*l*p)+x*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+t*c*d-t*a*p-r*o*d+n*o*p+r*a*h-n*c*h)+u*(-s*a*h-t*l*d+t*a*f+s*o*d-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],u=e[15],_=d*m*c-x*f*c+x*l*p-a*m*p-d*l*u+a*f*u,v=g*f*c-h*m*c-g*l*p+o*m*p+h*l*u-o*f*u,y=h*x*c-g*d*c+g*a*p-o*x*p-h*a*u+o*d*u,T=g*d*l-h*x*l-g*a*f+o*x*f+h*a*m-o*d*m,S=t*_+n*v+s*y+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=_*A,e[1]=(x*f*r-d*m*r-x*s*p+n*m*p+d*s*u-n*f*u)*A,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*u+n*l*u)*A,e[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*p-n*l*p)*A,e[4]=v*A,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*u+t*f*u)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*u-t*l*u)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*A,e[8]=y*A,e[9]=(g*d*r-h*x*r-g*n*p+t*x*p+h*n*u-t*d*u)*A,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*u+t*a*u)*A,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*p-t*a*p)*A,e[12]=T*A,e[13]=(h*x*s-g*d*s+g*n*f-t*x*f-h*n*m+t*d*m)*A,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*A,e[15]=(o*d*s-h*a*s+h*n*l-t*d*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,f=r*c,p=r*h,g=r*d,x=o*h,m=o*d,u=a*d,_=l*c,v=l*h,y=l*d,T=n.x,S=n.y,A=n.z;return s[0]=(1-(x+u))*T,s[1]=(p+y)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(p-y)*S,s[5]=(1-(f+u))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+v)*A,s[9]=(m-_)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),a=wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);let c=1/r,h=1/o,d=1/a;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=d,qn.elements[9]*=d,qn.elements[10]*=d,t.setFromRotationMatrix(qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Zn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Zn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Mo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Zn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Zn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Mo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wr=new z,qn=new bt,s0=new z(0,0,0),r0=new z(1,1,1),ns=new z,xa=new z,wn=new z,Yu=new bt,Zu=new Ai,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},o0=0,Ju=new z,Tr=new Ai,vi=new bt,_a=new z,_o=new z,a0=new z,l0=new Ai,$u=new z(1,0,0),Ku=new z(0,1,0),ju=new z(0,0,1),Qu={type:"added"},c0={type:"removed"},Er={type:"childadded",child:null},kc={type:"childremoved",child:null},rn=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Jn,n=new Ai,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Je}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis(ju,e)}translateOnAxis(e,t){return Ju.copy(e).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis(ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_a.copy(e):_a.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(_o,_a,this.up):vi.lookAt(_a,_o,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(vi),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qu),Er.child=e,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c0),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qu),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,a0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,l0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new z(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new z,bi=new z,Oc=new z,Mi=new z,Ar=new z,Cr=new z,ef=new z,Bc=new z,zc=new z,Vc=new z,Hc=new _t,Gc=new _t,Wc=new _t,rs=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),bi.subVectors(n,t),Oc.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(bi),l=Yn.dot(Oc),c=bi.dot(bi),h=bi.dot(Oc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Hc.fromBufferAttribute(e,t),Gc.fromBufferAttribute(e,n),Wc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hc,r.x),o.addScaledVector(Gc,r.y),o.addScaledVector(Wc,r.z),o}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),bi.subVectors(e,t),Yn.cross(bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Yn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,n),Cr.subVectors(r,n),Bc.subVectors(e,n);let l=Ar.dot(Bc),c=Cr.dot(Bc);if(l<=0&&c<=0)return t.copy(n);zc.subVectors(e,s);let h=Ar.dot(zc),d=Cr.dot(zc);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ar,o);Vc.subVectors(e,r);let p=Ar.dot(Vc),g=Cr.dot(Vc);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Cr,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return ef.subVectors(r,s),a=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(ef,a);let u=1/(m+x+f);return o=x*u,a=f*u,t.copy(n).addScaledVector(Ar,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Qp(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xc(o,r,e+1/3),this.g=Xc(o,r,e),this.b=Xc(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=Qf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return lt.workingToColorSpace(sn.copy(this),e),Math.round(at(sn.r*255,0,255))*65536+Math.round(at(sn.g*255,0,255))*256+Math.round(at(sn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Ht){lt.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(ya);let n=Ac(is.h,ya.h,t),s=Ac(is.s,ya.s,t),r=Ac(is.l,ya.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Ge;Ge.NAMES=Qf;var h0=0,Ci=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Xo(),this.name="",this.type="Material",this.blending=Bs,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=La,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pa&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ft=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new z,va=new it,u0=0,En=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mo(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mo(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mo(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==eh&&(e.usage=this.usage),e}};var To=class extends En{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Eo=class extends En{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends En{constructor(e,t,n){super(new Float32Array(e),t,n)}},f0=0,Nn=new bt,qc=new rn,Rr=new z,Tn=new An,yo=new An,$t=new z,Gt=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wh(e)?Eo:To)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Tn.min,yo.min),Tn.expandByPoint($t),$t.addVectors(Tn.max,yo.max),Tn.expandByPoint($t)):(Tn.expandByPoint(yo.min),Tn.expandByPoint(yo.max))}Tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$t.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(e,c),$t.add(Rr)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new z,l[C]=new z;let c=new z,h=new z,d=new z,f=new it,p=new it,g=new it,x=new z,m=new z;function u(C,b,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),d.sub(c),p.sub(f),g.sub(f);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(x),a[b].add(x),a[M].add(x),l[C].add(m),l[b].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,b=_.length;C<b;++C){let M=_[C],P=M.start,L=M.count;for(let G=P,B=P+L;G<B;G+=3)u(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let v=new z,y=new z,T=new z,S=new z;function A(C){T.fromBufferAttribute(s,C),S.copy(T);let b=a[C];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(S,b);let P=y.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,b=_.length;C<b;++C){let M=_[C],P=M.start,L=M.count;for(let G=P,B=P+L;G<B;G+=3)A(e.getX(G+0)),A(e.getX(G+1)),A(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,d=new z;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new En(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tf=new bt,Fs=new Hs,ba=new Fr,nf=new z,Ma=new z,Sa=new z,wa=new z,Yc=new z,Ta=new z,sf=new z,Ea=new z,Mt=class extends rn{constructor(e=new Gt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Yc.fromBufferAttribute(d,e),o?Ta.addScaledVector(Yc,h):Ta.addScaledVector(Yc.sub(t),h))}t.add(Ta)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),Fs.copy(e.ray).recast(e.near),!(ba.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(ba,nf)===null||Fs.origin.distanceToSquared(nf)>(e.far-e.near)**2))&&(tf.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(tf),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=o[m.materialIndex],_=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,T=v;y<T;y+=3){let S=a.getX(y),A=a.getX(y+1),C=a.getX(y+2);s=Aa(this,u,e,n,c,h,d,S,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=Aa(this,o,e,n,c,h,d,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=o[m.materialIndex],_=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,T=v;y<T;y+=3){let S=y,A=y+1,C=y+2;s=Aa(this,u,e,n,c,h,d,S,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let _=m,v=m+1,y=m+2;s=Aa(this,o,e,n,c,h,d,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function d0(i,e,t,n,s,r,o,a){let l;if(e.side===fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ti,a),l===null)return null;Ea.copy(a),Ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ea);return c<t.near||c>t.far?null:{distance:c,point:Ea.clone(),object:i}}function Aa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ma),i.getVertexPosition(l,Sa),i.getVertexPosition(c,wa);let h=d0(i,e,t,n,Ma,Sa,wa,sf);if(h){let d=new z;rs.getBarycoord(sf,Ma,Sa,wa,d),s&&(h.uv=rs.getInterpolatedAttribute(s,a,l,c,d,new it)),r&&(h.uv1=rs.getInterpolatedAttribute(r,a,l,c,d,new it)),o&&(h.normal=rs.getInterpolatedAttribute(o,a,l,c,d,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};rs.getNormal(Ma,Sa,wa,f.normal),h.face=f,h.barycoord=d}return h}var ls=class i extends Gt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2));function g(x,m,u,_,v,y,T,S,A,C,b){let M=y/A,P=T/C,L=y/2,G=T/2,B=S/2,Y=A+1,D=C+1,k=0,U=0,q=new z;for(let N=0;N<D;N++){let W=N*P-G;for(let H=0;H<Y;H++){let K=H*M-L;q[x]=K*_,q[m]=W*v,q[u]=B,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[u]=S>0?1:-1,h.push(q.x,q.y,q.z),d.push(H/A),d.push(1-N/C),k+=1}}for(let N=0;N<C;N++)for(let W=0;W<A;W++){let H=f+W+Y*N,K=f+W+Y*(N+1),ce=f+(W+1)+Y*(N+1),oe=f+(W+1)+Y*N;l.push(H,K,oe),l.push(K,ce,oe),U+=6}a.addGroup(p,U,b),p+=U,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Zs(i[t]);for(let s in n)e[s]=n[s]}return e}function p0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var ql={clone:Zs,merge:on},m0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m0,this.fragmentShader=g0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=p0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ao=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new z,rf=new it,of=new it,Kt=class extends Ao{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,rf,of),t.subVectors(of,rf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ec*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ir=-90,Pr=1,Ba=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Ir,Pr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Ir,Pr,e,t);r.layers=this.layers,this.add(r);let o=new Kt(Ir,Pr,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Ir,Pr,e,t);a.layers=this.layers,this.add(a);let l=new Kt(Ir,Pr,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Ir,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Co=class extends un{constructor(e=[],t=qs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},za=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Co(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Ni});r.uniforms.tEquirect.value=t;let o=new Mt(s,r),a=t.minFilter;return t.minFilter===kn&&(t.minFilter=en),new Ba(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Si=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),u=this._getHandJoint(c,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ro=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ri=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ii=class extends un{constructor(e=null,t=1,n=1,s,r,o,a,l,c=xn,h=xn,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zc=new z,_0=new z,y0=new Je,gn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zc.subVectors(n,t).cross(_0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Zc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||y0.getNormalMatrix(e),s=this.coplanarPoint(Zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new Fr,v0=new it(.5,.5),Ca=new z,Br=class{constructor(e=new gn,t=new gn,n=new gn,s=new gn,r=new gn,o=new gn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],p=r[7],g=r[8],x=r[9],m=r[10],u=r[11],_=r[12],v=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,u-g,T-_).normalize(),s[1].setComponents(c+o,p+h,u+g,T+_).normalize(),s[2].setComponents(c+a,p+d,u+x,T+v).normalize(),s[3].setComponents(c-a,p-d,u-x,T-v).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,p-f,u-m,T-y).normalize();else if(s[4].setComponents(c-l,p-f,u-m,T-y).normalize(),t===Zn)s[5].setComponents(c+l,p+f,u+m,T+y).normalize();else if(t===Mo)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=v0.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ca.x=s.normal.x>0?e.max.x:e.min.x,Ca.y=s.normal.y>0?e.max.y:e.min.y,Ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pi=class extends un{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Io=class extends un{constructor(e,t,n=fs,s,r,o,a=xn,l=xn,c,h=Dr,d=1){if(h!==Dr&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Po=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Gs=class i extends Gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new z,h=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Va=class i extends Gt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,x=[],m=n/2,u=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(p,2));function _(){let y=new z,T=new z,S=0,A=(t-e)/n;for(let C=0;C<=r;C++){let b=[],M=C/r,P=M*(t-e)+e;for(let L=0;L<=s;L++){let G=L/s,B=G*l+a,Y=Math.sin(B),D=Math.cos(B);T.x=P*Y,T.y=-M*n+m,T.z=P*D,d.push(T.x,T.y,T.z),y.set(Y,A,D).normalize(),f.push(y.x,y.y,y.z),p.push(G,1-M),b.push(g++)}x.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let M=x[b][C],P=x[b+1][C],L=x[b+1][C+1],G=x[b][C+1];(e>0||b!==0)&&(h.push(M,P,G),S+=3),(t>0||b!==r-1)&&(h.push(P,L,G),S+=3)}c.addGroup(u,S,0),u+=S}function v(y){let T=g,S=new it,A=new z,C=0,b=y===!0?e:t,M=y===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let P=g;for(let L=0;L<=s;L++){let B=L/s*l+a,Y=Math.cos(B),D=Math.sin(B);A.x=b*D,A.y=m*M,A.z=b*Y,d.push(A.x,A.y,A.z),f.push(0,M,0),S.x=Y*.5+.5,S.y=D*.5*M+.5,p.push(S.x,S.y),g++}for(let L=0;L<s;L++){let G=T+L,B=P+L;y===!0?h.push(B,B+1,G):h.push(B+1,B,G),C+=3}c.addGroup(u,C,y===!0?1:2),u+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lo=class i extends Va{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class i extends Gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new z,y=new z,T=new z;for(let S=0;S<t.length;S+=3)p(t[S+0],v),p(t[S+1],y),p(t[S+2],T),l(v,y,T,_)}function l(_,v,y,T){let S=T+1,A=[];for(let C=0;C<=S;C++){A[C]=[];let b=_.clone().lerp(y,C/S),M=v.clone().lerp(y,C/S),P=S-C;for(let L=0;L<=P;L++)L===0&&C===S?A[C][L]=b:A[C][L]=b.clone().lerp(M,L/P)}for(let C=0;C<S;C++)for(let b=0;b<2*(S-C)-1;b++){let M=Math.floor(b/2);b%2===0?(f(A[C][M+1]),f(A[C+1][M]),f(A[C][M])):(f(A[C][M+1]),f(A[C+1][M+1]),f(A[C+1][M]))}}function c(_){let v=new z;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new z;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=m(_)/2/Math.PI+.5,T=u(_)/Math.PI+.5;o.push(y,1-T)}g(),d()}function d(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],T=o[_+4],S=Math.max(v,y,T),A=Math.min(v,y,T);S>.9&&A<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,v){let y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let _=new z,v=new z,y=new z,T=new z,S=new it,A=new it,C=new it;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),S.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),T.copy(_).add(v).add(y).divideScalar(3);let P=m(T);x(S,M+0,_,P),x(A,M+2,v,P),x(C,M+4,y,P)}}function x(_,v,y,T){T<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function u(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var cs=class i extends Ha{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Rn=class i extends Gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,f=t/l,p=[],g=[],x=[],m=[];for(let u=0;u<h;u++){let _=u*f-o;for(let v=0;v<c;v++){let y=v*d-r;g.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let _=0;_<a;_++){let v=_+c*u,y=_+c*(u+1),T=_+1+c*(u+1),S=_+1+c*u;p.push(v,y,S),p.push(y,T,S)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ws=class i extends Gt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,f=(t-e)/s,p=new z,g=new it;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let u=r+m/n*o;p.x=d*Math.cos(u),p.y=d*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let u=0;u<n;u++){let _=u+m,v=_,y=_+n+1,T=_+n+2,S=_+1;a.push(v,y,S),a.push(y,T,S)}}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Do=class i extends Gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new z,d=new z,f=new z;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,_=(s+1)*p+g;o.push(x,m,_),o.push(m,u,_)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Uo=class extends Ci{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Li=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ga=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wa=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ra(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function b0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xa=class extends Xs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kc:r=e,a=2*t-n;break;case jc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kc:o=e,l=2*n-t;break;case jc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,u=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let T=0;T!==a;++T)r[T]=u*o[h+T]+_*o[c+T]+v*o[l+T]+y*o[d+T];return r}},qa=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Ya=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vo:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&b0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Ua;var hs=class extends In{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=vo;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="color";var Ja=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="number";var $a=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ai.slerpFlat(r,0,o,c-a,o,c,l);return r}},No=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends In{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=vo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="vector";var ja=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ed=new ja,Qa=class{constructor(e){this.manager=e!==void 0?e:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fo=class extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Di=class extends Fo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jc=new bt,af=new z,lf=new z,th=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;af.setFromMatrixPosition(e.matrixWorld),t.position.copy(af),lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lf),t.updateMatrixWorld(),Jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ui=class extends Ao{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nh=class extends th{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$n=class extends Fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var el=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Eh="\\[\\]\\.:\\/",M0=new RegExp("["+Eh+"]","g"),Ah="[^"+Eh+"]",S0="[^"+Eh.replace("\\.","")+"]",w0=/((?:WC+[\/:])*)/.source.replace("WC",Ah),T0=/(WCOD+)?/.source.replace("WCOD",S0),E0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),A0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),C0=new RegExp("^"+w0+T0+E0+A0+"$"),R0=["material","materials","bones","map"],ih=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M0,"")}static parseTrackName(e){let t=C0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);R0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=ih;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ay=new Float32Array(1);var cf=new bt,ko=class{constructor(e,t,n=0,s=1/0){this.ray=new Hs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cf),this}intersectObject(e,t=!0,n=[]){return sh(e,this,n,t),n.sort(hf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)sh(e[s],this,n,t);return n.sort(hf),n}};function hf(i,e){return i.distance-e.distance}function sh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)sh(r[o],e,t,!0)}}function Ch(i,e,t,n){let s=I0(n);switch(t){case xh:return i*e;case zo:return i*e/s.components*s.byteLength;case ml:return i*e/s.components*s.byteLength;case yh:return i*e*2/s.components*s.byteLength;case gl:return i*e*2/s.components*s.byteLength;case _h:return i*e*3/s.components*s.byteLength;case On:return i*e*4/s.components*s.byteLength;case xl:return i*e*4/s.components*s.byteLength;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:case bl:return Math.max(i,16)*Math.max(e,8)/4;case _l:case vl:return Math.max(i,8)*Math.max(e,8)/2;case Ml:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bl:case zl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I0(i){switch(i){case Kn:case dh:return{byteLength:1,components:1};case zr:case ph:case ds:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case fs:case fl:case li:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function wd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function L0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var D0=`#ifdef USE_ALPHAHASH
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
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,nt={alphahash_fragment:D0,alphahash_pars_fragment:U0,alphamap_fragment:N0,alphamap_pars_fragment:F0,alphatest_fragment:k0,alphatest_pars_fragment:O0,aomap_fragment:B0,aomap_pars_fragment:z0,batching_pars_vertex:V0,batching_vertex:H0,begin_vertex:G0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:$0,clipping_planes_vertex:K0,color_fragment:j0,color_pars_fragment:Q0,color_pars_vertex:em,color_vertex:tm,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:ym,gradientmap_pars_fragment:vm,lightmap_pars_fragment:bm,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:wm,lights_toon_fragment:Em,lights_toon_pars_fragment:Am,lights_phong_fragment:Cm,lights_phong_pars_fragment:Rm,lights_physical_fragment:Im,lights_physical_pars_fragment:Pm,lights_fragment_begin:Lm,lights_fragment_maps:Dm,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:zm,map_particle_fragment:Vm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:jm,normal_pars_vertex:Qm,normal_vertex:eg,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:og,packing:ag,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:hg,dithering_pars_fragment:ug,roughnessmap_fragment:fg,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:xg,skinbase_vertex:_g,skinning_pars_vertex:yg,skinning_vertex:vg,skinnormal_vertex:bg,specularmap_fragment:Mg,specularmap_pars_fragment:Sg,tonemapping_fragment:wg,tonemapping_pars_fragment:Tg,transmission_fragment:Eg,transmission_pars_fragment:Ag,uv_pars_fragment:Cg,uv_pars_vertex:Rg,uv_vertex:Ig,worldpos_vertex:Pg,background_vert:Lg,background_frag:Dg,backgroundCube_vert:Ug,backgroundCube_frag:Ng,cube_vert:Fg,cube_frag:kg,depth_vert:Og,depth_frag:Bg,distanceRGBA_vert:zg,distanceRGBA_frag:Vg,equirect_vert:Hg,equirect_frag:Gg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:Zg,meshlambert_frag:Jg,meshmatcap_vert:$g,meshmatcap_frag:Kg,meshnormal_vert:jg,meshnormal_frag:Qg,meshphong_vert:e1,meshphong_frag:t1,meshphysical_vert:n1,meshphysical_frag:i1,meshtoon_vert:s1,meshtoon_frag:r1,points_vert:o1,points_frag:a1,shadow_vert:l1,shadow_frag:c1,sprite_vert:h1,sprite_frag:u1},be={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ci={basic:{uniforms:on([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:on([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ge(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:on([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:on([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:on([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ge(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:on([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:on([be.points,be.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:on([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:on([be.common,be.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:on([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:on([be.sprite,be.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:on([be.common,be.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:on([be.lights,be.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ci.physical={uniforms:on([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Yl={r:0,b:0,g:0},Js=new Jn,f1=new bt;function d1(i,e,t,n,s,r,o){let a=new Ge(0),l=r===!0?0:1,c,h,d=null,f=0,p=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,T=g(v);T===null?u(a,l):T&&T.isColor&&(u(T,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===Oo)?(h===void 0&&(h=new Mt(new ls(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Zs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Js.copy(y.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(f1.makeRotationFromEuler(Js)),h.material.toneMapped=lt.getTransfer(T.colorSpace)!==gt,(d!==T||f!==T.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=T,f=T.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Mt(new Rn(2,2),new Cn({name:"BackgroundMaterial",uniforms:Zs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=lt.getTransfer(T.colorSpace)!==gt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=T,f=T.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function u(v,y){v.getRGB(Yl,Th(i)),n.buffers.color.setClear(Yl.r,Yl.g,Yl.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,u(a,l)},render:x,addToRenderList:m,dispose:_}}function p1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,P,L,G,B){let Y=!1,D=d(G,L,P);r!==D&&(r=D,c(r.object)),Y=p(M,G,L,B),Y&&g(M,G,L,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(M,P,L,G),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,P,L){let G=L.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let Y=B[P.id];Y===void 0&&(Y={},B[P.id]=Y);let D=Y[G];return D===void 0&&(D=f(l()),Y[G]=D),D}function f(M){let P=[],L=[],G=[];for(let B=0;B<t;B++)P[B]=0,L[B]=0,G[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:G,object:M,attributes:{},index:null}}function p(M,P,L,G){let B=r.attributes,Y=P.attributes,D=0,k=L.getAttributes();for(let U in k)if(k[U].location>=0){let N=B[U],W=Y[U];if(W===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),N===void 0||N.attribute!==W||W&&N.data!==W.data)return!0;D++}return r.attributesNum!==D||r.index!==G}function g(M,P,L,G){let B={},Y=P.attributes,D=0,k=L.getAttributes();for(let U in k)if(k[U].location>=0){let N=Y[U];N===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(N=M.instanceColor));let W={};W.attribute=N,N&&N.data&&(W.data=N.data),B[U]=W,D++}r.attributes=B,r.attributesNum=D,r.index=G}function x(){let M=r.newAttributes;for(let P=0,L=M.length;P<L;P++)M[P]=0}function m(M){u(M,0)}function u(M,P){let L=r.newAttributes,G=r.enabledAttributes,B=r.attributeDivisors;L[M]=1,G[M]===0&&(i.enableVertexAttribArray(M),G[M]=1),B[M]!==P&&(i.vertexAttribDivisor(M,P),B[M]=P)}function _(){let M=r.newAttributes,P=r.enabledAttributes;for(let L=0,G=P.length;L<G;L++)P[L]!==M[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function v(M,P,L,G,B,Y,D){D===!0?i.vertexAttribIPointer(M,P,L,B,Y):i.vertexAttribPointer(M,P,L,G,B,Y)}function y(M,P,L,G){x();let B=G.attributes,Y=L.getAttributes(),D=P.defaultAttributeValues;for(let k in Y){let U=Y[k];if(U.location>=0){let q=B[k];if(q===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),q!==void 0){let N=q.normalized,W=q.itemSize,H=e.get(q);if(H===void 0)continue;let K=H.buffer,ce=H.type,oe=H.bytesPerElement,Z=ce===i.INT||ce===i.UNSIGNED_INT||q.gpuType===fl;if(q.isInterleavedBufferAttribute){let ee=q.data,ve=ee.stride,De=q.offset;if(ee.isInstancedInterleavedBuffer){for(let Ce=0;Ce<U.locationSize;Ce++)u(U.location+Ce,ee.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ce=0;Ce<U.locationSize;Ce++)m(U.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ce=0;Ce<U.locationSize;Ce++)v(U.location+Ce,W/U.locationSize,ce,N,ve*oe,(De+W/U.locationSize*Ce)*oe,Z)}else{if(q.isInstancedBufferAttribute){for(let ee=0;ee<U.locationSize;ee++)u(U.location+ee,q.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ee=0;ee<U.locationSize;ee++)m(U.location+ee);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ee=0;ee<U.locationSize;ee++)v(U.location+ee,W/U.locationSize,ce,N,W*oe,W/U.locationSize*ee*oe,Z)}}else if(D!==void 0){let N=D[k];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(U.location,N);break;case 3:i.vertexAttrib3fv(U.location,N);break;case 4:i.vertexAttrib4fv(U.location,N);break;default:i.vertexAttrib1fv(U.location,N)}}}}_()}function T(){C();for(let M in n){let P=n[M];for(let L in P){let G=P[L];for(let B in G)h(G[B].object),delete G[B];delete P[L]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let L in P){let G=P[L];for(let B in G)h(G[B].object),delete G[B];delete P[L]}delete n[M.id]}function A(M){for(let P in n){let L=n[P];if(L[M.id]===void 0)continue;let G=L[M.id];for(let B in G)h(G[B].object),delete G[B];delete L[M.id]}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function m1(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function l(c,h,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function g1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==On&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==li&&!C)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:S}}function x1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new gn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,v=_*4,y=u.clippingState||null;l.value=y,y=h(g,f,v,p);for(let T=0;T!==v;++T)y[T]=t[T];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let u=p+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<u)&&(m=new Float32Array(u));for(let v=0,y=p;v!==x;++v,y+=4)o.copy(d[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function _1(i){let e=new WeakMap;function t(o,a){return a===cl?o.mapping=qs:a===hl&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===cl||a===hl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new za(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Wr=4,td=[.125,.215,.35,.446,.526,.582],js=20,Rh=new Ui,nd=new Ge,Ih=null,Ph=0,Lh=0,Dh=!1,Ks=(1+Math.sqrt(5))/2,Gr=1/Ks,id=[new z(-Ks,Gr,0),new z(Ks,Gr,0),new z(-Gr,0,Ks),new z(Gr,0,Ks),new z(0,Ks,-Gr),new z(0,Ks,Gr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],y1=new z,$l=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=y1}=r;Ih=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ih,Ph,Lh),this._renderer.xr.enabled=Dh,e.scissorTest=!1,Zl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ih=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:ds,format:On,colorSpace:Vs,depthBuffer:!1},s=sd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v1(r)),this._blurMaterial=b1(r,e,t)}return s}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,Rh)}_sceneToCubeUV(e,t,n,s,r){let l=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(nd),d.toneMapping=Fi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new Ft({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new Mt(new ls,x),u=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,u=!0):(x.color.copy(nd),u=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let T=this._cubeSize;Zl(s,y*T,v>2?T:0,T,T),d.setRenderTarget(s),u&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===qs||e.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=od()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Zl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Rh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=id[(s-r-1)%id.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Mt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*js-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):js;m>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${js}`);let u=[],_=0;for(let A=0;A<js;++A){let C=A/x,b=Math.exp(-C*C/2);u.push(b),A===0?_+=b:A<m&&(_+=2*b)}for(let A=0;A<u.length;A++)u[A]=u[A]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let y=this._sizeLods[s],T=3*y*(s>v-Wr?s-v+Wr:0),S=4*(this._cubeSize-y);Zl(t,T,S,3*y,2*y),l.setRenderTarget(t),l.render(d,Rh)}};function v1(i){let e=[],t=[],n=[],s=i,r=i-Wr+1+td.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Wr?l=td[o-i+Wr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,u=1,_=new Float32Array(x*g*p),v=new Float32Array(m*g*p),y=new Float32Array(u*g*p);for(let S=0;S<p;S++){let A=S%3*2/3-1,C=S>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(b,x*g*S),v.set(f,m*g*S);let M=[S,S,S,S,S,S];y.set(M,u*g*S)}let T=new Gt;T.setAttribute("position",new En(_,x)),T.setAttribute("uv",new En(v,m)),T.setAttribute("faceIndex",new En(y,u)),e.push(T),s>Wr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sd(i,e,t){let n=new Fn(i,e,t);return n.texture.mapping=Oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function b1(i,e,t){let n=new Float32Array(js),s=new z(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function rd(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function od(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function M1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===cl||l===hl,h=l===qs||l===Ys;if(c||h){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new $l(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new $l(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function S1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function w1(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(d){let f=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let v=0,y=_.length;v<y;v+=3){let T=_[v+0],S=_[v+1],A=_[v+2];f.push(T,S,S,A,A,T)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let T=v+0,S=v+1,A=v+2;f.push(T,S,S,A,A,T)}}else return;let m=new(wh(f)?Eo:To)(f,1);m.version=x;let u=r.get(d);u&&e.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function T1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function d(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/o,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let u=0;for(let _=0;_<g;_++)u+=p[_]*x[_];t.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function E1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A1(i,e,t){let n=new WeakMap,s=new _t;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*T*4*d),A=new wo(S,y,T,d);A.type=li,A.needsUpdate=!0;let C=v*4;for(let M=0;M<d;M++){let P=m[M],L=u[M],G=_[M],B=y*T*4*M;for(let Y=0;Y<P.count;Y++){let D=Y*C;p===!0&&(s.fromBufferAttribute(P,Y),S[B+D+0]=s.x,S[B+D+1]=s.y,S[B+D+2]=s.z,S[B+D+3]=0),g===!0&&(s.fromBufferAttribute(L,Y),S[B+D+4]=s.x,S[B+D+5]=s.y,S[B+D+6]=s.z,S[B+D+7]=0),x===!0&&(s.fromBufferAttribute(G,Y),S[B+D+8]=s.x,S[B+D+9]=s.y,S[B+D+10]=s.z,S[B+D+11]=G.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new it(y,T)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function C1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Td=new un,ad=new Io(1,1),Ed=new wo,Ad=new Oa,Cd=new Co,ld=[],cd=[],hd=new Float32Array(16),ud=new Float32Array(9),fd=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ld[s];if(r===void 0&&(r=new Float32Array(s),ld[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kl(i,e){let t=cd[e];t===void 0&&(t=new Int32Array(e),cd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function R1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function D1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;fd.set(n),i.uniformMatrix2fv(this.addr,!1,fd),qt(t,n)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;ud.set(n),i.uniformMatrix3fv(this.addr,!1,ud),qt(t,n)}}function N1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;hd.set(n),i.uniformMatrix4fv(this.addr,!1,hd),qt(t,n)}}function F1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function W1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ad.compareFunction=bh,r=ad):r=Td,t.setTexture2D(e||r,s)}function X1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ad,s)}function q1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cd,s)}function Y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ed,s)}function Z1(i){switch(i){case 5126:return R1;case 35664:return I1;case 35665:return P1;case 35666:return L1;case 35674:return D1;case 35675:return U1;case 35676:return N1;case 5124:case 35670:return F1;case 35667:case 35671:return k1;case 35668:case 35672:return O1;case 35669:case 35673:return B1;case 5125:return z1;case 36294:return V1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}function J1(i,e){i.uniform1fv(this.addr,e)}function $1(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function K1(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function j1(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function Q1(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ex(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tx(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nx(i,e){i.uniform1iv(this.addr,e)}function ix(i,e){i.uniform2iv(this.addr,e)}function sx(i,e){i.uniform3iv(this.addr,e)}function rx(i,e){i.uniform4iv(this.addr,e)}function ox(i,e){i.uniform1uiv(this.addr,e)}function ax(i,e){i.uniform2uiv(this.addr,e)}function lx(i,e){i.uniform3uiv(this.addr,e)}function cx(i,e){i.uniform4uiv(this.addr,e)}function hx(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Td,r[o])}function ux(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ad,r[o])}function fx(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Cd,r[o])}function dx(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ed,r[o])}function px(i){switch(i){case 5126:return J1;case 35664:return $1;case 35665:return K1;case 35666:return j1;case 35674:return Q1;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}var Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z1(t.type)}},Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=px(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function dd(i,e){i.seq.push(e),i.map[e.id]=e}function mx(i,e,t){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),o=Uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){dd(t,c===void 0?new Nh(a,i,e):new Fh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new kh(a),dd(t,d)),t=d}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);mx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function pd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gx=37297,xx=0;function _x(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var md=new Je;function yx(i){lt._getMatrix(md,lt.workingColorSpace,i);let e=`mat3( ${md.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case bo:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_x(i.getShaderSource(e),a)}else return r}function vx(i,e){let t=yx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bx(i,e){let t;switch(e){case Df:t="Linear";break;case Uf:t="Reinhard";break;case Nf:t="Cineon";break;case Ff:t="ACESFilmic";break;case Of:t="AgX";break;case Bf:t="Neutral";break;case kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new z;function Mx(){lt.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function wx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function qo(i){return i!==""}function xd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _d(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(Ex,Cx)}var Ax=new Map;function Cx(i,e){let t=nt[e];if(t===void 0){let n=Ax.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Oh(t)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(i){return i.replace(Rx,Ix)}function Ix(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Px(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===tl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Lx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case Ys:e="ENVMAP_TYPE_CUBE";break;case Oo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ys&&(e="ENVMAP_MODE_REFRACTION"),e}function Ux(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hh:e="ENVMAP_BLENDING_MULTIPLY";break;case Pf:e="ENVMAP_BLENDING_MIX";break;case Lf:e="ENVMAP_BLENDING_ADD";break}return e}function Nx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Fx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Px(t),c=Lx(t),h=Dx(t),d=Ux(t),f=Nx(t),p=Sx(t),g=wx(r),x=s.createProgram(),m,u,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qo).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qo).join(`
`),u.length>0&&(u+=`
`)):(m=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),u=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,vx("linearToOutputTexel",t.outputColorSpace),Mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),o=Oh(o),o=xd(o,t),o=_d(o,t),a=Oh(a),a=xd(a,t),a=_d(a,t),o=yd(o),a=yd(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let v=_+m+o,y=_+u+a,T=pd(s,s.VERTEX_SHADER,v),S=pd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,T),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(T)||"",B=s.getShaderInfoLog(S)||"",Y=L.trim(),D=G.trim(),k=B.trim(),U=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,S);else{let N=gd(s,T,"vertex"),W=gd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+N+`
`+W)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(D===""||k==="")&&(q=!1);q&&(P.diagnostics={runnable:U,programLog:Y,vertexShader:{log:D,prefix:m},fragmentShader:{log:k,prefix:u}})}s.deleteShader(T),s.deleteShader(S),C=new Xr(s,x),b=Tx(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,gx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var kx=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zh(e),t.set(e,n)),n}},zh=class{constructor(e){this.id=kx++,this.code=e,this.usedTimes=0}};function Ox(i,e,t,n,s,r,o){let a=new kr,l=new Bh,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,P,L,G){let B=L.fog,Y=G.geometry,D=b.isMeshStandardMaterial?L.environment:null,k=(b.isMeshStandardMaterial?t:e).get(b.envMap||D),U=k&&k.mapping===Oo?k.image.height:null,q=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let N=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,W=N!==void 0?N.length:0,H=0;Y.morphAttributes.position!==void 0&&(H=1),Y.morphAttributes.normal!==void 0&&(H=2),Y.morphAttributes.color!==void 0&&(H=3);let K,ce,oe,Z;if(q){let dt=ci[q];K=dt.vertexShader,ce=dt.fragmentShader}else K=b.vertexShader,ce=b.fragmentShader,l.update(b),oe=l.getVertexShaderID(b),Z=l.getFragmentShaderID(b);let ee=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),De=G.isInstancedMesh===!0,Ce=G.isBatchedMesh===!0,je=!!b.map,ie=!!b.matcap,R=!!k,ye=!!b.aoMap,se=!!b.lightMap,he=!!b.bumpMap,me=!!b.normalMap,tt=!!b.displacementMap,Te=!!b.emissiveMap,We=!!b.metalnessMap,Ut=!!b.roughnessMap,Rt=b.anisotropy>0,I=b.clearcoat>0,w=b.dispersion>0,X=b.iridescence>0,te=b.sheen>0,re=b.transmission>0,j=Rt&&!!b.anisotropyMap,ke=I&&!!b.clearcoatMap,ge=I&&!!b.clearcoatNormalMap,Ue=I&&!!b.clearcoatRoughnessMap,Ne=X&&!!b.iridescenceMap,fe=X&&!!b.iridescenceThicknessMap,we=te&&!!b.sheenColorMap,qe=te&&!!b.sheenRoughnessMap,Fe=!!b.specularMap,Me=!!b.specularColorMap,et=!!b.specularIntensityMap,F=re&&!!b.transmissionMap,de=re&&!!b.thicknessMap,_e=!!b.gradientMap,Ie=!!b.alphaMap,ae=b.alphaTest>0,ne=!!b.alphaHash,Le=!!b.extensions,$e=Fi;b.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&($e=i.toneMapping);let Tt={shaderID:q,shaderType:b.type,shaderName:b.name,vertexShader:K,fragmentShader:ce,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&G._colorsTexture!==null,instancing:De,instancingColor:De&&G.instanceColor!==null,instancingMorph:De&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Vs,alphaToCoverage:!!b.alphaToCoverage,map:je,matcap:ie,envMap:R,envMapMode:R&&k.mapping,envMapCubeUVHeight:U,aoMap:ye,lightMap:se,bumpMap:he,normalMap:me,displacementMap:f&&tt,emissiveMap:Te,normalMapObjectSpace:me&&b.normalMapType===Gf,normalMapTangentSpace:me&&b.normalMapType===vh,metalnessMap:We,roughnessMap:Ut,anisotropy:Rt,anisotropyMap:j,clearcoat:I,clearcoatMap:ke,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ue,dispersion:w,iridescence:X,iridescenceMap:Ne,iridescenceThicknessMap:fe,sheen:te,sheenColorMap:we,sheenRoughnessMap:qe,specularMap:Fe,specularColorMap:Me,specularIntensityMap:et,transmission:re,transmissionMap:F,thicknessMap:de,gradientMap:_e,opaque:b.transparent===!1&&b.blending===Bs&&b.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ae,alphaHash:ne,combine:b.combine,mapUv:je&&x(b.map.channel),aoMapUv:ye&&x(b.aoMap.channel),lightMapUv:se&&x(b.lightMap.channel),bumpMapUv:he&&x(b.bumpMap.channel),normalMapUv:me&&x(b.normalMap.channel),displacementMapUv:tt&&x(b.displacementMap.channel),emissiveMapUv:Te&&x(b.emissiveMap.channel),metalnessMapUv:We&&x(b.metalnessMap.channel),roughnessMapUv:Ut&&x(b.roughnessMap.channel),anisotropyMapUv:j&&x(b.anisotropyMap.channel),clearcoatMapUv:ke&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(b.sheenRoughnessMap.channel),specularMapUv:Fe&&x(b.specularMap.channel),specularColorMapUv:Me&&x(b.specularColorMap.channel),specularIntensityMapUv:et&&x(b.specularIntensityMap.channel),transmissionMapUv:F&&x(b.transmissionMap.channel),thicknessMapUv:de&&x(b.thicknessMap.channel),alphaMapUv:Ie&&x(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(me||Rt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Y.attributes.uv&&(je||Ie),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:G.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:H,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:je&&b.map.isVideoTexture===!0&&lt.getTransfer(b.map.colorSpace)===gt,decodeVideoTextureEmissive:Te&&b.emissiveMap.isVideoTexture===!0&&lt.getTransfer(b.emissiveMap.colorSpace)===gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Bt,flipSided:b.side===fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Le&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&b.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function u(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=g[b.type],P;if(M){let L=ci[M];P=ql.clone(L.uniforms)}else P=b.uniforms;return P}function T(b,M){let P;for(let L=0,G=h.length;L<G;L++){let B=h[L];if(B.cacheKey===M){P=B,++P.usedTimes;break}}return P===void 0&&(P=new Fx(i,M,b,r),h.push(P)),P}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:C}}function Bx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function bd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Md(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,p,g,x,m){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=x,u.group=m),e++,u}function a(d,f,p,g,x,m){let u=o(d,f,p,g,x,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):t.push(u)}function l(d,f,p,g,x,m){let u=o(d,f,p,g,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||zx),n.length>1&&n.sort(f||bd),s.length>1&&s.sort(f||bd)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Vx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Md,i.set(n,[o])):s>=r.length?(o=new Md,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ge};break;case"SpotLight":t={position:new z,direction:new z,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wx=0;function Xx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qx(i){let e=new Hx,t=Gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new bt,o=new bt;function a(c){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,u=0,_=0,v=0,y=0,T=0,S=0,A=0;c.sort(Xx);for(let b=0,M=c.length;b<M;b++){let P=c[b],L=P.color,G=P.intensity,B=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=L.r*G,d+=L.g*G,f+=L.b*G;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],G);A++}else if(P.isDirectionalLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,U=t.get(P);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=P.shadow.matrix,_++}n.directional[p]=D,p++}else if(P.isSpotLight){let D=e.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(L).multiplyScalar(G),D.distance=B,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[x]=D;let k=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,k.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[x]=k.matrix,P.castShadow){let U=t.get(P);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=Y,y++}x++}else if(P.isRectAreaLight){let D=e.get(P);D.color.copy(L).multiplyScalar(G),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=D,m++}else if(P.isPointLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let k=P.shadow,U=t.get(P);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,U.shadowCameraNear=k.camera.near,U.shadowCameraFar=k.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=D,g++}else if(P.isHemisphereLight){let D=e.get(P);D.skyColor.copy(P.color).multiplyScalar(G),D.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[u]=D,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==u||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=u,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=A,n.version=Wx++)}function l(c,h){let d=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let u=0,_=c.length;u<_;u++){let v=c[u];if(v.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Sd(i){let e=new qx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Yx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Sd(i),e.set(s,[a])):r>=o.length?(a=new Sd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zx=`void main() {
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
}`;function $x(i,e,t){let n=new Br,s=new it,r=new it,o=new _t,a=new Ga({depthPacking:Hf}),l=new Wa,c={},h=t.maxTextureSize,d={[Ti]:fn,[fn]:Ti,[Bt]:Bt},f=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Zx,fragmentShader:Jx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Gt;g.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Mt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oh;let u=this.type;this.render=function(S,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ni),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let G=u!==ai&&this.type===ai,B=u===ai&&this.type!==ai;for(let Y=0,D=S.length;Y<D;Y++){let k=S[Y],U=k.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let q=U.getFrameExtents();if(s.multiply(q),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,U.mapSize.y=r.y)),U.map===null||G===!0||B===!0){let W=this.type!==ai?{minFilter:xn,magFilter:xn}:{};U.map!==null&&U.map.dispose(),U.map=new Fn(s.x,s.y,W),U.map.texture.name=k.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let N=U.getViewportCount();for(let W=0;W<N;W++){let H=U.getViewport(W);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),L.viewport(o),U.updateMatrices(k,W),n=U.getFrustum(),y(A,C,U.camera,k,this.type)}U.isPointLightShadow!==!0&&this.type===ai&&_(U,C),U.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,P)};function _(S,A){let C=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Fn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,C,p,x,null)}function v(S,A,C,b){let M=null,P=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=M.uuid,G=A.uuid,B=c[L];B===void 0&&(B={},c[L]=B);let Y=B[G];Y===void 0&&(Y=M.clone(),B[G]=Y,A.addEventListener("dispose",T)),M=Y}if(M.visible=A.visible,M.wireframe=A.wireframe,b===ai?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=i.properties.get(M);L.light=C}return M}function y(S,A,C,b,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===ai)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let G=e.update(S),B=S.material;if(Array.isArray(B)){let Y=G.groups;for(let D=0,k=Y.length;D<k;D++){let U=Y[D],q=B[U.materialIndex];if(q&&q.visible){let N=v(S,q,b,M);S.onBeforeShadow(i,S,A,C,G,N,U),i.renderBufferDirect(C,null,G,N,S,U),S.onAfterShadow(i,S,A,C,G,N,U)}}}else if(B.visible){let Y=v(S,B,b,M);S.onBeforeShadow(i,S,A,C,G,Y,null),i.renderBufferDirect(C,null,G,Y,S,null),S.onAfterShadow(i,S,A,C,G,Y,null)}}let L=S.children;for(let G=0,B=L.length;G<B;G++)y(L[G],A,C,b,M)}function T(S){S.target.removeEventListener("dispose",T);for(let C in c){let b=c[C],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Kx={[nl]:il,[sl]:al,[rl]:ll,[zs]:ol,[il]:nl,[al]:sl,[ll]:rl,[ol]:zs};function jx(i,e){function t(){let F=!1,de=new _t,_e=null,Ie=new _t(0,0,0,0);return{setMask:function(ae){_e!==ae&&!F&&(i.colorMask(ae,ae,ae,ae),_e=ae)},setLocked:function(ae){F=ae},setClear:function(ae,ne,Le,$e,Tt){Tt===!0&&(ae*=$e,ne*=$e,Le*=$e),de.set(ae,ne,Le,$e),Ie.equals(de)===!1&&(i.clearColor(ae,ne,Le,$e),Ie.copy(de))},reset:function(){F=!1,_e=null,Ie.set(-1,0,0,0)}}}function n(){let F=!1,de=!1,_e=null,Ie=null,ae=null;return{setReversed:function(ne){if(de!==ne){let Le=e.get("EXT_clip_control");ne?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),de=ne;let $e=ae;ae=null,this.setClear($e)}},getReversed:function(){return de},setTest:function(ne){ne?ee(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(ne){_e!==ne&&!F&&(i.depthMask(ne),_e=ne)},setFunc:function(ne){if(de&&(ne=Kx[ne]),Ie!==ne){switch(ne){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=ne}},setLocked:function(ne){F=ne},setClear:function(ne){ae!==ne&&(de&&(ne=1-ne),i.clearDepth(ne),ae=ne)},reset:function(){F=!1,_e=null,Ie=null,ae=null,de=!1}}}function s(){let F=!1,de=null,_e=null,Ie=null,ae=null,ne=null,Le=null,$e=null,Tt=null;return{setTest:function(dt){F||(dt?ee(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(dt){de!==dt&&!F&&(i.stencilMask(dt),de=dt)},setFunc:function(dt,gi,si){(_e!==dt||Ie!==gi||ae!==si)&&(i.stencilFunc(dt,gi,si),_e=dt,Ie=gi,ae=si)},setOp:function(dt,gi,si){(ne!==dt||Le!==gi||$e!==si)&&(i.stencilOp(dt,gi,si),ne=dt,Le=gi,$e=si)},setLocked:function(dt){F=dt},setClear:function(dt){Tt!==dt&&(i.clearStencil(dt),Tt=dt)},reset:function(){F=!1,de=null,_e=null,Ie=null,ae=null,ne=null,Le=null,$e=null,Tt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,u=null,_=null,v=null,y=null,T=null,S=null,A=new Ge(0,0,0),C=0,b=!1,M=null,P=null,L=null,G=null,B=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,k=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=k>=2);let q=null,N={},W=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),K=new _t().fromArray(W),ce=new _t().fromArray(H);function oe(F,de,_e,Ie){let ae=new Uint8Array(4),ne=i.createTexture();i.bindTexture(F,ne),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<_e;Le++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(de+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return ne}let Z={};Z[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(zs),he(!1),me(rh),ee(i.CULL_FACE),ye(Ni);function ee(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ve(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function De(F,de){return d[F]!==de?(i.bindFramebuffer(F,de),d[F]=de,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=de),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=de),!0):!1}function Ce(F,de){let _e=p,Ie=!1;if(F){_e=f.get(de),_e===void 0&&(_e=[],f.set(de,_e));let ae=F.textures;if(_e.length!==ae.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Le=ae.length;ne<Le;ne++)_e[ne]=i.COLOR_ATTACHMENT0+ne;_e.length=ae.length,Ie=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(_e)}function je(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let ie={[as]:i.FUNC_ADD,[pf]:i.FUNC_SUBTRACT,[mf]:i.FUNC_REVERSE_SUBTRACT};ie[gf]=i.MIN,ie[xf]=i.MAX;let R={[_f]:i.ZERO,[yf]:i.ONE,[vf]:i.SRC_COLOR,[Pa]:i.SRC_ALPHA,[Ef]:i.SRC_ALPHA_SATURATE,[wf]:i.DST_COLOR,[Mf]:i.DST_ALPHA,[bf]:i.ONE_MINUS_SRC_COLOR,[La]:i.ONE_MINUS_SRC_ALPHA,[Tf]:i.ONE_MINUS_DST_COLOR,[Sf]:i.ONE_MINUS_DST_ALPHA,[Af]:i.CONSTANT_COLOR,[Cf]:i.ONE_MINUS_CONSTANT_COLOR,[Rf]:i.CONSTANT_ALPHA,[If]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(F,de,_e,Ie,ae,ne,Le,$e,Tt,dt){if(F===Ni){x===!0&&(ve(i.BLEND),x=!1);return}if(x===!1&&(ee(i.BLEND),x=!0),F!==df){if(F!==m||dt!==b){if((u!==as||y!==as)&&(i.blendEquation(i.FUNC_ADD),u=as,y=as),dt)switch(F){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ah:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ah:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,v=null,T=null,S=null,A.set(0,0,0),C=0,m=F,b=dt}return}ae=ae||de,ne=ne||_e,Le=Le||Ie,(de!==u||ae!==y)&&(i.blendEquationSeparate(ie[de],ie[ae]),u=de,y=ae),(_e!==_||Ie!==v||ne!==T||Le!==S)&&(i.blendFuncSeparate(R[_e],R[Ie],R[ne],R[Le]),_=_e,v=Ie,T=ne,S=Le),($e.equals(A)===!1||Tt!==C)&&(i.blendColor($e.r,$e.g,$e.b,Tt),A.copy($e),C=Tt),m=F,b=!1}function se(F,de){F.side===Bt?ve(i.CULL_FACE):ee(i.CULL_FACE);let _e=F.side===fn;de&&(_e=!_e),he(_e),F.blending===Bs&&F.transparent===!1?ye(Ni):ye(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ie=F.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function me(F){F!==uf?(ee(i.CULL_FACE),F!==P&&(F===rh?i.cullFace(i.BACK):F===ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),P=F}function tt(F){F!==L&&(D&&i.lineWidth(F),L=F)}function Te(F,de,_e){F?(ee(i.POLYGON_OFFSET_FILL),(G!==de||B!==_e)&&(i.polygonOffset(de,_e),G=de,B=_e)):ve(i.POLYGON_OFFSET_FILL)}function We(F){F?ee(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Ut(F){F===void 0&&(F=i.TEXTURE0+Y-1),q!==F&&(i.activeTexture(F),q=F)}function Rt(F,de,_e){_e===void 0&&(q===null?_e=i.TEXTURE0+Y-1:_e=q);let Ie=N[_e];Ie===void 0&&(Ie={type:void 0,texture:void 0},N[_e]=Ie),(Ie.type!==F||Ie.texture!==de)&&(q!==_e&&(i.activeTexture(_e),q=_e),i.bindTexture(F,de||Z[F]),Ie.type=F,Ie.texture=de)}function I(){let F=N[q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ne(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(F){K.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function qe(F){ce.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ce.copy(F))}function Fe(F,de){let _e=c.get(de);_e===void 0&&(_e=new WeakMap,c.set(de,_e));let Ie=_e.get(F);Ie===void 0&&(Ie=i.getUniformBlockIndex(de,F.name),_e.set(F,Ie))}function Me(F,de){let Ie=c.get(de).get(F);l.get(de)!==Ie&&(i.uniformBlockBinding(de,Ie,F.__bindingPointIndex),l.set(de,Ie))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,N={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,u=null,_=null,v=null,y=null,T=null,S=null,A=new Ge(0,0,0),C=0,b=!1,M=null,P=null,L=null,G=null,B=null,K.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:ve,bindFramebuffer:De,drawBuffers:Ce,useProgram:je,setBlending:ye,setMaterial:se,setFlipSided:he,setCullFace:me,setLineWidth:tt,setPolygonOffset:Te,setScissorTest:We,activeTexture:Ut,bindTexture:Rt,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:X,texImage2D:Ne,texImage3D:fe,updateUBOMapping:Fe,uniformBlockBinding:Me,texStorage2D:ge,texStorage3D:Ue,texSubImage2D:te,texSubImage3D:re,compressedTexSubImage2D:j,compressedTexSubImage3D:ke,scissor:we,viewport:qe,reset:et}}function Qx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return p?new OffscreenCanvas(I,w):So("canvas")}function x(I,w,X){let te=1,re=Rt(I);if((re.width>X||re.height>X)&&(te=X/Math.max(re.width,re.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let j=Math.floor(te*re.width),ke=Math.floor(te*re.height);d===void 0&&(d=g(j,ke));let ge=w?g(j,ke):d;return ge.width=j,ge.height=ke,ge.getContext("2d").drawImage(I,0,0,j,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+j+"x"+ke+")."),ge}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),I;return I}function m(I){return I.generateMipmaps}function u(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,w,X,te,re=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=w;if(w===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),w===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),w===i.RGBA){let ke=re?bo:lt.getTransfer(te);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=ke===gt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(I,w){let X;return I?w===null||w===fs||w===Vr?X=i.DEPTH24_STENCIL8:w===li?X=i.DEPTH32F_STENCIL8:w===zr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===fs||w===Vr?X=i.DEPTH_COMPONENT24:w===li?X=i.DEPTH_COMPONENT32F:w===zr&&(X=i.DEPTH_COMPONENT16),X}function T(I,w){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==en?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function S(I){let w=I.target;w.removeEventListener("dispose",S),C(w),w.isVideoTexture&&h.delete(w)}function A(I){let w=I.target;w.removeEventListener("dispose",A),M(w)}function C(I){let w=n.get(I);if(w.__webglInit===void 0)return;let X=I.source,te=f.get(X);if(te){let re=te[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&b(I),Object.keys(te).length===0&&f.delete(X)}n.remove(I)}function b(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let X=I.source,te=f.get(X);delete te[w.__cacheKey],o.memory.textures--}function M(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let re=0;re<w.__webglFramebuffer[te].length;re++)i.deleteFramebuffer(w.__webglFramebuffer[te][re]);else i.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)i.deleteFramebuffer(w.__webglFramebuffer[te]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let X=I.textures;for(let te=0,re=X.length;te<re;te++){let j=n.get(X[te]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(X[te])}n.remove(I)}let P=0;function L(){P=0}function G(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function B(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function Y(I,w){let X=n.get(I);if(I.isVideoTexture&&We(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let te=I.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,I,w);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function D(I,w){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Z(X,I,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function k(I,w){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Z(X,I,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function U(I,w){let X=n.get(I);if(I.version>0&&X.__version!==I.version){ee(X,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let q={[oi]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},N={[xn]:i.NEAREST,[zf]:i.NEAREST_MIPMAP_NEAREST,[Bo]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[ul]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},W={[Wf]:i.NEVER,[$f]:i.ALWAYS,[Xf]:i.LESS,[bh]:i.LEQUAL,[qf]:i.EQUAL,[Jf]:i.GEQUAL,[Yf]:i.GREATER,[Zf]:i.NOTEQUAL};function H(I,w){if(w.type===li&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===en||w.magFilter===ul||w.magFilter===Bo||w.magFilter===kn||w.minFilter===en||w.minFilter===ul||w.minFilter===Bo||w.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,q[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,q[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,q[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,N[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,N[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,W[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xn||w.minFilter!==Bo&&w.minFilter!==kn||w.type===li&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function K(I,w){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",S));let te=w.source,re=f.get(te);re===void 0&&(re={},f.set(te,re));let j=B(w);if(j!==I.__cacheKey){re[j]===void 0&&(re[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[j].usedTimes++;let ke=re[I.__cacheKey];ke!==void 0&&(re[I.__cacheKey].usedTimes--,ke.usedTimes===0&&b(w)),I.__cacheKey=j,I.__webglTexture=re[j].texture}return X}function ce(I,w,X){return Math.floor(Math.floor(I/X)/w)}function oe(I,w,X,te){let j=I.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,te,w.data);else{j.sort((fe,we)=>fe.start-we.start);let ke=0;for(let fe=1;fe<j.length;fe++){let we=j[ke],qe=j[fe],Fe=we.start+we.count,Me=ce(qe.start,w.width,4),et=ce(we.start,w.width,4);qe.start<=Fe+1&&Me===et&&ce(qe.start+qe.count-1,w.width,4)===Me?we.count=Math.max(we.count,qe.start+qe.count-we.start):(++ke,j[ke]=qe)}j.length=ke+1;let ge=i.getParameter(i.UNPACK_ROW_LENGTH),Ue=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let fe=0,we=j.length;fe<we;fe++){let qe=j[fe],Fe=Math.floor(qe.start/4),Me=Math.ceil(qe.count/4),et=Fe%w.width,F=Math.floor(Fe/w.width),de=Me,_e=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,et),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,et,F,de,_e,X,te,w.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function Z(I,w,X){let te=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(te=i.TEXTURE_3D);let re=K(I,w),j=w.source;t.bindTexture(te,I.__webglTexture,i.TEXTURE0+X);let ke=n.get(j);if(j.version!==ke.__version||re===!0){t.activeTexture(i.TEXTURE0+X);let ge=lt.getPrimaries(lt.workingColorSpace),Ue=w.colorSpace===ki?null:lt.getPrimaries(w.colorSpace),Ne=w.colorSpace===ki||ge===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let fe=x(w.image,!1,s.maxTextureSize);fe=Ut(w,fe);let we=r.convert(w.format,w.colorSpace),qe=r.convert(w.type),Fe=v(w.internalFormat,we,qe,w.colorSpace,w.isVideoTexture);H(te,w);let Me,et=w.mipmaps,F=w.isVideoTexture!==!0,de=ke.__version===void 0||re===!0,_e=j.dataReady,Ie=T(w,fe);if(w.isDepthTexture)Fe=y(w.format===Hr,w.type),de&&(F?t.texStorage2D(i.TEXTURE_2D,1,Fe,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Fe,fe.width,fe.height,0,we,qe,null));else if(w.isDataTexture)if(et.length>0){F&&de&&t.texStorage2D(i.TEXTURE_2D,Ie,Fe,et[0].width,et[0].height);for(let ae=0,ne=et.length;ae<ne;ae++)Me=et[ae],F?_e&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Me.width,Me.height,we,qe,Me.data):t.texImage2D(i.TEXTURE_2D,ae,Fe,Me.width,Me.height,0,we,qe,Me.data);w.generateMipmaps=!1}else F?(de&&t.texStorage2D(i.TEXTURE_2D,Ie,Fe,fe.width,fe.height),_e&&oe(w,fe,we,qe)):t.texImage2D(i.TEXTURE_2D,0,Fe,fe.width,fe.height,0,we,qe,fe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Fe,et[0].width,et[0].height,fe.depth);for(let ae=0,ne=et.length;ae<ne;ae++)if(Me=et[ae],w.format!==On)if(we!==null)if(F){if(_e)if(w.layerUpdates.size>0){let Le=Ch(Me.width,Me.height,w.format,w.type);for(let $e of w.layerUpdates){let Tt=Me.data.subarray($e*Le/Me.data.BYTES_PER_ELEMENT,($e+1)*Le/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,$e,Me.width,Me.height,1,we,Tt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Me.width,Me.height,fe.depth,we,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Fe,Me.width,Me.height,fe.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Me.width,Me.height,fe.depth,we,qe,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Fe,Me.width,Me.height,fe.depth,0,we,qe,Me.data)}else{F&&de&&t.texStorage2D(i.TEXTURE_2D,Ie,Fe,et[0].width,et[0].height);for(let ae=0,ne=et.length;ae<ne;ae++)Me=et[ae],w.format!==On?we!==null?F?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Me.width,Me.height,we,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Fe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?_e&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Me.width,Me.height,we,qe,Me.data):t.texImage2D(i.TEXTURE_2D,ae,Fe,Me.width,Me.height,0,we,qe,Me.data)}else if(w.isDataArrayTexture)if(F){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Fe,fe.width,fe.height,fe.depth),_e)if(w.layerUpdates.size>0){let ae=Ch(fe.width,fe.height,w.format,w.type);for(let ne of w.layerUpdates){let Le=fe.data.subarray(ne*ae/fe.data.BYTES_PER_ELEMENT,(ne+1)*ae/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,fe.width,fe.height,1,we,qe,Le)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,we,qe,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,fe.width,fe.height,fe.depth,0,we,qe,fe.data);else if(w.isData3DTexture)F?(de&&t.texStorage3D(i.TEXTURE_3D,Ie,Fe,fe.width,fe.height,fe.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,we,qe,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,fe.width,fe.height,fe.depth,0,we,qe,fe.data);else if(w.isFramebufferTexture){if(de)if(F)t.texStorage2D(i.TEXTURE_2D,Ie,Fe,fe.width,fe.height);else{let ae=fe.width,ne=fe.height;for(let Le=0;Le<Ie;Le++)t.texImage2D(i.TEXTURE_2D,Le,Fe,ae,ne,0,we,qe,null),ae>>=1,ne>>=1}}else if(et.length>0){if(F&&de){let ae=Rt(et[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Fe,ae.width,ae.height)}for(let ae=0,ne=et.length;ae<ne;ae++)Me=et[ae],F?_e&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,we,qe,Me):t.texImage2D(i.TEXTURE_2D,ae,Fe,we,qe,Me);w.generateMipmaps=!1}else if(F){if(de){let ae=Rt(fe);t.texStorage2D(i.TEXTURE_2D,Ie,Fe,ae.width,ae.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,qe,fe)}else t.texImage2D(i.TEXTURE_2D,0,Fe,we,qe,fe);m(w)&&u(te),ke.__version=j.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ee(I,w,X){if(w.image.length!==6)return;let te=K(I,w),re=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let j=n.get(re);if(re.version!==j.__version||te===!0){t.activeTexture(i.TEXTURE0+X);let ke=lt.getPrimaries(lt.workingColorSpace),ge=w.colorSpace===ki?null:lt.getPrimaries(w.colorSpace),Ue=w.colorSpace===ki||ke===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Ne=w.isCompressedTexture||w.image[0].isCompressedTexture,fe=w.image[0]&&w.image[0].isDataTexture,we=[];for(let ne=0;ne<6;ne++)!Ne&&!fe?we[ne]=x(w.image[ne],!0,s.maxCubemapSize):we[ne]=fe?w.image[ne].image:w.image[ne],we[ne]=Ut(w,we[ne]);let qe=we[0],Fe=r.convert(w.format,w.colorSpace),Me=r.convert(w.type),et=v(w.internalFormat,Fe,Me,w.colorSpace),F=w.isVideoTexture!==!0,de=j.__version===void 0||te===!0,_e=re.dataReady,Ie=T(w,qe);H(i.TEXTURE_CUBE_MAP,w);let ae;if(Ne){F&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,et,qe.width,qe.height);for(let ne=0;ne<6;ne++){ae=we[ne].mipmaps;for(let Le=0;Le<ae.length;Le++){let $e=ae[Le];w.format!==On?Fe!==null?F?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,0,0,$e.width,$e.height,Fe,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,et,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,0,0,$e.width,$e.height,Fe,Me,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,et,$e.width,$e.height,0,Fe,Me,$e.data)}}}else{if(ae=w.mipmaps,F&&de){ae.length>0&&Ie++;let ne=Rt(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,et,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(fe){F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,we[ne].width,we[ne].height,Fe,Me,we[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,et,we[ne].width,we[ne].height,0,Fe,Me,we[ne].data);for(let Le=0;Le<ae.length;Le++){let Tt=ae[Le].image[ne].image;F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,0,0,Tt.width,Tt.height,Fe,Me,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,et,Tt.width,Tt.height,0,Fe,Me,Tt.data)}}else{F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Fe,Me,we[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,et,Fe,Me,we[ne]);for(let Le=0;Le<ae.length;Le++){let $e=ae[Le];F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,0,0,Fe,Me,$e.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,et,Fe,Me,$e.image[ne])}}}m(w)&&u(i.TEXTURE_CUBE_MAP),j.__version=re.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ve(I,w,X,te,re,j){let ke=r.convert(X.format,X.colorSpace),ge=r.convert(X.type),Ue=v(X.internalFormat,ke,ge,X.colorSpace),Ne=n.get(w),fe=n.get(X);if(fe.__renderTarget=w,!Ne.__hasExternalTextures){let we=Math.max(1,w.width>>j),qe=Math.max(1,w.height>>j);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,j,Ue,we,qe,w.depth,0,ke,ge,null):t.texImage2D(re,j,Ue,we,qe,0,ke,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,re,fe.__webglTexture,0,tt(w)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,re,fe.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(I,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let te=w.depthTexture,re=te&&te.isDepthTexture?te.type:null,j=y(w.stencilBuffer,re),ke=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=tt(w);Te(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,j,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,I)}else{let te=w.textures;for(let re=0;re<te.length;re++){let j=te[re],ke=r.convert(j.format,j.colorSpace),ge=r.convert(j.type),Ue=v(j.internalFormat,ke,ge,j.colorSpace),Ne=tt(w);X&&Te(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Ue,w.width,w.height):Te(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Ue,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(w.depthTexture);te.__renderTarget=w,(!te.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Y(w.depthTexture,0);let re=te.__webglTexture,j=tt(w);if(w.depthTexture.format===Dr)Te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(w.depthTexture.format===Hr)Te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function je(I){let w=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let te=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),te){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,te.removeEventListener("dispose",re)};te.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=te}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let te=I.texture.mipmaps;te&&te.length>0?Ce(w.__webglFramebuffer[0],I):Ce(w.__webglFramebuffer,I)}else if(X){w.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[te]),w.__webglDepthbuffer[te]===void 0)w.__webglDepthbuffer[te]=i.createRenderbuffer(),De(w.__webglDepthbuffer[te],I,!1);else{let re=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,j)}}else{let te=I.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),De(w.__webglDepthbuffer,I,!1);else{let re=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(I,w,X){let te=n.get(I);w!==void 0&&ve(te.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&je(I)}function R(I){let w=I.texture,X=n.get(I),te=n.get(w);I.addEventListener("dispose",A);let re=I.textures,j=I.isWebGLCubeRenderTarget===!0,ke=re.length>1;if(ke||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=w.version,o.memory.textures++),j){X.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[ge]=[];for(let Ue=0;Ue<w.mipmaps.length;Ue++)X.__webglFramebuffer[ge][Ue]=i.createFramebuffer()}else X.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)X.__webglFramebuffer[ge]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ke)for(let ge=0,Ue=re.length;ge<Ue;ge++){let Ne=n.get(re[ge]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Te(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ge=0;ge<re.length;ge++){let Ue=re[ge];X.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ge]);let Ne=r.convert(Ue.format,Ue.colorSpace),fe=r.convert(Ue.type),we=v(Ue.internalFormat,Ne,fe,Ue.colorSpace,I.isXRRenderTarget===!0),qe=tt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,we,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,X.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),De(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),H(i.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)ve(X.__webglFramebuffer[ge][Ue],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ue);else ve(X.__webglFramebuffer[ge],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(w)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let ge=0,Ue=re.length;ge<Ue;ge++){let Ne=re[ge],fe=n.get(Ne),we=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,fe.__webglTexture),H(we,Ne),ve(X.__webglFramebuffer,I,Ne,i.COLOR_ATTACHMENT0+ge,we,0),m(Ne)&&u(we)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,te.__webglTexture),H(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)ve(X.__webglFramebuffer[Ue],I,w,i.COLOR_ATTACHMENT0,ge,Ue);else ve(X.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,ge,0);m(w)&&u(ge),t.unbindTexture()}I.depthBuffer&&je(I)}function ye(I){let w=I.textures;for(let X=0,te=w.length;X<te;X++){let re=w[X];if(m(re)){let j=_(I),ke=n.get(re).__webglTexture;t.bindTexture(j,ke),u(j),t.unbindTexture()}}}let se=[],he=[];function me(I){if(I.samples>0){if(Te(I)===!1){let w=I.textures,X=I.width,te=I.height,re=i.COLOR_BUFFER_BIT,j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(I),ge=w.length>1;if(ge)for(let Ne=0;Ne<w.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);let Ue=I.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ne=0;Ne<w.length;Ne++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ne]);let fe=n.get(w[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,X,te,0,0,X,te,re,i.NEAREST),l===!0&&(se.length=0,he.length=0,se.push(i.COLOR_ATTACHMENT0+Ne),I.depthBuffer&&I.resolveDepthBuffer===!1&&(se.push(j),he.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,he)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Ne=0;Ne<w.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ne]);let fe=n.get(w[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function tt(I){return Math.min(s.maxSamples,I.samples)}function Te(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function We(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Ut(I,w){let X=I.colorSpace,te=I.format,re=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Vs&&X!==ki&&(lt.getTransfer(X)===gt?(te!==On||re!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function Rt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=L,this.setTexture2D=Y,this.setTexture2DArray=D,this.setTexture3D=k,this.setTextureCube=U,this.rebindTextures=ie,this.setupRenderTarget=R,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Te}function e_(i,e){function t(n,s=ki){let r,o=lt.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===ph)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===fs)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===ds)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===_h)return i.RGB;if(n===On)return i.RGBA;if(n===Dr)return i.DEPTH_COMPONENT;if(n===Hr)return i.DEPTH_STENCIL;if(n===zo)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===yh)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===Vo||n===Ho||n===Go||n===Wo)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===yl||n===vl||n===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===Sl||n===wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===Sl)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tl||n===El||n===Al||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===kl||n===Ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===zl||n===Vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Gl||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var t_=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cn({vertexShader:t_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends Ei{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Vh,u={},_=t.getContextAttributes(),v=null,y=null,T=[],S=[],A=new it,C=null,b=new Kt;b.viewport=new _t;let M=new Kt;M.viewport=new _t;let P=[b,M],L=new el,G=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ee=T[Z];return ee===void 0&&(ee=new Or,T[Z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Z){let ee=T[Z];return ee===void 0&&(ee=new Or,T[Z]=ee),ee.getGripSpace()},this.getHand=function(Z){let ee=T[Z];return ee===void 0&&(ee=new Or,T[Z]=ee),ee.getHandSpace()};function Y(Z){let ee=S.indexOf(Z.inputSource);if(ee===-1)return;let ve=T[ee];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,c||o),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",k);for(let Z=0;Z<T.length;Z++){let ee=S[Z];ee!==null&&(S[Z]=null,T[Z].disconnect(ee))}G=null,B=null,m.reset();for(let Z in u)delete u[Z];e.setRenderTarget(v),p=null,f=null,d=null,s=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",D),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,De=null,Ce=null;_.depth&&(Ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=_.stencil?Hr:Dr,De=_.stencil?Vr:fs);let je={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(je),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Fn(f.textureWidth,f.textureHeight,{format:On,type:Kn,depthTexture:new Io(f.textureWidth,f.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Fn(p.framebufferWidth,p.framebufferHeight,{format:On,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(Z){for(let ee=0;ee<Z.removed.length;ee++){let ve=Z.removed[ee],De=S.indexOf(ve);De>=0&&(S[De]=null,T[De].disconnect(ve))}for(let ee=0;ee<Z.added.length;ee++){let ve=Z.added[ee],De=S.indexOf(ve);if(De===-1){for(let je=0;je<T.length;je++)if(je>=S.length){S.push(ve),De=je;break}else if(S[je]===null){S[je]=ve,De=je;break}if(De===-1)break}let Ce=T[De];Ce&&Ce.connect(ve)}}let U=new z,q=new z;function N(Z,ee,ve){U.setFromMatrixPosition(ee.matrixWorld),q.setFromMatrixPosition(ve.matrixWorld);let De=U.distanceTo(q),Ce=ee.projectionMatrix.elements,je=ve.projectionMatrix.elements,ie=Ce[14]/(Ce[10]-1),R=Ce[14]/(Ce[10]+1),ye=(Ce[9]+1)/Ce[5],se=(Ce[9]-1)/Ce[5],he=(Ce[8]-1)/Ce[0],me=(je[8]+1)/je[0],tt=ie*he,Te=ie*me,We=De/(-he+me),Ut=We*-he;if(ee.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ut),Z.translateZ(We),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ce[10]===-1)Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Rt=ie+We,I=R+We,w=tt-Ut,X=Te+(De-Ut),te=ye*R/I*Rt,re=se*R/I*Rt;Z.projectionMatrix.makePerspective(w,X,te,re,Rt,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function W(Z,ee){ee===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ee.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ee=Z.near,ve=Z.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),L.near=M.near=b.near=ee,L.far=M.far=b.far=ve,(G!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),G=L.near,B=L.far),L.layers.mask=Z.layers.mask|6,b.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let De=Z.parent,Ce=L.cameras;W(L,De);for(let je=0;je<Ce.length;je++)W(Ce[je],De);Ce.length===2?N(L,b,M):L.projectionMatrix.copy(b.projectionMatrix),H(Z,L,De)};function H(Z,ee,ve){ve===null?Z.matrix.copy(ee.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ee.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Na*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Z){return u[Z]};let K=null;function ce(Z,ee){if(h=ee.getViewerPose(c||o),g=ee,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let De=!1;ve.length!==L.cameras.length&&(L.cameras.length=0,De=!0);for(let R=0;R<ve.length;R++){let ye=ve[R],se=null;if(p!==null)se=p.getViewport(ye);else{let me=d.getViewSubImage(f,ye);se=me.viewport,R===0&&(e.setRenderTargetTextures(y,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(y))}let he=P[R];he===void 0&&(he=new Kt,he.layers.enable(R),he.viewport=new _t,P[R]=he),he.matrix.fromArray(ye.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(ye.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(se.x,se.y,se.width,se.height),R===0&&(L.matrix.copy(he.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),De===!0&&L.cameras.push(he)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let R=d.getDepthInformation(ve[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(Ce&&Ce.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let R=0;R<ve.length;R++){let ye=ve[R].camera;if(ye){let se=u[ye];se||(se=new Po,u[ye]=se);let he=d.getCameraImage(ye);se.sourceTexture=he}}}}for(let ve=0;ve<T.length;ve++){let De=S[ve],Ce=T[ve];De!==null&&Ce!==void 0&&Ce.update(De,ee,c||o)}K&&K(Z,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let oe=new wd;oe.setAnimationLoop(ce),this.setAnimationLoop=function(Z){K=Z},this.dispose=function(){}}},$s=new Jn,i_=new bt;function s_(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Th(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,_,v,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,y)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,_,v):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===fn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===fn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let _=e.get(u),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,$s.copy(y),$s.x*=-1,$s.y*=-1,$s.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),m.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler($s)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,_,v){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*_,m.scale.value=v*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,_){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===fn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let _=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function c(_,v){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(_,T);let S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function h(_){let v=d();_.__bindingPointIndex=v;let y=i.createBuffer(),T=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,A=y.length;S<A;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=C.length;b<M;b++){let P=C[b];if(p(P,S,b,T)===!0){let L=P.__offset,G=Array.isArray(P.value)?P.value:[P.value],B=0;for(let Y=0;Y<G.length;Y++){let D=G[Y],k=x(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,L+B,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,B),B+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,v,y,T){let S=_.value,A=v+"_"+y;if(T[A]===void 0)return typeof S=="number"||typeof S=="boolean"?T[A]=S:T[A]=S.clone(),!0;{let C=T[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return T[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(_){let v=_.uniforms,y=0,T=16;for(let A=0,C=v.length;A<C;A++){let b=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,P=b.length;M<P;M++){let L=b[M],G=Array.isArray(L.value)?L.value:[L.value];for(let B=0,Y=G.length;B<Y;B++){let D=G[B],k=x(D),U=y%T,q=U%k.boundary,N=U+q;y+=q,N!==0&&T-N<k.storage&&(y+=T-N),L.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=k.storage}}}let S=y%T;return S>0&&(y+=T-S),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var qr=class{constructor(e={}){let{canvas:t=Kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Ht;let S=0,A=0,C=null,b=-1,M=null,P=new _t,L=new _t,G=null,B=new Ge(0),Y=0,D=t.width,k=t.height,U=1,q=null,N=null,W=new _t(0,0,D,k),H=new _t(0,0,D,k),K=!1,ce=new Br,oe=!1,Z=!1,ee=new bt,ve=new z,De=new _t,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function ie(){return C===null?U:1}let R=n;function ye(E,O){return t.getContext(E,O)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ae,!1),R===null){let O="webgl2";if(R=ye(O,E),R===null)throw ye(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let se,he,me,tt,Te,We,Ut,Rt,I,w,X,te,re,j,ke,ge,Ue,Ne,fe,we,qe,Fe,Me,et;function F(){se=new S1(R),se.init(),Fe=new e_(R,se),he=new g1(R,se,e,Fe),me=new jx(R,se),he.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),tt=new E1(R),Te=new Bx,We=new Qx(R,se,me,Te,he,Fe,tt),Ut=new _1(y),Rt=new M1(y),I=new L0(R),Me=new p1(R,I),w=new w1(R,I,tt,Me),X=new C1(R,w,I,tt),fe=new A1(R,he,We),ge=new x1(Te),te=new Ox(y,Ut,Rt,se,he,Me,ge),re=new s_(y,Te),j=new Vx,ke=new Yx(se),Ne=new d1(y,Ut,Rt,me,X,p,l),Ue=new $x(y,X,he),et=new r_(R,tt,he,me),we=new m1(R,se,tt),qe=new T1(R,se,tt),tt.programs=te.programs,y.capabilities=he,y.extensions=se,y.properties=Te,y.renderLists=j,y.shadowMap=Ue,y.state=me,y.info=tt}F();let de=new Hh(y,R);this.xr=de,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(D,k,!1))},this.getSize=function(E){return E.set(D,k)},this.setSize=function(E,O,J=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,k=O,t.width=Math.floor(E*U),t.height=Math.floor(O*U),J===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(D*U,k*U).floor()},this.setDrawingBufferSize=function(E,O,J){D=E,k=O,U=J,t.width=Math.floor(E*J),t.height=Math.floor(O*J),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(W)},this.setViewport=function(E,O,J,$){E.isVector4?W.set(E.x,E.y,E.z,E.w):W.set(E,O,J,$),me.viewport(P.copy(W).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(H)},this.setScissor=function(E,O,J,$){E.isVector4?H.set(E.x,E.y,E.z,E.w):H.set(E,O,J,$),me.scissor(L.copy(H).multiplyScalar(U).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(E){me.setScissorTest(K=E)},this.setOpaqueSort=function(E){q=E},this.setTransparentSort=function(E){N=E},this.getClearColor=function(E){return E.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,J=!0){let $=0;if(E){let V=!1;if(C!==null){let le=C.texture.format;V=le===xl||le===gl||le===ml}if(V){let le=C.texture.type,Se=le===Kn||le===fs||le===zr||le===Vr||le===dl||le===pl,Pe=Ne.getClearColor(),Ae=Ne.getClearAlpha(),Xe=Pe.r,Ye=Pe.g,Be=Pe.b;Se?(g[0]=Xe,g[1]=Ye,g[2]=Be,g[3]=Ae,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Xe,x[1]=Ye,x[2]=Be,x[3]=Ae,R.clearBufferiv(R.COLOR,0,x))}else $|=R.COLOR_BUFFER_BIT}O&&($|=R.DEPTH_BUFFER_BIT),J&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Ne.dispose(),j.dispose(),ke.dispose(),Te.dispose(),Ut.dispose(),Rt.dispose(),X.dispose(),Me.dispose(),et.dispose(),te.dispose(),de.dispose(),de.removeEventListener("sessionstart",si),de.removeEventListener("sessionend",uu),As.stop()};function _e(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=tt.autoReset,O=Ue.enabled,J=Ue.autoUpdate,$=Ue.needsUpdate,V=Ue.type;F(),tt.autoReset=E,Ue.enabled=O,Ue.autoUpdate=J,Ue.needsUpdate=$,Ue.type=V}function ae(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ne(E){let O=E.target;O.removeEventListener("dispose",ne),Le(O)}function Le(E){$e(E),Te.remove(E)}function $e(E){let O=Te.get(E).programs;O!==void 0&&(O.forEach(function(J){te.releaseProgram(J)}),E.isShaderMaterial&&te.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,J,$,V,le){O===null&&(O=Ce);let Se=V.isMesh&&V.matrixWorld.determinant()<0,Pe=Np(E,O,J,$,V);me.setMaterial($,Se);let Ae=J.index,Xe=1;if($.wireframe===!0){if(Ae=w.getWireframeAttribute(J),Ae===void 0)return;Xe=2}let Ye=J.drawRange,Be=J.attributes.position,ot=Ye.start*Xe,xt=(Ye.start+Ye.count)*Xe;le!==null&&(ot=Math.max(ot,le.start*Xe),xt=Math.min(xt,(le.start+le.count)*Xe)),Ae!==null?(ot=Math.max(ot,0),xt=Math.min(xt,Ae.count)):Be!=null&&(ot=Math.max(ot,0),xt=Math.min(xt,Be.count));let Nt=xt-ot;if(Nt<0||Nt===1/0)return;Me.setup(V,$,Pe,J,Ae);let At,vt=we;if(Ae!==null&&(At=I.get(Ae),vt=qe,vt.setIndex(At)),V.isMesh)$.wireframe===!0?(me.setLineWidth($.wireframeLinewidth*ie()),vt.setMode(R.LINES)):vt.setMode(R.TRIANGLES);else if(V.isLine){let He=$.linewidth;He===void 0&&(He=1),me.setLineWidth(He*ie()),V.isLineSegments?vt.setMode(R.LINES):V.isLineLoop?vt.setMode(R.LINE_LOOP):vt.setMode(R.LINE_STRIP)}else V.isPoints?vt.setMode(R.POINTS):V.isSprite&&vt.setMode(R.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))vt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let He=V._multiDrawStarts,It=V._multiDrawCounts,ct=V._multiDrawCount,vn=Ae?I.get(Ae).bytesPerElement:1,dr=Te.get($).currentProgram.getUniforms();for(let bn=0;bn<ct;bn++)dr.setValue(R,"_gl_DrawID",bn),vt.render(He[bn]/vn,It[bn])}else if(V.isInstancedMesh)vt.renderInstances(ot,Nt,V.count);else if(J.isInstancedBufferGeometry){let He=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,It=Math.min(J.instanceCount,He);vt.renderInstances(ot,Nt,It)}else vt.render(ot,Nt)};function Tt(E,O,J){E.transparent===!0&&E.side===Bt&&E.forceSinglePass===!1?(E.side=fn,E.needsUpdate=!0,aa(E,O,J),E.side=Ti,E.needsUpdate=!0,aa(E,O,J),E.side=Bt):aa(E,O,J)}this.compile=function(E,O,J=null){J===null&&(J=E),u=ke.get(J),u.init(O),v.push(u),J.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),E!==J&&E.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();let $=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let le=V.material;if(le)if(Array.isArray(le))for(let Se=0;Se<le.length;Se++){let Pe=le[Se];Tt(Pe,J,V),$.add(Pe)}else Tt(le,J,V),$.add(le)}),u=v.pop(),$},this.compileAsync=function(E,O,J=null){let $=this.compile(E,O,J);return new Promise(V=>{function le(){if($.forEach(function(Se){Te.get(Se).currentProgram.isReady()&&$.delete(Se)}),$.size===0){V(E);return}setTimeout(le,10)}se.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let dt=null;function gi(E){dt&&dt(E)}function si(){As.stop()}function uu(){As.start()}let As=new wd;As.setAnimationLoop(gi),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(E){dt=E,de.setAnimationLoop(E),E===null?As.stop():As.start()},de.addEventListener("sessionstart",si),de.addEventListener("sessionend",uu),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(O),O=de.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,O,C),u=ke.get(E,v.length),u.init(O),v.push(u),ee.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ce.setFromProjectionMatrix(ee,Zn,O.reversedDepth),Z=this.localClippingEnabled,oe=ge.init(this.clippingPlanes,Z),m=j.get(E,_.length),m.init(),_.push(m),de.enabled===!0&&de.isPresenting===!0){let le=y.xr.getDepthSensingMesh();le!==null&&mc(le,O,-1/0,y.sortObjects)}mc(E,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(q,N),je=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,je&&Ne.addToRenderList(m,E),this.info.render.frame++,oe===!0&&ge.beginShadows();let J=u.state.shadowsArray;Ue.render(J,E,O),oe===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,V=m.transmissive;if(u.setupLights(),O.isArrayCamera){let le=O.cameras;if(V.length>0)for(let Se=0,Pe=le.length;Se<Pe;Se++){let Ae=le[Se];du($,V,E,Ae)}je&&Ne.render(E);for(let Se=0,Pe=le.length;Se<Pe;Se++){let Ae=le[Se];fu(m,E,Ae,Ae.viewport)}}else V.length>0&&du($,V,E,O),je&&Ne.render(E),fu(m,E,O);C!==null&&A===0&&(We.updateMultisampleRenderTarget(C),We.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,O),Me.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(u=v[v.length-1],oe===!0&&ge.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function mc(E,O,J,$){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ce.intersectsSprite(E)){$&&De.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ee);let Se=X.update(E),Pe=E.material;Pe.visible&&m.push(E,Se,Pe,J,De.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ce.intersectsObject(E))){let Se=X.update(E),Pe=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),De.copy(E.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),De.copy(Se.boundingSphere.center)),De.applyMatrix4(E.matrixWorld).applyMatrix4(ee)),Array.isArray(Pe)){let Ae=Se.groups;for(let Xe=0,Ye=Ae.length;Xe<Ye;Xe++){let Be=Ae[Xe],ot=Pe[Be.materialIndex];ot&&ot.visible&&m.push(E,Se,ot,J,De.z,Be)}}else Pe.visible&&m.push(E,Se,Pe,J,De.z,null)}}let le=E.children;for(let Se=0,Pe=le.length;Se<Pe;Se++)mc(le[Se],O,J,$)}function fu(E,O,J,$){let V=E.opaque,le=E.transmissive,Se=E.transparent;u.setupLightsView(J),oe===!0&&ge.setGlobalState(y.clippingPlanes,J),$&&me.viewport(P.copy($)),V.length>0&&oa(V,O,J),le.length>0&&oa(le,O,J),Se.length>0&&oa(Se,O,J),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function du(E,O,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[$.id]===void 0&&(u.state.transmissionRenderTarget[$.id]=new Fn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ds:Kn,minFilter:kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let le=u.state.transmissionRenderTarget[$.id],Se=$.viewport||P;le.setSize(Se.z*y.transmissionResolutionScale,Se.w*y.transmissionResolutionScale);let Pe=y.getRenderTarget(),Ae=y.getActiveCubeFace(),Xe=y.getActiveMipmapLevel();y.setRenderTarget(le),y.getClearColor(B),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),je&&Ne.render(J);let Ye=y.toneMapping;y.toneMapping=Fi;let Be=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),u.setupLightsView($),oe===!0&&ge.setGlobalState(y.clippingPlanes,$),oa(E,J,$),We.updateMultisampleRenderTarget(le),We.updateRenderTargetMipmap(le),se.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let xt=0,Nt=O.length;xt<Nt;xt++){let At=O[xt],vt=At.object,He=At.geometry,It=At.material,ct=At.group;if(It.side===Bt&&vt.layers.test($.layers)){let vn=It.side;It.side=fn,It.needsUpdate=!0,pu(vt,J,$,He,It,ct),It.side=vn,It.needsUpdate=!0,ot=!0}}ot===!0&&(We.updateMultisampleRenderTarget(le),We.updateRenderTargetMipmap(le))}y.setRenderTarget(Pe,Ae,Xe),y.setClearColor(B,Y),Be!==void 0&&($.viewport=Be),y.toneMapping=Ye}function oa(E,O,J){let $=O.isScene===!0?O.overrideMaterial:null;for(let V=0,le=E.length;V<le;V++){let Se=E[V],Pe=Se.object,Ae=Se.geometry,Xe=Se.group,Ye=Se.material;Ye.allowOverride===!0&&$!==null&&(Ye=$),Pe.layers.test(J.layers)&&pu(Pe,O,J,Ae,Ye,Xe)}}function pu(E,O,J,$,V,le){E.onBeforeRender(y,O,J,$,V,le),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(y,O,J,$,E,le),V.transparent===!0&&V.side===Bt&&V.forceSinglePass===!1?(V.side=fn,V.needsUpdate=!0,y.renderBufferDirect(J,O,$,V,E,le),V.side=Ti,V.needsUpdate=!0,y.renderBufferDirect(J,O,$,V,E,le),V.side=Bt):y.renderBufferDirect(J,O,$,V,E,le),E.onAfterRender(y,O,J,$,V,le)}function aa(E,O,J){O.isScene!==!0&&(O=Ce);let $=Te.get(E),V=u.state.lights,le=u.state.shadowsArray,Se=V.state.version,Pe=te.getParameters(E,V.state,le,O,J),Ae=te.getProgramCacheKey(Pe),Xe=$.programs;$.environment=E.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(E.isMeshStandardMaterial?Rt:Ut).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",ne),Xe=new Map,$.programs=Xe);let Ye=Xe.get(Ae);if(Ye!==void 0){if($.currentProgram===Ye&&$.lightsStateVersion===Se)return gu(E,Pe),Ye}else Pe.uniforms=te.getUniforms(E),E.onBeforeCompile(Pe,y),Ye=te.acquireProgram(Pe,Ae),Xe.set(Ae,Ye),$.uniforms=Pe.uniforms;let Be=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Be.clippingPlanes=ge.uniform),gu(E,Pe),$.needsLights=kp(E),$.lightsStateVersion=Se,$.needsLights&&(Be.ambientLightColor.value=V.state.ambient,Be.lightProbe.value=V.state.probe,Be.directionalLights.value=V.state.directional,Be.directionalLightShadows.value=V.state.directionalShadow,Be.spotLights.value=V.state.spot,Be.spotLightShadows.value=V.state.spotShadow,Be.rectAreaLights.value=V.state.rectArea,Be.ltc_1.value=V.state.rectAreaLTC1,Be.ltc_2.value=V.state.rectAreaLTC2,Be.pointLights.value=V.state.point,Be.pointLightShadows.value=V.state.pointShadow,Be.hemisphereLights.value=V.state.hemi,Be.directionalShadowMap.value=V.state.directionalShadowMap,Be.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Be.spotShadowMap.value=V.state.spotShadowMap,Be.spotLightMatrix.value=V.state.spotLightMatrix,Be.spotLightMap.value=V.state.spotLightMap,Be.pointShadowMap.value=V.state.pointShadowMap,Be.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=Ye,$.uniformsList=null,Ye}function mu(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Xr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function gu(E,O){let J=Te.get(E);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Np(E,O,J,$,V){O.isScene!==!0&&(O=Ce),We.resetTextureUnits();let le=O.fog,Se=$.isMeshStandardMaterial?O.environment:null,Pe=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Vs,Ae=($.isMeshStandardMaterial?Rt:Ut).get($.envMap||Se),Xe=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ye=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Be=!!J.morphAttributes.position,ot=!!J.morphAttributes.normal,xt=!!J.morphAttributes.color,Nt=Fi;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Nt=y.toneMapping);let At=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,vt=At!==void 0?At.length:0,He=Te.get($),It=u.state.lights;if(oe===!0&&(Z===!0||E!==M)){let ln=E===M&&$.id===b;ge.setState($,E,ln)}let ct=!1;$.version===He.__version?(He.needsLights&&He.lightsStateVersion!==It.state.version||He.outputColorSpace!==Pe||V.isBatchedMesh&&He.batching===!1||!V.isBatchedMesh&&He.batching===!0||V.isBatchedMesh&&He.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&He.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&He.instancing===!1||!V.isInstancedMesh&&He.instancing===!0||V.isSkinnedMesh&&He.skinning===!1||!V.isSkinnedMesh&&He.skinning===!0||V.isInstancedMesh&&He.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&He.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&He.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&He.instancingMorph===!1&&V.morphTexture!==null||He.envMap!==Ae||$.fog===!0&&He.fog!==le||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ge.numPlanes||He.numIntersection!==ge.numIntersection)||He.vertexAlphas!==Xe||He.vertexTangents!==Ye||He.morphTargets!==Be||He.morphNormals!==ot||He.morphColors!==xt||He.toneMapping!==Nt||He.morphTargetsCount!==vt)&&(ct=!0):(ct=!0,He.__version=$.version);let vn=He.currentProgram;ct===!0&&(vn=aa($,O,V));let dr=!1,bn=!1,io=!1,Pt=vn.getUniforms(),Ln=He.uniforms;if(me.useProgram(vn.program)&&(dr=!0,bn=!0,io=!0),$.id!==b&&(b=$.id,bn=!0),dr||M!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pt.setValue(R,"projectionMatrix",E.projectionMatrix),Pt.setValue(R,"viewMatrix",E.matrixWorldInverse);let pn=Pt.map.cameraPosition;pn!==void 0&&pn.setValue(R,ve.setFromMatrixPosition(E.matrixWorld)),he.logarithmicDepthBuffer&&Pt.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Pt.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,bn=!0,io=!0)}if(V.isSkinnedMesh){Pt.setOptional(R,V,"bindMatrix"),Pt.setOptional(R,V,"bindMatrixInverse");let ln=V.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Pt.setValue(R,"boneTexture",ln.boneTexture,We))}V.isBatchedMesh&&(Pt.setOptional(R,V,"batchingTexture"),Pt.setValue(R,"batchingTexture",V._matricesTexture,We),Pt.setOptional(R,V,"batchingIdTexture"),Pt.setValue(R,"batchingIdTexture",V._indirectTexture,We),Pt.setOptional(R,V,"batchingColorTexture"),V._colorsTexture!==null&&Pt.setValue(R,"batchingColorTexture",V._colorsTexture,We));let Dn=J.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&fe.update(V,J,vn),(bn||He.receiveShadow!==V.receiveShadow)&&(He.receiveShadow=V.receiveShadow,Pt.setValue(R,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Ln.envMap.value=Ae,Ln.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(Ln.envMapIntensity.value=O.environmentIntensity),bn&&(Pt.setValue(R,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&Fp(Ln,io),le&&$.fog===!0&&re.refreshFogUniforms(Ln,le),re.refreshMaterialUniforms(Ln,$,U,k,u.state.transmissionRenderTarget[E.id]),Xr.upload(R,mu(He),Ln,We)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Xr.upload(R,mu(He),Ln,We),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Pt.setValue(R,"center",V.center),Pt.setValue(R,"modelViewMatrix",V.modelViewMatrix),Pt.setValue(R,"normalMatrix",V.normalMatrix),Pt.setValue(R,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let ln=$.uniformsGroups;for(let pn=0,gc=ln.length;pn<gc;pn++){let Cs=ln[pn];et.update(Cs,vn),et.bind(Cs,vn)}}return vn}function Fp(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function kp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,O,J){let $=Te.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Te.get(E.texture).__webglTexture=O,Te.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let J=Te.get(E);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0};let Op=R.createFramebuffer();this.setRenderTarget=function(E,O=0,J=0){C=E,S=O,A=J;let $=!0,V=null,le=!1,Se=!1;if(E){let Ae=Te.get(E);if(Ae.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(R.FRAMEBUFFER,null),$=!1;else if(Ae.__webglFramebuffer===void 0)We.setupRenderTarget(E);else if(Ae.__hasExternalTextures)We.rebindTextures(E,Te.get(E.texture).__webglTexture,Te.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Be=E.depthTexture;if(Ae.__boundDepthTexture!==Be){if(Be!==null&&Te.has(Be)&&(E.width!==Be.image.width||E.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(E)}}let Xe=E.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Se=!0);let Ye=Te.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[O])?V=Ye[O][J]:V=Ye[O],le=!0):E.samples>0&&We.useMultisampledRTT(E)===!1?V=Te.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?V=Ye[J]:V=Ye,P.copy(E.viewport),L.copy(E.scissor),G=E.scissorTest}else P.copy(W).multiplyScalar(U).floor(),L.copy(H).multiplyScalar(U).floor(),G=K;if(J!==0&&(V=Op),me.bindFramebuffer(R.FRAMEBUFFER,V)&&$&&me.drawBuffers(E,V),me.viewport(P),me.scissor(L),me.setScissorTest(G),le){let Ae=Te.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ae.__webglTexture,J)}else if(Se){let Ae=O;for(let Xe=0;Xe<E.textures.length;Xe++){let Ye=Te.get(E.textures[Xe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Xe,Ye.__webglTexture,J,Ae)}}else if(E!==null&&J!==0){let Ae=Te.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ae.__webglTexture,J)}b=-1},this.readRenderTargetPixels=function(E,O,J,$,V,le,Se,Pe=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae){me.bindFramebuffer(R.FRAMEBUFFER,Ae);try{let Xe=E.textures[Pe],Ye=Xe.format,Be=Xe.type;if(!he.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-$&&J>=0&&J<=E.height-V&&(E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Pe),R.readPixels(O,J,$,V,Fe.convert(Ye),Fe.convert(Be),le))}finally{let Xe=C!==null?Te.get(C).__webglFramebuffer:null;me.bindFramebuffer(R.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(E,O,J,$,V,le,Se,Pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae)if(O>=0&&O<=E.width-$&&J>=0&&J<=E.height-V){me.bindFramebuffer(R.FRAMEBUFFER,Ae);let Xe=E.textures[Pe],Ye=Xe.format,Be=Xe.type;if(!he.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ot),R.bufferData(R.PIXEL_PACK_BUFFER,le.byteLength,R.STREAM_READ),E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Pe),R.readPixels(O,J,$,V,Fe.convert(Ye),Fe.convert(Be),0);let xt=C!==null?Te.get(C).__webglFramebuffer:null;me.bindFramebuffer(R.FRAMEBUFFER,xt);let Nt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await jf(R,Nt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ot),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,le),R.deleteBuffer(ot),R.deleteSync(Nt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,J=0){let $=Math.pow(2,-J),V=Math.floor(E.image.width*$),le=Math.floor(E.image.height*$),Se=O!==null?O.x:0,Pe=O!==null?O.y:0;We.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,J,0,0,Se,Pe,V,le),me.unbindTexture()};let Bp=R.createFramebuffer(),zp=R.createFramebuffer();this.copyTextureToTexture=function(E,O,J=null,$=null,V=0,le=null){le===null&&(V!==0?(Ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=V,V=0):le=0);let Se,Pe,Ae,Xe,Ye,Be,ot,xt,Nt,At=E.isCompressedTexture?E.mipmaps[le]:E.image;if(J!==null)Se=J.max.x-J.min.x,Pe=J.max.y-J.min.y,Ae=J.isBox3?J.max.z-J.min.z:1,Xe=J.min.x,Ye=J.min.y,Be=J.isBox3?J.min.z:0;else{let Dn=Math.pow(2,-V);Se=Math.floor(At.width*Dn),Pe=Math.floor(At.height*Dn),E.isDataArrayTexture?Ae=At.depth:E.isData3DTexture?Ae=Math.floor(At.depth*Dn):Ae=1,Xe=0,Ye=0,Be=0}$!==null?(ot=$.x,xt=$.y,Nt=$.z):(ot=0,xt=0,Nt=0);let vt=Fe.convert(O.format),He=Fe.convert(O.type),It;O.isData3DTexture?(We.setTexture3D(O,0),It=R.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(We.setTexture2DArray(O,0),It=R.TEXTURE_2D_ARRAY):(We.setTexture2D(O,0),It=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);let ct=R.getParameter(R.UNPACK_ROW_LENGTH),vn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),dr=R.getParameter(R.UNPACK_SKIP_PIXELS),bn=R.getParameter(R.UNPACK_SKIP_ROWS),io=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,At.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,At.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Xe),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ye),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Be);let Pt=E.isDataArrayTexture||E.isData3DTexture,Ln=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Dn=Te.get(E),ln=Te.get(O),pn=Te.get(Dn.__renderTarget),gc=Te.get(ln.__renderTarget);me.bindFramebuffer(R.READ_FRAMEBUFFER,pn.__webglFramebuffer),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,gc.__webglFramebuffer);for(let Cs=0;Cs<Ae;Cs++)Pt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Te.get(E).__webglTexture,V,Be+Cs),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Te.get(O).__webglTexture,le,Nt+Cs)),R.blitFramebuffer(Xe,Ye,Se,Pe,ot,xt,Se,Pe,R.DEPTH_BUFFER_BIT,R.NEAREST);me.bindFramebuffer(R.READ_FRAMEBUFFER,null),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Te.has(E)){let Dn=Te.get(E),ln=Te.get(O);me.bindFramebuffer(R.READ_FRAMEBUFFER,Bp),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,zp);for(let pn=0;pn<Ae;pn++)Pt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Dn.__webglTexture,V,Be+pn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Dn.__webglTexture,V),Ln?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ln.__webglTexture,le,Nt+pn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ln.__webglTexture,le),V!==0?R.blitFramebuffer(Xe,Ye,Se,Pe,ot,xt,Se,Pe,R.COLOR_BUFFER_BIT,R.NEAREST):Ln?R.copyTexSubImage3D(It,le,ot,xt,Nt+pn,Xe,Ye,Se,Pe):R.copyTexSubImage2D(It,le,ot,xt,Xe,Ye,Se,Pe);me.bindFramebuffer(R.READ_FRAMEBUFFER,null),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Ln?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(It,le,ot,xt,Nt,Se,Pe,Ae,vt,He,At.data):O.isCompressedArrayTexture?R.compressedTexSubImage3D(It,le,ot,xt,Nt,Se,Pe,Ae,vt,At.data):R.texSubImage3D(It,le,ot,xt,Nt,Se,Pe,Ae,vt,He,At):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,le,ot,xt,Se,Pe,vt,He,At.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,le,ot,xt,At.width,At.height,vt,At.data):R.texSubImage2D(R.TEXTURE_2D,le,ot,xt,Se,Pe,vt,He,At);R.pixelStorei(R.UNPACK_ROW_LENGTH,ct),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,vn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,dr),R.pixelStorei(R.UNPACK_SKIP_ROWS,bn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,io),le===0&&O.generateMipmaps&&R.generateMipmap(It),me.unbindTexture()},this.initRenderTarget=function(E){Te.get(E).__webglFramebuffer===void 0&&We.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?We.setTextureCube(E,0):E.isData3DTexture?We.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?We.setTexture2DArray(E,0):We.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,me.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Oe=Math.PI,ut=Oe*2,Q=Math.sin,xe=Math.cos,Ze=(...i)=>new z(...i),st=(i,e,t)=>Math.max(e,Math.min(i,t));function Pn(i=92){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function ue(i,e=0,t=0,n=0,s=0){let r=new Si;return r.position.set(e,t,n),r.rotation.y=s,i?.add(r),r}var Rd=new Li({vertexColors:!0,roughness:.91,side:Bt}),o_=new ls().toNonIndexed(),a_=new cs(1,0),l_=new cs(1,1);function hi(i,e,t,n=0,s=0,r=0){let o=new Mt(e,t);return i.add(o),o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,o}function Xh(i,e,t,n,s,r,o=1,a=1,l=1){let c=hi(i,t,Rd,n,s,r);return c.scale.set(o,a,l),c.userData.pigment=new Ge(e),c}var Ee=(i,e,t,n,s,r,o,a)=>Xh(i,e,o_,t,n,s,r,o,a),pe=(i,e,t,n,s,r,o=r,a=r,l=!1)=>Xh(i,e,l?l_:a_,t,n,s,r,o,a);function jt(i,e,t){let n=new Gt;return n.setAttribute("position",new rt(t.flat(),3)),n.computeVertexNormals(),Xh(i,e,n,0,0,0)}function Zr(i,e,t,n=10,s=Oe/n){let r=[],o=t.map(([a,l,c=l,h=0,d=0,f=0])=>Array.from({length:n},(p,g)=>{let x=g*ut/n+s+f;return[h+l*Q(x),a,d+c*xe(x)]}));for(let a=1;a<o.length;a++){let l=o[a-1],c=o[a];for(let h=0;h<n;h++){let d=(h+1)%n;r.push(l[h],l[d],c[h],c[h],l[d],c[d]),a===1&&h&&d&&r.push(l[0],l[d],l[h]),a===o.length-1&&h&&d&&r.push(c[0],c[h],c[d])}}return jt(i,e,r)}function Ve(i,e,t,n,s,r,o,a=r,l=12){let c=Zr(i,e,[[-o/2,r],[o/2,a]],l);return c.position.set(t,n,s),c}function ft(i,e,t,n,s,r=s,o=7){let a=Ze(...t),l=Ze(...n),c=a.clone().lerp(l,.5),h=Ve(i,e,c.x,c.y,c.z,s,a.distanceTo(l),r,o);return h.quaternion.setFromUnitVectors(Ze(0,1,0),l.sub(a).normalize()),h}function ui(i,e,t,n,s=n,r=7){for(let o=1;o<t.length;o++)ft(i,e,t[o-1],t[o],n+(s-n)*(o-1)/(t.length-1),n+(s-n)*o/(t.length-1),r)}function Qe(i){let e=[],t=[],n=[],s=Ze(),r=new bt,o=new Je;i.updateWorldMatrix(!0,!0);let a=i.matrixWorld.clone().invert();i.traverse(c=>{if(!c.isMesh)return;r.multiplyMatrices(a,c.matrixWorld),o.getNormalMatrix(r);let{position:h,normal:d,color:f}=c.geometry.attributes,p=c.userData.pigment;for(let g=0;g<h.count;g++)s.fromBufferAttribute(h,g).applyMatrix4(r),e.push(s.x,s.y,s.z),s.fromBufferAttribute(d,g).applyNormalMatrix(o),n.push(s.x,s.y,s.z),f?t.push(f.getX(g),f.getY(g),f.getZ(g)):t.push(p.r,p.g,p.b)});let l=new Gt;for(let[c,h]of Object.entries({position:e,normal:n,color:t}))l.setAttribute(c,new rt(h,3));return i.clear(),e.length&&hi(i,l,Rd),i}var Wh;function Jr(i,e,t,n,s,r=s){if(!Wh){let a=document.createElement("canvas");a.width=a.height=64;let l=a.getContext("2d"),c=l.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(40,18,24,.56)"),c.addColorStop(.55,"rgba(51,26,21,.22)"),c.addColorStop(1,"rgba(61,42,40,0)"),l.fillStyle=c,l.fillRect(0,0,64,64),Wh=new Ft({map:new Pi(a),transparent:!0,depthWrite:!1})}let o=hi(i,new Rn(s,r),Wh,e,t,n);return o.castShadow=o.receiveShadow=!1,o.rotation.x=-Oe/2,o}function jl(i){i.traverse(e=>e.geometry?.dispose()),i.removeFromParent()}var Yo=class i extends Mt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Kt;let n=this,s=t.color!==void 0?new Ge(t.color):new Ge(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new gn,d=new z,f=new z,p=new z,g=new bt,x=new z(0,0,-1),m=new _t,u=new z,_=new z,v=new _t,y=new bt,T=this.camera,S=new Fn(r,o,{samples:c,type:ds}),A=new Cn({name:l.name!==void 0?l.name:"unspecified",uniforms:ql.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=S.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=y,this.material=A,this.onBeforeRender=function(C,b,M){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),u.subVectors(f,p),u.dot(d)>0===!0&&this.forceUpdate===!1)return;u.reflect(d).negate(),u.add(f),g.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(p),_.subVectors(f,x),_.reflect(d).negate(),_.add(f),T.position.copy(u),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(d),T.lookAt(_),T.far=M.far,T.updateMatrixWorld(),T.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(T.projectionMatrix),y.multiply(T.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(d,f),h.applyMatrix4(T.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let L=T.projectionMatrix;v.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],v.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],v.z=-1,v.w=(1+L.elements[10])/L.elements[14],m.multiplyScalar(2/m.dot(v)),L.elements[2]=m.x,L.elements[6]=m.y,L.elements[10]=m.z+1-a,L.elements[14]=m.w,n.visible=!1;let G=C.getRenderTarget(),B=C.xr.enabled,Y=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(S),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(b,T),C.xr.enabled=B,C.shadowMap.autoUpdate=Y,C.setRenderTarget(G);let D=M.viewport;D!==void 0&&C.state.viewport(D),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};Yo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Qs=-.68;function tc(i,e,t){return Qs+.056*Q(1.45*i+.66*e-t*1.6)+.034*Q(2.5*e-.75*i-t*1.95)+.016*xe(4.1*i+2.9*e+t*2.3)}var c_={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},clock:{value:0},wake:{value:new _t}},vertexShader:`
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
 }`};function h_(){let i=new Rn(2,2,168,168),e=i.attributes.position,t=n=>24*n+52*n**7;for(let n=0;n<e.count;n++)e.setXY(n,t(e.getX(n)),t(e.getY(n)));return i}function Pd(i){let e=new Yo(h_(),{textureWidth:640,textureHeight:384,shader:c_,clipBias:.001,multisample:0});return e.rotation.x=-Oe/2,e.position.set(-16,Qs,0),e.raycast=()=>{},i.add(e),(t,n,s)=>{let{clock:r,wake:o}=e.material.uniforms;r.value=t;let a=n.rotation.y;o.value.set(n.position.x,n.position.z,Q(a)*s,xe(a)*s)}}var ps="#744128",Jo="#c88243",Zo="#874420",Ql="#e8ae5b",Id="#22435a",$o="#aa3524",ec="#ffedbd";function $r(i,e,t,n,s=1,r=!1){let o=ue(i,e,Qs,t,n),a=ue(o);o.scale.setScalar(s);let l=[[-2.19,.018,.81],[-1.86,.374,.55],[-1.36,.628,.446],[-.65,.739,.407],[.27,.749,.401],[1.09,.69,.424],[1.68,.47,.487],[2.19,.095,.691],[2.35,.025,.93]];for(let c=1;c<l.length;c++){let[h,d,f]=l[c-1],[p,g,x]=l[c];for(let m of[-1,1]){let u=[0,-.393,h*.84],_=[0,-.393,p*.84];for(let[T,S,A]of[[.68,.41,ps],[.87,.63,Zo],[.94,.73,Jo],[.97,.8,Id],[1,.93,$o],[1,1,Ql]]){let C=[d*T*m,-.393+(f+.393)*S,h*(.84+.16*S)],b=[g*T*m,-.393+(x+.393)*S,p*(.84+.16*S)];jt(a,A,[u,_,C,C,_,b]),u=C,_=b}ft(a,Jo,u,_,.048);let v=[d*.94*m,.22,h*.954],y=[g*.94*m,.22,p*.954];jt(a,ps,[u,_,y,y,v,u]),jt(a,"#be804c",[v,y,[0,.22,p*.954],[0,.22,h*.954],v,[0,.22,p*.954]]),ft(a,ps,[0,.223,h*.954],v,.009)}}for(let c of[-1,1])Ee(a,Jo,0,.344,c*1.19,1.24,.086,.32),pe(a,ec,c*.325,.285,1.855,.056,.089,.133,!0),pe(a,Id,c*.357,.287,1.864,.047,.068,.071);if(ui(a,Zo,[[0,.57,-2.085],[0,1.176,-2.235],[0,1.304,-2.08],[0,1.235,-1.93]],.113,.041),r){Ve(a,Zo,0,2,0,.083,3.8,.047),Ve(a,Ql,0,3.85,0,.104,.114),ft(a,Zo,[-1.75,3.42,0],[1.75,3.42,0],.045);for(let c=0;c<9;c++)for(let h=0;h<8;h++){let d=(f,p)=>[(f/9-.5)*(2.9-p*.062),3.4-p*.269,.408*Q(p*Oe/8)+.05*p];jt(a,[$o,ec,ec][c%3],[d(c,h),d(c+1,h),d(c,h+1),d(c,h+1),d(c+1,h),d(c+1,h+1)])}for(let c of[-1,1])ft(a,ps,[0,3.74,0],[0,.651,c*2.11],.014),ft(a,ps,[1.45*c,3.42,0],[.64*c,.41,-.98],.014),ft(a,ps,[1.203*c,1.248,.4],[.56*c,.41,1.24],.014);jt(a,$o,[[0,3.71,0],[0,3.48,0],[0,3.61,-.89]])}else for(let c of[-1,1])ft(a,ps,[.48*c,.39,-1.55],[.49*c,.394,.87],.024),Ee(a,Ql,.49*c,.395,1.09,.122,.045,.58);return Qe(a),o}function Ld(i,e){let{x:t,z:n}=i.position,s=i.rotation.y,r=(o,a)=>tc(t+o*xe(s)+a*Q(s),n-o*Q(s)+a*xe(s),e);i.position.y=(r(0,0)*2+r(0,-1)+r(0,1))/4,i.rotation.order="YXZ",i.rotation.z=(r(.5,0)-r(-.5,0))*.59,i.rotation.x=(r(0,-1)-r(0,1))*.43}function Dd(i){let e=ue(i,0,.22,1.06),t=ue(e);Ve(t,ps,0,1.42,0,.052,2.84,.031),Ve(t,Ql,0,2.84,0,.065,.094);for(let r=0;r<3;r++)Ve(t,Jo,0,.2+r*.054,0,.066,.035);Qe(t);let n=ue(e,0,0,.029);ft(n,Zo,[-1.13,1.49,0],[.872,3.266,0],.032);for(let r=0;r<10;r++){let o=(a,l)=>{let c=a/10;return[-1.023+c*1.831,1.591+1.596*c*l,.232*Q(l*Oe)*Q(Oe*c*.76)]};for(let a=0;a<6;a++){let l=a/6,c=(a+1)/6;jt(n,r%3?ec:$o,[o(r,l),o(r+1,l),o(r+1,c),o(r+1,c),o(r,c),o(r,l)])}}ft(n,Jo,[-1.03,1.588,0],[.818,1.588,0],.023),jt(n,$o,[[.827,3.241,0],[.782,3.04,0],[1.362,3.122,.16]]),Qe(n);let s=0;return(r,o,a)=>{s=st(s+(a?o:-o)*1.8,0,1),e.visible=s>0,e.scale.y=Math.max(.001,s*s*(3-2*s)),n.rotation.y=.423+.081*Q(r*2)}}function Ud(i,e,t,n){let s=new ko,r=new gn(Ze(0,1,0),0),o=[...i.targets.values()].map(c=>c.root);o.push(e);function a(c,h){s.setFromCamera({x:c/innerWidth*2-1,y:1-h/innerHeight*2},t);let d=s.intersectObjects(o,!0);for(let f of d){let p=f.object;if(!p.visible||p.material.transparent&&!p.userData.targetId)continue;for(;p&&p!==e&&!p.userData.targetId;)p=p.parent;if(!p)continue;if(p===e)return{id:"self"};let g=i.targets.get(p.userData.targetId);if(g.root.visible&&!n.hidden(g,c,h))return g}}function l(c,h,d){s.setFromCamera({x:c/innerWidth*2-1,y:1-h/innerHeight*2},t),r.constant=d?-Qs:0;let f=s.ray.intersectPlane(r,Ze());return f?[f.x,f.z]:null}return(c,h,d,f)=>{let p=l(c,h,f);if(!p)return[];if(f)return[{verb:"sail",label:"Sail here",point:p},{verb:"board",label:"Return to dock"}];let g=a(c,h);if(!g||g.kind==="mosaic"){let v=d?23:10;for(let y of i.talk){let T=Ze(y.point[0],y.height*.53,y.point[1]).project(t),S=(T.x+1)*innerWidth/2,A=(1-T.y)*innerHeight/2,C=Math.hypot(S-c,A-h);C<v&&T.z<1&&a(S,A)===y&&(v=C,g=y)}}let x={verb:"walk",label:"Walk here",point:p};if(!g)return p[0]<-5.6&&!ho(...p)?[{verb:"board",label:"Board",name:"Nikos\u2019s skiff"}]:[x];if(g.id==="self")return[{verb:"edit",label:"Edit character"},x];let m=(v,y)=>({verb:v,label:y,id:g.id,name:g.name}),u=g.verbs.map(v=>m(v,{talk:"Talk to",pet:"Pet",trade:"Trade at"}[v]??g.verb));g.kind&&g.kind!=="mosaic"&&(x.point=g.point.slice()),g.height&&(x.point=g.point.slice());let _=m("examine","Examine");return!u.length&&g.kind!=="mosaic"?u.push(_,x):u.push(x,_),u}}function u_(i,e,t,n,s){let r=Math.cos(t),o=Math.sin(t);return[n[0]+(i*r+e*o)/s,n[1]+(e*r-i*o)/s]}function qh(i){return{line:(n,s,r)=>{i.beginPath();for(let o of n)i.lineTo(...o);i.strokeStyle=s,i.lineWidth=r,i.stroke()},circle:(n,s,r,o,a,l=1)=>{i.beginPath(),i.arc(n,s,r,0,2*Math.PI),i.fillStyle=o,i.fill(),a&&(i.lineWidth=l,i.strokeStyle=a,i.stroke())}}}function Nd(i,e){let t=i.getContext("2d"),n=i.width/2,{circle:s,line:r}=qh(t),o,a,l,c=f_(e),h=document.createElement("canvas");h.width=h.height=i.width;let d=h.getContext("2d");d.translate(n,n),qh(d).circle(0,0,n,"#15292b");for(let g=0;g<72;g++)d.rotate(Math.PI/36),d.fillStyle=g%3?"#aa8653":"#ffe0a0",d.fillRect(-1.5,190,3,g%3?6:11);function f(g,x,m,u,_,v){if(o=[g.x,g.z],a=x,l=_?7:16,t.save(),t.translate(n,n),t.rotate(x),t.drawImage(h,-n,-n),t.save(),s(0,0,182,"#569e9a","#eac17d",4),t.clip(),t.scale(l,l),t.translate(-g.x,-g.z),t.drawImage(c,-16,-16,32,32),t.save(),t.translate(e.boat.position.x,e.boat.position.z),t.rotate(-e.boat.rotation.y),t.beginPath(),t.ellipse(0,0,.72,1.94,0,0,Math.PI*2),t.fillStyle="#8a5031",t.fill(),t.strokeStyle="#ffe7a2",t.lineWidth=.16,t.stroke(),t.restore(),!_)for(let[y,T]of Object.entries(Ot)){t.save(),t.translate(...T.point),t.rotate(-x-.42);let S=y===ji(v)?"#ffe180":"#f2ffef";t.fillStyle=S,t.strokeStyle="#16474a",t.lineWidth=.14,t.beginPath(),t.moveTo(-.56,-.32),t.lineTo(-.56,.32),t.lineTo(-.25,.1),t.quadraticCurveTo(.15,.48,.61,0),t.quadraticCurveTo(.15,-.48,-.25,-.1),t.closePath(),t.stroke(),t.fill(),t.restore()}for(let y of e.talk)s(...y.point,4.6/l,"#ffdc52","#492d1f",2.8/l);u.length&&(t.setLineDash([5/l,6/l]),r([o,...u],"#a03223",3.6/l),t.setLineDash([]),s(...u.at(-1),7/l,"#ba3924","#fff6cd",3/l)),t.restore(),t.save(),t.translate(0,-169),t.rotate(-x),s(0,0,21,"#8e3927","#efd294",2.5),t.fillStyle="#fff3c0",t.font="26px Cinzel",t.textAlign="center",t.fillText("N",0,9),t.restore(),t.rotate(-m),t.beginPath(),t.moveTo(0,18),t.lineTo(-12,-11),t.lineTo(0,-6),t.lineTo(12,-11),t.closePath(),t.lineWidth=4,t.strokeStyle="#162629",t.stroke(),t.fillStyle="#fffbe0",t.fill(),t.restore()}function p(g){let x=i.getBoundingClientRect(),m=(g.clientX-x.left)/x.width*i.width-n,u=(g.clientY-x.top)/x.height*i.height-n;return Math.hypot(m,u)>182?null:u_(m,u,a,o,l)}return{draw:f,pick:p}}function f_(i){let e=document.createElement("canvas");e.width=e.height=768;let t=e.getContext("2d"),{circle:n,line:s}=qh(t);t.scale(24,24),t.translate(16,16),t.lineJoin="round";for(let r=-2;r<3;r++){t.strokeStyle=r%2?"#ffe6bc66":"#1f697866",t.lineWidth=.088;let o=r*.31-.98;t.strokeRect(-5.54+o,-11+o,17-2*o,24-2*o)}t.fillStyle="#edd1a1",t.fillRect(-5.54,-11,17,24),t.strokeStyle="#734f3a",t.lineWidth=.15,t.strokeRect(-5.54,-11,17,24);for(let r=0;r<13;r++)t.fillStyle=r%2?"#bc8755":"#ce9962",t.fillRect(-10+r*.35,-4.72,.35,2.24);t.strokeRect(-10,-4.72,4.55,2.24),t.strokeStyle="#faeac1",t.lineWidth=.9,s([[-5.5,-3.6],[1,-3.6],[2,1.5],[1,12]],"#fff1cb",1.05),s([[-4,4],[2,1.5],[8,1.5]],"#fff1cb",1);for(let r of i.targets.values()){let[o,a]=r.point;if(t.save(),t.translate(o,a),r.kind==="house"||r.kind==="fruit"||r.kind==="fish"){let l=r.w-.17,c=r.d-.17;if(t.fillStyle="#ad5436",t.fillRect(-l,-c,l*2,c*2),t.strokeStyle="#753f2e",t.lineWidth=.13,t.strokeRect(-l,-c,l*2,c*2),t.fillStyle="#da8450",t.fillRect(-l+.08,-c+.08,l*2-.16,c-.08),r.kind==="house")s([[-l,-c],[0,0],[l,-c]],"#e8a062",.09);else for(let h=-l+.19;h<l;h+=.5)t.fillStyle="#ffe7b5",t.fillRect(h,-c,.22,c*2)}r.kind==="tree"&&n(0,0,.93,"#889451","#626637",.13),r.kind==="fountain"&&(n(0,0,1.49,"#52a5a4","#976941",.16),n(0,0,1.22,"#61b6b5","#f6e0ae",.16),n(0,0,.45,"#ffeab0")),r.kind==="mosaic"&&n(0,0,1.44,"#ecd09d","#b8794e",.15),r.kind==="crate"&&(t.fillStyle="#ab784f",t.fillRect(-.42,-.42,.84,.84)),t.restore()}return e}function d_(i,e){let t=[],n=.08;for(let s of i.toLowerCase().match(/[a-z’]+|[.,!?…—]/g)??[]){if(!/[a-z]/.test(s)){n+=s===","?.14:.24;continue}let r=s.match(/[aeiouy]+/g)??["a"];for(let o of r){let a=e==="shout"?.29:.143+Math.min(2,s.length/5)*.056;t.push({at:n,length:a,round:/[ou]/.test(o),size:/[aou]/.test(o)?1:.67}),n+=a}n+=/^[bmp]/.test(s)?.075:.023}return s=>{let r=t.find(a=>a.at<=s&&s<a.at+a.length);if(!r)return[0,0];let o=Q(Math.PI*(s-r.at)/r.length);return[o*r.size*(e==="quiet"?.44:e==="shout"?1.36:1),r.round?o:0]}}var jn=i=>st(i,0,1);function p_(i){let e=i.getObjectByName("Portrait"),t=e.children[0],n=t.geometry=t.geometry.clone(),s=n.attributes.position,r=i.userData.unit,o=e.userData.lips,a=[],l=[],c=new Gt,h=new rt(new Float32Array(o.length*6),3);c.setAttribute("position",h);for(let f=0;f<o.length-1;f++){let p=f*2;a.push(p,p+1,p+2,p+2,p+1,p+3)}c.setIndex(a);let d=new Mt(c,new Ft({color:"#471e1c",side:Bt}));d.frustumCulled=!1,i.add(d);for(let f=0;f<s.count;f++){let p=s.getX(f),g=s.getY(f),x=s.getZ(f),m=g/r,u=Math.abs(p)/r,_=x/r,v=jn((-m-86)/25)*jn((_+12)/98),y=jn((61-u)/31)*jn((_-138)/11)*jn((36-Math.abs(m+98))/15),T=jn((_-119)/9)*jn((m-17)/11)*jn((70-m)/15)*jn((u-15)/12);(v||y||T)&&l.push({i:f,x:p,y:g,z:x,jaw:v,lip:y,brow:T})}return{dispose(){n.dispose(),c.dispose(),d.material.dispose()},set(f,p,g,x){for(let m of l){let u=f*(m.jaw*14+m.lip*4);s.setXYZ(m.i,m.x*(1-m.lip*p*.24),m.y+r*(m.brow*(x*(m.x<0?1:.52)+6*jn((78-Math.abs(m.x)/r)/46))+g*m.lip*(Math.abs(m.x)/r)*.22-u),m.z+r*(m.lip*p*5-m.jaw*f*1.5))}s.needsUpdate=!0,o.forEach(([m,u,_],v)=>{let y=Q(Math.PI*v/(o.length-1)),T=m*(1-p*.26*y),S=u+r*(2+g*Math.abs(m)/r*.2);h.setXYZ(v*2,T,S,_+r*(4+p*6)),h.setXYZ(v*2+1,T,S-r*(f*22+3)*y,_+r*(5+p*6))}),h.needsUpdate=!0}}}function Fd(i){let e=new Ri,t=new Ui(-1,1,1,-1,.01,10),n=new $n("#fff3d6",2.56);n.position.set(-3,4,5);let s=new $n("#ffcd7f",3);s.position.set(2,1,-3),e.add(n,s,new Di("#fff8f2","#e2a080",1.72));let r=matchMedia("(prefers-reduced-motion: reduce)"),o,a,l,c,h,d,f,p,g,x,m;function u(){l?.dispose(),a?.removeFromParent(),c=l=a=d=null}function _(y,T,S){if(o||(o=new qr({canvas:i,antialias:!0,alpha:!0}),o.setSize(256,256,!1)),d!==y){u(),d=y,a=y.root.clone(),e.add(a),a.position.set(0,0,0),a.rotation.set(0,T.who==="you"?-.245:.245,0),c=a.getObjectByName("Head"),c&&(l=p_(c),h=c.getObjectByName("Lids"),m=c.userData.unit);let A=c?c.getWorldPosition(Ze()):Ze(0,.28,0),C=c?303*c.userData.unit*c.getWorldScale(Ze()).y:.302;Object.assign(t,{left:-C,right:C,top:C,bottom:-C}),t.position.set(A.x,A.y+.068,3),t.lookAt(A.x,A.y-(c?.075*C:0),0),t.updateProjectionMatrix()}x=T.mood,f=d_(T.silent?"":T.text,x),p=S,g=-1/0,v(S)}function v(y){if(!a||y-g<1/40||r.matches&&g>=p)return;g=y;let T=r.matches?0:y-p,[S,A]=f(T);if(c){let C=Math.max(0,1-Math.abs(y%3.77-.92)/.105);h.scale.y=m*(1-(r.matches?0:.968*C));let b=Q(jn(T*1.38)*Math.PI),M=x==="wary"||x==="smile";c.rotation.set(-.04+.025*Q(T*3)+S*.047+(x==="down"?.23:x==="quiet"?.107:x==="shout"?-.16:0),.04*Q(1.9*T)+(M?-.46*b:0),-.036+(x==="dry"?.13:0)),l.set(S,A,x==="smile"?1:x==="down"?-.45:0,(x==="dry"?-7:2)+b*(M?13:6))}else a.rotation.z=.055*Q(T*2);o.render(e,t)}return{begin:_,update:v,release:u}}var ze=i=>document.getElementById(i),er=(i,e,t)=>{let n=document.createElement("button");return n.textContent=i,n.onclick=e,t.append(n),n},Ko=["I","II","III","IV"],ms;function kd(i,e=!1){if(window.AudioContext)try{ms??(ms=new AudioContext),ms.state==="suspended"&&ms.resume();for(let t=0;t<4;t++){if(!(i&1<<t))continue;let n=ms.currentTime+.058*t;for(let[s,r,o]of[[1,.07,1.4],[2.014,.025,.61],[3.8,.012,.24]]){let a=ms.createOscillator(),l=ms.createGain();a.frequency.value=[392,493.88,587.33,783.99][t]*s,a.connect(l).connect(ms.destination);let c=l.gain;c.setValueAtTime(1e-4,n),c.exponentialRampToValueAtTime(e?r*.32:r,n+.007),c.exponentialRampToValueAtTime(1e-4,n+(e?.1:o)),a.start(n),a.stop(n+o+.03)}}}catch{}}var m_={offer:"A porter near the west arch is looking for a stranger with a good pair of lungs.",bells:"Bion offered me five obols to shout \u201CSell it!\u201D when Nikos lowers his hands. I need to quiet all four bells first. Pulling a cord reverses its bell and its neighbours.",ready:"The bells are quiet. I can signal Bion at the arch. The first words Nikos hears will be Hermes\u2019s answer about selling Petrel.",public:"I told Nikos about Bion\u2019s offer. Do I tell him about his brother\u2019s hand too?",figs:"I kept quiet. Nikos heard Ione offer a boy two figs on credit.",lease:"Ione said \u201CTake them, love. Your mother can pay me when she\u2019s got it.\u201D Meet Nikos at the green awning beyond the fruit stall."};function Od({account:i,world:e,view:t,anchor:n,camera:s,choose:r,say:o,player:a,clock:l,release:c,clear:h}){let d=Fd(ze("portrait")),f=ze("conversation"),p=ze("ritual"),g=ze("journal"),x=e.ritual,m=ie=>e.targets.get(ie),u=i.oracle,_=i.recent,v=0,y=null,T=0,S=!1,A,C,b;function M(){i.oracle=u,i.recent=_,i.save()}let P=Bu({sequence:N,choose:r,say:o,leave:k,save:M,world:e,account:i});function L(ie){_.push(ie),_=_.slice(-34)}function G(ie,R){let ye=Cu(u,ie,R);if(ye===u)return!1;u=ye;let se=Zt[u.stage];return se&&ie!=="finish"&&(v=i.life.paid?0:se.fee,Ki(i.life,v),L(se.text+(v?" +"+v+" obols.":""))),M(),!0}function B(){let[,ie]=co(u);ze("goal").textContent=ie,ze("track").title=u.visited?"Read quest journal":ie,ze("beacon").title=ie,ze("beacon").setAttribute("aria-label",ie),ze("beacon").hidden=!!u.visited,x.arrange(u),S=!1}B();function Y(){if(u.visited)return D();let[ie]=co(u);r({verb:ie==="arch"?"inspect":"talk",id:ie})}ze("track").onclick=ze("beacon").onclick=Y;function D(){let ie=Zt[u.stage];ze("recap").textContent=ie?.text??m_[u.stage],ze("purse").textContent="Purse \xB7 "+Un(i.life,"coin")+" obols"+(i.life.pending?" \xB7 "+i.life.pending+" held for a free slot":"")+(i.saved?"":" \xB7 Saving unavailable on this device");let R=yr(i.life);ze("errand").textContent=R.label,ze("errand").disabled=!R.id||!f.hidden,ze("errand").onclick=()=>{g.close(),r(R)};let ye=ze("recent");ye.replaceChildren();for(let he of _){let me=document.createElement("p");me.textContent=he,ye.append(me)}ye.hidden=!_.length;let se=!f.hidden||!!u.visited;ze("follow").textContent=se?"Return":co(u)[1],ze("follow").onclick=()=>{g.close(),se||Y()},ze("replay").hidden=!u.visited||!f.hidden,ze("replay").textContent="Replay quest",ze("replay").onclick=()=>{ze("replay").textContent="Replay? Fees are paid once.",ze("replay").onclick=()=>{g.close(),u=wu(u),_=[],M(),B()}},g.showModal(),ye.scrollTop=ye.scrollHeight}ze("log").onclick=ze("journalOpen").onclick=D,ze("journalClose").onclick=()=>g.close();function k(){if(f.hidden&&!y)return;d.release(),m("Kore").root.visible=!0,m("counter").root.visible=!0,A=null,C=null,ze("tablet").open&&ze("tablet").close(),f.hidden=p.hidden=!0,y=null,document.body.classList.remove("inScene"),c(),M();let ie=Zt[u.stage];S&&ie&&!u.visited&&o("The next day \xB7 "+(v?"+"+v+" obols \xB7 ":"")+"Find Bion to see how things turned out.",Mu),B()}ze("leave").onclick=ze("breakOff").onclick=k;function U(ie){h(),A=ie,t.framePair(n.position,ie.root.position),f.hidden=!1}function q(ie,R){let ye=ie.who==="you"?a():m(ie.who),se=ie.who==="you"?"You":ye.name;C=ie,ze("speaker").textContent=ie.silent?"Portus Debitum":se,ze("role").textContent=ie.silent?"":ye.role??"",ze("line").textContent=ie.text,f.classList.toggle("aside",!!ie.silent),f.classList.toggle("player",ie.who==="you");let he=ze("replies");he.replaceChildren();for(let me of R){let tt=er(me.label,()=>{C===ie&&tt.isConnected&&me.run()},he);me.silent&&(tt.className="action"),me.next&&(tt.className="next")}f.scrollTop=0,L((ie.silent?"":se+" \xB7 ")+ie.text),d.begin(ye,ie,l())}f.querySelector(".speech").onclick=()=>f.querySelector(".next")?.click();function N(ie,R,ye=0){ye+1<ie.length?q(ie[ye],[{label:"Continue",next:!0,run:()=>N(ie,R,ye+1)}]):q(ie[ye],R)}function W(ie){let R=ze("tablet"),ye=ze("sign"),se={},he="Nikos has paid 20 of the 30 obols. Fill in the two blank lines before you seal the tablet.",me=ze("waxHint");me.textContent=he,ye.disabled=!0;for(let[tt,Te,We]of[["debt","balance",[[5,"5"],[10,"10"],[20,"20"],[30,"30"]]],["pledge","pledge",[["Petrel","Petrel"],["skiff","The skiff"]]]]){let Ut=ze(tt);Ut.replaceChildren();for(let[Rt,I]of We){let w=er(I,()=>{se[Te]=Rt;for(let X of Ut.children)X.setAttribute("aria-pressed",w===X);ye.disabled=!(se.balance&&se.pledge),me.textContent=he},Ut);w.setAttribute("aria-pressed",!1)}}ze("putBack").onclick=()=>R.close(),ye.onclick=()=>{let tt=bc(se);if(tt){me.textContent=tt;return}G(ie.event,se)&&(R.close(),L("\u203A Sealed for 10 obols against the skiff."),H(ie.to))},R.showModal()}function H(ie,R){let ye=Ru(u,ie),se=ye.choices.map(he=>({...he,run(){if(he.challenge==="lease")return W(he);if(he.event&&!G(he.event)||(he.silent&&L("\u203A "+he.label),!he.to))return k();he.to==="loud"&&(m("Bion").greet=l()+1.75,m("Nikos").glance=l()+2.1),H(he.to,he.silent?null:{who:"you",text:he.label,mood:he.mood})}}));N(R?[R,...ye.lines]:ye.lines,se)}function K(ie){U(ie);let R=Iu(u,ie.id);!["lease","public","figs"].includes(R)&&P.speak(ie.id,()=>ce(ie,R))||ce(ie,R)}function ce(ie,R){if(R){S=!Zt[u.stage],H(R);return}let ye=new Set;function se(){let he=[],me={Thaleia:"fish",Ione:"fruit"}[ie.id];return me&&he.push({label:"Trade at the stall.",silent:!0,run:()=>r({id:me,verb:"trade"})}),ie.replies.forEach(([tt,Te],We)=>{ye.has(We)||he.push({label:tt,run(){ye.add(We),N([{who:"you",text:tt},{who:ie.id,text:ie.id==="cat"&&We===0&&e.sites.fed?"One paw slides over the rim of the bowl. You take the hint.":Te,silent:ie.id==="cat"}],se())}})}),he.push({label:ie.id==="cat"?"Leave him to it.":"Goodbye.",silent:!0,run:k}),he}q({who:ie.id,text:ie.opening,silent:ie.id==="cat"},se())}let oe=Ko.map((ie,R)=>er(ie,()=>{if(y!=="cords"||!G(R))return;let ye=u.bells&gr[R];kd(ye||gr[R],!ye),Z()},ze("cords")));p.addEventListener("click",ie=>{if(y!=="cords"||u.stage!=="bells"||ie.target!==p)return;let R=oe.map(se=>se.getBoundingClientRect()),ye=R[1].x-R[0].x;R.forEach(({x:se,y:he,width:me},tt)=>{Math.abs(ie.clientX-se-me/2)<ye*.49&&ie.clientY>=he-ye&&ie.clientY<he+65&&oe[tt].click()})});function Z(){let ie=u.stage==="ready",R=Ko.filter((se,he)=>u.bells&1<<he);ze("chapter").textContent=ie?"West arch \xB7 All quiet":"West arch \xB7 "+(4-R.length)+" of 4 quiet",ze("task").textContent=ie?"Nikos is waiting at the shrine. Wave when you\u2019re ready.":"Quiet all four bells. Each cord switches its own bell and its immediate neighbours between ringing and tied.",oe.forEach((se,he)=>{let me=!!(u.bells&1<<he);se.textContent=Ko[he],se.classList.toggle("tied",!me),se.dataset.state=me?"Rings":"Tied",se.setAttribute("aria-label","Pull cord "+Ko[he]+", "+se.dataset.state),se.hidden=ie});let ye=ze("ritualActions");ye.replaceChildren(),ie?er("Wave to Bion",()=>{if(y="walk",T=l(),matchMedia("(prefers-reduced-motion: reduce)").matches)return De();ze("chapter").textContent="The first thing you hear",ze("task").textContent="Nikos whispers to Hermes and covers his ears.",ye.replaceChildren(),er("Skip scene",De,ye)},ye):(er("Hear loose bells",()=>kd(u.bells),ye),er("Hint",()=>{let se=Au(u.bells);ze("task").textContent="Try cord "+Ko[se[0]]+" first. "+(se.length===1?"That\u2019s the last one.":"You\u2019ll need "+(se.length-1)+" more pull"+(se.length===2?"":"s")+" after that.")},ye))}function ee(){if(u.stage==="lease")K(m("Damaris"));else if(["signed","sale"].includes(u.stage))K(m("Bion"));else return!1;return!0}function ve(){return["bells","ready"].includes(u.stage)?(h(),y="cords",document.body.classList.add("inScene"),p.hidden=!1,Z(),!0):!1}function De(){y==="walk"&&(x.procession(4.5,.03),y="answer",S=!0,p.hidden=!0,U(m("Nikos")),H("answer"))}function Ce(ie,R,ye){if(b=ye||!f.hidden||!!y||!ze("help").hidden,ze("quest").hidden=!!b,x.animate(ie,R,u.bells),d.update(ie),m("Nikos").glance>ie&&A?.id==="Bion"&&(m("Nikos").root.rotation.y=1),!y){if(A&&A.point[1]>6&&["Damaris","Nikos","Bion"].includes(A.id)){m("Kore").root.visible=!1;let We=innerHeight<=480&&innerWidth>innerHeight;return{center:[We?.12:1.13,1.18,7.12],yaw:2.74,pitch:.141,range:Math.max(6.1,4.65/s.aspect),shift:We?0:Math.min(innerHeight*.19,f.offsetHeight*.46)}}return}m("counter").root.visible=!1;let se=ie-T,he=s.aspect;if(y==="cords")return m("Doros").root.visible=!1,{center:[-1.12,2.42,-2.52],yaw:0,pitch:.048,range:Math.max(5.32,5.47/he),shift:Math.min(innerHeight*.175,ze("prompt").offsetHeight*.6)};y==="walk"?(x.procession(se,R),se<1&&a().animate(ie,R,0,!1,!0),se>=2&&!ze("task").textContent.startsWith("A boy")&&(ze("task").textContent="A boy puts two figs back in Ione\u2019s basket. She holds them out to him."),se>=4.56&&De()):x.procession(Math.max(4.56,se),R);let me=innerHeight<=480&&innerWidth>innerHeight,tt=y==="walk"?Math.min(innerHeight*.16,85):me?0:Math.min(innerHeight*.2,f.offsetHeight*.47),Te=y==="walk"?st(se/4.5,0,1):1;return{center:[me&&y==="answer"?1.6:.04,1.25,-2.92+1.53*Te],yaw:-.12+.24*Te,pitch:.26,range:Math.max(7.9-1.25*Te,7.61/he),shift:tt}}function je(){let ie=(ye,se)=>(se.project(s),ye.style.left=(se.x+1)*50+"%",ye.style.top=(1-se.y)*50+"%",se),R=ze("beacon");if(y==="cords"&&x.bells.forEach(({pendulum:ye},se)=>{let he=ye.getWorldPosition(Ze());he.y-=.88,ie(oe[se],he)}),R.hidden=!!(b||u.visited),!R.hidden){let ye=m(co(u)[0]),se=ie(R,Ze(ye.point[0],ye.height?ye.height+.42:3.56,ye.point[1]));R.hidden=se.z>1||Math.abs(se.x)>.93||Math.abs(se.y)>.9}}return{speak:K,bowl(){yr(i.life).id==="bowl"?(U(m("cat")),P.bowl()):(c(),o(i.life.credit?"The cat is asleep. His ears are keeping watch.":"Nikos has been asking who pays for his breakfast.","The cat\u2019s bowl"))},leave:k,update:Ce,project:je,atArch:ve,atCounter:ee,get locked(){return!!y}}}function g_(i){let e={value:new z};return i.root.traverse(t=>{if(!t.isMesh)return;let n=t.material=t.material.clone();n.onBeforeCompile=s=>{s.uniforms.aperture=e,s.fragmentShader=`uniform vec3 aperture;
`+s.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
         if(aperture.z > 0.0) {
           float r = distance(gl_FragCoord.xy, aperture.xy) / aperture.z;
           float grain = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
           if(r < .78 + grain*.22) discard;
         }`)}}),e.value}function x_(i,e,t){let n=Math.atan2(t.x-e.x,t.z-e.z),s=Math.atan(Math.tan(i-n));return Math.sign(s||1)*Math.max(0,.72-Math.abs(s))}function Bd(i,e,t){let n=Ze(0,.74,.29),s=new Hs,r=Ze(),o=Ze(),a={yaw:.55,pitch:.61,zoom:.92},l={...a},c={...a},h=t.occluders.map(v=>({target:v,hole:g_(v),amount:0})),d=document.getElementById("conversation"),f=document.querySelector("#north svg"),p=0,g=0,x=0,m=0;function u(v,y,T,S){for(let W in c){let H=W==="yaw"?Hn(c[W],l[W]):l[W]-c[W];c[W]+=Math.abs(H)<1e-5?H:H*(1-Math.exp(-(W==="zoom"?15:22)*v))}d.hidden&&(p=0),g+=(p-g)*(1-Math.exp(-6*v)),Math.abs(g-p)<1e-5&&(g=p);let A=c.yaw+g,{pitch:C,zoom:b}=c,M=y.clone();M.y+=.83,n.lerp(M,1-Math.exp(-14*v));let P=(T?16.8:15.28)*b*st(1/Math.sqrt(i.aspect),1,1.34);S&&(n.set(...S.center),A=S.yaw,C=S.pitch,P=S.range),i.position.copy(n).addScaledVector(Ze(Q(A)*xe(C),Q(C),xe(A)*xe(C)),P),i.lookAt(n);let L=innerHeight<=480&&innerWidth>innerHeight,G=S?0:L&&!d.hidden?Math.min(innerWidth*.22,d.offsetWidth*.52):0,B=S?S.shift:!L&&!d.hidden?Math.min(innerHeight*.155,d.offsetHeight*.46):0,Y=1-Math.exp(-9*v);x+=(G-x)*Y,m+=(B-m)*Y,Math.abs(x)+Math.abs(m)>.05?i.setViewOffset(innerWidth,innerHeight,x,m,innerWidth,innerHeight):i.view?.enabled&&i.clearViewOffset(),i.updateMatrixWorld(),o.copy(M).project(i);let{width:D,height:k}=e.domElement,U=Math.max(k*.23,k*2.95/P),q=Math.hypot(D,k),N=Ze();for(let W of h){let{target:H,hole:K}=W,ce=!1;for(let ve of[0,.69,-.52])if(N.copy(M),N.y+=ve,s.origin.copy(N),s.direction.subVectors(i.position,N).normalize(),s.intersectBox(H.bounds,r)&&r.distanceTo(N)<P&&(!H.bounds.containsPoint(N)||H.kind==="tree")){ce=!0;break}let oe=H.bounds.distanceToPoint(i.position),Z=st(1-oe/(P*.53),0,1);oe<.35&&(ce=!0);let ee=v*(ce?10:-5);W.amount=st(W.amount+ee,0,1),K.set((1+o.x)*D/2,(1+o.y)*k/2,W.amount*(U+Z*Z*q))}f.style.transform="rotate("+A+"rad)"}function _(v,y,T){let S=h.find(C=>C.target===v)?.hole,A=e.getPixelRatio();return S&&Math.hypot(y*A-S.x,e.domElement.height-T*A-S.y)<S.z*.89}return{update:u,hidden:_,get yaw(){return c.yaw+g},framePair(v,y){p=x_(l.yaw,v,y)},reset(){p=0,Object.assign(l,a)},zoomBy(v){l.zoom=st(l.zoom*v,.37,1.62)},drag(v,y){l.yaw+=g,c.yaw+=g,p=g=0,l.yaw-=v*.007,l.pitch=st(l.pitch+y*.005,.23,1.34)}}}var gs={skin:["#f2ba86","#cf8350","#b66a3e","#935138","#653a2a","#42291f"],hair:["#291f20","#4c2a20","#9e4c29","#da9b40","#c8b5a4","#f4e8ca"],scarf:["#ac2f20","#cf8020","#196d70","#304a83","#73335c","#282732","#698040","#f4e3ba"],cloth:["#e9c997","#d49956","#538493","#494767","#914636","#4e6047","#a97789","#403438"]},zd=[{name:"Lean",height:1.091,torso:.843,cranium:1.144,shoulder:.15,waist:.113,depth:.109,hips:.124,arm:.565,leg:.644,head:.534,neck:.108},{name:"Classic",height:1,torso:.855,cranium:1.108,shoulder:.202,waist:.149,depth:.134,hips:.168,arm:.901,leg:.881,head:.686,neck:.084},{name:"Broad",height:.858,torso:.899,cranium:1.063,shoulder:.355,waist:.239,depth:.181,hips:.244,arm:1.516,leg:1.225,head:.986,neck:.068}],Vd=[{name:"Attic",jaw:1,nose:1,brow:1,smile:1},{name:"Island",jaw:.83,nose:.71,brow:.67,smile:.56},{name:"Highland",jaw:1.13,nose:.9,brow:1.2,smile:-.22},{name:"Coastal",jaw:.91,nose:1.18,brow:.86,smile:.1}],Hd=[{name:"Courier",top:"linen",neck:"shawl",bag:!0},{name:"Local",top:"linen"},{name:"Traveler",top:"linen",neck:"mantle"},{name:"Artisan",top:"apron"},{name:"Steward",top:"bordered",neck:"sash"}],Gd=[{name:"Sandals",part:"straps"},{name:"Buskins",part:"boots"},{name:"Low sandals",part:"low"}],Qn={form:["Masculine","Feminine"],build:zd.map(i=>i.name),face:Vd.map(i=>i.name),style:["Curls","Crop","Knot","Waves","Shaved","Twists"],beard:["None","Goatee","Full","Stubble"],outfit:Hd.map(i=>i.name),shoes:Gd.map(i=>i.name)},jo={...Object.fromEntries(Object.keys({...Qn,...gs}).map(i=>[i,0])),build:1,skin:1};function Wd(i={}){let e={...jo};for(let[s,r]of Object.entries({...Qn,...gs}))Number.isInteger(i[s])&&r[i[s]]&&(e[s]=i[s]);let t=Object.fromEntries(Object.entries(gs).map(([s,r])=>[s,r[e[s]]])),n={...zd[e.build]};return e.form&&(n.height*=.963,n.shoulder*=.855,n.waist*=.905,n.arm*=.872,n.hips*=1.072),{look:e,colors:t,fit:n,features:Vd[e.face],clothing:Hd[e.outfit],footwear:Gd[e.shoes].part}}var yt=(i,e=1)=>new Ge(i).multiplyScalar(e),tr=(i,e,t)=>new Ge(i).lerp(new Ge(e),t),an="#773e20",ei="#472519",Qt="#d69236",Oi="#ffd577";var Yh=new Map;function __(i,e){if(!Yh.has(e)){let s=Pn(4831),r=new Uint8Array(16384*4);for(let l=0;l<16384;l++){let h=255-(e?14*((l+(l>>7))%2)+7*((l>>7)%3):0)-s()*(e?56:39);r.set([h,h,h,255],4*l)}let o=new Ii(r,128,128);o.wrapS=o.wrapT=oi,o.generateMipmaps=!0,o.minFilter=kn,o.magFilter=en,o.needsUpdate=!0;let a=i.material.clone();a.map=o,a.color.multiplyScalar(1.025),Yh.set(e,a)}i.material=Yh.get(e);let t=i.geometry.attributes.position,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=e?2.77:4.53;n[2*s]=r*(t.getX(s)+t.getZ(s)*.74),n[2*s+1]=r*(t.getY(s)-t.getZ(s)*.33)}i.geometry.setAttribute("uv",new rt(n,2))}function zn(i,e,t){let n=ue(i);return n.name=e,t(n),Qe(n),__(n.children[0],["linen","bordered","apron","Scarf ends","Tunic hem"].includes(e)),n}function nr(i,e,t,{closed:n=!0,cap:s=n}={}){let r=[],o=[],a=[],l=yt(e),c=t[0].length,h=(...x)=>{for(let m of x){r.push(m),o.push([m[0],m[1],m[2]]);let u=m[3]??1;a.push(l.r*u,l.g*u,l.b*u)}};for(let x=1;x<t.length;x++){let m=t[x-1],u=t[x];for(let _=0;_<(n?c:c-1);_++){let v=(_+1)%c;(x+_)%2?(h(m[_],m[v],u[_]),h(m[v],u[v],u[_])):(h(m[_],m[v],u[v]),h(m[_],u[v],u[_])),s&&_>0&&v&&(x===1&&h(m[0],m[v],m[_]),x===t.length-1&&h(u[0],u[_],u[v]))}}let d=jt(i,e,o),f=d.geometry.attributes.normal,p=new Map,g=Ze();for(let x=0;x<r.length;x++){let m=r[x];p.has(m)||p.set(m,Ze()),p.get(m).add(g.fromBufferAttribute(f,x))}for(let x of p.values())x.normalize();for(let x=0;x<r.length;x++){let m=p.get(r[x]);g.fromBufferAttribute(f,x),g.dot(m)>.46&&g.lerp(m,n?.265:.155).normalize(),f.setXYZ(x,g.x,g.y,g.z)}return d.geometry.setAttribute("color",new rt(a,3)),d}function St(i,e,t,n=12,s=null,r=!0){return nr(i,e,t.map(([o,a,l=a,c=0,h=0,d=1],f)=>Array.from({length:n},(p,g)=>{let x=ut*g/n,m=[c+a*Q(x),o,h+l*xe(x),d];return s?s(m,x,f,g):m})),{cap:r})}function kt(i,e,t,n=7,s=[0,0,1]){let r=Ze(...s),o=t.map(l=>Ze(l[0],l[1],l[2])),a=t.map(([l,c,h,d,f=d,p=1],g)=>{let x=o[Math.min(g+1,o.length-1)].clone().sub(o[Math.max(g-1,0)]).normalize();Math.abs(x.dot(r))>.998&&(r=Math.abs(x.x)<.8?Ze(1,0,0):Ze(0,1,0));let m=x.clone().cross(r).normalize();return r=m.clone().cross(x).normalize(),Array.from({length:n},(u,_)=>{let v=ut*(_+.5)/n;return[...o[g].clone().addScaledVector(m,d*Q(v)).addScaledVector(r,f*xe(v)).toArray(),p*(.94+.06*xe(v))]})});return nr(i,e,a)}function Bi(i,e,t){return nr(i,e,t,{closed:!1})}var ir=i=>st(i,0,1);function Xd(i,{look:e,colors:t,features:n,fit:s},r){let o=ue(i),{form:a,build:l,beard:c}=e,{skin:h,hair:d}=t,f=s.head*.001;o.scale.set(f*[.934,1,1.098][l],f,f),r.scale.copy(o.scale);let p=n.jaw*(a?.814:1)*[.999,1.075,1.139][l],g=tr(h,"#a63122",a?.56:.225),x=tr(h,"#b13517",.19),m=(a?-155:-183)+(1-n.jaw)*24,u=n.smile,v=[[m,81*p,148,129,99,23,.66],[m+14,96*p,160,145,107,13,.82],[-119,109*p,154,141,98,-21,.94],[-99,113*p,155,139,96,-55,1],[-72,120*p**.5,151,134,111,-91,.94],[-35,141,146,132,115,-121,.91],[-12,145,136,119,105,-140,.82],[7,145,137,112,95,-147,.63],[33,147,151,136,117,-147,.95],[71,148,145,131,102,-137,.99],[115,130,121,102,78,-115,.87],[143,91,88,70,56,-90,.83],[166,38,34,27,17,-35,.9]].map(([b,M,P,L,G,B,Y],D)=>{let k=D<3&&!a?c===3?.62:.89:1,q=[[0,D===4?b+3:b,P,1],[M*.287,b,P-3,.99],[M*.6,D===5?b+5:b,L,.965],[M*.845,D===5?b+8:b,G,.96],[M,D<5?b+(5-D)*4:b,G*.61,.9],[M*.994,b+Math.max(0,5-D)*5,B*.21,.81],[M*.8,b,B*.725,.84],[M*.473,b,B*.953,.9],[0,b,B,.87]];return[...q,...q.slice(1,-1).reverse().map(([N,W,H,K])=>[-N,W,H,K])].map(([N,W,H,K])=>[N,W,H,Y*K*k])});nr(o,h,v);let y=tr(d,"#170f12",.68),T=yt(y,.47);for(let b of[-1,1]){let M=ue(o,153*b,-18,29,.41*b);pe(M,x,b*6,0,0,38,47,26,!0),pe(M,yt(x,.51),b*13,3,22,17,27,7,!0),kt(M,h,[[4*b,-10,24,5],[b*17,6,24,6],[b*6,15,22,4],[b,10,22,1]],5),a&&(pe(M,Qt,11*b,-39,13,10),pe(M,Oi,11*b,-53,13,7,15,7));let P=ue(r,b*64,0,128,b*.393),L=b===1?7*u:-4,G=a?1.105:1,B=(H,K,ce)=>[H*b,K*G,ce],Y=B(42,2,1),D=B(-38,-3,1),k=[D,B(-14,11+L*.34,9),B(9,13+L*.43,11),B(26,10,6),Y],U=[D,B(-14,-12,9),B(10,-12,10),B(27,-5,6),Y];Bi(P,"#ffebc9",[U,k]);let q=ue(P,9-4*b,1,12);pe(q,"#361c12",0,0,0,13,13,4,!0),pe(q,"#150f12",0,1,2,8.4,11,3,!0),pe(q,"#fff9df",-3,6,5.2,2.5,2.7,1.4),kt(P,T,k.map(([H,K,ce],oe)=>[H,K,ce+3,[1,3,4,4,a?3:1][oe]]),5),kt(P,yt(x,.581),U.map(([H,K,ce],oe)=>[H,K-1,ce+1,oe&&oe<4?1.6:.3]),4),Bi(P,yt(h,.755),[k,k.map(([H,K,ce],oe)=>[H,K+[4,11,11,10,3][oe],ce+1])]);let N=(a?.74:1)*n.brow,W=[[-55,42,13,2],[-37,28,15,12],[-23,28,17,14],[7,37+L,14,15],[27,39+L,10,10],[55,19,-9,1]];kt(ue(o,b*64,0,128,b*.393),y,W.map(([H,K,ce,oe])=>[H*b,K+(b===1?1:-2),ce+5,oe*N,oe*1.17]),6)}y_(o,h,n.nose*(a?.77:1));for(let b of[-1,1]){let M=ue(o,b*64,0,128,b*.393);kt(M,yt(h,.65),[[-21*b,-18,5,.7],[4*b,-23,10,1.8],[27*b,-18,7,1.3],[40*b,-11,3,.25]],5)}let S=-94+21*u,A=[[-62,-99,146],[-38,-99,154],[0,-96,157],[36,-94+u*4,155],[63,S-3,147],[79,S+7,140]],C=A.map(([b,M,P],L)=>[b,M-[0,5,8,6,2,0][L],P-[0,1,0,0,1,0][L]]);if(i.userData.lips=A.map(([b,M,P])=>[b*o.scale.x,M*f,P*f]),Bi(o,g,[C,A]),kt(o,yt(g,.256),A.map(([b,M,P],L)=>[b,M,P+1,[1.5,3.45,3.6,3.5,3.15,.55][L]]),6),kt(o,yt(h,.65),[[-21,-113,151,.2],[0,-115,153,2.1],[25,-111,151,.45]],5),kt(o,yt(x,.64),[[52,S+11,148,.3],[72,S+12,144,2],[89,S,132,.3]],5),c===1||c===2)v_(o,d,p,c);else if(!a||c===3){let b=Pn(371),M=[];for(let P=0;P<(c===3?1060:795);P++){let L=Math.floor(b()*4),G=Math.floor(b()*4),B=b(),Y=b(),D=b()<.5?-1:1,k=(H,K)=>H[G][K]*(1-B)+H[G+1][K]*B,U=H=>k(v[L],H)*(1-Y)+k(v[L+1],H)*Y,q=U(0)*D,N=U(1),W=U(2)+1.41;N>-112+Math.max(0,Math.abs(q)-66)*.63||N<m+2||Math.abs(q)<31&&N>-119||M.push([q-1.95,N-2,W],[q+2,N-1.9,W],[q+b()*2-1,N+3.4,W])}jt(o,yt(h,c===3?.22:.38),M)}}function y_(i,e,t){let n=[[-66.9,13,153,.64],[-65,16,161+22*t,.72],[-62,24,158+38*t,.78],[-57,27,155+45*t,.99],[-51,25,155+48*t,1.025],[-43,22,155+45*t,1.01],[-17,18,151+29*t,.99],[7,15,151+15*t,.93],[28,19,155,.91],[41,17,142,.86]],s=tr(e,"#b73e26",.27);St(i,s,n.map(([r,o,a,l])=>[r,o,(a-108)*.5,0,(a+108)*.5,l]),12,([r,o,a,l],c,h)=>[r,o,a-(h===2||h===3?7:0)*Math.sin(2*c)**2,l]);for(let r of[-1,1])pe(i,yt(s,.88),r*19,-56,155,11,8,12,!0)}function v_(i,e,t,n){let s=n===2,r=ue(i);r.scale.x=s?t:.46,r.position.z=s?0:4,St(r,e,[[-211,39,34,0,90,.65],[-176,s?98:79,65,0,94,.87],[-146,119,90,0,72],[-115,119,94,0,64,1.2]],13);for(let o of[-1,1])kt(i,e,[[0,-82,159,6],[o*23,-81,158,10],[o*45,-87,149,9],[o*65,-104,134,3]]),s&&kt(i,e,[[o*132,36,56,21],[o*136,-52,62,24],[o*109*t,-117,81,40],[o*74*t,-151,123,34],[o*31,-171,147,15]])}function qd(i,{look:e,colors:t,fit:n}){let{style:s,build:r}=e;if(s===4)return;let o=ue(i),a=n.head*.001;o.scale.set(a*[.934,1,1.098][r],a,a),s===0&&(o.scale.x*=1.061,o.scale.z*=1.022);let l=t.hair,c=Pn(237),h=(u,_=l,v=[0,0,1])=>kt(o,_,u,7,v),d=tr(l,"#d8aa87",.036);St(o,yt(l,.78),[[-114,74,39,0,-62],[-51,138,86,0,-65],[21,148,109,0,-45],[93,149,148,0,-9],[148,125,135],[175,65,66]],15);let f=s===1,p=s===2,g=s===3,x=s===5;for(let u of[-1,1])h([[u*115,123,87,29],[u*137,64,73,30],[u*132,20,82,23],[u*128,-28,90,8]],yt(l,.73));let m=x?25:16;for(let u=0;u<m;u++){let _=(u+.11)*ut/m,v=xe(_),y=Q(_),T=v*78+34+13*Q(u*3.3),S=(C,b,M,P,L=P)=>[Q(_+M)*C,b,xe(_+M)*C-8,P,L],A=yt(u%4?l:d,.97+.46*c());if(p||x){let C=x&&v<.54,b=[S(84,159,.16,29),S(142,106,.04,30),S(146,T,0,20)];if(C){for(let M=1;M<6;M++)b.push(S(167+8*Q(M*2),T-M*(39+u%3*5),-.05+.05*Q(M*1.6),M===5?8:17));u%3===0&&pe(o,Qt,...b[6].slice(0,3),18,10,17)}h(b,A,[y,0,v])}else if(f)h([S(16,156+Q(5*_)*7,.18,31),S(111,132+xe(_*3)*11,.09,39),S(144,T+17,0,30),S(125,T-34,-.04,6)],A,[y,0,v]);else if(v<.65){let C=g?-169:-63,b=38+c()*21;h([S(99,138,-.14,45),S(142,119,.03,b),S(175,T+60,.088,b*.94),S(g?172:166,T+22,-.036,b*.76),S(g?154:153,T+C+(g?0:19*Q(u*4.9)),-.192,24),S(g?181:171,T+C-19,-.33,5)],A,[y,0,v])}}if(p){pe(o,l,0,165,-128,101,92,96,!0);for(let u=0;u<7;u++){let _=u*ut/7;h([[28*Q(_),133,-96+35*xe(_),30],[74*Q(_),157,-121+72*xe(_),37],[57*Q(_+.5),224,-147+62*xe(_+.5),33],[0,237,-139,15]],yt(l,1+.28*(u%2)))}St(o,Qt,[[118,91,79,0,-106],[135,87,77,0,-116]])}if(s===0||g){let u=[[[33,94,56,53],[-19,167,89,58],[-84,162,134,39],[-104,120,138,34],[-134,98,141,26],[-159,120,129,6]],[[-33,122,87,39],[16,134,98,29],[60,149,114,33],[112,182,84,39],[157,164,60,29],[144,126,59,10]],[[43,139,67,39],[81,132,120,32],[117,109,122,33],[135,64,92,21],[130,32,83,3]],[[9,128,13,45],[1,195,64,46],[-51,218,49,37],[-97,175,-16,21]],[[42,142,-4,37],[95,178,-19,46],[132,149,-63,40],[163,114,-61,8]],[[-35,149,-51,30],[-88,174,24,52],[-140,150,40,38],[-164,100,69,29],[-154,71,83,5]],[[-48,138,139,25],[-85,115,161,31],[-87,68,182,19],[-128,39,174,14],[-157,-22,178,11],[-138,-63,172,8],[-106,-51,171,3]],[[-132,93,73,15],[-210,99,130,26],[-232,42,139,16],[-209,22,148,11],[-189,43,142,4]]];for(let[_,v]of u.entries())h(v,yt(_===1||_===5?d:l,_===6?.78:1.26));if(g||(h([[105,83,33,33],[159,87,65,34],[193,114,69,36],[237,100,57,24],[259,55,59,3]],yt(l,1.12)),h([[112,30,-62,29],[182,20,-41,35],[206,57,-8,24],[191,81,7,4]],l),h([[-83,159,62,43],[-170,185,111,36],[-196,146,140,31],[-136,97,169,20],[-143,66,185,6]],yt(l,1.32))),g)for(let _ of[-1,1])h([[_*148,57,47,26],[_*158,-12,91,31],[_*145,-95,109,23],[_*158,-152,73,14],[_*181,-164,67,3]],d)}}var zi=.416,xs=.412,Vi=.098;function b_(i,e,t){St(i,t,[[-.092,.042,.061,-.003*e,.006,.85],[-.071,.046,.064],[-.029,.046,.054],[.016,.038,.041]],9);for(let n=0;n<4;n++){let s=.047-.029*n,r=[.163,.177,.165,.143][n],o=n===3?.014:.016;kt(i,t,[[.019*e,-.069,s,o*1.36,o,.89],[.021*e,-.11,s,o*1.12,o],[-.003*e,.024-r,s,o,o],[-.034*e,-r,s+.004,o*.88,o*.86,.82],[-.044*e,-r,s+.005,.008,.009,.61]],6)}kt(i,t,[[-.015*e,-.032,.02,.025,.029],[-.029*e,-.057,.057,.028,.026],[-.061*e,-.093,.07,.022,.02],[-.076*e,-.112,.048,.016,.014]],7)}function M_(i,e,t,n,s){St(i,e,[[-.122,.121,.128,0,0,.69],[-.105,.121,.127],[-.035,.115,.13,0,0,1.06],[.041,.097,.109,-t*.038,.003,1],[.053,.062,.072,-t*.069,0,.82]],11,([r,o,a,l],c,h,d)=>[r,o+.016*Q(c)*t+(d%3===1?.012:0),a,l*(d%4===1?.89:1)]),St(i,s?n:yt(e,.854),[[-.126,.124,.132,0,0,.71],[-.116,.123,.131],[-.106,.121,.127,0,0,1.17]],11,([r,o,a,l],c,h,d)=>[r,o+.016*Q(c)*t+(d%3===1?.012:0),a,l])}function Yd(i,e,{fit:t,colors:n,clothing:s}){let{skin:r,cloth:o,scarf:a}=n,l=ue(i,e*t.shoulder,.524,-.002);l.scale.y=.973+.066*t.arm,zn(l,"Upper arm",g=>{St(g,r,[[-.354,.036,.037,0,-.003,.84],[-.325,.056,.056,.002*e,-.004],[-.277,.058,.065,-.007*e,.007],[-.198,.076,.082,.003*e,.014,1.06],[-.15,.083,.092,.006*e,.003,.72],[-.116,.084,.088,0,0,.39],[-.015,.094,.089]],10,([x,m,u,_],v,y)=>[x,m+(y>1&&y<5?.025*Q(v+y*.9):0),u,_*(1+.07*Q(v*3+y*.8))]),M_(g,o,e,a,s.top==="bordered")}).scale.set(t.arm,1,t.arm);let h=ue(l,0,-.318,0);zn(h,"Forearm",g=>{if(pe(g,r,0,0,0,.058,.047,.058,!0),St(g,r,[[-.298,.039,.041],[-.263,.042,.042,.004*e,.002],[-.221,.047,.051,.015*e,.003],[-.119,.065,.074,.022*e,.006],[-.076,.076,.078,.017*e,.005,1.06],[-.041,.069,.071,.01*e,.004],[-.014,.061,.06,.005*e,-.005,.9],[.031,.047,.043,0,-.004,.86]],11),s.top==="apron"||s.neck==="mantle"){St(g,an,[[-.275,.05,.053],[-.162,.066,.07,.014*e,.008]],12);for(let x of[0,1,2])pe(g,Qt,.071*e-x*.008*e,-.18-x*.038,.012,.008)}}).scale.set(t.arm,1,t.arm);let f=ue(h,0,-.279,.002);return zn(f,"Hand",g=>b_(g,e,r)).scale.set(t.arm*1.22,1.35*Math.pow(t.arm,.22),t.arm*1.18),{joint:l,fore:h,wrist:f,a:e}}function S_(i,e,t){let n=e?[[.057,-.394],[.089,-.19],[.095,-.159]]:[[.056,-.392],[.058,-.318],[.063,-.263]];for(let[s,r]of n){let o=e?0:Math.max(0,Math.min(1,(r+.312)/.106)),a=e?0:t*(.016*o-.005*(1-o)*Math.max(0,1-Math.abs(r+.312)*19)),l=e?(r+.39)*-.065:-.012*o;St(i,an,[[r-.012,s,s*1.06,a,l,.62],[r-.008,s+.002,s*1.07,a,l,.93],[r+.012,s+.003,s*1.09,a,l,1.06],[r+.015,s+.002,s*1.07,a,l,.71]],12)}if(!e){kt(i,ei,[[0,-.416,.051,.011,.006],[0,-.321,.063,.012,.007],[t*.006,-.26,.068,.012,.006]],6,[1,0,0]);return}for(let s of[-1,1]){let r=[];for(let o=0;o<9;o++){let a=o/8,l=(a-.5)*2.7*s,c=.061+a*(e?.033:.03)+.003*s;r.push([Q(l)*c,-.375+a*.161,xe(l)*c-.009*a,.012,.008])}kt(i,e?ei:an,r,6)}}function w_(i,e,t,n){let s=ue(i);if(St(s,ei,[[-.098,.085,.162,0,.072,.68],[-.09,.089,.165,0,.072],[-.073,.089,.165,0,.072,1.26],[-.067,.085,.163,0,.072]],14),St(s,n?an:e,[[-.07,.081,.151,0,.068,.74],[-.036,.08,.135,0,.055],[-.006,.067,.108,0,.018],[.031,.049,.056]],12),n)pe(s,an,0,-.044,.159,.084,.041,.074,!0);else for(let r=0;r<5;r++){let o=.02-r*.0016;pe(s,e,t*(-.055+r*.03),-.051,.192-.005*r,o,.02,.044-r*.003,!0)}for(let r of[.019,.126]){let o=r>.1?-.021:.018;kt(s,n?ei:an,[[-.079,-.07,r,.026,.01],[-.077,o-.029,r,.026,.012],[-.046,o-.003,r,.026,.012],[0,o+.008,r,.026,.012],[.046,o-.003,r,.026,.012],[.077,o-.029,r,.026,.012],[.079,-.07,r,.026,.01]],6,[1,0,0])}kt(s,an,[[0,.028,.044,.013,.006],[0,.009,.087,.012,.006],[0,-.008,.139,.013,.006]],6,[0,1,0]),pe(s,Qt,0,.002,.113,.008,.008,.009)}function Zd(i,e,{fit:t,colors:n,footwear:s}){let r=n.skin,o=s==="boots",a=ue(i,e*t.hips*.53,0,0);zn(a,"Thigh",p=>{St(p,r,[[-.467,.047,.052,0,.007,.9],[-.427,.065,.063,0,.015],[-.391,.066,.075,-e*.011,.012],[-.337,.074,.081,-e*.006,.008,1.079],[-.264,.095,.105,.013*e,.005,.82],[-.173,.098,.101,0,.006,.65],[-.095,.071,.074,0,0,.66]],11)}).scale.set(t.leg,1,t.leg);let c=ue(a,0,-zi,0);zn(c,"Calf",p=>{St(p,r,[[-.433,.05,.049],[-.365,.046,.05],[-.312,.043,.054,-.005*e],[-.206,.068,.074,.017*e,-.012],[-.148,.078,.089,.02*e,-.021],[-.096,.072,.077,.015*e,-.014],[-.041,.06,.067,0,-.005],[.019,.059,.058,0,0,.82]],10,([g,x,m,u],_,v)=>[g,x+(v>2&&v<7?.014*Q(_*2+v*.59):0),m,u*(1+.067*xe(_*3+v*.4))]),St(p,r,[[-.055,.025,.019,-e*.005,.042,.78],[-.026,.051,.033,0,.047],[.01,.055,.032,0,.053],[.046,.041,.023,0,.052]],7),o&&St(p,an,[[-.437,.063,.063],[-.321,.062,.064],[-.179,.097,.098,0,-.013],[-.129,.1,.103,0,-.018]],12),s!=="low"&&S_(p,o,e)}).scale.set(t.leg,1,t.leg);let d=ue(c,0,-xs,0);return zn(d,"Footwear",p=>w_(p,r,e,o)).scale.set(t.leg*.83+.115,1,Math.sqrt(t.leg)),{hip:a,knee:c,foot:d,a:e}}var Zh=new Map;function Jh(i,e,t){let n=[i,e,t].join("/");if(Zh.has(n))return Zh.get(n);let s=64,r=384,o=Pn(842),a=[i,e].map(d=>new Ge(d).getRGB({},Ht)),l=new Uint8Array(s*r*4);for(let d=0;d<r;d++)for(let f=0;f<s;f++){let p=f/s,g=(d-309)/48,x=Math.abs(p-.5)+Math.abs(g-.5),m=0;g>=0&&g<1?t==="diamonds"?m=x<.38?1:0:t==="borderedDiamonds"?m=g<.14||g>.86||x<.36?1:0:m=g>.82||p<.13||p<.77&&g<.18||p>.64&&p<.77&&g<.64||p>.28&&p<.7&&g>.45&&g<.64||p>.28&&p<.41&&g>.29&&g<.61?1:0:t==="band"&&(g<-.22&&g>-.43||g>1.17&&g<1.26)&&(m=1);let{r:u,g:_,b:v}=a[m],y=t==="borderedDiamonds"?255:255-o()*34-(d+f)%2*14;l.set([u*y,_*y,v*y,255],4*(d*s+f))}let c=new Ii(l,s,r);c.colorSpace=Ht,c.wrapS=oi,c.generateMipmaps=!0,c.magFilter=en,c.minFilter=kn,c.needsUpdate=!0;let h=new Li({map:c,vertexColors:!0,roughness:.98,flatShading:t==="key"||t==="band",side:Bt});return Zh.set(n,h),h}function $d(i,e,t,n,s,r,o){let a=[],l=[],c=[],h=[];n.forEach((x,m)=>{for(let u=0;u<=t;u++){let[_,v,y,T]=o(u/t,x);if(a.push(_,v,y),l.push(T,T,T),c.push(u/t*r,x),m&&u){let S=m*(t+1)+u;h.push(S-t-2,S-1,S,S-t-2,S,S-t-1)}}});let d=new Gt;d.setIndex(h);let f=new rt(a,3);f.setUsage(Mh),d.setAttribute("position",f),d.setAttribute("color",new rt(l,3)),d.setAttribute("uv",new rt(c,2));let p=hi(i,d,s);p.name=e;let g=f.array.slice();return d.computeBoundingSphere(),d.boundingSphere.radius+=.39,{pos:f,rest:g,refresh(){f.needsUpdate=!0,(!s.flatShading||!d.attributes.normal)&&d.computeVertexNormals()}}}var nc=i=>i*i*(3-2*i),Jd=i=>Math.sign(i)*Math.abs(i)**.79;function Kd(i,{fit:e,colors:t,clothing:n}){let{hips:s,depth:r,waist:o,leg:a}=e,l=n.top==="bordered",c=l?.27:.216,h=[0,.095,.21,.33,.475,.62,.76,.88,1],{cloth:d,scarf:f}=t,p=l?"band":"key",g=[];function x(_){let v=_?Jh("#834326","#c08148","diamonds"):Jh(d,f,p),y=$d(i,_?"Apron":"Tunic hem",_?13:38,h,v,_?6:22,(T,S)=>{let A=_?(T-.5)*1.71:T*ut,C=.052*Q(9*A+2.31*S)+.028*xe(6*A-S)+.024*Q(15*A-S*3),b=1+C*(.62+.38*S),M=nc(ir((S-.09)*1.83)),P=o*1.035+(s*.53+a*.111+.016-o*1.035)*M+.013*S,L=r*(.946+.352*S),G=b*(_?1.086:1);return[Jd(Q(A))*P*G,.08-(c+.08)*S+.009*Q(3*A+1)*S,Jd(xe(A))*L*G,.53+.48*S+C*3.71]});g.push(y)}x(!1),n.top==="apron"&&x(!0);let m=NaN,u=NaN;return(_,v)=>{if(!(Math.abs(_-m)+Math.abs(v-u)<25e-5)){m=_,u=v;for(let y of g){let{rest:T,pos:S}=y;for(let A=0;A<T.length;A+=3){let C=T[A],b=T[A+1],M=T[A+2],P=M<0?-1:1,L=Math.max(0,P*_),G=Math.max(0,P*v),B=Math.max(L*nc(ir(.84-C/(s*1.27))),G*nc(ir(.84+C/(s*1.27)))),Y=ir((.056-b)/(.056+c)),D=Q(B),k=ir(Math.abs(M)/r),U=D*Y;S.array[A]=C*(1+.05*U),S.array[A+1]=b+U*k*(.63*Math.abs(M)+.343*c*D),S.array[A+2]=M+P*(U*(.079+c*.73)+.089*Math.max(0,a-1)*D*nc(ir((.069-b)/.057)))*Math.min(1,Math.abs(M)/(.54*r))}y.refresh()}}}}function jd(i,{fit:e,colors:t}){let{shoulder:n,depth:s}=e,r=Array.from({length:16},(l,c)=>c/15),o=Jh(t.scarf,t.cloth,"borderedDiamonds"),a=$d(i,"Mantle",36,r,o,16,(l,c)=>{let h=l*2-1,d=xe(h*14+.48*Q(c*3+h))+.34*Q(24*h+c),f=1-Math.exp(-c*19),p=n*(.66+.18*f+.17*c)+.092*c;return[h*p,.639-c*(.834-.072*h*h)+.009*d*c,-s*(1.056+.234*f-.179*h*h)-.052*c-.019*d*f,.8+.16*d+.086*c]});return(l,c,h,d)=>{let{pos:f,rest:p}=a;for(let g=0;g<r.length;g++){let x=r[g],m=x*x,u=.085+.23*c+.21*h+.048*Q(2.6*l-4*x)+.061*c*xe(d*2-4*x);for(let _=0;_<=36;_++){let v=(g*37+_)*3,y=Q(l*3+_*.34-x*4);f.array[v]=p[v]+m*(.031*Q(l*1.77-x*4)+c*.056*Q(d-3*x)),f.array[v+1]=p[v+1]+m*(u*u*.56+.012*y),f.array[v+2]=p[v+2]-m*(u+.039*y)}}a.refresh()}}function T_(i,{fit:e}){let{waist:t,depth:n}=e;St(i,ei,[[.066,t*1.108,n*1.031,0,0,.7],[.078,t*1.124,n*1.05],[.125,t*1.114,n*1.041],[.134,t*1.095,n*1.041,0,0,1.3]],18);let s=ue(i,-.012,.099,n*1.066,-.054);s.scale.setScalar(.834);for(let r of[-1,1])Ee(s,Qt,0,r*.029,0,.092,.011,.012),Ee(s,Qt,r*.042,0,0,.012,.059,.012),Ee(s,r>0?Oi:an,r*.071,0,-.009,.01,.062,.019);Ee(s,Oi,.024,0,.009,.044,.007,.008);for(let r=0;r<3;r++){let o=.46+.122*r;pe(i,Qt,Q(o)*t*1.124,.106,xe(o)*n*1.055,.0058)}}function E_(i,{fit:e,look:t}){let{waist:n,shoulder:s,depth:r}=e,o=n+.054,a=r*.741;for(let c of[-1,1]){let h=t.form&&c>0?.035:0,d=[[-s*.679,.59,r*.756],[-s*.51,.452,r*.994+h],[-s*.21,.361,r*1.14+h],[-.003,.298,r*1.15+h*.48],[n*.41,.223,r*1.126],[n*.748,.163,r*1.055],...c>0?[[o-.026,.122,a+.019],[o+.009,.087,a+.014]]:[[n*.952,.128,r*.58],[n*1.104,.108,r*.29],[n*1.122,.097,-r*.17],[o-.012,.074,-a+.032]]];Bi(i,an,d.map(([f,p,g],x)=>[-1,-.84,.84,1].map((m,u)=>[f+m*(x>5?.009:.021)*e.arm**.32,p+m*(x>5?.021:.014)*e.arm**.32,(g+(u===1||u===2?.017:.014)-(c<0?.019:0))*c,[.41,.94,.76,.35][u]])))}let l=ue(i,o,-.007,a,1.196);l.rotation.z=.19,l.scale.set(.744*e.arm**.37,1.072,.75*e.arm**.44);for(let c=-4;c<=4;c++)Ee(l,yt(an,1.71),c*.021,.011,.077-.017*Math.abs(c/4)**1.7,.009,.003,.004);for(let c of[-.024,.024])Ee(l,Qt,c,.119,.034,.005,.055,.008);for(let c of[.092,.147])Ee(l,Oi,0,c,.034,.051,.006,.008);Ee(l,an,0,.12,.027,.043,.062,.014),l.rotation.x=-.066,St(l,ei,[[-.104,.086,.038],[-.087,.121,.057],[.058,.117,.057],[.089,.105,.041]],10),St(l,an,[[-.013,.106,.048,0,.021,.7],[.012,.125,.057,0,.019],[.084,.121,.055,0,.016,1.12],[.101,.104,.044,0,.004]],10),Ee(l,ei,0,-.019,.076,.041,.11,.014),Ee(l,Qt,0,-.026,.084,.038,.031,.009),Ee(l,Oi,0,-.023,.088,.025,.014,.006);for(let c of[-1,1])pe(l,Qt,c*.089,.017,.058,.006)}function A_(i,{colors:e,fit:t,look:n,clothing:s}){let{cloth:r,skin:o}=e,{arm:a,waist:l,shoulder:c,depth:h,neck:d}=t;if(St(i,r,[[.081,l*.98,h*.964,0,0,.64],[.125,l*1.072,h*1.032,0,0,.66],[.158,l*1.18,h*1.11,0,0,1.045],[.198,l*1.092,h*1.074],[.248,l*1.039,h*1.035],[.341,c*.918,h*1.099,0,.01],[.424,c,h*1.126,0,n.form?.028:.008],[.512,c*1.036,h],[.572,c*.886,h*.836,0,-.003,.9],s.neck?[.612,.107,.101,0,-.002,.74]:[.608,.104*t.head,.09*t.head,0,-.006,.8]],18,([f,p,g,x],m,u,_)=>{let v=[0,0,1,.882,.81,.54,.36,.23,.3,0][u],y=Q(7*m+u*1.12)*.084+Q(5*m-u*.42)*.066;return[f*(1+v*y),p+v*(Q(m*3+u)*.026+xe(m*5)*.016),g*(1+v*y),x*(1+v*y*2.82)*(u===7?.7:u===6?.86:1)]}),St(i,o,[[.537,.102,.098,0,0,.71],[.608,.106*t.head,.092*t.head,0,-.006,.86],[.65+d,.085*t.head,.085*t.head,-.014,.013,.56],[.705+d,.08*t.head,.085*t.head,-.014,.014,.51]],12,([f,p,g,x],m,u)=>[f,p,g,x*(.91+.14*xe(4*m+u*.65))]),s.top==="apron"){let f=[[.086,l*.854,h*1.047],[.154,l*.921,h*1.117],[.251,l*.866,h*1.183],[.435,c*.55,h*1.157],[.473,c*.49,h*1.136]];Bi(i,an,f.map(([p,g,x])=>[-1,-.54,0,.54,1].map(m=>[m*g,p,x*(1-.285*m*m)+(p<.2?.006:n.form?.042:.014)])));for(let p of[-1,1])kt(i,ei,[[p*c*.475,.426,h*1.022+(n.form?.044:.018),.021,.009],[p*c*.52,.515,h*.935,.021,.008],[p*c*.55,.573,h*.71,.021,.008],[p*c*.56,.604,0,.021,.009],[p*c*.55,.573,-h*.75,.021,.009],[p*c*.52,.51,-h*.93,.021,.009],[p*c*.503,.404,-h*1.026,.021,.009],[p*l*.651,.251,-h*.91,.021,.009],[p*l*.722,.108,-h*.847,.021,.009]]),pe(i,Qt,p*c*.375,.447,h*.977+(n.form?.048:.029),.009)}}function C_(i,{fit:e,colors:t,clothing:n}){let{shoulder:s,depth:r}=e,{scarf:o}=t;St(i,yt(o,.92),[[.518,s*.79,r*1.07,0,-.015,.52],[.565,s*.941,r*1.194,0,-.012,.87],[.617,s*.901,r*1.183,0,-.015,.93],[.641,s*.74,r*1.052,0,-.006,1.06],[.642,.089*e.head,.094*e.head,0,-.002,.81]],20,([d,f,p,g],x,m)=>[d,f-.021*xe(x)+.009*Q(3*x+m*.5),p,g]);let a=n.neck==="sash"?.62:1,l=[[.63,.063,.01,.5],[.88,.153,.022,.61],[1,.169,.018,.74],[1.04,.133,.02,1.11],[.989,.109,.003,.86],[.968,.116,-.031,.52],[1.017,.079,-.04,.93],[.936,.049,-.04,1.16],[.834,.045,-.023,.82],[.821,.023,.018,.92],[.776,.005,.018,1.17],[.69,.003,.01,.79],[0,.032,0,.49],[0,.086,0,.47]].map(([d,f,p,g],x)=>Array.from({length:24},(m,u)=>{let _=u*ut/24,v=Q(_),y=xe(_),T=Math.max(0,y),S=Math.max(0,-y),A=Q(5*_+x*.31)*.029+.032*xe(3*_+x*.5),C=d*(1+A),M=.642+.041*v**6+.046*S+.014*Q(3*_+.25)+.009*xe(6*_)+p*v*T*1.43-f*a*(.376+.82*T**3),P=d?s*C*1.067:e.head*.078,L=d?r*C*(1.364+.063*T):e.head*.079;return[v*P,M,y*L,g*(.938+A*2)]}));if(nr(i,o,[...l,l[0]],{cap:!1}),n.neck==="shawl")for(let d of[-1,1])Bi(i,yt(o,d===1?.96:.68),[0,.17,.45,.78,1].map(f=>[-1,-.64,-.21,.25,.74,1].map((p,g)=>[s*(.731+f*.209)+(.009+.056*f)*p+d*.022*f,.563-f*(d===1?.185:.231)+.008*p,r*(1.024-.134*f)+.003+.063*Math.min(1,3*f)+f*(d*.018+.025*xe(6*p+.91*f)),[.73,1.09,.9,.64,.96,.77][g]])));let c=ue(i,s*.754,.563,r*1.082+.037,.747);pe(i,yt(o,.844),s*.674,.567,r*.924,.053,.045,.039,!0);let h=st(s/.29,.78,1.17);c.scale.set(h,h,h*.72),c.rotation.x=-.245,pe(c,ei,0,0,0,.054,.057,.024,!0),pe(c,Qt,0,0,.008,.049,.052,.025,!0),pe(c,Oi,-.004,.004,.018,.039,.041,.022,!0),pe(c,Qt,-.004,.002,.021,.033,.035,.022,!0);for(let d=0;d<10;d++)pe(c,Oi,.024*Q(d*ut/10),.024*xe(d*ut/10),.037,.003)}function Qd(i,e){let{clothing:t,colors:n,fit:s}=e;if(zn(i,t.top,o=>{A_(o,e),T_(o,e),t.bag&&E_(o,e),t.neck&&C_(o,e)}),t.neck==="mantle")return jd(i,e);if(!t.neck)return()=>{};let r=ue(i,s.shoulder*.55,.617,-s.depth*.99);return zn(r,"Scarf ends",o=>{for(let a of[1,-1]){let l=[0,.22,.63,.87,1].map(c=>[-1,-.64,-.18,.27,.74,1].map((h,d)=>[(.045+.013*c)*h-.057*c+a*.017*c,-c*(a===1?.224:.183)-.022*h*c,-.008-.082*c+.019*xe(h*6+c)+a*.012,d%2?.81:1]));Bi(o,yt(n.scarf,a>0?.71:1.04),l)}}),(o,a,l,c,h)=>{r.rotation.x=.068+.159*a+.241*l+.044*Q(o*3.2+c)*(.45+.55*a),r.rotation.z=.044*h*a}}var ic=1.483,sc=2.686,ep=10,Wt=(i,e,t)=>i+(e-i)*t,rc=i=>i*i*(3-2*i),Qo=i=>st(i,0,1),oc=(i,e,t)=>rc(Qo((i-e)/(t-e)));function R_(i,e,t){let n=Wt(.586*ic,.305*sc,e),s=n/t,r=Wt(.341,.309,e),o=Wt(.75,.637,e),a=Wt(-.199,-.079,e),l=.551/t-.096*e*(1-e),c=8*e,h,d,f;if(i<s){let p=i/s,g=Qo((i-l)/(s-l));h=a*(1-oc(p,0,.182))+o*rc(g)-c*(s-l)*g*g*(1-g);let x=h>0?.218:-.084;f=Vi*xe(h)+x*Q(h),d=r-i*t+x*(1-xe(h))+Vi*Q(h)}else{let p=(i-s)/(1-s),g=r-n+.218*(1-xe(o))+Vi*Q(o),x=r-.084*(1-xe(a))+Vi*Q(a),m=t*(1-s);d=Wt(g,x,rc(p))-m*p*(p-1)*(2*p-1);let u=(p*(1-p))**2,_=4.15*(2*p-1)+.38,v=23*p**14;d-=e*u*(_+v);let y=Vi*xe(o)+.218*Q(o),T=Vi*xe(a)-.084*Q(a);f=Wt(y,T,rc(p))+Wt(.041,.237,e)*Q(Oe*p)**2*(1.33-.97*p)+e*.078*Q(Oe*Qo((p-.625)/.375))**2,h=o+Wt(.044,.59,e)*Q(Oe*Qo(p*1.81))**2,h=Wt(h,a,oc(p,.21,.884));let S=c*(1-s)*p*(1-p)**8;h+=S,f+=S*(.218*xe(o)-Vi*Q(o)),d+=S*y}return{z:d,y:f,roll:h}}function I_(i,e){let t=st(Math.hypot(i,e),.08,zi+xs-1e-5),n=Math.acos(st((t*t+zi*zi-xs*xs)/(2*t*zi),-1,1)),s=Math.acos(st((t*t-zi*zi-xs*xs)/(2*zi*xs),-1,1)),r=-Math.atan2(e,i)-n;return{hip:r,knee:s,ankle:-r-s}}function tp({pelvis:i,torso:e,head:t,eyes:n,tail:s,arms:r,legs:o,drape:a,fit:l},c){let h=n.scale.y,{phase:d=.18,blend:f=0,run:p=0,raise:g=0}=c;return function(m,u,_=0,v=!1,y=!1){let T=(m+.28*Q(m*1.47)+15.6)%3.9;n.scale.y=h*(1-.97*oc(T,1.72,1.8)*(1-oc(T,1.81,1.939)));let S=u>0?_/u:0,A=1-Math.exp(-u*(S>.01?14:11));f+=(Qo(S/.84)-f)*A;let C=Wt(ic,sc,p);p+=(Number(v)-p)*(1-Math.exp(-ep*u)),g+=(Number(y)-g)*(1-Math.exp(-u*8));let b=Wt(ic,sc,p),M=v?sc:ic,P=(_+S*Math.log(b/C)/ep)/M;d=(d+P/l.height)%1;let L=f,G=p*L,B=1-L,Y=d*ut,D=Q(m*2.2),k=Q(Y-.162),U=xe(Y-.21),q=Wt(.078,.113,p)*U*L,N=Wt(.029,.014,p)*k*L+B*(.011+.004*Q(m*1.17)),W=Wt(.918+.0028*D,Wt(.875-.025*xe(2*Y-.37),.855-.027*xe(2*Y-1.41),p),L);for(let H of o){let{a:K}=H,ce=(d+(K===1?.5:0))%1,oe=R_(ce,p,b),Z=Wt(.032*K,oe.z,L)+Q(q)*H.hip.position.x,ee=Wt(Vi,oe.y,L),ve=-N+K*(B*(.045+l.arm*.058)-L*.014),De=W-ee,Ce=I_(Math.hypot(De,ve),Z),{hip:je,knee:ie,foot:R}=H;je.rotation.order="ZXY",je.rotation.set(Ce.hip,0,Math.atan2(ve,De)),ie.rotation.x=Ce.knee,R.rotation.set(Ce.ankle+oe.roll*L,K*(.069+.355*B)-q,-je.rotation.z)}i.position.set(N,W,0),i.rotation.y=q,e.rotation.set(.015+.061*L+.146*G+.008*D*B,-q*2.06-.041*B+.017*Q(m*1.04),-.022*k*L-.012*B),t.rotation.set(-.036-.131*B-.061*L-.109*G+.016*xe(m*1.94)*B,q*.945+.076*B*Q(m*.8)-.094*B,.201*B+.017*k*L),s(m,L,G,Y,k);for(let{a:H,joint:K,fore:ce,wrist:oe}of r){let Z=H*xe(Y-.3),ee=.38*L+.264*G,ve=l.arm>1.3?.39:l.arm<.75?.263:.307;K.rotation.set(.162+.023*L+.316*G-Z*ee,H*(-.092-.13*G),H*(ve+.02*B*D-.026*Z*L)),ce.rotation.set(-.324-.206*L-.801*G-.149*Z*L+.026*D*B,0,-H*(.04+.116*B)),oe.rotation.set(.037+.055*L*Z,H*.318,-H*(.057+.018*D)),H===-1&&g>.001&&(K.rotation.z=Wt(K.rotation.z,-1.1,g),K.rotation.x=Wt(K.rotation.x,-.42,g),ce.rotation.z=Wt(ce.rotation.z,-1.42+.21*Q(m*9),g))}Object.assign(c,{phase:d,blend:f,run:p,raise:g}),a(-o[0].hip.rotation.x,-o[1].hip.rotation.x)}}function Hi(i,e={},{ground:t=!0,motion:n={}}={}){let s=Wd(e),{fit:r}=s,o=ue(i),a=ue(o),l=ue(a),c=ue(l);a.scale.setScalar(r.height),c.scale.y=r.torso;let h=ue(c,-.014,.626+r.neck+.148*r.head,.031);h.scale.y=r.cranium;let d=ue(h);d.name="Lids",h.name="Head",h.userData.unit=r.head*.001,zn(h,"Portrait",u=>{Xd(u,s,d),qd(u,s)}),Qe(d);let f=Qd(c,s),p=Kd(l,s),g=[-1,1].map(u=>Yd(c,u,s)),x=[-1,1].map(u=>Zd(l,u,s));t&&Jr(o,0,.018,0,1.032,.559);let m=tp({pelvis:l,torso:c,head:h,eyes:d,arms:g,legs:x,drape:p,tail:f,fit:r},n);return m(0,0),{root:o,motion:n,animate:m,reachForward(u){for(let{a:_,joint:v,fore:y,wrist:T}of g)v.rotation.x=-.5*u,v.rotation.z=_*(.12-.36*u),y.rotation.x=-.32-.87*u,T.rotation.z=_*1.3*u},coverEars(u){for(let{a:_,joint:v,fore:y,wrist:T}of g){let S=Ze(0,-1,0),A=v.quaternion.clone(),C=A.clone().setFromUnitVectors(S,Ze(.165*_,-.022,.27).normalize()),b=A.clone().setFromUnitVectors(S,Ze(-.174*_,.174,-.173).normalize()),M=A.clone().setFromUnitVectors(S,Ze(-.29*_,.87,-.36).normalize());v.quaternion.slerp(C,u),y.quaternion.slerp(C.invert().multiply(b),u),T.quaternion.slerp(b.invert().multiply(M),u)}},height:r.height*(.92+c.scale.y*(h.position.y+r.head*.239)),sockets:{head:h,torso:c,pelvis:l,rightHand:g[0].wrist,leftHand:g[1].wrist,rightFoot:x[0].foot,leftFoot:x[1].foot}}}function np(){let i=new Ri,e=new Ui(-1,1,1,-1,.1,25),t=document.createElement("canvas");t.width=t.height=768;let n=t.getContext("2d"),s=n.createRadialGradient(301,270,19,330,328,612);s.addColorStop(0,"#f6e2d1"),s.addColorStop(.67,"#e5cab6"),s.addColorStop(1,"#c59e89"),n.fillStyle=s,n.fillRect(0,0,768,768),i.background=new Pi(t),i.background.colorSpace=Ht;let r=new $n("#fff0da",2.84);r.position.set(2.37,5.3,5.4),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-2.65,right:2.65,top:2.6,bottom:-2,near:1,far:15}),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-26e-5,r.shadow.normalBias=.0045;let o=new $n("#ffd39e",2.41);o.position.set(-3,4,-4),i.add(r,o,new Di("#f8f5ff","#f1b891",1.61));let a=new Mt(new Rn(16,16),new Uo({opacity:.222,color:"#744b32",depthWrite:!1}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a);let l=1,c=new Mt(new Ws(.439,.467,64),new Ft({color:11032366,side:Bt}));c.rotation.x=-Math.PI/2,c.scale.y=1.36,i.add(c);let h=1.29;function d(p){let g=e.left+p/innerWidth*(e.right-e.left),x=1+Math.round(g/h);if(x>=0&&x<=2)return x}function f(p,g,x,m,u){c.visible=u!==void 0,c.visible&&c.position.set((u-1)*h,.009,0);let _=innerWidth,v=innerHeight,y=document.getElementById("editor").getBoundingClientRect(),T=y.width>_*.74?_:y.left,S=document.getElementById("preview").getBoundingClientRect().top;l+=(1-Math.exp(-18*m))*(x-l);let A=Math.min(S/(g+.263),T/(c.visible?4.05:1.84))/l,C=st(1-l,0,.74)*g*.522,b=g*.5+C;e.left=-.5*T/A,e.right=e.left+_/A,e.top=S*.5/A,e.bottom=e.top-v/A,e.position.set(0,b+.478,6),e.lookAt(Ze(0,b,0)),e.updateProjectionMatrix(),p.render(i,e)}return{scene:i,render:f,spacing:h,pickBuild:d}}function $h(i,e){let t=ue(i);pe(t,e,0,0,0,.061,.086,.183,!0),pe(t,"#ffe8ad",0,-.028,.024,.058,.066,.146);for(let n of[-1,1])pe(t,"#253541",n*.048,.02,.09,.012),pe(t,e,0,.037*n,-.184,.029,.04,.074).rotation.x=.68*n;return Qe(t)}function P_(i,e){let t=[];for(let[r,o]of Object.entries(Ot)){let[a,l]=o.point,c=ue(i,a,0,l);e(r,c,{name:o.name,verb:"Fish",landing:o.landing,examine:pt[o.catch].name+" water. Watch for the gull."},["fish"]);let h=new Ft({color:12515565}),d=[0,1].map(()=>{let g=new Mt(new Do(.68,.016,5,48),h);return g.rotation.x=-Oe/2,c.add(g),g}),f=new Mt(new Gs(.72,26),new Ft({visible:!1}));f.rotation.x=-Oe/2,c.add(f);let p=["#3a90a8","#ec9357","#84c7be"].map(g=>$h(c,g));t.push((g,x)=>{c.position.y=tc(a,l,g)+.055,h.color.set(x===r?16771236:11725795),d.forEach((m,u)=>{let _=(.46*g+.5*u)%1;m.scale.setScalar(.42+_*.78),m.position.y=.046*(1-_)}),p.forEach((m,u)=>{let _=g*1.9+u*2.08;m.position.set(.42*Q(_),.26*Math.max(0,Q(_*1.5))-.059,-.39*xe(_)),m.rotation.set(-.65*xe(_*1.5),Oe/2-_,0,"YXZ")})})}let n=ue(i);pe(n,"#fff4d8",0,0,0,.084,.089,.21,!0),pe(n,"#fffeef",0,.067,.154,.073,.071,.088,!0),ft(n,"#e5952f",[0,.064,.228],[0,.05,.299],.03,.004),Qe(n);let s=[-1,1].map(r=>{let o=ue(n);return ft(o,"#efe9d5",[0,0,0],[r*.22,.08,0],.076,.045),ft(o,"#45424a",[r*.22,.08,0],[r*.46,.02,-.108],.05,.001),Qe(o)});return(r,o)=>{let a=ji(o),[l,c]=Ot[a].point;t.forEach(h=>h(r,a)),n.position.set(l+.59*Q(r*1.7),.65+.16*Q(r*2.5),c+.59*xe(r*1.7)),n.rotation.y=Oe/2+r*1.7,s.forEach((h,d)=>h.rotation.z=(d?1:-1)*(.3+.56*Q(8*r)))}}function L_(i,e,t){let r=ue(i,-2.94,0,-1.07);Ve(r,"#87634f",0,.19,0,.395,.38,.47,14),Ve(r,"#502e21",0,.383,0,.415,.035);for(let a=0;a<16;a++){let l=ut*a/16;Ee(r,["#c87e54","#aa5534","#dc9263"][a%3],Q(l)*.443,.409,xe(l)*.443,.167,.125,.109).rotation.y=l,pe(r,a%2?"#b44220":"#f18d22",Q(l)*.246,.411,xe(l)*.246,.1,.073,.1)}for(let a=-3;a<=3;a++)Ee(r,"#3e3030",a*.101,.52,0,.022,.024,.99-Math.abs(a)*.067);for(let a of[-1,1])Ee(r,"#58433b",0,.506,a*.307,.786,.035,.031);Qe(r),Jr(r,0,.017,0,1.7);let o=Array.from({length:7},(a,l)=>{let c=new Mt(new Lo(.077,.32,5),new Ft({color:l%2?16764488:16742179}));return c.position.set(.234*Q(4*l),.546,.194*xe(4*l)),r.add(c),c});return e("hearth",r,{name:"Quayside grill",verb:"Cook at",landing:[-2.04,-.94],examine:"Still hot. By long custom, the last cook cleans it."},["cook"]),t.push([-2.94,-1.07,.53]),a=>o.forEach((l,c)=>{l.scale.y=.73+.34*Q(a*7+c*12)+.22*xe(a*13+c),l.position.y=.39+.152*l.scale.y,l.rotation.z=.19*xe(a*7+c)})}function D_(i,e){let t=ue(i,-1.83,0,3.44);Ve(t,"#b84f31",0,.081,0,.128,.142,.23),Ve(t,"#ffd487",0,.16,0,.235,.033),Ve(t,"#77351d",0,.18,0,.198,.01),Qe(t);let n=$h(t,"#70a7b2");n.position.y=.218,n.rotation.y=.88,e("bowl",t,{name:"The cat\u2019s bowl",verb:"Feed at",landing:[-1.25,3.33],examine:"An old soup bowl. Someone\u2019s scratched a fish into the bottom."},["feed"]);let s=ue(i,-3.21,0,3.97);for(let o=0;o<3;o++)ft(s,"#7d4a2c",[Q(o*2.1)*.213,0,xe(o*2.1)*.213],[Q(o*2.1)*.149,.427,xe(o*2.1)*.149],.037);Ve(s,"#b7773d",0,.441,0,.274,.074),Qe(s);let r=ue(i,-2.62,0,2.917);pe(r,"#b76132",0,.17,0,.187,.199,.187,!0),Ve(r,"#f4bb76",0,.337,0,.111,.049,.136),Ve(r,"#986034",0,.365,0,.121,.01);for(let o=0;o<6;o++)Ve(r,"#ffce54",Q(4*o)*.053,.381+o*.004,xe(4*o)*.071,.033,.011);return Qe(r),o=>{n.visible=["jar","hired"].includes(o.breakfast),s.visible=o.breakfast==="hired",r.visible=o.breakfast==="jar"}}function U_(i,e){let t=ue();pe(t,"#ae6330",0,.131,0,.173,.152,.173,!0),Ve(t,"#e9b15e",0,.28,0,.057,.082,.12),Ve(t,"#664129",0,.244,0,.081,.031),Ve(t,"#f4c25f",0,.326,0,.096,.016),Qe(t);let n=Array.from({length:28},(s,r)=>{let o=t.clone();return i.add(o),o.visible=!1,e("drop"+r,o,{verb:"Take",index:r,reach:.64},["pickup"])});return s=>n.forEach((r,o)=>{let a=s.ground[o];if(r.root.visible=!!a,!a)return;let l=pt[a.id];r.name=l.name+(a.qty>1?" \xD7 "+a.qty:""),r.examine=l.about,r.point=a.point.slice(),r.root.position.set(r.point[0],.05*(o%4),r.point[1])})}function N_(i){let e=Ze(0,1,0);function t(h,d,f){let p=f.clone().sub(d);h.position.copy(d),h.scale.y=p.length(),h.quaternion.setFromUnitVectors(e,p.normalize())}let n=ue(i),s=ue(i),r=ue(i);Ve(n,"#bc823d",0,.47,0,.021,1.16,.008);for(let h=0;h<4;h++)Ve(n,"#483429",0,.23*h,0,.023-h*.003,.026);Ve(s,"#ffedb8",0,.5,0,.005,1),Ve(r,"#794122",0,.5,0,.014,1),Qe(n),Qe(s),Qe(r);let o=ue(i);pe(o,"#be3e29",0,.02,0,.057,.098,.057),Ve(o,"#fff2c2",0,.04,0,.059,.04),Qe(o);let a=$h(i,"#ee9859"),l=ue(i);ft(l,"#93562c",[0,0,-.225],[0,0,.225],.01);for(let h=-1;h<=1;h++)pe(l,"#d45c3d",0,0,.114*h,.073,.059,.054,!0),Ve(l,"#f7a163",0,.036,.114*h,.054,.027,.061,9);Qe(l);let c=ue(i);for(let h=0;h<12;h++){let d=ut*h/12,f=p=>[.43*Q(p),0,.43*xe(p)];ft(c,"#e9c185",f(d),f(d+ut/12),.013),ft(c,"#e1d0a7",[0,.24,0],f(d),.006),ft(c,"#e1d0a7",f(d),f(d+ut/3),.005),pe(c,"#754d34",...f(d),.026)}return Qe(c),(h,d,f,p)=>{let g=!!d?.spot;if(n.visible=g&&d.tool==="rod",c.visible=g&&d.tool==="net",s.visible=g,o.visible=g&&!c.visible,r.visible=!!d&&!g,l.visible=d?.dish==="skewer",a.visible=r.visible&&!l.visible,!d)return;let x=Math.max(0,1-6*Math.min(1-p,p))**2;h.reachForward(.66+.24*x+.032*Q(f*4));let m=h.sockets.rightHand.getWorldPosition(Ze());if(g){let[u,_]=Ot[d.spot].point,v=Ze(u+.12*Q(f),tc(u,_,f)+.041,_+.109*xe(f)),y=m;if(n.visible&&(y=m.clone().lerp(v,.68),y.y=m.y+.34+x*.49,t(n,m,y)),v.lerp(y,x*.84),c.visible){let T=1-.74*x;c.scale.set(T,1,T),c.position.copy(v),c.position.y-=.02+.17*x,v.y=c.position.y+.24}o.position.copy(v),t(s,y,v)}else{let u=Ze(-2.94,.667+x*.164,-1.07);t(r,m,u);let _=l.visible?l:a;_.position.copy(u),_.rotation.set(f*2,Oe/2,.14)}}}function ip(i,e,t,n){let s=P_(i,e),r=L_(i,e,n),o=N_(i),a=D_(i,e),l=U_(i,e);for(let d of["fruit","fish"])t.get(d).verbs.unshift("trade");t.get("counter").verbs.push("trade");let c=t.get("cat"),h=c.examine;return{fed:!1,sync(d){a(d),l(d),this.fed=["jar","hired"].includes(d.breakfast),c.examine=this.fed?"He checks the bowl for a second sardine. Then he checks again.":h},update(d,f,p,g,x){s(d,f.tick),r(d),o(p,g,d,x)}}}var Gi="#efd6ad",ni="#cf9852",ac="#b33421",ti="#ffd071",ys="#713e2c",_s="#256461",sp=-1.12,rp=-2.52,sr=i=>i*i*(3-2*i);function F_(i,e,t,n){let s=ue(i,sp,0,rp);for(let a of[-1.8,1.8]){e.push([a+sp,rp,.59]);for(let[l,c,h,d]of[[.12,.82,.24,ni],[.31,.69,.15,Gi],[.48,.56,.2,_s],[2.72,.55,.13,_s],[2.84,.68,.13,Gi],[2.94,.79,.09,ni]])Ee(s,d,a,l,0,c,h,c);Ve(s,Gi,a,1.6,0,.286,2.17,.238,12);for(let l=0;l<12;l++){let c=l*Oe/6;ft(s,"#ffeac6",[a+.267*xe(c),.57,.267*Q(c)],[a+.226*xe(c),2.66,.226*Q(c)],.03,.024)}for(let l of[.59,.66,2.56,2.65])Ve(s,ni,a,l,0,l<1?.3:.265,.055)}for(let a=-6;a<=6;a++){let l=a*.156,c=a===0;Ee(s,c?ni:a%2?"#e5be91":Gi,1.99*Q(l),1.78+1.99*xe(l),0,.324,c?.63:.421,c?.68:.54).rotation.z=-l}Ee(s,ys,0,3.04,0,4,.116,.27),Ee(s,_s,0,3.14,0,4.12,.098,.33),Ee(s,ti,0,3.16,.17,4.1,.025,.022),pe(s,_s,0,3.78,.36,.226,.226,.047,!0);for(let a of[-1,1])for(let l=0;l<3;l++)pe(s,ti,a*(.19+l*.069),3.77+l*.063,.39,.129,.037,.026).rotation.z=a*.38;Ee(s,ti,0,3.78,.417,.145,.145,.026).rotation.z=Oe/4,Qe(s);let r=[];for(let a=0;a<4;a++){let l=(a-1.5)*.685,c=ue(s,l,3.04,.09);Ve(c,ys,0,-.163,0,.019,.33),pe(c,ti,0,-.28,0,.066),Zr(c,"#c77626",[[-.66,.207],[-.595,.174],[-.56,.145],[-.37,.114],[-.326,.064]],16);for(let f of[-.64,-.6,-.389])Ve(c,ti,0,f,0,f<-.62?.22:f<-.5?.185:.126,.027);Ve(c,ys,0,-.665,0,.182,.02),pe(c,ni,0,-.703,0,.056),Qe(c);let h=ue(c);Ve(h,ac,0,-.871,0,.018,.335),Ve(h,ac,0,-1.05,0,.057,.142,.028),pe(h,ti,0,-.97,0,.049),Qe(h);let d=ue(s,l,2.52,.09);for(let f of[-.03,.033])Ve(d,_s,0,f,0,.17,.066);Ee(d,ti,0,0,.175,.076,.076,.02).rotation.z=Oe/4,Qe(d),r.push({pendulum:c,wrap:d,cord:h})}let o=n("arch",s,{name:"West arch",examine:"Four bronze bells. Each cord runs through the eyes of the bells beside it.",verb:"Check",landing:[-.24,-1.13],lines:["A salt-stiff cord hangs from each bell. Someone has tied a red tassel to the end."]},["inspect"],{bounds:new An().setFromObject(s)});return t.push(o),r}function k_(i,e,t){let n=ue(i,-1.44,0,-4.94);e.push([-1.44,-4.94,.83,.47]);for(let[r,o,a,l]of[[.1,1.5,.2,ni],[.58,1.19,.78,_s],[1,1.38,.11,ni],[1.1,1.48,.12,Gi]])Ee(n,l,0,r,0,o,a,.61);Ee(n,ti,0,.58,.32,.26,.26,.02).rotation.z=Oe/4,Ve(n,Gi,0,1.35,0,.21,.375,.26),pe(n,Gi,0,1.64,0,.221,.261,.209,!0),pe(n,ni,0,1.815,0,.36,.095,.28,!0),pe(n,ti,0,1.91,0,.19,.12,.18);let s=[];for(let r of[-1,1])pe(n,Gi,r*.247,1.94,0,.055,.18,.064).rotation.z=-r*.62,pe(n,ys,r*.077,1.65,.19,.024,.018,.016),pe(n,ac,r*.52,1.22,.09,.163,.086,.147);Qe(n);for(let r of[-1,1]){let o=ue(n,r*.52,1.31,.09);pe(o,"#ff9d25",0,.081,0,.066,.168,.065),pe(o,"#fff39b",0,.047,.043,.047,.11,.046),Qe(o),o.children[0].material=new Ft({vertexColors:!0}),s.push(o)}return t("hermes",n,{name:"Hermes of the market",examine:"Two oil lamps burn at the feet of a small, winged god.",verb:"Read",lines:["Ask in a whisper. Cover your ears. Beyond the arch the first voice you hear is mine."]},["inspect"],{landing:[-2.43,-4.57]}),s}function O_(i,e,t){let n=ue(i,1.08,0,7.27,Oe);e.push([1.08,7.27,1.63,.54]),Ee(n,ys,0,.51,0,2.62,1,.52);for(let s=-6;s<=6;s++)Ee(n,s%2?"#9f5935":"#b16a37",s*.2,.51,.26,.185,.97,.046);Ee(n,ni,0,1.04,0,2.82,.099,.644);for(let s of[-1.24,1.24]){Ve(n,ys,s,1.46,0,.061,2.92),pe(n,ti,s,2.94,0,.1);for(let r of[.16,.84,2.48])Ve(n,ni,s,r,0,.081,.08)}for(let s=-6;s<=6;s++){let r=s%2?_s:Gi;Ee(n,r,s*.234,2.68,-.294,.236,.07,1.87).rotation.x=.254,Ee(n,r,s*.234,2.34,.61,.235,.239,.045),pe(n,r,s*.234,2.222,.61,.118,.098,.025)}for(let s of[-.99,-.73,.58,.9]){let r=ue(n,s,1.1,.04);Zr(r,s<0?ac:_s,[[0,.078],[.18,.137],[.24,.06],[.31,.061]]),Ve(r,ti,0,.31,0,.076,.032)}for(let s=0;s<14;s++)pe(n,s%2?"#683858":"#953752",-.483+.113*xe(s*4),1.141+.057*Q(s),.098+.095*Q(s*3),.055);Qe(n),t("counter",n,{name:"Wine bar",examine:"A notice on the counter reads \u2018Lease to let. See Damaris.\u2019",verb:"Inspect",landing:[1.16,6.35],lines:["Two cups on the counter. One\u2019s still warm."]},["inspect"])}function op(i,e,t,n,s){let r=F_(i,e,t,n),o=k_(i,e,n);O_(i,e,n);let a=Hi(i,{build:0,style:0,outfit:1,hair:1,cloth:5,beard:0});a.root.scale.setScalar(.61),a.sockets.head.scale.setScalar(1.29),a.root.position.set(1.89,0,-.74),a.root.rotation.y=-1.54;let l=ue(i,1.39,.85,-.75);Ve(l,ni,0,0,0,.113,.161,.25);for(let m=0;m<12;m++)pe(l,"#90334d",.148*xe(m*2),.099+m*.005,.15*Q(m*2),.073);Qe(l);let c=ue(l);for(let m of[-.107,.107])for(let u of[-1,1])ft(c,ys,[m,-.85,u*.17],[m,-.055,-u*.119],.031);Ve(c,ys,0,-.036,0,.226,.063),Qe(c);let h=ue(l);for(let m of[-.036,.047])pe(h,"#743557",m,0,0,.055,.069,.055,!0);Qe(h);let d=m=>s.get(m);function f(m,u,_,v){let y=d(m);y.x=u,y.z=_,y.yaw=v,y.point=[u,_],y.root.position.set(u,0,_),y.root.rotation.y=v}function p(m){let u=["sale","signed"].includes(m.stage),_=m.stage==="lease",v=Zt[m.stage];d("arch").verb=["ready","bells"].includes(m.stage)?"Tend":"Check",d("Bion").role=v?.role??"Quay porter",d("Bion").landing=u?[.31,6.33]:null,d("Damaris").landing=v?null:[1.16,6.35],f("Damaris",...v?[-2.43,-3.99,-1.27]:[1.12,8.08,Oe]),d("Doros").root.visible=!0,d("Nikos").glance=0,d("Nikos").directed=!1,f("Bion",...u?[.33,8.02,Oe]:v?[-3.68,-3.94,1.25]:[1.48,-2.64,-.53]),f("Nikos",..._?[2.36,6.32,-2]:v?[-5.013,-4.719,.9]:["public","figs"].includes(m.stage)?[-1.33,-1.34,1.2]:[-1.27,-3.91,Oe]);let y=["public","figs"].includes(m.stage);f("Ione",...y?[1.05,-.74,1.57]:[6.01,4.326,-2.479]),l.visible=a.root.visible=y,d("counter").examine=u?"The notice about the lease is gone. Someone has put out two clean cups.":"A faded price list is nailed to the counter.",d("Damaris").role=v?"Former landlady":"Landlady",d("counter").verb=_?"Witness lease at":u?"Visit":"Inspect",d("counter").landing=u?[.31,6.33]:[1.16,6.35]}function g(m,u){let _=d("Nikos"),v=_.root.position;_.directed=!0,d("Doros").root.visible=!1;let y=st((m-1.15)/2.44,0,1),T=st((m-.28)/.83,0,1),S=-3.91+2.57*sr(y);_.root.rotation.y=Oe*(1-sr(T))+1.2*sr(st((m-3.49)/.83,0,1)),_.animate(m,u,Math.abs(S-v.z)),v.z=S,_.point[1]=S,_.coverEars(sr(st(m/.8,0,1))*(1-sr(st((m-3.5)/.62,0,1))));let A=d("Ione");A.root.visible=l.visible=a.root.visible=!0,A.root.position.set(1.05,0,-.74),A.point[0]=1.05,A.point[1]=-.74,A.root.rotation.y=1.57,a.animate(m,u,0);let C=sr(st((m-1.6)/.85,0,1)),b=sr(st((m-3.1)/1.15,0,1));a.reachForward(1-C*.74+b*.42),A.reachForward(.15+b*.72),h.position.set(.26*(1-C)+.09*b,.17+.094*b-.154*(1-C),.072),A.sockets.head.rotation.x=.25,a.sockets.head.rotation.x=-.19}function x(m,u,_){for(let v of o)v.scale.y=1+.11*Q(m*13+v.position.x);r.forEach(({pendulum:v,wrap:y,cord:T},S)=>{let A=!!(_&1<<S);y.visible=!A,v.rotation.z=A?.19*Q(m*4.7+S*2):0,T.visible=A})}return{arrange:p,procession:g,animate:x,bells:r}}var ap="#32303a",lc="#9e422d",rr="#f0d19b";function lp(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s);let r=new Pi(n);return r.colorSpace=Ht,r.anisotropy=4,new Li({map:r,transparent:!0,roughness:1,depthWrite:!1})}function B_(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,1),i.fillStyle=ap,i.strokeStyle=ap,i.lineWidth=10,i.lineCap="round";let s=new Path2D("M -9 -55 L 13 -55 L 8 -15 L 26 8 L -21 8 L -8 -15 Z M -9 -54 L -6 -69 L 4 -69 L 4 -54 M -11 -68 Q -14 -86 9 -83 L 15 -71 L 11 -71 L 10 -64 Z");i.fill(s),i.stroke(new Path2D("M -8 5 L -18 35 L -39 54 L -32 56 M 11 4 L 29 22 L 27 56 L 36 56 M -6 -48 L -29 -37 L -33 -69 M 6 -48 L 31 -30 L 46 -50")),i.fill(new Path2D("M 35 -70 L 35 -64 Q 8 -63 39 -25 L 33 -22 L 55 -22 L 49 -25 Q 80 -63 53 -64 L 53 -70 Z")),i.strokeStyle=rr,i.lineWidth=2,i.stroke(new Path2D("M -18 3 L 20 3 M 31 -49 L 58 -49 M 5 -75 L 8 -75")),i.restore()}function cp(i,e,t,n,s){let r=lp(1024,256,o=>{o.fillStyle=lc,o.fillRect(0,208,1024,46),o.fillStyle=rr;for(let a=0;a<20;a++)o.save(),o.translate(a*52,212),o.fill(new Path2D("M0 0 H47 V36 H12 V14 H31 V22 H21 V28 H38 V8 H7 V36 H0 Z")),o.restore();for(let a=0;a<7;a++)B_(o,64+a*146,123,a<4?1:-1)});hi(i,new Rn(s,s/4),r,e,t,n).castShadow=!1}function hp(i,e,t){let n=lp(768,768,r=>{r.translate(384,384);let o=(l,c)=>{r.fillStyle=c,r.beginPath(),r.arc(0,0,l,0,ut),r.fill()};o(382,lc),o(373,rr),o(364,lc),o(293,rr),o(281,lc),o(274,rr),r.fillStyle=rr;for(let l=0;l<28;l++)r.rotate(ut/28),r.fill(new Path2D("M -35 302 H 34 V 355 H -16 V 322 H 9 V 333 H -5 V 344 H 22 V 313 H -24 V 355 H -35 Z"));for(let l=0;l<2;l++)r.rotate(Oe),r.fillStyle="#344256",r.fill(new Path2D("M -203 10 Q -137 -54 -70 -68 Q 30 -113 95 -58 L 147 -91 L 128 -51 Q 168 -47 217 40 Q 158 -8 66 -9 Q 49 25 2 34 L 17 -5 Q -70 7 -124 7 L -168 3 L -201 21 Z M 187 16 Q 230 -5 246 14 L 213 35 L 207 78 L 182 42 Z")),r.fillStyle=rr,r.fillRect(-137,-18,9,8),r.translate(0,116);r.resetTransform();let a=Pn(53);for(let l=0;l<768;l+=8)for(let c=0;c<768;c+=8)r.fillStyle=a()>.5?"#ffffff14":"#602b0619",r.fillRect(l,c,8,8),r.fillStyle="#9e83665c",r.fillRect(l,c,1,8),r.fillRect(l,c,8,1)}),s=hi(i,new Gs(1.88,72),n,e,.011,t);return s.rotation.x=-Oe/2,s.castShadow=!1,s}function up(i){let e=Pn(),t=new Uint8Array(256*256);for(let s=0;s<t.length;s++)t[s]=e()*255;let n=new Ii(t,256,256,zo);n.magFilter=en,n.minFilter=fh,n.generateMipmaps=!0,n.wrapS=n.wrapT=oi,n.needsUpdate=!0,i.onBeforeCompile=s=>{s.uniforms.sand={value:n},s.vertexShader=`varying vec3 local;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 local=position;`),s.fragmentShader=`varying vec3 local; uniform sampler2D sand;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 q=local.xz+local.y*vec2(.64,1.);
 float freckles=texture2D(sand,q*.431).r*.13+texture2D(sand,q*.086).r*.095+texture2D(sand,q*.014).r*.082;
 diffuseColor.rgb*=.85+freckles;`)}}var Kh={Thaleia:{role:"Fishmonger",examine:"She can gut a mullet without breaking eye contact. You look away first.",opening:"Give him a moment. I need those scales.",replies:[["What does the cat weigh?","If you go by what he tells them at the fruit stall, he\u2019s wasting away. Eight pounds of skin and bone."],["Is he yours?","My father\u2019s. Dad died last winter. I carried on giving the cat the first sardine off the boat. Took me a month to get the whistle right."],["What can I get for one obol?","A sandworm. Five for a sardine. Or sit down at the pier with a bit of line and see which of us gets the better deal."]]},Damaris:{role:"Landlady",examine:"Her traveling bag is tucked under the counter. The good cups are already packed.",opening:"Mind your feet. That bag\u2019s going to Rhodes.",replies:[["Are you going with it?","Depends how long my son takes to write back. I told him I\u2019d be staying a week. Let him get used to that first."]]},Doros:{role:"Clerk of weights",examine:"Twelve little scratches on his tablet. A thirteenth, very faint, that he\u2019s rubbed out.",opening:"I count fish for the city. She keeps selling them before I finish.",replies:[["Does the cat count?","Only up to three, if the business with the baskets is anything to go by."],["Have you tried counting the money?","I suggested that in spring. They sent a man to count me."]]},Nikos:{role:"Boatman",examine:"Salt has worked its way into every seam. So has the smell of oranges.",opening:"Take the skiff out if you like. Bring back at least as much boat as you borrowed.",replies:[["Why the oranges?","My wife peels one here every morning. Says the smell gets rid of the fish. I tell her it works. I like the company."],["What\u2019s it called?","The Other Woman. My wife named her. Put it on the bill of sale and made me sign twice."]]},Lysias:{role:"Revenue officer",examine:"His good sandals are already pointing towards home.",opening:"The tax office is closed for a religious holiday.",replies:[["Which god?","Whichever one lets us go home early."],["I\u2019ve come to pay.","A short holiday. Possibly over. What have you got?"],["I\u2019m due a refund.","A period of mourning has just begun."]]},Ione:{role:"Fruit seller",examine:"Purple thumbs. A single grape tucked behind one ear.",opening:"A satyr ate half the grapes. He left a very nice review.",replies:[["What did he say?","\u2018A fine, dry finish.\u2019 That was the wicker basket."],["The grape behind your ear\u2026","For my little girl. We play a game where she finds it and I have to be surprised. She\u2019s fourteen now. We still play."]]},Myrto:{role:"Keeper of the spring",examine:"There\u2019s a dry patch on the rim of the fountain exactly the shape of her elbow.",opening:"One obol for a wish. Two if you want her to keep it to herself.",replies:[["Who\u2019s listening?","The spring has a nymph. The dolphin\u2019s just the mouthpiece. Watch his little face when someone asks for a bigger one."],["What do people wish for?","In the morning, money. In the evening, someone to come home. By dark they\u2019re usually willing to swap."]]},Bion:{role:"Quay porter",examine:"He\u2019s worn a path in the stone between two places he\u2019d rather not be.",opening:"Give me a moment, will you?",replies:[["Where\u2019s the wine bar?","At the far end of the market. Green awning, just past the fruit stall."]]},Kore:{role:"Net mender",examine:"A knot in each end of her belt, in case she forgets. She\u2019s forgotten what.",opening:"My brother\u2019s been fishing for three days. So far he\u2019s caught a sandal.",replies:[["Just the one?","He\u2019s gone back for its mate. Says he knows where the shoal is."],["Was it any good?","Beautiful leather. Little wings at the heel. I told him to put it back before somebody comes looking."]]},cat:{name:"Harbor cat",role:"On the scales",examine:"A trace of blue on the left ear. A sardine in remarkably poor health.",opening:"The cat has declined to comment.",replies:[["Fish?","The cat sets down the sardine, very deliberately, on your foot."],["Who painted your ear?","He rubs his cheek against your shin. You now have a little blue mark, too."]]}},jh={fountain:{name:"Dolphin fountain",verb:"Listen to",reach:1.96,solid:!0,examine:"The bronze is green except for the nose, polished bright by a thousand hopeful thumbs.",lines:["Beneath the splash of water, a woman whispers, \u201CI said a little bigger.\u201D","You hear a coin hit the bottom. A moment later, someone down there says, \u201COw.\u201D","For a moment the water falls upwards. Myrto carries on picking at her thumbnail."]},fish:{name:"Fish stall",verb:"Inspect",landing:[-2.16,.54],examine:"The price of sardines has been scratched out so often you can see daylight through the board.",lines:["One little tray under the counter is marked \u2018Losses\u2019. It\u2019s lined with a folded blanket."]},fruit:{name:"Fruit stall",verb:"Inspect",landing:[5.05,4.31],examine:"Figs at the front, suspiciously round apples at the back.",lines:["A notice reads \u2018No credit. No exceptions.\u2019 Below it, in a child\u2019s hand, \u2018Mum owes me two figs.\u2019"]},tree:{name:"Olive tree",examine:"Cloth strips tied to a low branch. Someone\u2019s written the name of a ship on each one."},house:{name:"Harbor house",examine:"Through an open shutter you hear a couple arguing in whispers. They stop when you do."},pot:{name:"Amphora",examine:"There\u2019s a hairline crack in the clay. Someone has mended it with the pitch they use on boats."},flowers:{name:"Bougainvillea",examine:"All that trouble to grow a flower the size of a fingernail. The pink bits are leaves."},crate:{name:"Cargo crate",examine:"\u2018This way up\u2019 is stamped on three different sides."},mosaic:{name:"Dolphin mosaic",examine:"Two dolphins chasing each other round the market. Neither has gained an inch since the founding of the city."},boat:{name:"Nikos\u2019s skiff",verb:"Board",examine:"The name on the stern has been painted over twice. You can still make out \u2018The Other Woman\u2019."}};var or="#ebc899",fp="#b73d29",Qh="#ca603b",fi="#fff0c6",bs="#70402b",vs="#bd7b44",Kr="#975731",dp="#45281f",cc="#2e3b40",ea="#e4a039";var Dt=Pn(16);function Wi(i){return i[Math.floor(Dt()*i.length)]}function z_(i,e,t,n,s){let r=ue(i,e,t,n,Dt()*ut);r.scale.setScalar(s),Zr(r,Wi([Qh,"#dd8145","#d89353"]),[[0,.48],[.16,.53],[1.3,1],[1.69,.98],[2.01,.51],[2.31,.5]],13);for(let[o,a,l]of[[.19,.59,.12],[1.4,1.014,.19],[1.65,1,.052],[1.98,.62,.08],[2.32,.61,.137]])Ve(r,cc,0,o,0,a,l,a,13);Ve(r,dp,0,2.391,0,.48,.01);for(let o of[-1,1])ui(r,Qh,[[.46*o,2.2,0],[.89*o,2.19,0],[1.08*o,1.99,0],[.938*o,1.63,0]],.095)}function V_(i,e,t,n,s=.86){let r=ue(i,e,t,n,(Dt()-.5)*.32);Ee(r,bs,0,s/2,0,s,s,s);for(let o=0;o<5;o++)Ee(r,vs,(o-2)*s/5,s,0,s*.19,.026,s);for(let o=0;o<4;o++){let a=ue(r,0,s/2,0,o*Oe/2);for(let l=0;l<5;l++)Ee(a,l%2?Kr:"#a56a37",(l-2)*s/5,0,.505*s,s*.19,s,.023);for(let l of[-1,1])Ee(a,vs,l*.448*s,0,.528*s,.084*s,s,.05),Ee(a,vs,0,.448*s*l,.53*s,.84*s,.104*s,.05);Ee(a,vs,0,0,.547*s,.09*s,s*1.08,.048).rotation.z=.78}}function H_(i,e,t,n,s=1){for(let r=0;r<72;r++){let o=Dt()*ut,a=Dt()*.56*s,l=Dt()*.46*s;pe(i,Wi(["#963651","#da2465","#eb4183","#f87d99","#82903e","#606b2d"]),e+a*Q(o),t+l,n+a*xe(o),s*(.062+Dt()*.085))}}function G_(i,e,t,n){let s=ue(i,e,0,t);s.scale.setScalar(n),ui(s,bs,[[0,0,0],[.26,1.1,.05],[-.17,1.94,.1],[0,2.86,0]],.295,.085);for(let r=0;r<6;r++){let o=r*2.4,a=1+Dt()*.33,l=2.25+Dt()*.91,c=a*Q(o),h=a*xe(o);ui(s,bs,[[.02,1.39,.04],[c*.69,l-.8,h*.59],[c,l,h]],.156,.062),ft(s,Kr,[0,.296,0],[.61*Q(o),.06,.61*xe(o)],.16,.05);for(let d=0;d<5;d++){let f=Dt()*.89,p=pe(s,Wi(f>.38?["#889446","#959c44","#acac50"]:["#515f29","#647730"]),c+Dt()-.51,l+f,h+Dt()-.51,.76,.51,.72,!0);p.rotation.y=Dt()*ut;for(let g=0;g<6;g++){let x=g*ut/6+.14*d,m=p.position.x+Q(x)*.648,u=p.position.z+xe(x)*.648;pe(s,g%2?"#849042":"#9ea155",m,p.position.y+.093,u,.154,.074,.089).rotation.y=-x+.64}}}}function W_(i,e){for(let t of[-1,1])for(let n of[-1,1])Ve(i,Kr,t*1.43,1.233,n*.658,.052,2.46);Ee(i,bs,0,.418,0,2.92,.78,1.36);for(let t=0;t<17;t++)Ee(i,t%2?vs:"#b16b39",1.36-.17*t,.43,.687,.158,.78,.036);for(let t of[-1,1])Ee(i,vs,0,.885,.667*t,3.01,.156,.056);for(let t=0;t<11;t++){let n=.311*(t-5),s=t%2?fi:e?"#c58732":fp;Ee(i,s,n,2.523,-.49,.312,.042,1.11).rotation.x=-.366,Ee(i,s,n,2.51,.502,.312,.046,1.096).rotation.x=.386,Ee(i,s,n,2.202,1.001,.312,.232,.047),Ve(i,s,n,2.091,1.001,.155,.047,.155,10).rotation.x=Oe/2}ft(i,Kr,[-1.86,2.72,0],[1.86,2.72,0],.063);for(let t=-1;t<=1;t++){let n=ue(i,t*.918,.875,0);n.rotation.x=.24,Ee(n,bs,0,0,0,.895,.092,1.272);for(let s of[-1,1])Ee(n,vs,s*.427,.023,0,.061,.19,1.29);if(e)for(let s=0;s<40;s++)pe(n,Wi([["#a5ac3d","#708923"],["#ce542a","#e89729"],["#623058","#843962"]][t+1]),Dt()*.66-.33,.1+Dt()*.123,Dt()-.5,.104);else for(let s=0;s<4;s++){let r=ue(n,0,.106,.406-.274*s,Dt()*.27);pe(r,s%2?"#85b7be":"#5e8e9a",-.054,0,0,.327,.084,.106,!0),pe(r,cc,-.237,.071,.012,.027),jt(r,"#68939d",[[.146,0,0],[.403,.012,-.141],[.403,.015,.145]])}}}function X_(i,e,t,n){Ee(i,"#f5d49f",0,t/2,0,e,t,n),Ee(i,"#ae5030",0,.57,0,e+.048,1.14,n+.047);for(let o of[.17,1.11,1.24,t-.1])Ee(i,o===.17?or:o===1.24?fp:fi,0,o,0,e+.145,o===.17?.34:.089,n+.145);for(let o of[-1,1])for(let a=0;a<8;a++)Ee(i,a%2?fi:or,o*(e/2-.154),.24+a*.482,n*.5,.39,.468,.23);let s=-e*.195,r=ue(i,s,0,n/2);Ee(r,dp,0,1.5,.026,1.95,2.95,.089);for(let o=-4;o<=4;o++)Ee(r,o%2?Kr:"#91502e",o*.202,1.59,.093,.192,2.71,.055);for(let o of[-1,1])Ee(r,fi,o*.999,1.62,.147,.254,2.94,.33),Ee(r,bs,0,1.64+.822*o,.133,1.78,.123,.055),pe(r,ea,o*.197,1.552,.162,.082);Ee(r,fi,0,3.06,.142,2.429,.32,.42);for(let o=0;o<3;o++)Ee(r,o%2?or:fi,0,.085+.17*o,.517-o*.166,3.19-o*.22,.17,1.141-.33*o);ft(r,bs,[1.18,2.84,.09],[1.18,2.84,1.15],.049),ui(r,ea,[[1.18,2.84,1.1],[1.18,2.14,1.1],[1.18,2.14,.34],[1.18,2.84,.34]],.028);for(let o of[-1,1]){let a=.722+.38*o;for(let l of[-1,1])ft(r,ea,[1.18,2.13,a],[1.18,1.772,a+l*.138],.014);Ve(r,ea,1.18,1.761,a,.105,.05,.176)}for(let o of[-1,1]){let a=n*.22;jt(i,or,[[e/2*o,t,-n/2],[e/2*o,t,n/2],[e/2*o,t+a,0]]);let l=ue(i,0,t+a*.53,n*.269*o);l.rotation.x=.412*o,Ee(l,"#923f29",0,0,0,e+.53,.166,n*.615);let c=Math.floor((e+.53)/.348);for(let h=0;h<=c;h++)Ve(l,Wi([Qh,"#db7444","#ce5833"]),-e/2-.26+h*(e+.52)/c,.08,0,.131,n*.615,.134,7).rotation.x=Oe/2;for(let h=1;h<6;h++)Ee(l,"#b44e30",0,.093,n*.102*(h-3),e+.61,.073,.048)}}function q_(i){for(let[e,t,n,s]of[[.13,1.592,.26,or],[.414,1.417,.473,"#e8c38f"],[.669,1.509,.148,fi],[.75,1.319,.029,"#409c99"],[.943,.324,.51,or],[1.34,.266,.38,fi],[1.55,.714,.111,or],[1.612,.614,.031,"#53b8b5"],[1.716,.143,.21,fi]])Ve(i,s,0,e,0,t,n,t,22);for(let e=0;e<22;e++){let t=ue(i,0,0,0,e*ut/22);Ee(t,e%2?"#f7d69c":"#f8dfb7",0,.69,1.412,.411,.138,.241),pe(t,"#ce9157",0,.458,1.404,.101,.102,.037)}}function pp(i){let e=ue(i),t=ue(i),n=[],s=[],r=[],o=Pd(i),a=$r(i,-9.85,-1.5,-Oe/2),l=Dd(a),h=[$r(i,-10.7,-7.56,-.43,1.58,!0),$r(i,-21,-10,1.48,1.31,!0),$r(i,-18,20,1.97,1.8,!0),$r(i,-35,1,.5,1.45,!0)],d=(D,k,U,q)=>Jr(i,D,.013,k,U,q),f=new Map;function p(D,k,U,q,N={}){let W=[k.position.x,k.position.z],H={id:D,root:k,point:W,verbs:q,...U,...N};return f.set(D,H),k.userData.targetId=D,H}p("boat",a,jh.boat,["board"],{landing:Ds});function g(D,k,U={}){let q=jh[D],N=q.verb?D:D+"-"+f.size;return p(N,k,q,q.verb?["inspect"]:[],{kind:D,...U})}function x(D,k,U,q,N,W,H){let K=ue(i,k,0,U,q);N(K),Qe(K);let ce=new An().setFromObject(K),oe=g(D,K,{w:W,d:H,yaw:q,bounds:ce});return r.push(oe),W&&(n.push([k,U,W,H]),d(k,U,W*3,(H||W)*3)),K}for(let D=-5;D<11;D++)for(let U=0;U<28;U++){let q=-5.5+(D+5.5)*1.15,N=-11+(U+.5)*.86,W=Wi(["#e0bc90","#e7c79c","#ebcca4","#ddbd95","#f1cea3","#e4c39b"]);Ee(e,W,q,-.097,N,1.15-.012,.192,.847)}Ee(e,"#ae8562",3.7,-.861,1.04,18.4,1.503,24.08);for(let D=0;D<24;D++){Ee(e,fi,-5.474,-.145,D-10.5,.372,.318,.98);for(let k=0;k<3;k++)Ee(e,k===0?"#c59969":"#977757",-5.493,-.526-k*.48,D-10.506,.272,.461,.973)}for(let D=0;D<13;D++)Ee(e,Wi([Kr,vs,"#aa6d3b"]),-5.671-D*.348,-.091,-3.6,.331,.182,2.26);for(let D of[-6.25,-8.234,-9.862])for(let k of[-4.72,-2.48]){Ve(e,bs,D,-.619,k,.153,2.24);for(let U=0;U<4;U++)Ve(e,"#d7aa6b",D,.245+.045*U,k,.163,.037);n.push([D,k,.335])}g("mosaic",hp(i,2.189,1.484));for(let[D,k,U,q,N,W]of[[2.5,-8.59,9,4.337,4.36,0],[10.44,-7.85,6.782,3.889,5.63,0],[10.7,.5,8,4.148,4.15,-Oe/2],[7.5,10.49,9.58,3.9,4.31,Oe],[-3.7,10.65,4.02,3.5,4.5,Oe]]){let H=x("house",D,k,W,ce=>X_(ce,U,q,N),W===-Oe/2?N/2+.24:U/2+.24,W===-Oe/2?U/2+.24:N/2+.24),K=ue(H,U*.196,2.66,N/2+.009);cp(K,0,0,0,U*.457)}n.push([.725,-5.91,1.89,.829],[5.6,7.96,1.96,.87],[9.049,-4.91,1.86,1.26],[8.43,2.074,1.36,1.68]);for(let[D,k,U,q]of[[-3.978,1.411,1.22,!1],[6.72,5.848,-2.85,!0]])x(q?"fruit":"fish",D,k,U,N=>W_(N,q),q?1.91:1.364,q?1.23:1.956);for(let[D,k,U]of[[-4.17,7.15,.86],[6.735,-4.18,1.16],[1.01,10.3,1.35],[-3.449,-9.26,1.08],[7.727,3.888,.91]])x("tree",D,k,0,q=>G_(q,0,0,U),.686);for(let[D,k,U,q]of[[-4.874,3.54,.4,!0],[-3.51,3.33,.277],[-4.76,-.772,.31],[-1.813,-5.83,.394,!0],[-1.179,-5.634,.292],[2.849,-5.669,.355],[3.63,-5.708,.507,!0],[4.541,-5.677,.318],[7.53,-2.482,.476,!0],[7.37,-1.776,.28],[4.03,6.43,.385,!0],[2.848,7.834,.351],[-1.477,7.588,.462,!0]])x(q?"flowers":"pot",D,k,0,N=>{z_(N,0,0,0,U),q&&H_(N,0,U*2.31,0,U*2.91)},U+.2);for(let[D,k,U]of[[-4.232,-6.282,2],[-3.138,-6.383,1],[-4.675,-5.34,1],[-4.581,-1.624,1],[4.453,5.537,1],[-3.55,4.629,2],[7.849,.11,2]])x("crate",D,k,0,q=>{for(let N=0;N<U;N++)V_(q,0,N*.876,0)},.714,.714);let m=4.559,u=-1.83,_=ue(i,m,0,u);q_(_),n.push([m,u,1.799]),d(m,u,5.15);let v=[],y=ue(_,0,1.688,0,-.831),T="#347c74",S="#65aca0";ui(y,T,[[.146,.02,-.19],[.096,.198,-.22],[0,.391,-.198],[-.06,.516,-.036],[-.07,.522,.164],[-.048,.424,.28]],.088,.161),pe(y,T,-.069,.447,.279,.153,.147,.181,!0),ft(y,S,[-.062,.408,.303],[-.059,.314,.547],.081,.037);for(let D of[-1,1])pe(y,ea,D*.123-.059,.454,.342,.018),jt(y,T,[[D*.096-.059,.491,.2],[D*.351,.321,-.048],[D*.101,.428,.015]]);jt(y,T,[[-.067,.562,.164],[0,.801,-.213],[-.045,.572,-.113]]);for(let D=0;D<8;D++){let k=ue(_,0,0,0,ut*D/8);ui(k,"#9be8e4",Array.from({length:9},(U,q)=>[0,1.632-.873*(q/8)**2,.631+.487*q/8]),.027,.014);for(let U=0;U<3;U++){let q=D*ut/8+U*.07,N=hi(i,new cs(.045,0),new Ft({color:"#d4ffef"}),m+Q(q)*1.118,.768,u+xe(q)*1.118);v.push(N)}}Qe(_);let A=g("fountain",_,{bounds:new An().setFromObject(_)});r.push(A);for(let D=0;D<72;D++){let k=D*ut/72,U=49+Dt()*7,q=U*xe(k),N=U*Q(k),W=3+Dt()*9;pe(t,Wi(["#778166","#b4a173","#868454"]),q,-1,N,8,W,9)}for(let[D,k]of[[-28,-17],[-31,23],[19,-18],[17,17],[-7,26],[4,-24]]){pe(t,"#b0976f",D,-1.6,k,7.39,3.26,6,!0);for(let U=0;U<9;U++)pe(t,Wi(["#65723e","#4a5b3b","#576631"]),D+Dt()*6-3,1.83,k+Dt()*5-2.5,.41,2+Dt()*2,.453,!0)}Qe(t),Qe(e),up(e.children[0].material);function C(D,k,U,q,N,W=0){let H=Hi(i,{outfit:1,...N});H.root.position.set(D,0,k),H.root.rotation.y=U;let K=p(q,H.root,Kh[q],["talk"],{...H,name:q,x:D,z:k,yaw:U,walk:W,phase:Dt()*6});return s.push(K),!W&&!["Nikos","Bion","Ione","Damaris"].includes(q)&&n.push([D,k,.414]),K}C(-2.363,1.7,1.419,"Thaleia",{form:1,build:2,face:1,style:2,cloth:3,scarf:1,outfit:3,shoes:2}),C(-.32,2.485,-1.94,"Doros",{build:0,face:3,style:4,beard:1,hair:1,cloth:1,outfit:4}),C(-5.013,-4.719,.9,"Nikos",{skin:2,face:2,beard:2,style:1,cloth:4,shoes:1}),C(2.617,-4.89,-.277,"Lysias",{build:2,face:2,skin:3,style:1,beard:3,scarf:2,outfit:2,shoes:1}),C(6.01,4.326,-2.479,"Ione",{form:1,style:5,skin:4,cloth:7,scarf:4,outfit:3}),C(6.491,-1.19,-1.64,"Myrto",{form:1,face:3,style:2,hair:4,cloth:5,outfit:4,shoes:2}),C(-.834,-3.6,1.55,"Bion",{beard:2,hair:2,build:0,cloth:2},0),C(1.82,4.825,1.55,"Kore",{style:3,hair:1,skin:3,form:1,cloth:6,face:1,shoes:2},1.85);let b=C(1.12,8.08,Oe,"Damaris",{form:1,build:2,style:4,hair:4,skin:2,cloth:3,scarf:1,outfit:4});b.landing=[1.16,6.35];let M=op(i,n,r,p,f),P=ue(i,-2.4,0,3.326,.383);pe(P,"#c06427",0,.196,0,.114,.115,.262,!0);for(let D of[-1,1])for(let k of[-1,1])ft(P,"#e99550",[.066*D,.174,.147*k],[.072*D,.012,.158*k],.046,.031);ui(P,"#b75520",[[0,.2,-.199],[0,.247,-.399],[.057,.473,-.458],[.142,.482,-.421]],.038,.027),Qe(P);let L=ue(P,0,.305,.177);pe(L,"#e88b34",0,.023,.019,.118,.112,.111,!0);for(let D of[-1,1]){Ve(L,D>0?"#c66527":"#468098",D*.071,.126,0,.053,.119,.003,5),pe(L,"#f7c284",D*.029,-.008,.118,.042,.037,.031,!0),pe(L,"#ffe986",D*.049,.039,.111,.022,.024,.012,!0),pe(L,cc,D*.049,.039,.121,.009,.023,.005,!0);for(let k of[-1,1])ft(L,"#ebddae",[D*.034,-.015,.143],[D*.152,k*.021,.175],.002)}pe(L,"#723b33",0,.007,.15,.017,.012,.009),Qe(L);let G=ue(L);pe(G,"#94b2b0",.019,-.052,.133,.184,.049,.048,!0),pe(G,cc,-.107,-.039,.167,.009);for(let D of[-1,1])pe(G,"#50808c",.197,-.052+.025*D,.132,.048,.027,.013).rotation.z=D*.65;Qe(G),s.push(p("cat",P,Kh.cat,["talk","pet"],{height:.51,reach:.79,yaw:.383})),n.push([-2.4,3.326,.36]);let B=ip(i,p,f,n),Y=f.get("cat");return Y.z=3.326,Y.animate=D=>{let k=B.fed;G.visible=!k,L.rotation.x=k?.46+.14*Q(D*5):.07*xe(D*2)},{sites:B,boat:a,talk:s,targets:f,occluders:r,ritual:M,nav:Uu(n),animate(D,k,U,q,N,W){l(D,k,q);for(let H of[a,...h])Ld(H,D);o(D,a,U);for(let[H,K]of v.entries())K.position.y=.743+.134*Math.abs(Q(D*4.48+H));for(let H of s){if(H.directed)continue;let K=H.root.position,ce=K.x,oe=H.id===N,Z=Math.hypot(W.x-K.x,W.z-K.z),ee=H===Y&&B.fed?1.376:H.yaw;if(H.walk){if(!oe){let ve=H.x+H.walk*Q((H.phase+k)*.543),De=Math.hypot(W.x-ve,W.z-K.z);(De>.63||De>Z||!H.started)&&(H.phase+=k,K.x=ve,H.started=!0)}H.point[0]=K.x,ee=Oe/2*Math.tanh(12*xe(H.phase*.543))}oe&&Z<2.7&&(ee=Math.atan2(W.x-K.x,W.z-K.z)),H.root.rotation.y+=Hn(H.root.rotation.y,ee)*(1-Math.exp(-10*k)),H.animate?.(D+H.z,k,Math.abs(ce-K.x),!1,H.greet>D)}}}}var Re=i=>document.getElementById(i),eu=Re("game"),Es;try{Es=new qr({canvas:eu,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(i){throw Re("loader").textContent="This harbor needs WebGL 2. Please enable hardware acceleration or try another browser.",i}Es.shadowMap.enabled=!0;Es.shadowMap.type=tl;var mi=new Ri,ar=new Kt(36,1,.08,105);mi.background=new Ge("#cce5eb");mi.fog=new Ro("#d2e2dd",13,50);mi.add(new Di("#e0ebff","#e6c0b5",1.425));var ur=new $n("#ffe5ba",2.827);ur.position.set(-10,16,6);ur.castShadow=!0;Object.assign(ur.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.1,far:51});var mp=innerWidth<720?1024:2048;ur.shadow.mapSize.set(mp,mp);ur.shadow.normalBias=.023;ur.shadow.bias=-24e-5;mi.add(ur);var ta=np(),ii=pp(mi),{boat:qi,nav:Y_}=ii,eo=Lu({getItem:i=>localStorage.getItem(i),setItem:(i,e)=>localStorage.setItem(i,e)}),Qr={...jo};try{let i=eo.look;for(let[e,t]of Object.entries({...Qn,...gs}))Number.isInteger(i?.[e])&&t[i[e]]&&(Qr[e]=i[e])}catch{}var wt=ue(mi,0,0,.29),lr=Hi(wt,Qr);wt.rotation.y=-.05;var Yt=0,Xi=[],hc=!1,Et=!1,Ji=!1,Vn=!1,Ms=0,tu=null,ws=wt.rotation.y,ru=.095,nu=0,to=!1,jr=!1,iu=0,sa=1,dn=ku(Y_,ii.targets),Yi=Bd(ar,Es,ii),vp=Nd(Re("map"),ii),Z_=Ud(ii,wt,ar,Yi),Zi=ue(mi),bp=new Ft({color:"#fff2a0",side:Bt}),J_=new Ft({color:"#9b5124",side:Bt});function su(i,e,t,n,s,r){let o=new Mt(new Ws(i,e,32,1,t,n),s);o.rotation.x=-Oe/2,o.position.y=r,Zi.add(o)}su(.07,.107,0,Oe*2,bp,.003);for(let i=0;i<4;i++){let e=i*Oe/2;su(.255,.34,e+.09,Oe/2-.18,J_,0),su(.276,.321,e+.11,Oe/2-.22,bp,.004)}Zi.visible=!1;var Mp=0;function Sp(i){Zi.visible=!!i,Mp=Yt,i&&Zi.position.set(i[0],Et?Qs+.133:.036,i[1])}function wp(){Es.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(32e5/(innerWidth*innerHeight)))),Es.setSize(innerWidth,innerHeight,!1),ar.aspect=innerWidth/innerHeight,ar.updateProjectionMatrix()}wp();addEventListener("resize",wp);function dc(){if(Vn){sa=1,ru=-.435;return}Yi.reset()}Re("north").onclick=dc;function no(i){Re("help").hidden=!i,Re("info").setAttribute("aria-expanded",i),i&&(pi.close(),Re("message").hidden=!0)}Re("info").onclick=()=>no(Re("help").hidden);Re("dismiss").onclick=()=>no(!1);Re("pace").onclick=()=>{hc=!hc,dn.send({type:"pace",running:hc}),Re("pace").setAttribute("aria-pressed",hc)};var Tp=0;function yn(i,e){let t=Re("message");if(t.replaceChildren(),e){let n=document.createElement("b");n.textContent=e,t.appendChild(n)}t.append(i),t.hidden=!1,Tp=Yt+5}function Ep(i,e=null){Xi=i,tu=e,Sp(Xi.at(-1))}var cr=[-9.85,-1.5],_n;function Ap(i){let e=wt.getWorldPosition(Ze());mi.attach(wt),_n={toSea:i,start:e,elapsed:0},ws=i?-.31:Oe-.31,Re("sail").disabled=Re("edit").disabled=!0}function $_(i){let{toSea:e,start:t}=_n;_n.elapsed+=i;let n=st(_n.elapsed/.53,0,1),s=e?qi.localToWorld(Ze(0,.235,0)):Ze(Ds[0],0,Ds[1]);wt.position.copy(t).lerp(s,n),wt.position.y+=Q(n*Oe)*.43,wt.rotation.y+=Hn(wt.rotation.y,ws)*(1-Math.exp(-16*i)),lr.animate(Yt,i,i*1.16),n>=1&&(_n=null,Re("sail").disabled=Re("edit").disabled=!1,K_(e))}function K_(i){Et=i,Ji=!1,Ms=0,Re("sail").querySelector("span").textContent=Et?"Return to dock":"Board skiff",Re("pace").hidden=Re("edit").hidden=Et,Re("location").textContent=Et?"The Outer Bay":"Portus Debitum",Re("tips").querySelector("span").textContent=Et?"Click to sail":"Click to move",Et?(qi.add(wt),wt.position.set(0,.235,0),wt.rotation.set(0,0,0),ws=-Oe/2,dc(),yn("Click the water to sail. Return to dock brings you back to the pier.")):(mi.add(wt),wt.position.set(Ds[0],0,Ds[1]),ws=Oe/2,wt.rotation.set(0,ws,0),qi.rotation.y=-Oe/2,qi.position.x=cr[0],qi.position.z=cr[1],dn.send({type:"stop"}),yn("Back on the pier."))}function j_(){Ji||_n||(Et?(Ji=!0,Ep([[cr[0],-.03],cr],()=>Ap(!1)),yn("Heading back to the pier\u2026")):ra({type:"act",id:"boat",verb:"board"}))}Re("sail").onclick=()=>Ts({verb:"board"});var Ss=Re("menu"),na=Re("tag"),Cp=Re("conversation");function fr(){Ss.hidden=na.hidden=!0}document.addEventListener("pointerdown",i=>{Ss.contains(i.target)||fr()});var di=Od({account:eo,world:ii,view:Yi,anchor:wt,camera:ar,choose:Ts,say:yn,player:()=>lr,clock:()=>Yt,release:()=>dn.send({type:"release"}),clear(){pi.close(),no(!1),Re("message").hidden=!0,fr()}}),pc=di.leave,pi=Vu({account:eo,world:ii,player:()=>lr,travel:dn,choose:Ts,say:yn,away:()=>!!(Et||_n||Ji),clear(){pc(),no(!1),fr(),Re("message").hidden=!0,document.body.classList.add("used")}});function ra(i){dn.send(i)||(dn.send({type:"stop"}),yn("There\u2019s no clear way to get close enough.")),Sp(dn.view.route?.steps.at(-1)?.b)}function Q_(i){let e=ii.targets.get(i.id);switch(i.verb){case"board":Ap(!0);break;case"trade":case"fish":case"cook":case"pickup":pi.arrive(i),dn.send({type:"release"});break;case"feed":di.bowl();break;case"talk":di.speak(e);break;case"pet":e.pets=(e.pets??0)+1,yn(e.pets%2?"He leans into your hand. The purring starts before he\u2019s decided whether to let you hear it.":"You stop. A paw draws your hand back.","Harbor cat"),dn.send({type:"release"});break;case"inspect":if(e.id==="arch"&&di.atArch()||e.id==="counter"&&di.atCounter())break;e.line=((e.line??-1)+1)%e.lines.length,yn(e.lines[e.line],e.name),dn.send({type:"release"});break;case"miss":yn("They\u2019ve moved on. Try again.")}}function ey(i){if(Ji)return;Mc(...i)||yn("Stay inside the bay. Select Return to dock to go ashore.");let e=[st(i[0],-30,-8.17),st(i[1],-.03,17)];Ep(qi.position.z<-.04?[[cr[0],-.03],e]:[e])}function Ts(i){if(fr(),Vn&&i?.verb==="build"){tn.build=i.id,ia=hr[i.id].motion;for(let s of uc)s();return}if(!i||Vn||_n||Ji)return;let{verb:e,id:t,point:n}=i;switch(e!=="examine"&&pi.stop(),pi.close(),no(!1),document.body.classList.add("used"),Re("message").hidden=!0,pc(),e){case"walk":ra({type:"walk",point:n});break;case"examine":{let s=ii.targets.get(t);yn(s.examine,s.name);break}case"board":j_();break;case"sail":ey(n);break;case"edit":cu();break;default:ra({type:"act",id:t,verb:e})}}function Rp(i,e){if(i.textContent=e.label,e.name){let t=document.createElement("b");t.textContent=e.name,i.append(" ",t)}}function Ip(i,e,t){i.style.left=st(e,5,innerWidth-i.offsetWidth-5)+"px",i.style.top=st(t,5,innerHeight-i.offsetHeight-5)+"px"}function ty(i,e,t){if(!i.length)return;na.hidden=!0;let n=document.createElement("small");n.textContent="Choose action",Ss.replaceChildren(n);for(let s of[...i,{label:"Cancel"}]){let r=document.createElement("button");Rp(r,s),r.onclick=()=>s.verb?Ts(s):fr(),Ss.append(r)}Ss.hidden=!1,Ip(Ss,e-24,t-17)}var gp,ny=Hu(eu,{pick:(i,e,t)=>{if(Vn&&to){let n=ta.pickBuild(i);return n===void 0?[]:[{id:n,label:"Select",name:Qn.build[n],verb:"build"}]}return Vn||_n||Ji||di.locked?[]:Z_(i,e,t,Et)},hover(i,e,t){let n=i?.[0],s=n&&Ss.hidden&&n.verb!=="walk"&&n.verb!=="sail";if(na.hidden=!s,eu.style.cursor=s?"pointer":"",s){let r=n.label+n.name;gp!==r&&(Rp(na,n),gp=r),Ip(na,e+16,t-45)}},dismiss:fr,choose:Ts,options:ty,drag(i,e){Vn?ru+=i*.013:Yi.drag(i,e)},zoom(i){Vn?(to&&i<1&&lu(!1),sa=st(sa*i,.321,1.18)):Yi.zoomBy(i)}});Re("map").onclick=i=>{let e=vp.pick(i);if(!e){dc();return}if(Et&&!Mc(...e)&&!Ji){yn("Choose a spot in the bay, or return to dock.");return}if(!Et){for(let[t,n]of Object.entries(Ot))if(Math.hypot(e[0]-n.point[0],e[1]-n.point[1])<.87){Ts({verb:"fish",id:t});return}}if(!Et&&e[0]<-5.6&&Math.abs(e[1]+3.6)>1.15){Math.hypot(e[0]-cr[0],e[1]-cr[1])<1.65?Ts({verb:"board"}):yn("The skiff is tied up beside the pier.");return}Ts({verb:Et?"sail":"walk",point:e})};function ou(i){Re("editor").classList.toggle("colors",i),Re("colors").setAttribute("aria-pressed",i),Re("body").setAttribute("aria-pressed",!i),Re("fields").scrollTop=0}Re("colors").onclick=()=>ou(!0);Re("body").onclick=()=>ou(!1);var tn,hr=[],ia,iy={form:"Frame",build:"Build",face:"Face",style:"Haircut",beard:"Beard",outfit:"Outfit",shoes:"Footwear",skin:"Skin",hair:"Hair",scarf:"Trim",cloth:"Tunic"},sy={skin:["Sand","Honey","Copper","Sienna","Umber","Espresso"],hair:["Black","Chestnut","Auburn","Gold","Silver","White"],scarf:["Madder","Ochre","Teal","Indigo","Plum","Charcoal","Olive","Ivory"],cloth:["Linen","Saffron","Sea","Iris","Rust","Moss","Rose","Bark"]},uc=[];for(let[i,e]of Object.entries(iy)){let o=function(a,l,c){let h=document.createElement("button");return h.textContent=a,h.setAttribute("aria-label",l),h.title=l,h.onclick=()=>{c(),au()},s.append(h),h},t=Qn[i]||gs[i],n=document.createElement("div"),s=document.createElement("div");n.className=Qn[i]?"select":"palette",s.className="row";let r=document.createElement("span");if(r.textContent=e,n.append(r,s),Re("fields").append(n),Qn[i]){let a=document.createElement("span");o("\u2039","Previous "+e,()=>tn[i]=(tn[i]+t.length-1)%t.length),s.append(a),o("\u203A","Next "+e,()=>tn[i]=(tn[i]+1)%t.length),uc.push(()=>a.textContent=t[tn[i]])}else t.forEach((a,l)=>{let c=o("",e+" \xB7 "+sy[i][l],()=>tn[i]=l);c.style.setProperty("--swatch",a),uc.push(()=>c.setAttribute("aria-pressed",tn[i]===l))})}function au(){for(let i of hr)jl(i.root);hr=to?Qn.build.map((i,e)=>{let t=e===tn.build?ia:{...ia},n=Hi(ta.scene,{...tn,build:e},{motion:t});return n.root.position.x=(e-1)*ta.spacing,n}):[Hi(ta.scene,tn,{motion:ia})];for(let i of uc)i()}var Pp=document.querySelectorAll("#preview [data-motion]");function Lp(i){jr=i,Re("freeze").textContent=jr?"Resume":"Pause",Re("freeze").title=jr?"Resume animation":"Pause the pose",Re("freeze").setAttribute("aria-pressed",jr)}function Dp(i){nu=i,Lp(!1),Pp.forEach((e,t)=>e.setAttribute("aria-pressed",t===i))}function lu(i){to=i,sa=1,Re("compare").setAttribute("aria-pressed",i),Re("preview").firstElementChild.textContent=i?"Select a build \xB7 Drag to rotate":"Drag to rotate \xB7 Zoom to inspect",au()}Pp.forEach((i,e)=>i.onclick=()=>Dp(e));Re("compare").onclick=()=>lu(!to);Re("freeze").onclick=()=>Lp(!jr);function cu(i=!1){Et||Vn||_n||(pi.stop(),pi.close(),tn=i?{...jo}:{...Qr},iu=0,ia={},pc(),ra({type:"stop"}),Ms=0,Vn=!0,wt.visible=!1,Re("message").hidden=Re("help").hidden=Re("tag").hidden=!0,Re("info").setAttribute("aria-expanded",!1),Re("preview").hidden=Re("editor").hidden=!1,document.body.classList.add("edit"),dc(),ou(!1),Dp(0),lu(i||location.hash==="#builds"))}Re("edit").onclick=()=>cu();function hu(i){for(let e of hr)jl(e.root);hr=[],i&&(Qr=tn,jl(lr.root),lr=Hi(wt,Qr),eo.look=Qr,eo.save()||yn("Appearance changed for this visit only.")),(location.hash==="#builds"||location.hash==="#study")&&history.replaceState(null,"",location.pathname+location.search),wt.visible=!0,Vn=!1,Re("preview").hidden=Re("editor").hidden=!0,document.body.classList.remove("edit")}Re("cancel").onclick=()=>hu(!1);Re("done").onclick=()=>hu(!0);Re("dice").onclick=()=>{for(let[i,e]of Object.entries({...Qn,...gs}))tn[i]=Math.floor(Math.random()*e.length);tn.form&&(tn.beard=0),au()};addEventListener("keydown",i=>{if(i.key==="Escape"&&!Re("journal").open&&!Re("tablet").open)if(Vn)hu(!1);else if(!Ss.hidden)fr();else if(di.locked||!Cp.hidden)pc();else if(!Re("help").hidden)no(!1);else{if(pi.close())return;!Et&&!_n&&(pi.stop(),ra({type:"stop"}),Re("message").hidden=!0)}});function ry(i,e){if(_n){$_(i);return}if(!Et){let o=dn.view.metres,a=dn.advance(e),l=dn.view;wt.position.set(l.point[0],0,l.point[1]),wt.rotation.y+=Hn(wt.rotation.y,l.heading)*(1-Math.exp(-17*i)),lr.animate(Yt,i,l.metres-o,l.running),l.route||(Zi.visible=!1);for(let c of a)Q_(c);return}let t=qi,n=qi.position;Ms+=(Xi.length?4.82-Ms:-Ms)*(1-Math.exp(-4*i));let r=Ms*i;for(;Xi.length&&r>0;){let[o,a]=Xi[0],l=o-n.x,c=a-n.z,h=Math.hypot(l,c);h>.001&&(ws=Math.atan2(l,c));let d=Math.min(r,h);if(h>0&&(n.x+=l/h*d,n.z+=c/h*d),r-=d,d>=h)Xi.shift();else break}if(Et&&n.z<-.026&&(ws=-Oe/2),t.rotation.y+=Hn(t.rotation.y,ws)*(1-Math.exp(-5*i)),!Xi.length){Zi.visible=!1,Ms=0;let o=tu;tu=null,o?.()}lr.animate(Yt,i,0)}var xp=-1,_p,yp;function oy(i){let e=dn.view,t=Et?Xi:e.route?.steps.filter(r=>r.from+r.d>e.metres-e.route.base).map(r=>r.b)??[];if((e.route||Xi.length||Yt-xp>.09||_p!==Yi.yaw||yp!==wt.rotation.y)&&(xp=Yt,_p=Yi.yaw,yp=wt.rotation.y,vp.draw(i,Yi.yaw,Et?qi.rotation.y:wt.rotation.y,t,Et,eo.life.tick)),Zi.visible){let r=1+.45*Math.exp(-10*(Yt-Mp))+.045*Q(Yt*6);Zi.scale.setScalar(r),Zi.rotation.y=Yt*.56}let n=ii.targets.get(e.focus),s=Re("marker");if(s.hidden=!0,n?.height&&!Et&&Cp.hidden&&!di.locked){let r=n.root.position.clone();r.y=n.height+.18,r.project(ar),r.z<1&&(s.hidden=!1,s.style.left=(r.x+1)*50+"%",s.style.top="calc("+(1-r.y)*50+"% + "+2*Q(Yt*4)+"px)")}}var fc=performance.now();document.addEventListener("visibilitychange",()=>{fc=performance.now()});function Up(i){let e=Math.max(0,Math.min(i-fc,500)),t=e*.001;if(fc=i,Yt+=t,Vn){let n=jr?0:t;iu+=n;for(let s of hr)s.root.rotation.y=ru,s.animate(iu,n,[0,ha,ua][nu]*n,nu===2);ta.render(Es,Math.max(...hr.map(s=>s.height)),sa,t,to?tn.build:void 0)}else{ry(t,e);let n=wt.getWorldPosition(Ze());ii.animate(Yt,t,Et?Ms/4.82:0,Et&&!_n,dn.view.focus,n),pi.update(Yt);let s=di.update(Yt,t,Et||_n||Ji);Yi.update(t,n,Et,s),di.project(),oy(n),ny(Yt),Es.render(mi,ar)}Yt>9&&!document.body.classList.contains("used")&&document.body.classList.add("used"),Yt>Tp&&!Re("message").hidden&&(Re("message").hidden=!0),requestAnimationFrame(Up)}(location.hash==="#builds"||location.hash==="#study")&&cu(location.hash==="#study");Up(fc);Re("loader").hidden=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
