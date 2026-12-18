(()=>{var Kd=0,Fu=1,tp=2;var Bu=1,mh=2,is=3,Ms=0,Cn=1,we=2,Cs=0,qr=1,Sl=2,Ou=3,zu=4,ep=5,lr=100,np=101,ip=102,sp=103,rp=104,op=200,ap=201,lp=202,cp=203,Wc=204,Xc=205,hp=206,up=207,fp=208,dp=209,pp=210,mp=211,gp=212,xp=213,yp=214,gh=0,xh=1,yh=2,Yr=3,_h=4,vh=5,bh=6,Mh=7,Vu=0,_p=1,vp=2,Rs=0,bp=1,Mp=2,Sp=3,wp=4,Tp=5,Ap=6,Ep=7;var Hu=300,Kr=301,to=302,Sh=303,wh=304,wl=306,es=1e3,or=1001,qc=1002,Kn=1003,Cp=1004;var Tl=1005;var An=1006,Th=1007;var Ti=1008,Gu=1008,Vi=1009,Wu=1010,Xu=1011,oa=1012,Ah=1013,pr=1014,Hi=1015,mr=1016,Eh=1017,Ch=1018,aa=1020,qu=35902,Yu=35899,Zu=1021,ju=1022,Ai=1023,jo=1026,la=1027,ca=1028,Rh=1029,Ju=1030,Ih=1031;var Ph=1033,Al=33776,El=33777,Cl=33778,Rl=33779,Lh=35840,Dh=35841,kh=35842,Uh=35843,Nh=36196,Fh=37492,Bh=37496,Oh=37808,zh=37809,Vh=37810,Hh=37811,Gh=37812,Wh=37813,Xh=37814,qh=37815,Yh=37816,Zh=37817,jh=37818,Jh=37819,Qh=37820,$h=37821,Kh=36492,t0=36494,e0=36495,n0=36283,i0=36284,s0=36285,r0=36286;var nl=2300,Yc=2301,Gc=2302,Cu=2400,Ru=2401,Iu=2402;var Rp=3200,o0=3201;var Qu=0,Ip=1,Is="",Je="srgb",Zr="srgb-linear",il="linear",De="srgb";var Xr=7680;var Pu=519,Pp=512,Lp=513,Dp=514,$u=515,kp=516,Up=517,Np=518,Fp=519,Zc=35044,Il=35048;var Ku="300 es",Ui=2e3,sl=2001;var Ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nu=Math.PI/180,jc=180/Math.PI;function ar(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function ye(n,t,e){return Math.max(t,Math.min(e,n))}function r2(n,t){return(n%t+t)%t}function iu(n,t,e){return(1-e)*n+e*t}function ts(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Fe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var le=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ws=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=g;return}if(u!==g||c!==d||l!==f||h!==m){let x=1-a,p=c*d+l*f+h*m+u*g,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let b=Math.sqrt(v),M=Math.atan2(b,p*_);x=Math.sin(x*M)/b,a=Math.sin(a*M)/b}let y=a*_;if(c=c*x+d*y,l=l*x+f*y,h=h*x+m*y,u=u*x+g*y,x===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Td.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return su.copy(this).projectOnVector(t),this.sub(su)}reflect(t){return this.sub(su.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new H,Td=new ws,he=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],g=s[0],x=s[3],p=s[6],_=s[1],v=s[4],y=s[7],b=s[2],M=s[5],T=s[8];return r[0]=o*g+a*_+c*b,r[3]=o*x+a*v+c*M,r[6]=o*p+a*y+c*T,r[1]=l*g+h*_+u*b,r[4]=l*x+h*v+u*M,r[7]=l*p+h*y+u*T,r[2]=d*g+f*_+m*b,r[5]=d*x+f*v+m*M,r[8]=d*p+f*y+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*l-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(i*c-l*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ru.makeScale(t,e)),this}rotate(t){return this.premultiply(ru.makeRotation(-t)),this}translate(t,e){return this.premultiply(ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ru=new he;function tf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function rl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bp(){let n=rl("canvas");return n.style.display="block",n}var Ad={};function Jo(n){n in Ad||(Ad[n]=!0,console.warn(n))}function Op(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ed=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o2(){let n={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(s.r=Zo(s.r),s.g=Zo(s.g),s.b=Zo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?il:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Jo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Jo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zr]:{primaries:t,whitePoint:i,transfer:il,toXYZ:Ed,fromXYZ:Cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:i,transfer:De,toXYZ:Ed,fromXYZ:Cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),n}var be=o2();function bs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Po,Jc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Po===void 0&&(Po=rl("canvas")),Po.width=t.width,Po.height=t.height;let s=Po.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Po}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=rl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(bs(e[i]/255)*255):e[i]=bs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},a2=0,Qo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a2++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ou(s[o].image)):r.push(ou(s[o]))}else r=ou(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ou(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var l2=0,au=new H,Wn=class n extends Ss{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=or,s=or,r=An,o=Ti,a=Ai,c=Vi,l=n.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=ar(),this.name="",this.source=new Qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case or:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case or:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Hu;Wn.DEFAULT_ANISOTROPY=1;var _e=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(f+1)/2,b=(p+1)/2,M=(h+d)/4,T=(u+g)/4,A=(m+x)/4;return v>y&&v>b?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=T/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=A/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=T/r,s=A/r),this.set(i,s,r,e),this}let _=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qc=class extends Ss{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Wn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Qc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ol=class extends Wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends Wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_c.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_c.copy(i.boundingBox)),_c.applyMatrix4(t.matrixWorld),this.union(_c)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qa),vc.subVectors(this.max,qa),Lo.subVectors(t.a,qa),Do.subVectors(t.b,qa),ko.subVectors(t.c,qa),tr.subVectors(Do,Lo),er.subVectors(ko,Do),Vr.subVectors(Lo,ko);let e=[0,-tr.z,tr.y,0,-er.z,er.y,0,-Vr.z,Vr.y,tr.z,0,-tr.x,er.z,0,-er.x,Vr.z,0,-Vr.x,-tr.y,tr.x,0,-er.y,er.x,0,-Vr.y,Vr.x,0];return!lu(e,Lo,Do,ko,vc)||(e=[1,0,0,0,1,0,0,0,1],!lu(e,Lo,Do,ko,vc))?!1:(bc.crossVectors(tr,er),e=[bc.x,bc.y,bc.z],lu(e,Lo,Do,ko,vc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ps),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ps=[new H,new H,new H,new H,new H,new H,new H,new H],Li=new H,_c=new ti,Lo=new H,Do=new H,ko=new H,tr=new H,er=new H,Vr=new H,qa=new H,vc=new H,bc=new H,Hr=new H;function lu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Hr.fromArray(n,r);let a=s.x*Math.abs(Hr.x)+s.y*Math.abs(Hr.y)+s.z*Math.abs(Hr.z),c=t.dot(Hr),l=e.dot(Hr),h=i.dot(Hr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var c2=new ti,Ya=new H,cu=new H,Ni=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):c2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ya.subVectors(t,this.center);let e=Ya.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ya,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ya.copy(t.center).add(cu)),this.expandByPoint(Ya.copy(t.center).sub(cu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ms=new H,hu=new H,Mc=new H,nr=new H,uu=new H,Sc=new H,fu=new H,$o=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ms)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ms.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ms.copy(this.origin).addScaledVector(this.direction,e),ms.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){hu.copy(t).add(e).multiplyScalar(.5),Mc.copy(e).sub(t).normalize(),nr.copy(this.origin).sub(hu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Mc),a=nr.dot(this.direction),c=-nr.dot(Mc),l=nr.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hu).addScaledVector(Mc,d),f}intersectSphere(t,e){ms.subVectors(t.center,this.origin);let i=ms.dot(this.direction),s=ms.dot(ms)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ms)!==null}intersectTriangle(t,e,i,s,r){uu.subVectors(e,t),Sc.subVectors(i,t),fu.crossVectors(uu,Sc);let o=this.direction.dot(fu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;nr.subVectors(this.origin,t);let c=a*this.direction.dot(Sc.crossVectors(nr,Sc));if(c<0)return null;let l=a*this.direction.dot(uu.cross(nr));if(l<0||c+l>o)return null;let h=-a*nr.dot(fu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,d,f,m,g,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,f,m,g,x)}set(t,e,i,s,r,o,a,c,l,h,u,d,f,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Uo.setFromMatrixColumn(t,0).length(),r=1/Uo.setFromMatrixColumn(t,1).length(),o=1/Uo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-g*l,e[9]=-a*c,e[2]=g-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,g=l*u;e[0]=d+g*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,g=l*u;e[0]=d-g*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,g=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,g=a*l;e[0]=c*h,e[4]=g-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(h2,t,u2)}lookAt(t,e,i){let s=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),ir.crossVectors(i,ci),ir.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),ir.crossVectors(i,ci)),ir.normalize(),wc.crossVectors(ci,ir),s[0]=ir.x,s[4]=wc.x,s[8]=ci.x,s[1]=ir.y,s[5]=wc.y,s[9]=ci.y,s[2]=ir.z,s[6]=wc.z,s[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],g=i[6],x=i[10],p=i[14],_=i[3],v=i[7],y=i[11],b=i[15],M=s[0],T=s[4],A=s[8],w=s[12],S=s[1],C=s[5],R=s[9],U=s[13],N=s[2],B=s[6],k=s[10],Q=s[14],O=s[3],rt=s[7],K=s[11],ct=s[15];return r[0]=o*M+a*S+c*N+l*O,r[4]=o*T+a*C+c*B+l*rt,r[8]=o*A+a*R+c*k+l*K,r[12]=o*w+a*U+c*Q+l*ct,r[1]=h*M+u*S+d*N+f*O,r[5]=h*T+u*C+d*B+f*rt,r[9]=h*A+u*R+d*k+f*K,r[13]=h*w+u*U+d*Q+f*ct,r[2]=m*M+g*S+x*N+p*O,r[6]=m*T+g*C+x*B+p*rt,r[10]=m*A+g*R+x*k+p*K,r[14]=m*w+g*U+x*Q+p*ct,r[3]=_*M+v*S+y*N+b*O,r[7]=_*T+v*C+y*B+b*rt,r[11]=_*A+v*R+y*k+b*K,r[15]=_*w+v*U+y*Q+b*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+g*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+x*(+e*l*u-e*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],g=t[13],x=t[14],p=t[15],_=u*x*l-g*d*l+g*c*f-a*x*f-u*c*p+a*d*p,v=m*d*l-h*x*l-m*c*f+o*x*f+h*c*p-o*d*p,y=h*g*l-m*u*l+m*a*f-o*g*f-h*a*p+o*u*p,b=m*u*c-h*g*c-m*a*d+o*g*d+h*a*x-o*u*x,M=e*_+i*v+s*y+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=_*T,t[1]=(g*d*r-u*x*r-g*s*f+i*x*f+u*s*p-i*d*p)*T,t[2]=(a*x*r-g*c*r+g*s*l-i*x*l-a*s*p+i*c*p)*T,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*T,t[4]=v*T,t[5]=(h*x*r-m*d*r+m*s*f-e*x*f-h*s*p+e*d*p)*T,t[6]=(m*c*r-o*x*r-m*s*l+e*x*l+o*s*p-e*c*p)*T,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*T,t[8]=y*T,t[9]=(m*u*r-h*g*r-m*i*f+e*g*f+h*i*p-e*u*p)*T,t[10]=(o*g*r-m*a*r+m*i*l-e*g*l-o*i*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*f-e*a*f)*T,t[12]=b*T,t[13]=(h*g*s-m*u*s+m*i*d-e*g*d-h*i*x+e*u*x)*T,t[14]=(m*a*s-o*g*s-m*i*c+e*g*c+o*i*x-e*a*x)*T,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*d+e*a*d)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,g=o*h,x=o*u,p=a*u,_=c*l,v=c*h,y=c*u,b=i.x,M=i.y,T=i.z;return s[0]=(1-(g+p))*b,s[1]=(f+y)*b,s[2]=(m-v)*b,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+p))*M,s[6]=(x+_)*M,s[7]=0,s[8]=(m+v)*T,s[9]=(x-_)*T,s[10]=(1-(d+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Uo.set(s[0],s[1],s[2]).length(),o=Uo.set(s[4],s[5],s[6]).length(),a=Uo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Di.copy(this);let l=1/r,h=1/o,u=1/a;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,e.setFromRotationMatrix(Di),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ui,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),m,g;if(c)m=r/(o-r),g=o*r/(o-r);else if(a===Ui)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===sl)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ui,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),m,g;if(c)m=1/(o-r),g=o/(o-r);else if(a===Ui)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===sl)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Uo=new H,Di=new ge,h2=new H(0,0,0),u2=new H(1,1,1),ir=new H,wc=new H,ci=new H,Rd=new ge,Id=new ws,Fi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Id.setFromEuler(this),this.setFromQuaternion(Id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Ko=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},f2=0,Pd=new H,No=new ws,gs=new ge,Tc=new H,Za=new H,d2=new H,p2=new ws,Ld=new H(1,0,0),Dd=new H(0,1,0),kd=new H(0,0,1),Ud={type:"added"},m2={type:"removed"},Fo={type:"childadded",child:null},du={type:"childremoved",child:null},vn=class n extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f2++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new Fi,i=new ws,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new he}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return No.setFromAxisAngle(t,e),this.quaternion.multiply(No),this}rotateOnWorldAxis(t,e){return No.setFromAxisAngle(t,e),this.quaternion.premultiply(No),this}rotateX(t){return this.rotateOnAxis(Ld,t)}rotateY(t){return this.rotateOnAxis(Dd,t)}rotateZ(t){return this.rotateOnAxis(kd,t)}translateOnAxis(t,e){return Pd.copy(t).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ld,t)}translateY(t){return this.translateOnAxis(Dd,t)}translateZ(t){return this.translateOnAxis(kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Tc.copy(t):Tc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(Za,Tc,this.up):gs.lookAt(Tc,Za,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),No.setFromRotationMatrix(gs),this.quaternion.premultiply(No.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ud),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(m2),du.child=t,this.dispatchEvent(du),du.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ud),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,t,d2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,p2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};vn.DEFAULT_UP=new H(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ki=new H,xs=new H,pu=new H,ys=new H,Bo=new H,Oo=new H,Nd=new H,mu=new H,gu=new H,xu=new H,yu=new _e,_u=new _e,vu=new _e,_s=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ki.subVectors(t,e),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ki.subVectors(s,e),xs.subVectors(i,e),pu.subVectors(t,e);let o=ki.dot(ki),a=ki.dot(xs),c=ki.dot(pu),l=xs.dot(xs),h=xs.dot(pu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ys)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ys.x),c.addScaledVector(o,ys.y),c.addScaledVector(a,ys.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return yu.setScalar(0),_u.setScalar(0),vu.setScalar(0),yu.fromBufferAttribute(t,e),_u.fromBufferAttribute(t,i),vu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yu,r.x),o.addScaledVector(_u,r.y),o.addScaledVector(vu,r.z),o}static isFrontFacing(t,e,i,s){return ki.subVectors(i,e),xs.subVectors(t,e),ki.cross(xs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),ki.cross(xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Bo.subVectors(s,i),Oo.subVectors(r,i),mu.subVectors(t,i);let c=Bo.dot(mu),l=Oo.dot(mu);if(c<=0&&l<=0)return e.copy(i);gu.subVectors(t,s);let h=Bo.dot(gu),u=Oo.dot(gu);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Bo,o);xu.subVectors(t,r);let f=Bo.dot(xu),m=Oo.dot(xu);if(m>=0&&f<=m)return e.copy(r);let g=f*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(Oo,a);let x=h*m-f*u;if(x<=0&&u-h>=0&&f-m>=0)return Nd.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Nd,a);let p=1/(x+g+d);return o=g*p,a=d*p,e.copy(i).addScaledVector(Bo,o).addScaledVector(Oo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},Ac={h:0,s:0,l:0};function bu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=r2(t,1),e=ye(e,0,1),i=ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=bu(o,r,t+1/3),this.g=bu(o,r,t),this.b=bu(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=zp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=Zo(t.r),this.g=Zo(t.g),this.b=Zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return be.workingToColorSpace(Dn.copy(this),t),Math.round(ye(Dn.r*255,0,255))*65536+Math.round(ye(Dn.g*255,0,255))*256+Math.round(ye(Dn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Dn.copy(this),e);let i=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Je){be.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,i=Dn.g,s=Dn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(sr),this.setHSL(sr.h+t,sr.s+e,sr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(sr),t.getHSL(Ac);let i=iu(sr.h,Ac.h,e),s=iu(sr.s,Ac.s,e),r=iu(sr.l,Ac.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Vt;Vt.NAMES=zp;var g2=0,Bi=class extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g2++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=qr,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(i.blending=this.blending),this.side!==Ms&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wc&&(i.blendSrc=this.blendSrc),this.blendDst!==Xc&&(i.blendDst=this.blendDst),this.blendEquation!==lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ae=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ln=new H,Ec=new le,x2=0,Qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zc,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ec.fromBufferAttribute(this,e),Ec.applyMatrix3(t),this.setXY(e,Ec.x,Ec.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ts(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Fe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zc&&(t.usage=this.usage),t}};var al=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ll=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},y2=0,Si=new ge,Mu=new vn,zo=new H,hi=new ti,ja=new ti,_n=new H,ve=class n extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y2++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tf(t)?ll:al)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new he().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,i){return Si.makeTranslation(t,e,i),this.applyMatrix4(Si),this}scale(t,e,i){return Si.makeScale(t,e,i),this.applyMatrix4(Si),this}lookAt(t){return Mu.lookAt(t),Mu.updateMatrix(),this.applyMatrix4(Mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zo).negate(),this.translate(zo.x,zo.y,zo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ja.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(hi.min,ja.min),hi.expandByPoint(_n),_n.addVectors(hi.max,ja.max),hi.expandByPoint(_n)):(hi.expandByPoint(ja.min),hi.expandByPoint(ja.max))}hi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(_n));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)_n.fromBufferAttribute(a,l),c&&(zo.fromBufferAttribute(t,l),_n.add(zo)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new H,c[A]=new H;let l=new H,h=new H,u=new H,d=new le,f=new le,m=new le,g=new H,x=new H;function p(A,w,S){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),a[A].add(g),a[w].add(g),a[S].add(g),c[A].add(x),c[w].add(x),c[S].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,w=_.length;A<w;++A){let S=_[A],C=S.start,R=S.count;for(let U=C,N=C+R;U<N;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let v=new H,y=new H,b=new H,M=new H;function T(A){b.fromBufferAttribute(s,A),M.copy(b);let w=a[A];v.copy(w),v.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(M,w);let C=y.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,C)}for(let A=0,w=_.length;A<w;++A){let S=_[A],C=S.start,R=S.count;for(let U=C,N=C+R;U<N;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),g=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fd=new ge,Gr=new $o,Cc=new Ni,Bd=new H,Rc=new H,Ic=new H,Pc=new H,Su=new H,Lc=new H,Od=new H,Dc=new H,me=class extends vn{constructor(t=new ve,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Lc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Su.fromBufferAttribute(u,t),o?Lc.addScaledVector(Su,h):Lc.addScaledVector(Su.sub(e),h))}e.add(Lc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cc.copy(i.boundingSphere),Cc.applyMatrix4(r),Gr.copy(t.ray).recast(t.near),!(Cc.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(Cc,Bd)===null||Gr.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(Fd.copy(r).invert(),Gr.copy(t.ray).applyMatrix4(Fd),!(i.boundingBox!==null&&Gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=o[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let y=_,b=v;y<b;y+=3){let M=a.getX(y),T=a.getX(y+1),A=a.getX(y+2);s=kc(this,p,t,i,l,h,u,M,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let _=a.getX(x),v=a.getX(x+1),y=a.getX(x+2);s=kc(this,o,t,i,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=o[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let y=_,b=v;y<b;y+=3){let M=y,T=y+1,A=y+2;s=kc(this,p,t,i,l,h,u,M,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let _=x,v=x+1,y=x+2;s=kc(this,o,t,i,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function _2(n,t,e,i,s,r,o,a){let c;if(t.side===Cn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ms,a),c===null)return null;Dc.copy(a),Dc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Dc);return l<e.near||l>e.far?null:{distance:l,point:Dc.clone(),object:n}}function kc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Rc),n.getVertexPosition(c,Ic),n.getVertexPosition(l,Pc);let h=_2(n,t,e,i,Rc,Ic,Pc,Od);if(h){let u=new H;_s.getBarycoord(Od,Rc,Ic,Pc,u),s&&(h.uv=_s.getInterpolatedAttribute(s,a,c,l,u,new le)),r&&(h.uv1=_s.getInterpolatedAttribute(r,a,c,l,u,new le)),o&&(h.normal=_s.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};_s.getNormal(Rc,Ic,Pc,d.normal),h.face=d,h.barycoord=u}return h}var cr=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function m(g,x,p,_,v,y,b,M,T,A,w){let S=y/T,C=b/A,R=y/2,U=b/2,N=M/2,B=T+1,k=A+1,Q=0,O=0,rt=new H;for(let K=0;K<k;K++){let ct=K*C-U;for(let ut=0;ut<B;ut++){let Pt=ut*S-R;rt[g]=Pt*_,rt[x]=ct*v,rt[p]=N,l.push(rt.x,rt.y,rt.z),rt[g]=0,rt[x]=0,rt[p]=M>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(ut/T),u.push(1-K/A),Q+=1}}for(let K=0;K<A;K++)for(let ct=0;ct<T;ct++){let ut=d+ct+B*K,Pt=d+ct+B*(K+1),Y=d+(ct+1)+B*(K+1),J=d+(ct+1)+B*K;c.push(ut,Pt,J),c.push(Pt,Y,J),O+=6}a.addGroup(f,O,w),f+=O,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function eo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function kn(n){let t={};for(let e=0;e<n.length;e++){let i=eo(n[e]);for(let s in i)t[s]=i[s]}return t}function v2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ef(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var a0={clone:eo,merge:kn},b2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b2,this.fragmentShader=M2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=eo(t.uniforms),this.uniformsGroups=v2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},cl=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rr=new H,zd=new le,Vd=new le,mn=class extends cl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jc*2*Math.atan(Math.tan(nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rr.x,rr.y).multiplyScalar(-t/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rr.x,rr.y).multiplyScalar(-t/rr.z)}getViewSize(t,e){return this.getViewBounds(t,zd,Vd),e.subVectors(Vd,zd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vo=-90,Ho=1,Kc=class extends vn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Vo,Ho,t,e);s.layers=this.layers,this.add(s);let r=new mn(Vo,Ho,t,e);r.layers=this.layers,this.add(r);let o=new mn(Vo,Ho,t,e);o.layers=this.layers,this.add(o);let a=new mn(Vo,Ho,t,e);a.layers=this.layers,this.add(a);let c=new mn(Vo,Ho,t,e);c.layers=this.layers,this.add(c);let l=new mn(Vo,Ho,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},hl=class extends Wn{constructor(t=[],e=Kr,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},th=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new hl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cr(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Cs});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=An),new Kc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},vs=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},S2={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,i),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(S2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new vs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var ul=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},eh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zc,this.updateRanges=[],this.version=0,this.uuid=ar()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ar()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ar()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gn=new H,fl=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ts(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Fe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ts(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ts(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ts(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ts(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),s=Fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ea=class extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Go,Ja=new H,Wo=new H,Xo=new H,qo=new le,Qa=new le,Vp=new ge,Uc=new H,$a=new H,Nc=new H,Hd=new le,wu=new le,Gd=new le,dl=class extends vn{constructor(t=new ea){if(super(),this.isSprite=!0,this.type="Sprite",Go===void 0){Go=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new eh(e,5);Go.setIndex([0,1,2,0,2,3]),Go.setAttribute("position",new fl(i,3,0,!1)),Go.setAttribute("uv",new fl(i,2,3,!1))}this.geometry=Go,this.material=t,this.center=new le(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wo.setFromMatrixScale(this.matrixWorld),Vp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wo.multiplyScalar(-Xo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Fc(Uc.set(-.5,-.5,0),Xo,o,Wo,s,r),Fc($a.set(.5,-.5,0),Xo,o,Wo,s,r),Fc(Nc.set(.5,.5,0),Xo,o,Wo,s,r),Hd.set(0,0),wu.set(1,0),Gd.set(1,1);let a=t.ray.intersectTriangle(Uc,$a,Nc,!1,Ja);if(a===null&&(Fc($a.set(-.5,.5,0),Xo,o,Wo,s,r),wu.set(0,1),a=t.ray.intersectTriangle(Uc,Nc,$a,!1,Ja),a===null))return;let c=t.ray.origin.distanceTo(Ja);c<t.near||c>t.far||e.push({distance:c,point:Ja.clone(),uv:_s.getInterpolation(Ja,Uc,$a,Nc,Hd,wu,Gd,new le),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Fc(n,t,e,i,s,r){qo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Qa.x=r*qo.x-s*qo.y,Qa.y=s*qo.x+r*qo.y):Qa.copy(qo),n.copy(t),n.x+=Qa.x,n.y+=Qa.y,n.applyMatrix4(Vp)}var ns=class extends Wn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Kn,h=Kn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pl=class extends Qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yo=new ge,Wd=new ge,Bc=[],Xd=new ti,w2=new ge,Ka=new me,tl=new Ni,ml=class extends me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,w2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yo),Xd.copy(t.boundingBox).applyMatrix4(Yo),this.boundingBox.union(Xd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yo),tl.copy(t.boundingSphere).applyMatrix4(Yo),this.boundingSphere.union(tl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(i),t.ray.intersectsSphere(tl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yo),Wd.multiplyMatrices(i,Yo),Ka.matrixWorld=Wd,Ka.raycast(t,Bc);for(let o=0,a=Bc.length;o<a;o++){let c=Bc[o];c.instanceId=r,c.object=this,e.push(c)}Bc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ns(new Float32Array(s*this.count),s,this.count,ca,Hi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tu=new H,T2=new H,A2=new he,$n=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Tu.subVectors(i,e).cross(T2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Tu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||A2.getNormalMatrix(t),s=this.coplanarPoint(Tu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wr=new Ni,E2=new le(.5,.5),Oc=new H,na=class{constructor(t=new $n,e=new $n,i=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],g=r[9],x=r[10],p=r[11],_=r[12],v=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,f-h,p-m,b-_).normalize(),s[1].setComponents(l+o,f+h,p+m,b+_).normalize(),s[2].setComponents(l+a,f+u,p+g,b+v).normalize(),s[3].setComponents(l-a,f-u,p-g,b-v).normalize(),i)s[4].setComponents(c,d,x,y).normalize(),s[5].setComponents(l-c,f-d,p-x,b-y).normalize();else if(s[4].setComponents(l-c,f-d,p-x,b-y).normalize(),e===Ui)s[5].setComponents(l+c,f+d,p+x,b+y).normalize();else if(e===sl)s[5].setComponents(c,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(t){Wr.center.set(0,0,0);let e=E2.distanceTo(t.center);return Wr.radius=.7071067811865476+e,Wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Oc.x=s.normal.x>0?t.max.x:t.min.x,Oc.y=s.normal.y>0?t.max.y:t.min.y,Oc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jr=class extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qd=new ge,Lu=new $o,zc=new Ni,Vc=new H,hr=class extends vn{constructor(t=new ve,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zc.copy(i.boundingSphere),zc.applyMatrix4(s),zc.radius+=r,t.ray.intersectsSphere(zc)===!1)return;qd.copy(s).invert(),Lu.copy(t.ray).applyMatrix4(qd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,g=f;m<g;m++){let x=l.getX(m);Vc.fromBufferAttribute(u,x),Yd(Vc,x,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,g=f;m<g;m++)Vc.fromBufferAttribute(u,m),Yd(Vc,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yd(n,t,e,i,s,r,o){let a=Lu.distanceSqToPoint(n);if(a<e){let c=new H;Lu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var En=class extends Wn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},gl=class extends Wn{constructor(t,e,i=pr,s,r,o,a=Kn,c=Kn,l,h=jo,u=1){if(h!==jo&&h!==la)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xl=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Jr=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new H,h=new le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yl=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,g=[],x=i/2,p=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function _(){let y=new H,b=new H,M=0,T=(e-t)/i;for(let A=0;A<=r;A++){let w=[],S=A/r,C=S*(e-t)+t;for(let R=0;R<=s;R++){let U=R/s,N=U*c+a,B=Math.sin(N),k=Math.cos(N);b.x=C*B,b.y=-S*i+x,b.z=C*k,u.push(b.x,b.y,b.z),y.set(B,T,k).normalize(),d.push(y.x,y.y,y.z),f.push(U,1-S),w.push(m++)}g.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){let S=g[w][A],C=g[w+1][A],R=g[w+1][A+1],U=g[w][A+1];(t>0||w!==0)&&(h.push(S,C,U),M+=3),(e>0||w!==r-1)&&(h.push(C,R,U),M+=3)}l.addGroup(p,M,0),p+=M}function v(y){let b=m,M=new le,T=new H,A=0,w=y===!0?t:e,S=y===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,x*S,0),d.push(0,S,0),f.push(.5,.5),m++;let C=m;for(let R=0;R<=s;R++){let N=R/s*c+a,B=Math.cos(N),k=Math.sin(N);T.x=w*k,T.y=x*S,T.z=w*B,u.push(T.x,T.y,T.z),d.push(0,S,0),M.x=B*.5+.5,M.y=k*.5*S+.5,f.push(M.x,M.y),m++}for(let R=0;R<s;R++){let U=b+R,N=C+R;y===!0?h.push(N,N+1,U):h.push(N+1,N,U),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var nh=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new H,y=new H,b=new H;for(let M=0;M<e.length;M+=3)f(e[M+0],v),f(e[M+1],y),f(e[M+2],b),c(v,y,b,_)}function c(_,v,y,b){let M=b+1,T=[];for(let A=0;A<=M;A++){T[A]=[];let w=_.clone().lerp(y,A/M),S=v.clone().lerp(y,A/M),C=M-A;for(let R=0;R<=C;R++)R===0&&A===M?T[A][R]=w:T[A][R]=w.clone().lerp(S,R/C)}for(let A=0;A<M;A++)for(let w=0;w<2*(M-A)-1;w++){let S=Math.floor(w/2);w%2===0?(d(T[A][S+1]),d(T[A+1][S]),d(T[A][S])):(d(T[A][S+1]),d(T[A+1][S+1]),d(T[A+1][S]))}}function l(_){let v=new H;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new H;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=x(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(y,1-b)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],b=o[_+4],M=Math.max(v,y,b),T=Math.min(v,y,b);M>.9&&T<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let _=new H,v=new H,y=new H,b=new H,M=new le,T=new le,A=new le;for(let w=0,S=0;w<r.length;w+=9,S+=6){_.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),M.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),A.set(o[S+4],o[S+5]),b.copy(_).add(v).add(y).divideScalar(3);let C=x(b);g(M,S+0,_,C),g(T,S+2,v,C),g(A,S+4,y,C)}}function g(_,v,y,b){b<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=b/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ur=class n extends nh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var cn=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let _=p*d-o;for(let v=0;v<l;v++){let y=v*u-r;m.push(y,-_,0),g.push(0,0,1),x.push(v/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),b=_+1+l*(p+1),M=_+1+l*p;f.push(v,y,M),f.push(y,b,M)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(g,3)),this.setAttribute("uv",new ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Oi=class n extends ve{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new H,m=new le;for(let g=0;g<=s;g++){for(let x=0;x<=i;x++){let p=r+x/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<s;g++){let x=g*(i+1);for(let p=0;p<i;p++){let _=p+x,v=_,y=_+i+1,b=_+i+2,M=_+1;a.push(v,y,M),a.push(y,b,M)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qr=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,d=new H,f=[],m=[],g=[],x=[];for(let p=0;p<=i;p++){let _=[],v=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let M=b/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),x.push(M+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let v=h[p][_+1],y=h[p][_],b=h[p+1][_],M=h[p+1][_+1];(p!==0||o>0)&&f.push(v,y,M),(p!==i-1||c<Math.PI)&&f.push(y,b,M)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(g,3)),this.setAttribute("uv",new ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _l=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new H,u=new H,d=new H;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let g=m/s*r,x=f/i*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let g=(s+1)*f+m-1,x=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,_=(s+1)*f+m;o.push(g,x,_),o.push(x,p,_)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var vl=class extends Bi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Vt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var ei=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ia=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ih=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function C2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var $r=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sh=class extends $r{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ru:r=t,a=2*e-i;break;case Iu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ru:o=t,c=2*i-e;break;case Iu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),g=m*m,x=g*m,p=-d*x+2*d*g-d*m,_=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*m+1,v=(-1-f)*x+(1.5+f)*g+.5*m,y=f*x-f*g;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+_*o[l+b]+v*o[c+b]+y*o[u+b];return r}},rh=class extends $r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},oh=class extends $r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ui=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hc(e,this.TimeBufferType),this.values=Hc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Hc(t.times,Array),values:Hc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case nl:e=this.InterpolantFactoryMethodDiscrete;break;case Yc:e=this.InterpolantFactoryMethodLinear;break;case Gc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nl;case this.InterpolantFactoryMethodLinear:return Yc;case this.InterpolantFactoryMethodSmooth:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&C2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Gc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let g=e[u+m];if(g!==e[d+m]||g!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Yc;var fr=class extends ui{constructor(t,e,i){super(t,e,i)}};fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=nl;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var ah=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};ah.prototype.ValueTypeName="color";var lh=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};lh.prototype.ValueTypeName="number";var ch=class extends $r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ws.slerpFlat(r,0,o,l-a,o,l,c);return r}},bl=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ch(this.times,this.values,this.getValueSize(),t)}};bl.prototype.ValueTypeName="quaternion";bl.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends ui{constructor(t,e,i){super(t,e,i)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=nl;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};hh.prototype.ValueTypeName="vector";var uh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hp=new uh,fh=class{constructor(t){this.manager=t!==void 0?t:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};fh.DEFAULT_MATERIAL_NAME="__DEFAULT";var sa=class extends vn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},As=class extends sa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Au=new ge,Zd=new H,jd=new H,dh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Vi,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zd),jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jd),e.updateMatrixWorld(),Au.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Au)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Jd=new ge,el=new H,Eu=new H,Du=class extends dh{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),el.setFromMatrixPosition(t.matrixWorld),i.position.copy(el),Eu.copy(i.position),Eu.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Eu),i.updateMatrixWorld(),s.makeTranslation(-el.x,-el.y,-el.z),Jd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jd,i.coordinateSystem,i.reversedDepth)}},ra=class extends sa{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Du}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Es=class extends cl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ku=class extends dh{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zi=class extends sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new ku}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ph=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var nf="\\[\\]\\.:\\/",R2=new RegExp("["+nf+"]","g"),sf="[^"+nf+"]",I2="[^"+nf.replace("\\.","")+"]",P2=/((?:WC+[\/:])*)/.source.replace("WC",sf),L2=/(WCOD+)?/.source.replace("WCOD",I2),D2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),k2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),U2=new RegExp("^"+P2+L2+D2+k2+"$"),N2=["material","materials","bones","map"],Uu=class{constructor(t,e,i){let s=i||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(R2,"")}static parseTrackName(t){let e=U2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);N2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Uu;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VM=new Float32Array(1);var Qd=new ge,Ml=class{constructor(t,e,i=0,s=1/0){this.ray=new $o(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(t,e=!0,i=[]){return Nu(t,this,i,e),i.sort($d),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Nu(t[s],this,i,e);return i.sort($d),i}};function $d(n,t){return n.distance-t.distance}function Nu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Nu(r[o],t,e,!0)}}function rf(n,t,e,i){let s=F2(i);switch(e){case Zu:return n*t;case ca:return n*t/s.components*s.byteLength;case Rh:return n*t/s.components*s.byteLength;case Ju:return n*t*2/s.components*s.byteLength;case Ih:return n*t*2/s.components*s.byteLength;case ju:return n*t*3/s.components*s.byteLength;case Ai:return n*t*4/s.components*s.byteLength;case Ph:return n*t*4/s.components*s.byteLength;case Al:case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cl:case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dh:case Uh:return Math.max(n,16)*Math.max(t,8)/4;case Lh:case kh:return Math.max(n,8)*Math.max(t,8)/2;case Nh:case Fh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Bh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Vh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Hh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case qh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Yh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case jh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case $h:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Kh:case t0:case e0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case n0:case i0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case s0:case r0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F2(n){switch(n){case Vi:case Wu:return{byteLength:1,components:1};case oa:case Xu:case mr:return{byteLength:2,components:1};case Eh:case Ch:return{byteLength:2,components:4};case pr:case Ah:case Hi:return{byteLength:4,components:1};case qu:case Yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function fm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function O2(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let g=u[f];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var z2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V2=`#ifdef USE_ALPHAHASH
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
#endif`,H2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q2=`#ifdef USE_AOMAP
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
#endif`,Y2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z2=`#ifdef USE_BATCHING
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
#endif`,j2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K2=`#ifdef USE_IRIDESCENCE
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
#endif`,tx=`#ifdef USE_BUMPMAP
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cx=`#define PI 3.141592653589793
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
} // validated`,hx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ux=`vec3 transformedNormal = objectNormal;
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
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ex=`#ifdef USE_GRADIENTMAP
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
}`,Cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Px=`uniform bool receiveShadow;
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
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fx=`PhysicalMaterial material;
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
#endif`,Bx=`struct PhysicalMaterial {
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
}`,Ox=`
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jx=`#if defined( USE_POINTS_UV )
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
#endif`,Jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ty=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`#ifdef USE_MORPHTARGETS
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
#endif`,ny=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ay=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ly=`#ifdef USE_NORMALMAP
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
#endif`,cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,my=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,My=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wy=`float getShadowMask() {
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
}`,Ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ay=`#ifdef USE_SKINNING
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
#endif`,Ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cy=`#ifdef USE_SKINNING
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
#endif`,Ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dy=`#ifdef USE_TRANSMISSION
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
#endif`,ky=`#ifdef USE_TRANSMISSION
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zy=`uniform sampler2D t2D;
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`#include <common>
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
}`,qy=`#if DEPTH_PACKING == 3200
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
}`,Yy=`#define DISTANCE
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
}`,Zy=`#define DISTANCE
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
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`uniform float scale;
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
}`,$y=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,t3=`uniform vec3 diffuse;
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
}`,e3=`#define LAMBERT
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
}`,n3=`#define LAMBERT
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
}`,i3=`#define MATCAP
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
}`,s3=`#define MATCAP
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
}`,r3=`#define NORMAL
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
}`,o3=`#define NORMAL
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
}`,a3=`#define PHONG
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
}`,l3=`#define PHONG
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
}`,c3=`#define STANDARD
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
}`,h3=`#define STANDARD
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
}`,u3=`#define TOON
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
}`,f3=`#define TOON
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
}`,d3=`uniform float size;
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
}`,p3=`uniform vec3 diffuse;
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
}`,m3=`#include <common>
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
}`,g3=`uniform vec3 color;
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
}`,x3=`uniform float rotation;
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
}`,y3=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:z2,alphahash_pars_fragment:V2,alphamap_fragment:H2,alphamap_pars_fragment:G2,alphatest_fragment:W2,alphatest_pars_fragment:X2,aomap_fragment:q2,aomap_pars_fragment:Y2,batching_pars_vertex:Z2,batching_vertex:j2,begin_vertex:J2,beginnormal_vertex:Q2,bsdfs:$2,iridescence_fragment:K2,bumpmap_pars_fragment:tx,clipping_planes_fragment:ex,clipping_planes_pars_fragment:nx,clipping_planes_pars_vertex:ix,clipping_planes_vertex:sx,color_fragment:rx,color_pars_fragment:ox,color_pars_vertex:ax,color_vertex:lx,common:cx,cube_uv_reflection_fragment:hx,defaultnormal_vertex:ux,displacementmap_pars_vertex:fx,displacementmap_vertex:dx,emissivemap_fragment:px,emissivemap_pars_fragment:mx,colorspace_fragment:gx,colorspace_pars_fragment:xx,envmap_fragment:yx,envmap_common_pars_fragment:_x,envmap_pars_fragment:vx,envmap_pars_vertex:bx,envmap_physical_pars_fragment:Lx,envmap_vertex:Mx,fog_vertex:Sx,fog_pars_vertex:wx,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Ex,lightmap_pars_fragment:Cx,lights_lambert_fragment:Rx,lights_lambert_pars_fragment:Ix,lights_pars_begin:Px,lights_toon_fragment:Dx,lights_toon_pars_fragment:kx,lights_phong_fragment:Ux,lights_phong_pars_fragment:Nx,lights_physical_fragment:Fx,lights_physical_pars_fragment:Bx,lights_fragment_begin:Ox,lights_fragment_maps:zx,lights_fragment_end:Vx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Gx,logdepthbuf_pars_vertex:Wx,logdepthbuf_vertex:Xx,map_fragment:qx,map_pars_fragment:Yx,map_particle_fragment:Zx,map_particle_pars_fragment:jx,metalnessmap_fragment:Jx,metalnessmap_pars_fragment:Qx,morphinstance_vertex:$x,morphcolor_vertex:Kx,morphnormal_vertex:ty,morphtarget_pars_vertex:ey,morphtarget_vertex:ny,normal_fragment_begin:iy,normal_fragment_maps:sy,normal_pars_fragment:ry,normal_pars_vertex:oy,normal_vertex:ay,normalmap_pars_fragment:ly,clearcoat_normal_fragment_begin:cy,clearcoat_normal_fragment_maps:hy,clearcoat_pars_fragment:uy,iridescence_pars_fragment:fy,opaque_fragment:dy,packing:py,premultiplied_alpha_fragment:my,project_vertex:gy,dithering_fragment:xy,dithering_pars_fragment:yy,roughnessmap_fragment:_y,roughnessmap_pars_fragment:vy,shadowmap_pars_fragment:by,shadowmap_pars_vertex:My,shadowmap_vertex:Sy,shadowmask_pars_fragment:wy,skinbase_vertex:Ty,skinning_pars_vertex:Ay,skinning_vertex:Ey,skinnormal_vertex:Cy,specularmap_fragment:Ry,specularmap_pars_fragment:Iy,tonemapping_fragment:Py,tonemapping_pars_fragment:Ly,transmission_fragment:Dy,transmission_pars_fragment:ky,uv_pars_fragment:Uy,uv_pars_vertex:Ny,uv_vertex:Fy,worldpos_vertex:By,background_vert:Oy,background_frag:zy,backgroundCube_vert:Vy,backgroundCube_frag:Hy,cube_vert:Gy,cube_frag:Wy,depth_vert:Xy,depth_frag:qy,distanceRGBA_vert:Yy,distanceRGBA_frag:Zy,equirect_vert:jy,equirect_frag:Jy,linedashed_vert:Qy,linedashed_frag:$y,meshbasic_vert:Ky,meshbasic_frag:t3,meshlambert_vert:e3,meshlambert_frag:n3,meshmatcap_vert:i3,meshmatcap_frag:s3,meshnormal_vert:r3,meshnormal_frag:o3,meshphong_vert:a3,meshphong_frag:l3,meshphysical_vert:c3,meshphysical_frag:h3,meshtoon_vert:u3,meshtoon_frag:f3,points_vert:d3,points_frag:p3,shadow_vert:m3,shadow_frag:g3,sprite_vert:x3,sprite_frag:y3},Nt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ss={basic:{uniforms:kn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:kn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:kn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:kn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:kn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:kn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:kn([Nt.points,Nt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:kn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:kn([Nt.common,Nt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:kn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:kn([Nt.sprite,Nt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:kn([Nt.common,Nt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:kn([Nt.lights,Nt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};ss.physical={uniforms:kn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var l0={r:0,b:0,g:0},no=new Fi,_3=new ge;function v3(n,t,e,i,s,r,o){let a=new Vt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,b=m(v);b===null?p(a,c):b&&b.isColor&&(p(b,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,y){let b=m(y);b&&(b.isCubeTexture||b.mapping===wl)?(h===void 0&&(h=new me(new cr(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:eo(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),no.copy(y.backgroundRotation),no.x*=-1,no.y*=-1,no.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(no.y*=-1,no.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_3.makeRotationFromEuler(no)),h.material.toneMapped=be.getTransfer(b.colorSpace)!==De,(u!==b||d!==b.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new me(new cn(2,2),new bn({name:"BackgroundMaterial",uniforms:eo(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=be.getTransfer(b.colorSpace)!==De,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(l0,ef(n)),i.buffers.color.setClear(l0.r,l0.g,l0.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:g,addToRenderList:x,dispose:_}}function b3(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(S,C,R,U,N){let B=!1,k=u(U,R,C);r!==k&&(r=k,l(r.object)),B=f(S,U,R,N),B&&m(S,U,R,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(S,C,R,U),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,C,R){let U=R.wireframe===!0,N=i[S.id];N===void 0&&(N={},i[S.id]=N);let B=N[C.id];B===void 0&&(B={},N[C.id]=B);let k=B[U];return k===void 0&&(k=d(c()),B[U]=k),k}function d(S){let C=[],R=[],U=[];for(let N=0;N<e;N++)C[N]=0,R[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:U,object:S,attributes:{},index:null}}function f(S,C,R,U){let N=r.attributes,B=C.attributes,k=0,Q=R.getAttributes();for(let O in Q)if(Q[O].location>=0){let K=N[O],ct=B[O];if(ct===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(ct=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(ct=S.instanceColor)),K===void 0||K.attribute!==ct||ct&&K.data!==ct.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function m(S,C,R,U){let N={},B=C.attributes,k=0,Q=R.getAttributes();for(let O in Q)if(Q[O].location>=0){let K=B[O];K===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(K=S.instanceColor));let ct={};ct.attribute=K,K&&K.data&&(ct.data=K.data),N[O]=ct,k++}r.attributes=N,r.attributesNum=k,r.index=U}function g(){let S=r.newAttributes;for(let C=0,R=S.length;C<R;C++)S[C]=0}function x(S){p(S,0)}function p(S,C){let R=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;R[S]=1,U[S]===0&&(n.enableVertexAttribArray(S),U[S]=1),N[S]!==C&&(n.vertexAttribDivisor(S,C),N[S]=C)}function _(){let S=r.newAttributes,C=r.enabledAttributes;for(let R=0,U=C.length;R<U;R++)C[R]!==S[R]&&(n.disableVertexAttribArray(R),C[R]=0)}function v(S,C,R,U,N,B,k){k===!0?n.vertexAttribIPointer(S,C,R,N,B):n.vertexAttribPointer(S,C,R,U,N,B)}function y(S,C,R,U){g();let N=U.attributes,B=R.getAttributes(),k=C.defaultAttributeValues;for(let Q in B){let O=B[Q];if(O.location>=0){let rt=N[Q];if(rt===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),rt!==void 0){let K=rt.normalized,ct=rt.itemSize,ut=t.get(rt);if(ut===void 0)continue;let Pt=ut.buffer,Y=ut.type,J=ut.bytesPerElement,F=Y===n.INT||Y===n.UNSIGNED_INT||rt.gpuType===Ah;if(rt.isInterleavedBufferAttribute){let G=rt.data,dt=G.stride,vt=rt.offset;if(G.isInstancedInterleavedBuffer){for(let ht=0;ht<O.locationSize;ht++)p(O.location+ht,G.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ht=0;ht<O.locationSize;ht++)x(O.location+ht);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let ht=0;ht<O.locationSize;ht++)v(O.location+ht,ct/O.locationSize,Y,K,dt*J,(vt+ct/O.locationSize*ht)*J,F)}else{if(rt.isInstancedBufferAttribute){for(let G=0;G<O.locationSize;G++)p(O.location+G,rt.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let G=0;G<O.locationSize;G++)x(O.location+G);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let G=0;G<O.locationSize;G++)v(O.location+G,ct/O.locationSize,Y,K,ct*J,ct/O.locationSize*G*J,F)}}else if(k!==void 0){let K=k[Q];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(O.location,K);break;case 3:n.vertexAttrib3fv(O.location,K);break;case 4:n.vertexAttrib4fv(O.location,K);break;default:n.vertexAttrib1fv(O.location,K)}}}}_()}function b(){A();for(let S in i){let C=i[S];for(let R in C){let U=C[R];for(let N in U)h(U[N].object),delete U[N];delete C[R]}delete i[S]}}function M(S){if(i[S.id]===void 0)return;let C=i[S.id];for(let R in C){let U=C[R];for(let N in U)h(U[N].object),delete U[N];delete C[R]}delete i[S.id]}function T(S){for(let C in i){let R=i[C];if(R[S.id]===void 0)continue;let U=R[S.id];for(let N in U)h(U[N].object),delete U[N];delete R[S.id]}}function A(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function M3(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*d[g];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function S3(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Ai&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Vi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Hi&&!A)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:b,maxSamples:M}}function w3(n){let t=this,e=null,i=0,s=!1,r=!1,o=new $n,a=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):l();else{let _=r?0:i,v=_*4,y=p.clippingState||null;c.value=y,y=h(m,d,v,f);for(let b=0;b!==v;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let p=f+g*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let v=0,y=f;v!==g;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(x,y),x[y+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function T3(n){let t=new WeakMap;function e(o,a){return a===Sh?o.mapping=Kr:a===wh&&(o.mapping=to),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sh||a===wh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new th(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ua=4,Gp=[.125,.215,.35,.446,.526,.582],ro=20,of=new Es,Wp=new Vt,af=null,lf=0,cf=0,hf=!1,so=(1+Math.sqrt(5))/2,ha=1/so,Xp=[new H(-so,ha,0),new H(so,ha,0),new H(-ha,0,so),new H(ha,0,so),new H(0,so,-ha),new H(0,so,ha),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],A3=new H,u0=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=A3}=r;af=this._renderer.getRenderTarget(),lf=this._renderer.getActiveCubeFace(),cf=this._renderer.getActiveMipmapLevel(),hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(af,lf,cf),this._renderer.xr.enabled=hf,t.scissorTest=!1,c0(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Kr||t.mapping===to?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),af=this._renderer.getRenderTarget(),lf=this._renderer.getActiveCubeFace(),cf=this._renderer.getActiveMipmapLevel(),hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:mr,format:Ai,colorSpace:Zr,depthBuffer:!1},s=qp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E3(r)),this._blurMaterial=C3(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,of)}_sceneToCubeUV(t,e,i,s,r){let c=new mn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Wp),u.toneMapping=Rs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new Ae({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),x=new me(new cr,g),p=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,p=!0):(g.color.copy(Wp),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let b=this._cubeSize;c0(s,y*b,v>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(x,c),u.render(t,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Kr||t.mapping===to;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;c0(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,of)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xp[(s-r-1)%Xp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new me(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ro-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):ro;x>ro&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ro}`);let p=[],_=0;for(let T=0;T<ro;++T){let A=T/g,w=Math.exp(-A*A/2);p.push(w),T===0?_+=w:T<x&&(_+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-i;let y=this._sizeLods[s],b=3*y*(s>v-ua?s-v+ua:0),M=4*(this._cubeSize-y);c0(e,b,M,3*y,2*y),c.setRenderTarget(e),c.render(u,of)}};function E3(n){let t=[],e=[],i=[],s=n,r=n-ua+1+Gp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-ua?c=Gp[o-n+ua-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,g=3,x=2,p=1,_=new Float32Array(g*m*f),v=new Float32Array(x*m*f),y=new Float32Array(p*m*f);for(let M=0;M<f;M++){let T=M%3*2/3-1,A=M>2?0:-1,w=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(w,g*m*M),v.set(d,x*m*M);let S=[M,M,M,M,M,M];y.set(S,p*m*M)}let b=new ve;b.setAttribute("position",new Qe(_,g)),b.setAttribute("uv",new Qe(v,x)),b.setAttribute("faceIndex",new Qe(y,p)),t.push(b),s>ua&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function qp(n,t,e){let i=new wi(n,t,e);return i.texture.mapping=wl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function c0(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function C3(n,t,e){let i=new Float32Array(ro),s=new H(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:ro,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vf(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Yp(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vf(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Zp(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function vf(){return`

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
	`}function R3(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Sh||c===wh,h=c===Kr||c===to;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new u0(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new u0(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function I3(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Jo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function P3(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,g=0;if(f!==null){let _=f.array;g=f.version;for(let v=0,y=_.length;v<y;v+=3){let b=_[v+0],M=_[v+1],T=_[v+2];d.push(b,M,M,T,T,b)}}else if(m!==void 0){let _=m.array;g=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let b=v+0,M=v+1,T=v+2;d.push(b,M,M,T,T,b)}}else return;let x=new(tf(d)?ll:al)(d,1);x.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function L3(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function l(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*o,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=f[p];e.update(x,i,1)}function u(d,f,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,g,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*g[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function D3(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function k3(n,t,e){let i=new WeakMap,s=new _e;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let w=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),g===!0&&(v=3);let y=a.attributes.position.count*v,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*b*4*u),T=new ol(M,y,b,u);T.type=Hi,T.needsUpdate=!0;let A=v*4;for(let S=0;S<u;S++){let C=x[S],R=p[S],U=_[S],N=y*b*4*S;for(let B=0;B<C.count;B++){let k=B*A;f===!0&&(s.fromBufferAttribute(C,B),M[N+k+0]=s.x,M[N+k+1]=s.y,M[N+k+2]=s.z,M[N+k+3]=0),m===!0&&(s.fromBufferAttribute(R,B),M[N+k+4]=s.x,M[N+k+5]=s.y,M[N+k+6]=s.z,M[N+k+7]=0),g===!0&&(s.fromBufferAttribute(U,B),M[N+k+8]=s.x,M[N+k+9]=s.y,M[N+k+10]=s.z,M[N+k+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new le(y,b)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function U3(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var dm=new Wn,jp=new gl(1,1),pm=new ol,mm=new $c,gm=new hl,Jp=[],Qp=[],$p=new Float32Array(16),Kp=new Float32Array(9),tm=new Float32Array(4);function pa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Jp[s];if(r===void 0&&(r=new Float32Array(s),Jp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function f0(n,t){let e=Qp[t];e===void 0&&(e=new Int32Array(t),Qp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function N3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function F3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function B3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function O3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function z3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;tm.set(i),n.uniformMatrix2fv(this.addr,!1,tm),xn(e,i)}}function V3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;Kp.set(i),n.uniformMatrix3fv(this.addr,!1,Kp),xn(e,i)}}function H3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;$p.set(i),n.uniformMatrix4fv(this.addr,!1,$p),xn(e,i)}}function G3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function W3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function X3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function q3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function Y3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Z3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function j3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function J3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function Q3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(jp.compareFunction=$u,r=jp):r=dm,e.setTexture2D(t||r,s)}function $3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||mm,s)}function K3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||gm,s)}function t_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||pm,s)}function e_(n){switch(n){case 5126:return N3;case 35664:return F3;case 35665:return B3;case 35666:return O3;case 35674:return z3;case 35675:return V3;case 35676:return H3;case 5124:case 35670:return G3;case 35667:case 35671:return W3;case 35668:case 35672:return X3;case 35669:case 35673:return q3;case 5125:return Y3;case 36294:return Z3;case 36295:return j3;case 36296:return J3;case 35678:case 36198:case 36298:case 36306:case 35682:return Q3;case 35679:case 36299:case 36307:return $3;case 35680:case 36300:case 36308:case 36293:return K3;case 36289:case 36303:case 36311:case 36292:return t_}}function n_(n,t){n.uniform1fv(this.addr,t)}function i_(n,t){let e=pa(t,this.size,2);n.uniform2fv(this.addr,e)}function s_(n,t){let e=pa(t,this.size,3);n.uniform3fv(this.addr,e)}function r_(n,t){let e=pa(t,this.size,4);n.uniform4fv(this.addr,e)}function o_(n,t){let e=pa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function a_(n,t){let e=pa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function l_(n,t){let e=pa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function c_(n,t){n.uniform1iv(this.addr,t)}function h_(n,t){n.uniform2iv(this.addr,t)}function u_(n,t){n.uniform3iv(this.addr,t)}function f_(n,t){n.uniform4iv(this.addr,t)}function d_(n,t){n.uniform1uiv(this.addr,t)}function p_(n,t){n.uniform2uiv(this.addr,t)}function m_(n,t){n.uniform3uiv(this.addr,t)}function g_(n,t){n.uniform4uiv(this.addr,t)}function x_(n,t,e){let i=this.cache,s=t.length,r=f0(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||dm,r[o])}function y_(n,t,e){let i=this.cache,s=t.length,r=f0(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mm,r[o])}function __(n,t,e){let i=this.cache,s=t.length,r=f0(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gm,r[o])}function v_(n,t,e){let i=this.cache,s=t.length,r=f0(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pm,r[o])}function b_(n){switch(n){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return v_}}var ff=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=e_(e.type)}},df=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b_(e.type)}},pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},uf=/(\w+)(\])?(\[|\.)?/g;function em(n,t){n.seq.push(t),n.map[t.id]=t}function M_(n,t,e){let i=n.name,s=i.length;for(uf.lastIndex=0;;){let r=uf.exec(i),o=uf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){em(e,l===void 0?new ff(a,n,t):new df(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new pf(a),em(e,u)),e=u}}}var fa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);M_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function nm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var S_=37297,w_=0;function T_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var im=new he;function A_(n){be._getMatrix(im,be.workingColorSpace,n);let t=`mat3( ${im.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(n)){case il:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+T_(n.getShaderSource(t),a)}else return r}function E_(n,t){let e=A_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function C_(n,t){let e;switch(t){case bp:e="Linear";break;case Mp:e="Reinhard";break;case Sp:e="Cineon";break;case wp:e="ACESFilmic";break;case Ap:e="AgX";break;case Ep:e="Neutral";break;case Tp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var h0=new H;function R_(){be.getLuminanceCoefficients(h0);let n=h0.x.toFixed(4),t=h0.y.toFixed(4),e=h0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pl).join(`
`)}function P_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function L_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Pl(n){return n!==""}function rm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function om(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D_=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(n){return n.replace(D_,U_)}var k_=new Map;function U_(n,t){let e=pe[t];if(e===void 0){let i=k_.get(t);if(i!==void 0)e=pe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return mf(e)}var N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function am(n){return n.replace(N_,F_)}function F_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function B_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===mh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===is&&(t="SHADOWMAP_TYPE_VSM"),t}function O_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Kr:case to:t="ENVMAP_TYPE_CUBE";break;case wl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===to&&(t="ENVMAP_MODE_REFRACTION"),t}function V_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vu:t="ENVMAP_BLENDING_MULTIPLY";break;case _p:t="ENVMAP_BLENDING_MIX";break;case vp:t="ENVMAP_BLENDING_ADD";break}return t}function H_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function G_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=B_(e),l=O_(e),h=z_(e),u=V_(e),d=H_(e),f=I_(e),m=P_(r),g=s.createProgram(),x,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Pl).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Pl).join(`
`),p.length>0&&(p+=`
`)):(x=[lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pl).join(`
`),p=[lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rs?"#define TONE_MAPPING":"",e.toneMapping!==Rs?pe.tonemapping_pars_fragment:"",e.toneMapping!==Rs?C_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,E_("linearToOutputTexel",e.outputColorSpace),R_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pl).join(`
`)),o=mf(o),o=rm(o,e),o=om(o,e),a=mf(a),a=rm(a,e),a=om(a,e),o=am(o),a=am(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+x+o,y=_+p+a,b=nm(s,s.VERTEX_SHADER,v),M=nm(s,s.FRAGMENT_SHADER,y);s.attachShader(g,b),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(C){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(M)||"",B=R.trim(),k=U.trim(),Q=N.trim(),O=!0,rt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,M);else{let K=sm(s,b,"vertex"),ct=sm(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+K+`
`+ct)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||Q==="")&&(rt=!1);rt&&(C.diagnostics={runnable:O,programLog:B,vertexShader:{log:k,prefix:x},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(b),s.deleteShader(M),A=new fa(s,g),w=L_(s,g)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,S_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=M,this}var W_=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xf(t),e.set(t,i)),i}},xf=class{constructor(t){this.id=W_++,this.code=t,this.usedTimes=0}};function X_(n,t,e,i,s,r,o){let a=new Ko,c=new gf,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return l.add(w),w===0?"uv":`uv${w}`}function x(w,S,C,R,U){let N=R.fog,B=U.geometry,k=w.isMeshStandardMaterial?R.environment:null,Q=(w.isMeshStandardMaterial?e:t).get(w.envMap||k),O=Q&&Q.mapping===wl?Q.image.height:null,rt=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let K=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ct=K!==void 0?K.length:0,ut=0;B.morphAttributes.position!==void 0&&(ut=1),B.morphAttributes.normal!==void 0&&(ut=2),B.morphAttributes.color!==void 0&&(ut=3);let Pt,Y,J,F;if(rt){let Re=ss[rt];Pt=Re.vertexShader,Y=Re.fragmentShader}else Pt=w.vertexShader,Y=w.fragmentShader,c.update(w),J=c.getVertexShaderID(w),F=c.getFragmentShaderID(w);let G=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),vt=U.isInstancedMesh===!0,ht=U.isBatchedMesh===!0,bt=!!w.map,it=!!w.matcap,L=!!Q,_t=!!w.aoMap,pt=!!w.lightMap,mt=!!w.bumpMap,Et=!!w.normalMap,re=!!w.displacementMap,tt=!!w.emissiveMap,et=!!w.metalnessMap,Lt=!!w.roughnessMap,kt=w.anisotropy>0,P=w.clearcoat>0,E=w.dispersion>0,q=w.iridescence>0,st=w.sheen>0,gt=w.transmission>0,lt=kt&&!!w.anisotropyMap,Ht=P&&!!w.clearcoatMap,Rt=P&&!!w.clearcoatNormalMap,Xt=P&&!!w.clearcoatRoughnessMap,qt=q&&!!w.iridescenceMap,wt=q&&!!w.iridescenceThicknessMap,Mt=st&&!!w.sheenColorMap,Kt=st&&!!w.sheenRoughnessMap,$t=!!w.specularMap,Ft=!!w.specularColorMap,de=!!w.specularIntensityMap,W=gt&&!!w.transmissionMap,It=gt&&!!w.thicknessMap,Ut=!!w.gradientMap,Gt=!!w.alphaMap,At=w.alphaTest>0,yt=!!w.alphaHash,Zt=!!w.extensions,fe=Rs;w.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(fe=n.toneMapping);let Ge={shaderID:rt,shaderType:w.type,shaderName:w.name,vertexShader:Pt,fragmentShader:Y,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:F,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:ht,batchingColor:ht&&U._colorsTexture!==null,instancing:vt,instancingColor:vt&&U.instanceColor!==null,instancingMorph:vt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Zr,alphaToCoverage:!!w.alphaToCoverage,map:bt,matcap:it,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:O,aoMap:_t,lightMap:pt,bumpMap:mt,normalMap:Et,displacementMap:d&&re,emissiveMap:tt,normalMapObjectSpace:Et&&w.normalMapType===Ip,normalMapTangentSpace:Et&&w.normalMapType===Qu,metalnessMap:et,roughnessMap:Lt,anisotropy:kt,anisotropyMap:lt,clearcoat:P,clearcoatMap:Ht,clearcoatNormalMap:Rt,clearcoatRoughnessMap:Xt,dispersion:E,iridescence:q,iridescenceMap:qt,iridescenceThicknessMap:wt,sheen:st,sheenColorMap:Mt,sheenRoughnessMap:Kt,specularMap:$t,specularColorMap:Ft,specularIntensityMap:de,transmission:gt,transmissionMap:W,thicknessMap:It,gradientMap:Ut,opaque:w.transparent===!1&&w.blending===qr&&w.alphaToCoverage===!1,alphaMap:Gt,alphaTest:At,alphaHash:yt,combine:w.combine,mapUv:bt&&g(w.map.channel),aoMapUv:_t&&g(w.aoMap.channel),lightMapUv:pt&&g(w.lightMap.channel),bumpMapUv:mt&&g(w.bumpMap.channel),normalMapUv:Et&&g(w.normalMap.channel),displacementMapUv:re&&g(w.displacementMap.channel),emissiveMapUv:tt&&g(w.emissiveMap.channel),metalnessMapUv:et&&g(w.metalnessMap.channel),roughnessMapUv:Lt&&g(w.roughnessMap.channel),anisotropyMapUv:lt&&g(w.anisotropyMap.channel),clearcoatMapUv:Ht&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&g(w.sheenRoughnessMap.channel),specularMapUv:$t&&g(w.specularMap.channel),specularColorMapUv:Ft&&g(w.specularColorMap.channel),specularIntensityMapUv:de&&g(w.specularIntensityMap.channel),transmissionMapUv:W&&g(w.transmissionMap.channel),thicknessMapUv:It&&g(w.thicknessMap.channel),alphaMapUv:Gt&&g(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Et||kt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(bt||Gt),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ut,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:bt&&w.map.isVideoTexture===!0&&be.getTransfer(w.map.colorSpace)===De,decodeVideoTextureEmissive:tt&&w.emissiveMap.isVideoTexture===!0&&be.getTransfer(w.emissiveMap.colorSpace)===De,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===we,flipSided:w.side===Cn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Zt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&w.extensions.multiDraw===!0||ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)S.push(C),S.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(_(S,w),v(S,w),S.push(n.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function _(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function v(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let S=m[w.type],C;if(S){let R=ss[S];C=a0.clone(R.uniforms)}else C=w.uniforms;return C}function b(w,S){let C;for(let R=0,U=h.length;R<U;R++){let N=h[R];if(N.cacheKey===S){C=N,++C.usedTimes;break}}return C===void 0&&(C=new G_(n,S,w,r),h.push(C)),C}function M(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function T(w){c.remove(w)}function A(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:A}}function q_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Y_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function cm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,m,g,x){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),t++,p}function a(u,d,f,m,g,x){let p=o(u,d,f,m,g,x);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,g,x){let p=o(u,d,f,m,g,x);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Y_),i.length>1&&i.sort(d||cm),s.length>1&&s.sort(d||cm)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Z_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new hm,n.set(i,[o])):s>=r.length?(o=new hm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function j_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Vt};break;case"SpotLight":e={position:new H,direction:new H,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function J_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Q_=0;function $_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function K_(n){let t=new j_,e=J_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let s=new H,r=new ge,o=new ge;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,m=0,g=0,x=0,p=0,_=0,v=0,y=0,b=0,M=0,T=0;l.sort($_);for(let w=0,S=l.length;w<S;w++){let C=l[w],R=C.color,U=C.intensity,N=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=R.r*U,u+=R.g*U,d+=R.b*U;else if(C.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(C.sh.coefficients[k],U);T++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,O=e.get(C);O.shadowIntensity=Q.intensity,O.shadowBias=Q.bias,O.shadowNormalBias=Q.normalBias,O.shadowRadius=Q.radius,O.shadowMapSize=Q.mapSize,i.directionalShadow[f]=O,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=C.shadow.matrix,_++}i.directional[f]=k,f++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(R).multiplyScalar(U),k.distance=N,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[g]=k;let Q=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,Q.updateMatrices(C),C.castShadow&&M++),i.spotLightMatrix[g]=Q.matrix,C.castShadow){let O=e.get(C);O.shadowIntensity=Q.intensity,O.shadowBias=Q.bias,O.shadowNormalBias=Q.normalBias,O.shadowRadius=Q.radius,O.shadowMapSize=Q.mapSize,i.spotShadow[g]=O,i.spotShadowMap[g]=B,y++}g++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(R).multiplyScalar(U),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),i.rectArea[x]=k,x++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let Q=C.shadow,O=e.get(C);O.shadowIntensity=Q.intensity,O.shadowBias=Q.bias,O.shadowNormalBias=Q.normalBias,O.shadowRadius=Q.radius,O.shadowMapSize=Q.mapSize,O.shadowCameraNear=Q.camera.near,O.shadowCameraFar=Q.camera.far,i.pointShadow[m]=O,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=C.shadow.matrix,v++}i.point[m]=k,m++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(U),k.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[p]=k,p++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==g||A.rectAreaLength!==x||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==b||A.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=x,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+b-M,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,A.directionalLength=f,A.pointLength=m,A.spotLength=g,A.rectAreaLength=x,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=b,A.numLightProbes=T,i.version=Q_++)}function c(l,h){let u=0,d=0,f=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(v.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:i}}function um(n){let t=new K_(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function tv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new um(n),t.set(s,[a])):r>=o.length?(a=new um(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`;function iv(n,t,e){let i=new na,s=new le,r=new le,o=new _e,a=new ia({depthPacking:o0}),c=new ih,l={},h=e.maxTextureSize,u={[Ms]:Cn,[Cn]:Ms,[we]:we},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:ev,fragmentShader:nv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new me(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let p=this.type;this.render=function(M,T,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;let w=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Cs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let U=p!==is&&this.type===is,N=p===is&&this.type!==is;for(let B=0,k=M.length;B<k;B++){let Q=M[B],O=Q.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let rt=O.getFrameExtents();if(s.multiply(rt),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,O.mapSize.y=r.y)),O.map===null||U===!0||N===!0){let ct=this.type!==is?{minFilter:Kn,magFilter:Kn}:{};O.map!==null&&O.map.dispose(),O.map=new wi(s.x,s.y,ct),O.map.texture.name=Q.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let K=O.getViewportCount();for(let ct=0;ct<K;ct++){let ut=O.getViewport(ct);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),R.viewport(o),O.updateMatrices(Q,ct),i=O.getFrustum(),y(T,A,O.camera,Q,this.type)}O.isPointLightShadow!==!0&&this.type===is&&_(O,A),O.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(w,S,C)};function _(M,T){let A=t.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new wi(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,A,d,g,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,A,f,g,null)}function v(M,T,A,w){let S=null,C=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)S=C;else if(S=A.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let R=S.uuid,U=T.uuid,N=l[R];N===void 0&&(N={},l[R]=N);let B=N[U];B===void 0&&(B=S.clone(),N[U]=B,T.addEventListener("dispose",b)),S=B}if(S.visible=T.visible,S.wireframe=T.wireframe,w===is?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=n.properties.get(S);R.light=A}return S}function y(M,T,A,w,S){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===is)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let U=t.update(M),N=M.material;if(Array.isArray(N)){let B=U.groups;for(let k=0,Q=B.length;k<Q;k++){let O=B[k],rt=N[O.materialIndex];if(rt&&rt.visible){let K=v(M,rt,w,S);M.onBeforeShadow(n,M,T,A,U,K,O),n.renderBufferDirect(A,null,U,K,M,O),M.onAfterShadow(n,M,T,A,U,K,O)}}}else if(N.visible){let B=v(M,N,w,S);M.onBeforeShadow(n,M,T,A,U,B,null),n.renderBufferDirect(A,null,U,B,M,null),M.onAfterShadow(n,M,T,A,U,B,null)}}let R=M.children;for(let U=0,N=R.length;U<N;U++)y(R[U],T,A,w,S)}function b(M){M.target.removeEventListener("dispose",b);for(let A in l){let w=l[A],S=M.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var sv={[gh]:xh,[yh]:bh,[_h]:Mh,[Yr]:vh,[xh]:gh,[bh]:yh,[Mh]:_h,[vh]:Yr};function rv(n,t){function e(){let W=!1,It=new _e,Ut=null,Gt=new _e(0,0,0,0);return{setMask:function(At){Ut!==At&&!W&&(n.colorMask(At,At,At,At),Ut=At)},setLocked:function(At){W=At},setClear:function(At,yt,Zt,fe,Ge){Ge===!0&&(At*=fe,yt*=fe,Zt*=fe),It.set(At,yt,Zt,fe),Gt.equals(It)===!1&&(n.clearColor(At,yt,Zt,fe),Gt.copy(It))},reset:function(){W=!1,Ut=null,Gt.set(-1,0,0,0)}}}function i(){let W=!1,It=!1,Ut=null,Gt=null,At=null;return{setReversed:function(yt){if(It!==yt){let Zt=t.get("EXT_clip_control");yt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),It=yt;let fe=At;At=null,this.setClear(fe)}},getReversed:function(){return It},setTest:function(yt){yt?G(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(yt){Ut!==yt&&!W&&(n.depthMask(yt),Ut=yt)},setFunc:function(yt){if(It&&(yt=sv[yt]),Gt!==yt){switch(yt){case gh:n.depthFunc(n.NEVER);break;case xh:n.depthFunc(n.ALWAYS);break;case yh:n.depthFunc(n.LESS);break;case Yr:n.depthFunc(n.LEQUAL);break;case _h:n.depthFunc(n.EQUAL);break;case vh:n.depthFunc(n.GEQUAL);break;case bh:n.depthFunc(n.GREATER);break;case Mh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Gt=yt}},setLocked:function(yt){W=yt},setClear:function(yt){At!==yt&&(It&&(yt=1-yt),n.clearDepth(yt),At=yt)},reset:function(){W=!1,Ut=null,Gt=null,At=null,It=!1}}}function s(){let W=!1,It=null,Ut=null,Gt=null,At=null,yt=null,Zt=null,fe=null,Ge=null;return{setTest:function(Re){W||(Re?G(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(Re){It!==Re&&!W&&(n.stencilMask(Re),It=Re)},setFunc:function(Re,ds,Ki){(Ut!==Re||Gt!==ds||At!==Ki)&&(n.stencilFunc(Re,ds,Ki),Ut=Re,Gt=ds,At=Ki)},setOp:function(Re,ds,Ki){(yt!==Re||Zt!==ds||fe!==Ki)&&(n.stencilOp(Re,ds,Ki),yt=Re,Zt=ds,fe=Ki)},setLocked:function(Re){W=Re},setClear:function(Re){Ge!==Re&&(n.clearStencil(Re),Ge=Re)},reset:function(){W=!1,It=null,Ut=null,Gt=null,At=null,yt=null,Zt=null,fe=null,Ge=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,_=null,v=null,y=null,b=null,M=null,T=new Vt(0,0,0),A=0,w=!1,S=null,C=null,R=null,U=null,N=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Q=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=Q>=1):O.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=Q>=2);let rt=null,K={},ct=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),Pt=new _e().fromArray(ct),Y=new _e().fromArray(ut);function J(W,It,Ut,Gt){let At=new Uint8Array(4),yt=n.createTexture();n.bindTexture(W,yt),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<Ut;Zt++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(It,0,n.RGBA,1,1,Gt,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(It+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return yt}let F={};F[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(n.DEPTH_TEST),o.setFunc(Yr),mt(!1),Et(Fu),G(n.CULL_FACE),_t(Cs);function G(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function dt(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function vt(W,It){return u[W]!==It?(n.bindFramebuffer(W,It),u[W]=It,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=It),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=It),!0):!1}function ht(W,It){let Ut=f,Gt=!1;if(W){Ut=d.get(It),Ut===void 0&&(Ut=[],d.set(It,Ut));let At=W.textures;if(Ut.length!==At.length||Ut[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Zt=At.length;yt<Zt;yt++)Ut[yt]=n.COLOR_ATTACHMENT0+yt;Ut.length=At.length,Gt=!0}}else Ut[0]!==n.BACK&&(Ut[0]=n.BACK,Gt=!0);Gt&&n.drawBuffers(Ut)}function bt(W){return m!==W?(n.useProgram(W),m=W,!0):!1}let it={[lr]:n.FUNC_ADD,[np]:n.FUNC_SUBTRACT,[ip]:n.FUNC_REVERSE_SUBTRACT};it[sp]=n.MIN,it[rp]=n.MAX;let L={[op]:n.ZERO,[ap]:n.ONE,[lp]:n.SRC_COLOR,[Wc]:n.SRC_ALPHA,[pp]:n.SRC_ALPHA_SATURATE,[fp]:n.DST_COLOR,[hp]:n.DST_ALPHA,[cp]:n.ONE_MINUS_SRC_COLOR,[Xc]:n.ONE_MINUS_SRC_ALPHA,[dp]:n.ONE_MINUS_DST_COLOR,[up]:n.ONE_MINUS_DST_ALPHA,[mp]:n.CONSTANT_COLOR,[gp]:n.ONE_MINUS_CONSTANT_COLOR,[xp]:n.CONSTANT_ALPHA,[yp]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(W,It,Ut,Gt,At,yt,Zt,fe,Ge,Re){if(W===Cs){g===!0&&(dt(n.BLEND),g=!1);return}if(g===!1&&(G(n.BLEND),g=!0),W!==ep){if(W!==x||Re!==w){if((p!==lr||y!==lr)&&(n.blendEquation(n.FUNC_ADD),p=lr,y=lr),Re)switch(W){case qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sl:n.blendFunc(n.ONE,n.ONE);break;case Ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ou:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,v=null,b=null,M=null,T.set(0,0,0),A=0,x=W,w=Re}return}At=At||It,yt=yt||Ut,Zt=Zt||Gt,(It!==p||At!==y)&&(n.blendEquationSeparate(it[It],it[At]),p=It,y=At),(Ut!==_||Gt!==v||yt!==b||Zt!==M)&&(n.blendFuncSeparate(L[Ut],L[Gt],L[yt],L[Zt]),_=Ut,v=Gt,b=yt,M=Zt),(fe.equals(T)===!1||Ge!==A)&&(n.blendColor(fe.r,fe.g,fe.b,Ge),T.copy(fe),A=Ge),x=W,w=!1}function pt(W,It){W.side===we?dt(n.CULL_FACE):G(n.CULL_FACE);let Ut=W.side===Cn;It&&(Ut=!Ut),mt(Ut),W.blending===qr&&W.transparent===!1?_t(Cs):_t(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Gt=W.stencilWrite;a.setTest(Gt),Gt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),tt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(W){S!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),S=W)}function Et(W){W!==Kd?(G(n.CULL_FACE),W!==C&&(W===Fu?n.cullFace(n.BACK):W===tp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),C=W}function re(W){W!==R&&(k&&n.lineWidth(W),R=W)}function tt(W,It,Ut){W?(G(n.POLYGON_OFFSET_FILL),(U!==It||N!==Ut)&&(n.polygonOffset(It,Ut),U=It,N=Ut)):dt(n.POLYGON_OFFSET_FILL)}function et(W){W?G(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function Lt(W){W===void 0&&(W=n.TEXTURE0+B-1),rt!==W&&(n.activeTexture(W),rt=W)}function kt(W,It,Ut){Ut===void 0&&(rt===null?Ut=n.TEXTURE0+B-1:Ut=rt);let Gt=K[Ut];Gt===void 0&&(Gt={type:void 0,texture:void 0},K[Ut]=Gt),(Gt.type!==W||Gt.texture!==It)&&(rt!==Ut&&(n.activeTexture(Ut),rt=Ut),n.bindTexture(W,It||F[W]),Gt.type=W,Gt.texture=It)}function P(){let W=K[rt];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Rt(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Xt(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qt(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function wt(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Mt(W){Pt.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Pt.copy(W))}function Kt(W){Y.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),Y.copy(W))}function $t(W,It){let Ut=l.get(It);Ut===void 0&&(Ut=new WeakMap,l.set(It,Ut));let Gt=Ut.get(W);Gt===void 0&&(Gt=n.getUniformBlockIndex(It,W.name),Ut.set(W,Gt))}function Ft(W,It){let Gt=l.get(It).get(W);c.get(It)!==Gt&&(n.uniformBlockBinding(It,Gt,W.__bindingPointIndex),c.set(It,Gt))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},rt=null,K={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,_=null,v=null,y=null,b=null,M=null,T=new Vt(0,0,0),A=0,w=!1,S=null,C=null,R=null,U=null,N=null,Pt.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:dt,bindFramebuffer:vt,drawBuffers:ht,useProgram:bt,setBlending:_t,setMaterial:pt,setFlipSided:mt,setCullFace:Et,setLineWidth:re,setPolygonOffset:tt,setScissorTest:et,activeTexture:Lt,bindTexture:kt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:qt,texImage3D:wt,updateUBOMapping:$t,uniformBlockBinding:Ft,texStorage2D:Rt,texStorage3D:Xt,texSubImage2D:st,texSubImage3D:gt,compressedTexSubImage2D:lt,compressedTexSubImage3D:Ht,scissor:Mt,viewport:Kt,reset:de}}function ov(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return f?new OffscreenCanvas(P,E):rl("canvas")}function g(P,E,q){let st=1,gt=kt(P);if((gt.width>q||gt.height>q)&&(st=q/Math.max(gt.width,gt.height)),st<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let lt=Math.floor(st*gt.width),Ht=Math.floor(st*gt.height);u===void 0&&(u=m(lt,Ht));let Rt=E?m(lt,Ht):u;return Rt.width=lt,Rt.height=Ht,Rt.getContext("2d").drawImage(P,0,0,lt,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+lt+"x"+Ht+")."),Rt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,E,q,st,gt=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let lt=E;if(E===n.RED&&(q===n.FLOAT&&(lt=n.R32F),q===n.HALF_FLOAT&&(lt=n.R16F),q===n.UNSIGNED_BYTE&&(lt=n.R8)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(lt=n.R8UI),q===n.UNSIGNED_SHORT&&(lt=n.R16UI),q===n.UNSIGNED_INT&&(lt=n.R32UI),q===n.BYTE&&(lt=n.R8I),q===n.SHORT&&(lt=n.R16I),q===n.INT&&(lt=n.R32I)),E===n.RG&&(q===n.FLOAT&&(lt=n.RG32F),q===n.HALF_FLOAT&&(lt=n.RG16F),q===n.UNSIGNED_BYTE&&(lt=n.RG8)),E===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(lt=n.RG8UI),q===n.UNSIGNED_SHORT&&(lt=n.RG16UI),q===n.UNSIGNED_INT&&(lt=n.RG32UI),q===n.BYTE&&(lt=n.RG8I),q===n.SHORT&&(lt=n.RG16I),q===n.INT&&(lt=n.RG32I)),E===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),q===n.UNSIGNED_INT&&(lt=n.RGB32UI),q===n.BYTE&&(lt=n.RGB8I),q===n.SHORT&&(lt=n.RGB16I),q===n.INT&&(lt=n.RGB32I)),E===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),q===n.UNSIGNED_INT&&(lt=n.RGBA32UI),q===n.BYTE&&(lt=n.RGBA8I),q===n.SHORT&&(lt=n.RGBA16I),q===n.INT&&(lt=n.RGBA32I)),E===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(lt=n.R11F_G11F_B10F)),E===n.RGBA){let Ht=gt?il:be.getTransfer(st);q===n.FLOAT&&(lt=n.RGBA32F),q===n.HALF_FLOAT&&(lt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(lt=Ht===De?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function y(P,E){let q;return P?E===null||E===pr||E===aa?q=n.DEPTH24_STENCIL8:E===Hi?q=n.DEPTH32F_STENCIL8:E===oa&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===pr||E===aa?q=n.DEPTH_COMPONENT24:E===Hi?q=n.DEPTH_COMPONENT32F:E===oa&&(q=n.DEPTH_COMPONENT16),q}function b(P,E){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Kn&&P.minFilter!==An?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function M(P){let E=P.target;E.removeEventListener("dispose",M),A(E),E.isVideoTexture&&h.delete(E)}function T(P){let E=P.target;E.removeEventListener("dispose",T),S(E)}function A(P){let E=i.get(P);if(E.__webglInit===void 0)return;let q=P.source,st=d.get(q);if(st){let gt=st[E.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&w(P),Object.keys(st).length===0&&d.delete(q)}i.remove(P)}function w(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let q=P.source,st=d.get(q);delete st[E.__cacheKey],o.memory.textures--}function S(P){let E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let gt=0;gt<E.__webglFramebuffer[st].length;gt++)n.deleteFramebuffer(E.__webglFramebuffer[st][gt]);else n.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)n.deleteFramebuffer(E.__webglFramebuffer[st]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let q=P.textures;for(let st=0,gt=q.length;st<gt;st++){let lt=i.get(q[st]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),o.memory.textures--),i.remove(q[st])}i.remove(P)}let C=0;function R(){C=0}function U(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function N(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function B(P,E){let q=i.get(P);if(P.isVideoTexture&&et(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let st=P.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(q,P,E);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function k(P,E){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){F(q,P,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function Q(P,E){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){F(q,P,E);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function O(P,E){let q=i.get(P);if(P.version>0&&q.__version!==P.version){G(q,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}let rt={[es]:n.REPEAT,[or]:n.CLAMP_TO_EDGE,[qc]:n.MIRRORED_REPEAT},K={[Kn]:n.NEAREST,[Cp]:n.NEAREST_MIPMAP_NEAREST,[Tl]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Th]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},ct={[Pp]:n.NEVER,[Fp]:n.ALWAYS,[Lp]:n.LESS,[$u]:n.LEQUAL,[Dp]:n.EQUAL,[Np]:n.GEQUAL,[kp]:n.GREATER,[Up]:n.NOTEQUAL};function ut(P,E){if(E.type===Hi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===An||E.magFilter===Th||E.magFilter===Tl||E.magFilter===Ti||E.minFilter===An||E.minFilter===Th||E.minFilter===Tl||E.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,rt[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,rt[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,rt[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,K[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,K[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ct[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Kn||E.minFilter!==Tl&&E.minFilter!==Ti||E.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Pt(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",M));let st=E.source,gt=d.get(st);gt===void 0&&(gt={},d.set(st,gt));let lt=N(E);if(lt!==P.__cacheKey){gt[lt]===void 0&&(gt[lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),gt[lt].usedTimes++;let Ht=gt[P.__cacheKey];Ht!==void 0&&(gt[P.__cacheKey].usedTimes--,Ht.usedTimes===0&&w(E)),P.__cacheKey=lt,P.__webglTexture=gt[lt].texture}return q}function Y(P,E,q){return Math.floor(Math.floor(P/q)/E)}function J(P,E,q,st){let lt=P.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,q,st,E.data);else{lt.sort((wt,Mt)=>wt.start-Mt.start);let Ht=0;for(let wt=1;wt<lt.length;wt++){let Mt=lt[Ht],Kt=lt[wt],$t=Mt.start+Mt.count,Ft=Y(Kt.start,E.width,4),de=Y(Mt.start,E.width,4);Kt.start<=$t+1&&Ft===de&&Y(Kt.start+Kt.count-1,E.width,4)===Ft?Mt.count=Math.max(Mt.count,Kt.start+Kt.count-Mt.start):(++Ht,lt[Ht]=Kt)}lt.length=Ht+1;let Rt=n.getParameter(n.UNPACK_ROW_LENGTH),Xt=n.getParameter(n.UNPACK_SKIP_PIXELS),qt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let wt=0,Mt=lt.length;wt<Mt;wt++){let Kt=lt[wt],$t=Math.floor(Kt.start/4),Ft=Math.ceil(Kt.count/4),de=$t%E.width,W=Math.floor($t/E.width),It=Ft,Ut=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,de),n.pixelStorei(n.UNPACK_SKIP_ROWS,W),e.texSubImage2D(n.TEXTURE_2D,0,de,W,It,Ut,q,st,E.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Rt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,qt)}}function F(P,E,q){let st=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=n.TEXTURE_3D);let gt=Pt(P,E),lt=E.source;e.bindTexture(st,P.__webglTexture,n.TEXTURE0+q);let Ht=i.get(lt);if(lt.version!==Ht.__version||gt===!0){e.activeTexture(n.TEXTURE0+q);let Rt=be.getPrimaries(be.workingColorSpace),Xt=E.colorSpace===Is?null:be.getPrimaries(E.colorSpace),qt=E.colorSpace===Is||Rt===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let wt=g(E.image,!1,s.maxTextureSize);wt=Lt(E,wt);let Mt=r.convert(E.format,E.colorSpace),Kt=r.convert(E.type),$t=v(E.internalFormat,Mt,Kt,E.colorSpace,E.isVideoTexture);ut(st,E);let Ft,de=E.mipmaps,W=E.isVideoTexture!==!0,It=Ht.__version===void 0||gt===!0,Ut=lt.dataReady,Gt=b(E,wt);if(E.isDepthTexture)$t=y(E.format===la,E.type),It&&(W?e.texStorage2D(n.TEXTURE_2D,1,$t,wt.width,wt.height):e.texImage2D(n.TEXTURE_2D,0,$t,wt.width,wt.height,0,Mt,Kt,null));else if(E.isDataTexture)if(de.length>0){W&&It&&e.texStorage2D(n.TEXTURE_2D,Gt,$t,de[0].width,de[0].height);for(let At=0,yt=de.length;At<yt;At++)Ft=de[At],W?Ut&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,Ft.width,Ft.height,Mt,Kt,Ft.data):e.texImage2D(n.TEXTURE_2D,At,$t,Ft.width,Ft.height,0,Mt,Kt,Ft.data);E.generateMipmaps=!1}else W?(It&&e.texStorage2D(n.TEXTURE_2D,Gt,$t,wt.width,wt.height),Ut&&J(E,wt,Mt,Kt)):e.texImage2D(n.TEXTURE_2D,0,$t,wt.width,wt.height,0,Mt,Kt,wt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){W&&It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,$t,de[0].width,de[0].height,wt.depth);for(let At=0,yt=de.length;At<yt;At++)if(Ft=de[At],E.format!==Ai)if(Mt!==null)if(W){if(Ut)if(E.layerUpdates.size>0){let Zt=rf(Ft.width,Ft.height,E.format,E.type);for(let fe of E.layerUpdates){let Ge=Ft.data.subarray(fe*Zt/Ft.data.BYTES_PER_ELEMENT,(fe+1)*Zt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,fe,Ft.width,Ft.height,1,Mt,Ge)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,Ft.width,Ft.height,wt.depth,Mt,Ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,At,$t,Ft.width,Ft.height,wt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,Ft.width,Ft.height,wt.depth,Mt,Kt,Ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,At,$t,Ft.width,Ft.height,wt.depth,0,Mt,Kt,Ft.data)}else{W&&It&&e.texStorage2D(n.TEXTURE_2D,Gt,$t,de[0].width,de[0].height);for(let At=0,yt=de.length;At<yt;At++)Ft=de[At],E.format!==Ai?Mt!==null?W?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,At,0,0,Ft.width,Ft.height,Mt,Ft.data):e.compressedTexImage2D(n.TEXTURE_2D,At,$t,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Ut&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,Ft.width,Ft.height,Mt,Kt,Ft.data):e.texImage2D(n.TEXTURE_2D,At,$t,Ft.width,Ft.height,0,Mt,Kt,Ft.data)}else if(E.isDataArrayTexture)if(W){if(It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,$t,wt.width,wt.height,wt.depth),Ut)if(E.layerUpdates.size>0){let At=rf(wt.width,wt.height,E.format,E.type);for(let yt of E.layerUpdates){let Zt=wt.data.subarray(yt*At/wt.data.BYTES_PER_ELEMENT,(yt+1)*At/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,yt,wt.width,wt.height,1,Mt,Kt,Zt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Mt,Kt,wt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,$t,wt.width,wt.height,wt.depth,0,Mt,Kt,wt.data);else if(E.isData3DTexture)W?(It&&e.texStorage3D(n.TEXTURE_3D,Gt,$t,wt.width,wt.height,wt.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Mt,Kt,wt.data)):e.texImage3D(n.TEXTURE_3D,0,$t,wt.width,wt.height,wt.depth,0,Mt,Kt,wt.data);else if(E.isFramebufferTexture){if(It)if(W)e.texStorage2D(n.TEXTURE_2D,Gt,$t,wt.width,wt.height);else{let At=wt.width,yt=wt.height;for(let Zt=0;Zt<Gt;Zt++)e.texImage2D(n.TEXTURE_2D,Zt,$t,At,yt,0,Mt,Kt,null),At>>=1,yt>>=1}}else if(de.length>0){if(W&&It){let At=kt(de[0]);e.texStorage2D(n.TEXTURE_2D,Gt,$t,At.width,At.height)}for(let At=0,yt=de.length;At<yt;At++)Ft=de[At],W?Ut&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,Mt,Kt,Ft):e.texImage2D(n.TEXTURE_2D,At,$t,Mt,Kt,Ft);E.generateMipmaps=!1}else if(W){if(It){let At=kt(wt);e.texStorage2D(n.TEXTURE_2D,Gt,$t,At.width,At.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,Kt,wt)}else e.texImage2D(n.TEXTURE_2D,0,$t,Mt,Kt,wt);x(E)&&p(st),Ht.__version=lt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function G(P,E,q){if(E.image.length!==6)return;let st=Pt(P,E),gt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);let lt=i.get(gt);if(gt.version!==lt.__version||st===!0){e.activeTexture(n.TEXTURE0+q);let Ht=be.getPrimaries(be.workingColorSpace),Rt=E.colorSpace===Is?null:be.getPrimaries(E.colorSpace),Xt=E.colorSpace===Is||Ht===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let qt=E.isCompressedTexture||E.image[0].isCompressedTexture,wt=E.image[0]&&E.image[0].isDataTexture,Mt=[];for(let yt=0;yt<6;yt++)!qt&&!wt?Mt[yt]=g(E.image[yt],!0,s.maxCubemapSize):Mt[yt]=wt?E.image[yt].image:E.image[yt],Mt[yt]=Lt(E,Mt[yt]);let Kt=Mt[0],$t=r.convert(E.format,E.colorSpace),Ft=r.convert(E.type),de=v(E.internalFormat,$t,Ft,E.colorSpace),W=E.isVideoTexture!==!0,It=lt.__version===void 0||st===!0,Ut=gt.dataReady,Gt=b(E,Kt);ut(n.TEXTURE_CUBE_MAP,E);let At;if(qt){W&&It&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,de,Kt.width,Kt.height);for(let yt=0;yt<6;yt++){At=Mt[yt].mipmaps;for(let Zt=0;Zt<At.length;Zt++){let fe=At[Zt];E.format!==Ai?$t!==null?W?Ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,0,0,fe.width,fe.height,$t,fe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,de,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,0,0,fe.width,fe.height,$t,Ft,fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,de,fe.width,fe.height,0,$t,Ft,fe.data)}}}else{if(At=E.mipmaps,W&&It){At.length>0&&Gt++;let yt=kt(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,de,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(wt){W?Ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Mt[yt].width,Mt[yt].height,$t,Ft,Mt[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,de,Mt[yt].width,Mt[yt].height,0,$t,Ft,Mt[yt].data);for(let Zt=0;Zt<At.length;Zt++){let Ge=At[Zt].image[yt].image;W?Ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,0,0,Ge.width,Ge.height,$t,Ft,Ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,de,Ge.width,Ge.height,0,$t,Ft,Ge.data)}}else{W?Ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,$t,Ft,Mt[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,de,$t,Ft,Mt[yt]);for(let Zt=0;Zt<At.length;Zt++){let fe=At[Zt];W?Ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,0,0,$t,Ft,fe.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,de,$t,Ft,fe.image[yt])}}}x(E)&&p(n.TEXTURE_CUBE_MAP),lt.__version=gt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function dt(P,E,q,st,gt,lt){let Ht=r.convert(q.format,q.colorSpace),Rt=r.convert(q.type),Xt=v(q.internalFormat,Ht,Rt,q.colorSpace),qt=i.get(E),wt=i.get(q);if(wt.__renderTarget=E,!qt.__hasExternalTextures){let Mt=Math.max(1,E.width>>lt),Kt=Math.max(1,E.height>>lt);gt===n.TEXTURE_3D||gt===n.TEXTURE_2D_ARRAY?e.texImage3D(gt,lt,Xt,Mt,Kt,E.depth,0,Ht,Rt,null):e.texImage2D(gt,lt,Xt,Mt,Kt,0,Ht,Rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),tt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,gt,wt.__webglTexture,0,re(E)):(gt===n.TEXTURE_2D||gt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,gt,wt.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(P,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let st=E.depthTexture,gt=st&&st.isDepthTexture?st.type:null,lt=y(E.stencilBuffer,gt),Ht=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=re(E);tt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,lt,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,lt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,lt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ht,n.RENDERBUFFER,P)}else{let st=E.textures;for(let gt=0;gt<st.length;gt++){let lt=st[gt],Ht=r.convert(lt.format,lt.colorSpace),Rt=r.convert(lt.type),Xt=v(lt.internalFormat,Ht,Rt,lt.colorSpace),qt=re(E);q&&tt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,Xt,E.width,E.height):tt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt,Xt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Xt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ht(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=i.get(E.depthTexture);st.__renderTarget=E,(!st.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);let gt=st.__webglTexture,lt=re(E);if(E.depthTexture.format===jo)tt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,gt,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,gt,0);else if(E.depthTexture.format===la)tt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,gt,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function bt(P){let E=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let st=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let gt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",gt)};st.addEventListener("dispose",gt),E.__depthDisposeCallback=gt}E.__boundDepthTexture=st}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let st=P.texture.mipmaps;st&&st.length>0?ht(E.__webglFramebuffer[0],P):ht(E.__webglFramebuffer,P)}else if(q){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=n.createRenderbuffer(),vt(E.__webglDepthbuffer[st],P,!1);else{let gt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,lt)}}else{let st=P.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),vt(E.__webglDepthbuffer,P,!1);else{let gt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,lt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function it(P,E,q){let st=i.get(P);E!==void 0&&dt(st.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&bt(P)}function L(P){let E=P.texture,q=i.get(P),st=i.get(E);P.addEventListener("dispose",T);let gt=P.textures,lt=P.isWebGLCubeRenderTarget===!0,Ht=gt.length>1;if(Ht||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=E.version,o.memory.textures++),lt){q.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[Rt]=[];for(let Xt=0;Xt<E.mipmaps.length;Xt++)q.__webglFramebuffer[Rt][Xt]=n.createFramebuffer()}else q.__webglFramebuffer[Rt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let Rt=0;Rt<E.mipmaps.length;Rt++)q.__webglFramebuffer[Rt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ht)for(let Rt=0,Xt=gt.length;Rt<Xt;Rt++){let qt=i.get(gt[Rt]);qt.__webglTexture===void 0&&(qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&tt(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Rt=0;Rt<gt.length;Rt++){let Xt=gt[Rt];q.__webglColorRenderbuffer[Rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Rt]);let qt=r.convert(Xt.format,Xt.colorSpace),wt=r.convert(Xt.type),Mt=v(Xt.internalFormat,qt,wt,Xt.colorSpace,P.isXRRenderTarget===!0),Kt=re(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,Mt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,q.__webglColorRenderbuffer[Rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),vt(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),ut(n.TEXTURE_CUBE_MAP,E);for(let Rt=0;Rt<6;Rt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Xt=0;Xt<E.mipmaps.length;Xt++)dt(q.__webglFramebuffer[Rt][Xt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Xt);else dt(q.__webglFramebuffer[Rt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);x(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let Rt=0,Xt=gt.length;Rt<Xt;Rt++){let qt=gt[Rt],wt=i.get(qt),Mt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Mt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,wt.__webglTexture),ut(Mt,qt),dt(q.__webglFramebuffer,P,qt,n.COLOR_ATTACHMENT0+Rt,Mt,0),x(qt)&&p(Mt)}e.unbindTexture()}else{let Rt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Rt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Rt,st.__webglTexture),ut(Rt,E),E.mipmaps&&E.mipmaps.length>0)for(let Xt=0;Xt<E.mipmaps.length;Xt++)dt(q.__webglFramebuffer[Xt],P,E,n.COLOR_ATTACHMENT0,Rt,Xt);else dt(q.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,Rt,0);x(E)&&p(Rt),e.unbindTexture()}P.depthBuffer&&bt(P)}function _t(P){let E=P.textures;for(let q=0,st=E.length;q<st;q++){let gt=E[q];if(x(gt)){let lt=_(P),Ht=i.get(gt).__webglTexture;e.bindTexture(lt,Ht),p(lt),e.unbindTexture()}}}let pt=[],mt=[];function Et(P){if(P.samples>0){if(tt(P)===!1){let E=P.textures,q=P.width,st=P.height,gt=n.COLOR_BUFFER_BIT,lt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=i.get(P),Rt=E.length>1;if(Rt)for(let qt=0;qt<E.length;qt++)e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);let Xt=P.texture.mipmaps;Xt&&Xt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let qt=0;qt<E.length;qt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(gt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(gt|=n.STENCIL_BUFFER_BIT)),Rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[qt]);let wt=i.get(E[qt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,wt,0)}n.blitFramebuffer(0,0,q,st,0,0,q,st,gt,n.NEAREST),c===!0&&(pt.length=0,mt.length=0,pt.push(n.COLOR_ATTACHMENT0+qt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(pt.push(lt),mt.push(lt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,mt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Rt)for(let qt=0;qt<E.length;qt++){e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[qt]);let wt=i.get(E[qt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.TEXTURE_2D,wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function re(P){return Math.min(s.maxSamples,P.samples)}function tt(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function et(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Lt(P,E){let q=P.colorSpace,st=P.format,gt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Zr&&q!==Is&&(be.getTransfer(q)===De?(st!==Ai||gt!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function kt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=R,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=Q,this.setTextureCube=O,this.rebindTextures=it,this.setupRenderTarget=L,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=tt}function av(n,t){function e(i,s=Is){let r,o=be.getTransfer(s);if(i===Vi)return n.UNSIGNED_BYTE;if(i===Eh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ch)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wu)return n.BYTE;if(i===Xu)return n.SHORT;if(i===oa)return n.UNSIGNED_SHORT;if(i===Ah)return n.INT;if(i===pr)return n.UNSIGNED_INT;if(i===Hi)return n.FLOAT;if(i===mr)return n.HALF_FLOAT;if(i===Zu)return n.ALPHA;if(i===ju)return n.RGB;if(i===Ai)return n.RGBA;if(i===jo)return n.DEPTH_COMPONENT;if(i===la)return n.DEPTH_STENCIL;if(i===ca)return n.RED;if(i===Rh)return n.RED_INTEGER;if(i===Ju)return n.RG;if(i===Ih)return n.RG_INTEGER;if(i===Ph)return n.RGBA_INTEGER;if(i===Al||i===El||i===Cl||i===Rl)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===El)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lh||i===Dh||i===kh||i===Uh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nh||i===Fh||i===Bh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nh||i===Fh)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Oh||i===zh||i===Vh||i===Hh||i===Gh||i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===jh||i===Jh||i===Qh||i===$h)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Oh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$h)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kh||i===t0||i===e0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Kh)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===t0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===e0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===n0||i===i0||i===s0||i===r0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===n0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===i0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===s0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===r0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===aa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new xl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new bn({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends Ss{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,g=typeof XRWebGLBinding<"u",x=new yf,p={},_=e.getContextAttributes(),v=null,y=null,b=[],M=[],T=new le,A=null,w=new mn;w.viewport=new _e;let S=new mn;S.viewport=new _e;let C=[w,S],R=new ph,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let G=b[F];return G===void 0&&(G=new ta,b[F]=G),G.getTargetRaySpace()},this.getControllerGrip=function(F){let G=b[F];return G===void 0&&(G=new ta,b[F]=G),G.getGripSpace()},this.getHand=function(F){let G=b[F];return G===void 0&&(G=new ta,b[F]=G),G.getHandSpace()};function B(F){let G=M.indexOf(F.inputSource);if(G===-1)return;let dt=b[G];dt!==void 0&&(dt.update(F.inputSource,F.frame,l||o),dt.dispatchEvent({type:F.type,data:F.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Q);for(let F=0;F<b.length;F++){let G=M[F];G!==null&&(M[F]=null,b[F].disconnect(G))}U=null,N=null,x.reset();for(let F in p)delete p[F];t.setRenderTarget(v),f=null,d=null,u=null,s=null,y=null,J.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,vt=null,ht=null;_.depth&&(ht=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=_.stencil?la:jo,vt=_.stencil?aa:pr);let bt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new wi(d.textureWidth,d.textureHeight,{format:Ai,type:Vi,depthTexture:new gl(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let dt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new wi(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(F){for(let G=0;G<F.removed.length;G++){let dt=F.removed[G],vt=M.indexOf(dt);vt>=0&&(M[vt]=null,b[vt].disconnect(dt))}for(let G=0;G<F.added.length;G++){let dt=F.added[G],vt=M.indexOf(dt);if(vt===-1){for(let bt=0;bt<b.length;bt++)if(bt>=M.length){M.push(dt),vt=bt;break}else if(M[bt]===null){M[bt]=dt,vt=bt;break}if(vt===-1)break}let ht=b[vt];ht&&ht.connect(dt)}}let O=new H,rt=new H;function K(F,G,dt){O.setFromMatrixPosition(G.matrixWorld),rt.setFromMatrixPosition(dt.matrixWorld);let vt=O.distanceTo(rt),ht=G.projectionMatrix.elements,bt=dt.projectionMatrix.elements,it=ht[14]/(ht[10]-1),L=ht[14]/(ht[10]+1),_t=(ht[9]+1)/ht[5],pt=(ht[9]-1)/ht[5],mt=(ht[8]-1)/ht[0],Et=(bt[8]+1)/bt[0],re=it*mt,tt=it*Et,et=vt/(-mt+Et),Lt=et*-mt;if(G.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Lt),F.translateZ(et),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ht[10]===-1)F.projectionMatrix.copy(G.projectionMatrix),F.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let kt=it+et,P=L+et,E=re-Lt,q=tt+(vt-Lt),st=_t*L/P*kt,gt=pt*L/P*kt;F.projectionMatrix.makePerspective(E,q,st,gt,kt,P),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ct(F,G){G===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(G.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let G=F.near,dt=F.far;x.texture!==null&&(x.depthNear>0&&(G=x.depthNear),x.depthFar>0&&(dt=x.depthFar)),R.near=S.near=w.near=G,R.far=S.far=w.far=dt,(U!==R.near||N!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),U=R.near,N=R.far),R.layers.mask=F.layers.mask|6,w.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let vt=F.parent,ht=R.cameras;ct(R,vt);for(let bt=0;bt<ht.length;bt++)ct(ht[bt],vt);ht.length===2?K(R,w,S):R.projectionMatrix.copy(w.projectionMatrix),ut(F,R,vt)};function ut(F,G,dt){dt===null?F.matrix.copy(G.matrixWorld):(F.matrix.copy(dt.matrixWorld),F.matrix.invert(),F.matrix.multiply(G.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(G.projectionMatrix),F.projectionMatrixInverse.copy(G.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=jc*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(F){c=F,d!==null&&(d.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(F){return p[F]};let Pt=null;function Y(F,G){if(h=G.getViewerPose(l||o),m=G,h!==null){let dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let vt=!1;dt.length!==R.cameras.length&&(R.cameras.length=0,vt=!0);for(let L=0;L<dt.length;L++){let _t=dt[L],pt=null;if(f!==null)pt=f.getViewport(_t);else{let Et=u.getViewSubImage(d,_t);pt=Et.viewport,L===0&&(t.setRenderTargetTextures(y,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(y))}let mt=C[L];mt===void 0&&(mt=new mn,mt.layers.enable(L),mt.viewport=new _e,C[L]=mt),mt.matrix.fromArray(_t.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(_t.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(pt.x,pt.y,pt.width,pt.height),L===0&&(R.matrix.copy(mt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),vt===!0&&R.cameras.push(mt)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let L=u.getDepthInformation(dt[0]);L&&L.isValid&&L.texture&&x.init(L,s.renderState)}if(ht&&ht.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let L=0;L<dt.length;L++){let _t=dt[L].camera;if(_t){let pt=p[_t];pt||(pt=new xl,p[_t]=pt);let mt=u.getCameraImage(_t);pt.sourceTexture=mt}}}}for(let dt=0;dt<b.length;dt++){let vt=M[dt],ht=b[dt];vt!==null&&ht!==void 0&&ht.update(vt,G,l||o)}Pt&&Pt(F,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),m=null}let J=new fm;J.setAnimationLoop(Y),this.setAnimationLoop=function(F){Pt=F},this.dispose=function(){}}},io=new Fi,hv=new ge;function uv(n,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,ef(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,_,v):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Cn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Cn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(x.envMap.value=v,io.copy(y),io.x*=-1,io.y*=-1,io.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(io.y*=-1,io.z*=-1),x.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(io)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,_,v){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=v*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,_){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let _=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(m(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",x));let b=v.program;i.updateUBOMapping(_,b);let M=t.render.frame;r[_.id]!==M&&(d(_),r[_.id]=M)}function h(_){let v=u();_.__bindingPointIndex=v;let y=n.createBuffer(),b=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=s[_.id],y=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,T=y.length;M<T;M++){let A=Array.isArray(y[M])?y[M]:[y[M]];for(let w=0,S=A.length;w<S;w++){let C=A[w];if(f(C,M,w,b)===!0){let R=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],N=0;for(let B=0;B<U.length;B++){let k=U[B],Q=g(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,R+N,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,N),N+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,v,y,b){let M=_.value,T=v+"_"+y;if(b[T]===void 0)return typeof M=="number"||typeof M=="boolean"?b[T]=M:b[T]=M.clone(),!0;{let A=b[T];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return b[T]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function m(_){let v=_.uniforms,y=0,b=16;for(let T=0,A=v.length;T<A;T++){let w=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,C=w.length;S<C;S++){let R=w[S],U=Array.isArray(R.value)?R.value:[R.value];for(let N=0,B=U.length;N<B;N++){let k=U[N],Q=g(k),O=y%b,rt=O%Q.boundary,K=O+rt;y+=rt,K!==0&&b-K<Q.storage&&(y+=b-K),R.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=Q.storage}}}let M=y%b;return M>0&&(y+=b-M),_.__size=y,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function x(_){let v=_.target;v.removeEventListener("dispose",x);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var da=class{constructor(t={}){let{canvas:e=Bp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Je;let M=0,T=0,A=null,w=-1,S=null,C=new _e,R=new _e,U=null,N=new Vt(0),B=0,k=e.width,Q=e.height,O=1,rt=null,K=null,ct=new _e(0,0,k,Q),ut=new _e(0,0,k,Q),Pt=!1,Y=new na,J=!1,F=!1,G=new ge,dt=new H,vt=new _e,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function it(){return A===null?O:1}let L=i;function _t(I,Z){return e.getContext(I,Z)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",At,!1),L===null){let Z="webgl2";if(L=_t(Z,I),L===null)throw _t(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let pt,mt,Et,re,tt,et,Lt,kt,P,E,q,st,gt,lt,Ht,Rt,Xt,qt,wt,Mt,Kt,$t,Ft,de;function W(){pt=new I3(L),pt.init(),$t=new av(L,pt),mt=new S3(L,pt,t,$t),Et=new rv(L,pt),mt.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),re=new D3(L),tt=new q_,et=new ov(L,pt,Et,tt,mt,$t,re),Lt=new T3(y),kt=new R3(y),P=new O2(L),Ft=new b3(L,P),E=new P3(L,P,re,Ft),q=new U3(L,E,P,re),wt=new k3(L,mt,et),Rt=new w3(tt),st=new X_(y,Lt,kt,pt,mt,Ft,Rt),gt=new uv(y,tt),lt=new Z_,Ht=new tv(pt),qt=new v3(y,Lt,kt,Et,q,f,c),Xt=new iv(y,q,mt),de=new fv(L,re,mt,Et),Mt=new M3(L,pt,re),Kt=new L3(L,pt,re),re.programs=st.programs,y.capabilities=mt,y.extensions=pt,y.properties=tt,y.renderLists=lt,y.shadowMap=Xt,y.state=Et,y.info=re}W();let It=new _f(y,L);this.xr=It,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let I=pt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=pt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(I){I!==void 0&&(O=I,this.setSize(k,Q,!1))},this.getSize=function(I){return I.set(k,Q)},this.setSize=function(I,Z,ot=!0){if(It.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=I,Q=Z,e.width=Math.floor(I*O),e.height=Math.floor(Z*O),ot===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(k*O,Q*O).floor()},this.setDrawingBufferSize=function(I,Z,ot){k=I,Q=Z,O=ot,e.width=Math.floor(I*ot),e.height=Math.floor(Z*ot),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy(ct)},this.setViewport=function(I,Z,ot,at){I.isVector4?ct.set(I.x,I.y,I.z,I.w):ct.set(I,Z,ot,at),Et.viewport(C.copy(ct).multiplyScalar(O).round())},this.getScissor=function(I){return I.copy(ut)},this.setScissor=function(I,Z,ot,at){I.isVector4?ut.set(I.x,I.y,I.z,I.w):ut.set(I,Z,ot,at),Et.scissor(R.copy(ut).multiplyScalar(O).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(I){Et.setScissorTest(Pt=I)},this.setOpaqueSort=function(I){rt=I},this.setTransparentSort=function(I){K=I},this.getClearColor=function(I){return I.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,ot=!0){let at=0;if(I){let j=!1;if(A!==null){let Ct=A.texture.format;j=Ct===Ph||Ct===Ih||Ct===Rh}if(j){let Ct=A.texture.type,Bt=Ct===Vi||Ct===pr||Ct===oa||Ct===aa||Ct===Eh||Ct===Ch,Yt=qt.getClearColor(),zt=qt.getClearAlpha(),se=Yt.r,oe=Yt.g,te=Yt.b;Bt?(m[0]=se,m[1]=oe,m[2]=te,m[3]=zt,L.clearBufferuiv(L.COLOR,0,m)):(g[0]=se,g[1]=oe,g[2]=te,g[3]=zt,L.clearBufferiv(L.COLOR,0,g))}else at|=L.COLOR_BUFFER_BIT}Z&&(at|=L.DEPTH_BUFFER_BIT),ot&&(at|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),qt.dispose(),lt.dispose(),Ht.dispose(),tt.dispose(),Lt.dispose(),kt.dispose(),q.dispose(),Ft.dispose(),de.dispose(),st.dispose(),It.dispose(),It.removeEventListener("sessionstart",Ki),It.removeEventListener("sessionend",_d),Or.stop()};function Ut(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=re.autoReset,Z=Xt.enabled,ot=Xt.autoUpdate,at=Xt.needsUpdate,j=Xt.type;W(),re.autoReset=I,Xt.enabled=Z,Xt.autoUpdate=ot,Xt.needsUpdate=at,Xt.type=j}function At(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function yt(I){let Z=I.target;Z.removeEventListener("dispose",yt),Zt(Z)}function Zt(I){fe(I),tt.remove(I)}function fe(I){let Z=tt.get(I).programs;Z!==void 0&&(Z.forEach(function(ot){st.releaseProgram(ot)}),I.isShaderMaterial&&st.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,ot,at,j,Ct){Z===null&&(Z=ht);let Bt=j.isMesh&&j.matrixWorld.determinant()<0,Yt=Kg(I,Z,ot,at,j);Et.setMaterial(at,Bt);let zt=ot.index,se=1;if(at.wireframe===!0){if(zt=E.getWireframeAttribute(ot),zt===void 0)return;se=2}let oe=ot.drawRange,te=ot.attributes.position,xe=oe.start*se,Ne=(oe.start+oe.count)*se;Ct!==null&&(xe=Math.max(xe,Ct.start*se),Ne=Math.min(Ne,(Ct.start+Ct.count)*se)),zt!==null?(xe=Math.max(xe,0),Ne=Math.min(Ne,zt.count)):te!=null&&(xe=Math.max(xe,0),Ne=Math.min(Ne,te.count));let sn=Ne-xe;if(sn<0||sn===1/0)return;Ft.setup(j,at,Yt,ot,zt);let qe,ze=Mt;if(zt!==null&&(qe=P.get(zt),ze=Kt,ze.setIndex(qe)),j.isMesh)at.wireframe===!0?(Et.setLineWidth(at.wireframeLinewidth*it()),ze.setMode(L.LINES)):ze.setMode(L.TRIANGLES);else if(j.isLine){let ee=at.linewidth;ee===void 0&&(ee=1),Et.setLineWidth(ee*it()),j.isLineSegments?ze.setMode(L.LINES):j.isLineLoop?ze.setMode(L.LINE_LOOP):ze.setMode(L.LINE_STRIP)}else j.isPoints?ze.setMode(L.POINTS):j.isSprite&&ze.setMode(L.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Jo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ze.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))ze.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let ee=j._multiDrawStarts,$e=j._multiDrawCounts,Se=j._multiDrawCount,ai=zt?P.get(zt).bytesPerElement:1,Io=tt.get(at).currentProgram.getUniforms();for(let li=0;li<Se;li++)Io.setValue(L,"_gl_DrawID",li),ze.render(ee[li]/ai,$e[li])}else if(j.isInstancedMesh)ze.renderInstances(xe,sn,j.count);else if(ot.isInstancedBufferGeometry){let ee=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,$e=Math.min(ot.instanceCount,ee);ze.renderInstances(xe,sn,$e)}else ze.render(xe,sn)};function Ge(I,Z,ot){I.transparent===!0&&I.side===we&&I.forceSinglePass===!1?(I.side=Cn,I.needsUpdate=!0,yc(I,Z,ot),I.side=Ms,I.needsUpdate=!0,yc(I,Z,ot),I.side=we):yc(I,Z,ot)}this.compile=function(I,Z,ot=null){ot===null&&(ot=I),p=Ht.get(ot),p.init(Z),v.push(p),ot.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),I!==ot&&I.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let at=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ct=j.material;if(Ct)if(Array.isArray(Ct))for(let Bt=0;Bt<Ct.length;Bt++){let Yt=Ct[Bt];Ge(Yt,ot,j),at.add(Yt)}else Ge(Ct,ot,j),at.add(Ct)}),p=v.pop(),at},this.compileAsync=function(I,Z,ot=null){let at=this.compile(I,Z,ot);return new Promise(j=>{function Ct(){if(at.forEach(function(Bt){tt.get(Bt).currentProgram.isReady()&&at.delete(Bt)}),at.size===0){j(I);return}setTimeout(Ct,10)}pt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Re=null;function ds(I){Re&&Re(I)}function Ki(){Or.stop()}function _d(){Or.start()}let Or=new fm;Or.setAnimationLoop(ds),typeof self<"u"&&Or.setContext(self),this.setAnimationLoop=function(I){Re=I,It.setAnimationLoop(I),I===null?Or.stop():Or.start()},It.addEventListener("sessionstart",Ki),It.addEventListener("sessionend",_d),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(It.cameraAutoUpdate===!0&&It.updateCamera(Z),Z=It.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Z,A),p=Ht.get(I,v.length),p.init(Z),v.push(p),G.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Y.setFromProjectionMatrix(G,Ui,Z.reversedDepth),F=this.localClippingEnabled,J=Rt.init(this.clippingPlanes,F),x=lt.get(I,_.length),x.init(),_.push(x),It.enabled===!0&&It.isPresenting===!0){let Ct=y.xr.getDepthSensingMesh();Ct!==null&&tu(Ct,Z,-1/0,y.sortObjects)}tu(I,Z,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(rt,K),bt=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,bt&&qt.addToRenderList(x,I),this.info.render.frame++,J===!0&&Rt.beginShadows();let ot=p.state.shadowsArray;Xt.render(ot,I,Z),J===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=x.opaque,j=x.transmissive;if(p.setupLights(),Z.isArrayCamera){let Ct=Z.cameras;if(j.length>0)for(let Bt=0,Yt=Ct.length;Bt<Yt;Bt++){let zt=Ct[Bt];bd(at,j,I,zt)}bt&&qt.render(I);for(let Bt=0,Yt=Ct.length;Bt<Yt;Bt++){let zt=Ct[Bt];vd(x,I,zt,zt.viewport)}}else j.length>0&&bd(at,j,I,Z),bt&&qt.render(I),vd(x,I,Z);A!==null&&T===0&&(et.updateMultisampleRenderTarget(A),et.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(y,I,Z),Ft.resetDefaultState(),w=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],J===!0&&Rt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function tu(I,Z,ot,at){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)ot=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Y.intersectsSprite(I)){at&&vt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(G);let Bt=q.update(I),Yt=I.material;Yt.visible&&x.push(I,Bt,Yt,ot,vt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Y.intersectsObject(I))){let Bt=q.update(I),Yt=I.material;if(at&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),vt.copy(I.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),vt.copy(Bt.boundingSphere.center)),vt.applyMatrix4(I.matrixWorld).applyMatrix4(G)),Array.isArray(Yt)){let zt=Bt.groups;for(let se=0,oe=zt.length;se<oe;se++){let te=zt[se],xe=Yt[te.materialIndex];xe&&xe.visible&&x.push(I,Bt,xe,ot,vt.z,te)}}else Yt.visible&&x.push(I,Bt,Yt,ot,vt.z,null)}}let Ct=I.children;for(let Bt=0,Yt=Ct.length;Bt<Yt;Bt++)tu(Ct[Bt],Z,ot,at)}function vd(I,Z,ot,at){let j=I.opaque,Ct=I.transmissive,Bt=I.transparent;p.setupLightsView(ot),J===!0&&Rt.setGlobalState(y.clippingPlanes,ot),at&&Et.viewport(C.copy(at)),j.length>0&&xc(j,Z,ot),Ct.length>0&&xc(Ct,Z,ot),Bt.length>0&&xc(Bt,Z,ot),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function bd(I,Z,ot,at){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[at.id]===void 0&&(p.state.transmissionRenderTarget[at.id]=new wi(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?mr:Vi,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));let Ct=p.state.transmissionRenderTarget[at.id],Bt=at.viewport||C;Ct.setSize(Bt.z*y.transmissionResolutionScale,Bt.w*y.transmissionResolutionScale);let Yt=y.getRenderTarget(),zt=y.getActiveCubeFace(),se=y.getActiveMipmapLevel();y.setRenderTarget(Ct),y.getClearColor(N),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),bt&&qt.render(ot);let oe=y.toneMapping;y.toneMapping=Rs;let te=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),p.setupLightsView(at),J===!0&&Rt.setGlobalState(y.clippingPlanes,at),xc(I,ot,at),et.updateMultisampleRenderTarget(Ct),et.updateRenderTargetMipmap(Ct),pt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Ne=0,sn=Z.length;Ne<sn;Ne++){let qe=Z[Ne],ze=qe.object,ee=qe.geometry,$e=qe.material,Se=qe.group;if($e.side===we&&ze.layers.test(at.layers)){let ai=$e.side;$e.side=Cn,$e.needsUpdate=!0,Md(ze,ot,at,ee,$e,Se),$e.side=ai,$e.needsUpdate=!0,xe=!0}}xe===!0&&(et.updateMultisampleRenderTarget(Ct),et.updateRenderTargetMipmap(Ct))}y.setRenderTarget(Yt,zt,se),y.setClearColor(N,B),te!==void 0&&(at.viewport=te),y.toneMapping=oe}function xc(I,Z,ot){let at=Z.isScene===!0?Z.overrideMaterial:null;for(let j=0,Ct=I.length;j<Ct;j++){let Bt=I[j],Yt=Bt.object,zt=Bt.geometry,se=Bt.group,oe=Bt.material;oe.allowOverride===!0&&at!==null&&(oe=at),Yt.layers.test(ot.layers)&&Md(Yt,Z,ot,zt,oe,se)}}function Md(I,Z,ot,at,j,Ct){I.onBeforeRender(y,Z,ot,at,j,Ct),I.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(y,Z,ot,at,I,Ct),j.transparent===!0&&j.side===we&&j.forceSinglePass===!1?(j.side=Cn,j.needsUpdate=!0,y.renderBufferDirect(ot,Z,at,j,I,Ct),j.side=Ms,j.needsUpdate=!0,y.renderBufferDirect(ot,Z,at,j,I,Ct),j.side=we):y.renderBufferDirect(ot,Z,at,j,I,Ct),I.onAfterRender(y,Z,ot,at,j,Ct)}function yc(I,Z,ot){Z.isScene!==!0&&(Z=ht);let at=tt.get(I),j=p.state.lights,Ct=p.state.shadowsArray,Bt=j.state.version,Yt=st.getParameters(I,j.state,Ct,Z,ot),zt=st.getProgramCacheKey(Yt),se=at.programs;at.environment=I.isMeshStandardMaterial?Z.environment:null,at.fog=Z.fog,at.envMap=(I.isMeshStandardMaterial?kt:Lt).get(I.envMap||at.environment),at.envMapRotation=at.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,se===void 0&&(I.addEventListener("dispose",yt),se=new Map,at.programs=se);let oe=se.get(zt);if(oe!==void 0){if(at.currentProgram===oe&&at.lightsStateVersion===Bt)return wd(I,Yt),oe}else Yt.uniforms=st.getUniforms(I),I.onBeforeCompile(Yt,y),oe=st.acquireProgram(Yt,zt),se.set(zt,oe),at.uniforms=Yt.uniforms;let te=at.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(te.clippingPlanes=Rt.uniform),wd(I,Yt),at.needsLights=e2(I),at.lightsStateVersion=Bt,at.needsLights&&(te.ambientLightColor.value=j.state.ambient,te.lightProbe.value=j.state.probe,te.directionalLights.value=j.state.directional,te.directionalLightShadows.value=j.state.directionalShadow,te.spotLights.value=j.state.spot,te.spotLightShadows.value=j.state.spotShadow,te.rectAreaLights.value=j.state.rectArea,te.ltc_1.value=j.state.rectAreaLTC1,te.ltc_2.value=j.state.rectAreaLTC2,te.pointLights.value=j.state.point,te.pointLightShadows.value=j.state.pointShadow,te.hemisphereLights.value=j.state.hemi,te.directionalShadowMap.value=j.state.directionalShadowMap,te.directionalShadowMatrix.value=j.state.directionalShadowMatrix,te.spotShadowMap.value=j.state.spotShadowMap,te.spotLightMatrix.value=j.state.spotLightMatrix,te.spotLightMap.value=j.state.spotLightMap,te.pointShadowMap.value=j.state.pointShadowMap,te.pointShadowMatrix.value=j.state.pointShadowMatrix),at.currentProgram=oe,at.uniformsList=null,oe}function Sd(I){if(I.uniformsList===null){let Z=I.currentProgram.getUniforms();I.uniformsList=fa.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function wd(I,Z){let ot=tt.get(I);ot.outputColorSpace=Z.outputColorSpace,ot.batching=Z.batching,ot.batchingColor=Z.batchingColor,ot.instancing=Z.instancing,ot.instancingColor=Z.instancingColor,ot.instancingMorph=Z.instancingMorph,ot.skinning=Z.skinning,ot.morphTargets=Z.morphTargets,ot.morphNormals=Z.morphNormals,ot.morphColors=Z.morphColors,ot.morphTargetsCount=Z.morphTargetsCount,ot.numClippingPlanes=Z.numClippingPlanes,ot.numIntersection=Z.numClipIntersection,ot.vertexAlphas=Z.vertexAlphas,ot.vertexTangents=Z.vertexTangents,ot.toneMapping=Z.toneMapping}function Kg(I,Z,ot,at,j){Z.isScene!==!0&&(Z=ht),et.resetTextureUnits();let Ct=Z.fog,Bt=at.isMeshStandardMaterial?Z.environment:null,Yt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Zr,zt=(at.isMeshStandardMaterial?kt:Lt).get(at.envMap||Bt),se=at.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,oe=!!ot.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),te=!!ot.morphAttributes.position,xe=!!ot.morphAttributes.normal,Ne=!!ot.morphAttributes.color,sn=Rs;at.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(sn=y.toneMapping);let qe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ze=qe!==void 0?qe.length:0,ee=tt.get(at),$e=p.state.lights;if(J===!0&&(F===!0||I!==S)){let Hn=I===S&&at.id===w;Rt.setState(at,I,Hn)}let Se=!1;at.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==$e.state.version||ee.outputColorSpace!==Yt||j.isBatchedMesh&&ee.batching===!1||!j.isBatchedMesh&&ee.batching===!0||j.isBatchedMesh&&ee.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&ee.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&ee.instancing===!1||!j.isInstancedMesh&&ee.instancing===!0||j.isSkinnedMesh&&ee.skinning===!1||!j.isSkinnedMesh&&ee.skinning===!0||j.isInstancedMesh&&ee.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ee.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ee.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ee.instancingMorph===!1&&j.morphTexture!==null||ee.envMap!==zt||at.fog===!0&&ee.fog!==Ct||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Rt.numPlanes||ee.numIntersection!==Rt.numIntersection)||ee.vertexAlphas!==se||ee.vertexTangents!==oe||ee.morphTargets!==te||ee.morphNormals!==xe||ee.morphColors!==Ne||ee.toneMapping!==sn||ee.morphTargetsCount!==ze)&&(Se=!0):(Se=!0,ee.__version=at.version);let ai=ee.currentProgram;Se===!0&&(ai=yc(at,Z,j));let Io=!1,li=!1,Xa=!1,Ke=ai.getUniforms(),bi=ee.uniforms;if(Et.useProgram(ai.program)&&(Io=!0,li=!0,Xa=!0),at.id!==w&&(w=at.id,li=!0),Io||S!==I){Et.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ke.setValue(L,"projectionMatrix",I.projectionMatrix),Ke.setValue(L,"viewMatrix",I.matrixWorldInverse);let Qn=Ke.map.cameraPosition;Qn!==void 0&&Qn.setValue(L,dt.setFromMatrixPosition(I.matrixWorld)),mt.logarithmicDepthBuffer&&Ke.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Ke.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),S!==I&&(S=I,li=!0,Xa=!0)}if(j.isSkinnedMesh){Ke.setOptional(L,j,"bindMatrix"),Ke.setOptional(L,j,"bindMatrixInverse");let Hn=j.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),Ke.setValue(L,"boneTexture",Hn.boneTexture,et))}j.isBatchedMesh&&(Ke.setOptional(L,j,"batchingTexture"),Ke.setValue(L,"batchingTexture",j._matricesTexture,et),Ke.setOptional(L,j,"batchingIdTexture"),Ke.setValue(L,"batchingIdTexture",j._indirectTexture,et),Ke.setOptional(L,j,"batchingColorTexture"),j._colorsTexture!==null&&Ke.setValue(L,"batchingColorTexture",j._colorsTexture,et));let Mi=ot.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&wt.update(j,ot,ai),(li||ee.receiveShadow!==j.receiveShadow)&&(ee.receiveShadow=j.receiveShadow,Ke.setValue(L,"receiveShadow",j.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(bi.envMap.value=zt,bi.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&Z.environment!==null&&(bi.envMapIntensity.value=Z.environmentIntensity),li&&(Ke.setValue(L,"toneMappingExposure",y.toneMappingExposure),ee.needsLights&&t2(bi,Xa),Ct&&at.fog===!0&&gt.refreshFogUniforms(bi,Ct),gt.refreshMaterialUniforms(bi,at,O,Q,p.state.transmissionRenderTarget[I.id]),fa.upload(L,Sd(ee),bi,et)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(fa.upload(L,Sd(ee),bi,et),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Ke.setValue(L,"center",j.center),Ke.setValue(L,"modelViewMatrix",j.modelViewMatrix),Ke.setValue(L,"normalMatrix",j.normalMatrix),Ke.setValue(L,"modelMatrix",j.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let Hn=at.uniformsGroups;for(let Qn=0,eu=Hn.length;Qn<eu;Qn++){let zr=Hn[Qn];de.update(zr,ai),de.bind(zr,ai)}}return ai}function t2(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function e2(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,Z,ot){let at=tt.get(I);at.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),tt.get(I.texture).__webglTexture=Z,tt.get(I.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ot,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){let ot=tt.get(I);ot.__webglFramebuffer=Z,ot.__useDefaultFramebuffer=Z===void 0};let n2=L.createFramebuffer();this.setRenderTarget=function(I,Z=0,ot=0){A=I,M=Z,T=ot;let at=!0,j=null,Ct=!1,Bt=!1;if(I){let zt=tt.get(I);if(zt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(L.FRAMEBUFFER,null),at=!1;else if(zt.__webglFramebuffer===void 0)et.setupRenderTarget(I);else if(zt.__hasExternalTextures)et.rebindTextures(I,tt.get(I.texture).__webglTexture,tt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let te=I.depthTexture;if(zt.__boundDepthTexture!==te){if(te!==null&&tt.has(te)&&(I.width!==te.image.width||I.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(I)}}let se=I.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Bt=!0);let oe=tt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(oe[Z])?j=oe[Z][ot]:j=oe[Z],Ct=!0):I.samples>0&&et.useMultisampledRTT(I)===!1?j=tt.get(I).__webglMultisampledFramebuffer:Array.isArray(oe)?j=oe[ot]:j=oe,C.copy(I.viewport),R.copy(I.scissor),U=I.scissorTest}else C.copy(ct).multiplyScalar(O).floor(),R.copy(ut).multiplyScalar(O).floor(),U=Pt;if(ot!==0&&(j=n2),Et.bindFramebuffer(L.FRAMEBUFFER,j)&&at&&Et.drawBuffers(I,j),Et.viewport(C),Et.scissor(R),Et.setScissorTest(U),Ct){let zt=tt.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,zt.__webglTexture,ot)}else if(Bt){let zt=Z;for(let se=0;se<I.textures.length;se++){let oe=tt.get(I.textures[se]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+se,oe.__webglTexture,ot,zt)}}else if(I!==null&&ot!==0){let zt=tt.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zt.__webglTexture,ot)}w=-1},this.readRenderTargetPixels=function(I,Z,ot,at,j,Ct,Bt,Yt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Bt!==void 0&&(zt=zt[Bt]),zt){Et.bindFramebuffer(L.FRAMEBUFFER,zt);try{let se=I.textures[Yt],oe=se.format,te=se.type;if(!mt.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-at&&ot>=0&&ot<=I.height-j&&(I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Yt),L.readPixels(Z,ot,at,j,$t.convert(oe),$t.convert(te),Ct))}finally{let se=A!==null?tt.get(A).__webglFramebuffer:null;Et.bindFramebuffer(L.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(I,Z,ot,at,j,Ct,Bt,Yt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Bt!==void 0&&(zt=zt[Bt]),zt)if(Z>=0&&Z<=I.width-at&&ot>=0&&ot<=I.height-j){Et.bindFramebuffer(L.FRAMEBUFFER,zt);let se=I.textures[Yt],oe=se.format,te=se.type;if(!mt.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,xe),L.bufferData(L.PIXEL_PACK_BUFFER,Ct.byteLength,L.STREAM_READ),I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Yt),L.readPixels(Z,ot,at,j,$t.convert(oe),$t.convert(te),0);let Ne=A!==null?tt.get(A).__webglFramebuffer:null;Et.bindFramebuffer(L.FRAMEBUFFER,Ne);let sn=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Op(L,sn,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,xe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ct),L.deleteBuffer(xe),L.deleteSync(sn),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Z=null,ot=0){let at=Math.pow(2,-ot),j=Math.floor(I.image.width*at),Ct=Math.floor(I.image.height*at),Bt=Z!==null?Z.x:0,Yt=Z!==null?Z.y:0;et.setTexture2D(I,0),L.copyTexSubImage2D(L.TEXTURE_2D,ot,0,0,Bt,Yt,j,Ct),Et.unbindTexture()};let i2=L.createFramebuffer(),s2=L.createFramebuffer();this.copyTextureToTexture=function(I,Z,ot=null,at=null,j=0,Ct=null){Ct===null&&(j!==0?(Jo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=j,j=0):Ct=0);let Bt,Yt,zt,se,oe,te,xe,Ne,sn,qe=I.isCompressedTexture?I.mipmaps[Ct]:I.image;if(ot!==null)Bt=ot.max.x-ot.min.x,Yt=ot.max.y-ot.min.y,zt=ot.isBox3?ot.max.z-ot.min.z:1,se=ot.min.x,oe=ot.min.y,te=ot.isBox3?ot.min.z:0;else{let Mi=Math.pow(2,-j);Bt=Math.floor(qe.width*Mi),Yt=Math.floor(qe.height*Mi),I.isDataArrayTexture?zt=qe.depth:I.isData3DTexture?zt=Math.floor(qe.depth*Mi):zt=1,se=0,oe=0,te=0}at!==null?(xe=at.x,Ne=at.y,sn=at.z):(xe=0,Ne=0,sn=0);let ze=$t.convert(Z.format),ee=$t.convert(Z.type),$e;Z.isData3DTexture?(et.setTexture3D(Z,0),$e=L.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(et.setTexture2DArray(Z,0),$e=L.TEXTURE_2D_ARRAY):(et.setTexture2D(Z,0),$e=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment);let Se=L.getParameter(L.UNPACK_ROW_LENGTH),ai=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Io=L.getParameter(L.UNPACK_SKIP_PIXELS),li=L.getParameter(L.UNPACK_SKIP_ROWS),Xa=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,qe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,se),L.pixelStorei(L.UNPACK_SKIP_ROWS,oe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,te);let Ke=I.isDataArrayTexture||I.isData3DTexture,bi=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){let Mi=tt.get(I),Hn=tt.get(Z),Qn=tt.get(Mi.__renderTarget),eu=tt.get(Hn.__renderTarget);Et.bindFramebuffer(L.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,eu.__webglFramebuffer);for(let zr=0;zr<zt;zr++)Ke&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.get(I).__webglTexture,j,te+zr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.get(Z).__webglTexture,Ct,sn+zr)),L.blitFramebuffer(se,oe,Bt,Yt,xe,Ne,Bt,Yt,L.DEPTH_BUFFER_BIT,L.NEAREST);Et.bindFramebuffer(L.READ_FRAMEBUFFER,null),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(j!==0||I.isRenderTargetTexture||tt.has(I)){let Mi=tt.get(I),Hn=tt.get(Z);Et.bindFramebuffer(L.READ_FRAMEBUFFER,i2),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,s2);for(let Qn=0;Qn<zt;Qn++)Ke?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mi.__webglTexture,j,te+Qn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mi.__webglTexture,j),bi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Hn.__webglTexture,Ct,sn+Qn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Hn.__webglTexture,Ct),j!==0?L.blitFramebuffer(se,oe,Bt,Yt,xe,Ne,Bt,Yt,L.COLOR_BUFFER_BIT,L.NEAREST):bi?L.copyTexSubImage3D($e,Ct,xe,Ne,sn+Qn,se,oe,Bt,Yt):L.copyTexSubImage2D($e,Ct,xe,Ne,se,oe,Bt,Yt);Et.bindFramebuffer(L.READ_FRAMEBUFFER,null),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else bi?I.isDataTexture||I.isData3DTexture?L.texSubImage3D($e,Ct,xe,Ne,sn,Bt,Yt,zt,ze,ee,qe.data):Z.isCompressedArrayTexture?L.compressedTexSubImage3D($e,Ct,xe,Ne,sn,Bt,Yt,zt,ze,qe.data):L.texSubImage3D($e,Ct,xe,Ne,sn,Bt,Yt,zt,ze,ee,qe):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ct,xe,Ne,Bt,Yt,ze,ee,qe.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ct,xe,Ne,qe.width,qe.height,ze,qe.data):L.texSubImage2D(L.TEXTURE_2D,Ct,xe,Ne,Bt,Yt,ze,ee,qe);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ai),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Io),L.pixelStorei(L.UNPACK_SKIP_ROWS,li),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xa),Ct===0&&Z.generateMipmaps&&L.generateMipmap($e),Et.unbindTexture()},this.initRenderTarget=function(I){tt.get(I).__webglFramebuffer===void 0&&et.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?et.setTextureCube(I,0):I.isData3DTexture?et.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?et.setTexture2DArray(I,0):et.setTexture2D(I,0),Et.unbindTexture()},this.resetState=function(){M=0,T=0,A=null,Et.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var gr={Attack:{name:"Accurate",move:"Thrust",bonus:3},Strength:{name:"Aggressive",bonus:3},Defense:{name:"Defensive",bonus:3}},ma={fists:{name:"Unarmed",hands:0,ticks:4,accuracy:0,power:0,reach:1.34},dagger:{name:"Wooden dagger",hands:1,ticks:3,accuracy:10,power:1,reach:1.49,length:.335},shortSword:{name:"Wooden short sword",hands:1,ticks:4,accuracy:18,power:2,reach:1.63,length:.63},longSword:{name:"Wooden longsword",hands:2,ticks:6,accuracy:24,power:4,reach:1.79,length:.98}},bf={name:"Wooden shield",slot:"offhand",defense:24,about:"Strapped willow planks. Requires a one-handed weapon. +24 guard."},oo=["dagger","shortSword","longSword","shield"],d0=Object.fromEntries(oo.map(n=>{if(n==="shield")return[n,bf];let t=ma[n];return[n,{name:t.name,slot:"weapon",about:(t.hands===1?"One hand":"Two hands")+" \xB7 "+(t.ticks*.6).toFixed(1)+"s \xB7 +"+t.accuracy+" accuracy \xB7 +"+t.power+" power."}]})),ni=n=>ma[n.equipment.weapon?.id??"fists"];function xm(n,t,e){let i=e?d0[e]?.slot??(e==="torch"?"offhand":null):null;if(e&&(!i||n.equipment[i]?.id!==e))return"That isn\u2019t equipped.";let s=e?null:n.bag[t],r=i??(s?.id==="torch"?"offhand":d0[s?.id]?.slot);if(!r)return"You can\u2019t equip that.";if(s?.id==="shield"&&ni(n).hands!==1)return"Equip a one-handed weapon first.";if(s&&r==="offhand"&&ni(n).hands===2)return"The longsword takes both hands.";let o={...n.equipment,[r]:s},a=n.bag.slice();s&&(a[t]=null);let c=[n.equipment[r]],l=ma[o.weapon?.id??"fists"].hands;o.offhand&&(l===2||!l&&o.offhand.id==="shield")&&(c.push(o.offhand),o.offhand=null);for(let h of c){if(!h)continue;let u=s&&!a[t]?t:a.indexOf(null);if(u<0)return"Make room in your bag first.";a[u]=h}n.equipment=o,n.bag=a}var rs=28,Be={...d0,pork:{name:"Boar cut",about:"A thick cut of wild pork. Roast it at the quayside grill."},chop:{name:"Roast chop",food:6,about:"Crackling on one side. Charcoal on the other."},tusk:{name:"Boar tusk",about:"Ione buys these for the carver who makes her hairpins."},coin:{name:"Obols",stack:!0,about:"Good at any counter in Portus Debitum."},torch:{name:"Pitch torch",slot:"offhand",about:"Pine heartwood bound in pitch-soaked linen. Equip it to light the way."},line:{name:"Flax handline",about:"Enough for sardines. The fish stall keeps spare lines for newcomers."},rod:{name:"Reed rod",about:"Catches mullet. Replaces the handline automatically and saves one tick per cast."},net:{name:"Weighted net",about:"Unfurls at the cove for octopus. The fastest way to catch sardines."},bait:{name:"Sandworms",stack:!0,about:"One worm per cast at the outer pilings."},thyme:{name:"Wild thyme",stack:!0,about:"A pinch goes a long way on hot coals."},fish:{name:"Sardine",about:"Silver as a new coin. The wine bar pays four obols for it hot off the grill."},mullet:{name:"Red mullet",plural:"red mullet",about:"Two gold stripes along its flanks. Best with fresh thyme."},octopus:{name:"Octopus",plural:"octopuses",about:"You check the lid twice."},pearl:{name:"Rose pearl",about:"Found in the mouth of a fish under a feeding gull. Thaleia knows a buyer."},grilled:{name:"Grilled sardine",food:4,about:"Salty fingers for the rest of the day."},roast:{name:"Thyme mullet",plural:"thyme mullet",food:8,about:"A good reason to get up before sunrise."},skewer:{name:"Octopus skewer",food:14,about:"Crisp at the edges, tender in the middle."}},rn={shallows:{name:"Inner pier",catch:"fish",level:1,gear:["line","rod","net"],ticks:7,xp:12,point:[-7.1,-1.69],landing:[-7.1,-2.87]},pilings:{name:"Outer pilings",catch:"mullet",level:2,gear:["rod"],cost:{bait:1},ticks:8,xp:24,point:[-7.92,-5.43],landing:[-7.92,-4.31]},cove:{name:"Potter\u2019s cove",catch:"octopus",level:4,gear:["net"],ticks:9,xp:40,point:[-6.69,5.51],landing:[-5.14,5.62]}},xr={chop:{level:1,cost:{pork:1},ticks:5,xp:15},grilled:{level:1,cost:{fish:1},ticks:4,xp:12},roast:{level:2,cost:{mullet:1,thyme:1},ticks:5,xp:24},skewer:{level:4,cost:{octopus:1,thyme:1},ticks:6,xp:42}},xa={fish:{name:"Thaleia\u2019s stall",stock:{line:0,bait:1,rod:14,net:62,fish:5},buys:{fish:2,mullet:6,octopus:11,pearl:34},line:"I\u2019ll buy anything from the sea. Except sandals. I\u2019ve got my own."},fruit:{name:"Ione\u2019s stall",stock:{thyme:2,grilled:7},buys:{tusk:9,pork:3,fish:1,mullet:4,grilled:3,roast:8},line:"Rub a sprig between your fingers. There. Now imagine that on a mullet."},counter:{name:"The wine bar",stock:{grilled:6,roast:14,skewer:24},buys:{chop:7,grilled:4,roast:10,skewer:17,pearl:24},line:"The first table\u2019s still waiting on its supper. What have you got?"}},p0=["Fishing","Cooking",...Object.keys(gr),"Vitality"],Xn=n=>9+yr(n.xp.Vitality),_m=n=>32*(n-1)*(n-1),yr=n=>1+Math.floor(Math.sqrt(n/32)),fi=(n,t)=>n.bag.reduce((e,i)=>e+(i?.id===t?i.qty:0),0),dv=n=>n.bag.filter(Boolean).length,ga=n=>Number.isSafeInteger(n)&&n>0&&n<=1e8;function pv(){let n=Array(rs).fill(null);return n[0]={id:"line",qty:1},n[1]={id:"torch",qty:1},{equipment:{weapon:null,offhand:null},hp:10,style:"Attack",vitalityRemainder:0,issued:!1,bag:n,xp:Object.fromEntries(p0.map(t=>[t,0])),fed:0,pending:0,paid:!1,casts:0,tick:0,ground:[],breakfast:"new",credit:!1,shrine:!1}}var mv=["new","errand","story","bowl","watch","refund","jar","hired","regulars"];function vm(n){let t=pv();if(!n||!Array.isArray(n.bag)||n.bag.length!==rs)return t;let e=r=>Object.hasOwn(Be,r?.id)&&ga(r.qty)&&(Be[r.id].stack||r.qty===1);t.bag=n.bag.map(r=>e(r)?{id:r.id,qty:r.qty}:null);for(let r of["fed","pending","casts","tick"])ga(n[r])&&(t[r]=n[r]);for(let r of["credit","paid","shrine"])t[r]=n[r]===!0;for(let r of p0)ga(n.xp?.[r])&&(t.xp[r]=n.xp[r]);mv.includes(n.breakfast)&&(t.breakfast=n.breakfast),Array.isArray(n.ground)&&(t.ground=n.ground.filter(r=>e(r)&&Array.isArray(r.point)&&r.point.length===2&&r.point.every(Number.isFinite)).slice(0,rs)),t.issued=n.issued===!0,Object.hasOwn(gr,n.style)&&(t.style=n.style),t.hp=ga(n.hp)?Math.min(n.hp,Xn(t)):Xn(t),t.vitalityRemainder=ga(n.vitalityRemainder)?n.vitalityRemainder%3:0;let i=n.equipment?.weapon;e(i)&&Be[i.id].slot==="weapon"&&(t.equipment.weapon={id:i.id,qty:1});let s=n.equipment?.offhand;if(e(s)&&Be[s.id].slot==="offhand"&&ni(t).hands!==2&&(s.id!=="shield"||ni(t).hands===1)&&(t.equipment.offhand={id:s.id,qty:1}),!n.equipment&&!fi(t,"torch")&&!t.ground.some(r=>r.id==="torch")){let r=t.bag.indexOf(null),o={id:"torch",qty:1};r<0?t.equipment.offhand=o:t.bag[r]=o}return t}function Ps(n,t={},e={}){let i=n.bag.map(s=>s&&{...s});for(let[s,r]of Object.entries(t)){let o=r;for(let a=0;a<i.length&&o;a++){if(i[a]?.id!==s)continue;let c=Math.min(o,i[a].qty);o-=c,(i[a].qty-=c)||(i[a]=null)}if(o)return"You need "+r+" "+Be[s].name.toLowerCase()+"."}for(let[s,r]of Object.entries(e)){let o=r;if(!o)continue;let a=Be[s].stack,c=a&&i.find(l=>l?.id===s);if(c){c.qty+=o;continue}for(;o>0;){let l=i.indexOf(null);if(l<0)return"Bag full. Sell or drop something to make room.";let h=a?o:1;i[l]={id:s,qty:h},o-=h}}n.bag=i}function Ls(n,t=0){t&&!n.paid&&(n.pending+=t,n.paid=!0),n.pending&&!Ps(n,{},{coin:n.pending})&&(n.pending=0)}function Mf(n,t,e,i){let s=xa[t],r=(i?s?.buys:s?.stock)?.[e];return Number.isFinite(r)?i&&t==="fish"&&e==="fish"&&n.credit?r+1:r:null}var ym=Object.keys(rn),Dl=n=>ym[Math.floor(n/50)%ym.length];function kl(n,t){return rn[t].gear.filter(e=>fi(n,e)).at(-1)}function ao(n,t,e){let i=Object.hasOwn(rn,t)?rn[t]:null,s=i||(Object.hasOwn(xr,e)?xr[e]:null),r=i?"Fishing":"Cooking";if(!s)return"Unknown task.";if(yr(n.xp[r])<s.level)return"Requires "+r+" level "+s.level+".";if(i&&!kl(n,t))return"Get a "+Be[i.gear[0]].name.toLowerCase()+" at the fish stall.";for(let[o,a]of Object.entries(s.cost??{}))if(fi(n,o)<a)return"Missing "+Be[o].name.toLowerCase()+".";if(i&&dv(n)===rs)return"Bag full. Sell your catch at the fish stall."}function bm(n,t,e){if(!rn[t])return xr[e].ticks;let i=kl(n,t);return rn[t].ticks-(i==="net"?2:i==="rod"?1:0)}function Ll(n,t,e){let i=yr(n.xp[t]);n.xp[t]+=e;let s=yr(n.xp[t]);return{skill:t,xp:e,level:s,up:i<s}}function _r(n,t){let{type:e,id:i,shop:s,index:r}=t,o=Number.isInteger(r)?n.bag[r]:null;switch(e){case"buy":case"sell":{let a=e==="sell",c=t.qty??1,l=Mf(n,s,i,a);if(l===null||!ga(c)||c>1e4)return{error:"That trade isn\u2019t available."};if(!a&&["rod","net","line"].includes(i)&&(c>1||fi(n,i)))return{error:"You already have that tool."};let h={[i]:c},u={coin:l*c},d=Ps(n,a?h:u,a?u:h);return d?{error:d}:(Ls(n),{text:(a?"Sold ":"Bought ")+c+" \xD7 "+Be[i].name+" \xB7 "+(a?"+":"\u2212")+c*l+" obols"})}case"kit":return n.issued?{error:"You already have the practice set."}:Ps(n,{},Object.fromEntries(oo.map(c=>[c,1])))?{error:"Free four bag slots for the practice set."}:(n.issued=!0,{});case"stance":return Object.hasOwn(gr,i)?(n.style=i,{}):{error:"Unknown attack style."};case"equip":case"unequip":{if(e==="unequip"&&!i)return{error:"That isn\u2019t equipped."};if(e==="equip"&&!o)return{error:"Choose an item."};let a=xm(n,r,e==="unequip"?i:null);return a?{error:a}:(Ls(n),{})}case"move":return!o||!Number.isInteger(t.to)||t.to<0||t.to>=rs?{error:"Choose another slot."}:([n.bag[r],n.bag[t.to]]=[n.bag[t.to],o],{});case"drop":return!o||!Array.isArray(t.point)||t.point.length!==2||!t.point.every(Number.isFinite)||n.ground.length>=rs?{error:"Pick something up first."}:(n.ground.push({...o,point:t.point.slice()}),n.bag[r]=null,Ls(n),{text:"Dropped "+Be[o.id].name+"."});case"pickup":{let a=n.ground[r];if(!a||!Number.isInteger(r))return{error:"That\u2019s no longer there."};let c=Ps(n,{},{[a.id]:a.qty});return c?{error:c}:(n.ground.splice(r,1),{text:"Picked up "+Be[a.id].name+"."})}case"eat":{let a=Be[o?.id]?.food;if(!a)return{error:"That isn\u2019t a meal."};n.bag[r]=null;let c=Math.min(Xn(n)-n.hp,a);return n.hp+=c,n.fed+=a,Ls(n),c?{text:"You recover "+c+" health."}:{text:"+25% Fishing XP for the next "+n.fed+" catches."}}case"catch":{let a=rn[i];if(!Object.hasOwn(rn,i))return{error:"Choose a fishing spot."};let c=ao(n,i);if(c)return{error:c};let l=Dl(n.tick)===i,h=l&&(n.casts+1)%7===0,u=Ps(n,a.cost,{[a.catch]:1});if(u)return{error:u};n.casts++;let d=l&&!Ps(n,{},{[h?"pearl":a.catch]:1}),f=a.xp+(l?a.xp/2:0)+(n.fed?a.xp/4:0);return n.fed&&n.fed--,{caught:a.catch,quantity:d&&!h?2:1,pearl:!!(d&&h),...Ll(n,"Fishing",f)}}case"cook":{let a=xr[i];if(!Object.hasOwn(xr,i))return{error:"Choose a recipe."};let c=ao(n,null,i)||Ps(n,a.cost,{[i]:1});return c?{error:c}:{cooked:i,...Ll(n,"Cooking",a.xp)}}case"breakfast":{let c={new:{take:"errand"},errand:{hear:"story",pool:"bowl",return:"refund"},story:{pool:"bowl",return:"refund",hire:"watch"},bowl:{feed:"jar"},watch:{feed:"hired"},refund:{return:"regulars"}}[n.breakfast]?.[t.choice];if(typeof c!="string")return{error:"That errand has changed."};if(t.choice==="feed"&&!t.stall){let l=Ps(n,{fish:1});if(l)return{error:l}}if(n.breakfast=c,["jar","hired","regulars"].includes(c)){n.credit=!0;let l=!!Ps(n,{},{grilled:1});return l&&(n.pending+=4),Ls(n),{text:"Thaleia now pays 3 obols per sardine. "+(l?"4 obols held for a free slot.":"She wrapped up a grilled sardine for you.")}}return{}}default:return{error:"Unknown action."}}}var Tm=[-2,26],Mm={boar:{name:"Wild boar",level:3,hp:9,guard:8,attack:7,max:2,ticks:5,size:1,loot:[["pork",1],["tusk",.26]],examine:"It has dug up the boundary stone. Nobody has volunteered to put it back."},tusker:{name:"Old Tusk",level:7,hp:19,guard:13,attack:12,max:3,ticks:5,size:1.24,loot:[["pork",1],["tusk",1]],charge:5,examine:"The orchard wall has a gap exactly his width."}},gv=[["boar",.7,25.8],["boar",3.45,29.1],["boar",-2.6,32.6],["boar",.9,36.8],["tusker",7.6,35.6]],ya=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]),Sm=(n,t)=>Math.atan2(t[0]-n[0],t[1]-n[1]),Am=n=>(n.size-1)*.85,wf=(n,t)=>ni(n).reach+Am(t),Sf=1.8;function m0(n){let t=ni(n),e=s=>yr(n.xp[s])+8+(s===n.style?gr[s].bonus:0),i=n.equipment.offhand?.id==="shield"?bf.defense:0;return{attack:e("Attack")*(64+t.accuracy),guard:e("Defense")*(64+i),max:1+t.power+Math.floor((e("Strength")-9)/3),ticks:t.ticks,reach:t.reach}}function xv(n,t){return n>t?1-(t+2)/(2*(n+1)):n/(2*(t+1))}function wm(n,t,e,i){return n()<xv(t,e)?1+Math.floor(n()*i):0}function yv(n,t,e){if(!e)return[];let i=Xn(n),s=e*4+n.vitalityRemainder;n.vitalityRemainder=s%3;let r=[Ll(n,t,4*e),Ll(n,"Vitality",Math.floor(s/3))];return n.hp+=Xn(n)-i,r}function Em(n,t,e=Math.random){let i=gv.map(([v,y,b],M)=>({id:"game-"+M,type:v,spec:Mm[v],home:[y,b],point:[y,b],yaw:M*1.8,hp:Mm[v].hp,next:0,dead:0,steps:0,rest:3+M*2,goal:null})),s=null,r=!1,o=null,a=null,c=0,l=0,h=0,u=0,d=(v,y,b)=>ya(v,y.point)<=b+.21+Am(y.spec)&&t.clear(v,y.point);function f(){s&&(s.rest=l+5),s=null,r=!1,o=a=null}function m(){r=!1,o=null}function g(v,y){let b=i.find(M=>M.id===v);return!b||b.dead||!d(y,b,Sf)?!1:(s!==b&&(f(),s=b,b.goal=null,b.steps=0,b.next=Math.max(b.next,l+3)),r=!0,!0)}function x(v,y,b){let M=ya(v.point,y);if(M<.001)return;let T=Math.min(1,b/M),A=v.point.map((w,S)=>w+(y[S]-w)*T);if(!t.clear(v.point,A)){v.goal=null;return}v.yaw=Sm(v.point,y),v.point=A}function p(v,y,b){if(v.dead){if(l<v.dead)return;v.dead=0,v.point=v.home.slice(),v.hp=v.spec.hp,v.rest=l+4}if(!(b===v.id||l<v.rest)){if(v.hp<v.spec.hp&&v.hp++,!v.goal){let M=(y*7+l)*2.39996,T=1.34+.51*Math.sin(M*4),A=[v.home[0]+Math.sin(M)*T,v.home[1]+Math.cos(M)*T];v.goal=t.clear(v.point,A)?A:v.home.slice()}x(v,v.goal,.33),(!v.goal||ya(v.point,v.goal)<.01)&&(v.goal=null,v.rest=l+5+(l+y)%8)}}function _(v,y,b){if(v<=l)return[];l=v;let M=[];if(i.forEach((R,U)=>{R!==s&&p(R,U,b)}),!s)return l>=u&&n.hp<Xn(n)&&(n.hp++,u=l+9,M.push({type:"heal"})),M;let T=s,A=T.spec;u=l+12;let w=ya(y,T.point);if(w>5||ya(y,T.home)>6||!t.clear(y,T.point))return f(),[{type:"escape"}];let S=(R,U={})=>M.push({type:R,id:T.id,...U});if(T.yaw=Sm(T.point,a?.aim??y),o&&l>=o.at){if(d(y,T,o.reach)){let R=Math.min(T.hp,wm(e,o.attack,A.guard*64,o.max));if(T.hp-=R,S("strike",{damage:R,gains:yv(n,o.style,R)}),!T.hp){T.dead=l+24;let U=[];for(let[N,B]of A.loot)e()<B&&U.push(N);return S("slain",{drops:U}),f(),M}}o=null}if(a&&l>=a.at){let R=a.aim,U=R?ya(y,R)<.89:d(y,T,Sf),N=U?R?A.charge:wm(e,A.attack*64,m0(n).guard,A.max):0;if(n.hp=Math.max(0,n.hp-N),S("hurt",{damage:N,avoided:!U,blocked:U&&N===0}),a=null,!n.hp)return n.hp=Xn(n),T.hp=A.hp,f(),S("defeat"),M}if(!r&&b===T.id)return M;let C=wf(n,A);if(!a&&r&&w<C-.12&&w>.001&&x(T,y,Math.max(-.38,w-C)),!a&&!d(y,T,ni(n).reach))return!r&&w>3.2?(f(),S("escape"),M):(x(T,y,Math.min(.72,Math.max(0,w-C))),M);if(r&&!o&&l>=c&&d(y,T,ni(n).reach)){let R=m0(n);o={...R,style:n.style,at:l+1},c=l+R.ticks,S("swing",{weapon:n.equipment.weapon?.id,style:n.style})}if(!a&&l>=T.next&&d(y,T,Sf)){let R=A.charge&&++T.steps%3===2;a={at:l+(R?3:1),aim:R?y.slice():null},T.next=l+A.ticks+(R?2:0),S(R?"charge":"lunge",{aim:a.aim})}return M}return{herd:i,engage:g,interrupt:m,step:_,leave:f,get active(){return s},get attacking(){return r},get canEat(){return l>=h},eat(){h=l+3,s&&(c=Math.max(l,c)+2)}}}var Ul={value:0};function os(n,t,e=1){let i=typeof t=="function"?t:s=>Math.max(0,t-s.y)*e;return n.traverse(s=>{s.isMesh&&(s.userData.wind=i)}),n}function Cm(n){n.uniforms.harborTime=Ul,n.vertexShader=`attribute float freeEdge;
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
}`)}var Rm=new ia({depthPacking:o0,side:we});Rm.onBeforeCompile=Cm;var g0;function Im(n,t){if(!g0){let e=n.material;g0=e.clone(),g0.onBeforeCompile=(i,s)=>{e.onBeforeCompile(i,s),Cm(i)}}n.geometry.setAttribute("freeEdge",new Qe(t,1)),n.material=g0,n.customDepthMaterial=Rm}var xt=Math.PI,Dt=xt*2,D=Math.sin,X=Math.cos,St=(...n)=>new H(...n),Qt=(n,t,e)=>Math.max(t,Math.min(n,e));function ke(n=92){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function z(n,t=0,e=0,i=0,s=0){let r=new vs;return r.position.set(t,e,i),r.rotation.y=s,n?.add(r),r}var Pm=new ei({vertexColors:!0,roughness:.91,side:we}),_v=new cr().toNonIndexed(),vv=new ur(1,0),bv=new ur(1,1);function Mn(n,t,e,i=0,s=0,r=0){let o=new me(t,e);return n.add(o),o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,o}function Af(n,t,e,i,s,r,o=1,a=1,c=1){let l=Mn(n,e,Pm,i,s,r);return l.scale.set(o,a,c),l.userData.pigment=new Vt(t),l}var V=(n,t,e,i,s,r,o,a)=>Af(n,t,_v,e,i,s,r,o,a),$=(n,t,e,i,s,r,o=r,a=r,c=!1)=>Af(n,t,c?bv:vv,e,i,s,r,o,a);function Jt(n,t,e){let i=new ve;return i.setAttribute("position",new ne(e.flat(),3)),i.computeVertexNormals(),Af(n,t,i,0,0,0)}function tn(n,t,e,i=10,s=xt/i){let r=[],o=e.map(([a,c,l=c,h=0,u=0,d=0])=>Array.from({length:i},(f,m)=>{let g=m*Dt/i+s+d;return[h+c*D(g),a,u+l*X(g)]}));for(let a=1;a<o.length;a++){let c=o[a-1],l=o[a];for(let h=0;h<i;h++){let u=(h+1)%i;r.push(c[h],c[u],l[h],l[h],c[u],l[u]),a===1&&h&&u&&r.push(c[0],c[u],c[h]),a===o.length-1&&h&&u&&r.push(l[0],l[h],l[u])}}return Jt(n,t,r)}function nt(n,t,e,i,s,r,o,a=r,c=12){let l=tn(n,t,[[-o/2,r],[o/2,a]],c);return l.position.set(e,i,s),l}function ft(n,t,e,i,s,r=s,o=7){let a=St(...e),c=St(...i),l=a.clone().lerp(c,.5),h=nt(n,t,l.x,l.y,l.z,s,a.distanceTo(c),r,o);return h.quaternion.setFromUnitVectors(St(0,1,0),c.sub(a).normalize()),h}function Ee(n,t,e,i,s=i,r=7){for(let o=1;o<e.length;o++)ft(n,t,e[o-1],e[o],i+(s-i)*(o-1)/(e.length-1),i+(s-i)*o/(e.length-1),r)}function Ot(n){let t=0,e=[];n.traverse(d=>{d.isMesh&&(e.push(d),t+=d.geometry.attributes.position.count)});let i=e.some(d=>d.userData.wind||d.geometry.attributes.freeEdge)?new Float32Array(t):null,s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Float32Array(t*3),a=St(),c=new ge,l=new he;n.updateWorldMatrix(!0,!0);let h=n.matrixWorld.clone().invert(),u=0;for(let d of e){c.multiplyMatrices(h,d.matrixWorld),l.getNormalMatrix(c);let{position:f,normal:m,color:g}=d.geometry.attributes,x=d.userData.pigment;for(let p=0;p<f.count;p++)a.fromBufferAttribute(f,p).applyMatrix4(c),a.toArray(s,u),i&&(i[u/3]=d.userData.wind?.(a)??d.geometry.attributes.freeEdge?.getX(p)??0),a.fromBufferAttribute(m,p).applyNormalMatrix(l).toArray(r,u),g?a.fromBufferAttribute(g,p).toArray(o,u):x.toArray(o,u),u+=3}if(n.clear(),t){let d=new ve;for(let[m,g]of Object.entries({position:s,normal:r,color:o}))d.setAttribute(m,new Qe(g,3));let f=Mn(n,d,Pm);i&&Im(f,i)}return n}var Tf;function as(n,t,e,i,s,r=s){if(!Tf){let a=document.createElement("canvas");a.width=a.height=64;let c=a.getContext("2d"),l=c.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(40,18,24,.56)"),l.addColorStop(.55,"rgba(51,26,21,.22)"),l.addColorStop(1,"rgba(61,42,40,0)"),c.fillStyle=l,c.fillRect(0,0,64,64),Tf=new Ae({map:new En(a),transparent:!0,depthWrite:!1})}let o=Mn(n,new cn(s,r),Tf,t,e,i);return o.castShadow=o.receiveShadow=!1,o.rotation.x=-xt/2,o}function x0(n){n.traverse(t=>t.geometry?.dispose()),n.removeFromParent()}var Ie=(n,t=1)=>new Vt(n).multiplyScalar(t),lo=(n,t,e)=>new Vt(n).lerp(new Vt(t),e),Un="#773e20",Gi="#472519",Sn="#d69236",Ds="#ffd577";var Ef=new Map;function Mv(n,t){if(!Ef.has(t)){let s=ke(4831),r=new Uint8Array(16384*4);for(let c=0;c<16384;c++){let h=255-(t?14*((c+(c>>7))%2)+7*((c>>7)%3):0)-s()*(t?56:39);r.set([h,h,h,255],4*c)}let o=new ns(r,128,128);o.wrapS=o.wrapT=es,o.generateMipmaps=!0,o.minFilter=Ti,o.magFilter=An,o.needsUpdate=!0;let a=n.material.clone();a.map=o,a.color.multiplyScalar(1.025),Ef.set(t,a)}n.material=Ef.get(t);let e=n.geometry.attributes.position,i=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let r=t?2.77:4.53;i[2*s]=r*(e.getX(s)+e.getZ(s)*.74),i[2*s+1]=r*(e.getY(s)-e.getZ(s)*.33)}n.geometry.setAttribute("uv",new ne(i,2))}function ii(n,t,e){let i=z(n);return i.name=t,e(i),Ot(i),Mv(i.children[0],["linen","bordered","apron","Scarf ends","Tunic hem"].includes(t)),i}function Wi(n,t,e,{closed:i=!0,cap:s=i}={}){let r=[],o=[],a=[],c=Ie(t),l=e[0].length,h=(...g)=>{for(let x of g){r.push(x),o.push([x[0],x[1],x[2]]);let p=x[3]??1;a.push(c.r*p,c.g*p,c.b*p)}};for(let g=1;g<e.length;g++){let x=e[g-1],p=e[g];for(let _=0;_<(i?l:l-1);_++){let v=(_+1)%l;(g+_)%2?(h(x[_],x[v],p[_]),h(x[v],p[v],p[_])):(h(x[_],x[v],p[v]),h(x[_],p[v],p[_])),s&&_>0&&v&&(g===1&&h(x[0],x[v],x[_]),g===e.length-1&&h(p[0],p[_],p[v]))}}let u=Jt(n,t,o),d=u.geometry.attributes.normal,f=new Map,m=St();for(let g=0;g<r.length;g++){let x=r[g];f.has(x)||f.set(x,St()),f.get(x).add(m.fromBufferAttribute(d,g))}for(let g of f.values())g.normalize();for(let g=0;g<r.length;g++){let x=f.get(r[g]);m.fromBufferAttribute(d,g),m.dot(x)>.46&&m.lerp(x,i?.265:.155).normalize(),d.setXYZ(g,m.x,m.y,m.z)}return u.geometry.setAttribute("color",new ne(a,3)),u}function Ue(n,t,e,i=12,s=null,r=!0){return Wi(n,t,e.map(([o,a,c=a,l=0,h=0,u=1],d)=>Array.from({length:i},(f,m)=>{let g=Dt*m/i,x=[l+a*D(g),o,h+c*X(g),u];return s?s(x,g,d,m):x})),{cap:r})}function Me(n,t,e,i=7,s=[0,0,1]){let r=St(...s),o=e.map(c=>St(c[0],c[1],c[2])),a=e.map(([c,l,h,u,d=u,f=1],m)=>{let g=o[Math.min(m+1,o.length-1)].clone().sub(o[Math.max(m-1,0)]).normalize();Math.abs(g.dot(r))>.998&&(r=Math.abs(g.x)<.8?St(1,0,0):St(0,1,0));let x=g.clone().cross(r).normalize();return r=x.clone().cross(g).normalize(),Array.from({length:i},(p,_)=>{let v=Dt*(_+.5)/i;return[...o[m].clone().addScaledVector(x,u*D(v)).addScaledVector(r,d*X(v)).toArray(),f*(.94+.06*X(v))]})});return Wi(n,t,a)}function ks(n,t,e){return Wi(n,t,e,{closed:!1})}var co=n=>Qt(n,0,1);var Sv="#be7136",Lm="#fdc779",Nl="#63351e",wv="#934622",_a="#d79342";function Cf(n,t){if(t==="shield"){nt(n,Nl,0,0,0,.023,.244);for(let h of[-1,1])V(n,Nl,0,h*.11,.057,.042,.028,.118);for(let h=-3;h<=3;h++){let u=h*.074,d=Math.sqrt(.277**2-(Math.abs(u)+.037)**2);V(n,h%2?"#94552d":"#a86635",u,0,.103,.071,2*d,.01)}for(let h of[-1,1]){V(n,Nl,0,.117*h,.094,.432,.033,.017);for(let u of[-.19,.19])$(n,_a,u,.117*h,.083,.009)}let l=z(n,0,0,.104);l.rotation.x=xt/2,tn(l,"#643720",[[0,.29],[.028,.311],[.055,.307],[.061,.277]],24),nt(l,_a,0,.053,0,.305,.016,.302,24),nt(l,"#6c3218",0,.061,0,.275,.01,.274,24);for(let h=-4;h<=4;h++){let u=.06*h,d=(f,m)=>[f,.068,m*Math.sqrt(.272**2-f*f)];for(let f=-2;f<2;f++){let m=u+f*.0146,g=m+.0146,x=d(m,-1),p=d(m,1),_=d(g,1),v=d(g,-1);Jt(l,h%2?"#b97438":"#ca8843",[x,p,_,_,v,x])}}for(let h=0;h<12;h++){let u=Dt*h/12;$(l,Lm,.288*D(u),.065,.288*X(u),.012);let d=(f,m)=>[m*D(u+f),.07,m*X(u+f)];Jt(l,h%2?"#91492b":"#f0bd63",[d(-.19,.083),d(.19,.083),d(0,h%2?.17:.225)])}tn(l,_a,[[.067,.107],[.078,.112],[.087,.092],[.118,.061],[.13,.024]],14);return}let e=ma[t],i=e.hands===2,s=i?-.314:-.128,r=.11,o=i?.151:.105;ft(n,Nl,[0,s,0],[0,r,0],.026);for(let l=s+.014;l<r-.008;l+=.031)nt(n,wv,0,l,0,.028,.025,.027,9).rotation.z=.1;nt(n,Sv,0,s,0,.041,.042,.038,9),nt(n,_a,0,s+.02,0,.042,.014,.043,9),V(n,Nl,0,r,0,o*2,.043,.053);for(let l of[-1,1])V(n,_a,l*o,r+.007,0,.028,.057,.059).rotation.z=l*.24,nt(n,_a,0,r,.029*l,.022,.008,.022,8).rotation.x=xt/2;let a=e.length,c=[[.126,.038],[.169,.046],[.127+.73*a,t==="dagger"?.054:.036],[.127+a,.003]];for(let l=1;l<c.length;l++){let[h,u]=c[l-1],[d,f]=c[l];for(let m of[-1,1])for(let g of[-1,1]){let x=[0,h,.021*g],p=[m*u,h,0],_=[m*f,d,0],v=[0,d,(l===3?.003:.021)*g];Jt(n,m*g>0?"#e7a95e":"#bf723a",[x,p,_,_,v,x]),ft(n,Lm,p,_,.0035,.0035,4)}}for(let l of[-1,1])ft(n,"#935022",[0,.184,.021*l],[0,.123+a*.673,.021*l],.004,.001)}function Dm(n,t){let e=z(n);Cf(e,t),e.rotation.x=xt/2,t==="shield"?e.rotation.x=-xt/2:e.position.z=-ma[t].length*.44}var Fl={brass:["#fff8b2","#ffd560","#d48723","#874021"],bronze:["#ffe299","#dc9148","#a35426","#5c2920"],ash:["#ffd795","#be7941","#8c4325","#482018"],iron:["#fffbea","#c2dfe1","#7293a2","#354056"],flax:["#ffffd8","#f8db94","#cd9551","#85532b"],pine:["#c8f09a","#80bd69","#43835c","#1f4544"],plum:["#ffe0f6","#db91cd","#99558e","#55345e"],sea:["#88e8ed","#4595bb","#23537b","#152e4c"],jade:["#a5eee1","#4fb7ac","#286770","#193445"],reef:["#ffde87","#ff8d51","#cc4841","#752438"],rose:["#ffc6a4","#ed806d","#c14756","#642745"],wine:["#ffab87","#d6533f","#9f2d2c","#541b28"],roast:["#fff0a0","#ffb444","#c86626","#763429"]};function y0(n){return n>=50?3:n>=10?2:n>1?1:0}var Ze={west:-5.5,east:46.5,north:-22,south:20},Rn={west:-5.5,east:110.5,north:-68,south:68},Xi=[14.5,-13.5],_0=[14.5,0],qi=[21,12.5],km=[16.6,8.64],Us=(n=0,t=0)=>[Xi[0]+n,Xi[1]+t],Yi=(n=0,t=0)=>[qi[0]+n,qi[1]+t],v0=[[[-5.5,-3.6],[2.19,-3.6],[2.19,1.48],[12,1.48],[14.5,0],[17,1.48],[46.5,1.48]],[[14.5,-15.3],[14.5,5.8],[21,5.8],[21,11.55]],[[2.19,1.48],[2.19,9.4],[12.36,9.4],[12.36,5.8],[14.5,5.8]],[[36,20],[36,-22]],[[36,-11],[25.6,-11],[25.6,1.48]],[[-2.55,-22],[-2.55,-12.95],[11,-12.95],[12,-11.11],[14.5,-11.11]],[[-2.55,-12.95],[-1.12,-9.25],[-1.12,-3.6]],[[2.19,9.4],[-2,9.4],[-2,20]],[[21,10.86],[25.6,10.86],[25.6,1.48]],[[25.6,10.86],[25.6,12.82],[36,12.82]]],Um=[[4.3,-8,7.6,4.6,4.34,0],[7.91,-17.52,5.52,3.96,4.74,0],[1.94,-18.25,4.83,4.83,4.39,0],[21.34,-17.55,5.34,4.63,4.83,0],[29.11,-17.11,7.34,3.87,5.23,0],[21.37,-5.25,6.27,4.48,5.51,-1],[30.38,-5.12,8.4,4.12,4.47,-1],[30.12,7.27,7.49,5.54,4.5,-1],[21.82,16.93,8.94,4.91,4.76,2],[11.92,16.98,7.16,4.28,4.39,2],[4.04,16.31,6.64,3.91,4.87,2],[7.06,5.58,5.94,4.18,3.47,2],[30.52,17.32,6.41,4.18,3.83,2],[41.93,-17.98,5.97,4.17,4.12,0],[42.35,16.3,5.94,5.32,4.14,2]],b0=[[-4.1,8.09,.87],[-4.19,-9.52,.91],[2.28,-11.24,.75],[10.03,-4.8,.97],[11.08,3.51,.74],[18.5,3.62,.8],[15.23,12.29,.96],[6.69,11.62,.76],[26.68,14.19,.67],[26.89,-13.21,.77],[23.48,-9.55,.73],[10.12,-9.47,.81],[18.31,-10.57,.78],[34,-8.09,.68],[33.57,4.65,.85],[44.98,4.25,.65]],M0=[[11.42,-17.9],[17.66,-17.9],[11.15,-14.7],[17.86,-14.7],[16.56,16.34],[-4.41,14],[.08,11.67],[33.83,-16.82],[38.32,-16.82],[33.83,17.48],[38.32,17.48]],Bl=[[-2.55,-22],[36,-22],[-2,20],[36,20],[46.5,1.48]],We={x:75,bank:4,crossings:[-28,26],halfWidth:1.58},Ol=[[[-2.55,-22],[-2.55,-26],[.5,-33],[3,-40],[3,-45.5],[7.7,-47],[9,-53],[16,-54],[26,-50],[32,-43],[36,-35],[36,-22]],[[.5,-33],[8,-35],[16,-35],[23,-33],[29,-34],[36,-35],[47,-32],[58,-28],[67,-28],[83,-28],[90,-25],[97,-19],[99,-10],[96,1],[88.5,11],[88.5,20],[86,26],[67,26],[60,25],[51,29],[43,31],[36,30],[36,20]],[[46.5,1.48],[51,1.48],[57,0],[62,-6],[63,-14],[60,-22],[58,-28]],[[57,0],[61,6],[62,17],[60,25],[57,34],[52,40],[44,44],[35,44],[27,41],[21,36],[15,33],[7,33],[1,30],[-2,26],[-2,20]],[[36,30],[29,30],[21,36]],[[7,33],[4,41],[6,48],[13,53],[23,55],[31,51],[35,44],[36,30]],[[36,-35],[40,-43],[48,-49],[56,-49],[63,-43],[61,-36],[58,-28]],[[83,-28],[86,-35],[86,-44],[91,-50],[100,-49],[103,-41],[100,-33],[90,-25]],[[86,26],[85,36],[89,45],[96,51],[105,46],[105,35],[98,27],[88.5,20]],[[96,1],[99,2.7],[98,11]],[[44,44],[50,51],[57,55],[64,52],[67,43],[65,34],[60,25]]],Rf={quay:[0,.29,1],workshops:[40.6,-6,1.51],palaestra:[41,8.5,3],beacon:[4,-44,2],shipyard:[14,-31.8,1.78],timber:[31.83,-40.79,1.12],grove:[50,-40,3.59],ruins:[94,-40,4.28],pit:[98,11,3.75],estate:[19.67,44.42,2.48],mill:[37.98,39,1.52],vineyard:[56,46,2],camp:[95,40,2.48],ford:[66,0,3]},ba=[...[49,51.3,53.6,55.9].map(n=>[n,15,13]),...[43,45.3,47.6].map(n=>[n,21,7])],zl=[[27,34.5,4,3],[29.5,38,5,3],[40,36.5,3.6,6.2],[45,35.4,5,4]],Vl=(n,t)=>n>=Ze.west&&n<=Ze.east&&t>=Ze.north&&t<=Ze.south,va=n=>n<=0?0:n>=1?1:n*n*(3-2*n),vr=(n,t)=>Math.abs(n-We.x-.45*Math.sin(t*.36)-.32*Math.cos(t*.68)),If=(n,t)=>Math.abs(n-We.x)<=4.55&&We.crossings.some(e=>Math.abs(t-e)<=1.85);function Oe(n,t){let e=Math.max(0,n-46.5,-22-t,t-20),i=vr(n,t),s=va((e-4)/21)*va((i-4)/16),r=.79+.64*Math.sin(.095*n+.04*t)+.58*Math.cos(.146*t-.031*n)+.16*Math.cos(.32*n)*Math.sin(.28*t),o=va(Math.max((n-106)/11,(Math.abs(t)-62)/12));return r*s+o*(6+1.9*Math.sin(.43*n+.2*t))-1.62*va((3.38-i)/1.3)-.53*va((-n-3.7)/2.31)*va((e-1)/9)}var Nn=(n,t)=>If(n,t)?0:Oe(n,t);function Nm(n){let t=[],e=[],i=[];for(let a=0;a<n;a++){let c=t.length/3;for(let l=0;l<=9;l++)for(let h=0;h<8;h++){let u=h*Dt/8,d=l/9;if(t.push(X(u),d,D(u)),e.push(a*2.4,a?1:0,a?.64+.22*D(a*4.3):1),l<9){let f=c+l*8+h,m=c+l*8+(h+1)%8;i.push(f,f+8,m,m,f+8,m+8)}}}let o=new ve;return o.setAttribute("position",new ne(t,3)),o.setAttribute("part",new ne(e,3)),o.setIndex(i),o.boundingSphere=new Ni(St(0,.57,0),1.75),o}var Tv=Nm(8),Av=Nm(1);function Ev(n,t){return new bn({uniforms:{clock:n,seed:{value:t}},transparent:!0,side:we,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
   }`})}function Cv(n,t,e){let i=new ve,s=[];for(let a=0;a<16;a++)s.push(D(a*8.37)*.26,a/16,X(a*3.82)*.27);i.setAttribute("position",new ne(s,3));let r=new bn({uniforms:{clock:t,seed:{value:e}},transparent:!0,depthWrite:!1,vertexShader:`uniform float clock,seed; varying float life;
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
   }`}),o=new hr(i,r);o.renderOrder=3,n.add(o)}function Rv(){let n=document.createElement("canvas");n.width=n.height=96;let t=n.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);for(let[i,s]of[[0,1],[.11,.62],[.32,.21],[.62,.048],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,96,96),new En(n)}function Pf(n){let t=z(n);nt(t,"#76452b",0,.103,0,.032,.71,.05,9);for(let e=0;e<6;e++)nt(t,e%2?"#4e3024":"#a56837",0,-.153+e*.049,0,.043,.044,.043,9);for(let e of[-.227,.176,.379])nt(t,"#e89945",0,e,0,.053,.032,.054,10);nt(t,"#44261c",0,.452,0,.054,.156,.102,10);for(let e=0;e<5;e++)nt(t,e%2?"#66351d":"#bd652a",0,.415+e*.032,0,.077+e*.006,.029,.085+e*.006,9);return Ot(t)}function Fm(n){let t={value:0},e={value:0},i=[],s=Rv(),r=Array.from({length:6},()=>{let b=new ra("#ffab5a",0,7,1.7);return n.add(b),b});function o(b,M,T,A,w,S=!1){let C=new dl(new ea({map:s,color:"#ff982c",transparent:!0,blending:Sl,depthWrite:!1}));C.scale.setScalar(w),C.position.y=M,C.raycast=()=>{},C.renderOrder=2,b.add(C);let R={parent:b,power:T,range:A,onlyNight:S,glow:C,position:St(),seed:i.length*3.427};return i.push(R),R}function a(b,M,T,A,w,S=!1){let C=z(b);C.scale.set(T,M,T);let R=o(b,M*.37,A,w,Math.max(T*3,M*2.64)),U=new me(S?Av:Tv,Ev(t,R.seed));return U.renderOrder=1,C.add(U),S||Cv(C,t,R.seed),R}let c=new Ae({color:"#976034"}),l=new Vt("#b97630"),h=new Vt("#ffde79"),u=new Ae({color:"#ffbd53",transparent:!0,opacity:0,depthWrite:!1}),d=new cn(.99,1.168);function f(b){let M=new me(d,u);b.localToWorld(M.position.set(0,0,.037)),b.getWorldQuaternion(M.quaternion),n.add(M)}function m(b,M,T,A=0){let w=z(n,b,M,T,A);V(w,"#462f26",0,.1,0,.17,.59,.128),ft(w,"#524032",[0,.39,0],[0,.39,.51],.036),ft(w,"#4b3931",[0,.13,.02],[0,.39,.39],.029),ft(w,"#b98c4a",[0,.39,.43],[0,.237,.43],.022);for(let C of[-1,1]){nt(w,"#83502c",0,C*.18,.43,.177,.062,.167,8);for(let R of[-1,1])V(w,"#543323",C*.087,0,.43+R*.087,.028,.352,.028)}nt(w,"#ac6932",0,.227,.43,.189,.087,.037,8),Ot(w);let S=z(w,0,0,.43);S.add(new me(new yl(.12,.12,.32,8),c)),o(S,0,6.4,6.2,2.13,!0)}let g=Pf(n),x=a(z(g,0,.55,0),.52,.271,4.9,6.1),p=new ra("#ffad57",0,6.1,1.29);n.add(p);let _=St(0,1,0),v=St(),y=0;return{night:e,flame:a,lantern:m,windowAt:f,torch:g,setNight(b){y=Number(b)},update(b,M,T,A,w){t.value=b,e.value+=Qt(y-e.value,-M*.97,M*.97);let S=e.value;c.color.copy(l).lerp(h,S),u.opacity=S*.91,g.visible=w,w&&(v.set(.35+.034*D(3*b),1,.29).normalize().applyQuaternion(A.root.getWorldQuaternion(g.quaternion)),g.position.copy(A.carryTorch(b,v)),g.quaternion.setFromUnitVectors(_,v)),p.intensity=0;let C=[];for(let U of i){let{glow:N,seed:B,onlyNight:k,power:Q,range:O}=U;if(U===x&&!w)continue;N.getWorldPosition(U.position);let rt=.95+.061*D(b*8+B)+.043*D(b*13.73-B)+.033*D(b*2.17),K=T.distanceTo(U.position);N.material.opacity=rt*(k?S*.51:.18+.22*S),U.strength=rt*Q*(k?S:.49+.51*S),U===x?(p.position.copy(U.position).addScaledVector(v,.21),p.intensity=U.strength):K<O+16&&U.strength>0&&(U.weight=U.strength/(4+K*K),C.push(U))}C.sort((U,N)=>N.weight-U.weight);let R=C[r.length]?.weight??0;for(let[U,N]of r.entries()){let B=C[U];if(!B){N.intensity=0;continue}N.position.copy(B.position),N.distance=B.range,N.intensity=B.strength*Qt(3*(1-R/B.weight),0,1)}}}}var{brass:Ns,bronze:Bm,ash:ho,iron:Ma,flax:Ei,jade:Om,sea:Iv,pine:Lf,reef:Df,plum:Vm,rose:Hl,wine:Uf,roast:kf}=Fl,w0="#352029";function Pv(n,t){let e=[[[0,0,1]],[[-.065,-.027,1],[.058,.048,1]],[[-.093,-.05,3],[.09,.05,2],[-.052,.09,1]],[[-.098,-.06,6],[.094,-.04,3],[-.02,.093,2]]][t];for(let[i,s,r]of e){let o=z(n,i,0,s),a=t?.095:.133;for(let l=0;l<r;l++)nt(o,Ns[2],0,.012+l*.027,0,a,.023,a,14),nt(o,Ns[1],0,.023+l*.027,0,a,.006,a*.97,14);let c=.027*r;nt(o,Ns[2],0,c,0,a*.77,.007,a*.77,14),$(o,Ns[0],-.012,c+.006,0,a*.41,.009,a*.175);for(let l of[-1,1])ft(o,Ns[0],[.012,c+.005,0],[.049,c+.005,l*.026],.006,.011,5)}}function Lv(n){let t=(e,i)=>[i*X(e),.245-.77*i,i*D(e)];for(let e=0;e<14;e++){let i=e*Dt/14;for(let s of[.275,.214,.145,.084]){let r=t(i,s);for(let o of[-1,1])ft(n,Ei[1],r,t(i+o*.266,s-.066),.008,.008,5);ft(n,Om[2],r,t(i+Dt/14,s),.013,.013,5)}e%2===0&&$(n,Ma[2],...t(i,.278),.047,.036,.047,!0),Jt(n,Om[e%3?2:1],[t(i,.278),t(i+Dt/14,.278),[0,.207,0]])}nt(n,Uf[1],0,.225,0,.059,.063,.046),Ee(n,Ei[1],[[0,.24,0],[.081,.3,0],[.134,.269,0],[.101,.206,0],[0,.244,0]],.016)}function Dv(n){let t=z(n,-.079,.077,-.035,-.23);V(t,ho[1],0,0,0,.156,.063,.39);for(let i of[-1,1]){V(t,ho[2],0,0,i*.192,.197,.089,.044);for(let s of[-1,1])V(t,ho[1],s*.074,0,i*.218,.048,.071,.069)}for(let i=-3;i<=3;i++)ft(t,i%2?Ei[0]:Ei[1],[0,0,i*.04-.02],[0,0,i*.04+.018],.097,.099,10).scale.z=.71;Ee(n,Ei[1],[[-.04,.14,.01],[.067,.063,-.092],[.131,.022,-.147],[.194,.019,-.112],[.173,.019,.02]],.008);let e=[[.174,.024,-.036],[.179,.024,.126],[.137,.024,.168],[.078,.024,.158],[.066,.024,.101],[.084,.024,.066]];Ee(n,Ma[1],e,.016,.011),ft(n,Ma[0],e.at(-1),[.11,.023,.094],.018,.002)}function kv(n){let t=z(n,0,.041,-.024);ft(t,Ns[1],[-.456,0,0],[.468,0,0],.034,.012),ft(t,ho[2],[-.457,0,0],[-.246,0,0],.044,.039);for(let e=0;e<7;e++){let i=-.434+e*.143,s=e<2?.047:.039-e*.003;ft(t,e<2?Ns[1]:ho[3],[i,0,0],[i+.033,0,0],s,s)}Ee(t,Ei[0],[[.468,0,0],[.37,-.016,.097],[.177,-.019,.131],[.043,0,.121]],.006),$(t,Uf[1],0,.007,.118,.092,.046,.043,!0),ft(t,Ei[0],[0,.007,.118],[.038,.007,.118],.048,.044,9)}function Hm(n){for(let t=-1;t<=1;t++){let e=z(n,-.169,.021,0,t*.56);ft(e,Lf[2],[0,.01,0],[.385,.033,0],.015,.008);for(let i=1;i<=5;i++){let s=i%2?1:-1,r=z(e,.08+.045*i,.04+.006*i,s*.035,s*-.87);$(r,Lf[i%2?1:0],0,0,0,.066,.019,.041)}for(let i=0;i<4;i++)$(e,Vm[1+i%2],.35+i*.019,.057+i%2*.023,.012*D(i*2),.033)}ft(n,Ei[1],[-.16,.036,0],[-.125,.036,0],.038,.041)}function Uv(n){nt(n,Bm[1],0,.099,0,.129,.194,.18,14),nt(n,ho[3],0,.112,0,.167,.06,.178,14),nt(n,Ei[1],0,.117,0,.176,.021,.18,14),nt(n,Bm[2],0,.202,0,.187,.042,.197,14),nt(n,w0,0,.223,0,.163,.007,.163,14);for(let t of[-1,1]){let e=z(n,0,0,0,t*1.47),i=[[.025,.237,.018],[.057,.285,-.026],[.128,.296,-.038],[.185,.251,.004],[.216,.158,.013],[.199,.121,.075],[.161,.134,.107]];Ee(e,Hl[1],i,.037,.021,7);for(let s of i)$(e,Df[2],...s,.03)}}function S0(n,t,e){let i=e?kf:t?Df:Iv,s=z(n,0,.079,0);s.scale.z=t?1.19:1;let r=[[-.214,.026,.024],[-.138,.064,.047],[-.013,.098,.074],[.113,.099,.078],[.195,.071,.06],[.269,.015,.022]];function o([a,c,l],h){return[a,l*D(h*Dt/12),c*X(h*Dt/12)]}for(let a=0;a<12;a++)for(let c=1;c<r.length;c++){let l=r[c-1],h=r[c],u=a<2?e?Ei[1]:Ma[0]:a===2?e?kf[1]:t?Df[1]:Ma[1]:a<5?i[1]:i[2];Jt(s,u,[o(l,a),o(l,a+1),o(h,a),o(h,a),o(l,a+1),o(h,a+1)])}for(let a of[-1,1])Jt(s,i[1],[[-.18,.003,0],[-.302,.009,a*.088],[-.277,.016,0]]),ft(s,i[2],[-.2,0,0],[-.302,.009,a*.088],.018,.007);if(Jt(s,i[2],[[-.094,0,-.061],[-.114,.011,-.148],[.045,0,-.08]]),$(s,Ei[0],.168,.054,-.018,.036,.017,.036,!0),$(s,w0,.174,.069,-.018,.019,.008,.021,!0),e){for(let a=-1;a<=1;a++)Ee(s,ho[3],[[a*.063-.024,.052,-.066],[a*.063,.078,0],[a*.063+.029,.056,.065]],.012,.008);if(t){let a=z(s,.056,.045,.075,-.58);a.scale.setScalar(.49),Hm(a)}}else for(let a of t?[-.031,.011]:[0])Ee(s,t?Ns[1]:Ma[0],[[-.182,.035,a*.55],[-.081,.068,a],[.03,.078,a],[.117,.077,a]],.008)}function Nv(n){for(let t=0;t<8;t++){let e=z(n,0,.032,0,t*Dt/8),i=[[0,.054,0],[.121,.022,.014],[.169,.013,.053],[.243,.007,.037],[.249,.001,-.032],[.204,.004,-.044]];Ee(e,Hl[2],i,.049,.013);for(let s of i.slice(1,4))$(e,Hl[0],s[0],s[1]+.025,s[2],.016)}$(n,Hl[1],0,.129,-.028,.141,.157,.136,!0);for(let t of[-1,1])$(n,Ns[1],t*.078,.125,.085,.044,.043,.034,!0),$(n,w0,t*.078,.129,.114,.032,.015,.013)}function Fv(n){ft(n,Ei[1],[-.367,.067,0],[.357,.067,0],.017,.009);for(let t=-1;t<=1;t++){let e=t*.16;$(n,Uf[1],e,.077,0,.087,.079,.117,!0),$(n,kf[1],e,.131,-.012,.067,.029,.093);for(let i of[-.06,.004,.06])$(n,Hl[0],e,.154,i,.024,.01,.023);t<1&&V(n,Lf[1],e+.078,.069,0,.023,.111,.134)}}function zm(n,t){let e=t?"#f5d29a":"#ffefc7";Me(n,e,[[.017,.063,-.069,.045],[.119,.068,-.098,.033],[.197,.058,-.122,.026],[.233,.052,-.159,.033],[.246,.052,-.18,.03]],10),$(n,e,.248,.05,-.169,.035,.038,.027,!0),$(n,e,.225,.054,-.187,.032,.035,.027,!0);let i=[[-.179,.045],[-.143,.112],[-.069,.15],[.019,.156],[.1,.12],[.155,.04],[.191,-.061],[.17,-.123],[.107,-.15],[.01,-.162],[-.09,-.133],[-.151,-.077],[-.184,-.016]],s=(r,o,a,c=0,l=0)=>i.map(([h,u])=>[h*o+c-.061,r,u*o+l,a]);if(Wi(n,t?"#863824":"#b32f40",[s(.006,.87,.59),s(.026,.99,.83),s(.085,1,1),s(.104,.97,1.22)]),Wi(n,t?"#f19a45":"#ffe2bc",[s(.072,1.009,.65),s(.098,1.01,1),s(.12,.943,1.14),s(.121,.79,.89,.012,-.014)]),Wi(n,t?"#bc5720":"#e25051",[s(.119,.836,.68,.012,-.014),s(.13,.8,1,.012,-.014)]),t)for(let r of[-1,0,1]){let o=-.044+r*.063,a=-.016-r*.02,c=r===0?.092:.064;Me(n,"#65251b",[[o-.038,.131,a-c,.003],[o,.132,a,.011],[o+.037,.131,a+c,.005]])}else{let r="#ffc2a3";Me(n,r,[[-.174,.13,.032,.009],[-.119,.13,.018,.006],[-.052,.13,.045,.009],[.019,.13,.027,.007],[.084,.13,-.046,.003]]),Me(n,r,[[-.122,.13,.02,.006],[-.085,.13,-.023,.004],[-.068,.13,-.067,.002]]),Me(n,r,[[-.096,.13,-.137,.006],[-.078,.13,-.108,.005],[-.041,.13,-.09,.003],[.006,.13,-.048,.001]]),Me(n,"#a72a3a",[[-.12,.13,-.071,.002],[-.047,.13,-.092,.005],[.03,.13,-.093,.001]])}}function Bv(n){Me(n,"#ffedbf",[[-.18,.082,-.048,.069,.07,.54],[-.145,.08,-.011,.069,.07,.75],[-.095,.069,.035,.063,.068,.89],[-.029,.057,.068,.054,.057],[.043,.049,.076,.042,.048],[.107,.048,.059,.033,.038],[.161,.057,.021,.02,.026],[.205,.077,-.047,.002,.003]],12,[0,1,0]);let t=St(-.18,.082,-.048),e=St(.69,0,.73),i=s=>t.clone().addScaledVector(e,s).toArray();ft(n,"#b57a49",i(-.006),i(.016),.079,.081,12),ft(n,"#e4b776",i(.016),i(.034),.081,.078,12),ft(n,"#94643d",i(-.008),i(-.006),.049,.05,12),ft(n,"#cd9356",i(.044),i(.051),.075,.075,12)}var Ov={...Object.fromEntries(oo.map(n=>[n,t=>Dm(t,n)])),pork:n=>zm(n,!1),chop:n=>zm(n,!0),tusk:Bv,coin:Pv,rod:kv,line:Dv,net:Lv,bait:Uv,thyme:Hm,fish:n=>S0(n,!1,!1),mullet:n=>S0(n,!0,!1),grilled:n=>S0(n,!1,!0),roast:n=>S0(n,!0,!0),octopus:Nv,skewer:Fv,pearl(n){$(n,Vm[2],0,.097,0,.129,.098,.127,!0),$(n,"#ffb6bd",0,.139,0,.133,.13,.133,!0),$(n,"#fff5e3",.028,.241,.038,.052,.027,.047,!0)},torch(n){let t=Pf(n);t.position.set(-.155,.069,0),t.rotation.z=-xt/2+.063,$(n,w0,.39,.108,0,.025,.104,.109)}};function uo(n,t,e=0){let i=z(n);return Ov[t](i,e),Ot(i)}function Gl(n,t,e){let i=t,s=-1;for(let r of[.66,1.09,1.52,1.93])for(let o=0;o<18;o++){let a=.41+o*2.39996,c=[t[0]+r*X(a),t[1]+r*D(a)];if(!n.clear(t,c))continue;let l=Math.min(...e.map(({point:[h,u]})=>Math.hypot(h-c[0],u-c[1])));if(l>.61)return c;l>s&&(i=c,s=l)}return i}function Gm(n,t){let e=new Map,i=new Qr(1,10,7),s=new Ae({visible:!1});function r(a,c){let l=a+":"+c;if(!e.has(l)){let h=uo(null,a,c),u=h.children[0];u.geometry.computeBoundingBox();let d=u.geometry.boundingBox,f=d.getSize(St()),m=d.getCenter(St());u.position.y=-d.min.y;let g=Math.max(.39,f.x),x=Math.max(.38,f.z);as(h,m.x,.001,m.z,g*1.42,x*1.48);let p=new me(i,s);p.position.set(m.x,.083,m.z),p.scale.set(g*.59,Math.max(.143,f.y*.64),x*.59),h.add(p),e.set(l,h)}return e.get(l)}let o=Array.from({length:rs},(a,c)=>{let l=z(n);return l.visible=!1,t("drop"+c,l,{verb:"Take",index:c,reach:.64,kind:"pickup"},["pickup"])});return a=>o.forEach((c,l)=>{let h=a.ground[l],u=c.root;if(u.visible=!!h,!h){u.clear(),c.model=null;return}let d=r(h.id,h.id==="coin"?y0(h.qty):0);c.model!==d&&(u.clear(),u.add(d.clone()),c.model=d),c.name=Be[h.id].name+(h.qty>1?" \xD7 "+h.qty:""),c.examine=Be[h.id].about,c.point=h.point.slice();let[f,m]=c.point,g=St(Nn(f-.18,m)-Nn(f+.18,m),.36,Nn(f,m-.18)-Nn(f,m+.18)).normalize();u.position.set(f,Nn(f,m)+.016,m),u.quaternion.setFromUnitVectors(St(0,1,0),g),u.rotateY(.48+.43*D(9*f+5*m))})}function Wm(n,t,e){let i=z(n),s=z(i,0,.39),r=z(s),o=z(r,0,.151,.299);i.scale.setScalar(t.size);let a=t.charge?"#523933":["#885038","#81503b","#754834","#a06340"][e%4],c="#40282a",l="#23191b",h=t.charge?"#895d4a":"#ae714d",u="#fff0c5",d=z(r),f=z(o),m=(_,v,y)=>{tn(_,v,y,12).rotation.x=xt/2};m(d,a,[[-.555,.1,.128,0,-.035],[-.458,.244,.233,0,-.06],[-.24,.303,.284,0,-.072],[.01,.31,.316,0,-.095],[.223,.324,.336,0,-.143],[.39,.235,.26,0,-.157],[.47,.152,.157,0,-.14]]),$(d,"#59352a",0,-.046,-.036,.288,.178,.444,!0);for(let _=0;_<11;_++){let v=.39-.074*_,y=.49-.165*(.5-.5*X(_*.35));for(let b=-1;b<=1;b++){let M=b*.078,T=y-Math.abs(b)*.022,A=[M-.072,T-.074,v],w=[M+.072,T-.074,v],S=[M,T+.086+.019*D(3*_+b),v-.138],C=[M,T-.062,v+.127];Jt(d,_%3===0?"#52302a":c,[A,w,S,w,C,S,C,A,S])}}for(let _ of[-1,1])if($(d,a,.204*_,.005,-.32,.128,.218,.206,!0),$(d,a,.221*_,.051,.216,.13,.247,.195,!0),t.charge)for(let v=0;v<3;v++){let y=_*(.11+.038*v);ft(f,"#c98263",[y,.237-.015*v,.249-.019*v],[y+_*.047,.115,.306-.019*v],.009,.006,4)}Ot(d),m(f,a,[[-.047,.21,.22,0,-.075],[.144,.269,.27,0,-.074],[.281,.221,.215,0,-.021],[.422,.156,.131,0,.047],[.564,.127,.102,0,.055]]),$(f,"#56312a",0,-.143,.368,.153,.077,.19,!0),$(f,"#c47760",0,-.051,.559,.154,.102,.055,!0);for(let _ of[-1,1]){$(f,l,_*.064,-.048,.606,.029,.043,.013,!0);let v=[_*.082,.186,.15],y=[_*.231,.12,.159],b=[_*.314,.371,.052],M=[_*.155,.202,-.023];Jt(f,c,[v,y,b,y,M,b,M,v,b]),Jt(f,"#c87b64",[[_*.144,.196,.159],[_*.226,.161,.166],[_*.282,.322,.089]]),$(f,c,_*.164,.088,.307,.067,.054,.039,!0),$(f,"#e39d51",_*.171,.083,.337,.037,.032,.02,!0),$(f,l,_*.168,.083,.351,.021,.024,.013,!0),$(f,u,_*.164,.094,.361,.007),ft(f,c,[_*.094,.106,.36],[_*.226,.171,.241],.033,.052,6),$(f,h,_*.162,-.047,.248,.096,.106,.118);let T=t.charge?.26:.135;Ee(f,u,[[_*.119,-.15,.398],[_*.176,-.114,.457],[_*.214,-.055,.475],[_*.224,-.02+T*.32,.454],[_*.2,-.02+T,.412]],.046,.004,9)}Ot(f);let g=[];for(let _ of[-1,1])for(let v of[-1,1]){let y=z(r,_*.186,-.014,v*.304);tn(y,a,[[-.28,.044,.054,0,-.018*v],[-.183,.072,.08,0,-.046*v],[-.05,.1,.112],[.097,.088,.094]],8),nt(y,c,0,-.29,0,.059,.102,.054,8);for(let b of[-1,1])$(y,l,b*.027,-.342,.025,.037,.04,.076);Ot(y),g.push({leg:y,sign:_*v})}let x=z(r,0,.094,-.504);Ee(x,c,[[0,0,0],[0,.004,-.124],[.052,-.103,-.151],[.007,-.206,-.132]],.025,.014),$(x,c,.01,-.196,-.144,.038,.068,.041),Ot(x),as(i,0,.019,0,1.38,1.91);let p=0;return{root:i,pose(_,v,y,b,M,T,A,w=1.45,S=0,C=0){p+=v*8;let R=_+e*1.74,U=b*(1-S);r.position.set(.021*D(p)*y+.047*S,.01*D(3*R)+.032*y*Math.abs(D(p))-.055*M,Qt((w-.518+.24*C)/t.size-.943,0,.71)*U-.14*S-.134*M-.075*T),r.rotation.x=.092*M-.133*U+.09*T-.102*S,o.rotation.set(.28+.058*D(R*3)+.37*M-(.647-.45*(t.size-1))*U-.38*S-.25*T+.22*Math.max(0,D(R*1.46))*(1-y)*(1-b),.11*D(1.9*R)*(1-M)+.48*S,.052*D(2.12*R)-.245*S);for(let{leg:N,sign:B}of g)N.rotation.x=.52*B*y*D(p)+.21*M*B-.43*U*Math.sign(N.position.z)+.27*S*B,N.position.y=-.014+.066*y*Math.max(0,X(p)*B)+.041*M*Math.max(0,D(_*17)*B);x.rotation.y=.5*D(R*4),s.rotation.z=-1.49*A,s.position.y=.39-.119*A}}}function zv(n,t,e,i,s,r){let o=i.z,a=s+.019*r,c=i.x+t*a,l=i.y;Ue(n,e,[[l-.025,.016*r,.058*r,c,o],[l+.014,.022*r,.078*r,c,o],[l+.056,.034*r,.069*r,c*.78,o*.68],[-.012,.045*r,.052*r,0,o*.24],[.018,.039*r,.039*r,0]],10);for(let h=0;h<4;h++){let u=o+(.056-.037*h)*r,d=(h===3?.016:.019)*r,f=[.47,0,-.57,-1.24,-1.88,-2.54,-3.05,-3.28+h*.09];Me(n,e,f.map((m,g)=>{let x=g===7?.67:g===0?1.23:1;return[i.x+t*a*X(m),l+a*D(m),u-.004*g/7,d*x,d*x,g>5?.83:1]}),8)}Me(n,Ie(e,1.025),[[.006*t,-.024,.026*r,.03*r,.034*r],[i.x*.72,l+a+.012,o+.046*r,.03*r,.031*r],[i.x-t*.56*a,l+a,o+.062*r,.026*r,.026*r],[i.x-t*(a+.016),l+.61*a,o+.058*r,.023*r,.023*r],[i.x-t*(a+.029),l+.005,o+.032*r,.021*r,.021*r],[i.x-t*(a+.027),l-.006,o+.021*r,.014*r,.015*r]],8)}function Nf(n,t,e,i=!1){return i?St(-n*(e+.006),-.092*t,.056*t):St(-n*(e+.006),-.105*t-e*.33,0)}function Xm(n,t,e,i,s){let r=.83+.19*s.arm,o=new Map,a;function c(){a&&(a.visible=!1),a=null,t.visible=!0}function l(h,u,d,f=!1){c();let m=Nf(e,r,u,f),g=f?-u:u;if(!o.has(g)){let b=ii(n,"Grip",M=>zv(M,e,i,m,u,r));b.matrixAutoUpdate=!1,o.set(g,b)}a=o.get(g),a.visible=!0,t.visible=!1,n.rotation.set(0,0,0),n.updateWorldMatrix(!0,!1);let x=St().setFromMatrixPosition(n.matrixWorld),p=h.clone().normalize(),_=d?.clone()??St(1,0,0).transformDirection(n.matrixWorld);Math.abs(_.dot(p))>.98&&_.copy(St(0,1,0).transformDirection(n.matrixWorld));let v=St().crossVectors(p,_).normalize();_.crossVectors(v,p);let y=new ge().makeBasis(_,v,p).setPosition(x);return a.matrix.copy(n.matrixWorld).invert().multiply(y),a.matrixWorldNeedsUpdate=!0,m.applyMatrix4(y)}return{grip:l,relax:c,width:r}}var Fs=.416,br=.412,Ci=.098;function Vv(n,t,e){Ue(n,e,[[-.092,.042,.061,-.003*t,.006,.85],[-.071,.046,.064],[-.029,.046,.054],[.016,.038,.041]],9);for(let i=0;i<4;i++){let s=.047-.029*i,r=[.163,.177,.165,.143][i],o=i===3?.014:.016;Me(n,e,[[.019*t,-.069,s,o*1.36,o,.89],[.021*t,-.11,s,o*1.12,o],[-.003*t,.024-r,s,o,o],[-.034*t,-r,s+.004,o*.88,o*.86,.82],[-.044*t,-r,s+.005,.008,.009,.61]],6)}Me(n,e,[[-.015*t,-.032,.02,.025,.029],[-.029*t,-.057,.057,.028,.026],[-.061*t,-.093,.07,.022,.02],[-.076*t,-.112,.048,.016,.014]],7)}function Hv(n,t,e,i,s){Ue(n,t,[[-.122,.121,.128,0,0,.69],[-.105,.121,.127],[-.035,.115,.13,0,0,1.06],[.041,.097,.109,-e*.038,.003,1],[.053,.062,.072,-e*.069,0,.82]],11,([r,o,a,c],l,h,u)=>[r,o+.016*D(l)*e+(u%3===1?.012:0),a,c*(u%4===1?.89:1)]),Ue(n,s?i:Ie(t,.854),[[-.126,.124,.132,0,0,.71],[-.116,.123,.131],[-.106,.121,.127,0,0,1.17]],11,([r,o,a,c],l,h,u)=>[r,o+.016*D(l)*e+(u%3===1?.012:0),a,c])}function qm(n,t,{fit:e,colors:i,clothing:s}){let{skin:r,cloth:o,scarf:a}=i,c=z(n,t*e.shoulder,.524,-.002);c.scale.y=.973+.066*e.arm,ii(c,"Upper arm",m=>{Ue(m,r,[[-.354,.036,.037,0,-.003,.84],[-.325,.056,.056,.002*t,-.004],[-.277,.058,.065,-.007*t,.007],[-.198,.076,.082,.003*t,.014,1.06],[-.15,.083,.092,.006*t,.003,.72],[-.116,.084,.088,0,0,.39],[-.015,.094,.089]],10,([g,x,p,_],v,y)=>[g,x+(y>1&&y<5?.025*D(v+y*.9):0),p,_*(1+.07*D(v*3+y*.8))]),Hv(m,o,t,a,s.top==="bordered")}).scale.set(e.arm,1,e.arm);let h=z(c,0,-.318,0);ii(h,"Forearm",m=>{if($(m,r,0,0,0,.058,.047,.058,!0),Ue(m,r,[[-.298,.039,.041],[-.263,.042,.042,.004*t,.002],[-.221,.047,.051,.015*t,.003],[-.119,.065,.074,.022*t,.006],[-.076,.076,.078,.017*t,.005,1.06],[-.041,.069,.071,.01*t,.004],[-.014,.061,.06,.005*t,-.005,.9],[.031,.047,.043,0,-.004,.86]],11),s.top==="apron"||s.neck==="mantle"){Ue(m,Un,[[-.275,.05,.053],[-.162,.066,.07,.014*t,.008]],12);for(let g of[0,1,2])$(m,Sn,.071*t-g*.008*t,-.18-g*.038,.012,.008)}}).scale.set(e.arm,1,e.arm);let d=z(h,0,-.279,.002),f=ii(d,"Hand",m=>Vv(m,t,r));return f.scale.set(e.arm*1.22,1.35*Math.pow(e.arm,.22),e.arm*1.18),{joint:c,fore:h,wrist:d,a:t,...Xm(d,f,t,r,e)}}function Gv(n,t,e){let i=t?[[.057,-.394],[.089,-.19],[.095,-.159]]:[[.056,-.392],[.058,-.318],[.063,-.263]];for(let[s,r]of i){let o=t?0:Math.max(0,Math.min(1,(r+.312)/.106)),a=t?0:e*(.016*o-.005*(1-o)*Math.max(0,1-Math.abs(r+.312)*19)),c=t?(r+.39)*-.065:-.012*o;Ue(n,Un,[[r-.012,s,s*1.06,a,c,.62],[r-.008,s+.002,s*1.07,a,c,.93],[r+.012,s+.003,s*1.09,a,c,1.06],[r+.015,s+.002,s*1.07,a,c,.71]],12)}if(!t){Me(n,Gi,[[0,-.416,.051,.011,.006],[0,-.321,.063,.012,.007],[e*.006,-.26,.068,.012,.006]],6,[1,0,0]);return}for(let s of[-1,1]){let r=[];for(let o=0;o<9;o++){let a=o/8,c=(a-.5)*2.7*s,l=.061+a*(t?.033:.03)+.003*s;r.push([D(c)*l,-.375+a*.161,X(c)*l-.009*a,.012,.008])}Me(n,t?Gi:Un,r,6)}}function Wv(n,t,e,i){let s=z(n);if(Ue(s,Gi,[[-.098,.085,.162,0,.072,.68],[-.09,.089,.165,0,.072],[-.073,.089,.165,0,.072,1.26],[-.067,.085,.163,0,.072]],14),Ue(s,i?Un:t,[[-.07,.081,.151,0,.068,.74],[-.036,.08,.135,0,.055],[-.006,.067,.108,0,.018],[.031,.049,.056]],12),i)$(s,Un,0,-.044,.159,.084,.041,.074,!0);else for(let r=0;r<5;r++){let o=.02-r*.0016;$(s,t,e*(-.055+r*.03),-.051,.192-.005*r,o,.02,.044-r*.003,!0)}for(let r of[.019,.126]){let o=r>.1?-.021:.018;Me(s,i?Gi:Un,[[-.079,-.07,r,.026,.01],[-.077,o-.029,r,.026,.012],[-.046,o-.003,r,.026,.012],[0,o+.008,r,.026,.012],[.046,o-.003,r,.026,.012],[.077,o-.029,r,.026,.012],[.079,-.07,r,.026,.01]],6,[1,0,0])}Me(s,Un,[[0,.028,.044,.013,.006],[0,.009,.087,.012,.006],[0,-.008,.139,.013,.006]],6,[0,1,0]),$(s,Sn,0,.002,.113,.008,.008,.009)}function Ym(n,t,{fit:e,colors:i,footwear:s}){let r=i.skin,o=s==="boots",a=z(n,t*e.hips*.53,0,0);ii(a,"Thigh",f=>{Ue(f,r,[[-.467,.047,.052,0,.007,.9],[-.427,.065,.063,0,.015],[-.391,.066,.075,-t*.011,.012],[-.337,.074,.081,-t*.006,.008,1.079],[-.264,.095,.105,.013*t,.005,.82],[-.173,.098,.101,0,.006,.65],[-.095,.071,.074,0,0,.66]],11)}).scale.set(e.leg,1,e.leg);let l=z(a,0,-Fs,0);ii(l,"Calf",f=>{Ue(f,r,[[-.433,.05,.049],[-.365,.046,.05],[-.312,.043,.054,-.005*t],[-.206,.068,.074,.017*t,-.012],[-.148,.078,.089,.02*t,-.021],[-.096,.072,.077,.015*t,-.014],[-.041,.06,.067,0,-.005],[.019,.059,.058,0,0,.82]],10,([m,g,x,p],_,v)=>[m,g+(v>2&&v<7?.014*D(_*2+v*.59):0),x,p*(1+.067*X(_*3+v*.4))]),Ue(f,r,[[-.055,.025,.019,-t*.005,.042,.78],[-.026,.051,.033,0,.047],[.01,.055,.032,0,.053],[.046,.041,.023,0,.052]],7),o&&Ue(f,Un,[[-.437,.063,.063],[-.321,.062,.064],[-.179,.097,.098,0,-.013],[-.129,.1,.103,0,-.018]],12),s!=="low"&&Gv(f,o,t)}).scale.set(e.leg,1,e.leg);let u=z(l,0,-br,0);return ii(u,"Footwear",f=>Wv(f,r,t,o)).scale.set(e.leg*.83+.115,1,Math.sqrt(e.leg)),{hip:a,knee:l,foot:u,a:t}}var Wl=(n,t)=>n>=-5.27&&n<=Rn.east-.42&&t>=Rn.north+.42&&t<=Rn.south-.42||n>=-9.76&&n<=-5&&Math.abs(t+3.6)<=.91,Ff=(n,t)=>n>=-30&&n<=-8.17&&t>=-.03&&t<=17;function Fn(n,t){return Math.atan2(Math.sin(t-n),Math.cos(t-n))}function Zm(n){let{x:t,bank:e,crossings:i,halfWidth:s}=We;n=n.slice();let r=Rn.north;for(let C of[...i,Rn.south+s]){let R=C-s;n.push([t,(r+R)/2,e,(R-r)/2]),r=C+s}let o=new Map,a=C=>Math.floor(C/4),c=(C,R)=>C+256*R;for(let C of n){let[R,U,N,B=N]=C;for(let k=a(U-B-.55);k<=a(U+B+.55);k++)for(let Q=a(R-N-.55);Q<=a(R+N+.55);Q++){let O=c(Q,k);o.has(O)||o.set(O,[]),o.get(O).push(C)}}let l=[],h=(C,R)=>o.get(c(a(C),a(R)))??l,u=.25,d=-11,f=Rn.north-1,m=Math.ceil((Rn.east-d)/u)+2,g=Math.ceil((Rn.south-f)/u)+2,x=(C,R)=>Math.round((C-d)/u)+m*Math.round((R-f)/u),p=C=>[C%m*u+d,Math.floor(C/m)*u+f],_=(C,R)=>Wl(C,R)&&!h(C,R).some(([U,N,B,k])=>k===void 0?(C-U)**2+(R-N)**2<B*B:Math.abs(U-C)<B&&Math.abs(N-R)<k),v=([C,R],[U,N])=>{if(!Wl(C,R)||!Wl(U,N))return!1;let B=U-C,k=N-R,Q=B*B+k*k;if(!Q)return _(C,R);if(C<-5.27!=U<-5.27&&Math.abs(R+k*(-5.27-C)/B+3.6)>.91)return!1;for(let[O,rt,K,ct]of Q<=.3?h(C,R):n){if(O+K<Math.min(C,U)||O-K>Math.max(C,U)||rt+(ct??K)<Math.min(R,N)||rt-(ct??K)>Math.max(R,N))continue;let ut=O-C,Pt=rt-R;if(ct===void 0){let Y=Math.min(1,Math.max(0,(ut*B+Pt*k)/Q));if((ut-B*Y)**2+(Pt-k*Y)**2<K*K-1e-10)return!1}else{if(!B&&Math.abs(ut)>=K||!k&&Math.abs(Pt)>=ct)continue;let Y=B?(ut-Math.sign(B)*K)/B:-1/0,J=k?(Pt-Math.sign(k)*ct)/k:-1/0,F=B?(ut+Math.sign(B)*K)/B:1/0,G=k?(Pt+Math.sign(k)*ct)/k:1/0;if(Math.max(0,Y,J)<Math.min(1,F,G)-1e-10)return!1}}return!0},y=new Int8Array(g*m),b=C=>C<0||C>=y.length?!1:(y[C]||(y[C]=_(...p(C))?1:-1),y[C]===1);function M(C){if(_(...C))return C;let R=Math.max(-9.76,Math.min(Rn.east,C[0])),U=Math.max(Rn.north,Math.min(Rn.south,C[1])),N=x(R,U),B=1/0,k=null;function Q(O,rt){if(N%m+O<0||N%m+O>=m)return;let K=N+O+rt*m;if(!b(K))return;let ct=p(K),ut=Math.hypot(ct[0]-R,ct[1]-U);ut<B&&(B=ut,k=ct)}for(let O=0;O<Math.max(g,m)&&O*u<=B+u;O++){for(let rt=-O;rt<=O;rt++)Q(rt,O),Q(rt,-O);for(let rt=1-O;rt<O;rt++)Q(O,rt),Q(-O,rt)}return k}let T=[1,-1,m,-m,m+1,m-1,-m-1,-m+1],A=new Uint8Array(y.length),w=new Uint8Array(y.length);function S(C,R){if(R=M(R),!R||!_(...C))return[];if(v(C,R))return[R];let U=J=>Math.hypot(J[0]-R[0],J[1]-R[1]),N=J=>{if((J[0]-We.x)*(R[0]-We.x)>=0)return U(J);let F=1/0;for(let G of We.crossings){let dt=vt=>Math.hypot(vt[0]-We.x,Math.max(0,Math.abs(vt[1]-G)-We.halfWidth));F=Math.min(F,dt(J)+dt(R))}return F},B=x(...C),k=new Map,Q=[];function O(J){k.set(J.h,J);let F=Q.length;for(;F;){let G=F-1>>1;if(Q[G].score<=J.score)break;Q[F]=Q[G],F=G}Q[F]=J}function rt(){let J=Q[0],F=Q.pop();if(Q.length){let G=0;for(;G*2+1<Q.length;){let dt=G*2+1;if(dt+1<Q.length&&Q[dt+1].score<Q[dt].score&&dt++,Q[dt].score>=F.score)break;Q[G]=Q[dt],G=dt}Q[G]=F}return J}O({h:B,cost:0,score:0,p:C});let K=B,ct=U(C);for(;Q.length;){let J=rt(),{h:F,p:G}=J;if(k.get(F)!==J)continue;let dt=U(G);if(dt<ct&&(ct=dt,K=F),dt<u*.75&&v(G,R)){K=F;break}for(let vt=0;vt<8;vt++){let ht=F+T[vt],bt=1<<vt;if(!b(ht))continue;let it=p(ht),L=J.cost+(F===B?Math.hypot(it[0]-G[0],it[1]-G[1]):u*(vt<4?1:Math.SQRT2));if(!((k.get(ht)?.cost??1/0)<=L+1e-7)){if(F===B){if(!v(G,it))continue}else if(w[F]&bt||(w[F]|=bt,v(G,it)&&(A[F]|=bt)),!(A[F]&bt))continue;O({h:ht,from:F,p:it,cost:L,score:L+1.16*N(it)})}}}let ut=[];for(let J=K;J!==B;J=k.get(J).from)ut.unshift(k.get(J).p);v(k.get(K).p,R)&&ut.push(R);let Pt=[],Y=C;for(;ut.length;){let J=ut.length-1;for(;J>0&&!v(Y,ut[J]);)J--;Pt.push(Y=ut[J]),ut.splice(0,J+1)}return Pt}return{free:_,route:S,clear:v,nearest:M}}var Bs=600,T0=1.64,A0=3.92,mo=[-9.32,-3.075],Sa=18,Bf=21,fo=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]),po=(n,t)=>Math.atan2(t[0]-n[0],t[1]-n[1]),Jm=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e];function Xv(n,t,e,i,s){let r=[],o=0,a=n;for(let d of t){let f=fo(a,d);f<1e-7||(r.push({a,b:d,from:o,d:f}),o+=f,a=d)}if(!r.length)return null;e=Math.min(e,Math.sqrt(2*Sa*o));let c=Math.min(i,Math.sqrt((2*o+e*e/Bf)/(1/Bf+1/Sa))),l=Math.abs(c-e)/Bf,h=Math.max(0,(o-(e+c)*l/2-c*c/(2*Sa))/c),u=l+h+c/Sa;return{steps:r,length:o,speed:e,peak:c,start:s,ramp:l,cruise:h,duration:u}}function jm(n,t){let e=n.find(i=>t<i.from+i.d);return e?Jm(e.a,e.b,(t-e.from)/e.d):n.at(-1).b}function qv(n,t){let{steps:e,length:i,start:s,duration:r,peak:o,ramp:a,cruise:c}=n,l=(t-s)/1e3,h,u;if(l>=r)return{point:e.at(-1).b,speed:0,d:i,heading:po(e.at(-1).a,e.at(-1).b)};l<a?(h=n.speed+(o-n.speed)*l/a,u=(h+n.speed)*l/2):l<a+c?(h=o,u=(o+n.speed)*a/2+o*(l-a)):(h=Sa*(r-l),u=i-h*h/(2*Sa));let d=jm(e,u);return{point:d,speed:h,d:u,heading:po(d,jm(e,u+.11*h+.02))}}function Yv(n,t,e){let{point:i,reach:s=.94,landing:r}=e;if(r){let h=n.route(t,r);return fo(h.at(-1)??t,r)<.19?h:null}let o=po(i,t),a=[];fo(t,i)<=s+.18&&fo(t,i)>s-.24&&a.push(t);for(let h=0;h<20;h++){let u=o+Math.ceil(h/2)*(h%2?-1:1)*Math.PI/10,d=[i[0]+s*Math.sin(u),i[1]+s*Math.cos(u)];n.free(...d)&&a.push(d)}let c=a.filter(h=>e.solid||n.clear(h,Jm(i,h,.56))),l=c.find(h=>n.clear(t,h));if(l)return[l];for(let h of c){let u=n.route(t,h);if(fo(u.at(-1)??t,h)<=.12)return u}return null}function Qm(n,t,e=[0,.29]){let i={at:0,point:e,heading:-.05,speed:0,metres:0,running:!1,route:null,action:null,focus:null},s=[],r=0,o=i;function a(d,f){if(!d.route)return{...d,at:f};let{point:m,speed:g,d:x,heading:p}=qv(d.route,f),_=d.action?.point,v=_?Fn(p,po(m,_)):0,y=Math.max(0,1-(d.route.length-x)/.23);return{...d,at:f,point:m,speed:g,metres:d.route.base+x,route:g===0&&f>d.route.start?null:d.route,heading:p+v*y}}function c(d,f,m,g=d.running){let x=d.speed;f.length&&(x*=Math.max(0,Math.cos(Fn(d.heading,po(d.point,f[0])))));let p=Xv(d.point,f,x,g?A0:T0,d.at);return p&&(p.base=d.metres),{...d,action:m,running:g,route:p,speed:p?x:0,focus:m?.id??null,heading:p?po(d.point,f[0]):m?po(d.point,m.point):d.heading}}function l(d,f,m){switch(f.type){case"pace":{if(typeof f.running!="boolean")return null;if(!d.route)return{...d,running:f.running};let g=d.route.steps.filter(x=>x.from+x.d>d.metres-d.route.base+1e-7).map(x=>x.b);return c(d,g,d.action,f.running)}case"walk":return!Array.isArray(f.point)||f.point.length!==2||!f.point.every(Number.isFinite)?null:c(d,n.route(d.point,f.point),null);case"act":{let g=t.get(f.id);if(!g?.verbs.includes(f.verb))return null;let x={id:f.id,verb:f.verb,point:m},p=Yv(n,d.point,{...g,point:m});return p&&c(d,p,x)}case"stop":return c(d,[],null);case"release":return{...d,focus:null};default:return null}}function h(d){let f=d.type==="act"?t.get(d.id)?.point.slice():void 0,m=l(o,d,f);return m?(s.push({at:r,input:{...d,point:d.point?.slice()},observed:f}),o=m,!0):!1}function u(d){r+=d;let f=[];for(;r+1e-7>=i.at+Bs;){let m=i.at+Bs;for(let g of s)i=a(i,g.at),i=l(i,g.input,g.observed)??i;if(s=[],i=a(i,m),!i.route&&i.action){let g=i.action,x=t.get(g.id);x&&fo(x.point,g.point)<.15&&fo(i.point,x.landing??x.point)<=(x.landing?.2:(x.reach??.94)+.2)?f.push({...g,tick:m/Bs}):(i.focus=null,f.push({verb:"miss"})),i.action=null}o=i}return o=a(o,r),f}return{send:h,advance:u,respawn(d){s=[],i={...c(i,[],null),point:d.slice()},o=a(i,r)},get view(){return o},get snapshot(){return i}}}var E0=1.483,C0=2.686,$m=10,un=(n,t,e)=>n+(t-n)*e,R0=n=>n*n*(3-2*n),Xl=n=>Qt(n,0,1),I0=(n,t,e)=>R0(Xl((n-t)/(e-t)));function Zv(n,t,e){let i=un(.586*E0,.305*C0,t),s=i/e,r=un(.341,.309,t),o=un(.75,.637,t),a=un(-.199,-.079,t),c=.551/e-.096*t*(1-t),l=8*t,h,u,d;if(n<s){let f=n/s,m=Xl((n-c)/(s-c));h=a*(1-I0(f,0,.182))+o*R0(m)-l*(s-c)*m*m*(1-m);let g=h>0?.218:-.084;d=Ci*X(h)+g*D(h),u=r-n*e+g*(1-X(h))+Ci*D(h)}else{let f=(n-s)/(1-s),m=r-i+.218*(1-X(o))+Ci*D(o),g=r-.084*(1-X(a))+Ci*D(a),x=e*(1-s);u=un(m,g,R0(f))-x*f*(f-1)*(2*f-1);let p=(f*(1-f))**2,_=4.15*(2*f-1)+.38,v=23*f**14;u-=t*p*(_+v);let y=Ci*X(o)+.218*D(o),b=Ci*X(a)-.084*D(a);d=un(y,b,R0(f))+un(.041,.237,t)*D(xt*f)**2*(1.33-.97*f)+t*.078*D(xt*Xl((f-.625)/.375))**2,h=o+un(.044,.59,t)*D(xt*Xl(f*1.81))**2,h=un(h,a,I0(f,.21,.884));let M=l*(1-s)*f*(1-f)**8;h+=M,d+=M*(.218*X(o)-Ci*D(o)),u+=M*y}return{z:u,y:d,roll:h}}function Of(n,t){let e=Qt(Math.hypot(n,t),.08,Fs+br-1e-5),i=Math.acos(Qt((e*e+Fs*Fs-br*br)/(2*e*Fs),-1,1)),s=Math.acos(Qt((e*e-Fs*Fs-br*br)/(2*Fs*br),-1,1)),r=-Math.atan2(t,n)-i;return{hip:r,knee:s,ankle:-r-s}}function Km({pelvis:n,torso:t,head:e,eyes:i,tail:s,arms:r,legs:o,drape:a,fit:c},l){let h=i.scale.y,{phase:u=.18,blend:d=0,run:f=0,raise:m=0}=l;return function(x,p,_=0,v=!1,y=!1){let b=(x+.28*D(x*1.47)+15.6)%3.9;i.scale.y=h*(1-.97*I0(b,1.72,1.8)*(1-I0(b,1.81,1.939)));let{look:M=0,turn:T=0,manner:A=0}=l,w=p>0?_/p:0,S=1-Math.exp(-p*(w>.01?14:11));d+=(Xl(w/.84)-d)*S;let C=un(E0,C0,f);f+=(Number(v)-f)*(1-Math.exp(-$m*p)),m+=(Number(y)-m)*(1-Math.exp(-p*8));let R=un(E0,C0,f),U=v?C0:E0,N=(_+w*Math.log(R/C)/$m)/U,B=Math.abs(T)*(1-d);u=(u+N/c.height+B*p*1.24)%1;let k=d,Q=f*k,O=1-k,rt=u*Dt,K=D(x*2.2),ct=D(rt-.162),ut=X(rt-.21),Pt=un(.078,.113,f)*ut*k,Y=un(.029,.014,f)*ct*k+O*(.011+.004*D(x*1.17)),J=un(.918+.0028*K,un(.875-.025*X(2*rt-.37),.855-.027*X(2*rt-1.41),f),k);for(let F of o){let{a:G}=F,dt=(u+(G===1?.5:0))%1,vt=Zv(dt,f,R),ht=un(.032*G,vt.z,k)+D(Pt)*F.hip.position.x,bt=un(Ci,vt.y,k)+.081*B*Math.max(0,G*ct),it=-Y+G*(O*(.045+c.arm*.058)-k*.014),L=J-bt,_t=Of(Math.hypot(L,it),ht),{hip:pt,knee:mt,foot:Et}=F;pt.rotation.order="ZXY",pt.rotation.set(_t.hip,0,Math.atan2(it,L)),mt.rotation.x=_t.knee,Et.rotation.set(_t.ankle+vt.roll*k,G*(.069+.355*O)-Pt,-pt.rotation.z)}if(n.position.set(Y,J,0),n.rotation.y=Pt,t.rotation.set(.015+.061*k+.146*Q+.008*K*O,-Pt*2.06-.041*O+.017*D(x*1.04),-.022*ct*k-.012*O),e.rotation.set(-.036-.131*O-.061*k-.109*Q+.016*X(x*1.94)*O,Pt*.945+.076*O*D(x*.8)-.094*O,.201*O+.017*ct*k),l.manner!==void 0){let F=D(x*1.27+A*3)*O;t.rotation.x+=.026*A*k,t.rotation.y+=.25*M-.032*ct*k,t.rotation.z-=.103*T*k+.027*F,e.rotation.y+=.77*M+.117*D(x*1.35+A)*k+.13*F,e.rotation.x+=.029*D(2*rt+.7)*k+.047*F,e.rotation.z+=.049*T-.12*O+.025*A}s(x,k,Q,rt,ct);for(let{a:F,joint:G,fore:dt,wrist:vt}of r){let ht=F*X(rt-.3),bt=.38*k+.264*Q,it=c.arm>1.3?.39:c.arm<.75?.263:.307;G.rotation.set(.162+.023*k+.316*Q-ht*bt,F*(-.092-.13*Q),F*(it+.02*O*K-.026*ht*k)),dt.rotation.set(-.324-.206*k-.801*Q-.149*ht*k+.026*K*O,0,-F*(.04+.116*O)),vt.rotation.set(.037+.055*k*ht,F*.318,-F*(.057+.018*K)),l.manner!==void 0&&(G.rotation.x-=k*(.048*A*ht+.046*F*D(rt-.43)),G.rotation.z+=F*(.043*ct*k+.036*A),dt.rotation.x+=k*(.105*A+.114*F*D(rt-.67)),vt.rotation.z+=.12*ct*k),F===-1&&m>.001&&(G.rotation.z=un(G.rotation.z,-1.1,m),G.rotation.x=un(G.rotation.x,-.42,m),dt.rotation.z=un(dt.rotation.z,-1.42+.21*D(x*9),m))}Object.assign(l,{phase:u,blend:d,run:f,raise:m}),a(-o[0].hip.rotation.x,-o[1].hip.rotation.x)}}function Ce(n,t,e){let i=Qt((e-n)/(t-n),0,1);return i*i*(3-2*i)}var P0=(n,t,e,i)=>Ce(0,t,n)*(1-Ce(e,i,n)),jv=St(0,-1,0);function t1(n,t,e,i=0){let{joint:s,wrist:r}=n,o=s.parent.worldToLocal(t.clone()).sub(s.position),a=s.scale.y,c=n.fore.position.length()*a,l=r.position.length()+i,h=Qt(o.length(),.085,c+l*a-1e-4),u=o.normalize(),d=e.clone().addScaledVector(u,-e.dot(u)).normalize(),f=1-1/(a*a),m=(c*c+h*h-l*l)/(2*h);for(let g=0;g<6;g++)m=(c*c+h*h-l*l-f*(h*m/c-c)**2)/(2*h);return u.multiplyScalar(m).addScaledVector(d,Math.sqrt(Math.max(0,c*c-m*m)))}function L0(n,t,e,i,s=0,r=!1,o=0){let{a,joint:c,fore:l,width:h}=n,u=Nf(a,h,i,r),d=Math.hypot(u.x,u.y),f=St(a*(.64+.88*s),-1+1.12*s,-.49);o&&f.lerp(a>0&&r?St(.64,-1,.16):St(a*.13,-.28,-1),o);let m=t1(n,t,f,d),g=St(),x=St();for(let p=0;p<3;p++){let _=c.parent.localToWorld(m.clone().add(c.position)),v=t.clone().sub(_).projectOnPlane(e);v.lengthSq()<1e-9&&v.copy(f).negate().transformDirection(c.parent.matrixWorld).projectOnPlane(e),v.normalize(),x.copy(t).addScaledVector(v,-d).addScaledVector(e,-u.z),g.crossVectors(e,v).multiplyScalar(-u.y/d).addScaledVector(v,u.x/d),m=t1(n,x,f)}return c.quaternion.setFromUnitVectors(jv,m.normalize()),l.quaternion.identity(),l.quaternion.setFromUnitVectors(n.wrist.position.clone().normalize(),l.worldToLocal(x).normalize()),n.grip(e,i,g,r)}function e1(n,t,e,i){n.position.copy(t),n.quaternion.setFromRotationMatrix(n.matrix.makeBasis(i,e,St().crossVectors(i,e)))}function Jv({pelvis:n,legs:t,drape:e},i,s,r,o){if(!(i<.001)){n.position.y-=i*(.047+.043*r+.057*o),n.position.z+=i*(.119*r-.059*s-.047*o);for(let{a,hip:c,knee:l,foot:h}of t){let u=.032*a+i*.162*a-n.position.z,d=Math.tan(c.rotation.z)*(.918-Ci),f=Of(Math.hypot(n.position.y-Ci,d),u);c.rotation.x+=(f.hip-c.rotation.x)*i,l.rotation.x+=(f.knee-l.rotation.x)*i,h.rotation.x+=(f.ankle-h.rotation.x)*i,a===1&&(h.rotation.y-=.3*i)}e(-t[0].hip.rotation.x,-t[1].hip.rotation.x)}}var go=(n,t,e)=>n+(t-n)*e;function fn(n,t,e,i,s,r=0){return{x:n,y:t,z:e,pitch:i,yaw:s,flare:r}}function Os(n,t,e,i=e){return fn(go(n.x,t.x,e),go(n.y,t.y,e),go(n.z,t.z,e),go(n.pitch,t.pitch,i),go(n.yaw,t.yaw,i),go(n.flare,t.flare,e))}function Qv(n,t,e){let{phase:i,blend:s,run:r}=n.motion,{arms:o,fit:a,pelvis:c}=n.rig,l=i*2*Math.PI,h=s*r,u=-X(l-.3)*s,d=-X(l-.63)*s,f=(1-s)*D(2.32*t),m=(1-s)*D(1.39*t);if(e){let x=Math.max(0,a.shoulder-.2),p=Math.max(0,.2-a.shoulder);return{blade:fn(-.08-.03*s+.053*u+.012*m,c.position.y-.077+.43*x+.28*p+.036*u+.011*f+.055*h+.031*s,.365+.59*x-.15*p+.068*u+.061*s+.095*h+.012*f,-.243+.034*s+.112*h+.074*d+.02*f,-.67+.08*u+.034*m)}}function g(x){let{a:p,joint:_,fore:v,wrist:y,width:b}=x,M=-p,T=-.158-.15*h+M*u*(.24+.108*r)+.021*m,A=.23+.096*s+.235*h+M*d*(.28+.17*r)+.028*f,w=n.root.worldToLocal(_.getWorldPosition(St())).divideScalar(a.height),S=v.position.length()*_.scale.y,C=y.position.length()*_.scale.y,R=(p<0?.11:.116)*b/a.height,U=w.x+p*(.078+.038*a.arm+.015*s),N=w.y-a.torso*(S*X(T)+C*X(A))-R*X(A)+.011,B=w.z+S*D(T)+(C+R)*D(A);return p<0?fn(U,N,B,A-.62-.11*d,-.16+.036*m):{...fn(U,N,B,.055+.026*m,1.51-.07*d),roll:Math.PI/2-A}}return{blade:g(o[0]),shield:g(o[1])}}function $v(n,t,e){let i=t?1.35:e?.94:1.12,s=Ce(e?.637:.73,i,n),r=Ce(0,.285,n),o=Ce(.301,.608,n),a=Ce(.352,.636,n),c=Ce(.238,.544,n);return{wind:r,drive:o,edge:a,coil:Ce(0,.245,n)*(1-c),push:c*(1-s),arc:4*o*(1-o),follow:e?0:Ce(.55,.745,n)*(1-Ce(.753,i,n)),settle:s}}function Kv(n,t,e,i,s){let{wind:r,drive:o,edge:a,arc:c,follow:l,settle:h}=i,u=Math.max(0,s-.21),d,f;e?(d=t?fn(-.155,1.098,.405,.19,.08,.33):fn(-s-.13,1.037,.212,.16,.084,.81),f=t?fn(-.045,1.059,.894,-.411,.08,.8):fn(-.061,1,.893,-.359,.059,.79)):(d=t?fn(-.286+.35*u,1.71,.155+.65*u,2.209,.68,.36):fn(-s-.237,1.682,.052+.49*u,2.284,.33,.66),f=t?fn(-.019,1.047,.904,-.488,.01,.72):fn(.018,1.009,.889,-.463,.08,.8));let m=Os(Os(n,d,r),f,o,a);m.x-=(e?.022:.089-.53*u)*c,m.y+=(e?.026:.164-.16*u)*c,m.z+=(e?.024:.14)*c,m.yaw-=(e?0:.46)*c;let g=Os(m,n,h);return g.x+=l*(t?.11:.15),g.y-=l*.139,g.z-=l*.122,g.pitch-=l*.155,g.yaw+=l*.36,g}function n1(n){let t=Object.fromEntries(oo.map(e=>{let i=z(n);return i.name=e,Cf(i,e),Ot(i),i.visible=!1,[e,i]}));return(e,i,s,r)=>{let{arms:o,torso:a,head:c,fit:l}=e.rig,h=i.equipment.weapon?.id,u=i.equipment.offhand?.id==="shield";for(let[bt,it]of Object.entries(t))it.visible=!r.busy&&(bt===h||bt==="shield"&&u);if(r.busy||!h&&r.guard<.001)return;let d=ni(i).hands===2,f=!h||h==="dagger"||r.style==="Attack",m=$v(r.swing,d,f),{coil:g}=m,x=P0(r.hurt,.094,.147,.44),p=Ce(0,1,r.guard),_=r.block??10,v=P0(_,u?.15:.174,.31,.65),y=P0(_,.269,.306,.508),b=(r.incoming??0)*(1-v),M=v+.46*b,T=r.swing-_,A=T>.32&&T<.93,w=A&&!u?P0(_,.181,.316,.633):0,S=m.push*(1-w),C=m.follow*(1-w),R=e.motion.blend,U=l.shoulder,N=p*(-.18-(d?.48:.6)*g+(d?.574:.87)*S+.17*C)+.13*x-(u?.29:.12)*v,B=p*(.07-.125*g+.265*S+.046*C)-.16*x-.058*v+.094*y;a.rotation.y+=N,a.rotation.x+=B,a.rotation.z+=p*((f?.03:.107)*g-.072*S),c.rotation.y-=N*.87,c.rotation.x+=.42*p-B*.68,c.rotation.z-=.17*p,Jv(e.rig,p*(1-R),g,S,v);let k=e.root;k.updateWorldMatrix(!0,!1);let Q=bt=>bt.transformDirection(k.matrixWorld),O=bt=>k.localToWorld(St(bt.x,bt.y,bt.z).multiplyScalar(l.height)),rt=Qv(e,s,d),K=.014*D(2.35*s),ct=d?fn(-.104,1.192+K,.437,1.047,.123):fn(-U-.124,1.142+K,.416,1.16,.094),ut=Os(rt.blade,Kv(ct,d,f,m,U),p);if(ut.y-=.047*x,ut.z-=.086*x,u)ut.x-=.045*M*S+.243*M*C,ut.yaw-=.27*M*C,ut.z-=.089*M*S;else{let bt=d?fn(.024,.864,.566,.012,-1.21,.16):fn(-.228,.862,.519,.015,1.154,.29);if(bt.y+=(1-l.height)*.61,d&&(bt.pitch+=Math.max(0,U-.21)*1.4),A){let it=Ce(.078,.335,_),L=fn(-.112,1.115,.54,.835,.08,.2),_t=Os(L,bt,it*(d?.61:.85));ut=Os(ut,_t,w)}else{bt.z+=.054*y,bt.y-=.033*y;let it=Math.abs(T)<.26?1-Ce(.124,.437,_):1;!d&&f&&Math.abs(T)<.26&&(ut.z+=.14*g,ut.pitch+=.3*g),ut=Os(ut,bt,(v+.405*b*(1-S))*it)}}let{yaw:Pt,pitch:Y,flare:J}=ut,F=h?Y:1.35-.23*S,G=Q(St(D(Pt)*X(F),D(F),X(Pt)*X(F))),dt=Q(St(X(Pt),0,-D(Pt))),vt=f?0:(.12*m.arc+(d?.3:.43)*Ce(.456,.608,r.swing)*(1-m.settle))*(1-w);dt.applyAxisAngle(G,go(1.38,Math.PI/2+vt,p));let ht=L0(o[0],O(ut),G,h?.027:.006,J,!!h,1-p);if(h&&e1(t[h],ht,G,dt),d)L0(o[1],ht.clone().addScaledVector(G,-.187),G,.027,J*(f?.47:.85)+.38*v*(1-w),!0,1-p);else if(u){let bt=fn(U+.1+.098*S,1.105+K+.064*S,.425-.19*S,-.14,.59+.31*S),it=M+(1-M)*(i.style==="Defense"?.28:0)*p,L=Os(Os(rt.shield,bt,p),fn(.019+.33*S+.13*g,.95,.568-.343*S,-.23,.045+.42*S),it);L.z+=(.097*y-.056*v)*(1-S)-x*.103,L.pitch+=.24*y-.134*v,L.y+=(1-l.height)*.52*it-.036*y,L.x+=.076*x;let _t=Q(St(X(L.yaw),0,-D(L.yaw))),pt=Q(St(0,1,0)).applyAxisAngle(_t,L.pitch),mt=St().crossVectors(_t,pt),Et=rt.shield.roll*(1-p)*(1-it);pt.applyAxisAngle(mt,Et),_t.applyAxisAngle(mt,Et);let re=L0(o[1],O(L),pt,.023,0,!1,1-p);e1(t.shield,re,pt,_t)}else if(i.equipment.offhand?.id!=="torch"){let bt=o[1];if(h&&(bt.joint.rotation.z*=.71,bt.joint.rotation.x*=.54,bt.fore.rotation.x*=.65),!p)return;let it=O(fn(U+.035-.12*v,1.14+.08*v+K,.36-.108*S,0,0)),L=Ce(0,.86,p),_t=bt.joint.quaternion.clone(),pt=bt.fore.quaternion.clone();L0(bt,it,Q(St(0,1,0)),.006),L<1&&(bt.joint.quaternion.slerp(_t,1-L),bt.fore.quaternion.slerp(pt,1-L),L<.78&&bt.relax())}}}function i1(){let n=document.createElement("div");n.className="world vitality",n.innerHTML="<div><i></i></div><b hidden></b>",n.hidden=!0,document.body.append(n);let t=n.querySelector("i"),e=n.querySelector("b"),i=-10;return{hit(s,r){i=s,e.textContent=String(r),e.classList.toggle("glance",r===0)},show(s,r,o,a,c,l,h){let u=s-i;if(n.hidden=!h&&u>1,n.hidden)return;let d=o.clone();if(d.y+=a,d.project(r),Math.abs(d.z)>1){n.hidden=!0;return}n.style.left=(d.x+1)*50+"%",n.style.top=(1-d.y)*50+"%",t.style.width=c*100/l+"%",e.hidden=u>=.94,e.hidden||(e.style.transform="translate(-50%,"+(32-22*u)+"px) scale("+(1+.28*Math.exp(-12*u))+")",e.style.opacity=String(1-Ce(.58,.94,u)))}}}var zs;function tb(){if(window.AudioContext)try{zs??(zs=new AudioContext),zs.state==="suspended"&&zs.resume()}catch{}}function ql(n){if(zs?.state!=="running")return;let t=zs.currentTime,e={miss:[[610,140,.024,.13]],block:[[196,94,.12,.19],[424,286,.085,.145],[1333,719,.06,.079]],hit:[[175,50,.16,.2],[451,178,.058,.095]],grunt:[[127,58,.067,.33],[86,47,.07,.32]]};for(let[i,s,r,o]of e[n]){let a=zs.createOscillator(),c=zs.createGain();a.type=n==="grunt"?"sawtooth":"triangle",a.frequency.setValueAtTime(i,t),a.frequency.exponentialRampToValueAtTime(s,t+o),c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(r,t+.009),c.gain.exponentialRampToValueAtTime(1e-4,t+o),a.connect(c).connect(zs.destination),a.start(t),a.stop(t+o+.01)}}function s1(n,t,e,i){let s=e.life,r=Em(s,t.nav),o=n1(n),a=i1(),c=new Map;for(let[y,b]of r.herd.entries()){let M=Wm(n,b.spec,y),T=M.root,A={id:b.id,kind:"beast",root:T,point:b.point,name:b.spec.name+" (Lv "+b.spec.level+")",height:b.spec.size,examine:b.spec.examine,get reach(){return wf(s,b.spec)},verb:"Attack",verbs:["attack"]};T.userData.targetId=b.id,T.position.set(b.point[0],Nn(...b.point),b.point[1]),T.rotation.y=b.yaw,c.set(b.id,{...M,target:A,m:b,bar:i1(),hit:-10,bite:-10,repelled:-10,connected:-10,killed:-10,rage:-10}),t.targets.set(b.id,A)}t.beasts=r.herd;let l=new me(new Oi(.82,.9,40),new Ae({color:16743478,side:we,transparent:!0,depthWrite:!1}));n.add(l),l.rotation.x=-xt/2,l.visible=!1;let h=-10,u=-10,d=-10,f=s.style,m=0,g,x,p=-10;function _(y,b,M,T,A,w){let S=i.view,C=i.snapshot,R=y-(S.at-C.at)*.001,U=r.step(C.at/Bs,C.point,S.focus),N=!1,B=!1;for(let K of U){let ct=c.get(K.id);switch(K.type){case"swing":h=R,f=K.style,g=K.weapon;break;case"charge":p=R,x=K.id,ct.rage=R,ct.bite=R+1.2,l.position.set(K.aim[0],Nn(...K.aim)+.038,K.aim[1]),ql("grunt");break;case"lunge":ct.bite=R;break;case"strike":ql(K.damage?"hit":"miss"),ct.bar.hit(y,K.damage),K.damage&&(ct.hit=R,N=!0);for(let ut of K.gains)ut.up&&A(ut.skill+" is now level "+ut.level+".");break;case"hurt":if(K.avoided)break;a.hit(y,K.damage),K.blocked?(d=ct.repelled=R,ql("block")):(u=ct.connected=R,N=!0,ql("hit"));break;case"heal":N=!0;break;case"slain":ct.killed=R,ql("grunt");for(let ut of K.drops){if(s.ground.length>=rs){A("Too many items on the ground. Pick some up first.");break}s.ground.push({id:ut,qty:1,point:Gl(t.nav,ct.m.point,s.ground)})}B=!0,N=!0,i.send({type:"release"});break;case"defeat":i.respawn([0,.29]),T.stop(),T.close(),A("The dockhands carried you home. You kept your belongings."),h=u=d=-10,m=0,N=!0;break}}B&&t.sites.sync(s),N&&(e.save(),T.combatRefresh(B));let k=r.active;(!k||k.id!==x)&&(p=-10);let Q=g===s.equipment.weapon?.id?y-h:10,O=r.attacking||Q<.94&&!S.route;m+=((O?1:0)-m)*(1-Math.exp(-(O?14:8)*b)),!O&&m<.001&&(m=0);let rt=k?y-c.get(k.id).bite:10;l.visible=!!k&&y-p<1.8,l.visible&&(l.material.opacity=.64+.29*D(16*y));for(let K of c.values()){let{m:ct,root:ut,target:Pt}=K;if(Pt.point=ct.point,Pt.verbs=ct.dead?[]:["attack"],ut.visible=!ct.dead||y-K.killed<1.36,!ut.visible)continue;let[Y,J]=ct.point,F=St(Y,Nn(Y,J),J),G=F.distanceTo(ut.position),dt=Math.min(G,b*(ct===k?1.89:.55));G>2.3?ut.position.copy(F):G>0&&ut.position.lerp(F,dt/G),ut.rotation.y+=Fn(ut.rotation.y,ct.yaw)*(1-Math.exp(-9*b));let vt=y-K.bite,ht=y-K.rage,bt=y-K.hit,it=y-K.repelled,L=y-K.connected,_t=ct.dead?Ce(0,.48,y-K.killed):0;ct.dead&&(ut.position.y-=Ce(.83,1.36,y-K.killed)),K.pose(y,dt,Math.min(1,G*7),Ce(.29,.6,vt)*(1-Ce(.68,1.03,vt)),Ce(0,.24,ht)*(1-Ce(1.47,1.8,ht)),Ce(0,.08,bt)*(1-Ce(.1,.32,bt)),_t,Math.hypot(S.point[0]-Y,S.point[1]-J),Ce(.124,.318,it)*(1-Ce(.375,.73,it)),Ce(0,.102,L)*(1-Ce(.115,.31,L)))}o(M,s,y,{busy:w,guard:m,style:f,swing:Q,hurt:y-u,block:y-d,incoming:Ce(.31,.59,rt)*(1-Ce(.61,.78,rt))})}function v(y,b,M,T){a.show(y,b,M,T.height+.17,s.hp,Xn(s),!!r.active);for(let{root:A,bar:w,m:S}of c.values())w.show(y,b,A.position,S.spec.size+.18,S.hp,S.spec.hp,S===r.active)}return{fight:r,unlock:tb,update:_,project:v}}function r1(n,t,e){let i=n.querySelector("#history"),s=n.querySelector("#fold"),r=Array.from(n.querySelectorAll("#channels button:not(#fold)")),o="All",a,c=!1,l=()=>{c=!i.clientHeight,c||(i.scrollTop=i.scrollHeight)};new ResizeObserver(()=>{c&&l()}).observe(i);function h(f){n.classList.toggle("folded",f),s.setAttribute("aria-expanded",!f),s.title=f?"Show chat":"Minimize chat",s.setAttribute("aria-label",s.title),f||l()}function u(f){o=f;for(let m of r)m.setAttribute("aria-pressed",m.textContent===o);for(let m of i.children)m.hidden=o!=="All"&&m.dataset.channel!==o;h(!1)}for(let f of r)f.onclick=()=>{e(),u(f.textContent)};s.onclick=()=>{e(),h(!n.classList.contains("folded"))};function d(f,m,g="Game",x){let p=i.scrollHeight-i.scrollTop-i.clientHeight<8;if(x&&a?.key===x.key&&a.channel===g)a.total+=x.quantity,a.row.textContent=x.summary(a.total);else{let _=document.createElement("div");if(_.dataset.channel=g,_.hidden=o!=="All"&&o!==g,m){let v=document.createElement("b");v.textContent=m+" \xB7 ",_.append(v)}_.append(f),i.append(_),i.children.length>100&&i.firstElementChild.remove(),a=x?{key:x.key,channel:g,row:_,total:x.quantity}:null}p&&l()}for(let f of t)d(f,null,"Local");return u("All"),d("Welcome to Portus Debitum."),{say:d,bottom:l}}var a1="The First Thing You Hear",wa=[3,7,14,12],Vf=[5,8,10,1];function l1(n=0){return{stage:"offer",layout:n,bells:Vf[n],pulls:0}}function c1(n){return l1((n.layout+1)%Vf.length)}var wn={sale:{bion:"There\u2019s a chair free by the stove. The one by the door\u2019s taken.",nikos:"I made nine crossings yesterday. On the tenth I sat in the boat for an hour and let the man on the other side wave.",fee:5,role:"Wine seller",text:"Petrel sold. Bion has his bar. Nikos works the skiff."},grain:{fee:0,bion:"If you want work, put your name down. If you want to know how my hand is, ask me on the way home.",nikos:"He hired six men this morning. Sent two home for being drunk and another one for calling him sir.",role:"Hiring clerk",text:"Nikos found Bion lighter work. Petrel stayed in the family."},hands:{fee:0,bion:"The lad asked for a share of the catch. Good sign. He\u2019s seen us fish.",nikos:"I still wake up early to help him with the jars. By the time I get there he\u2019s sitting on one, eating his breakfast.",role:"Fisherman",text:"The brothers hired a lad to do the lifting. They kept Petrel."},signed:{bion:"Try the olives. Nikos brings me a jar every week. I\u2019m starting to think he\u2019s buying them back off the customers.",nikos:"If Damaris writes, tell her I\u2019ve put three aside already. Four if my brother ever pays for those olives.",fee:2,role:"Wine seller",text:"You witnessed the lease. Nikos kept Petrel and pledged his skiff."},baths:{fee:0,bion:"I went to look at that counter by the baths. I\u2019d have to sell towels as well. I can sell towels.",nikos:"Doros has offered to be our witness. I\u2019ve told him which day. I\u2019ve told his mother which day, too.",role:"Quay porter",text:"The lease went to someone else. The brothers are looking by the baths."}},h1={offer:["Bion","Speak to Bion"],bells:["arch","Quiet the bells at the shrine"],ready:["arch","Wave to Bion at the arch"],public:["Nikos","Answer Nikos at the arch"],figs:["Nikos","Hear what Nikos heard"],lease:["Damaris","Meet Nikos at the wine bar"]};function Jl(n){return wn[n.stage]?["Bion",n.visited?"Quest complete":"Find Bion the next day"]:h1[n.stage]}function u1(n){let t=n?.layout,e=l1(Number.isInteger(t)&&Vf[t]?t:0);return!n||![...Object.keys(h1),...Object.keys(wn)].includes(n.stage)||(e.stage=n.stage,e.stage==="bells"&&Number.isInteger(n.bells)&&n.bells>0&&n.bells<=15?(e.pulls=Number.isSafeInteger(n.pulls)&&n.pulls>0?n.pulls:0,(n.bells!==15||e.pulls>0)&&(e.bells=n.bells)):e.stage!=="offer"&&e.stage!=="bells"&&(e.bells=0),wn[e.stage]&&n.visited===!0&&(e.visited=!0)),e}function f1(n){let t;for(let e=1;e<=15;e++){let i=n,s=[];wa.forEach((r,o)=>{e&1<<o&&(i^=r,s.push(o))}),!i&&(!t||s.length<t.length)&&(t=s)}return t}var eb={offer:{accept:"bells"},ready:{sell:"sale",expose:"public",listen:"figs"},public:{tell:"grain",private:"hands"},figs:{follow:"lease",decline:"baths"},lease:{witness:"signed",decline:"baths"}};function Hf({balance:n,pledge:t}){return n!==10?"Nikos taps the stack. \u201CThere\u2019s twenty there already. She only wants thirty in all.\u201D":t!=="skiff"?"\u201CPetrel\u2019s how I\u2019ll pay her back. It\u2019s the little skiff she can take if I don\u2019t.\u201D":null}function d1(n,t,e){if(t==="witness"&&(!e||Hf(e)))return n;if(n.stage==="bells"&&Number.isInteger(t)&&wa[t]){let s=n.bells^wa[t];return{...n,stage:s?"bells":"ready",bells:s,pulls:n.pulls+1}}if(wn[n.stage]&&t==="finish"&&!n.visited)return{...n,visited:!0};let i=eb[n.stage]?.[t];return typeof i!="string"?n:{...n,stage:i}}var Ta=(n,t,e)=>({who:n,text:t,mood:e}),ue=(n,t)=>Ta("Bion",n,t),pi=(n,t)=>Ta("Nikos",n,t),Yl=(n,t)=>Ta("Damaris",n,t),di=(n,t)=>Ta("you",n,t),en=(n,t)=>({who:t,text:n,silent:!0}),qn=(n,t,e)=>({label:n,to:t,mood:e}),Yn=(n,t,e)=>({label:n,to:t,event:e,silent:!0}),Pe=(n,...t)=>({lines:n,choices:t}),Vs=Yn("Walk away.","walk"),jl=Yn("Leave."),zf=qn("What do you need the money for?","hand"),o1=qn("Could Nikos buy your half?","short"),Zl=Yn("Back to the harbor.",null,"finish"),nb=Yn("Leave without signing.","lost","decline"),ib={offer:Pe([ue("How loud can you shout?","wary")],qn("HOW MUCH?","loud","shout"),qn("What do you need shouted?","job"),Yn("Pull your sleeve free.","walk")),loud:Pe([en("A dockhand drops a crate. Bion gives him a little wave.","Bion"),ue("Lovely. That\u2019s about right.","smile"),ue("Five obols. Keep it down for a bit.","quiet")],qn("What\u2019s the job?","job"),Vs),walk:Pe([en("Bion steps aside. A moment later you hear him trying his luck with someone else.","Bion"),ue("How loud can you shout?"),Ta("Ione","You know damn well how loud I can shout, Bion.","dry")],jl),job:Pe([ue("My brother Nikos is up at the shrine of Hermes. He\u2019s asking the god a question.","wary"),ue("When he walks through the bell arch and takes his fingers out of his ears, shout \u201CSell it!\u201D"),ue("Five obols if you do it.")],qn("Why\u2019s he got his fingers in his ears?","hermes"),qn("Sell what?","boat"),Vs),hermes:Pe([ue("You whisper a question to Hermes, stop up your ears and walk out of the market."),ue("First thing you hear outside, that\u2019s his answer."),di("And you want it to be me."),ue("Well, he\u2019d know my voice.","dry")],qn("What\u2019s he thinking of selling?","terms"),Vs),terms:Pe([ue("Our fishing boat, Petrel. Half his, half mine. We\u2019ve got a buyer offering sixty obols. I want my thirty."),di("What will he do for work?"),ue("He\u2019s still got his little skiff. Says there\u2019s no money in ferrying people across the bay.")],zf,Vs),boat:Pe([ue("Our fishing boat, Petrel. We own half each. There\u2019s a man offering sixty obols for her."),ue("I want my thirty. Nikos says he can\u2019t make a living ferrying people in his little skiff."),ue("So he\u2019s gone to ask Hermes."),di("And if I shout, he\u2019ll take that for an answer?"),ue("That\u2019s how it works here. You ask Hermes, cover your ears and walk out. First thing you hear outside is what the god says.")],zf,qn("Why don\u2019t you shout it?","voice"),Vs),voice:Pe([ue("We shared a bed till I was fourteen. I can\u2019t so much as fart in the next room without him knowing it\u2019s me.","dry")],zf,Vs),hand:Pe([en("Bion rests his right hand on the wall. With his left he straightens two of the fingers.","Bion"),ue("Dropped a jar of oil yesterday. That\u2019s the third.","down"),ue("The woman who runs the wine bar\u2019s giving up the lease. Thirty obols and the place is mine. I can do most of it sitting down.")],o1,qn("Does he know about your hand?","oil"),Vs),oil:Pe([ue("He knows about the oil."),di("What did you tell him?"),ue("That I\u2019d been drinking.","down"),di("And that\u2019s better?"),ue("I can tell him I\u2019ve stopped drinking.","quiet")],o1,Vs),short:Pe([ue("He\u2019s got twenty. My half\u2019s worth thirty. I asked the landlady if she\u2019d wait for the other ten."),ue("She\u2019s off to live with her son in Rhodes. She wants the lot before she goes."),di("Where\u2019s my five coming from, then?"),en("Bion counts five obols into his palm.","Bion"),ue("There goes the wine for opening night.","dry"),en("Four faint notes carry across the water from the town.","Bion"),ue("Oh, hell. Last time those went off he took it to mean he should join the navy."),ue("Head inland to the dolphin fountain. Follow the blue banners north. I\u2019ll meet you at the arch."),ue("Tie up the bells before he comes through. Give me a wave when it\u2019s quiet.")],Yn("Take the job. Quiet the bells.",null,"accept"),Vs),waiting:Pe([ue("Blue banners, north of the dolphin fountain. Give me a wave when you\u2019ve quieted the bells."),ue("Five obols to shout \u201CSell it!\u201D as soon as his hands come down.","quiet")],jl),question:Pe([pi("Give me a minute. I\u2019m trying to work out how to ask a god a question without telling him what to say.","down")],jl),answer:Pe([en("A boy puts two figs back. Ione opens her mouth to call after him. Nikos lowers his hands. You can speak first.","Nikos")],{...qn("Sell it!","sold","shout"),event:"sell"},{...qn("Bion offered me five obols to shout \u201CSell it!\u201D","public"),event:"expose"},Yn("Keep quiet and listen.","figs","listen")),sold:Pe([en("Your voice echoes off the houses. Nikos looks up at the sky.","Nikos"),pi("All right, then.","down"),en("Nikos goes to shake hands with the buyer. Bion slips you five warm coins.","Bion"),ue("Come by the wine bar tomorrow. I\u2019ll put out some olives.","smile")],Yn("Let the evening pass.")),public:Pe([pi("Five? I\u2019ve been buying your bloody drinks all week.","dry"),ue("Can we do this somewhere else?","wary"),pi("No, I think we\u2019ve got a pretty good crowd.","dry"),en("Bion walks off. Nikos watches him go.","Nikos")],{...qn("He\u2019s having trouble with his hand.","told"),event:"tell"},{...qn("Go after him. He ought to tell you himself.","alone"),event:"private"}),told:Pe([pi("His hand?"),di("He\u2019s losing his grip. He wants to take over the wine bar."),en("Nikos looks at the oil stain down the front of Bion\u2019s tunic.","Nikos"),pi("Oh, shit. I made him pay for that jar.","down")],Yn("Let him catch up with Bion.")),alone:Pe([en("Nikos follows Bion down the steps. Whatever they say to each other is lost in the noise of the market.","Nikos")],Yn("Let the evening pass.")),figs:Pe([Ta("Ione","Take them, love. Your mother can pay me when she\u2019s got it.","smile"),en("The boy takes the figs. Nikos watches him run off.","Nikos"),pi("Did you hear that?"),di("I did."),pi("Come with me to the wine bar. I want the landlady to hear that word for word.")],Yn("Meet him at the wine bar.",null,"follow"),Yn("Repeat the words and go.","lost","decline")),lease:Pe([en("Nikos sets twenty obols on the counter.","Nikos"),pi("I\u2019m buying Bion\u2019s half of our fishing boat. Here\u2019s twenty towards his lease. I\u2019ll owe you ten."),Yl("I\u2019ve already told him. Thirty up front.","dry"),pi("I asked Hermes. Go on, tell her what he said.")],qn("Take them, love. Your mother can pay me when she\u2019s got it.","termsOfLease")),termsOfLease:Pe([Yl("That\u2019s very generous of my mother. She\u2019s been dead nine years.","dry"),pi("Look, if I don\u2019t pay by spring, you can have my skiff."),en("She runs her thumb down the little stack of coins.","Damaris"),Yl("The little one tied up at the pier?"),pi("That\u2019s the one."),Yl("All right. I\u2019ll give your friend here two obols to witness it.")],{...Yn("Check the wax tablet.","seal","witness"),challenge:"lease"},nb),seal:Pe([en("You press your seal into the wax. Damaris pays you from her own purse.","Damaris"),Yl("Here\u2019s your two. You\u2019d be amazed how often a man forgets which boat he meant.","dry")],Yn("Let the evening pass.")),lost:Pe([en("By the time Nikos returns with Doros as a witness, Damaris has already let the bar.","Nikos")],Yn("Let the evening pass.")),sale:Pe([en("Bion\u2019s put a stool by the stove. There\u2019s a second one beside it.","Bion"),di("Is Nikos coming?"),ue("He\u2019s taking people across the bay in the skiff. Said he\u2019d come when he\u2019d earned what he used to make fishing.","down"),en("Bion stirs the pot.","Bion"),ue("Have you eaten?")],Zl),grain:Pe([en("Bion is taking names for a crew to unload the grain boats. He holds the tablet steady with his knee.","Bion"),ue("Nikos got me this. Reckons I can tell a lazy bastard when I see one."),di("And the boat?"),ue("Still ours."),en("He hands you the tablet.","Bion"),ue("Next time somebody asks about my hand, send them to me.","quiet")],Zl),hands:Pe([ue("We\u2019ve taken on a lad to do my lifting. Wages come out of my half of the catch."),di("Did you tell Nikos?"),ue("Showed him. He tried to straighten the fingers for me."),en("He looks towards the pier.","Bion"),ue("He was always a bit thick about what he could mend.","smile")],Zl),signed:Pe([en("Bion is behind the counter, pouring with his left hand.","Bion"),di("I thought you couldn\u2019t afford wine."),ue("I had five obols left over, didn\u2019t I?","smile"),en("He gives you the first cup.","Bion")],Zl),baths:Pe([ue("Nikos took Doros along to witness the lease. Too late. Somebody else got it."),di("What will you do?"),ue("There\u2019s another counter to let by the baths. I\u2019m taking a witness with me this time.")],Zl)};function p1(n,t){return t==="afterBion"?Pe([ue(wn[n.stage].bion)],jl):t==="afterNikos"?Pe([pi(wn[n.stage].nikos)],jl):ib[t]}function m1(n,t){if(wn[n.stage]&&t==="Nikos")return"afterNikos";if(n.visited&&t==="Bion")return"afterBion";if(t==="Bion"){if(n.stage==="offer"||wn[n.stage])return n.stage;if(n.stage==="bells"||n.stage==="ready")return"waiting"}if(t==="Nikos"){if(["public","figs","lease"].includes(n.stage))return n.stage;if(!wn[n.stage])return"question"}if(t==="Damaris"&&n.stage==="lease")return"lease"}var g1="obol.port.player.v2";function x1(n){let t=!0;function e(c){try{return JSON.parse(n.getItem(c))}catch{return t=!1,null}}let i=e(g1),s=i?.oracle??e("obol.port.oracle.v1"),r=u1(s),o=vm(i?.life);i||Ls(o,wn[r.stage]?.fee),o.issued||_r(o,{type:"kit"});let a={oracle:r,life:o,look:i?.look??e("obol.port.look.v1"),recent:Array.isArray(s?.recent)?s.recent.filter(c=>typeof c=="string").slice(-34):[],get saved(){return t},save(){try{n.setItem(g1,JSON.stringify({look:a.look,life:o,oracle:{...a.oracle,recent:a.recent}})),t=!0}catch{t=!1}return t}};return a}function y1(n){let t=null,e=0;function i({spot:c,dish:l,once:h=!1},u=e){let d=ao(n,c,l);return d?{error:d}:(t={spot:c,dish:l,once:h,tool:c&&kl(n,c),start:u,ticks:bm(n,c,l)},{})}function s(){t=null}function r(){if(t)return t.spot&&kl(n,t.spot)!==t.tool?"Fishing gear changed. Cast again.":ao(n,t.spot,t.dish)}function o(c){let l=[];for(;e<c;){if(e++,n.tick++,!t||e<t.start+t.ticks)continue;let{spot:h,dish:u,once:d}=t,f=r(),m=f?{error:f}:_r(n,h?{type:"catch",id:h}:{type:"cook",id:u}),g=m.error||r();d||g?s():t.start=e,l.push({...m,finished:!t,reason:h?g:null})}return l}function a(c){return t?Math.max(0,Math.min(1,(c-t.start)/t.ticks)):0}return{start:i,cancel:s,advance:o,progress:a,invalid:r,get job(){return t}}}var Mr={skin:["#f2ba86","#cf8350","#b66a3e","#935138","#653a2a","#42291f"],hair:["#291f20","#4c2a20","#9e4c29","#da9b40","#c8b5a4","#f4e8ca"],scarf:["#ac2f20","#cf8020","#196d70","#304a83","#73335c","#282732","#698040","#f4e3ba"],cloth:["#e9c997","#d49956","#538493","#494767","#914636","#4e6047","#a97789","#403438"]},_1=[{name:"Lean",height:1.091,torso:.843,cranium:1.144,shoulder:.15,waist:.113,depth:.109,hips:.124,arm:.565,leg:.644,head:.534,neck:.077},{name:"Classic",height:1,torso:.855,cranium:1.108,shoulder:.202,waist:.149,depth:.134,hips:.168,arm:.901,leg:.881,head:.686,neck:.084},{name:"Broad",height:.858,torso:.899,cranium:1.063,shoulder:.355,waist:.239,depth:.181,hips:.244,arm:1.516,leg:1.225,head:.986,neck:.068}],v1=[{name:"Attic",jaw:1,nose:1,brow:1,smile:1},{name:"Island",jaw:.83,nose:.71,brow:.67,smile:.56},{name:"Highland",jaw:1.13,nose:.9,brow:1.2,smile:-.22},{name:"Coastal",jaw:.91,nose:1.18,brow:.86,smile:.1}],b1=[{name:"Courier",top:"linen",neck:"shawl",bag:!0},{name:"Local",top:"linen"},{name:"Traveler",top:"linen",neck:"mantle"},{name:"Artisan",top:"apron"},{name:"Steward",top:"bordered",neck:"sash"}],M1=[{name:"Sandals",part:"straps"},{name:"Buskins",part:"boots"},{name:"Low sandals",part:"low"}],mi={form:["Masculine","Feminine"],build:_1.map(n=>n.name),face:v1.map(n=>n.name),style:["Curls","Crop","Knot","Waves","Shaved","Twists"],beard:["None","Goatee","Full","Stubble"],outfit:b1.map(n=>n.name),shoes:M1.map(n=>n.name)},Sr={...Object.fromEntries(Object.keys({...mi,...Mr}).map(n=>[n,0])),build:1,skin:1};function S1(n={}){let t={...Sr};for(let[s,r]of Object.entries({...mi,...Mr}))Number.isInteger(n[s])&&r[n[s]]&&(t[s]=n[s]);let e=Object.fromEntries(Object.entries(Mr).map(([s,r])=>[s,r[t[s]]])),i={..._1[t.build]};return t.form&&(i.height*=.963,i.shoulder*=.855,i.waist*=.905,i.arm*=.872,i.hips*=1.072),{look:t,colors:e,fit:i,features:v1[t.face],clothing:b1[t.outfit],footwear:M1[t.shoes].part}}function w1(n,{pick:t,choose:e,options:i,hover:s,drag:r,zoom:o,dismiss:a}){let c=new Map,l=!1,h,u=null;function d(){s(null),u=null}n.onwheel=g=>{g.preventDefault(),d(),a();let x=g.deltaY*(g.deltaMode===1?20:g.deltaMode===2?innerHeight:1);o(Math.exp(Math.max(-250,Math.min(250,x))*.0016))},n.oncontextmenu=g=>g.preventDefault(),n.onpointerdown=g=>{d(),a(),clearTimeout(h);let{pointerId:x,clientX:p,clientY:_}=g;n.setPointerCapture(x),c.set(x,{x:p,y:_}),l=c.size>1||g.button===1,!l&&g.pointerType!=="mouse"&&(h=setTimeout(()=>{l=!0,i(t(p,_,!0),p,_)},440))};function f(){let[g,x]=c.values();return Math.hypot(g.x-x.x,g.y-x.y)}n.onpointermove=g=>{let{clientX:x,clientY:p}=g,_=c.get(g.pointerId);if(!_){g.pointerType==="mouse"&&(u={x,y:p},s(t(x,p),x,p));return}let v=x-_.x,y=p-_.y;if(!l&&Math.hypot(v,y)<(g.pointerType==="mouse"?5:9))return;l=!0,clearTimeout(h);let b=c.size===2?f():0;_.x=x,_.y=p,c.size===1?(n.style.cursor="grabbing",r(v,y)):b&&f()&&o(b/f())},n.onpointerleave=d,n.onpointercancel=n.onlostpointercapture=g=>{c.delete(g.pointerId)&&(clearTimeout(h),l=!0,n.style.cursor="")},n.onpointerup=g=>{if(clearTimeout(h),!c.delete(g.pointerId)||(n.style.cursor="",l))return;let x=g.clientX,p=g.clientY,_=t(x,p,g.pointerType!=="mouse");g.button===2?i(_,x,p):g.button===0&&e(_[0])};let m=0;return function(x){u&&x-m>.09&&(s(t(u.x,u.y),u.x,u.y),m=x)}}function T1(n,{title:t,hint:e,primary:i,actions:s,menu:r,tip:o,confirmTouch:a}){n.setAttribute("aria-label",e),n.setAttribute("aria-haspopup","true");let c=!1,l,h,u=!1,d=()=>clearTimeout(l),f=m=>{if(d(),c)return;c=!0;let g=n.getBoundingClientRect();r(s(),m.clientX||g.left+g.width/2,m.clientY||g.top+g.height/2,t)};n.onpointerdown=m=>{d(),c=!1,u=m.pointerType!=="mouse",h=m,u&&(l=setTimeout(()=>{n.isConnected&&f(m)},440))},n.onpointerup=n.onpointercancel=d,n.onpointermove=m=>{m.pointerType==="mouse"&&!m.buttons&&o(e,m.clientX,m.clientY),h&&Math.hypot(h.clientX-m.clientX,h.clientY-m.clientY)>9&&d()},n.onpointerleave=()=>{d(),o(null)},n.oncontextmenu=m=>{m.preventDefault(),f(m)},n.onclick=m=>{m.detail||(c=!1),!c&&(o(null),i&&!(a&&u)?i():f(m))}}var Wt="#24161b",Le="#582822",Te="#fff7ce",C1=n=>Fl[n]||n==="pearl"?"url(#@"+n+")":n,jt=(n,t,e=Wt,i=2.5)=>'<path d="'+n+'" fill="'+C1(t)+'" stroke="'+e+'" stroke-width="'+i+'"/>',dn=(n,t)=>jt(n,t,"none"),Tt=(n,t,e=1.7)=>jt(n,"none",t,e),wr=(n,t,e,i,s,r="none",o=2)=>'<ellipse cx="'+n+'" cy="'+t+'" rx="'+e+'" ry="'+i+'" fill="'+C1(s)+'" stroke="'+r+'" stroke-width="'+o+'"/>',ce=(n,t,e,i,s,r)=>wr(n,t,e,e,i,s,r),Ve=(n,t)=>'<g transform="'+n+'">'+t+"</g>",Ca=(n,t)=>Array.from({length:n},(e,i)=>t(i)).join(""),Ea=(n,t,e)=>Ve("translate("+n+" "+t+") scale("+e+")",dn("M0 -1 .21 -.24 .86 0 .21 .21 0 1 -.2 .21 -.86 0 -.2 -.24Z",Te));function sb(n){let t=Ca([0,2,4,6][n],i=>Ve("translate(0 "+i*-5+")",jt("M5 43V49C6 58 41 58 41 49V43Z","bronze")+Tt("M10 48v3m4-2v3m5-2v3m6-2v2","#ffcd59",2)+wr(23,43,18,6,"brass",Le,1.6)+Tt("M9 43Q17 36 36 41",Te))),e=ce(0,1,20,"bronze",Wt,2.6)+ce(-1,-1,19,"brass",Le,1.4)+ce(-1,-1,14.8,"bronze","#ffe585",1.6)+ce(-2,-2,13.6,"brass","#9a501b",1.4)+jt("M-13 2Q-10 -6 -4 -7L-5 -11Q1 -11 3 -7Q8 -6 9 0L12 -3 11 4 6 7 7 2Q3 -2 1 0L-3 5 -4 1 -9 1 -13 3Z","#ffec91","#a6561e",1.7)+ce(-7,-3,1.15,"#864318")+Tt("M-11 7Q-4 10 3 8","#b46524",1.8)+Tt("M-18 -4Q-15 -16 -5 -18",Te,2.1)+Ea(-13,-13,5);return t+Ve(n?"translate(41 37) rotate(-18) scale(.91)":"translate(32 32) rotate(-16) scale(1.31)",e)}var R1=jt("M7 36C2 23 15 20 11 11Q17 12 18 18C24 11 23 9 22 3C36 10 35 21 32 24Q40 20 40 16C48 33 39 44 26 45Q14 47 7 36Z","#e7431d")+dn("M10 34Q10 28 15 24L17 28C18 21 29 18 26 10Q35 19 27 30Q34 29 39 24Q39 42 24 44Q12 44 10 34Z","#ff9722")+dn("M16 38Q15 32 24 24Q23 30 27 32L32 29Q33 42 24 44Z","#ffdf44")+dn("M19 40 24 33 27 41 24 44Z",Te)+ce(37,9,2,"#ffb33b")+ce(7,19,1.5,"#fff387"),rb=Ve("rotate(40 32 32)",jt("M27 19 38 19 36 62 32 66 27 63Z","ash")+Tt("M30 37 30 61","#eda354",2)+Ca(4,n=>Ve("translate(0 "+4*n+")",jt("M26 40 38 37 38 41 26 44Z",n%2?"bronze":"ash",Wt,1.35)))+jt("M25 56 38 53 38 58 26 61Z","brass",Le,1.6)+jt("M20 15 44 15 40 30 36 35 27 35 23 31Z","ash")+Ve("translate(18 -9) scale(.61 .7)",R1)+jt("M20 17Q30 21 44 17L43 23Q32 26 21 23Z","bronze",Wt,2)+jt("M23 26Q31 29 41 26L40 31 24 31Z","brass",Wt,2)+Tt("M25 20 32 21M27 28 32 29",Te)),ob=Tt("M19 33C33 10 55 12 54 36",Wt,5)+Tt("M19 33C33 10 55 12 54 36","#ffdd90",2.4)+Ve("translate(26 26) rotate(37)",jt("M-15 -23 -7 -25 -6 -20 7 -20 9 -25 16 -24 15 -14 11 -11 11 11 15 14 16 24 8 24 6 20 -6 20 -7 25 -15 24 -16 14 -11 11 -11 -12 -15 -14Z","ash")+Tt("M-12 -20V-16L-9 -14 M-12 20V15L-6 10","#ffcb75",2.4)+Ca(6,n=>Ve("translate(0 "+(n*4.4-11)+")",jt("M-14 -1Q-16 -6 -8 -5L11 -2Q16 -1 13 4L-11 1Z","flax","#834621",1.3)+Tt("M-11 -3 -3 -2",Te,1.4)))+Tt("M-7 12 5 -12","#9c622e",4)+Tt("M-7 11 5 -12","#ffe4a4",2.3))+jt("M51 37H57V46C56 65 31 63 32 46L34 39 43 48 37 48Q42 59 50 49Z","iron",Wt,2.2)+Tt("M54 41Q56 56 43 57","#eefaf7",1.9)+ce(54,35,4.5,"brass",Wt,2)+ce(54,35,1.8,Wt),ab=Tt("M54 8 49 42",Wt,4)+Tt("M54 8 49 42","#ffe3a3",1.9)+jt("M5 54Q19 17 53 5L56 8Q26 24 13 60Z","brass")+Tt("M20 32Q34 14 53 7",Te,1.8)+Tt("M23 27 28 31M35 16 38 20M45 10 47 13",Le,3.4)+jt("M4 54 15 36 23 41 13 61 5 59Z","ash")+Tt("M7 50 15 54M13 39 21 44M11 44 16 47","#ffcb60",2.6)+Ve("rotate(10 49 44)",Tt("M49 29V59",Wt,5)+Tt("M49 29V59","#edbc59",2)+wr(49,44,7,11,"wine",Wt,2.5)+dn("M42 43Q43 33 49 33Q55 33 56 43Z","flax")+Tt("M43 45H55",Te,2)+ce(46,39,2,"white")),lb=jt("M30 14C26 19 16 35 5 42Q9 56 38 57L58 47C47 41 42 27 37 15Z","jade")+dn("M12 45 29 40 35 22 45 44 56 46 43 54 28 56Z","#1d515f")+Tt("M16 33 37 55M24 24 49 49M35 20 50 40M44 30 20 51M38 23 11 43M51 39 34 56","#ffdb8c",2.2)+Tt("M7 42Q30 60 57 45",Wt,7)+Tt("M7 42Q30 60 57 45","#de933e",3.6)+[[8,44],[19,51],[33,54],[47,53],[56,47]].map(([n,t])=>ce(n,t,4.8,"iron",Wt,2)+ce(n-1,t-1.5,1.6,Te)).join("")+Tt("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18",Wt,6)+Tt("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18","#ffd27a",3)+jt("M26 13 39 12 40 19 26 21Z","wine",Wt,2)+Tt("M28 15 36 14","#ff9163"),A1=Ve("rotate(36 32 32)",Tt("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25",Wt,5)+Tt("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25","#baa64d",2.9)+[[30,42,-60],[34,46,54],[36,35,18],[23,35,-42],[27,29,-4],[41,33,56],[18,30,-76],[32,23,-41],[33,19,40],[45,25,-4]].map(([n,t,e])=>Ve("translate("+n+" "+t+") rotate("+e+")",jt("M0 1Q-11 -8 0 -19Q11 -10 0 1Z","pine","#1b3527",1.9)+Tt("M-1 -5 0 -15","#c9eb8c",1.7))).join("")+[[31,6],[15,18],[44,15]].map(([n,t])=>Ve("translate("+n+" "+t+")",ce(0,0,4,"plum",Wt,1.3)+ce(-3,5,4,"plum",Wt,1.3)+ce(3,4,3,"#f7aada",Wt,1.1)+ce(-1,2,1.7,Te))).join("")+jt("M24 47 39 44 38 51 26 54Z","bronze",Le,1.9)+Tt("M26 49 35 47",Te,1.8));function Gf(n){return Tt(n,Wt,10)+Tt(n,"#b83c3e",7)+Ve("translate(-.65 -1)",Tt(n,"#ff895e",5))+'<g stroke-dasharray="1 4">'+Tt(n,"#a64031",6)+"</g>"+Ve("translate(-1 -2)",Tt(n,"#ffc787",1.6))}var cb=jt("M11 26H52Q62 45 45 56Q31 62 17 56Q3 46 11 26Z","bronze")+dn("M13 32Q21 56 44 53L40 56Q9 62 10 33Z","#873025")+Tt("M10 40Q28 47 53 40","#663224",6)+Tt("M10 40Q28 47 53 40","#ffe598",2.3)+wr(31,26,24,10,"bronze",Wt,2.5)+wr(31,24,22,8,Wt,"#ffbf6f",2)+Gf("M13 24C18 4 38 8 40 23")+Gf("M24 24C39 8 58 21 51 36Q48 41 44 37")+Gf("M8 46C-1 18 22 14 28 26");function Ql(n,t){let e=t?"bronze":n?"reef":"sea",i=t?"roast":n?"reef":"iron";return Ve("translate(32 32) rotate(-39)",jt(n?"M-8 -7 -5 -20 9 -10 18 -11 12 -4 -7 -1M-13 5 -14 14 0 9M5 9 7 17 15 8":"M-9 -6 -8 -15 6 -8M-8 6 -13 12 0 8",e,Wt,2.2)+jt("M-19 -2 -35 -11 -31 0 -35 11 -19 3Z",e,Wt,2.4)+Tt("M-31 -6 -23 0 -31 6",n?"#ffca62":"#b2dbe1",1.5)+jt(n?"M-24 -3C-8 -11 12 -23 28 -8L34 1Q22 18 0 12L-24 3Z":"M-24 -2Q9 -24 34 -1L33 2Q8 19 -24 2Z",i)+dn(n?"M-23 -2Q15 -24 32 -1Q4 -12 -23 2Z":"M-23 -1Q11 -22 33 0Q9 -7 -22 2Z",t?"#a54524":n?"#c23c30":"sea")+dn(n?"M-18 3Q13 10 30 2Q14 20 -18 3":"M-14 3Q13 6 29 3Q13 14 -14 3",t?"#ffd676":"#ffefd0")+(t?Tt("M-11 -4 -8 5M-3 -7 1 7M6 -8 10 6","#72301f",3.3)+Tt("M-9 -4 -7 2M-1 -6 2 4M8 -7 11 4","#ffe692",1.5):n?Tt("M-18 -2Q-4 -6 13 -6M-19 1Q2 -2 12 -1","#ffdf63",2.1)+Tt("M30 5q-2 10 -12 11M31 5q0 9 -6 12","#f5aa52",1.9):Tt("M-16 -2Q0 -9 14 -7","#79ecff",2.8)+Tt("M-12 0 10 -3","#fffde8",2.1)+Ca(5,s=>ce(-10+s*5,1.9,1.1,"#578189")))+jt("M13 -8Q9 0 16 8L20 7Q13 2 15 -7",t?"#ffc76d":Te,n||t?Le:"#294556",1.3)+jt("M11 1 -1 9 3 3Z",e,n||t?Le:"#284763",1.5)+ce(23,-2,5.3,t?"#ffc15a":Te,Wt,1.4)+ce(23.5,-2,3.4,"#17202c")+ce(22,-3.2,1.3,"white")+Tt("M29 2 33 1",Wt,1.6)+Tt("M-5 "+(n?"-10Q6 -15 16 -13":"-8Q5 -12 14 -9"),Te,1.6))}var hb=["M24 30C3 22 1 40 12 37","M40 31C59 23 62 41 52 37","M26 33C-3 42 14 60 19 49","M39 33C65 46 49 55 46 48","M30 33C17 55 30 62 31 53","M34 33C35 53 48 60 51 56"].map((n,t)=>Tt(n,Wt,10)+Tt(n,t<2?"#b84056":"#e16464",6.4)+Ve("translate(-.5 -1.3)",Tt(n,"#ffad81",2))).join("")+jt("M19 28C8 9 24 1 34 4Q55 10 45 29Q48 41 33 41Q17 42 19 28Z","rose")+dn("M18 25Q15 9 32 7Q19 16 22 26Z","#ffa473")+Tt("M21 16Q25 9 32 10","#ffdfb6",3)+[23,39].map(n=>ce(n,29,5.3,"brass","#662438",2)+wr(n,29,3.6,1.9,Wt)+ce(n-1,28,1,Te)).join("")+[[28,14],[33,13],[19,21],[43,19],[16,42],[12,46],[41,46],[26,50],[53,44]].map(([n,t])=>ce(n,t,1.6,"#ffc399")).join(""),ub=ce(31,34,22,"pearl",Wt,3)+Tt("M12 36Q11 21 25 16","#fff6da",2.6)+dn("M17 44Q30 58 48 42Q34 62 17 44","#ffc49b")+wr(24,25,6,5,"white")+ce(18,34,2,Te)+Ea(48,12,10)+Ea(56,22,4),fb=Ve("translate(32 32) rotate(42)",jt("M-3 36V-28L0 -38 3 -28 3 36Z","flax")+Ca(3,n=>Ve("translate(0 "+(n*17-19)+") rotate("+(n%2?-9:6)+")",jt("M-11 5 -16 0 -13 -7 -4 -9 9 -7 15 -3 13 6 6 10 -6 9Z","wine")+dn("M-14 0 -12 -6 -4 -8 9 -6 13 -2 5 2 -9 3Z","roast")+Tt("M-10 -4 -5 -5 2 -4",Te,1.8)+Tt("M-7 5 -5 8M1 4 3 8M8 2 10 5","#72232a",2.3)+ce(-9,0,2,"#ffbea1",Le,1)+ce(-3,0,1.7,"#ffc994",Le,.9)+(n<2?dn("M-6 9 -13 5 0 7 13 3 9 10Z","pine"):"")))),I1=[0,1,2,3].map(sb);function Aa(n,t=!1){let e=n==="dagger",i=n==="longSword",s=e?35:i?43:40,r=e?13:2;return Ve("rotate(43 32 32)",jt("M28 "+s+"h8v"+(58-s)+"h-8Z","ash")+Tt("M29 "+(s+5)+"l6 -2 m-6 7 6 -2 m-6 7 6 -2","#ffcd7d",1.6)+ce(32,58,4.1,"brass",Wt,2)+jt("M26 "+s+" L"+(e?23:26)+" "+(r+12)+" 32 "+r+" "+(e?41:38)+" "+(r+12)+" 38 "+s+"Z",t?"iron":"ash")+dn("M27 "+(s-1)+"L"+(e?25:27)+" "+(r+12)+" 32 "+(r+3)+" 31 "+(s-1)+"Z",t?Te:"#ffe4a5")+Tt("M34 "+(r+15)+"l1 "+(s-r-18),t?"#526880":"#71301a",1.35)+Ve("translate(32 "+s+")",jt(i?"M-16 4l2-8 14 2 14-2 2 8L0 2Z":"M-12 2v-6l12 2 12-2v6Z","bronze")+ce(0,0,3.6,i?"wine":"jade",Wt,1.5)))}var P1=ce(32,32,26,"bronze",Wt,3)+ce(32,32,21,"ash",Le,2)+Tt("M22 14v36 M32 11v42 M42 14v36",Le,1.5)+Tt("M24 15v34 M44 16v32","#f6b96b",1.3)+Ca(8,n=>Ve("rotate("+n*45+" 32 32)",ce(32,8,1.45,Te,Le,.8)))+ce(32,32,11,"bronze",Wt,2)+ce(32,32,7,"brass",Le,1.3)+Ea(29,28,3),db=jt("M32 56C22 48 4 34 5 21Q6 8 18 8Q27 8 32 17Q37 7 46 8Q60 10 59 23Q58 36 32 56Z","wine",Wt,3)+dn("M10 23Q13 10 21 13L16 17L13 26Z","#ffcd9c")+Ea(15,18,4);function E1(n){let t=n?"#f7ce8d":"#ffedc6";return jt("M32 20Q45 16 49 9C52 2 60 6 58 12Q62 17 55 19L38 26Z","flax",Wt,2.6)+Tt("M43 18L53 11",Te,2.8)+jt("M6 36Q6 21 24 16L40 15Q53 15 52 31Q50 47 36 55C24 62 5 54 6 43Z",n?"roast":"wine",Wt,3)+jt("M6 36C5 23 20 14 34 14C46 12 54 17 51 29Q46 45 33 50C19 54 7 48 6 36Z",t,Le,1.8)+jt("M12 34Q12 24 28 20Q46 15 46 25Q44 37 33 43C23 48 11 43 12 34Z",n?"roast":"wine",Le,1.6)+(n?Tt("M18 31L23 40M24 25L31 38M32 22L38 33","#68261b",3.5)+Tt("M15 46Q23 50 30 47",Te,1.7):Tt("M12 34Q17 30 23 34Q32 40 45 26M22 34L26 27","#ffb697",2.1)+Tt("M16 34Q16 40 25 41","#ff897a",1.9)+Tt("M21 22Q27 18 36 17",Te,2.5))+Tt("M17 51L18 53M23 53L24 55",Le,1.4)}var pb={dagger:Aa("dagger"),shortSword:Aa("shortSword"),longSword:Aa("longSword"),shield:P1,pork:E1(!1),chop:E1(!0),tusk:jt("M13 6L34 13Q32 44 56 49Q36 61 19 43Q6 31 13 6Z","flax",Wt,3)+dn("M16 16Q13 39 38 48Q22 38 23 18Z",Te)+dn("M12 11L33 17L31 24L11 18Z","#c08c50")+Tt("M12 18L31 24M12 13L32 19",Le,1.5)+jt("M12 8Q13 3 25 7Q37 11 34 15Q32 18 21 14Q11 11 12 8Z","#dda663",Wt,2.4)+Ve("rotate(18 23 11)",wr(23,10.7,5,1.45,Le))+Tt("M26 28Q28 45 46 49","#b58053",1.45),coin:I1[2],torch:rb,line:ob,rod:ab,net:lb,bait:cb,thyme:A1,fish:Ql(!1,!1),mullet:Ql(!0,!1),octopus:hb,pearl:ub,grilled:Ql(!1,!0),roast:Ql(!0,!0)+Ve("translate(25 30) scale(.51)",A1),skewer:fb},L1=Object.fromEntries(Object.entries(Fl).map(([n,t])=>[n,'<linearGradient id="@'+n+'" x1=".18" y1="0" x2=".61" y2="1">'+t.map((e,i)=>'<stop offset="'+[0,.31,.72,1][i]+'" stop-color="'+e+'"/>').join("")+"</linearGradient>"]));L1.pearl='<radialGradient id="@pearl" cx=".38" cy=".29" r=".74"><stop stop-color="#fffef3"/><stop offset=".29" stop-color="#ffe5db"/><stop offset=".57" stop-color="#f7a3a2"/><stop offset=".82" stop-color="#a05680"/><stop offset="1" stop-color="#e0a4d8"/></radialGradient>';var mb=Tt("M19 24V13Q19 5 32 5T45 13V24",Wt,10)+Tt("M19 24V13Q19 5 32 5T45 13V24","#ce7e3f",5)+Tt("M22 8Q27 4 39 7",Te,2)+jt("M7 23Q13 12 51 17L58 48 52 56 12 58 5 52Z","ash",Wt,3)+jt("M11 25H51L50 53Q36 58 13 54Z","bronze",Le,2)+Tt("M16 41V51L44 50","#f9ae5a",2)+jt("M6 18Q25 11 55 17L52 35Q30 46 7 34Z","bronze",Wt,3)+Tt("M11 20Q25 16 49 19","#ffe299",2.4)+jt("M26 15H37L36 47 31 52 26 47Z","ash",Le,2)+jt("M21 29H41V42H21Z","brass",Wt,2.6)+Tt("M27 35H35",Le,4)+ce(13,29,2.2,Te)+ce(46,29,2.2,Te),gb=jt("M14 8 23 4Q33 16 41 4L51 9 57 24 48 32 50 53 32 60 13 53 16 32 6 23Z","bronze",Wt,3)+jt("M18 6Q32 20 46 6L44 18 32 26 20 18Z",Wt,Le,2)+jt("M14 8 21 5Q21 14 32 20Q44 13 43 5L51 9Q48 18 56 25L48 34 32 31 15 34 7 25Q16 20 14 8Z","brass")+dn("M32 21 30 29 10 29 15 33 32 30 47 34 53 28 34 29Z","#924423")+Tt("M12 25 18 19 25 23M37 22 45 19 48 22",Te,2.7)+Tt("M16 37 32 42 48 37M16 45 32 50 48 45",Le,5)+Tt("M16 36 32 41 48 36M16 44 32 49 48 44M16 52 32 57 48 52","#ffcf72",2.8),xb=jt("M12 9Q19 5 33 9L30 32Q35 37 50 40Q61 44 56 54L48 58 7 56 6 44 12 32Z","ash",Wt,3)+jt("M7 46Q31 51 57 47L56 54 48 58 7 56Z","bronze")+Tt("M12 16 32 16M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48",Le,7)+Tt("M12 15 32 15M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48","#eca052",4)+ce(21,36,4,"brass",Le,1.8)+Tt("M9 50Q31 55 54 51","#ffda89",2),yb=jt("M13 6H53Q60 7 59 20H9Q5 8 13 6Z","ash",Wt,3)+jt("M12 6H53Q44 7 49 33T40 57H11Q20 54 15 29T12 6Z","flax",Wt,3)+jt("M6 44H37Q35 53 42 57H10Q3 57 6 44Z","bronze",Wt,2.6)+Tt("M21 16H40M22 23H41M23 30H33","#9b4d2b",3)+jt("M40 40 35 61 45 57 53 61 52 42Z","wine")+ce(46,41,11,"wine",Wt,2.3)+ce(46,41,7,"#98282b","#ff9b46",2.4)+Ea(46,41,5),_b=jt("M5 13 23 5 40 12 57 6 59 51 42 59 24 52 6 59Z","flax",Wt,3)+dn("M7 37 16 27 27 29 39 37 48 31 57 17 58 50 42 58 23 50 7 57Z","jade")+Tt("M23 7 24 52M40 13 42 57","#66492d",2.6)+Tt("M8 35 16 26 27 29 38 36 48 30","#fff9ce",2.2)+Tt("M14 21 22 24 33 18 46 33","#833d27",2.5)+Tt("M39 28 53 42M39 42 53 28","#8a2422",7)+Tt("M39 27 53 41M39 41 53 27","#f56037",3),vb=["wine","jade","brass"].map((n,t)=>Ve("translate("+(6+t*18)+" 0)",jt("M0 54V"+(33-t*13)+"h14V54Z",n,Wt,2.8)+Tt("M3 50V"+(36-t*13)+"h8",Te,1.9))).join("")+jt("M4 53H60L56 59H6Z","bronze",Wt,2),bb=ce(32,32,27,"brass",Wt,3)+ce(32,32,22,"jade",Le,2.5)+Tt("M23 24C23 11 42 11 42 23C42 31 31 30 31 37",Wt,10)+Tt("M23 23C23 10 42 10 42 22C42 30 31 29 31 36",Te,6)+ce(31,46,4.6,Te,Wt,1.9),Mb=Ve("translate(-1 9) scale(1 .83)",Ql(!1,!1))+Tt("M6 50Q11 45 18 50T30 50T42 50T55 50",Wt,7)+Tt("M6 49Q11 44 18 49T30 49T42 49T55 49","#70ded7",4),Sb=Ve("translate(5 1) scale(1.12 1.11)",R1)+Tt("M10 46 54 56M54 46 10 56",Wt,10)+Tt("M10 46 54 56M54 46 10 56","#c17939",5)+ce(10,55,4,"brass",Le,1.6)+ce(54,55,4,"brass",Le,1.6),wb={...pb,Attack:Aa("shortSword",!0),Strength:jt("M6 34L14 23L24 28L28 36Q35 26 46 33L41 21L31 21L30 11L43 6L51 10L59 39Q52 56 29 56L9 48Z","bronze",Wt,3)+Tt("M27 36Q30 46 43 40M42 21L49 18M34 11L37 16",Le,2)+dn("M29 37Q39 29 44 36L37 35Z",Te),Defense:P1,Vitality:db,combat:Ve("translate(64 0) scale(-1 1)",Aa("shortSword",!0))+Aa("longSword",!0),hunt:jt("M5 33L13 32L22 22L18 11L32 17L42 15L55 23L59 39L43 48L19 46L7 41Z","ash",Wt,3)+jt("M4 32L16 30L18 41L6 43Z","rose")+ce(24,28,3,Te,Wt,1.6)+jt("M20 40L14 36L13 28Q8 42 20 46Z","flax",Wt,1.6)+Tt("M35 20L46 27M39 18L50 25",Le,2),bag:mb,gear:gb,sandals:xb,journalOpen:yb,places:_b,skills:vb,info:bb,Fishing:Mb,Cooking:Sb},Tb=0;function D0(n,t){let e=n==="coin"&&t!=null?I1[y0(t)]:wb[n];if(typeof e!="string")throw Error("Missing icon "+n);let i=new Set(Array.from(e.matchAll(/#@(\w+)/g),r=>r[1]));return('<svg aria-hidden="true" viewBox="0 0 64 64"><defs>'+Array.from(i,r=>L1[r]).join("")+'</defs><g stroke="none" stroke-linecap="round" stroke-linejoin="round">'+e+"</g></svg>").replaceAll("@","obol"+ ++Tb+"-")}var si=n=>document.getElementById(n);function je(n,t,e,i){let s=document.createElement(t);return s.className=e,i&&(s.textContent=i),n.append(s),s}function k0(n,t,e,i=""){let s=je(n,"button",i,t);return s.onclick=e,s}function Ri(n,t,e){let i=je(n,"span","mini");i.innerHTML=D0(t,e)}function D1({fight:n,account:t,world:e,player:i,travel:s,choose:r,say:o,away:a,clear:c,journal:l,menu:h,tip:u}){let d=t.life,f=si("ledger"),m=si("pages"),g=si("exchange"),x=si("stock"),p=si("receipt"),_=y1(d),v=null,y=null,b=null,M=Array.from(si("tabs").children),T={info:si("help"),journalOpen:si("journal"),gear:si("equipment")},A=window.matchMedia("(max-width: 720px), (max-height: 500px)"),w=[];for(let tt of d.ground){let et=e.nav.nearest(tt.point)??[0,.29];tt.point=w.some(({point:[Lt,kt]})=>Math.hypot(Lt-et[0],kt-et[1])<.14)?Gl(e.nav,et,w):et,w.push(tt)}e.sites.sync(d);function S(){return y?(c(),g.hidden=!0,y=null,v==="bag"&&mt(),u(null),!0):!1}function C(tt){c(),A.matches&&tt!=="bag"&&S(),v=tt,b=null,f.hidden=!v,f.dataset.tab=tt||"";for(let et of M)et.setAttribute("aria-expanded",et.id===v);for(let[et,Lt]of Object.entries(T))Lt.hidden=et!==v;m.hidden=!!T[v],f.scrollTop=0,mt()}function R(){return v?b!==null?(b=null,mt(),!0):(C(null),!0):!1}for(let tt of M)tt.innerHTML=D0(tt.id),tt.title=tt.getAttribute("aria-label"),tt.setAttribute("aria-controls","ledger"),tt.onclick=()=>C(v===tt.id?null:tt.id);function U(tt){y=tt,C("bag"),g.hidden=!1,p.textContent="",x.scrollTop=0,pt()}si("putAway").onclick=S;function N(tt){if(tt.type==="eat"&&!n.canEat){o("Finish chewing first.");return}let et=_r(d,tt);if(tt.type==="eat"&&!et.error&&n.eat(),!et.error){let kt=_.invalid();kt&&(B(),o(kt)),t.save(),e.sites.sync(d)}let Lt=!!tt.shop;return et.error&&Lt?p.textContent=et.error:(p.textContent="",(et.error||et.text)&&o(et.error||et.text,null,Lt?"Trade":"Game")),re(),et}function B(){return _.job?(_.cancel(),v==="skills"&&mt(),!0):!1}function k(tt,et,Lt=!1){let{error:kt}=_.start({spot:tt,dish:et,once:Lt},s.snapshot.at/Bs);if(kt){et?p.textContent=kt:o(kt);return}S(),v==="skills"&&mt()}function Q({id:tt,verb:et}){et==="fish"&&k(tt),et==="trade"&&U(tt),et==="cook"&&U("hearth"),et==="pickup"&&N({type:"pickup",index:e.targets.get(tt).index})}function O(tt){if(tt.error)o(tt.error);else{t.save();let et=tt.caught||tt.cooked,Lt=tt.quantity??1,kt=Be[et],P=kt.name.toLowerCase(),E=tt.caught?"catch":"cook",q=st=>{let gt=/^[aeiou]/.test(P)?"an":"a",lt=st===1?gt+" "+P:st+" "+(kt.plural||P+"s");return"You "+E+" "+lt+"."};o(q(Lt),null,"Game",{key:et,quantity:Lt,summary:q}),tt.pearl&&o("You find a rose pearl."),tt.up&&o(tt.skill+" is now level "+tt.level+"."),tt.reason&&o(tt.reason)}mt()}function rt(tt){for(let et of _.advance(s.snapshot.at/Bs))O(et);e.sites.update(tt,d,i(),_.job,_.progress(s.view.at/Bs))}function K(tt,et){if(a()){o("Return to the dock first.");return}r({id:tt,verb:et}),A.matches&&C(null)}function ct(tt,et,Lt,kt,P,E=!1){T1(tt,{title:et,hint:Lt,actions:kt,primary:P,confirmTouch:E,menu:h,tip:u})}function ut(tt,et){A.matches&&C(null),o(tt,et)}function Pt(tt){let et=Be[tt];return{label:"Examine",run:()=>{let Lt=et.about+(et.food?" Heals "+et.food+". +25% Fishing XP for "+et.food+" catches.":"");y?p.textContent=Lt:ut(Lt,et.name)}}}function Y(tt){return Object.entries(rn).filter(([,et])=>!tt||et.gear.includes(tt)).map(([et,Lt])=>({label:"Fish",name:Lt.name,run:()=>K(et,"fish")}))}function J(){let tt=je(m,"div","pack");function et(Lt,kt){b=null,N({type:"move",index:Lt,to:kt})}d.bag.forEach((Lt,kt)=>{let P=je(tt,"button","slot");if(P.setAttribute("aria-pressed",b===kt),P.ondragover=Mt=>Mt.preventDefault(),P.ondrop=Mt=>{Mt.preventDefault();let Kt=Mt.dataTransfer.getData("application/x-obol");Kt!==""&&d.bag[+Kt]&&et(+Kt,kt)},Lt&&(Ri(P,Lt.id,Lt.qty),Lt.qty>1&&je(P,"b","",Lt.qty)),b!==null){P.onclick=()=>et(b,kt),P.setAttribute("aria-label","Move to slot "+(kt+1));return}if(!Lt){P.setAttribute("aria-label","Empty slot "+(kt+1));return}let{id:E,qty:q}=Lt,st=Be[E];P.draggable=!0,P.ondragstart=Mt=>{u(null),Mt.dataTransfer.setData("application/x-obol",String(kt))};let gt=Mt=>()=>{d.bag[kt]?.id===E&&N({type:Mt,index:kt,point:Mt==="drop"?Gl(e.nav,s.view.point,d.ground):void 0})},lt=xa[y],Ht=lt?.buys[E]!=null,Rt=!a()&&st.food,Xt=!a()&&Object.values(xr).some(Mt=>Object.hasOwn(Mt.cost,E))&&E!=="thyme",qt=()=>{let Mt=[];return lt?[...Ht?it(E,!0):[],Pt(E)]:(st.slot&&Mt.push({label:"Equip",run:gt("equip")}),a()||(Rt&&Mt.push({label:"Eat",run:gt("eat")}),Mt.push(...Y(E)),Xt&&Mt.push({label:"Go to grill",run:()=>K("hearth","cook")})),Mt.push({label:"Move",run:()=>{b=kt,mt()}}),a()||Mt.push({label:"Drop",run:gt("drop")}),Mt.push(Pt(E)),Mt)},wt=st.name+(q>1?" \xD7 "+q:"");if(lt){let Mt=wt+" \xB7 "+(Ht?it(E,!0)[0].name:"Not traded here");ct(P,wt,Mt,qt,()=>{let Kt=P.getBoundingClientRect();u(Mt,Kt.left,Kt.top)})}else{let Mt=st.slot||Rt||Xt?qt()[0]:null;ct(P,wt,Mt?Mt.label+" \xB7 "+wt:wt,qt,Mt?.run)}})}function F(){let tt=si("worn");tt.replaceChildren();let et=t.look||Sr;for(let[kt,P]of[["outfit","gear"],["shoes","sandals"]]){let E=je(tt,"div","trip");Ri(E,P),je(E,"span","label",mi[kt][et[kt]??Sr[kt]])}let Lt=je(tt,"div","tools");for(let kt of Object.values(d.equipment)){if(!kt)continue;let{id:P}=kt,E=Be[P].name,q=je(Lt,"button","slot");Ri(q,P);let st=()=>N({type:"unequip",id:P});ct(q,E,"Remove \xB7 "+E,()=>[{label:"Remove",run:st},Pt(P)],st)}for(let kt of["line","rod","net"]){if(!fi(d,kt))continue;let P=je(Lt,"button","slot");Ri(P,kt);let E=Be[kt].name;ct(P,E,E,()=>[...a()?[]:Y(kt),Pt(kt)])}}function G(){a()||(r({verb:"walk",point:Tm}),A.matches&&C(null))}function dt(){let tt=k0(m,"",G,"trip trail");tt.disabled=a(),Ri(tt,"hunt"),je(tt,"span","label","Boar pasture")}function vt(){let tt=ni(d),et=m0(d),Lt=je(m,"div","armName");Ri(Lt,d.equipment.weapon?.id??"Strength"),je(Lt,"h2","",tt.name);let kt=(et.ticks*.6).toFixed(1)+"s \xB7 Max hit "+et.max+" \xB7 Guard "+et.guard;ct(Lt,tt.name,kt,()=>[{label:"Check stats",run:()=>ut(kt,tt.name)}]);let P=je(m,"div","pulse");Ri(P,"Vitality"),je(P,"span","",d.hp+" / "+Xn(d)).style.setProperty("--health",d.hp*100/Xn(d)+"%");let q=je(m,"div","stances");for(let[st,gt]of Object.entries(gr)){let lt=st===d.style,Ht=k0(q,"",()=>N({type:"stance",id:st}),"stance");Ht.setAttribute("aria-pressed",lt),Ri(Ht,st),je(Ht,"span","",gt.name);let Rt="Trains "+st+" and Vitality \xB7 +"+gt.bonus+" "+st;ct(Ht,gt.name,gt.name+" \xB7 "+Rt,()=>[{label:"Select",name:gt.name,run:()=>N({type:"stance",id:st})},{label:"Check style",run:()=>ut(Rt,gt.name)}],()=>N({type:"stance",id:st}))}d.issued?dt():k0(m,"Claim practice set",()=>N({type:"kit"}),"goldButton")}function ht(){let tt=je(m,"div","levels");for(let et of p0){let Lt=d.xp[et],kt=yr(Lt),P=je(tt,"button","level");Ri(P,et),je(P,"span","",String(kt));let E=et+" \xB7 "+kt,q=E+" \xB7 "+Lt+" / "+_m(kt+1)+" XP";ct(P,E,q,()=>{let st=[];return a()||(_.job&&(_.job.spot?"Fishing":"Cooking")===et&&st.push({label:Et(),run:B}),et==="Fishing"&&st.push(...Y()),et==="Cooking"&&st.push({label:"Go to grill",run:()=>K("hearth","cook")})),st.push({label:"Check XP",run:()=>ut(q+(et==="Fishing"&&d.fed?" \xB7 +25% for "+d.fed+" catches":""))}),st})}}function bt(){function tt(et,Lt,kt,P){let E=k0(m,"",()=>K(et,Lt),"trip");E.disabled=a(),E.dataset.place=et,Ri(E,P),je(E,"span","label",kt)}dt(),d.shrine&&tt("arch","inspect","Bell arch","places"),tt("hearth","cook","Quayside grill","grilled");for(let[et,Lt]of Object.entries(rn))tt(et,"fish",Lt.name,Lt.catch);for(let[et,Lt]of Object.entries(xa))tt(et,"trade",Lt.name,{fish:"rod",fruit:"thyme",counter:"skewer"}[et]);d.ground.forEach((et,Lt)=>tt("drop"+Lt,"pickup",Be[et.id].name+" \xD7 "+et.qty,et.id))}function it(tt,et){let Lt=y,kt=Mf(d,Lt,tt,et),P=et?fi(d,tt):Be[tt].stack?5:1;return(P>1?[1,P]:[1]).map(E=>{let q=E*kt;return{label:(et?"Sell ":"Buy ")+(et&&E>1?"all":E),name:q?q+" obol"+(q===1?"":"s"):"Free",run:()=>{Lt===y&&N({type:et?"sell":"buy",shop:Lt,id:tt,qty:E})}}})}function L(){let tt=xa[y],et=je(x,"div","wares");for(let Lt of Object.keys(tt.stock)){let kt=je(et,"button","slot");Ri(kt,Lt);let P=Be[Lt].name,E=it(Lt,!1)[0],q="Buy "+P+" \xB7 "+E.name;ct(kt,P,q,()=>[...it(Lt,!1),Pt(Lt)],E.run,!0)}}function _t(){let tt=je(x,"div","wares");for(let[et,Lt]of Object.entries(xr)){let kt=Be[et].name,P=ao(d,null,et),E=je(tt,"button","slot");P&&E.classList.add("unavailable"),Ri(E,et);let q=()=>k(null,et,!0),st="Cook "+kt+(P?" \xB7 "+P:"");ct(E,kt,st,()=>[{label:"Cook one",run:q},{label:"Cook all",run:()=>k(null,et)},{label:"Recipe",run:()=>{p.textContent="Level "+Lt.level+" \xB7 "+Object.keys(Lt.cost).map(gt=>Be[gt].name).join(" + ")}},Pt(et)],q,!0)}}function pt(){if(!y)return;let tt=x.scrollTop;x.replaceChildren(),si("ledgerTitle").textContent=y==="hearth"?"Quayside grill":xa[y].name,si("pocket").hidden=y==="hearth",si("pocket").innerHTML=D0("coin",fi(d,"coin"))+fi(d,"coin"),y==="hearth"?_t():L(),x.scrollTop=tt}function mt(){if(!v)return;u(null);let tt=f.scrollTop;b!==null&&!d.bag[b]&&(b=null),m.replaceChildren(),v==="bag"&&J(),v==="gear"&&F(),v==="combat"&&vt(),v==="skills"&&ht(),v==="places"&&bt(),v==="journalOpen"&&l(a()),f.scrollTop=tt}function Et(){return _.job?_.job.spot?"Stop fishing":"Stop cooking":null}function re(){mt(),pt()}return C(A.matches?null:"bag"),{update:rt,stop:B,arrive:Q,close:S,collapse:R,refresh:re,combatRefresh(tt){if((v==="skills"||tt&&v==="places")&&mt(),v==="combat"){let et=m.querySelector(".pulse>span:last-child");et.textContent=d.hp+" / "+Xn(d),et.style.setProperty("--health",d.hp*100/Xn(d)+"%")}},get fishing(){return!!_.job?.spot},get working(){return Et()}}}var Bn="#68412b",Hs="#e4ac51",Tr="#ffe3b7",U0="#275f62",Ab="#ad4932";var on=ke(422),gi=n=>n[Math.floor(on()*n.length)];function F0(n){let t=new Map;return{leaf(e,i,s,r,o,a,c,l){t.has(l)||t.set(l,[]);let h=[e,i,s],u=[e+o*X(r),i+c,s+o*D(r)],d=[e+.45*o*X(r),i+c*.48+a*.48,s+.45*o*D(r)];for(let f of[-1,1]){let m=[d[0]-f*a*D(r),d[1]-a*.65,d[2]+f*a*X(r)];t.get(l).push(h,d,m,d,u,m)}},finish(){for(let[e,i]of t)Jt(n,e,i)}}}function N0(n,t,e,i,s=1){let r=F0(n);for(let o=0;o<15;o++){let a=o*2.4,c=(.16+on()*.46)*s,l=(.17+on()*.44)*s,h=t+l*D(a),u=i+l*X(a);ft(n,"#585c20",[t,e-.1*s,i],[h,e+c,u],s*.021,s*.009,4);for(let d=0;d<9;d++){let f=.32+on()*.7;r.leaf(t+f*(h-t),e+f*c,i+f*(u-i),a+d*2.4,.24*s,.072*s,s*(on()-.34)*.29,gi(["#788035","#99a349","#405a29"]))}for(let d=0;d<4;d++){let f=d*1.57+a,m=gi(["#b62c54","#e34667","#ef6984","#c93979"]);for(let g=0;g<3;g++)r.leaf(h+D(f)*s*.1,e+c,u+X(f)*s*.1,g*2.094+f,.117*s,.062*s,.1*s,m)}}r.finish()}function B0(n,t,e,i,s=.65){let r=z(n,t,0,e);r.scale.setScalar(i);let o=F0(r),a="#715038";tn(r,a,[[0,.36,.31],[.3,.22,.21,.055],[1.07,.168,.19,.24,.09],[1.7,.19,.15,-.03,.04],[2.48,.1,.09,.12,.1]],8);for(let c=0;c<7;c++){let l=c*2.4,h=D(l),u=X(l),d=1+on()*.49;Ee(r,c%2?a:"#886043",[[s*h,.01,s*u],[.19*h,.24,.18*u],[.24+.129*h,1.1,.075+.14*u],[.11*h,1.57,.09*u]],.09,.046,5);let f=[d*h,2.3+on()*.71,d*u];Ee(r,a,[[0,1.58,.04],[h*.52,1.87,u*.54],[h*1.03,2.02+on()*.14,u*.96],f],.145,.055,6);for(let m=0;m<4;m++){let g=l+1.75*m,x=m?.48:0,p=f[0]+x*D(g),_=f[2]+x*X(g),v=f[1]+on()*.45;$(r,gi(["#576636","#66743b","#788443"]),p,v,_,.64,.43,.58).rotation.set(g,.4*m,l*.17),$(r,gi(["#8b984d","#98a454","#b0af65"]),p-.1,v+.275,_,.59,.347,.56).rotation.y=g;for(let b=0;b<35;b++){let M=b*2.4+g,T=on()*1.9-1,A=Math.sqrt(1-T*T),w=p+.42*A*X(M),S=v+.11+T*.4,C=_+.42*A*D(M);o.leaf(w,S,C,M,.21+on()*.22,.076,(T-.16)*.32,T>0?gi(["#a2ad64","#b7bb71","#859452"]):gi(["#68773c","#819047","#485d37"]))}}}for(let c=0;c<4;c++){let l=.61*X(c*1.57),h=3.22+on()*.33,u=.61*D(c*1.57);$(r,"#91a053",l,h,u,.8,.56,.71);for(let d=0;d<62;d++){let f=d*2.4,m=Math.sqrt(on());o.leaf(l+.63*m*X(f),h+.44*Math.sqrt(1-m*m),u+.55*m*D(f),f,.27,.091,.18-.21*m,gi(["#869447","#aec16b","#abb763"]))}}o.finish()}function O0(n,t){tn(n,"#5a3928",[[-.18,.17],[.04,.15],[.32,.106],[1.33,.068]],9);let e=F0(n);for(let r=0;r<6;r++){let o=r*Dt/6;ft(n,r%2?"#644129":Bn,[.21*X(o),.01,.21*D(o)],[.064*X(o),.47,.064*D(o)],.048,.027)}let i=r=>.48*Math.sqrt(Math.min(1,r*6+.04))*(1-.971*r*r),s=r=>.52+(t-.52)*r;tn(n,"#324d32",Array.from({length:13},(r,o)=>[s(o/12),.85*i(o/12)]),9);for(let r=0;r<23;r++){let o=r*2.4,a=.48+.083*X(5*o),c=X(o),l=D(o),h=["#4e6635","#566e38","#395632"][r%3],u=z(n,0,a,0,xt/2-o);tn(u,h,[[0,.036,.046,0,.078],[.205,.093,.106,0,.229],[.432,.105,.1,0,.342],[.66+.09*c,.009,.012,0,.47]],5),e.leaf(.19*c,a+.142,.19*l,o,.32,.116,.51+.08*l,h)}for(let r=0;r<10;r++)for(let o=0;o<18;o++){let a=o*2.4+r,c=(r+.38+.32*X(a*4))/10,l=i(c),h=X(a),u=D(a),d=s(c),f=gi(r<3?["#425d32","#4d683a","#354e31"]:["#698348","#536e3a","#405b32"]),m=(t-.52)*Math.min(.154+.03*D(a*3),(1-c)*(.64+.23*D(a*5)));if(o%3===0){let g=l*.78,x=.39*l,p=z(n,g*h,d,g*u,xt/2-a);tn(p,f,[[0,.042],[m*.38,x,x,0,0,l*.11],[m,.02,.025,0,0,l*.11]],5)}e.leaf(l*.78*h,d,l*.78*u,a,l*(.32+.16*D(a*8)),.29*l,m*.79,f)}e.finish()}function k1(n,t,e,i,s,r){let o=gi([U0,"#406866","#82412c","#4b6c75"]);for(let c=0;c<4;c++){let l=c%2?i:t,h=z(n,0,0,0,c*xt/2),u=z(h,0,0,(c%2?t:i)/2),d=Math.max(1,Math.floor(l/2.8));for(let f=0;f<d;f++){let m=c?(f+.5)*l/d-l/2:t*.225;if(!c&&(f||s%4===0||t<4.7))continue;let g=z(u,m,e>4.8?3.55:2.32,.015);(s+f*2+c)%3!==1&&r.windowAt(g),V(g,"#392923",0,0,0,1.03,1.22,.07);for(let x of[-1,1]){V(g,Tr,x*.555,0,.024,.098,1.3,.159),V(g,Bn,x*.22,0,.049,.051,1.21,.05);let p=z(g,x*.59,0,.123,x*(-.19-on()*.49));for(let _=0;_<4;_++)V(p,o,x*(.063+_*.115),0,0,.108,1.15,.07);for(let _ of[-1,1])V(p,Bn,x*.244,.388*_,.04,.475,.065,.056)}V(g,"#c9a57c",0,.635,.08,1.32,.11,.27),V(g,Tr,0,-.63,.091,1.36,.131,.36),(s+f+c)%3===0&&(V(g,Ab,0,-.444,.195,.93,.278,.25),N0(g,0,-.315,.202,.52))}if(c%2===0){for(let f=-t/2+.2;f<t/2;f+=.58)V(u,Bn,f,e-.195,.145,.128,.175,.41);V(u,Bn,0,e-.088,.095,t+.23,.113,.258)}for(let f=0;f<l*1.9;f++){let m=(on()-.5)*(l-.5),g=.38+on()*.53;V(u,gi(["#a75037","#bb6744","#be7551"]),m,g,.025,.09+on()*.27,.043+on()*.117,.005+f*42e-5)}}let a=z(n,-Math.min(.195*t,t/2-1.36),0,i/2);for(let c of[-1,1]){for(let l of[.83,2.46]){V(a,"#493932",.602*c,l,.171,.544,.069,.03);for(let h of[.43,.79])$(a,Hs,h*c,l,.193,.034)}nt(a,"#4e3120",c*.196,1.552,.162,.128,.028,.128,12).rotation.x=xt/2;for(let l=0;l<9;l++){let h=u=>[c*.196+.082*D(u*Dt/9),1.47+.101*X(u*Dt/9),.241];ft(a,Hs,h(l),h(l+1),.016,.016,4)}}if(V(a,o,0,3.08,.36,2.12,.113,.042),V(a,Hs,0,3.08,.397,.173,.173,.04).rotation.z=xt/4,s%3===1){let c=z(n,t*.41,0,i*.5+.27);Ee(c,Bn,[[0,0,0],[-.17,1.6,0],[0,2.8,0],[-.48,e-.36,0],[-2.35,e-.42,0]],.056,.018,5);for(let l=0;l<7;l++)N0(c,-.41*l,e-.75-.42*D(l*.8),0,.61)}}function U1(n,t){let e=z(n);for(let i=-5;i<=5;i++){let s=i*.311,r=i%2?t:"#ffe3b8",o=[],a=(l,h)=>[s+l*.1555,2.74-Math.abs(h)*.082-.084*D(Math.abs(h)*xt/5),h*.2],c=(l,h,u,d)=>o.push(l,h,u,l,u,d);for(let l=-5;l<5;l++)c(a(-1,l),a(1,l),a(1,l+1),a(-1,l+1));for(let l=0;l<6;l++){let h=d=>[s+.1555*(d/3-1),2.123-.109*D(d*xt/6),1.016],u=d=>[s+.1555*(d/3-1),2.33,1];c(u(l),u(l+1),h(l+1),h(l)),ft(e,"#efb767",h(l),h(l+1),.009,.009,4)}Jt(e,r,o)}os(e,2.33,1.25),ft(n,Bn,[-1.68,2.672,0],[1.68,2.672,0],.046);for(let i of[-1,1]){let s=i*1.43;V(n,Bn,s,2.218,0,.089,.088,1.92),nt(n,Bn,s,2.45,0,.044,.444),V(n,Bn,0,2.216,.658*i,3.14,.094,.09),ft(n,Bn,[-1.688,2.279,i*.94],[1.688,2.279,i*.94],.04);for(let r of[-1,1]){let o=r*.658;nt(n,Bn,s,1.1,o,.053,2.2),ft(n,Bn,[s,1.845,o],[i*1.058,2.198,o],.038),Ee(n,Bn,[[s,2.652,0],[s,2.356,r*.6],[s,2.278,r*.936]],.035);for(let a=0;a<3;a++)nt(n,"#d6a367",s,2.085+a*.032,o,.062,.028,.062,9);$(n,Hs,s,2.218,o+r*.046,.027)}}}function Ar(n,t,e,i=1){let s=z(n,t,0,e);s.scale.setScalar(i);let r=(a,c,l)=>[c*D(a),l,c*X(a)];for(let a=0;a<14;a++){let c=a*Dt/14,l=c+.438,h=(u,d,f,m)=>[r(c,u,d),r(l,u,d),r(l,f,m),r(l,f,m),r(c,f,m),r(c,u,d)];Jt(s,gi(["#97572c","#b37239","#c8884e"]),[...h(.365,0,.43,.52),...h(.43,.52,.365,1.04)])}nt(s,Bn,0,.52,0,.354,1.024,.354,14),nt(s,"#562f1e",0,1.026,0,.348,.02,.348,14);let o=a=>Math.sqrt(Math.max(0,.335**2-a*a));for(let a=-3;a<=3;a++){let c=[];for(let l=0;l<5;l++){let h=a*.095-.045+l*.018,u=h+.018,d=[-o(h),1.043,h],f=[o(h),1.043,h],m=[-o(u),1.043,u],g=[o(u),1.043,u];c.push(d,m,f,m,g,f)}Jt(s,["#be8046","#b57b44","#ac6b37"][(a+3)%3],c)}nt(s,"#764329",.06,1.05,0,.046,.018,.044,10),nt(s,"#c28b51",.06,1.061,0,.034,.008,.034,9);for(let a=0;a<7;a++){let c=z(s,0,0,0,(a+.25)*Dt/7);for(let l of[.31,.77])V(c,"#a07c55",0,l,.414,.037,.034,.018)}for(let a of[.093,.31,.77,.967])nt(s,"#484345",0,a,0,.384+.124*Math.min(a,1.04-a),.065,void 0,14);for(let a=0;a<14;a++){let c=a*Dt/14,l=c+.438,h=r(c,.365,1.04),u=r(l,.365,1.04),d=r(c,.337,1.047),f=r(l,.337,1.047);Jt(s,"#d89855",[h,u,d,d,u,f])}}function Gs(n,t,e,i,s){let r=z(n,t,e,i,(t+e+i)*3.7);F1(r,c=>{let l=c*Dt,h=s*(.458+.206*c+.038*D(2*l)+.026*X(3*l)+2.43*Math.max(0,c-2.88)**2);return[D(l)*h*1.036,.002*D(l*3),X(l)*h*.94]},3.19,148,.092*s)}function N1(n){F1(n,e=>[D(e*Dt)*.17,.043*e,X(e*Dt)*.17],3.68,111,.021),Ee(n,"#b8834b",[[0,0,.17],[.039,.02,.185],[.083,.13,.16],[.089,.17,.135]],.018)}function F1(n,t,e,i,s){let r=[[],[],[]],o;for(let a=0;a<=i;a++){let c=e*a/i,[l,h,u]=t(c),d=t(c-.001),f=t(c+.001),m=Math.atan2(d[2]-f[2],f[0]-d[0]),g=Array.from({length:9},(x,p)=>{let _=p*Dt/9+a*.34,v=s*(p%3===0?.78:1.05);return[l+v*X(_)*D(m),h+v*D(_),u+v*X(_)*X(m)]});for(let x=0;x<9;x++){let p=(x+1)%9;o&&r[x%3].push(o[x],g[x],g[p],o[x],g[p],o[p]),(a===0||a===i)&&r[0].push([l,h,u],g[x],g[p])}o=g}r.forEach((a,c)=>Jt(n,["#b57f45","#e4b879","#cf9859"][c],a))}function Er(n,t,e,i=3.31){let s=z(n,t,0,e);for(let[r,o,a,c]of[[.12,.419,.24,"#d6ad7c"],[.29,.363,.104,Tr],[.393,.315,.12,U0],[i-.31,.299,.144,U0],[i-.18,.371,.096,Tr],[i-.067,.424,.127,"#d2a46c"]])V(s,c,0,r,0,o*2,a,o*2);nt(s,"#d7bc93",0,i/2,0,.273,i-.544,.231,14);for(let r=0;r<12;r++){let o=r*Dt/12;ft(s,Tr,[.264*D(o),.45,.264*X(o)],[.233*D(o),i-.39,.233*X(o)],.037,.031,5)}for(let r of[.49,i-.456])nt(s,Hs,0,r,0,.313,.043)}function B1(n,t){let e=z(n,0,0,0,-t*.36);nt(e,"#ad8d65",0,.15,0,.265,.3,.205,8),nt(e,Bn,0,1.745,0,.052,3.46,.044,8),$(e,Hs,0,3.527,0,.093,.158,.093),ft(e,Hs,[-.077*t,3.29,0],[1.08*t,3.29,0],.039);let i=z(e),s=(r,o)=>[t*(.119+.111*r),3.29-o,(.014+.029*Math.min(o*3,1))*X(r*xt/2)+.045*o];for(let r=0;r<8;r++){let o=h=>1.61-Math.abs(4-h)*.082,a=h=>[0,.065,.096,.245,.395,.52,.64,.76,.88,1,1.17,o(h)-.092,o(h)-.058,o(h)],c=a(r),l=a(r+1);for(let h=1;h<c.length;h++){let u=s(r,c[h-1]),d=s(r+1,l[h-1]),f=s(r,c[h]),m=s(r+1,l[h]),g=r%2?"#235985":"#21547f",x=(v,y)=>Math.abs(v-4)+Math.abs(y-7)<=2||Math.abs(v-4)>2.7&&Math.abs(y-7)<.7,p=(v,y)=>h===2||h===12||x(v,y)?"#efbe61":g,_=r<4==h<=7;Jt(i,p(r+.33,h-(_?.67:.33)),_?[u,d,f]:[u,m,f]),Jt(i,p(r+.67,h-(_?.33:.67)),_?[f,d,m]:[u,d,m])}ft(i,Hs,s(r,o(r)),s(r+1,o(r+1)),.013,.013,5),r%2===0&&ft(e,"#154269",s(r,0),s(r+1,0),.048,.048,8)}os(i,3.29,.82)}function O1(n,t,e){let i=F0(n);for(let s=0;s<110;s++){let r=on()*Dt,o=Math.sqrt(on()),a=t*o*D(r),c=e*o*X(r);if(s%3===0)$(n,gi(["#b29b77","#ccb994","#bda983"]),a,.032,c,.096,.082,.15);else for(let l=0;l<8;l++)i.leaf(a,0,c,l*2.4,.087+on()*.18,.046,.128+on()*.25,gi(["#9da043","#997f2c","#c6b448","#758031"]))}i.finish()}function z1(n){for(let t of[-3.33,-1.995,-.663,.663,1.995,3.33])Er(n,t,0,4.07);V(n,U0,0,4.19,0,7.97,.239,.88);for(let t=-11;t<=11;t++)V(n,Tr,.34*t,4.19,.464,.089,.248,.12);V(n,Tr,0,4.426,0,8.24,.23,.99);for(let t of[-1,1]){Jt(n,"#b6593c",[[-4,4.53,.39*t],[4,4.53,.39*t],[0,5.76,.39*t]]);for(let e of[-1,1])ft(n,Tr,[0,5.78,t*.425],[4.14*e,4.487,t*.425],.138,.133,8)}for(let t=-2;t<=2;t++)$(n,Hs,t*.85,4.882,.404,.214,t===0?.286:.163,.065,!0)}var Ra=class n extends me{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new mn;let i=this,s=e.color!==void 0?new Vt(e.color):new Vt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||n.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new $n,u=new H,d=new H,f=new H,m=new ge,g=new H(0,0,-1),x=new _e,p=new H,_=new H,v=new _e,y=new ge,b=this.camera,M=new wi(r,o,{samples:l,type:mr}),T=new bn({name:c.name!==void 0?c.name:"unspecified",uniforms:a0.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=M.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=y,this.material=T,this.onBeforeRender=function(A,w,S){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(S.matrixWorld),m.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(S.matrixWorld),g.set(0,0,-1),g.applyMatrix4(m),g.add(f),_.subVectors(d,g),_.reflect(u).negate(),_.add(d),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(m),b.up.reflect(u),b.lookAt(_),b.far=S.far,b.updateMatrixWorld(),b.projectionMatrix.copy(S.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(b.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=b.projectionMatrix;v.x=(Math.sign(x.x)+R.elements[8])/R.elements[0],v.y=(Math.sign(x.y)+R.elements[9])/R.elements[5],v.z=-1,v.w=(1+R.elements[10])/R.elements[14],x.multiplyScalar(2/x.dot(v)),R.elements[2]=x.x,R.elements[6]=x.y,R.elements[10]=x.z+1-a,R.elements[14]=x.w,i.visible=!1;let U=A.getRenderTarget(),N=A.xr.enabled,B=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(M),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(w,b),A.xr.enabled=N,A.shadowMap.autoUpdate=B,A.setRenderTarget(U);let k=S.viewport;k!==void 0&&A.state.viewport(k),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),i.material.dispose()}}};Ra.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var xo=-.68;function ec(n,t,e){return xo+.056*D(1.45*n+.66*t-e*1.6)+.034*D(2.5*t-.75*n-e*1.95)+.016*X(4.1*n+2.9*t+e*2.3)}var Wf=13.5,Xf=-4.35,H1={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},clock:{value:0},reflection:{value:1},night:{value:0},stream:{value:0},wake:{value:new _e}},vertexShader:`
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
    float i=floor((p.y+${-Xf})/${Wf}+.5);
    vec2 rock=vec2(75.+1.34*sin(i*4.+.3),i*${Wf}-${-Xf});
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
 }`};function Eb(){let n=new cn(2,2,168,168),t=n.attributes.position,e=i=>24*i+52*i**7;for(let i=0;i<t.count;i++)t.setXY(i,Math.min(11.42,e(t.getX(i))),1.7*e(t.getY(i)));return n}function G1(n){let t=n.onBeforeRender;n.onBeforeRender=function(...e){this.material.uniforms.reflection.value>0&&t.apply(this,e)}}function W1(n,t){let e=z(n);for(let s=-4;s<=4;s++){let r=75+1.34*D(s*4+.3),o=s*Wf+Xf,a=.44+.105*X(s*3.72),c=z(e,r,-.53,o,s*2.17);$(c,"#665e53",0,-.119,0,a*1.13,a*.91,a*.94,!0),$(c,"#998770",-.032,.016,.014,a*.89,a*.79,a*.73).rotation.z=.21;for(let l=1;l<=3;l++){let h=l*2.38;$(c,l%2?"#635a4d":"#807061",X(h)*a*1.31,-.026,D(h)*a*1.31,a*.48,a*.39,a*.33)}}Ot(e);let i=new Ra(new cn(10,152,23,336),{textureWidth:576,textureHeight:336,shader:H1,clipBias:.001,multisample:0});return G1(i),i.material.uniforms.stream.value=1,i.material.uniforms.night=t,i.rotation.x=-xt/2,i.position.set(75,-.53,0),n.add(i),i}function X1(n,t){let e=new Ra(Eb(),{textureWidth:640,textureHeight:384,shader:H1,clipBias:.001,multisample:0});return G1(e),e.material.uniforms.night=t,e.rotation.x=-xt/2,e.position.set(-16,xo,0),e.raycast=()=>{},e.geometry.computeBoundingSphere(),n.add(e),(i,s,r,o)=>{e.material.uniforms.reflection.value=Qt((41-o.x)/11,0,1);let{clock:a,wake:c}=e.material.uniforms;a.value=i;let l=s.rotation.y;c.value.set(s.position.x,s.position.z,D(l)*r,X(l)*r)}}var ls="#744128",Pa="#c88243",$l="#874420",Ia="#e8ae5b",V1="#22435a",tc="#aa3524",Kl="#ffedbd";function La(n,t,e,i,s=1,r=!1){let o=z(n,t,xo,e,i),a=z(o);o.scale.setScalar(s);let c=[[-2.19,.018,.81],[-1.86,.374,.55],[-1.36,.628,.446],[-.65,.739,.407],[.27,.749,.401],[1.09,.69,.424],[1.68,.47,.487],[2.19,.095,.691],[2.35,.025,.93]];for(let l=1;l<c.length;l++){let[h,u,d]=c[l-1],[f,m,g]=c[l];for(let x of[-1,1]){let p=[0,-.393,h*.84],_=[0,-.393,f*.84];for(let[b,M,T]of[[.68,.41,ls],[.87,.63,$l],[.94,.73,Pa],[.97,.8,V1],[1,.93,tc],[1,1,Ia]]){let A=[u*b*x,-.393+(d+.393)*M,h*(.84+.16*M)],w=[m*b*x,-.393+(g+.393)*M,f*(.84+.16*M)];Jt(a,T,[p,_,A,A,_,w]),p=A,_=w}ft(a,Pa,p,_,.048);let v=[u*.94*x,.22,h*.954],y=[m*.94*x,.22,f*.954];Jt(a,ls,[p,_,y,y,v,p]),Jt(a,"#be804c",[v,y,[0,.22,f*.954],[0,.22,h*.954],v,[0,.22,f*.954]]),ft(a,ls,[0,.223,h*.954],v,.009)}}for(let l of[-1,1])V(a,Pa,0,.344,l*1.19,1.24,.086,.32),$(a,Kl,l*.325,.285,1.855,.056,.089,.133,!0),$(a,V1,l*.357,.287,1.864,.047,.068,.071);Ee(a,$l,[[0,.57,-2.085],[0,1.176,-2.235],[0,1.304,-2.08],[0,1.235,-1.93]],.113,.041),Gs(a,0,.242,-.735,.213);for(let l of[-1,1]){for(let h of[-1.19,1.19])nt(a,Ia,l*.49,.391,h,.032,.017,.032,7),ft(a,ls,[l*.508,.241,h],[l*.554,.324,h],.036);for(let[h,u,d]of c.slice(2,-2))$(a,Ia,l*(u+.01),d-.078,h*.98,.023)}if(r){for(let u=0;u<4;u++)nt(a,Pa,0,.48+.041*u,0,.11,.031);for(let u=0;u<=9;u++){let d=f=>[(u/9-.5)*(2.9-f*.062),3.4-f*.269,.408*D(f*xt/8)+.05*f+.011];ft(a,ls,d(0),[d(0)[0],3.486,0],.019);for(let f=0;f<8;f++)ft(a,"#d59c61",d(f),d(f+1),.009,.009,4)}nt(a,$l,0,2,0,.083,3.8,.047),nt(a,Ia,0,3.85,0,.104,.114),ft(a,$l,[-1.75,3.42,0],[1.75,3.42,0],.045);for(let u=0;u<9;u++)for(let d=0;d<8;d++){let f=(m,g)=>[(m/9-.5)*(2.9-g*.062),3.4-g*.269,.408*D(g*xt/8)+.05*g];Jt(a,[tc,Kl,Kl][u%3],[f(u,d),f(u+1,d),f(u,d+1),f(u,d+1),f(u+1,d),f(u+1,d+1)])}for(let u of[-1,1])u<0&&ft(a,ls,[0,3.74,0],[0,.651,u*2.11],.014),ft(a,ls,[1.45*u,3.42,0],[.64*u,.41,-.98],.014),ft(a,ls,[1.203*u,1.248,.4],[.56*u,.41,1.24],.014);let l=z(a),h=(u,d)=>[0,3.61+d*(1-u),-.89*u];for(let u=0;u<10;u++){let d=u/10,f=(u+1)/10;Jt(l,u===1?Kl:tc,[h(d,.1),h(f,.1),h(d,-.13),h(d,-.13),h(f,.1),h(f,-.13)])}os(l,u=>u.z*1.6)}else for(let l of[-1,1])ft(a,ls,[.48*l,.39,-1.55],[.49*l,.394,.87],.024),V(a,Ia,.49*l,.395,1.09,.122,.045,.58);return Ot(a),o}function q1(n,t){let{x:e,z:i}=n.position,s=n.rotation.y,r=(o,a)=>ec(e+o*X(s)+a*D(s),i-o*D(s)+a*X(s),t);n.position.y=(r(0,0)*2+r(0,-1)+r(0,1))/4,n.rotation.order="YXZ",n.rotation.z=(r(.5,0)-r(-.5,0))*.59,n.rotation.x=(r(0,-1)-r(0,1))*.43}function Y1(n){let t=z(n,0,.22,1.06),e=z(t);nt(e,ls,0,1.42,0,.052,2.84,.031),nt(e,Ia,0,2.84,0,.065,.094);for(let a=0;a<3;a++)nt(e,Pa,0,.2+a*.054,0,.066,.035);Ot(e);let i=z(t,0,0,.029);ft(i,$l,[-1.13,1.49,0],[.872,3.266,0],.032);for(let a=0;a<10;a++){let c=(l,h)=>{let u=l/10;return[-1.023+u*1.831,1.591+1.596*u*h,.232*D(h*xt)*D(xt*u*.76)]};for(let l=0;l<6;l++){let h=l/6,u=(l+1)/6;Jt(i,a%3?Kl:tc,[c(a,h),c(a+1,h),c(a+1,u),c(a+1,u),c(a,u),c(a,h)])}}ft(i,Pa,[-1.03,1.588,0],[.818,1.588,0],.023);let s=z(i),r=(a,c)=>[.803+.559*a,3.122+(1-a)*c,.036*a];for(let a=0;a<8;a++){let c=a/8,l=(a+1)/8;Jt(s,tc,[r(c,.091),r(l,.091),r(c,-.082),r(c,-.082),r(l,.091),r(l,-.082)])}os(s,a=>Math.max(0,a.x-.803)*1.9),Ot(i);let o=0;return(a,c,l)=>{o=Qt(o+(l?c:-c)*1.8,0,1),t.visible=o>0,t.scale.y=Math.max(.001,o*o*(3-2*o)),i.rotation.y=.423+.081*D(a*2)}}function Z1(n,t,e){let i=new Ml,s=new $n(St(0,1,0),0),r=[...n.targets.values()].filter(h=>["pickup","beast"].includes(h.kind)),o=[...n.talk,...r],a=[...n.targets.values()].map(h=>h.root);a.push(t);function c(h,u){i.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},e);let d=i.intersectObjects(a,!0);for(let f of d){let m=f.object;if(!m.visible||m.material.transparent&&!m.userData.targetId)continue;for(;m&&m!==t&&!m.userData.targetId;)m=m.parent;if(!m)continue;if(m===t)return{id:"self"};let g=n.targets.get(m.userData.targetId);if(g.root.visible&&(g.kind!=="beast"||g.verbs.length))return g}}function l(h,u,d){if(i.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},e),!d){let m=i.intersectObjects(n.ground,!1)[0]?.point;if(m)return[m.x,m.z]}s.constant=d?-xo:0;let f=i.ray.intersectPlane(s,St());return f?[f.x,f.z]:null}return(h,u,d,f)=>{let m=l(h,u,f);if(!m)return[];if(f)return[{verb:"sail",label:"Sail here",point:m},{verb:"board",label:"Return to dock"}];let g=c(h,u);if(!g||g.kind==="mosaic"){let y=d?23:10;for(let b of o){if(!b.root.visible)continue;let M=St(b.point[0],b.root.position.y+(b.kind==="pickup"?.08:b.height*.53),b.point[1]).project(e),T=(M.x+1)*innerWidth/2,A=(1-M.y)*innerHeight/2,w=Math.hypot(T-h,A-u);w<y&&M.z<1&&c(T,A)===b&&(y=w,g=b)}}let x={verb:"walk",label:"Walk here",point:m};if(!g)return m[0]<-5.6&&!Wl(...m)?[{verb:"board",label:"Board",name:"Nikos\u2019s skiff"}]:[x];if(g.id==="self")return[{verb:"edit",label:"Edit character"},x];let p=(y,b)=>({verb:y,label:b,id:g.id,name:g.name}),_=g.verbs.map(y=>p(y,{talk:"Talk to",pet:"Pet",trade:"Trade at"}[y]??g.verb));if(g.kind==="pickup")for(let y of r)y.kind==="pickup"&&y!==g&&y.root.visible&&y.root.position.distanceTo(g.root.position)<.36&&_.push({verb:"pickup",label:"Take",id:y.id,name:y.name});g.kind&&g.kind!=="mosaic"&&(x.point=g.point.slice()),g.height&&(x.point=g.point.slice());let v=p("examine","Examine");return!_.length&&g.kind!=="mosaic"?_.push(v,x):_.push(x,v),_}}function Cb(n,t,e,i,s){let r=Math.cos(e),o=Math.sin(e);return[i[0]+(n*r+t*o)/s,i[1]+(t*r-n*o)/s]}function qf(n){return{line:(i,s,r)=>{n.beginPath();for(let o of i)n.lineTo(...o);n.strokeStyle=s,n.lineWidth=r,n.stroke()},circle:(i,s,r,o,a,c=1)=>{n.beginPath(),n.arc(i,s,r,0,2*Math.PI),n.fillStyle=o,n.fill(),a&&(n.lineWidth=c,n.strokeStyle=a,n.stroke())}}}function j1(n,t){let e=n.getContext("2d"),i=n.width/2,{circle:s,line:r}=qf(e),o,a,c,l=Rb(t),h=document.createElement("canvas");h.width=h.height=n.width;let u=h.getContext("2d");u.translate(i,i),qf(u).circle(0,0,i,"#15292b");for(let m=0;m<72;m++)u.rotate(Math.PI/36),u.fillStyle=m%3?"#aa8653":"#ffe0a0",u.fillRect(-1.5,190,3,m%3?6:11);function d(m,g,x,p,_,v){if(o=[m.x,m.z],a=g,c=_?6:8.4,e.save(),e.translate(i,i),e.rotate(g),e.drawImage(h,-i,-i),e.save(),s(0,0,182,"#569e9a","#eac17d",4),e.clip(),e.scale(c,c),e.translate(-m.x,-m.z),e.drawImage(l,-16,-80,144,160),e.save(),e.translate(t.boat.position.x,t.boat.position.z),e.rotate(-t.boat.rotation.y),e.beginPath(),e.ellipse(0,0,.72,1.94,0,0,Math.PI*2),e.fillStyle="#8a5031",e.fill(),e.strokeStyle="#ffe7a2",e.lineWidth=.16,e.stroke(),e.restore(),!_)for(let[y,b]of Object.entries(rn)){e.save(),e.translate(...b.point),e.rotate(-g-.42);let M=y===Dl(v)?"#ffe180":"#f2ffef";e.fillStyle=M,e.strokeStyle="#16474a",e.lineWidth=.14,e.beginPath(),e.moveTo(-.56,-.32),e.lineTo(-.56,.32),e.lineTo(-.25,.1),e.quadraticCurveTo(.15,.48,.61,0),e.quadraticCurveTo(.15,-.48,-.25,-.1),e.closePath(),e.stroke(),e.fill(),e.restore()}for(let y of t.beasts??[])y.dead||s(...y.point,4.8/c,"#ee6d49","#531a12",2.3/c);for(let y of t.talk)s(...y.point,4.6/c,"#ffdc52","#492d1f",2.8/c);p.length&&(e.setLineDash([5/c,6/c]),r([o,...p],"#a03223",3.6/c),e.setLineDash([]),s(...p.at(-1),7/c,"#ba3924","#fff6cd",3/c)),e.restore(),e.save(),e.translate(0,-169),e.rotate(-g),s(0,0,21,"#8e3927","#efd294",2.5),e.fillStyle="#fff3c0",e.font="26px Cinzel",e.textAlign="center",e.fillText("N",0,9),e.restore(),e.rotate(-x),e.beginPath(),e.moveTo(0,18),e.lineTo(-12,-11),e.lineTo(0,-6),e.lineTo(12,-11),e.closePath(),e.lineWidth=4,e.strokeStyle="#162629",e.stroke(),e.fillStyle="#fffbe0",e.fill(),e.restore()}function f(m){let g=n.getBoundingClientRect(),x=(m.clientX-g.left)/g.width*n.width-i,p=(m.clientY-g.top)/g.height*n.height-i;return Math.hypot(x,p)>182?null:Cb(x,p,a,o,c)}return{draw:d,pick:f}}function Rb(n){let t=document.createElement("canvas");t.width=1440,t.height=1600;let e=t.getContext("2d"),{circle:i,line:s}=qf(e);e.scale(10,10),e.translate(16,80),e.fillStyle="#98a361",e.fillRect(Rn.west,-80,134,160),e.fillStyle="#747849",e.fillRect(Rn.east,-80,18,160),e.fillRect(Rn.west,-80,116,12),e.fillRect(Rn.west,68,116,12),e.lineJoin=e.lineCap="round";for(let[f,m]of Ol.entries())s(m,"#e5c58b",f<4?2.87:1.98);for(let[f,m,g,x]of zl)e.fillStyle="#d9a33c",e.fillRect(f-g/2,m-x/2,g,x);for(let[f,m,g]of ba)s([[f,m-g/2],[f,m+g/2]],"#5d7638",1.13);let r=Array.from({length:161},(f,m)=>[We.x+.45*Math.sin((m-80)*.36)+.32*Math.cos((m-80)*.68),m-80]);s(r,"#799853",7),s(r,"#4a9e9e",5.64);for(let f of We.crossings)s([[70.5,f],[79.5,f]],"#864728",4.05),s([[70.5,f],[79.5,f]],"#dfac69",3.54);for(let[f,m,g,x]of n.landmarks??[])i(f,m,g,x,"#65482d",.1);let{west:o,east:a,north:c,south:l}=Ze,h=a-o,u=l-c;e.lineJoin="round";for(let f=1;f<5;f++)s([[o-f*.43,-80],[o-f*.43,80]],"#a3d9b788",.093);e.fillStyle="#edd1a1",e.fillRect(o,c,h,u),e.strokeStyle="#734f3a",e.lineWidth=.15,e.strokeRect(o,c,h,u);for(let f=0;f<13;f++)e.fillStyle=f%2?"#bc8755":"#ce9962",e.fillRect(-10+f*.35,-4.72,.35,2.24);e.strokeRect(-10,-4.72,4.55,2.24);let d=[[o,c],[a,c],[a,l],[o,l]];s(d,"#936844",.77),s(d,"#d3ac7b",.47);for(let[f,m]of Bl){let g=f===a;e.fillStyle="#e8c790",e.fillRect(f-(g?.59:1.97),m-(g?1.97:.59),g?1.18:3.94,g?3.94:1.18);for(let x of[-1,1])i(f+(g?0:x*2.14),m+(g?x*2.57:0),.49,"#e9c094","#a46949",.19)}for(let f of v0)s(f,"#fff0c4",2.09);i(41,8.5,4,"#d79956","#926640",.26);for(let f of n.targets.values()){let[m,g]=f.point;if(e.save(),e.translate(m,g),f.kind==="house"||f.kind==="fruit"||f.kind==="fish"){let x=f.w-.17,p=f.d-.17;if(e.fillStyle="#ad5436",e.fillRect(-x,-p,x*2,p*2),e.strokeStyle="#753f2e",e.lineWidth=.13,e.strokeRect(-x,-p,x*2,p*2),e.fillStyle="#da8450",e.fillRect(-x+.08,-p+.08,x*2-.16,p-.08),f.kind==="house")s([[-x,-p],[0,0],[x,-p]],"#e8a062",.09);else for(let _=-x+.19;_<x;_+=.5)e.fillStyle="#ffe7b5",e.fillRect(_,-p,.22,p*2)}if(f.kind==="temple"){e.fillStyle="#cda876",e.fillRect(-4,-.68,8,1.36);for(let x=0;x<6;x++)i(x*1.33-3.33,0,.38,"#fff2c5","#9c7d5a",.1)}if(f.kind==="cypress"&&i(0,0,.62,"#596d3a"),f.kind==="banner"&&i(0,0,.25,"#235985","#f5d295",.083),f.id==="arch"){s([[-1.81,0],[1.81,0]],"#cc9560",.54);for(let x of[-1,1])i(x*1.8,0,.46,"#f8e5bd","#8d6032",.13)}f.id==="counter"&&(e.fillStyle="#397367",e.fillRect(-1.58,-.96,3.16,1.48)),f.kind==="tree"&&i(0,0,.93,"#889451","#626637",.13),f.kind==="fountain"&&(i(0,0,1.49,"#52a5a4","#976941",.16),i(0,0,1.22,"#61b6b5","#f6e0ae",.16),i(0,0,.45,"#ffeab0")),f.kind==="mosaic"&&i(0,0,1.44,"#ecd09d","#b8794e",.15),f.kind==="crate"&&(e.fillStyle="#ab784f",e.fillRect(-.42,-.42,.84,.84)),e.restore()}return t}function Ib(n,t){let e=[],i=.08;for(let s of n.toLowerCase().match(/[a-z’]+|[.,!?…—]/g)??[]){if(!/[a-z]/.test(s)){i+=s===","?.14:.24;continue}let r=s.match(/[aeiouy]+/g)??["a"];for(let o of r){let a=t==="shout"?.29:.143+Math.min(2,s.length/5)*.056;e.push({at:i,length:a,round:/[ou]/.test(o),size:/[aou]/.test(o)?1:.67}),i+=a}i+=/^[bmp]/.test(s)?.075:.023}return s=>{let r=e.find(a=>a.at<=s&&s<a.at+a.length);if(!r)return[0,0];let o=D(Math.PI*(s-r.at)/r.length);return[o*r.size*(t==="quiet"?.44:t==="shout"?1.36:1),r.round?o:0]}}var Zi=n=>Qt(n,0,1);function Pb(n){let t=n.getObjectByName("Portrait"),e=t.children[0],i=e.geometry=e.geometry.clone(),s=i.attributes.position,r=n.userData.unit,o=t.userData.lips,a=[],c=[],l=new ve,h=new ne(new Float32Array(o.length*6),3);l.setAttribute("position",h);for(let d=0;d<o.length-1;d++){let f=d*2;a.push(f,f+1,f+2,f+2,f+1,f+3)}l.setIndex(a);let u=new me(l,new Ae({color:"#471e1c",side:we}));u.frustumCulled=!1,n.add(u);for(let d=0;d<s.count;d++){let f=s.getX(d),m=s.getY(d),g=s.getZ(d),x=m/r,p=Math.abs(f)/r,_=g/r,v=Zi((-x-86)/25)*Zi((_+12)/98),y=Zi((61-p)/31)*Zi((_-138)/11)*Zi((36-Math.abs(x+98))/15),b=Zi((_-119)/9)*Zi((x-17)/11)*Zi((70-x)/15)*Zi((p-15)/12);(v||y||b)&&c.push({i:d,x:f,y:m,z:g,jaw:v,lip:y,brow:b})}return{dispose(){i.dispose(),l.dispose(),u.material.dispose()},set(d,f,m,g){for(let x of c){let p=d*(x.jaw*14+x.lip*4);s.setXYZ(x.i,x.x*(1-x.lip*f*.24),x.y+r*(x.brow*(g*(x.x<0?1:.52)+6*Zi((78-Math.abs(x.x)/r)/46))+m*x.lip*(Math.abs(x.x)/r)*.22-p),x.z+r*(x.lip*f*5-x.jaw*d*1.5))}s.needsUpdate=!0,o.forEach(([x,p,_],v)=>{let y=D(Math.PI*v/(o.length-1)),b=x*(1-f*.26*y),M=p+r*(2+m*Math.abs(x)/r*.2);h.setXYZ(v*2,b,M,_+r*(4+f*6)),h.setXYZ(v*2+1,b,M-r*(d*22+3)*y,_+r*(5+f*6))}),h.needsUpdate=!0}}}function J1(n){let t=new Ts,e=new Es(-1,1,1,-1,.01,10),i=new zi("#fff3d6",2.56);i.position.set(-3,4,5);let s=new zi("#ffcd7f",3);s.position.set(2,1,-3),t.add(i,s,new As("#fff8f2","#e2a080",1.72));let r=matchMedia("(prefers-reduced-motion: reduce)"),o,a,c,l,h,u,d,f,m,g,x;function p(){c?.dispose(),a?.removeFromParent(),l=c=a=u=null}function _(y,b,M){if(o||(o=new da({canvas:n,antialias:!0,alpha:!0}),o.setSize(256,256,!1)),u!==y){p(),u=y,a=y.root.clone(),t.add(a),a.position.set(0,0,0),a.rotation.set(0,b.who==="you"?-.245:.245,0),l=a.getObjectByName("Head"),l&&(c=Pb(l),h=l.getObjectByName("Lids"),x=l.userData.unit);let T=l?l.getWorldPosition(St()):St(0,.28,0),A=l?303*l.userData.unit*l.getWorldScale(St()).y:.302;Object.assign(e,{left:-A,right:A,top:A,bottom:-A}),e.position.set(T.x,T.y+.068,3),e.lookAt(T.x,T.y-(l?.075*A:0),0),e.updateProjectionMatrix()}g=b.mood,d=Ib(b.silent?"":b.text,g),f=M,m=-1/0,v(M)}function v(y){if(!a||y-m<1/40||r.matches&&m>=f)return;m=y;let b=r.matches?0:y-f,[M,T]=d(b);if(l){let A=Math.max(0,1-Math.abs(y%3.77-.92)/.105);h.scale.y=x*(1-(r.matches?0:.968*A));let w=D(Zi(b*1.38)*Math.PI),S=g==="wary"||g==="smile";l.rotation.set(-.04+.025*D(b*3)+M*.047+(g==="down"?.23:g==="quiet"?.107:g==="shout"?-.16:0),.04*D(1.9*b)+(S?-.46*w:0),-.036+(g==="dry"?.13:0)),c.set(M,T,g==="smile"?1:g==="down"?-.45:0,(g==="dry"?-7:2)+w*(S?13:6))}else a.rotation.z=.055*D(b*2);o.render(t,e)}return{begin:_,update:v,release:p}}var Lb={new:["Nikos","Speak to Nikos about the cat"],errand:["Thaleia","Take the coin to Thaleia"],story:["Thaleia","Tell Thaleia about Myrto"],refund:["Nikos","Return the coin to Nikos"],bowl:["bowl","Put a sardine in the cat\u2019s bowl"],watch:["bowl","Feed the cat before the first shift"],jar:[null,"The cat\u2019s meals are paid for till summer."],regulars:[null,"Nikos buys his own dinner here now."],hired:[null,"There\u2019s a stool for the new gull keeper."]};function z0(n){let[t,e]=Lb[n.breakfast];return{id:t,label:e,verb:t==="bowl"?"feed":"talk"}}var Q1=(n,t)=>({who:n,text:t}),ji=n=>Q1("you",n),nc=(n,t)=>({who:n,text:t,silent:!0}),pn=(n,t)=>({label:n,run:t,silent:!0});function $1({account:n,sequence:t,choose:e,say:i,leave:s,save:r,world:o}){let a=n.life,c=pn("Leave.",s),l=(d,f=!1)=>{let m=_r(a,{type:"breakfast",choice:d,stall:f});o.sites.sync(a),r(),s(),i(m.error??m.text??z0(a).label,a.credit?"Breakfast for One \xB7 Complete":"Breakfast for One")};function h(d,f){let m=pn("Ask about something else.",f),g=x=>Q1(d,x);if(d==="Nikos"&&a.breakfast==="new")return t([g("Here. Pay for the cat\u2019s breakfast tomorrow, would you? Don\u2019t say who sent it.")],[pn("Why can\u2019t you do it?",()=>t([ji("Why can\u2019t you do it?"),g("I tried. Bought a mullet, left an extra coin on the scales. Got halfway down the pier and there it was, tucked up under the gills."),g("She\u2019ll take it from you. Tell Thaleia you\u2019re fond of the cat.")],[pn("Take the coin.",()=>l("take")),c])),pn("Take the coin to Thaleia.",()=>l("take")),m,c]),!0;if(d==="Myrto"&&a.breakfast==="errand")return t([g("You\u2019re going to the fish stall? Take this along. It\u2019s for the cat.")],[pn("Somebody\u2019s paid for tomorrow.",()=>t([ji("Somebody\u2019s paid for tomorrow."),g("Friday, then."),ji("Is everybody doing this?"),g("Oh, I hope so."),g("When I came here, I slept under the baths. Thaleia\u2019s father paid me a fish a day to keep the gulls off his stall."),ji("Did it work?"),g("He gave me a stool. An hour in, I\u2019d be asleep."),nc(d,"She wipes the wet coin on her skirt."),g("He\u2019d wake me up to pay me.")],[pn("I\u2019ll tell her about the stool. Keep your coin.",()=>l("hear"))])),m,c]),!0;if(d==="Thaleia"){let x=pn("Trade at the stall.",()=>e({verb:"trade",id:"fish"}));if(["errand","story"].includes(a.breakfast)){let _=[pn("Put it in the jar.",()=>t([g("I\u2019ll need a bigger jar. Here, would you put a sardine in his bowl while I finish this order?")],[pn("I\u2019ll feed him.",()=>l("pool"))])),pn("Would you like me to give it back?",()=>t([g("Please. Tell him the stall\u2019s doing all right."),ji("Is it?"),g("It will be if I can get them to buy their own bloody dinners.")],[pn("Take the coin back.",()=>l("return"))])),pn("Let me think.",s)];return a.breakfast==="story"&&_.unshift(pn("Myrto told me about her first job.",()=>t([ji("Your father used to pay Myrto in fish. Could you do that for somebody?"),g("Pay them to do what?"),ji("Keep the gulls off tomorrow."),nc(d,"Thaleia turns the jar over. She counts the coins into little piles of three."),g("There\u2019s a lad who comes round at closing time for the heads. Says he\u2019s got six cats at home."),g("I\u2019ll ask him. Here, give ours his fish. I\u2019m going to see if we\u2019ve still got that stool.")],[pn("I\u2019ll feed him.",()=>l("hire"))]))),t([g("Can I get you something?")],[pn("Somebody\u2019s paid for the cat\u2019s breakfast.",()=>t([ji("Somebody\u2019s paid for the cat\u2019s breakfast."),g("Was it Nikos?"),ji("I\u2019d rather keep that to myself."),nc(d,"She lifts the lid of a jar. There are eleven coins inside."),g("That\u2019s just this week.")],_)),x,m,c]),!0}let p={jar:"He\u2019s paid up till the middle of summer.",hired:"Don\u2019t sit there. That\u2019s somebody\u2019s job.",regulars:"Nikos bought a whole mullet yesterday. I gave him his change in front of witnesses.",bowl:"His bowl\u2019s beside the stall. Mind your fingers.",watch:"There\u2019s his bowl. You can use one of mine."}[a.breakfast];if(p)return t([g(p)],[x,m,c]),!0}return d==="Nikos"&&a.breakfast==="refund"?(t([ji("Thaleia says the stall\u2019s doing all right. She\u2019d like you to buy your own dinner."),g("Well. In that case, I\u2019ll have a mullet."),nc(d,"He holds out the coin again."),ji("You can do that bit yourself.")],[pn("Leave him to it.",()=>l("return"))]),!0):!1}function u(){let d=[];fi(a,"fish")&&d.push(pn("Give him one of your sardines.",()=>l("feed"))),d.push(pn("Use the fish Thaleia set aside.",()=>l("feed",!0)),pn("Catch a fresh one at the inner pier.",()=>e({verb:"fish",id:"shallows"})),c),t([nc("cat","You tap the rim of the bowl. A paw comes down on your hand to keep it there.")],d)}return{speak:h,bowl:u}}var ae=n=>document.getElementById(n),yo=(n,t,e)=>{let i=document.createElement("button");return i.textContent=n,i.onclick=t,e.append(i),i},ic=["I","II","III","IV"],Cr;function K1(n,t=!1){if(window.AudioContext)try{Cr??(Cr=new AudioContext),Cr.state==="suspended"&&Cr.resume();for(let e=0;e<4;e++){if(!(n&1<<e))continue;let i=Cr.currentTime+.058*e;for(let[s,r,o]of[[1,.07,1.4],[2.014,.025,.61],[3.8,.012,.24]]){let a=Cr.createOscillator(),c=Cr.createGain();a.frequency.value=[392,493.88,587.33,783.99][e]*s,a.connect(c).connect(Cr.destination);let l=c.gain;l.setValueAtTime(1e-4,i),l.exponentialRampToValueAtTime(t?r*.32:r,i+.007),l.exponentialRampToValueAtTime(1e-4,i+(t?.1:o)),a.start(i),a.stop(i+o+.03)}}}catch{}}var Db={offer:"A porter on the quay is looking for a stranger with a good pair of lungs.",bells:"Bion offered me five obols to shout \u201CSell it!\u201D when Nikos lowers his hands. Nikos is praying at the shrine. Follow the blue banners north from the dolphin fountain and quiet the four bells.",ready:"The bells are quiet. I can signal Bion at the arch. The first words Nikos hears will be Hermes\u2019s answer about selling Petrel.",public:"I told Nikos about Bion\u2019s offer. Do I tell him about his brother\u2019s hand too?",figs:"I kept quiet. Nikos heard Ione offer a boy two figs on credit.",lease:"Ione said \u201CTake them, love. Your mother can pay me when she\u2019s got it.\u201D Meet Nikos at the green awning beyond the fruit stall."};function tg({account:n,world:t,view:e,anchor:i,camera:s,choose:r,say:o,player:a,clock:c,release:l,closeJournal:h,clear:u}){let d=J1(ae("portrait")),f=ae("conversation"),m=ae("ritual"),g=t.ritual,x=it=>t.targets.get(it),p=n.oracle,_=n.recent,v=0,y=null,b=0,M=!1,T,A,w;function S(){n.oracle=p,n.recent=_,n.save()}let C=$1({sequence:K,choose:r,say:o,leave:Q,save:S,world:t,account:n});function R(it){_.push(it),_=_.slice(-34)}function U(it,L){let _t=d1(p,it,L);if(_t===p)return!1;p=_t;let pt=wn[p.stage];return pt&&it!=="finish"&&(v=n.life.paid?0:pt.fee,Ls(n.life,v),R(pt.text+(v?" +"+v+" obols.":""))),S(),!0}function N(){let[,it]=Jl(p);ae("beacon").title=it,ae("beacon").setAttribute("aria-label",it),ae("beacon").hidden=!!p.visited,g.arrange(p,n.life.shrine),M=!1}N();function B(){if(p.visited)return k();let[it]=Jl(p);r({verb:it==="arch"?"inspect":"talk",id:it})}ae("beacon").onclick=B;function k(it=!1){let L=wn[p.stage];ae("recap").textContent=L?.text??Db[p.stage],ae("purse").textContent="Purse \xB7 "+fi(n.life,"coin")+" obols"+(n.life.pending?" \xB7 "+n.life.pending+" held for a free slot":"")+(n.saved?"":" \xB7 Saving unavailable on this device");let _t=z0(n.life),pt=!n.life.shrine&&_t.id==="Nikos"&&["offer","bells"].includes(p.stage);ae("errand").textContent=pt?"Find Nikos at the shrine of Hermes":_t.label,ae("errand").disabled=it||pt||!_t.id||!f.hidden,ae("errand").onclick=()=>{h(),r(_t)};let mt=!f.hidden||!!p.visited;ae("follow").hidden=!mt&&p.stage==="bells"&&!n.life.shrine,ae("follow").disabled=it&&!mt,ae("follow").textContent=mt?"Return":Jl(p)[1],ae("follow").onclick=()=>{h(),mt||B()},ae("replay").hidden=!p.visited||!f.hidden,ae("replay").textContent="Replay quest",ae("replay").onclick=()=>{ae("replay").textContent="Replay? Fees are paid once.",ae("replay").onclick=()=>{h(),p=c1(p),_=[],S(),N()}}}function Q(){if(f.hidden&&!y)return;d.release(),x("Kore").root.visible=!0,x("counter").root.visible=!0,T=null,A=null,ae("tablet").open&&ae("tablet").close(),f.hidden=m.hidden=!0,y=null,document.body.classList.remove("inScene"),S();let it=wn[p.stage];M&&it&&!p.visited&&o("The next day \xB7 "+(v?"+"+v+" obols \xB7 ":"")+"Find Bion to see how things turned out.",a1),N(),l()}ae("leave").onclick=ae("breakOff").onclick=Q;function O(it){u(),T=it,e.framePair(i.position,it.root.position),f.hidden=!1,k()}function rt(it,L){let _t=it.who==="you"?a():x(it.who),pt=it.who==="you"?"You":_t.name;A=it,ae("speaker").textContent=it.silent?"Portus Debitum":pt,ae("role").textContent=it.silent?"":_t.role??"",ae("line").textContent=it.text,f.classList.toggle("aside",!!it.silent),f.classList.toggle("player",it.who==="you");let mt=ae("replies");mt.replaceChildren();for(let Et of L){let re=yo(Et.label,()=>{A===it&&re.isConnected&&Et.run()},mt);Et.silent&&(re.className="action"),Et.next&&(re.className="next")}f.scrollTop=0,R((it.silent?"":pt+" \xB7 ")+it.text),o(it.text,it.silent?null:pt,"Local"),d.begin(_t,it,c())}f.querySelector(".speech").onclick=()=>f.querySelector(".next")?.click();function K(it,L,_t=0){_t+1<it.length?rt(it[_t],[{label:"Continue",next:!0,run:()=>K(it,L,_t+1)}]):rt(it[_t],L)}function ct(it){let L=ae("tablet"),_t=ae("sign"),pt={},mt="Nikos has paid 20 of the 30 obols. Fill in the two blank lines before you seal the tablet.",Et=ae("waxHint");Et.textContent=mt,_t.disabled=!0;for(let[re,tt,et]of[["debt","balance",[[5,"5"],[10,"10"],[20,"20"],[30,"30"]]],["pledge","pledge",[["Petrel","Petrel"],["skiff","The skiff"]]]]){let Lt=ae(re);Lt.replaceChildren();for(let[kt,P]of et){let E=yo(P,()=>{pt[tt]=kt;for(let q of Lt.children)q.setAttribute("aria-pressed",E===q);_t.disabled=!(pt.balance&&pt.pledge),Et.textContent=mt},Lt);E.setAttribute("aria-pressed",!1)}}ae("putBack").onclick=()=>L.close(),_t.onclick=()=>{let re=Hf(pt);if(re){Et.textContent=re;return}U(it.event,pt)&&(L.close(),R("\u203A Sealed for 10 obols against the skiff."),ut(it.to))},L.showModal()}function ut(it,L){let _t=p1(p,it),pt=_t.choices.map(mt=>({...mt,run(){if(mt.challenge==="lease")return ct(mt);if(mt.event&&!U(mt.event)||(mt.silent&&R("\u203A "+mt.label),!mt.to))return Q();mt.to==="loud"&&(x("Bion").greet=c()+1.75,x("Doros").glance=c()+2.1),ut(mt.to,mt.silent?null:{who:"you",text:mt.label,mood:mt.mood})}}));K(L?[L,..._t.lines]:_t.lines,pt)}function Pt(it){O(it);let L=m1(p,it.id);!["lease","public","figs"].includes(L)&&C.speak(it.id,()=>Y(it,L))||Y(it,L)}function Y(it,L){if(L){M=!wn[p.stage],ut(L);return}let _t=new Set;function pt(){let mt=[],Et={Thaleia:"fish",Ione:"fruit"}[it.id];return Et&&mt.push({label:"Trade at the stall.",silent:!0,run:()=>r({id:Et,verb:"trade"})}),it.replies.forEach(([re,tt],et)=>{_t.has(et)||mt.push({label:re,run(){_t.add(et),K([{who:"you",text:re},{who:it.id,text:it.id==="cat"&&et===0&&t.sites.fed?"One paw slides over the rim of the bowl. You take the hint.":tt,silent:it.id==="cat"}],pt())}})}),mt.push({label:it.id==="cat"?"Leave him to it.":"Goodbye.",silent:!0,run:Q}),mt}rt({who:it.id,text:it.opening,silent:it.id==="cat"},pt())}let J=ic.map((it,L)=>yo(it,()=>{if(y!=="cords"||!U(L))return;let _t=p.bells&wa[L];K1(_t||wa[L],!_t),F()},ae("cords")));m.addEventListener("click",it=>{if(y!=="cords"||p.stage!=="bells"||it.target!==m)return;let L=J.map(pt=>pt.getBoundingClientRect()),_t=L[1].x-L[0].x;L.forEach(({x:pt,y:mt,width:Et},re)=>{Math.abs(it.clientX-pt-Et/2)<_t*.49&&it.clientY>=mt-_t&&it.clientY<mt+65&&J[re].click()})});function F(){let it=p.stage==="ready",L=ic.filter((pt,mt)=>p.bells&1<<mt);ae("chapter").textContent=it?"Bell arch \xB7 All quiet":"Bell arch \xB7 "+(4-L.length)+" of 4 quiet",ae("task").textContent=it?"Nikos is waiting at the shrine. Wave when you\u2019re ready.":"Quiet all four bells. Each cord switches its own bell and its immediate neighbours between ringing and tied.",J.forEach((pt,mt)=>{let Et=!!(p.bells&1<<mt);pt.textContent=ic[mt],pt.classList.toggle("tied",!Et),pt.dataset.state=Et?"Rings":"Tied",pt.setAttribute("aria-label","Pull cord "+ic[mt]+", "+pt.dataset.state),pt.hidden=it});let _t=ae("ritualActions");_t.replaceChildren(),it?yo("Wave to Bion",()=>{if(y="walk",b=c(),matchMedia("(prefers-reduced-motion: reduce)").matches)return vt();ae("chapter").textContent="The first thing you hear",ae("task").textContent="Nikos whispers to Hermes and covers his ears.",_t.replaceChildren(),yo("Skip scene",vt,_t)},_t):(yo("Hear loose bells",()=>K1(p.bells),_t),yo("Hint",()=>{let pt=f1(p.bells);ae("task").textContent="Try cord "+ic[pt[0]]+" first. "+(pt.length===1?"That\u2019s the last one.":"You\u2019ll need "+(pt.length-1)+" more pull"+(pt.length===2?"":"s")+" after that.")},_t))}function G(){if(p.stage==="lease")Pt(x("Damaris"));else if(["signed","sale"].includes(p.stage))Pt(x("Bion"));else return!1;return!0}function dt(){return["bells","ready"].includes(p.stage)?(u(),y="cords",document.body.classList.add("inScene"),m.hidden=!1,F(),!0):!1}function vt(){y==="walk"&&(g.procession(4.5,.03),y="answer",M=!0,m.hidden=!0,O(x("Nikos")),ut("answer"))}function ht(it,L,_t){if(!_t&&!n.life.shrine&&Math.hypot(i.position.x-Xi[0],i.position.z-Xi[1])<5.7&&(n.life.shrine=!0,S(),g.arrange(p,!0),ae("journal").hidden||k()),w=_t||!f.hidden||!!y||!ae("help").hidden,g.animate(it,L,p.bells),d.update(it),x("Doros").glance>it&&T?.id==="Bion"&&(x("Doros").root.rotation.y=-1.72),!y){if(T&&Math.hypot(T.point[0]-qi[0],T.point[1]-qi[1])<2.2&&["Damaris","Nikos","Bion"].includes(T.id)){x("Kore").root.visible=!1;let et=innerHeight<=500&&innerWidth>innerHeight;return{center:[qi[0]+(et?1.06:.05),1.18,qi[1]-.15],yaw:2.74,pitch:.141,range:Math.max(6.1,4.65/s.aspect),shift:et?0:Math.min(innerHeight*.19,f.offsetHeight*.46)}}return}x("counter").root.visible=!1;let pt=it-b,mt=s.aspect;if(y==="cords")return x("Doros").root.visible=!1,{center:[Xi[0],2.42,Xi[1]],yaw:0,pitch:.048,range:Math.max(5.32,5.47/mt),shift:Math.min(innerHeight*.175,ae("prompt").offsetHeight*.6)};y==="walk"?(g.procession(pt,L),pt<1&&a().animate(it,L,0,!1,!0),pt>=2&&!ae("task").textContent.startsWith("A boy")&&(ae("task").textContent="A boy puts two figs back in Ione\u2019s basket. She holds them out to him."),pt>=4.56&&vt()):g.procession(Math.max(4.56,pt),L);let Et=innerHeight<=500&&innerWidth>innerHeight,re=y==="walk"?Math.min(innerHeight*.16,85):Et?0:Math.min(innerHeight*.2,f.offsetHeight*.47),tt=y==="walk"?Qt(pt/4.5,0,1):1;return{center:[Xi[0]+(Et&&y==="answer"?-.4:1.16),1.25,Xi[1]-.4+1.53*tt],yaw:-.12+.24*tt,pitch:.26,range:Math.max(7.9-1.25*tt,7.61/mt),shift:re}}function bt(){let it=(_t,pt)=>(pt.project(s),_t.style.left=(pt.x+1)*50+"%",_t.style.top=(1-pt.y)*50+"%",pt),L=ae("beacon");if(y==="cords"&&g.bells.forEach(({pendulum:_t},pt)=>{let mt=_t.getWorldPosition(St());mt.y-=.88,it(J[pt],mt)}),L.hidden=!!(w||p.visited||p.stage==="bells"&&!n.life.shrine),!L.hidden){let _t=x(Jl(p)[0]),pt=it(L,St(_t.point[0],_t.height?_t.height+.42:3.56,_t.point[1]));L.hidden=pt.z>1||Math.abs(pt.x)>.93||Math.abs(pt.y)>.9}}return{speak:Pt,showJournal:k,bowl(){z0(n.life).id==="bowl"?(O(x("cat")),C.bowl()):(l(),o(n.life.credit?"The cat is asleep. His ears are keeping watch.":"Nikos has been asking who pays for his breakfast.","The cat\u2019s bowl"))},leave:Q,update:ht,project:bt,atArch:dt,atCounter:G,get locked(){return!!y}}}function kb(n,t,e){let i=Math.atan2(e.x-t.x,e.z-t.z),s=Math.atan(Math.tan(n-i));return Math.sign(s||1)*Math.max(0,.72-Math.abs(s))}function eg(n,t){let e=St(0,.74,.29),i={yaw:.32,pitch:.759,zoom:1.033},s={...i},r={...i},o=[...t.targets.values()].filter(m=>m.kind==="house"),a=document.getElementById("conversation"),c=document.querySelector("#north svg"),l=0,h=0,u=0,d=0;function f(m,g,x,p){for(let C in r){let R=C==="yaw"?Fn(r[C],s[C]):s[C]-r[C];r[C]+=Math.abs(R)<1e-5?R:R*(1-Math.exp(-(C==="zoom"?15:22)*m))}a.hidden&&(l=0),h+=(l-h)*(1-Math.exp(-6*m)),Math.abs(h-l)<1e-5&&(h=l);let _=r.yaw+h,{pitch:v,zoom:y}=r,b=g.clone();b.y+=.83,e.lerp(b,1-Math.exp(-14*m));let M=(x?16.8:15.28)*y*Qt(1/Math.sqrt(n.aspect),1,1.34);if(p&&(e.set(...p.center),_=p.yaw,v=p.pitch,M=p.range),n.position.copy(e).addScaledVector(St(D(_)*X(v),D(v),X(_)*X(v)),M),!p){let C=n.position;C.y=Math.max(C.y,Oe(C.x,C.z)+.48);for(let{bounds:R}of o){let U=Math.max(0,R.min.x-C.x,C.x-R.max.x,R.min.z-C.z,C.z-R.max.z),N=Qt(1-U/2,0,1);C.y+=Math.max(0,R.max.y+.44-C.y)*N*N*(3-2*N)}}n.lookAt(e);let T=innerHeight<=500&&innerWidth>innerHeight,A=p?0:T&&!a.hidden?-Math.min(innerWidth*.22,a.offsetWidth*.52):0,w=p?p.shift:!T&&!a.hidden&&innerWidth<=940?Math.min(innerHeight*.155,a.offsetHeight*.46):0,S=1-Math.exp(-9*m);u+=(A-u)*S,d+=(w-d)*S,Math.abs(u)+Math.abs(d)>.05?n.setViewOffset(innerWidth,innerHeight,u,d,innerWidth,innerHeight):n.view?.enabled&&n.clearViewOffset(),n.updateMatrixWorld(),c.style.transform="rotate("+_+"rad)"}return{update:f,get yaw(){return r.yaw+h},framePair(m,g){l=kb(s.yaw,m,g)},reset(){l=0,Object.assign(s,i)},zoomBy(m){s.zoom=Qt(s.zoom*m,.37,1.62)},drag(m,g){s.yaw+=h,r.yaw+=h,l=h=0,s.yaw-=m*.007,s.pitch=Qt(s.pitch+g*.005,.23,1.34)}}}function Ub(n,t,e){let i=Qt((n-t)/(e-t),0,1);return i*i*(3-2*i)}function ng(n,t,e){let i=(M,T)=>Ub(t,M,T),s=(M,T,A,w)=>i(M,T)*(1-i(A,w)),r=s(0,.102,.105,.196),o=s(.096,.214,.235,.385),a=Qt((t-.17)/.192,0,1),c=s(.596,.631,.636,.67)+.45*s(.51,.532,.54,.56),l=s(.627,.702,.718,.829),h=i(.713,.966),u=s(.782,.909,.921,1),d=i(.175,.356)*(1-h),f=1-i(0,.14)+i(.903,1),m=.029*D(e*3.44),g=n==="net",x=n==="rod",p=D(xt*h),_=.105+.164*o+.076*d-.084*r-.155*l-.09*u+m*.42,v=(g?.52:.245)*(r-o*.84)+.23*l-.21*p,y=x?[.54+.37*r+.47*o+.23*d+.2*l,.77+.84*r-.33*o+.57*l+.28*u,.22,.13]:[.29-.54*r+.91*o+.48*d-.32*l+.52*p,1.04+.15*r-.72*o-.47*d+.96*l+.62*u,.32+.35*o-.49*r,.16+(g?.57:.27)*r],b=x?[.36+.34*d+.21*o-.32*l,.96-.45*d+.82*l+.41*p,-.56,.085]:[.32+.33*r+.48*o+.44*l-.19*p,.95-.4*o+.52*p+.16*u,-.34-.21*l,.15];return{right:y,left:b,lean:_,turn:v,breath:m,out:d,ready:f,windup:r,cast:o,bite:c,strike:l,lift:u,flight:a,haul:h,pull:p,pitch:.71+.96*r-.52*o-.35*d-.14*c+.48*l+.17*u+m}}function ig({arms:n,torso:t,head:e},i){t.rotation.set(i.lean,i.turn,-.046-.094*i.windup+.057*i.strike),e.rotation.set(.32-i.lean*.63+.1*i.lift-.16*i.windup,-i.turn*.81,.034);for(let s of n){let[r,o,a,c]=s.a<0?i.right:i.left;s.joint.rotation.set(-r+i.breath,a,c*s.a),s.fore.rotation.set(-o,a*.38,-s.a*.046)}}function sg(n,{look:t,colors:e,features:i,fit:s},r){let o=z(n),{form:a,build:c,beard:l}=t,{skin:h,hair:u}=e,d=s.head*.001;o.scale.set(d*[.934,1,1.098][c],d,d),r.scale.copy(o.scale);let f=i.jaw*(a?.814:1)*[.999,1.075,1.139][c],m=lo(h,"#a63122",a?.56:.225),g=lo(h,"#b13517",.19),x=(a?-155:-183)+(1-i.jaw)*24,p=i.smile,v=[[x,81*f,148,129,99,23,.66],[x+14,96*f,160,145,107,13,.82],[-119,109*f,154,141,98,-21,.94],[-99,113*f,155,139,96,-55,1],[-72,120*f**.5,151,134,111,-91,.94],[-35,141,146,132,115,-121,.91],[-12,145,136,119,105,-140,.82],[7,145,137,112,95,-147,.63],[33,147,151,136,117,-147,.95],[71,148,145,131,102,-137,.99],[115,130,121,102,78,-115,.87],[143,91,88,70,56,-90,.83],[166,38,34,27,17,-35,.9]].map(([w,S,C,R,U,N,B],k)=>{let Q=k<3&&!a?l===3?.62:.89:1,rt=[[0,k===4?w+3:w,C,1],[S*.287,w,C-3,.99],[S*.6,k===5?w+5:w,R,.965],[S*.845,k===5?w+8:w,U,.96],[S,k<5?w+(5-k)*4:w,U*.61,.9],[S*.994,w+Math.max(0,5-k)*5,N*.21,.81],[S*.8,w,N*.725,.84],[S*.473,w,N*.953,.9],[0,w,N,.87]];return[...rt,...rt.slice(1,-1).reverse().map(([K,ct,ut,Pt])=>[-K,ct,ut,Pt])].map(([K,ct,ut,Pt])=>[K,ct,ut,B*Pt*Q])});Wi(o,h,v);let y=lo(u,"#170f12",.68),b=Ie(y,.47);for(let w of[-1,1]){let S=z(o,153*w,-18,29,.41*w);$(S,g,w*6,0,0,38,47,26,!0),$(S,Ie(g,.51),w*13,3,22,17,27,7,!0),Me(S,h,[[4*w,-10,24,5],[w*17,6,24,6],[w*6,15,22,4],[w,10,22,1]],5),a&&($(S,Sn,11*w,-39,13,10),$(S,Ds,11*w,-53,13,7,15,7));let C=z(r,w*64,0,128,w*.393),R=w===1?7*p:-4,U=a?1.105:1,N=(ut,Pt,Y)=>[ut*w,Pt*U,Y],B=N(42,2,1),k=N(-38,-3,1),Q=[k,N(-14,11+R*.34,9),N(9,13+R*.43,11),N(26,10,6),B],O=[k,N(-14,-12,9),N(10,-12,10),N(27,-5,6),B];ks(C,"#ffebc9",[O,Q]);let rt=z(C,9-4*w,1,12);$(rt,"#361c12",0,0,0,13,13,4,!0),$(rt,"#150f12",0,1,2,8.4,11,3,!0),$(rt,"#fff9df",-3,6,5.2,2.5,2.7,1.4),Me(C,b,Q.map(([ut,Pt,Y],J)=>[ut,Pt,Y+3,[1,3,4,4,a?3:1][J]]),5),Me(C,Ie(g,.581),O.map(([ut,Pt,Y],J)=>[ut,Pt-1,Y+1,J&&J<4?1.6:.3]),4),ks(C,Ie(h,.755),[Q,Q.map(([ut,Pt,Y],J)=>[ut,Pt+[4,11,11,10,3][J],Y+1])]);let K=(a?.74:1)*i.brow,ct=[[-55,42,13,2],[-37,28,15,12],[-23,28,17,14],[7,37+R,14,15],[27,39+R,10,10],[55,19,-9,1]];Me(z(o,w*64,0,128,w*.393),y,ct.map(([ut,Pt,Y,J])=>[ut*w,Pt+(w===1?1:-2),Y+5,J*K,J*1.17]),6)}Nb(o,h,i.nose*(a?.77:1));for(let w of[-1,1]){let S=z(o,w*64,0,128,w*.393);Me(S,Ie(h,.65),[[-21*w,-18,5,.7],[4*w,-23,10,1.8],[27*w,-18,7,1.3],[40*w,-11,3,.25]],5)}let M=-94+21*p,T=[[-62,-99,146],[-38,-99,154],[0,-96,157],[36,-94+p*4,155],[63,M-3,147],[79,M+7,140]],A=T.map(([w,S,C],R)=>[w,S-[0,5,8,6,2,0][R],C-[0,1,0,0,1,0][R]]);if(n.userData.lips=T.map(([w,S,C])=>[w*o.scale.x,S*d,C*d]),ks(o,m,[A,T]),Me(o,Ie(m,.256),T.map(([w,S,C],R)=>[w,S,C+1,[1.5,3.45,3.6,3.5,3.15,.55][R]]),6),Me(o,Ie(h,.65),[[-21,-113,151,.2],[0,-115,153,2.1],[25,-111,151,.45]],5),Me(o,Ie(g,.64),[[52,M+11,148,.3],[72,M+12,144,2],[89,M,132,.3]],5),l===1||l===2)Fb(o,u,f,l);else if(!a||l===3){let w=ke(371),S=[];for(let C=0;C<(l===3?1060:795);C++){let R=Math.floor(w()*4),U=Math.floor(w()*4),N=w(),B=w(),k=w()<.5?-1:1,Q=(ut,Pt)=>ut[U][Pt]*(1-N)+ut[U+1][Pt]*N,O=ut=>Q(v[R],ut)*(1-B)+Q(v[R+1],ut)*B,rt=O(0)*k,K=O(1),ct=O(2)+1.41;K>-112+Math.max(0,Math.abs(rt)-66)*.63||K<x+2||Math.abs(rt)<31&&K>-119||S.push([rt-1.95,K-2,ct],[rt+2,K-1.9,ct],[rt+w()*2-1,K+3.4,ct])}Jt(o,Ie(h,l===3?.22:.38),S)}}function Nb(n,t,e){let i=[[-66.9,13,153,.64],[-65,16,161+22*e,.72],[-62,24,158+38*e,.78],[-57,27,155+45*e,.99],[-51,25,155+48*e,1.025],[-43,22,155+45*e,1.01],[-17,18,151+29*e,.99],[7,15,151+15*e,.93],[28,19,155,.91],[41,17,142,.86]],s=lo(t,"#b73e26",.27);Ue(n,s,i.map(([r,o,a,c])=>[r,o,(a-108)*.5,0,(a+108)*.5,c]),12,([r,o,a,c],l,h)=>[r,o,a-(h===2||h===3?7:0)*Math.sin(2*l)**2,c]);for(let r of[-1,1])$(n,Ie(s,.88),r*19,-56,155,11,8,12,!0)}function Fb(n,t,e,i){let s=i===2,r=z(n);r.scale.x=s?e:.46,r.position.z=s?0:4,Ue(r,t,[[-211,39,34,0,90,.65],[-176,s?98:79,65,0,94,.87],[-146,119,90,0,72],[-115,119,94,0,64,1.2]],13);for(let o of[-1,1])Me(n,t,[[0,-82,159,6],[o*23,-81,158,10],[o*45,-87,149,9],[o*65,-104,134,3]]),s&&Me(n,t,[[o*132,36,56,21],[o*136,-52,62,24],[o*109*e,-117,81,40],[o*74*e,-151,123,34],[o*31,-171,147,15]])}function rg(n,{look:t,colors:e,fit:i}){let{style:s,build:r}=t;if(s===4)return;let o=z(n),a=i.head*.001;o.scale.set(a*[.934,1,1.098][r],a,a),s===0&&(o.scale.x*=1.061,o.scale.z*=1.022);let c=e.hair,l=ke(237),h=(p,_=c,v=[0,0,1])=>Me(o,_,p,7,v),u=lo(c,"#d8aa87",.036);Ue(o,Ie(c,.78),[[-114,74,39,0,-62],[-51,138,86,0,-65],[21,148,109,0,-45],[93,149,148,0,-9],[148,125,135],[175,65,66]],15);let d=s===1,f=s===2,m=s===3,g=s===5;for(let p of[-1,1])h([[p*115,123,87,29],[p*137,64,73,30],[p*132,20,82,23],[p*128,-28,90,8]],Ie(c,.73));let x=g?25:16;for(let p=0;p<x;p++){let _=(p+.11)*Dt/x,v=X(_),y=D(_),b=v*78+34+13*D(p*3.3),M=(A,w,S,C,R=C)=>[D(_+S)*A,w,X(_+S)*A-8,C,R],T=Ie(p%4?c:u,.97+.46*l());if(f||g){let A=g&&v<.54,w=[M(84,159,.16,29),M(142,106,.04,30),M(146,b,0,20)];if(A){for(let S=1;S<6;S++)w.push(M(167+8*D(S*2),b-S*(39+p%3*5),-.05+.05*D(S*1.6),S===5?8:17));p%3===0&&$(o,Sn,...w[6].slice(0,3),18,10,17)}h(w,T,[y,0,v])}else if(d)h([M(16,156+D(5*_)*7,.18,31),M(111,132+X(_*3)*11,.09,39),M(144,b+17,0,30),M(125,b-34,-.04,6)],T,[y,0,v]);else if(v<.65){let A=m?-169:-63,w=38+l()*21;h([M(99,138,-.14,45),M(142,119,.03,w),M(175,b+60,.088,w*.94),M(m?172:166,b+22,-.036,w*.76),M(m?154:153,b+A+(m?0:19*D(p*4.9)),-.192,24),M(m?181:171,b+A-19,-.33,5)],T,[y,0,v])}}if(f){$(o,c,0,165,-128,101,92,96,!0);for(let p=0;p<7;p++){let _=p*Dt/7;h([[28*D(_),133,-96+35*X(_),30],[74*D(_),157,-121+72*X(_),37],[57*D(_+.5),224,-147+62*X(_+.5),33],[0,237,-139,15]],Ie(c,1+.28*(p%2)))}Ue(o,Sn,[[118,91,79,0,-106],[135,87,77,0,-116]])}if(s===0||m){let p=[[[33,94,56,53],[-19,167,89,58],[-84,162,134,39],[-104,120,138,34],[-134,98,141,26],[-159,120,129,6]],[[-33,122,87,39],[16,134,98,29],[60,149,114,33],[112,182,84,39],[157,164,60,29],[144,126,59,10]],[[43,139,67,39],[81,132,120,32],[117,109,122,33],[135,64,92,21],[130,32,83,3]],[[9,128,13,45],[1,195,64,46],[-51,218,49,37],[-97,175,-16,21]],[[42,142,-4,37],[95,178,-19,46],[132,149,-63,40],[163,114,-61,8]],[[-35,149,-51,30],[-88,174,24,52],[-140,150,40,38],[-164,100,69,29],[-154,71,83,5]],[[-48,138,139,25],[-85,115,161,31],[-87,68,182,19],[-128,39,174,14],[-157,-22,178,11],[-138,-63,172,8],[-106,-51,171,3]],[[-132,93,73,15],[-210,99,130,26],[-232,42,139,16],[-209,22,148,11],[-189,43,142,4]]];for(let[_,v]of p.entries())h(v,Ie(_===1||_===5?u:c,_===6?.78:1.26));if(m||(h([[105,83,33,33],[159,87,65,34],[193,114,69,36],[237,100,57,24],[259,55,59,3]],Ie(c,1.12)),h([[112,30,-62,29],[182,20,-41,35],[206,57,-8,24],[191,81,7,4]],c),h([[-83,159,62,43],[-170,185,111,36],[-196,146,140,31],[-136,97,169,20],[-143,66,185,6]],Ie(c,1.32))),m)for(let _ of[-1,1])h([[_*148,57,47,26],[_*158,-12,91,31],[_*145,-95,109,23],[_*158,-152,73,14],[_*181,-164,67,3]],u)}}var Yf=new Map;function Zf(n,t,e){let i=[n,t,e].join("/");if(Yf.has(i))return Yf.get(i);let s=64,r=384,o=ke(842),a=[n,t].map(u=>new Vt(u).getRGB({},Je)),c=new Uint8Array(s*r*4);for(let u=0;u<r;u++)for(let d=0;d<s;d++){let f=d/s,m=(u-309)/48,g=Math.abs(f-.5)+Math.abs(m-.5),x=0;m>=0&&m<1?e==="diamonds"?x=g<.38?1:0:e==="borderedDiamonds"?x=m<.14||m>.86||g<.36?1:0:x=m>.82||f<.13||f<.77&&m<.18||f>.64&&f<.77&&m<.64||f>.28&&f<.7&&m>.45&&m<.64||f>.28&&f<.41&&m>.29&&m<.61?1:0:e==="band"&&(m<-.22&&m>-.43||m>1.17&&m<1.26)&&(x=1);let{r:p,g:_,b:v}=a[x],y=e==="borderedDiamonds"?255:255-o()*34-(u+d)%2*14;c.set([p*y,_*y,v*y,255],4*(u*s+d))}let l=new ns(c,s,r);l.colorSpace=Je,l.wrapS=es,l.generateMipmaps=!0,l.magFilter=An,l.minFilter=Ti,l.needsUpdate=!0;let h=new ei({map:l,vertexColors:!0,roughness:.98,flatShading:e==="key"||e==="band",side:we});return Yf.set(i,h),h}function ag(n,t,e,i,s,r,o){let a=[],c=[],l=[],h=[];i.forEach((g,x)=>{for(let p=0;p<=e;p++){let[_,v,y,b]=o(p/e,g);if(a.push(_,v,y),c.push(b,b,b),l.push(p/e*r,g),x&&p){let M=x*(e+1)+p;h.push(M-e-2,M-1,M,M-e-2,M,M-e-1)}}});let u=new ve;u.setIndex(h);let d=new ne(a,3);d.setUsage(Il),u.setAttribute("position",d),u.setAttribute("color",new ne(c,3)),u.setAttribute("uv",new ne(l,2));let f=Mn(n,u,s);f.name=t;let m=d.array.slice();return u.computeBoundingSphere(),u.boundingSphere.radius+=.39,{pos:d,rest:m,refresh(){d.needsUpdate=!0,(!s.flatShading||!u.attributes.normal)&&u.computeVertexNormals()}}}var V0=n=>n*n*(3-2*n),og=n=>Math.sign(n)*Math.abs(n)**.79;function lg(n,{fit:t,colors:e,clothing:i}){let{hips:s,depth:r,waist:o,leg:a}=t,c=i.top==="bordered",l=c?.27:.216,h=[0,.095,.21,.33,.475,.62,.76,.88,1],{cloth:u,scarf:d}=e,f=c?"band":"key",m=[];function g(_){let v=_?Zf("#834326","#c08148","diamonds"):Zf(u,d,f),y=ag(n,_?"Apron":"Tunic hem",_?13:38,h,v,_?6:22,(b,M)=>{let T=_?(b-.5)*1.71:b*Dt,A=.052*D(9*T+2.31*M)+.028*X(6*T-M)+.024*D(15*T-M*3),w=1+A*(.62+.38*M),S=V0(co((M-.09)*1.83)),C=o*1.035+(s*.53+a*.111+.016-o*1.035)*S+.013*M,R=r*(.946+.352*M),U=w*(_?1.086:1);return[og(D(T))*C*U,.08-(l+.08)*M+.009*D(3*T+1)*M,og(X(T))*R*U,.53+.48*M+A*3.71]});m.push(y)}g(!1),i.top==="apron"&&g(!0);let x=NaN,p=NaN;return(_,v)=>{if(!(Math.abs(_-x)+Math.abs(v-p)<25e-5)){x=_,p=v;for(let y of m){let{rest:b,pos:M}=y;for(let T=0;T<b.length;T+=3){let A=b[T],w=b[T+1],S=b[T+2],C=S<0?-1:1,R=Math.max(0,C*_),U=Math.max(0,C*v),N=Math.max(R*V0(co(.84-A/(s*1.27))),U*V0(co(.84+A/(s*1.27)))),B=co((.056-w)/(.056+l)),k=D(N),Q=co(Math.abs(S)/r),O=k*B;M.array[T]=A*(1+.05*O),M.array[T+1]=w+O*Q*(.63*Math.abs(S)+.343*l*k),M.array[T+2]=S+C*(O*(.079+l*.73)+.089*Math.max(0,a-1)*k*V0(co((.069-w)/.057)))*Math.min(1,Math.abs(S)/(.54*r))}y.refresh()}}}}function cg(n,{fit:t,colors:e}){let{shoulder:i,depth:s}=t,r=Array.from({length:16},(c,l)=>l/15),o=Zf(e.scarf,e.cloth,"borderedDiamonds"),a=ag(n,"Mantle",36,r,o,16,(c,l)=>{let h=c*2-1,u=X(h*14+.48*D(l*3+h))+.34*D(24*h+l),d=1-Math.exp(-l*19),f=i*(.66+.18*d+.17*l)+.092*l;return[h*f,.639-l*(.834-.072*h*h)+.009*u*l,-s*(1.056+.234*d-.179*h*h)-.052*l-.019*u*d,.8+.16*u+.086*l]});return(c,l,h,u)=>{let{pos:d,rest:f}=a;for(let m=0;m<r.length;m++){let g=r[m],x=g*g,p=.085+.23*l+.21*h+.048*D(2.6*c-4*g)+.061*l*X(u*2-4*g);for(let _=0;_<=36;_++){let v=(m*37+_)*3,y=D(c*3+_*.34-g*4);d.array[v]=f[v]+x*(.031*D(c*1.77-g*4)+l*.056*D(u-3*g)),d.array[v+1]=f[v+1]+x*(p*p*.56+.012*y),d.array[v+2]=f[v+2]-x*(p+.039*y)}}a.refresh()}}function Bb(n,{fit:t}){let{waist:e,depth:i}=t;Ue(n,Gi,[[.066,e*1.108,i*1.031,0,0,.7],[.078,e*1.124,i*1.05],[.125,e*1.114,i*1.041],[.134,e*1.095,i*1.041,0,0,1.3]],18);let s=z(n,-.012,.099,i*1.066,-.054);s.scale.setScalar(.834);for(let r of[-1,1])V(s,Sn,0,r*.029,0,.092,.011,.012),V(s,Sn,r*.042,0,0,.012,.059,.012),V(s,r>0?Ds:Un,r*.071,0,-.009,.01,.062,.019);V(s,Ds,.024,0,.009,.044,.007,.008);for(let r=0;r<3;r++){let o=.46+.122*r;$(n,Sn,D(o)*e*1.124,.106,X(o)*i*1.055,.0058)}}function Ob(n,{fit:t,look:e}){let{waist:i,shoulder:s,depth:r}=t,o=i+.054,a=r*.741;for(let l of[-1,1]){let h=e.form&&l>0?.035:0,u=[[-s*.679,.59,r*.756],[-s*.51,.452,r*.994+h],[-s*.21,.361,r*1.14+h],[-.003,.298,r*1.15+h*.48],[i*.41,.223,r*1.126],[i*.748,.163,r*1.055],...l>0?[[o-.026,.122,a+.019],[o+.009,.087,a+.014]]:[[i*.952,.128,r*.58],[i*1.104,.108,r*.29],[i*1.122,.097,-r*.17],[o-.012,.074,-a+.032]]];ks(n,Un,u.map(([d,f,m],g)=>[-1,-.84,.84,1].map((x,p)=>[d+x*(g>5?.009:.021)*t.arm**.32,f+x*(g>5?.021:.014)*t.arm**.32,(m+(p===1||p===2?.017:.014)-(l<0?.019:0))*l,[.41,.94,.76,.35][p]])))}let c=z(n,o,-.007,a,1.196);c.rotation.z=.19,c.scale.set(.744*t.arm**.37,1.072,.75*t.arm**.44);for(let l=-4;l<=4;l++)V(c,Ie(Un,1.71),l*.021,.011,.077-.017*Math.abs(l/4)**1.7,.009,.003,.004);for(let l of[-.024,.024])V(c,Sn,l,.119,.034,.005,.055,.008);for(let l of[.092,.147])V(c,Ds,0,l,.034,.051,.006,.008);V(c,Un,0,.12,.027,.043,.062,.014),c.rotation.x=-.066,Ue(c,Gi,[[-.104,.086,.038],[-.087,.121,.057],[.058,.117,.057],[.089,.105,.041]],10),Ue(c,Un,[[-.013,.106,.048,0,.021,.7],[.012,.125,.057,0,.019],[.084,.121,.055,0,.016,1.12],[.101,.104,.044,0,.004]],10),V(c,Gi,0,-.019,.076,.041,.11,.014),V(c,Sn,0,-.026,.084,.038,.031,.009),V(c,Ds,0,-.023,.088,.025,.014,.006);for(let l of[-1,1])$(c,Sn,l*.089,.017,.058,.006)}function zb(n,{colors:t,fit:e,look:i,clothing:s}){let{cloth:r,skin:o}=t,{arm:a,waist:c,shoulder:l,depth:h,neck:u}=e;if(Ue(n,r,[[.081,c*.98,h*.964,0,0,.64],[.125,c*1.072,h*1.032,0,0,.66],[.158,c*1.18,h*1.11,0,0,1.045],[.198,c*1.092,h*1.074],[.248,c*1.039,h*1.035],[.341,l*.918,h*1.099,0,.01],[.424,l,h*1.126,0,i.form?.028:.008],[.512,l*1.036,h],[.572,l*.886,h*.836,0,-.003,.9],s.neck?[.612,.107,.101,0,-.002,.74]:[.608,.104*e.head,.09*e.head,0,-.006,.8]],18,([d,f,m,g],x,p,_)=>{let v=[0,0,1,.882,.81,.54,.36,.23,.3,0][p],y=D(7*x+p*1.12)*.084+D(5*x-p*.42)*.066;return[d*(1+v*y),f+v*(D(x*3+p)*.026+X(x*5)*.016),m*(1+v*y),g*(1+v*y*2.82)*(p===7?.7:p===6?.86:1)]}),Ue(n,o,[[.537,.102,.098,0,0,.71],[.608,.106*e.head,.092*e.head,0,-.006,.86],[.65+u,.085*e.head,.085*e.head,-.014,.013,.56],[.705+u,.08*e.head,.085*e.head,-.014,.014,.51]],12,([d,f,m,g],x,p)=>[d,f,m,g*(.91+.14*X(4*x+p*.65))]),s.top==="apron"){let d=[[.086,c*.854,h*1.047],[.154,c*.921,h*1.117],[.251,c*.866,h*1.183],[.435,l*.55,h*1.157],[.473,l*.49,h*1.136]];ks(n,Un,d.map(([f,m,g])=>[-1,-.54,0,.54,1].map(x=>[x*m,f,g*(1-.285*x*x)+(f<.2?.006:i.form?.042:.014)])));for(let f of[-1,1])Me(n,Gi,[[f*l*.475,.426,h*1.022+(i.form?.044:.018),.021,.009],[f*l*.52,.515,h*.935,.021,.008],[f*l*.55,.573,h*.71,.021,.008],[f*l*.56,.604,0,.021,.009],[f*l*.55,.573,-h*.75,.021,.009],[f*l*.52,.51,-h*.93,.021,.009],[f*l*.503,.404,-h*1.026,.021,.009],[f*c*.651,.251,-h*.91,.021,.009],[f*c*.722,.108,-h*.847,.021,.009]]),$(n,Sn,f*l*.375,.447,h*.977+(i.form?.048:.029),.009)}}function Vb(n,{fit:t,colors:e,clothing:i}){let{shoulder:s,depth:r}=t,{scarf:o}=e;Ue(n,Ie(o,.92),[[.518,s*.79,r*1.07,0,-.015,.52],[.565,s*.941,r*1.194,0,-.012,.87],[.617,s*.901,r*1.183,0,-.015,.93],[.641,s*.74,r*1.052,0,-.006,1.06],[.642,.089*t.head,.094*t.head,0,-.002,.81]],20,([u,d,f,m],g,x)=>[u,d-.021*X(g)+.009*D(3*g+x*.5),f,m]);let a=i.neck==="sash"?.62:1,c=[[.63,.063,.01,.5],[.88,.153,.022,.61],[1,.169,.018,.74],[1.04,.133,.02,1.11],[.989,.109,.003,.86],[.968,.116,-.031,.52],[1.017,.079,-.04,.93],[.936,.049,-.04,1.16],[.834,.045,-.023,.82],[.821,.023,.018,.92],[.776,.005,.018,1.17],[.69,.003,.01,.79],[0,.032,0,.49],[0,.086,0,.47]].map(([u,d,f,m],g)=>Array.from({length:24},(x,p)=>{let _=p*Dt/24,v=D(_),y=X(_),b=Math.max(0,y),M=Math.max(0,-y),T=D(5*_+g*.31)*.029+.032*X(3*_+g*.5),A=u*(1+T),S=.642+.041*v**6+.046*M+.014*D(3*_+.25)+.009*X(6*_)+f*v*b*1.43-d*a*(.376+.82*b**3),C=u?s*A*1.067:t.head*.078,R=u?r*A*(1.364+.063*b):t.head*.079;return[v*C,S,y*R,m*(.938+T*2)]}));if(Wi(n,o,[...c,c[0]],{cap:!1}),i.neck==="shawl")for(let u of[-1,1])ks(n,Ie(o,u===1?.96:.68),[0,.17,.45,.78,1].map(d=>[-1,-.64,-.21,.25,.74,1].map((f,m)=>[s*(.731+d*.209)+(.009+.056*d)*f+u*.022*d,.563-d*(u===1?.185:.231)+.008*f,r*(1.024-.134*d)+.003+.063*Math.min(1,3*d)+d*(u*.018+.025*X(6*f+.91*d)),[.73,1.09,.9,.64,.96,.77][m]])));let l=z(n,s*.754,.563,r*1.082+.037,.747);$(n,Ie(o,.844),s*.674,.567,r*.924,.053,.045,.039,!0);let h=Qt(s/.29,.78,1.17);l.scale.set(h,h,h*.72),l.rotation.x=-.245,$(l,Gi,0,0,0,.054,.057,.024,!0),$(l,Sn,0,0,.008,.049,.052,.025,!0),$(l,Ds,-.004,.004,.018,.039,.041,.022,!0),$(l,Sn,-.004,.002,.021,.033,.035,.022,!0);for(let u=0;u<10;u++)$(l,Ds,.024*D(u*Dt/10),.024*X(u*Dt/10),.037,.003)}function hg(n,t){let{clothing:e,colors:i,fit:s}=t;if(ii(n,e.top,o=>{zb(o,t),Bb(o,t),e.bag&&Ob(o,t),e.neck&&Vb(o,t)}),e.neck==="mantle")return cg(n,t);if(!e.neck)return()=>{};let r=z(n,s.shoulder*.55,.617,-s.depth*.99);return ii(r,"Scarf ends",o=>{for(let a of[1,-1]){let c=[0,.22,.63,.87,1].map(l=>[-1,-.64,-.18,.27,.74,1].map((h,u)=>[(.045+.013*l)*h-.057*l+a*.017*l,-l*(a===1?.224:.183)-.022*h*l,-.008-.082*l+.019*X(h*6+l)+a*.012,u%2?.81:1]));ks(o,Ie(i.scarf,a>0?.71:1.04),c)}}),(o,a,c,l,h)=>{r.rotation.x=.068+.159*a+.241*c+.044*D(o*3.2+l)*(.45+.55*a),r.rotation.z=.044*h*a}}function Ws(n,t={},{ground:e=!0,motion:i={}}={}){let s=S1(t),{fit:r}=s,o=z(n),a=z(o),c=z(a),l=z(c);a.scale.setScalar(r.height),l.scale.y=r.torso;let h=z(l,-.014,.626+r.neck+.148*r.head,.031);h.scale.y=r.cranium;let u=z(h);u.name="Lids",h.name="Head",h.userData.unit=r.head*.001,ii(h,"Portrait",p=>{sg(p,s,u),rg(p,s)}),Ot(u);let d=hg(l,s),f=lg(c,s),m=[-1,1].map(p=>qm(l,p,s)),g=[-1,1].map(p=>Ym(c,p,s));e&&as(o,0,.018,0,1.032,.559);let x=Km({pelvis:c,torso:l,head:h,eyes:u,arms:m,legs:g,drape:f,tail:d,fit:r},i);return x(0,0),{root:o,motion:i,rig:{arms:m,legs:g,drape:f,torso:l,head:h,pelvis:c,fit:r},animate(...p){for(let _ of m)_.relax();x(...p)},angle(p){ig({arms:m,torso:l,head:h},p)},grip(p,_,v){return m[p==="left"?1:0].grip(_,v)},carryTorch(p,_=St(0,1,0)){let{joint:v,fore:y}=m[1];return v.rotation.set(-.37+.025*Math.sin(p*3.12),-.23,.44),y.rotation.set(-1.72+.032*Math.cos(p*2.71),.07,.05),m[1].grip(_,.043)},reachForward(p){for(let{a:_,joint:v,fore:y,wrist:b}of m)v.rotation.x=-.5*p,v.rotation.z=_*(.12-.36*p),y.rotation.x=-.32-.87*p,b.rotation.z=_*1.3*p},coverEars(p){for(let{a:_,joint:v,fore:y,wrist:b}of m){let M=St(0,-1,0),T=v.quaternion.clone(),A=T.clone().setFromUnitVectors(M,St(.165*_,-.022,.27).normalize()),w=T.clone().setFromUnitVectors(M,St(-.174*_,.174,-.173).normalize()),S=T.clone().setFromUnitVectors(M,St(-.29*_,.87,-.36).normalize());v.quaternion.slerp(A,p),y.quaternion.slerp(A.invert().multiply(w),p),b.quaternion.slerp(w.invert().multiply(S),p)}},height:r.height*(.92+l.scale.y*(h.position.y+r.head*.239)),sockets:{head:h,torso:l,pelvis:c,rightHand:m[0].wrist,leftHand:m[1].wrist,rightFoot:g[0].foot,leftFoot:g[1].foot}}}function ug(){let n=new Ts,t=new Es(-1,1,1,-1,.1,25),e=document.createElement("canvas");e.width=e.height=768;let i=e.getContext("2d"),s=i.createRadialGradient(301,270,19,330,328,612);s.addColorStop(0,"#f6e2d1"),s.addColorStop(.67,"#e5cab6"),s.addColorStop(1,"#c59e89"),i.fillStyle=s,i.fillRect(0,0,768,768),n.background=new En(e),n.background.colorSpace=Je;let r=new zi("#fff0da",2.84);r.position.set(2.37,5.3,5.4),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-2.65,right:2.65,top:2.6,bottom:-2,near:1,far:15}),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-26e-5,r.shadow.normalBias=.0045;let o=new zi("#ffd39e",2.41);o.position.set(-3,4,-4),n.add(r,o,new As("#f8f5ff","#f1b891",1.61));let a=new me(new cn(16,16),new vl({opacity:.222,color:"#744b32",depthWrite:!1}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,n.add(a);let c=1,l=new me(new Oi(.439,.467,64),new Ae({color:11032366,side:we}));l.rotation.x=-Math.PI/2,l.scale.y=1.36,n.add(l);let h=1.29;function u(f){let m=t.left+f/innerWidth*(t.right-t.left),g=1+Math.round(m/h);if(g>=0&&g<=2)return g}function d(f,m,g,x,p){l.visible=p!==void 0,l.visible&&l.position.set((p-1)*h,.009,0);let _=innerWidth,v=innerHeight,y=document.getElementById("editor").getBoundingClientRect(),b=y.width>_*.74?_:y.left,M=document.getElementById("preview").getBoundingClientRect().top;c+=(1-Math.exp(-18*x))*(g-c);let T=Math.min(M/(m+.263),b/(l.visible?4.05:1.84))/c,A=Qt(1-c,0,.74)*m*.522,w=m*.5+A;t.left=-.5*b/T,t.right=t.left+_/T,t.top=M*.5/T,t.bottom=t.top-v/T,t.position.set(0,w+.478,6),t.lookAt(St(0,w,0)),t.updateProjectionMatrix(),f.render(n,t)}return{scene:n,render:d,spacing:h,pickBuild:u}}function Hb(n){let t=z(n);$(t,"#efefdb",0,0,0,.09,.085,.256),$(t,"#fff7da",0,.072,.18,.068),ft(t,"#f8b643",[0,.053,.215],[0,.045,.339],.036,.005,5),Jt(t,"#e5eee8",[[0,0,-.12],[-.11,.024,-.374],[.106,.035,-.374]]),Ot(t);let e=[-1,1].map(i=>{let s=z(t);return Jt(s,"#e9e4ce",[[0,0,.141],[i*.35,.095,.06],[0,0,-.107],[i*.35,.095,.06],[i*.32,.057,-.123],[0,0,-.107]]),Jt(s,"#37464a",[[i*.35,.095,.06],[i*.65,.036,-.237],[i*.32,.057,-.123]]),Ot(s),s});return(i,s,r,o,a,c)=>{t.position.set(s,r,o),t.rotation.set(0,a,c,"YXZ");let l=.54*D(i*8.83)*Math.max(0,D(i*1.48))**2;e[0].rotation.z=-l,e[1].rotation.z=l}}function Gb(n,t){let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d"),s=i.createRadialGradient(32,32,1,32,32,31);s.addColorStop(0,"#fff"),s.addColorStop(1,"#fff0"),i.fillStyle=s,i.fillRect(0,0,64,64);let r=new ve,o=[[41,3,-11.92],[44.12,1.38,-5.76],[95,Oe(95,35.81)+.46,35.81],[3,Oe(3,-50)+10.22,-50]],a=new Qe(new Float32Array(o.length*12*3),3);r.setAttribute("position",a);let c=new Qe(new Float32Array(a.count),1);r.setAttribute("density",c);let l=new jr({color:"#e5dfd1",map:new En(e),transparent:!0,size:1.69,depthWrite:!1});l.onBeforeCompile=u=>{u.vertexShader=`attribute float density; varying float fade;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 fade=density;`),u.fragmentShader=`varying float fade;
`+u.fragmentShader.replace("#include <map_particle_fragment>",`#include <map_particle_fragment>
 diffuseColor.a*=fade;`)};let h=new hr(r,l);return h.frustumCulled=!1,n.add(h),u=>{l.opacity=1-t.value*.73;for(let[d,[f,m,g]]of o.entries())for(let x=0;x<12;x++){let p=(x/12+u*.257)%1;a.setXYZ(d*12+x,f+p*p*2.89+.22*D(x+u*2)*p,m+p*3.19,g+.54*p+.19*X(x+u*1.43)*p),c.setX(d*12+x,.29*D(p*3.14)*(1-p))}a.needsUpdate=c.needsUpdate=!0}}function fg(n,t){let e=Gb(n,t),i=Array.from({length:9},()=>Hb(n)),s=ke(445),r=new ve,o=[];for(let h=0;h<210;h++)o.push(s()*25,s()*4,s()*25);r.setAttribute("position",new ne(o,3));let a=new hr(r,new jr({color:"#ffeb97",onBeforeCompile(h){h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=1.-smoothstep(.065,.49,length(gl_PointCoord-.5));`)},size:.038,transparent:!0,opacity:.68,depthWrite:!1}));n.add(a);let c=new bn({uniforms:{night:t},side:Cn,depthWrite:!1,vertexShader:`varying vec3 direction;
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
     }`}),l=Mn(n,new Qr(66,32,16),c);return l.castShadow=l.receiveShadow=!1,l.renderOrder=100,l.frustumCulled=!1,(h,u)=>{Ul.value=h,l.position.copy(u),e(h),a.material.opacity=.68+.28*t.value,a.material.size=.052+.036*t.value;let d=r.attributes.position;for(let f=0;f<d.count;f++){let m=f*3,g=(v,y)=>v-25*Math.round((v-y)/25),x=g(o[m]+.64*h+.27*D(h+f),u.x),p=g(o[m+2]+.17*h+.23*X(f*.48+h),u.z),_=Oe(x,p)+o[m+1]+D(f+h)*.24;d.setXYZ(f,x,x>46||Math.abs(p)>22?_:-4,p)}d.needsUpdate=!0,a.frustumCulled=!1;for(let f=0;f<i.length;f++){let m=h*(.22+.014*f)+f*1.8,g=-6+X(m)*(9+f%3),x=(f<4?0:f<7?-39:39)+D(m)*13;i[f](h+4*f,g,4.51+t.value*18+.61*(f%4)+1.26*X(m*2),x,Math.atan2(-D(m)*(9+f%3),X(m)*13),.24+.09*D(m*3))}}}var sc={Kore:{speed:1.24,stops:[[1.82,8.97,.3,1.55],[-2.62,8.93,3.2,-1.38],[-1.34,5.62,2.2,-2.69],[2.17,4.11,1.2,0],[5.97,9.31,3.7,0]]},Doros:{speed:1.31,stops:[[4.11,-2.38,2.1,-1.94],[.88,-.63,1,-1.37],[-1.43,.16,4.1,-.96],[.68,-1.53,1.54,.78]]},Phaon:{speed:1.47,stops:[[9.21,1.28,.2,1.57],[13.34,2.36,.46,1.31],[19.73,1.74,2.23,2.67],[24.58,5.23,.4,0],[21.7,10.39,5,0],[22.79,1.02,.7,-1.56],[15.42,2.41,.4,-1.6]]},Cleo:{speed:1.21,stops:[[41.26,-8.62,3.4,Math.PI],[41.89,-5.69,2.7,1.5],[37.08,-3.44,1,-1.2],[37.63,-8.31,3.1,2.71]]},Simo:{speed:1.54,stops:[[36.1,5.32,.8,Math.PI],[36.54,-1.07,1,1.54],[44.43,1.5,3.17,1.4],[37.18,2.24,.8,0],[38.74,9.91,5.8,.82]]},Lydos:{speed:1.28,stops:[[11,-32,1.23,.62],[16.2,-30.58,4.7,0],[21,-34.92,.5,1.24],[30,-36.52,3.14,1.57],[19.3,-33.47,1.07,-1.67]]},Thessa:{speed:1.16,stops:[[47.61,13.6,2.51,1.52],[48.62,6.27,.88,1.46],[57.71,6.17,.4,0],[58.66,14.32,4.19,-1.67],[57.31,24.08,2.95,-1.34],[50.07,23.17,1.33,Math.PI]]},Melas:{speed:1.42,stops:[[66.7,-28,1.48,1.48],[82.32,-27.96,3.1,1.91],[87.56,-31.69,2.91,Math.PI],[82.53,-27.63,.35,-1.58]]},Tima:{speed:1.39,stops:[[33.67,32,.41,-1.57],[22.3,33.01,2.7,0],[17.57,36.16,2.3,-1],[24.12,42.26,.62,1.57],[38.14,43.71,4.9,.22]]}},cs=([n,t],[e,i])=>Math.hypot(e-n,i-t),Da=([n,t],[e,i],s)=>[n+s*(e-n),t+s*(i-t)];function dg(n,t){let e=[t[0]];for(let s=1;s<t.length-1;s++){let r=t[s-1],o=t[s],a=t[s+1],c=cs(r,o),l=cs(o,a),h=Math.min(.78,.41*c,.41*l);if(h<.05){e.push(o);continue}let u=Da(o,r,h/c),d=Da(o,a,h/l),f=[u];for(let m=1;m<=6;m++){let g=m/6;f.push(Da(Da(u,o,g),Da(o,d,g),g))}f.every((m,g)=>n.clear(g?f[g-1]:e.at(-1),m))&&n.clear(d,a)?e.push(...f):e.push(o)}e.push(t.at(-1));let i=[0];for(let s=1;s<e.length;s++)i.push(i[s-1]+cs(e[s-1],e[s]));return{length:i.at(-1),at(s){for(let r=1;r<e.length;r++)if(i[r]>s)return Da(e[r-1],e[r],(s-i[r-1])/(i[r]-i[r-1]));return e.at(-1)}}}function Wb(n,t,e,i){let s=cs(t,e);if(s<.86||s>2.32||cs(i,e)<1.3)return;let r=(e[0]-t[0])/s,o=(e[1]-t[1])/s,c=(i[0]-t[0])*o-(i[1]-t[1])*r<0?-1:1;for(let l of[c,-c]){let h=g=>[e[0]+r*g+l*o*1.04,e[1]+o*g-l*r*1.04],u=h(-.54),d=h(.62);if(!n.clear(t,u)||!n.clear(u,d)||!n.clear(d,i))continue;let f=dg(n,[t.slice(),u,d,i]),m=!0;for(let g=0;g<=f.length;g+=.071)if(cs(f.at(g),e)<.88){m=!1;break}if(m)return f}}function pg(n,{stops:t,speed:e}){let i=t.map(([l,h],u)=>{let[d,f]=t[(u+1)%t.length];return dg(n,[[l,h],...n.route([l,h],[d,f])])}),s=0,r=0,o=t[0][2],a=0,c=null;return(l,h,u,d)=>{let f=l.point,m=l.root.rotation.y;if(d)return a=0,[0,m];let g=c??i[s],x=[u.x,u.z],p=cs(x,f);!c&&o<=0&&p<2.32&&cs(x,g.at(r+p))<.82&&(c=Wb(n,f,x,g.at(g.length)),c&&(g=c,r=0));let v=(A=>{let[w,S]=g.at(r+A);return Math.atan2(w-f[0],S-f[1])})(.42);if(o>0)return o-=h,[0,o<.235?v:t[s][3]];let y=g.length-r,b=Fn(m,v);a=Math.min(e,a+h*2.83,Math.sqrt(4.2*y));let M=Math.min(y,a*h*Math.max(0,Math.cos(b))),T=g.at(r+M);return cs(x,T)<.805&&cs(x,T)<p?(a=0,[0,Math.atan2(u.x-f[0],u.z-f[1])]):(r+=M,f[0]=T[0],f[1]=T[1],y-M<1e-6&&(c=null,r=a=0,s=(s+1)%t.length,o=t[s][2]),[M,v])}}var mg="#32303a",H0="#9e422d",_o="#f0d19b";function gg(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t;let s=i.getContext("2d");e(s);let r=new En(i);return r.colorSpace=Je,r.anisotropy=4,new ei({map:r,transparent:!0,roughness:1,depthWrite:!1})}function Xb(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,1),n.fillStyle=mg,n.strokeStyle=mg,n.lineWidth=10,n.lineCap="round";let s=new Path2D("M -9 -55 L 13 -55 L 8 -15 L 26 8 L -21 8 L -8 -15 Z M -9 -54 L -6 -69 L 4 -69 L 4 -54 M -11 -68 Q -14 -86 9 -83 L 15 -71 L 11 -71 L 10 -64 Z");n.fill(s),n.stroke(new Path2D("M -8 5 L -18 35 L -39 54 L -32 56 M 11 4 L 29 22 L 27 56 L 36 56 M -6 -48 L -29 -37 L -33 -69 M 6 -48 L 31 -30 L 46 -50")),n.fill(new Path2D("M 35 -70 L 35 -64 Q 8 -63 39 -25 L 33 -22 L 55 -22 L 49 -25 Q 80 -63 53 -64 L 53 -70 Z")),n.strokeStyle=_o,n.lineWidth=2,n.stroke(new Path2D("M -18 3 L 20 3 M 31 -49 L 58 -49 M 5 -75 L 8 -75")),n.restore()}function xg(n,t,e,i,s){let r=gg(1024,256,o=>{o.fillStyle=H0,o.fillRect(0,208,1024,46),o.fillStyle=_o;for(let a=0;a<20;a++)o.save(),o.translate(a*52,212),o.fill(new Path2D("M0 0 H47 V36 H12 V14 H31 V22 H21 V28 H38 V8 H7 V36 H0 Z")),o.restore();for(let a=0;a<7;a++)Xb(o,64+a*146,123,a<4?1:-1)});Mn(n,new cn(s,s/4),r,t,e,i).castShadow=!1}function yg(n,t,e){let i=gg(768,768,r=>{r.translate(384,384);let o=(c,l)=>{r.fillStyle=l,r.beginPath(),r.arc(0,0,c,0,Dt),r.fill()};o(382,H0),o(373,_o),o(364,H0),o(293,_o),o(281,H0),o(274,_o),r.fillStyle=_o;for(let c=0;c<28;c++)r.rotate(Dt/28),r.fill(new Path2D("M -35 302 H 34 V 355 H -16 V 322 H 9 V 333 H -5 V 344 H 22 V 313 H -24 V 355 H -35 Z"));for(let c=0;c<2;c++)r.rotate(xt),r.fillStyle="#344256",r.fill(new Path2D("M -203 10 Q -137 -54 -70 -68 Q 30 -113 95 -58 L 147 -91 L 128 -51 Q 168 -47 217 40 Q 158 -8 66 -9 Q 49 25 2 34 L 17 -5 Q -70 7 -124 7 L -168 3 L -201 21 Z M 187 16 Q 230 -5 246 14 L 213 35 L 207 78 L 182 42 Z")),r.fillStyle=_o,r.fillRect(-137,-18,9,8),r.translate(0,116);r.resetTransform();let a=ke(53);for(let c=0;c<768;c+=8)for(let l=0;l<768;l+=8)r.fillStyle=a()>.5?"#ffffff14":"#602b0619",r.fillRect(c,l,8,8),r.fillStyle="#9e83665c",r.fillRect(c,l,1,8),r.fillRect(c,l,8,1)}),s=Mn(n,new Jr(1.88,72),i,t,.011,e);return s.rotation.x=-xt/2,s.castShadow=!1,s}function rc(n){let t=ke(),e=new Uint8Array(256*256);for(let s=0;s<e.length;s++)e[s]=t()*255;let i=new ns(e,256,256,ca);i.magFilter=An,i.minFilter=Gu,i.generateMipmaps=!0,i.wrapS=i.wrapT=es,i.needsUpdate=!0,n.onBeforeCompile=s=>{s.uniforms.sand={value:i},s.uniforms.weather=Ul,s.vertexShader=`varying vec3 local; varying vec3 worldAt; varying vec3 facet;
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
 diffuseColor.rgb*=(.862+freckles)*(1.-vec3(.139,.109,.067)*smoothstep(.51,.93,cover));`)}}var _g=Ol.flatMap((n,t)=>n.slice(1).map(([e,i],s)=>{let[r,o]=n[s],a=e-r,c=i-o;return{x:r,z:o,a,b:c,len:a*a+c*c,r:t<4?1.47:1}}));function Mo(n,t){let e=20;for(let i of _g){let s=n-i.x,r=t-i.z;if(Math.abs(s)>Math.abs(i.a)+e+2||Math.abs(r)>Math.abs(i.b)+e+2)continue;let o=Qt((s*i.a+r*i.b)/i.len,0,1);e=Math.min(e,Math.hypot(s-o*i.a,r-o*i.b)-i.r)}return e}var oc=(n,t,e)=>Object.values(Rf).some(([i,s,r])=>Math.hypot(i-n,s-t)<r+e),vo=-10,bo=-80,ka=136,Ua=160;function qb(n){let t=document.createElement("canvas"),e=16;t.width=ka*e,t.height=Ua*e;let i=t.getContext("2d",{willReadFrequently:!0}),s=ke(3929);i.scale(e,e),i.translate(-vo,-bo);function r(c,l,h,u){let d=i.createRadialGradient(c,l,0,c,l,h);d.addColorStop(0,u),d.addColorStop(.44,u+"aa"),d.addColorStop(1,u+"00"),i.fillStyle=d,i.fillRect(c-h,l-h,2*h,2*h)}i.fillStyle="#afaa5d",i.fillRect(vo,bo,ka,Ua);for(let c=0;c<5200;c++){let l=vo+ka*s(),h=bo+Ua*s(),u=s()+.16*X(l*.31)+.19*D(h*.24+l*.32),d=l<3?"#d6b175":l>87&&h>-17&&h<25?"#b9a07b":h<-36&&l>25&&l<71?"#76844c":Math.abs(l-75)<8?"#899c49":u<.36?"#9da355":u<.73?"#b9af60":"#cbaf67";r(l,h,.7+4*s(),d)}for(let[c,l,h]of Object.values(Rf))r(c,l,h+1.3,"#c5a265");for(let[c,l,h,u]of zl){i.fillStyle="#bc8f48",i.fillRect(c-h/2,l-u/2,h,u),i.fillStyle="#977039";for(let d=0;d<h;d+=.32)i.fillRect(c-h/2+d,l-u/2,.064,u)}for(let[c,l,h]of ba)i.fillStyle="#a57b44",i.fillRect(c-.48,l-h/2,.96,h),i.fillStyle="#98713d",i.fillRect(c-.22,l-h/2,.44,h);i.lineCap=i.lineJoin="round";for(let[c,l]of[[1.25,"#b6985f55"],[.68,"#caa86abf"],[.16,"#d5b278"],[-.42,"#dec08b"]])for(let[h,[u,...d]]of Ol.entries()){i.strokeStyle=l,i.lineWidth=(h<4?2.94:2)+c,i.beginPath(),i.moveTo(...u);for(let f of d)i.lineTo(...f);i.stroke()}for(let{x:c,z:l,a:h,b:u,r:d,len:f}of _g){i.save(),i.translate(c,l),i.rotate(Math.atan2(u,h));for(let m=0;m<Math.sqrt(f)*29;m++){let g=s()*Math.sqrt(f),x=(s()-.5)*2*d;i.fillStyle=m%3?"#8a5e363b":"#f8dfb78d",i.fillRect(g,x,.046+s()**3*.283,.045+s()*.05)}i.restore()}for(let c=0;c<52500;c++){let l=vo+ka*s(),h=bo+Ua*s();i.fillStyle=c%3?"#77522c27":"#ffedb74a",i.beginPath(),i.ellipse(l,h,.042+.137*s(),.03+.07*s(),s()*Dt,0,Dt),i.fill()}for(let[c,l,h,u]of n){i.save(),i.translate(c,l),i.scale(h,u);let d=i.createRadialGradient(0,0,0,0,0,1.56);d.addColorStop(0,"#442814c9"),d.addColorStop(.5,"#52352073"),d.addColorStop(1,"#52352000"),i.fillStyle=d,i.fillRect(-1.56,-1.56,3.12,3.12),i.restore()}let o=new En(t);o.colorSpace=Je,o.anisotropy=4;let a=new ei({map:o,roughness:1});return rc(a),a}function Yb(n,t){let e=qb(t),i=[];for(let s=vo;s<vo+ka;s+=16)for(let r=bo;r<bo+Ua;r+=16){let o=[],a=[],c=[];for(let u=0;u<=32;u++)for(let d=0;d<=32;d++){let f=s+d*.5,m=r+u*.5,g=Oe(f,m);if(f<Ze.west&&(g-=Math.min(2,(Ze.west-f)*(m>=Ze.north&&m<=Ze.south?3.2:1.5))),If(f,m)&&(g=Math.min(-.061,g)),o.push(f,g,m),a.push((f-vo)/ka,1-(m-bo)/Ua),!d||!u||Vl(f-.25,m-.25))continue;let x=u*33+d;c.push(x-34,x-1,x-33,x-1,x,x-33)}if(!c.length)continue;let l=new ve;l.setAttribute("position",new ne(o,3)),l.setAttribute("uv",new ne(a,2)),l.setIndex(c),l.computeVertexNormals();let h=Mn(n,l,e);h.castShadow=!1,i.push(h)}return i}function Zb(n,t){let e=ke(107),i=new Map,s=new ei({vertexColors:!0,side:we,roughness:.98});s.onBeforeCompile=a=>{a.uniforms.breeze=t,a.vertexShader=`uniform float breeze; attribute float tip;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     float gust=sin(position.x*.93+position.z*.57-breeze*1.76)+.47*sin(position.z*2.3-breeze*2.8);
     transformed.xz+=tip*vec2(.19,.07)*gust;
   `)};let r=["#7a8935","#a2aa45","#b9ba54","#d4be60","#cc9d44","#89934a","#fff1c1","#c74624","#cf924a","#869b49","#738038","#e8cc71","#ae8241"].map(a=>new Vt(a));function o(a,c,l,h,u,d=!1){let f=Math.floor(a/12)+32*Math.floor(c/12);i.has(f)||i.set(f,{p:[],c:[],t:[]});let{p:m,c:g,t:x}=i.get(f);function p(_,v,y,b,M,T){m.push(_,v,y),g.push(b.r*M,b.g*M,b.b*M),x.push(T)}for(let _=0;_<u;_++){let v=e()*Dt,y=l*e()*.86,b=l*(.53+e()*.67),M=.033+b*.079,T=a+y*X(v),A=c+y*D(v),w=Oe(T,A)-.021;if(Math.abs(T-We.x)<4.93&&We.crossings.some(B=>Math.abs(A-B)<2.31))continue;let S=M*X(v),C=M*D(v),R=r[h],U=T+.36*b*D(v),N=A-.36*b*X(v);if(p(T-S,w,A-C,R,.44,0),p(T+S,w,A+C,R,.55,0),p(U,w+b,N,R,1.29,b),d&&_%3===0){let B=r[d];for(let k of[-1,1])p(U,w+b-.02,N,B,.7,b),p(U+k*S*1.13,w+b+.045,N+k*C*1.13,B,1.2,b),p(U-C,w+b+.042,N+S,B,1,b)}}}for(let a=0;a<24700;a++){let c=-4+117*e(),l=-69+138*e();if(c<47&&l>-22.52&&l<20.54||vr(c,l)<3.1||Mo(c,l)<-.12||oc(c,l,-.57))continue;let h=Math.abs(c-We.x)<6,u=h||l<-36&&c>29,d=D(c*.63+l*.14)+D(l*.77-c*.39),f=(.14+.23*e())*(h?1.68:1),m=u?9+a%2:d<0?a%3:2+a%4;if(o(c,l,f,m,6+Math.floor(e()*5),a%7===0?6+a%3:!1),a%15===0&&Mo(c,l)>1)for(let g=0;g<6;g++){let x=Dt*e(),p=e()*.86;o(c+p*D(x),l+p*X(x),f*1.19,m,7,a%2?6:7)}}for(let[a,c,l,h]of zl)for(let u=0;u<l*h*21;u++)o(a+(e()-.5)*l,c+(e()-.5)*h,.73+e()*.29,u%3?11:12,5);for(let{p:a,c,t:l}of i.values()){let h=new ve;h.setAttribute("position",new ne(a,3)),h.setAttribute("color",new ne(c,3)),h.setAttribute("tip",new ne(l,1)),h.computeVertexNormals();let u=Mn(n,h,s);u.castShadow=!1}}function vg(n,t,e){let i={value:0},s=Yb(n,t);Zb(n,i);let r=W1(n,e);s.push(r);for(let o of We.crossings){let a=Mn(n,new cn(9.12,3.7),new Ae({visible:!1}),We.x,0,o);a.rotation.x=-Math.PI/2,a.castShadow=!1,s.push(a)}return{ground:s,update(o,a){i.value=o,r.material.uniforms.reflection.value=Math.min(1,Math.max(0,(a.x-41)/10)),r.material.uniforms.clock.value=o}}}function bg(n,t){let e=ke(82);function i(a,c){let l=[],h=[],u=[];for(let d=0;d<13;d++){let f=d*2.4,m=.15+e()*.51,g=m*D(f),x=m*X(f),p=.75-.72*m+e()*.14;$(a,d%2?"#637536":"#7a893c",g,p-.123,x,.39,.247,.364).rotation.y=f;for(let _=0;_<10;_++){let v=_*2.4+f,y=.38*e(),b=g+y*X(v),M=x+y*D(v),T=p+.074-y*.46,A=_%3?l:h,w=.12*D(v),S=.12*X(v);if(A.push([b,T-.08,M],[b+w,T+.129,M+S],[b-S,T+.08,M+w]),c&&_===0)for(let C=0;C<3;C++){let R=C*Dt/3;u.push([b,T+.079,M],[b+.142*D(R),T+.176,M+.142*X(R)],[b+.11*D(R+1.51),T+.163,M+.11*X(R+1.51)])}}}Jt(a,"#929e46",l),Jt(a,"#b4bb5f",h),c&&Jt(a,"#ffd79c",u)}let s=Array.from({length:4},(a,c)=>{let l=z(null);if(c<2)i(l,c===1);else if(c===2)for(let h=0;h<12;h++){let u=h*2.4,d=.12+e()*.51;$(l,h%3?"#aa8e6d":"#d2b590",D(u)*d,.024,X(u)*d,.068+e()*.14,.05+e()*.11,.117).rotation.y=u}else for(let h=0;h<19;h++){let u=h*2.4,d=.1+e()*.38,f=d*X(u),m=d*D(u),g=.59+e()*.48;Jt(l,h%2?"#839338":"#b1ae47",[[f-.049,-.08,m],[f+.062,-.08,m],[f*1.52,g,m*1.37]]),h%4===0&&(ft(l,"#8d8342",[f,0,m],[f,g,m],.021,.013,4),$(l,"#8b522b",f,g,m,.048,.123,.048))}return Ot(l).children[0]}),r=new Map,o=(a,c,l,h)=>{let u=a+4*(Math.floor(c/23)+16*Math.floor(l/23));r.has(u)||r.set(u,{i:a,items:[]});let d=new ge().makeRotationY(Dt*e()).scale(new H(h,h,h));r.get(u).items.push(d.setPosition(c,Oe(c,l),l))};for(let a=0;a<2500;a++){let c=-4+112*e(),l=e()*132-66;Vl(c,l)||vr(c,l)<4||Mo(c,l)<-.32||o(2,c,l,.39+e()*.64)}for(let[a,c,l]of[...t])if(!(l>2.3||e()>.67))for(let h=0;h<3;h++){let u=e()*Dt,d=.67+e()*1.04,f=a+d*D(u),m=c+d*X(u);if(Mo(f,m)<.68||oc(f,m,.69)||vr(f,m)<3.4||Vl(f,m))continue;let g=.39+e()*.62;o(h%2,f,m,g),t.push([f,m,g,g])}for(let a=0;a<300;a++){let c=e()*132-66,l=e()<.5?-1:1;if(We.crossings.some(u=>Math.abs(c-u)<2.84))continue;let h=75+.45*D(c*.36)+.32*X(c*.68)+l*(3.15+e()*.85);o(3,h,c,.53+e()*.74)}for(let{i:a,items:c}of r.values()){let l=s[a],h=new ml(l.geometry,l.material,c.length);c.forEach((u,d)=>h.setMatrixAt(d,u)),h.receiveShadow=!0,h.castShadow=a!==2,n.add(h)}}function Mg(n,t,{pot:e,crate:i}){let s=ke(779);n(94,-40,r=>{let o=Oe(94,-40);for(let a=-5;a<=5;a++)for(let c=-5;c<=5;c++){let l=94+a*.832,h=-40+c*.832;if(Math.hypot(a,c)>5.7||s()<.17)continue;let u=V(r,a%4&&c%4?"#c6ae88":"#b79070",l-94,Oe(l,h)-o-.061,h+40,.79,.156,.789);u.rotation.z=Oe(l+.5,h)-Oe(l-.5,h),u.rotation.x=Oe(l,h-.5)-Oe(l,h+.5),u.rotation.y=s()*.041}});for(let[r,o]of[[89.78,-45.2],[98,-36.27],[95,-46.48],[90,-36.58]])n(r,o,a=>{for(let c=0;c<5;c++)V(a,c%2?"#b69971":"#dac297",.65*s(),s()*.26,s()*.61,.62,.28,.48).rotation.set(.12,.49*c,.16)}),t.push([r+.31,o+.33,.93]);for(let[r,o]of[[51,-.8],[56.37,-25.24],[65.48,23.92],[7.64,30.8],[38.46,-33.03],[-.29,-26.38],[82.35,-25.79],[84.32,23.77]])n(r,o,a=>{nt(a,"#b69575",0,.11,0,.395,.5,.325,8),nt(a,"#ecd1a1",0,.734,0,.253,.96,.209,8),nt(a,"#52746a",0,1.18,0,.23,.13,.241,8),$(a,"#cb9242",0,1.32,0,.173,.167,.173);for(let c=0;c<4;c++)V(a,"#735232",0,.77-c*.072,.209,.16,.021,.043)},Math.atan2(14.5-r,-o)),t.push([r,o,.562]);for(let[r,o,a]of[[48.57,7.91,4],[43.16,25.48,3],[27.28,32.27,2],[40.63,32.98,4]])n(r,o,l=>{let h=Oe(r,o);for(let u=0;u<=a;u++){let d=u*1.74,f=Oe(r+d,o)-h;if(V(l,"#75432b",d,f+.387,0,.127,1.016,.14).rotation.z=s()*.076,u!==0)for(let m of[.33,.69])ft(l,"#ad7440",[d-1.74,Oe(r+d-1.74,o)-h+m,.037],[d,f+m,.031],.059,.05,5)}}),t.push([r+a*1.74/2,o,a*1.74/2+.28,.338]);for(let[r,o]of[[91.33,42],[98,44],[53.88,-44.12],[3.91,-53.54],[37.26,49.5],[18.34,-29.5],[98,18.88]])n(r,o,a=>{i(a,0,0,0),e(a,.63,0,.46,.281),e(a,.15,0,.693,.204)}),t.push([r+.26,o+.24,1,1])}var nn="#75452d",Zn="#ad7040",Ii="#e8b976",Rr="#987e63",cc="#ffe4b7",ri="#e8c397",Fa="#b34c31",jb="#43633b",lc="#305a6b",Na="#eba641";function Jb(n,t){let e="#754e39";tn(n,e,[[-.34,.38],[.52,.24],[2.04,.186,.159,.079],[3.59,.167,.13,-.165],[4,.116]],7);for(let i=0;i<9;i++){let s=i*2.399,r=1.55*(1-i/12),o=3.03+i*.189,a=r*X(s),c=r*D(s);ft(n,e,[0,o-.94,0],[a,o+.05,c],.106,.052,5),i<6&&ft(n,e,[0,.21,0],[.72*X(s),-.06,.72*D(s)],.14,.049,5);for(let l=0;l<4;l++){let h=a+.46*D(s+l*1.57),u=c+.46*X(s+l*1.57);$(n,l%2?"#335339":"#4b6939",h,o,u,.94,.61,.79).rotation.y=s,$(n,t()<.42?"#657d3d":"#788949",h,o+.31,u,.79,.48,.77).rotation.y=s}}}function Qb(n,t,e){for(let i of[-t/2,0,t/2])V(n,nn,i,.53,0,.106,1.68,.131),V(n,Zn,i,1.19,0,.118,.106,.774);for(let i of[.81,1.22])V(n,Zn,0,i,0,t,.059,.058);for(let i=0;i<t;i++){let s=z(n,-t/2+i+.5,0,0);Ee(s,nn,[[.08,-.36,.03],[-.12,.45,0],[.08,1,0],[.34,1.18,.03]],.068,.043,5);for(let r=0;r<14;r++){let o=r*2.39,a=.44*D(o),c=.35*X(o),l=1.23+e()*.21-.18*Math.abs(X(o));$(s,["#628131","#809536","#49682b","#99ab42"][r%4],a,l,c,.278,.097,.29).rotation.set(.44*X(o),o,.27*D(o))}for(let r of[-1,1])for(let o=0;o<8;o++)$(s,o%2?"#613969":"#50305c",r*.23+.095*D(o*2.4),.971-o*.045,r*.295+.091*X(o*2.4),.081-o*.0035)}}function $b(n,t){for(let e of[-1,1]){for(let i=0;i<6;i++)V(n,i%3?t:"#f7cc8d",e*.91,.991,(i-2.5)*.568,2.78,.054,.573).rotation.z=-e*.843;for(let i=-3;i<=3;i++)ft(n,i%3?t:Ii,[0,2.064,i*.568],[e*1.879,-.021,i*.568],.026,.037,5);for(let i of[-1,1]){let s=z(n,2.079*i,.044,e*2);nt(s,nn,0,0,0,.047,.38,.046,6),nt(s,Ii,0,.097,0,.063,.092,.061,6)}V(n,nn,0,.923,e*1.78,.082,2.44,.105);for(let i of[-1,1])ft(n,Ii,[0,2.09,e*1.72],[2.25*i,-.12,e*2.02],.027)}V(n,nn,0,2.09,0,.083,.105,4.07),Jt(n,t,[[-1.86,-.1,-1.711],[0,2.11,-1.711],[1.86,-.1,-1.711]]),V(n,"#775c45",0,.035,0,3.82,.217,3.58),Ar(n,-.68,1.69,.8)}var ac=6.12;function Sg(n,t){let e=t?6.84:8.67,i=t?2.1:2.67;tn(n,"#eed1a2",[[-.83,i],[.25,i],[e,i*.71]],14);for(let r=0;r<6;r++){let o=i*(1-r*.057)+.036;nt(n,r%2?ri:t?lc:Fa,0,e*r/5,0,o,r===5?.21:.145,o,14)}for(let r=0;r<7;r++){let o=z(n,0,0,0,r*Dt/7+xt/14);V(o,"#644538",0,e-.93,i*.73,.33,.76,.24),V(o,ri,0,e-1.31,i*.73,.44,.119,.33)}for(let r=0;r<14;r++){let o=z(n,0,0,0,r*Dt/14+xt/14);for(let a=0;a<6;a++){let c=(r*23+a*17)%29/29*(e-1.5)+.29;V(o,a%3?"#d8ad7b":"#d1a374",.67*D(r*12+a*7),c,i*(1-.29*c/e)*.975,.274,.112,.028)}r%2===0&&(V(o,t?lc:Fa,0,e-.86,i*.738,.04,.72,.16),V(o,cc,0,e-.521,i*.738,.62,.095,.38))}let s=z(n,0,0,0,t?-xt/14:xt/14);for(let r of[-1,1]){for(let o=0;o<4;o++)V(s,o%2?"#995434":"#a66937",r*(o+.5)*.158,1.056,i*1.014,.15,2.09,.031);for(let o of[.53,1.78])V(s,"#503936",r*.313,o,i*1.026,.586,.079,.049);$(s,Na,r*.132,1.09,i*1.04,.066)}V(s,nn,0,1.04,i*.956,1.31,2.29,.22);for(let r=-1;r<=1;r+=2)V(s,ri,r*.732,1.09,i*.958,.173,2.35,.255);if(V(s,Zn,0,2.27,i*.952,1.89,.186,.33),t){for(let[r,o,a,c]of[[.27,2.17,.31,Rr],[2.49,1.976,.087,ri],[4.39,1.81,.124,Zn],[6.52,1.62,.29,nn],[6.81,1.79,.21,Zn]])nt(n,c,0,r,0,o,a,o,14);for(let r=0;r<14;r++){let o=z(n,0,0,0,r*Dt/14+xt/14);if(V(o,Zn,0,6.53,1.61,.123,.59,.33),r%3===0){let a=z(o,0,3.66,1.769);a.rotation.x=-.09,V(a,"#44352c",0,0,0,.534,.938,.084);for(let c of[-1,1])V(a,cc,c*.309,0,0,.101,1.117,.13),V(a,nn,c*.105,0,.065,.051,.958,.071),V(a,ri,0,c*.49,.078,.79,.112,.26)}for(let a=0;a<3;a++)V(o,r%3?Rr:"#99795c",(a-1)*.298,.55,2.027,.288,.189,.097)}for(let r=0;r<6;r++){let o=2.027-r*.311;nt(n,r%2?"#b85134":"#c95e3a",0,7.093+r*.245,0,o,.286,o-.342,28);for(let a=0;a<28;a++){let c=z(n,0,0,0,a*Dt/28);ft(c,"#e58959",[0,6.958+r*.245,o],[0,7.192+r*.245,o-.29],.032,.026,5)}}$(n,Na,0,8.56,0,.137,.23,.137),ft(n,nn,[0,ac,1.26],[0,ac,2.61],.196,.16,10);for(let r of[1.72,2.17])ft(n,Na,[0,ac,r],[0,ac,r+.09],.218,.218,12);for(let r=0;r<6;r++)V(s,r%2?Zn:nn,0,1.39+r*.121,2.192,.164,.094,.056);for(let r=0;r<3;r++)V(s,ri,0,.067+r*.116,2.212,1.94-r*.138,.128,.74-r*.189)}else{nt(n,ri,0,8.81,0,2.37,.26,2.37,14),nt(n,lc,0,9.05,0,2.29,.21,2.29,14);for(let r=0;r<8;r++){let o=r*xt/4;Er(z(n,0,9.15,0),1.71*X(o),1.71*D(o),2.91)}nt(n,Fa,0,12.74,0,2.49,1.42,.23,12),nt(n,Na,0,13.53,0,.23,.47,.055,8),nt(n,"#48382e",0,9.51,0,.47,.72,1.04)}}function Kb(n,t){for(let e=-11;e<=11;e++){let i=z(n,e*.4,0,0);V(i,t?e%3?ri:"#f6dbb0":e%3?Zn:"#8f542e",0,-.102,0,.391,.194,3.76);for(let s of[-1,1])t?V(i,e%3?Rr:ri,0,.12,s*1.88,.39,.29,.32):nt(i,"#594539",0,.003,s*1.6,.026,.015,.026,5)}if(t)for(let e of[-1,1]){for(let i=0;i<4;i++)V(n,i%2?Rr:ri,e*3.58,-.212-i*.388,0,1.33,.374,3.94);for(let i=-9;i<=9;i++){let s=i*xt/19,r=z(n,3.05*D(s),-.917+.651*X(s),1.693*e);V(r,i%3?ri:"#d4aa7f",0,0,0,.49*X(s)+.043,.478,.38).rotation.z=-.22*D(s)}}else for(let e=-11;e<=11;e++){let i=z(n,.4*e,.002,0);for(let s=0;s<3;s++){let r=D(e*16+s*2.17)*.142,o=D(e*12+s)*1.23;V(i,s===1?"#865332":"#bf804c",r,0,o,.013,.005,.39+.19*X(e*s)).rotation.y=.025*D(s+e)}}for(let e of[-1,1]){V(n,t?Rr:nn,0,-.282,e*1.47,9.11,.237,.284);for(let i=-2;i<=2;i++){let s=z(n,i*2.16,0,e*1.87);if(t)V(s,ri,0,.41,0,.391,.861,.412),V(s,cc,0,.891,0,.467,.131,.463);else{nt(s,nn,0,-.438,0,.13,2.66,.131,8);for(let r=0;r<3;r++)nt(s,Ii,0,.661+r*.053,0,.15,.046,.148,8);nt(s,Ii,0,.897,0,.112,.023,.111,8),nt(s,nn,0,.91,0,.058,.008,.055,8),nt(s,"#583724",0,-.361,0,.139,.181,.143,8),i<2&&ft(s,nn,[0,-.753,0],[1.074,-.158,0],.075,.071,6),i>-2&&ft(s,nn,[0,-.753,0],[-1.074,-.158,0],.075,.071,6),i<2&&Ee(s,Ii,[[0,.72,0],[1.08,.514,0],[2.16,.72,0]],.045)}}if(t)for(let i=-4;i<=4;i++)V(n,i%3?ri:"#f6d5ae",i*.961,.614,e*1.88,.946,.199,.27),Math.abs(i)%2===1&&V(n,Rr,i*.961,.761,e*1.88,.096,.092,.235)}}function wg(n,t,e,{pot:i,crate:s,lights:r}){let o=ke(227),a=[],c=[],l=[];function h(y,b,M,T=0){let A=z(n,y,Oe(y,b),b,T);return M(A),Ot(A),A}function u(y,b,M,T,A,w,S="#c49665",C=0,R){let U=h(y,b,M,C);return t.push([y,b,T,R]),a.push([y,b,T*.84,S]),l.push([y,b,T,R??T]),e("site-"+y+"-"+b,U,{name:A,examine:w,kind:"site"},[]),U}for(let[y,b]of We.crossings.entries()){let M=z(n,We.x,0,b);Kb(M,!y);let T=-4.32;nt(M,nn,T,1.63,-1.87,.095,1.65,.087,8);for(let A of[1.01,1.93,2.32])nt(M,Na,T,A,-1.87,.108,.06,.108,8);r.lantern(We.x+T,1.985,b-1.79),Ot(M);for(let A of[-1,1])t.push([75,b+A*1.894,4.78,.344])}let d=u(3,-50,y=>Sg(y,!1),3,"The Pharos","The stone on the seaward side has worn as smooth as soap.","#c75c3e");r.flame(z(d,0,9.846,0),1.712,1.38,24,11),u(13,-27.8,y=>{V(y,nn,0,.41,0,8.4,.29,.15);for(let b=-4;b<=4;b++){let M=z(y,b,0,0),T=1.61-.061*b*b;V(M,Zn,0,.17,0,.263,.405,2.98);for(let A of[-1,1])Ee(M,nn,[[0,.48,0],[0,.71,A*T*.66],[0,1.19,A*T],[0,2,A*T*1.12]],.104,.079),ft(M,Zn,[0,0,A*1.67],[0,1.12,A*T],.096)}for(let b of[-1,1])for(let M=0;M<4;M++){let T=Array.from({length:9},(A,w)=>[w-4,.865+M*.196,b*(1.61-.061*(w-4)**2)*(.83+M*.097)]);Ee(y,M%2?Zn:"#cc9055",T,.104,.104,6)}},4.54,"Shipwright\u2019s cradle","A child has scratched a little fleet of warships into the keel.","#925032",0,2.06);for(let[y,b,M]of[[7,-29.1,.2],[20,-28,0],[32,-37.3,.05],[35,-43.6,.55],[42,-37.36,1.21]])u(y,b,T=>{for(let A=0;A<6;A++){let w=A<3?0:A<5?1:2,S=(A-[1,3.5,5][w])*.47,C=w*.398+.21;ft(T,nn,[S,C,-1.84],[S,C,1.84],.233,.224,9);for(let R of[-1,1])ft(T,Ii,[S,C,1.837*R],[S,C,1.86*R],.19,.19,9),ft(T,Zn,[S,C,1.86*R],[S,C,1.87*R],.09,.088,9)}},M>1?2.23:1.28,"Seasoned pine","The red mark on the ends belongs to the shipyard.","#ac7245",M,M>1?1.3:2.26);let f=u(39,47,y=>Sg(y,!0),2.49,"Grain mill","A floury handprint on the latch. A much smaller one on the lintel.","#b47b48",xt),m=xt+3*xt/14;r.lantern(39+1.931*D(m),f.position.y+2.07,47+1.931*X(m),m);let g=z(f,0,ac,2.51);g.name="Mill sails";for(let y=0;y<8;y++){let b=z(g);b.rotation.z=y*xt/4,ft(b,nn,[0,.025,0],[0,3.36,0],.071,.039,7);for(let T of[.58,2.97,3.14])ft(b,Ii,[0,T,0],[0,T+.046,0],.067,.064,8);let M=(T,A)=>[T*A*1.013,.69+2.46*A-T*A*.105,.022-.135*T+.17*A*D(xt*T)];for(let T=0;T<8;T++)for(let A=0;A<5;A++){let w=A/5,S=T/8,C=M(w,S),R=M(w+.2,S),U=M(w+.2,S+.125),N=M(w,S+.125);Jt(b,T===7?y%2?Fa:lc:A%2?"#f1cb8c":cc,[C,R,U,U,N,C])}ft(b,Ii,M(0,0),M(1,1),.022),ft(b,Ii,M(1,1),[2.31,2.31,0],.019),ft(b,Ii,[0,3.32,0],[2.35,2.35,0],.015)}ft(g,Zn,[0,0,-.13],[0,0,.146],.35,.279,12),ft(g,Na,[0,0,.15],[0,0,.193],.259,.23,12),$(g,nn,0,0,.197,.129,.129,.081),Ot(g),c.push(y=>g.rotation.z=-.394*y+.103*D(y*.7));for(let[y,b,M]of ba)u(y,b,T=>Qb(T,M,o),.72,"Grapevines","The fruit on the side facing the road has all been picked.","#687637",xt/2,M/2+.36);for(let[y,b]of[[16,40],[21,40],[11,44],[15,48],[22.8,48],[10.6,38.6],[17.1,51.1],[26.34,45.2],[24,36.1]])u(y,b,M=>B0(M,0,0,1.13),.733,"Olive tree","A strip of linen tied round the trunk bears a family name.","#687834",o()*Dt);for(let[y,b]of[[53,48.8],[60,42],[16,45.8]])u(y,b,M=>{for(let T of[-1,1])Ar(M,0,T*.47);Ar(M,.93,0),Gs(M,0,1.069,.47,.26)},1.44,"Cooper\u2019s barrels","They smell of resin and last year\u2019s wine.");for(let[y,b,M]of[[90,37,1],[95,45,0],[100.72,40,0],[56,-42,1]])u(y,b,T=>$b(T,M?Fa:lc),2.37,"Pitched tent","Sandals outside. A very loud snore inside.",M?"#b85a38":"#365d69",M?1.27:-1.98,2.41);h(95,35.81,y=>{for(let b=0;b<12;b++)$(y,Rr,.74*D(b*.524),.053,.74*X(b*.524),.236,.217,.23);nt(y,"#493029",0,.055,0,.694,.123,.66,14);for(let b=0;b<7;b++){let M=z(y,0,.157+.026*b,0,b*2.41);ft(M,b%2?"#41281f":"#693826",[0,0,-.591],[0,0,.571],.107,.092,8);for(let T of[-1,1])ft(M,"#ae643a",[0,0,T*.554],[0,0,T*.599],.082,.081,8),ft(M,"#744128",[0,0,T*.598],[0,0,T*.603],.05,.046,8)}}),t.push([95,35.81,1.11]),r.flame(z(n,95,Oe(95,35.81)+.223,35.81),1.21,1.04,11.9,7.82);for(let[y,b,M]of[[88,-39,4.88],[88,-42,4.8],[91,-45,1.33],[94,-46,4.14],[97,-45,3.48],[100,-42,1.24],[99,-37,3.34],[96,-35,1.27],[92,-35,3.86]])u(y,b,T=>{V(T,Rr,0,-.117,0,1.27,.4,1.27),Er(T,0,0,M);for(let A=0;A<12;A++){let w=2.4*A;$(T,A%3?jb:"#859143",.31*X(w),.09+.097*A,.31*D(w),.146,.19,.129)}},.964,"Old sanctuary","The name has been hammered off. A pair of carved feet remains.","#e3c595");h(88,-40.5,y=>{V(y,ri,0,4.89,0,.98,.554,4.22),V(y,cc,0,5.24,0,1.16,.164,4.48);for(let b=-9;b<=9;b++)V(y,Fa,-.5,4.92,b*.2,.036,.144,.142).rotation.x=xt/4});for(let[y,b]of[[91,14],[94,17.38],[101,17.84],[103,6],[104,12],[91.17,1.83]])u(y,b,M=>{for(let T=0;T<5;T++){let A=T*2.4,w=$(M,T%2?"#726153":"#998374",.67*X(A),.226,.75*D(A),.896,.655+.155*T,.84);w.rotation.y=A;for(let S=1;S<4;S++)$(M,S%2?"#c46b3a":"#69917d",1.18*X(A),.41+.14*S,1.22*D(A),.236,.211,.273).rotation.y=A}},1.94,"Copper outcrop","Green stains trace the seams of copper through the rock.","#9d7254");h(101,21,y=>{for(let b of[-1,1])V(y,nn,b*1.41,1.66,0,.28,3.62,.31),ft(y,Zn,[b*1.41,1.92,0],[b*.55,3.03,0],.11);V(y,Zn,0,3.21,0,3.82,.31,.316),nt(y,nn,0,2.59,0,.27,.27).rotation.z=xt/2,ft(y,Ii,[0,2.81,0],[0,1.16,0],.034),s(y,0,.31,0)}),t.push([101,21,1.86,.784]),Mg(h,t,{pot:i,crate:s});let x=["#ac916e","#b49f83","#93816e","#d4b68d"],p=Array.from({length:5},(y,b)=>{let M=z(null);return b<3?Jb(M,o):O0(M,4.48+o()),Ot(M),M}),_=[];for(let[y,b,M,T,A]of[[47,-49,22,14,147],[23,-49,13,10,38],[59,-19,8,13,24],[92,-51,16,12,41],[85,-14,5,14,23],[19,59,19,5,19],[52,55,17,8,28],[87,52,8,11,27],[9,-40,7,6,11],[15,26,12,3,15],[56,7,9,3,8],[99,27,6,3,6]])for(let w=0;w<A;w++){let S=y+M*(2*o()-1),C=b+T*(2*o()-1);if(S<-.3||S>108||Math.abs(C)>63||vr(S,C)<4.9||Mo(S,C)<1.49||oc(S,C,1.51)||t.some(([k,Q,O,rt=O])=>Math.abs(S-k)<O+1.04&&Math.abs(C-Q)<rt+1.04)||_.some(([k,Q])=>Math.hypot(k-S,Q-C)<2.91))continue;_.push([S,C]),l.push([S,C,1.63,1.63]);let R=C<-29||S>80,U=R?w%3:3+w%2,N=.79+o()*.47,B=p[U].clone();n.add(B),B.position.set(S,Oe(S,C),C),B.rotation.y=o()*Dt,B.scale.setScalar(N),t.push([S,C,.61*N]),a.push([S,C,R?1.17:.67,R?"#43633b":"#4d7134"])}function v(y,b,M,T,A){h(y,b,w=>{for(let S=0;S<5;S++){let C=S*2.4,R=S?.64:0,U=$(w,x[Math.floor(o()*4)],M*R*X(C),-.34,M*R*D(C),M*(S?.73:1.09),S?T*(.4+o()*.36):T,M*.85);U.rotation.y=C,U.rotation.z=.11*o()}}),A&&(l.push([y,b,M*1.78,M*1.78]),t.push([y,b,M*1.26+.19]),a.push([y,b,M*1.12,"#ab967c"]))}for(let y=0;y<2;y++)for(let b=-4;b<=115;b+=2.6+o()*2.32)Math.abs(b-75)>3.6&&v(b,(y?1:-1)*(68+1.33*o()),2.54+o(),2+5*o(),!0);for(let y=-65;y<66;y+=3.36)v(111+o(),y,2.39+o(),3+6*o(),!0);for(let[y,b,M,T]of[[105,-4,3.4,6.2],[107,1,2.29,5.17],[107,8,2.1,4.2],[106,17,2.77,4.41],[105,21,1.85,2.9],[70,41,1.13,2.18],[7,57,2.9,2.77],[24,-41,2.17,3.11],[80,-17,1.34,1.71],[13.63,-46.2,2.13,2.28]])v(y,b,M,T,!0);for(let y=-65;y<66;y+=5)h(75,y,b=>{for(let M=0;M<20;M++){let T=o()*5,A=M%2?1:-1;if(We.crossings.some(C=>Math.abs(C-y-T)<2.17))continue;let w=75+A*(2.87+o()*.54)+.45*D((y+T)*.36)+.32*X((y+T)*.68),S=.14+o()*.316;$(b,x[M%4],w-75,Oe(w,y+T)-Oe(75,y),T,S,S*.9,S*.83)}}),!(y>=-25&&y<21)&&h(-6,y,b=>{for(let M=0;M<13;M++)$(b,x[M%4],-.36-o()*1.37,-.53-Oe(-6,y),o()*5,.4+o()*.53,.44+o()*.42,.66)});return bg(n,l),{landmarks:a,shade:l,update(y){for(let b of c)b(y)}}}var Ji="#f2d8ac",Ir="#d0a372",Ba="#b38761",G0="#b04c33",xi="#764126",Oa="#e8ad49",jf="#286062",yi="#433b37",hc=ke(301);function Jf(n,t){nt(n,"#745334",0,.082,0,t-.034,.164,t-.034,12);for(let i=0;i<12;i++){let s=i*Dt/12-xt/12+.008,r=s+xt/6-.016,o=(l,h,u)=>[h*D(l),u,h*X(l)],a=(l,h,u,d,f)=>Jt(n,l,[h,u,d,h,d,f]),c=[[t-.078,0],[t+.069,0],[t+.069,.052],[t+.081,.066],[t+.081,.09],[t+.069,.099],[t+.069,.217],[t+.052,.235],[t-.078,.235]];for(let l=1;l<c.length;l++){let h=l===4?Ir:i%3?Ji:"#ddb786",u=c[l-1],d=c[l];a(h,o(s,...u),o(r,...u),o(r,...d),o(s,...d));for(let f of[s,r])a(h,o(f,...u),o(f,...d),o(f,t-.078,d[1]),o(f,t-.078,u[1]))}a(Ir,o(s,t-.078,0),o(s,t-.078,.235),o(r,t-.078,.235),o(r,t-.078,0))}let e=z(n,0,.157,0);e.scale.setScalar(t*.94),O1(e,.61,.61)}function Tg(n,t,{crate:e,pot:i,lights:s}){function r(a,c,l,h=0){let u=z(n,a,0,c,h);return l(u),Ot(u),u}function o(a,c,l,h=!1){let u=Math.ceil((c-a)/1.14),d=(c-a)/u,[f,m]=h?[l,(a+c)/2]:[(a+c)/2,l];t.push([f,m,...h?[.52,(c-a)/2]:[(c-a)/2,.52]]),r(f,m,g=>{let x=h?2.27:1.74;V(g,Ba,0,x/2,0,d*u,x,.46);for(let p=0;p<u;p++){let _=z(g,(p-(u-1)/2)*d,0,0);for(let v=0;v<4;v++)V(_,["#daba8d","#e0c195","#cfa97b","#e6c39b"][Math.floor(hc()*4)],0,x*(v+.5)/4,0,d-.017,x/4-.019,.51+.04*hc());V(_,Ji,0,x+.088,0,d-.012,.172,.68),p%2&&V(_,Ir,0,x+.396,0,.67,.46,.54)}},h?xt/2:0)}for(let a of[Ze.north,Ze.south]){let c=Ze.west;for(let[l]of Bl.filter(h=>h[1]===a))o(c,l-1.93,a),c=l+1.93;o(c,Ze.east,a)}o(Ze.north,-.96,Ze.east,!0),o(3.92,Ze.south,Ze.east,!0);for(let[a,c]of Bl){let l=a===Ze.east,h=l?2.95:2.14,u=l?5.04:3.03,d=l?1.54:.83;if(l)for(let f of[-1,1])s.lantern(a+d/2,2.47,c+f*h,xt/2);else s.lantern(a-h,2.03,c+Math.sign(c)*d/2,c<0?xt:0);r(a,c,f=>{for(let m of[-1,1]){let g=z(f,m*h,0,0);t.push([a+(l?0:m*h),c+(l?m*h:0),d/2+.29,d/2+.29]);for(let x=0;x<9;x++)V(g,x%3?Ir:Ji,0,(x+.5)*u/9,0,d,u/9-.011,d);for(let x of[.24,u-.44,u])V(g,Ji,0,x,0,d+.22,.2,d+.22);for(let x of[-1,1])V(g,l?G0:jf,0,u*.64,x*(d*.5+.03),d*.59,u*.48,.055),V(g,Oa,0,u*.7,x*(d*.5+.07),d*.26,d*.26,.06).rotation.z=.785;if(l)for(let x of[-1,1])for(let p of[-1,1])V(g,Ir,x*.59,u+.35,p*.59,.45,.58,.45);else nt(g,Oa,0,u+.21,0,.19,.29,.084,7)}if(l){V(f,Ba,0,3.84,0,4.47,.56,1.04),V(f,Ji,0,4.18,0,4.55,.17,1.29);for(let m=-6;m<7;m++){let g=m*.216;V(f,m%2?"#e9c59a":Ji,D(g)*2.22,1.71+X(g)*2.22,0,.471,.42,1.18).rotation.z=-g}for(let m of[-1,1])$(f,Oa,0,3.89,m*.63,.29,.3,.07,!0)}},l?xt/2:0)}for(let[a,c,l,h]of[[25.78,-6.15,4.93,0],[25.78,7.46,4.52,0],[5.22,10.72,6.86,xt/2],[30.11,-11.79,5.73,xt/2]])r(a,c,u=>{let d=f=>3.86-.48*(1-(2*f/l)**2);for(let f=0;f<12;f++){let m=(f/12-.5)*l,g=m+l/12;ft(u,xi,[m,d(m),0],[g,d(g),0],.019,.019,4)}for(let f=0;f<4;f++){let m=(f-1.5)*.9,g=z(u),x=.57+.19*(f%3),p=[jf,Ji,G0,Ji][f];for(let _=0;_<7;_++){let v=(y,b)=>[m+(y-3.5)*.104,d(m+(y-3.5)*.104)-x*b+.03*b*D(y*.71),b*(.071+.045*X(y*2.03))];for(let[y,b,M]of[[0,.22,p],[.22,.43,p],[.43,.61,p],[.61,.79,p],[.79,.85,Oa],[.85,1,p]])Jt(g,M,[v(_,y),v(_,b),v(_+1,b),v(_,y),v(_+1,b),v(_+1,y)])}os(g,_=>Math.max(0,d(_.x)-_.y));for(let _ of[-1,1])V(u,xi,m+_*.24,d(m+_*.24),.024,.042,.19,.057)}},h);r(41.24,4.37,a=>{for(let c of[-1,1])V(a,Ba,c*.74,.244,0,.31,.49,.47);V(a,Ji,0,.511,0,2.37,.141,.62)}),t.push([41.24,4.37,1.45,.58]),r(34.35,-3.8,a=>{for(let c of[-.47,.47])V(a,xi,c,.54,.63,.09,.128,3.17);for(let c=0;c<7;c++)V(a,c%2?"#aa6135":"#995c34",0,.64,(c-3)*.227,1.36,.11,.219);for(let c of[-1,1]){ft(a,xi,[.76*c,.536,0],[.9*c,.536,0],.092);for(let l=0;l<3;l++)V(a,xi,c*.67,.76+l*.144,0,.079,.118,1.67);for(let l=0;l<12;l++){let h=z(a,c*.81,.549,0);h.rotation.x=l*Dt/12,V(h,yi,0,.516,0,.095,.073,.29),V(h,xi,0,.46,0,.11,.086,.261),l%2&&V(h,xi,0,.216,0,.07,.446,.066)}i(a,0,.71,c*.35,.33)}}),t.push([34.35,-3.18,1.14,1.91]),r(41,8.5,a=>{for(let c=-2;c<=2;c++)Er(a,3.89,c*1.45,3.17),t.push([44.89,8.5+c*1.45,.66]);V(a,G0,3.89,3.29,0,.87,.24,7),V(a,Ji,3.89,3.5,0,1.12,.19,7.29);for(let c of[-1,1]){let l=z(a,c*1.48,0,3.57);t.push([41+c*1.48,12.07,1.24,.56]);for(let h of[-1,1])V(l,xi,h*.81,.68,0,.145,1.39,.15);V(l,xi,0,.89,0,1.94,.2,.22);for(let h of[-1,1]){let u=z(l,h*.42,.89,-.14);u.rotation.x=xt/2,nt(u,Oa,0,0,0,.424,.124,.415,16),nt(u,c===1?jf:G0,0,-.08,0,.364,.069,.37,16),$(u,Oa,0,-.112,0,.118,.087,.118)}}}),r(41,-11.92,a=>{tn(a,"#b65734",[[-.03,1.57],[.95,1.58],[1.83,1.29],[2.45,.64],[3,.52]],16);for(let[c,l]of[[.22,1.58],[1,1.59],[1.84,1.31],[2.94,.61]])nt(a,Ir,0,c,0,l,.14,l,16);nt(a,yi,0,3.018,0,.418,.036,.422,16),V(a,yi,0,.58,1.54,.938,1.07,.11);for(let c=-3;c<=3;c++){let l=c*.442;V(a,Ji,.61*D(l),.83+.61*X(l),1.53,.258,.244,.28).rotation.z=-l}for(let c=0;c<4;c++)i(a,-2.08-c*.19,0,c*.89,.35+.092*hc());for(let c=0;c<3;c++)Ar(a,2.1,1.21*c,.84)}),t.push([41,-11.92,1.94],[38.64,-10.6,.89,2],[43.14,-10.72,.71,1.81]),s.flame(z(n,41,.08,-10.21),.91,.63,5.8,5),r(44.3,-5.67,a=>{V(a,Ba,0,.43,0,1.79,.86,2.3),V(a,yi,0,.922,0,1.86,.132,2.39);for(let c=0;c<33;c++)$(a,c%4?yi:"#ed5523",hc()-.53,1.04,hc()*1.52-.78,.141);for(let c=0;c<7;c++){for(let l=-2;l<=2;l++)V(a,(c+l)%3?"#944731":"#b46442",.77,.981+c*.187,l*.472,.273,.176,.456);for(let l of[-1,1])for(let h=0;h<3-c*.5;h++)V(a,c%2?"#8a4533":"#c1734a",.412-h*.423,.99+c*.184,l*1.071,.408,.169,.221)}for(let c=0;c<6;c++)V(a,"#c29261",.761,2.238,(c-2.5)*.425,.38,.138,.416);ft(a,yi,[.93,1.12,0],[.39,1.12,0],.142,.092,10);for(let c of[-1,1])for(let l=0;l<4;l++)V(a,l%2?Ir:Ba,-.901,.132+l*.208,c*.54,.061,.184,1.061);nt(a,xi,-1.68,.426,.8,.389,.852,.354,9),V(a,yi,-1.68,.961,.8,.47,.21,.49),V(a,yi,-1.68,1.11,.8,.52,.15,.88),ft(a,yi,[-1.68,1.1,.38],[-1.68,1.12,-.14],.105,.027),nt(a,yi,-1.56,.341,-.92,.324,.68,.427,12);for(let c of[.123,.574,.672])nt(a,"#85766a",-1.56,c,-.92,.354+c*.14,.043,.359+c*.14,12);nt(a,"#377374",-1.56,.695,-.92,.391,.016,.399,12);for(let c of[-1,1])ft(a,yi,[-1.42,.708,-.89],[-1.68,.988,-.93+c*.09],.021)}),t.push([44.3,-5.67,1.25,1.61],[42.67,-4.87,.64],[42.88,-6.59,.69,.7]),s.flame(z(n,44.09,1.071,-5.67),1.07,.786,8.6,6.4);for(let a of[-1,1])s.flame(z(n,44.06,1.073,-5.67+a*.517),.55,.472,0,0);r(-4,-29,a=>{nt(a,Ba,0,.23,0,.985,.46,.9,10),nt(a,xi,0,2.29,0,.23,4.24,.18,8),V(a,xi,-1.1,4,0,5.6,.24,.23),ft(a,xi,[0,1.66,0],[-3.27,4,0],.132);for(let c of[.48,1.72,3.82,4.16])nt(a,yi,0,c,0,.256,.1);ft(a,yi,[-3.63,4,0],[-3.63,1.96,0],.032);for(let c=-1;c<=1;c++)ft(a,Ir,[-3.63,1.96,0],[-3.63,1.21,c*.66],.026);for(let c=0;c<2;c++)e(a,-3.63,.35,c*.89-.44);for(let c of[-1,1])Gs(a,.28,.032,c*1.26,.32)}),t.push([-4,-29,1.21])}function Ag(n){let{west:t,east:e,north:i,south:s}=Ze,r=e-t,o=s-i,a=52,c=document.createElement("canvas");c.width=r*a,c.height=o*a;let l=c.getContext("2d",{willReadFrequently:!0}),h=ke(774),u=p=>p[Math.floor(h()*p.length)];l.scale(a,a),l.translate(-t,-i),l.fillStyle="#b79570",l.fillRect(t,i,r,o);for(let p=0;p<56;p++){let _=i+p*.75;for(let v=t-h();v<e;){let y=.65+Math.floor(h()*5)*.18,b=.038+h()*.086,M=v+y-.01,T=_+.74,A=new Path2D;A.moveTo(v+b,_+.009),A.lineTo(M-.052,_+.006),A.lineTo(M,_+b*.42),A.lineTo(M-.007,T-.054),A.lineTo(M-.071,T),A.lineTo(v+.049,T-.002),A.lineTo(v+.008,T-b),A.lineTo(v+.004,_+b),A.closePath(),l.fillStyle=u(["#e1c095","#eccfa3","#ddbe96","#e7c9a3","#dbbb94","#debc98","#ebc69a"]),l.fill(A),l.save(),l.clip(A),l.fillStyle="#fff4d496",l.fillRect(v,_,y,.023),l.fillStyle="#6f43242b",l.fillRect(v,T-.018,y,.04),l.fillStyle="#fff9e723",l.fillRect(v,_,.033,.75);for(let w=0;w<9;w++)l.fillStyle=w%3?"#8d623414":"#f9ebc742",l.fillRect(v+h()*y,_+h()*.75,h()*.087,.016+h()*.026);h()<.09&&(l.beginPath(),l.moveTo(v,_+.39),l.lineTo(v+.21,_+.3),l.lineTo(v+.24,_+.17),l.lineTo(v+.45,_),l.strokeStyle="#86613e89",l.lineWidth=.012,l.stroke()),l.restore(),v+=y}}let d=(p,_,v,y)=>{let b=l.createRadialGradient(p,_,0,p,_,v);b.addColorStop(0,y),b.addColorStop(1,y.slice(0,7)+"00"),l.fillStyle=b,l.fillRect(p-v,_-v,2*v,2*v)};for(let p=0;p<370;p++)d(t+r*h(),i+o*h(),.55+h()*2,p%3?"#a9794928":"#fff0c476");let f=document.createElement("canvas");f.width=c.width,f.height=c.height,f.getContext("2d").drawImage(c,0,0);let m=l.createPattern(f,"no-repeat");m.setTransform(l.getTransform().inverse()),l.lineJoin="round",l.lineCap="butt",l.beginPath();for(let[p,..._]of v0){l.moveTo(...p);for(let v of _)l.lineTo(...v)}for(let[p,_]of[[2.19,"#a26848"],[2.135,"#efdaa9"],[2.04,"#c59266"],[1.98,m],[1.98,"#fff3cf4d"]])l.lineWidth=p,l.strokeStyle=_,l.stroke();for(let[p,_,v]of[[14.5,0,3.15],[2.189,1.484,2.06],[14.5,-15.3,2.89]]){l.beginPath(),l.arc(p,_,v,0,Dt),l.fillStyle=m,l.fill(),l.fillStyle="#f5ddad77",l.fill();for(let[y,b]of[[.33,"#a77449"],[.29,"#eed4a7"],[.21,"#9c4b36"],[.14,"#ebd2a4"],[.09,"#427074"]])l.lineWidth=y,l.strokeStyle=b,l.stroke();l.setLineDash([.022,.114]),l.lineWidth=.276,l.strokeStyle="#efddbea8",l.stroke(),l.setLineDash([])}for(let[p,_]of[...b0,...M0]){d(p,_,1.42,"#78422198");for(let v=0;v<38;v++){let y=Dt*h(),b=.7+.52*h();l.fillStyle=u(["#85803994","#b2873ca8","#80593075"]),l.beginPath(),l.ellipse(p+b*X(y),_+b*D(y),.062,.019,y*2,0,Dt),l.fill()}}l.beginPath(),l.arc(41,8.5,4.04,0,Dt),l.fillStyle="#d9aa71",l.fill(),l.lineWidth=.19,l.strokeStyle="#9b6542",l.stroke();for(let p=0;p<1450;p++){let _=Dt*h(),v=3.9*Math.sqrt(h());l.fillStyle=u(["#96562d48","#ffe6aa91","#ac6f4e44"]),l.fillRect(41+X(_)*v,8.5+D(_)*v,.032+h()*.143,.027)}for(let p of[2.97,1.176])l.beginPath(),l.arc(41,8.5,p,0,Dt),l.lineWidth=.063,l.strokeStyle="#fae1a1",l.stroke();let g=new En(c);g.colorSpace=Je,g.anisotropy=4;let x=Mn(n,new cn(r,o),new ei({map:g,roughness:.99}),(t+e)/2,0,(i+s)/2);return x.rotation.x=-Math.PI/2,x.castShadow=!1,x}var Pr=St(0,1,0),X0="#f2d49b",uc="#794126",W0="#edaf53";function Eg(n){let e=new Qe(new Float32Array(180),3),i=new ve,s=[];for(let u=0;u<56;u++){let d=u%4===3?u-3:u+1;s.push(u,d,d+4,u,d+4,u+4)}i.setIndex(s),i.setAttribute("position",e.setUsage(Il));let r=new me(i,new Ae({color:X0,side:we}));n.add(r),r.frustumCulled=!1;let o=St(),a=St(),c=St(),l=St(),h=St();return(u,d,f,m)=>{let g=a.subVectors(d,u);Math.hypot(g.x,g.z)<1e-4?a.set(1,0,0):a.set(g.z,0,-g.x).normalize();for(let x=0;x<=14;x++){let p=x/14;l.lerpVectors(u,d,p).y-=f*4*p*(1-p),o.subVectors(d,u).y-=f*4*(1-2*p),c.crossVectors(a,o).normalize();for(let _=0;_<4;_++)h.copy(l).addScaledVector(_%2?a:c,_<2?m:-m),e.setXYZ(x*4+_,h.x,h.y,h.z)}e.needsUpdate=!0}}function tM(n){let t=z(n);nt(t,uc,0,0,0,.026,.31,.026);for(let s of[-.144,-.108,.109,.142])nt(t,W0,0,s,0,.028,.014);Ot(t);let e=t,i=[];for(let s=0;s<6;s++){e=z(e,0,s?.229:.145,0);let r=.021-.0025*s;nt(e,s%2?"#ce8744":"#d1974a",0,.114,0,r,.234,r-.0025,8),nt(e,"#70381e",0,.216,0,r+.002,.031,r+.002,8),nt(e,W0,0,.213,0,r+.0025,.009,r+.0025,8),Ot(e),i.push(e)}return(s,r,o)=>(t.position.copy(s),t.rotation.set(xt/2-o.pitch,r,0,"YXZ"),i.forEach((a,c)=>{a.rotation.x=(c+1)*(.005+.024*o.bite+.023*o.strike-.016*o.cast)}),e.localToWorld(St(0,.23,0)))}function eM(n){let t=z(n);nt(t,uc,0,.043,0,.023,.314,.023);for(let e of[.097,.189])nt(t,uc,0,e,0,.079,.017,.078,11);for(let e=0;e<6;e++)nt(t,e%2?X0:"#d1995c",0,.11+.013*e,0,.061,.014,.061,14);return nt(t,W0,0,.202,0,.021,.014),Ot(t)}function nM(n){let t=z(n);return nt(t,uc,0,.018,0,.011,.247),$(t,"#bf402b",0,0,0,.054,.091,.054,!0),nt(t,"#fff4d2",0,.016,0,.055,.039),nt(t,W0,0,.122,0,.015,.032),Ot(t)}function iM(n){let t=z(n),e=z(n),i=16,s=7,r=(l,h)=>{let u=h/s,d=(l+.5*(h%2))*Dt/i,f=.06+.94*u;return[f*D(d),-u,f*X(d)]};for(let l=0;l<i;l++){for(let d=0;d<s;d++){let f=r(l,d);for(let m of[l,l+(d%2?1:-1)])ft(t,X0,f,r(m,d+1),.006,.006,4)}let h=r(l,s),u=r(l+1,s);ft(t,"#c18a49",h,u,.018,.018,5),ft(t,uc,r(l,0),r(l+1,0),.017,.017,5),l%4===0&&ft(t,"#f4c273",[0,.13,0],h,.012,.012,5),$(e,"#564835",h[0],0,h[2],.052,.036,.052,!0)}Ot(t),Ot(e);let o=t.children[0],a=o.geometry,c=a.attributes.position.clone();for(let l=0;l<c.count;l++){let h=Qt(-c.getY(l),0,1),u=.06+.94*h,f=(.06+.27*h+.79*D(h*xt*.88)**1.4)/u;c.setXYZ(l,c.getX(l)*f,c.getY(l),c.getZ(l)*f)}return a.morphAttributes.position=[c],o.updateMorphTargets(),(l,h)=>{let u=h.flight*h.flight*(3-2*h.flight)*(1-h.haul),d=.133+.539*u*(1-.53*h.strike-.44*h.pull),f=.454-.257*u+.159*h.strike;t.position.copy(l),t.scale.set(d,f,d),e.position.copy(l),e.position.y-=f;let m=1-Qt(h.flight*2,0,1)*(1-Qt(h.haul*2.7,0,1));o.morphTargetInfluences[0]=m;let g=d*(1-.475*m);return e.scale.set(g,.2+g,g),{bridle:l.clone().addScaledVector(Pr,.13*f),depth:f}}}function sM(n){let t=new Ae({color:15007733,transparent:!0,depthWrite:!1,side:we}),e=new me(new Oi(.93,1,38),t);e.rotation.x=-xt/2,n.add(e);let i=z(n);for(let s=0;s<12;s++)$(i,"#c2f4ed",D(s*2.4),.42+.41*D(s*4),X(s*2.4),.052,.119,.052);return Ot(i),(s,r,o)=>{let a=Qt((r-.355)*7,0,1);if(e.visible=i.visible=a>0&&a<1,!e.visible)return;let c=(o?.49:.04)+.51*a;e.position.copy(s).y+=.034,e.scale.setScalar(c),t.opacity=.78*(1-a),i.position.copy(s),i.scale.set(c,4*a*(1-a)*(o?.39:.22),c)}}function rM(n){let t=z(n),e=new Map,i;return(s,r,o,a,c,l)=>{if(t.visible=r>.7&&r<1,!t.visible)return;let h=l>0;if(!e.has(s)){let d=uo(t,s);d.position.y=-.079,e.set(s,d)}i&&(i.visible=!1),i=e.get(s),i.visible=!0,i.position.x=h?0:-.269,t.position.copy(a);let u=D(21*o);h?(t.position.y-=l*(s==="octopus"?.69:.56),t.rotation.set(.07*u,c+.27*D(o*8),s==="octopus"?0:xt/2,"YXZ")):(t.position.y-=.106,t.rotation.set(.28*u,c+.43*D(o*10),xt/2+.18*u,"YXZ")),t.scale.setScalar((h?.47:.69)*Qt((r-.7)*45,0,1)*Qt((1-r)*34,0,1))}}function Cg(n){let t=z(n),e=z(t),i=z(t),s=eM(t),r=nM(t),o=tM(e),a=iM(i),c=Eg(t),l=Eg(t),h=sM(t),u=z(t);nt(u,X0,0,0,0,1,1,1,6),Ot(u);let d=rM(t);return t.name="Fishing tackle",(f,m,g,x)=>{if(t.visible=!!m?.spot,!t.visible)return;let p=i.visible=m.tool==="net",_=e.visible=m.tool==="rod";s.visible=!_,r.visible=!p;let v=ng(m.tool,x,g);f.angle(v);let[y,b]=rn[m.spot].point,M=f.root.getWorldPosition(St()),T=Math.atan2(y-M.x,b-M.z),A=St(D(T),0,X(T)),w=_?A.clone().multiplyScalar(X(v.pitch)).addScaledVector(Pr,D(v.pitch)):Pr,S=f.grip("right",w,_?.026:p?.013:.008),C=f.grip("left",Pr,_?.009:.023);s.position.copy(C),u.position.copy(_?C:S);let R=p?.012:.007;u.scale.set(R,.185,R);let U=C.clone().addScaledVector(Pr,_?-.091:.146),N=_?S.clone().addScaledVector(w,.166):S.clone().addScaledVector(Pr,.09);c(U,N,.056+.105*v.ready,_?.006:.009);let B=_?o(S,T,v):S.clone().addScaledVector(Pr,-.083),k=St(y,0,b).addScaledVector(A,_?.62:p?.113:.03);k.x+=.055*D(g*1.23),k.z+=.059*X(g),k.y=ec(k.x,k.z,g),h(k,x,p);let Q=_?U.clone():B.clone();Q.addScaledVector(A,.103).y-=p?.084:.154;let O=k.clone();O.y+=p?.178-.145*v.strike:.036-.165*v.bite;let rt=v.flight,K=Q.clone().lerp(O,rt);K.y+=4*rt*(1-rt)*(_?.97:p?.615:.57),K.lerp(Q,v.haul),K.y+=v.pull*(p?.462:.36);let ct=p?a(K,v):null,ut=ct?.bridle??K.clone().addScaledVector(Pr,.14);d(rn[m.spot].catch,x,g,K,T,ct?.depth??0),r.position.copy(K);let Pt=.018+.14*D(rt*xt)+(_?.093:.014)*v.ready;l(B,ut,Pt,p?.013:.006)}}function Qf(n,t){let e=z(n);$(e,t,0,0,0,.061,.086,.183,!0),$(e,"#ffe8ad",0,-.028,.024,.058,.066,.146);for(let i of[-1,1])$(e,"#253541",i*.048,.02,.09,.012),$(e,t,0,.037*i,-.184,.029,.04,.074).rotation.x=.68*i;return Ot(e)}function oM(n,t){let e=[];for(let[r,o]of Object.entries(rn)){let[a,c]=o.point,l=z(n,a,0,c);t(r,l,{name:o.name,verb:"Fish",landing:o.landing,examine:Be[o.catch].name+" water. Watch for the gull."},["fish"]);let h=new Ae({color:12515565}),u=[0,1].map(()=>{let m=new me(new _l(.68,.016,5,48),h);return m.rotation.x=-xt/2,l.add(m),m}),d=new me(new Jr(.72,26),new Ae({visible:!1}));d.rotation.x=-xt/2,l.add(d);let f=["#3a90a8","#ec9357","#84c7be"].map(m=>Qf(l,m));e.push((m,g)=>{l.position.y=ec(a,c,m)+.055,h.color.set(g===r?16771236:11725795),u.forEach((x,p)=>{let _=(.46*m+.5*p)%1;x.scale.setScalar(.42+_*.78),x.position.y=.046*(1-_)}),f.forEach((x,p)=>{let _=m*1.9+p*2.08;x.position.set(.42*D(_),.26*Math.max(0,D(_*1.5))-.059,-.39*X(_)),x.rotation.set(-.65*X(_*1.5),xt/2-_,0,"YXZ")})})}let i=z(n);$(i,"#fff4d8",0,0,0,.084,.089,.21,!0),$(i,"#fffeef",0,.067,.154,.073,.071,.088,!0),ft(i,"#e5952f",[0,.064,.228],[0,.05,.299],.03,.004),Ot(i);let s=[-1,1].map(r=>{let o=z(i);return ft(o,"#efe9d5",[0,0,0],[r*.22,.08,0],.076,.045),ft(o,"#45424a",[r*.22,.08,0],[r*.46,.02,-.108],.05,.001),Ot(o)});return(r,o)=>{let a=Dl(o),[c,l]=rn[a].point;e.forEach(f=>f(r,a));let[h,u]=rn[a].landing,d=Math.hypot(c-h,l-u);i.position.set(c+.88*(c-h)/d+.64*D(r*1.7),1.79+.16*D(r*2.5),l+.88*(l-u)/d+.64*X(r*1.7)),i.rotation.y=xt/2+r*1.7,s.forEach((f,m)=>f.rotation.z=(m?1:-1)*(.3+.56*D(8*r)))}}function aM(n,t,e,i){let o=z(n,-2.94,0,-1.07);nt(o,"#87634f",0,.19,0,.395,.38,.47,14);for(let a=0;a<12;a++){let c=a*Dt/12;V(o,a%2?"#b48663":"#c29879",D(c)*.421,.201,X(c)*.421,.207,.254,.073).rotation.y=c}nt(o,"#543b32",0,.104,0,.463,.038,.463,12),nt(o,"#502e21",0,.383,0,.415,.035);for(let a=0;a<16;a++){let c=Dt*a/16;V(o,["#c87e54","#aa5534","#dc9263"][a%3],D(c)*.443,.409,X(c)*.443,.167,.125,.109).rotation.y=c,$(o,a%2?"#b44220":"#f18d22",D(c)*.246,.411,X(c)*.246,.1,.073,.1)}for(let a=-3;a<=3;a++)V(o,"#3e3030",a*.101,.52,0,.022,.024,.99-Math.abs(a)*.067);for(let a of[-1,1])V(o,"#58433b",0,.506,a*.307,.786,.035,.031);Ot(o),as(o,0,.017,0,1.7),i.flame(z(o,0,.397,0),.453,.502,2.73,4),t("hearth",o,{name:"Quayside grill",verb:"Cook at",landing:[-2.04,-.94],examine:"Still hot. By long custom, the last cook cleans it."},["cook"]),e.push([-2.94,-1.07,.53])}function lM(n,t){let e=z(n,-1.83,0,3.44);nt(e,"#b84f31",0,.081,0,.128,.142,.23),nt(e,"#ffd487",0,.16,0,.235,.033),nt(e,"#77351d",0,.18,0,.198,.01),Ot(e);let i=Qf(e,"#70a7b2");i.position.y=.218,i.rotation.y=.88,t("bowl",e,{name:"The cat\u2019s bowl",verb:"Feed at",landing:[-1.25,3.33],examine:"An old soup bowl. Someone\u2019s scratched a fish into the bottom."},["feed"]);let s=z(n,-3.21,0,3.97);for(let o=0;o<3;o++)ft(s,"#7d4a2c",[D(o*2.1)*.213,0,X(o*2.1)*.213],[D(o*2.1)*.149,.427,X(o*2.1)*.149],.037);nt(s,"#b7773d",0,.441,0,.274,.074),Ot(s);let r=z(n,-2.62,0,2.917);$(r,"#b76132",0,.17,0,.187,.199,.187,!0),nt(r,"#f4bb76",0,.337,0,.111,.049,.136),nt(r,"#986034",0,.365,0,.121,.01);for(let o=0;o<6;o++)nt(r,"#ffce54",D(4*o)*.053,.381+o*.004,X(4*o)*.071,.033,.011);return Ot(r),o=>{i.visible=["jar","hired"].includes(o.breakfast),s.visible=o.breakfast==="hired",r.visible=o.breakfast==="jar"}}function cM(n){let t=St(0,1,0);function e(c,l,h){let u=h.clone().sub(l);c.position.copy(l),c.scale.y=u.length(),c.quaternion.setFromUnitVectors(t,u.normalize())}let i=Cg(n),s=z(n);nt(s,"#794122",0,.5,0,.014,1),Ot(s);let r=Qf(n,"#ee9859"),o=uo(n,"chop"),a=z(n);ft(a,"#93562c",[0,0,-.225],[0,0,.225],.01);for(let c=-1;c<=1;c++)$(a,"#d45c3d",0,0,.114*c,.073,.059,.054,!0),nt(a,"#f7a163",0,.036,.114*c,.054,.027,.061,9);return Ot(a),(c,l,h,u)=>{if(i(c,l,h,u),s.visible=!!l?.dish,a.visible=l?.dish==="skewer",o.visible=l?.dish==="chop",r.visible=s.visible&&!a.visible&&!o.visible,!s.visible)return;let d=Math.max(0,1-6*Math.min(1-u,u))**2;c.reachForward(.66+.24*d+.032*D(h*4));let f=St(-2.94,.667+d*.164,-1.07),m=c.sockets.rightHand.getWorldPosition(St());e(s,m,f);let g=o.visible?o:a.visible?a:r;g.position.copy(f),g.rotation.set(h*2,xt/2,.14)}}function Rg(n,t,e,i,s){let r=oM(n,t),o=cM(n);aM(n,t,i,s);let a=lM(n,t),c=Gm(n,t);for(let u of["fruit","fish"])e.get(u).verbs.unshift("trade");e.get("counter").verbs.push("trade");let l=e.get("cat"),h=l.examine;return{fed:!1,sync(u){a(u),c(u),this.fed=["jar","hired"].includes(u.breakfast),l.examine=this.fed?"He checks the bowl for a second sardine. Then he checks again.":h},update(u,d,f,m,g){r(u,d.tick),o(f,m,u,g)}}}var Qi="#efd6ad",In="#cf9852",q0="#b33421",_i="#ffd071",vi="#713e2c",Lr="#256461",[za,wo]=Xi,So=n=>n*n*(3-2*n);function hM(n,t,e){let i=z(n,za,0,wo);for(let r of[-1.8,1.8]){t.push([r+za,wo,.59]);for(let[o,a,c,l]of[[.12,.82,.24,In],[.31,.69,.15,Qi],[.48,.56,.2,Lr],[2.72,.55,.13,Lr],[2.84,.68,.13,Qi],[2.94,.79,.09,In]])V(i,l,r,o,0,a,c,a);nt(i,Qi,r,1.6,0,.286,2.17,.238,12);for(let o=0;o<12;o++){let a=o*xt/6;ft(i,"#ffeac6",[r+.267*X(a),.57,.267*D(a)],[r+.226*X(a),2.66,.226*D(a)],.03,.024)}for(let o of[.59,.66,2.56,2.65])nt(i,In,r,o,0,o<1?.3:.265,.055)}for(let r=-6;r<=6;r++){let o=r===0,a=(f,m,g)=>{let x=(r+f*.5)*.156,p=1.99+m*(o?.315:.2105);return[p*D(x),1.78+p*X(x),g*(o?.34:.27)]},c=f=>[a(-1,-1,f),a(1,-1,f),a(1,1,f),a(-1,1,f)],l=c(1),h=c(-1),u=[],d=(f,m,g,x)=>u.push(f,m,g,f,g,x);d(...l),d(...h.slice().reverse());for(let f=0;f<4;f++){if(!o&&(f===1&&r<6||f===3&&r>-6))continue;let m=(f+1)%4;d(l[m],l[f],h[f],h[m])}Jt(i,o?In:r%2?"#e5be91":Qi,u)}V(i,vi,0,3.04,0,4,.116,.27),V(i,Lr,0,3.14,0,4.12,.098,.33),V(i,_i,0,3.16,.17,4.1,.025,.022),$(i,Lr,0,3.78,.36,.226,.226,.047,!0);for(let r of[-1,1])for(let o=0;o<3;o++)$(i,_i,r*(.19+o*.069),3.77+o*.063,.39,.129,.037,.026).rotation.z=r*.38;V(i,_i,0,3.78,.417,.145,.145,.026).rotation.z=xt/4;for(let r=-5;r<=5;r++){if(!r)continue;let o=r*.156;V(i,In,1.996*D(o),1.78+1.996*X(o),.275,.061,.061,.024).rotation.z=xt/4-o}Ot(i);let s=[];for(let r=0;r<4;r++){let o=(r-1.5)*.685,a=z(i,o,3.04,.09);nt(a,vi,0,-.163,0,.019,.33),$(a,_i,0,-.28,0,.066),tn(a,"#c77626",[[-.66,.207],[-.595,.174],[-.56,.145],[-.37,.114],[-.326,.064]],16);for(let h of[-.64,-.6,-.389])nt(a,_i,0,h,0,h<-.62?.22:h<-.5?.185:.126,.027);nt(a,vi,0,-.665,0,.182,.02),$(a,In,0,-.703,0,.056),Ot(a);let c=z(a);nt(c,q0,0,-.871,0,.018,.335),nt(c,q0,0,-1.05,0,.057,.142,.028),$(c,_i,0,-.97,0,.049),Ot(c);let l=z(i,o,2.52,.09);for(let h of[-.03,.033])nt(l,Lr,0,h,0,.17,.066);V(l,_i,0,0,.175,.076,.076,.02).rotation.z=xt/4,Ot(l),s.push({pendulum:a,wrap:l,cord:c})}return e("arch",i,{name:"Bell arch",examine:"Four bronze bells. Each cord runs through the eyes of the bells beside it.",verb:"Check",landing:Us(.88,1.39),lines:["A salt-stiff cord hangs from each bell. Someone has tied a red tassel to the end."]},["inspect"],{bounds:new ti().setFromObject(i)}),s}function uM(n,t,e,i){let s=z(n,za-.32,0,wo-2.42);t.push([...Us(-.32,-2.42),.87,.6]);for(let[r,o,a,c]of[[.1,1.5,.2,In],[.58,1.19,.78,Lr],[1,1.38,.11,In],[1.1,1.48,.12,Qi]])V(s,c,0,r,0,o,a,.61);V(s,_i,0,.58,.32,.26,.26,.02).rotation.z=xt/4,nt(s,Qi,0,1.35,0,.21,.375,.26),$(s,Qi,0,1.64,0,.221,.261,.209,!0),$(s,In,0,1.815,0,.36,.095,.28,!0),$(s,_i,0,1.91,0,.19,.12,.18),$(s,In,0,1.609,.209,.041,.07,.043);for(let r of[-1,1]){$(s,Qi,.203*r,1.622,0,.041,.066,.045);for(let o=0;o<3;o++)$(s,_i,r*(.29+o*.044),1.92+.064*o,0,.038,.133,.058).rotation.z=-r*.76;$(s,In,r*.077,1.694,.194,.07,.015,.015);for(let o=0;o<4;o++)$(s,"#d2a371",r*(.04+o*.05),1.762-o*o*.014,.164-o*.021,.051,.064,.061);for(let o=0;o<4;o++)V(s,In,r*(.265+o*.084),.584,.322,.045,.071,.024).rotation.z=.785}for(let r=0;r<7;r++)nt(s,_i,.33*X(r*1.83),1.165,.14+.086*D(r),.044,.014);for(let r of[-1,1])$(s,Qi,r*.247,1.94,0,.055,.18,.064).rotation.z=-r*.62,$(s,vi,r*.077,1.65,.19,.024,.018,.016),$(s,q0,r*.52,1.22,.09,.163,.086,.147);Ot(s);for(let r of[-1,1])i.flame(z(s,r*.52,1.29,.09),.226,.155,1.14,2.92,!0);e("hermes",s,{name:"Hermes of the market",examine:"Two oil lamps burn at the feet of a small, winged god.",verb:"Read",lines:["Ask in a whisper. Cover your ears. Beyond the arch the first voice you hear is mine."]},["inspect"],{landing:Us(-1.49,-1.92)})}function fM(n,t,e){let i=z(n,qi[0],0,qi[1],xt);t.push([...qi,1.63,.54]),V(i,vi,0,.51,0,2.62,1,.52);for(let r=-6;r<=6;r++)V(i,r%2?"#9f5935":"#b16a37",r*.2,.51,.26,.185,.97,.046);V(i,In,0,1.04,0,2.82,.099,.644);for(let r of[-1.24,1.24]){nt(i,vi,r,1.22,0,.061,2.44),V(i,vi,r,2.578,-.294,.085,.092,1.81).rotation.x=.254,ft(i,vi,[r,1.94,0],[r,2.72,-.96],.042),ft(i,vi,[r,1.99,0],[r*.69,2.39,0],.038),$(i,_i,r,2.365,.056,.039);for(let o of[.16,.84,2.27])nt(i,In,r,o,0,.081,.08)}V(i,vi,0,2.402,0,2.89,.102,.1);for(let r of[-1.14,.53])V(i,vi,0,2.57-(r+.294)*.26,r,2.96,.066,.074);let s=z(i);for(let r=-6;r<=6;r++){let o=r%2?Lr:Qi;V(i,o,r*.234,2.68,-.294,.234,.07,1.87).rotation.x=.254;let a=(c,l)=>[(r+c/6-.5)*.234,2.479-l*(.257+.087*D(c*xt/6)),.62+.022*l];for(let c=0;c<6;c++)for(let[l,h,u]of[[0,.91,o],[.91,.958,In],[.958,1,o]]){let d=a(c,l),f=a(c+1,l),m=a(c,h),g=a(c+1,h);Jt(s,u,[d,f,m,m,f,g])}}os(s,2.479,1.2);for(let r of[-.978,-.636,.574,.958]){let o=z(i,r,1.1,.04);tn(o,r<0?q0:Lr,[[0,.078],[.18,.137],[.24,.06],[.31,.061]]),nt(o,_i,0,.31,0,.076,.032),nt(o,Qi,0,.165,0,.136,.027),nt(o,"#592324",0,.327,0,.057,.01);for(let a of[-1,1])ft(o,In,[a*.069,.298,0],[a*.135,.178,0],.016)}for(let r=0;r<14;r++)$(i,r%2?"#683858":"#953752",-.284+.113*X(r*4),1.141+.057*D(r),.098+.095*D(r*3),.055);Ot(i),e("counter",i,{name:"Wine bar",examine:"A notice on the counter reads \u2018Lease to let. See Damaris.\u2019",verb:"Inspect",landing:Yi(.08,-.92),lines:["Two cups on the counter. One\u2019s still warm."]},["inspect"])}function Ig(n,t,e,i,s){let r=hM(n,t,e);uM(n,t,e,s),fM(n,t,e);let o=Ws(n,{build:0,style:0,outfit:1,hair:1,cloth:5,beard:0});o.root.scale.setScalar(.61),o.sockets.head.scale.setScalar(1.29),o.root.position.set(za+3.01,0,wo+1.78),o.root.rotation.y=-1.54;let a=z(n,za+2.51,.85,wo+1.77);nt(a,In,0,0,0,.113,.161,.25);for(let g=0;g<12;g++)$(a,"#90334d",.148*X(g*2),.099+g*.005,.15*D(g*2),.073);Ot(a);let c=z(a);for(let g of[-.107,.107])for(let x of[-1,1])ft(c,vi,[g,-.85,x*.17],[g,-.055,-x*.119],.031);nt(c,vi,0,-.036,0,.226,.063),Ot(c);let l=z(a);for(let g of[-.036,.047])$(l,"#743557",g,0,0,.055,.069,.055,!0);Ot(l);let h=g=>i.get(g);function u(g,x,p,_){let v=h(g);v.x=x,v.z=p,v.yaw=_,v.point=[x,p],v.root.position.set(x,0,p),v.root.rotation.y=_}function d(g,x=!1){let p=["sale","signed"].includes(g.stage),_=g.stage==="lease",v=wn[g.stage];h("arch").verb=["ready","bells"].includes(g.stage)?"Tend":"Check",h("Bion").role=v?.role??"Quay porter",h("Bion").landing=p?Yi(-.77,-.94):null,h("Damaris").landing=v?null:Yi(.08,-.92),u("Damaris",...v?[-2.43,-3.99,-1.27]:[...Yi(.04,.81),xt]),h("Doros").root.visible=!0,h("Nikos").glance=0,h("Nikos").directed=!1,u("Bion",...p?[...Yi(-.75,.75),xt]:v?[-3.68,-3.94,1.25]:g.stage!=="offer"&&x?[...Us(2.38,-.34),-.74]:[1.58,-2.74,-.37]),u("Nikos",..._?[...Yi(1.28,-.95),-2]:v?[-5.013,-4.719,.9]:["public","figs"].includes(g.stage)?[...Us(-.21,1.18),1.2]:[...Us(-.15,-1.39),xt]);let y=["public","figs"].includes(g.stage);u("Ione",...y?[...Us(2.17,1.78),1.57]:[15.46,7.11,-2.479]),a.visible=o.root.visible=y,h("counter").examine=p?"The notice about the lease is gone. Someone has put out two clean cups.":"A faded price list is nailed to the counter.",h("Damaris").role=v?"Former landlady":"Landlady",h("counter").verb=_?"Witness lease at":p?"Visit":"Inspect",h("counter").landing=p?Yi(-.77,-.94):Yi(.08,-.92)}function f(g,x){let p=h("Nikos"),_=p.root.position;p.directed=!0,h("Doros").root.visible=!1;let v=Qt((g-1.15)/2.44,0,1),y=Qt((g-.28)/.83,0,1),b=wo-1.39+2.57*So(v);p.root.rotation.y=xt*(1-So(y))+1.2*So(Qt((g-3.49)/.83,0,1)),p.animate(g,x,Math.abs(b-_.z)),_.z=b,p.point[1]=b,p.coverEars(So(Qt(g/.8,0,1))*(1-So(Qt((g-3.5)/.62,0,1))));let M=h("Ione");M.root.visible=a.visible=o.root.visible=!0,M.root.position.set(za+2.17,0,wo+1.78),M.point=Us(2.17,1.78),M.root.rotation.y=1.57,o.animate(g,x,0);let T=So(Qt((g-1.6)/.85,0,1)),A=So(Qt((g-3.1)/1.15,0,1));o.reachForward(1-T*.74+A*.42),M.reachForward(.15+A*.72),l.position.set(.26*(1-T)+.09*A,.17+.094*A-.154*(1-T),.072),M.sockets.head.rotation.x=.25,o.sockets.head.rotation.x=-.19}function m(g,x,p){r.forEach(({pendulum:_,wrap:v,cord:y},b)=>{let M=!!(p&1<<b);v.visible=!M,_.rotation.z=M?.19*D(g*4.7+b*2):0,y.visible=M})}return{arrange:d,procession:f,animate:m,bells:r}}var $f={Phaon:{role:"Wine porter",examine:"There\u2019s a dark ring on his shoulder where the wine jar sits.",opening:"If Damaris asks, I went straight there.",replies:[["Straight where?","Fountain. She wants a jug of water. The two men finishing off her best red have decided to stay for dinner."],["Which way out of town?","East past the training yard. At the vines go left for the stone bridge or right for the wooden one. Either way, you\u2019ll be soaking your feet in the river by noon."]]},Cleo:{role:"Potter",examine:"A single blue fingernail has escaped the clay.",opening:"Will you look at the mouth on that one?",replies:[["The man at the gate?","The jar. Though now you mention it, he\u2019s got the same little chip."],["What are they for?","Ashes. Following a particularly good harvest you can sell twice as many for wine, if you keep your mouth shut."]]},Simo:{role:"Wrestling tutor",examine:"One ear has been folded over for some years.",opening:"Take those sandals off if you\u2019re going on the sand.",replies:[["Can anyone wrestle here?","Anyone. Even the magistrate\u2019s allowed a go. He likes to be called the Lion of Corinth. He likes it less when you pick him up."],["Where do I find a real fight?","Across the river, if you believe the stories. Or put your sandals back on and step onto my sand."]]},Lydos:{role:"Shipwright",examine:"A thin curl of pine hangs from his beard.",opening:"How tall are you? Stand still a moment.",replies:[["What for?","I need to know if a man can stand up under the deck. That\u2019s good. How long could you keep your head like that?"],["Where\u2019s the timber from?","The grove east of here. They float the best trunks down the river. We get the ones that swim back."]]},Thessa:{role:"Vine dresser",examine:"Her fingers are stained purple right up to the second knuckle.",opening:"You\u2019re a bit early. Another week and they\u2019ll be sweet.",replies:[["The grapes?","My sons. I\u2019ve sent them to their grandmother\u2019s. She\u2019s got a stick."],["Where\u2019s the mill?","Through the wheat, south of the city. Mind the sails. The miller ducks in his own kitchen out of habit."]]},Melas:{role:"Bridge keeper",examine:"His sandals are still wet from the river.",opening:"Did you come down from the old sanctuary?",replies:[["Why do you ask?","There\u2019s a stone up there with my name on it. My wife put it up after the war. We both feel it\u2019d be tempting fate to take it down."],["How do I get there?","Cross the stone bridge and take the left fork. You\u2019ll see the pillars up among the pines."]]},Tima:{role:"Miller\u2019s daughter",examine:"She leaves a white handprint on everything she touches.",opening:"If you see a black hen with a white tail, she\u2019s mine.",replies:[["Does she come when you call?","No. But she comes when you sit down to eat."],["How far\u2019s the sea?","Keep the mill behind you and follow the road through the olives. You\u2019ll smell the sea before you get there."]]},Thaleia:{role:"Fishmonger",examine:"She can gut a mullet without breaking eye contact. You look away first.",opening:"Give him a moment. I need those scales.",replies:[["What does the cat weigh?","If you go by what he tells them at the fruit stall, he\u2019s wasting away. Eight pounds of skin and bone."],["Is he yours?","My father\u2019s. Dad died last winter. I carried on giving the cat the first sardine off the boat. Took me a month to get the whistle right."],["What can I get for one obol?","A sandworm. Five for a sardine. Or sit down at the pier with a bit of line and see which of us gets the better deal."]]},Damaris:{role:"Landlady",examine:"Her traveling bag is tucked under the counter. The good cups are already packed.",opening:"Mind your feet. That bag\u2019s going to Rhodes.",replies:[["Are you going with it?","Depends how long my son takes to write back. I told him I\u2019d be staying a week. Let him get used to that first."]]},Doros:{role:"Clerk of weights",examine:"Twelve little scratches on his tablet. A thirteenth, very faint, that he\u2019s rubbed out.",opening:"I count fish for the city. She keeps selling them before I finish.",replies:[["Does the cat count?","Only up to three, if the business with the baskets is anything to go by."],["Have you tried counting the money?","I suggested that in spring. They sent a man to count me."]]},Nikos:{role:"Boatman",examine:"Salt has worked its way into every seam. So has the smell of oranges.",opening:"Take the skiff out if you like. Bring back at least as much boat as you borrowed.",replies:[["Why the oranges?","My wife peels one here every morning. Says the smell gets rid of the fish. I tell her it works. I like the company."],["What\u2019s it called?","The Other Woman. My wife named her. Put it on the bill of sale and made me sign twice."]]},Lysias:{role:"Revenue officer",examine:"His good sandals are already pointing towards home.",opening:"The tax office is closed for a religious holiday.",replies:[["Which god?","Whichever one lets us go home early."],["I\u2019ve come to pay.","A short holiday. Possibly over. What have you got?"],["I\u2019m due a refund.","A period of mourning has just begun."]]},Ione:{role:"Fruit seller",examine:"Purple thumbs. A single grape tucked behind one ear.",opening:"A satyr ate half the grapes. He left a very nice review.",replies:[["What did he say?","\u2018A fine, dry finish.\u2019 That was the wicker basket."],["The grape behind your ear\u2026","For my little girl. We play a game where she finds it and I have to be surprised. She\u2019s fourteen now. We still play."]]},Myrto:{role:"Keeper of the spring",examine:"There\u2019s a dry patch on the rim of the fountain exactly the shape of her elbow.",opening:"One obol for a wish. Two if you want her to keep it to herself.",replies:[["Which way to Hermes?","Follow the blue banners north. You\u2019ll hear the bells before you see the god."],["Who\u2019s listening?","The spring has a nymph. The dolphin\u2019s just the mouthpiece. Watch his little face when someone asks for a bigger one."],["What do people wish for?","In the morning, money. In the evening, someone to come home. By dark they\u2019re usually willing to swap."]]},Bion:{role:"Quay porter",examine:"He\u2019s worn a path in the stone between two places he\u2019d rather not be.",opening:"Give me a moment, will you?",replies:[["Where\u2019s the wine bar?","At the far end of the market. Green awning, just past the fruit stall."]]},Kore:{role:"Net mender",examine:"A knot in each end of her belt, in case she forgets. She\u2019s forgotten what.",opening:"My brother\u2019s been fishing for three days. So far he\u2019s caught a sandal.",replies:[["Just the one?","He\u2019s gone back for its mate. Says he knows where the shoal is."],["Was it any good?","Beautiful leather. Little wings at the heel. I told him to put it back before somebody comes looking."]]},cat:{name:"Harbor cat",role:"On the scales",examine:"A trace of blue on the left ear. A sardine in remarkably poor health.",opening:"The cat has declined to comment.",replies:[["Fish?","The cat sets down the sardine, very deliberately, on your foot."],["Who painted your ear?","He rubs his cheek against your shin. You now have a little blue mark, too."]]}},Kf={banner:{name:"Winged standard",examine:"Gold wings on blue linen. A line of them runs from the fountain to the shrine of Hermes."},column:{name:"Customs colonnade",examine:"A row of little cuts marks the height of the official\u2019s children."},temple:{name:"Court of Hermes",examine:"Coins are wedged between the paving stones. A bent spoon lies beside them."},cypress:{name:"Cypress",examine:"The branches smell of resin and hot dust."},barrel:{name:"Wine cask",examine:"The bung has a dozen little holes. Someone\u2019s been sampling it with a reed."},fountain:{name:"Dolphin fountain",verb:"Listen to",reach:1.96,solid:!0,examine:"The bronze is green except for the nose, polished bright by a thousand hopeful thumbs.",lines:["Beneath the splash of water, a woman whispers, \u201CI said a little bigger.\u201D","You hear a coin hit the bottom. A moment later, someone down there says, \u201COw.\u201D","For a moment the water falls upwards. Myrto carries on picking at her thumbnail."]},fish:{name:"Fish stall",verb:"Inspect",landing:[-2.16,.54],examine:"The price of sardines has been scratched out so often you can see daylight through the board.",lines:["One little tray under the counter is marked \u2018Losses\u2019. It\u2019s lined with a folded blanket."]},fruit:{name:"Fruit stall",verb:"Inspect",landing:[16.71,7.03],examine:"Figs at the front, suspiciously round apples at the back.",lines:["A notice reads \u2018No credit. No exceptions.\u2019 Below it, in a child\u2019s hand, \u2018Mum owes me two figs.\u2019"]},tree:{name:"Olive tree",examine:"Cloth strips tied to a low branch. Someone\u2019s written the name of a ship on each one."},house:{name:"Harbor house",examine:"Through an open shutter you hear a couple arguing in whispers. They stop when you do."},pot:{name:"Amphora",examine:"There\u2019s a hairline crack in the clay. Someone has mended it with the pitch they use on boats."},flowers:{name:"Bougainvillea",examine:"All that trouble to grow a flower the size of a fingernail. The pink bits are leaves."},crate:{name:"Cargo crate",examine:"\u2018This way up\u2019 is stamped on three different sides."},mosaic:{name:"Dolphin mosaic",examine:"Two dolphins chasing each other round the market. Neither has gained an inch since the founding of the city."},boat:{name:"Nikos\u2019s skiff",verb:"Board",examine:"The name on the stern has been painted over twice. You can still make out \u2018The Other Woman\u2019."}};var To="#ebc899",dM="#b73d29",Y0="#ca603b",Xs="#fff0c6",qs="#70402b",Ys="#bd7b44",Z0="#975731",Lg="#45281f",nd="#2e3b40",Va="#e4a039";var On=ke(16);function Dr(n){return n[Math.floor(On()*n.length)]}function td(n,t,e,i,s){let r=z(n,t,e,i,On()*Dt);r.scale.setScalar(s),tn(r,Dr([Y0,"#dd8145","#d89353"]),[[0,.48],[.16,.53],[1.3,1],[1.69,.98],[2.01,.51],[2.31,.5]],13);for(let[o,a,c]of[[.19,.59,.12],[1.4,1.014,.19],[1.65,1,.052],[1.98,.62,.08],[2.32,.61,.137]])nt(r,nd,0,o,0,a,c,a,13);for(let o=0;o<13;o++){let a=z(r,0,1.4,0,o*Dt/13);V(a,"#edb96f",0,0,1.004,.091,.091,.018).rotation.z=xt/4}nt(r,Lg,0,2.391,0,.48,.01);for(let o of[-1,1])Ee(r,Y0,[[.46*o,2.2,0],[.89*o,2.19,0],[1.08*o,1.99,0],[.938*o,1.63,0]],.095)}function ed(n,t,e,i,s=.86){let r=z(n,t,e,i,(On()-.5)*.32);V(r,qs,0,s/2,0,s,s,s);for(let o=0;o<5;o++)V(r,Ys,(o-2)*s/5,s,0,s*.19,.026,s);for(let o=0;o<4;o++){let a=z(r,0,s/2,0,o*xt/2);for(let c=0;c<5;c++)V(a,c%2?Z0:"#a56a37",(c-2)*s/5,0,.505*s,s*.19,s,.023);for(let c of[-1,1])V(a,Ys,c*.448*s,0,.528*s,.084*s,s,.05),V(a,Ys,0,.448*s*c,.53*s,.84*s,.104*s,.05);for(let c of[-1,1])for(let l of[-1,1])$(a,"#533a29",c*.448*s,l*.399*s,.528*s+.026,.025);V(a,Ys,0,0,.547*s,.09*s,s*1.08,.048).rotation.z=.78}}function Pg(n,t){V(n,qs,0,.418,0,2.92,.78,1.36);for(let e=0;e<17;e++)V(n,e%2?Ys:"#b16b39",1.36-.17*e,.43,.687,.158,.78,.036);for(let e of[-1,1])V(n,Ys,0,.885,.667*e,3.01,.156,.056);U1(n,t?"#cc8235":dM);for(let e of[-1,1]){V(n,qs,1.29*e,.436,.733,.108,.83,.083);for(let i of[.156,.725])$(n,Va,1.29*e,i,.789,.027)}for(let e=-1;e<=1;e++){let i=z(n,e*.918,.875,0);i.rotation.x=.24,V(i,qs,0,0,0,.895,.092,1.272);for(let s of[-1,1])V(i,Ys,s*.427,.023,0,.061,.19,1.29);if(t){let s=[["#b2bc50","#869b30","#a4b232"],["#d95527","#ee9633","#de7626"],["#733864","#943d67","#562e55"]][e+1];for(let r=0;r<39;r++){let o=r>=24,a=o?(r-24)%3:r%4,c=Math.floor(o?(r-24)/3:r/4),l=Dr(s),h=(a-(o?1:1.5))*.193+(On()-.5)*.012,u=On()*Dt,d=(c-(o?2:2.5))*.19+(On()-.5)*.012,f=z(i,h,o?.272:.136,d,u);if(f.rotation.z=.18*D(u*4),$(f,l,0,0,0,.097,.094,.096,!0),!!o&&(ft(f,qs,[0,.078,0],[.009,.119,.003],.008,.006,5),r%3!==1)){let m=[.004,.103,0],g=[.098,.138,.012];Jt(f,"#536729",[m,[.047,.13,-.022],g,g,[.053,.106,.028],m])}}}else for(let s=0;s<4;s++){let r=uo(i,e===0?"mullet":"fish");r.position.set(0,.046,.392-.271*s),r.rotation.y=xt+.14*(On()-.5),r.scale.set(1.14,1,.91)}}}function pM(n,t,e,i,s,r){k1(n,t,e,i,s,r);let o=["#a84930","#486c6a","#bd7841","#994c37"][s%4];V(n,Dr(["#f5d49f","#f3dcb8","#e9be92","#efca9d"]),0,e/2,0,t,e,i),V(n,o,0,.57,0,t+.048,1.14,i+.047);for(let l of[.17,1.11,1.24,e-.1])V(n,l===.17?To:l===1.24?o:Xs,0,l,0,t+.145,l===.17?.34:.089,i+.145);for(let l of[-1,1])for(let h=0;h<Math.floor(e/.482);h++)V(n,h%2?Xs:To,l*(t/2-.154),.24+h*.482,i*.5,.39,.468,.23);let a=-Math.min(t*.195,t/2-1.36),c=z(n,a,0,i/2);V(c,Lg,0,1.5,.026,1.95,2.95,.089);for(let l=-4;l<=4;l++)V(c,l%2?Z0:"#91502e",l*.202,1.59,.093,.192,2.71,.055);for(let l of[-1,1]){V(c,Xs,l*.999,1.62,.147,.254,2.94,.33),V(c,qs,0,1.64+.822*l,.133,1.78,.123,.055);for(let h of[-1,1]){let u=z(c,l*.759,1.64+h*.822,.167);V(u,"#473a30",0,0,0,.314,.149,.023);for(let d of[-1,1])$(u,"#c69b5c",d*.091,0,.012,.028)}V(c,"#64402a",l*.197,1.533,.145,.136,.231,.053),$(c,Va,l*.197,1.552,.162,.082)}V(c,Xs,0,3.06,.142,2.429,.32,.42);for(let l=0;l<3;l++)V(c,l%2?To:Xs,0,.085+.17*l,.517-l*.166,3.19-l*.22,.17,1.141-.33*l);if(s===0){ft(c,qs,[1.18,2.84,.09],[1.18,2.84,1.15],.049),Ee(c,Va,[[1.18,2.84,1.1],[1.18,2.14,1.1],[1.18,2.14,.34],[1.18,2.84,.34]],.028);for(let l of[-1,1]){let h=.722+.38*l;for(let u of[-1,1])ft(c,Va,[1.18,2.13,h],[1.18,1.772,h+u*.138],.014);nt(c,Va,1.18,1.761,h,.105,.05,.176)}}for(let l of[-1,1]){let h=i*.22;Jt(n,To,[[t/2*l,e,-i/2],[t/2*l,e,i/2],[t/2*l,e+h,0]]);let u=Math.atan2(h,i/2),d=i*.59,f=z(n,0,e+h-d*.5*D(u),d*.5*X(u)*l);f.rotation.x=u*l,V(f,"#923f29",0,0,.014*l,t+.53,.166,d-.056);let m=Math.floor((t+.53)/.348);for(let g=0;g<=m;g++)nt(f,Dr([Y0,"#db7444","#ce5833"]),-t/2-.26+g*(t+.52)/m,.08,0,.131,d,.134,7).rotation.x=xt/2;for(let g=0;g<m;g++){let x=(g+.5)*(t+.52)/m-t/2-.26;for(let p=-2;p<=2;p++)V(f,Dr(["#c45835","#b64c2d","#c5623d"]),x,.094,d*.195*p,.245,.038,.193*d)}for(let g=1;g<6;g++)V(f,"#b44e30",0,.093,i*.102*(g-3),t+.61,.073,.048)}nt(n,Y0,0,e+i*.22+.132,0,.163,t+.91,.163,10).rotation.z=xt/2}function mM(n){for(let[t,e,i,s]of[[.13,1.592,.26,To],[.414,1.417,.473,"#e8c38f"],[.669,1.509,.148,Xs],[.75,1.319,.029,"#409c99"],[.943,.324,.51,To],[1.34,.266,.38,Xs],[1.55,.714,.111,To],[1.612,.614,.031,"#53b8b5"],[1.716,.143,.21,Xs]])nt(n,s,0,t,0,e,i,e,22);for(let t=0;t<22;t++){let e=z(n,0,0,0,t*Dt/22);V(e,t%2?"#f7d69c":"#f8dfb7",0,.69,1.412,.411,.138,.241),V(e,"#306461",0,.459,1.403,.209,.209,.037).rotation.z=xt/4,$(e,"#db9e5c",0,.458,1.432,.072,.072,.027);let i=.48+On()*.72;nt(e,"#ffe094",0,.769,i,.039,.009,.039,7)}}function Dg(n){let t=z(n),e=z(n),i=[],s=[],r=Fm(n),o=X1(n,r.night),a=La(n,-9.85,-1.5,-xt/2),c=Y1(a),h=[La(n,-10.7,-7.56,-.43,1.58,!0),La(n,-21,-10,1.48,1.31,!0),La(n,-18,20,1.97,1.8,!0),La(n,-35,1,.5,1.45,!0)],u=(Y,J,F,G)=>as(n,Y,.013,J,F,G),d=new Map;function f(Y,J,F,G,dt={}){let vt=[J.position.x,J.position.z],ht={id:Y,root:J,point:vt,verbs:G,...F,...dt};return d.set(Y,ht),J.userData.targetId=Y,ht}f("boat",a,Kf.boat,["board"],{landing:mo});function m(Y,J,F={}){let G=Kf[Y],dt=G.verb?Y:Y+"-"+d.size;return f(dt,J,G,G.verb?["inspect"]:[],{kind:Y,...F})}function g(Y,J,F,G,dt,vt,ht){let bt=z(n,J,0,F,G);dt(bt),Ot(bt);let it=Y==="house"?new ti().setFromObject(bt):void 0;return m(Y,bt,{w:vt,d:ht,yaw:G,bounds:it}),vt&&(i.push([J,F,vt,ht]),u(J,F,vt*3,(ht||vt)*3)),bt}let{west:x,east:p,north:_,south:v}=Ze,y=Ag(n);Tg(n,i,{crate:ed,pot:td,lights:r}),rc(y.material),V(t,"#ac8863",(x+p)/2,-.816,(_+v)/2,p-x,1.582,v-_);for(let Y=_;Y<v;Y++){V(t,Xs,-5.474,-.145,Y+.5,.372,.318,.98);for(let J=0;J<3;J++)V(t,J?"#977757":"#c59969",-5.493,-.526-J*.48,Y+.494,.272,.461,.973)}for(let Y=0;Y<13;Y++)V(t,Dr([Z0,Ys,"#aa6d3b"]),-5.671-Y*.348,-.091,-3.6,.331,.182,2.26);for(let Y=1;Y<13;Y++)for(let J of[-1,1]){let F=-5.671-Y*.348;nt(t,"#504138",F,.001,-3.6+J*.817,.025,.011,.025,6),V(t,"#905931",F+.09,.002,-3.6+J*.46,.011,.005,.26+On()*.63)}Gs(t,-6.94,.022,-4.32,.217);for(let Y of[-6.25,-8.234,-9.862])for(let J of[-4.72,-2.48])nt(t,qs,Y,-.619,J,.153,2.24),nt(t,"#b98550",Y,.506,J,.133,.015,.133,10),nt(t,Z0,Y,.523,J,.065,.019,.065,8),N1(z(t,Y,.208,J,Y+J)),i.push([Y,J,.335]);m("mosaic",yg(n,2.189,1.484));for(let[Y,[J,F,G,dt,vt,ht]]of Um.entries()){let bt=Math.abs(ht)===1,it=g("house",J,F,ht*xt/2,_t=>pM(_t,G,dt,vt,Y,r),(bt?vt:G)/2+.25,(bt?G:vt)/2+.25);if(Y!==0&&Y!==8){let _t=it.localToWorld(St(-Math.min(G*.195,G/2-1.36)+1.038,2.51,vt/2+.31));r.lantern(_t.x,_t.y,_t.z,it.rotation.y)}Y%4===0&&xg(it,G*.201,2.34,vt/2+.019,G*.415);let L=it.localToWorld(St(-Math.min(G*.195,G/2-1.36),0,vt/2+.53));i.push([L.x,L.z,bt?.82:1.84,bt?1.84:.82])}g("fish",-3.978,1.411,1.22,Y=>Pg(Y,!1),1.364,1.956),g("fruit",...km,-2.98,Y=>Pg(Y,!0),1.96,1.26);for(let[Y,J,F]of b0)g("tree",Y,J,0,G=>{Jf(G,.69),B0(z(G,0,.143,0),0,0,F,Math.min(.65,.54/F))},.99);for(let[Y,J]of M0)g("cypress",Y,J,0,F=>{Jf(F,.445),O0(z(F,0,.14,0),4.2+On()*1.9)},.714);for(let Y of[4.65,7.98])g("column",Y,-4.73,0,J=>Er(J,0,0),.7);for(let Y of[4.65,7.98])r.lantern(Y,2.32,-4.464);nt(t,qs,-6.25,1.49,-4.72,.095,2.04,.089),nt(t,Ys,-6.25,2.52,-4.72,.13,.08),r.lantern(-6.25,2.02,-4.72,xt);for(let Y of[-4.39,-8.73])for(let J of[-1,1])g("banner",_0[0]+J*2.53,Y,0,F=>B1(F,-J),.449);g("temple",_0[0],-19.36,0,z1,4,.68);for(let[Y,J,F,G]of[[-4.874,3.54,.4,!0],[-3.51,3.33,.277],[-4.76,-.772,.31],[.364,-5.54,.38,!0],[.945,-5.49,.249],[4.9,-5.31,.322],[7.61,-5.32,.399,!0],[10.88,-17.19,.31,!0],[5.78,3.13,.395,!0],[5.03,3.12,.282],[7.48,3.03,.276],[9.85,6.72,.45,!0],[.111,7.67,.43,!0],[-.58,7.75,.29],[20.182,-1.674,.45,!0],[21.01,-1.76,.28],[23.63,12.18,.464,!0],[17.77,14.02,.314],[26.92,6.2,.4,!0],[26.97,6.91,.234],[26.43,-6.63,.315,!0],[16.41,16.17,.412,!0],[8.127,14.32,.424],[4.1,13.31,.399,!0],[1.395,12.41,.314],[16.71,-18.42,.34]])g(G?"flowers":"pot",Y,J,0,dt=>{td(dt,0,0,0,F),G&&N0(dt,0,F*2.31,0,F*2.91)},F+.19);for(let[Y,J,F]of[[-4.232,-6.282,2],[-3.138,-6.383,1],[-4.675,-5.34,1],[-4.581,-1.624,1],[-3.55,4.629,2],[6.17,-5.28,1],[7.21,-10.83,2],[6.19,-10.94,1],[18.98,9.316,1],[18.94,8.29,1],[27.01,-2.8,2],[14.33,14.12,1]])g("crate",Y,J,0,G=>{for(let dt=0;dt<F;dt++)ed(G,0,dt*.876,0);F===1&&Y<0&&J<-2&&Gs(z(G,0,0,0,Y+J),0,.893,0,.215)},.714,.714);for(let[Y,J]of[[-2.12,-6.335],[-2.59,-5.44],[-3.9,5.69],[18.93,12.74],[18.89,13.61],[23.14,13.28],[2.57,12.223]])g("barrel",Y,J,0,F=>Ar(F,0,0),.66);let[b,M]=_0,T=z(n,b,0,M);mM(T),i.push([b,M,1.799]),u(b,M,5.15);for(let[Y,J]of[[.301,1.431],[.585,1.437],[1.152,.35],[1.478,.44],[1.604,.719]])nt(T,"#bb8043",0,Y,0,J,.044,J,24);let A=[],w=z(T,0,1.688,0,-.831),S="#347c74",C="#65aca0";Ee(w,S,[[.146,.02,-.19],[.096,.198,-.22],[0,.391,-.198],[-.06,.516,-.036],[-.07,.522,.164],[-.048,.424,.28]],.088,.161),$(w,S,-.069,.447,.279,.153,.147,.181,!0),ft(w,C,[-.062,.408,.303],[-.059,.314,.547],.081,.037);for(let Y of[-1,1])$(w,Va,Y*.123-.059,.454,.342,.018),Jt(w,S,[[Y*.096-.059,.491,.2],[Y*.351,.321,-.048],[Y*.101,.428,.015]]);Jt(w,S,[[-.067,.562,.164],[0,.801,-.213],[-.045,.572,-.113]]);for(let Y=0;Y<8;Y++){let J=z(T,0,0,0,Dt*Y/8);Ee(J,"#9be8e4",Array.from({length:9},(F,G)=>[0,1.632-.873*(G/8)**2,.631+.487*G/8]),.027,.014);for(let F=0;F<3;F++){let G=Y*Dt/8+F*.07,dt=Mn(n,new ur(.045,0),new Ae({color:"#d4ffef"}),b+D(G)*1.118,.768,M+X(G)*1.118);A.push(dt)}}Ot(T),m("fountain",T);for(let Y=0;Y<29;Y++){let J=-76+Y*5.6;$(e,Dr(["#878962","#96866e","#728068"]),-42-On()*8,-2,J,7+On()*7,4+On()*9,8,!0)}for(let[Y,J]of[[-28,-17],[-31,23],[-21,-48],[-25,51]]){$(e,"#b0976f",Y,-1.6,J,7.39,3.26,6,!0);for(let F=0;F<9;F++)$(e,Dr(["#65723e","#4a5b3b","#576631"]),Y+On()*6-3,1.1,J+On()*5-2.5,.41,2+On()*2,.453,!0)}Ot(e),Ot(t),rc(t.children[0].material);function R(Y,J,F,G,dt){let vt=Ws(n,{outfit:1,...dt});vt.root.position.set(Y,Nn(Y,J),J),vt.root.rotation.y=F;let ht=f(G,vt.root,$f[G],["talk"],{...vt,name:G,x:Y,z:J,yaw:F});return s.push(ht),!sc[G]&&!["Nikos","Bion","Ione","Damaris"].includes(G)&&i.push([Y,J,.414]),ht}R(-2.363,1.7,1.419,"Thaleia",{form:1,build:2,face:1,style:2,cloth:3,scarf:1,outfit:3,shoes:2}),R(4.11,-2.38,-1.94,"Doros",{build:0,face:3,style:4,beard:1,hair:1,cloth:1,outfit:4}),R(-5.013,-4.719,.9,"Nikos",{skin:2,face:2,beard:2,style:1,cloth:4,shoes:1}),R(6.3,-4.28,-.277,"Lysias",{build:2,face:2,skin:3,style:1,beard:3,scarf:2,outfit:2,shoes:1}),R(15.46,7.11,-2.479,"Ione",{form:1,style:5,skin:4,cloth:7,scarf:4,outfit:3}),R(16.427,-1.19,-1.64,"Myrto",{form:1,face:3,style:2,hair:4,cloth:5,outfit:4,shoes:2}),R(-.834,-3.6,1.55,"Bion",{beard:2,hair:2,build:0,cloth:2}),R(1.82,8.97,1.55,"Kore",{style:3,hair:1,skin:3,form:1,cloth:6,face:1,shoes:2}),R(...Yi(.04,.81),xt,"Damaris",{form:1,build:2,style:4,hair:4,skin:2,cloth:3,scarf:1,outfit:4});let U=Ig(n,i,f,d,r),N=z(n,-2.4,0,3.326,.383);$(N,"#c06427",0,.196,0,.114,.115,.262,!0);for(let Y of[-1,1])for(let J of[-1,1])ft(N,"#e99550",[.066*Y,.174,.147*J],[.072*Y,.012,.158*J],.046,.031);Ee(N,"#b75520",[[0,.2,-.199],[0,.247,-.399],[.057,.473,-.458],[.142,.482,-.421]],.038,.027),Ot(N);let B=z(N,0,.305,.177);$(B,"#e88b34",0,.023,.019,.118,.112,.111,!0);for(let Y of[-1,1]){nt(B,Y>0?"#c66527":"#468098",Y*.071,.126,0,.053,.119,.003,5),$(B,"#f7c284",Y*.029,-.008,.118,.042,.037,.031,!0),$(B,"#ffe986",Y*.049,.039,.111,.022,.024,.012,!0),$(B,nd,Y*.049,.039,.121,.009,.023,.005,!0);for(let J of[-1,1])ft(B,"#ebddae",[Y*.034,-.015,.143],[Y*.152,J*.021,.175],.002)}$(B,"#723b33",0,.007,.15,.017,.012,.009),Ot(B);let k=z(B);$(k,"#94b2b0",.019,-.052,.133,.184,.049,.048,!0),$(k,nd,-.107,-.039,.167,.009);for(let Y of[-1,1])$(k,"#50808c",.197,-.052+.025*Y,.132,.048,.027,.013).rotation.z=Y*.65;Ot(k),s.push(f("cat",N,$f.cat,["talk","pet"],{height:.51,reach:.79,yaw:.383})),i.push([-2.4,3.326,.36]);let Q=Rg(n,f,d,i,r),O=wg(n,i,f,{pot:td,crate:ed,lights:r}),rt=fg(n,r.night),K=vg(n,O.shade,r.night);K.ground.push(y);let ct={Phaon:{form:0,build:0,skin:2,hair:1,scarf:2,cloth:1,outfit:1},Cleo:{form:1,build:1,skin:3,style:5,hair:1,cloth:2,outfit:3},Simo:{build:2,skin:2,beard:3,style:1,scarf:0,cloth:0,outfit:2},Lydos:{build:2,skin:1,hair:4,beard:2,style:3,cloth:5,outfit:4},Thessa:{form:1,build:0,skin:1,hair:2,style:4,cloth:4,outfit:3},Melas:{build:1,skin:3,beard:2,style:2,cloth:3,scarf:1,outfit:2},Tima:{form:1,build:1,skin:1,hair:3,style:5,cloth:6,outfit:1}};for(let[Y,J]of Object.entries(ct)){let[F,G,,dt]=sc[Y].stops[0];R(F,G,dt,Y,J)}let ut=Zm(i);for(let Y of s)sc[Y.id]&&(Y.step=pg(ut,sc[Y.id]));let Pt=d.get("cat");return Pt.z=3.326,Pt.animate=Y=>{let J=Q.fed;k.visible=!J,B.rotation.x=J?.46+.14*D(Y*5):.07*X(Y*2)},{sites:Q,lights:r,ground:K.ground,landmarks:O.landmarks,boat:a,talk:s,targets:d,ritual:U,nav:ut,animate(Y,J,F,G,dt,vt){K.update(Y,vt),O.update(Y),rt(Y,vt),c(Y,J,G);for(let ht of[a,...h])q1(ht,Y);o(Y,a,F,vt);for(let[ht,bt]of A.entries())bt.position.y=.743+.134*Math.abs(D(Y*4.48+ht));for(let ht of s){if(ht.directed)continue;let bt=ht.root.position,it=ht.id===dt,L=Math.hypot(vt.x-bt.x,vt.z-bt.z),_t=ht===Pt&&Q.fed?1.376:ht.yaw,pt=0;ht.step&&([pt,_t]=ht.step(ht,J,vt,it),bt.set(ht.point[0],Nn(...ht.point),ht.point[1])),it&&L<2.7&&(_t=Math.atan2(vt.x-bt.x,vt.z-bt.z));let mt=Fn(ht.root.rotation.y,_t);if(ht.step){let Et=Math.max(-4.12,Math.min(4.12,mt*7));ht.root.rotation.y+=Math.sign(mt)*Math.min(Math.abs(mt),Math.abs(Et)*J);let re=Fn(_t,Math.atan2(vt.x-bt.x,vt.z-bt.z)),tt=!it&&L<3.2&&Math.abs(re)<1.32?.56*re:0,et=ht.motion;et.look=(et.look||0)+(Math.max(-.72,Math.min(.72,mt*.72+tt))-(et.look||0))*(1-Math.exp(-9*J)),et.turn=(et.turn||0)+(Et/4.12-(et.turn||0))*(1-Math.exp(-7*J)),et.manner=D(ht.x*4.76+ht.z*.59)}else ht.root.rotation.y+=mt*(1-Math.exp(-10*J));L>40&&!it||(ht.animate?.(Y+ht.z,J,pt,!1,ht.greet>Y),ht.id==="Nikos"&&ht.point[1]<-14&&!it&&(ht.reachForward(.85),ht.sockets.head.rotation.x=.21+.044*D(Y*2)))}}}}var ie=n=>document.getElementById(n),id=ie("game"),Ao;try{Ao=new da({canvas:id,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(n){throw ie("loader").textContent="This harbor needs WebGL 2. Please enable hardware acceleration or try another browser.",n}Ao.shadowMap.enabled=!0;Ao.shadowMap.type=mh;var zn=new Ts,Br=new mn(36,1,.24,69);zn.background=new Vt("#cce5eb");zn.fog=new ul("#d6e3db",16,64);var j0=new As("#e0ebff","#e6c0b5",1.425);zn.add(j0);var $i=new zi("#ffe5ba",2.827),hd=St(-10,16,6).normalize(),Fg=St(0,1,0).cross(hd).normalize(),gM=hd.clone().cross(Fg);function xM(n){let t=34/sd,e=$i.target.position.copy(n);for(let i of[Fg,gM]){let s=e.dot(i);e.addScaledVector(i,Math.round(s/t)*t-s)}$i.position.copy(e).addScaledVector(hd,31)}zn.add($i.target);$i.castShadow=!0;Object.assign($i.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.1,far:69});var sd=innerWidth<720?1024:2048;$i.shadow.mapSize.set(sd,sd);$i.shadow.normalBias=.023;$i.shadow.bias=-24e-5;zn.add($i);var dc=ug(),Jn=Dg(zn),{boat:js,nav:yM}=Jn,J0=ie("night");function _M(n){Jn.lights.setNight(n),J0.setAttribute("aria-pressed",String(n)),J0.title=n?"Switch to day":"Switch to night"}J0.onclick=()=>_M(J0.getAttribute("aria-pressed")!=="true");var vM=new Vt("#ffe6c2"),bM=new Vt("#9bbcff"),MM=new Vt("#e0ebff"),SM=new Vt("#849ddd"),wM=new Vt("#e6c0b5"),TM=new Vt("#70648f"),AM=new Vt("#d6e3db"),EM=new Vt("#202f50");function CM(){let n=Jn.lights.night.value;j0.color.copy(MM).lerp(SM,n),j0.groundColor.copy(wM).lerp(TM,n),j0.intensity=1.404-.791*n,$i.color.copy(vM).lerp(bM,n),$i.intensity=2.78-2.094*n,zn.fog.color.copy(AM).lerp(EM,n),zn.background.copy(zn.fog.color),zn.fog.far=64-16*n}var $s=x1({getItem:n=>localStorage.getItem(n),setItem:(n,t)=>localStorage.setItem(n,t)}),Ga={...Sr};try{let n=$s.look;for(let[t,e]of Object.entries({...mi,...Mr}))Number.isInteger(n?.[t])&&e[n[t]]&&(Ga[t]=n[t])}catch{}var He=z(zn,0,0,.29),fs=Ws(He,Ga);He.rotation.y=-.05;var yn=0,Zs=[],fc=!1,Xe=!1,Ks=!1,Pi=!1,kr=0,rd=null,Ur=He.rotation.y,ud=.095,od=0,Wa=!1,Ha=!1,ad=0,mc=1,Tn=Qm(yM,Jn.targets),Js=s1(zn,Jn,$s,Tn),Nr=eg(Br,Jn),Bg=j1(ie("map"),Jn),RM=Z1(Jn,He,Br),Qs=z(zn),Og=new Ae({color:"#fff2a0",side:we}),IM=new Ae({color:"#9b5124",side:we});function ld(n,t,e,i,s,r){let o=new me(new Oi(n,t,32,1,e,i),s);o.rotation.x=-xt/2,o.position.y=r,Qs.add(o)}ld(.07,.107,0,xt*2,Og,.003);for(let n=0;n<4;n++){let t=n*xt/2;ld(.255,.34,t+.09,xt/2-.18,IM,0),ld(.276,.321,t+.11,xt/2-.22,Og,.004)}Qs.visible=!1;var zg=0;function Vg(n){Qs.visible=!!n,zg=yn,n&&Qs.position.set(n[0],Xe?xo+.133:Nn(...n)+.036,n[1])}function Hg(){Ao.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(32e5/(innerWidth*innerHeight)))),Ao.setSize(innerWidth,innerHeight,!1),Br.aspect=innerWidth/innerHeight,Br.updateProjectionMatrix()}Hg();addEventListener("resize",Hg);function K0(){if(Pi){mc=1,ud=-.435;return}Nr.reset()}ie("north").onclick=K0;ie("pace").onclick=()=>{fc=!fc,Tn.send({type:"pace",running:fc}),ie("pace").setAttribute("aria-pressed",fc),ie("pace").title=fc?"Walk":"Run",ie("pace").setAttribute("aria-label",ie("pace").title)};var Gg=r1(ie("chat"),$s.recent,()=>oi.leave()),{say:Vn}=Gg;function Wg(n,t=null){Zs=n,rd=t,Vg(Zs.at(-1))}var Eo=[-9.85,-1.5],jn;function Xg(n){let t=He.getWorldPosition(St());zn.attach(He),jn={toSea:n,start:t,elapsed:0},Ur=n?-.31:xt-.31,ie("sail").disabled=ie("edit").disabled=!0,an.refresh()}function PM(n){let{toSea:t,start:e}=jn;jn.elapsed+=n;let i=Qt(jn.elapsed/.53,0,1),s=t?js.localToWorld(St(0,.235,0)):St(mo[0],0,mo[1]);He.position.copy(e).lerp(s,i),He.position.y+=D(i*xt)*.43,He.rotation.y+=Fn(He.rotation.y,Ur)*(1-Math.exp(-16*n)),fs.animate(yn,n,n*1.16),i>=1&&(jn=null,ie("sail").disabled=ie("edit").disabled=!1,LM(t))}function LM(n){Xe=n,Ks=!1,kr=0,ie("sail").title=Xe?"Return to dock":"Board skiff",ie("pace").hidden=ie("edit").hidden=Xe,an.refresh(),ie("sail").setAttribute("aria-label",ie("sail").title),Xe?(js.add(He),He.position.set(0,.235,0),He.rotation.set(0,0,0),Ur=-xt/2,K0()):(zn.add(He),He.position.set(mo[0],0,mo[1]),Ur=xt/2,He.rotation.set(0,Ur,0),js.rotation.y=-xt/2,js.position.x=Eo[0],js.position.z=Eo[1],Tn.send({type:"stop"}),Vn("Back on the pier."))}function DM(){Ks||jn||(Xe?(Ks=!0,Wg([[Eo[0],-.03],Eo],()=>Xg(!1)),Vn("Heading back to the pier\u2026")):gc({type:"act",id:"boat",verb:"board"}))}ie("sail").onclick=()=>Fr({verb:"board"});var hs=ie("menu"),us=ie("tag"),qg=ie("conversation");function Ro(){hs.hidden=us.hidden=!0}document.addEventListener("pointerdown",n=>{hs.contains(n.target)||Ro()});var oi=tg({account:$s,world:Jn,view:Nr,anchor:He,camera:Br,choose:Fr,say:Vn,player:()=>fs,clock:()=>yn,release(){Tn.send({type:"release"}),an.refresh(),Gg.bottom()},closeJournal:()=>an.collapse(),clear(){an.close(),Ro()}}),fd=oi.leave,an=D1({fight:Js.fight,account:$s,world:Jn,player:()=>fs,travel:Tn,choose:Fr,say:Vn,away:()=>!!(Xe||jn||Ks),journal:oi.showJournal,menu:Zg,tip(n,t,e){if(!n||!hs.hidden){us.hidden=!0;return}cd=null,us.textContent=n,us.hidden=!1,dd(us,t+12,e>64?e-us.offsetHeight-10:e+18)},clear:Ro});function gc(n){if(n.verb==="attack"&&Js.fight.attacking&&Js.fight.active.id===n.id)return;Js.fight.interrupt(),Tn.send(n)||(Tn.send({type:"stop"}),Vn("There\u2019s no clear way to get close enough.")),Vg(Tn.view.route?.steps.at(-1)?.b)}function kM(n){let t=Jn.targets.get(n.id);switch(n.verb){case"attack":Js.fight.engage(n.id,Tn.snapshot.point)||(Tn.send({type:"release"}),Vn("It slipped away."));break;case"board":Xg(!0);break;case"trade":case"fish":case"cook":case"pickup":an.arrive(n),Tn.send({type:"release"});break;case"feed":oi.bowl();break;case"talk":oi.speak(t);break;case"pet":t.pets=(t.pets??0)+1,Vn(t.pets%2?"He leans into your hand. The purring starts before he\u2019s decided whether to let you hear it.":"You stop. A paw draws your hand back.","Harbor cat"),Tn.send({type:"release"});break;case"inspect":if(t.id==="arch"&&oi.atArch()||t.id==="counter"&&oi.atCounter())break;t.line=((t.line??-1)+1)%t.lines.length,Vn(t.lines[t.line],t.name),Tn.send({type:"release"});break;case"miss":Vn("They\u2019ve moved on. Try again.")}}function UM(n){if(Ks)return;Ff(...n)||Vn("Stay inside the bay. Select Return to dock to go ashore.");let t=[Qt(n[0],-30,-8.17),Qt(n[1],-.03,17)];Wg(js.position.z<-.04?[[Eo[0],-.03],t]:[t])}function Fr(n){if(Ro(),Pi&&n?.verb==="build"){Pn.build=n.id,pc=Co[n.id].motion;for(let s of Q0)s();return}if(!n||Pi||jn||Ks||oi.locked)return;let{verb:t,id:e,point:i}=n;if(t==="attack"&&Js.unlock(),!(Xe&&!["sail","board","examine"].includes(t)))switch(t!=="examine"&&an.stop(),an.close(),fd(),t){case"walk":gc({type:"walk",point:i});break;case"examine":{let s=Jn.targets.get(e);Vn(s.examine,s.name);break}case"board":DM();break;case"sail":UM(i);break;case"stopWork":break;case"edit":xd();break;default:gc({type:"act",id:e,verb:t})}}function Yg(n,t){if(n.textContent=t.label,t.name){let e=document.createElement("b");e.textContent=t.name,n.append(" ",e)}}function dd(n,t,e){n.style.left=Qt(t,5,innerWidth-n.offsetWidth-5)+"px",n.style.top=Qt(e,5,innerHeight-n.offsetHeight-5)+"px"}function Zg(n,t,e,i){if(!n.length)return;us.hidden=!0;let s=document.createElement("small");s.textContent=i||"Choose action",hs.classList.toggle("itemActions",!!i),hs.replaceChildren(s);for(let r of[...n,{label:"Cancel"}]){let o=document.createElement("button");Yg(o,r),o.onclick=()=>{Ro(),r.run?r.run():r.verb&&Fr(r)},hs.append(o)}hs.hidden=!1,dd(hs,t-24,e-17)}var cd,NM=w1(id,{pick:(n,t,e)=>{if(Pi&&Wa){let s=dc.pickBuild(n);return s===void 0?[]:[{id:s,label:"Select",name:mi.build[s],verb:"build"}]}if(Pi||jn||Ks||oi.locked)return[];let i=RM(n,t,e,Xe);return an.working&&i[0]?.verb==="edit"&&i.unshift({verb:"stopWork",label:an.working}),i},hover(n,t,e){let i=n?.[0],s=i&&hs.hidden&&i.verb!=="walk"&&i.verb!=="sail";if(us.hidden=!s,id.style.cursor=s?"pointer":"",s){let r=i.label+i.name;cd!==r&&(Yg(us,i),cd=r),dd(us,t+16,e-45)}},dismiss:Ro,choose:Fr,options:Zg,drag(n,t){Pi?ud+=n*.013:Nr.drag(n,t)},zoom(n){Pi?(Wa&&n<1&&gd(!1),mc=Qt(mc*n,.321,1.18)):Nr.zoomBy(n)}});ie("map").onclick=n=>{let t=Bg.pick(n);if(!t){K0();return}if(Xe&&!Ff(...t)&&!Ks){Vn("Choose a spot in the bay, or return to dock.");return}if(!Xe){for(let[e,i]of Object.entries(rn))if(Math.hypot(t[0]-i.point[0],t[1]-i.point[1])<.87){Fr({verb:"fish",id:e});return}}if(!Xe&&t[0]<-5.6&&Math.abs(t[1]+3.6)>1.15){Math.hypot(t[0]-Eo[0],t[1]-Eo[1])<1.65?Fr({verb:"board"}):Vn("The skiff is tied up beside the pier.");return}Fr({verb:Xe?"sail":"walk",point:t})};function pd(n){ie("editor").classList.toggle("colors",n),ie("colors").setAttribute("aria-pressed",n),ie("body").setAttribute("aria-pressed",!n),ie("fields").scrollTop=0}ie("colors").onclick=()=>pd(!0);ie("body").onclick=()=>pd(!1);var Pn,Co=[],pc,FM={form:"Frame",build:"Build",face:"Face",style:"Haircut",beard:"Beard",outfit:"Outfit",shoes:"Footwear",skin:"Skin",hair:"Hair",scarf:"Trim",cloth:"Tunic"},BM={skin:["Sand","Honey","Copper","Sienna","Umber","Espresso"],hair:["Black","Chestnut","Auburn","Gold","Silver","White"],scarf:["Madder","Ochre","Teal","Indigo","Plum","Charcoal","Olive","Ivory"],cloth:["Linen","Saffron","Sea","Iris","Rust","Moss","Rose","Bark"]},Q0=[];for(let[n,t]of Object.entries(FM)){let o=function(a,c,l){let h=document.createElement("button");return h.textContent=a,h.setAttribute("aria-label",c),h.title=c,h.onclick=()=>{l(),md()},s.append(h),h},e=mi[n]||Mr[n],i=document.createElement("div"),s=document.createElement("div");i.className=mi[n]?"select":"palette",s.className="row";let r=document.createElement("span");if(r.textContent=t,i.append(r,s),ie("fields").append(i),mi[n]){let a=document.createElement("span");o("\u2039","Previous "+t,()=>Pn[n]=(Pn[n]+e.length-1)%e.length),s.append(a),o("\u203A","Next "+t,()=>Pn[n]=(Pn[n]+1)%e.length),Q0.push(()=>a.textContent=e[Pn[n]])}else e.forEach((a,c)=>{let l=o("",t+" \xB7 "+BM[n][c],()=>Pn[n]=c);l.style.setProperty("--swatch",a),Q0.push(()=>l.setAttribute("aria-pressed",Pn[n]===c))})}function md(){for(let n of Co)x0(n.root);Co=Wa?mi.build.map((n,t)=>{let e=t===Pn.build?pc:{...pc},i=Ws(dc.scene,{...Pn,build:t},{motion:e});return i.root.position.x=(t-1)*dc.spacing,i}):[Ws(dc.scene,Pn,{motion:pc})];for(let n of Q0)n()}var jg=document.querySelectorAll("#preview [data-motion]");function Jg(n){Ha=n,ie("freeze").textContent=Ha?"Resume":"Pause",ie("freeze").title=Ha?"Resume animation":"Pause the pose",ie("freeze").setAttribute("aria-pressed",Ha)}function Qg(n){od=n,Jg(!1),jg.forEach((t,e)=>t.setAttribute("aria-pressed",e===n))}function gd(n){Wa=n,mc=1,ie("compare").setAttribute("aria-pressed",n),ie("preview").firstElementChild.textContent=n?"Select a build \xB7 Drag to rotate":"Drag to rotate \xB7 Zoom to inspect",md()}jg.forEach((n,t)=>n.onclick=()=>Qg(t));ie("compare").onclick=()=>gd(!Wa);ie("freeze").onclick=()=>Jg(!Ha);function xd(n=!1){if(Js.fight.active){Vn("Get clear of the fight first.");return}Xe||Pi||jn||(an.stop(),an.close(),Pn=n?{...Sr}:{...Ga},ad=0,pc={},fd(),gc({type:"stop"}),kr=0,Pi=!0,He.visible=!1,ie("tag").hidden=!0,ie("preview").hidden=ie("editor").hidden=!1,document.body.classList.add("edit"),K0(),pd(!1),Qg(0),gd(n||location.hash==="#builds"))}ie("edit").onclick=()=>xd();function yd(n){for(let t of Co)x0(t.root);Co=[],n&&(Ga=Pn,x0(fs.root),fs=Ws(He,Ga),$s.look=Ga,$s.save()||Vn("Appearance changed for this visit only.")),(location.hash==="#builds"||location.hash==="#study")&&history.replaceState(null,"",location.pathname+location.search),He.visible=!0,Pi=!1,an.refresh(),ie("preview").hidden=ie("editor").hidden=!0,document.body.classList.remove("edit")}ie("cancel").onclick=()=>yd(!1);ie("done").onclick=()=>yd(!0);ie("dice").onclick=()=>{for(let[n,t]of Object.entries({...mi,...Mr}))Pn[n]=Math.floor(Math.random()*t.length);Pn.form&&(Pn.beard=0),md()};addEventListener("keydown",n=>{if(n.key==="Escape"&&!ie("tablet").open)if(Pi)yd(!1);else if(!hs.hidden)Ro();else if(oi.locked||!qg.hidden)fd();else{if(an.close()||an.stop()||an.collapse())return;!Xe&&!jn&&(an.stop(),gc({type:"stop"}))}});function OM(n,t){if(jn){PM(n);return}if(!Xe){let o=Tn.view.metres,a=Tn.advance(t),c=Tn.view;He.position.set(c.point[0],Nn(...c.point),c.point[1]),He.rotation.y+=Fn(He.rotation.y,c.heading)*(1-Math.exp(-17*n)),fs.animate(yn,n,c.metres-o,c.running),c.route||(Qs.visible=!1);for(let l of a)kM(l);return}let e=js,i=js.position;kr+=(Zs.length?4.82-kr:-kr)*(1-Math.exp(-4*n));let r=kr*n;for(;Zs.length&&r>0;){let[o,a]=Zs[0],c=o-i.x,l=a-i.z,h=Math.hypot(c,l);h>.001&&(Ur=Math.atan2(c,l));let u=Math.min(r,h);if(h>0&&(i.x+=c/h*u,i.z+=l/h*u),r-=u,u>=h)Zs.shift();else break}if(Xe&&i.z<-.026&&(Ur=-xt/2),e.rotation.y+=Fn(e.rotation.y,Ur)*(1-Math.exp(-5*n)),!Zs.length){Qs.visible=!1,kr=0;let o=rd;rd=null,o?.()}fs.animate(yn,n,0)}var kg=-1,Ug,Ng;function zM(n){let t=Tn.view,e=Xe?Zs:t.route?.steps.filter(r=>r.from+r.d>t.metres-t.route.base).map(r=>r.b)??[];if((t.route||Zs.length||yn-kg>.09||Ug!==Nr.yaw||Ng!==He.rotation.y)&&(kg=yn,Ug=Nr.yaw,Ng=He.rotation.y,Bg.draw(n,Nr.yaw,Xe?js.rotation.y:He.rotation.y,e,Xe,$s.life.tick)),Qs.visible){let r=1+.45*Math.exp(-10*(yn-zg))+.045*D(yn*6);Qs.scale.setScalar(r),Qs.rotation.y=yn*.56}let i=Jn.targets.get(t.focus),s=ie("marker");if(s.hidden=!0,i?.height&&i.kind!=="beast"&&!Xe&&qg.hidden&&!oi.locked){let r=i.root.position.clone();r.y+=i.height+.18,r.project(Br),r.z<1&&(s.hidden=!1,s.style.left=(r.x+1)*50+"%",s.style.top="calc("+(1-r.y)*50+"% + "+2*D(yn*4)+"px)")}}var $0=performance.now();document.addEventListener("visibilitychange",()=>{$0=performance.now()});function $g(n){let t=Math.max(0,Math.min(n-$0,500)),e=t*.001;if($0=n,yn+=e,Pi){let i=Ha?0:e;ad+=i;for(let s of Co)s.root.rotation.y=ud,s.animate(ad,i,[0,T0,A0][od]*i,od===2);dc.render(Ao,Math.max(...Co.map(s=>s.height)),mc,e,Wa?Pn.build:void 0)}else{OM(e,t);let i=He.getWorldPosition(St());xM(i),Jn.animate(yn,e,Xe?kr/4.82:0,Xe&&!jn,Tn.view.focus,i),an.update(yn),Js.update(yn,e,fs,an,Vn,!!(an.working||Xe||jn||oi.locked));let s=oi.update(yn,e,Xe||jn||Ks);Jn.lights.update(yn,e,i,fs,!an.fishing&&$s.life.equipment.offhand?.id==="torch"),CM(),Nr.update(e,i,Xe,s),oi.project(),Js.project(yn,Br,i,fs),zM(i),NM(yn),Ao.render(zn,Br)}requestAnimationFrame($g)}(location.hash==="#builds"||location.hash==="#study")&&xd(location.hash==="#study");$g($0);ie("loader").hidden=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
