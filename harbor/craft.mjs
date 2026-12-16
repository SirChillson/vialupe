// Local-space scenery. The caller batches the pieces with their host so
// shutters, climbing vines and hanging signs share the building cutaway.
import {group,box,cylinder,rod,egg,faces,line,profile,dice,pi,tau,sin,cos} from "./shapes.mjs";

const timber="#68412b", gilt="#e4ac51", lime="#ffe3b7", blue="#275f62",rust="#ad4932",leaf="#657439";
const random=dice(422);
const pickHue=a=>a[Math.floor(random()*a.length)];

// Each leaf folds along its midrib. Emit one set of triangles per pigment.
function sprays(g){
 const piles=new Map();
 return {
   leaf(x,y,z,a,l,w,rise,c){
    if(!piles.has(c))piles.set(c,[]);
    const p=[x,y,z],end=[x+l*cos(a),y+rise,z+l*sin(a)];
    const middle=[x+.45*l*cos(a),y+rise*.48+w*.48,z+.45*l*sin(a)];
    for(const k of [-1,1]){
     const edge=[middle[0]-k*w*sin(a),middle[1]-w*.65,middle[2]+k*w*cos(a)];
     piles.get(c).push(p,middle,edge,middle,end,edge);
    }
   },
   finish(){for(const [c,points] of piles)faces(g,c,points)}
 };
}
export function blossom(g,x,y,z,r=1){
 const s=sprays(g);
 for(let i=0;i<15;i++){
   const a=i*2.4,h=(.16+random()*.46)*r,reach=(.17+random()*.44)*r;
   const u=x+reach*sin(a),v=z+reach*cos(a);
   rod(g,"#585c20",[x,y-.1*r,z],[u,y+h,v],r*.021,r*.009,4);
   for(let k=0;k<9;k++){
     const t=.32+random()*.7;
     s.leaf(x+t*(u-x),y+t*h,z+t*(v-z),a+k*2.4,.24*r,.072*r,r*(random()-.34)*.29,pickHue(["#788035","#99a349","#405a29"]));
   }
   for(let j=0;j<4;j++){
     const b=j*1.57+a;
     const flower=pickHue(["#b62c54","#e34667","#ef6984","#c93979"]);
     for(let k=0;k<3;k++)s.leaf(u+sin(b)*r*.1,y+h,v+cos(b)*r*.1,k*2.094+b,.117*r,.062*r,.1*r,flower);
   }
 }
 s.finish();
}

