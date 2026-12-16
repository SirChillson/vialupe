(()=>{var pt={coin:{name:"Obols",stack:!0,about:"Good at any counter in Portus Debitum."},line:{name:"Flax handline",about:"Enough for sardines. The fish stall keeps spare lines for newcomers."},rod:{name:"Reed rod",about:"Catches mullet. Replaces the handline automatically and saves one tick per cast."},net:{name:"Weighted net",about:"Unfurls at the cove for octopus. The fastest way to catch sardines."},bait:{name:"Sandworms",stack:!0,about:"One worm per cast at the outer pilings."},thyme:{name:"Wild thyme",stack:!0,about:"A pinch goes a long way on hot coals."},fish:{name:"Sardine",about:"Silver as a new coin. The wine bar pays four obols for it hot off the grill."},mullet:{name:"Red mullet",about:"Two gold stripes along its flanks. Best with fresh thyme."},octopus:{name:"Octopus",about:"You check the lid twice."},pearl:{name:"Rose pearl",about:"Found in the mouth of a fish under a feeding gull. Thaleia knows a buyer."},grilled:{name:"Grilled sardine",food:4,about:"Salty fingers for the rest of the day."},roast:{name:"Thyme mullet",food:8,about:"A good reason to get up before sunrise."},skewer:{name:"Octopus skewer",food:14,about:"Crisp at the edges, tender in the middle."}},Ot={shallows:{name:"Inner pier",catch:"fish",level:1,gear:["line","rod","net"],ticks:7,xp:12,point:[-7.1,-1.69],landing:[-7.1,-2.87]},pilings:{name:"Outer pilings",catch:"mullet",level:2,gear:["rod"],cost:{bait:1},ticks:8,xp:24,point:[-7.92,-5.43],landing:[-7.92,-4.31]},cove:{name:"Potter\u2019s cove",catch:"octopus",level:4,gear:["net"],ticks:9,xp:40,point:[-6.69,5.51],landing:[-5.14,5.62]}},ri={grilled:{level:1,cost:{fish:1},ticks:4,xp:12},roast:{level:2,cost:{mullet:1,thyme:1},ticks:5,xp:24},skewer:{level:4,cost:{octopus:1,thyme:1},ticks:6,xp:42}},no={fish:{name:"Thaleia\u2019s stall",stock:{line:0,bait:1,rod:14,net:62,fish:5},buys:{fish:2,mullet:6,octopus:11,pearl:34},line:"I\u2019ll buy anything from the sea. Except sandals. I\u2019ve got my own."},fruit:{name:"Ione\u2019s stall",stock:{thyme:2,grilled:7},buys:{fish:1,mullet:4,grilled:3,roast:8},line:"Rub a sprig between your fingers. There. Now imagine that on a mullet."},counter:{name:"The wine bar",stock:{grilled:6,roast:14,skewer:24},buys:{grilled:4,roast:10,skewer:17,pearl:24},line:"The first table\u2019s still waiting on its supper. What have you got?"}},Cp=["Fishing","Cooking"],ra=i=>32*(i-1)*(i-1),pr=i=>1+Math.floor(Math.sqrt(i/32)),Nn=(i,e)=>i.bag.reduce((t,n)=>t+(n?.id===e?n.qty:0),0),pc=i=>i.bag.filter(Boolean).length,sa=i=>Number.isSafeInteger(i)&&i>0&&i<=1e8;function Rp(){let i=Array(28).fill(null);return i[0]={id:"line",qty:1},{bag:i,xp:{Fishing:0,Cooking:0},fed:0,pending:0,paid:!1,casts:0,tick:0,ground:[],breakfast:"new",credit:!1}}var Ip=["new","errand","story","bowl","watch","refund","jar","hired","regulars"];function uu(i){let e=Rp();if(!i||!Array.isArray(i.bag)||i.bag.length!==28)return e;let t=n=>Object.hasOwn(pt,n?.id)&&sa(n.qty)&&(pt[n.id].stack||n.qty===1);e.bag=i.bag.map(n=>t(n)?{id:n.id,qty:n.qty}:null);for(let n of["fed","pending","casts","tick"])sa(i[n])&&(e[n]=i[n]);for(let n of["credit","paid"])e[n]=i[n]===!0;for(let n of Cp)sa(i.xp?.[n])&&(e.xp[n]=i.xp[n]);return Ip.includes(i.breakfast)&&(e.breakfast=i.breakfast),Array.isArray(i.ground)&&(e.ground=i.ground.filter(n=>t(n)&&Array.isArray(n.point)&&n.point.length===2&&n.point.every(Number.isFinite)).slice(0,28)),e}function qi(i,e={},t={}){let n=i.bag.map(s=>s&&{...s});for(let[s,r]of Object.entries(e)){let o=r;for(let a=0;a<n.length&&o;a++){if(n[a]?.id!==s)continue;let l=Math.min(o,n[a].qty);o-=l,(n[a].qty-=l)||(n[a]=null)}if(o)return"You need "+r+" "+pt[s].name.toLowerCase()+"."}for(let[s,r]of Object.entries(t)){let o=r;if(!o)continue;let a=pt[s].stack,l=a&&n.find(c=>c?.id===s);if(l){l.qty+=o;continue}for(;o>0;){let c=n.indexOf(null);if(c<0)return"Bag full. Sell or drop something to make room.";let h=a?o:1;n[c]={id:s,qty:h},o-=h}}i.bag=n}function Yi(i,e=0){e&&!i.paid&&(i.pending+=e,i.paid=!0),i.pending&&!qi(i,{},{coin:i.pending})&&(i.pending=0)}function mc(i,e,t,n){let s=no[e],r=(n?s?.buys:s?.stock)?.[t];return Number.isFinite(r)?n&&e==="fish"&&t==="fish"&&i.credit?r+1:r:null}var cu=Object.keys(Ot),Zi=i=>cu[Math.floor(i/50)%cu.length];function io(i,e){return Ot[e].gear.filter(t=>Nn(i,t)).at(-1)}function As(i,e,t){let n=Object.hasOwn(Ot,e)?Ot[e]:null,s=n||(Object.hasOwn(ri,t)?ri[t]:null),r=n?"Fishing":"Cooking";if(!s)return"Unknown task.";if(pr(i.xp[r])<s.level)return"Requires "+r+" level "+s.level+".";if(n&&!io(i,e))return"Get a "+pt[n.gear[0]].name.toLowerCase()+" at the fish stall.";for(let[o,a]of Object.entries(s.cost??{}))if(Nn(i,o)<a)return"Missing "+pt[o].name.toLowerCase()+".";if(n&&pc(i)===28)return"Bag full. Sell your catch at the fish stall."}function fu(i,e,t){if(!Ot[e])return ri[t].ticks;let n=io(i,e);return Ot[e].ticks-(n==="net"?2:n==="rod"?1:0)}function hu(i,e,t){let n=pr(i.xp[e]);i.xp[e]+=t;let s=pr(i.xp[e]);return{skill:e,xp:t,level:s,up:n<s}}function mr(i,e){let{type:t,id:n,shop:s,index:r}=e,o=Number.isInteger(r)?i.bag[r]:null;switch(t){case"buy":case"sell":{let a=t==="sell",l=e.qty??1,c=mc(i,s,n,a);if(c===null||!sa(l)||l>1e4)return{error:"That trade isn\u2019t available."};if(!a&&["rod","net","line"].includes(n)&&(l>1||Nn(i,n)))return{error:"You already have that tool."};let h={[n]:l},f={coin:c*l},d=qi(i,a?h:f,a?f:h);return d?{error:d}:(Yi(i),{text:(a?"Sold ":"Bought ")+l+" \xD7 "+pt[n].name+" \xB7 "+(a?"+":"\u2212")+l*c+" obols"})}case"move":return!o||!Number.isInteger(e.to)||e.to<0||e.to>=28?{error:"Choose another slot."}:([i.bag[r],i.bag[e.to]]=[i.bag[e.to],o],{});case"drop":return!o||!Array.isArray(e.point)||e.point.length!==2||!e.point.every(Number.isFinite)||i.ground.length>=28?{error:"Pick something up first."}:(i.ground.push({...o,point:e.point.slice()}),i.bag[r]=null,Yi(i),{text:"Dropped "+pt[o.id].name+"."});case"pickup":{let a=i.ground[r];if(!a||!Number.isInteger(r))return{error:"That\u2019s no longer there."};let l=qi(i,{},{[a.id]:a.qty});return l?{error:l}:(i.ground.splice(r,1),{text:"Picked up "+pt[a.id].name+"."})}case"eat":{let a=pt[o?.id]?.food;return a?(i.bag[r]=null,i.fed+=a,Yi(i),{text:"+25% Fishing XP for the next "+i.fed+" catches."}):{error:"That isn\u2019t a meal."}}case"catch":{let a=Ot[n];if(!Object.hasOwn(Ot,n))return{error:"Choose a fishing spot."};let l=As(i,n);if(l)return{error:l};let c=Zi(i.tick)===n,h=c&&(i.casts+1)%7===0,f=qi(i,a.cost,{[a.catch]:1});if(f)return{error:f};i.casts++;let d=c&&!qi(i,{},{[h?"pearl":a.catch]:1}),p=a.xp+(c?a.xp/2:0)+(i.fed?a.xp/4:0);return i.fed&&i.fed--,{text:pt[a.catch].name+(d?h?" + rose pearl!":" \xD7 2":"")+(c?" \xB7 Shoal":""),...hu(i,"Fishing",p)}}case"cook":{let a=ri[n];if(!Object.hasOwn(ri,n))return{error:"Choose a recipe."};let l=As(i,null,n)||qi(i,a.cost,{[n]:1});return l?{error:l}:{text:pt[n].name,...hu(i,"Cooking",a.xp)}}case"breakfast":{let l={new:{take:"errand"},errand:{hear:"story",pool:"bowl",return:"refund"},story:{pool:"bowl",return:"refund",hire:"watch"},bowl:{feed:"jar"},watch:{feed:"hired"},refund:{return:"regulars"}}[i.breakfast]?.[e.choice];if(typeof l!="string")return{error:"That errand has changed."};if(e.choice==="feed"&&!e.stall){let c=qi(i,{fish:1});if(c)return{error:c}}if(i.breakfast=l,["jar","hired","regulars"].includes(l)){i.credit=!0;let c=!!qi(i,{},{grilled:1});return c&&(i.pending+=4),Yi(i),{text:"Thaleia now pays 3 obols per sardine. "+(c?"4 obols held for a free slot.":"She wrapped up a grilled sardine for you.")}}return{}}default:return{error:"Unknown action."}}}var pu="The First Thing You Hear",gr=[3,7,14,12],xc=[5,8,10,1];function mu(i=0){return{stage:"offer",layout:i,bells:xc[i],pulls:0}}function gu(i){return mu((i.layout+1)%xc.length)}var Yt={sale:{bion:"There\u2019s a chair free by the stove. The one by the door\u2019s taken.",nikos:"I made nine crossings yesterday. On the tenth I sat in the boat for an hour and let the man on the other side wave.",fee:5,role:"Wine seller",text:"Petrel sold. Bion has his bar. Nikos works the skiff."},grain:{fee:0,bion:"If you want work, put your name down. If you want to know how my hand is, ask me on the way home.",nikos:"He hired six men this morning. Sent two home for being drunk and another one for calling him sir.",role:"Hiring clerk",text:"Nikos found Bion lighter work. Petrel stayed in the family."},hands:{fee:0,bion:"The lad asked for a share of the catch. Good sign. He\u2019s seen us fish.",nikos:"I still wake up early to help him with the jars. By the time I get there he\u2019s sitting on one, eating his breakfast.",role:"Fisherman",text:"The brothers hired a lad to do the lifting. They kept Petrel."},signed:{bion:"Try the olives. Nikos brings me a jar every week. I\u2019m starting to think he\u2019s buying them back off the customers.",nikos:"If Damaris writes, tell her I\u2019ve put three aside already. Four if my brother ever pays for those olives.",fee:2,role:"Wine seller",text:"You witnessed the lease. Nikos kept Petrel and pledged his skiff."},baths:{fee:0,bion:"I went to look at that counter by the baths. I\u2019d have to sell towels as well. I can sell towels.",nikos:"Doros has offered to be our witness. I\u2019ve told him which day. I\u2019ve told his mother which day, too.",role:"Quay porter",text:"The lease went to someone else. The brothers are looking by the baths."}},xu={offer:["Bion","Speak to Bion"],bells:["arch","Quiet the bells at the west arch"],ready:["arch","Wave to Bion at the arch"],public:["Nikos","Answer Nikos at the arch"],figs:["Nikos","Hear what Nikos heard"],lease:["Damaris","Meet Nikos at the wine bar"]};function ao(i){return Yt[i.stage]?["Bion",i.visited?"Quest complete":"Find Bion the next day"]:xu[i.stage]}function _u(i){let e=i?.layout,t=mu(Number.isInteger(e)&&xc[e]?e:0);return!i||![...Object.keys(xu),...Object.keys(Yt)].includes(i.stage)||(t.stage=i.stage,t.stage==="bells"&&Number.isInteger(i.bells)&&i.bells>0&&i.bells<=15?(t.pulls=Number.isSafeInteger(i.pulls)&&i.pulls>0?i.pulls:0,(i.bells!==15||t.pulls>0)&&(t.bells=i.bells)):t.stage!=="offer"&&t.stage!=="bells"&&(t.bells=0),Yt[t.stage]&&i.visited===!0&&(t.visited=!0)),t}function yu(i){let e;for(let t=1;t<=15;t++){let n=i,s=[];gr.forEach((r,o)=>{t&1<<o&&(n^=r,s.push(o))}),!n&&(!e||s.length<e.length)&&(e=s)}return e}var Pp={offer:{accept:"bells"},ready:{sell:"sale",expose:"public",listen:"figs"},public:{tell:"grain",private:"hands"},figs:{follow:"lease",decline:"baths"},lease:{witness:"signed",decline:"baths"}};function _c({balance:i,pledge:e}){return i!==10?"Nikos taps the stack. \u201CThere\u2019s twenty there already. She only wants thirty in all.\u201D":e!=="skiff"?"\u201CPetrel\u2019s how I\u2019ll pay her back. It\u2019s the little skiff she can take if I don\u2019t.\u201D":null}function vu(i,e,t){if(e==="witness"&&(!t||_c(t)))return i;if(i.stage==="bells"&&Number.isInteger(e)&&gr[e]){let s=i.bells^gr[e];return{...i,stage:s?"bells":"ready",bells:s,pulls:i.pulls+1}}if(Yt[i.stage]&&e==="finish"&&!i.visited)return{...i,visited:!0};let n=Pp[i.stage]?.[e];return typeof n!="string"?i:{...i,stage:n}}var xr=(i,e,t)=>({who:i,text:e,mood:t}),Ke=(i,e)=>xr("Bion",i,e),Sn=(i,e)=>xr("Nikos",i,e),so=(i,e)=>xr("Damaris",i,e),Mn=(i,e)=>xr("you",i,e),Lt=(i,e)=>({who:e,text:i,silent:!0}),ln=(i,e,t)=>({label:i,to:e,mood:t}),cn=(i,e,t)=>({label:i,to:e,event:t,silent:!0}),mt=(i,...e)=>({lines:i,choices:e}),gi=cn("Walk away.","walk"),oo=cn("Leave."),gc=ln("What do you need the money for?","hand"),du=ln("Could Nikos buy your half?","short"),ro=cn("Back to the harbor.",null,"finish"),Lp=cn("Leave without signing.","lost","decline"),Dp={offer:mt([Ke("How loud can you shout?","wary")],ln("HOW MUCH?","loud","shout"),ln("What do you need shouted?","job"),cn("Pull your sleeve free.","walk")),loud:mt([Lt("The man at the shrine turns round. Bion smiles and waves.","Bion"),Ke("Lovely. That\u2019s about right.","smile"),Ke("Five obols. Keep it down for a bit.","quiet")],ln("What\u2019s the job?","job"),gi),walk:mt([Lt("Bion steps aside. A moment later you hear him trying his luck with someone else.","Bion"),Ke("How loud can you shout?"),xr("Ione","You know damn well how loud I can shout, Bion.","dry")],oo),job:mt([Ke("See the fellow at the shrine? My brother Nikos.","wary"),Ke("When he walks through this arch and takes his fingers out of his ears, shout \u201CSell it!\u201D"),Ke("Five obols if you do it.")],ln("Why\u2019s he got his fingers in his ears?","hermes"),ln("Sell what?","boat"),gi),hermes:mt([Ke("You whisper a question to Hermes, stop up your ears and walk out of the market."),Ke("First thing you hear outside, that\u2019s his answer."),Mn("And you want it to be me."),Ke("Well, he\u2019d know my voice.","dry")],ln("What\u2019s he thinking of selling?","terms"),gi),terms:mt([Ke("Our fishing boat, Petrel. Half his, half mine. We\u2019ve got a buyer offering sixty obols. I want my thirty."),Mn("What will he do for work?"),Ke("He\u2019s still got his little skiff. Says there\u2019s no money in ferrying people across the bay.")],gc,gi),boat:mt([Ke("Our fishing boat, Petrel. We own half each. There\u2019s a man offering sixty obols for her."),Ke("I want my thirty. Nikos says he can\u2019t make a living ferrying people in his little skiff."),Ke("So he\u2019s gone to ask Hermes."),Mn("And if I shout, he\u2019ll take that for an answer?"),Ke("That\u2019s how it works here. You ask Hermes, cover your ears and walk out. First thing you hear outside is what the god says.")],gc,ln("Why don\u2019t you shout it?","voice"),gi),voice:mt([Ke("We shared a bed till I was fourteen. I can\u2019t so much as fart in the next room without him knowing it\u2019s me.","dry")],gc,gi),hand:mt([Lt("Bion rests his right hand on the wall. With his left he straightens two of the fingers.","Bion"),Ke("Dropped a jar of oil yesterday. That\u2019s the third.","down"),Ke("The woman who runs the wine bar\u2019s giving up the lease. Thirty obols and the place is mine. I can do most of it sitting down.")],du,ln("Does he know about your hand?","oil"),gi),oil:mt([Ke("He knows about the oil."),Mn("What did you tell him?"),Ke("That I\u2019d been drinking.","down"),Mn("And that\u2019s better?"),Ke("I can tell him I\u2019ve stopped drinking.","quiet")],du,gi),short:mt([Ke("He\u2019s got twenty. My half\u2019s worth thirty. I asked the landlady if she\u2019d wait for the other ten."),Ke("She\u2019s off to live with her son in Rhodes. She wants the lot before she goes."),Mn("Where\u2019s my five coming from, then?"),Lt("Bion counts five obols into his palm.","Bion"),Ke("There goes the wine for opening night.","dry"),Lt("A gust off the bay sets the bells clattering overhead.","Bion"),Ke("Oh, hell. Last time those went off he took it to mean he should join the navy."),Ke("Tie them up first, will you? The cords are linked. Then give me a wave and I\u2019ll let him through.")],cn("Take the job. Quiet the bells.",null,"accept"),gi),waiting:mt([Ke("Keep the bells quiet. Wave when you\u2019re ready."),Ke("Five obols to shout \u201CSell it!\u201D as soon as his hands come down.","quiet")],oo),question:mt([Sn("Give me a minute. I\u2019m trying to work out how to ask a god a question without telling him what to say.","down")],oo),answer:mt([Lt("A boy puts two figs back. Ione opens her mouth to call after him. Nikos lowers his hands. You can speak first.","Nikos")],{...ln("Sell it!","sold","shout"),event:"sell"},{...ln("Bion offered me five obols to shout \u201CSell it!\u201D","public"),event:"expose"},cn("Keep quiet and listen.","figs","listen")),sold:mt([Lt("Your voice echoes off the houses. Nikos looks up at the sky.","Nikos"),Sn("All right, then.","down"),Lt("Nikos goes to shake hands with the buyer. Bion slips you five warm coins.","Bion"),Ke("Come by the wine bar tomorrow. I\u2019ll put out some olives.","smile")],cn("Let the evening pass.")),public:mt([Sn("Five? I\u2019ve been buying your bloody drinks all week.","dry"),Ke("Can we do this somewhere else?","wary"),Sn("No, I think we\u2019ve got a pretty good crowd.","dry"),Lt("Bion walks off. Nikos watches him go.","Nikos")],{...ln("He\u2019s having trouble with his hand.","told"),event:"tell"},{...ln("Go after him. He ought to tell you himself.","alone"),event:"private"}),told:mt([Sn("His hand?"),Mn("He\u2019s losing his grip. He wants to take over the wine bar."),Lt("Nikos looks at the oil stain down the front of Bion\u2019s tunic.","Nikos"),Sn("Oh, shit. I made him pay for that jar.","down")],cn("Let him catch up with Bion.")),alone:mt([Lt("Nikos follows Bion down the steps. Whatever they say to each other is lost in the noise of the market.","Nikos")],cn("Let the evening pass.")),figs:mt([xr("Ione","Take them, love. Your mother can pay me when she\u2019s got it.","smile"),Lt("The boy takes the figs. Nikos watches him run off.","Nikos"),Sn("Did you hear that?"),Mn("I did."),Sn("Come with me to the wine bar. I want the landlady to hear that word for word.")],cn("Meet him at the wine bar.",null,"follow"),cn("Repeat the words and go.","lost","decline")),lease:mt([Lt("Nikos sets twenty obols on the counter.","Nikos"),Sn("I\u2019m buying Bion\u2019s half of our fishing boat. Here\u2019s twenty towards his lease. I\u2019ll owe you ten."),so("I\u2019ve already told him. Thirty up front.","dry"),Sn("I asked Hermes. Go on, tell her what he said.")],ln("Take them, love. Your mother can pay me when she\u2019s got it.","termsOfLease")),termsOfLease:mt([so("That\u2019s very generous of my mother. She\u2019s been dead nine years.","dry"),Sn("Look, if I don\u2019t pay by spring, you can have my skiff."),Lt("She runs her thumb down the little stack of coins.","Damaris"),so("The little one tied up at the pier?"),Sn("That\u2019s the one."),so("All right. I\u2019ll give your friend here two obols to witness it.")],{...cn("Check the wax tablet.","seal","witness"),challenge:"lease"},Lp),seal:mt([Lt("You press your seal into the wax. Damaris pays you from her own purse.","Damaris"),so("Here\u2019s your two. You\u2019d be amazed how often a man forgets which boat he meant.","dry")],cn("Let the evening pass.")),lost:mt([Lt("By the time Nikos returns with Doros as a witness, Damaris has already let the bar.","Nikos")],cn("Let the evening pass.")),sale:mt([Lt("Bion\u2019s put a stool by the stove. There\u2019s a second one beside it.","Bion"),Mn("Is Nikos coming?"),Ke("He\u2019s taking people across the bay in the skiff. Said he\u2019d come when he\u2019d earned what he used to make fishing.","down"),Lt("Bion stirs the pot.","Bion"),Ke("Have you eaten?")],ro),grain:mt([Lt("Bion is taking names for a crew to unload the grain boats. He holds the tablet steady with his knee.","Bion"),Ke("Nikos got me this. Reckons I can tell a lazy bastard when I see one."),Mn("And the boat?"),Ke("Still ours."),Lt("He hands you the tablet.","Bion"),Ke("Next time somebody asks about my hand, send them to me.","quiet")],ro),hands:mt([Ke("We\u2019ve taken on a lad to do my lifting. Wages come out of my half of the catch."),Mn("Did you tell Nikos?"),Ke("Showed him. He tried to straighten the fingers for me."),Lt("He looks towards the pier.","Bion"),Ke("He was always a bit thick about what he could mend.","smile")],ro),signed:mt([Lt("Bion is behind the counter, pouring with his left hand.","Bion"),Mn("I thought you couldn\u2019t afford wine."),Ke("I had five obols left over, didn\u2019t I?","smile"),Lt("He gives you the first cup.","Bion")],ro),baths:mt([Ke("Nikos took Doros along to witness the lease. Too late. Somebody else got it."),Mn("What will you do?"),Ke("There\u2019s another counter to let by the baths. I\u2019m taking a witness with me this time.")],ro)};function bu(i,e){return e==="afterBion"?mt([Ke(Yt[i.stage].bion)],oo):e==="afterNikos"?mt([Sn(Yt[i.stage].nikos)],oo):Dp[e]}function Mu(i,e){if(Yt[i.stage]&&e==="Nikos")return"afterNikos";if(i.visited&&e==="Bion")return"afterBion";if(e==="Bion"){if(i.stage==="offer"||Yt[i.stage])return i.stage;if(i.stage==="bells"||i.stage==="ready")return"waiting"}if(e==="Nikos"){if(["public","figs","lease"].includes(i.stage))return i.stage;if(!Yt[i.stage])return"question"}if(e==="Damaris"&&i.stage==="lease")return"lease"}var Su="obol.port.player.v2";function wu(i){let e=!0;function t(l){try{return JSON.parse(i.getItem(l))}catch{return e=!1,null}}let n=t(Su),s=n?.oracle??t("obol.port.oracle.v1"),r=_u(s),o=uu(n?.life);n||Yi(o,Yt[r.stage]?.fee);let a={oracle:r,life:o,look:n?.look??t("obol.port.look.v1"),recent:Array.isArray(s?.recent)?s.recent.filter(l=>typeof l=="string").slice(-34):[],get saved(){return e},save(){try{i.setItem(Su,JSON.stringify({look:a.look,life:o,oracle:{...a.oracle,recent:a.recent}})),e=!0}catch{e=!1}return e}};return a}function Tu(i){let e=null,t=0;function n({spot:l,dish:c,once:h=!1},f=t){let d=As(i,l,c);return d?{error:d}:(e={spot:l,dish:c,once:h,tool:l&&io(i,l),start:f,ticks:fu(i,l,c)},{})}function s(){e=null}function r(){if(e)return e.spot&&io(i,e.spot)!==e.tool?"Fishing gear changed. Cast again.":As(i,e.spot,e.dish)}function o(l){let c=[];for(;t<l;){if(t++,i.tick++,!e||t<e.start+e.ticks)continue;let{spot:h,dish:f,once:d}=e,p=r(),g=p?{error:p}:mr(i,h?{type:"catch",id:h}:{type:"cook",id:f}),x=g.error||r();d||x?s():e.start=t,c.push({...g,finished:!e,reason:h?x:null})}return c}function a(l){return e?Math.max(0,Math.min(1,(l-e.start)/e.ticks)):0}return{start:n,cancel:s,advance:o,progress:a,invalid:r,get job(){return e}}}var lo=(i,e)=>i>=-5.27&&i<=11.6&&e>=-10.75&&e<=12.6||i>=-9.76&&i<=-5&&Math.abs(e+3.6)<=.91,yc=(i,e)=>i>=-30&&i<=-8.17&&e>=-.03&&e<=17;function zn(i,e){return Math.atan2(Math.sin(e-i),Math.cos(e-i))}function Eu(i){let n=(d,p)=>Math.round((d+12)/.25)+100*Math.round((p+12)/.25),s=d=>[d%100*.25-12,Math.floor(d/100)*.25-12],r=(d,p)=>lo(d,p)&&!i.some(([g,x,m,u])=>u===void 0?(d-g)**2+(p-x)**2<m*m:Math.abs(g-d)<m&&Math.abs(x-p)<u),o=([d,p],[g,x])=>{if(!lo(d,p)||!lo(g,x))return!1;let m=g-d,u=x-p,y=m*m+u*u;if(!y)return r(d,p);if(d<-5.27!=g<-5.27&&Math.abs(p+u*(-5.27-d)/m+3.6)>.91)return!1;for(let[b,_,T,S]of i){let A=b-d,C=_-p;if(S===void 0){let M=Math.min(1,Math.max(0,(A*m+C*u)/y));if((A-m*M)**2+(C-u*M)**2<T*T-1e-10)return!1}else{if(!m&&Math.abs(A)>=T||!u&&Math.abs(C)>=S)continue;let M=m?(A-Math.sign(m)*T)/m:-1/0,v=u?(C-Math.sign(u)*S)/u:-1/0,P=m?(A+Math.sign(m)*T)/m:1/0,I=u?(C+Math.sign(u)*S)/u:1/0;if(Math.max(0,M,v)<Math.min(1,P,I)-1e-10)return!1}}return!0},a=new Set;for(let d=0;d<1e4;d++)r(...s(d))&&a.add(d);let l=new Map,c=[1,-1,100,-100,101,99,-101,-99];function h(d,p,g){if(!g&&l.has(d))return l.get(d);let x=[];for(let m of c){let u=d+m;if(!a.has(u))continue;let y=s(u);o(p,y)&&x.push({j:u,p:y,length:Math.hypot(y[0]-p[0],y[1]-p[1])})}return g||l.set(d,x),x}function f(d,p){if(r(...p)&&o(d,p))return[p];if(!r(...p)){let S=1/0,A=p;for(let C of a){let[M,v]=s(C),P=(M-p[0])**2+(v-p[1])**2;P<S&&(S=P,A=[M,v])}p=A}let g=S=>Math.hypot(S[0]-p[0],S[1]-p[1]),x=n(...d),m=[x],u=new Map([[x,{cost:0,score:0,p:d}]]),y=x;for(;m.length;){let S=0;for(let M=1;M<m.length;M++)u.get(m[M]).score<u.get(m[S]).score&&(S=M);let A=m[S];m[S]=m[m.length-1],m.pop();let C=u.get(A);if(g(C.p)<g(u.get(y).p)&&(y=A),g(C.p)<.25*.75)break;for(let{j:M,p:v,length:P}of h(A,C.p,A===x)){let I=C.cost+P;(u.get(M)?.cost??1/0)<=I+1e-7||(u.has(M)||m.push(M),u.set(M,{from:A,p:v,cost:I,score:I+g(v)}))}}let b=[];for(let S=y;S!==x;S=u.get(S).from)b.unshift(u.get(S).p);o(u.get(y).p,p)&&b.push(p);let _=[],T=d;for(;b.length;){let S=b.length-1;for(;S>0&&!o(T,b[S]);)S--;_.push(T=b[S]),b.splice(0,S+1)}return _}return{free:r,route:f,clear:o}}var Is=600,oa=1.64,aa=3.92,Ps=[-9.32,-3.075],_r=18,vc=21,Cs=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]),Rs=(i,e)=>Math.atan2(e[0]-i[0],e[1]-i[1]),Cu=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t];function Up(i,e,t,n,s){let r=[],o=0,a=i;for(let d of e){let p=Cs(a,d);p<1e-7||(r.push({a,b:d,from:o,d:p}),o+=p,a=d)}if(!r.length)return null;t=Math.min(t,Math.sqrt(2*_r*o));let l=Math.min(n,Math.sqrt((2*o+t*t/vc)/(1/vc+1/_r))),c=Math.abs(l-t)/vc,h=Math.max(0,(o-(t+l)*c/2-l*l/(2*_r))/l),f=c+h+l/_r;return{steps:r,length:o,speed:t,peak:l,start:s,ramp:c,cruise:h,duration:f}}function Au(i,e){let t=i.find(n=>e<n.from+n.d);return t?Cu(t.a,t.b,(e-t.from)/t.d):i.at(-1).b}function Np(i,e){let{steps:t,length:n,start:s,duration:r,peak:o,ramp:a,cruise:l}=i,c=(e-s)/1e3,h,f;if(c>=r)return{point:t.at(-1).b,speed:0,d:n,heading:Rs(t.at(-1).a,t.at(-1).b)};c<a?(h=i.speed+(o-i.speed)*c/a,f=(h+i.speed)*c/2):c<a+l?(h=o,f=(o+i.speed)*a/2+o*(c-a)):(h=_r*(r-c),f=n-h*h/(2*_r));let d=Au(t,f);return{point:d,speed:h,d:f,heading:Rs(d,Au(t,f+.11*h+.02))}}function Fp(i,e,t){let{point:n,reach:s=.94,landing:r}=t;if(r){let h=i.route(e,r);return Cs(h.at(-1)??e,r)<.19?h:null}let o=Rs(n,e),a=[];Cs(e,n)<=s+.18&&Cs(e,n)>s-.24&&a.push(e);for(let h=0;h<20;h++){let f=o+Math.ceil(h/2)*(h%2?-1:1)*Math.PI/10,d=[n[0]+s*Math.sin(f),n[1]+s*Math.cos(f)];i.free(...d)&&a.push(d)}let l=a.filter(h=>t.solid||i.clear(h,Cu(n,h,.56))),c=l.find(h=>i.clear(e,h));if(c)return[c];for(let h of l){let f=i.route(e,h);if(Cs(f.at(-1)??e,h)<=.12)return f}return null}function Ru(i,e,t=[0,.29]){let n={at:0,point:t,heading:-.05,speed:0,metres:0,running:!1,route:null,action:null,focus:null},s=[],r=0,o=n;function a(d,p){if(!d.route)return{...d,at:p};let{point:g,speed:x,d:m,heading:u}=Np(d.route,p),y=d.action?.point,b=y?zn(u,Rs(g,y)):0,_=Math.max(0,1-(d.route.length-m)/.23);return{...d,at:p,point:g,speed:x,metres:d.route.base+m,route:x===0&&p>d.route.start?null:d.route,heading:u+b*_}}function l(d,p,g,x=d.running){let m=d.speed;p.length&&(m*=Math.max(0,Math.cos(zn(d.heading,Rs(d.point,p[0])))));let u=Up(d.point,p,m,x?aa:oa,d.at);return u&&(u.base=d.metres),{...d,action:g,running:x,route:u,speed:u?m:0,focus:g?.id??null,heading:u?Rs(d.point,p[0]):g?Rs(d.point,g.point):d.heading}}function c(d,p,g){switch(p.type){case"pace":{if(typeof p.running!="boolean")return null;if(!d.route)return{...d,running:p.running};let x=d.route.steps.filter(m=>m.from+m.d>d.metres-d.route.base+1e-7).map(m=>m.b);return l(d,x,d.action,p.running)}case"walk":return!Array.isArray(p.point)||p.point.length!==2||!p.point.every(Number.isFinite)?null:l(d,i.route(d.point,p.point),null);case"act":{let x=e.get(p.id);if(!x?.verbs.includes(p.verb))return null;let m={id:p.id,verb:p.verb,point:g},u=Fp(i,d.point,{...x,point:g});return u&&l(d,u,m)}case"stop":return l(d,[],null);case"release":return{...d,focus:null};default:return null}}function h(d){let p=d.type==="act"?e.get(d.id)?.point.slice():void 0,g=c(o,d,p);return g?(s.push({at:r,input:{...d,point:d.point?.slice()},observed:p}),o=g,!0):!1}function f(d){r+=d;let p=[];for(;r+1e-7>=n.at+Is;){let g=n.at+Is;for(let x of s)n=a(n,x.at),n=c(n,x.input,x.observed)??n;if(s=[],n=a(n,g),!n.route&&n.action){let x=n.action,m=e.get(x.id);m&&Cs(m.point,x.point)<.15&&Cs(n.point,m.landing??m.point)<=(m.landing?.2:(m.reach??.94)+.2)?p.push({...x,tick:g/Is}):(n.focus=null,p.push({verb:"miss"})),n.action=null}o=n}return o=a(o,r),p}return{send:h,advance:f,get view(){return o},get snapshot(){return n}}}var kp={new:["Nikos","Speak to Nikos about the cat"],errand:["Thaleia","Take the coin to Thaleia"],story:["Thaleia","Tell Thaleia about Myrto"],refund:["Nikos","Return the coin to Nikos"],bowl:["bowl","Put a sardine in the cat\u2019s bowl"],watch:["bowl","Feed the cat before the first shift"],jar:[null,"The cat\u2019s meals are paid for till summer."],regulars:[null,"Nikos buys his own dinner here now."],hired:[null,"There\u2019s a stool for the new gull keeper."]};function yr(i){let[e,t]=kp[i.breakfast];return{id:e,label:t,verb:e==="bowl"?"feed":"talk"}}var Iu=(i,e)=>({who:i,text:e}),Vn=i=>Iu("you",i),co=(i,e)=>({who:i,text:e,silent:!0}),Bt=(i,e)=>({label:i,run:e,silent:!0});function Pu({account:i,sequence:e,choose:t,say:n,leave:s,save:r,world:o}){let a=i.life,l=Bt("Leave.",s),c=(d,p=!1)=>{let g=mr(a,{type:"breakfast",choice:d,stall:p});o.sites.sync(a),r(),s(),n(g.error??g.text??yr(a).label,a.credit?"Breakfast for One \xB7 Complete":"Breakfast for One")};function h(d,p){let g=Bt("Ask about something else.",p),x=m=>Iu(d,m);if(d==="Nikos"&&a.breakfast==="new")return e([x("Here. Pay for the cat\u2019s breakfast tomorrow, would you? Don\u2019t say who sent it.")],[Bt("Why can\u2019t you do it?",()=>e([Vn("Why can\u2019t you do it?"),x("I tried. Bought a mullet, left an extra coin on the scales. Got halfway down the pier and there it was, tucked up under the gills."),x("She\u2019ll take it from you. Tell Thaleia you\u2019re fond of the cat.")],[Bt("Take the coin.",()=>c("take")),l])),Bt("Take the coin to Thaleia.",()=>c("take")),g,l]),!0;if(d==="Myrto"&&a.breakfast==="errand")return e([x("You\u2019re going to the fish stall? Take this along. It\u2019s for the cat.")],[Bt("Somebody\u2019s paid for tomorrow.",()=>e([Vn("Somebody\u2019s paid for tomorrow."),x("Friday, then."),Vn("Is everybody doing this?"),x("Oh, I hope so."),x("When I came here, I slept under the baths. Thaleia\u2019s father paid me a fish a day to keep the gulls off his stall."),Vn("Did it work?"),x("He gave me a stool. An hour in, I\u2019d be asleep."),co(d,"She wipes the wet coin on her skirt."),x("He\u2019d wake me up to pay me.")],[Bt("I\u2019ll tell her about the stool. Keep your coin.",()=>c("hear"))])),g,l]),!0;if(d==="Thaleia"){let m=Bt("Trade at the stall.",()=>t({verb:"trade",id:"fish"}));if(["errand","story"].includes(a.breakfast)){let y=[Bt("Put it in the jar.",()=>e([x("I\u2019ll need a bigger jar. Here, would you put a sardine in his bowl while I finish this order?")],[Bt("I\u2019ll feed him.",()=>c("pool"))])),Bt("Would you like me to give it back?",()=>e([x("Please. Tell him the stall\u2019s doing all right."),Vn("Is it?"),x("It will be if I can get them to buy their own bloody dinners.")],[Bt("Take the coin back.",()=>c("return"))])),Bt("Let me think.",s)];return a.breakfast==="story"&&y.unshift(Bt("Myrto told me about her first job.",()=>e([Vn("Your father used to pay Myrto in fish. Could you do that for somebody?"),x("Pay them to do what?"),Vn("Keep the gulls off tomorrow."),co(d,"Thaleia turns the jar over. She counts the coins into little piles of three."),x("There\u2019s a lad who comes round at closing time for the heads. Says he\u2019s got six cats at home."),x("I\u2019ll ask him. Here, give ours his fish. I\u2019m going to see if we\u2019ve still got that stool.")],[Bt("I\u2019ll feed him.",()=>c("hire"))]))),e([x("Can I get you something?")],[Bt("Somebody\u2019s paid for the cat\u2019s breakfast.",()=>e([Vn("Somebody\u2019s paid for the cat\u2019s breakfast."),x("Was it Nikos?"),Vn("I\u2019d rather keep that to myself."),co(d,"She lifts the lid of a jar. There are eleven coins inside."),x("That\u2019s just this week.")],y)),m,g,l]),!0}let u={jar:"He\u2019s paid up till the middle of summer.",hired:"Don\u2019t sit there. That\u2019s somebody\u2019s job.",regulars:"Nikos bought a whole mullet yesterday. I gave him his change in front of witnesses.",bowl:"His bowl\u2019s beside the stall. Mind your fingers.",watch:"There\u2019s his bowl. You can use one of mine."}[a.breakfast];if(u)return e([x(u)],[m,g,l]),!0}return d==="Nikos"&&a.breakfast==="refund"?(e([Vn("Thaleia says the stall\u2019s doing all right. She\u2019d like you to buy your own dinner."),x("Well. In that case, I\u2019ll have a mullet."),co(d,"He holds out the coin again."),Vn("You can do that bit yourself.")],[Bt("Leave him to it.",()=>c("return"))]),!0):!1}function f(){let d=[];Nn(a,"fish")&&d.push(Bt("Give him one of your sardines.",()=>c("feed"))),d.push(Bt("Use the fish Thaleia set aside.",()=>c("feed",!0)),Bt("Catch a fresh one at the inner pier.",()=>t({verb:"fish",id:"shallows"})),l),e([co("cat","You tap the rim of the bowl. A paw comes down on your hand to keep it there.")],d)}return{speak:h,bowl:f}}var Lu='<path stroke="#e2bb71" d="M12 39 33 6"/><path fill="#91b579" d="M17 31Q5 30 7 20Q17 20 17 31M17 31Q23 21 34 26Q26 35 17 31M22 22Q12 18 16 9Q24 13 22 22M24 19Q31 10 39 15Q35 23 24 19M29 13Q26 6 35 3Q39 10 29 13"/>';function ho(i,e,t=!1){return'<g transform="rotate(-38 22 22)"><path fill="'+e+'" d="M21 18 17 9Q26 9 29 16M23 29 18 34 16 28"/><path fill="'+i+'" d="M39 22Q30 6 11 20L3 14 5 22 3 30 11 24Q30 38 39 22Z"/><path fill="'+e+'" stroke="none" d="M12 23Q28 29 37 22Q29 35 12 23"/><path fill="none" d="M30 16Q25 22 30 28"/><circle fill="#202425" stroke="#f6df9a" cx="33" cy="21" r="2"/>'+(t?'<path stroke="#73381e" d="M14 20 17 25M19 18 22 26M24 18 26 25"/>':'<path stroke="#fff8dc" d="m16 20 8-2"/>')+"</g>"}var Op={bag:'<path fill="none" stroke="#e9c07d" stroke-width="3" d="M13 18Q12 2 22 4Q32 2 31 18"/><path fill="#a14d2a" d="M8 16Q22 12 36 16L39 36Q22 43 5 36Z"/><path fill="#d88040" d="M7 12Q22 9 37 12L36 24 22 29 8 24Z"/><path fill="#82391f" d="M19 12H25V35H19Z"/><circle cx="22" cy="26" r="4" fill="#f5ca66"/>',skills:'<path fill="#d48b45" d="M4 36 33 7 36 10 8 40Z"/>'+ho("#96d9d8","#4a929b")+'<path fill="#e48b32" d="M32 40Q19 37 26 26L30 32Q35 28 32 21Q46 33 32 40"/><path fill="#ffdf72" stroke="none" d="M32 39Q28 36 34 30Q38 36 32 39"/>',coin:'<g fill="#cc7e18"><ellipse cx="16" cy="31" rx="12" ry="6"/><ellipse cx="16" cy="26" rx="12" ry="6"/><ellipse cx="16" cy="21" rx="12" ry="6"/><ellipse fill="#fbd36c" cx="16" cy="16" rx="12" ry="6"/><circle cx="29" cy="25" r="12" fill="#f7b839"/><circle cx="29" cy="25" r="8" fill="#d08927"/><path fill="#fff1a0" d="m29 19 4 6-4 6-4-6Z"/></g>',fish:ho("#94d9dc","#558baf"),mullet:ho("#ed8b59","#f6ca6e"),grilled:ho("#e6ac58","#a2532d",!0),roast:ho("#e18e45","#ffce7e",!0)+'<g transform="translate(23 19) scale(.53)">'+Lu+"</g>",thyme:Lu,octopus:'<path fill="none" stroke="#f18d82" stroke-width="4" d="M14 21Q10 32 4 28M18 22Q19 42 9 35M22 24Q21 42 29 37M26 23Q37 39 39 27M29 21Q41 26 39 17"/><path fill="#ca6365" d="M12 24Q3 5 22 4Q37 6 30 23Q24 30 12 24"/><path fill="none" stroke="#ffbba1" d="M13 14Q14 8 20 8"/><circle cx="17" cy="19" r="2" fill="#ffe8aa"/><circle cx="25" cy="19" r="2" fill="#ffe8aa"/>',skewer:'<path stroke-width="3" stroke="#edce7f" d="M5 39 39 5"/><g transform="rotate(45 22 22)" fill="#cf623a"><rect x="13" y="4" width="18" height="9" rx="4"/><rect x="12" y="15" width="20" height="9" rx="4"/><rect x="14" y="26" width="16" height="9" rx="4"/><path stroke="#ffc480" stroke-width="3" d="M18 8h7m-8 11h7m-6 11h5"/></g>',pearl:'<circle fill="#c88391" cx="21" cy="24" r="15"/><circle fill="#f9c8c1" cx="23" cy="21" r="12" stroke="none"/><circle cx="26" cy="17" r="5" fill="ivory" stroke="none"/><path fill="#fff7d8" d="M34 1 36 7 42 9 36 11 34 17 32 11 26 9 32 7Z"/>',line:'<g fill="#c7813e"><path d="M4 29 27 5 33 11 10 35Z"/><path stroke="#ffdc95" stroke-width="3" d="m10 20 9 9m-6-12 9 9m-6-12 9 9m-6-12 9 9"/></g><path fill="none" stroke="#fbe7b5" d="M21 17Q36 2 36 25"/><path fill="none" stroke="#b3d5d9" stroke-width="3" d="M36 24Q39 46 25 37Q22 36 23 30L27 33"/>',rod:'<path fill="#e5a757" d="M4 37Q19 10 36 4Q18 20 9 41Z"/><path stroke-width="3" d="m11 28 5 4m2-13 4 3"/><path stroke="#fff5c4" d="m36 5-3 21"/><ellipse fill="#dc562e" cx="33" cy="30" rx="4" ry="7"/>',net:'<path fill="#508087" stroke="#fac97b" d="M23 6Q25 18 39 31Q30 42 4 35Q16 23 23 6Z"/><path stroke="#ffda97" fill="none" d="m17 19 13 17m-18-9 7 10m10-18L13 36m20-11L23 37M23 6Q13 10 17 4Q22 0 23 6Q34 16 38 9"/>',bait:'<path fill="none" stroke="#6a3122" stroke-width="8" d="M8 13C2 35 37 1 33 18S6 28 14 35Q21 41 35 29"/><path fill="none" stroke="#ff9779" stroke-width="5" d="M8 13C2 35 37 1 33 18S6 28 14 35Q21 41 35 29"/>'};function uo(i){return'<svg aria-hidden="true" viewBox="0 0 44 44" stroke="#482b23" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">'+Op[i]+"</svg>"}var Zt=i=>document.getElementById(i);function ht(i,e,t,n){let s=document.createElement(e);return s.className=t,n&&(s.textContent=n),i.append(s),s}function Hn(i,e,t,n=""){let s=ht(i,"button",n,e);return s.onclick=t,s}function bc(i,e){let t=ht(i,"span","mini");t.innerHTML=uo(e)}function Bp(i,e){let t=pr(e),n=ra(t),s=ht(i,"div","meter");ht(s,"i","").style.width=100*(e-n)/(ra(t+1)-n)+"%"}function Du({account:i,world:e,player:t,travel:n,choose:s,say:r,away:o,clear:a}){let l=i.life,c=Zt("ledger"),h=Zt("pages"),f=Zt("receipt"),d=Zt("working"),p=Tu(l),g=null,x=null,m=!1,u=0,y=["bag","skills"];e.sites.sync(l);function b(){return g?(c.hidden=!0,g=null,y.forEach(N=>Zt(N).setAttribute("aria-expanded","false")),!0):!1}function _(N,H=""){a(),b(),g=N,x=null,m=!1,y.includes(N)&&Zt(N).setAttribute("aria-expanded","true"),c.hidden=!1,f.textContent=H,h.scrollTop=0,Z()}for(let N of y)Zt(N).insertAdjacentHTML("afterbegin",uo(N)),Zt(N).onclick=()=>g===N?b():_(N);Zt("putAway").onclick=b;function T(N){let H=mr(l,N);if(!H.error){let W=p.invalid();W&&(S(),H.text=(H.text||"")+" "+W),i.save(),e.sites.sync(l)}return g?(f.textContent=H.error||H.text||"",Z()):(H.error||H.text)&&r(H.error||H.text),H}function S(){p.cancel(),d.hidden=!0}Zt("stopWork").onclick=S;function A(N,H,W=!1){let{error:K}=p.start({spot:N,dish:H,once:W},n.snapshot.at/Is);if(K){N?_("skills",K):f.textContent=K;return}b();let{job:ae}=p,oe=H||Ot[N].catch;d.hidden=!1,Zt("workIcon").innerHTML=uo(oe),Zt("workName").textContent=H?"Cooking \xB7 "+pt[oe].name:Ot[N].name+" \xB7 "+pt[ae.tool].name,Zt("reward").textContent=H?"Turning over the coals\u2026":"Waiting for a bite\u2026",Zt("progress").style.transform="scaleX(0)"}function C({id:N,verb:H}){switch(H){case"fish":A(N);break;case"trade":_(N);break;case"cook":_("hearth");break;case"pickup":T({type:"pickup",index:e.targets.get(N).index});break}}function M(N){if(N.error){d.hidden=!0,r(N.error);return}i.save();let H=N.text+" \xB7 +"+N.xp+" XP",W=N.up?N.skill+" level "+N.level+"!":"";if(Zt("reward").textContent=H,g&&Z(),N.finished)d.hidden=!0,r(H+(N.reason?" \xB7 "+N.reason:""),W||"Finished");else if(W){let K=N.skill==="Fishing"?Object.values(Ot).find(ae=>ae.level===N.level)?.catch:Object.keys(ri).find(ae=>ri[ae].level===N.level);r(K?"Unlocked \xB7 "+pt[K].name:H,W)}}function v(N){for(let W of p.advance(n.snapshot.at/Is))M(W);g==="skills"&&u!==Zi(l.tick)&&Z();let H=p.progress(n.view.at/Is);p.job&&(Zt("progress").style.transform="scaleX("+H+")"),e.sites.update(N,l,t(),p.job,H)}function P(N,H){if(o()){f.textContent="Return to the dock first.";return}s({id:N,verb:H})}function I(N,H,W,K,ae){let oe=Hn(h,"",()=>P(N,H),"trip");oe.dataset.place=N,ae&&bc(oe,ae);let Y=ht(oe,"span","label",W);return K&&ht(Y,"small","",K),ht(oe,"span","arrow","\u203A"),oe}function B(){let N=ht(h,"div","pack");function H(K){let ae=x;m=!1,x=null,T({type:"move",index:ae,to:K})}l.bag.forEach((K,ae)=>{let oe=Hn(N,"",()=>{if(x!==null&&(m||!K))return H(ae);x=K&&ae!==x?ae:null,m=!1,f.textContent="",Z()},"slot");oe.setAttribute("aria-pressed",x===ae),oe.title=K?pt[K.id].name:"Empty slot "+(ae+1),oe.setAttribute("aria-label",oe.title+(K&&K.qty>1?" \xD7 "+K.qty:"")),K&&(bc(oe,K.id),K.qty>1&&ht(oe,"b","",K.qty),oe.draggable=!0,oe.ondragstart=Y=>Y.dataTransfer.setData("application/x-obol",String(ae))),oe.ondragover=Y=>Y.preventDefault(),oe.ondrop=Y=>{Y.preventDefault();let Q=Y.dataTransfer.getData("application/x-obol");Q!==""&&l.bag[+Q]&&(x=+Q,H(ae))}});let W=l.bag[x];if(W){let K=pt[W.id];ht(h,"h3","",K.name),ht(h,"p","",m?"Select a slot to move or swap.":K.about+(K.food?" Eat for +25% Fishing XP on "+K.food+" catches.":""));let ae=ht(h,"div","actions"),oe=Y=>{let Q=x;x=null,m=!1,T({type:Y,index:Q,point:n.view.point})};K.food&&Hn(ae,"Eat",()=>oe("eat"),"primary"),["line","rod","net"].includes(W.id)&&Hn(ae,"Fish",()=>_("skills"),"primary"),["fish","mullet","octopus"].includes(W.id)&&Hn(ae,"Go to grill",()=>P("hearth","cook"),"primary"),Hn(ae,m?"Cancel":"Move",()=>{m=!m,Z()}),o()||Hn(ae,"Drop",()=>oe("drop"))}else ht(h,"p","","Select an item to examine it. Drag or use Move to rearrange."),I("shallows","fish","Fish at the inner pier","Sardines \xB7 Level 1","fish");l.fed&&ht(h,"p","perk","+25% Fishing XP \xB7 "+l.fed+" catches left"),l.pending&&ht(h,"p","perk",l.pending+" obols waiting for space."),l.ground.length&&(ht(h,"h3","","On the ground"),l.ground.forEach((K,ae)=>I("drop"+ae,"pickup",pt[K.id].name+" \xD7 "+K.qty,"Walk to pick up",K.id)))}function G(N){let H=l.xp[N],W=pr(H),K=ht(h,"h3","",N+" \xB7 "+W);ht(K,"span","",H+" / "+ra(W+1)+" XP"),Bp(h,H)}function q(){G("Fishing"),u=Zi(l.tick);for(let[H,W]of Object.entries(Ot)){let K=[pt[W.catch].name,pt[W.gear[0]].name,...Object.keys(W.cost??{}).map(oe=>pt[oe].name)].join(" \xB7 "),ae=I(H,"fish",W.name+" \xB7 Lv "+W.level,K,W.catch);u===H&&(ae.classList.add("feeding"),ht(ae,"b","","Shoal"))}ht(h,"p","","Fish until your bag fills or you move. Follow the gull for a bonus catch and 50% more XP."),G("Cooking"),I("hearth","cook","Quayside grill",Object.entries(ri).map(([H,W])=>"Lv "+W.level+" "+pt[Object.keys(W.cost)[0]].name).join(" \xB7 "),"grilled"),ht(h,"h3","","Trade");for(let[H,W]of Object.entries(no))I(H,"trade",W.name,{fish:"Gear, bait & fresh fish",fruit:"Thyme & provisions",counter:"Best prices for hot meals"}[H],{fish:"rod",fruit:"thyme",counter:"skewer"}[H]);let N=yr(l);ht(h,"h3","","Breakfast for One"),N.id?I(N.id,N.verb,N.label):ht(h,"p","perk",N.label+" Thaleia pays 3 obols per sardine."),l.breakfast==="errand"&&I("Myrto","talk","Ask Myrto at the spring","Optional")}function D(N,H){let W=ht(h,"div","wares");bc(W,N);let K=ht(W,"div","label",pt[N].name);return ht(K,"small","",H),W}function k(){let N=no[g];ht(h,"p","merchant",N.line);for(let H of["sell","buy"]){let W=H==="sell",K=Object.keys(W?N.buys:N.stock);ht(h,"h3","",W?"Sell from bag":"Buy");let ae=K.filter(oe=>!W||Nn(l,oe));ae.length||ht(h,"p","","Buys "+K.map(oe=>pt[oe].name.toLowerCase()).join(", ")+".");for(let oe of ae){let Y=mc(l,g,oe,W),Q=Nn(l,oe),ve=W?Q:pt[oe].stack?5:1,Le=D(oe,(Y?Y+" obol"+(Y===1?"":"s"):"Free")+(Q?" \xB7 Have "+Q:"")),Ce=je=>T({type:H,id:oe,shop:g,qty:je});Hn(Le,W?"Sell":"Buy",()=>Ce(1),"primary"),ve>1&&Hn(Le,W?"All":"\xD75",()=>Ce(ve))}}}function U(){G("Cooking"),ht(h,"p","","Meals give +25% Fishing XP. The wine bar buys cooked fish.");for(let[N,H]of Object.entries(ri)){let W=Object.keys(H.cost),K=As(l,null,N),ae=D(N,"Lv "+H.level+" \xB7 "+H.xp+" XP");Hn(ae,"Cook",()=>A(null,N,!0),"primary").disabled=!!K,Hn(ae,"All",()=>A(null,N)).disabled=!!K,ht(h,"p",K?"":"perk",W.map(oe=>pt[oe].name+" \xD7 "+Nn(l,oe)).join("  +  ")+(K?" \xB7 "+K:""))}I("shallows","fish","Catch sardines",null,"fish"),I("fruit","trade","Buy thyme",null,"thyme")}function Z(){let N=h.scrollTop;h.replaceChildren(),Zt("ledgerTitle").textContent={bag:"Bag \xB7 "+pc(l)+"/"+28,skills:"Skills",hearth:"Quayside grill"}[g]||no[g].name,Zt("pocket").innerHTML=uo("coin")+Nn(l,"coin"),g==="bag"?B():g==="skills"?q():g==="hearth"?U():k(),i.saved||ht(h,"p","","Saving is unavailable on this device."),h.scrollTop=N}return{update:v,stop:S,arrive:C,close:b}}function Uu(i,{pick:e,choose:t,options:n,hover:s,drag:r,zoom:o,dismiss:a}){let l=new Map,c=!1,h,f=null;function d(){s(null),f=null}i.onwheel=x=>{x.preventDefault(),d(),a();let m=x.deltaY*(x.deltaMode===1?20:x.deltaMode===2?innerHeight:1);o(Math.exp(Math.max(-250,Math.min(250,m))*.0016))},i.oncontextmenu=x=>x.preventDefault(),i.onpointerdown=x=>{d(),a(),clearTimeout(h);let{pointerId:m,clientX:u,clientY:y}=x;i.setPointerCapture(m),l.set(m,{x:u,y}),c=l.size>1||x.button===1,!c&&x.pointerType!=="mouse"&&(h=setTimeout(()=>{c=!0,n(e(u,y,!0),u,y)},440))};function p(){let[x,m]=l.values();return Math.hypot(x.x-m.x,x.y-m.y)}i.onpointermove=x=>{let{clientX:m,clientY:u}=x,y=l.get(x.pointerId);if(!y){x.pointerType==="mouse"&&(f={x:m,y:u},s(e(m,u),m,u));return}let b=m-y.x,_=u-y.y;if(!c&&Math.hypot(b,_)<(x.pointerType==="mouse"?5:9))return;c=!0,clearTimeout(h);let T=l.size===2?p():0;y.x=m,y.y=u,l.size===1?(i.style.cursor="grabbing",r(b,_)):T&&p()&&o(T/p())},i.onpointerleave=d,i.onpointercancel=i.onlostpointercapture=x=>{l.delete(x.pointerId)&&(clearTimeout(h),c=!0,i.style.cursor="")},i.onpointerup=x=>{if(clearTimeout(h),!l.delete(x.pointerId)||(i.style.cursor="",c))return;let m=x.clientX,u=x.clientY,y=e(m,u,x.pointerType!=="mouse");x.button===2?n(y,m,u):x.button===0&&t(y[0])};let g=0;return function(m){f&&m-g>.09&&(s(e(f.x,f.y),f.x,f.y),g=m)}}var nf=0,nh=1,sf=2;var ih=1,Ka=2,oi=3,wi=0,fn=1,Wt=2,Li=0,ks=1,sh=2,rh=3,oh=4,rf=5,is=100,of=101,af=102,lf=103,cf=104,hf=200,uf=201,ff=202,df=203,Aa=204,Ca=205,pf=206,mf=207,gf=208,xf=209,_f=210,yf=211,vf=212,bf=213,Mf=214,ja=0,Qa=1,el=2,Os=3,tl=4,nl=5,il=6,sl=7,ah=0,Sf=1,wf=2,Di=0,Tf=1,Ef=2,Af=3,Cf=4,Rf=5,If=6,Pf=7;var lh=300,qs=301,Ys=302,rl=303,ol=304,Fo=306,ss=1e3,ns=1001,Ra=1002,xn=1003,Lf=1004;var ko=1005;var hn=1006,al=1007;var ai=1008,ch=1008,Jn=1009,hh=1010,uh=1011,zr=1012,ll=1013,cs=1014,li=1015,hs=1016,cl=1017,hl=1018,Vr=1020,fh=35902,dh=35899,ph=1021,mh=1022,On=1023,Dr=1026,Hr=1027,Oo=1028,ul=1029,gh=1030,fl=1031;var dl=1033,Bo=33776,zo=33777,Vo=33778,Ho=33779,pl=35840,ml=35841,gl=35842,xl=35843,_l=36196,yl=37492,vl=37496,bl=37808,Ml=37809,Sl=37810,wl=37811,Tl=37812,El=37813,Al=37814,Cl=37815,Rl=37816,Il=37817,Pl=37818,Ll=37819,Dl=37820,Ul=37821,Nl=36492,Fl=36494,kl=36495,Ol=36283,Bl=36284,zl=36285,Vl=36286;var _o=2300,Ia=2301,Ea=2302,Yc=2400,Zc=2401,Jc=2402;var Df=3200,Uf=3201;var xh=0,Nf=1,Ui="",Qt="srgb",Bs="srgb-linear",yo="linear",gt="srgb";var Fs=7680;var $c=519,Ff=512,kf=513,Of=514,_h=515,Bf=516,zf=517,Vf=518,Hf=519,Kc=35044;var yh="300 es",qn=2e3,vo=2001;var Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sc=Math.PI/180,Pa=180/Math.PI;function Go(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function zp(i,e){return(i%e+e)%e}function wc(i,e,t){return(1-t)*i+t*e}function fo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var it=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ei=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==d||c!==p||h!==g){let m=1-a,u=l*d+c*p+h*g+f*x,y=u>=0?1:-1,b=1-u*u;if(b>Number.EPSILON){let T=Math.sqrt(b),S=Math.atan2(T,u*y);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let _=a*y;if(l=l*m+d*_,c=c*m+p*_,h=h*m+g*_,f=f*m+x*_,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*f+l*p-c*d,e[t+1]=l*g+h*d+c*f-a*p,e[t+2]=c*g+h*p+a*d-l*f,e[t+3]=h*g-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"YZX":this._x=d*h*f+c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f-d*p*g;break;case"XZY":this._x=d*h*f-c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new z,Nu=new Ei,Je=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],u=s[6],y=s[1],b=s[4],_=s[7],T=s[2],S=s[5],A=s[8];return r[0]=o*x+a*y+l*T,r[3]=o*m+a*b+l*S,r[6]=o*u+a*_+l*A,r[1]=c*x+h*y+f*T,r[4]=c*m+h*b+f*S,r[7]=c*u+h*_+f*A,r[2]=d*x+p*y+g*T,r[5]=d*m+p*b+g*S,r[8]=d*u+p*_+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ec.makeScale(e,t)),this}rotate(e){return this.premultiply(Ec.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ec=new Je;function vh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gf(){let i=bo("canvas");return i.style.display="block",i}var Fu={};function Ur(i){i in Fu||(Fu[i]=!0,console.warn(i))}function Wf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ku=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let i={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bs]:{primaries:e,whitePoint:n,transfer:yo,toXYZ:ku,fromXYZ:Ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:ku,fromXYZ:Ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),i}var at=Vp();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,La=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vr===void 0&&(vr=bo("canvas")),vr.width=e.width,vr.height=e.height;let s=vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hp=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Go(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ac(s[o].image)):r.push(Ac(s[o]))}else r=Ac(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?La.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gp=0,Cc=new z,un=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ns,s=ns,r=hn,o=ai,a=On,l=Jn,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Go(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case Ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case Ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=lh;un.DEFAULT_ANISOTROPY=1;var yt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(p+1)/2,T=(u+1)/2,S=(h+d)/4,A=(f+x)/4,C=(g+m)/4;return b>_&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=A/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=C/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=C/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new un(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mo=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(po),ca.subVectors(this.max,po),br.subVectors(e.a,po),Mr.subVectors(e.b,po),Sr.subVectors(e.c,po),Ji.subVectors(Mr,br),$i.subVectors(Sr,Mr),Ls.subVectors(br,Sr);let t=[0,-Ji.z,Ji.y,0,-$i.z,$i.y,0,-Ls.z,Ls.y,Ji.z,0,-Ji.x,$i.z,0,-$i.x,Ls.z,0,-Ls.x,-Ji.y,Ji.x,0,-$i.y,$i.x,0,-Ls.y,Ls.x,0];return!Rc(t,br,Mr,Sr,ca)||(t=[1,0,0,0,1,0,0,0,1],!Rc(t,br,Mr,Sr,ca))?!1:(ha.crossVectors(Ji,$i),t=[ha.x,ha.y,ha.z],Rc(t,br,Mr,Sr,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new z,new z,new z,new z,new z,new z,new z,new z],Gn=new z,la=new An,br=new z,Mr=new z,Sr=new z,Ji=new z,$i=new z,Ls=new z,po=new z,ca=new z,ha=new z,Ds=new z;function Rc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ds.fromArray(i,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Wp=new An,mo=new z,Ic=new z,Fr=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(Ic)),this.expandByPoint(mo.copy(e.center).sub(Ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_i=new z,Pc=new z,ua=new z,Ki=new z,Lc=new z,fa=new z,Dc=new z,zs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pc.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(Pc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ua),a=Ki.dot(this.direction),l=-Ki.dot(ua),c=Ki.lengthSq(),h=Math.abs(1-o*o),f,d,p,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Pc).addScaledVector(ua,d),p}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){Lc.subVectors(t,e),fa.subVectors(n,e),Dc.crossVectors(Lc,fa);let o=this.direction.dot(Dc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,e);let l=a*this.direction.dot(fa.crossVectors(Ki,fa));if(l<0)return null;let c=a*this.direction.dot(Lc.cross(Ki));if(c<0||l+c>o)return null;let h=-a*Ki.dot(Dc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,s,r,o,a,l,c,h,f,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,d,p,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,f,d,p,g,x,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),o=1/wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*f,g=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*f,g=c*h,x=c*f;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*f,g=c*h,x=c*f;t[0]=d-x*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*f,g=a*h,x=a*f;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*f,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*f,t[8]=g*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+g,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+x,t[5]=o*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xp,e,qp)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),ji.crossVectors(n,wn),ji.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),ji.crossVectors(n,wn)),ji.normalize(),da.crossVectors(wn,ji),s[0]=ji.x,s[4]=da.x,s[8]=wn.x,s[1]=ji.y,s[5]=da.y,s[9]=wn.y,s[2]=ji.z,s[6]=da.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],u=n[14],y=n[3],b=n[7],_=n[11],T=n[15],S=s[0],A=s[4],C=s[8],M=s[12],v=s[1],P=s[5],I=s[9],B=s[13],G=s[2],q=s[6],D=s[10],k=s[14],U=s[3],Z=s[7],N=s[11],H=s[15];return r[0]=o*S+a*v+l*G+c*U,r[4]=o*A+a*P+l*q+c*Z,r[8]=o*C+a*I+l*D+c*N,r[12]=o*M+a*B+l*k+c*H,r[1]=h*S+f*v+d*G+p*U,r[5]=h*A+f*P+d*q+p*Z,r[9]=h*C+f*I+d*D+p*N,r[13]=h*M+f*B+d*k+p*H,r[2]=g*S+x*v+m*G+u*U,r[6]=g*A+x*P+m*q+u*Z,r[10]=g*C+x*I+m*D+u*N,r[14]=g*M+x*B+m*k+u*H,r[3]=y*S+b*v+_*G+T*U,r[7]=y*A+b*P+_*q+T*Z,r[11]=y*C+b*I+_*D+T*N,r[15]=y*M+b*B+_*k+T*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],u=e[15];return g*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*p-n*l*p)+x*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+t*c*f-t*a*p-r*o*f+n*o*p+r*a*h-n*c*h)+u*(-s*a*h-t*l*f+t*a*d+s*o*f-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],u=e[15],y=f*m*c-x*d*c+x*l*p-a*m*p-f*l*u+a*d*u,b=g*d*c-h*m*c-g*l*p+o*m*p+h*l*u-o*d*u,_=h*x*c-g*f*c+g*a*p-o*x*p-h*a*u+o*f*u,T=g*f*l-h*x*l-g*a*d+o*x*d+h*a*m-o*f*m,S=t*y+n*b+s*_+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=y*A,e[1]=(x*d*r-f*m*r-x*s*p+n*m*p+f*s*u-n*d*u)*A,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*u+n*l*u)*A,e[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*p-n*l*p)*A,e[4]=b*A,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*u+t*d*u)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*u-t*l*u)*A,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*p+t*l*p)*A,e[8]=_*A,e[9]=(g*f*r-h*x*r-g*n*p+t*x*p+h*n*u-t*f*u)*A,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*u+t*a*u)*A,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*p-t*a*p)*A,e[12]=T*A,e[13]=(h*x*s-g*f*s+g*n*d-t*x*d-h*n*m+t*f*m)*A,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*A,e[15]=(o*f*s-h*a*s+h*n*l-t*f*l-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,d=r*c,p=r*h,g=r*f,x=o*h,m=o*f,u=a*f,y=l*c,b=l*h,_=l*f,T=n.x,S=n.y,A=n.z;return s[0]=(1-(x+u))*T,s[1]=(p+_)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(d+u))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+b)*A,s[9]=(m-y)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),a=wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);let c=1/r,h=1/o,f=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=f,Wn.elements[9]*=f,Wn.elements[10]*=f,t.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=qn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===qn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===vo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=qn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===qn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===vo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wr=new z,Wn=new bt,Xp=new z(0,0,0),qp=new z(1,1,1),ji=new z,da=new z,wn=new z,Bu=new bt,zu=new Ei,Yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yp=0,Vu=new z,Tr=new Ei,yi=new bt,pa=new z,go=new z,Zp=new z,Jp=new Ei,Hu=new z(1,0,0),Gu=new z(0,1,0),Wu=new z(0,0,1),Xu={type:"added"},$p={type:"removed"},Er={type:"childadded",child:null},Uc={type:"childremoved",child:null},sn=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Yn,n=new Ei,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Je}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(Wu,e)}translateOnAxis(e,t){return Vu.copy(e).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(Wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(go,pa,this.up):yi.lookAt(pa,go,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(yi),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xu),Er.child=e,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($p),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xu),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,Zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,Jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};sn.DEFAULT_UP=new z(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new z,vi=new z,Nc=new z,bi=new z,Ar=new z,Cr=new z,qu=new z,Fc=new z,kc=new z,Oc=new z,Bc=new yt,zc=new yt,Vc=new yt,ts=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),vi.subVectors(n,t),Nc.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(vi),l=Xn.dot(Nc),c=vi.dot(vi),h=vi.dot(Nc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Bc.setScalar(0),zc.setScalar(0),Vc.setScalar(0),Bc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,n),Vc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bc,r.x),o.addScaledVector(zc,r.y),o.addScaledVector(Vc,r.z),o}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),vi.subVectors(e,t),Xn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Xn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,n),Cr.subVectors(r,n),Fc.subVectors(e,n);let l=Ar.dot(Fc),c=Cr.dot(Fc);if(l<=0&&c<=0)return t.copy(n);kc.subVectors(e,s);let h=Ar.dot(kc),f=Cr.dot(kc);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ar,o);Oc.subVectors(e,r);let p=Ar.dot(Oc),g=Cr.dot(Oc);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Cr,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return qu.subVectors(r,s),a=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(qu,a);let u=1/(m+x+d);return o=x*u,a=d*u,t.copy(n).addScaledVector(Ar,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Hc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=zp(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Hc(o,r,e+1/3),this.g=Hc(o,r,e),this.b=Hc(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=Xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return at.workingToColorSpace(nn.copy(this),e),Math.round(ot(nn.r*255,0,255))*65536+Math.round(ot(nn.g*255,0,255))*256+Math.round(ot(nn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Qt){at.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(ma);let n=wc(Qi.h,ma.h,t),s=wc(Qi.s,ma.s,t),r=wc(Qi.l,ma.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new qe;qe.NAMES=Xf;var Kp=0,Ai=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Go(),this.name="",this.type="Material",this.blending=ks,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ca,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$c&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kt=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new z,ga=new it,jp=0,En=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kc,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fo(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fo(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fo(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kc&&(e.usage=this.usage),e}};var So=class extends En{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wo=class extends En{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends En{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qp=0,Fn=new bt,Gc=new sn,Rr=new z,Tn=new An,xo=new An,Jt=new z,Kt=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vh(e)?wo:So)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Gc.lookAt(e),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Tn.min,xo.min),Tn.expandByPoint(Jt),Jt.addVectors(Tn.max,xo.max),Tn.expandByPoint(Jt)):(Tn.expandByPoint(xo.min),Tn.expandByPoint(xo.max))}Tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Jt.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(e,c),Jt.add(Rr)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new z,l[C]=new z;let c=new z,h=new z,f=new z,d=new it,p=new it,g=new it,x=new z,m=new z;function u(C,M,v){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),f.fromBufferAttribute(n,v),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),f.sub(c),p.sub(d),g.sub(d);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(P),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(x),a[M].add(x),a[v].add(x),l[C].add(m),l[M].add(m),l[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,M=y.length;C<M;++C){let v=y[C],P=v.start,I=v.count;for(let B=P,G=P+I;B<G;B+=3)u(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let b=new z,_=new z,T=new z,S=new z;function A(C){T.fromBufferAttribute(s,C),S.copy(T);let M=a[C];b.copy(M),b.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(S,M);let P=_.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,P)}for(let C=0,M=y.length;C<M;++C){let v=y[C],P=v.start,I=v.count;for(let B=P,G=P+I;B<G;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,f=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let u=0;u<h;u++)d[g++]=c[p++]}return new En(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yu=new bt,Us=new zs,xa=new Fr,Zu=new z,_a=new z,ya=new z,va=new z,Wc=new z,ba=new z,Ju=new z,Ma=new z,Mt=class extends sn{constructor(e=new Kt,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Wc.fromBufferAttribute(f,e),o?ba.addScaledVector(Wc,h):ba.addScaledVector(Wc.sub(t),h))}t.add(ba)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(xa.containsPoint(Us.origin)===!1&&(Us.intersectSphere(xa,Zu)===null||Us.origin.distanceToSquared(Zu)>(e.far-e.near)**2))&&(Yu.copy(r).invert(),Us.copy(e.ray).applyMatrix4(Yu),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],u=o[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,T=b;_<T;_+=3){let S=a.getX(_),A=a.getX(_+1),C=a.getX(_+2);s=Sa(this,u,e,n,c,h,f,S,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let y=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=Sa(this,o,e,n,c,h,f,y,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],u=o[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,T=b;_<T;_+=3){let S=_,A=_+1,C=_+2;s=Sa(this,u,e,n,c,h,f,S,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let y=m,b=m+1,_=m+2;s=Sa(this,o,e,n,c,h,f,y,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function e0(i,e,t,n,s,r,o,a){let l;if(e.side===fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===wi,a),l===null)return null;Ma.copy(a),Ma.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ma);return c<t.near||c>t.far?null:{distance:c,point:Ma.clone(),object:i}}function Sa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,_a),i.getVertexPosition(l,ya),i.getVertexPosition(c,va);let h=e0(i,e,t,n,_a,ya,va,Ju);if(h){let f=new z;ts.getBarycoord(Ju,_a,ya,va,f),s&&(h.uv=ts.getInterpolatedAttribute(s,a,l,c,f,new it)),r&&(h.uv1=ts.getInterpolatedAttribute(r,a,l,c,f,new it)),o&&(h.normal=ts.getInterpolatedAttribute(o,a,l,c,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};ts.getNormal(_a,ya,va,d.normal),h.face=d,h.barycoord=f}return h}var rs=class i extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(f,2));function g(x,m,u,y,b,_,T,S,A,C,M){let v=_/A,P=T/C,I=_/2,B=T/2,G=S/2,q=A+1,D=C+1,k=0,U=0,Z=new z;for(let N=0;N<D;N++){let H=N*P-B;for(let W=0;W<q;W++){let K=W*v-I;Z[x]=K*y,Z[m]=H*b,Z[u]=G,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[u]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(W/A),f.push(1-N/C),k+=1}}for(let N=0;N<C;N++)for(let H=0;H<A;H++){let W=d+H+q*N,K=d+H+q*(N+1),ae=d+(H+1)+q*(N+1),oe=d+(H+1)+q*N;l.push(W,K,oe),l.push(K,ae,oe),U+=6}a.addGroup(p,U,M),p+=U,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=Zs(i[t]);for(let s in n)e[s]=n[s]}return e}function t0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Hl={clone:Zs,merge:rn},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=t0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},To=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new z,$u=new it,Ku=new it,$t=class extends To{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(Sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,$u,Ku),t.subVectors(Ku,$u)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ir=-90,Pr=1,Na=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Ir,Pr,e,t);s.layers=this.layers,this.add(s);let r=new $t(Ir,Pr,e,t);r.layers=this.layers,this.add(r);let o=new $t(Ir,Pr,e,t);o.layers=this.layers,this.add(o);let a=new $t(Ir,Pr,e,t);a.layers=this.layers,this.add(a);let l=new $t(Ir,Pr,e,t);l.layers=this.layers,this.add(l);let c=new $t(Ir,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Eo=class extends un{constructor(e=[],t=qs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fa=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rs(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Li});r.uniforms.tEquirect.value=t;let o=new Mt(s,r),a=t.minFilter;return t.minFilter===ai&&(t.minFilter=hn),new Na(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Mi=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},s0={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),u=this._getHandJoint(c,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ao=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ci=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Vs=class extends un{constructor(e=null,t=1,n=1,s,r,o,a,l,c=xn,h=xn,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xc=new z,r0=new z,o0=new Je,gn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xc.subVectors(n,t).cross(r0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||o0.getNormalMatrix(e),s=this.coplanarPoint(Xc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ns=new Fr,a0=new it(.5,.5),wa=new z,Br=class{constructor(e=new gn,t=new gn,n=new gn,s=new gn,r=new gn,o=new gn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],u=r[11],y=r[12],b=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,u-g,T-y).normalize(),s[1].setComponents(c+o,p+h,u+g,T+y).normalize(),s[2].setComponents(c+a,p+f,u+x,T+b).normalize(),s[3].setComponents(c-a,p-f,u-x,T-b).normalize(),n)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,p-d,u-m,T-_).normalize();else if(s[4].setComponents(c-l,p-d,u-m,T-_).normalize(),t===qn)s[5].setComponents(c+l,p+d,u+m,T+_).normalize();else if(t===vo)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=a0.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wa.x=s.normal.x>0?e.max.x:e.min.x,wa.y=s.normal.y>0?e.max.y:e.min.y,wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ri=class extends un{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Co=class extends un{constructor(e,t,n=cs,s,r,o,a=xn,l=xn,c,h=Dr,f=1){if(h!==Dr&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ro=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Hs=class i extends Kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new z,h=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ka=class i extends Kt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],g=0,x=[],m=n/2,u=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(p,2));function y(){let _=new z,T=new z,S=0,A=(t-e)/n;for(let C=0;C<=r;C++){let M=[],v=C/r,P=v*(t-e)+e;for(let I=0;I<=s;I++){let B=I/s,G=B*l+a,q=Math.sin(G),D=Math.cos(G);T.x=P*q,T.y=-v*n+m,T.z=P*D,f.push(T.x,T.y,T.z),_.set(q,A,D).normalize(),d.push(_.x,_.y,_.z),p.push(B,1-v),M.push(g++)}x.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let v=x[M][C],P=x[M+1][C],I=x[M+1][C+1],B=x[M][C+1];(e>0||M!==0)&&(h.push(v,P,B),S+=3),(t>0||M!==r-1)&&(h.push(P,I,B),S+=3)}c.addGroup(u,S,0),u+=S}function b(_){let T=g,S=new it,A=new z,C=0,M=_===!0?e:t,v=_===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),g++;let P=g;for(let I=0;I<=s;I++){let G=I/s*l+a,q=Math.cos(G),D=Math.sin(G);A.x=M*D,A.y=m*v,A.z=M*q,f.push(A.x,A.y,A.z),d.push(0,v,0),S.x=q*.5+.5,S.y=D*.5*v+.5,p.push(S.x,S.y),g++}for(let I=0;I<s;I++){let B=T+I,G=P+I;_===!0?h.push(G,G+1,B):h.push(G+1,G,B),C+=3}c.addGroup(u,C,_===!0?1:2),u+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Io=class i extends ka{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oa=class i extends Kt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new z,_=new z,T=new z;for(let S=0;S<t.length;S+=3)p(t[S+0],b),p(t[S+1],_),p(t[S+2],T),l(b,_,T,y)}function l(y,b,_,T){let S=T+1,A=[];for(let C=0;C<=S;C++){A[C]=[];let M=y.clone().lerp(_,C/S),v=b.clone().lerp(_,C/S),P=S-C;for(let I=0;I<=P;I++)I===0&&C===S?A[C][I]=M:A[C][I]=M.clone().lerp(v,I/P)}for(let C=0;C<S;C++)for(let M=0;M<2*(S-C)-1;M++){let v=Math.floor(M/2);M%2===0?(d(A[C][v+1]),d(A[C+1][v]),d(A[C][v])):(d(A[C][v+1]),d(A[C+1][v+1]),d(A[C+1][v]))}}function c(y){let b=new z;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let y=new z;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=m(y)/2/Math.PI+.5,T=u(y)/Math.PI+.5;o.push(_,1-T)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){let b=o[y+0],_=o[y+2],T=o[y+4],S=Math.max(b,_,T),A=Math.min(b,_,T);S>.9&&A<.1&&(b<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,b){let _=y*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function g(){let y=new z,b=new z,_=new z,T=new z,S=new it,A=new it,C=new it;for(let M=0,v=0;M<r.length;M+=9,v+=6){y.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),S.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),C.set(o[v+4],o[v+5]),T.copy(y).add(b).add(_).divideScalar(3);let P=m(T);x(S,v+0,y,P),x(A,v+2,b,P),x(C,v+4,_,P)}}function x(y,b,_,T){T<0&&y.x===1&&(o[b]=y.x-1),_.x===0&&_.z===0&&(o[b]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var os=class i extends Oa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Rn=class i extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,d=t/l,p=[],g=[],x=[],m=[];for(let u=0;u<h;u++){let y=u*d-o;for(let b=0;b<c;b++){let _=b*f-r;g.push(_,-y,0),x.push(0,0,1),m.push(b/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<a;y++){let b=y+c*u,_=y+c*(u+1),T=y+1+c*(u+1),S=y+1+c*u;p.push(b,_,S),p.push(_,T,S)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Gs=class i extends Kt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,d=(t-e)/s,p=new z,g=new it;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let u=r+m/n*o;p.x=f*Math.cos(u),p.y=f*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let u=0;u<n;u++){let y=u+m,b=y,_=y+n+1,T=y+n+2,S=y+1;a.push(b,_,S),a.push(_,T,S)}}this.setIndex(a),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Po=class i extends Kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new z,f=new z,d=new z;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,y=(s+1)*p+g;o.push(x,m,y),o.push(m,u,y)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Lo=class extends Ai{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Ws=class extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ba=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},za=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ta(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function l0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Va=class extends Xs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zc:r=e,a=2*t-n;break;case Jc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zc:o=e,l=2*n-t;break;case Jc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,u=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let T=0;T!==a;++T)r[T]=u*o[h+T]+y*o[c+T]+b*o[l+T]+_*o[f+T];return r}},Ha=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Ga=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ta(t,this.TimeBufferType),this.values=Ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ta(e.times,Array),values:Ta(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case Ia:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&l0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ea,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Ia;var as=class extends In{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=_o;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Wa.prototype.ValueTypeName="color";var Xa=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="number";var qa=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ei.slerpFlat(r,0,o,c-a,o,c,l);return r}},Do=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends In{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=_o;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="vector";var Za=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qf=new Za,Ja=class{constructor(e){this.manager=e!==void 0?e:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends sn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ii=class extends Uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qc=new bt,ju=new z,Qu=new z,jc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(ju),Qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qu),t.updateMatrixWorld(),qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Pi=class extends To{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qc=class extends jc{constructor(){super(new Pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zn=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Qc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var $a=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Mh="\\[\\]\\.:\\/",c0=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",h0="[^"+Mh.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",Sh),f0=/(WCOD+)?/.source.replace("WCOD",h0),d0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),p0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),m0=new RegExp("^"+u0+f0+d0+p0+"$"),g0=["material","materials","bones","map"],eh=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(c0,"")}static parseTrackName(e){let t=m0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=eh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fy=new Float32Array(1);var ef=new bt,No=class{constructor(e,t,n=0,s=1/0){this.ray=new zs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ef.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ef),this}intersectObject(e,t=!0,n=[]){return th(e,this,n,t),n.sort(tf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)th(e[s],this,n,t);return n.sort(tf),n}};function tf(i,e){return i.distance-e.distance}function th(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)th(r[o],e,t,!0)}}function wh(i,e,t,n){let s=x0(n);switch(t){case ph:return i*e;case Oo:return i*e/s.components*s.byteLength;case ul:return i*e/s.components*s.byteLength;case gh:return i*e*2/s.components*s.byteLength;case fl:return i*e*2/s.components*s.byteLength;case mh:return i*e*3/s.components*s.byteLength;case On:return i*e*4/s.components*s.byteLength;case dl:return i*e*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:case xl:return Math.max(i,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(e,8)/2;case _l:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nl:case Fl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x0(i){switch(i){case Jn:case hh:return{byteLength:1,components:1};case zr:case uh:case hs:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case cs:case ll:case li:return{byteLength:4,components:1};case fh:case dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function gd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function y0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var v0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,M0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,G0=`#define PI 3.141592653589793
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
} // validated`,W0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,am=`#ifdef USE_GRADIENTMAP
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
}`,lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,um=`uniform bool receiveShadow;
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
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,_m=`struct PhysicalMaterial {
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
}`,ym=`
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hm=`#ifdef USE_NORMALMAP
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
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sg=`float getShadowMask() {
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
}`,rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`#include <common>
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
}`,Eg=`#if DEPTH_PACKING == 3200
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
}`,Ag=`#define DISTANCE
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
}`,Cg=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Fg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Og=`#define MATCAP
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define NORMAL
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
}`,Vg=`#define PHONG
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
}`,Hg=`#define PHONG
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
}`,Gg=`#define STANDARD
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define TOON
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
}`,qg=`#define TOON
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
}`,Yg=`uniform float size;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,$g=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,jg=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:v0,alphahash_pars_fragment:b0,alphamap_fragment:M0,alphamap_pars_fragment:S0,alphatest_fragment:w0,alphatest_pars_fragment:T0,aomap_fragment:E0,aomap_pars_fragment:A0,batching_pars_vertex:C0,batching_vertex:R0,begin_vertex:I0,beginnormal_vertex:P0,bsdfs:L0,iridescence_fragment:D0,bumpmap_pars_fragment:U0,clipping_planes_fragment:N0,clipping_planes_pars_fragment:F0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:O0,color_fragment:B0,color_pars_fragment:z0,color_pars_vertex:V0,color_vertex:H0,common:G0,cube_uv_reflection_fragment:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:q0,displacementmap_vertex:Y0,emissivemap_fragment:Z0,emissivemap_pars_fragment:J0,colorspace_fragment:$0,colorspace_pars_fragment:K0,envmap_fragment:j0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:em,envmap_pars_vertex:tm,envmap_physical_pars_fragment:fm,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:sm,fog_fragment:rm,fog_pars_fragment:om,gradientmap_pars_fragment:am,lightmap_pars_fragment:lm,lights_lambert_fragment:cm,lights_lambert_pars_fragment:hm,lights_pars_begin:um,lights_toon_fragment:dm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:xm,lights_physical_pars_fragment:_m,lights_fragment_begin:ym,lights_fragment_maps:vm,lights_fragment_end:bm,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:wm,logdepthbuf_vertex:Tm,map_fragment:Em,map_pars_fragment:Am,map_particle_fragment:Cm,map_particle_pars_fragment:Rm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Lm,morphcolor_vertex:Dm,morphnormal_vertex:Um,morphtarget_pars_vertex:Nm,morphtarget_vertex:Fm,normal_fragment_begin:km,normal_fragment_maps:Om,normal_pars_fragment:Bm,normal_pars_vertex:zm,normal_vertex:Vm,normalmap_pars_fragment:Hm,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:qm,opaque_fragment:Ym,packing:Zm,premultiplied_alpha_fragment:Jm,project_vertex:$m,dithering_fragment:Km,dithering_pars_fragment:jm,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:ng,shadowmap_vertex:ig,shadowmask_pars_fragment:sg,skinbase_vertex:rg,skinning_pars_vertex:og,skinning_vertex:ag,skinnormal_vertex:lg,specularmap_fragment:cg,specularmap_pars_fragment:hg,tonemapping_fragment:ug,tonemapping_pars_fragment:fg,transmission_fragment:dg,transmission_pars_fragment:pg,uv_pars_fragment:mg,uv_pars_vertex:gg,uv_vertex:xg,worldpos_vertex:_g,background_vert:yg,background_frag:vg,backgroundCube_vert:bg,backgroundCube_frag:Mg,cube_vert:Sg,cube_frag:wg,depth_vert:Tg,depth_frag:Eg,distanceRGBA_vert:Ag,distanceRGBA_frag:Cg,equirect_vert:Rg,equirect_frag:Ig,linedashed_vert:Pg,linedashed_frag:Lg,meshbasic_vert:Dg,meshbasic_frag:Ug,meshlambert_vert:Ng,meshlambert_frag:Fg,meshmatcap_vert:kg,meshmatcap_frag:Og,meshnormal_vert:Bg,meshnormal_frag:zg,meshphong_vert:Vg,meshphong_frag:Hg,meshphysical_vert:Gg,meshphysical_frag:Wg,meshtoon_vert:Xg,meshtoon_frag:qg,points_vert:Yg,points_frag:Zg,shadow_vert:Jg,shadow_frag:$g,sprite_vert:Kg,sprite_frag:jg},be={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ci={basic:{uniforms:rn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:rn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new qe(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:rn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:rn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:rn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new qe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:rn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:rn([be.points,be.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:rn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:rn([be.common,be.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:rn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:rn([be.sprite,be.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:rn([be.common,be.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:rn([be.lights,be.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ci.physical={uniforms:rn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Gl={r:0,b:0,g:0},Js=new Yn,Qg=new bt;function e1(i,e,t,n,s,r,o){let a=new qe(0),l=r===!0?0:1,c,h,f=null,d=0,p=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function x(b){let _=!1,T=g(b);T===null?u(a,l):T&&T.isColor&&(u(T,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===Fo)?(h===void 0&&(h=new Mt(new rs(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Zs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Js.copy(_.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(Js)),h.material.toneMapped=at.getTransfer(T.colorSpace)!==gt,(f!==T||d!==T.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=T,d=T.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Mt(new Rn(2,2),new Cn({name:"BackgroundMaterial",uniforms:Zs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=at.getTransfer(T.colorSpace)!==gt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=T,d=T.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function u(b,_){b.getRGB(Gl,bh(i)),n.buffers.color.setClear(Gl.r,Gl.g,Gl.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,u(a,l)},render:x,addToRenderList:m,dispose:y}}function t1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,P,I,B,G){let q=!1,D=f(B,I,P);r!==D&&(r=D,c(r.object)),q=p(v,B,I,G),q&&g(v,B,I,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(v,P,I,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function f(v,P,I){let B=I.wireframe===!0,G=n[v.id];G===void 0&&(G={},n[v.id]=G);let q=G[P.id];q===void 0&&(q={},G[P.id]=q);let D=q[B];return D===void 0&&(D=d(l()),q[B]=D),D}function d(v){let P=[],I=[],B=[];for(let G=0;G<t;G++)P[G]=0,I[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:B,object:v,attributes:{},index:null}}function p(v,P,I,B){let G=r.attributes,q=P.attributes,D=0,k=I.getAttributes();for(let U in k)if(k[U].location>=0){let N=G[U],H=q[U];if(H===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(H=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(H=v.instanceColor)),N===void 0||N.attribute!==H||H&&N.data!==H.data)return!0;D++}return r.attributesNum!==D||r.index!==B}function g(v,P,I,B){let G={},q=P.attributes,D=0,k=I.getAttributes();for(let U in k)if(k[U].location>=0){let N=q[U];N===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(N=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(N=v.instanceColor));let H={};H.attribute=N,N&&N.data&&(H.data=N.data),G[U]=H,D++}r.attributes=G,r.attributesNum=D,r.index=B}function x(){let v=r.newAttributes;for(let P=0,I=v.length;P<I;P++)v[P]=0}function m(v){u(v,0)}function u(v,P){let I=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;I[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),G[v]!==P&&(i.vertexAttribDivisor(v,P),G[v]=P)}function y(){let v=r.newAttributes,P=r.enabledAttributes;for(let I=0,B=P.length;I<B;I++)P[I]!==v[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function b(v,P,I,B,G,q,D){D===!0?i.vertexAttribIPointer(v,P,I,G,q):i.vertexAttribPointer(v,P,I,B,G,q)}function _(v,P,I,B){x();let G=B.attributes,q=I.getAttributes(),D=P.defaultAttributeValues;for(let k in q){let U=q[k];if(U.location>=0){let Z=G[k];if(Z===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor)),Z!==void 0){let N=Z.normalized,H=Z.itemSize,W=e.get(Z);if(W===void 0)continue;let K=W.buffer,ae=W.type,oe=W.bytesPerElement,Y=ae===i.INT||ae===i.UNSIGNED_INT||Z.gpuType===ll;if(Z.isInterleavedBufferAttribute){let Q=Z.data,ve=Q.stride,Le=Z.offset;if(Q.isInstancedInterleavedBuffer){for(let Ce=0;Ce<U.locationSize;Ce++)u(U.location+Ce,Q.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ce=0;Ce<U.locationSize;Ce++)m(U.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ce=0;Ce<U.locationSize;Ce++)b(U.location+Ce,H/U.locationSize,ae,N,ve*oe,(Le+H/U.locationSize*Ce)*oe,Y)}else{if(Z.isInstancedBufferAttribute){for(let Q=0;Q<U.locationSize;Q++)u(U.location+Q,Z.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Q=0;Q<U.locationSize;Q++)m(U.location+Q);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Q=0;Q<U.locationSize;Q++)b(U.location+Q,H/U.locationSize,ae,N,H*oe,H/U.locationSize*Q*oe,Y)}}else if(D!==void 0){let N=D[k];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(U.location,N);break;case 3:i.vertexAttrib3fv(U.location,N);break;case 4:i.vertexAttrib4fv(U.location,N);break;default:i.vertexAttrib1fv(U.location,N)}}}}y()}function T(){C();for(let v in n){let P=n[v];for(let I in P){let B=P[I];for(let G in B)h(B[G].object),delete B[G];delete P[I]}delete n[v]}}function S(v){if(n[v.id]===void 0)return;let P=n[v.id];for(let I in P){let B=P[I];for(let G in B)h(B[G].object),delete B[G];delete P[I]}delete n[v.id]}function A(v){for(let P in n){let I=n[P];if(I[v.id]===void 0)continue;let B=I[v.id];for(let G in B)h(B[G].object),delete B[G];delete I[v.id]}}function C(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function n1(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];t.update(p,n,1)}function l(c,h,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function i1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==On&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===hs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Jn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==li&&!C)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:T,maxSamples:S}}function s1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new gn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,b=y*4,_=u.clippingState||null;l.value=_,_=h(g,d,b,p);for(let T=0;T!==b;++T)_[T]=t[T];u.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let u=p+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<u)&&(m=new Float32Array(u));for(let b=0,_=p;b!==x;++b,_+=4)o.copy(f[b]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function r1(i){let e=new WeakMap;function t(o,a){return a===rl?o.mapping=qs:a===ol&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===rl||a===ol)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Fa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Wr=4,Yf=[.125,.215,.35,.446,.526,.582],js=20,Th=new Pi,Zf=new qe,Eh=null,Ah=0,Ch=0,Rh=!1,Ks=(1+Math.sqrt(5))/2,Gr=1/Ks,Jf=[new z(-Ks,Gr,0),new z(Ks,Gr,0),new z(-Gr,0,Ks),new z(Gr,0,Ks),new z(0,Ks,-Gr),new z(0,Ks,Gr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],o1=new z,ql=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=o1}=r;Eh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eh,Ah,Ch),this._renderer.xr.enabled=Rh,e.scissorTest=!1,Wl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:hs,format:On,colorSpace:Bs,depthBuffer:!1},s=$f(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a1(r)),this._blurMaterial=l1(r,e,t)}return s}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,Th)}_sceneToCubeUV(e,t,n,s,r){let l=new $t(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(Zf),f.toneMapping=Di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new kt({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new Mt(new rs,x),u=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,u=!0):(x.color.copy(Zf),u=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let T=this._cubeSize;Wl(s,_*T,b>2?T:0,T,T),f.setRenderTarget(s),u&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===qs||e.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Wl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Th)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jf[(s-r-1)%Jf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Mt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*js-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):js;m>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${js}`);let u=[],y=0;for(let A=0;A<js;++A){let C=A/x,M=Math.exp(-C*C/2);u.push(M),A===0?y+=M:A<m&&(y+=2*M)}for(let A=0;A<u.length;A++)u[A]=u[A]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let _=this._sizeLods[s],T=3*_*(s>b-Wr?s-b+Wr:0),S=4*(this._cubeSize-_);Wl(t,T,S,3*_,2*_),l.setRenderTarget(t),l.render(f,Th)}};function a1(i){let e=[],t=[],n=[],s=i,r=i-Wr+1+Yf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Wr?l=Yf[o-i+Wr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,x=3,m=2,u=1,y=new Float32Array(x*g*p),b=new Float32Array(m*g*p),_=new Float32Array(u*g*p);for(let S=0;S<p;S++){let A=S%3*2/3-1,C=S>2?0:-1,M=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(M,x*g*S),b.set(d,m*g*S);let v=[S,S,S,S,S,S];_.set(v,u*g*S)}let T=new Kt;T.setAttribute("position",new En(y,x)),T.setAttribute("uv",new En(b,m)),T.setAttribute("faceIndex",new En(_,u)),e.push(T),s>Wr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $f(i,e,t){let n=new kn(i,e,t);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function l1(i,e,t){let n=new Float32Array(js),s=new z(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Kf(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function jf(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Bh(){return`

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
	`}function c1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===rl||l===ol,h=l===qs||l===Ys;if(c||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ql(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new ql(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function h1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function u1(i,e,t,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(f){let d=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let b=0,_=y.length;b<_;b+=3){let T=y[b+0],S=y[b+1],A=y[b+2];d.push(T,S,S,A,A,T)}}else if(g!==void 0){let y=g.array;x=g.version;for(let b=0,_=y.length/3-1;b<_;b+=3){let T=b+0,S=b+1,A=b+2;d.push(T,S,S,A,A,T)}}else return;let m=new(vh(d)?wo:So)(d,1);m.version=x;let u=r.get(f);u&&e.remove(u),r.set(f,m)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function f1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function f(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/o,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let u=0;for(let y=0;y<g;y++)u+=p[y]*x[y];t.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function d1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function p1(i,e,t){let n=new WeakMap,s=new yt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*T*4*f),A=new Mo(S,_,T,f);A.type=li,A.needsUpdate=!0;let C=b*4;for(let v=0;v<f;v++){let P=m[v],I=u[v],B=y[v],G=_*T*4*v;for(let q=0;q<P.count;q++){let D=q*C;p===!0&&(s.fromBufferAttribute(P,q),S[G+D+0]=s.x,S[G+D+1]=s.y,S[G+D+2]=s.z,S[G+D+3]=0),g===!0&&(s.fromBufferAttribute(I,q),S[G+D+4]=s.x,S[G+D+5]=s.y,S[G+D+6]=s.z,S[G+D+7]=0),x===!0&&(s.fromBufferAttribute(B,q),S[G+D+8]=s.x,S[G+D+9]=s.y,S[G+D+10]=s.z,S[G+D+11]=B.itemSize===4?s.w:1)}}d={count:f,texture:A,size:new it(_,T)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function m1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var xd=new un,Qf=new Co(1,1),_d=new Mo,yd=new Ua,vd=new Eo,ed=[],td=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yl(i,e){let t=td[e];t===void 0&&(t=new Int32Array(e),td[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function g1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function v1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;sd.set(n),i.uniformMatrix2fv(this.addr,!1,sd),qt(t,n)}}function b1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;id.set(n),i.uniformMatrix3fv(this.addr,!1,id),qt(t,n)}}function M1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;nd.set(n),i.uniformMatrix4fv(this.addr,!1,nd),qt(t,n)}}function S1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function A1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function P1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qf.compareFunction=_h,r=Qf):r=xd,t.setTexture2D(e||r,s)}function L1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yd,s)}function D1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||vd,s)}function U1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_d,s)}function N1(i){switch(i){case 5126:return g1;case 35664:return x1;case 35665:return _1;case 35666:return y1;case 35674:return v1;case 35675:return b1;case 35676:return M1;case 5124:case 35670:return S1;case 35667:case 35671:return w1;case 35668:case 35672:return T1;case 35669:case 35673:return E1;case 5125:return A1;case 36294:return C1;case 36295:return R1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return U1}}function F1(i,e){i.uniform1fv(this.addr,e)}function k1(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function O1(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function B1(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function z1(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function V1(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function H1(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function G1(i,e){i.uniform1iv(this.addr,e)}function W1(i,e){i.uniform2iv(this.addr,e)}function X1(i,e){i.uniform3iv(this.addr,e)}function q1(i,e){i.uniform4iv(this.addr,e)}function Y1(i,e){i.uniform1uiv(this.addr,e)}function Z1(i,e){i.uniform2uiv(this.addr,e)}function J1(i,e){i.uniform3uiv(this.addr,e)}function $1(i,e){i.uniform4uiv(this.addr,e)}function K1(i,e,t){let n=this.cache,s=e.length,r=Yl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||xd,r[o])}function j1(i,e,t){let n=this.cache,s=e.length,r=Yl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||yd,r[o])}function Q1(i,e,t){let n=this.cache,s=e.length,r=Yl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||vd,r[o])}function ex(i,e,t){let n=this.cache,s=e.length,r=Yl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_d,r[o])}function tx(i){switch(i){case 5126:return F1;case 35664:return k1;case 35665:return O1;case 35666:return B1;case 35674:return z1;case 35675:return V1;case 35676:return H1;case 5124:case 35670:return G1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return q1;case 5125:return Y1;case 36294:return Z1;case 36295:return J1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return ex}}var Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=N1(t.type)}},Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tx(t.type)}},Dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function rd(i,e){i.seq.push(e),i.map[e.id]=e}function nx(i,e,t){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),o=Ih.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rd(t,c===void 0?new Ph(a,i,e):new Lh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Dh(a),rd(t,f)),t=f}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);nx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function od(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ix=37297,sx=0;function rx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ad=new Je;function ox(i){at._getMatrix(ad,at.workingColorSpace,i);let e=`mat3( ${ad.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case yo:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ld(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+rx(i.getShaderSource(e),a)}else return r}function ax(i,e){let t=ox(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lx(i,e){let t;switch(e){case Tf:t="Linear";break;case Ef:t="Reinhard";break;case Af:t="Cineon";break;case Cf:t="ACESFilmic";break;case If:t="AgX";break;case Pf:t="Neutral";break;case Rf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xl=new z;function cx(){at.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function ux(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wo(i){return i!==""}function cd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(dx,mx)}var px=new Map;function mx(i,e){let t=nt[e];if(t===void 0){let n=px.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uh(t)}var gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(gx,xx)}function xx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function _x(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ih?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ka?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function yx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case Ys:e="ENVMAP_TYPE_CUBE";break;case Fo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ys&&(e="ENVMAP_MODE_REFRACTION"),e}function bx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ah:e="ENVMAP_BLENDING_MULTIPLY";break;case Sf:e="ENVMAP_BLENDING_MIX";break;case wf:e="ENVMAP_BLENDING_ADD";break}return e}function Mx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Sx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=_x(t),c=yx(t),h=vx(t),f=bx(t),d=Mx(t),p=hx(t),g=ux(r),x=s.createProgram(),m,u,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),u.length>0&&(u+=`
`)):(m=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),u=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?nt.tonemapping_pars_fragment:"",t.toneMapping!==Di?lx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,ax("linearToOutputTexel",t.outputColorSpace),cx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=Uh(o),o=cd(o,t),o=hd(o,t),a=Uh(a),a=cd(a,t),a=hd(a,t),o=ud(o),a=ud(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let b=y+m+o,_=y+u+a,T=od(s,s.VERTEX_SHADER,b),S=od(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(S)||"",q=I.trim(),D=B.trim(),k=G.trim(),U=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,S);else{let N=ld(s,T,"vertex"),H=ld(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+N+`
`+H)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(D===""||k==="")&&(Z=!1);Z&&(P.diagnostics={runnable:U,programLog:q,vertexShader:{log:D,prefix:m},fragmentShader:{log:k,prefix:u}})}s.deleteShader(T),s.deleteShader(S),C=new Xr(s,x),M=fx(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,ix)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var wx=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fh(e),t.set(e,n)),n}},Fh=class{constructor(e){this.id=wx++,this.code=e,this.usedTimes=0}};function Tx(i,e,t,n,s,r,o){let a=new kr,l=new Nh,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,P,I,B){let G=I.fog,q=B.geometry,D=M.isMeshStandardMaterial?I.environment:null,k=(M.isMeshStandardMaterial?t:e).get(M.envMap||D),U=k&&k.mapping===Fo?k.image.height:null,Z=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let N=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,H=N!==void 0?N.length:0,W=0;q.morphAttributes.position!==void 0&&(W=1),q.morphAttributes.normal!==void 0&&(W=2),q.morphAttributes.color!==void 0&&(W=3);let K,ae,oe,Y;if(Z){let dt=ci[Z];K=dt.vertexShader,ae=dt.fragmentShader}else K=M.vertexShader,ae=M.fragmentShader,l.update(M),oe=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);let Q=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Le=B.isInstancedMesh===!0,Ce=B.isBatchedMesh===!0,je=!!M.map,ie=!!M.matcap,R=!!k,_e=!!M.aoMap,se=!!M.lightMap,ue=!!M.bumpMap,me=!!M.normalMap,tt=!!M.displacementMap,Te=!!M.emissiveMap,Ge=!!M.metalnessMap,Nt=!!M.roughnessMap,Rt=M.anisotropy>0,L=M.clearcoat>0,w=M.dispersion>0,X=M.iridescence>0,ee=M.sheen>0,re=M.transmission>0,j=Rt&&!!M.anisotropyMap,ke=L&&!!M.clearcoatMap,ge=L&&!!M.clearcoatNormalMap,De=L&&!!M.clearcoatRoughnessMap,Ne=X&&!!M.iridescenceMap,fe=X&&!!M.iridescenceThicknessMap,we=ee&&!!M.sheenColorMap,Xe=ee&&!!M.sheenRoughnessMap,Fe=!!M.specularMap,Me=!!M.specularColorMap,et=!!M.specularIntensityMap,F=re&&!!M.transmissionMap,de=re&&!!M.thicknessMap,xe=!!M.gradientMap,Re=!!M.alphaMap,le=M.alphaTest>0,ne=!!M.alphaHash,Pe=!!M.extensions,$e=Di;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&($e=i.toneMapping);let Tt={shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:K,fragmentShader:ae,defines:M.defines,customVertexShaderID:oe,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&B._colorsTexture!==null,instancing:Le,instancingColor:Le&&B.instanceColor!==null,instancingMorph:Le&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Bs,alphaToCoverage:!!M.alphaToCoverage,map:je,matcap:ie,envMap:R,envMapMode:R&&k.mapping,envMapCubeUVHeight:U,aoMap:_e,lightMap:se,bumpMap:ue,normalMap:me,displacementMap:d&&tt,emissiveMap:Te,normalMapObjectSpace:me&&M.normalMapType===Nf,normalMapTangentSpace:me&&M.normalMapType===xh,metalnessMap:Ge,roughnessMap:Nt,anisotropy:Rt,anisotropyMap:j,clearcoat:L,clearcoatMap:ke,clearcoatNormalMap:ge,clearcoatRoughnessMap:De,dispersion:w,iridescence:X,iridescenceMap:Ne,iridescenceThicknessMap:fe,sheen:ee,sheenColorMap:we,sheenRoughnessMap:Xe,specularMap:Fe,specularColorMap:Me,specularIntensityMap:et,transmission:re,transmissionMap:F,thicknessMap:de,gradientMap:xe,opaque:M.transparent===!1&&M.blending===ks&&M.alphaToCoverage===!1,alphaMap:Re,alphaTest:le,alphaHash:ne,combine:M.combine,mapUv:je&&x(M.map.channel),aoMapUv:_e&&x(M.aoMap.channel),lightMapUv:se&&x(M.lightMap.channel),bumpMapUv:ue&&x(M.bumpMap.channel),normalMapUv:me&&x(M.normalMap.channel),displacementMapUv:tt&&x(M.displacementMap.channel),emissiveMapUv:Te&&x(M.emissiveMap.channel),metalnessMapUv:Ge&&x(M.metalnessMap.channel),roughnessMapUv:Nt&&x(M.roughnessMap.channel),anisotropyMapUv:j&&x(M.anisotropyMap.channel),clearcoatMapUv:ke&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&x(M.sheenRoughnessMap.channel),specularMapUv:Fe&&x(M.specularMap.channel),specularColorMapUv:Me&&x(M.specularColorMap.channel),specularIntensityMapUv:et&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:de&&x(M.thicknessMap.channel),alphaMapUv:Re&&x(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(me||Rt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(je||Re),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:W,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:je&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===gt,decodeVideoTextureEmissive:Te&&M.emissiveMap.isVideoTexture===!0&&at.getTransfer(M.emissiveMap.colorSpace)===gt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Wt,flipSided:M.side===fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&M.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function u(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)v.push(P),v.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(y(v,M),b(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function y(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function b(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let v=g[M.type],P;if(v){let I=ci[v];P=Hl.clone(I.uniforms)}else P=M.uniforms;return P}function T(M,v){let P;for(let I=0,B=h.length;I<B;I++){let G=h[I];if(G.cacheKey===v){P=G,++P.usedTimes;break}}return P===void 0&&(P=new Sx(i,v,M,r),h.push(P)),P}function S(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:C}}function Ex(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ax(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function dd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,d,p,g,x,m){let u=i[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=x,u.group=m),e++,u}function a(f,d,p,g,x,m){let u=o(f,d,p,g,x,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):t.push(u)}function l(f,d,p,g,x,m){let u=o(f,d,p,g,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function c(f,d){t.length>1&&t.sort(f||Ax),n.length>1&&n.sort(d||dd),s.length>1&&s.sort(d||dd)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Cx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new pd,i.set(n,[o])):s>=r.length?(o=new pd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new qe};break;case"SpotLight":t={position:new z,direction:new z,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Ix(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Px=0;function Lx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dx(i){let e=new Rx,t=Ix(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new bt,o=new bt;function a(c){let h=0,f=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,u=0,y=0,b=0,_=0,T=0,S=0,A=0;c.sort(Lx);for(let M=0,v=c.length;M<v;M++){let P=c[M],I=P.color,B=P.intensity,G=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=I.r*B,f+=I.g*B,d+=I.b*B;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],B);A++}else if(P.isDirectionalLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,U=t.get(P);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=P.shadow.matrix,y++}n.directional[p]=D,p++}else if(P.isSpotLight){let D=e.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(I).multiplyScalar(B),D.distance=G,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[x]=D;let k=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,k.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[x]=k.matrix,P.castShadow){let U=t.get(P);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=q,_++}x++}else if(P.isRectAreaLight){let D=e.get(P);D.color.copy(I).multiplyScalar(B),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=D,m++}else if(P.isPointLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let k=P.shadow,U=t.get(P);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,U.shadowCameraNear=k.camera.near,U.shadowCameraFar=k.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=D,g++}else if(P.isHemisphereLight){let D=e.get(P);D.skyColor.copy(P.color).multiplyScalar(B),D.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[u]=D,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==u||C.numDirectionalShadows!==y||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==T||C.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=u,C.numDirectionalShadows=y,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=T,C.numLightProbes=A,n.version=Px++)}function l(c,h){let f=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let u=0,y=c.length;u<y;u++){let b=c[u];if(b.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(b.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function md(i){let e=new Dx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ux(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new md(i),e.set(s,[a])):r>=o.length?(a=new md(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fx=`uniform sampler2D shadow_pass;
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
}`;function kx(i,e,t){let n=new Br,s=new it,r=new it,o=new yt,a=new Ba({depthPacking:Uf}),l=new za,c={},h=t.maxTextureSize,f={[wi]:fn,[fn]:wi,[Wt]:Wt},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Nx,fragmentShader:Fx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Kt;g.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Mt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let u=this.type;this.render=function(S,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Li),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let B=u!==oi&&this.type===oi,G=u===oi&&this.type!==oi;for(let q=0,D=S.length;q<D;q++){let k=S[q],U=k.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Z=U.getFrameExtents();if(s.multiply(Z),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,U.mapSize.y=r.y)),U.map===null||B===!0||G===!0){let H=this.type!==oi?{minFilter:xn,magFilter:xn}:{};U.map!==null&&U.map.dispose(),U.map=new kn(s.x,s.y,H),U.map.texture.name=k.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let N=U.getViewportCount();for(let H=0;H<N;H++){let W=U.getViewport(H);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),I.viewport(o),U.updateMatrices(k,H),n=U.getFrustum(),_(A,C,U.camera,k,this.type)}U.isPointLightShadow!==!0&&this.type===oi&&y(U,C),U.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,P)};function y(S,A){let C=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new kn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,C,d,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,C,p,x,null)}function b(S,A,C,M){let v=null,P=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)v=P;else if(v=C.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=v.uuid,B=A.uuid,G=c[I];G===void 0&&(G={},c[I]=G);let q=G[B];q===void 0&&(q=v.clone(),G[B]=q,A.addEventListener("dispose",T)),v=q}if(v.visible=A.visible,v.wireframe=A.wireframe,M===oi?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:f[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let I=i.properties.get(v);I.light=C}return v}function _(S,A,C,M,v){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===oi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let B=e.update(S),G=S.material;if(Array.isArray(G)){let q=B.groups;for(let D=0,k=q.length;D<k;D++){let U=q[D],Z=G[U.materialIndex];if(Z&&Z.visible){let N=b(S,Z,M,v);S.onBeforeShadow(i,S,A,C,B,N,U),i.renderBufferDirect(C,null,B,N,S,U),S.onAfterShadow(i,S,A,C,B,N,U)}}}else if(G.visible){let q=b(S,G,M,v);S.onBeforeShadow(i,S,A,C,B,q,null),i.renderBufferDirect(C,null,B,q,S,null),S.onAfterShadow(i,S,A,C,B,q,null)}}let I=S.children;for(let B=0,G=I.length;B<G;B++)_(I[B],A,C,M,v)}function T(S){S.target.removeEventListener("dispose",T);for(let C in c){let M=c[C],v=S.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var Ox={[ja]:Qa,[el]:il,[tl]:sl,[Os]:nl,[Qa]:ja,[il]:el,[sl]:tl,[nl]:Os};function Bx(i,e){function t(){let F=!1,de=new yt,xe=null,Re=new yt(0,0,0,0);return{setMask:function(le){xe!==le&&!F&&(i.colorMask(le,le,le,le),xe=le)},setLocked:function(le){F=le},setClear:function(le,ne,Pe,$e,Tt){Tt===!0&&(le*=$e,ne*=$e,Pe*=$e),de.set(le,ne,Pe,$e),Re.equals(de)===!1&&(i.clearColor(le,ne,Pe,$e),Re.copy(de))},reset:function(){F=!1,xe=null,Re.set(-1,0,0,0)}}}function n(){let F=!1,de=!1,xe=null,Re=null,le=null;return{setReversed:function(ne){if(de!==ne){let Pe=e.get("EXT_clip_control");ne?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),de=ne;let $e=le;le=null,this.setClear($e)}},getReversed:function(){return de},setTest:function(ne){ne?Q(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(ne){xe!==ne&&!F&&(i.depthMask(ne),xe=ne)},setFunc:function(ne){if(de&&(ne=Ox[ne]),Re!==ne){switch(ne){case ja:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case nl:i.depthFunc(i.GEQUAL);break;case il:i.depthFunc(i.GREATER);break;case sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=ne}},setLocked:function(ne){F=ne},setClear:function(ne){le!==ne&&(de&&(ne=1-ne),i.clearDepth(ne),le=ne)},reset:function(){F=!1,xe=null,Re=null,le=null,de=!1}}}function s(){let F=!1,de=null,xe=null,Re=null,le=null,ne=null,Pe=null,$e=null,Tt=null;return{setTest:function(dt){F||(dt?Q(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(dt){de!==dt&&!F&&(i.stencilMask(dt),de=dt)},setFunc:function(dt,mi,si){(xe!==dt||Re!==mi||le!==si)&&(i.stencilFunc(dt,mi,si),xe=dt,Re=mi,le=si)},setOp:function(dt,mi,si){(ne!==dt||Pe!==mi||$e!==si)&&(i.stencilOp(dt,mi,si),ne=dt,Pe=mi,$e=si)},setLocked:function(dt){F=dt},setClear:function(dt){Tt!==dt&&(i.clearStencil(dt),Tt=dt)},reset:function(){F=!1,de=null,xe=null,Re=null,le=null,ne=null,Pe=null,$e=null,Tt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,p=[],g=null,x=!1,m=null,u=null,y=null,b=null,_=null,T=null,S=null,A=new qe(0,0,0),C=0,M=!1,v=null,P=null,I=null,B=null,G=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,k=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=k>=2);let Z=null,N={},H=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),K=new yt().fromArray(H),ae=new yt().fromArray(W);function oe(F,de,xe,Re){let le=new Uint8Array(4),ne=i.createTexture();i.bindTexture(F,ne),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<xe;Pe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(de+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ne}let Y={};Y[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Os),ue(!1),me(nh),Q(i.CULL_FACE),_e(Li);function Q(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ve(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Le(F,de){return f[F]!==de?(i.bindFramebuffer(F,de),f[F]=de,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=de),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=de),!0):!1}function Ce(F,de){let xe=p,Re=!1;if(F){xe=d.get(de),xe===void 0&&(xe=[],d.set(de,xe));let le=F.textures;if(xe.length!==le.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Pe=le.length;ne<Pe;ne++)xe[ne]=i.COLOR_ATTACHMENT0+ne;xe.length=le.length,Re=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Re=!0);Re&&i.drawBuffers(xe)}function je(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let ie={[is]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};ie[lf]=i.MIN,ie[cf]=i.MAX;let R={[hf]:i.ZERO,[uf]:i.ONE,[ff]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[_f]:i.SRC_ALPHA_SATURATE,[gf]:i.DST_COLOR,[pf]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[Ca]:i.ONE_MINUS_SRC_ALPHA,[xf]:i.ONE_MINUS_DST_COLOR,[mf]:i.ONE_MINUS_DST_ALPHA,[yf]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[Mf]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(F,de,xe,Re,le,ne,Pe,$e,Tt,dt){if(F===Li){x===!0&&(ve(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),F!==rf){if(F!==m||dt!==M){if((u!==is||_!==is)&&(i.blendEquation(i.FUNC_ADD),u=is,_=is),dt)switch(F){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sh:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,b=null,T=null,S=null,A.set(0,0,0),C=0,m=F,M=dt}return}le=le||de,ne=ne||xe,Pe=Pe||Re,(de!==u||le!==_)&&(i.blendEquationSeparate(ie[de],ie[le]),u=de,_=le),(xe!==y||Re!==b||ne!==T||Pe!==S)&&(i.blendFuncSeparate(R[xe],R[Re],R[ne],R[Pe]),y=xe,b=Re,T=ne,S=Pe),($e.equals(A)===!1||Tt!==C)&&(i.blendColor($e.r,$e.g,$e.b,Tt),A.copy($e),C=Tt),m=F,M=!1}function se(F,de){F.side===Wt?ve(i.CULL_FACE):Q(i.CULL_FACE);let xe=F.side===fn;de&&(xe=!xe),ue(xe),F.blending===ks&&F.transparent===!1?_e(Li):_e(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Re=F.stencilWrite;a.setTest(Re),Re&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(F){v!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),v=F)}function me(F){F!==nf?(Q(i.CULL_FACE),F!==P&&(F===nh?i.cullFace(i.BACK):F===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),P=F}function tt(F){F!==I&&(D&&i.lineWidth(F),I=F)}function Te(F,de,xe){F?(Q(i.POLYGON_OFFSET_FILL),(B!==de||G!==xe)&&(i.polygonOffset(de,xe),B=de,G=xe)):ve(i.POLYGON_OFFSET_FILL)}function Ge(F){F?Q(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Nt(F){F===void 0&&(F=i.TEXTURE0+q-1),Z!==F&&(i.activeTexture(F),Z=F)}function Rt(F,de,xe){xe===void 0&&(Z===null?xe=i.TEXTURE0+q-1:xe=Z);let Re=N[xe];Re===void 0&&(Re={type:void 0,texture:void 0},N[xe]=Re),(Re.type!==F||Re.texture!==de)&&(Z!==xe&&(i.activeTexture(xe),Z=xe),i.bindTexture(F,de||Y[F]),Re.type=F,Re.texture=de)}function L(){let F=N[Z];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ne(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(F){K.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function Xe(F){ae.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ae.copy(F))}function Fe(F,de){let xe=c.get(de);xe===void 0&&(xe=new WeakMap,c.set(de,xe));let Re=xe.get(F);Re===void 0&&(Re=i.getUniformBlockIndex(de,F.name),xe.set(F,Re))}function Me(F,de){let Re=c.get(de).get(F);l.get(de)!==Re&&(i.uniformBlockBinding(de,Re,F.__bindingPointIndex),l.set(de,Re))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,N={},f={},d=new WeakMap,p=[],g=null,x=!1,m=null,u=null,y=null,b=null,_=null,T=null,S=null,A=new qe(0,0,0),C=0,M=!1,v=null,P=null,I=null,B=null,G=null,K.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:ve,bindFramebuffer:Le,drawBuffers:Ce,useProgram:je,setBlending:_e,setMaterial:se,setFlipSided:ue,setCullFace:me,setLineWidth:tt,setPolygonOffset:Te,setScissorTest:Ge,activeTexture:Nt,bindTexture:Rt,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:X,texImage2D:Ne,texImage3D:fe,updateUBOMapping:Fe,uniformBlockBinding:Me,texStorage2D:ge,texStorage3D:De,texSubImage2D:ee,texSubImage3D:re,compressedTexSubImage2D:j,compressedTexSubImage3D:ke,scissor:we,viewport:Xe,reset:et}}function zx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return p?new OffscreenCanvas(L,w):bo("canvas")}function x(L,w,X){let ee=1,re=Rt(L);if((re.width>X||re.height>X)&&(ee=X/Math.max(re.width,re.height)),ee<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let j=Math.floor(ee*re.width),ke=Math.floor(ee*re.height);f===void 0&&(f=g(j,ke));let ge=w?g(j,ke):f;return ge.width=j,ge.height=ke,ge.getContext("2d").drawImage(L,0,0,j,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+j+"x"+ke+")."),ge}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),L;return L}function m(L){return L.generateMipmaps}function u(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,w,X,ee,re=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=w;if(w===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),w===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),w===i.RGBA){let ke=re?yo:at.getTransfer(ee);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=ke===gt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(L,w){let X;return L?w===null||w===cs||w===Vr?X=i.DEPTH24_STENCIL8:w===li?X=i.DEPTH32F_STENCIL8:w===zr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===cs||w===Vr?X=i.DEPTH_COMPONENT24:w===li?X=i.DEPTH_COMPONENT32F:w===zr&&(X=i.DEPTH_COMPONENT16),X}function T(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==xn&&L.minFilter!==hn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function S(L){let w=L.target;w.removeEventListener("dispose",S),C(w),w.isVideoTexture&&h.delete(w)}function A(L){let w=L.target;w.removeEventListener("dispose",A),v(w)}function C(L){let w=n.get(L);if(w.__webglInit===void 0)return;let X=L.source,ee=d.get(X);if(ee){let re=ee[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&M(L),Object.keys(ee).length===0&&d.delete(X)}n.remove(L)}function M(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let X=L.source,ee=d.get(X);delete ee[w.__cacheKey],o.memory.textures--}function v(L){let w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let re=0;re<w.__webglFramebuffer[ee].length;re++)i.deleteFramebuffer(w.__webglFramebuffer[ee][re]);else i.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)i.deleteFramebuffer(w.__webglFramebuffer[ee]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let X=L.textures;for(let ee=0,re=X.length;ee<re;ee++){let j=n.get(X[ee]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(X[ee])}n.remove(L)}let P=0;function I(){P=0}function B(){let L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function G(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function q(L,w){let X=n.get(L);if(L.isVideoTexture&&Ge(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let ee=L.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(X,L,w);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function D(L,w){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){Y(X,L,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function k(L,w){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){Y(X,L,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function U(L,w){let X=n.get(L);if(L.version>0&&X.__version!==L.version){Q(X,L,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let Z={[ss]:i.REPEAT,[ns]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},N={[xn]:i.NEAREST,[Lf]:i.NEAREST_MIPMAP_NEAREST,[ko]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[al]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},H={[Ff]:i.NEVER,[Hf]:i.ALWAYS,[kf]:i.LESS,[_h]:i.LEQUAL,[Of]:i.EQUAL,[Vf]:i.GEQUAL,[Bf]:i.GREATER,[zf]:i.NOTEQUAL};function W(L,w){if(w.type===li&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===hn||w.magFilter===al||w.magFilter===ko||w.magFilter===ai||w.minFilter===hn||w.minFilter===al||w.minFilter===ko||w.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Z[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Z[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Z[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,N[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,N[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,H[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xn||w.minFilter!==ko&&w.minFilter!==ai||w.type===li&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function K(L,w){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",S));let ee=w.source,re=d.get(ee);re===void 0&&(re={},d.set(ee,re));let j=G(w);if(j!==L.__cacheKey){re[j]===void 0&&(re[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[j].usedTimes++;let ke=re[L.__cacheKey];ke!==void 0&&(re[L.__cacheKey].usedTimes--,ke.usedTimes===0&&M(w)),L.__cacheKey=j,L.__webglTexture=re[j].texture}return X}function ae(L,w,X){return Math.floor(Math.floor(L/X)/w)}function oe(L,w,X,ee){let j=L.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,ee,w.data);else{j.sort((fe,we)=>fe.start-we.start);let ke=0;for(let fe=1;fe<j.length;fe++){let we=j[ke],Xe=j[fe],Fe=we.start+we.count,Me=ae(Xe.start,w.width,4),et=ae(we.start,w.width,4);Xe.start<=Fe+1&&Me===et&&ae(Xe.start+Xe.count-1,w.width,4)===Me?we.count=Math.max(we.count,Xe.start+Xe.count-we.start):(++ke,j[ke]=Xe)}j.length=ke+1;let ge=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let fe=0,we=j.length;fe<we;fe++){let Xe=j[fe],Fe=Math.floor(Xe.start/4),Me=Math.ceil(Xe.count/4),et=Fe%w.width,F=Math.floor(Fe/w.width),de=Me,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,et),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,et,F,de,xe,X,ee,w.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function Y(L,w,X){let ee=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=i.TEXTURE_3D);let re=K(L,w),j=w.source;t.bindTexture(ee,L.__webglTexture,i.TEXTURE0+X);let ke=n.get(j);if(j.version!==ke.__version||re===!0){t.activeTexture(i.TEXTURE0+X);let ge=at.getPrimaries(at.workingColorSpace),De=w.colorSpace===Ui?null:at.getPrimaries(w.colorSpace),Ne=w.colorSpace===Ui||ge===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let fe=x(w.image,!1,s.maxTextureSize);fe=Nt(w,fe);let we=r.convert(w.format,w.colorSpace),Xe=r.convert(w.type),Fe=b(w.internalFormat,we,Xe,w.colorSpace,w.isVideoTexture);W(ee,w);let Me,et=w.mipmaps,F=w.isVideoTexture!==!0,de=ke.__version===void 0||re===!0,xe=j.dataReady,Re=T(w,fe);if(w.isDepthTexture)Fe=_(w.format===Hr,w.type),de&&(F?t.texStorage2D(i.TEXTURE_2D,1,Fe,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Fe,fe.width,fe.height,0,we,Xe,null));else if(w.isDataTexture)if(et.length>0){F&&de&&t.texStorage2D(i.TEXTURE_2D,Re,Fe,et[0].width,et[0].height);for(let le=0,ne=et.length;le<ne;le++)Me=et[le],F?xe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Me.width,Me.height,we,Xe,Me.data):t.texImage2D(i.TEXTURE_2D,le,Fe,Me.width,Me.height,0,we,Xe,Me.data);w.generateMipmaps=!1}else F?(de&&t.texStorage2D(i.TEXTURE_2D,Re,Fe,fe.width,fe.height),xe&&oe(w,fe,we,Xe)):t.texImage2D(i.TEXTURE_2D,0,Fe,fe.width,fe.height,0,we,Xe,fe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Fe,et[0].width,et[0].height,fe.depth);for(let le=0,ne=et.length;le<ne;le++)if(Me=et[le],w.format!==On)if(we!==null)if(F){if(xe)if(w.layerUpdates.size>0){let Pe=wh(Me.width,Me.height,w.format,w.type);for(let $e of w.layerUpdates){let Tt=Me.data.subarray($e*Pe/Me.data.BYTES_PER_ELEMENT,($e+1)*Pe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,$e,Me.width,Me.height,1,we,Tt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,fe.depth,we,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Fe,Me.width,Me.height,fe.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,fe.depth,we,Xe,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Fe,Me.width,Me.height,fe.depth,0,we,Xe,Me.data)}else{F&&de&&t.texStorage2D(i.TEXTURE_2D,Re,Fe,et[0].width,et[0].height);for(let le=0,ne=et.length;le<ne;le++)Me=et[le],w.format!==On?we!==null?F?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Me.width,Me.height,we,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Fe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?xe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Me.width,Me.height,we,Xe,Me.data):t.texImage2D(i.TEXTURE_2D,le,Fe,Me.width,Me.height,0,we,Xe,Me.data)}else if(w.isDataArrayTexture)if(F){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Fe,fe.width,fe.height,fe.depth),xe)if(w.layerUpdates.size>0){let le=wh(fe.width,fe.height,w.format,w.type);for(let ne of w.layerUpdates){let Pe=fe.data.subarray(ne*le/fe.data.BYTES_PER_ELEMENT,(ne+1)*le/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,fe.width,fe.height,1,we,Xe,Pe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,we,Xe,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,fe.width,fe.height,fe.depth,0,we,Xe,fe.data);else if(w.isData3DTexture)F?(de&&t.texStorage3D(i.TEXTURE_3D,Re,Fe,fe.width,fe.height,fe.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,we,Xe,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,fe.width,fe.height,fe.depth,0,we,Xe,fe.data);else if(w.isFramebufferTexture){if(de)if(F)t.texStorage2D(i.TEXTURE_2D,Re,Fe,fe.width,fe.height);else{let le=fe.width,ne=fe.height;for(let Pe=0;Pe<Re;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Fe,le,ne,0,we,Xe,null),le>>=1,ne>>=1}}else if(et.length>0){if(F&&de){let le=Rt(et[0]);t.texStorage2D(i.TEXTURE_2D,Re,Fe,le.width,le.height)}for(let le=0,ne=et.length;le<ne;le++)Me=et[le],F?xe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,we,Xe,Me):t.texImage2D(i.TEXTURE_2D,le,Fe,we,Xe,Me);w.generateMipmaps=!1}else if(F){if(de){let le=Rt(fe);t.texStorage2D(i.TEXTURE_2D,Re,Fe,le.width,le.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Xe,fe)}else t.texImage2D(i.TEXTURE_2D,0,Fe,we,Xe,fe);m(w)&&u(ee),ke.__version=j.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Q(L,w,X){if(w.image.length!==6)return;let ee=K(L,w),re=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+X);let j=n.get(re);if(re.version!==j.__version||ee===!0){t.activeTexture(i.TEXTURE0+X);let ke=at.getPrimaries(at.workingColorSpace),ge=w.colorSpace===Ui?null:at.getPrimaries(w.colorSpace),De=w.colorSpace===Ui||ke===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ne=w.isCompressedTexture||w.image[0].isCompressedTexture,fe=w.image[0]&&w.image[0].isDataTexture,we=[];for(let ne=0;ne<6;ne++)!Ne&&!fe?we[ne]=x(w.image[ne],!0,s.maxCubemapSize):we[ne]=fe?w.image[ne].image:w.image[ne],we[ne]=Nt(w,we[ne]);let Xe=we[0],Fe=r.convert(w.format,w.colorSpace),Me=r.convert(w.type),et=b(w.internalFormat,Fe,Me,w.colorSpace),F=w.isVideoTexture!==!0,de=j.__version===void 0||ee===!0,xe=re.dataReady,Re=T(w,Xe);W(i.TEXTURE_CUBE_MAP,w);let le;if(Ne){F&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,et,Xe.width,Xe.height);for(let ne=0;ne<6;ne++){le=we[ne].mipmaps;for(let Pe=0;Pe<le.length;Pe++){let $e=le[Pe];w.format!==On?Fe!==null?F?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,0,0,$e.width,$e.height,Fe,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,et,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,0,0,$e.width,$e.height,Fe,Me,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,et,$e.width,$e.height,0,Fe,Me,$e.data)}}}else{if(le=w.mipmaps,F&&de){le.length>0&&Re++;let ne=Rt(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,et,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(fe){F?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,we[ne].width,we[ne].height,Fe,Me,we[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,et,we[ne].width,we[ne].height,0,Fe,Me,we[ne].data);for(let Pe=0;Pe<le.length;Pe++){let Tt=le[Pe].image[ne].image;F?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,0,0,Tt.width,Tt.height,Fe,Me,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,et,Tt.width,Tt.height,0,Fe,Me,Tt.data)}}else{F?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Fe,Me,we[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,et,Fe,Me,we[ne]);for(let Pe=0;Pe<le.length;Pe++){let $e=le[Pe];F?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,0,0,Fe,Me,$e.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,et,Fe,Me,$e.image[ne])}}}m(w)&&u(i.TEXTURE_CUBE_MAP),j.__version=re.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ve(L,w,X,ee,re,j){let ke=r.convert(X.format,X.colorSpace),ge=r.convert(X.type),De=b(X.internalFormat,ke,ge,X.colorSpace),Ne=n.get(w),fe=n.get(X);if(fe.__renderTarget=w,!Ne.__hasExternalTextures){let we=Math.max(1,w.width>>j),Xe=Math.max(1,w.height>>j);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,j,De,we,Xe,w.depth,0,ke,ge,null):t.texImage2D(re,j,De,we,Xe,0,ke,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,re,fe.__webglTexture,0,tt(w)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,re,fe.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(L,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let ee=w.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,j=_(w.stencilBuffer,re),ke=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=tt(w);Te(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,j,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,L)}else{let ee=w.textures;for(let re=0;re<ee.length;re++){let j=ee[re],ke=r.convert(j.format,j.colorSpace),ge=r.convert(j.type),De=b(j.internalFormat,ke,ge,j.colorSpace),Ne=tt(w);X&&Te(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,De,w.width,w.height):Te(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,De,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,De,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(w.depthTexture);ee.__renderTarget=w,(!ee.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);let re=ee.__webglTexture,j=tt(w);if(w.depthTexture.format===Dr)Te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(w.depthTexture.format===Hr)Te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function je(L){let w=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let ee=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=ee}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let ee=L.texture.mipmaps;ee&&ee.length>0?Ce(w.__webglFramebuffer[0],L):Ce(w.__webglFramebuffer,L)}else if(X){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=i.createRenderbuffer(),Le(w.__webglDepthbuffer[ee],L,!1);else{let re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,j)}}else{let ee=L.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Le(w.__webglDepthbuffer,L,!1);else{let re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(L,w,X){let ee=n.get(L);w!==void 0&&ve(ee.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&je(L)}function R(L){let w=L.texture,X=n.get(L),ee=n.get(w);L.addEventListener("dispose",A);let re=L.textures,j=L.isWebGLCubeRenderTarget===!0,ke=re.length>1;if(ke||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=w.version,o.memory.textures++),j){X.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[ge]=[];for(let De=0;De<w.mipmaps.length;De++)X.__webglFramebuffer[ge][De]=i.createFramebuffer()}else X.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)X.__webglFramebuffer[ge]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ke)for(let ge=0,De=re.length;ge<De;ge++){let Ne=n.get(re[ge]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Te(L)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ge=0;ge<re.length;ge++){let De=re[ge];X.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ge]);let Ne=r.convert(De.format,De.colorSpace),fe=r.convert(De.type),we=b(De.internalFormat,Ne,fe,De.colorSpace,L.isXRRenderTarget===!0),Xe=tt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,we,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,X.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),W(i.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let De=0;De<w.mipmaps.length;De++)ve(X.__webglFramebuffer[ge][De],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De);else ve(X.__webglFramebuffer[ge],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(w)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let ge=0,De=re.length;ge<De;ge++){let Ne=re[ge],fe=n.get(Ne),we=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(we=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,fe.__webglTexture),W(we,Ne),ve(X.__webglFramebuffer,L,Ne,i.COLOR_ATTACHMENT0+ge,we,0),m(Ne)&&u(we)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ge=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,ee.__webglTexture),W(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let De=0;De<w.mipmaps.length;De++)ve(X.__webglFramebuffer[De],L,w,i.COLOR_ATTACHMENT0,ge,De);else ve(X.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,ge,0);m(w)&&u(ge),t.unbindTexture()}L.depthBuffer&&je(L)}function _e(L){let w=L.textures;for(let X=0,ee=w.length;X<ee;X++){let re=w[X];if(m(re)){let j=y(L),ke=n.get(re).__webglTexture;t.bindTexture(j,ke),u(j),t.unbindTexture()}}}let se=[],ue=[];function me(L){if(L.samples>0){if(Te(L)===!1){let w=L.textures,X=L.width,ee=L.height,re=i.COLOR_BUFFER_BIT,j=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(L),ge=w.length>1;if(ge)for(let Ne=0;Ne<w.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);let De=L.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ne=0;Ne<w.length;Ne++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ne]);let fe=n.get(w[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,X,ee,0,0,X,ee,re,i.NEAREST),l===!0&&(se.length=0,ue.length=0,se.push(i.COLOR_ATTACHMENT0+Ne),L.depthBuffer&&L.resolveDepthBuffer===!1&&(se.push(j),ue.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Ne=0;Ne<w.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ne]);let fe=n.get(w[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function tt(L){return Math.min(s.maxSamples,L.samples)}function Te(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ge(L){let w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Nt(L,w){let X=L.colorSpace,ee=L.format,re=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Bs&&X!==Ui&&(at.getTransfer(X)===gt?(ee!==On||re!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function Rt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=D,this.setTexture3D=k,this.setTextureCube=U,this.rebindTextures=ie,this.setupRenderTarget=R,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Te}function Vx(i,e){function t(n,s=Ui){let r,o=at.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return i.BYTE;if(n===uh)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===cs)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===hs)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===On)return i.RGBA;if(n===Dr)return i.DEPTH_COMPONENT;if(n===Hr)return i.DEPTH_STENCIL;if(n===Oo)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===gh)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===dl)return i.RGBA_INTEGER;if(n===Bo||n===zo||n===Vo||n===Ho)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===yl||n===vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===yl)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bl||n===Ml||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Fl||n===kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===Bl||n===zl||n===Vl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gx=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cn({vertexShader:Hx,fragmentShader:Gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new kh,u={},y=t.getContextAttributes(),b=null,_=null,T=[],S=[],A=new it,C=null,M=new $t;M.viewport=new yt;let v=new $t;v.viewport=new yt;let P=[M,v],I=new $a,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=T[Y];return Q===void 0&&(Q=new Or,T[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=T[Y];return Q===void 0&&(Q=new Or,T[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=T[Y];return Q===void 0&&(Q=new Or,T[Y]=Q),Q.getHandSpace()};function q(Y){let Q=S.indexOf(Y.inputSource);if(Q===-1)return;let ve=T[Q];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,c||o),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<T.length;Y++){let Q=S[Y];Q!==null&&(S[Y]=null,T[Y].disconnect(Q))}B=null,G=null,m.reset();for(let Y in u)delete u[Y];e.setRenderTarget(b),p=null,d=null,f=null,s=null,_=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",D),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Le=null,Ce=null;y.depth&&(Ce=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=y.stencil?Hr:Dr,Le=y.stencil?Vr:cs);let je={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(je),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new kn(d.textureWidth,d.textureHeight,{format:On,type:Jn,depthTexture:new Co(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new kn(p.framebufferWidth,p.framebufferHeight,{format:On,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(Y){for(let Q=0;Q<Y.removed.length;Q++){let ve=Y.removed[Q],Le=S.indexOf(ve);Le>=0&&(S[Le]=null,T[Le].disconnect(ve))}for(let Q=0;Q<Y.added.length;Q++){let ve=Y.added[Q],Le=S.indexOf(ve);if(Le===-1){for(let je=0;je<T.length;je++)if(je>=S.length){S.push(ve),Le=je;break}else if(S[je]===null){S[je]=ve,Le=je;break}if(Le===-1)break}let Ce=T[Le];Ce&&Ce.connect(ve)}}let U=new z,Z=new z;function N(Y,Q,ve){U.setFromMatrixPosition(Q.matrixWorld),Z.setFromMatrixPosition(ve.matrixWorld);let Le=U.distanceTo(Z),Ce=Q.projectionMatrix.elements,je=ve.projectionMatrix.elements,ie=Ce[14]/(Ce[10]-1),R=Ce[14]/(Ce[10]+1),_e=(Ce[9]+1)/Ce[5],se=(Ce[9]-1)/Ce[5],ue=(Ce[8]-1)/Ce[0],me=(je[8]+1)/je[0],tt=ie*ue,Te=ie*me,Ge=Le/(-ue+me),Nt=Ge*-ue;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Nt),Y.translateZ(Ge),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ce[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Rt=ie+Ge,L=R+Ge,w=tt-Nt,X=Te+(Le-Nt),ee=_e*R/L*Rt,re=se*R/L*Rt;Y.projectionMatrix.makePerspective(w,X,ee,re,Rt,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function H(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,ve=Y.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),I.near=v.near=M.near=Q,I.far=v.far=M.far=ve,(B!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,G=I.far),I.layers.mask=Y.layers.mask|6,M.layers.mask=I.layers.mask&3,v.layers.mask=I.layers.mask&5;let Le=Y.parent,Ce=I.cameras;H(I,Le);for(let je=0;je<Ce.length;je++)H(Ce[je],Le);Ce.length===2?N(I,M,v):I.projectionMatrix.copy(M.projectionMatrix),W(Y,I,Le)};function W(Y,Q,ve){ve===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Pa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return u[Y]};let K=null;function ae(Y,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Le=!1;ve.length!==I.cameras.length&&(I.cameras.length=0,Le=!0);for(let R=0;R<ve.length;R++){let _e=ve[R],se=null;if(p!==null)se=p.getViewport(_e);else{let me=f.getViewSubImage(d,_e);se=me.viewport,R===0&&(e.setRenderTargetTextures(_,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(_))}let ue=P[R];ue===void 0&&(ue=new $t,ue.layers.enable(R),ue.viewport=new yt,P[R]=ue),ue.matrix.fromArray(_e.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(_e.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(se.x,se.y,se.width,se.height),R===0&&(I.matrix.copy(ue.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Le===!0&&I.cameras.push(ue)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let R=f.getDepthInformation(ve[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(Ce&&Ce.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let R=0;R<ve.length;R++){let _e=ve[R].camera;if(_e){let se=u[_e];se||(se=new Ro,u[_e]=se);let ue=f.getCameraImage(_e);se.sourceTexture=ue}}}}for(let ve=0;ve<T.length;ve++){let Le=S[ve],Ce=T[ve];Le!==null&&Ce!==void 0&&Ce.update(Le,Q,c||o)}K&&K(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let oe=new gd;oe.setAnimationLoop(ae),this.setAnimationLoop=function(Y){K=Y},this.dispose=function(){}}},$s=new Yn,Wx=new bt;function Xx(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,bh(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,y,b,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,_)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,y,b):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===fn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===fn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let y=e.get(u),b=y.envMap,_=y.envMapRotation;b&&(m.envMap.value=b,$s.copy(_),$s.x*=-1,$s.y*=-1,$s.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),m.envMapRotation.value.setFromMatrix4(Wx.makeRotationFromEuler($s)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,y,b){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*y,m.scale.value=b*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,y){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===fn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let y=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let _=b.program;n.uniformBlockBinding(y,_)}function c(y,b){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let T=b.program;n.updateUBOMapping(y,T);let S=e.render.frame;r[y.id]!==S&&(d(y),r[y.id]=S)}function h(y){let b=f();y.__bindingPointIndex=b;let _=i.createBuffer(),T=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,A=_.length;S<A;S++){let C=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,v=C.length;M<v;M++){let P=C[M];if(p(P,S,M,T)===!0){let I=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],G=0;for(let q=0;q<B.length;q++){let D=B[q],k=x(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,I+G,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,G),G+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,b,_,T){let S=y.value,A=b+"_"+_;if(T[A]===void 0)return typeof S=="number"||typeof S=="boolean"?T[A]=S:T[A]=S.clone(),!0;{let C=T[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return T[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(y){let b=y.uniforms,_=0,T=16;for(let A=0,C=b.length;A<C;A++){let M=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,P=M.length;v<P;v++){let I=M[v],B=Array.isArray(I.value)?I.value:[I.value];for(let G=0,q=B.length;G<q;G++){let D=B[G],k=x(D),U=_%T,Z=U%k.boundary,N=U+Z;_+=Z,N!==0&&T-N<k.storage&&(_+=T-N),I.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=k.storage}}}let S=_%T;return S>0&&(_+=T-S),y.__size=_,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){let b=y.target;b.removeEventListener("dispose",m);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function u(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var qr=class{constructor(e={}){let{canvas:t=Gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Qt;let S=0,A=0,C=null,M=-1,v=null,P=new yt,I=new yt,B=null,G=new qe(0),q=0,D=t.width,k=t.height,U=1,Z=null,N=null,H=new yt(0,0,D,k),W=new yt(0,0,D,k),K=!1,ae=new Br,oe=!1,Y=!1,Q=new bt,ve=new z,Le=new yt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function ie(){return C===null?U:1}let R=n;function _e(E,O){return t.getContext(E,O)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",le,!1),R===null){let O="webgl2";if(R=_e(O,E),R===null)throw _e(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let se,ue,me,tt,Te,Ge,Nt,Rt,L,w,X,ee,re,j,ke,ge,De,Ne,fe,we,Xe,Fe,Me,et;function F(){se=new h1(R),se.init(),Fe=new Vx(R,se),ue=new i1(R,se,e,Fe),me=new Bx(R,se),ue.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),tt=new d1(R),Te=new Ex,Ge=new zx(R,se,me,Te,ue,Fe,tt),Nt=new r1(_),Rt=new c1(_),L=new y0(R),Me=new t1(R,L),w=new u1(R,L,tt,Me),X=new m1(R,w,L,tt),fe=new p1(R,ue,Ge),ge=new s1(Te),ee=new Tx(_,Nt,Rt,se,ue,Me,ge),re=new Xx(_,Te),j=new Cx,ke=new Ux(se),Ne=new e1(_,Nt,Rt,me,X,p,l),De=new kx(_,X,ue),et=new qx(R,tt,ue,me),we=new n1(R,se,tt),Xe=new f1(R,se,tt),tt.programs=ee.programs,_.capabilities=ue,_.extensions=se,_.properties=Te,_.renderLists=j,_.shadowMap=De,_.state=me,_.info=tt}F();let de=new Oh(_,R);this.xr=de,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(D,k,!1))},this.getSize=function(E){return E.set(D,k)},this.setSize=function(E,O,J=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,k=O,t.width=Math.floor(E*U),t.height=Math.floor(O*U),J===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(D*U,k*U).floor()},this.setDrawingBufferSize=function(E,O,J){D=E,k=O,U=J,t.width=Math.floor(E*J),t.height=Math.floor(O*J),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(H)},this.setViewport=function(E,O,J,$){E.isVector4?H.set(E.x,E.y,E.z,E.w):H.set(E,O,J,$),me.viewport(P.copy(H).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(W)},this.setScissor=function(E,O,J,$){E.isVector4?W.set(E.x,E.y,E.z,E.w):W.set(E,O,J,$),me.scissor(I.copy(W).multiplyScalar(U).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(E){me.setScissorTest(K=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){N=E},this.getClearColor=function(E){return E.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,J=!0){let $=0;if(E){let V=!1;if(C!==null){let ce=C.texture.format;V=ce===dl||ce===fl||ce===ul}if(V){let ce=C.texture.type,Se=ce===Jn||ce===cs||ce===zr||ce===Vr||ce===cl||ce===hl,Ie=Ne.getClearColor(),Ae=Ne.getClearAlpha(),We=Ie.r,Ye=Ie.g,Be=Ie.b;Se?(g[0]=We,g[1]=Ye,g[2]=Be,g[3]=Ae,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=We,x[1]=Ye,x[2]=Be,x[3]=Ae,R.clearBufferiv(R.COLOR,0,x))}else $|=R.COLOR_BUFFER_BIT}O&&($|=R.DEPTH_BUFFER_BIT),J&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ne.dispose(),j.dispose(),ke.dispose(),Te.dispose(),Nt.dispose(),Rt.dispose(),X.dispose(),Me.dispose(),et.dispose(),ee.dispose(),de.dispose(),de.removeEventListener("sessionstart",si),de.removeEventListener("sessionend",iu),Ts.stop()};function xe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=tt.autoReset,O=De.enabled,J=De.autoUpdate,$=De.needsUpdate,V=De.type;F(),tt.autoReset=E,De.enabled=O,De.autoUpdate=J,De.needsUpdate=$,De.type=V}function le(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ne(E){let O=E.target;O.removeEventListener("dispose",ne),Pe(O)}function Pe(E){$e(E),Te.remove(E)}function $e(E){let O=Te.get(E).programs;O!==void 0&&(O.forEach(function(J){ee.releaseProgram(J)}),E.isShaderMaterial&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,J,$,V,ce){O===null&&(O=Ce);let Se=V.isMesh&&V.matrixWorld.determinant()<0,Ie=Mp(E,O,J,$,V);me.setMaterial($,Se);let Ae=J.index,We=1;if($.wireframe===!0){if(Ae=w.getWireframeAttribute(J),Ae===void 0)return;We=2}let Ye=J.drawRange,Be=J.attributes.position,rt=Ye.start*We,_t=(Ye.start+Ye.count)*We;ce!==null&&(rt=Math.max(rt,ce.start*We),_t=Math.min(_t,(ce.start+ce.count)*We)),Ae!==null?(rt=Math.max(rt,0),_t=Math.min(_t,Ae.count)):Be!=null&&(rt=Math.max(rt,0),_t=Math.min(_t,Be.count));let Ft=_t-rt;if(Ft<0||Ft===1/0)return;Me.setup(V,$,Ie,J,Ae);let At,vt=we;if(Ae!==null&&(At=L.get(Ae),vt=Xe,vt.setIndex(At)),V.isMesh)$.wireframe===!0?(me.setLineWidth($.wireframeLinewidth*ie()),vt.setMode(R.LINES)):vt.setMode(R.TRIANGLES);else if(V.isLine){let He=$.linewidth;He===void 0&&(He=1),me.setLineWidth(He*ie()),V.isLineSegments?vt.setMode(R.LINES):V.isLineLoop?vt.setMode(R.LINE_LOOP):vt.setMode(R.LINE_STRIP)}else V.isPoints?vt.setMode(R.POINTS):V.isSprite&&vt.setMode(R.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))vt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let He=V._multiDrawStarts,It=V._multiDrawCounts,ct=V._multiDrawCount,vn=Ae?L.get(Ae).bytesPerElement:1,dr=Te.get($).currentProgram.getUniforms();for(let bn=0;bn<ct;bn++)dr.setValue(R,"_gl_DrawID",bn),vt.render(He[bn]/vn,It[bn])}else if(V.isInstancedMesh)vt.renderInstances(rt,Ft,V.count);else if(J.isInstancedBufferGeometry){let He=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,It=Math.min(J.instanceCount,He);vt.renderInstances(rt,Ft,It)}else vt.render(rt,Ft)};function Tt(E,O,J){E.transparent===!0&&E.side===Wt&&E.forceSinglePass===!1?(E.side=fn,E.needsUpdate=!0,ia(E,O,J),E.side=wi,E.needsUpdate=!0,ia(E,O,J),E.side=Wt):ia(E,O,J)}this.compile=function(E,O,J=null){J===null&&(J=E),u=ke.get(J),u.init(O),b.push(u),J.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),E!==J&&E.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();let $=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ce=V.material;if(ce)if(Array.isArray(ce))for(let Se=0;Se<ce.length;Se++){let Ie=ce[Se];Tt(Ie,J,V),$.add(Ie)}else Tt(ce,J,V),$.add(ce)}),u=b.pop(),$},this.compileAsync=function(E,O,J=null){let $=this.compile(E,O,J);return new Promise(V=>{function ce(){if($.forEach(function(Se){Te.get(Se).currentProgram.isReady()&&$.delete(Se)}),$.size===0){V(E);return}setTimeout(ce,10)}se.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let dt=null;function mi(E){dt&&dt(E)}function si(){Ts.stop()}function iu(){Ts.start()}let Ts=new gd;Ts.setAnimationLoop(mi),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(E){dt=E,de.setAnimationLoop(E),E===null?Ts.stop():Ts.start()},de.addEventListener("sessionstart",si),de.addEventListener("sessionend",iu),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(O),O=de.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,O,C),u=ke.get(E,b.length),u.init(O),b.push(u),Q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ae.setFromProjectionMatrix(Q,qn,O.reversedDepth),Y=this.localClippingEnabled,oe=ge.init(this.clippingPlanes,Y),m=j.get(E,y.length),m.init(),y.push(m),de.enabled===!0&&de.isPresenting===!0){let ce=_.xr.getDepthSensingMesh();ce!==null&&fc(ce,O,-1/0,_.sortObjects)}fc(E,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Z,N),je=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,je&&Ne.addToRenderList(m,E),this.info.render.frame++,oe===!0&&ge.beginShadows();let J=u.state.shadowsArray;De.render(J,E,O),oe===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,V=m.transmissive;if(u.setupLights(),O.isArrayCamera){let ce=O.cameras;if(V.length>0)for(let Se=0,Ie=ce.length;Se<Ie;Se++){let Ae=ce[Se];ru($,V,E,Ae)}je&&Ne.render(E);for(let Se=0,Ie=ce.length;Se<Ie;Se++){let Ae=ce[Se];su(m,E,Ae,Ae.viewport)}}else V.length>0&&ru($,V,E,O),je&&Ne.render(E),su(m,E,O);C!==null&&A===0&&(Ge.updateMultisampleRenderTarget(C),Ge.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(_,E,O),Me.resetDefaultState(),M=-1,v=null,b.pop(),b.length>0?(u=b[b.length-1],oe===!0&&ge.setGlobalState(_.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function fc(E,O,J,$){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ae.intersectsSprite(E)){$&&Le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Q);let Se=X.update(E),Ie=E.material;Ie.visible&&m.push(E,Se,Ie,J,Le.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ae.intersectsObject(E))){let Se=X.update(E),Ie=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Le.copy(E.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Le.copy(Se.boundingSphere.center)),Le.applyMatrix4(E.matrixWorld).applyMatrix4(Q)),Array.isArray(Ie)){let Ae=Se.groups;for(let We=0,Ye=Ae.length;We<Ye;We++){let Be=Ae[We],rt=Ie[Be.materialIndex];rt&&rt.visible&&m.push(E,Se,rt,J,Le.z,Be)}}else Ie.visible&&m.push(E,Se,Ie,J,Le.z,null)}}let ce=E.children;for(let Se=0,Ie=ce.length;Se<Ie;Se++)fc(ce[Se],O,J,$)}function su(E,O,J,$){let V=E.opaque,ce=E.transmissive,Se=E.transparent;u.setupLightsView(J),oe===!0&&ge.setGlobalState(_.clippingPlanes,J),$&&me.viewport(P.copy($)),V.length>0&&na(V,O,J),ce.length>0&&na(ce,O,J),Se.length>0&&na(Se,O,J),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function ru(E,O,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[$.id]===void 0&&(u.state.transmissionRenderTarget[$.id]=new kn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?hs:Jn,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let ce=u.state.transmissionRenderTarget[$.id],Se=$.viewport||P;ce.setSize(Se.z*_.transmissionResolutionScale,Se.w*_.transmissionResolutionScale);let Ie=_.getRenderTarget(),Ae=_.getActiveCubeFace(),We=_.getActiveMipmapLevel();_.setRenderTarget(ce),_.getClearColor(G),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),je&&Ne.render(J);let Ye=_.toneMapping;_.toneMapping=Di;let Be=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),u.setupLightsView($),oe===!0&&ge.setGlobalState(_.clippingPlanes,$),na(E,J,$),Ge.updateMultisampleRenderTarget(ce),Ge.updateRenderTargetMipmap(ce),se.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let _t=0,Ft=O.length;_t<Ft;_t++){let At=O[_t],vt=At.object,He=At.geometry,It=At.material,ct=At.group;if(It.side===Wt&&vt.layers.test($.layers)){let vn=It.side;It.side=fn,It.needsUpdate=!0,ou(vt,J,$,He,It,ct),It.side=vn,It.needsUpdate=!0,rt=!0}}rt===!0&&(Ge.updateMultisampleRenderTarget(ce),Ge.updateRenderTargetMipmap(ce))}_.setRenderTarget(Ie,Ae,We),_.setClearColor(G,q),Be!==void 0&&($.viewport=Be),_.toneMapping=Ye}function na(E,O,J){let $=O.isScene===!0?O.overrideMaterial:null;for(let V=0,ce=E.length;V<ce;V++){let Se=E[V],Ie=Se.object,Ae=Se.geometry,We=Se.group,Ye=Se.material;Ye.allowOverride===!0&&$!==null&&(Ye=$),Ie.layers.test(J.layers)&&ou(Ie,O,J,Ae,Ye,We)}}function ou(E,O,J,$,V,ce){E.onBeforeRender(_,O,J,$,V,ce),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(_,O,J,$,E,ce),V.transparent===!0&&V.side===Wt&&V.forceSinglePass===!1?(V.side=fn,V.needsUpdate=!0,_.renderBufferDirect(J,O,$,V,E,ce),V.side=wi,V.needsUpdate=!0,_.renderBufferDirect(J,O,$,V,E,ce),V.side=Wt):_.renderBufferDirect(J,O,$,V,E,ce),E.onAfterRender(_,O,J,$,V,ce)}function ia(E,O,J){O.isScene!==!0&&(O=Ce);let $=Te.get(E),V=u.state.lights,ce=u.state.shadowsArray,Se=V.state.version,Ie=ee.getParameters(E,V.state,ce,O,J),Ae=ee.getProgramCacheKey(Ie),We=$.programs;$.environment=E.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(E.isMeshStandardMaterial?Rt:Nt).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,We===void 0&&(E.addEventListener("dispose",ne),We=new Map,$.programs=We);let Ye=We.get(Ae);if(Ye!==void 0){if($.currentProgram===Ye&&$.lightsStateVersion===Se)return lu(E,Ie),Ye}else Ie.uniforms=ee.getUniforms(E),E.onBeforeCompile(Ie,_),Ye=ee.acquireProgram(Ie,Ae),We.set(Ae,Ye),$.uniforms=Ie.uniforms;let Be=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Be.clippingPlanes=ge.uniform),lu(E,Ie),$.needsLights=wp(E),$.lightsStateVersion=Se,$.needsLights&&(Be.ambientLightColor.value=V.state.ambient,Be.lightProbe.value=V.state.probe,Be.directionalLights.value=V.state.directional,Be.directionalLightShadows.value=V.state.directionalShadow,Be.spotLights.value=V.state.spot,Be.spotLightShadows.value=V.state.spotShadow,Be.rectAreaLights.value=V.state.rectArea,Be.ltc_1.value=V.state.rectAreaLTC1,Be.ltc_2.value=V.state.rectAreaLTC2,Be.pointLights.value=V.state.point,Be.pointLightShadows.value=V.state.pointShadow,Be.hemisphereLights.value=V.state.hemi,Be.directionalShadowMap.value=V.state.directionalShadowMap,Be.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Be.spotShadowMap.value=V.state.spotShadowMap,Be.spotLightMatrix.value=V.state.spotLightMatrix,Be.spotLightMap.value=V.state.spotLightMap,Be.pointShadowMap.value=V.state.pointShadowMap,Be.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=Ye,$.uniformsList=null,Ye}function au(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Xr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function lu(E,O){let J=Te.get(E);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Mp(E,O,J,$,V){O.isScene!==!0&&(O=Ce),Ge.resetTextureUnits();let ce=O.fog,Se=$.isMeshStandardMaterial?O.environment:null,Ie=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Bs,Ae=($.isMeshStandardMaterial?Rt:Nt).get($.envMap||Se),We=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ye=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Be=!!J.morphAttributes.position,rt=!!J.morphAttributes.normal,_t=!!J.morphAttributes.color,Ft=Di;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ft=_.toneMapping);let At=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,vt=At!==void 0?At.length:0,He=Te.get($),It=u.state.lights;if(oe===!0&&(Y===!0||E!==v)){let an=E===v&&$.id===M;ge.setState($,E,an)}let ct=!1;$.version===He.__version?(He.needsLights&&He.lightsStateVersion!==It.state.version||He.outputColorSpace!==Ie||V.isBatchedMesh&&He.batching===!1||!V.isBatchedMesh&&He.batching===!0||V.isBatchedMesh&&He.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&He.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&He.instancing===!1||!V.isInstancedMesh&&He.instancing===!0||V.isSkinnedMesh&&He.skinning===!1||!V.isSkinnedMesh&&He.skinning===!0||V.isInstancedMesh&&He.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&He.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&He.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&He.instancingMorph===!1&&V.morphTexture!==null||He.envMap!==Ae||$.fog===!0&&He.fog!==ce||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ge.numPlanes||He.numIntersection!==ge.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==Ye||He.morphTargets!==Be||He.morphNormals!==rt||He.morphColors!==_t||He.toneMapping!==Ft||He.morphTargetsCount!==vt)&&(ct=!0):(ct=!0,He.__version=$.version);let vn=He.currentProgram;ct===!0&&(vn=ia($,O,V));let dr=!1,bn=!1,to=!1,Pt=vn.getUniforms(),Dn=He.uniforms;if(me.useProgram(vn.program)&&(dr=!0,bn=!0,to=!0),$.id!==M&&(M=$.id,bn=!0),dr||v!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pt.setValue(R,"projectionMatrix",E.projectionMatrix),Pt.setValue(R,"viewMatrix",E.matrixWorldInverse);let pn=Pt.map.cameraPosition;pn!==void 0&&pn.setValue(R,ve.setFromMatrixPosition(E.matrixWorld)),ue.logarithmicDepthBuffer&&Pt.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Pt.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,bn=!0,to=!0)}if(V.isSkinnedMesh){Pt.setOptional(R,V,"bindMatrix"),Pt.setOptional(R,V,"bindMatrixInverse");let an=V.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Pt.setValue(R,"boneTexture",an.boneTexture,Ge))}V.isBatchedMesh&&(Pt.setOptional(R,V,"batchingTexture"),Pt.setValue(R,"batchingTexture",V._matricesTexture,Ge),Pt.setOptional(R,V,"batchingIdTexture"),Pt.setValue(R,"batchingIdTexture",V._indirectTexture,Ge),Pt.setOptional(R,V,"batchingColorTexture"),V._colorsTexture!==null&&Pt.setValue(R,"batchingColorTexture",V._colorsTexture,Ge));let Un=J.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&fe.update(V,J,vn),(bn||He.receiveShadow!==V.receiveShadow)&&(He.receiveShadow=V.receiveShadow,Pt.setValue(R,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Dn.envMap.value=Ae,Dn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(Dn.envMapIntensity.value=O.environmentIntensity),bn&&(Pt.setValue(R,"toneMappingExposure",_.toneMappingExposure),He.needsLights&&Sp(Dn,to),ce&&$.fog===!0&&re.refreshFogUniforms(Dn,ce),re.refreshMaterialUniforms(Dn,$,U,k,u.state.transmissionRenderTarget[E.id]),Xr.upload(R,au(He),Dn,Ge)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Xr.upload(R,au(He),Dn,Ge),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Pt.setValue(R,"center",V.center),Pt.setValue(R,"modelViewMatrix",V.modelViewMatrix),Pt.setValue(R,"normalMatrix",V.normalMatrix),Pt.setValue(R,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let an=$.uniformsGroups;for(let pn=0,dc=an.length;pn<dc;pn++){let Es=an[pn];et.update(Es,vn),et.bind(Es,vn)}}return vn}function Sp(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function wp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,O,J){let $=Te.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Te.get(E.texture).__webglTexture=O,Te.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let J=Te.get(E);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0};let Tp=R.createFramebuffer();this.setRenderTarget=function(E,O=0,J=0){C=E,S=O,A=J;let $=!0,V=null,ce=!1,Se=!1;if(E){let Ae=Te.get(E);if(Ae.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(R.FRAMEBUFFER,null),$=!1;else if(Ae.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(Ae.__hasExternalTextures)Ge.rebindTextures(E,Te.get(E.texture).__webglTexture,Te.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Be=E.depthTexture;if(Ae.__boundDepthTexture!==Be){if(Be!==null&&Te.has(Be)&&(E.width!==Be.image.width||E.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}let We=E.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Se=!0);let Ye=Te.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[O])?V=Ye[O][J]:V=Ye[O],ce=!0):E.samples>0&&Ge.useMultisampledRTT(E)===!1?V=Te.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?V=Ye[J]:V=Ye,P.copy(E.viewport),I.copy(E.scissor),B=E.scissorTest}else P.copy(H).multiplyScalar(U).floor(),I.copy(W).multiplyScalar(U).floor(),B=K;if(J!==0&&(V=Tp),me.bindFramebuffer(R.FRAMEBUFFER,V)&&$&&me.drawBuffers(E,V),me.viewport(P),me.scissor(I),me.setScissorTest(B),ce){let Ae=Te.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ae.__webglTexture,J)}else if(Se){let Ae=O;for(let We=0;We<E.textures.length;We++){let Ye=Te.get(E.textures[We]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+We,Ye.__webglTexture,J,Ae)}}else if(E!==null&&J!==0){let Ae=Te.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ae.__webglTexture,J)}M=-1},this.readRenderTargetPixels=function(E,O,J,$,V,ce,Se,Ie=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae){me.bindFramebuffer(R.FRAMEBUFFER,Ae);try{let We=E.textures[Ie],Ye=We.format,Be=We.type;if(!ue.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-$&&J>=0&&J<=E.height-V&&(E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ie),R.readPixels(O,J,$,V,Fe.convert(Ye),Fe.convert(Be),ce))}finally{let We=C!==null?Te.get(C).__webglFramebuffer:null;me.bindFramebuffer(R.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(E,O,J,$,V,ce,Se,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae)if(O>=0&&O<=E.width-$&&J>=0&&J<=E.height-V){me.bindFramebuffer(R.FRAMEBUFFER,Ae);let We=E.textures[Ie],Ye=We.format,Be=We.type;if(!ue.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,rt),R.bufferData(R.PIXEL_PACK_BUFFER,ce.byteLength,R.STREAM_READ),E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ie),R.readPixels(O,J,$,V,Fe.convert(Ye),Fe.convert(Be),0);let _t=C!==null?Te.get(C).__webglFramebuffer:null;me.bindFramebuffer(R.FRAMEBUFFER,_t);let Ft=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Wf(R,Ft,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,rt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ce),R.deleteBuffer(rt),R.deleteSync(Ft),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,J=0){let $=Math.pow(2,-J),V=Math.floor(E.image.width*$),ce=Math.floor(E.image.height*$),Se=O!==null?O.x:0,Ie=O!==null?O.y:0;Ge.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,J,0,0,Se,Ie,V,ce),me.unbindTexture()};let Ep=R.createFramebuffer(),Ap=R.createFramebuffer();this.copyTextureToTexture=function(E,O,J=null,$=null,V=0,ce=null){ce===null&&(V!==0?(Ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=V,V=0):ce=0);let Se,Ie,Ae,We,Ye,Be,rt,_t,Ft,At=E.isCompressedTexture?E.mipmaps[ce]:E.image;if(J!==null)Se=J.max.x-J.min.x,Ie=J.max.y-J.min.y,Ae=J.isBox3?J.max.z-J.min.z:1,We=J.min.x,Ye=J.min.y,Be=J.isBox3?J.min.z:0;else{let Un=Math.pow(2,-V);Se=Math.floor(At.width*Un),Ie=Math.floor(At.height*Un),E.isDataArrayTexture?Ae=At.depth:E.isData3DTexture?Ae=Math.floor(At.depth*Un):Ae=1,We=0,Ye=0,Be=0}$!==null?(rt=$.x,_t=$.y,Ft=$.z):(rt=0,_t=0,Ft=0);let vt=Fe.convert(O.format),He=Fe.convert(O.type),It;O.isData3DTexture?(Ge.setTexture3D(O,0),It=R.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ge.setTexture2DArray(O,0),It=R.TEXTURE_2D_ARRAY):(Ge.setTexture2D(O,0),It=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);let ct=R.getParameter(R.UNPACK_ROW_LENGTH),vn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),dr=R.getParameter(R.UNPACK_SKIP_PIXELS),bn=R.getParameter(R.UNPACK_SKIP_ROWS),to=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,At.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,At.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,We),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ye),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Be);let Pt=E.isDataArrayTexture||E.isData3DTexture,Dn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Un=Te.get(E),an=Te.get(O),pn=Te.get(Un.__renderTarget),dc=Te.get(an.__renderTarget);me.bindFramebuffer(R.READ_FRAMEBUFFER,pn.__webglFramebuffer),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,dc.__webglFramebuffer);for(let Es=0;Es<Ae;Es++)Pt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Te.get(E).__webglTexture,V,Be+Es),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Te.get(O).__webglTexture,ce,Ft+Es)),R.blitFramebuffer(We,Ye,Se,Ie,rt,_t,Se,Ie,R.DEPTH_BUFFER_BIT,R.NEAREST);me.bindFramebuffer(R.READ_FRAMEBUFFER,null),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Te.has(E)){let Un=Te.get(E),an=Te.get(O);me.bindFramebuffer(R.READ_FRAMEBUFFER,Ep),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ap);for(let pn=0;pn<Ae;pn++)Pt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Un.__webglTexture,V,Be+pn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Un.__webglTexture,V),Dn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,an.__webglTexture,ce,Ft+pn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,an.__webglTexture,ce),V!==0?R.blitFramebuffer(We,Ye,Se,Ie,rt,_t,Se,Ie,R.COLOR_BUFFER_BIT,R.NEAREST):Dn?R.copyTexSubImage3D(It,ce,rt,_t,Ft+pn,We,Ye,Se,Ie):R.copyTexSubImage2D(It,ce,rt,_t,We,Ye,Se,Ie);me.bindFramebuffer(R.READ_FRAMEBUFFER,null),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Dn?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(It,ce,rt,_t,Ft,Se,Ie,Ae,vt,He,At.data):O.isCompressedArrayTexture?R.compressedTexSubImage3D(It,ce,rt,_t,Ft,Se,Ie,Ae,vt,At.data):R.texSubImage3D(It,ce,rt,_t,Ft,Se,Ie,Ae,vt,He,At):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ce,rt,_t,Se,Ie,vt,He,At.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ce,rt,_t,At.width,At.height,vt,At.data):R.texSubImage2D(R.TEXTURE_2D,ce,rt,_t,Se,Ie,vt,He,At);R.pixelStorei(R.UNPACK_ROW_LENGTH,ct),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,vn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,dr),R.pixelStorei(R.UNPACK_SKIP_ROWS,bn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,to),ce===0&&O.generateMipmaps&&R.generateMipmap(It),me.unbindTexture()},this.initRenderTarget=function(E){Te.get(E).__webglFramebuffer===void 0&&Ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ge.setTextureCube(E,0):E.isData3DTexture?Ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ge.setTexture2DArray(E,0):Ge.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,me.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Oe=Math.PI,ut=Oe*2,te=Math.sin,ye=Math.cos,Ze=(...i)=>new z(...i),st=(i,e,t)=>Math.max(e,Math.min(i,t));function Kn(i=92){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function he(i,e=0,t=0,n=0,s=0){let r=new Mi;return r.position.set(e,t,n),r.rotation.y=s,i?.add(r),r}var bd=new Ws({vertexColors:!0,roughness:.91,side:Wt}),Yx=new rs().toNonIndexed(),Zx=new os(1,0),Jx=new os(1,1);function us(i,e,t,n=0,s=0,r=0){let o=new Mt(e,t);return i.add(o),o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,o}function Vh(i,e,t,n,s,r,o=1,a=1,l=1){let c=us(i,t,bd,n,s,r);return c.scale.set(o,a,l),c.userData.pigment=new qe(e),c}var Ee=(i,e,t,n,s,r,o,a)=>Vh(i,e,Yx,t,n,s,r,o,a),pe=(i,e,t,n,s,r,o=r,a=r,l=!1)=>Vh(i,e,l?Jx:Zx,t,n,s,r,o,a);function Vt(i,e,t){let n=new Kt;return n.setAttribute("position",new lt(t.flat(),3)),n.computeVertexNormals(),Vh(i,e,n,0,0,0)}function Zr(i,e,t,n=10,s=Oe/n){let r=[],o=t.map(([a,l,c=l,h=0,f=0,d=0])=>Array.from({length:n},(p,g)=>{let x=g*ut/n+s+d;return[h+l*te(x),a,f+c*ye(x)]}));for(let a=1;a<o.length;a++){let l=o[a-1],c=o[a];for(let h=0;h<n;h++){let f=(h+1)%n;r.push(l[h],l[f],c[h],c[h],l[f],c[f]),a===1&&h&&f&&r.push(l[0],l[f],l[h]),a===o.length-1&&h&&f&&r.push(c[0],c[h],c[f])}}return Vt(i,e,r)}function Ve(i,e,t,n,s,r,o,a=r,l=12){let c=Zr(i,e,[[-o/2,r],[o/2,a]],l);return c.position.set(t,n,s),c}function ft(i,e,t,n,s,r=s,o=7){let a=Ze(...t),l=Ze(...n),c=a.clone().lerp(l,.5),h=Ve(i,e,c.x,c.y,c.z,s,a.distanceTo(l),r,o);return h.quaternion.setFromUnitVectors(Ze(0,1,0),l.sub(a).normalize()),h}function hi(i,e,t,n,s=n,r=7){for(let o=1;o<t.length;o++)ft(i,e,t[o-1],t[o],n+(s-n)*(o-1)/(t.length-1),n+(s-n)*o/(t.length-1),r)}function Qe(i){let e=[],t=[],n=[],s=Ze(),r=new bt,o=new Je;i.updateWorldMatrix(!0,!0);let a=i.matrixWorld.clone().invert();i.traverse(c=>{if(!c.isMesh)return;r.multiplyMatrices(a,c.matrixWorld),o.getNormalMatrix(r);let{position:h,normal:f,color:d}=c.geometry.attributes,p=c.userData.pigment;for(let g=0;g<h.count;g++)s.fromBufferAttribute(h,g).applyMatrix4(r),e.push(s.x,s.y,s.z),s.fromBufferAttribute(f,g).applyNormalMatrix(o),n.push(s.x,s.y,s.z),d?t.push(d.getX(g),d.getY(g),d.getZ(g)):t.push(p.r,p.g,p.b)});let l=new Kt;for(let[c,h]of Object.entries({position:e,normal:n,color:t}))l.setAttribute(c,new lt(h,3));return i.clear(),e.length&&us(i,l,bd),i}var zh;function Jr(i,e,t,n,s,r=s){if(!zh){let a=document.createElement("canvas");a.width=a.height=64;let l=a.getContext("2d"),c=l.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(40,18,24,.56)"),c.addColorStop(.55,"rgba(51,26,21,.22)"),c.addColorStop(1,"rgba(61,42,40,0)"),l.fillStyle=c,l.fillRect(0,0,64,64),zh=new kt({map:new Ri(a),transparent:!0,depthWrite:!1})}let o=us(i,new Rn(s,r),zh,e,t,n);return o.castShadow=o.receiveShadow=!1,o.rotation.x=-Oe/2,o}function Zl(i){i.traverse(e=>e.geometry?.dispose()),i.removeFromParent()}var Xo=class i extends Mt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new $t;let n=this,s=t.color!==void 0?new qe(t.color):new qe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new gn,f=new z,d=new z,p=new z,g=new bt,x=new z(0,0,-1),m=new yt,u=new z,y=new z,b=new yt,_=new bt,T=this.camera,S=new kn(r,o,{samples:c,type:hs}),A=new Cn({name:l.name!==void 0?l.name:"unspecified",uniforms:Hl.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=S.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=_,this.material=A,this.onBeforeRender=function(C,M,v){if(d.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(v.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),u.subVectors(d,p),u.dot(f)>0===!0&&this.forceUpdate===!1)return;u.reflect(f).negate(),u.add(d),g.extractRotation(v.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(p),y.subVectors(d,x),y.reflect(f).negate(),y.add(d),T.position.copy(u),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(f),T.lookAt(y),T.far=v.far,T.updateMatrixWorld(),T.projectionMatrix.copy(v.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(T.projectionMatrix),_.multiply(T.matrixWorldInverse),_.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(T.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=T.projectionMatrix;b.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],b.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],b.z=-1,b.w=(1+I.elements[10])/I.elements[14],m.multiplyScalar(2/m.dot(b)),I.elements[2]=m.x,I.elements[6]=m.y,I.elements[10]=m.z+1-a,I.elements[14]=m.w,n.visible=!1;let B=C.getRenderTarget(),G=C.xr.enabled,q=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(S),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(M,T),C.xr.enabled=G,C.shadowMap.autoUpdate=q,C.setRenderTarget(B);let D=v.viewport;D!==void 0&&C.state.viewport(D),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};Xo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Qs=-.68;function Kl(i,e,t){return Qs+.056*te(1.45*i+.66*e-t*1.6)+.034*te(2.5*e-.75*i-t*1.95)+.016*ye(4.1*i+2.9*e+t*2.3)}var $x={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},clock:{value:0},wake:{value:new yt}},vertexShader:`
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
 }`};function Kx(){let i=new Rn(2,2,168,168),e=i.attributes.position,t=n=>24*n+52*n**7;for(let n=0;n<e.count;n++)e.setXY(n,t(e.getX(n)),t(e.getY(n)));return i}function Sd(i){let e=new Xo(Kx(),{textureWidth:640,textureHeight:384,shader:$x,clipBias:.001,multisample:0});return e.rotation.x=-Oe/2,e.position.set(-16,Qs,0),e.raycast=()=>{},i.add(e),(t,n,s)=>{let{clock:r,wake:o}=e.material.uniforms;r.value=t;let a=n.rotation.y;o.value.set(n.position.x,n.position.z,te(a)*s,ye(a)*s)}}var fs="#744128",Yo="#c88243",qo="#874420",Jl="#e8ae5b",Md="#22435a",Zo="#aa3524",$l="#ffedbd";function $r(i,e,t,n,s=1,r=!1){let o=he(i,e,Qs,t,n),a=he(o);o.scale.setScalar(s);let l=[[-2.19,.018,.81],[-1.86,.374,.55],[-1.36,.628,.446],[-.65,.739,.407],[.27,.749,.401],[1.09,.69,.424],[1.68,.47,.487],[2.19,.095,.691],[2.35,.025,.93]];for(let c=1;c<l.length;c++){let[h,f,d]=l[c-1],[p,g,x]=l[c];for(let m of[-1,1]){let u=[0,-.393,h*.84],y=[0,-.393,p*.84];for(let[T,S,A]of[[.68,.41,fs],[.87,.63,qo],[.94,.73,Yo],[.97,.8,Md],[1,.93,Zo],[1,1,Jl]]){let C=[f*T*m,-.393+(d+.393)*S,h*(.84+.16*S)],M=[g*T*m,-.393+(x+.393)*S,p*(.84+.16*S)];Vt(a,A,[u,y,C,C,y,M]),u=C,y=M}ft(a,Yo,u,y,.048);let b=[f*.94*m,.22,h*.954],_=[g*.94*m,.22,p*.954];Vt(a,fs,[u,y,_,_,b,u]),Vt(a,"#be804c",[b,_,[0,.22,p*.954],[0,.22,h*.954],b,[0,.22,p*.954]]),ft(a,fs,[0,.223,h*.954],b,.009)}}for(let c of[-1,1])Ee(a,Yo,0,.344,c*1.19,1.24,.086,.32),pe(a,$l,c*.325,.285,1.855,.056,.089,.133,!0),pe(a,Md,c*.357,.287,1.864,.047,.068,.071);if(hi(a,qo,[[0,.57,-2.085],[0,1.176,-2.235],[0,1.304,-2.08],[0,1.235,-1.93]],.113,.041),r){Ve(a,qo,0,2,0,.083,3.8,.047),Ve(a,Jl,0,3.85,0,.104,.114),ft(a,qo,[-1.75,3.42,0],[1.75,3.42,0],.045);for(let c=0;c<9;c++)for(let h=0;h<8;h++){let f=(d,p)=>[(d/9-.5)*(2.9-p*.062),3.4-p*.269,.408*te(p*Oe/8)+.05*p];Vt(a,[Zo,$l,$l][c%3],[f(c,h),f(c+1,h),f(c,h+1),f(c,h+1),f(c+1,h),f(c+1,h+1)])}for(let c of[-1,1])ft(a,fs,[0,3.74,0],[0,.651,c*2.11],.014),ft(a,fs,[1.45*c,3.42,0],[.64*c,.41,-.98],.014),ft(a,fs,[1.203*c,1.248,.4],[.56*c,.41,1.24],.014);Vt(a,Zo,[[0,3.71,0],[0,3.48,0],[0,3.61,-.89]])}else for(let c of[-1,1])ft(a,fs,[.48*c,.39,-1.55],[.49*c,.394,.87],.024),Ee(a,Jl,.49*c,.395,1.09,.122,.045,.58);return Qe(a),o}function wd(i,e){let{x:t,z:n}=i.position,s=i.rotation.y,r=(o,a)=>Kl(t+o*ye(s)+a*te(s),n-o*te(s)+a*ye(s),e);i.position.y=(r(0,0)*2+r(0,-1)+r(0,1))/4,i.rotation.order="YXZ",i.rotation.z=(r(.5,0)-r(-.5,0))*.59,i.rotation.x=(r(0,-1)-r(0,1))*.43}function Td(i){let e=he(i,0,.22,1.06),t=he(e);Ve(t,fs,0,1.42,0,.052,2.84,.031),Ve(t,Jl,0,2.84,0,.065,.094);for(let r=0;r<3;r++)Ve(t,Yo,0,.2+r*.054,0,.066,.035);Qe(t);let n=he(e,0,0,.029);ft(n,qo,[-1.13,1.49,0],[.872,3.266,0],.032);for(let r=0;r<10;r++){let o=(a,l)=>{let c=a/10;return[-1.023+c*1.831,1.591+1.596*c*l,.232*te(l*Oe)*te(Oe*c*.76)]};for(let a=0;a<6;a++){let l=a/6,c=(a+1)/6;Vt(n,r%3?$l:Zo,[o(r,l),o(r+1,l),o(r+1,c),o(r+1,c),o(r,c),o(r,l)])}}ft(n,Yo,[-1.03,1.588,0],[.818,1.588,0],.023),Vt(n,Zo,[[.827,3.241,0],[.782,3.04,0],[1.362,3.122,.16]]),Qe(n);let s=0;return(r,o,a)=>{s=st(s+(a?o:-o)*1.8,0,1),e.visible=s>0,e.scale.y=Math.max(.001,s*s*(3-2*s)),n.rotation.y=.423+.081*te(r*2)}}function Ed(i,e,t,n){let s=new No,r=new gn(Ze(0,1,0),0),o=[...i.targets.values()].map(c=>c.root);o.push(e);function a(c,h){s.setFromCamera({x:c/innerWidth*2-1,y:1-h/innerHeight*2},t);let f=s.intersectObjects(o,!0);for(let d of f){let p=d.object;if(!p.visible||p.material.transparent&&!p.userData.targetId)continue;for(;p&&p!==e&&!p.userData.targetId;)p=p.parent;if(!p)continue;if(p===e)return{id:"self"};let g=i.targets.get(p.userData.targetId);if(g.root.visible&&!n.hidden(g,c,h))return g}}function l(c,h,f){s.setFromCamera({x:c/innerWidth*2-1,y:1-h/innerHeight*2},t),r.constant=f?-Qs:0;let d=s.ray.intersectPlane(r,Ze());return d?[d.x,d.z]:null}return(c,h,f,d)=>{let p=l(c,h,d);if(!p)return[];if(d)return[{verb:"sail",label:"Sail here",point:p},{verb:"board",label:"Return to dock"}];let g=a(c,h);if(!g||g.kind==="mosaic"){let b=f?23:10;for(let _ of i.talk){let T=Ze(_.point[0],_.height*.53,_.point[1]).project(t),S=(T.x+1)*innerWidth/2,A=(1-T.y)*innerHeight/2,C=Math.hypot(S-c,A-h);C<b&&T.z<1&&a(S,A)===_&&(b=C,g=_)}}let x={verb:"walk",label:"Walk here",point:p};if(!g)return p[0]<-5.6&&!lo(...p)?[{verb:"board",label:"Board",name:"Nikos\u2019s skiff"}]:[x];if(g.id==="self")return[{verb:"edit",label:"Edit character"},x];let m=(b,_)=>({verb:b,label:_,id:g.id,name:g.name}),u=g.verbs.map(b=>m(b,{talk:"Talk to",pet:"Pet",trade:"Trade at"}[b]??g.verb));g.kind&&g.kind!=="mosaic"&&(x.point=g.point.slice()),g.height&&(x.point=g.point.slice());let y=m("examine","Examine");return!u.length&&g.kind!=="mosaic"?u.push(y,x):u.push(x,y),u}}function jx(i,e,t,n,s){let r=Math.cos(t),o=Math.sin(t);return[n[0]+(i*r+e*o)/s,n[1]+(e*r-i*o)/s]}function Hh(i){return{line:(n,s,r)=>{i.beginPath();for(let o of n)i.lineTo(...o);i.strokeStyle=s,i.lineWidth=r,i.stroke()},circle:(n,s,r,o,a,l=1)=>{i.beginPath(),i.arc(n,s,r,0,2*Math.PI),i.fillStyle=o,i.fill(),a&&(i.lineWidth=l,i.strokeStyle=a,i.stroke())}}}function Ad(i,e){let t=i.getContext("2d"),n=i.width/2,{circle:s,line:r}=Hh(t),o,a,l,c=Qx(e),h=document.createElement("canvas");h.width=h.height=i.width;let f=h.getContext("2d");f.translate(n,n),Hh(f).circle(0,0,n,"#15292b");for(let g=0;g<72;g++)f.rotate(Math.PI/36),f.fillStyle=g%3?"#aa8653":"#ffe0a0",f.fillRect(-1.5,190,3,g%3?6:11);function d(g,x,m,u,y,b){if(o=[g.x,g.z],a=x,l=y?7:16,t.save(),t.translate(n,n),t.rotate(x),t.drawImage(h,-n,-n),t.save(),s(0,0,182,"#569e9a","#eac17d",4),t.clip(),t.scale(l,l),t.translate(-g.x,-g.z),t.drawImage(c,-16,-16,32,32),t.save(),t.translate(e.boat.position.x,e.boat.position.z),t.rotate(-e.boat.rotation.y),t.beginPath(),t.ellipse(0,0,.72,1.94,0,0,Math.PI*2),t.fillStyle="#8a5031",t.fill(),t.strokeStyle="#ffe7a2",t.lineWidth=.16,t.stroke(),t.restore(),!y)for(let[_,T]of Object.entries(Ot)){t.save(),t.translate(...T.point),t.rotate(-x-.42);let S=_===Zi(b)?"#ffe180":"#f2ffef";t.fillStyle=S,t.strokeStyle="#16474a",t.lineWidth=.14,t.beginPath(),t.moveTo(-.56,-.32),t.lineTo(-.56,.32),t.lineTo(-.25,.1),t.quadraticCurveTo(.15,.48,.61,0),t.quadraticCurveTo(.15,-.48,-.25,-.1),t.closePath(),t.stroke(),t.fill(),t.restore()}for(let _ of e.talk)s(..._.point,4.6/l,"#ffdc52","#492d1f",2.8/l);u.length&&(t.setLineDash([5/l,6/l]),r([o,...u],"#a03223",3.6/l),t.setLineDash([]),s(...u.at(-1),7/l,"#ba3924","#fff6cd",3/l)),t.restore(),t.save(),t.translate(0,-169),t.rotate(-x),s(0,0,21,"#8e3927","#efd294",2.5),t.fillStyle="#fff3c0",t.font="26px Cinzel",t.textAlign="center",t.fillText("N",0,9),t.restore(),t.rotate(-m),t.beginPath(),t.moveTo(0,18),t.lineTo(-12,-11),t.lineTo(0,-6),t.lineTo(12,-11),t.closePath(),t.lineWidth=4,t.strokeStyle="#162629",t.stroke(),t.fillStyle="#fffbe0",t.fill(),t.restore()}function p(g){let x=i.getBoundingClientRect(),m=(g.clientX-x.left)/x.width*i.width-n,u=(g.clientY-x.top)/x.height*i.height-n;return Math.hypot(m,u)>182?null:jx(m,u,a,o,l)}return{draw:d,pick:p}}function Qx(i){let e=document.createElement("canvas");e.width=e.height=768;let t=e.getContext("2d"),{circle:n,line:s}=Hh(t);t.scale(24,24),t.translate(16,16),t.lineJoin="round";for(let r=-2;r<3;r++){t.strokeStyle=r%2?"#ffe6bc66":"#1f697866",t.lineWidth=.088;let o=r*.31-.98;t.strokeRect(-5.54+o,-11+o,17-2*o,24-2*o)}t.fillStyle="#edd1a1",t.fillRect(-5.54,-11,17,24),t.strokeStyle="#734f3a",t.lineWidth=.15,t.strokeRect(-5.54,-11,17,24);for(let r=0;r<13;r++)t.fillStyle=r%2?"#bc8755":"#ce9962",t.fillRect(-10+r*.35,-4.72,.35,2.24);t.strokeRect(-10,-4.72,4.55,2.24),t.strokeStyle="#faeac1",t.lineWidth=.9,s([[-5.5,-3.6],[1,-3.6],[2,1.5],[1,12]],"#fff1cb",1.05),s([[-4,4],[2,1.5],[8,1.5]],"#fff1cb",1);for(let r of i.targets.values()){let[o,a]=r.point;if(t.save(),t.translate(o,a),r.kind==="house"||r.kind==="fruit"||r.kind==="fish"){let l=r.w-.17,c=r.d-.17;if(t.fillStyle="#ad5436",t.fillRect(-l,-c,l*2,c*2),t.strokeStyle="#753f2e",t.lineWidth=.13,t.strokeRect(-l,-c,l*2,c*2),t.fillStyle="#da8450",t.fillRect(-l+.08,-c+.08,l*2-.16,c-.08),r.kind==="house")s([[-l,-c],[0,0],[l,-c]],"#e8a062",.09);else for(let h=-l+.19;h<l;h+=.5)t.fillStyle="#ffe7b5",t.fillRect(h,-c,.22,c*2)}r.kind==="tree"&&n(0,0,.93,"#889451","#626637",.13),r.kind==="fountain"&&(n(0,0,1.49,"#52a5a4","#976941",.16),n(0,0,1.22,"#61b6b5","#f6e0ae",.16),n(0,0,.45,"#ffeab0")),r.kind==="mosaic"&&n(0,0,1.44,"#ecd09d","#b8794e",.15),r.kind==="crate"&&(t.fillStyle="#ab784f",t.fillRect(-.42,-.42,.84,.84)),t.restore()}return e}function e_(i,e){let t=[],n=.08;for(let s of i.toLowerCase().match(/[a-z’]+|[.,!?…—]/g)??[]){if(!/[a-z]/.test(s)){n+=s===","?.14:.24;continue}let r=s.match(/[aeiouy]+/g)??["a"];for(let o of r){let a=e==="shout"?.29:.143+Math.min(2,s.length/5)*.056;t.push({at:n,length:a,round:/[ou]/.test(o),size:/[aou]/.test(o)?1:.67}),n+=a}n+=/^[bmp]/.test(s)?.075:.023}return s=>{let r=t.find(a=>a.at<=s&&s<a.at+a.length);if(!r)return[0,0];let o=te(Math.PI*(s-r.at)/r.length);return[o*r.size*(e==="quiet"?.44:e==="shout"?1.36:1),r.round?o:0]}}var jn=i=>st(i,0,1);function t_(i){let e=i.getObjectByName("Portrait"),t=e.children[0],n=t.geometry=t.geometry.clone(),s=n.attributes.position,r=i.userData.unit,o=e.userData.lips,a=[],l=[],c=new Kt,h=new lt(new Float32Array(o.length*6),3);c.setAttribute("position",h);for(let d=0;d<o.length-1;d++){let p=d*2;a.push(p,p+1,p+2,p+2,p+1,p+3)}c.setIndex(a);let f=new Mt(c,new kt({color:"#471e1c",side:Wt}));f.frustumCulled=!1,i.add(f);for(let d=0;d<s.count;d++){let p=s.getX(d),g=s.getY(d),x=s.getZ(d),m=g/r,u=Math.abs(p)/r,y=x/r,b=jn((-m-86)/25)*jn((y+12)/98),_=jn((61-u)/31)*jn((y-138)/11)*jn((36-Math.abs(m+98))/15),T=jn((y-119)/9)*jn((m-17)/11)*jn((70-m)/15)*jn((u-15)/12);(b||_||T)&&l.push({i:d,x:p,y:g,z:x,jaw:b,lip:_,brow:T})}return{dispose(){n.dispose(),c.dispose(),f.material.dispose()},set(d,p,g,x){for(let m of l){let u=d*(m.jaw*14+m.lip*4);s.setXYZ(m.i,m.x*(1-m.lip*p*.24),m.y+r*(m.brow*(x*(m.x<0?1:.52)+6*jn((78-Math.abs(m.x)/r)/46))+g*m.lip*(Math.abs(m.x)/r)*.22-u),m.z+r*(m.lip*p*5-m.jaw*d*1.5))}s.needsUpdate=!0,o.forEach(([m,u,y],b)=>{let _=te(Math.PI*b/(o.length-1)),T=m*(1-p*.26*_),S=u+r*(2+g*Math.abs(m)/r*.2);h.setXYZ(b*2,T,S,y+r*(4+p*6)),h.setXYZ(b*2+1,T,S-r*(d*22+3)*_,y+r*(5+p*6))}),h.needsUpdate=!0}}}function Cd(i){let e=new Ci,t=new Pi(-1,1,1,-1,.01,10),n=new Zn("#fff3d6",2.56);n.position.set(-3,4,5);let s=new Zn("#ffcd7f",3);s.position.set(2,1,-3),e.add(n,s,new Ii("#fff8f2","#e2a080",1.72));let r=matchMedia("(prefers-reduced-motion: reduce)"),o,a,l,c,h,f,d,p,g,x,m;function u(){l?.dispose(),a?.removeFromParent(),c=l=a=f=null}function y(_,T,S){if(o||(o=new qr({canvas:i,antialias:!0,alpha:!0}),o.setSize(256,256,!1)),f!==_){u(),f=_,a=_.root.clone(),e.add(a),a.position.set(0,0,0),a.rotation.set(0,T.who==="you"?-.245:.245,0),c=a.getObjectByName("Head"),c&&(l=t_(c),h=c.getObjectByName("Lids"),m=c.userData.unit);let A=c?c.getWorldPosition(Ze()):Ze(0,.28,0),C=c?303*c.userData.unit*c.getWorldScale(Ze()).y:.302;Object.assign(t,{left:-C,right:C,top:C,bottom:-C}),t.position.set(A.x,A.y+.068,3),t.lookAt(A.x,A.y-(c?.075*C:0),0),t.updateProjectionMatrix()}x=T.mood,d=e_(T.silent?"":T.text,x),p=S,g=-1/0,b(S)}function b(_){if(!a||_-g<1/40||r.matches&&g>=p)return;g=_;let T=r.matches?0:_-p,[S,A]=d(T);if(c){let C=Math.max(0,1-Math.abs(_%3.77-.92)/.105);h.scale.y=m*(1-(r.matches?0:.968*C));let M=te(jn(T*1.38)*Math.PI),v=x==="wary"||x==="smile";c.rotation.set(-.04+.025*te(T*3)+S*.047+(x==="down"?.23:x==="quiet"?.107:x==="shout"?-.16:0),.04*te(1.9*T)+(v?-.46*M:0),-.036+(x==="dry"?.13:0)),l.set(S,A,x==="smile"?1:x==="down"?-.45:0,(x==="dry"?-7:2)+M*(v?13:6))}else a.rotation.z=.055*te(T*2);o.render(e,t)}return{begin:y,update:b,release:u}}var ze=i=>document.getElementById(i),er=(i,e,t)=>{let n=document.createElement("button");return n.textContent=i,n.onclick=e,t.append(n),n},Jo=["I","II","III","IV"],ds;function Rd(i,e=!1){if(window.AudioContext)try{ds??(ds=new AudioContext),ds.state==="suspended"&&ds.resume();for(let t=0;t<4;t++){if(!(i&1<<t))continue;let n=ds.currentTime+.058*t;for(let[s,r,o]of[[1,.07,1.4],[2.014,.025,.61],[3.8,.012,.24]]){let a=ds.createOscillator(),l=ds.createGain();a.frequency.value=[392,493.88,587.33,783.99][t]*s,a.connect(l).connect(ds.destination);let c=l.gain;c.setValueAtTime(1e-4,n),c.exponentialRampToValueAtTime(e?r*.32:r,n+.007),c.exponentialRampToValueAtTime(1e-4,n+(e?.1:o)),a.start(n),a.stop(n+o+.03)}}}catch{}}var n_={offer:"A porter near the west arch is looking for a stranger with a good pair of lungs.",bells:"Bion offered me five obols to shout \u201CSell it!\u201D when Nikos lowers his hands. I need to quiet all four bells first. Pulling a cord reverses its bell and its neighbours.",ready:"The bells are quiet. I can signal Bion at the arch. The first words Nikos hears will be Hermes\u2019s answer about selling Petrel.",public:"I told Nikos about Bion\u2019s offer. Do I tell him about his brother\u2019s hand too?",figs:"I kept quiet. Nikos heard Ione offer a boy two figs on credit.",lease:"Ione said \u201CTake them, love. Your mother can pay me when she\u2019s got it.\u201D Meet Nikos at the green awning beyond the fruit stall."};function Id({account:i,world:e,view:t,anchor:n,camera:s,choose:r,say:o,player:a,clock:l,release:c,clear:h}){let f=Cd(ze("portrait")),d=ze("conversation"),p=ze("ritual"),g=ze("journal"),x=e.ritual,m=ie=>e.targets.get(ie),u=i.oracle,y=i.recent,b=0,_=null,T=0,S=!1,A,C,M;function v(){i.oracle=u,i.recent=y,i.save()}let P=Pu({sequence:N,choose:r,say:o,leave:k,save:v,world:e,account:i});function I(ie){y.push(ie),y=y.slice(-34)}function B(ie,R){let _e=vu(u,ie,R);if(_e===u)return!1;u=_e;let se=Yt[u.stage];return se&&ie!=="finish"&&(b=i.life.paid?0:se.fee,Yi(i.life,b),I(se.text+(b?" +"+b+" obols.":""))),v(),!0}function G(){let[,ie]=ao(u);ze("goal").textContent=ie,ze("track").title=u.visited?"Read quest journal":ie,ze("beacon").title=ie,ze("beacon").setAttribute("aria-label",ie),ze("beacon").hidden=!!u.visited,x.arrange(u),S=!1}G();function q(){if(u.visited)return D();let[ie]=ao(u);r({verb:ie==="arch"?"inspect":"talk",id:ie})}ze("track").onclick=ze("beacon").onclick=q;function D(){let ie=Yt[u.stage];ze("recap").textContent=ie?.text??n_[u.stage],ze("purse").textContent="Purse \xB7 "+Nn(i.life,"coin")+" obols"+(i.life.pending?" \xB7 "+i.life.pending+" held for a free slot":"")+(i.saved?"":" \xB7 Saving unavailable on this device");let R=yr(i.life);ze("errand").textContent=R.label,ze("errand").disabled=!R.id||!d.hidden,ze("errand").onclick=()=>{g.close(),r(R)};let _e=ze("recent");_e.replaceChildren();for(let ue of y){let me=document.createElement("p");me.textContent=ue,_e.append(me)}_e.hidden=!y.length;let se=!d.hidden||!!u.visited;ze("follow").textContent=se?"Return":ao(u)[1],ze("follow").onclick=()=>{g.close(),se||q()},ze("replay").hidden=!u.visited||!d.hidden,ze("replay").textContent="Replay quest",ze("replay").onclick=()=>{ze("replay").textContent="Replay? Fees are paid once.",ze("replay").onclick=()=>{g.close(),u=gu(u),y=[],v(),G()}},g.showModal(),_e.scrollTop=_e.scrollHeight}ze("log").onclick=ze("journalOpen").onclick=D,ze("journalClose").onclick=()=>g.close();function k(){if(d.hidden&&!_)return;f.release(),m("Kore").root.visible=!0,m("counter").root.visible=!0,A=null,C=null,ze("tablet").open&&ze("tablet").close(),d.hidden=p.hidden=!0,_=null,document.body.classList.remove("inScene"),c(),v();let ie=Yt[u.stage];S&&ie&&!u.visited&&o("The next day \xB7 "+(b?"+"+b+" obols \xB7 ":"")+"Find Bion to see how things turned out.",pu),G()}ze("leave").onclick=ze("breakOff").onclick=k;function U(ie){h(),A=ie,t.framePair(n.position,ie.root.position),d.hidden=!1}function Z(ie,R){let _e=ie.who==="you"?a():m(ie.who),se=ie.who==="you"?"You":_e.name;C=ie,ze("speaker").textContent=ie.silent?"Portus Debitum":se,ze("role").textContent=ie.silent?"":_e.role??"",ze("line").textContent=ie.text,d.classList.toggle("aside",!!ie.silent),d.classList.toggle("player",ie.who==="you");let ue=ze("replies");ue.replaceChildren();for(let me of R){let tt=er(me.label,()=>{C===ie&&tt.isConnected&&me.run()},ue);me.silent&&(tt.className="action"),me.next&&(tt.className="next")}d.scrollTop=0,I((ie.silent?"":se+" \xB7 ")+ie.text),f.begin(_e,ie,l())}d.querySelector(".speech").onclick=()=>d.querySelector(".next")?.click();function N(ie,R,_e=0){_e+1<ie.length?Z(ie[_e],[{label:"Continue",next:!0,run:()=>N(ie,R,_e+1)}]):Z(ie[_e],R)}function H(ie){let R=ze("tablet"),_e=ze("sign"),se={},ue="Nikos has paid 20 of the 30 obols. Fill in the two blank lines before you seal the tablet.",me=ze("waxHint");me.textContent=ue,_e.disabled=!0;for(let[tt,Te,Ge]of[["debt","balance",[[5,"5"],[10,"10"],[20,"20"],[30,"30"]]],["pledge","pledge",[["Petrel","Petrel"],["skiff","The skiff"]]]]){let Nt=ze(tt);Nt.replaceChildren();for(let[Rt,L]of Ge){let w=er(L,()=>{se[Te]=Rt;for(let X of Nt.children)X.setAttribute("aria-pressed",w===X);_e.disabled=!(se.balance&&se.pledge),me.textContent=ue},Nt);w.setAttribute("aria-pressed",!1)}}ze("putBack").onclick=()=>R.close(),_e.onclick=()=>{let tt=_c(se);if(tt){me.textContent=tt;return}B(ie.event,se)&&(R.close(),I("\u203A Sealed for 10 obols against the skiff."),W(ie.to))},R.showModal()}function W(ie,R){let _e=bu(u,ie),se=_e.choices.map(ue=>({...ue,run(){if(ue.challenge==="lease")return H(ue);if(ue.event&&!B(ue.event)||(ue.silent&&I("\u203A "+ue.label),!ue.to))return k();ue.to==="loud"&&(m("Bion").greet=l()+1.75,m("Nikos").glance=l()+2.1),W(ue.to,ue.silent?null:{who:"you",text:ue.label,mood:ue.mood})}}));N(R?[R,..._e.lines]:_e.lines,se)}function K(ie){U(ie);let R=Mu(u,ie.id);!["lease","public","figs"].includes(R)&&P.speak(ie.id,()=>ae(ie,R))||ae(ie,R)}function ae(ie,R){if(R){S=!Yt[u.stage],W(R);return}let _e=new Set;function se(){let ue=[],me={Thaleia:"fish",Ione:"fruit"}[ie.id];return me&&ue.push({label:"Trade at the stall.",silent:!0,run:()=>r({id:me,verb:"trade"})}),ie.replies.forEach(([tt,Te],Ge)=>{_e.has(Ge)||ue.push({label:tt,run(){_e.add(Ge),N([{who:"you",text:tt},{who:ie.id,text:ie.id==="cat"&&Ge===0&&e.sites.fed?"One paw slides over the rim of the bowl. You take the hint.":Te,silent:ie.id==="cat"}],se())}})}),ue.push({label:ie.id==="cat"?"Leave him to it.":"Goodbye.",silent:!0,run:k}),ue}Z({who:ie.id,text:ie.opening,silent:ie.id==="cat"},se())}let oe=Jo.map((ie,R)=>er(ie,()=>{if(_!=="cords"||!B(R))return;let _e=u.bells&gr[R];Rd(_e||gr[R],!_e),Y()},ze("cords")));p.addEventListener("click",ie=>{if(_!=="cords"||u.stage!=="bells"||ie.target!==p)return;let R=oe.map(se=>se.getBoundingClientRect()),_e=R[1].x-R[0].x;R.forEach(({x:se,y:ue,width:me},tt)=>{Math.abs(ie.clientX-se-me/2)<_e*.49&&ie.clientY>=ue-_e&&ie.clientY<ue+65&&oe[tt].click()})});function Y(){let ie=u.stage==="ready",R=Jo.filter((se,ue)=>u.bells&1<<ue);ze("chapter").textContent=ie?"West arch \xB7 All quiet":"West arch \xB7 "+(4-R.length)+" of 4 quiet",ze("task").textContent=ie?"Nikos is waiting at the shrine. Wave when you\u2019re ready.":"Quiet all four bells. Each cord switches its own bell and its immediate neighbours between ringing and tied.",oe.forEach((se,ue)=>{let me=!!(u.bells&1<<ue);se.textContent=Jo[ue],se.classList.toggle("tied",!me),se.dataset.state=me?"Rings":"Tied",se.setAttribute("aria-label","Pull cord "+Jo[ue]+", "+se.dataset.state),se.hidden=ie});let _e=ze("ritualActions");_e.replaceChildren(),ie?er("Wave to Bion",()=>{if(_="walk",T=l(),matchMedia("(prefers-reduced-motion: reduce)").matches)return Le();ze("chapter").textContent="The first thing you hear",ze("task").textContent="Nikos whispers to Hermes and covers his ears.",_e.replaceChildren(),er("Skip scene",Le,_e)},_e):(er("Hear loose bells",()=>Rd(u.bells),_e),er("Hint",()=>{let se=yu(u.bells);ze("task").textContent="Try cord "+Jo[se[0]]+" first. "+(se.length===1?"That\u2019s the last one.":"You\u2019ll need "+(se.length-1)+" more pull"+(se.length===2?"":"s")+" after that.")},_e))}function Q(){if(u.stage==="lease")K(m("Damaris"));else if(["signed","sale"].includes(u.stage))K(m("Bion"));else return!1;return!0}function ve(){return["bells","ready"].includes(u.stage)?(h(),_="cords",document.body.classList.add("inScene"),p.hidden=!1,Y(),!0):!1}function Le(){_==="walk"&&(x.procession(4.5,.03),_="answer",S=!0,p.hidden=!0,U(m("Nikos")),W("answer"))}function Ce(ie,R,_e){if(M=_e||!d.hidden||!!_||!ze("help").hidden,ze("quest").hidden=!!M,x.animate(ie,R,u.bells),f.update(ie),m("Nikos").glance>ie&&A?.id==="Bion"&&(m("Nikos").root.rotation.y=1),!_){if(A&&A.point[1]>6&&["Damaris","Nikos","Bion"].includes(A.id)){m("Kore").root.visible=!1;let Ge=innerHeight<=480&&innerWidth>innerHeight;return{center:[Ge?.12:1.13,1.18,7.12],yaw:2.74,pitch:.141,range:Math.max(6.1,4.65/s.aspect),shift:Ge?0:Math.min(innerHeight*.19,d.offsetHeight*.46)}}return}m("counter").root.visible=!1;let se=ie-T,ue=s.aspect;if(_==="cords")return m("Doros").root.visible=!1,{center:[-1.12,2.42,-2.52],yaw:0,pitch:.048,range:Math.max(5.32,5.47/ue),shift:Math.min(innerHeight*.175,ze("prompt").offsetHeight*.6)};_==="walk"?(x.procession(se,R),se<1&&a().animate(ie,R,0,!1,!0),se>=2&&!ze("task").textContent.startsWith("A boy")&&(ze("task").textContent="A boy puts two figs back in Ione\u2019s basket. She holds them out to him."),se>=4.56&&Le()):x.procession(Math.max(4.56,se),R);let me=innerHeight<=480&&innerWidth>innerHeight,tt=_==="walk"?Math.min(innerHeight*.16,85):me?0:Math.min(innerHeight*.2,d.offsetHeight*.47),Te=_==="walk"?st(se/4.5,0,1):1;return{center:[me&&_==="answer"?1.6:.04,1.25,-2.92+1.53*Te],yaw:-.12+.24*Te,pitch:.26,range:Math.max(7.9-1.25*Te,7.61/ue),shift:tt}}function je(){let ie=(_e,se)=>(se.project(s),_e.style.left=(se.x+1)*50+"%",_e.style.top=(1-se.y)*50+"%",se),R=ze("beacon");if(_==="cords"&&x.bells.forEach(({pendulum:_e},se)=>{let ue=_e.getWorldPosition(Ze());ue.y-=.88,ie(oe[se],ue)}),R.hidden=!!(M||u.visited),!R.hidden){let _e=m(ao(u)[0]),se=ie(R,Ze(_e.point[0],_e.height?_e.height+.42:3.56,_e.point[1]));R.hidden=se.z>1||Math.abs(se.x)>.93||Math.abs(se.y)>.9}}return{speak:K,bowl(){yr(i.life).id==="bowl"?(U(m("cat")),P.bowl()):(c(),o(i.life.credit?"The cat is asleep. His ears are keeping watch.":"Nikos has been asking who pays for his breakfast.","The cat\u2019s bowl"))},leave:k,update:Ce,project:je,atArch:ve,atCounter:Q,get locked(){return!!_}}}function i_(i){let e={value:new z};return i.root.traverse(t=>{if(!t.isMesh)return;let n=t.material=t.material.clone();n.onBeforeCompile=s=>{s.uniforms.aperture=e,s.fragmentShader=`uniform vec3 aperture;
`+s.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
         if(aperture.z > 0.0) {
           float r = distance(gl_FragCoord.xy, aperture.xy) / aperture.z;
           float grain = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
           if(r < .78 + grain*.22) discard;
         }`)}}),e.value}function s_(i,e,t){let n=Math.atan2(t.x-e.x,t.z-e.z),s=Math.atan(Math.tan(i-n));return Math.sign(s||1)*Math.max(0,.72-Math.abs(s))}function Pd(i,e,t){let n=Ze(0,.74,.29),s=new zs,r=Ze(),o=Ze(),a={yaw:.55,pitch:.61,zoom:.92},l={...a},c={...a},h=t.occluders.map(b=>({target:b,hole:i_(b),amount:0})),f=document.getElementById("conversation"),d=document.querySelector("#north svg"),p=0,g=0,x=0,m=0;function u(b,_,T,S){for(let H in c){let W=H==="yaw"?zn(c[H],l[H]):l[H]-c[H];c[H]+=Math.abs(W)<1e-5?W:W*(1-Math.exp(-(H==="zoom"?15:22)*b))}f.hidden&&(p=0),g+=(p-g)*(1-Math.exp(-6*b)),Math.abs(g-p)<1e-5&&(g=p);let A=c.yaw+g,{pitch:C,zoom:M}=c,v=_.clone();v.y+=.83,n.lerp(v,1-Math.exp(-14*b));let P=(T?16.8:15.28)*M*st(1/Math.sqrt(i.aspect),1,1.34);S&&(n.set(...S.center),A=S.yaw,C=S.pitch,P=S.range),i.position.copy(n).addScaledVector(Ze(te(A)*ye(C),te(C),ye(A)*ye(C)),P),i.lookAt(n);let I=innerHeight<=480&&innerWidth>innerHeight,B=S?0:I&&!f.hidden?Math.min(innerWidth*.22,f.offsetWidth*.52):0,G=S?S.shift:!I&&!f.hidden?Math.min(innerHeight*.155,f.offsetHeight*.46):0,q=1-Math.exp(-9*b);x+=(B-x)*q,m+=(G-m)*q,Math.abs(x)+Math.abs(m)>.05?i.setViewOffset(innerWidth,innerHeight,x,m,innerWidth,innerHeight):i.view?.enabled&&i.clearViewOffset(),i.updateMatrixWorld(),o.copy(v).project(i);let{width:D,height:k}=e.domElement,U=Math.max(k*.23,k*2.95/P),Z=Math.hypot(D,k),N=Ze();for(let H of h){let{target:W,hole:K}=H,ae=!1;for(let ve of[0,.69,-.52])if(N.copy(v),N.y+=ve,s.origin.copy(N),s.direction.subVectors(i.position,N).normalize(),s.intersectBox(W.bounds,r)&&r.distanceTo(N)<P&&(!W.bounds.containsPoint(N)||W.kind==="tree")){ae=!0;break}let oe=W.bounds.distanceToPoint(i.position),Y=st(1-oe/(P*.53),0,1);oe<.35&&(ae=!0);let Q=b*(ae?10:-5);H.amount=st(H.amount+Q,0,1),K.set((1+o.x)*D/2,(1+o.y)*k/2,H.amount*(U+Y*Y*Z))}d.style.transform="rotate("+A+"rad)"}function y(b,_,T){let S=h.find(C=>C.target===b)?.hole,A=e.getPixelRatio();return S&&Math.hypot(_*A-S.x,e.domElement.height-T*A-S.y)<S.z*.89}return{update:u,hidden:y,get yaw(){return c.yaw+g},framePair(b,_){p=s_(l.yaw,b,_)},reset(){p=0,Object.assign(l,a)},zoomBy(b){l.zoom=st(l.zoom*b,.37,1.62)},drag(b,_){l.yaw+=g,c.yaw+=g,p=g=0,l.yaw-=b*.007,l.pitch=st(l.pitch+_*.005,.23,1.34)}}}var ps={skin:["#f2ba86","#d68a52","#b66a3e","#935138","#653a2a","#42291f"],hair:["#241d22","#4c2a20","#9e4c29","#da9b40","#c8b5a4","#f4e8ca"],scarf:["#ac2f20","#cf8020","#196d70","#304a83","#73335c","#282732","#698040","#f4e3ba"],cloth:["#f3d7a4","#d49956","#538493","#494767","#914636","#4e6047","#a97789","#403438"]},Ld=[{name:"Lean",height:1.117,shoulder:.17,waist:.119,depth:.115,hips:.137,arm:.637,leg:.716,head:.627,neck:.126},{name:"Classic",height:1,shoulder:.24,waist:.159,depth:.141,hips:.181,arm:1.02,leg:.974,head:.79,neck:.086},{name:"Broad",height:.872,shoulder:.382,waist:.243,depth:.185,hips:.245,arm:1.53,leg:1.277,head:1.036,neck:.058}],Dd=[{name:"Attic",jaw:1,nose:1,brow:1,smile:1},{name:"Island",jaw:.83,nose:.71,brow:.67,smile:.56},{name:"Highland",jaw:1.13,nose:.9,brow:1.2,smile:-.22},{name:"Coastal",jaw:.91,nose:1.18,brow:.86,smile:.1}],Ud=[{name:"Courier",top:"linen",neck:"shawl",bag:!0},{name:"Local",top:"linen"},{name:"Traveler",top:"linen",neck:"mantle"},{name:"Artisan",top:"apron"},{name:"Steward",top:"bordered",neck:"sash"}],Nd=[{name:"Sandals",part:"straps"},{name:"Buskins",part:"boots"},{name:"Low sandals",part:"low"}],Qn={form:["Masculine","Feminine"],build:Ld.map(i=>i.name),face:Dd.map(i=>i.name),style:["Curls","Crop","Knot","Waves","Shaved","Twists"],beard:["None","Goatee","Full","Stubble"],outfit:Ud.map(i=>i.name),shoes:Nd.map(i=>i.name)},jl={...Object.fromEntries(Object.keys({...Qn,...ps}).map(i=>[i,0])),build:1,skin:1};function Fd(i={}){let e={...jl};for(let[s,r]of Object.entries({...Qn,...ps}))Number.isInteger(i[s])&&r[i[s]]&&(e[s]=i[s]);let t=Object.fromEntries(Object.entries(ps).map(([s,r])=>[s,r[e[s]]])),n={...Ld[e.build]};return e.form&&(n.height*=.963,n.shoulder*=.855,n.waist*=.905,n.arm*=.872,n.hips*=1.072),{look:e,colors:t,fit:n,features:Dd[e.face],clothing:Ud[e.outfit],footwear:Nd[e.shoes].part}}var xt=(i,e=1)=>new qe(i).multiplyScalar(e),tr=(i,e,t)=>new qe(i).lerp(new qe(e),t),en="#773e20",ei="#472519",jt="#d69236",Ni="#ffd577";var Gh=new Map;function r_(i,e){if(!Gh.has(e)){let s=Kn(4831),r=new Uint8Array(16384*4);for(let l=0;l<16384;l++){let h=255-(e?14*((l+(l>>7))%2)+7*((l>>7)%3):0)-s()*(e?56:39);r.set([h,h,h,255],4*l)}let o=new Vs(r,128,128);o.wrapS=o.wrapT=ss,o.generateMipmaps=!0,o.minFilter=ai,o.magFilter=hn,o.needsUpdate=!0;let a=i.material.clone();a.map=o,a.color.multiplyScalar(1.025),Gh.set(e,a)}i.material=Gh.get(e);let t=i.geometry.attributes.position,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let r=e?2.77:4.53;n[2*s]=r*(t.getX(s)+t.getZ(s)*.74),n[2*s+1]=r*(t.getY(s)-t.getZ(s)*.33)}i.geometry.setAttribute("uv",new lt(n,2))}function Pn(i,e,t){let n=he(i);return n.name=e,t(n),Qe(n),r_(n.children[0],["linen","bordered","apron","Scarf ends","Tunic hem"].includes(e)),n}function nr(i,e,t,{closed:n=!0,cap:s=n}={}){let r=[],o=[],a=[],l=xt(e),c=t[0].length,h=(...x)=>{for(let m of x){r.push(m),o.push([m[0],m[1],m[2]]);let u=m[3]??1;a.push(l.r*u,l.g*u,l.b*u)}};for(let x=1;x<t.length;x++){let m=t[x-1],u=t[x];for(let y=0;y<(n?c:c-1);y++){let b=(y+1)%c;(x+y)%2?(h(m[y],m[b],u[y]),h(m[b],u[b],u[y])):(h(m[y],m[b],u[b]),h(m[y],u[b],u[y])),s&&y>0&&b&&(x===1&&h(m[0],m[b],m[y]),x===t.length-1&&h(u[0],u[y],u[b]))}}let f=Vt(i,e,o),d=f.geometry.attributes.normal,p=new Map,g=Ze();for(let x=0;x<r.length;x++){let m=r[x];p.has(m)||p.set(m,Ze()),p.get(m).add(g.fromBufferAttribute(d,x))}for(let x of p.values())x.normalize();for(let x=0;x<r.length;x++){let m=p.get(r[x]);g.fromBufferAttribute(d,x),g.dot(m)>.46&&g.lerp(m,n?.48:.19).normalize(),d.setXYZ(x,g.x,g.y,g.z)}return f.geometry.setAttribute("color",new lt(a,3)),f}function St(i,e,t,n=12,s=null,r=!0){return nr(i,e,t.map(([o,a,l=a,c=0,h=0,f=1],d)=>Array.from({length:n},(p,g)=>{let x=ut*g/n,m=[c+a*te(x),o,h+l*ye(x),f];return s?s(m,x,d,g):m})),{cap:r})}function Dt(i,e,t,n=7,s=[0,0,1]){let r=Ze(...s),o=t.map(l=>Ze(l[0],l[1],l[2])),a=t.map(([l,c,h,f,d=f,p=1],g)=>{let x=o[Math.min(g+1,o.length-1)].clone().sub(o[Math.max(g-1,0)]).normalize();Math.abs(x.dot(r))>.998&&(r=Math.abs(x.x)<.8?Ze(1,0,0):Ze(0,1,0));let m=x.clone().cross(r).normalize();return r=m.clone().cross(x).normalize(),Array.from({length:n},(u,y)=>{let b=ut*(y+.5)/n;return[...o[g].clone().addScaledVector(m,f*te(b)).addScaledVector(r,d*ye(b)).toArray(),p*(.94+.06*ye(b))]})});return nr(i,e,a)}function Ln(i,e,t){return nr(i,e,t,{closed:!1})}var Wh=i=>st(i,0,1);function kd(i,{look:e,colors:t,features:n,fit:s},r){let o=he(i),{form:a,build:l,beard:c}=e,{skin:h,hair:f}=t,d=s.head*.001;o.scale.set(d*[.934,1,1.098][l],d,d),r.scale.copy(o.scale);let p=n.jaw*(a?.814:1)*[.926,1,1.071][l],g=tr(h,"#a63122",a?.56:.225),x=tr(h,"#b13517",.19),m=(a?-155:-183)+(1-n.jaw)*24,u=n.smile,b=[[m,68*p,148,130,77,29,.66],[m+14,91*p,163,149,86,10,.82],[-119,109*p,154,141,98,-21,.94],[-99,113*p,155,139,96,-55,1],[-72,120*p**.5,151,134,111,-91,.94],[-35,141,146,132,115,-121,.91],[-12,145,136,119,105,-140,.82],[7,145,137,112,95,-147,.63],[33,147,151,136,117,-147,.95],[71,148,145,131,102,-137,.99],[115,130,121,102,78,-115,.87],[143,91,88,70,56,-90,.83],[166,38,34,27,17,-35,.9]].map(([v,P,I,B,G,q,D],k)=>{let U=k<3&&!a&&c===3?.62:1,N=[[0,k===4?v+3:v,I,1],[P*.287,v,I-3,.99],[P*.6,k===5?v+5:v,B,.965],[P*.845,k===5?v+8:v,G,.96],[P,k<5?v+9:v,G*.416,.9],[P*.994,v,q*.21,.81],[P*.8,v,q*.725,.84],[P*.473,v,q*.953,.9],[0,v,q,.87]];return[...N,...N.slice(1,-1).reverse().map(([H,W,K,ae])=>[-H,W,K,ae])].map(([H,W,K,ae])=>[H,W,K,D*ae*U])});nr(o,h,b);let _=tr(f,"#170f12",.68),T=xt(_,.47);for(let v of[-1,1]){let P=he(o,145*v,-21,0,.19*v);pe(P,x,v*6,0,0,32,47,24,!0),pe(P,xt(x,.51),v*13,3,19,14,28,6,!0),Dt(P,h,[[4*v,-10,24,5],[v*17,6,24,6],[v*6,15,22,4],[v,10,22,1]],5),a&&(pe(P,jt,11*v,-39,13,10),pe(P,Ni,11*v,-53,13,7,15,7));let I=he(r,v*64,0,128,v*.393),B=v===1?9*u:-1,G=a?1.105:1,q=(K,ae,oe)=>[K*v,ae*G,oe],D=q(39,6,1),k=q(-35,-4,1),U=[k,q(-14,8+B*.34,9),q(9,13+B*.43,10),q(26,12,6),D],Z=[k,q(-14,-12,9),q(10,-12,10),q(27,-5,6),D];Ln(I,"#ffebc9",[Z,U]);let N=he(I,4-3*v,1,11);pe(N,"#361c12",0,0,0,12,13,4,!0),pe(N,"#150f12",0,1,2,8.4,11,3,!0),pe(N,"#fff9df",-3,6,5.2,2.5,2.7,1.4),Dt(I,T,U.map(([K,ae,oe],Y)=>[K,ae,oe+3,[1,3,4,4,a?3:1][Y]]),5),Dt(I,xt(x,.581),Z.map(([K,ae,oe],Y)=>[K,ae-1,oe+1,Y&&Y<4?1.6:.3]),4),Ln(I,xt(h,.755),[U,U.map(([K,ae,oe],Y)=>[K,ae+[4,11,11,10,3][Y],oe+1])]);let H=(a?.74:1)*n.brow,W=[[-48,27,4,5],[-27,23,11,12],[7,39+B,13,15],[29,47+B,11,11],[58,34,-10,.85]];Dt(he(o,v*64,0,128,v*.393),_,W.map(([K,ae,oe,Y])=>[K*v,ae+(v===1?-4:0),oe+5,Y*H,Y*1.24]),6)}let S=155+(a?50:89)*n.nose;for(let v of[-1,1]){let P=[0,34,151],I=[0,-24,(S+157)*.5],B=[0,-67,S],G=[0,-74,166],q=[v*32,-56,155],D=[v*12,-63,S-15],k=[v*16,26,138],U=[v*21,-27,142];Vt(o,xt(tr(h,"#b53e25",.32),v>0?1.07:.86),[k,P,I,k,I,U,I,B,D,I,D,U,U,D,q]),Vt(o,xt(x,.79),[B,G,D,D,G,q,q,[v*28,-67,145],G]),Dt(o,xt(h,.35),[[v*10,-65,174,1],[v*17,-62,169,2.5],[v*23,-64,160,1.4]],5)}for(let v of[-1,1]){let P=he(o,v*64,0,128,v*.393);Dt(P,xt(h,.65),[[-21*v,-18,5,.7],[4*v,-23,10,1.8],[27*v,-18,7,1.3],[40*v,-11,3,.25]],5)}let A=-94+21*u,C=[[-65,-99,144],[-32,-101,155],[0,-99,158],[29,-96+u*4,156],[55,A,148],[74,A+5,140]],M=C.map(([v,P,I],B)=>[v,P-[0,5,8,6,2,0][B],I-[0,1,0,0,1,0][B]]);if(i.userData.lips=C.map(([v,P,I])=>[v*o.scale.x,P*d,I*d]),Ln(o,g,[M,C]),Dt(o,xt(g,.256),C.map(([v,P,I],B)=>[v,P,I+1,[1.5,3.45,3.6,3.5,3.15,.55][B]]),6),Dt(o,xt(h,.65),[[-21,-113,151,.2],[0,-115,153,2.1],[25,-111,151,.45]],5),Dt(o,xt(x,.64),[[49,A+8,149,.3],[63,A+7,144,2],[72,A,138,.3]],5),c===1||c===2){let v=c===2,P=he(o);P.scale.x=v?p:.46,P.position.z=v?0:4,St(P,f,[[-211,39,34,0,90,.65],[-176,v?98:79,65,0,94,.87],[-146,119,90,0,72],[-115,119,94,0,64,1.2]],13);for(let I of[-1,1])Dt(o,f,[[0,-82,159,6],[I*23,-81,158,10],[I*45,-87,149,9],[I*65,-104,134,3]]),v&&Dt(o,f,[[I*132,36,56,21],[I*136,-52,62,24],[I*109*p,-117,81,40],[I*74*p,-151,123,34],[I*31,-171,147,15]])}else if(!a||c===3){let v=Kn(371),P=[];for(let I=0;I<(c===3?765:510);I++){let B=Math.floor(v()*4),G=Math.floor(v()*4),q=v(),D=v(),k=v()<.5?-1:1,U=(K,ae)=>K[G][ae]*(1-q)+K[G+1][ae]*q,Z=K=>U(b[B],K)*(1-D)+U(b[B+1],K)*D,N=Z(0)*k,H=Z(1),W=Z(2)+1.16;H>-112+Math.max(0,Math.abs(N)-66)*.63||H<m+2||Math.abs(N)<31&&H>-119||P.push([N-1.57,H-1.6,W],[N+1.6,H-1.6,W],[N+v()*2-1,H+2.6,W])}Vt(o,xt(h,c===3?.22:.38),P)}}function Od(i,{look:e,colors:t,fit:n}){let{style:s,build:r}=e;if(s===4)return;let o=he(i),a=n.head*.001;o.scale.set(a*[.934,1,1.098][r],a,a);let l=t.hair,c=Kn(237),h=(u,y=l,b=[0,0,1])=>Dt(o,y,u,7,b),f=tr(l,"#d8aa87",.036);St(o,xt(l,.78),[[-94,74,39,0,-62],[-51,138,86,0,-65],[21,157,116,0,-45],[93,155,154,0,-9],[148,125,135],[175,65,66]],15);let d=s===1,p=s===2,g=s===3,x=s===5;for(let u of[-1,1])h([[u*115,123,87,29],[u*137,64,73,30],[u*131,20,59,21],[u*125,-17,64,5]],xt(l,.73));let m=x?25:16;for(let u=0;u<m;u++){let y=(u+.11)*ut/m,b=ye(y),_=te(y),T=b*78+34+13*te(u*3.3),S=(C,M,v,P,I=P)=>[te(y+v)*C,M,ye(y+v)*C-8,P,I],A=xt(u%4?l:f,.97+.46*c());if(p||x){let C=x&&b<.54,M=[S(84,159,.16,29),S(142,106,.04,30),S(146,T,0,20)];if(C){for(let v=1;v<6;v++)M.push(S(167+8*te(v*2),T-v*(39+u%3*5),-.05+.05*te(v*1.6),v===5?8:17));u%3===0&&pe(o,jt,...M[6].slice(0,3),18,10,17)}h(M,A,[_,0,b])}else if(d)h([S(16,156+te(5*y)*7,.18,31),S(111,132+ye(y*3)*11,.09,39),S(144,T+17,0,30),S(125,T-34,-.04,6)],A,[_,0,b]);else if(b<.65){let C=g?-169:-19,M=32+c()*19;h([S(99,138,-.14,45),S(142,119,.03,M),S(169,T+57,.095,M*.94),S(g?172:151,T+22,.01,M*.76),S(g?154:125,T+C,-.092,24),S(g?181:146,T+C-22,-.16,3)],A,[_,0,b])}}if(p){pe(o,l,0,165,-128,101,92,96,!0);for(let u=0;u<7;u++){let y=u*ut/7;h([[28*te(y),133,-96+35*ye(y),30],[74*te(y),157,-121+72*ye(y),37],[57*te(y+.5),224,-147+62*ye(y+.5),33],[0,237,-139,15]],xt(l,1+.28*(u%2)))}St(o,jt,[[118,91,79,0,-106],[135,87,77,0,-116]])}if(s===0||g){let u=[[[33,94,56,53],[-19,167,89,58],[-68,168,127,53],[-96,125,148,42],[-134,98,141,26],[-159,120,129,6]],[[-33,122,87,39],[26,160,128,49],[74,189,98,52],[127,166,72,43],[169,148,59,26],[181,165,53,4]],[[43,139,67,39],[81,132,120,32],[117,109,122,33],[135,64,92,21],[130,32,83,3]],[[9,128,13,45],[-9,195,21,47],[-44,207,-21,32],[-70,191,-60,6]],[[42,142,-4,37],[95,178,-19,46],[132,149,-63,40],[163,114,-61,8]],[[-35,149,-51,30],[-88,174,24,52],[-140,150,40,38],[-164,100,69,29],[-154,71,83,5]],[[-48,138,139,25],[-101,120,163,29],[-112,74,176,20],[-162,55,164,16],[-173,11,181,12],[-153,-9,173,8],[-137,5,171,2]],[[-132,93,73,15],[-214,88,120,26],[-232,40,133,16],[-207,18,148,11],[-191,42,135,3]]];for(let[y,b]of u.entries())h(b,xt(y===1||y===5?f:l,y===6?.78:1.26));if(g||(h([[112,103,15,35],[165,109,48,39],[195,146,36,29],[236,134,47,17],[231,103,55,5]],xt(l,1.12)),h([[112,30,-62,29],[182,20,-41,35],[206,57,-8,24],[191,81,7,4]],l),h([[-83,159,62,43],[-134,191,72,38],[-175,180,91,29],[-181,135,117,13],[-149,128,119,2]],xt(l,1.32))),g)for(let y of[-1,1])h([[y*148,57,47,26],[y*158,-12,91,31],[y*145,-95,109,23],[y*158,-152,73,14],[y*181,-164,67,3]],f)}}var Fi=.416,ms=.412,ki=.098;function o_(i,e,t){St(i,t,[[-.092,.042,.061,-.003*e,.006,.85],[-.071,.046,.064],[-.029,.046,.054],[.016,.038,.041]],9);for(let n=0;n<4;n++){let s=.047-.029*n,r=[.163,.177,.165,.143][n],o=n===3?.014:.016;Dt(i,t,[[.019*e,-.069,s,o*1.36,o,.89],[.021*e,-.11,s,o*1.12,o],[-.003*e,.024-r,s,o,o],[-.034*e,-r,s+.004,o*.88,o*.86,.82],[-.044*e,-r,s+.005,.008,.009,.61]],6)}Dt(i,t,[[-.015*e,-.032,.02,.025,.029],[-.029*e,-.057,.057,.028,.026],[-.061*e,-.093,.07,.022,.02],[-.076*e,-.112,.048,.016,.014]],7)}function a_(i,e,t,n,s){St(i,e,[[-.122,.121,.128,0,0,.69],[-.105,.121,.127],[-.035,.115,.13,0,0,1.06],[.052,.095,.102,-t*.038,.003,1],[.078,.062,.072,-t*.069,0,.82]],11,([r,o,a,l],c,h,f)=>[r,o+.029*te(c)*t+(f%3===1?.012:0),a,l*(f%4===1?.89:1)]),St(i,s?n:xt(e,.854),[[-.123,.133,.139,0,0,.71],[-.116,.126,.131],[-.106,.121,.127,0,0,1.17]],11,([r,o,a,l],c,h,f)=>[r,o+.029*te(c)*t+(f%3===1?.012:0),a,l])}function Bd(i,e,{fit:t,colors:n,clothing:s}){let{skin:r,cloth:o,scarf:a}=n,l=he(i,e*t.shoulder,.524,-.002);Pn(l,"Upper arm",g=>{St(g,r,[[-.354,.041,.04,0,-.003,.84],[-.325,.056,.064,.007*e,-.008],[-.279,.057,.062,-.002*e,.002],[-.198,.071,.08,.009*e,.011,1.07],[-.15,.083,.092,.016*e,.003,.78],[-.116,.084,.088,0,0,.39],[-.015,.094,.089]],11),a_(g,o,e,a,s.top==="bordered")}).scale.set(t.arm,1,t.arm);let h=he(l,0,-.318,0);Pn(h,"Forearm",g=>{if(pe(g,r,0,0,0,.058,.047,.058,!0),St(g,r,[[-.298,.039,.041],[-.263,.042,.042,.004*e,.002],[-.216,.046,.05,.012*e,.007],[-.119,.065,.074,.015*e,.006],[-.076,.072,.078,.014*e,.005,1.06],[-.041,.069,.071,.01*e,.004],[-.014,.061,.06,.005*e,-.005,.9],[.031,.05,.046,0,-.004,.86]],11),s.top==="apron"||s.neck==="mantle"){St(g,en,[[-.275,.05,.053],[-.162,.066,.07,.014*e,.008]],12);for(let x of[0,1,2])pe(g,jt,.071*e-x*.008*e,-.18-x*.038,.012,.008)}}).scale.set(t.arm,1,t.arm);let d=he(h,0,-.279,.002);return Pn(d,"Hand",g=>o_(g,e,r)).scale.set(t.arm*1.16,1.27*Math.pow(t.arm,.31),t.arm*1.15),{joint:l,fore:h,wrist:d,a:e}}function l_(i,e,t){let n=e?[[.057,-.394],[.089,-.19],[.095,-.159]]:[[.056,-.392],[.058,-.318],[.071,-.251],[.081,-.209]];for(let[s,r]of n){let o=e?0:Math.max(0,Math.min(1,(r+.312)/.106)),a=e?0:t*(.016*o-.005*(1-o)*Math.max(0,1-Math.abs(r+.312)*19)),l=e?(r+.39)*-.065:-.012*o;St(i,en,[[r-.012,s,s*1.06,a,l,.62],[r-.008,s+.002,s*1.07,a,l,.93],[r+.012,s+.003,s*1.09,a,l,1.06],[r+.015,s+.002,s*1.07,a,l,.71]],12)}if(!e){Dt(i,ei,[[0,-.416,.051,.011,.006],[0,-.321,.063,.012,.007],[t*.009,-.211,.078,.012,.006]],6,[1,0,0]);return}for(let s of[-1,1]){let r=[];for(let o=0;o<9;o++){let a=o/8,l=(a-.5)*2.7*s,c=.061+a*(e?.033:.03)+.003*s;r.push([te(l)*c,-.375+a*.161,ye(l)*c-.009*a,.012,.008])}Dt(i,e?ei:en,r,6)}}function c_(i,e,t,n){let s=he(i);if(St(s,ei,[[-.098,.085,.162,0,.072,.68],[-.09,.089,.165,0,.072],[-.073,.089,.165,0,.072,1.26],[-.067,.085,.163,0,.072]],14),St(s,n?en:e,[[-.07,.081,.151,0,.068,.74],[-.036,.08,.135,0,.055],[-.006,.067,.108,0,.018],[.031,.049,.056]],12),n)pe(s,en,0,-.044,.159,.084,.041,.074,!0);else for(let r=0;r<5;r++){let o=.02-r*.0016;pe(s,e,t*(-.055+r*.03),-.051,.192-.005*r,o,.02,.044-r*.003,!0)}for(let r of[.034,.135]){let o=r>.1?-.021:.018;Dt(s,n?ei:en,[[-.079,-.07,r,.022,.01],[-.077,o-.029,r,.022,.012],[-.046,o-.003,r,.022,.012],[0,o+.008,r,.022,.012],[.046,o-.003,r,.022,.012],[.077,o-.029,r,.022,.012],[.079,-.07,r,.022,.01]],6,[1,0,0])}Dt(s,en,[[0,.028,.044,.013,.006],[0,.009,.087,.012,.006],[0,-.008,.139,.013,.006]],6,[0,1,0]),pe(s,jt,0,.002,.113,.008,.008,.009)}function zd(i,e,{fit:t,colors:n,footwear:s}){let r=n.skin,o=s==="boots",a=he(i,e*t.hips*.53,0,0);Pn(a,"Thigh",p=>{St(p,r,[[-.467,.047,.052,0,.007,.9],[-.427,.065,.063,0,.015],[-.391,.066,.075,-e*.011,.012],[-.329,.071,.079,-e*.006,.008],[-.247,.099,.107,.014*e,.005,.73],[-.173,.098,.101,0,.006,.65],[-.095,.071,.074,0,0,.66]],11)}).scale.set(t.leg,1,t.leg);let c=he(a,0,-Fi,0);Pn(c,"Calf",p=>{St(p,r,[[-.433,.05,.049],[-.365,.046,.05],[-.312,.043,.054,-.005*e],[-.206,.068,.074,.016*e,-.012],[-.148,.079,.089,.017*e,-.021],[-.096,.072,.077,.008*e,-.014],[-.041,.06,.067,0,-.005],[.019,.059,.058,0,0,.82]],11),St(p,r,[[-.062,.026,.019,-e*.005,.049,.78],[-.026,.051,.033,0,.047],[.01,.057,.032,0,.052],[.058,.047,.022,0,.054]],7),o&&St(p,en,[[-.437,.063,.063],[-.321,.062,.064],[-.179,.097,.098,0,-.013],[-.129,.1,.103,0,-.018]],12),s!=="low"&&l_(p,o,e)}).scale.set(t.leg,1,t.leg);let f=he(c,0,-ms,0);return Pn(f,"Footwear",p=>c_(p,r,e,o)).scale.set(t.leg,1,Math.sqrt(t.leg)),{hip:a,knee:c,foot:f,a:e}}function h_(i,{fit:e}){let{waist:t,depth:n}=e;St(i,ei,[[.066,t*1.108,n*1.031,0,0,.7],[.078,t*1.124,n*1.05],[.125,t*1.114,n*1.041],[.134,t*1.095,n*1.041,0,0,1.3]],18);let s=he(i,-.022,.099,n*1.057,-.054);for(let r of[-1,1])Ee(s,jt,0,r*.029,0,.092,.011,.012),Ee(s,jt,r*.042,0,0,.012,.059,.012),Ee(s,r>0?Ni:en,r*.071,0,-.009,.01,.062,.019);Ee(s,Ni,.024,0,.009,.044,.007,.008);for(let r=0;r<3;r++){let o=.46+.122*r;pe(i,jt,te(o)*t*1.124,.106,ye(o)*n*1.055,.0058)}}function u_(i,{fit:e,look:t}){let{waist:n,shoulder:s,depth:r}=e;for(let a of[-1,1]){let l=t.form&&a>0?.035:0,c=[[-s*.679,.59,r*.756],[-s*.51,.452,r*.994+l],[-s*.21,.361,r*1.14+l],[-.003,.298,r*1.125+l*.48],[n*.41,.223,r*1.076],[n*.748,.163,r*.936],[n*1.086,.09,r*.588],[n*1.26,.052,r*.48]];Ln(i,en,c.map(([h,f,d],p)=>[-1,-.84,.84,1].map((g,x)=>[h+g*.024,f+g*.018,(d+(x===1||x===2?.02:.015))*a,[.41,.94,.76,.35][x]])))}let o=he(i,n*1.282,-.015,r*.63,1.07);o.rotation.z=.13,o.scale.set(.878,1.05,.92);for(let a=-4;a<=4;a++)Ee(o,xt(en,1.71),a*.021,.011,.077-.017*Math.abs(a/4)**1.7,.009,.003,.004);for(let a of[-.024,.024])Ee(o,jt,a,.123,.034,.005,.064,.008);for(let a of[.092,.154])Ee(o,Ni,0,a,.034,.051,.006,.008);Ee(o,en,0,.125,.027,.043,.074,.014),o.rotation.x=-.066,St(o,ei,[[-.104,.086,.038],[-.087,.121,.057],[.058,.117,.057],[.089,.105,.041]],10),St(o,en,[[-.013,.106,.048,0,.021,.7],[.012,.125,.057,0,.019],[.084,.121,.055,0,.016,1.12],[.101,.104,.044,0,.004]],10),Ee(o,ei,0,-.019,.076,.041,.11,.014),Ee(o,jt,0,-.026,.084,.038,.031,.009),Ee(o,Ni,0,-.023,.088,.025,.014,.006);for(let a of[-1,1])pe(o,jt,a*.089,.017,.058,.006)}function f_(i,{colors:e,fit:t,look:n,clothing:s}){let{cloth:r,skin:o,scarf:a}=e,{arm:l,waist:c,shoulder:h,depth:f,neck:d}=t;if(St(i,r,[[.081,c*.98,f*.964,0,0,.64],[.127,c*1.038,f*.99,0,0,.66],[.158,c*1.19,f*1.11,0,0,1.045],[.198,c*1.092,f*1.074],[.248,c*1.039,f*1.035],[.341,h*.918,f*1.099,0,.01],[.424,h,f*1.126,0,n.form?.028:.008],[.512,h*1.036,f],[.572,h*.886,f*.836,0,-.003,.9],[.612,.107,.101,0,-.002,.74]],22,([p,g,x,m],u,y,b)=>{let _=[0,0,1,.882,.81,.54,.36,.23,.3,0][y],T=te(7*u+y*1.12)*.084+te(5*u-y*.42)*.066;return[p*(1+_*T),g+_*(te(u*3+y)*.021+ye(u*5)*.013),x*(1+_*T),m*(1+_*T*2.82)*(y===7?.7:y===6?.86:1)]}),St(i,o,[[.537,.102,.098,0,0,.71],[.608,.093*t.head,.092*t.head,0,-.006,.86],[.65+d,.076*t.head,.076*t.head,-.014,.013,.56],[.705+d,.08*t.head,.085*t.head,-.014,.014,.51]],12,([p,g,x,m],u,y)=>[p,g,x,m*(.91+.14*ye(4*u+y*.65))]),s.neck||St(i,a,[[.58,.175,.143],[.6,.139,.122],[.614,.101,.099]],14),s.top==="apron"){let p=[[.086,c*.854,f*1.047],[.154,c*.921,f*1.117],[.251,c*.866,f*1.183],[.435,h*.55,f*1.157],[.473,h*.49,f*1.136]];Ln(i,en,p.map(([g,x,m])=>[-1,-.54,0,.54,1].map(u=>[u*x,g,m*(1-.285*u*u)+(g<.2?.006:n.form?.042:.014)])));for(let g of[-1,1])Dt(i,ei,[[g*h*.475,.426,f*1.022+(n.form?.044:.018),.021,.009],[g*.126,.577,f*.866,.021,.008],[g*.114,.61,-.072,.021,.009],[g*h*.503,.404,-f*1.026,.021,.009],[g*c*.651,.251,-f*.91,.021,.009],[g*c*.722,.108,-f*.847,.021,.009]]),pe(i,jt,g*h*.375,.447,f*.977+(n.form?.048:.029),.009)}}function d_(i,{fit:e,colors:t,clothing:n}){let{shoulder:s,depth:r}=e,{scarf:o}=t;St(i,xt(o,.93),[[.467,s*.28,r*1.26,0,0,.66],[.52,s*.854,r*1.29],[.589,s*.943,r*1.154],[.621,s*.67,r*.98],[.63,.097,.097]],16,([c,h,f,d],p,g)=>[c,h+(1-g/5)*(.035*(1-ye(p))-.025*te(p)+.013*te(3*p+g)),f*(1+.064*te(5*p+g)),d*(.83+.19*te(5*p-g))]);for(let c of[-1,1]){let h=he(i),d=[[-.91,.568,.638],[-.64,.526,1.095],[-.297,.482,1.324],[.045,.456,1.403],[.406,.485,1.301],[.788,.548,.941],[.978,.597,.49],[.852,.621,-.134],[.578,.616,-.988],[.07,.606,-1.151],[-.562,.609,-1.038],[-.858,.604,-.63],[-.91,.568,.638]].map(([p,g,x],m)=>{let u=x<0,y=c===1?-.024*p+.003:.021*p+.046,b=c===1?1:.873,_=.055*(u?.52:1)*(n.neck==="sash"?.56:1);return[[-.71,1,.61],[-.36,1.032,.83],[.08,1.065,1.14],[.64,.979,1],[.91,.92,.786]].map(([T,S,A])=>[p*s*b*S,g+y+T*_,x*r*S*(c===1?.984:.953),A])});Ln(h,o,d)}if(n.neck==="shawl")for(let c of[-1,1])Ln(i,xt(o,c===1?.96:.68),[0,.17,.45,.78,1].map(h=>[-1,-.64,-.21,.25,.74,1].map((f,d)=>[s*(.72+h*.29)+(.035+.021*h)*f+c*.022*h,.57-h*(c===1?.214:.257)+.008*f,r*(.98-.19*h)+.024+c*.019+.012*ye(6*f+.91*h),[.73,1.09,.9,.64,.96,.77][d]])));let a=he(i,s*.732,.574,r*1.12+.012,.516),l=st(s/.29,.78,1.17);a.scale.setScalar(l),pe(a,ei,0,0,0,.054,.057,.024,!0),pe(a,jt,0,0,.008,.049,.052,.025,!0),pe(a,Ni,-.004,.004,.018,.039,.041,.022,!0),pe(a,jt,-.004,.002,.021,.033,.035,.022,!0);for(let c=0;c<10;c++)pe(a,Ni,.024*te(c*ut/10),.024*ye(c*ut/10),.037,.003)}function Vd(i,e){let{clothing:t,colors:n,fit:s}=e;Pn(i,t.top,o=>{f_(o,e),h_(o,e),t.bag&&u_(o,e),t.neck&&d_(o,e)});let r=he(i,s.shoulder*.59,.611,-s.depth*.819);if(t.neck){let o=t.neck==="mantle",a=o?.769:.224;Pn(r,"Scarf ends",l=>{for(let c of[1,-1]){let h=[0,.22,.63,.87,1].map(f=>{let d=o?.111+.185*f:.055+.017*f;return[-1,-.64,-.18,.27,.74,1].map((p,g)=>[d*p+(o?-.171:-.034)*f+c*.031*f,-f*a*(c===1?1:.827)-.022*p*f,-.008-.082*f+.024*ye(p*6+f)+c*.012,g%2?.81:1])});Ln(l,xt(n.scarf,c>0?.71:1.04),h)}})}return r}function Hd(i,{fit:e,colors:t,clothing:n}){let{hips:s,depth:r,waist:o}=e,a=n.top==="bordered"?.267:.206,l=t.scarf,h=Pn(i,"Tunic hem",g=>{let x=(_,T)=>.072*te(9*_+T*2.48)+.041*ye(_*6-T*1.018);function m(_,T,S=0){let A=x(_,T),C=1+A*(.19+T)+S;return[(o*1.044*(1-T)+s*1.306*T)*te(_)*C,.106-(.106+a)*T+.012*te(_*3+1)*T,r*(.99+.26*T)*ye(_)*C,.72+.27*T+A*(2.1+T*.44)]}let u=Array.from({length:41},(_,T)=>ut*T/40);Ln(g,t.cloth,[0,.271,.562,.765,1].map(_=>u.map(T=>m(T,_))));let y=24,b=.044/(a+.106);for(let _=0;_<y;_++){let T=(S,A)=>m(ut*(_+S)/y,.931-b*A,.033);for(let[S,A,C,M]of[[0,0,1,.17],[0,0,.117,.981],[0,.83,.741,1],[.64,.356,.766,1],[.276,.351,.766,.531],[.276,.35,.39,.71]]){let v=[T(S,A),T(C,A),T(C,M),T(S,M)];nr(g,l,[[v[0],v[1]],[v[3],v[2]]],{closed:!1})}}n.top==="apron"&&Ln(g,en,[0,.372,.78,1].map(_=>Array.from({length:14},(T,S)=>m((S/13-.5)*1.89,_,.064)))),n.top==="bordered"&&Ln(g,l,[.706,.756].map(_=>u.map(T=>m(T,_,.03))))}).children[0].geometry.attributes.position,f=h.array.slice(),d=NaN,p=NaN;return function(x,m){if(Math.abs(d-x)+Math.abs(p-m)<5e-4)return;d=x,p=m;let u=Math.abs(x-m);for(let y=0;y<f.length;y+=3){let b=f[y],_=f[y+1],T=f[y+2],S=Wh(.5+b/(s*1.47)),A=Wh((.098-_)/.34),C=(x*(1-S)+m*S)*A*.96,M=T*(1+A*(.092+u*.129));h.array[y]=b*(1+A*(.024+.062*u)),h.array[y+1]=_*ye(C)+M*te(C)*.37,h.array[y+2]=M*ye(C)-_*te(C)}h.needsUpdate=!0}}var Ql=1.483,ec=2.686,Gd=10,Ht=(i,e,t)=>i+(e-i)*t,tc=i=>i*i*(3-2*i),$o=i=>st(i,0,1),nc=(i,e,t)=>tc($o((i-e)/(t-e)));function p_(i,e,t){let n=Ht(.586*Ql,.305*ec,e),s=n/t,r=Ht(.341,.309,e),o=Ht(.75,.637,e),a=Ht(-.199,-.079,e),l=.551/t-.096*e*(1-e),c=8*e,h,f,d;if(i<s){let p=i/s,g=$o((i-l)/(s-l));h=a*(1-nc(p,0,.182))+o*tc(g)-c*(s-l)*g*g*(1-g);let x=h>0?.218:-.084;d=ki*ye(h)+x*te(h),f=r-i*t+x*(1-ye(h))+ki*te(h)}else{let p=(i-s)/(1-s),g=r-n+.218*(1-ye(o))+ki*te(o),x=r-.084*(1-ye(a))+ki*te(a),m=t*(1-s);f=Ht(g,x,tc(p))-m*p*(p-1)*(2*p-1);let u=(p*(1-p))**2,y=4.15*(2*p-1)+.38,b=23*p**14;f-=e*u*(y+b);let _=ki*ye(o)+.218*te(o),T=ki*ye(a)-.084*te(a);d=Ht(_,T,tc(p))+Ht(.041,.237,e)*te(Oe*p)**2*(1.33-.97*p)+e*.078*te(Oe*$o((p-.625)/.375))**2,h=o+Ht(.044,.59,e)*te(Oe*$o(p*1.81))**2,h=Ht(h,a,nc(p,.21,.884));let S=c*(1-s)*p*(1-p)**8;h+=S,d+=S*(.218*ye(o)-ki*te(o)),f+=S*_}return{z:f,y:d,roll:h}}function m_(i,e){let t=st(Math.hypot(i,e),.08,Fi+ms-1e-5),n=Math.acos(st((t*t+Fi*Fi-ms*ms)/(2*t*Fi),-1,1)),s=Math.acos(st((t*t-Fi*Fi-ms*ms)/(2*Fi*ms),-1,1)),r=-Math.atan2(e,i)-n;return{hip:r,knee:s,ankle:-r-s}}function Wd({pelvis:i,torso:e,head:t,eyes:n,tail:s,arms:r,legs:o,drape:a,fit:l},c){let h=n.scale.y,{phase:f=.18,blend:d=0,run:p=0,raise:g=0}=c;return function(m,u,y=0,b=!1,_=!1){let T=(m+.28*te(m*1.47)+15.6)%3.9;n.scale.y=h*(1-.97*nc(T,1.72,1.8)*(1-nc(T,1.81,1.939)));let S=u>0?y/u:0,A=1-Math.exp(-u*(S>.01?14:11));d+=($o(S/.84)-d)*A;let C=Ht(Ql,ec,p);p+=(Number(b)-p)*(1-Math.exp(-Gd*u)),g+=(Number(_)-g)*(1-Math.exp(-u*8));let M=Ht(Ql,ec,p),v=b?ec:Ql,P=(y+S*Math.log(M/C)/Gd)/v;f=(f+P/l.height)%1;let I=d,B=p*I,G=1-I,q=f*ut,D=te(m*2.2),k=te(q-.162),U=ye(q-.21),Z=Ht(.078,.113,p)*U*I,N=Ht(.029,.014,p)*k*I+G*(.011+.004*te(m*1.17)),H=Ht(.918+.0028*D,Ht(.875-.025*ye(2*q-.37),.855-.027*ye(2*q-1.41),p),I);for(let W of o){let{a:K}=W,ae=(f+(K===1?.5:0))%1,oe=p_(ae,p,M),Y=Ht(.052*K,oe.z,I)+te(Z)*W.hip.position.x,Q=Ht(ki,oe.y,I),ve=-N+K*(G*.12-I*.014),Le=H-Q,Ce=m_(Math.hypot(Le,ve),Y),{hip:je,knee:ie,foot:R}=W;je.rotation.order="ZXY",je.rotation.set(Ce.hip,0,Math.atan2(ve,Le)),ie.rotation.x=Ce.knee,R.rotation.set(Ce.ankle+oe.roll*I,K*(.069+.295*G)-Z,-je.rotation.z)}i.position.set(N,H,0),i.rotation.y=Z,e.rotation.set(.015+.061*I+.146*B+.008*D*G,-Z*2.06-.041*G+.017*te(m*1.04),-.022*k*I-.012*G),t.rotation.set(-.036-.061*I-.109*B+.016*ye(m*1.94)*G,Z*.945+.076*G*te(m*.8)-.072*G,.158*G+.017*k*I),s.rotation.x=.068+.159*I+.241*B+.044*te(m*3.2+q)*(.45+.55*I),s.rotation.z=.044*k*I;for(let{a:W,joint:K,fore:ae,wrist:oe}of r){let Y=W*ye(q-.3),Q=.38*I+.264*B,ve=l.arm>1.3?.407:l.arm<.75?.248:.298;K.rotation.set(.162+.023*I+.316*B-Y*Q,W*(-.092-.13*B),W*(ve+.02*G*D-.026*Y*I)),ae.rotation.set(-.324-.206*I-.801*B-.149*Y*I+.026*D*G,0,-W*(.04+.177*G)),oe.rotation.set(.037+.055*I*Y,W*.13,-W*(.057+.018*D)),W===-1&&g>.001&&(K.rotation.z=Ht(K.rotation.z,-1.1,g),K.rotation.x=Ht(K.rotation.x,-.42,g),ae.rotation.z=Ht(ae.rotation.z,-1.42+.21*te(m*9),g))}Object.assign(c,{phase:f,blend:d,run:p,raise:g}),a(-o[0].hip.rotation.x,-o[1].hip.rotation.x)}}function Oi(i,e={},{ground:t=!0,motion:n={}}={}){let s=Fd(e),{fit:r}=s,o=he(i),a=he(o),l=he(a),c=he(l);a.scale.setScalar(r.height),c.scale.y=.921;let h=he(c,-.014,.626+r.neck+.148*r.head,.031);h.scale.y=1.106;let f=he(h);f.name="Lids",h.name="Head",h.userData.unit=r.head*.001,Pn(h,"Portrait",u=>{kd(u,s,f),Od(u,s)}),Qe(f);let d=Vd(c,s),p=Hd(l,s),g=[-1,1].map(u=>Bd(c,u,s)),x=[-1,1].map(u=>zd(l,u,s));t&&Jr(o,0,.018,0,1.032,.559);let m=Wd({pelvis:l,torso:c,head:h,eyes:f,arms:g,legs:x,drape:p,tail:d,fit:r},n);return m(0,0),{root:o,animate:m,reachForward(u){for(let{a:y,joint:b,fore:_,wrist:T}of g)b.rotation.x=-.5*u,b.rotation.z=y*(.12-.36*u),_.rotation.x=-.32-.87*u,T.rotation.z=y*1.3*u},coverEars(u){for(let{a:y,joint:b,fore:_,wrist:T}of g){let S=Ze(0,-1,0),A=b.quaternion.clone(),C=A.clone().setFromUnitVectors(S,Ze(.165*y,-.022,.27).normalize()),M=A.clone().setFromUnitVectors(S,Ze(-.174*y,.174,-.173).normalize()),v=A.clone().setFromUnitVectors(S,Ze(-.29*y,.87,-.36).normalize());b.quaternion.slerp(C,u),_.quaternion.slerp(C.invert().multiply(M),u),T.quaternion.slerp(M.invert().multiply(v),u)}},height:r.height*(.92+c.scale.y*(h.position.y+r.head*.239)),sockets:{head:h,torso:c,pelvis:l,rightHand:g[0].wrist,leftHand:g[1].wrist,rightFoot:x[0].foot,leftFoot:x[1].foot}}}function Xd(){let i=new Ci,e=new Pi(-1,1,1,-1,.1,25),t=document.createElement("canvas");t.width=t.height=768;let n=t.getContext("2d"),s=n.createRadialGradient(301,270,19,330,328,612);s.addColorStop(0,"#fff1d9"),s.addColorStop(.67,"#e6c7ac"),s.addColorStop(1,"#be9377"),n.fillStyle=s,n.fillRect(0,0,768,768),i.background=new Ri(t),i.background.colorSpace=Qt;let r=new Zn("#fff0da",2.95);r.position.set(-3.8,4.9,5.6),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-2,right:2,top:2.6,bottom:-2,near:1,far:15}),r.shadow.mapSize.set(1536,1536),r.shadow.bias=-26e-5,r.shadow.normalBias=.0045;let o=new Zn("#ffd39e",3.15);o.position.set(3,3,-4),i.add(r,o,new Ii("#f8f5ff","#f1b891",1.69));let a=new Mt(new Rn(16,16),new Lo({opacity:.222,color:"#744b32",depthWrite:!1}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a);let l=1,c=new Mt(new Gs(.439,.467,64),new kt({color:11032366,side:Wt}));c.rotation.x=-Math.PI/2,c.scale.y=1.36,i.add(c);let h=1.42;function f(p){let g=e.left+p/innerWidth*(e.right-e.left),x=1+Math.round(g/h);if(x>=0&&x<=2)return x}function d(p,g,x,m,u){c.visible=u!==void 0,c.visible&&c.position.set((u-1)*h,.009,0);let y=innerWidth,b=innerHeight,_=document.getElementById("editor").getBoundingClientRect(),T=_.width>y*.74?y:_.left,S=document.getElementById("preview").getBoundingClientRect().top;l+=(1-Math.exp(-18*m))*(x-l);let A=Math.min(S/(g+.263),T/(c.visible?4.46:1.84))/l,C=st(1-l,0,.74)*g*.522,M=g*.5+C;e.left=-.5*T/A,e.right=e.left+y/A,e.top=S*.5/A,e.bottom=e.top-b/A,e.position.set(0,M+.568,6),e.lookAt(Ze(0,M,0)),e.updateProjectionMatrix(),p.render(i,e)}return{scene:i,render:d,spacing:h,pickBuild:f}}function Xh(i,e){let t=he(i);pe(t,e,0,0,0,.061,.086,.183,!0),pe(t,"#ffe8ad",0,-.028,.024,.058,.066,.146);for(let n of[-1,1])pe(t,"#253541",n*.048,.02,.09,.012),pe(t,e,0,.037*n,-.184,.029,.04,.074).rotation.x=.68*n;return Qe(t)}function g_(i,e){let t=[];for(let[r,o]of Object.entries(Ot)){let[a,l]=o.point,c=he(i,a,0,l);e(r,c,{name:o.name,verb:"Fish",landing:o.landing,examine:pt[o.catch].name+" water. Watch for the gull."},["fish"]);let h=new kt({color:12515565}),f=[0,1].map(()=>{let g=new Mt(new Po(.68,.016,5,48),h);return g.rotation.x=-Oe/2,c.add(g),g}),d=new Mt(new Hs(.72,26),new kt({visible:!1}));d.rotation.x=-Oe/2,c.add(d);let p=["#3a90a8","#ec9357","#84c7be"].map(g=>Xh(c,g));t.push((g,x)=>{c.position.y=Kl(a,l,g)+.055,h.color.set(x===r?16771236:11725795),f.forEach((m,u)=>{let y=(.46*g+.5*u)%1;m.scale.setScalar(.42+y*.78),m.position.y=.046*(1-y)}),p.forEach((m,u)=>{let y=g*1.9+u*2.08;m.position.set(.42*te(y),.26*Math.max(0,te(y*1.5))-.059,-.39*ye(y)),m.rotation.set(-.65*ye(y*1.5),Oe/2-y,0,"YXZ")})})}let n=he(i);pe(n,"#fff4d8",0,0,0,.084,.089,.21,!0),pe(n,"#fffeef",0,.067,.154,.073,.071,.088,!0),ft(n,"#e5952f",[0,.064,.228],[0,.05,.299],.03,.004),Qe(n);let s=[-1,1].map(r=>{let o=he(n);return ft(o,"#efe9d5",[0,0,0],[r*.22,.08,0],.076,.045),ft(o,"#45424a",[r*.22,.08,0],[r*.46,.02,-.108],.05,.001),Qe(o)});return(r,o)=>{let a=Zi(o),[l,c]=Ot[a].point;t.forEach(h=>h(r,a)),n.position.set(l+.59*te(r*1.7),.65+.16*te(r*2.5),c+.59*ye(r*1.7)),n.rotation.y=Oe/2+r*1.7,s.forEach((h,f)=>h.rotation.z=(f?1:-1)*(.3+.56*te(8*r)))}}function x_(i,e,t){let r=he(i,-2.94,0,-1.07);Ve(r,"#87634f",0,.19,0,.395,.38,.47,14),Ve(r,"#502e21",0,.383,0,.415,.035);for(let a=0;a<16;a++){let l=ut*a/16;Ee(r,["#c87e54","#aa5534","#dc9263"][a%3],te(l)*.443,.409,ye(l)*.443,.167,.125,.109).rotation.y=l,pe(r,a%2?"#b44220":"#f18d22",te(l)*.246,.411,ye(l)*.246,.1,.073,.1)}for(let a=-3;a<=3;a++)Ee(r,"#3e3030",a*.101,.52,0,.022,.024,.99-Math.abs(a)*.067);for(let a of[-1,1])Ee(r,"#58433b",0,.506,a*.307,.786,.035,.031);Qe(r),Jr(r,0,.017,0,1.7);let o=Array.from({length:7},(a,l)=>{let c=new Mt(new Io(.077,.32,5),new kt({color:l%2?16764488:16742179}));return c.position.set(.234*te(4*l),.546,.194*ye(4*l)),r.add(c),c});return e("hearth",r,{name:"Quayside grill",verb:"Cook at",landing:[-2.04,-.94],examine:"Still hot. By long custom, the last cook cleans it."},["cook"]),t.push([-2.94,-1.07,.53]),a=>o.forEach((l,c)=>{l.scale.y=.73+.34*te(a*7+c*12)+.22*ye(a*13+c),l.position.y=.39+.152*l.scale.y,l.rotation.z=.19*ye(a*7+c)})}function __(i,e){let t=he(i,-1.83,0,3.44);Ve(t,"#b84f31",0,.081,0,.128,.142,.23),Ve(t,"#ffd487",0,.16,0,.235,.033),Ve(t,"#77351d",0,.18,0,.198,.01),Qe(t);let n=Xh(t,"#70a7b2");n.position.y=.218,n.rotation.y=.88,e("bowl",t,{name:"The cat\u2019s bowl",verb:"Feed at",landing:[-1.25,3.33],examine:"An old soup bowl. Someone\u2019s scratched a fish into the bottom."},["feed"]);let s=he(i,-3.21,0,3.97);for(let o=0;o<3;o++)ft(s,"#7d4a2c",[te(o*2.1)*.213,0,ye(o*2.1)*.213],[te(o*2.1)*.149,.427,ye(o*2.1)*.149],.037);Ve(s,"#b7773d",0,.441,0,.274,.074),Qe(s);let r=he(i,-2.62,0,2.917);pe(r,"#b76132",0,.17,0,.187,.199,.187,!0),Ve(r,"#f4bb76",0,.337,0,.111,.049,.136),Ve(r,"#986034",0,.365,0,.121,.01);for(let o=0;o<6;o++)Ve(r,"#ffce54",te(4*o)*.053,.381+o*.004,ye(4*o)*.071,.033,.011);return Qe(r),o=>{n.visible=["jar","hired"].includes(o.breakfast),s.visible=o.breakfast==="hired",r.visible=o.breakfast==="jar"}}function y_(i,e){let t=he();pe(t,"#ae6330",0,.131,0,.173,.152,.173,!0),Ve(t,"#e9b15e",0,.28,0,.057,.082,.12),Ve(t,"#664129",0,.244,0,.081,.031),Ve(t,"#f4c25f",0,.326,0,.096,.016),Qe(t);let n=Array.from({length:28},(s,r)=>{let o=t.clone();return i.add(o),o.visible=!1,e("drop"+r,o,{verb:"Take",index:r,reach:.64},["pickup"])});return s=>n.forEach((r,o)=>{let a=s.ground[o];if(r.root.visible=!!a,!a)return;let l=pt[a.id];r.name=l.name+(a.qty>1?" \xD7 "+a.qty:""),r.examine=l.about,r.point=a.point.slice(),r.root.position.set(r.point[0],.05*(o%4),r.point[1])})}function v_(i){let e=Ze(0,1,0);function t(h,f,d){let p=d.clone().sub(f);h.position.copy(f),h.scale.y=p.length(),h.quaternion.setFromUnitVectors(e,p.normalize())}let n=he(i),s=he(i),r=he(i);Ve(n,"#bc823d",0,.47,0,.021,1.16,.008);for(let h=0;h<4;h++)Ve(n,"#483429",0,.23*h,0,.023-h*.003,.026);Ve(s,"#ffedb8",0,.5,0,.005,1),Ve(r,"#794122",0,.5,0,.014,1),Qe(n),Qe(s),Qe(r);let o=he(i);pe(o,"#be3e29",0,.02,0,.057,.098,.057),Ve(o,"#fff2c2",0,.04,0,.059,.04),Qe(o);let a=Xh(i,"#ee9859"),l=he(i);ft(l,"#93562c",[0,0,-.225],[0,0,.225],.01);for(let h=-1;h<=1;h++)pe(l,"#d45c3d",0,0,.114*h,.073,.059,.054,!0),Ve(l,"#f7a163",0,.036,.114*h,.054,.027,.061,9);Qe(l);let c=he(i);for(let h=0;h<12;h++){let f=ut*h/12,d=p=>[.43*te(p),0,.43*ye(p)];ft(c,"#e9c185",d(f),d(f+ut/12),.013),ft(c,"#e1d0a7",[0,.24,0],d(f),.006),ft(c,"#e1d0a7",d(f),d(f+ut/3),.005),pe(c,"#754d34",...d(f),.026)}return Qe(c),(h,f,d,p)=>{let g=!!f?.spot;if(n.visible=g&&f.tool==="rod",c.visible=g&&f.tool==="net",s.visible=g,o.visible=g&&!c.visible,r.visible=!!f&&!g,l.visible=f?.dish==="skewer",a.visible=r.visible&&!l.visible,!f)return;let x=Math.max(0,1-6*Math.min(1-p,p))**2;h.reachForward(.66+.24*x+.032*te(d*4));let m=h.sockets.rightHand.getWorldPosition(Ze());if(g){let[u,y]=Ot[f.spot].point,b=Ze(u+.12*te(d),Kl(u,y,d)+.041,y+.109*ye(d)),_=m;if(n.visible&&(_=m.clone().lerp(b,.68),_.y=m.y+.34+x*.49,t(n,m,_)),b.lerp(_,x*.84),c.visible){let T=1-.74*x;c.scale.set(T,1,T),c.position.copy(b),c.position.y-=.02+.17*x,b.y=c.position.y+.24}o.position.copy(b),t(s,_,b)}else{let u=Ze(-2.94,.667+x*.164,-1.07);t(r,m,u);let y=l.visible?l:a;y.position.copy(u),y.rotation.set(d*2,Oe/2,.14)}}}function qd(i,e,t,n){let s=g_(i,e),r=x_(i,e,n),o=v_(i),a=__(i,e),l=y_(i,e);for(let f of["fruit","fish"])t.get(f).verbs.unshift("trade");t.get("counter").verbs.push("trade");let c=t.get("cat"),h=c.examine;return{fed:!1,sync(f){a(f),l(f),this.fed=["jar","hired"].includes(f.breakfast),c.examine=this.fed?"He checks the bowl for a second sardine. Then he checks again.":h},update(f,d,p,g,x){s(f,d.tick),r(f),o(p,g,f,x)}}}var Bi="#efd6ad",ni="#cf9852",ic="#b33421",ti="#ffd071",xs="#713e2c",gs="#256461",Yd=-1.12,Zd=-2.52,ir=i=>i*i*(3-2*i);function b_(i,e,t,n){let s=he(i,Yd,0,Zd);for(let a of[-1.8,1.8]){e.push([a+Yd,Zd,.59]);for(let[l,c,h,f]of[[.12,.82,.24,ni],[.31,.69,.15,Bi],[.48,.56,.2,gs],[2.72,.55,.13,gs],[2.84,.68,.13,Bi],[2.94,.79,.09,ni]])Ee(s,f,a,l,0,c,h,c);Ve(s,Bi,a,1.6,0,.286,2.17,.238,12);for(let l=0;l<12;l++){let c=l*Oe/6;ft(s,"#ffeac6",[a+.267*ye(c),.57,.267*te(c)],[a+.226*ye(c),2.66,.226*te(c)],.03,.024)}for(let l of[.59,.66,2.56,2.65])Ve(s,ni,a,l,0,l<1?.3:.265,.055)}for(let a=-6;a<=6;a++){let l=a*.156,c=a===0;Ee(s,c?ni:a%2?"#e5be91":Bi,1.99*te(l),1.78+1.99*ye(l),0,.324,c?.63:.421,c?.68:.54).rotation.z=-l}Ee(s,xs,0,3.04,0,4,.116,.27),Ee(s,gs,0,3.14,0,4.12,.098,.33),Ee(s,ti,0,3.16,.17,4.1,.025,.022),pe(s,gs,0,3.78,.36,.226,.226,.047,!0);for(let a of[-1,1])for(let l=0;l<3;l++)pe(s,ti,a*(.19+l*.069),3.77+l*.063,.39,.129,.037,.026).rotation.z=a*.38;Ee(s,ti,0,3.78,.417,.145,.145,.026).rotation.z=Oe/4,Qe(s);let r=[];for(let a=0;a<4;a++){let l=(a-1.5)*.685,c=he(s,l,3.04,.09);Ve(c,xs,0,-.163,0,.019,.33),pe(c,ti,0,-.28,0,.066),Zr(c,"#c77626",[[-.66,.207],[-.595,.174],[-.56,.145],[-.37,.114],[-.326,.064]],16);for(let d of[-.64,-.6,-.389])Ve(c,ti,0,d,0,d<-.62?.22:d<-.5?.185:.126,.027);Ve(c,xs,0,-.665,0,.182,.02),pe(c,ni,0,-.703,0,.056),Qe(c);let h=he(c);Ve(h,ic,0,-.871,0,.018,.335),Ve(h,ic,0,-1.05,0,.057,.142,.028),pe(h,ti,0,-.97,0,.049),Qe(h);let f=he(s,l,2.52,.09);for(let d of[-.03,.033])Ve(f,gs,0,d,0,.17,.066);Ee(f,ti,0,0,.175,.076,.076,.02).rotation.z=Oe/4,Qe(f),r.push({pendulum:c,wrap:f,cord:h})}let o=n("arch",s,{name:"West arch",examine:"Four bronze bells. Each cord runs through the eyes of the bells beside it.",verb:"Check",landing:[-.24,-1.13],lines:["A salt-stiff cord hangs from each bell. Someone has tied a red tassel to the end."]},["inspect"],{bounds:new An().setFromObject(s)});return t.push(o),r}function M_(i,e,t){let n=he(i,-1.44,0,-4.94);e.push([-1.44,-4.94,.83,.47]);for(let[r,o,a,l]of[[.1,1.5,.2,ni],[.58,1.19,.78,gs],[1,1.38,.11,ni],[1.1,1.48,.12,Bi]])Ee(n,l,0,r,0,o,a,.61);Ee(n,ti,0,.58,.32,.26,.26,.02).rotation.z=Oe/4,Ve(n,Bi,0,1.35,0,.21,.375,.26),pe(n,Bi,0,1.64,0,.221,.261,.209,!0),pe(n,ni,0,1.815,0,.36,.095,.28,!0),pe(n,ti,0,1.91,0,.19,.12,.18);let s=[];for(let r of[-1,1])pe(n,Bi,r*.247,1.94,0,.055,.18,.064).rotation.z=-r*.62,pe(n,xs,r*.077,1.65,.19,.024,.018,.016),pe(n,ic,r*.52,1.22,.09,.163,.086,.147);Qe(n);for(let r of[-1,1]){let o=he(n,r*.52,1.31,.09);pe(o,"#ff9d25",0,.081,0,.066,.168,.065),pe(o,"#fff39b",0,.047,.043,.047,.11,.046),Qe(o),o.children[0].material=new kt({vertexColors:!0}),s.push(o)}return t("hermes",n,{name:"Hermes of the market",examine:"Two oil lamps burn at the feet of a small, winged god.",verb:"Read",lines:["Ask in a whisper. Cover your ears. Beyond the arch the first voice you hear is mine."]},["inspect"],{landing:[-2.43,-4.57]}),s}function S_(i,e,t){let n=he(i,1.08,0,7.27,Oe);e.push([1.08,7.27,1.63,.54]),Ee(n,xs,0,.51,0,2.62,1,.52);for(let s=-6;s<=6;s++)Ee(n,s%2?"#9f5935":"#b16a37",s*.2,.51,.26,.185,.97,.046);Ee(n,ni,0,1.04,0,2.82,.099,.644);for(let s of[-1.24,1.24]){Ve(n,xs,s,1.46,0,.061,2.92),pe(n,ti,s,2.94,0,.1);for(let r of[.16,.84,2.48])Ve(n,ni,s,r,0,.081,.08)}for(let s=-6;s<=6;s++){let r=s%2?gs:Bi;Ee(n,r,s*.234,2.68,-.294,.236,.07,1.87).rotation.x=.254,Ee(n,r,s*.234,2.34,.61,.235,.239,.045),pe(n,r,s*.234,2.222,.61,.118,.098,.025)}for(let s of[-.99,-.73,.58,.9]){let r=he(n,s,1.1,.04);Zr(r,s<0?ic:gs,[[0,.078],[.18,.137],[.24,.06],[.31,.061]]),Ve(r,ti,0,.31,0,.076,.032)}for(let s=0;s<14;s++)pe(n,s%2?"#683858":"#953752",-.483+.113*ye(s*4),1.141+.057*te(s),.098+.095*te(s*3),.055);Qe(n),t("counter",n,{name:"Wine bar",examine:"A notice on the counter reads \u2018Lease to let. See Damaris.\u2019",verb:"Inspect",landing:[1.16,6.35],lines:["Two cups on the counter. One\u2019s still warm."]},["inspect"])}function Jd(i,e,t,n,s){let r=b_(i,e,t,n),o=M_(i,e,n);S_(i,e,n);let a=Oi(i,{build:0,style:0,outfit:1,hair:1,cloth:5,beard:0});a.root.scale.setScalar(.61),a.sockets.head.scale.setScalar(1.29),a.root.position.set(1.89,0,-.74),a.root.rotation.y=-1.54;let l=he(i,1.39,.85,-.75);Ve(l,ni,0,0,0,.113,.161,.25);for(let m=0;m<12;m++)pe(l,"#90334d",.148*ye(m*2),.099+m*.005,.15*te(m*2),.073);Qe(l);let c=he(l);for(let m of[-.107,.107])for(let u of[-1,1])ft(c,xs,[m,-.85,u*.17],[m,-.055,-u*.119],.031);Ve(c,xs,0,-.036,0,.226,.063),Qe(c);let h=he(l);for(let m of[-.036,.047])pe(h,"#743557",m,0,0,.055,.069,.055,!0);Qe(h);let f=m=>s.get(m);function d(m,u,y,b){let _=f(m);_.x=u,_.z=y,_.yaw=b,_.point=[u,y],_.root.position.set(u,0,y),_.root.rotation.y=b}function p(m){let u=["sale","signed"].includes(m.stage),y=m.stage==="lease",b=Yt[m.stage];f("arch").verb=["ready","bells"].includes(m.stage)?"Tend":"Check",f("Bion").role=b?.role??"Quay porter",f("Bion").landing=u?[.31,6.33]:null,f("Damaris").landing=b?null:[1.16,6.35],d("Damaris",...b?[-2.43,-3.99,-1.27]:[1.12,8.08,Oe]),f("Doros").root.visible=!0,f("Nikos").glance=0,f("Nikos").directed=!1,d("Bion",...u?[.33,8.02,Oe]:b?[-3.68,-3.94,1.25]:[1.48,-2.64,-.53]),d("Nikos",...y?[2.36,6.32,-2]:b?[-5.013,-4.719,.9]:["public","figs"].includes(m.stage)?[-1.33,-1.34,1.2]:[-1.27,-3.91,Oe]);let _=["public","figs"].includes(m.stage);d("Ione",..._?[1.05,-.74,1.57]:[6.01,4.326,-2.479]),l.visible=a.root.visible=_,f("counter").examine=u?"The notice about the lease is gone. Someone has put out two clean cups.":"A faded price list is nailed to the counter.",f("Damaris").role=b?"Former landlady":"Landlady",f("counter").verb=y?"Witness lease at":u?"Visit":"Inspect",f("counter").landing=u?[.31,6.33]:[1.16,6.35]}function g(m,u){let y=f("Nikos"),b=y.root.position;y.directed=!0,f("Doros").root.visible=!1;let _=st((m-1.15)/2.44,0,1),T=st((m-.28)/.83,0,1),S=-3.91+2.57*ir(_);y.root.rotation.y=Oe*(1-ir(T))+1.2*ir(st((m-3.49)/.83,0,1)),y.animate(m,u,Math.abs(S-b.z)),b.z=S,y.point[1]=S,y.coverEars(ir(st(m/.8,0,1))*(1-ir(st((m-3.5)/.62,0,1))));let A=f("Ione");A.root.visible=l.visible=a.root.visible=!0,A.root.position.set(1.05,0,-.74),A.point[0]=1.05,A.point[1]=-.74,A.root.rotation.y=1.57,a.animate(m,u,0);let C=ir(st((m-1.6)/.85,0,1)),M=ir(st((m-3.1)/1.15,0,1));a.reachForward(1-C*.74+M*.42),A.reachForward(.15+M*.72),h.position.set(.26*(1-C)+.09*M,.17+.094*M-.154*(1-C),.072),A.sockets.head.rotation.x=.25,a.sockets.head.rotation.x=-.19}function x(m,u,y){for(let b of o)b.scale.y=1+.11*te(m*13+b.position.x);r.forEach(({pendulum:b,wrap:_,cord:T},S)=>{let A=!!(y&1<<S);_.visible=!A,b.rotation.z=A?.19*te(m*4.7+S*2):0,T.visible=A})}return{arrange:p,procession:g,animate:x,bells:r}}var $d="#32303a",sc="#9e422d",sr="#f0d19b";function Kd(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s);let r=new Ri(n);return r.colorSpace=Qt,r.anisotropy=4,new Ws({map:r,transparent:!0,roughness:1,depthWrite:!1})}function w_(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,1),i.fillStyle=$d,i.strokeStyle=$d,i.lineWidth=10,i.lineCap="round";let s=new Path2D("M -9 -55 L 13 -55 L 8 -15 L 26 8 L -21 8 L -8 -15 Z M -9 -54 L -6 -69 L 4 -69 L 4 -54 M -11 -68 Q -14 -86 9 -83 L 15 -71 L 11 -71 L 10 -64 Z");i.fill(s),i.stroke(new Path2D("M -8 5 L -18 35 L -39 54 L -32 56 M 11 4 L 29 22 L 27 56 L 36 56 M -6 -48 L -29 -37 L -33 -69 M 6 -48 L 31 -30 L 46 -50")),i.fill(new Path2D("M 35 -70 L 35 -64 Q 8 -63 39 -25 L 33 -22 L 55 -22 L 49 -25 Q 80 -63 53 -64 L 53 -70 Z")),i.strokeStyle=sr,i.lineWidth=2,i.stroke(new Path2D("M -18 3 L 20 3 M 31 -49 L 58 -49 M 5 -75 L 8 -75")),i.restore()}function jd(i,e,t,n,s){let r=Kd(1024,256,o=>{o.fillStyle=sc,o.fillRect(0,208,1024,46),o.fillStyle=sr;for(let a=0;a<20;a++)o.save(),o.translate(a*52,212),o.fill(new Path2D("M0 0 H47 V36 H12 V14 H31 V22 H21 V28 H38 V8 H7 V36 H0 Z")),o.restore();for(let a=0;a<7;a++)w_(o,64+a*146,123,a<4?1:-1)});us(i,new Rn(s,s/4),r,e,t,n).castShadow=!1}function Qd(i,e,t){let n=Kd(768,768,r=>{r.translate(384,384);let o=(l,c)=>{r.fillStyle=c,r.beginPath(),r.arc(0,0,l,0,ut),r.fill()};o(382,sc),o(373,sr),o(364,sc),o(293,sr),o(281,sc),o(274,sr),r.fillStyle=sr;for(let l=0;l<28;l++)r.rotate(ut/28),r.fill(new Path2D("M -35 302 H 34 V 355 H -16 V 322 H 9 V 333 H -5 V 344 H 22 V 313 H -24 V 355 H -35 Z"));for(let l=0;l<2;l++)r.rotate(Oe),r.fillStyle="#344256",r.fill(new Path2D("M -203 10 Q -137 -54 -70 -68 Q 30 -113 95 -58 L 147 -91 L 128 -51 Q 168 -47 217 40 Q 158 -8 66 -9 Q 49 25 2 34 L 17 -5 Q -70 7 -124 7 L -168 3 L -201 21 Z M 187 16 Q 230 -5 246 14 L 213 35 L 207 78 L 182 42 Z")),r.fillStyle=sr,r.fillRect(-137,-18,9,8),r.translate(0,116);r.resetTransform();let a=Kn(53);for(let l=0;l<768;l+=8)for(let c=0;c<768;c+=8)r.fillStyle=a()>.5?"#ffffff14":"#602b0619",r.fillRect(l,c,8,8),r.fillStyle="#9e83665c",r.fillRect(l,c,1,8),r.fillRect(l,c,8,1)}),s=us(i,new Hs(1.88,72),n,e,.011,t);return s.rotation.x=-Oe/2,s.castShadow=!1,s}function ep(i){let e=Kn(),t=new Uint8Array(256*256);for(let s=0;s<t.length;s++)t[s]=e()*255;let n=new Vs(t,256,256,Oo);n.magFilter=hn,n.minFilter=ch,n.generateMipmaps=!0,n.wrapS=n.wrapT=ss,n.needsUpdate=!0,i.onBeforeCompile=s=>{s.uniforms.sand={value:n},s.vertexShader=`varying vec3 local;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 local=position;`),s.fragmentShader=`varying vec3 local; uniform sampler2D sand;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 q=local.xz+local.y*vec2(.64,1.);
 float freckles=texture2D(sand,q*.431).r*.13+texture2D(sand,q*.086).r*.095+texture2D(sand,q*.014).r*.082;
 diffuseColor.rgb*=.85+freckles;`)}}var qh={Thaleia:{role:"Fishmonger",examine:"She can gut a mullet without breaking eye contact. You look away first.",opening:"Give him a moment. I need those scales.",replies:[["What does the cat weigh?","If you go by what he tells them at the fruit stall, he\u2019s wasting away. Eight pounds of skin and bone."],["Is he yours?","My father\u2019s. Dad died last winter. I carried on giving the cat the first sardine off the boat. Took me a month to get the whistle right."],["What can I get for one obol?","A sandworm. Five for a sardine. Or sit down at the pier with a bit of line and see which of us gets the better deal."]]},Damaris:{role:"Landlady",examine:"Her traveling bag is tucked under the counter. The good cups are already packed.",opening:"Mind your feet. That bag\u2019s going to Rhodes.",replies:[["Are you going with it?","Depends how long my son takes to write back. I told him I\u2019d be staying a week. Let him get used to that first."]]},Doros:{role:"Clerk of weights",examine:"Twelve little scratches on his tablet. A thirteenth, very faint, that he\u2019s rubbed out.",opening:"I count fish for the city. She keeps selling them before I finish.",replies:[["Does the cat count?","Only up to three, if the business with the baskets is anything to go by."],["Have you tried counting the money?","I suggested that in spring. They sent a man to count me."]]},Nikos:{role:"Boatman",examine:"Salt has worked its way into every seam. So has the smell of oranges.",opening:"Take the skiff out if you like. Bring back at least as much boat as you borrowed.",replies:[["Why the oranges?","My wife peels one here every morning. Says the smell gets rid of the fish. I tell her it works. I like the company."],["What\u2019s it called?","The Other Woman. My wife named her. Put it on the bill of sale and made me sign twice."]]},Lysias:{role:"Revenue officer",examine:"His good sandals are already pointing towards home.",opening:"The tax office is closed for a religious holiday.",replies:[["Which god?","Whichever one lets us go home early."],["I\u2019ve come to pay.","A short holiday. Possibly over. What have you got?"],["I\u2019m due a refund.","A period of mourning has just begun."]]},Ione:{role:"Fruit seller",examine:"Purple thumbs. A single grape tucked behind one ear.",opening:"A satyr ate half the grapes. He left a very nice review.",replies:[["What did he say?","\u2018A fine, dry finish.\u2019 That was the wicker basket."],["The grape behind your ear\u2026","For my little girl. We play a game where she finds it and I have to be surprised. She\u2019s fourteen now. We still play."]]},Myrto:{role:"Keeper of the spring",examine:"There\u2019s a dry patch on the rim of the fountain exactly the shape of her elbow.",opening:"One obol for a wish. Two if you want her to keep it to herself.",replies:[["Who\u2019s listening?","The spring has a nymph. The dolphin\u2019s just the mouthpiece. Watch his little face when someone asks for a bigger one."],["What do people wish for?","In the morning, money. In the evening, someone to come home. By dark they\u2019re usually willing to swap."]]},Bion:{role:"Quay porter",examine:"He\u2019s worn a path in the stone between two places he\u2019d rather not be.",opening:"Give me a moment, will you?",replies:[["Where\u2019s the wine bar?","At the far end of the market. Green awning, just past the fruit stall."]]},Kore:{role:"Net mender",examine:"A knot in each end of her belt, in case she forgets. She\u2019s forgotten what.",opening:"My brother\u2019s been fishing for three days. So far he\u2019s caught a sandal.",replies:[["Just the one?","He\u2019s gone back for its mate. Says he knows where the shoal is."],["Was it any good?","Beautiful leather. Little wings at the heel. I told him to put it back before somebody comes looking."]]},cat:{name:"Harbor cat",role:"On the scales",examine:"A trace of blue on the left ear. A sardine in remarkably poor health.",opening:"The cat has declined to comment.",replies:[["Fish?","The cat sets down the sardine, very deliberately, on your foot."],["Who painted your ear?","He rubs his cheek against your shin. You now have a little blue mark, too."]]}},Yh={fountain:{name:"Dolphin fountain",verb:"Listen to",reach:1.96,solid:!0,examine:"The bronze is green except for the nose, polished bright by a thousand hopeful thumbs.",lines:["Beneath the splash of water, a woman whispers, \u201CI said a little bigger.\u201D","You hear a coin hit the bottom. A moment later, someone down there says, \u201COw.\u201D","For a moment the water falls upwards. Myrto carries on picking at her thumbnail."]},fish:{name:"Fish stall",verb:"Inspect",landing:[-2.16,.54],examine:"The price of sardines has been scratched out so often you can see daylight through the board.",lines:["One little tray under the counter is marked \u2018Losses\u2019. It\u2019s lined with a folded blanket."]},fruit:{name:"Fruit stall",verb:"Inspect",landing:[5.05,4.31],examine:"Figs at the front, suspiciously round apples at the back.",lines:["A notice reads \u2018No credit. No exceptions.\u2019 Below it, in a child\u2019s hand, \u2018Mum owes me two figs.\u2019"]},tree:{name:"Olive tree",examine:"Cloth strips tied to a low branch. Someone\u2019s written the name of a ship on each one."},house:{name:"Harbor house",examine:"Through an open shutter you hear a couple arguing in whispers. They stop when you do."},pot:{name:"Amphora",examine:"There\u2019s a hairline crack in the clay. Someone has mended it with the pitch they use on boats."},flowers:{name:"Bougainvillea",examine:"All that trouble to grow a flower the size of a fingernail. The pink bits are leaves."},crate:{name:"Cargo crate",examine:"\u2018This way up\u2019 is stamped on three different sides."},mosaic:{name:"Dolphin mosaic",examine:"Two dolphins chasing each other round the market. Neither has gained an inch since the founding of the city."},boat:{name:"Nikos\u2019s skiff",verb:"Board",examine:"The name on the stern has been painted over twice. You can still make out \u2018The Other Woman\u2019."}};var rr="#ebc899",tp="#b73d29",Zh="#ca603b",ui="#fff0c6",ys="#70402b",_s="#bd7b44",Kr="#975731",np="#45281f",rc="#2e3b40",Ko="#e4a039";var Ut=Kn(16);function zi(i){return i[Math.floor(Ut()*i.length)]}function T_(i,e,t,n,s){let r=he(i,e,t,n,Ut()*ut);r.scale.setScalar(s),Zr(r,zi([Zh,"#dd8145","#d89353"]),[[0,.48],[.16,.53],[1.3,1],[1.69,.98],[2.01,.51],[2.31,.5]],13);for(let[o,a,l]of[[.19,.59,.12],[1.4,1.014,.19],[1.65,1,.052],[1.98,.62,.08],[2.32,.61,.137]])Ve(r,rc,0,o,0,a,l,a,13);Ve(r,np,0,2.391,0,.48,.01);for(let o of[-1,1])hi(r,Zh,[[.46*o,2.2,0],[.89*o,2.19,0],[1.08*o,1.99,0],[.938*o,1.63,0]],.095)}function E_(i,e,t,n,s=.86){let r=he(i,e,t,n,(Ut()-.5)*.32);Ee(r,ys,0,s/2,0,s,s,s);for(let o=0;o<5;o++)Ee(r,_s,(o-2)*s/5,s,0,s*.19,.026,s);for(let o=0;o<4;o++){let a=he(r,0,s/2,0,o*Oe/2);for(let l=0;l<5;l++)Ee(a,l%2?Kr:"#a56a37",(l-2)*s/5,0,.505*s,s*.19,s,.023);for(let l of[-1,1])Ee(a,_s,l*.448*s,0,.528*s,.084*s,s,.05),Ee(a,_s,0,.448*s*l,.53*s,.84*s,.104*s,.05);Ee(a,_s,0,0,.547*s,.09*s,s*1.08,.048).rotation.z=.78}}function A_(i,e,t,n,s=1){for(let r=0;r<72;r++){let o=Ut()*ut,a=Ut()*.56*s,l=Ut()*.46*s;pe(i,zi(["#963651","#da2465","#eb4183","#f87d99","#82903e","#606b2d"]),e+a*te(o),t+l,n+a*ye(o),s*(.062+Ut()*.085))}}function C_(i,e,t,n){let s=he(i,e,0,t);s.scale.setScalar(n),hi(s,ys,[[0,0,0],[.26,1.1,.05],[-.17,1.94,.1],[0,2.86,0]],.295,.085);for(let r=0;r<6;r++){let o=r*2.4,a=1+Ut()*.33,l=2.25+Ut()*.91,c=a*te(o),h=a*ye(o);hi(s,ys,[[.02,1.39,.04],[c*.69,l-.8,h*.59],[c,l,h]],.156,.062),ft(s,Kr,[0,.296,0],[.61*te(o),.06,.61*ye(o)],.16,.05);for(let f=0;f<5;f++){let d=Ut()*.89,p=pe(s,zi(d>.38?["#889446","#959c44","#acac50"]:["#515f29","#647730"]),c+Ut()-.51,l+d,h+Ut()-.51,.76,.51,.72,!0);p.rotation.y=Ut()*ut;for(let g=0;g<6;g++){let x=g*ut/6+.14*f,m=p.position.x+te(x)*.648,u=p.position.z+ye(x)*.648;pe(s,g%2?"#849042":"#9ea155",m,p.position.y+.093,u,.154,.074,.089).rotation.y=-x+.64}}}}function R_(i,e){for(let t of[-1,1])for(let n of[-1,1])Ve(i,Kr,t*1.43,1.233,n*.658,.052,2.46);Ee(i,ys,0,.418,0,2.92,.78,1.36);for(let t=0;t<17;t++)Ee(i,t%2?_s:"#b16b39",1.36-.17*t,.43,.687,.158,.78,.036);for(let t of[-1,1])Ee(i,_s,0,.885,.667*t,3.01,.156,.056);for(let t=0;t<11;t++){let n=.311*(t-5),s=t%2?ui:e?"#c58732":tp;Ee(i,s,n,2.523,-.49,.312,.042,1.11).rotation.x=-.366,Ee(i,s,n,2.51,.502,.312,.046,1.096).rotation.x=.386,Ee(i,s,n,2.202,1.001,.312,.232,.047),Ve(i,s,n,2.091,1.001,.155,.047,.155,10).rotation.x=Oe/2}ft(i,Kr,[-1.86,2.72,0],[1.86,2.72,0],.063);for(let t=-1;t<=1;t++){let n=he(i,t*.918,.875,0);n.rotation.x=.24,Ee(n,ys,0,0,0,.895,.092,1.272);for(let s of[-1,1])Ee(n,_s,s*.427,.023,0,.061,.19,1.29);if(e)for(let s=0;s<40;s++)pe(n,zi([["#a5ac3d","#708923"],["#ce542a","#e89729"],["#623058","#843962"]][t+1]),Ut()*.66-.33,.1+Ut()*.123,Ut()-.5,.104);else for(let s=0;s<4;s++){let r=he(n,0,.106,.406-.274*s,Ut()*.27);pe(r,s%2?"#85b7be":"#5e8e9a",-.054,0,0,.327,.084,.106,!0),pe(r,rc,-.237,.071,.012,.027),Vt(r,"#68939d",[[.146,0,0],[.403,.012,-.141],[.403,.015,.145]])}}}function I_(i,e,t,n){Ee(i,"#f5d49f",0,t/2,0,e,t,n),Ee(i,"#ae5030",0,.57,0,e+.048,1.14,n+.047);for(let o of[.17,1.11,1.24,t-.1])Ee(i,o===.17?rr:o===1.24?tp:ui,0,o,0,e+.145,o===.17?.34:.089,n+.145);for(let o of[-1,1])for(let a=0;a<8;a++)Ee(i,a%2?ui:rr,o*(e/2-.154),.24+a*.482,n*.5,.39,.468,.23);let s=-e*.195,r=he(i,s,0,n/2);Ee(r,np,0,1.5,.026,1.95,2.95,.089);for(let o=-4;o<=4;o++)Ee(r,o%2?Kr:"#91502e",o*.202,1.59,.093,.192,2.71,.055);for(let o of[-1,1])Ee(r,ui,o*.999,1.62,.147,.254,2.94,.33),Ee(r,ys,0,1.64+.822*o,.133,1.78,.123,.055),pe(r,Ko,o*.197,1.552,.162,.082);Ee(r,ui,0,3.06,.142,2.429,.32,.42);for(let o=0;o<3;o++)Ee(r,o%2?rr:ui,0,.085+.17*o,.517-o*.166,3.19-o*.22,.17,1.141-.33*o);ft(r,ys,[1.18,2.84,.09],[1.18,2.84,1.15],.049),hi(r,Ko,[[1.18,2.84,1.1],[1.18,2.14,1.1],[1.18,2.14,.34],[1.18,2.84,.34]],.028);for(let o of[-1,1]){let a=.722+.38*o;for(let l of[-1,1])ft(r,Ko,[1.18,2.13,a],[1.18,1.772,a+l*.138],.014);Ve(r,Ko,1.18,1.761,a,.105,.05,.176)}for(let o of[-1,1]){let a=n*.22;Vt(i,rr,[[e/2*o,t,-n/2],[e/2*o,t,n/2],[e/2*o,t+a,0]]);let l=he(i,0,t+a*.53,n*.269*o);l.rotation.x=.412*o,Ee(l,"#923f29",0,0,0,e+.53,.166,n*.615);let c=Math.floor((e+.53)/.348);for(let h=0;h<=c;h++)Ve(l,zi([Zh,"#db7444","#ce5833"]),-e/2-.26+h*(e+.52)/c,.08,0,.131,n*.615,.134,7).rotation.x=Oe/2;for(let h=1;h<6;h++)Ee(l,"#b44e30",0,.093,n*.102*(h-3),e+.61,.073,.048)}}function P_(i){for(let[e,t,n,s]of[[.13,1.592,.26,rr],[.414,1.417,.473,"#e8c38f"],[.669,1.509,.148,ui],[.75,1.319,.029,"#409c99"],[.943,.324,.51,rr],[1.34,.266,.38,ui],[1.55,.714,.111,rr],[1.612,.614,.031,"#53b8b5"],[1.716,.143,.21,ui]])Ve(i,s,0,e,0,t,n,t,22);for(let e=0;e<22;e++){let t=he(i,0,0,0,e*ut/22);Ee(t,e%2?"#f7d69c":"#f8dfb7",0,.69,1.412,.411,.138,.241),pe(t,"#ce9157",0,.458,1.404,.101,.102,.037)}}function ip(i){let e=he(i),t=he(i),n=[],s=[],r=[],o=Sd(i),a=$r(i,-9.85,-1.5,-Oe/2),l=Td(a),h=[$r(i,-10.7,-7.56,-.43,1.58,!0),$r(i,-21,-10,1.48,1.31,!0),$r(i,-18,20,1.97,1.8,!0),$r(i,-35,1,.5,1.45,!0)],f=(D,k,U,Z)=>Jr(i,D,.013,k,U,Z),d=new Map;function p(D,k,U,Z,N={}){let H=[k.position.x,k.position.z],W={id:D,root:k,point:H,verbs:Z,...U,...N};return d.set(D,W),k.userData.targetId=D,W}p("boat",a,Yh.boat,["board"],{landing:Ps});function g(D,k,U={}){let Z=Yh[D],N=Z.verb?D:D+"-"+d.size;return p(N,k,Z,Z.verb?["inspect"]:[],{kind:D,...U})}function x(D,k,U,Z,N,H,W){let K=he(i,k,0,U,Z);N(K),Qe(K);let ae=new An().setFromObject(K),oe=g(D,K,{w:H,d:W,yaw:Z,bounds:ae});return r.push(oe),H&&(n.push([k,U,H,W]),f(k,U,H*3,(W||H)*3)),K}for(let D=-5;D<11;D++)for(let U=0;U<28;U++){let Z=-5.5+(D+5.5)*1.15,N=-11+(U+.5)*.86,H=zi(["#e0bc90","#e7c79c","#ebcca4","#ddbd95","#f1cea3","#e4c39b"]);Ee(e,H,Z,-.097,N,1.15-.012,.192,.847)}Ee(e,"#ae8562",3.7,-.861,1.04,18.4,1.503,24.08);for(let D=0;D<24;D++){Ee(e,ui,-5.474,-.145,D-10.5,.372,.318,.98);for(let k=0;k<3;k++)Ee(e,k===0?"#c59969":"#977757",-5.493,-.526-k*.48,D-10.506,.272,.461,.973)}for(let D=0;D<13;D++)Ee(e,zi([Kr,_s,"#aa6d3b"]),-5.671-D*.348,-.091,-3.6,.331,.182,2.26);for(let D of[-6.25,-8.234,-9.862])for(let k of[-4.72,-2.48]){Ve(e,ys,D,-.619,k,.153,2.24);for(let U=0;U<4;U++)Ve(e,"#d7aa6b",D,.245+.045*U,k,.163,.037);n.push([D,k,.335])}g("mosaic",Qd(i,2.189,1.484));for(let[D,k,U,Z,N,H]of[[2.5,-8.59,9,4.337,4.36,0],[10.44,-7.85,6.782,3.889,5.63,0],[10.7,.5,8,4.148,4.15,-Oe/2],[7.5,10.49,9.58,3.9,4.31,Oe],[-3.7,10.65,4.02,3.5,4.5,Oe]]){let W=x("house",D,k,H,ae=>I_(ae,U,Z,N),H===-Oe/2?N/2+.24:U/2+.24,H===-Oe/2?U/2+.24:N/2+.24),K=he(W,U*.196,2.66,N/2+.009);jd(K,0,0,0,U*.457)}n.push([.725,-5.91,1.89,.829],[5.6,7.96,1.96,.87],[9.049,-4.91,1.86,1.26],[8.43,2.074,1.36,1.68]);for(let[D,k,U,Z]of[[-3.978,1.411,1.22,!1],[6.72,5.848,-2.85,!0]])x(Z?"fruit":"fish",D,k,U,N=>R_(N,Z),Z?1.91:1.364,Z?1.23:1.956);for(let[D,k,U]of[[-4.17,7.15,.86],[6.735,-4.18,1.16],[1.01,10.3,1.35],[-3.449,-9.26,1.08],[7.727,3.888,.91]])x("tree",D,k,0,Z=>C_(Z,0,0,U),.686);for(let[D,k,U,Z]of[[-4.874,3.54,.4,!0],[-3.51,3.33,.277],[-4.76,-.772,.31],[-1.813,-5.83,.394,!0],[-1.179,-5.634,.292],[2.849,-5.669,.355],[3.63,-5.708,.507,!0],[4.541,-5.677,.318],[7.53,-2.482,.476,!0],[7.37,-1.776,.28],[4.03,6.43,.385,!0],[2.848,7.834,.351],[-1.477,7.588,.462,!0]])x(Z?"flowers":"pot",D,k,0,N=>{T_(N,0,0,0,U),Z&&A_(N,0,U*2.31,0,U*2.91)},U+.2);for(let[D,k,U]of[[-4.232,-6.282,2],[-3.138,-6.383,1],[-4.675,-5.34,1],[-4.581,-1.624,1],[4.453,5.537,1],[-3.55,4.629,2],[7.849,.11,2]])x("crate",D,k,0,Z=>{for(let N=0;N<U;N++)E_(Z,0,N*.876,0)},.714,.714);let m=4.559,u=-1.83,y=he(i,m,0,u);P_(y),n.push([m,u,1.799]),f(m,u,5.15);let b=[],_=he(y,0,1.688,0,-.831),T="#347c74",S="#65aca0";hi(_,T,[[.146,.02,-.19],[.096,.198,-.22],[0,.391,-.198],[-.06,.516,-.036],[-.07,.522,.164],[-.048,.424,.28]],.088,.161),pe(_,T,-.069,.447,.279,.153,.147,.181,!0),ft(_,S,[-.062,.408,.303],[-.059,.314,.547],.081,.037);for(let D of[-1,1])pe(_,Ko,D*.123-.059,.454,.342,.018),Vt(_,T,[[D*.096-.059,.491,.2],[D*.351,.321,-.048],[D*.101,.428,.015]]);Vt(_,T,[[-.067,.562,.164],[0,.801,-.213],[-.045,.572,-.113]]);for(let D=0;D<8;D++){let k=he(y,0,0,0,ut*D/8);hi(k,"#9be8e4",Array.from({length:9},(U,Z)=>[0,1.632-.873*(Z/8)**2,.631+.487*Z/8]),.027,.014);for(let U=0;U<3;U++){let Z=D*ut/8+U*.07,N=us(i,new os(.045,0),new kt({color:"#d4ffef"}),m+te(Z)*1.118,.768,u+ye(Z)*1.118);b.push(N)}}Qe(y);let A=g("fountain",y,{bounds:new An().setFromObject(y)});r.push(A);for(let D=0;D<72;D++){let k=D*ut/72,U=49+Ut()*7,Z=U*ye(k),N=U*te(k),H=3+Ut()*9;pe(t,zi(["#778166","#b4a173","#868454"]),Z,-1,N,8,H,9)}for(let[D,k]of[[-28,-17],[-31,23],[19,-18],[17,17],[-7,26],[4,-24]]){pe(t,"#b0976f",D,-1.6,k,7.39,3.26,6,!0);for(let U=0;U<9;U++)pe(t,zi(["#65723e","#4a5b3b","#576631"]),D+Ut()*6-3,1.83,k+Ut()*5-2.5,.41,2+Ut()*2,.453,!0)}Qe(t),Qe(e),ep(e.children[0].material);function C(D,k,U,Z,N,H=0){let W=Oi(i,{outfit:1,...N});W.root.position.set(D,0,k),W.root.rotation.y=U;let K=p(Z,W.root,qh[Z],["talk"],{...W,name:Z,x:D,z:k,yaw:U,walk:H,phase:Ut()*6});return s.push(K),!H&&!["Nikos","Bion","Ione","Damaris"].includes(Z)&&n.push([D,k,.414]),K}C(-2.363,1.7,1.419,"Thaleia",{form:1,build:2,face:1,style:2,cloth:3,scarf:1,outfit:3,shoes:2}),C(-.32,2.485,-1.94,"Doros",{build:0,face:3,style:4,beard:1,hair:1,cloth:1,outfit:4}),C(-5.013,-4.719,.9,"Nikos",{skin:2,face:2,beard:2,style:1,cloth:4,shoes:1}),C(2.617,-4.89,-.277,"Lysias",{build:2,face:2,skin:3,style:1,beard:3,scarf:2,outfit:2,shoes:1}),C(6.01,4.326,-2.479,"Ione",{form:1,style:5,skin:4,cloth:7,scarf:4,outfit:3}),C(6.491,-1.19,-1.64,"Myrto",{form:1,face:3,style:2,hair:4,cloth:5,outfit:4,shoes:2}),C(-.834,-3.6,1.55,"Bion",{beard:2,hair:2,build:0,cloth:2},0),C(1.82,4.825,1.55,"Kore",{style:3,hair:1,skin:3,form:1,cloth:6,face:1,shoes:2},1.85);let M=C(1.12,8.08,Oe,"Damaris",{form:1,build:2,style:4,hair:4,skin:2,cloth:3,scarf:1,outfit:4});M.landing=[1.16,6.35];let v=Jd(i,n,r,p,d),P=he(i,-2.4,0,3.326,.383);pe(P,"#c06427",0,.196,0,.114,.115,.262,!0);for(let D of[-1,1])for(let k of[-1,1])ft(P,"#e99550",[.066*D,.174,.147*k],[.072*D,.012,.158*k],.046,.031);hi(P,"#b75520",[[0,.2,-.199],[0,.247,-.399],[.057,.473,-.458],[.142,.482,-.421]],.038,.027),Qe(P);let I=he(P,0,.305,.177);pe(I,"#e88b34",0,.023,.019,.118,.112,.111,!0);for(let D of[-1,1]){Ve(I,D>0?"#c66527":"#468098",D*.071,.126,0,.053,.119,.003,5),pe(I,"#f7c284",D*.029,-.008,.118,.042,.037,.031,!0),pe(I,"#ffe986",D*.049,.039,.111,.022,.024,.012,!0),pe(I,rc,D*.049,.039,.121,.009,.023,.005,!0);for(let k of[-1,1])ft(I,"#ebddae",[D*.034,-.015,.143],[D*.152,k*.021,.175],.002)}pe(I,"#723b33",0,.007,.15,.017,.012,.009),Qe(I);let B=he(I);pe(B,"#94b2b0",.019,-.052,.133,.184,.049,.048,!0),pe(B,rc,-.107,-.039,.167,.009);for(let D of[-1,1])pe(B,"#50808c",.197,-.052+.025*D,.132,.048,.027,.013).rotation.z=D*.65;Qe(B),s.push(p("cat",P,qh.cat,["talk","pet"],{height:.51,reach:.79,yaw:.383})),n.push([-2.4,3.326,.36]);let G=qd(i,p,d,n),q=d.get("cat");return q.z=3.326,q.animate=D=>{let k=G.fed;B.visible=!k,I.rotation.x=k?.46+.14*te(D*5):.07*ye(D*2)},{sites:G,boat:a,talk:s,targets:d,occluders:r,ritual:v,nav:Eu(n),animate(D,k,U,Z,N,H){l(D,k,Z);for(let W of[a,...h])wd(W,D);o(D,a,U);for(let[W,K]of b.entries())K.position.y=.743+.134*Math.abs(te(D*4.48+W));for(let W of s){if(W.directed)continue;let K=W.root.position,ae=K.x,oe=W.id===N,Y=Math.hypot(H.x-K.x,H.z-K.z),Q=W===q&&G.fed?1.376:W.yaw;if(W.walk){if(!oe){let ve=W.x+W.walk*te((W.phase+k)*.543),Le=Math.hypot(H.x-ve,H.z-K.z);(Le>.63||Le>Y||!W.started)&&(W.phase+=k,K.x=ve,W.started=!0)}W.point[0]=K.x,Q=Oe/2*Math.tanh(12*ye(W.phase*.543))}oe&&Y<2.7&&(Q=Math.atan2(H.x-K.x,H.z-K.z)),W.root.rotation.y+=zn(W.root.rotation.y,Q)*(1-Math.exp(-10*k)),W.animate?.(D+W.z,k,Math.abs(ae-K.x),!1,W.greet>D)}}}}var Ue=i=>document.getElementById(i),Jh=Ue("game"),ws;try{ws=new qr({canvas:Jh,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(i){throw Ue("loader").textContent="This harbor needs WebGL 2. Please enable hardware acceleration or try another browser.",i}ws.shadowMap.enabled=!0;ws.shadowMap.type=Ka;var pi=new Ci,ar=new $t(36,1,.08,105);pi.background=new qe("#cce5eb");pi.fog=new Ao("#d2e2dd",13,50);pi.add(new Ii("#e0ebff","#e6c0b5",1.425));var ur=new Zn("#ffe5ba",2.827);ur.position.set(-10,16,6);ur.castShadow=!0;Object.assign(ur.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.1,far:51});var sp=innerWidth<720?1024:2048;ur.shadow.mapSize.set(sp,sp);ur.shadow.normalBias=.023;ur.shadow.bias=-24e-5;pi.add(ur);var jo=Xd(),ii=ip(pi),{boat:Hi,nav:L_}=ii,Qr=wu({getItem:i=>localStorage.getItem(i),setItem:(i,e)=>localStorage.setItem(i,e)}),jr={...jl};try{let i=Qr.look;for(let[e,t]of Object.entries({...Qn,...ps}))Number.isInteger(i?.[e])&&t[i[e]]&&(jr[e]=i[e])}catch{}var wt=he(pi,0,0,.29),lr=Oi(wt,jr);wt.rotation.y=-.05;var Gt=0,Vi=[],oc=!1,Et=!1,Xi=!1,Bn=!1,vs=0,$h=null,Ms=wt.rotation.y,jh=.095,or=0,ea=1,dn=Ru(L_,ii.targets),Gi=Pd(ar,ws,ii),cp=Ad(Ue("map"),ii),D_=Ed(ii,wt,ar,Gi),Wi=he(pi),hp=new kt({color:"#fff2a0",side:Wt}),U_=new kt({color:"#9b5124",side:Wt});function Kh(i,e,t,n,s,r){let o=new Mt(new Gs(i,e,32,1,t,n),s);o.rotation.x=-Oe/2,o.position.y=r,Wi.add(o)}Kh(.07,.107,0,Oe*2,hp,.003);for(let i=0;i<4;i++){let e=i*Oe/2;Kh(.255,.34,e+.09,Oe/2-.18,U_,0),Kh(.276,.321,e+.11,Oe/2-.22,hp,.004)}Wi.visible=!1;var up=0;function fp(i){Wi.visible=!!i,up=Gt,i&&Wi.position.set(i[0],Et?Qs+.133:.036,i[1])}function dp(){ws.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(32e5/(innerWidth*innerHeight)))),ws.setSize(innerWidth,innerHeight,!1),ar.aspect=innerWidth/innerHeight,ar.updateProjectionMatrix()}dp();addEventListener("resize",dp);function cc(){if(Bn){ea=1,jh=-.505;return}Gi.reset()}Ue("north").onclick=cc;function eo(i){Ue("help").hidden=!i,Ue("info").setAttribute("aria-expanded",i),i&&(di.close(),Ue("message").hidden=!0)}Ue("info").onclick=()=>eo(Ue("help").hidden);Ue("dismiss").onclick=()=>eo(!1);Ue("pace").onclick=()=>{oc=!oc,dn.send({type:"pace",running:oc}),Ue("pace").setAttribute("aria-pressed",oc)};var pp=0;function yn(i,e){let t=Ue("message");if(t.replaceChildren(),e){let n=document.createElement("b");n.textContent=e,t.appendChild(n)}t.append(i),t.hidden=!1,pp=Gt+5}function mp(i,e=null){Vi=i,$h=e,fp(Vi.at(-1))}var cr=[-9.85,-1.5],_n;function gp(i){let e=wt.getWorldPosition(Ze());pi.attach(wt),_n={toSea:i,start:e,elapsed:0},Ms=i?-.31:Oe-.31,Ue("sail").disabled=Ue("edit").disabled=!0}function N_(i){let{toSea:e,start:t}=_n;_n.elapsed+=i;let n=st(_n.elapsed/.53,0,1),s=e?Hi.localToWorld(Ze(0,.235,0)):Ze(Ps[0],0,Ps[1]);wt.position.copy(t).lerp(s,n),wt.position.y+=te(n*Oe)*.43,wt.rotation.y+=zn(wt.rotation.y,Ms)*(1-Math.exp(-16*i)),lr.animate(Gt,i,i*1.16),n>=1&&(_n=null,Ue("sail").disabled=Ue("edit").disabled=!1,F_(e))}function F_(i){Et=i,Xi=!1,vs=0,Ue("sail").querySelector("span").textContent=Et?"Return to dock":"Board skiff",Ue("pace").hidden=Ue("edit").hidden=Et,Ue("location").textContent=Et?"The Outer Bay":"Portus Debitum",Ue("tips").querySelector("span").textContent=Et?"Click to sail":"Click to move",Et?(Hi.add(wt),wt.position.set(0,.235,0),wt.rotation.set(0,0,0),Ms=-Oe/2,cc(),yn("Click the water to sail. Return to dock brings you back to the pier.")):(pi.add(wt),wt.position.set(Ps[0],0,Ps[1]),Ms=Oe/2,wt.rotation.set(0,Ms,0),Hi.rotation.y=-Oe/2,Hi.position.x=cr[0],Hi.position.z=cr[1],dn.send({type:"stop"}),yn("Back on the pier."))}function k_(){Xi||_n||(Et?(Xi=!0,mp([[cr[0],-.03],cr],()=>gp(!1)),yn("Heading back to the pier\u2026")):ta({type:"act",id:"boat",verb:"board"}))}Ue("sail").onclick=()=>Ss({verb:"board"});var bs=Ue("menu"),Qo=Ue("tag"),xp=Ue("conversation");function fr(){bs.hidden=Qo.hidden=!0}document.addEventListener("pointerdown",i=>{bs.contains(i.target)||fr()});var fi=Id({account:Qr,world:ii,view:Gi,anchor:wt,camera:ar,choose:Ss,say:yn,player:()=>lr,clock:()=>Gt,release:()=>dn.send({type:"release"}),clear(){di.close(),eo(!1),Ue("message").hidden=!0,fr()}}),hc=fi.leave,di=Du({account:Qr,world:ii,player:()=>lr,travel:dn,choose:Ss,say:yn,away:()=>!!(Et||_n||Xi),clear(){hc(),eo(!1),fr(),Ue("message").hidden=!0,document.body.classList.add("used")}});function ta(i){dn.send(i)||(dn.send({type:"stop"}),yn("There\u2019s no clear way to get close enough.")),fp(dn.view.route?.steps.at(-1)?.b)}function O_(i){let e=ii.targets.get(i.id);switch(i.verb){case"board":gp(!0);break;case"trade":case"fish":case"cook":case"pickup":di.arrive(i),dn.send({type:"release"});break;case"feed":fi.bowl();break;case"talk":fi.speak(e);break;case"pet":e.pets=(e.pets??0)+1,yn(e.pets%2?"He leans into your hand. The purring starts before he\u2019s decided whether to let you hear it.":"You stop. A paw draws your hand back.","Harbor cat"),dn.send({type:"release"});break;case"inspect":if(e.id==="arch"&&fi.atArch()||e.id==="counter"&&fi.atCounter())break;e.line=((e.line??-1)+1)%e.lines.length,yn(e.lines[e.line],e.name),dn.send({type:"release"});break;case"miss":yn("They\u2019ve moved on. Try again.")}}function B_(i){if(Xi)return;yc(...i)||yn("Stay inside the bay. Select Return to dock to go ashore.");let e=[st(i[0],-30,-8.17),st(i[1],-.03,17)];mp(Hi.position.z<-.04?[[cr[0],-.03],e]:[e])}function Ss(i){if(fr(),Bn&&i?.verb==="build"){on.build=i.id;for(let s of ac)s();return}if(!i||Bn||_n||Xi)return;let{verb:e,id:t,point:n}=i;switch(e!=="examine"&&di.stop(),di.close(),eo(!1),document.body.classList.add("used"),Ue("message").hidden=!0,hc(),e){case"walk":ta({type:"walk",point:n});break;case"examine":{let s=ii.targets.get(t);yn(s.examine,s.name);break}case"board":k_();break;case"sail":B_(n);break;case"edit":tu();break;default:ta({type:"act",id:t,verb:e})}}function _p(i,e){if(i.textContent=e.label,e.name){let t=document.createElement("b");t.textContent=e.name,i.append(" ",t)}}function yp(i,e,t){i.style.left=st(e,5,innerWidth-i.offsetWidth-5)+"px",i.style.top=st(t,5,innerHeight-i.offsetHeight-5)+"px"}function z_(i,e,t){if(!i.length)return;Qo.hidden=!0;let n=document.createElement("small");n.textContent="Choose action",bs.replaceChildren(n);for(let s of[...i,{label:"Cancel"}]){let r=document.createElement("button");_p(r,s),r.onclick=()=>s.verb?Ss(s):fr(),bs.append(r)}bs.hidden=!1,yp(bs,e-24,t-17)}var rp,V_=Uu(Jh,{pick:(i,e,t)=>{if(Bn&&or===3){let n=jo.pickBuild(i);return n===void 0?[]:[{id:n,label:"Select",name:Qn.build[n],verb:"build"}]}return Bn||_n||Xi||fi.locked?[]:D_(i,e,t,Et)},hover(i,e,t){let n=i?.[0],s=n&&bs.hidden&&n.verb!=="walk"&&n.verb!=="sail";if(Qo.hidden=!s,Jh.style.cursor=s?"pointer":"",s){let r=n.label+n.name;rp!==r&&(_p(Qo,n),rp=r),yp(Qo,e+16,t-45)}},dismiss:fr,choose:Ss,options:z_,drag(i,e){Bn?jh+=i*.013:Gi.drag(i,e)},zoom(i){Bn?ea=st(ea*i,.321,1.18):Gi.zoomBy(i)}});Ue("map").onclick=i=>{let e=cp.pick(i);if(!e){cc();return}if(Et&&!yc(...e)&&!Xi){yn("Choose a spot in the bay, or return to dock.");return}if(!Et){for(let[t,n]of Object.entries(Ot))if(Math.hypot(e[0]-n.point[0],e[1]-n.point[1])<.87){Ss({verb:"fish",id:t});return}}if(!Et&&e[0]<-5.6&&Math.abs(e[1]+3.6)>1.15){Math.hypot(e[0]-cr[0],e[1]-cr[1])<1.65?Ss({verb:"board"}):yn("The skiff is tied up beside the pier.");return}Ss({verb:Et?"sail":"walk",point:e})};function Qh(i){Ue("editor").classList.toggle("colors",i),Ue("colors").setAttribute("aria-pressed",i),Ue("body").setAttribute("aria-pressed",!i),Ue("fields").scrollTop=0}Ue("colors").onclick=()=>Qh(!0);Ue("body").onclick=()=>Qh(!1);var on,hr=[],vp,H_={form:"Frame",build:"Build",face:"Face",style:"Haircut",beard:"Beard",outfit:"Outfit",shoes:"Footwear",skin:"Skin",hair:"Hair",scarf:"Trim",cloth:"Tunic"},G_={skin:["Sand","Honey","Copper","Sienna","Umber","Espresso"],hair:["Black","Chestnut","Auburn","Gold","Silver","White"],scarf:["Madder","Ochre","Teal","Indigo","Plum","Charcoal","Olive","Ivory"],cloth:["Linen","Saffron","Sea","Iris","Rust","Moss","Rose","Bark"]},ac=[];for(let[i,e]of Object.entries(H_)){let o=function(a,l,c){let h=document.createElement("button");return h.textContent=a,h.setAttribute("aria-label",l),h.title=l,h.onclick=()=>{c(),uc()},s.append(h),h},t=Qn[i]||ps[i],n=document.createElement("div"),s=document.createElement("div");n.className=Qn[i]?"select":"palette",s.className="row";let r=document.createElement("span");if(r.textContent=e,n.append(r,s),Ue("fields").append(n),Qn[i]){let a=document.createElement("span");o("\u2039","Previous "+e,()=>on[i]=(on[i]+t.length-1)%t.length),s.append(a),o("\u203A","Next "+e,()=>on[i]=(on[i]+1)%t.length),ac.push(()=>a.textContent=t[on[i]])}else t.forEach((a,l)=>{let c=o("",e+" \xB7 "+G_[i][l],()=>on[i]=l);c.style.setProperty("--swatch",a),ac.push(()=>c.setAttribute("aria-pressed",on[i]===l))})}function uc(){for(let i of hr)Zl(i.root);hr=or===3?Qn.build.map((i,e)=>{let t=Oi(jo.scene,{...on,build:e});return t.root.position.x=(e-1)*jo.spacing,t}):[Oi(jo.scene,on,{motion:vp})];for(let i of ac)i()}function eu(i){let e=or===3!=(i===3);or=i,Ue("preview").firstElementChild.textContent=i===3?"Select a build \xB7 Drag to rotate":"Drag to rotate \xB7 Zoom to inspect",e&&hr.length&&(ea=1,uc()),document.querySelectorAll("#preview button").forEach((t,n)=>t.setAttribute("aria-pressed",n===i))}document.querySelectorAll("#preview button").forEach((i,e)=>i.onclick=()=>eu(e));function tu(){Et||Bn||_n||(di.stop(),di.close(),on={...jr},vp={},hc(),ta({type:"stop"}),vs=0,Bn=!0,wt.visible=!1,Ue("message").hidden=Ue("help").hidden=Ue("tag").hidden=!0,Ue("info").setAttribute("aria-expanded",!1),Ue("preview").hidden=Ue("editor").hidden=!1,document.body.classList.add("edit"),cc(),Qh(!1),eu(0),uc())}Ue("edit").onclick=tu;function nu(i){for(let e of hr)Zl(e.root);hr=[],i&&(jr=on,Zl(lr.root),lr=Oi(wt,jr),Qr.look=jr,Qr.save()||yn("Appearance changed for this visit only.")),location.hash==="#builds"&&history.replaceState(null,"",location.pathname+location.search),wt.visible=!0,Bn=!1,Ue("preview").hidden=Ue("editor").hidden=!0,document.body.classList.remove("edit")}Ue("cancel").onclick=()=>nu(!1);Ue("done").onclick=()=>nu(!0);Ue("dice").onclick=()=>{for(let[i,e]of Object.entries({...Qn,...ps}))on[i]=Math.floor(Math.random()*e.length);on.form&&(on.beard=0),uc()};addEventListener("keydown",i=>{if(i.key==="Escape"&&!Ue("journal").open&&!Ue("tablet").open)if(Bn)nu(!1);else if(!bs.hidden)fr();else if(fi.locked||!xp.hidden)hc();else if(!Ue("help").hidden)eo(!1);else{if(di.close())return;!Et&&!_n&&(di.stop(),ta({type:"stop"}),Ue("message").hidden=!0)}});function W_(i,e){if(_n){N_(i);return}if(!Et){let o=dn.view.metres,a=dn.advance(e),l=dn.view;wt.position.set(l.point[0],0,l.point[1]),wt.rotation.y+=zn(wt.rotation.y,l.heading)*(1-Math.exp(-17*i)),lr.animate(Gt,i,l.metres-o,l.running),l.route||(Wi.visible=!1);for(let c of a)O_(c);return}let t=Hi,n=Hi.position;vs+=(Vi.length?4.82-vs:-vs)*(1-Math.exp(-4*i));let r=vs*i;for(;Vi.length&&r>0;){let[o,a]=Vi[0],l=o-n.x,c=a-n.z,h=Math.hypot(l,c);h>.001&&(Ms=Math.atan2(l,c));let f=Math.min(r,h);if(h>0&&(n.x+=l/h*f,n.z+=c/h*f),r-=f,f>=h)Vi.shift();else break}if(Et&&n.z<-.026&&(Ms=-Oe/2),t.rotation.y+=zn(t.rotation.y,Ms)*(1-Math.exp(-5*i)),!Vi.length){Wi.visible=!1,vs=0;let o=$h;$h=null,o?.()}lr.animate(Gt,i,0)}var op=-1,ap,lp;function X_(i){let e=dn.view,t=Et?Vi:e.route?.steps.filter(r=>r.from+r.d>e.metres-e.route.base).map(r=>r.b)??[];if((e.route||Vi.length||Gt-op>.09||ap!==Gi.yaw||lp!==wt.rotation.y)&&(op=Gt,ap=Gi.yaw,lp=wt.rotation.y,cp.draw(i,Gi.yaw,Et?Hi.rotation.y:wt.rotation.y,t,Et,Qr.life.tick)),Wi.visible){let r=1+.45*Math.exp(-10*(Gt-up))+.045*te(Gt*6);Wi.scale.setScalar(r),Wi.rotation.y=Gt*.56}let n=ii.targets.get(e.focus),s=Ue("marker");if(s.hidden=!0,n?.height&&!Et&&xp.hidden&&!fi.locked){let r=n.root.position.clone();r.y=n.height+.18,r.project(ar),r.z<1&&(s.hidden=!1,s.style.left=(r.x+1)*50+"%",s.style.top="calc("+(1-r.y)*50+"% + "+2*te(Gt*4)+"px)")}}var lc=performance.now();document.addEventListener("visibilitychange",()=>{lc=performance.now()});function bp(i){let e=Math.max(0,Math.min(i-lc,500)),t=e*.001;if(lc=i,Gt+=t,Bn){for(let n of hr)n.root.rotation.y=jh,n.animate(Gt,t,[0,oa,aa,0][or]*t,or===2);jo.render(ws,Math.max(...hr.map(n=>n.height)),ea,t,or===3?on.build:void 0)}else{W_(t,e);let n=wt.getWorldPosition(Ze());ii.animate(Gt,t,Et?vs/4.82:0,Et&&!_n,dn.view.focus,n),di.update(Gt);let s=fi.update(Gt,t,Et||_n||Xi);Gi.update(t,n,Et,s),fi.project(),X_(n),V_(Gt),ws.render(pi,ar)}Gt>9&&!document.body.classList.contains("used")&&document.body.classList.add("used"),Gt>pp&&!Ue("message").hidden&&(Ue("message").hidden=!0),requestAnimationFrame(bp)}location.hash==="#builds"&&(tu(),eu(3));bp(lc);Ue("loader").hidden=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
