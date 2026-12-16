import * as T from "three";
import {mesh,dice,tau} from "./shapes.mjs";
import {quay,roads} from "./town.mjs";

// One baked albedo atlas. Stone edges, road wear and soil are painted
// together, without stacked decals or thousands of individual tile meshes.
export function pave(scene){
 const {west,east,north,south}=quay;
 const w=east-west,h=south-north,px=52;
 const canvas=document.createElement("canvas");
 canvas.width=w*px;canvas.height=h*px;
 const c=canvas.getContext("2d"),rnd=dice(774),pick=a=>a[Math.floor(rnd()*a.length)];
 c.scale(px,px);c.translate(-west,-north);
 c.fillStyle="#b79570";c.fillRect(west,north,w,h);
 for(let row=0;row<56;row++){
   const y=north+row*.75;
   for(let x=west-rnd();x<east;){
     const width=.65+Math.floor(rnd()*5)*.18;
     const t=.038+rnd()*.086,r=x+width-.01,b=y+.74;
     const stone=new Path2D();
     stone.moveTo(x+t,y+.009);stone.lineTo(r-.052,y+.006);
     stone.lineTo(r,y+t*.42);stone.lineTo(r-.007,b-.054);
     stone.lineTo(r-.071,b);stone.lineTo(x+.049,b-.002);
     stone.lineTo(x+.008,b-t);stone.lineTo(x+.004,y+t);
     stone.closePath();
     c.fillStyle=pick(["#e1c095","#eccfa3","#ddbe96","#e7c9a3","#dbbb94","#debc98","#ebc69a"]);
     c.fill(stone);
     c.save();c.clip(stone);
     c.fillStyle="#fff4d496";c.fillRect(x,y,width,.023);
     c.fillStyle="#6f43242b";c.fillRect(x,b-.018,width,.04);
     c.fillStyle="#fff9e723";c.fillRect(x,y,.033,.75);
     for(let j=0;j<9;j++){
       c.fillStyle=j%3?"#8d623414":"#f9ebc742";
       c.fillRect(x+rnd()*width,y+rnd()*.75,rnd()*.087,.016+rnd()*.026);
     }
     if(rnd()<.09){
       c.beginPath();c.moveTo(x,y+.39);c.lineTo(x+.21,y+.3);
       c.lineTo(x+.24,y+.17);c.lineTo(x+.45,y);
       c.strokeStyle="#86613e89";c.lineWidth=.012;c.stroke();
     }
     c.restore();
     x+=width;
   }
 }
 c.lineJoin=c.lineCap="round";
 for(const road of roads){
   c.beginPath();
   for(const p of road)c.lineTo(...p);
   for(const [width,color] of [[2.68,"#ae653839"],[2.47,"#fff4c26b"],[2.29,"#9a5a3345"],[2.13,"#fff3ce80"]]){
    c.lineWidth=width;c.strokeStyle=color;c.stroke();
   }
 }
 // The dolphin court is identified by its blue stone and terracotta rings.
 for(const [x,z,r] of [[14.5,0,3.41],[2.189,1.484,2.06],[14.5,-15.3,3.01]]){
   c.beginPath();c.arc(x,z,r,0,tau);
   c.fillStyle="#e9d5b27d";c.fill();
   for(const [d,color] of [[.31,"#eee0bbb0"],[.217,"#9c4b36a8"],[.144,"#ebd2a4"],[.1,"#427074bd"]]){
     c.lineWidth=d;c.strokeStyle=color;c.stroke();
   }
   c.setLineDash([.019,.114]);c.lineWidth=.276;c.strokeStyle="#efddbea8";c.stroke();c.setLineDash([]);
 }
 const dust=(x,z,r,color)=>{
   const grad=c.createRadialGradient(x,z,0,x,z,r);grad.addColorStop(0,color);grad.addColorStop(1,"transparent");
   c.fillStyle=grad;c.fillRect(x-r,z-r,2*r,2*r);
 };
 for(let i=0;i<160;i++)dust(west+w*rnd(),north+h*rnd(),.55+rnd()*2,i%3?"#a9794928":"#fff0c476");
 for(const [x,z,rx,rz] of [[-2,-15,3.65,7.8],[-1.72,13.95,3.84,7],[29.5,17,4,5],[30,-20,5,3],[14.5,-21,4,3.5]]){
   c.save();c.translate(x,z);c.scale(rx,rz);
   dust(0,0,1.26,"#9d9148");
   for(let j=0;j<420;j++){
    const a=rnd()*tau,r=rnd()**.6;
    dust(Math.cos(a)*r,Math.sin(a)*r,.064+rnd()*.154,pick(["#87904ece","#b8985ac6","#c9ad68dd","#9e994cca"]));
   }
   c.restore();
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const m=mesh(scene,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.99}),(west+east)/2,0,(north+south)/2);
 m.rotation.x=-Math.PI/2;m.castShadow=false;
 return m;
}