export function olive(g,x,z,r){
 const u=group(g,x,0,z);u.scale.setScalar(r);
 const s=sprays(u),bark="#715038";
 profile(u,bark,[[0,.36,.31],[.3,.22,.21,.055],[1.07,.168,.19,.24,.09],[1.7,.19,.15,-.03,.04],[2.48,.1,.09,.12,.1]],8);
 for(let i=0;i<7;i++){
   const a=i*2.4,dx=sin(a),dz=cos(a),radius=1+random()*.49;
   line(u,i%2?bark:"#886043",[[.65*dx,.024,.65*dz],[.19*dx,.24,.18*dz],[.24+.129*dx,1.1,.075+.14*dz],[.11*dx,1.57,.09*dz]],.09,.046,5);
   const end=[radius*dx,2.3+random()*.71,radius*dz];
   line(u,bark,[[0,1.58,.04],[dx*.52,1.87,dz*.54],[dx*1.03,2.02+random()*.14,dz*.96],end],.145,.055,6);
   for(let j=0;j<4;j++){
     const b=a+1.75*j,dist=j?.48:0,X=end[0]+dist*sin(b),Z=end[2]+dist*cos(b),Y=end[1]+random()*.45;
     const crown=egg(u,pickHue(["#576636","#66743b","#788443"]),X,Y,Z,.64,.43,.58);
     crown.rotation.set(b,.4*j,a*.17);
     egg(u,pickHue(["#8b984d","#98a454","#b0af65"]),X-.1,Y+.275,Z,.59,.347,.56).rotation.y=b;
     for(let n=0;n<35;n++){
       const angle=n*2.4+b,t=random()*1.9-1,l=Math.sqrt(1-t*t);
       const xx=X+.46*l*cos(angle),yy=Y+.09+t*.46,zz=Z+.46*l*sin(angle);
       s.leaf(xx,yy,zz,angle,.21+random()*.22,.076,(t-.16)*.32,t>0?pickHue(["#a2ad64","#b7bb71","#859452"]):pickHue(["#68773c","#819047","#485d37"]));
     }
   }
 }
 for(let i=0;i<4;i++)egg(u,"#91a053",.61*cos(i*1.57),3.22+random()*.33,.61*sin(i*1.57),.8,.56,.71);
 for(let k=0;k<3;k++){
   const x=.74+k*.095;
   line(u,[rust,lime,blue][k],[[x,2.04,0],[x,1.87,.12],[x+.065,1.64-.09*k,.126],[x+.01,1.55-.095*k,.13]],.031,.022,4)
 }
 s.finish();
}
export function cypress(g,h){
 cylinder(g,timber,0,.5,0,.138,1,.092,7);
 const s=sprays(g);
 for(let i=0;i<10;i++){
   const t=i/10,w=.5*(1-t*t)+.06,y=.84+(h-1)*t;
   egg(g,t<.4?"#364f35":"#526936",0,y,0,w,h*.131,w).rotation.y=i;
   for(let k=0;k<18;k++){
     const a=k*2.4+i;
     s.leaf(w*.69*cos(a),y, w*.69*sin(a),a,w*.38,.116,h*.108,pickHue(["#667d45","#536a37","#405a32"]));
   }
 }
 s.finish();
}

export function joinery(g,w,h,d,index){
 const paint=pickHue([blue,"#406866","#82412c","#4b6c75"]);
 for(let side=0;side<4;side++){
   const width=side%2?d:w;
   const plane=group(g,0,0,0,side*pi/2);
   const wall=group(plane,0,0,(side%2?w:d)/2);
   const count=Math.max(1,Math.floor(width/2.8));
   for(let j=0;j<count;j++){
     const x=side?(j+.5)*width/count-width/2:w*.225;
     if(!side && (j||index%4===0||w<4.7))continue;
     const p=group(wall,x,h>4.8?3.55:2.32,.015);
     box(p,"#392923",0,0,0,1.03,1.22,.07);
     for(const k of [-1,1]){
       box(p,lime,k*.555,0,.024,.098,1.3,.159);
       box(p,timber,k*.22,0,.049,.051,1.21,.05);
       const hinge=group(p,k*.59,0,.123,k*(-.19-random()*.49));
       for(let i=0;i<4;i++)box(hinge,paint,k*(.063+i*.115),0,0,.108,1.15,.07);
       for(const a of [-1,1])box(hinge,timber,k*.244,.388*a,.04,.475,.065,.056);
     }
     box(p,"#c9a57c",0,.635,.08,1.32,.11,.27);
     box(p,lime,0,-.63,.091,1.36,.131,.36);
     if((index+j+side)%3===0){
       box(p,rust,0,-.444,.195,.93,.278,.25);
       blossom(p,0,-.315,.202,.52);
     }
   }
   if(side%2===0){
     for(let x=-w/2+.2;x<w/2;x+=.58)box(wall,timber,x,h-.195,.145,.128,.175,.41);
     box(wall,timber,0,h-.088,.095,w+.23,.113,.258);
   }
   // Worn rendering at the base of the walls and exposed brick beneath.
   for(let j=0;j<width*1.9;j++){
     const u=(random()-.5)*(width-.5),y=.38+random()*.53;
     box(wall,pickHue(["#a75037","#bb6744","#be7551"]),u,y,.025,.09+random()*.27,.043+random()*.117,.005+j*.00042);
   }
 }
 const door=group(g,-Math.min(.195*w,w/2-1.36),0,d/2);
 for(const a of [-1,1]){
   for(const y of [.83,2.46]){
     box(door,"#493932",.602*a,y,.171,.544,.069,.03);
     for(const x of [.43,.79])egg(door,gilt,x*a,y,.193,.034);
   }
   cylinder(door,"#4e3120",a*.196,1.552,.162,.128,.028,.128,12).rotation.x=pi/2;
   for(let k=0;k<9;k++){
     const pt=i=>[a*.196+.082*sin(i*tau/9),1.47+.101*cos(i*tau/9),.241];
     rod(door,gilt,pt(k),pt(k+1),.016,.016,4);
   }
 }
 box(door,paint,0,3.08,.36,2.12,.113,.042);
 box(door,gilt,0,3.08,.397,.173,.173,.04).rotation.z=pi/4;
 if(index%3===1){
   const p=group(g,w*.41,0,d*.5+.27);
   line(p,timber,[[0,0,0],[-.17,1.6,0],[0,2.8,0],[-.48,h-.36,0],[-2.35,h-.42,0]],.056,.018,5);
   for(let j=0;j<7;j++)blossom(p,-.41*j,h-.75-.42*sin(j*.8),0,.61);
 }
}

// A stitched canvas canopy with a catenary seam and a scalloped valance.
export function canopy(g,colour){
 for(let i=-5;i<=5;i++){
   const x=i*.311,c=i%2?colour:"#ffe3b8",cloth=[];
   const point=(a,j)=>[x+a*.1555,2.74-Math.abs(j)*.082-.084*sin(Math.abs(j)*pi/5),j*.2];
   const quad=(a,b,c,d)=>cloth.push(a,b,c,a,c,d);
   for(let j=-5;j<5;j++)quad(point(-1,j),point(1,j),point(1,j+1),point(-1,j+1));
   for(let j=0;j<6;j++){
     const hem=k=>[x+.1555*(k/3-1),2.123-.109*sin(k*pi/6),1.016];
     const edge=k=>[x+.1555*(k/3-1),2.33,1];
     quad(edge(j),edge(j+1),hem(j+1),hem(j));
     rod(g,"#efb767",hem(j),hem(j+1),.009,.009,4);
   }
   faces(g,c,cloth);
 }
 for(const a of [-1,1]){
   rod(g,timber,[-1.76,2.29,a*.982],[1.76,2.29,a*.982],.04);
   for(const b of [-1,1]){
     rod(g,timber,[1.426*a,2.24,.661*b],[1.68*a,2.29,.977*b],.037);
     for(let i=0;i<3;i++)cylinder(g,"#d9aa68",1.43*a,2.15+.034*i,.658*b,.066,.026,.066,8);
   }
 }
}
export function barrel(g,x,z,scale=1){
 const p=group(g,x,0,z);p.scale.setScalar(scale);
 const at=(a,r,y)=>[r*sin(a),y,r*cos(a)];
 for(let i=0;i<14;i++){
  const a=i*tau/14,b=a+.438;
  const quad=(r,y,s,v)=>[at(a,r,y),at(b,r,y),at(b,s,v),at(b,s,v),at(a,s,v),at(a,r,y)];
  faces(p,pickHue(["#97572c","#b37239","#c8884e"]),[...quad(.365,0,.43,.52),...quad(.43,.52,.365,1.04)]);
 }
 cylinder(p,timber,0,.52,0,.354,1.024,.354,14);
 for(const h of [.093,.31,.77,.967])cylinder(p,"#484345",0,h,0,.384+.124*Math.min(h,1.04-h),.065,undefined,14);
 for(let j=-2;j<=2;j++)box(p,"#b57b44",0,1.04,j*.124,Math.sqrt(.47-(j*.25)**2),.021,.116);
}
export function coil(g,x,y,z,r){
 for(let j=0;j<3;j++){
  const points=Array.from({length:19},(_,i)=>[x+sin(i*tau/18)*r,y+j*.036,z+cos(i*tau/18)*r]);
  line(g,"#d3a161",points,.024,.023,5);
 }
}


export function column(g,x,z,h=3.31){
 const p=group(g,x,0,z);
 for(const [y,r,t,c] of [[.12,.419,.24,"#d6ad7c"],[.29,.363,.104,lime],[.393,.315,.12,blue],[h-.31,.299,.144,blue],[h-.18,.371,.096,lime],[h-.067,.424,.127,"#d2a46c"]])box(p,c,0,y,0,r*2,t,r*2);
 cylinder(p,"#d7bc93",0,h/2,0,.273,h-.544,.231,14);
 for(let j=0;j<12;j++){
   const a=j*tau/12;
   rod(p,lime,[.264*sin(a),.45,.264*cos(a)],[.233*sin(a),h-.39,.233*cos(a)],.037,.031,5);
 }
 for(const y of [.49,h-.456])cylinder(p,gilt,0,y,0,.313,.043);
}
export function standard(g,sign){
 const p=group(g,0,0,0,-sign*.36);
 cylinder(p,"#ad8d65",0,.15,0,.265,.3,.205,8);
 cylinder(p,timber,0,1.745,0,.052,3.46,.044,8);
 egg(p,gilt,0,3.527,0,.093,.158,.093);
 rod(p,gilt,[-.077*sign,3.29,0],[1.08*sign,3.29,0],.039);
 for(let j=0;j<8;j++){
   const at=(i,y)=>[sign*(.119+.111*i),3.308-y,.044*cos(i*pi/2)];
   const a=at(j,0),b=at(j+1,0),c=at(j,1.61-Math.abs(4-j)*.082),d=at(j+1,1.61-Math.abs(3-j)*.082);
   faces(p,j%2?"#235985":"#21547f",[a,b,c,c,b,d]);
   for(const [q,r] of [[a,b],[c,d]])rod(p,gilt,q,r,.019,.019,4);
 }
 const emblem=group(p,sign*.56,2.56,0);
 for(const side of [-1,1]){
   box(emblem,"#ffdb80",0,0,side*.055,.166,.166,.021).rotation.z=pi/4;
   for(const k of [-1,1])for(let j=0;j<3;j++)egg(emblem,"#ffe19e",k*(.161+.035*j),.02+j*.073,side*.061,.132,.035,.016).rotation.z=k*.36;
 }
}
export function garden(g,rx,rz){
 const s=sprays(g);
 for(let i=0;i<110;i++){
   const a=random()*tau,d=Math.sqrt(random()),x=rx*d*sin(a),z=rz*d*cos(a);
   if(i%3===0)egg(g,pickHue(["#b29b77","#ccb994","#bda983"]),x,.032,z,.096,.082,.15);
   else for(let k=0;k<8;k++)s.leaf(x,0,z,k*2.4,.087+random()*.18,.046,.128+random()*.25,pickHue(["#9da043","#997f2c","#c6b448","#758031"]));
 }
 s.finish();
}
export function sanctuary(g){
 for(const x of [-3.33,-1.995,-.663,.663,1.995,3.33])column(g,x,0,4.07);
 box(g,blue,0,4.19,0,7.97,.239,.88);
 for(let i=-11;i<=11;i++)box(g,lime,.34*i,4.19,.464,.089,.248,.12);
 box(g,lime,0,4.426,0,8.24,.23,.99);
 for(let k of [-1,1]){
   faces(g,"#b6593c",[[-4,4.53,.39*k],[4,4.53,.39*k],[0,5.76,.39*k]]);
   for(const side of [-1,1])rod(g,lime,[0,5.78,k*.425],[4.14*side,4.487,k*.425],.138,.133,8);
 }
 for(let i=-2;i<=2;i++)egg(g,gilt,i*.85,4.882,.404,.214,i===0?.286:.163,.065,true);
}
